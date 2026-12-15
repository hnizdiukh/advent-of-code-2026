import fs from 'fs';

// Broadcast mode: every instruction moves *all* robots of a region at once
// (a robot that would hit a wall stays put). The state is the tuple of all
// robot positions; A* over those states finds the fewest instructions after
// which every robot stands on a shelter at the same time.

const DIRS = [
  [0, -1], // up
  [0, 1], // down
  [-1, 0], // left
  [1, 0], // right
] as const;

const solveRegion = (region: string): number => {
  const rows = region.split('\n');
  const w = rows[0].length;
  const h = rows.length;
  const cells = w * h;

  const isWall = (x: number, y: number) =>
    x < 0 || y < 0 || x >= w || y >= h || rows[y][x] === '#';

  // move[d][cell] = cell after broadcasting direction d (same cell if blocked)
  const move = DIRS.map(([dx, dy]) => {
    const table = new Int32Array(cells);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        table[y * w + x] = isWall(x + dx, y + dy)
          ? y * w + x
          : (y + dy) * w + (x + dx);
      }
    }
    return table;
  });

  const robots: number[] = [];
  const isShelter = new Uint8Array(cells);
  rows.forEach((row, y) =>
    [...row].forEach((ch, x) => {
      if (ch === '@') robots.push(y * w + x);
      if (ch === 'S') isShelter[y * w + x] = 1;
    }),
  );

  const n = robots.length;

  // Lower bound from pairs of robots: pairDist[i][j] maps (cell of robot i,
  // cell of robot j) to the fewest broadcasts that put *both* of them in a
  // shelter at once. Found by BFS backwards from every (shelter, shelter)
  // pair. The whole group needs at least as many steps as its hardest pair.
  const reverse = move.map(table => {
    const from: number[][] = Array.from({ length: cells }, () => []);
    table.forEach((to, cell) => {
      if (!isWall(cell % w, Math.floor(cell / w))) from[to].push(cell);
    });
    return from;
  });
  const shelters = [...isShelter.keys()].filter(c => isShelter[c]);

  const pairTable = (): Int32Array => {
    const dist = new Int32Array(cells * cells).fill(-1);
    const queue: number[] = [];
    for (const a of shelters) {
      for (const b of shelters) {
        dist[a * cells + b] = 0;
        queue.push(a * cells + b);
      }
    }
    for (let head = 0; head < queue.length; head++) {
      const ab = queue[head];
      const a = Math.floor(ab / cells);
      const b = ab % cells;
      for (let d = 0; d < 4; d++) {
        for (const pa of reverse[d][a]) {
          for (const pb of reverse[d][b]) {
            const k = pa * cells + pb;
            if (dist[k] !== -1) continue;
            dist[k] = dist[ab] + 1;
            queue.push(k);
          }
        }
      }
    }
    return dist;
  };
  // Every robot lives in the same grid, so one table serves all pairs.
  const pair = pairTable();

  const heuristic = (state: number[]) => {
    let best = 0;
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const d = pair[state[i] * cells + state[j]];
        if (d === -1) return Infinity; // this pair can never finish together
        if (d > best) best = d;
      }
    }
    // a lone robot still has to reach a shelter
    if (n === 1) {
      const d = pair[state[0] * cells + state[0]];
      return d === -1 ? Infinity : d;
    }
    return best;
  };

  // A* with a bucket queue (f values are small integers).
  const key = (state: number[]) => state.join(',');
  const bestG = new Map<string, number>([[key(robots), 0]]);
  const buckets: number[][][] = [];
  const gOf: number[][] = [];
  const push = (state: number[], g: number) => {
    const f = g + heuristic(state);
    if (f === Infinity) return;
    (buckets[f] ??= []).push(state);
    (gOf[f] ??= []).push(g);
  };
  push(robots, 0);

  for (let f = 0; f < buckets.length; f++) {
    const states = buckets[f];
    const gs = gOf[f];
    while (states?.length) {
      const state = states.pop()!;
      const g = gs.pop()!;
      if (g > bestG.get(key(state))!) continue;
      if (state.every(cell => isShelter[cell])) return g;
      for (const table of move) {
        const moved = state.map(cell => table[cell]);
        const k = key(moved);
        if ((bestG.get(k) ?? Infinity) <= g + 1) continue;
        bestG.set(k, g + 1);
        push(moved, g + 1);
      }
    }
  }

  throw new Error('no instruction sequence puts every robot in a shelter');
};

const harvestPartTwo = (inputPath: string): number =>
  fs
    .readFileSync(inputPath, 'utf-8')
    .trim()
    .split('\n\n')
    .map(solveRegion)
    .reduce((acc, v) => acc * v, 1);

export { harvestPartTwo, solveRegion };

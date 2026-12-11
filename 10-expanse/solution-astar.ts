import fs from 'fs';
import MinPriorityQueue from './min-priority-queue.ts';

type Marking = '#' | '.' | 'S' | '@';
type Position = [x: number, y: number];
type Grid = Uint8Array;

const MARK: Record<Marking, number> = {
  '#': 1,
  '.': 2,
  '@': 3,
  S: 4,
};

const DIRS = [
  [0, -1], // Up
  [0, 1], // Down
  [-1, 0], // Left
  [1, 0], // Right
] as const;

const encode = (x: number, y: number, w: number) => y * w + x;
const decode = (idx: number, w: number) => [idx % w, (idx / w) | 0];

const harvest = (inputPath: string): number => {
  const inputRaw = fs.readFileSync(inputPath, 'utf-8').trim();
  const regions = inputRaw.split('\n\n');

  const paths = regions.map(region => {
    const rows = region.split('\n');
    const w = rows[0].length;

    const grid: Grid = new Uint8Array(w * rows.length);
    const robots: number[] = [];
    const shelters: Position[] = [];
    rows.forEach((row, y) => {
      const points = row.split('') as Marking[];
      points.forEach((mark, x) => {
        grid[encode(x, y, w)] = MARK[mark];
        if (mark === 'S') {
          shelters.push([x, y]);
        }
        if (mark === '@') {
          robots.push(x);
          robots.push(y);
        }
      });
    });

    return (
      solveAStart({
        initialPositions: robots,
        grid,
        shelters,
        w,
        h: rows.length,
      }) || -1
    );
  });

  return paths.reduce((acc, v) => acc * v, 1);
};

const buildDistanceMap = ({
  grid,
  shelters,
  w,
  h,
}: {
  grid: Grid;
  shelters: Position[];
  w: number;
  h: number;
}) => {
  const dist = Array.from({ length: h }, () => Array(w).fill(Infinity));
  const q: Position[] = [];

  shelters.forEach(([sx, sy]) => {
    dist[sy][sx] = 0;
    q.push([sx, sy]);
  });

  while (q.length) {
    const current = q.shift();
    if (!current) {
      return;
    }
    const [x, y] = current;
    [
      [0, -1],
      [0, 1],
      [-1, 0],
      [1, 0],
    ].forEach(([dx, dy]) => {
      const nx = x + dx;
      const ny = y + dy;
      if (nx >= w || ny >= h || ny < 0 || nx < 0) {
        return;
      }
      const gridMark = grid[encode(nx, ny, w)];
      if (gridMark && gridMark !== MARK['#'] && dist[ny][nx] === Infinity) {
        dist[ny][nx] = dist[y][x] + 1;
        q.push([nx, ny]);
      }
    });
  }

  return dist;
};

const packKey = (state: Grid) => {
  let key = 0n;
  for (let i = 0; i < state.length; i += 2) {
    const pos14 = BigInt((state[i + 1] << 7) | state[i]);
    key = (key << 14n) | pos14;
  }
  return key;
};

const heuristic = (state: Grid, distMap: number[][]) => {
  let total = 0;
  let maxDist = 0;

  for (let i = 0; i < state.length / 2 - 1; i++) {
    const x = state[i * 2];
    const y = state[i * 2 + 1];
    const d = distMap[y][x];
    if (d === Infinity) {
      return Infinity;
    }
    total += d;
    maxDist = Math.max(maxDist, d);
  }
  return total;
};

function applyAction(
  state: Uint8Array,
  robot: number, // robot index
  [dx, dy]: readonly [number, number],
  grid: Uint8Array,
  w: number,
  h: number,
): Uint8Array | null {
  const x = state[robot * 2];
  const y = state[robot * 2 + 1];

  if (grid[y * w + x] === MARK['S']) return null;

  const nx = x + dx;
  const ny = y + dy;

  if (nx < 0 || nx >= w || ny < 0 || ny >= h) return null;
  if (grid[ny * w + nx] === MARK['#']) return null;

  const next = state.slice();
  next[robot * 2] = nx;
  next[robot * 2 + 1] = ny;
  return next;
}

const solveAStart = ({
  initialPositions,
  grid,
  shelters,
  w,
  h,
}: {
  initialPositions: number[];
  grid: Grid;
  shelters: Position[];
  w: number;
  h: number;
}): number => {
  const distMap = buildDistanceMap({ grid, shelters, w, h });

  if (!distMap) {
    throw new Error('No distMap');
  }

  const startState = new Uint8Array(initialPositions);
  const startKey = packKey(startState);

  const openSet = new MinPriorityQueue();
  const bestG = new Map();

  bestG.set(startKey, 0);

  openSet.push({
    state: startState,
    g: 0,
    f: heuristic(startState, distMap),
  });

  while (openSet.size) {
    const current = openSet.pop();
    if (!current) {
      continue;
    }
    const currKey = packKey(current.state);

    if (current.g > bestG.get(currKey)) {
      continue;
    }

    if (allInShelters(current.state, grid, w)) {
      return current.g;
    }

    const numRobots = current.state.length >> 1;
    for (let r = 0; r < numRobots; r++) {
      for (let action of DIRS) {
        const nextState = applyAction(current.state, r, action, grid, w, h);
        if (nextState == null) {
          continue;
        }

        const nextKey = packKey(nextState);
        const tentativeG = current.g + 1;

        if (tentativeG < (bestG.get(nextKey) ?? Infinity)) {
          bestG.set(nextKey, tentativeG);
          const heu = heuristic(nextState, distMap);
          if (heu !== Infinity) {
            openSet.push({
              state: nextState,
              g: tentativeG,
              f: tentativeG + heu,
            });
          }
        }
      }
    }
  }

  throw new Error('No solution found');
};

const allInShelters = (state: Grid, grid: Grid, w: number) => {
  for (let i = 0; i < state.length; i += 2) {
    if (state[i + 1] && grid[encode(state[i], state[i + 1], w)] !== MARK.S) {
      return false;
    }
  }
  return true;
};

export { harvest };

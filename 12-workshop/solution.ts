import { parse } from './parse.ts';

// Each room (or block of rooms) is seen from outside as 4 doors.
// Sides are numbered clockwise: 0 top, 1 right, 2 bottom, 3 left.
type DoorTable = number[][]; // DoorTable[from][to] = steps between two doors, Infinity if unreachable
type Door = { r: number; c: number; side: number }; // a door of the sub-block at row r, column c

const DELTA = [
  [-1, 0], // top
  [0, 1], // right
  [1, 0], // bottom
  [0, -1], // left
];
const opposite = (side: number) => (side + 2) % 4;

// Level 0: door-to-door distances inside one mundane room, by BFS over its cells.
const mundaneTable = (grid: string[]): DoorTable => {
  const n = grid.length;
  const mid = (n - 1) / 2; // doors are in the middle of each side
  const doors: [number, number][] = [
    [0, mid],
    [mid, n - 1],
    [n - 1, mid],
    [mid, 0],
  ];

  return doors.map(([sr, sc]) => {
    const dist = grid.map(row => [...row].map(() => Infinity));
    dist[sr][sc] = 0;
    const queue = [[sr, sc]];
    for (let head = 0; head < queue.length; head++) {
      const [r, c] = queue[head];
      for (const [dr, dc] of DELTA) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr < 0 || nc < 0 || nr >= n || nc >= n) continue;
        if (grid[nr][nc] === '#' || dist[nr][nc] !== Infinity) continue;
        dist[nr][nc] = dist[r][c] + 1;
        queue.push([nr, nc]);
      }
    }
    return doors.map(([r, c]) => dist[r][c]);
  });
};

// Dijkstra over a grid of sub-blocks. Nodes are the 4 doors of every sub-block.
// Inside a sub-block, moving between its doors costs its DoorTable entry;
// stepping through a door into the neighbouring sub-block costs 1.
const doorDistances = (
  names: string[],
  tables: Map<string, DoorTable>,
  sources: Door[],
) => {
  const n = names.length;
  const id = (r: number, c: number, side: number) => (r * n + c) * 4 + side;
  const dist = new Float64Array(n * n * 4).fill(Infinity);

  // minimal binary heap of [distance, node]
  const heap: [number, number][] = [];
  const push = (item: [number, number]) => {
    heap.push(item);
    for (let i = heap.length - 1; i > 0; ) {
      const p = (i - 1) >> 1;
      if (heap[p][0] <= heap[i][0]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop()!;
    if (heap.length) {
      heap[0] = last;
      for (let i = 0; ; ) {
        const a = 2 * i + 1;
        const b = a + 1;
        let m = i;
        if (a < heap.length && heap[a][0] < heap[m][0]) m = a;
        if (b < heap.length && heap[b][0] < heap[m][0]) m = b;
        if (m === i) break;
        [heap[m], heap[i]] = [heap[i], heap[m]];
        i = m;
      }
    }
    return top;
  };
  const relax = (node: number, d: number) => {
    if (d < dist[node]) {
      dist[node] = d;
      push([d, node]);
    }
  };

  for (const { r, c, side } of sources) relax(id(r, c, side), 0);

  while (heap.length) {
    const [d, node] = pop();
    if (d > dist[node]) continue;

    const side = node % 4;
    const cell = (node - side) / 4;
    const r = Math.floor(cell / n);
    const c = cell % n;

    // walk inside this sub-block to its other doors
    const table = tables.get(names[r][c])!;
    for (let to = 0; to < 4; to++) relax(id(r, c, to), d + table[side][to]);

    // step through this door into the neighbour
    const nr = r + DELTA[side][0];
    const nc = c + DELTA[side][1];
    if (nr >= 0 && nc >= 0 && nr < n && nc < n) {
      relax(id(nr, nc, opposite(side)), d + 1);
    }
  }

  return (door: Door) => dist[id(door.r, door.c, door.side)];
};

// A block of n×n sub-blocks behaves like a room whose doors are
// the doors of the middle sub-block on each side.
const blockDoors = (n: number): Door[] => {
  const mid = (n - 1) / 2;
  return [
    { r: 0, c: mid, side: 0 },
    { r: mid, c: n - 1, side: 1 },
    { r: n - 1, c: mid, side: 2 },
    { r: mid, c: 0, side: 3 },
  ];
};

const solve = (inputPath: string, expansions = 8, root = 'T'): number => {
  const rooms = parse(inputPath);

  // level 0: mundane rooms
  let tables = new Map<string, DoorTable>();
  for (const [name, room] of rooms) tables.set(name, mundaneTable(room.mundane));

  // levels 1..expansions: each room type as a block of the previous level
  for (let level = 1; level <= expansions; level++) {
    const next = new Map<string, DoorTable>();
    for (const [name, room] of rooms) {
      const doors = blockDoors(room.recursive.length);
      next.set(
        name,
        doors.map(from => {
          const distTo = doorDistances(room.recursive, tables, [from]);
          return doors.map(distTo);
        }),
      );
    }
    tables = next;
  }

  // Whole workshop: the root's grid, made of blocks at the final level.
  // Start at any left door of the left column, end at any right door of the right column.
  const grid = rooms.get(root)!.recursive;
  const n = grid.length;
  const rows = [...Array(n).keys()];
  const distTo = doorDistances(
    grid,
    tables,
    rows.map(r => ({ r, c: 0, side: 3 })),
  );
  return Math.min(...rows.map(r => distTo({ r, c: n - 1, side: 1 })));
};

export { solve };

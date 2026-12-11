import fs from 'fs';

type Dir = 'U' | 'D' | 'L' | 'R';
type Board = Set<string>[][];

const OPENS: Record<string, Dir[]> = {
  '|': ['U', 'D'],
  '-': ['L', 'R'],
  F: ['D', 'R'],
  '7': ['D', 'L'],
  L: ['U', 'R'],
  J: ['U', 'L'],
  '#': [],
};

const DELTA: Record<Dir, [number, number, Dir]> = {
  U: [0, -1, 'D'],
  D: [0, 1, 'U'],
  L: [-1, 0, 'R'],
  R: [1, 0, 'L'],
};

const DIRS = Object.keys(DELTA) as Dir[];
const TRACES = ['|', '-', 'F', '7', 'L', 'J'];

const BASE_TIME: Record<string, number> = {
  '|': 2,
  '-': 3,
  F: 5,
  '7': 7,
  L: 11,
  J: 13,
};

const parse = (raw: string): Board =>
  raw
    .trimEnd()
    .split('\n')
    .map(row => row.split('').map(c => new Set(c === '.' ? TRACES : [c])));

const cloneBoard = (board: Board): Board =>
  board.map(row => row.map(candidates => new Set(candidates)));

const countTraceTiles = (board: Board): number =>
  board.flat().filter(c => !(c.size === 1 && c.has('#'))).length;

const only = (candidates: Set<string>): string => [...candidates][0];

const isPossible = (board: Board, x: number, y: number, shape: string) =>
  DIRS.every(dir => {
    const [dx, dy, back] = DELTA[dir];
    const opens = OPENS[shape].includes(dir);
    const neighbour = board[y + dy]?.[x + dx];

    if (!neighbour) {
      return !opens;
    }
    return [...neighbour].some(n => OPENS[n].includes(back) === opens);
  });

const neighbours = (board: Board, x: number, y: number): [number, number][] =>
  DIRS.map(
    dir => [x + DELTA[dir][0], y + DELTA[dir][1]] as [number, number],
  ).filter(([nx, ny]) => board[ny]?.[nx]);

const propagate = (board: Board, queue: [number, number][]): boolean => {
  const width = board[0].length;
  const queued = new Set(queue.map(([x, y]) => y * width + x));

  while (queue.length > 0) {
    const [x, y] = queue.pop() as [number, number];
    queued.delete(y * width + x);

    const candidates = board[y][x];
    let changed = false;

    for (const shape of [...candidates]) {
      if (!isPossible(board, x, y, shape)) {
        candidates.delete(shape);
        changed = true;
      }
    }

    if (candidates.size === 0) return false;

    if (changed) {
      for (const [nx, ny] of neighbours(board, x, y)) {
        if (!queued.has(ny * width + nx)) {
          queued.add(ny * width + nx);
          queue.push([nx, ny]);
        }
      }
    }
  }

  return true;
};

const allTiles = (board: Board): [number, number][] =>
  board.flatMap((row, y) => row.map((_, x) => [x, y] as [number, number]));

const hasEarlyLoop = (board: Board, totalTraces: number): boolean => {
  const width = board[0].length;
  const parent = Array.from({ length: board.length * width }, (_, i) => i);
  const size = new Array<number>(parent.length).fill(1);

  const find = (i: number): number => {
    while (parent[i] !== i) {
      parent[i] = parent[parent[i]];
      i = parent[i];
    }
    return i;
  };

  for (let y = 0; y < board.length; y++) {
    for (let x = 0; x < width; x++) {
      const candidates = board[y][x];
      if (candidates.size !== 1 || candidates.has('#')) continue;

      for (const dir of ['R', 'D'] as Dir[]) {
        const [dx, dy, back] = DELTA[dir];
        const other = board[y + dy]?.[x + dx];

        if (
          !other ||
          other.size !== 1 ||
          !OPENS[only(candidates)].includes(dir) ||
          !OPENS[only(other)].includes(back)
        ) {
          continue;
        }

        const a = find(y * width + x);
        const b = find((y + dy) * width + (x + dx));

        if (a === b) {
          if (size[a] !== totalTraces) return true;
        } else {
          parent[a] = b;
          size[b] += size[a];
        }
      }
    }
  }

  return false;
};

const isSingleLoop = (board: Board, totalTraces: number): boolean => {
  let startX = -1;
  let startY = -1;

  board.some((row, y) =>
    row.some((c, x) => {
      if (c.has('#')) return false;
      startX = x;
      startY = y;
      return true;
    }),
  );
  if (startX < 0) return false;

  let x = startX;
  let y = startY;
  let from: Dir | null = null;
  let steps = 0;

  do {
    const next = OPENS[only(board[y][x])].find(d => d !== from);
    if (!next) return false;

    const [dx, dy, back] = DELTA[next];
    x += dx;
    y += dy;
    from = back;
    steps++;
  } while ((x !== startX || y !== startY) && steps <= totalTraces);

  return steps === totalTraces;
};

const solve = (board: Board, totalTraces: number): Board | null => {
  if (hasEarlyLoop(board, totalTraces)) return null;

  let pick: { x: number; y: number; size: number } | null = null;
  board.forEach((row, y) =>
    row.forEach((candidates, x) => {
      if (candidates.size > 1 && (!pick || candidates.size < pick.size)) {
        pick = { x, y, size: candidates.size };
      }
    }),
  );

  if (!pick) {
    return isSingleLoop(board, totalTraces) ? board : null;
  }

  const { x, y } = pick as { x: number; y: number };
  for (const shape of board[y][x]) {
    const copy = cloneBoard(board);
    copy[y][x] = new Set([shape]);

    if (propagate(copy, [[x, y], ...neighbours(copy, x, y)])) {
      const result = solve(copy, totalTraces);
      if (result) return result;
    }
  }

  return null;
};

const printTime = (shape: string, x: number, y: number): bigint =>
  BigInt(BASE_TIME[shape] ?? 0) * BigInt(y + 1 + x * 1000);

const calculateTime = (inputPath: string): bigint => {
  const board = parse(fs.readFileSync(inputPath, 'utf-8'));
  const totalTraces = countTraceTiles(board);

  if (!propagate(board, allTiles(board))) {
    throw new Error('No single closed loop satisfies this board');
  }

  const solved = solve(board, totalTraces);

  if (!solved) {
    throw new Error('No single closed loop satisfies this board');
  }

  let total = BigInt(0);
  solved.forEach((row, y) =>
    row.forEach((candidates, x) => {
      total += printTime(only(candidates), x, y);
    }),
  );

  return total;
};

export { calculateTime };

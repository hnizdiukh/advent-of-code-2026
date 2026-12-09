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

const propagate = (board: Board) => {
  let changed = true;

  while (changed) {
    changed = false;

    board.forEach((row, y) =>
      row.forEach((candidates, x) => {
        for (const shape of [...candidates]) {
          if (!isPossible(board, x, y, shape)) {
            candidates.delete(shape);
            changed = true;
          }
        }
      }),
    );
  }
};

const printTime = (shape: string, x: number, y: number): bigint =>
  BigInt(BASE_TIME[shape] ?? 0) * BigInt(y + 1 + x * 1000);

const calculateTime = (inputPath: string): bigint => {
  const board = parse(fs.readFileSync(inputPath, 'utf-8'));
  propagate(board);

  let total = BigInt(0);

  board.forEach((row, y) =>
    row.forEach((candidates, x) => {
      if (candidates.size === 1) {
        total += printTime([...candidates][0], x, y);
      }
    }),
  );

  return total;
};

export { calculateTime };

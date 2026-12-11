import fs from 'fs';

type Position = [x: number, y: number];

const DIRS = [
  [0, -1], // Up
  [0, 1], // Down
  [-1, 0], // Left
  [1, 0], // Right
] as const;

const buildDistanceMap = (rows: string[]) => {
  const h = rows.length;
  const w = rows[0].length;
  const dist = Array.from({ length: h }, () =>
    Array.from({ length: w }, () => Infinity),
  );
  const q: Position[] = [];

  rows.forEach((row, y) =>
    [...row].forEach((mark, x) => {
      if (mark === 'S') {
        dist[y][x] = 0;
        q.push([x, y]);
      }
    }),
  );

  for (let head = 0; head < q.length; head++) {
    const [x, y] = q[head];
    for (const [dx, dy] of DIRS) {
      const nx = x + dx;
      const ny = y + dy;
      if (nx < 0 || nx >= w || ny < 0 || ny >= h) continue;
      if (rows[ny][nx] === '#') continue;
      if (dist[ny][nx] !== Infinity) continue;
      dist[ny][nx] = dist[y][x] + 1;
      q.push([nx, ny]);
    }
  }

  return dist;
};

const regionMoves = (region: string) => {
  const rows = region.split('\n');
  const dist = buildDistanceMap(rows);
  let total = 0;

  rows.forEach((row, y) =>
    [...row].forEach((mark, x) => {
      if (mark === '@') {
        if (dist[y][x] === Infinity) {
          throw new Error(`Robot at ${x},${y} cannot reach a shelter`);
        }
        total += dist[y][x];
      }
    }),
  );

  return total;
};

const harvest = (inputPath: string): number => {
  const regions = fs.readFileSync(inputPath, 'utf-8').trim().split('\n\n');
  return regions.map(regionMoves).reduce((acc, v) => acc * v, 1);
};

export { harvest };

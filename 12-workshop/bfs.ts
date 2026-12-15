const DIRS = [
  [0, -1], // Up
  [0, 1], // Down
  [-1, 0], // Left
  [1, 0], // Right
] as const;

const bfs = (map: string[]) => {
  const h = map.length;
  const w = map[0].length;
  const dist = Array.from({ length: h }, () =>
    Array.from({ length: w }, () => Infinity),
  );
  const prev = Array.from<number, (Position | null)[]>({ length: h }, () =>
    Array.from({ length: w }, () => null),
  );
  const q: Position[] = [];

  for (let y = 0; y < h; y++) {
    if (map[y][0] === '.') {
      dist[y][0] = 0;
      q.push([0, y]);
    }
  }

  for (let head = 0; head < q.length; head++) {
    const [x, y] = q[head];

    if (x === w - 1) {
      const path: Position[] = [];
      let cur: Position | null = [x, y];
      while (cur) {
        path.push(cur);
        cur = prev[cur[1]][cur[0]];
      }
      return path.reverse();
    }

    for (const [dx, dy] of DIRS) {
      const nx = x + dx;
      const ny = y + dy;
      if (nx < 0 || nx >= w || ny < 0 || ny >= h) continue;
      if (map[ny][nx] === '#') continue;
      if (dist[ny][nx] !== Infinity) continue;
      dist[ny][nx] = dist[y][x] + 1;
      prev[ny][nx] = [x, y];
      q.push([nx, ny]);
    }
  }

  return [];
};

export { bfs };

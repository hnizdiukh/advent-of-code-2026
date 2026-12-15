// Part two: find the location named X.
//
// X never has its own "is at" / "is from" / "is between" line that can be
// followed forwards, and many names are described more than once. So instead of
// following definitions, treat every instruction as a linear equation and
// solve the whole system (separately for x and y, which share the same left side):
//
//   A is at x,y            ->  A           = (x, y)
//   A is +dx,+dy from B    ->  A - B       = (dx, dy)
//   A is between B and C   ->  2A - B - C  = (0, 0)
//
// The system has more names than equations, so not every name is fixed, but X
// is: after Gauss-Jordan elimination its row contains no free variable.

const EPS = 1e-9;

const getXCoordinates = (input: string[], target = 'X'): string => {
  const ids = new Map<string, number>();
  const id = (name: string) => {
    if (!ids.has(name)) ids.set(name, ids.size);
    return ids.get(name)!;
  };

  type Equation = { coef: Map<number, number>; x: number; y: number };
  const equations: Equation[] = input.map(line => {
    const coef = new Map<number, number>();
    const add = (name: string, value: number) =>
      coef.set(id(name), (coef.get(id(name)) ?? 0) + value);

    let m = /^(\w+) is at (-?\d+),(-?\d+)/.exec(line);
    if (m) {
      add(m[1], 1);
      return { coef, x: +m[2], y: +m[3] };
    }
    m = /^(\w+) is ([+-]\d+),([+-]\d+) from (\w+)/.exec(line);
    if (m) {
      add(m[1], 1);
      add(m[4], -1);
      return { coef, x: +m[2], y: +m[3] };
    }
    m = /^(\w+) is between (\w+) and (\w+)/.exec(line);
    if (m) {
      add(m[1], 2);
      add(m[2], -1);
      add(m[3], -1);
      return { coef, x: 0, y: 0 };
    }
    throw new Error('unknown instruction: ' + line);
  });

  const n = ids.size; // unknowns; columns n and n+1 hold the x and y right sides
  const rows = equations.map(({ coef, x, y }) => {
    const row = new Float64Array(n + 2);
    for (const [col, value] of coef) row[col] = value;
    row[n] = x;
    row[n + 1] = y;
    return row;
  });

  // Gauss-Jordan elimination with partial pivoting
  const pivotRowOfCol = new Map<number, number>();
  let r = 0;
  for (let col = 0; col < n && r < rows.length; col++) {
    let best = r;
    for (let i = r + 1; i < rows.length; i++) {
      if (Math.abs(rows[i][col]) > Math.abs(rows[best][col])) best = i;
    }
    if (Math.abs(rows[best][col]) < EPS) continue; // free variable

    [rows[r], rows[best]] = [rows[best], rows[r]];
    const pivot = rows[r][col];
    for (let k = col; k < n + 2; k++) rows[r][k] /= pivot;

    for (let i = 0; i < rows.length; i++) {
      const factor = rows[i][col];
      if (i === r || Math.abs(factor) < EPS) continue;
      for (let k = col; k < n + 2; k++) rows[i][k] -= factor * rows[r][k];
    }
    pivotRowOfCol.set(col, r);
    r++;
  }

  const col = ids.get(target);
  if (col === undefined) throw new Error(`${target} is never mentioned`);
  const row = pivotRowOfCol.get(col);
  if (row === undefined) throw new Error(`${target} is not determined`);
  for (let k = 0; k < n; k++) {
    if (k !== col && Math.abs(rows[row][k]) > EPS) {
      throw new Error(`${target} depends on other unknown locations`);
    }
  }

  return [rows[row][n], rows[row][n + 1]].map(Math.round).join();
};

export { getXCoordinates };

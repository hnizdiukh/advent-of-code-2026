const goal = 'SHOVEL';

type Point = [x: number, y: number];
type Between = [a: string, b: string];
type DiffFrom = [x: number, y: number, from: string];

const getCoordinates = (input: string[]): string => {
  const knownCoordinates = new Map<string, Point>();
  const unknown: [string, Between | DiffFrom][] = [];
  const q: [string, Between | DiffFrom][] = [];

  input.forEach(instruction => {
    const location = instruction.split(' ')[0];

    if (/ is at /.exec(instruction)) {
      const [, x, y] = /(\d+),(\d+)/.exec(instruction) || [];
      knownCoordinates.set(location, [+x, +y]);
      return;
    }
    if (/ is between/.exec(instruction)) {
      const [, a, b] = / is between (\w+) and (\w+)/.exec(instruction) || [];
      if (location === goal) {
        q.push([location, [a, b]]);
      }
      unknown.push([location, [a, b]]);
      return;
    }
    const [, x, y, from] =
      / is ([+-]\d+),([+-]\d+) from (\w+)/.exec(instruction) || [];
    if (location === goal) {
      q.push([location, [Number(x), Number(y), from]]);
    }
    unknown.push([location, [Number(x), Number(y), from]]);
  });

  const processQ = (current: [string, Between | DiffFrom]) => {
    const [loc, instructions] = current;

    if (knownCoordinates.has(loc)) {
      return null;
    }

    if (instructions.length === 3) {
      const known = knownCoordinates.get(instructions[2]);
      if (known) {
        knownCoordinates.set(loc, [
          known[0] + instructions[0],
          known[1] + instructions[1],
        ]);

        return null;
      }
      const next = unknown.find(v => v[0] === instructions[2]);
      if (next) {
        q.push(next);
      }

      return null;
    }

    if (instructions.length === 2) {
      const knownA = knownCoordinates.get(instructions[0]);
      const knownB = knownCoordinates.get(instructions[1]);

      if (knownA && knownB) {
        const x =
          (Math.max(Number(knownA[0]), Number(knownB[0])) +
            Math.min(Number(knownA[0]), Number(knownB[0]))) /
          2;
        const y =
          (Math.max(Number(knownA[1]), Number(knownB[1])) +
            Math.min(Number(knownA[1]), Number(knownB[1]))) /
          2;
        knownCoordinates.set(loc, [x, y]);
        return null;
      }
      const next1 = unknown.find(v => v[0] === instructions[0]);
      if (next1) {
        q.push(next1);
      }
      const next2 = unknown.find(v => v[0] === instructions[1]);
      if (next2) {
        q.push(next2);
      }
    }
  };

  while (q.length) {
    const current = q.shift();
    if (!current) {
      continue;
    }

    processQ(current);

    if (!knownCoordinates.has(goal) && current[0] === goal) {
      q.push(current);
    }
  }

  return knownCoordinates.get(goal)?.join() || '';
};

export { getCoordinates };

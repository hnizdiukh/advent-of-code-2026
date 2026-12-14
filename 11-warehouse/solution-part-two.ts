import * as fs from 'fs';

const solve = (inputPath: string): number => {
  const instructions = fs.readFileSync(inputPath, 'utf-8').trim().split('\n');
  let acc = 2026;
  instructions.forEach(instruction => {
    acc = parseInstuction(instruction, acc);
  });

  return acc;
};

const solvePartTwo = (inputPath: string): number => {
  const instructions = fs.readFileSync(inputPath, 'utf-8').trim().split('\n');

  const lastI = instructions.length - 1;
  let current: [number, number][] = [[2026, 2026]];

  for (let i = lastI; i >= 0; i--) {
    const instruction = instructions[i];
    const condition = / if acc ([><]) (-*\d+)/.exec(instruction);

    const next: [number, number][] = [];
    const add = (lo: number, hi: number) =>
      lo > hi ? null : next.push([lo, hi]);

    for (const [lo, hi] of current) {
      const a = parseInstuctionReverse(instruction, lo);
      const b = lo === hi ? a : parseInstuctionReverse(instruction, hi);
      const pLo = Math.min(a, b);
      const pHi = Math.max(a, b);

      if (!condition) {
        add(pLo, pHi);
      } else {
        const t = +condition[2];
        if (condition[1] === '>') {
          add(Math.max(pLo, t + 1), pHi);
          add(lo, Math.min(hi, t));
        } else {
          add(pLo, Math.min(pHi, t - 1));
          add(Math.max(lo, t), hi);
        }
      }
    }
    const sorted = next.sort((a, b) => a[0] - b[0]);
    const merged: [number, number][] = [];
    for (const [lo, hi] of sorted) {
      const last = merged[merged.length - 1];
      if (last && lo <= last[1] + 1) {
        last[1] = Math.max(last[1], hi);
      } else {
        merged.push([lo, hi]);
      }
    }
    current = merged;
  }

  let result = 0;
  for (const [lo, hi] of current) result += hi - lo + 1;

  return result;
};

const parseInstuctionReverse = (instruction: string, acc: number) => {
  const parts = instruction.replace('acc = ', '').split(' ');
  const [a, sign, b] = parts;
  if (!sign) return acc;

  if (a === 'acc') {
    return sign === '-' ? +b + acc : acc - +b;
  }
  return sign === '-' ? +a - acc : acc - +a;
};

const parseInstuction = (instruction: string, acc: number) => {
  const parts = instruction.replace('acc = ', '').split(' ');
  const [a, sign, b] = parts;
  if (!sign) return acc;

  const condition = / if acc ([><]) (-*\d+)/.exec(instruction);

  const match = condition && parseCondition(condition, acc);
  if (condition && !match) {
    return acc;
  }

  if (a === 'acc') {
    return sign === '-' ? acc - +b : acc + +b;
  }
  return sign === '-' ? +a - acc : +a + acc;
};

const parseCondition = (condition: RegExpExecArray, acc: number) => {
  let match = true;
  if (condition[1] === '>') {
    match = acc > +condition[2];
  }
  if (condition[1] === '<') {
    match = acc < +condition[2];
  }
  return match;
};

export { solve, solvePartTwo };

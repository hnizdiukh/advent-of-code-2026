// workshop
// rooms
// recursive or mundane
import path from 'path';
import { parse } from './parse.ts';
import { expand } from './expand.ts';
import { bfs } from './bfs.ts';

import { solve } from './solution.ts';

const rooms = parse(path.join(import.meta.dirname, 'input1.txt'));

const tests = [
  {
    fn: () => bfs(expand(rooms, 'T', 0)).length - 1,
    expected: 40,
  },
];

tests.forEach(({ fn, expected }, i) => {
  const result = fn();
  const ok = result === expected;
  console.log(
    `${ok ? '✅ PASS' : '❌ FAIL'} Fn: ${i + 1}, \nExpected: \n${expected} \nResult: \n${result}`,
  );
});

[
  { inputPath: 'input1.txt', expansions: 0, expected: 40 },
  { inputPath: 'input1.txt', expansions: 1, expected: 222 },
  { inputPath: 'input1.txt', expansions: 2, expected: 1168 },
  { inputPath: 'input1.txt', expansions: 8, expected: 19472200 },
].forEach(({ inputPath, expansions, expected }) => {
  const result = solve(path.join(import.meta.dirname, inputPath), expansions);
  console.log(
    `${result === expected ? '✅ PASS' : '❌ FAIL'} solve ${inputPath} x${expansions}: expected ${expected}, got ${result}`,
  );
});
console.log('answer:', solve(path.join(import.meta.dirname, 'input.txt')));

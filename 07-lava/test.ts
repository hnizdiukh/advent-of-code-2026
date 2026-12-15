import { getCoordinates } from './solution.ts';

const testCases = [
  {
    input: [
      'A is at 10606,13707',
      'B is +17,-161 from A',
      'C is -91,+60 from D',
      'E is at 10379,13888',
      'G is +0,-0 from H',
      'SHOVEL is between F and C',
      'F is at 9960,13817',
      'D is between E and B',
    ],
    expected: '10185,13797',
  },
  {
    input: ['SHOVEL is between A and B', 'A is at 10,10', 'B is at 12,12'],
    expected: '11,11',
  },
];

testCases.forEach(({ input, expected }) => {
  const result = getCoordinates(input);
  const ok = result === expected;
  console.log(
    `${ok ? '✅ PASS' : '❌ FAIL'} Input: ${input.slice(1, 15)}, Expected: ${expected}, Result: ${result}`,
  );
});

import fs from 'fs';
import path from 'path';
import { getXCoordinates } from './solution-part-two.ts';

const lines = fs
  .readFileSync(path.join(import.meta.dirname, 'input.txt'), 'utf-8')
  .trim()
  .split('\n');

[
  // sanity check: solving for SHOVEL this way must agree with part one
  { target: 'SHOVEL', expected: getCoordinates(lines) },
  { target: 'X', expected: '17387,11625' },
].forEach(({ target, expected }) => {
  const result = getXCoordinates(lines, target);
  console.log(
    `${result === expected ? '✅ PASS' : '❌ FAIL'} Part two ${target}: expected ${expected}, got ${result}`,
  );
});

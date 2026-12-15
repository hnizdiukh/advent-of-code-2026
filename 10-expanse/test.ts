import path from 'path';
import { harvest } from './solution-bfs.ts';

const testCases = [
  {
    inputPath: 'input.txt',
    expected: 39009484800,
  },
  {
    inputPath: 'input1.txt',
    expected: 48384,
  },
];

testCases.forEach(({ inputPath, expected }) => {
  const result = harvest(path.join(import.meta.dirname, inputPath));
  const ok = result === expected;
  console.log(
    `${ok ? '✅ PASS' : '❌ FAIL'} Input: ${inputPath}, Expected: ${expected}, Result: ${result}`,
  );
});

import { harvestPartTwo } from './solution-part-two.ts';

[
  { inputPath: 'input1.txt', expected: 21 * 16 * 34 },
  { inputPath: 'input.txt', expected: 805711872 },
].forEach(({ inputPath, expected }) => {
  const result = harvestPartTwo(path.join(import.meta.dirname, inputPath));
  console.log(
    `${result === expected ? '✅ PASS' : '❌ FAIL'} Part two ${inputPath}: expected ${expected}, got ${result}`,
  );
});

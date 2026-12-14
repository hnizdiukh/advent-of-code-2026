import path from 'path';
import { solve as solveV2, solvePartTwo } from './solution-part-two.ts';

const testCases = [
  {
    inputPath: 'input.txt',
    expected: 26325365,
  },
  {
    inputPath: 'input1.txt',
    expected: 3545,
  },
];

testCases.forEach(({ inputPath, expected }) => {
  const result = solveV2(path.join(import.meta.dirname, inputPath));
  const ok = result === expected;
  console.log(
    `${ok ? '✅ PASS' : '❌ FAIL'} Input: ${inputPath}, Expected: ${expected}, Result: ${result}`,
  );
});

const partTwotestCases = [
  {
    inputPath: 'input.txt',
    expected: 1,
  },
  {
    inputPath: 'input1.txt',
    expected: 40,
  },
];

partTwotestCases.forEach(({ inputPath, expected }) => {
  const result = solvePartTwo(path.join(import.meta.dirname, inputPath));
  const ok = result === expected;
  console.log(
    `${ok ? '✅ PASS' : '❌ FAIL'} Input: ${inputPath}, Expected: ${expected}, Result: ${result}`,
  );
});

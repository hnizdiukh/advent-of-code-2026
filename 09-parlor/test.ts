import path from 'path';
import { calculateTime } from './solution-v2.ts';

const testCases = [
  {
    inputPath: 'input1.txt',
    expected: 50104,
  },
  {
    inputPath: 'input2.txt',
    expected: 290521,
  },
  {
    inputPath: 'input3.txt',
    expected: 1853455,
  },
  {
    inputPath: 'input.txt',
    expected: 7959231106,
  },
];

testCases.forEach(({ inputPath, expected }) => {
  const result = calculateTime(path.join(import.meta.dirname, inputPath));
  const ok = result === BigInt(expected);
  console.log(
    `${ok ? '✅ PASS' : '❌ FAIL'} Input: ${inputPath}, Expected: ${expected}, Result: ${result}`,
  );
});

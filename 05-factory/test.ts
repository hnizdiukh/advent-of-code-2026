import { countReachableNumbers } from './solution.ts';
import { countUnlimitedReachableNumbers } from './solution-part2.ts';

const testCases = [
  {
    input: '[3] [6] [/3]',
    expected: 4350,
  },
  {
    input: '[*3] [*3]',
    expected: 0,
  },
  {
    input: '[123] [oct]',
    expected: 123419,
  },
  {
    input: '[9] [*9] [/2] [1->9] [oct] [bksp]',
    expected: 4268,
  },
];

testCases.forEach(({ input, expected }) => {
  const result = countReachableNumbers(input);
  const ok = result === expected;
  console.log(
    `${ok ? '✅ PASS' : '❌ FAIL'} Input: ${input}, Expected: ${expected}, Result: ${result}`,
  );
});

const unlimitedTestCases = [
  {
    input: '[9]',
    expected: 11106,
  },
  {
    input: '[9] [*9] [/2] [1->9] [oct] [bksp]',
    expected: 35332647,
  },
];

unlimitedTestCases.forEach(({ input, expected }) => {
  const result = countUnlimitedReachableNumbers(input);
  const ok = result === BigInt(expected);
  console.log(
    `${ok ? '✅ PASS' : '❌ FAIL'} Input: ${input}, Expected: ${expected}, Result: ${result}`,
  );
});

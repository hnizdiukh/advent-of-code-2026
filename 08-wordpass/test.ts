import { wordpass } from './solution-v2.ts';

const testCases = [
  {
    seed: '12345',
    start: 60,
    length: 8,
    expected: '43513254',
  },
  {
    seed: 'abcde',
    start: 100000000000060,
    length: 8,
    expected: 'edebcaac',
  },
  {
    seed: 'abcde',
    start: 100000000000060,
    length: 8,
    expected: 'edebcaac',
  },
  {
    seed: 'abcde',
    start: 1,
    length: 8,
    expected: 'abcdeacb',
  },
];

testCases.forEach(({ seed, start, length, expected }) => {
  const result = wordpass({
    seed,
    start,
    length,
  });
  const ok = result === expected;
  console.log(
    `${ok ? '✅ PASS' : '❌ FAIL'} Seed: ${seed}, Expected: ${expected}, Result: ${result}`,
  );
});

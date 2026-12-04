import { countInstructions } from './solution.ts';

const barcodes = [
  'rgbrgbrgbr',
  '?rv',
  'o??v???y',
  '??bg?v??',
  '??b?????',
  '???',
];

const testCases: {
  input: string[];
  expected: number;
}[] = [
  {
    input: barcodes,
    expected: 16,
  },
  {
    input: ['rgbrgbrgbr'],
    expected: 3,
  },
  {
    input: ['?rv'],
    expected: 2,
  },
  {
    input: ['o??v???y'],
    expected: 5,
  },
  {
    input: ['??bg?v??'],
    expected: 4,
  },
  {
    input: ['??b?????'],
    expected: 1,
  },
  {
    input: ['???'],
    expected: 1,
  },
];

testCases.forEach(({ input, expected }) => {
  const result = countInstructions(input);
  const ok = result === expected;
  console.log(
    `${ok ? '✅ PASS' : '❌ FAIL'} Input: ${input}, Expected: ${expected}, Result: ${result}`,
  );
});

const singleBarcodeCases = [
  {
    input: [
      'rro??',
      '?g',
      '?g???',
      '??r?????',
      '??g?',
      '??',
      'yy?v?o',
      '???v',
      'b?g??',
      '?y??v?or',
      '????r?o',
      '??',
      '?????',
      '?r??v?r',
    ],
    expected: 16,
  },
];

singleBarcodeCases.forEach(({ input, expected }) => {
  const result = countInstructions([input.join('')]);
  const ok = result === expected;
  console.log(
    `${ok ? '✅ PASS' : '❌ FAIL'} Input: ${input}, Expected: ${expected}, Result: ${result}`,
  );
});

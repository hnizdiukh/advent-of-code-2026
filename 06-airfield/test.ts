import { findMiddle, orient } from './solution.ts';

const testCases = [
  {
    input: ['7-8', '6-9,8', '1-4,6', '5-7,6,2', '9-2,4', '3-1', '8-3'],
    expected: '6',
  },
  {
    input: ['8-7', '6-9,8', '1-4,6', '5-7,6,2', '9-2,4', '1-3', '8-3'],
    expected: '6',
  },
  {
    input: ['8-7', '5-9,8', '1-4,5', '6-7,5,2', '9-2,4', '1-3', '8-3'],
    expected: '5',
  },
];

testCases.forEach(({ input, expected }) => {
  const result = findMiddle(input);
  const ok = result === expected;
  console.log(
    `${ok ? '✅ PASS' : '❌ FAIL'} Input: ${input.slice(1, 15)}, Expected: ${expected}, Result: ${result}`,
  );
});

type Point = [number, number];

const placeTestCases: {
  input: string[];
  targets: Record<'1' | '2' | '3', Point>;
  expected: Record<string, Point>;
}[] = [
  {
    input: ['7-8', '6-9,8', '1-4,6', '5-7,6,2', '9-2,4', '3-1', '8-3'],
    targets: { '1': [11, 20], '2': [10, 22], '3': [12, 20] },
    expected: {
      '4': [10, 20],
      '9': [10, 21],
      '2': [10, 22],
      '1': [11, 20],
      '6': [11, 21],
      '5': [11, 22],
      '3': [12, 20],
      '8': [12, 21],
      '7': [12, 22],
    },
  },
  {
    input: [
      '3-8',
      '1-3',
      '2-9',
      '4-9',
      '5-7,6,2',
      '1-4,6',
      '8-6',
      '9-6',
      '8-7',
    ],
    targets: { '1': [11, 20], '2': [10, 22], '3': [12, 20] },
    expected: { '7': [12, 22], '6': [11, 21], '4': [10, 20] },
  },
  {
    input: ['7-8', '6-9,8', '1-4,6', '5-7,6,2', '9-2,4', '3-1', '8-3'],
    targets: { '1': [11, 20], '2': [12, 22], '3': [10, 20] },
    expected: { '2': [12, 22], '3': [10, 20], '1': [11, 20], '7': [10, 22] },
  },
];

placeTestCases.forEach(({ input, targets, expected }) => {
  const place = orient(input, targets);
  Object.entries(expected).forEach(([id, [x, y]]) => {
    const [gx, gy] = place(id);
    const ok = gx === x && gy === y;
    console.log(
      `${ok ? '✅ PASS' : '❌ FAIL'} light ${id}: expected ${x},${y} got ${gx},${gy}`,
    );
  });
});

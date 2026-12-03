import { countRotatedTreeSquares, countTreeSquares } from './solution.ts';

const testCases = [
  {
    input: ['#...#', '....#', '.....', '.....', '....#'],
    expected: 0,
  },
  /* one square: */
  {
    input: ['#...#', '....#', '.....', '.....', '#...#'],
    expected: 1,
  },
  {
    input: ['.#..#', '.....', '.....', '.#..#', '.....'],
    expected: 1,
  },
  {
    input: ['.....', '.....', '.##..', '.##..', '.....'],
    expected: 1,
  },
  {
    input: ['#.###', '.##.#', '##.##', '.#.#.', '.##.#'],
    expected: 1,
  },
  // two squares:
  {
    input: ['#..#', '.##.', '.##.', '#..#'],
    expected: 2,
  },
  {
    input: ['#...#', '.....', '..#.#', '.....', '#.#.#'],
    expected: 2,
  },
  {
    input: [
      '#...#..',
      '.......',
      '..#...#',
      '.......',
      '#...#..',
      '.......',
      '..#...#',
    ],
    expected: 2,
  },
  {
    input: ['.##..', '.##.#', '.....', '#.##.', '..##.'],
    expected: 2,
  },
  // five squares:
  {
    input: ['#.#.#', '.....', '#.#.#', '.....', '#.#.#'],
    expected: 5,
  },
  // 30 squares:
  {
    input: ['#####', '#####', '#####', '#####', '#####'],
    expected: 30,
  },
];

testCases.forEach(({ input, expected }, index) => {
  const result = countTreeSquares(input);
  const ok = result === expected;

  setTimeout(() => {
    console.log(
      `${ok ? '✅ PASS' : '❌ FAIL'} Test case ${index + 1}: expected ${expected}, got ${result}`,
    );
  }, 0);
});

const rotatedTestCases = [
  {
    input: ['#...#', '....#', '.....', '.....', '#...#'],
    expected: 1,
  },
  {
    input: ['.#...', '....#', '.....', '#....', '...#.'],
    expected: 1,
  },
  {
    input: ['..#..', '.....', '#...#', '.....', '..#..'],
    expected: 1,
  },
  {
    input: ['...#.', '#....', '.....', '....#', '.#...'],
    expected: 1,
  },
  {
    input: [
      '....#..',
      '.......',
      '#......',
      '.......',
      '......#',
      '.......',
      '..#....',
    ],
    expected: 1,
  },
  {
    input: ['#.###', '.##.#', '##.##', '.#.#.', '.##.#'],
    expected: 5,
  },
  {
    input: [
      '#..#..#',
      '.......',
      '.......',
      '#..#..#',
      '.......',
      '.......',
      '#..#..#',
    ],
    expected: 6,
  },
  {
    input: [
      '#######',
      '#######',
      '#######',
      '#######',
      '#######',
      '#######',
      '#######',
    ],
    expected: 196,
  },
];

rotatedTestCases.forEach(({ input, expected }, index) => {
  const result = countRotatedTreeSquares(input);
  const ok = result === expected;

  setTimeout(() => {
    console.log(
      `${ok ? '✅ PASS' : '❌ FAIL'} Rotated test case ${index + 1}: expected ${expected}, got ${result}`,
    );
  }, 0);
});

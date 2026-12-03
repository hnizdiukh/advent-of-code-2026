import { getStepDistance, getDistance, rearrange } from './solution.ts';

const stepTestCases = [
  {
    start: 'r',
    destination: 'o',
    expectedDistance: 1,
  },
  {
    start: 'r',
    destination: 'y',
    expectedDistance: 2,
  },
  {
    start: 'b',
    destination: 'g',
    expectedDistance: 5,
  },
  {
    start: 'b',
    destination: 'b',
    expectedDistance: 6,
  },
  {
    start: 'v',
    destination: 'b',
    expectedDistance: 5,
  },
  {
    start: 'v',
    destination: 'v',
    expectedDistance: 6,
  },
  {
    start: 'r',
    destination: 'r',
    expectedDistance: 6,
  },
];

stepTestCases.forEach(({ start, destination, expectedDistance }) => {
  const distance = getStepDistance(start, destination);
  const ok = distance === expectedDistance;
  console.log(
    `${ok ? 'PASS' : 'FAIL'} Start: ${start}, Destination: ${destination}, Expected Distance: ${expectedDistance}, Calculated Distance: ${distance}`,
  );
});

const testCases: {
  program: string;
  expectedDistance: number;
}[] = [
  {
    program: 'obbvb',
    expectedDistance: 16,
  },
  {
    program: 'roygbv',
    expectedDistance: 11,
  },
  {
    program: 'vbgyor',
    expectedDistance: 30,
  },
  {
    program: 'vvvvvv',
    expectedDistance: 35,
  },
  {
    program: 'rrbbyy',
    expectedDistance: 32,
  },
];

testCases.forEach(({ program, expectedDistance }) => {
  const distance = getDistance(program);
  const ok = distance === expectedDistance;
  console.log(
    `${ok ? 'PASS' : 'FAIL'} Program: ${program}, Expected Distance: ${expectedDistance}, Calculated Distance: ${distance}`,
  );
});

// part two:
const rearrangedTestCases = [
  {
    input: 'rybryb',
    output: 'rrbbyy',
    distance: 32,
  },
  {
    input: 'vrvbvg',
    output: 'rvvvbg',
    distance: 33,
  },
  {
    input: 'groovyyoyo',
    distance: 55,
  },
  {
    input: 'roygbvroygbvroygbv',
    distance: 103,
  },
];

rearrangedTestCases.forEach(({ input, output, distance }) => {
  const rearrenged = rearrange(input);
  const ok = rearrenged === output;
  const gotDistance = getDistance(rearrenged);
  if (output) {
    console.log(
      `${ok ? '✅ PASS' : '❌ FAIL'} Input: ${input}, Expected: ${output}, Actual: ${rearrenged}`,
    );
  }
  console.log(
    `${distance === gotDistance ? '✅ PASS' : '❌ FAIL'} Expected d: ${distance}, Actual: ${gotDistance}`,
  );
});

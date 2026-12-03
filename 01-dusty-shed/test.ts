import {
  getMostCommonMultipliedv2,
  getLeastCommonMultipliedv2,
} from './solution-v2.ts';

const cases: [number[], number, number, number][] = [
  // list, count, expectedMost, expectedLeast
  [[2, 3, 5, 7, 7], 3, 42, 30], // tie in least bucket (2,3,5 all count 1)
  [[2, 2, 3, 3, 5], 3, 30, 30], // tie in most bucket (2,3 both count 2)
  [[1, 2, 3, 3], 3, 6, 6], // tie in least bucket
  [[4, 4, 6], 3, 24, 24], // count > distinct values
  [[5, 1, 1], 1, 1, 5], // count = 1
  [[9, 9, 9], 3, 9, 9], // single distinct value
  [[], 3, 1, 1], // empty list
];

for (const [list, count, most, least] of cases) {
  const m = getMostCommonMultipliedv2(list, count);
  const l = getLeastCommonMultipliedv2(list, count);
  const ok = m === most && l === least;
  console.log(ok ? '✅ PASS' : '❌ FAIL', JSON.stringify(list), {
    m,
    most,
    l,
    least,
  });
}

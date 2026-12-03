import { countRotatedTreeSquares, countTreeSquares } from './solution.ts';

const randomMap = (length: number): string[] => {
  const letters = '#.';
  const map = [];
  for (let j = 0; j < length; j++) {
    let row = '';
    for (let i = 0; i < length; i++) {
      row += letters[Math.floor(Math.random() * letters.length)];
    }
    map.push(row);
  }

  return map;
};

const inputs: [string, string[]][] = [
  ['random 100', randomMap(100)],
  // ['random 200', randomMap(200)],
];

const bench = (fn: () => unknown): number => {
  for (let i = 0; i < 20; i++) fn();

  let runs = 0;
  const start = performance.now();
  while (runs < 5) {
    const start = performance.now();
    fn();
    const end = performance.now();
    const elapsed = end - start;
    console.log(`Run ${runs + 1}: ${fmt(elapsed).padStart(10)}`);
    runs++;
  }
  const avgTime = (performance.now() - start) / runs;
  return avgTime;
};

const fmt = (ms: number): string =>
  ms < 1 ? `${(ms * 1000).toFixed(1)} µs` : `${ms.toFixed(2)} ms`;

for (const [label, input] of inputs) {
  console.log(`\n${label} (${input.length} rows)`);
  const t = bench(() => countTreeSquares(input));
  const t2 = bench(() => countRotatedTreeSquares(input));
  console.log(`  countTreeSquares avg ${fmt(t).padStart(10)}`);
  console.log(`  countRotatedTreeSquares avg ${fmt(t2).padStart(10)}`);
}

import * as v1 from './solution.ts';
import * as v2 from './solution-v2.ts';

const randomProgram = (length: number): string => {
  const letters = 'roygbv';
  let out = '';
  for (let i = 0; i < length; i++)
    out += letters[Math.floor(Math.random() * letters.length)];
  return out;
};

const inputs: [string, string][] = [
  ['random 10k', randomProgram(10_000)],
  ['random 1M', randomProgram(1_000_000)],
];

// Runs fn enough times to fill ~200ms after a warmup, returns avg ms per call.
const bench = (fn: () => unknown): number => {
  for (let i = 0; i < 20; i++) fn();

  let runs = 0;
  const start = performance.now();
  while (performance.now() - start < 200) {
    fn();
    runs++;
  }
  return (performance.now() - start) / runs;
};

const fmt = (ms: number): string =>
  ms < 1 ? `${(ms * 1000).toFixed(1)} µs` : `${ms.toFixed(2)} ms`;

for (const [label, input] of inputs) {
  console.log(`\n${label} (${input.length} chars)`);

  for (const name of ['getDistance', 'rearrange'] as const) {
    const r1 = v1[name](input);
    const r2 = v2[name](input);
    if (r1 !== r2) console.log(`  MISMATCH in ${name}: v1 and v2 disagree`);

    const t1 = bench(() => v1[name](input));
    const t2 = bench(() => v2[name](input));
    console.log(
      `  ${name.padEnd(12)} v1 ${fmt(t1).padStart(10)}   v2 ${fmt(t2).padStart(10)}   ${(t1 / t2).toFixed(1)}x`,
    );
  }
}

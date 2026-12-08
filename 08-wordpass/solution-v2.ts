const wordpass = ({
  seed,
  length,
  start,
}: {
  seed: string;
  length: number;
  start: number;
}): string => {
  let result = '';
  for (let offset = 0; offset < length; offset++) {
    result += getCharAt(seed, start - 1 + offset);
  }
  return result;
};

const getCharAt = (seed: string, index: number): string => {
  let i = index;
  const L = seed.length;

  while (i >= L) {
    const n = Math.floor((1 + Math.sqrt(1 + 8 * (i - L))) / 2);
    const k = i - L - ((n - 1) * n) / 2;
    i = 2 * n - 2 - k;
  }

  return seed[i];
};

export { wordpass };

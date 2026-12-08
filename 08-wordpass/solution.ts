const wordpass = ({
  seed,
  length,
  start,
}: {
  seed: string;
  length: number;
  start: number;
}): string => {
  let n = 1;
  let newPass = move(seed, n);
  while (newPass.length < length || newPass.length < start - 1 + length) {
    n++;
    newPass = move(newPass, n);
  }

  return newPass.slice(start - 1, start - 1 + length);
};

const move = (password: string, n: number) => {
  const copyPart = password.slice(n - 1, n - 1 + n);
  console.log(n, copyPart, n - 1, n - 1 + n);
  const copyReverted = copyPart.split('').reverse().join('');
  return password + copyReverted;
};

export { wordpass };

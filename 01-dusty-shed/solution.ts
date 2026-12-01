const list = [
  57, 57, 55, 57, 76, 78, 57, 45, 43, 78, 43, 76, 43, 78, 57, 45, 57, 76, 43,
  43, 76,
];

const getMostCommonMultiplied = (list: number[], count = 3): number => {
  const map = new Map<number, number>();
  list.forEach(num => {
    map.set(num, (map.get(num) || 0) + 1);
  });

  const mostCommon = Array.from(map.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, count);

  let result = 1;
  mostCommon.forEach(([num]) => {
    result *= num;
  });

  return result;
};

const getLeastCommonMultiplied = (list: number[], count = 3): number => {
  const map = new Map<number, number>();
  list.forEach(num => {
    map.set(num, (map.get(num) || 0) + 1);
  });

  const leastCommon = Array.from(map.entries())
    .sort((a, b) => a[1] - b[1])
    .slice(0, count);

  let result = 1;
  leastCommon.forEach(([num]) => {
    result *= num;
  });

  return result;
};

console.log('most:', getMostCommonMultiplied(list));
console.log('least:', getLeastCommonMultiplied(list));

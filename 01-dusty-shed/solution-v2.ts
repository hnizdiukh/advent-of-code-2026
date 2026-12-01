const listv2 = [
  57, 57, 55, 57, 76, 78, 57, 45, 43, 78, 43, 76, 43, 78, 57, 45, 57, 76, 43,
  43, 76,
];

const buildBuckets = (list: number[]): number[][] => {
  const map = new Map<number, number>();
  list.forEach(num => {
    map.set(num, (map.get(num) || 0) + 1);
  });

  const buckets: number[][] = Array.from({ length: list.length + 1 }, () => []);

  map.forEach((count, num) => {
    buckets[count].push(num);
  });
  return buckets;
};

export const getMostCommonMultipliedv2 = (list: number[], count = 3): number => {
  const buckets = buildBuckets(list);

  let result = 1;
  let found = 0;

  for (let i = buckets.length - 1; i >= 0; i--) {
    for (const num of buckets[i]) {
      if (found >= count) {
        break;
      }
      result *= num;
      found++;
    }
  }

  return result;
};

export const getLeastCommonMultipliedv2 = (list: number[], count = 3): number => {
  const buckets = buildBuckets(list);

  let result = 1;
  let found = 0;
  buckets.forEach(numbers => {
    numbers.forEach(num => {
      if (found >= count) {
        return;
      }
      result *= num;
      found++;
    });
  });

  return result;
};

console.log('most:', getMostCommonMultipliedv2(listv2, 3));
console.log('least:', getLeastCommonMultipliedv2(listv2, 3));

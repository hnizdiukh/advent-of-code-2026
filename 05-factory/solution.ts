import { press } from './helpers.ts';

const countReachableNumbers = (buttons: string): number => {
  const buttonList = buttons.split(' ');
  const distinctCombination = new Set<number>([]);

  const combinations = getCombinations(buttonList);

  for (const combination of combinations) {
    let currentNumber = 0;
    for (const button of combination) {
      currentNumber = press(currentNumber, button);
    }
    distinctCombination.add(currentNumber);
  }

  const combinationsSum = [...distinctCombination.values()].reduce(
    (prev, v) => prev + v,
    0,
  );
  return combinationsSum;
};

const getCombinations = (arr: string[]) => {
  const result: string[][] = [];

  if (arr.length <= 1) {
    return [arr];
  }

  if (arr.length === 2) {
    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length; j++) {
        result.push([arr[i], arr[j]]);
      }
    }
    return result;
  }

  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length; j++) {
      for (let k = 0; k < arr.length; k++) {
        result.push([arr[i], arr[j], arr[k]]);
      }
    }
  }

  return result;
};

export { countReachableNumbers };

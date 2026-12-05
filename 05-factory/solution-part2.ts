// the fancy microwave's screen can only display at most four digits.
// As a safety feature, if a button would cause the value displayed by the screen to exceed four digits, that button instead does nothing.

import { press } from './helpers.ts';

const countUnlimitedReachableNumbers = (buttons: string): bigint => {
  const buttonList = buttons.split(' ');

  const visited = new Set<number>([0]);
  const queue = [0];

  while (queue.length) {
    const current = queue.shift();

    if (typeof current === 'undefined') {
      break;
    }

    for (const button of buttonList) {
      const next = press(current, button);

      if (next > 9999) {
        continue;
      }

      if (!visited.has(next)) {
        visited.add(next);
        queue.push(next);
      }
    }
  }

  return [...visited].reduce((sum, v) => sum + BigInt(v), 0n);
};

export { countUnlimitedReachableNumbers };

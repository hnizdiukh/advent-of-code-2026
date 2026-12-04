const countInstructions = (barcodes: string[]): number => {
  let total = 0;
  for (let barcode of barcodes) {
    let k = 1;

    while (k <= barcode.length) {
      if (testInstruction(barcode, k)) {
        total += k;
        break;
      }
      k++;
    }
  }
  return total;
};

const testInstruction = (barcode: string, k: number): boolean => {
  const slots: string[] = [];

  for (let i = 0; i < barcode.length; i++) {
    const slot = i % k;
    const color = barcode[i];

    if (color === '?') {
      continue;
    }

    if (slots[slot] && slots[slot] !== color) {
      return false;
    }

    slots[slot] = color;
  }

  return true;
};

export { countInstructions };

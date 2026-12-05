const appendButton = (number: number, A: number): number => {
  return number === 0 ? A : Number('' + number + A);
};

const multiplyButton = (number: number, A: number): number => {
  return number * A;
};

const divideButton = (number: number, A: number): number => {
  return Math.floor(number / A);
};

const replaceButton = (number: number, A: number, B: number): number => {
  const str = number
    .toString()
    .replace(new RegExp(A.toString(), 'g'), B.toString());
  return Number(str);
};

const octalButton = (number: number): number => {
  return +number.toString(8);
};

const backspaceButton = (number: number): number => {
  const str = number.toString();
  if (str.length <= 1) {
    return 0;
  }
  return Number(str.slice(0, -1));
};

const press = (number: number, button: string): number => {
  // [oct]: When pressed, replaces the displayed value with the digits of its octal representation. If the screen currently shows 123, pushing [oct] would change the value to 173; pushing [oct] a second time would change the value to 255.
  if (button === '[oct]') {
    return octalButton(number);
  }
  // [bksp]: When pressed, removes the rightmost digit of the displayed value. (If the displayed value only had one digit, the value becomes 0 instead.) If the screen currently shows 26, pushing [bksp] would change the value to 2; pushing [bksp] a second time would change the value to 0, and pushing [bksp] again would leave the value as 0.
  if (button === '[bksp]') {
    return backspaceButton(number);
  }
  // [*A]: When pressed, multiplies the displayed value by A. If the screen currently shows 0, pushing [*11] once would leave the value as 0; if the screen currently shows 123, pushing [*11] would change the value to 1353.
  if (button.startsWith('[*')) {
    const A = parseInt(button.slice(2, -1));
    return multiplyButton(number, A);
  }
  // [/A]: When pressed, divides the displayed value by A, rounded down. If the screen currently shows 118, pushing [/7] would change the value to 16; pushing [/7] again would change the value to 2.
  if (button.startsWith('[/')) {
    const A = parseInt(button.slice(2, -1));
    return divideButton(number, A);
  }
  // [A->B]: When pressed, replaces all instances of A in the displayed value with B. If the screen currently shows 101, pushing [1->8] would change the value to 808. If the screen currently shows 0, pushing [0->8] would change the value to 8.
  if (button.includes('->')) {
    const [A, B] = button.slice(1, -1).split('->').map(Number);
    return replaceButton(number, A, B);
  }
  // [A]: When pressed, appends A to the displayed value. (If the displayed value was 0, it is replaced with A instead.) So, if the screen currently shows 0, pushing [3] once would change the value to 3, and pushing it a second time would change the value to 33.
  const A = parseInt(button.slice(1, -1));
  return appendButton(number, A);
};

export { press };

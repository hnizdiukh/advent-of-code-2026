import * as fs from 'fs';

const solve = (inputPath: string): number => {
  const instructions = fs.readFileSync(inputPath, 'utf-8').trim().split('\n');
  let acc = 2026;
  instructions.forEach(instruction => {
    const condition = / if acc ([><]) (-*\d+)/.exec(instruction);

    if (condition) {
      instruction = parseCondition(instruction, condition, acc);
    }

    acc = eval(instruction);
  });
  return acc;
};

const parseCondition = (
  instruction: string,
  condition: RegExpExecArray,
  acc: number,
) => {
  let correctInstuction = instruction.split(' if ')[0];
  let match = true;
  if (condition[1] === '>') {
    match = acc > +condition[2];
  }
  if (condition[1] === '<') {
    match = acc < +condition[2];
  }
  return match ? correctInstuction : 'acc = acc';
};

export { solve };

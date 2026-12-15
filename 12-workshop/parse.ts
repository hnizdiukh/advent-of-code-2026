import * as fs from 'fs';

const parse = (inputPath: string) => {
  const input = fs.readFileSync(inputPath, 'utf-8');

  return parseText(input);
};

const parseText = (input: string) => {
  const rooms = input.trim().split('\n\n\n');
  const roomsMap = new Map<
    string,
    { recursive: string[]; mundane: string[] }
  >();

  rooms.forEach(room => {
    const [label, recursive, mundane] = room.split('\n\n');
    const match = /"(.)"/.exec(label);
    roomsMap.set((match && match[1]) || label, {
      recursive: recursive.split('\n'),
      mundane: mundane.split('\n'),
    });
  });

  return roomsMap;
};

export { parse, parseText };

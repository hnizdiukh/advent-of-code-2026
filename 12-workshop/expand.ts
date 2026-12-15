const expand = (rooms: Rooms, root: string, depth: number): string[] => {
  const room = rooms.get(root);
  if (!room) throw new Error('no room ' + root);

  const substitute = (
    grid: string[],
    pick: (name: string) => string[],
  ): string[] => {
    const size = pick(grid[0][0]).length;
    const out: string[] = [];
    for (let r = 0; r < grid.length * size; r++) {
      let row = '';
      for (let c = 0; c < grid[0].length * size; c++) {
        const name = grid[Math.floor(r / size)][Math.floor(c / size)];
        row += pick(name)[r % size][c % size];
      }
      out.push(row);
    }
    return out;
  };

  let names = room.recursive;
  for (let i = 0; i < depth; i++) {
    names = substitute(names, n => rooms.get(n)!.recursive);
  }
  return substitute(names, n => rooms.get(n)!.mundane);
};

export { expand };

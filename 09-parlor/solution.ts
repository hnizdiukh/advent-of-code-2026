import fs from 'fs';

type BoardItem = {
  shape: string;
  possibleShapes?: string[];
};

type Board = BoardItem[][];

const solve = (board: Board) => {
  const newBoard: Board = [];
  const height = board.length;
  const width = board[0].length;
  board.forEach((row, y) => {
    const boardRow: BoardItem[] = [];
    row.forEach((position, x) =>
      boardRow.push(
        predictShape({
          position: position.shape,
          possibleShapes: position.possibleShapes,
          x,
          y,
          width,
          height,
          board,
        }),
      ),
    );
    newBoard.push(boardRow);
  });
  return newBoard;
};

const calculateTime = (inputPath: string): bigint => {
  const inputRaw = fs.readFileSync(inputPath, 'utf-8');
  const input = inputRaw.split('\n');

  const rawBoard: Board = input.map(row =>
    row.split('').map(v => ({
      shape: v,
    })),
  );

  let board = solve(rawBoard);
  let unsolved = calculateUnsolvedPositions(board);
  let prev = 0;
  do {
    prev = unsolved;
    board = solve(board);
    unsolved = calculateUnsolvedPositions(board);
  } while (unsolved > 0 && unsolved < prev);

  const total = board.flatMap((row, y) =>
    row.reduce((sum, item, x) => {
      const c = calculateShape({ shape: item.shape, x, y });
      return sum + c;
    }, BigInt(0)),
  );

  return total.reduce((v, s) => v + s, BigInt(0));
};

const BASE_TIME: Record<string, number> = {
  '|': 2,
  '-': 3,
  F: 5,
  '7': 7,
  L: 11,
  J: 13,
};

const calculateShape = ({
  shape,
  x,
  y,
}: {
  shape: string;
  x: number;
  y: number;
}): bigint => {
  const ms = BASE_TIME[shape] ?? 0;
  const factor = y + 1 + x * 1000;
  return BigInt(ms * factor);
};

const calculateUnsolvedPositions = (board: Board): number => {
  const unsolved = board.flatMap(row =>
    row.reduce((sum, v) => {
      if (v.shape === '.') {
        return sum + 1 + (v.possibleShapes?.length || 0);
      }
      return sum;
    }, 0),
  );
  return unsolved.reduce((s, v) => s + v, 0);
};

const predictShape = ({
  position,
  x,
  y,
  width,
  height,
  board,
  possibleShapes,
}: {
  position: string;
  x: number;
  y: number;
  width: number;
  height: number;
  board: Board;
  possibleShapes?: string[];
}): BoardItem => {
  if (position !== '.') {
    return {
      shape: position,
    };
  }

  if (possibleShapes?.length === 1) {
    return {
      shape: possibleShapes[0],
    };
  }

  const leftShape = board?.[y]?.[x - 1]?.shape;
  const rightShape = board?.[y]?.[x + 1]?.shape;
  const bottomShape = board?.[y + 1]?.[x]?.shape;
  const topShape = board?.[y - 1]?.[x]?.shape;

  const excludedShapes: string[] = [];
  if ([rightShape, leftShape].includes('F')) {
    excludedShapes.push('F');
  }
  if ([rightShape, leftShape].includes('7')) {
    excludedShapes.push('7');
  }
  // disconnected with bottom
  if (['#', '7', 'F', '-'].includes(bottomShape)) {
    excludedShapes.push('7');
    excludedShapes.push('F');
    excludedShapes.push('|');
  }
  // disconnected with top
  if (['#', 'L', 'J', '-'].includes(topShape)) {
    excludedShapes.push('J');
    excludedShapes.push('L');
    excludedShapes.push('|');
  }
  // connected with top
  if (['F', '7', '|'].includes(topShape)) {
    excludedShapes.push('-');
    excludedShapes.push('7');
    excludedShapes.push('F');
  }
  // connected with bottom
  if (['|', 'L', 'J'].includes(bottomShape)) {
    excludedShapes.push('-');
    excludedShapes.push('L');
    excludedShapes.push('J');
  }

  // disconnected right
  if (['F', '#', 'L', '|'].includes(rightShape)) {
    excludedShapes.push('-');
    excludedShapes.push('L');
    excludedShapes.push('F');
  }

  // disconnected left
  if (['7', '#', 'J', '|'].includes(leftShape)) {
    excludedShapes.push('-');
    excludedShapes.push('J');
    excludedShapes.push('7');
  }

  // connected left
  if (['L', '-', 'F'].includes(leftShape)) {
    excludedShapes.push('F');
    excludedShapes.push('L');
    excludedShapes.push('|');
  }

  // connected right
  if (['7', '-', 'J'].includes(rightShape)) {
    excludedShapes.push('J');
    excludedShapes.push('7');
    excludedShapes.push('|');
  }

  if (
    ['-', 'F', 'L'].includes(leftShape) &&
    ['J', '7', '-'].includes(rightShape)
  ) {
    return {
      shape: '-',
    };
  }
  if (
    ['|', 'F', '7'].includes(topShape) &&
    ['|', 'J', 'L'].includes(bottomShape)
  ) {
    return {
      shape: '|',
    };
  }

  // up row
  if (y === 0) {
    if (x === 0) {
      return {
        shape: 'F',
      };
    }
    if (x === width - 1) {
      return {
        shape: '7',
      };
    }
    if (rightShape === '#') {
      return {
        shape: '7',
      };
    }
    if (leftShape === '#') {
      return {
        shape: 'F',
      };
    }
    const possibleShapes = ['-', 'F', '7'];

    return {
      shape: position,
      possibleShapes: possibleShapes.filter(s => !excludedShapes.includes(s)),
    };
  }

  // left col
  if (x === 0) {
    if (y === height - 1) {
      return {
        shape: 'L',
      };
    }
    if (rightShape === '#') {
      return {
        shape: '|',
      };
    }
    if (topShape === '#') {
      return {
        shape: 'F',
      };
    }
    if (bottomShape === '#') {
      return {
        shape: 'L',
      };
    }
    const possibleShapes = ['|', 'F', 'L'];

    return {
      shape: position,
      possibleShapes: possibleShapes.filter(s => {
        return !excludedShapes.includes(s);
      }),
    };
  }

  // right col
  if (x === width - 1) {
    if (y === height - 1) {
      return {
        shape: 'J',
      };
    }
    if (['#', '|', 'J', '7'].includes(leftShape)) {
      return {
        shape: '|',
      };
    }
    if (['#', '-', 'J'].includes(topShape)) {
      return {
        shape: '7',
      };
    }
    if (['#', '7', '-'].includes(bottomShape)) {
      return {
        shape: 'J',
      };
    }
    return {
      shape: position,
      possibleShapes: ['|', 'J', '7'].filter(s => {
        return !excludedShapes.includes(s);
      }),
    };
  }

  // bottom row
  if (y === height - 1) {
    if (leftShape === '#') {
      return {
        shape: 'L',
      };
    }
    if (rightShape === '#') {
      return {
        shape: 'J',
      };
    }
    if (topShape === '#') {
      return {
        shape: '-',
      };
    }
    return {
      shape: position,
      possibleShapes: ['-', 'L', 'J'].filter(s => {
        return !excludedShapes.includes(s);
      }),
    };
  }

  return {
    shape: position,
    possibleShapes: ['-', '|', 'J', 'L', 'F', '7'].filter(s => {
      return !excludedShapes.includes(s);
    }),
  };
};

export { calculateTime };

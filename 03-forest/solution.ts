class Forest {
  private readonly map: Uint8Array;
  private squares: number;
  private readonly length: number;

  constructor(map: string[]) {
    this.length = Math.sqrt(map.join('').length);
    this.map = new Uint8Array(
      map
        .join('')
        .split('')
        .map(c => (c === '#' ? 1 : 0)),
    );
    this.squares = 0;
  }

  private getIsTree(x: number, y: number): boolean {
    const n = this.length;
    if (x < 0 || y < 0 || x >= n || y >= n) {
      return false;
    }
    return this.map[x * n + y] === 1;
  }

  private findTreeSquareCorners(x: number, y: number, uprightOnly = false) {
    for (let i = x + 1; i < this.length; i++) {
      const stepX = i - x;

      const jEnd = uprightOnly
        ? y + 1
        : Math.min(this.length, y + this.length - i);

      for (let j = y; j < jEnd; j++) {
        const stepY = j - y;
        const isBelowTree = this.getIsTree(i, j);
        if (!isBelowTree) {
          continue;
        }

        const isRotatedSquare = this.checkRotatedTreeBottomCorners(
          i,
          j,
          stepX,
          stepY,
        );
        if (!isRotatedSquare) {
          continue;
        }
        this.squares++;
      }
    }
  }

  private checkRotatedTreeBottomCorners(
    x: number,
    y: number,
    xStep: number,
    yStep: number,
  ): boolean {
    const leftCorner = this.getIsTree(x + yStep - xStep, y - xStep - yStep);
    const rightCorner = this.getIsTree(x + yStep, y - xStep);
    return rightCorner && leftCorner;
  }

  public countTreeSquares(): number {
    this.squares = 0;
    for (let x = 0; x < this.length; x++) {
      for (let y = 0; y < this.length; y++) {
        if (!this.getIsTree(x, y)) {
          continue;
        }
        this.findTreeSquareCorners(x, y, true);
      }
    }
    return this.squares;
  }

  public countRotatedTreeSquares(): number {
    this.squares = 0;
    for (let x = 0; x < this.length; x++) {
      for (let y = 0; y < this.length; y++) {
        if (!this.getIsTree(x, y)) {
          continue;
        }
        this.findTreeSquareCorners(x, y, false);
      }
    }
    return this.squares;
  }
}

const countTreeSquares = (map: string[]): number => {
  const forest = new Forest(map);
  return forest.countTreeSquares();
};

const countRotatedTreeSquares = (map: string[]): number => {
  const forest = new Forest(map);
  return forest.countRotatedTreeSquares();
};

export { countTreeSquares, countRotatedTreeSquares };

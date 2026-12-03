class Forest {
  private readonly map: Uint8Array;
  private readonly length: number;

  constructor(map: string[]) {
    this.length = map.length;
    this.map = new Uint8Array(
      map
        .join('')
        .split('')
        .map(c => (c === '#' ? 1 : 0)),
    );
  }

  private getIsTree(x: number, y: number): boolean {
    const n = this.length;
    if (x < 0 || y < 0 || x >= n || y >= n) {
      return false;
    }
    return this.map[x * n + y] === 1;
  }

  private countSquaresFrom(x: number, y: number, uprightOnly = false): number {
    let count = 0;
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

        const hasOtherCorners = this.checkOtherCorners(i, j, stepX, stepY);
        if (!hasOtherCorners) {
          continue;
        }
        count++;
      }
    }
    return count;
  }

  private checkOtherCorners(
    x: number,
    y: number,
    xStep: number,
    yStep: number,
  ): boolean {
    const leftCorner = this.getIsTree(x + yStep - xStep, y - xStep - yStep);
    const rightCorner = this.getIsTree(x + yStep, y - xStep);
    return rightCorner && leftCorner;
  }

  public countTreeSquares(uprightOnly: boolean): number {
    let squares = 0;
    for (let x = 0; x < this.length; x++) {
      for (let y = 0; y < this.length; y++) {
        if (!this.getIsTree(x, y)) {
          continue;
        }
        squares += this.countSquaresFrom(x, y, uprightOnly);
      }
    }
    return squares;
  }
}

const countTreeSquares = (map: string[]): number => {
  const forest = new Forest(map);
  return forest.countTreeSquares(true);
};

const countRotatedTreeSquares = (map: string[]): number => {
  const forest = new Forest(map);
  return forest.countTreeSquares(false);
};

export { countTreeSquares, countRotatedTreeSquares };

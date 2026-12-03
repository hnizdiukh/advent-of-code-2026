type Coordinate = string; // x:4 y:3 -> '00004,00003,'

class Forest {
  private map: string[];
  public trees: Map<Coordinate, Tree>;
  public squares: number;
  public rotatedSquares: number;

  constructor(map: string[]) {
    this.map = map;
    this.trees = this.convertMapToTrees(map);
    this.squares = 0;
    this.rotatedSquares = 0;
  }

  treeId(x: number, y: number): string {
    const padLength = this.length > 10 ? 5 : 2;
    const pad = (num: number) => num.toString().padStart(padLength, '0');
    return '' + pad(x) + ',' + pad(y);
  }

  private convertMapToTrees(map: string[]) {
    const mapArray = map.map(row => row.split(''));
    const trees: typeof this.trees = new Map();

    for (let x = 0; x < this.length; x++) {
      for (let y = 0; y < this.length; y++) {
        const isTree = mapArray[x][y] === '#';
        const tree = new Tree(x, y, isTree);
        trees.set(this.treeId(x, y), tree);
      }
    }

    return trees;
  }

  get length(): number {
    return this.map.length;
  }

  getTree(x: number, y: number): Tree | null {
    return this.trees.get(this.treeId(x, y)) || null;
  }

  isTree(x: number, y: number): boolean {
    const tree = this.getTree(x, y);
    return tree?.isTree || false;
  }

  findTreeSquareCorners(x: number, y: number) {
    for (let i = x + 1; i <= this.length - 1; i++) {
      const tree = this.getTree(i, y);
      const isTree = tree?.isTree;

      if (!isTree) {
        continue;
      }

      const step = i - x;
      const bottomRightTree = this.isTree(x + step, y + step);
      if (!bottomRightTree) {
        continue;
      }
      const bottomLeftTree = this.isTree(x, y + step);
      if (!bottomLeftTree) {
        continue;
      }

      this.squares++;
    }
  }

  findRotatedTreeSquareCorners(x: number, y: number) {
    for (let i = x + 1; i < this.length; i++) {
      const tree = this.getTree(i, y);
      const isTree = tree?.isTree;
      const stepX = i - x;

      for (let j = y + 1; j < this.length; j++) {
        const stepY = j - y;
        const belowTree = this.getTree(i, j);
        const isBelowTree = belowTree?.isTree;
        if (!isBelowTree) {
          continue;
        }

        const isRotatedSquare = this.checkRotatedTreeBottomCorners(
          belowTree,
          stepX,
          stepY,
        );
        if (!isRotatedSquare) {
          continue;
        }
        this.rotatedSquares++;
      }

      if (!isTree) {
        continue;
      }

      const bottomRightTree = this.isTree(x + stepX, y + stepX);
      if (!bottomRightTree) {
        continue;
      }
      const bottomLeftTree = this.isTree(x, y + stepX);
      if (!bottomLeftTree) {
        continue;
      }
      this.rotatedSquares++;
    }
  }

  checkRotatedTreeBottomCorners(
    tree: Tree,
    xStep: number,
    yStep: number,
  ): boolean {
    const leftCorner = this.getTree(
      tree.x + yStep - xStep,
      tree.y - xStep - yStep,
    );
    const rightCorner = this.getTree(tree.x + yStep, tree.y - xStep);
    return (rightCorner?.isTree && leftCorner?.isTree) ?? false;
  }

  public countTreeSquares(): number {
    for (let x = 0; x < this.length; x++) {
      for (let y = 0; y < this.length; y++) {
        if (!this.isTree(x, y)) {
          continue;
        }
        this.findTreeSquareCorners(x, y);
      }
    }
    return this.squares;
  }

  public countRotatedTreeSquares(): number {
    for (let x = 0; x < this.length; x++) {
      for (let y = 0; y < this.length; y++) {
        if (!this.isTree(x, y)) {
          continue;
        }
        this.findRotatedTreeSquareCorners(x, y);
      }
    }
    return this.rotatedSquares;
  }
}

class Tree {
  public isTree: boolean;
  public x: number;
  public y: number;

  constructor(x: number, y: number, isTree: boolean) {
    this.isTree = isTree;
    this.x = x;
    this.y = y;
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

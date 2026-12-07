type TowerNodes = Map<string, Set<string>>;

const bfs = (nodes: TowerNodes, root: string) => {
  const dist = new Map<string, number>([[root, 0]]);
  const q: string[] = [root];

  for (let current of q) {
    const connectedNodes = [...(nodes.get(current) || [])];
    connectedNodes.forEach(next => {
      if (!dist.has(next)) {
        dist.set(next, dist.get(current)! + 1);
        q.push(next);
      }
    });
  }

  return dist;
};

const untangle = (input: string[]): TowerNodes => {
  const towerNodes: TowerNodes = new Map();
  input.forEach(relation => {
    const [root, towersStr] = relation.split('-');
    const towers = towersStr.split(',');
    const connectedTowers = new Set(towers);
    if (towerNodes.has(root)) {
      towerNodes.get(root)?.forEach(v => connectedTowers.add(v));
    }
    towerNodes.set(root, connectedTowers);

    towers.forEach(node => {
      const connection = towerNodes.get(node) ?? new Set([]);
      connection.add(root);
      towerNodes.set(node, connection);
    });
  });
  return towerNodes;
};

const getCorners = (towerNodes: TowerNodes) =>
  [...towerNodes].filter(([, nodes]) => nodes.size === 2);

const findMiddle = (input: string[]): string => {
  const towerNodes = untangle(input);

  const n = Math.sqrt(towerNodes.size);

  const corners = getCorners(towerNodes);

  const dists = corners.map(([corner]) => bfs(towerNodes, corner));

  for (let [tower] of towerNodes) {
    const values = dists.map(dist => dist.get(tower) || 0);
    if (values.every(v => v === n - 1)) {
      return tower;
    }
  }

  return '';
};

const orient = (input: string[], targets: Record<string, number[]>) => {
  const towerNodes = untangle(input);

  const n = Math.sqrt(towerNodes.size);

  const corners = getCorners(towerNodes);

  const dists = corners.map(([corner]) => bfs(towerNodes, corner));

  const cornerA = dists[0];

  const cornerB = dists.find((v, i) => {
    if (cornerA.get(corners[i][0]) === n - 1) {
      return true;
    }
  });

  const local = (id: string): [number, number] => {
    const a = cornerA.get(id);
    const b = cornerB?.get(id);
    if (a === undefined || b === undefined) {
      return [0, 0];
    }
    const row = (a + b - (n - 1)) / 2;
    const col = (a - b + (n - 1)) / 2;
    return [row, col];
  };

  type TransformFn = (([r, c]: [number, number]) => number[])[];

  const transforms: TransformFn = [
    ([r, c]) => [r, c],
    ([r, c]) => [r, -c],
    ([r, c]) => [-r, c],
    ([r, c]) => [-r, -c],
    ([r, c]) => [c, r],
    ([r, c]) => [c, -r],
    ([r, c]) => [-c, r],
    ([r, c]) => [-c, -r],
  ];

  const p1 = local('1');

  const bestTransform = transforms.find(transform => {
    const a1 = transform(p1);
    return ['2', '3'].every(id => {
      const a = transform(local(id));
      return (
        a[0] - a1[0] === targets[id][0] - targets['1'][0] &&
        a[1] - a1[1] === targets[id][1] - targets['1'][1]
      );
    });
  });

  if (!bestTransform) throw new Error('no orientation matches the targets');

  const shiftX = targets['1'][0] - bestTransform(local('1'))[0];
  const shiftY = targets['1'][1] - bestTransform(local('1'))[1];

  const place = (id: string): [x: number, y: number] => {
    const p = bestTransform(local(id));
    return [p[0] + shiftX, p[1] + shiftY];
  };

  return place;
};

export { findMiddle, orient };

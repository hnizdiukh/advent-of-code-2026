const waypoints = ['r', 'o', 'y', 'g', 'b', 'v'];

const getStepDistance = (start: string, destination: string): number => {
  const indexStart = waypoints.indexOf(start);
  const indexEnd = waypoints.indexOf(destination);

  if (indexStart >= indexEnd) {
    return waypoints.length - indexStart + indexEnd;
  }

  return indexEnd - indexStart;
};

const getDistance = (program: string): number => {
  let totalDistance = 0;
  let prev = 'r';

  for (const position of program) {
    totalDistance += getStepDistance(prev, position);
    prev = position;
  }

  return totalDistance;
};

const rearrange = (input: string): string => {
  const counts = new Map<string, number>();
  for (const c of input) counts.set(c, (counts.get(c) ?? 0) + 1);

  return [...'rvbgyo'].map(c => c.repeat(counts.get(c) ?? 0)).join('');
};

export { getStepDistance, getDistance, rearrange };

const waypoints = 'roygbv';

const getStepDistance = (start: string, destination: string): number => {
  const waypointsArray = waypoints.split('');

  const indexStart = waypointsArray.indexOf(start);
  const indexEnd = waypointsArray.indexOf(destination);

  if (indexStart >= indexEnd) {
    return waypointsArray.length - indexStart + indexEnd;
  }

  return indexEnd - indexStart;
};

const getDistance = (program: string): number => {
  let totalDistance = 0;

  const programArray = program.split('');

  programArray.forEach((position, i) => {
    const start = programArray[i - 1] || 'r';
    totalDistance += getStepDistance(start, position);
  });

  return totalDistance;
};

const rearrange = (input: string): string => {
  const waypointsArray = waypoints.split('');

  const sorted = input.split('').sort((a, b) => {
    const indexA = waypointsArray.indexOf(a);
    const indexB = waypointsArray.indexOf(b);
    return indexB - indexA;
  });

  const rCount = sorted.filter(v => v === 'r').length;

  return 'r'.padStart(rCount, 'r') + sorted.join('').replaceAll('r', '');
};

export { getStepDistance, getDistance, rearrange };

// Both positions are row-major indices. Only horizontal movement is mirrored.
export const directions = [[0,-1],[-1,0],[1,0],[0,1]];

export function parseLevel(rows) {
  const width = (rows[0].length - 1) / 2;
  const maps = [0,1].map(side => rows.map(row => row.split(' ')[side]).join(''));
  return {
    width, height: rows.length, maps,
    start: maps.map(map => map.indexOf('@')),
    goals: maps.map(map => map.indexOf('H'))
  };
}

export function move({width, height, maps}, state, direction) {
  const [dx,dy] = directions[direction];
  return state.map((index,side) => {
    const x = index % width + (side ? -dx : dx);
    const y = Math.floor(index / width) + dy;
    const next = y * width + x;
    if (x < 0 || x >= width || y < 0 || y >= height || maps[side][next] === '#') return index;
    return next;
  });
}

export const equal = (a,b) => a[0] === b[0] && a[1] === b[1];

// Breadth-first search over pairs of locations. A blocked partner stays put.
export function solve(level, state = level.start) {
  const queue = [{state, path:[]}];
  const seen = new Set([state.join()]);
  for (let i = 0; i < queue.length; i++) {
    const {state, path} = queue[i];
    if (equal(level.goals,state)) return path;
    for (let direction = 0; direction < 4; direction++) {
      const next = move(level,state,direction);
      const id = next.join();
      if (!seen.has(id)) {
        seen.add(id);
        queue.push({state:next,path:[...path,direction]});
      }
    }
  }
  return null;
}

function knightMoves(rootPos, newPos) {
  if (!isInLegalRange(rootPos) || !isInLegalRange(newPos)) {
    console.log("invalid");
    return;
  }

  const queue = [
    { pos: rootPos, moves: generatePossibleMoves(rootPos), reference: null },
  ];

  let index = queue.shift();
  while (!areEqual(index.pos, newPos)) {
    const visitedPath = [];
    let indexPath = index;
    while (indexPath != null) {
      visitedPath.unshift(indexPath.pos);
      indexPath = indexPath.reference;
    }

    for (let i = 0; i < index.moves.length; i++) {
      queue.push({
        pos: index.moves[i],
        moves: generatePossibleMoves(index.moves[i]).filter(
          (move) =>
            !visitedPath.some(
              (arr) => JSON.stringify(arr) === JSON.stringify(move),
            ),
        ),
        reference: index,
      });
    }

    index = queue.shift();
  }
  const visitedPath = [];
  let indexPath = index;
  while (indexPath != null) {
    visitedPath.unshift(indexPath.pos);
    indexPath = indexPath.reference;
  }
  console.log(
    "You made it in " + (visitedPath.length - 1) + " moves! Here's your path:",
  );
  for (let i = 0; i < visitedPath.length; i++) {
    console.log(visitedPath[i]);
  }
}

function areEqual(arr1, arr2) {
  if (arr1.length !== arr2.length) {
    return false;
  }

  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] !== arr2[i]) {
      return false;
    }
  }

  return true;
}

function isInLegalRange(pos) {
  if (pos[0] < 0 || pos[0] > 7) {
    return false;
  }

  if (pos[1] < 0 || pos[1] > 7) {
    return false;
  }

  return true;
}

function generatePossibleMoves(pos) {
  const [x, y] = pos;
  const movesList = [];

  // first quarter
  movesList.push([x + 1, y - 2]);
  movesList.push([x + 2, y - 1]);

  // second quarter
  movesList.push([x + 1, y + 2]);
  movesList.push([x + 2, y + 1]);

  // third quarter
  movesList.push([x - 1, y - 2]);
  movesList.push([x - 2, y - 1]);

  // fourth quarter
  movesList.push([x - 1, y + 2]);
  movesList.push([x - 2, y + 1]);

  const legalMovesList = movesList.filter((move) => isInLegalRange(move));
  return legalMovesList;
}

knightMoves([3, 3], [0, 0]);

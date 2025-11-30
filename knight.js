function knightMoves(currPath, newPath) {
  if (!isInLegalRange(currPath) || !isInLegalRange(newPath)) {
    console.log("invalid");
    return;
  }

  console.log("lesgo");
}

function isInLegalRange(path) {
  if (path[0] < 0 || path[0] > 7) {
    return false;
  }

  if (path[1] < 0 || path[1] > 7) {
    return false;
  }

  return true;
}

function generatePossibleMoves(path) {
  const [x, y] = path;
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

  console.log(movesList);
  const legalMovesList = movesList.filter((move) => isInLegalRange(move));
  console.log(legalMovesList);
}

// console.log(isInLegalRange([0, 7]));
// generatePossibleMoves([0, 7]);
generatePossibleMoves([3, 0]);
// knightMoves([0, 0], [1, 2]);

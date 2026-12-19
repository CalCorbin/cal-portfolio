export type Position = readonly [number, number];

export type GameOutcome = 'playing' | 'lost' | 'won';

export interface Minefield {
  height: number;
  width: number;
  minePositions: number[][];
}

const NEIGHBOUR_OFFSETS: Position[] = [
  [-1, -1],
  [-1, 0],
  [-1, 1],
  [0, -1],
  [0, 1],
  [1, -1],
  [1, 0],
  [1, 1],
];

const WALK_DIRECTIONS: Position[] = [
  [0, -1],
  [0, 1],
  [-1, 0],
  [1, 0],
];

export const toCellId = ([row, cell]: Position) => `row-${row}-cell-${cell}`;

export const hasMine = (minePositions: number[][], [row, cell]: Position) =>
  minePositions.some(
    ([mineRow, mineCell]) => mineRow === row && mineCell === cell
  );

export const countNeighbourMines = (
  minePositions: number[][],
  [row, cell]: Position
) =>
  NEIGHBOUR_OFFSETS.filter(([rowOffset, cellOffset]) =>
    hasMine(minePositions, [row + rowOffset, cell + cellOffset])
  ).length;

const isOnField = (field: Minefield, [row, cell]: Position) =>
  row >= 0 && row < field.height && cell >= 0 && cell < field.width;

const walkUntilNumbered = (
  field: Minefield,
  start: Position,
  [rowStep, cellStep]: Position
) => {
  const cells: Position[] = [];
  for (
    let position = start;
    isOnField(field, position);
    position = [position[0] + rowStep, position[1] + cellStep]
  ) {
    cells.push(position);
    if (countNeighbourMines(field.minePositions, position) > 0) break;
  }
  return cells;
};

export const findCellsToReveal = (
  field: Minefield,
  revealed: ReadonlySet<string>,
  start: Position
) => {
  const visited = new Set<string>();
  const pending: Position[] = [start];
  for (let position = pending.pop(); position; position = pending.pop()) {
    const cellId = toCellId(position);
    const isBlocked =
      visited.has(cellId) ||
      revealed.has(cellId) ||
      hasMine(field.minePositions, position);
    if (!isBlocked) {
      visited.add(cellId);
      for (const direction of WALK_DIRECTIONS) {
        pending.push(...walkUntilNumbered(field, position, direction));
      }
    }
  }
  return [...visited];
};

export const getOutcome = ({
  isGameOver,
  revealedCount,
  safeCellCount,
}: {
  isGameOver: boolean;
  revealedCount: number;
  safeCellCount: number;
}): GameOutcome => {
  if (isGameOver) return 'lost';
  return revealedCount === safeCellCount ? 'won' : 'playing';
};

import {
  countNeighbourMines,
  findCellsToReveal,
  getOutcome,
} from './minefield';

describe('countNeighbourMines', () => {
  it('should count mines touching a cell, diagonals included', () => {
    const minePositions = [
      [0, 0],
      [0, 2],
      [2, 2],
    ];

    expect(countNeighbourMines(minePositions, [1, 1])).toBe(3);
    expect(countNeighbourMines(minePositions, [0, 0])).toBe(0);
  });
});

describe('findCellsToReveal', () => {
  const singleRow = { height: 1, width: 5, minePositions: [[0, 0]] };

  it('should reveal every safe cell reachable from an empty start', () => {
    const field = { height: 3, width: 3, minePositions: [[0, 0]] };

    expect(new Set(findCellsToReveal(field, new Set(), [2, 2]))).toEqual(
      new Set([
        'row-0-cell-1',
        'row-0-cell-2',
        'row-1-cell-0',
        'row-1-cell-1',
        'row-1-cell-2',
        'row-2-cell-0',
        'row-2-cell-1',
        'row-2-cell-2',
      ])
    );
  });

  it('should stop at the first numbered cell', () => {
    expect(new Set(findCellsToReveal(singleRow, new Set(), [0, 4]))).toEqual(
      new Set(['row-0-cell-1', 'row-0-cell-2', 'row-0-cell-3', 'row-0-cell-4'])
    );
  });

  it('should reveal only a numbered start cell', () => {
    expect(findCellsToReveal(singleRow, new Set(), [0, 1])).toEqual([
      'row-0-cell-1',
    ]);
  });

  it('should reveal nothing from a mine or an already revealed cell', () => {
    expect(findCellsToReveal(singleRow, new Set(), [0, 0])).toEqual([]);
    expect(
      findCellsToReveal(singleRow, new Set(['row-0-cell-4']), [0, 4])
    ).toEqual([]);
  });
});

describe('getOutcome', () => {
  it('should report a loss before anything else', () => {
    expect(
      getOutcome({ isGameOver: true, revealedCount: 24, safeCellCount: 24 })
    ).toBe('lost');
  });

  it('should report a win once every safe cell is revealed', () => {
    expect(
      getOutcome({ isGameOver: false, revealedCount: 24, safeCellCount: 24 })
    ).toBe('won');
    expect(
      getOutcome({ isGameOver: false, revealedCount: 23, safeCellCount: 24 })
    ).toBe('playing');
  });
});

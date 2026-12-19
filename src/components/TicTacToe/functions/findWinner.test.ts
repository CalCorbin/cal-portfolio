import findWinner from './findWinner';

describe('findWinner', () => {
  it.each([
    {
      name: 'O with a winning row',
      board: [
        ['O', 'O', 'O'],
        ['X', 'X', ''],
        ['', '', ''],
      ],
      winner: 'O',
      winningCells: [
        [0, 0],
        [0, 1],
        [0, 2],
      ],
    },
    {
      name: 'X with a winning row',
      board: [
        ['X', 'X', 'X'],
        ['O', 'O', ''],
        ['', '', ''],
      ],
      winner: 'X',
      winningCells: [
        [0, 0],
        [0, 1],
        [0, 2],
      ],
    },
    {
      name: 'O with a winning column',
      board: [
        ['O', 'X', ''],
        ['O', 'X', ''],
        ['O', '', ''],
      ],
      winner: 'O',
      winningCells: [
        [0, 0],
        [1, 0],
        [2, 0],
      ],
    },
    {
      name: 'X with a winning column',
      board: [
        ['X', 'O', ''],
        ['X', 'O', ''],
        ['X', '', ''],
      ],
      winner: 'X',
      winningCells: [
        [0, 0],
        [1, 0],
        [2, 0],
      ],
    },
    {
      name: 'O with a winning diagonal',
      board: [
        ['O', 'X', ''],
        ['X', 'O', ''],
        ['', '', 'O'],
      ],
      winner: 'O',
      winningCells: [
        [0, 0],
        [1, 1],
        [2, 2],
      ],
    },
    {
      name: 'X with a winning diagonal',
      board: [
        ['X', 'O', ''],
        ['O', 'X', ''],
        ['', '', 'X'],
      ],
      winner: 'X',
      winningCells: [
        [0, 0],
        [1, 1],
        [2, 2],
      ],
    },
    {
      name: 'O with a winning anti-diagonal',
      board: [
        ['', 'X', 'O'],
        ['X', 'O', ''],
        ['O', '', ''],
      ],
      winner: 'O',
      winningCells: [
        [0, 2],
        [1, 1],
        [2, 0],
      ],
    },
    {
      name: 'X with a winning anti-diagonal',
      board: [
        ['', 'O', 'X'],
        ['O', 'X', ''],
        ['X', '', ''],
      ],
      winner: 'X',
      winningCells: [
        [0, 2],
        [1, 1],
        [2, 0],
      ],
    },
    {
      name: 'X with a winning line on a full board',
      board: [
        ['O', 'X', 'O'],
        ['O', 'X', 'X'],
        ['X', 'X', 'O'],
      ],
      winner: 'X',
      winningCells: [
        [0, 1],
        [1, 1],
        [2, 1],
      ],
    },
    {
      name: 'a draw on a full board with no line',
      board: [
        ['X', 'O', 'X'],
        ['O', 'X', 'O'],
        ['O', 'X', 'O'],
      ],
      winner: 'draw',
      winningCells: [],
    },
    {
      name: 'no winner while cells are open',
      board: [
        ['X', 'O', ''],
        ['O', 'X', ''],
        ['O', 'X', ''],
      ],
      winner: null,
      winningCells: [],
    },
  ])('should find $name', ({ board, winner, winningCells }) => {
    expect(findWinner(board)).toEqual({ winner, winningCells });
  });
});

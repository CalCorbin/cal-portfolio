import type { Board, GameResult, PlayerOption } from '../types';

const lines = [
  [
    [0, 0],
    [0, 1],
    [0, 2],
  ],
  [
    [1, 0],
    [1, 1],
    [1, 2],
  ],
  [
    [2, 0],
    [2, 1],
    [2, 2],
  ],
  [
    [0, 0],
    [1, 0],
    [2, 0],
  ],
  [
    [0, 1],
    [1, 1],
    [2, 1],
  ],
  [
    [0, 2],
    [1, 2],
    [2, 2],
  ],
  [
    [0, 0],
    [1, 1],
    [2, 2],
  ],
  [
    [0, 2],
    [1, 1],
    [2, 0],
  ],
];

const isPlayer = (cell: string): cell is PlayerOption =>
  cell === 'X' || cell === 'O';

export default function findWinner(board: Board): GameResult {
  for (const line of lines) {
    const [first, ...rest] = line.map(([row, column]) => board[row][column]);
    if (isPlayer(first) && rest.every((cell) => cell === first)) {
      return { winner: first, winningCells: line };
    }
  }
  if (board.flat().every((cell) => cell !== '')) {
    return { winner: 'draw', winningCells: [] };
  }
  return { winner: null, winningCells: [] };
}

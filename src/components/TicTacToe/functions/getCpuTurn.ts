import type { Board } from '../types';

export default function getCpuTurn(board: Board) {
  const emptyIndexes: { arrayIndex: number; index: number }[] = [];
  board.forEach((row, arrayIndex) => {
    row.forEach((cell, index) => {
      if (cell === '') {
        emptyIndexes.push({ arrayIndex, index });
      }
    });
  });
  const randomIndex = Math.floor(Math.random() * emptyIndexes.length);
  return emptyIndexes[randomIndex];
}

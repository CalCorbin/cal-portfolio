import type { GameRecord, Winner } from '../types';

export default function displayWinner(winner: Winner, record: GameRecord) {
  if (!winner) return 'no winner';
  if (winner === 'draw') {
    return "IT'S A DRAW!";
  }
  if (record[winner] > 1) {
    return `${winner} WINS AGAIN!`;
  }
  return `${winner} WINS!`;
}

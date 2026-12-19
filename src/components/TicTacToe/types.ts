export type PlayerOption = 'X' | 'O';
export type Winner = PlayerOption | 'draw' | null;
export type GameRecord = Record<PlayerOption, number>;
export type Board = string[][];
export interface GameResult {
  winner: Winner;
  winningCells: number[][];
}

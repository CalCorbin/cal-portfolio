import { useRef, useState } from 'react';

import findWinner from '../functions/findWinner';
import getCpuTurn from '../functions/getCpuTurn';

import type { Board, GameRecord, PlayerOption } from '../types';

const cpuThinkingTime = 2000;

const emptyBoard = (): Board => [
  ['', '', ''],
  ['', '', ''],
  ['', '', ''],
];

const placeMark = (
  board: Board,
  [row, column]: [number, number],
  mark: PlayerOption
): Board =>
  board.map((cells, rowIndex) =>
    cells.map((cell, columnIndex) =>
      rowIndex === row && columnIndex === column ? mark : cell
    )
  );

const useTicTacToeGame = (human: PlayerOption) => {
  const cpu: PlayerOption = human === 'X' ? 'O' : 'X';
  const [board, setBoard] = useState(emptyBoard);
  const [isCpuNext, setIsCpuNext] = useState(false);
  const [record, setRecord] = useState<GameRecord>({ X: 0, O: 0 });
  const cpuTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const { winner, winningCells } = findWinner(board);

  const commitMove = (nextBoard: Board) => {
    setBoard(nextBoard);
    const result = findWinner(nextBoard).winner;
    if (result === 'X' || result === 'O') {
      setRecord((previous) => ({
        ...previous,
        [result]: previous[result] + 1,
      }));
    }
    return result;
  };

  const playCpuTurn = (current: Board) => {
    const { arrayIndex, index } = getCpuTurn(current);
    commitMove(placeMark(current, [arrayIndex, index], cpu));
    setIsCpuNext(false);
  };

  const playRound = (row: number, column: number) => {
    if (board[row][column] !== '' || isCpuNext || winner) return;
    const nextBoard = placeMark(board, [row, column], human);
    if (commitMove(nextBoard)) return;
    setIsCpuNext(true);
    cpuTimer.current = setTimeout(() => {
      playCpuTurn(nextBoard);
    }, cpuThinkingTime);
  };

  const playAgain = () => {
    clearTimeout(cpuTimer.current);
    setBoard(emptyBoard());
    setIsCpuNext(false);
  };

  return {
    board,
    currentTurn: isCpuNext ? cpu : human,
    record,
    winner,
    winningCells,
    playRound,
    playAgain,
  };
};

export default useTicTacToeGame;

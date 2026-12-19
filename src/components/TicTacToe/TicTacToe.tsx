import Header from '../Header/Header';
import BoardRow from './BoardRow';
import displayWinner from './functions/displayWinner';
import useTicTacToeGame from './hooks/useTicTacToeGame';
import styles from './TicTacToe.module.css';
import ToastNotification from './ToastNotification';

import type { PlayerOption } from './types';

interface TicTacToeProps {
  selectedPlayer: PlayerOption;
}

const positions = [0, 1, 2];

const TicTacToe = ({ selectedPlayer }: TicTacToeProps) => {
  const {
    board,
    currentTurn,
    record,
    winner,
    winningCells,
    playRound,
    playAgain,
  } = useTicTacToeGame(selectedPlayer);

  const handleCellClick = (
    e: React.MouseEvent<HTMLSpanElement> | React.KeyboardEvent<HTMLSpanElement>,
    row: number,
    column: number
  ) => {
    if ('key' in e && e.key !== 'Enter') return;
    playRound(row, column);
  };

  return (
    <div className={styles['tictactoe-background']}>
      <div className={styles.container}>
        <Header
          title="Tic Tac Toe"
          repoLink="https://github.com/CalCorbin/cal-portfolio/blob/main/src/components/TicTacToe/TicTacToe.tsx"
        />
        <ToastNotification message="NOW IN GAME" deleteTime={2000} />
        <div className={styles['current-turn']} data-testid="turn-display">
          {winner ? displayWinner(winner, record) : `${currentTurn}'S TURN`}
        </div>
        <div data-testid="tictactoe-screen">
          {positions.map((row) => (
            <div
              className={styles['board-row']}
              data-testid={`row-${row}`}
              key={row}
            >
              {positions.map((column) => (
                <BoardRow
                  row={row}
                  rowIndex={column}
                  onCellClick={handleCellClick}
                  board={board}
                  winningCells={winningCells}
                  key={column}
                />
              ))}
            </div>
          ))}
        </div>
        <button
          className={styles['game-button']}
          style={{ visibility: winner ? 'visible' : 'hidden' }}
          onClick={playAgain}
          type="button"
          data-testid="play-again"
        >
          PLAY AGAIN
        </button>
      </div>
    </div>
  );
};

export default TicTacToe;

import Image from 'next/image';

import styles from './Board.module.css';

import type { GameOutcome } from './functions/minefield';

interface GameStatusProps {
  mines: number;
  outcome: GameOutcome;
  onReset: () => void;
}

const GameStatus = ({ mines, outcome, onReset }: GameStatusProps) => (
  <div className={styles['mine-sweeper-messages']}>
    <div data-testid="game-info">
      <span>Mines: {mines}</span>
    </div>
    <button
      type="button"
      data-testid="reset-button"
      className={styles['reset-button']}
      onClick={onReset}
    >
      Reset Game
    </button>
    <div
      data-testid="game-over"
      className={styles['end-game-message']}
      style={{ display: outcome === 'playing' ? 'none' : 'block' }}
    >
      {outcome === 'lost' ? <span>Game Over :(</span> : null}
      {outcome === 'won' ? (
        <div className={styles['full-screen-overlay']}>
          <Image
            src="https://media.giphy.com/media/35HTaxVJWzp2QOShct/giphy.gif"
            alt="you win game"
            width={480}
            height={480}
            unoptimized
          />
          <span>You Win!</span>
          <button
            type="button"
            data-testid="win-reset-button"
            className={styles['reset-button']}
            onClick={onReset}
          >
            Play Again
          </button>
        </div>
      ) : null}
    </div>
  </div>
);

export default GameStatus;

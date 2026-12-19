import Header from '../Header/Header';
import styles from './HomeScreen.module.css';

import type { PlayerOption } from './types';

interface PlayerSelectionProps {
  selectedPlayer: PlayerOption | null;
  onSelect: (player: PlayerOption) => void;
  onMatch: () => void;
}

const playerOptions: PlayerOption[] = ['X', 'O'];

const PlayerSelection = ({
  selectedPlayer,
  onSelect,
  onMatch,
}: PlayerSelectionProps) => (
  <>
    <Header
      title="Tic Tac Toe"
      repoLink="https://github.com/CalCorbin/cal-portfolio/blob/main/src/components/TicTacToe/TicTacToe.tsx"
    />
    <div className={styles.item}>WELCOME</div>
    <div className={styles.item}>PICK YOUR PLAYER</div>
    <div className={`${styles.item} ${styles['player-selection']}`}>
      {playerOptions.map((player) => (
        <div
          className={styles['player-selection__player']}
          onClick={() => {
            onSelect(player);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') onSelect(player);
          }}
          role="button"
          tabIndex={0}
          key={player}
        >
          <span>{player}</span>
          <hr
            data-testid={`player-${player.toLowerCase()}-underline`}
            className={`${styles['player-selection__underline']} ${
              selectedPlayer === player ? styles.active : ''
            }`}
          />
        </div>
      ))}
    </div>
    <button
      className={`${styles['match-button']} ${
        !selectedPlayer ? styles.disabled : ''
      }`}
      onClick={onMatch}
      disabled={!selectedPlayer}
      type="button"
    >
      MATCH ME WITH MY OPPONENT
    </button>
  </>
);

export default PlayerSelection;

'use client';

import { useState } from 'react';

import styles from './HomeScreen.module.css';
import MatchScreen from './MatchScreen';
import PlayerSelection from './PlayerSelection';
import TicTacToe from './TicTacToe';

import type { PlayerOption } from './types';

type Phase = 'picking' | 'matching' | 'playing';

const matchmakingTime = 3000;

const HomeScreen = () => {
  const [selectedPlayer, setSelectedPlayer] = useState<PlayerOption | null>(
    null
  );
  const [phase, setPhase] = useState<Phase>('picking');

  const handleMatch = () => {
    setPhase('matching');
    setTimeout(() => {
      setPhase('playing');
    }, matchmakingTime);
  };

  return (
    <div
      className={`${styles['home-screen']} ${styles['tictactoe-background']}`}
      data-testid="home-screen"
    >
      {phase === 'picking' ? (
        <PlayerSelection
          selectedPlayer={selectedPlayer}
          onSelect={setSelectedPlayer}
          onMatch={handleMatch}
        />
      ) : null}
      {phase === 'matching' ? <MatchScreen /> : null}
      {phase === 'playing' && selectedPlayer ? (
        <TicTacToe selectedPlayer={selectedPlayer} />
      ) : null}
    </div>
  );
};

export default HomeScreen;

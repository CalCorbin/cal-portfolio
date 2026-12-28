'use client';

import { useState, useSyncExternalStore } from 'react';

import Game from './Game';

interface BoardProps {
  height: number;
  width: number;
  mines: number;
}

const subscribeToNothing = () => () => undefined;
const isClientSnapshot = () => true;
const isServerSnapshot = () => false;

const Board = ({ height, width, mines }: BoardProps) => {
  const isClient = useSyncExternalStore(
    subscribeToNothing,
    isClientSnapshot,
    isServerSnapshot
  );
  const [gameNumber, setGameNumber] = useState(0);

  return (
    <Game
      key={isClient ? gameNumber : 'server'}
      height={height}
      width={width}
      mines={mines}
      isClient={isClient}
      onReset={() => {
        setGameNumber((current) => current + 1);
      }}
    />
  );
};

export default Board;

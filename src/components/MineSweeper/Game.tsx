import { useState } from 'react';

import styles from './Board.module.css';
import Cell from './Cell';
import {
  countNeighbourMines,
  findCellsToReveal,
  getOutcome,
  hasMine,
  toCellId,
} from './functions/minefield';
import placeMines from './functions/placeMines';
import GameStatus from './GameStatus';

import type { Position } from './functions/minefield';

interface GameProps {
  height: number;
  width: number;
  mines: number;
  isClient: boolean;
  onReset: () => void;
}

const range = (length: number) => Array.from({ length }, (_, index) => index);

const Game = ({ height, width, mines, isClient, onReset }: GameProps) => {
  const [minePositions, setMinePositions] = useState(() =>
    isClient ? placeMines({ height, width, mines }) : []
  );
  const [isFirstClick, setIsFirstClick] = useState(true);
  const [isGameOver, setIsGameOver] = useState(false);
  const [revealed, setRevealed] = useState<ReadonlySet<string>>(
    () => new Set()
  );

  const handleFirstClick = (position: Position) => {
    if (!isFirstClick) return;
    setIsFirstClick(false);
    if (hasMine(minePositions, position)) {
      setMinePositions(
        placeMines({ height, width, mines, firstMine: [...position] })
      );
    }
  };

  const revealFrom = (position: Position) => {
    const field = { height, width, minePositions };
    setRevealed(
      (current) =>
        new Set([
          ...current,
          toCellId(position),
          ...findCellsToReveal(field, current, position),
        ])
    );
  };

  const outcome = getOutcome({
    isGameOver,
    revealedCount: revealed.size,
    safeCellCount: height * width - mines,
  });

  return (
    <div data-testid="board-container">
      <div data-testid="board-rows">
        {range(height).map((row) => (
          <div
            data-testid="board-row"
            className={styles['mine-row']}
            key={`row-${row}`}
          >
            {range(width).map((cell) => {
              const position: Position = [row, cell];
              const cellId = toCellId(position);
              return (
                <Cell
                  key={cellId}
                  cellId={cellId}
                  isMine={hasMine(minePositions, position)}
                  isFirstClick={isFirstClick}
                  neighbourCount={countNeighbourMines(minePositions, position)}
                  setIsGameOver={setIsGameOver}
                  isGameOver={isGameOver}
                  onClick={() => {
                    handleFirstClick(position);
                  }}
                  revealEmptyCells={() => {
                    revealFrom(position);
                  }}
                  shouldReveal={revealed.has(cellId)}
                />
              );
            })}
          </div>
        ))}
      </div>
      <GameStatus mines={mines} outcome={outcome} onReset={onReset} />
    </div>
  );
};

export default Game;

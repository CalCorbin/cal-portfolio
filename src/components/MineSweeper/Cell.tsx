import { useState } from 'react';

import styles from './Cell.module.css';

interface CellProps {
  cellId: string;
  isMine: boolean;
  neighbourCount: number;
  setIsGameOver: (isGameOver: boolean) => void;
  isGameOver: boolean;
  isFirstClick: boolean;
  onClick: () => void;
  revealEmptyCells: () => void;
  shouldReveal: boolean;
}

const revealedContent = (isMine: boolean, neighbourCount: number) => {
  if (isMine) return '💣';
  return neighbourCount > 0 ? neighbourCount : ' ';
};

const Cell = ({
  cellId,
  isMine,
  neighbourCount,
  setIsGameOver,
  isGameOver,
  isFirstClick,
  onClick,
  revealEmptyCells,
  shouldReveal,
}: CellProps) => {
  const [isClicked, setIsClicked] = useState(false);
  const [isFlagged, setIsFlagged] = useState(false);
  const isRevealed = isClicked || shouldReveal || isGameOver;

  const handleClick = (e: React.MouseEvent) => {
    if (isFlagged) return;
    e.preventDefault();
    onClick();
    revealEmptyCells();
    setIsClicked(true);
    if (isMine && !isFirstClick) {
      setIsGameOver(true);
    }
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isRevealed) return;
    setIsFlagged(!isFlagged);
  };

  const classNames = [
    styles['mine-cell'],
    isRevealed && styles.revealed,
    isMine && styles['is-mine'],
  ].join(' ');

  return (
    <button
      id={cellId}
      data-testid="board-cell"
      type="button"
      className={classNames}
      onClick={handleClick}
      onContextMenu={handleContextMenu}
    >
      {isFlagged ? '🚩' : null}
      {isRevealed ? revealedContent(isMine, neighbourCount) : null}
    </button>
  );
};

export default Cell;

import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react';
import { act } from 'react';

import '@testing-library/jest-dom';
import TicTacToe from './TicTacToe';

describe('TicTacToe', () => {
  it('should render correct player option when player clicks a cell during the game', async () => {
    render(<TicTacToe selectedPlayer="O" />);

    const cell = screen.getByTestId('cell-0-0');
    cell.click();
    await waitFor(() => {
      expect(cell.textContent).toBe('O');
    });
  });

  it('should not update the cell if player presses a key besides enter', async () => {
    render(<TicTacToe selectedPlayer="O" />);

    const cell = screen.getByTestId('cell-0-0');
    fireEvent.keyDown(cell, { key: 'A', code: 'KeyA' });
    await waitFor(() => {
      expect(cell.textContent).toBe('');
    });
  });

  it('should let the cpu play after the player plays', async () => {
    render(<TicTacToe selectedPlayer="O" />);

    const cell = screen.getByTestId('cell-0-0');
    cell.click();
    await waitFor(() => {
      expect(cell.textContent).toBe('O');
    });
    expect(cell.textContent).toBe('O');
    await waitFor(
      () => {
        expect(
          within(screen.getByTestId('tictactoe-screen')).getByText('X')
        ).toBeInTheDocument();
      },
      { timeout: 4000 }
    );
  });

  it('should reset the game when the player clicks the reset button', () => {
    render(<TicTacToe selectedPlayer="O" />);

    let cell = screen.getByTestId('cell-0-0');
    cell.click();

    const resetButton = screen.getByTestId('play-again');
    resetButton.click();

    cell = screen.getByTestId('cell-0-0');
    expect(cell.textContent).toBe('');
  });
});

describe('TicTacToe against a cpu that always takes the first open cell', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.spyOn(Math, 'random').mockReturnValue(0);
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  const setup = () => render(<TicTacToe selectedPlayer="X" />);

  const waitForCpu = () => {
    act(() => {
      jest.advanceTimersByTime(2000);
    });
  };

  const playCell = (row: number, column: number) => {
    fireEvent.click(screen.getByTestId(`cell-${row}-${column}`));
    waitForCpu();
  };

  const winDownFirstColumn = () => {
    playCell(0, 0);
    playCell(1, 0);
    playCell(2, 0);
  };

  it('should announce the winner, highlight the line, and count repeat wins', () => {
    setup();

    winDownFirstColumn();

    expect(screen.getByTestId('turn-display')).toHaveTextContent('X WINS!');
    expect(screen.getByTestId('cell-0-1')).toHaveTextContent('O');
    expect(screen.getByTestId('cell-0-2')).toHaveTextContent('O');
    expect(screen.getByTestId('cell-0-0')).toHaveClass('winning-cell');
    expect(screen.getByTestId('cell-1-0')).toHaveClass('winning-cell');
    expect(screen.getByTestId('cell-2-0')).toHaveClass('winning-cell');
    expect(screen.getByTestId('cell-1-1')).not.toHaveClass('winning-cell');
    expect(screen.getByTestId('play-again')).toHaveStyle({
      visibility: 'visible',
    });

    fireEvent.click(screen.getByTestId('play-again'));

    expect(screen.getByTestId('turn-display')).toHaveTextContent("X'S TURN");
    expect(screen.getByTestId('cell-0-0')).toHaveTextContent('');
    expect(screen.getByTestId('cell-0-0')).not.toHaveClass('winning-cell');
    expect(screen.getByTestId('play-again')).toHaveStyle({
      visibility: 'hidden',
    });

    winDownFirstColumn();

    expect(screen.getByTestId('turn-display')).toHaveTextContent(
      'X WINS AGAIN!'
    );
  });

  it('should show the cpu turn until the cpu has played', () => {
    setup();

    fireEvent.click(screen.getByTestId('cell-1-1'));

    expect(screen.getByTestId('turn-display')).toHaveTextContent("O'S TURN");
    expect(screen.getByTestId('cell-0-0')).toHaveTextContent('');

    waitForCpu();

    expect(screen.getByTestId('turn-display')).toHaveTextContent("X'S TURN");
    expect(screen.getByTestId('cell-0-0')).toHaveTextContent('O');
  });

  it('should ignore clicks on a taken cell and while the cpu is thinking', () => {
    setup();

    fireEvent.click(screen.getByTestId('cell-1-1'));
    fireEvent.click(screen.getByTestId('cell-2-2'));

    expect(screen.getByTestId('cell-2-2')).toHaveTextContent('');

    waitForCpu();
    fireEvent.click(screen.getByTestId('cell-0-0'));

    expect(screen.getByTestId('cell-0-0')).toHaveTextContent('O');
    expect(screen.getByTestId('turn-display')).toHaveTextContent("X'S TURN");
  });

  it('should end in a draw without a cpu move once the board is full', () => {
    setup();

    playCell(0, 1);
    playCell(1, 0);
    playCell(1, 1);
    playCell(2, 0);
    playCell(2, 2);

    expect(screen.getByTestId('turn-display')).toHaveTextContent(
      "IT'S A DRAW!"
    );
  });
});

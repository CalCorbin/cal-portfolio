import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';

import HexClockPage from './pages/hexclock';
import MinesweeperPage from './pages/minesweeper';
import TicTacToePage from './pages/tictactoe';

import type { ComponentType, ReactNode } from 'react';

jest.mock('next/head', () => ({
  __esModule: true,
  default: ({ children }: { children: ReactNode }) => children,
}));

describe('page titles', () => {
  it.each<[ComponentType, string]>([
    [HexClockPage, 'HexClock | Cal Corbin'],
    [MinesweeperPage, 'Mine Sweeper | Cal Corbin'],
    [TicTacToePage, 'Tic Tac Toe | Cal Corbin'],
  ])('%p sets the document title to %s', (Page, title) => {
    render(
      <QueryClientProvider client={new QueryClient()}>
        <Page />
      </QueryClientProvider>
    );
    expect(document.title).toBe(title);
  });
});

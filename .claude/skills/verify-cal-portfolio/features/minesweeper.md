# MineSweeper

An 8x8 MineSweeper board with 10 mines. Left click reveals a cell (empty regions cascade open), right click toggles a flag, and hitting a mine reveals the board.

## Sub-features

- `ms-board` renders 64 cells.
- `ms-first-click` reveals cells; the first click is never a loss.
- `ms-flag` right click toggles 🚩 on a hidden cell.
- `ms-lose` clicking a mine reveals every cell with 💣 (not driven).
- `ms-win` revealing all safe cells wins (not driven).

## How to get to it (user POV)

- Click the `MineSweeper` card on `/`.
- Open `/minesweeper`.

## Driving it with ego-browser

Preconditions: doctor passes. Fully client-side.

- **Board.** Run `scripts/drive.sh minesweeper [baseUrl]`. Heading `Mine Sweeper`; 64 `[data-testid="board-cell"]` buttons.
- **First click.** Clicks the first cell. At least one cell class contains `revealed` and no `💣` is visible. Count is in `notes.revealedAfterFirstClick`.
- **Flag.** Waits for the cascade to settle (revealed count unchanged for 500 ms), picks a hidden cell, right-clicks it with `page.mouse.click(x, y, { button: "right" })`. The cell shows `🚩`. Proof: `after-flag.png`.

## Gotchas

- The cascade reveals over several renders. Choosing a target before it settles can pick a cell that is about to be revealed, and right click on a revealed cell does nothing.
- Mine placement is random each load. Never assert specific numbers.
- Class names are CSS-module hashed. Match `revealed` and `is-mine` by substring.

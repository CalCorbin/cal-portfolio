# Tic Tac Toe

The visitor picks X or O, gets "matched" with a CPU opponent after a short loading screen, and plays on a 3x3 board. The CPU answers each move after about 2 s.

## Sub-features

- `ttt-pick` selects X or O and underlines it; the match button stays disabled until a pick.
- `ttt-match` shows `Finding an opponent...` for about 3 s, then the board.
- `ttt-move` places the visitor's mark and passes the turn.
- `ttt-cpu` places the CPU's mark and passes the turn back.
- `ttt-win` highlights the winning line and shows the record (not driven).

## How to get to it (user POV)

- Click the `Tic Tac Toe` card on `/`.
- Open `/tictactoe`.

## Driving it with ego-browser

Preconditions: doctor passes. Fully client-side.

- **Pick.** Run `scripts/drive.sh tictactoe [baseUrl]`. The `MATCH ME WITH MY OPPONENT` button is disabled. Clicking `loc=role:button[name='X']` gives `[data-testid="player-x-underline"]` an `active` class.
- **Match.** Clicks `MATCH ME WITH MY OPPONENT`. `[data-testid="match-screen"]` appears, then `[data-testid="tictactoe-screen"]` within 10 s, and `[data-testid="turn-display"]` reads `X'S TURN`.
- **Move.** Clicks `[data-testid="cell-1-1"]`. It shows `X`, and the turn reads `O'S TURN`. Proof: `after-move.png`.
- **CPU.** Within 8 s exactly one cell shows `O` and the turn reads `X'S TURN`. Board rows are in `notes.board`.

## Gotchas

- Cells are `span[role=button]`, keyboard-operable with Enter.
- A `NOW IN GAME` toast covers the top of the board for 2 s. It does not block cell clicks.
- The CPU's cell is random. Assert on counts.

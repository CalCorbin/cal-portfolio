# cal-portfolio verification map

This directory is the maintained source for verifying what a visitor can do on calcorbin.com. Read this index, then the feature file, before driving a journey.

## Baseline preconditions

- A base URL that passes `scripts/doctor.sh <baseUrl>`: local `http://localhost:3000` (via `scripts/launch.sh`), production `https://calcorbin.com`, or a Firebase PR preview URL.
- `ego-browser` on `PATH` (`~/.local/bin`).
- No login, seed data or env vars. External APIs: `api.artic.edu` (Chicago Art), `www.thecolorapi.com` (HexClock), Formspree (contact, always stubbed).
- Never drive a dev server another run is mutating. The site has no server-side state, so sharing a read-only instance is safe.

## Driving conventions

- Start every journey at `/` and enter the feature by clicking its project card, unless the feature file lists another entry.
- Wait for hydration (`ready()` in `journeys/_lib.js`) before typing or clicking.
- Prefer `data-testid` and ARIA labels over CSS module class names. Class names are hashed (`Cell_revealed__x1y2`); match them only by substring.
- Treat each command as literal.

## Proof and skip reporting

- Capture the user action and the resulting state: `before.png`, `after-*.png`, end `screenshot.png`, `snapshot.txt`, `result.json`.
- Record observed values in `result.json` `notes`.
- Report an environment block (API 403, missing deps) as a FAIL with the cause. Do not report a feature verified through another base URL without saying which one.

## Feature entry contract

Each feature file has an H1, one paragraph of user-visible behavior, then four H2 sections in order: `Sub-features`, `How to get to it (user POV)`, `Driving it with ego-browser`, `Gotchas`.

## Features

| Feature | Route | Journey | File |
| --- | --- | --- | --- |
| Landing page | `/` | `landing`, `landing-mobile` | [landing.md](landing.md) |
| Rite Order case study | `/` (lead card), `/rite-order` | `landing`, `rite-order` | [rite-order.md](rite-order.md) |
| Contact form | `/` (sticky button) | `contact` | [contact.md](contact.md) |
| Chicago Art Institute Explorer | `/chicago-art`, `/chicago-art/search?q=` | `chicago-art` | [chicago-art.md](chicago-art.md) |
| Cat Chat | `/catchat` | `cat-chat` | [cat-chat.md](cat-chat.md) |
| Tic Tac Toe | `/tictactoe` | `tictactoe` | [tictactoe.md](tictactoe.md) |
| MineSweeper | `/minesweeper` | `minesweeper` | [minesweeper.md](minesweeper.md) |
| HexClock | `/hexclock` | `hexclock` | [hexclock.md](hexclock.md) |

Not mapped: `/spacexql` (no landing card; depends on a third-party SpaceX GraphQL endpoint), the Rite Order card's own link to riteorder.com, and external project cards (Dohyō Chat, Furbot, Star Trek Elevator, Cacti Corral, TDD) that leave the site. Cypress specs in `cypress/e2e/` cover those GitHub links.

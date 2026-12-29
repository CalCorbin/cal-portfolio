---
name: verify-cal-portfolio
description: Drive the cal-portfolio Next.js site (calcorbin.com) in a real browser with ego-browser and capture proof that a change works. Use after changing anything under src/ in cal-portfolio, or when asked to "verify", "smoke", or "screenshot" the landing page, Rite Order case study, résumé, contact form, Chicago Art explorer, Cat Chat, Tic Tac Toe, MineSweeper or HexClock, locally or on production.
---

# verify-cal-portfolio

Surface: public web site, Next.js 16 App Router (`src/app`), every route prerendered static, no auth, no database. Driver: `ego-browser` CLI (guide: `ego-browser skill`). `<skill-dir>` = this folder. Use absolute paths.

Targets:
- Local dev: `http://localhost:3000` (default).
- Production: `https://calcorbin.com`. Every journey is safe there (see Evidence).
- PR preview: the Firebase preview channel URL the PR's `firebase-hosting-pull-request` check posts.

## Launch

```bash
<skill-dir>/scripts/launch.sh [port]    # default 3000
```

- Reuses a `next dev` already serving this checkout on any port and prints `REUSE <url>`. Drive that URL. Next 16 allows only one `next dev` per checkout ("Another next dev server is already running"), so two side-by-side local instances are impossible. Never kill the user's server to start yours.
- Otherwise installs deps with `npm ci` if `node_modules` is missing, starts `npm run dev -- -p <port>` in the background (pid in `<skill-dir>/.run/dev-<port>.pid`, log in `.run/dev-<port>.log`) and waits up to 90 s.
- Ready = `READY ...`: the landing HTML contains `cal corbin`. No migrations, seed data or env vars exist; Firebase config is hard-coded.
- A crash such as `Cannot read properties of null (reading 'matches')` during `npm ci` is an npm arborist bug. Report it; do not delete the lockfile without asking.

## Doctor (read-only, run first)

```bash
<skill-dir>/scripts/doctor.sh [baseUrl]    # default http://localhost:3000
```

Checks `/` returns 200 with `cal corbin`, the port owner's cwd is this repo (local only), whether launch.sh started it, the two external APIs (sent with this base as `Referer`), and `ego-browser`. Prints `OK`/`WARN`/`FAIL` per line and exits 1 on any FAIL. A WARN on `api.artic.edu ... 403` means the chicago-art journey will fail on this base (see `features/chicago-art.md`).

## Drive

```bash
<skill-dir>/scripts/drive.sh <journey> [baseUrl]
```

Journeys (`journeys/<name>.js`): `landing`, `landing-mobile` (phone widths with touch), `rite-order`, `resume`, `contact`, `chicago-art`, `cat-chat`, `tictactoe`, `minesweeper`, `hexclock`. `drive.sh` prepends `journeys/_lib.js`, substitutes `__BASE__`/`__OUT__`/`__JOURNEY__`, wraps the journey in try/catch, and always writes evidence. Output is one `ok`/`FAIL` line per check, then `PASS <journey>` or `FAIL <journey>: <reasons>`. Exit code is 0 only on PASS.

All journeys run in ego-browser task space `verify-cal-portfolio`, page `p1`. They start from `/` and click the project card, as a visitor does (for `rite-order`, the case-study link under the card). Read the feature file in `features/` before driving or changing a journey; `features/README.md` is the index.

Driving rules learned on this app:
- Wait for hydration before interacting: `ready(css)` in `_lib.js` waits for React props on the element. Before hydration, forms submit natively (Chicago Art goes to `/chicago-art?search=...`) and clicks do nothing. This race shows up on production, not on warm localhost.
- Stable handles: `data-testid` (`landing-page`, `projects-section`, `card-image-<id>`, `card-overlay`, `card-case-study-<id>`, `rite-order-page`, `pin-<note id>`, `search-input`, `search-button`, `home-icon`, `chat-input`, `send-button`, `You-<n>`, `Cat-<n>`, `home-screen`, `match-screen`, `turn-display`, `cell-<r>-<c>`, `board-cell`, `time-display`), cards as `[data-testid="projects-section"] a[href="<route>"]`, and ARIA labels `work with me`, `Close contact form`, `Enter a search term`, `View the code for <title> on GitHub`.
- No `waitForTimeout`; wait on a condition with `until(fn, arg, timeout)`.

## Evidence

Each run writes `<skill-dir>/evidence/<UTC timestamp>-<journey>/` (gitignored): `before.png`, an `after-*.png` per action, `screenshot.png` + `snapshot.txt` (full-page ARIA snapshot) of the end state, `result.json` (`journey`, `base`, final `url`, `notes` with observed values, `fails`) and `run.log`.

Proof standards:
- Use the real user path: click the landing card, type, press Enter, hover, right-click. Never call React state setters or jump straight to a deep URL when the map lists the card entry.
- Capture before and after each action, and record observed values in `notes` (search titles, cat reply, board layout, API calls seen by the browser).
- Verify side effects: the Chicago Art journey asserts the browser actually called `api.artic.edu` with the query (`performance` resource entries).
- Report what the screenshot and snapshot show. An error page that loaded is a FAIL.
- The only mock: `contact` replaces `window.fetch` before Send, so nothing reaches Formspree (`https://formspree.io/f/mwvjeyne`, which emails Cal). It asserts the captured POST and the success message. Never submit the contact form unstubbed, locally or on production.
- Never weaken a check to get a PASS. If the environment blocks a journey, report the FAIL and the cause.

## Cleanup

```bash
<skill-dir>/scripts/cleanup.sh
```

Finishes ego-browser task space `verify-cal-portfolio` (leaves it alone if the user holds it), stops only dev servers whose pid file launch.sh wrote (whole process tree), removes those pid files, and prints the evidence path. It never stops a server the user started and never touches `evidence/`. Run it after every run, including failed ones.

## Helpers

| Script | Use |
| --- | --- |
| `scripts/launch.sh [port]` | Start or reuse `next dev` |
| `scripts/doctor.sh [baseUrl]` | Read-only health check |
| `scripts/drive.sh <journey> [baseUrl]` | Run one journey, write evidence |
| `scripts/cleanup.sh` | Finish task space, stop servers we started |
| `journeys/_lib.js` | Prelude: task space, `check`, `ready`, `until`, `shot`, `openFromLanding`, `finish` |

Run every journey: `for j in landing landing-mobile rite-order resume contact chicago-art cat-chat tictactoe minesweeper hexclock; do <skill-dir>/scripts/drive.sh $j [baseUrl]; done`

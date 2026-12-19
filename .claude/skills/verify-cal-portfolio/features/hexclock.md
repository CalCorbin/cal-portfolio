# HexClock

A clock that shows the current time as `HH:MM:SS`, sets the page background to the matching hex color (`#HHMMSS`), and names that color.

## Sub-features

- `hex-time` shows the time and ticks every second.
- `hex-background` sets the body background from the time.
- `hex-color-name` shows `Current color: <name>` from thecolorapi.com.

## How to get to it (user POV)

- Click the `HexClock` card on `/`.
- Open `/hexclock`.

## Driving it with ego-browser

Preconditions: doctor shows `OK external API https://www.thecolorapi.com/...`.

- **Run.** Run `scripts/drive.sh hexclock [baseUrl]`. `[data-testid="time-display"]` matches `HH:MM:SS` and changes within 5 s; the computed body background equals the displayed time as `#HHMMSS`; the `h1` leaves `Current color: n/a` within 10 s. End values are in `notes.state`. Proof: `before.png` and `screenshot.png` (different seconds).

## Gotchas

- The background comes from a rendered `<style>` rule, not an inline body style. Read `getComputedStyle(document.body)`.
- The page fetches thecolorapi.com once per new hex (every second) and keeps the previous name on screen while the next loads. If that API is down, the name stays `n/a` and the journey FAILS.

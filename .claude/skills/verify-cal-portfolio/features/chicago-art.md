# Chicago Art Institute Explorer

A search page for the Art Institute of Chicago's public collection. A visitor searches a term, browses image cards with titles and artists, filters by artwork type, pages through results, and returns home.

## Sub-features

- `art-landing` shows the `Chicago Art Institute Explorer` heading and a search box.
- `art-search` navigates to `/chicago-art/search?q=<term>` and lists matching artworks.
- `art-filters` shows artwork-type chips that narrow results (not driven).
- `art-pagination` pages through results (not driven).
- `art-empty` shows `No results found` (not driven).
- `art-error` shows `Something went wrong` when the API fails.
- `art-home` returns to `/` with the home icon.

## How to get to it (user POV)

- Click the `Chicago Art Institute Explorer` card on `/`.
- Open `/chicago-art` or a shared `/chicago-art/search?q=<term>` link.

## Driving it with ego-browser

Preconditions: doctor shows `OK external API https://api.artic.edu/...` for the base URL.

- **Enter.** Run `scripts/drive.sh chicago-art https://calcorbin.com`. It clicks the card at `a[href="/chicago-art"]` and sees the heading.
- **Search.** Waits for `[data-testid="search-input"]` to hydrate, fills `still life`, clicks `[data-testid="search-button"]`. URL becomes `/chicago-art/search?q=still life`.
- **Results.** No `Something went wrong`; at least one `[data-testid^="art-listing-title-"]`; the navbar box still holds `still life`; `performance` entries show a call to `api.artic.edu` containing `still`. Titles are in `notes.results.titles`. Proof: `after-search.png`.
- **Home.** Clicks `[data-testid="home-icon"]`; back on `/` with `cal corbin`.

## Gotchas

- On localhost this journey FAILS. `api.artic.edu` answers `403` without CORS headers to any request whose `Referer` is `http://localhost:3000/...`, so the browser reports `Failed to fetch` and the page shows `Something went wrong`. Confirmed 2026-12-19 with curl: same URL returns 200 with a calcorbin.com referer or none. Verify this feature on production or a PR preview, and say which base you used.
- Interacting before hydration submits the form natively to `/chicago-art?search=still+life`. Always `ready()` the input first.
- Results come from a live collection, so titles change. Assert on presence, not on specific artworks.

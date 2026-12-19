# Rite Order case study

Rite Order is the lead card on `/`. The card's image and title link to the live product at `https://riteorder.com/`. Inside the same frame, under a thin rule, an underlined `read the case study` link opens `/rite-order`. The case study opens on a real screenshot of the riteorder.com demo chart with three numbered pins, next to four numbered notes. Deployment has no pin, because nothing in the chart shows it. Each pin and note jumps to its part of "the hard parts", and the arrived section's number fills black. Hovering or focusing a note lights its pin. An underlined `all projects` link at the top returns to `/`. The page ends with sections on what the app does, how it is built, the hard parts, and testing, then links to riteorder.com and back to all projects.

## Sub-features

- `rite-order-card` is the first card in `projects-section`: image alt `Rite Order`, href `https://riteorder.com/`, and a `card-case-study-12` link to `/rite-order`.
- `rite-order-shot` shows `/rite-order-seating-chart.jpg` with pins `pin-drag-and-drop`, `pin-data-model`, `pin-auth`.
- `rite-order-notes` lists the four notes. Hovering or focusing one sets `data-active="true"` on the matching pin.
- `rite-order-jump`: each pin and note links to `#<id>`, a section whose `h3` holds the note title. The arrived section's number marker fills black with a white numeral (`:target`).
- `rite-order-sections`: `h2`s `what it does`, `how it's built`, `the hard parts`, `testing`.
- `rite-order-live`: the header and footer both link to `https://riteorder.com/`.

## How to get to it (user POV)

- Click `read the case study` under the Rite Order card on `/`.
- Open `/rite-order`.

## Driving it with ego-browser

Preconditions: doctor passes for the base URL.

- **Card.** Run `scripts/drive.sh landing [baseUrl]`. It checks the first card's image alt is `Rite Order` with href `https://riteorder.com/`, and that exactly one card carries a case-study link, to `/rite-order` (`notes.landing.caseStudies`).
- **Case study.** Run `scripts/drive.sh rite-order [baseUrl]`. It clicks the case-study link on `/`, then checks the `h1`, the four `h2`s, at least two live links, the screenshot loaded, three pins and four notes, each pin pointing at a section with an `h3`, and no horizontal scroll. It hovers the auth note and waits for `pin-auth` to read `data-active="true"`, then clicks `pin-data-model`, waits for `#data-model` at the top of the viewport, and checks its number marker differs in color from an unvisited section's (`notes.arrival`). Proof: `before.png`, `after-hover-note.png`, `after-pin-click.png`, and `notes.page`.
- **Phone.** `landing-mobile` covers the card at 375px and 320px, including the 44px case-study link.

## Gotchas

- `openFromLanding("/rite-order")` clicks the case-study link, because it is the only landing link to that route. The card's own link leaves the site.
- Pins and section numbers are 28px outlined circles. A pin's transparent `::after` (inset -8px) widens its tap area to 44px. Measure the `::after` inset, not the box, when checking tap size.
- The screenshot is a static file in `public/`. Its singer names are riteorder.com's own sample names. Recapture it from the riteorder.com demo if the product's look changes.
- The `seating-chart` repo is private, so the page has no code link. Do not add a `View the code` check.

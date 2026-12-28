---
version: 1
slug: "src-app-rite-order-page-tsx"
primary_target: "src/app/rite-order/page.tsx"
related_targets: ["src/components/RiteOrder/RiteOrder.tsx","src/components/Card/Card.tsx"]
---

# Rite Order case study

Scope: `/rite-order` case-study page plus the case-study link on the lead Rite Order project card. The link sits inside the card's frame as an underlined row under a thin rule, and the frame lives on the card's `<article>` so the card and link lift together.
Mode: read. Audience: hiring managers skimming in under a minute.
Job: show what Rite Order does and how Cal built it solo, then send the reader to riteorder.com.
Proof: the real riteorder.com demo chart screenshot (`public/rite-order-seating-chart.jpg`: the public "Seat the choir" demo panel on https://riteorder.com/, captured 2026-12-19 in ego-lite at 3x after its entrance animation, cropped to 1656x1380; singer names are riteorder.com's own samples) and facts taken from the seating-chart repo only. No metrics, users, or testimonials.
Constraints: static export, no comments, 200-line files, 80-line functions. The seating-chart repo is private, so no code link.

## Direction contract

THESIS: The product is the table of contents. The reader enters through the real seating chart, and numbered pins on it lead into the write-up. It refuses the category default of a hero banner followed by a wall of headed paragraphs.

OWN-WORLD: The site's incumbent world: white ground, black monospace, wide letterspacing, lowercase headings, and the asymmetric black frame (thin top and left, heavy right and bottom). Pins and note numbers are small outlined circles (black ring, black numeral on white) that echo the chart's round seats, and fill black with a white numeral when active or arrived. The screenshot carries the page's color. The site's existing blue, #1e90ff, appears only as the keyboard focus ring.

STORY: The reader sees a working choir chart, reads four one-line notes (three pinned to places on it; deployment has no visible place), follows one into its section, and leaves through the live link to riteorder.com or back to projects.

FIRST VIEWPORT: Centered lowercase title, a one-line lede with the live link, then a two-column stage: the framed screenshot with three pins on the left, the four numbered notes on the right. On phones the stage stacks, and pins stay 28px with a 44px tap area so they do not bury a 330px-wide image.

FORM: Annotated screenshot, structure 7 of 7 in the grounded list. seed:8c445b23690c61f2

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

Open decisions: none.

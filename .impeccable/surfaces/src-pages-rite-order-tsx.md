---
version: 1
slug: "src-pages-rite-order-tsx"
primary_target: "src/pages/rite-order.tsx"
related_targets: ["src/components/RiteOrder/RiteOrder.tsx","src/components/Card/Card.tsx"]
---

# Rite Order case study

Scope: `/rite-order` case-study page plus the case-study link on the lead Rite Order project card.
Mode: read. Audience: hiring managers skimming in under a minute.
Job: show what Rite Order does and how Cal built it solo, then send the reader to riteorder.com.
Proof: the real riteorder.com demo chart screenshot (`public/rite-order-seating-chart.jpg`) and facts taken from the seating-chart repo only. No metrics, users, or testimonials.
Constraints: static export, no comments, 200-line files, 80-line functions. The seating-chart repo is private, so no code link.

## Direction contract

THESIS: The product is the table of contents. The reader enters through the real seating chart, and numbered pins on it lead into the write-up. It refuses the category default of a hero banner followed by a wall of headed paragraphs.

OWN-WORLD: The site's incumbent world: white ground, black monospace, wide letterspacing, lowercase headings, and the asymmetric black frame (thin top and left, heavy right and bottom). Pins and note numbers are solid black squares with white numerals. The only color on the page comes from the screenshot itself.

STORY: The reader sees a working choir chart, reads four one-line notes tied to places on it, follows one into its section, and leaves through the live link to riteorder.com or back to projects.

FIRST VIEWPORT: Centered lowercase title, a one-line lede with the live link, then a two-column stage: the framed screenshot with four pins on the left, the four numbered notes on the right. On phones the stage stacks and pins stay 44px.

FORM: Annotated screenshot, structure 7 of 7 in the grounded list. seed: none (unavailable)

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

Open decisions: none.

# Landing page

The home page introduces Cal: name, job title, social links, bio, talks, and a grid of project cards. Hovering a card's image shows its description.

## Sub-features

- `landing-header` shows `cal corbin` and the job title.
- `landing-socials` links email, LinkedIn, GitHub and Discord.
- `landing-bio` shows the bio paragraph.
- `landing-cards` lists one card per project with title, image and link.
- `landing-hover` reveals a card's description on mouse enter.

## How to get to it (user POV)

- Open `/`.
- Click the home icon on Chicago Art search results.

## Driving it with ego-browser

Preconditions: doctor passes for the base URL.

- **Render.** Run `scripts/drive.sh landing [baseUrl]`. `h1` is `cal corbin`; `[data-testid="about-me"]` contains `software engineer`; `cal-email`, `cal-linkedin`, `cal-github`, `cal-discord` have hrefs; `projects-section` holds 10 `a` cards with title and href (count recorded in `notes.landing.cards`).
- **Hover.** The journey hovers `[data-testid="card-image-8"]` (Chicago Art). That card's `card-overlay` flips `aria-hidden` from `true` to `false`. Proof: `before.png` and `after-hover.png`.

## Gotchas

- The hover handler toggles on every mouse enter, so a second hover hides the description again. Hover once per page load.
- The card count changes whenever `src/constants/projects.ts` changes. The journey checks for at least one card, not a fixed number.
- Card images load from Pexels and Unsplash. A missing image shows the `alt` text and is not a journey failure.

# Landing page

The home page introduces Cal: name, job title, social links, bio, talks, and a grid of project cards. Hovering a card's image shows its description. On touch phones the layout reflows to one column, and each card shows its description under the title.

## Sub-features

- `landing-head` sets `<html lang="en">` (from `src/app/layout.tsx`), the title, meta description, canonical `https://calcorbin.com`, Open Graph and Twitter card tags with `/og.png`, and `ProfilePage` JSON-LD whose `Person` `sameAs` lists LinkedIn and GitHub.
- `landing-header` shows `cal corbin`, the job title, the email address, and a framed `read my résumé` link to `/resume` (see [resume.md](resume.md)).
- `landing-socials` links email, LinkedIn, GitHub and Discord.
- `landing-bio` shows the bio paragraph.
- `landing-cards` lists one card per project with title, image and link, each in an `article`. Rite Order leads, with a `read the case study` link under it (see [rite-order.md](rite-order.md)).
- `landing-hover` reveals a card's description on mouse enter.
- `landing-phone` fits phones down to 320px wide with no sideways scroll. On touch screens (`hover: none`), card descriptions show under the title, every link and button is at least 44x44, the talks arrows sit in a row under the player, and contact fields use 16px text so iOS does not zoom on focus.

## How to get to it (user POV)

- Open `/`.
- Click the home icon on Chicago Art search results.

## Driving it with ego-browser

Preconditions: doctor passes for the base URL.

- **Render.** Run `scripts/drive.sh landing [baseUrl]`. `h1` is `cal corbin`; `[data-testid="about-me"]` contains `software engineer`; `cal-email`, `cal-linkedin`, `cal-github`, `cal-discord` have hrefs; `projects-section` holds a `projects-work` group (heading `projects`) before a `projects-play` group (heading `playground`), with one `article > a:first-child` card per project with title (image alt) and href, recorded in `notes.landing.cards`. The first is Rite Order -> `https://riteorder.com/`, and its case-study link goes to `/rite-order`.
- **Head.** The same run reads `<html lang>`, `document.title`, the description, canonical, `og:*` and `twitter:*` tags, and the JSON-LD script, and fetches the `og:image` path from the base to confirm it is served as `image/png`. Values land in `notes.head`.
- **Hover.** The journey hovers `[data-testid="card-image-8"]` (Chicago Art). That card's `card-overlay` flips `aria-hidden` from `true` to `false`. Proof: `before.png` and `after-hover.png`.
- **Phone.** Run `scripts/drive.sh landing-mobile [baseUrl]`. It emulates 375x812 and 320x640 phones with touch through CDP (`Emulation.setDeviceMetricsOverride` with `mobile: true`, `Emulation.setTouchEmulationEnabled`). At each width it checks no horizontal scroll, the Chicago Art card's `card-overlay` visible and in flow, no link or button under 44x44 inside `landing-page`, and the talks arrows in one row below the player. Then it taps `work with me` and checks the three fields are at least 16px. It clears the emulation at the end, even on failure. Proof: `after-375-top.png`, `after-375-cards.png`, `after-320-*.png`, `after-contact.png`, and the measurements in `notes.w375` and `notes.w320`.

## Gotchas

- The hover handler toggles on every mouse enter, so a second hover hides the description again. Hover once per page load.
- The card count changes whenever `src/constants/projects.ts` changes. The journey checks for at least one card, not a fixed number.
- With `mobile: true`, Chrome widens the layout viewport to fit content that overflows, so `innerWidth` grows with the overflow. Compare `scrollWidth` with the emulated width, not with `innerWidth`.
- Phone emulation is Chromium only. It proves layout and media queries, not real iOS Safari touch or the notch safe area.
- A card's `textContent` includes its hidden description. Read the title from the image `alt`.
- Card images load from Pexels and Unsplash, except Rite Order's, which is a local file. A missing image shows the `alt` text and is not a journey failure.

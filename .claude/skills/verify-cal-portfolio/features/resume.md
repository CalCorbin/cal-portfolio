# Résumé

The landing header ends with a framed `read my résumé` link under the email address. It opens `/resume`, the résumé as one framed sheet in the PDF's order: name, title, city, a contact line (email, GitHub, LinkedIn), summary, then `experience`, `skills`, `education`, `projects`. A top bar links back to `/` as `cal corbin` and offers `download pdf`, which serves `/cal-corbin-resume.pdf`. The footer repeats the download and links to `see the projects`, which lands on the landing's projects section (`/#projects`). The phone number is in the PDF only, never on the page. Printing hides both bars and the frame.

## Sub-features

- `resume-link` in `header-title`: href `/resume`, at least 44px tall.
- `resume-sheet`: `h1` `cal corbin`, four `h2`s in order, three `article` roles. Each role's `h3` reads `<title> <company>` with a space between them, and its dates are `time` elements shown as `Mon YYYY`, with `Present` for the current role.
- `resume-pdf`: every `a[download]` points at `/cal-corbin-resume.pdf`, served as `application/pdf`.
- `resume-close`: the footer's `see the projects` link goes to `/#projects`, the `id` on `projects-section`.
- `resume-meta`: title `Résumé | Cal Corbin`, canonical `https://calcorbin.com/resume`, `WebPage` JSON-LD, listed in `public/sitemap.xml`.
- `resume-phone`: no sideways scroll down to 320px, and every link on the page is at least 44px tall.

## How to get to it (user POV)

- Open `/` and click `read my résumé` under the email address.
- Open `/resume` directly from a shared link.

## Driving it with ego-browser

Preconditions: doctor passes for the base URL.

- Run `scripts/drive.sh resume [baseUrl]`. It clicks `resume-link` on `/`, then reads the title, canonical, `h1`, `h2`s and role count, and fetches the `a[download]` href to confirm `200 application/pdf`. It also checks that `550-6895` is absent from the page text. Values land in `notes.landingLink` and `notes.page`.
- It then emulates 1440x900, 375x812 and 320x640 through CDP. At each width it checks no horizontal scroll, the download button height, and that no link inside `resume-page` is under 44px tall. Measurements land in `notes.widths`. It clears the emulation afterward, even on failure.
- Last, it checks the first role's `h3` text, clicks the footer `see the projects` link, and waits for `/` with hash `#projects` and the projects section near the top of the window.
- Proof: `before.png` (landing), `after-open-resume.png`, `after-width-1440.png`, `after-width-375.png`, `after-width-320.png`, `after-see-projects.png`.

## Gotchas

- The PDF is a static copy of Cal's résumé in `public/`. When the résumé changes, replace that file and keep `src/constants/resume.ts` in step with it. The page content comes from the constants file, not the PDF.
- The PDF prints `calcorbin.com/chicagoart`, which is not a route. The page links `/chicago-art`.

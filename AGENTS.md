# cal-portfolio

Cal Corbin's portfolio site, served at calcorbin.com.

## Current state

- Next.js 16 on the App Router. Each route is a folder in `src/app` with a `page.tsx` that exports its `metadata`. The root layout is `src/app/layout.tsx`.
- Every route prerenders static. The site is hosted on the free Firebase Spark plan, which cannot run Cloud Functions, so a dynamic route breaks the deploy. `images.unoptimized` stays on for the same reason.
- `package-lock.json` is committed. Install with `npm ci` so local, CI, and deploys use the same versions. Do not gitignore the lockfile.
- Checks: `npm run format:check`, `npx eslint .`, `npx tsc --noEmit`, `npm test`, and `npm run build`. Same-repo PRs get a Firebase preview and Cypress against it; Dependabot and fork PRs run Cypress against a local production build.

## Browser verification

Verify every UI change in a real browser with ego-lite, through the `ego-browser` CLI. Run `ego-browser skill` for its usage guide. To launch the site and drive its journeys, follow `.claude/skills/verify-cal-portfolio/SKILL.md`. Do not use other browser tools.

# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: hiring managers and recruiters evaluating Cal Corbin as a software engineer candidate. They arrive from a résumé, application, or profile link, skim quickly, and decide whether Cal is worth a conversation.

## Product Purpose

calcorbin.com is Cal Corbin's personal developer portfolio. It exists to show that Cal is a curious builder who explores varied ideas end to end: games, public-API explorers, visualizations, and playful experiments. Success means a hiring manager leaves convinced of that curiosity and range, and reaches out.

## Positioning

The site is itself a collection of working, interactive projects. Visitors play and use the work directly. The one exception is Rite Order, Cal's production app, which leads the project grid and gets a short case study at `/rite-order`, because a hiring manager cannot sign in to it.

## Operating Context

Hosted on Firebase Hosting as a statically exported Next.js site. Same-repo pull requests get an ephemeral Firebase preview with Cypress end-to-end checks. Dependabot and fork pull requests run Cypress against a local production build.

## Capabilities and Constraints

- Landing page with project cards linking to each project.
- Rite Order case study (`/rite-order`): the lead project, a real screenshot with numbered notes on architecture, auth, data model, deployment and testing.
- Projects: Chicago Art Institute explorer (live Art Institute of Chicago API), CatChat, TicTacToe, Minesweeper, HexClock.
- Contact modal that submits via Formspree.
- Static export only: no server runtime, and images are unoptimized globally.
- Strict ESLint rules, including no code comments and file/function length caps.

## Brand Commitments

- The existing visual look is part of Cal's originality and personality. Keep it, and expand on it rather than replace it.
- Voice is personal and informal.

## Evidence on Hand

- The live, interactive projects themselves are the evidence.
- No testimonials, metrics, or employer endorsements exist. Do not fabricate any.

## Product Principles

1. The work is the proof: let visitors use the projects, not read about them.
2. Show range and curiosity over polish on a single thing.
3. Preserve the incumbent personality; extend it, never sand it down.
4. Respect a hiring manager's time: make the path to each project and to contact obvious.

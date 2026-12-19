// journey: landing (read-only). Header, socials, talks, project cards, hover description.
await page.goto(BASE + "/");
check(await until(() => !!document.querySelector('[data-testid="landing-page"]')), "landing-page rendered");
check(await ready('[data-testid="card-image-8"]'), "landing hydrated");
const l = await page.evaluate(() => ({
  h1: document.querySelector("h1")?.textContent,
  title: document.querySelector('[data-testid="about-me"]')?.textContent,
  socials: ["cal-email", "cal-linkedin", "cal-github", "cal-discord"].map((t) => document.querySelector(`[data-testid="${t}"]`)?.getAttribute("href")),
  cards: [...document.querySelectorAll('[data-testid="projects-section"] > article > a:first-child')].map((a) => ({ title: a.querySelector("img")?.alt, href: a.getAttribute("href") })),
  caseStudies: [...document.querySelectorAll('[data-testid^="card-case-study-"]')].map((a) => ({ text: a.textContent.trim(), href: a.getAttribute("href") })),
  bio: !!document.querySelector('[data-testid="bio-section"]')?.textContent.trim(),
  contactButton: !!document.querySelector('button[aria-label="Open contact form"]'),
}));
notes.landing = l;
check(l.h1 === "cal corbin", "h1 is 'cal corbin' (" + l.h1 + ")");
check(/software engineer/.test(l.title || ""), "job title shown");
check(l.socials.every(Boolean), "4 social links have hrefs");
check(l.bio, "bio text present");
check(l.cards.length >= 1 && l.cards.every((c) => c.title && c.href), l.cards.length + " project cards with title and href");
check(l.cards[0]?.title === "Rite Order" && l.cards[0]?.href === "https://riteorder.com/", "lead card is Rite Order -> riteorder.com (" + JSON.stringify(l.cards[0]) + ")");
check(l.caseStudies.length === 1 && l.caseStudies[0].href === "/rite-order", "Rite Order card carries the case-study link (" + JSON.stringify(l.caseStudies) + ")");
check(l.contactButton, "'work with me' contact button present");
const before = await page.evaluate(() => document.querySelector('[data-testid="card-image-8"]')?.closest("a")?.querySelector('[data-testid="card-overlay"]')?.getAttribute("aria-hidden"));
await shot("before");
await page.hover('loc=css:[data-testid="card-image-8"]');
check(await until(() => document.querySelector('[data-testid="card-image-8"]').closest("a").querySelector('[data-testid="card-overlay"]').getAttribute("aria-hidden") === "false"), "hover on Chicago Art card reveals description (aria-hidden " + before + " -> false)");
notes.overlay = await page.evaluate(() => document.querySelector('[data-testid="card-image-8"]').closest("a").querySelector('[data-testid="card-overlay"]').textContent);
await shot("after-hover");

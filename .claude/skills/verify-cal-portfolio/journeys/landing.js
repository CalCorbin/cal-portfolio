// journey: landing (read-only). Head metadata, header, socials, talks, project cards, hover description.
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
const head = await page.evaluate(async () => {
  const meta = (sel) => document.querySelector(sel)?.getAttribute("content");
  const ld = JSON.parse(document.querySelector('script[type="application/ld+json"]')?.textContent || "{}");
  const og = meta('meta[property="og:image"]');
  const ogImage = og ? await fetch(new URL(og).pathname).then((r) => r.ok && r.headers.get("content-type"), () => false) : false;
  return {
    lang: document.documentElement.lang,
    title: document.title,
    description: meta('meta[name="description"]'),
    canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href"),
    og: ["title", "description", "image", "url", "type"].map((k) => [k, meta(`meta[property="og:${k}"]`)]),
    twitter: ["card", "title", "description", "image"].map((k) => [k, meta(`meta[name="twitter:${k}"]`)]),
    ogImage,
    ld: { type: ld["@type"], person: ld.mainEntity?.["@type"], sameAs: ld.mainEntity?.sameAs },
  };
});
notes.head = head;
check(head.lang === "en", "<html lang> is en (" + head.lang + ")");
check(/Cal Corbin/.test(head.title), "document title set (" + head.title + ")");
check(!!head.description, "meta description set");
check(head.canonical === "https://calcorbin.com/", "canonical is https://calcorbin.com/ (" + head.canonical + ")");
check(head.og.every(([, v]) => v), "og:title/description/image/url/type all set");
check(head.twitter.every(([, v]) => v), "twitter:card/title/description/image all set");
check(head.ogImage === "image/png", "og.png served by this base as image/png (" + head.ogImage + ")");
check(head.ld.type === "ProfilePage" && head.ld.person === "Person", "JSON-LD is ProfilePage with Person mainEntity");
check(JSON.stringify(head.ld.sameAs) === JSON.stringify(["https://www.linkedin.com/in/calcorbin/", "https://github.com/CalCorbin"]), "JSON-LD sameAs lists LinkedIn and GitHub");
const before = await page.evaluate(() => document.querySelector('[data-testid="card-image-8"]')?.closest("a")?.querySelector('[data-testid="card-overlay"]')?.getAttribute("aria-hidden"));
await shot("before");
await page.hover('loc=css:[data-testid="card-image-8"]');
check(await until(() => document.querySelector('[data-testid="card-image-8"]').closest("a").querySelector('[data-testid="card-overlay"]').getAttribute("aria-hidden") === "false"), "hover on Chicago Art card reveals description (aria-hidden " + before + " -> false)");
notes.overlay = await page.evaluate(() => document.querySelector('[data-testid="card-image-8"]').closest("a").querySelector('[data-testid="card-overlay"]').textContent);
await shot("after-hover");

// journey: chicago-art (read-only; calls the public api.artic.edu).
await openFromLanding("/chicago-art");
check(await until(() => document.querySelector("h1")?.textContent === "Chicago Art Institute Explorer"), "explorer heading shown");
check(await ready('[data-testid="search-input"]'), "search box hydrated");
await shot("before");
await page.fill('loc=css:[data-testid="search-input"]', "still life");
await page.click('loc=css:[data-testid="search-button"]');
check(await until(() => location.pathname === "/chicago-art/search" && new URLSearchParams(location.search).get("q") === "still life"), "navigated to /chicago-art/search?q=still life");
await until(() => document.querySelectorAll('[data-testid^="art-listing-title-"]').length > 0 || /Something went wrong/.test(document.body.innerText), undefined, 30000);
check(!/Something went wrong/.test(await text()), "no 'Something went wrong' error page (localhost: api.artic.edu 403s localhost referers, see features/chicago-art.md)");
check(await page.evaluate(() => document.querySelectorAll('[data-testid^="art-listing-title-"]').length > 0), "art listings rendered");
const r = await page.evaluate(() => ({
  titles: [...document.querySelectorAll('[data-testid^="art-listing-title-"]')].slice(0, 5).map((e) => e.textContent),
  count: document.querySelectorAll('[data-testid^="art-listing-title-"]').length,
  inputValue: document.querySelector('[data-testid="search-input"]')?.value,
  chips: !!document.querySelector('[data-testid="filter-chips"]'),
  articCalls: performance.getEntriesByType("resource").map((e) => e.name).filter((n) => n.includes("api.artic.edu")),
}));
notes.results = r;
check(r.inputValue === "still life", "navbar search box keeps query");
check(r.articCalls.some((u) => u.includes("still")), "browser called api.artic.edu with the query");
await shot("after-search");
await page.click('loc=css:[data-testid="home-icon"]');
check(await until(() => location.pathname === "/" && document.querySelector("h1")?.textContent === "cal corbin"), "home icon returns to landing");

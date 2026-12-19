// Shared prelude, prepended to every journey by drive.sh, which also wraps the journey in try/catch and calls finish(). __BASE__ / __OUT__ / __JOURNEY__ are substituted.
const fs = await import("node:fs/promises");
const BASE = "__BASE__", OUT = "__OUT__", JOURNEY = "__JOURNEY__";
const NAME = "verify-cal-portfolio";
const entry = (await listTaskSpaces()).find((s) => s.name === NAME);
if (entry && entry.ownership === "agentDelegatedToUser") throw new Error("user has control of task space " + NAME + "; stop");
const task = !entry ? await createTaskSpace(NAME) : entry.ownership === "user" ? await claimTaskSpace(NAME) : await useTaskSpace(NAME);
const page = task.page("p1");
const fails = [];
const notes = {};
const check = (ok, msg) => { if (!ok) fails.push(msg); console.log((ok ? "ok   " : "FAIL ") + msg); return ok; };
const shot = async (name) => { await page.screenshot({ path: OUT + "/" + name + ".png" }); };
const text = () => page.evaluate(() => document.body.innerText);
const until = (fn, arg, timeout = 15000) => page.waitForFunction(fn, arg, { timeout }).then(() => true, () => false);
// Hydrated = React attached props to the element. Interacting earlier hits plain HTML (forms submit natively, clicks do nothing).
const ready = (css, timeout = 20000) => until((c) => { const e = document.querySelector(c); return !!e && Object.keys(e).some((k) => k.startsWith("__reactProps")); }, css, timeout);
const openFromLanding = async (href) => {
  await page.goto(BASE + "/");
  check(await ready('[data-testid="projects-section"] a[href="' + href + '"]'), "landing rendered and hydrated");
  await page.click('loc=css:[data-testid="projects-section"] a[href="' + href + '"]');
  check(await until((h) => location.pathname === h, href), "card click navigated to " + href);
};
const finish = async () => {
  await fs.writeFile(OUT + "/snapshot.txt", await page.snapshot({ scope: "full_page" }));
  await shot("screenshot");
  await fs.writeFile(OUT + "/result.json", JSON.stringify({ journey: JOURNEY, base: BASE, url: await page.url(), notes, fails }, null, 2));
  console.log(fails.length ? "FAIL " + JOURNEY + ": " + fails.join("; ") : "PASS " + JOURNEY);
};

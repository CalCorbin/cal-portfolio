// journey: hexclock (read-only; calls the public thecolorapi.com).
await openFromLanding("/hexclock");
check(await until(() => /^\d{2}:\d{2}:\d{2}$/.test(document.querySelector('[data-testid="time-display"]')?.textContent || "")), "time display shows HH:MM:SS");
const t0 = await page.evaluate(() => document.querySelector('[data-testid="time-display"]').textContent);
await shot("before");
check(await until((t) => document.querySelector('[data-testid="time-display"]').textContent !== t, t0, 5000), "clock ticks (" + t0 + " -> next second)");
const bgMatchesTime = () => {
  const hex = document.querySelector('[data-testid="time-display"]').textContent.replace(/:/g, "");
  const rgb = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(", ");
  return getComputedStyle(document.body).backgroundColor === "rgb(" + rgb + ")";
};
check(await until(bgMatchesTime, undefined, 5000), "page background matches the displayed time");
check(await until(() => !/Current color: n\/a/.test(document.body.innerText), undefined, 10000), "color name resolved from thecolorapi");
notes.state = await page.evaluate(() => ({ time: document.querySelector('[data-testid="time-display"]').textContent, bg: getComputedStyle(document.body).backgroundColor, h1: document.querySelector("h1")?.textContent }));

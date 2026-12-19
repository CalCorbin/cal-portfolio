// journey: minesweeper (read-only, client-side only). First reveal is safe; then flag a hidden cell.
await openFromLanding("/minesweeper");
check(await ready('[data-testid="board-cell"]'), "board hydrated");
check(await until(() => document.querySelectorAll('[data-testid="board-cell"]').length === 64), "8x8 board of 64 cells");
check(await page.evaluate(() => document.querySelector("h1")?.textContent === "Mine Sweeper"), "heading 'Mine Sweeper'");
await shot("before");
await page.evaluate(() => document.querySelector('[data-testid="board-cell"]').setAttribute("data-verify-first", "1"));
await page.click("loc=css:[data-verify-first]");
const revealed = () => page.evaluate(() => [...document.querySelectorAll('[data-testid="board-cell"]')].filter((c) => /revealed/.test(c.className)).length);
check(await until(() => [...document.querySelectorAll('[data-testid="board-cell"]')].some((c) => /revealed/.test(c.className))), "first click reveals cells");
notes.revealedAfterFirstClick = await revealed();
check(await page.evaluate(() => !document.body.innerText.includes("💣")), "first click never shows a bomb");
// The empty-cell cascade reveals over several renders. Wait until the revealed count holds for 500ms.
await until(() => {
  const n = [...document.querySelectorAll('[data-testid="board-cell"]')].filter((c) => /revealed/.test(c.className)).length;
  const now = performance.now();
  if (window.__verifyCount !== n) { window.__verifyCount = n; window.__verifySince = now; }
  return now - window.__verifySince > 500;
});
const target = await page.evaluate(() => {
  const c = [...document.querySelectorAll('[data-testid="board-cell"]')].find((e) => !/revealed/.test(e.className));
  if (!c) return null;
  c.scrollIntoView({ block: "center" });
  const r = c.getBoundingClientRect();
  c.setAttribute("data-verify-target", "1");
  return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
});
check(!!target, "an unrevealed cell exists to flag");
if (target) {
  await page.mouse.click(target.x, target.y, { button: "right", label: "flag hidden cell" });
  check(await until(() => document.querySelector('[data-verify-target]').textContent.includes("🚩")), "right-click flags the cell");
}
await shot("after-flag");

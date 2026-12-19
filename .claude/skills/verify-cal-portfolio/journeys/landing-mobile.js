// journey: landing-mobile (read-only). Phone widths with touch: no sideways scroll, card descriptions shown, 44px tap targets, talks arrows under the player, 16px contact inputs.
const phones = [[375, 812], [320, 640]];
try {
  await page.cdp("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
  for (const [w, h] of phones) {
    await page.cdp("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 2, mobile: true });
    await page.goto(BASE + "/");
    check(await ready('[data-testid="card-image-8"]'), w + "px: landing hydrated");
    const m = await page.evaluate(() => {
      const box = (s) => { const r = document.querySelector(s)?.getBoundingClientRect(); return r && { top: Math.round(r.top), bottom: Math.round(r.bottom), w: Math.round(r.width), h: Math.round(r.height) }; };
      const overlay = document.querySelector('[data-testid="card-image-8"]').closest("a").querySelector('[data-testid="card-overlay"]');
      return {
        vw: innerWidth,
        docW: document.documentElement.scrollWidth,
        hoverNone: matchMedia("(hover: none)").matches,
        overlay: { visibility: getComputedStyle(overlay).visibility, position: getComputedStyle(overlay).position, text: overlay.textContent },
        smallTargets: [...document.querySelectorAll('[data-testid="landing-page"] a, [data-testid="landing-page"] button')]
          .map((e) => { const r = e.getBoundingClientRect(); return [e.getAttribute("aria-label") || e.textContent.trim().slice(0, 30), Math.round(r.width), Math.round(r.height)]; })
          .filter(([, bw, bh]) => bw && (bw < 44 || bh < 44)),
        player: box('[data-testid="talks-section"] iframe'),
        prev: box('button[aria-label="Previous video"]'),
        next: box('button[aria-label="Next video"]'),
      };
    });
    notes["w" + w] = m;
    check(m.hoverNone, w + "px: touch emulation active (hover: none)");
    check(m.docW <= w && m.vw === w, w + "px: no horizontal scroll (scrollWidth " + m.docW + ", layout viewport " + m.vw + ", phone " + w + ")");
    check(m.overlay.visibility === "visible" && m.overlay.position === "static", w + "px: Chicago Art card shows its description in flow");
    check(m.smallTargets.length === 0, w + "px: every link and button is at least 44x44 (" + JSON.stringify(m.smallTargets) + ")");
    check(m.player && m.prev && m.next && m.prev.top >= m.player.bottom && m.prev.top === m.next.top, w + "px: talks arrows sit in one row under the player");
    await shot("after-" + w + "-top");
    await page.evaluate(() => document.querySelector('[data-testid="projects-section"]').scrollIntoView());
    await shot("after-" + w + "-cards");
  }
  await page.click('loc=css:button[aria-label="Open contact form"]');
  check(await until(() => !!document.querySelector("#contact-name")), "contact dialog opens on tap");
  const fonts = await page.evaluate(() => ["#contact-name", "#contact-email", "#contact-message"].map((s) => parseFloat(getComputedStyle(document.querySelector(s)).fontSize)));
  notes.contactFontPx = fonts;
  check(fonts.every((f) => f >= 16), "contact fields are at least 16px, so iOS does not zoom on focus (" + fonts.join(", ") + ")");
  await shot("after-contact");
} finally {
  await page.cdp("Emulation.clearDeviceMetricsOverride");
  await page.cdp("Emulation.setTouchEmulationEnabled", { enabled: false });
}

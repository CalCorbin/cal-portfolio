// journey: rite-order (read-only). Lead card's case-study link -> /rite-order; screenshot, pins, notes, sections, live links.
await openFromLanding("/rite-order");
check(await ready('[data-testid="pin-drag-and-drop"]'), "case study hydrated");
const r = await page.evaluate(() => {
  const img = document.querySelector('[data-testid="rite-order-page"] figure img');
  return {
    h1: document.querySelector("h1")?.textContent,
    h2: [...document.querySelectorAll("h2")].map((h) => h.textContent),
    live: [...document.querySelectorAll('a[href="https://riteorder.com/"]')].length,
    image: img ? { src: img.getAttribute("src"), loaded: img.complete && img.naturalWidth > 0, alt: img.alt } : null,
    pins: [...document.querySelectorAll('[data-testid^="pin-"]')].map((p) => {
      const id = p.getAttribute("href").slice(1);
      const box = p.getBoundingClientRect();
      return { id, label: p.getAttribute("aria-label"), target: !!document.getElementById(id)?.querySelector("h3"), size: [Math.round(box.width), Math.round(box.height)] };
    }),
    overflow: document.documentElement.scrollWidth - innerWidth,
  };
});
notes.page = r;
check(r.h1 === "rite order", "h1 is 'rite order' (" + r.h1 + ")");
check(["what it does", "how it's built", "the hard parts", "testing"].every((h) => r.h2.includes(h)), "sections: " + r.h2.join(" | "));
check(r.live >= 2, r.live + " links to https://riteorder.com/");
check(r.image?.loaded && /rite-order-seating-chart/.test(r.image.src), "screenshot loaded (" + r.image?.src + ")");
check(r.pins.length === 4 && r.pins.every((p) => p.target), "4 pins, each pointing at a hard-parts section");
check(r.overflow <= 0, "no horizontal scroll (overflow " + r.overflow + "px)");
await shot("before");
await page.hover('loc=css:a[href="#auth"]:not([data-testid])');
check(await until(() => document.querySelector('[data-testid="pin-auth"]').getAttribute("data-active") === "true"), "hovering the auth note lights pin 3");
await shot("after-hover-note");
await page.click('loc=css:[data-testid="pin-deployment"]');
check(await until(() => location.hash === "#deployment" && Math.abs(document.getElementById("deployment").getBoundingClientRect().top) < 80), "pin 4 jumps to the deployment section");
await shot("after-pin-click");

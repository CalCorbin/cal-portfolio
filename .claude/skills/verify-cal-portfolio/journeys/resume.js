// journey: resume (read-only). Landing header link -> /resume; sections, roles, PDF served, no phone number, no sideways scroll on desktop and phones.
await page.goto(BASE + "/");
check(await ready('[data-testid="resume-link"]'), "landing rendered and hydrated");
const link = await page.evaluate(() => { const a = document.querySelector('[data-testid="resume-link"]'); const r = a.getBoundingClientRect(); return { text: a.textContent.trim(), href: a.getAttribute("href"), inHeader: !!a.closest("header"), size: [Math.round(r.width), Math.round(r.height)] }; });
notes.landingLink = link;
check(link.href === "/resume" && link.inHeader, "header links to /resume ('" + link.text + "')");
check(link.size[1] >= 44, "landing résumé link is at least 44px tall (" + link.size.join("x") + ")");
await shot("before");
await page.click('loc=css:[data-testid="resume-link"]');
check(await until(() => location.pathname === "/resume"), "link click navigated to /resume");
check(await ready('[data-testid="resume-page"] a[download]'), "résumé hydrated");
const r = await page.evaluate(async () => {
  const pdf = document.querySelector("a[download]").getAttribute("href");
  const res = await fetch(pdf);
  return {
    title: document.title,
    canonical: document.querySelector('link[rel="canonical"]')?.href,
    h1: document.querySelector("h1")?.textContent,
    h2: [...document.querySelectorAll("h2")].map((h) => h.textContent),
    roles: document.querySelectorAll("main article").length,
    pdf: { href: pdf, status: res.status, type: res.headers.get("content-type") },
    phone: /550-6895/.test(document.body.innerText),
  };
});
notes.page = r;
check(r.title === "Résumé | Cal Corbin", "title " + r.title);
check(/\/resume$/.test(r.canonical || ""), "canonical " + r.canonical);
check(r.h1 === "cal corbin", "h1 " + r.h1);
check(["experience", "skills", "education", "projects"].join() === r.h2.join(), "sections: " + r.h2.join(" | "));
check(r.roles === 3, r.roles + " roles");
check(r.pdf.status === 200 && /pdf/.test(r.pdf.type || ""), "pdf served (" + r.pdf.status + " " + r.pdf.type + ")");
check(!r.phone, "phone number not on the page");
await shot("after-open-resume");
try {
  const widths = [[1440, 900], [375, 812], [320, 640]];
  notes.widths = {};
  for (const [w, h] of widths) {
    await page.cdp("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 2, mobile: w < 600 });
    const m = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - innerWidth,
      download: Math.round(document.querySelector("a[download]").getBoundingClientRect().height),
      small: [...document.querySelectorAll('[data-testid="resume-page"] a')].map((a) => { const r = a.getBoundingClientRect(); return [a.textContent.trim(), Math.round(r.height)]; }).filter(([, h]) => h < 44),
    }));
    notes.widths[w] = m;
    check(m.overflow <= 0, w + "px: no horizontal scroll (overflow " + m.overflow + "px)");
    check(m.download >= 44, w + "px: download button " + m.download + "px tall");
    check(m.small.length === 0, w + "px: every link is at least 44px tall (" + JSON.stringify(m.small) + ")");
    await shot("after-width-" + w);
  }
} finally {
  await page.cdp("Emulation.clearDeviceMetricsOverride", {});
}
const h3 = await page.evaluate(() => document.querySelector("main article h3").textContent);
check(/Engineer NCSA/.test(h3), "role heading keeps title and company apart (" + h3 + ")");
await page.click('loc=css:footer a[href="/#projects"]');
check(await until(() => location.pathname === "/" && location.hash === "#projects" && Math.abs(document.getElementById("projects").getBoundingClientRect().top) < 80), "closing link lands on the projects section");
await shot("after-see-projects");

// journey: contact. Opens the "work with me" modal, proves required-field validation,
// submits with window.fetch stubbed so NOTHING reaches Formspree, then closes the modal.
await page.goto(BASE + "/");
check(await ready('button[aria-label="Open contact form"]'), "contact button rendered and hydrated");
await page.click("loc=css:button[aria-label='Open contact form']");
check(await until(() => !!document.querySelector('[role="dialog"][aria-modal="true"]')), "dialog opened");
await shot("before");
await page.click("loc=css:[role='dialog'] button[type='submit']");
const v = await page.evaluate(() => ({ valid: document.querySelector('[role="dialog"] form').checkValidity(), invalid: [...document.querySelectorAll('[role="dialog"] input:invalid, [role="dialog"] textarea:invalid')].map((e) => e.id) }));
check(!v.valid && v.invalid.length === 3, "empty submit blocked by required fields (" + v.invalid.join(",") + ")");
await page.fill("#contact-name", "Verify Bot");
await page.fill("#contact-email", "verify@example.com");
await page.fill("#contact-message", "verification run, stubbed submit");
await page.evaluate(() => {
  window.__verifyRequests = [];
  window.fetch = async (url, init) => {
    window.__verifyRequests.push({ url: String(url), method: init?.method, fields: Object.fromEntries(init?.body?.entries?.() ?? []) });
    return new Response("{}", { status: 200, headers: { "Content-Type": "application/json" } });
  };
});
await page.click("loc=css:[role='dialog'] button[type='submit']");
check(await until(() => /message sent/.test(document.querySelector('[role="dialog"]')?.innerText || "")), "success message shown");
const reqs = await page.evaluate(() => window.__verifyRequests);
notes.stubbedRequests = reqs;
check(reqs.length === 1 && /formspree\.io/.test(reqs[0].url) && reqs[0].method === "POST", "one POST to formspree captured by stub");
check(reqs[0]?.fields?.email === "verify@example.com" && !!reqs[0]?.fields?.message, "POST body carries form fields");
await shot("after-submit");
await page.click("loc=css:button[aria-label='Close contact form']");
check(await until(() => !document.querySelector('[role="dialog"]')), "close button dismisses dialog");

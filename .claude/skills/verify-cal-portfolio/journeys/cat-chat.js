// journey: cat-chat (read-only, client-side only).
await openFromLanding("/catchat");
check(await ready('[data-testid="chat-input"]'), "cat chat page rendered and hydrated");
const pre = await page.evaluate(() => ({ h1: document.querySelector("h1")?.textContent, disabled: document.querySelector('[data-testid="send-button"]').disabled, repo: document.querySelector('[data-testid="code-sample-link"]')?.href }));
check(pre.h1 === "Cat Chat", "heading 'Cat Chat'");
check(pre.disabled, "Send disabled while input empty");
check(/github\.com\/CalCorbin\/cal-portfolio/.test(pre.repo || ""), "GitHub code link present");
await shot("before");
await page.fill('loc=css:[data-testid="chat-input"]', "hello cat");
await page.press('loc=css:[data-testid="chat-input"]', "Enter");
check(await until(() => document.querySelector('[data-testid="You-0"]')?.innerText.includes("hello cat")), "user message You-0 shows 'hello cat'");
check(await page.evaluate(() => document.querySelector('[data-testid="chat-input"]').value === ""), "input cleared after send");
await shot("after-send");
check(await until(() => !!document.querySelector('[data-testid="Cat-1"]'), undefined, 8000), "cat replies as Cat-1 (about 2s later)");
notes.reply = await page.evaluate(() => document.querySelector('[data-testid="Cat-1"]')?.innerText);

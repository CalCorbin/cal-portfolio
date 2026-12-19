// journey: tictactoe (read-only, client-side only). Pick X, match, play one move, CPU answers.
await openFromLanding("/tictactoe");
check(await ready('[data-testid="home-screen"] [role="button"]'), "home screen rendered and hydrated");
check(await page.evaluate(() => document.querySelector('[data-testid="home-screen"] button[type="button"]').disabled), "MATCH button disabled before picking a player");
await page.click("loc=role:button[name='X']");
check(await until(() => /active/.test(document.querySelector('[data-testid="player-x-underline"]').className)), "X underline active");
await shot("before");
await page.click("text=MATCH ME WITH MY OPPONENT");
check(await until(() => !!document.querySelector('[data-testid="match-screen"]')), "match screen 'Finding an opponent...' shown");
check(await until(() => !!document.querySelector('[data-testid="tictactoe-screen"]'), undefined, 10000), "board shown after matching");
check(await page.evaluate(() => document.querySelector('[data-testid="turn-display"]').textContent === "X'S TURN"), "turn display X'S TURN");
await page.click('loc=css:[data-testid="cell-1-1"]');
check(await until(() => document.querySelector('[data-testid="cell-1-1"]').textContent === "X"), "center cell shows X");
check(await until(() => document.querySelector('[data-testid="turn-display"]').textContent === "O'S TURN"), "turn passes to O");
await shot("after-move");
check(await until(() => [...document.querySelectorAll('[data-testid^="cell-"]')].filter((c) => c.textContent === "O").length === 1, undefined, 8000), "CPU placed one O");
check(await page.evaluate(() => document.querySelector('[data-testid="turn-display"]').textContent === "X'S TURN"), "turn back to X");
notes.board = await page.evaluate(() => [0, 1, 2].map((r) => [0, 1, 2].map((c) => document.querySelector(`[data-testid="cell-${r}-${c}"]`).textContent || ".").join("")));

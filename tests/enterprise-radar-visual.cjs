const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {chromium} = require('playwright');

async function main() {
  const origin = process.argv[2] || 'http://127.0.0.1:8786';
  const output = process.argv[3];
  assert.ok(output && path.isAbsolute(output), 'An absolute session-only evidence directory is required');
  fs.mkdirSync(output, {recursive: true});
  const root = path.resolve(__dirname, '..');
  const base = 'workshops/github-trending-radar/nightly/2026-12-22';
  const index = JSON.parse(fs.readFileSync(path.join(root, ...base.split('/'), 'round-index.json'), 'utf8'));
  const browser = await chromium.launch({channel: 'msedge', headless: true});
  const results = [];
  try {
    for (const width of [1280, 390]) {
      const context = await browser.newContext({viewport: {width, height: 900}});
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      for (const suffix of ['', '.en']) {
        for (const round of index.rounds) {
          await page.goto(`${origin}/${base}/${round.id}.cards${suffix}.html`, {waitUntil: 'networkidle'});
          const cards = await page.locator('.card').evaluateAll(nodes => nodes.map(node => {
            const rect = node.getBoundingClientRect();
            return {id: node.id, width: rect.width, height: rect.height, overflow: node.scrollHeight > node.clientHeight};
          }));
          assert.equal(cards.length, 7);
          for (const card of cards) {
            assert.ok(Math.abs(card.width / card.height - 0.8) < 0.00001, `${round.id}/${width}: wrong 4:5 ratio`);
            assert.ok(!card.overflow, `${round.id}/${width}/${card.id}: clipped card content`);
          }
          const horizontal = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
          assert.ok(!horizontal, `${round.id}/${width}: horizontal card overflow`);
          if (round.round === 1) {
            await page.locator('#card-1').screenshot({path: path.join(output, `r1-card1${suffix}-${width}.png`)});
          }
          results.push({file: `${round.id}.cards${suffix}.html`, width, cards: cards.length, overflow: false});
        }
        for (const color of ['light', 'dark']) {
          await page.goto(`${origin}/${base}/workbench${suffix}.html?scoutTheme=${color}`, {waitUntil: 'networkidle'});
          const state = await page.evaluate(() => ({
            theme: document.documentElement.dataset.theme,
            overflow: document.documentElement.scrollWidth > innerWidth,
            table_rows: document.querySelectorAll('#top15 tbody tr').length,
            velocity_rows: document.querySelectorAll('#fastest-rising tbody tr').length,
            p0: document.querySelectorAll('#p0 p').length
          }));
          assert.equal(state.theme, color);
          assert.equal(state.table_rows, 15);
          assert.equal(state.velocity_rows, 8);
          assert.equal(state.p0, 5);
          assert.ok(!state.overflow, `workbench/${suffix}/${width}/${color}: horizontal overflow`);
          results.push({file: `workbench${suffix}.html`, width, ...state});
        }
        const radar = suffix ? 'github-radar.html' : 'zh-github-radar.html';
        await page.goto(`${origin}/${radar}?theme=dark`, {waitUntil: 'load'});
        await page.waitForFunction(() => [...document.querySelectorAll('link[rel=stylesheet]')].every(node => node.sheet));
        const entry = await page.evaluate(() => ({
          overflow: document.documentElement.scrollWidth > innerWidth,
          current_sections: document.querySelectorAll('#nightly-radar-current').length,
          velocity_rows: document.querySelectorAll('#nightly-radar-current tbody tr').length,
          observed_link: !!document.querySelector('#nightly-radar-current a[href*="observed-velocity"]')
        }));
        assert.ok(!entry.overflow, `${radar}/${width}: document overflow`);
        assert.equal(entry.current_sections, 1);
        assert.equal(entry.velocity_rows, 8);
        assert.ok(entry.observed_link);
        results.push({file: radar, width, ...entry});
      }
      assert.deepEqual(errors, [], 'Browser runtime errors');
      await context.close();
    }
  } finally {
    await browser.close();
  }
  const receipt = {checked_at: new Date().toISOString(), scope: 'Local static layout only, not product/model execution',
    rounds: index.rounds.length, results};
  fs.writeFileSync(path.join(output, 'receipt.json'), JSON.stringify(receipt, null, 2) + '\n');
  console.log(JSON.stringify({rounds: receipt.rounds, pages: results.length, mobile_width: 390, desktop_width: 1280, errors: 0}));
}

main().catch(error => {console.error(error); process.exitCode = 1;});

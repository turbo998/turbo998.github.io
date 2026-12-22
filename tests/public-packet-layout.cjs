const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {chromium} = require('playwright');

async function main() {
  const [origin, manifestPath, output] = process.argv.slice(2);
  assert.ok(origin && manifestPath && output, 'Expected origin, public packet manifest and session output');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const entrypoints = manifest.entrypoints || manifest.bilingual_entrypoints;
  assert.ok(entrypoints && typeof entrypoints === 'object', 'Explicit packet entrypoints are required');
  const target = value => value.startsWith(manifest.requested_web_root + '/') ? value : manifest.requested_web_root + '/' + value;
  const html = manifest.files.filter(file => file.target.endsWith('.html')).map(file => ({...file, target: target(file.target)}));
  const browser = await chromium.launch({channel: 'msedge', headless: true});
  const results = [];
  try {
    for (const width of [390, 1280]) {
      const context = await browser.newContext({viewport: {width, height: 900}});
      const page = await context.newPage();
      const errors = [], external = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('request', request => {
        const url = request.url();
        if (/^https?:/.test(url) && new URL(url).origin !== new URL(origin).origin) external.push(url);
      });
      for (const file of html) {
        await page.goto(`${origin}/${file.target}?scoutTheme=light`, {waitUntil: 'networkidle'});
        const result = await page.evaluate(() => ({
          title: document.title, heading: document.querySelector('h1')?.textContent || null,
          overflow: document.documentElement.scrollWidth > innerWidth,
          cards: [...document.querySelectorAll('article.card,.report-card,.review-card')].map(node => ({
            width: node.getBoundingClientRect().width, height: node.getBoundingClientRect().height,
            clipped: node.scrollHeight > node.clientHeight
          }))
        }));
        assert.ok(result.title, `${file.target}: missing title`);
        assert.ok(!result.overflow, `${file.target}/${width}: document overflow`);
        if (/cards(?:\.[a-z-]+)?\.html$/i.test(file.target)) {
          assert.equal(result.cards.length, 7, `${file.target}: seven cards required`);
          if (width === 1280) for (const card of result.cards) assert.ok(Math.abs(card.width / card.height - 0.8) < 0.00001, `${file.target}: expected 4:5 export geometry`);
        }
        for (const card of result.cards) assert.ok(!card.clipped, `${file.target}/${width}: clipped card`);
        results.push({file: file.target, width, ...result});
      }
      assert.deepEqual(errors, [], 'Static packet runtime errors');
      assert.deepEqual(external, [], 'Offline packet made external requests');
      await context.close();
    }
    const page = await browser.newPage({viewport: {width: 390, height: 900}});
    for (const theme of ['light', 'dark']) {
      for (const [language, entry] of Object.entries(entrypoints)) {
        const url = new URL(target(entry), origin + '/');
        url.searchParams.set('scoutTheme', theme);
        url.searchParams.set('theme', theme);
        await page.goto(url.href, {waitUntil: 'networkidle'});
        const state = await page.evaluate(() => ({
          lang: document.documentElement.lang, theme: document.documentElement.dataset.theme,
          background: getComputedStyle(document.body).backgroundColor,
          overflow: document.documentElement.scrollWidth > innerWidth,
          links: [...document.querySelectorAll('a[href]')].map(node => node.getAttribute('href'))
        }));
        assert.ok(!state.overflow, `entry/${language}/${theme}: document overflow`);
        if (state.theme) assert.equal(state.theme, theme);
        results.push({entry: language, requested_theme: theme, ...state});
      }
    }
  } finally {
    await browser.close();
  }
  fs.mkdirSync(path.dirname(output), {recursive: true});
  fs.writeFileSync(output, JSON.stringify({source_revision: manifest.source_head,
    scope: 'Independent static layout and offline network check; seven-card 4:5 export geometry at desktop, readable unclipped reflow at mobile. Not product, source-suite or cloud acceptance',
    checked_at: new Date().toISOString(), results}, null, 2) + '\n');
  console.log(JSON.stringify({source_revision: manifest.source_head, html_files: html.length, contexts: results.length, errors: 0}));
}
main().catch(error => {console.error(error); process.exitCode = 1;});

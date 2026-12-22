const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {chromium} = require('playwright');

async function main() {
  const [origin, output] = process.argv.slice(2);
  assert.ok(origin && output, 'Expected preview origin and session-only receipt path');
  const browser = await chromium.launch({channel:'msedge',headless:true});
  const results = [];
  try {
    for (const width of [390,1280]) {
      const context = await browser.newContext({viewport:{width,height:900}});
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      for (const theme of ['light','dark']) for (const en of [false,true]) {
        const collection = `nightly-2026-12-22${en?'.en':''}.html`;
        await page.goto(`${origin}/${collection}?scoutTheme=${theme}`,{waitUntil:'networkidle'});
        const current = await page.evaluate(() => ({
          lang:document.documentElement.lang,theme:document.documentElement.dataset.theme,
          width:innerWidth,documentWidth:document.documentElement.scrollWidth,
          domains:[...document.querySelectorAll('[data-domain]')].map(node=>node.dataset.domain)
        }));
        assert.equal(current.lang,en?'en':'zh-CN');
        assert.equal(current.theme,theme);
        assert.equal(current.width,current.documentWidth);
        assert.ok(['radar','ai-infra','data','security','commerce','voice'].every(domain=>current.domains.includes(domain)));
        results.push({file:collection,...current});
        await page.goto(`${origin}/${en?'index.html':'zh.html'}?theme=${theme}`,{waitUntil:'load'});
        await page.waitForFunction(()=>[...document.querySelectorAll('link[rel=stylesheet]')].every(node=>node.sheet));
        const home = await page.evaluate(()=>({
          width:innerWidth,documentWidth:document.documentElement.scrollWidth,
          nightly:[...document.querySelectorAll('#nightly-research a')].map(node=>node.getAttribute('href'))
        }));
        assert.equal(home.width,home.documentWidth);
        assert.ok(home.nightly.some(link=>link===collection));
        results.push({file:en?'index.html':'zh.html',theme,...home});
      }
      assert.deepEqual(errors,[]);
      await context.close();
    }
  } finally {await browser.close();}
  fs.mkdirSync(path.dirname(output),{recursive:true});
  fs.writeFileSync(output,JSON.stringify({checked_at:new Date().toISOString(),scope:'Static collection and homepage layout only',results},null,2)+'\n');
  console.log(JSON.stringify({contexts:results.length,widths:[390,1280],errors:0}));
}
main().catch(error=>{console.error(error);process.exitCode=1;});

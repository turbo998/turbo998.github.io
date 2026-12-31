const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
const start = '<!-- radar-study-links:start -->';
const end = '<!-- radar-study-links:end -->';
const esc = value => String(value).replace(/[&<>"]/g, char =>
  ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[char]));

function insertBlock(html, block) {
  assert.match(html, /<main\b/);
  assert.ok(html.split(start).length <= 2, 'Duplicate owned study blocks');
  html = html.replace(/<!-- radar-study-links:start -->[\s\S]*?<!-- radar-study-links:end -->/, '');
  const boundary = '</section><!-- nightly-radar-current:end -->';
  return html.includes(boundary) ? html.replace(boundary, block + boundary) :
    html.replace('</main>', block + '</main>');
}

function linkStudies(shift) {
  assert.match(shift, /^\d{4}-\d{2}-\d{2}$/);
  const relative = `workshops/github-trending-radar/nightly/${shift}`;
  const dir = path.join(root, ...relative.split('/'));
  const record = JSON.parse(fs.readFileSync(path.join(dir, 'study-links.json'), 'utf8'));
  assert.equal(record.shift_date, shift);
  for (const entry of record.entries) {
    for (const field of ['entry_zh', 'entry_en']) {
      assert.match(entry[field], new RegExp(`^workshops/radar-enterprise-patterns-${shift}/[a-z\\d.-]+\\.html$`));
      assert.ok(fs.existsSync(path.join(root, ...entry[field].split('/'))), `Missing accepted entry: ${entry[field]}`);
    }
  }
  for (const en of [false, true]) {
    const suffix = en ? '.en' : '';
    const targets = [
      {file: path.join(root, `${en ? '' : 'zh-'}github-radar.html`), prefix: ''},
      ...['workbench', 'briefing'].map(name => ({file: path.join(dir, `${name}${suffix}.html`), prefix: '../../../../'}))
    ];
    for (const target of targets) {
      const block = start + `<section class="notice"><h2>${en ? 'Accepted same-repository selection supplements' : '已验收同仓选型补充'}</h2>` +
        record.entries.map(entry => `<p><a href="${target.prefix}${esc(entry[en ? 'entry_en' : 'entry_zh'])}">${esc(entry[en ? 'title_en' : 'title_zh'])}</a><br>${esc(entry[en ? 'summary_en' : 'summary_zh'])}</p>`).join('') +
        `<p>${en ? 'Supplemental comparisons, not additional Trending ranks. Product claims are source-reported; TCO is synthetic. Local reference fixtures are not vendor or model tests.' :
          '补充比较不是新增热榜席位。产品能力为来源报告，TCO为合成假设；本地参考夹具不是厂商或模型效果测试。'}</p></section>` + end;
      const original = fs.readFileSync(target.file, 'utf8');
      const next = insertBlock(original, block);
      if (original !== next) fs.writeFileSync(target.file, next);
    }
  }
  console.log(JSON.stringify({shift, accepted_collections: record.entries.length, linked_pages: 6}));
}

if (require.main === module) linkStudies(process.argv[2]);
module.exports = {insertBlock, linkStudies};

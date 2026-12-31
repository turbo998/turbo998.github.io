const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {dailyMetric, observedMetric, tco, cards, topicMarkdown, mergeHomepageHtml, briefing} = require('../scripts/build-radar-shift.cjs');
const {hash, parseTrending} = require('../scripts/radar-shift-common.cjs');
const {insertBlock, clarifications} = require('../scripts/link-radar-studies.cjs');
const sample = '<article class="Box-row"><h2><a href="/acme/tool">acme/tool</a></h2><a href="/acme/tool/stargazers">1,234</a><span>12 stars today</span></article>';
assert.equal(parseTrending(sample)[0].stars_today_displayed, 12);
assert.equal(parseTrending(sample)[0].stars_displayed, 1234);
assert.equal(parseTrending(sample.replace('<span>12 stars today</span>', ''))[0].stars_today_displayed, null);
assert.throws(() => parseTrending('<article class="Box-row">no repository</article>'), /repository missing/);

assert.deepEqual(dailyMetric({stars_displayed: 100, stars_today_displayed: 10}).day_badge_normalized_pct, 10 / 90 * 100);
assert.equal(dailyMetric({stars_displayed: null, stars_today_displayed: 10}).day_badge_normalized_pct, null);
assert.equal(dailyMetric({stars_displayed: 100, stars_today_displayed: null}).growth_24h_pct, null);
assert.throws(() => dailyMetric({stars_displayed: 10, stars_today_displayed: 10}), /denominator/);
assert.throws(() => dailyMetric({stars_displayed: 10, stars_today_displayed: -1}), /Invalid/);
const start = {repo: 'acme/tool', stars: 100, at: '2026-12-25T23:00:00+08:00'};
const end = {repo: 'acme/tool', stars: 112, at: '2026-12-26T01:00:00+08:00'};
const measured = observedMetric(start, end);
assert.equal(measured.interval_hours, 2);
assert.equal(measured.observed_stars_per_hour, 6);
assert.equal(measured.observed_growth_pct, 12);
assert.equal(measured.growth_24h_pct, null);
assert.equal(observedMetric(start, {...end, stars: 100}).observed_stars_per_hour, 0);
assert.equal(observedMetric(start, {...end, stars: 98}).observed_stars_per_hour, -1);
assert.equal(observedMetric({...start, stars: 0}, end).observed_growth_pct, null);
assert.throws(() => observedMetric(start, {...end, repo: 'acme/other'}), /same repository/);
assert.throws(() => observedMetric(start, {...end, at: start.at}), /interval/);
assert.throws(() => observedMetric({...start, source_url: 'https://api.github.com/search/repositories'}, {...end, source_url: 'https://api.github.com/repos/acme/tool'}), /same endpoint/);
const legacy = '<html><head><title>Old</title></head><body><main id="legacy"><section>Prior approved content</section></main></body></html>';
const block = '<!-- nightly-radar-current:start --><section id="nightly-radar-current">New</section><!-- nightly-radar-current:end -->';
const merged = mergeHomepageHtml(legacy, block, 'Current');
assert.match(merged, /Prior approved content/);
assert.match(merged, /<title>Current<\/title>/);
assert.equal((merged.match(/id="nightly-radar-current"/g) || []).length, 1);
assert.equal(mergeHomepageHtml(merged, block, 'Current'), merged);
assert.throws(() => mergeHomepageHtml('<html></html>', block, 'Current'), /main element/);
const studyBlock = '<!-- radar-study-links:start --><section>Accepted study</section><!-- radar-study-links:end -->';
const linked = insertBlock(legacy, studyBlock);
assert.match(linked, /Prior approved content/);
assert.equal(insertBlock(linked, studyBlock), linked, 'Study linking must be idempotent and preserve prior content');
assert.throws(() => insertBlock('<html></html>', studyBlock));
const correction = {repo: 'acme/tool', verified_on: '2027-01-01',
  source_url: `https://github.com/acme/tool/blob/${'a'.repeat(40)}/README.md`,
  summary_zh: '新的上游边界 <未实测>', summary_en: 'Later scope <not tested>'};
assert.equal(clarifications({}, true), '');
assert.match(clarifications({source_clarifications: [correction]}, true), /&lt;not tested&gt;/);
assert.match(clarifications({source_clarifications: [correction]}, false), /原始榜单输入和观测数值保持封存/);
assert.throws(() => clarifications({source_clarifications: [{...correction,
  source_url: 'https://example.com/unpinned'}]}, true), /https/);

const root = path.resolve(__dirname, '..'), shift = process.argv[2] || '2026-12-25';
const base = path.join(root, 'workshops', 'github-trending-radar');
const dir = path.join(base, 'nightly', shift);
const json = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const editorial = json(path.join(dir, 'editorial.json')), report = json(path.join(dir, 'report.json'));
const snapshot = json(path.join(base, 'evidence', shift, editorial.snapshot));
assert.equal(report.snapshot_sha256, hash(fs.readFileSync(path.join(base, 'evidence', shift, editorial.snapshot))));
assert.equal(report.top15.length, 15);
assert.equal(report.fastest_rising.length, editorial.ranking_mode === 'api-observation-fallback' ? 0 : 8);
assert.equal(report.model_benchmark_executed, false);
assert.equal(report.model_latency_ms, null);
for (const source of [...snapshot.snapshots, ...snapshot.searches]) {
  assert.equal(source.sha256, hash(fs.readFileSync(path.join(base, 'evidence', shift, source.evidence_file))));
}
for (const row of report.top15) {
  const page = snapshot.snapshots.find(x => x.url === row.source_url);
  const meta = json(path.join(base, 'evidence', shift, editorial.metadata)).records.find(x => x.full_name === row.repo);
  const raw = editorial.ranking_mode === 'api-observation-fallback' ?
    {stars_today_displayed: null, stars_displayed: meta.stargazers_count} :
    page.rows.find(x => x.full_name === row.repo);
  assert.equal(row.stars_today_displayed, raw.stars_today_displayed);
  assert.equal(row.stars_displayed, raw.stars_displayed);
  assert.equal(row.growth_24h_pct, null);
  assert.deepEqual(dailyMetric(row).day_badge_denominator, row.day_badge_denominator);
}
assert.deepEqual(report.fastest_rising.map(x => x.repo),
  report.top15.filter(x => x.stars_today_displayed !== null).slice(0, 8).map(x => x.repo));
for (const row of report.new_watch) {
  assert.ok(row.age_days > 0 && row.age_days <= 14);
  assert.equal(row.recent_slope, null);
  assert.equal(row.lifetime_average_stars_per_day, row.stars / row.age_days);
}
if (fs.existsSync(path.join(dir, 'observed-velocity.json'))) {
  const observed = json(path.join(dir, 'observed-velocity.json'));
  assert.equal(hash(fs.readFileSync(path.resolve(dir, observed.observation_file))), observed.observation_sha256);
  if (observed.velocity_ranking_eligible === true) {
    const baselineFile = path.join(dir, observed.source_baseline.split('/')[0]);
    const baseline = json(baselineFile);
    assert.equal(hash(fs.readFileSync(baselineFile)), observed.baseline_sha256);
    for (const row of observed.rows) {
      const expected = observedMetric(baseline.observations.find(x => x.repo === row.repo), observed.observations.find(x => x.repo === row.repo));
      for (const key of Object.keys(expected)) assert.deepEqual(row[key], expected[key]);
    }
  } else {
    assert.equal(observed.baseline_kind, 'search-index-to-repository-rest');
    assert.equal(observed.velocity_ranking_eligible, false);
  }
}

function localLinks(file) {
  const text = fs.readFileSync(file, 'utf8');
  for (const match of text.matchAll(/href="([^"]+)"/g)) {
    const href = match[1].replace(/&amp;/g, '&');
    if (/^(?:https?:|data:|#)/.test(href)) continue;
    assert.ok(fs.existsSync(path.resolve(path.dirname(file), href.split(/[?#]/)[0])), `${file}: ${href}`);
  }
}
for (const name of fs.readdirSync(dir).filter(x => /\.topic\.json$/.test(x))) {
  const topic = json(path.join(dir, name)), sealed = json(path.join(dir, `${topic.slug}.report.json`));
  const totals = tco(topic.tco);
  assert.deepEqual(sealed.tco_paths, totals);
  assert.equal(sealed.model_latency_ms, null);
  assert.throws(() => tco({...topic.tco, volume: 0}), /volume/);
  for (const en of [false, true]) {
    const suffix = en ? '.en' : '';
    const faq = fs.readFileSync(path.join(dir, `${topic.slug}${suffix}.md`), 'utf8');
    assert.equal((faq.match(/^## /gm) || []).length, 6);
    assert.equal((faq.match(/```mermaid/g) || []).length, 3);
    assert.ok(faq.includes(`B{"${en ? 'Need ' : '是否需要'}${topic.matrix[0][1][en ? 'en' : 'zh'].replace(/"/g, "'")}${en ? '?' : '？'}"}`),
      'Selection tree must use the actual primary product layer');
    assert.equal((faq.match(/^- \[ \]/gm) || []).length, 8);
    const deck = fs.readFileSync(path.join(dir, `${topic.slug}.cards${suffix}.html`), 'utf8');
    const cardReport = topic.card_source_file ? json(path.join(dir, topic.card_source_file)) : report;
    assert.equal(deck, cards(topic, cardReport, en));
    assert.equal((deck.match(/<article class="card"/g) || []).length, 7);
    assert.match(deck, /width:900px;height:1125px/);
    assert.match(deck, /default-src 'none'; style-src 'unsafe-inline'/);
    assert.doesNotMatch(deck, /<script|<iframe|<img|<link|url\(/);
    assert.match(deck, /NOT a model benchmark/);
    localLinks(path.join(dir, `${topic.slug}${suffix}.html`));
  }
}
const firstName = fs.readdirSync(dir).find(name => /^r1-[\w-]+\.topic\.json$/.test(name));
assert.ok(firstName, 'Current shift requires a completed first study');
const first = json(path.join(dir, firstName));
assert.match(topicMarkdown({...first, sources_verified_on: '2026-12-30', sources: [
  {label: 'Official indexers', url: 'https://learn.microsoft.com/en-us/azure/search/search-indexer-overview'}
]}, true), /Verified on 2026-12-30/, 'Rebuilding must not fabricate a new source-verification date');
const missingBadgesDeck = cards(first, {...report, ranking_mode: 'api-observation-fallback', fastest_rising: []}, false);
assert.match(missingBadgesDeck, /unknown \(capture gap\) risers/);
assert.doesNotMatch(missingBadgesDeck, /8 risers|0 risers/);
const dayFile = path.join(dir, 'day-badge-report.json');
const visibleReport = fs.existsSync(dayFile) ? json(dayFile) : report;
if (first.card_headline) {
  assert.ok(briefing(report, [first], false, null).includes(first.card_headline.zh),
    'Briefing findings must come from the current topic, not a previous shift round number');
}
if (fs.existsSync(dayFile)) {
  assert.match(cards(first, {...visibleReport, fastest_rising: visibleReport.fastest_rising.slice(0, 3)}, true),
    /3 risers/, 'Card evidence must use its actual source, not a hard-coded eight-riser denominator');
  const source = json(path.join(dir, 'day-badge-editorial.json'));
  const snapshot = json(path.join(base, 'evidence', shift, source.snapshot));
  assert.equal(visibleReport.fastest_rising.length, 8);
  assert.equal(visibleReport.editorial_sha256, hash(JSON.stringify(source)));
  assert.equal(visibleReport.snapshot_sha256, hash(fs.readFileSync(path.join(base, 'evidence', shift, source.snapshot))));
  assert.equal(visibleReport.metadata_sha256, hash(fs.readFileSync(path.join(base, 'evidence', shift, source.metadata))));
  for (const row of visibleReport.top15) {
    const page = snapshot.snapshots.find(item => item.url === row.source_url);
    const item = page.rows.find(item => item.full_name === row.repo);
    assert.equal(row.stars_today_displayed, item.stars_today_displayed);
    assert.equal(row.stars_displayed, item.stars_displayed);
    assert.equal(row.growth_24h_pct, null);
  }
}
assert.throws(() => briefing(report, [first], false, null, [{source_publication_verified: false}]), /source-verified/);
assert.throws(() => briefing(report, [first], false, null, [{source_publication_verified: true,
  entry_path: `workshops/${shift}/../index.html`}]), /Unsafe/);
assert.throws(() => briefing(report, [first], false, null, [{source_publication_verified: true,
  entry_path: `workshops/playbook/${shift}/index.html`}]), /HOLD/);
assert.match(briefing(report, [first], false, null, [], [{domain: 'Pending domain', zh: '源尚未验收', en: 'Source pending'}]),
  /Pending domain.*源尚未验收/);
if (first.repo === 'stablyai/orca') {
  assert.deepEqual(tco(first.tco).map(x => Math.round(x.monthly_total_usd)), [15000, 10300, 10720, 8950]);
}
if (fs.existsSync(path.join(dir, 'r4-gateway.svg'))) {
  const icon = fs.readFileSync(path.join(dir, 'icons', 'apim.svg'));
  assert.equal(hash(icon), json(path.join(dir, 'icons', 'provenance.json')).icons[0].sha256);
  assert.ok(fs.readFileSync(path.join(dir, 'r4-gateway.svg'), 'utf8').includes('data:image/svg+xml;base64,' + icon.toString('base64')));
}
for (const name of ['workbench.html', 'workbench.en.html', 'briefing.html', 'briefing.en.html']) localLinks(path.join(dir, name));
for (const name of ['github-radar.html', 'zh-github-radar.html']) {
  const html = fs.readFileSync(path.join(root, name), 'utf8');
  assert.equal((html.match(/id="nightly-radar-current"/g) || []).length, 1);
  const current = html.match(/<!-- nightly-radar-current:start -->([\s\S]*?)<!-- nightly-radar-current:end -->/)?.[1];
  assert.ok(current, 'Current homepage block must exist');
  if (current.includes(`<strong>${shift} ·`)) {
    assert.match(current, visibleReport.ranking_mode === 'api-observation-fallback' ? /日徽标未知|daily badges unknown/ : /#V8/);
    assert.match(current, new RegExp(shift));
  }
}
for (const name of ['briefing.html', 'briefing.en.html', 'workbench.html', 'workbench.en.html']) {
  assert.doesNotMatch(fs.readFileSync(path.join(dir, name), 'utf8'), /\+null|NaN|Infinity/);
}
console.log('RADAR_SHIFT_PASS: exact source hashes, null missing metrics, same-repository windows, synthetic TCO, bilingual six-section FAQs, 7-card decks and links');

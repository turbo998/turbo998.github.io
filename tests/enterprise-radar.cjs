const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {test} = require('node:test');
const {economics, buildRanking} = require('../scripts/build-enterprise-radar.cjs');
const {hash} = require('../scripts/collect-nightly-radar.cjs');

const root = path.resolve(__dirname, '..');
const base = path.join(root, 'workshops', 'github-trending-radar');
const dir = path.join(base, 'nightly', '2026-12-22');
const evidence = path.join(base, 'evidence', '2026-12-22');
const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const editorial = read(path.join(dir, 'editorial.json'));
const report = read(path.join(dir, 'report.json'));
const index = read(path.join(dir, 'round-index.json'));

test('daily badge ranking is reproduced from raw snapshots, never relabeled exact24h', () => {
  const raw = read(path.join(evidence, editorial.snapshot));
  assert.deepEqual(buildRanking(editorial, evidence), report);
  assert.equal(report.top15.length, 15);
  assert.equal(report.velocity_top8.length, 8);
  for (const page of raw.snapshots) {
    assert.equal(hash(fs.readFileSync(path.join(evidence, page.evidence_file))), page.sha256);
    const facts = read(path.join(evidence, page.evidence_file));
    assert.equal(facts.response_sha256, page.response_sha256);
    assert.deepEqual(facts.rows, page.rows);
    assert.match(page.evidence_file, /\.rows\.json$/);
  }
  assert.ok(!fs.readdirSync(evidence).some(file => /\.html(?:\.txt)?$/.test(file)), 'Full third-party pages stay in local-only retention');
  for (const item of report.top15) {
    const page = raw.snapshots.find(row => row.url === item.source_url);
    assert.equal(item.stars_today_badge, page.rows.find(row => row.full_name === item.repo).stars_today_displayed);
    assert.equal(item.exact_24h_delta, null);
    assert.equal(item.exact_24h_growth_pct, null);
  }
  assert.ok(report.velocity_top8.every((row, i, rows) => i === 0 || row.stars_today_badge <= rows[i - 1].stars_today_badge));
  if(editorial.closing_snapshot) {
    const closing=read(path.join(evidence,editorial.closing_snapshot));
    for(const page of closing.snapshots) {
      assert.equal(hash(fs.readFileSync(path.join(evidence,page.evidence_file))),page.sha256);
      assert.deepEqual(read(path.join(evidence,page.evidence_file)).rows,page.rows);
    }
    for(const row of report.closing_observation.rows) {
      const observed=closing.snapshots.flatMap(page=>page.rows).find(item=>item.full_name===row.repo);
      assert.equal(row.stars_today_badge,observed?.stars_today_displayed??null);
      assert.equal(row.coverage,observed?'present':'not_in_captured_pages');
      assert.equal(row.exact_24h_delta,null);
    }
    assert.ok(report.closing_observation.rows.some(row=>row.coverage==='not_in_captured_pages'&&row.stars_today_badge===null));
  }
  const invalid = structuredClone(editorial);
  invalid.candidates[0].repo = 'missing/not-captured';
  assert.throws(() => buildRanking(invalid, evidence), /missing captured Trending evidence/);
  for (const item of report.new_repository_discovery.rows) {
    const age = (Date.parse(item.collected_at_bjt) - Date.parse(item.created_at)) / 86400000;
    assert.ok(age > 0 && age <= 14);
    assert.equal(item.age_days, age);
    assert.equal(item.lifetime_average_stars_per_day, item.stargazers_count / age);
    assert.equal(item.recent_slope, null);
    assert.equal(item.stars_today_badge, null);
  }
  const before = read(path.join(evidence, editorial.new_metadata)).records;
  const after = read(path.join(evidence, editorial.observation_after)).records;
  for (const item of report.observed_velocity.rows) {
    const start = before.find(row => row.full_name === item.repo);
    const end = after.find(row => row.full_name === item.repo);
    const hours = (Date.parse(end.collected_at_bjt) - Date.parse(start.collected_at_bjt)) / 3600000;
    assert.equal(item.observed_net_star_delta, end.stargazers_count - start.stargazers_count);
    assert.equal(item.interval_hours, hours);
    assert.equal(item.sampled_stars_per_hour, item.observed_net_star_delta / hours);
    assert.equal(item.exact_24h_growth_pct, null);
  }
  const releaseEvidence = read(path.join(evidence, editorial.release_notes)).records;
  assert.equal(report.official_updates.length, 4);
  for (const update of report.official_updates) {
    const raw = releaseEvidence.find(row => row.repository === update.repository && row.tag === update.tag);
    assert.equal(update.body_sha256, raw.body_sha256);
    assert.equal(update.independently_reproduced, false);
  }
});

test('synthetic TCO includes review, operations, setup and cost assumptions with meaningful crossover', () => {
  const topic = read(path.join(dir, 'r1-noca.json'));
  const result = economics(topic.economics);
  assert.equal(result.manual_monthly_usd, 8000);
  const noca = result.paths.find(row => row.id === 'noca');
  assert.ok(Math.abs(noca.monthly_total_usd - 4293.333333333333) < 1e-8);
  assert.ok(Math.abs(noca.break_even_units_monthly - 305) < 1e-8);
  for (const units of [0, 304, 305, 306]) {
    const item = economics({...topic.economics, units_monthly: units});
    const delta = item.paths.find(row => row.id === 'noca').opportunity_vs_manual_usd;
    if (units < 305) assert.ok(delta < 0);
    if (units === 305) assert.ok(Math.abs(delta) < 1e-8);
    if (units > 305) assert.ok(delta > 0);
  }
  assert.equal(result.actual_vendor_quote_usd, null);
  assert.equal(result.actual_savings_usd, null);
  assert.throws(() => economics({...topic.economics, units_monthly: NaN}), /Invalid/);
  assert.throws(() => economics({...topic.economics, amortization_months: 0}), /positive/);
  const noAdvantage = structuredClone(topic.economics);
  noAdvantage.paths[0].residual_minutes_per_unit = noAdvantage.baseline_minutes_per_unit;
  assert.equal(economics(noAdvantage).paths[0].break_even_units_monthly, null);
});

test('each independent study has bilingual six-part FAQs, pinned provenance and honest missing metrics', () => {
  for (const round of index.rounds) {
    const topic = read(path.join(dir, `${round.id}.json`));
    const sealed = read(path.join(dir, `${round.id}.report.json`));
    assert.match(sealed.source_pin.source_head, /^[a-f\d]{40}$/);
    assert.equal(sealed.source_pin.visibility, 'public');
    assert.equal(sealed.product_independently_reproduced, false);
    assert.equal(sealed.product_runtime.executed, false);
    assert.equal(sealed.product_runtime.latency_ms, null);
    assert.deepEqual(sealed.economics, economics(topic.economics));
    for (const suffix of ['', '.en']) {
      const md = fs.readFileSync(path.join(dir, `${round.id}.faq${suffix}.md`), 'utf8');
      assert.equal((md.match(/^## 0[1-6] /gm) || []).length, 6);
      assert.equal((md.match(/```mermaid/g) || []).length, 3);
      assert.ok((md.match(/^- \[ \]/gm) || []).length >= 6);
      const cards = fs.readFileSync(path.join(dir, `${round.id}.cards${suffix}.html`), 'utf8');
      assert.equal((cards.match(/class="card"/g) || []).length, 7);
      assert.match(cards, /width:900px;height:1125px/);
      assert.match(cards, /default-src 'none'; style-src 'unsafe-inline'/);
      assert.doesNotMatch(cards, /<script\b|<link\b|<iframe\b|<form\b|url\(/i);
      assert.doesNotMatch(cards, /class="bar\b/);
      assert.match(cards, /NOT A MODEL BENCHMARK/);
      assert.match(cards, /product_independently_reproduced=false/);
    }
  }
});

test('SVG bars use actual daily badges, and all new local links resolve', () => {
  const max = Math.max(...report.velocity_top8.map(row => row.stars_today_badge));
  for (const suffix of ['', '.en']) {
    const svg = fs.readFileSync(path.join(dir, `summary${suffix}.svg`), 'utf8');
    const widths = [...svg.matchAll(/width="([\d.]+)" height="31" fill="#3B82F6"/g)].map(match => Number(match[1]));
    assert.equal(widths.length, 8);
    widths.forEach((value, i) => assert.ok(Math.abs(value - report.velocity_top8[i].stars_today_badge / max * 740) < 1e-8));
    const observed = fs.readFileSync(path.join(dir, `observed-velocity${suffix}.svg`), 'utf8');
    const positive = report.observed_velocity.rows.filter(row => row.sampled_stars_per_hour > 0);
    const peak = Math.max(...positive.map(row => row.sampled_stars_per_hour));
    const actual = [...observed.matchAll(/width="([\d.]+)" height="28" fill="#3B82F6"/g)].map(match => Number(match[1]));
    assert.equal(actual.length, positive.length);
    actual.forEach((value, i) => assert.ok(Math.abs(value - positive[i].sampled_stars_per_hour / peak * 630) < 1e-8));
  }
  for (const file of fs.readdirSync(dir).filter(name => /\.(?:html|md)$/.test(name))) {
    const content = fs.readFileSync(path.join(dir, file), 'utf8');
    const links = file.endsWith('.md') ? [...content.matchAll(/\]\(([^)]+)\)/g)] : [...content.matchAll(/(?:href|src)="([^"]+)"/g)];
    for (const [, href] of links) {
      if (/^(?:https?:|data:|#)/.test(href)) continue;
      assert.ok(fs.existsSync(path.resolve(dir, href.split(/[?#]/)[0])), `${file}: unresolved ${href}`);
    }
    assert.doesNotMatch(content, /C:\\Users\\|gh[pousr]_[A-Za-z\d]{25,}/i);
  }
});

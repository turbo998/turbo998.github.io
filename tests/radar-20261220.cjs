const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { test } = require('node:test');
const root = path.resolve(__dirname, '..');
const radar = path.join(root, 'workshops', 'github-trending-radar');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const report = JSON.parse(fs.readFileSync(path.join(radar, 'report-2026-12-20-knolo.json'), 'utf8'));

test('reference handoff blocks changed, unauthorized, expired and malformed inputs', async () => {
  const module = await import(pathToFileURL(path.join(radar, 'tools', 'reference-knowledge-contract.mjs')).href);
  const cases = module.runChecks();
  assert.equal(cases.length, 7);
  assert.ok(cases.every(row => row.passed && row.order_consistent));
  const input = report.reference_contract.input;
  const candidate = {
    caller: 'support-reviewer', now: Date.parse('2026-12-20T23:00:00+08:00'),
    bytes: module.policy, start: input.start, end: input.end, quote: input.quote,
  };
  assert.equal(module.evaluateHandoff(candidate), 'ALLOW_REFERENCE_HANDOFF');
  assert.equal(module.evaluateHandoff({ ...candidate, now: NaN }), 'DENY_EXPIRED');
  assert.equal(module.evaluateHandoff({ ...candidate, end: input.start }), 'DENY_LOCATION');
  assert.equal(module.evaluateHandoff({ ...candidate, bytes: module.policy.toString() }), 'DENY_PIN');
  assert.equal(module.evaluateHandoff({ ...candidate, caller: 'outsider', allowed: true }), 'DENY_CALLER');
});

test('ranking and velocity use sealed observations, not fabricated daily denominators', () => {
  const pool = JSON.parse(fs.readFileSync(path.join(radar, 'evidence', 'candidate-pool-2026-12-20.json'), 'utf8'));
  const byName = new Map(pool.candidates.map(row => [row.repository, row]));
  const search = JSON.parse(fs.readFileSync(path.join(radar, 'evidence', 'new-repositories-2026-12-20.json'), 'utf8'));
  const visibility = JSON.parse(fs.readFileSync(path.join(radar, 'evidence', '2026-12-20-public-visibility.json'), 'utf8'));
  assert.deepEqual(new Set(visibility.verified_repositories.map(row => row.repository)), new Set(search.items.map(row => row.full_name)));
  assert.ok(visibility.verified_repositories.every(row => row.private === false && row.visibility === 'public'));
  assert.equal(report.top_15.length, 15);
  assert.equal(new Set(report.top_15.map(row => row.repository)).size, 15);
  assert.equal(report.velocity_top_8.length, 8);
  for (const row of report.top_15) {
    assert.deepEqual(row.metadata, byName.get(row.repository).metadata);
    assert.equal(row.exact_24h_growth_pct, null);
  }
  let previous = Infinity;
  for (const row of report.velocity_top_8) {
    assert.equal(row.stars_today_badge, byName.get(row.repository).stars_today_badge);
    assert.ok(row.stars_today_badge <= previous);
    previous = row.stars_today_badge;
  }
  for (const row of report.new_repository_sample.rows) {
    assert.equal(row.sampled_net_star_delta, row.after_stars - row.before_stars);
    assert.ok(Math.abs(row.sampled_stars_per_hour - row.sampled_net_star_delta / (row.elapsed_minutes / 60)) < 1e-8);
    assert.equal(row.exact_24h_growth_pct, null);
  }
});

test('synthetic economics are reproducible and do not masquerade as vendor pricing', () => {
  const tco = report.synthetic_tco;
  const gross = tco.reviews_monthly * (tco.before_minutes - tco.after_minutes) / 60 * tco.labor_usd_hour;
  const run = tco.operations_hours_monthly * tco.labor_usd_hour + tco.infrastructure_assumption_usd;
  assert.equal(Number(gross.toFixed(2)), tco.gross_opportunity_usd);
  assert.equal(Number(run.toFixed(2)), tco.incremental_run_cost_usd);
  assert.equal(Number((gross - run).toFixed(2)), tco.net_opportunity_usd);
  assert.equal(tco.integration_hours * tco.labor_usd_hour / tco.net_opportunity_usd, tco.simple_payback_months);
  assert.equal(report.product_independently_reproduced, false);
  assert.equal(report.reference_contract.model_accuracy, null);
  assert.equal(report.reference_contract.model_confidence, null);
});

test('longer-window velocity uses actual endpoints and data-scaled SVG bars', () => {
  for (const [evidenceFile, svgStem] of [
    ['2026-12-21-preclosing-growth.json', 'github-ai-radar-2026-12-21-velocity-window'],
    ['2026-12-21-closing-growth.json', 'github-ai-radar-2026-12-21-closing-velocity-window'],
  ]) {
  const growth = JSON.parse(read(`workshops/github-trending-radar/evidence/${evidenceFile}`));
  const max = Math.max(...growth.rows.map(row => row.sampled_stars_per_hour));
  for (const row of growth.rows) {
    const minutes = (Date.parse(row.after_at) - Date.parse(row.before_at)) / 60000;
    assert.ok(Math.abs(minutes - row.elapsed_minutes) < 0.0001);
    assert.equal(row.sampled_net_star_delta, row.after_stars - row.before_stars);
    assert.ok(Math.abs(row.sampled_stars_per_hour - row.sampled_net_star_delta / (row.elapsed_minutes / 60)) < 1e-8);
    assert.equal(row.exact_24h_growth_pct, null);
  }
  for (const suffix of ['', '.en']) {
    const svg = read(`assets/${svgStem}${suffix}.svg`);
    const widths = [...svg.matchAll(/width="([\d.]+)" height="26" fill="#3B82F6"/g)].map(match => Number(match[1]));
    assert.equal(widths.length, growth.rows.length);
    widths.forEach((width, index) => assert.ok(Math.abs(width - growth.rows[index].sampled_stars_per_hour / max * 700) < 1e-6));
    assert.ok(svg.includes('exact 24h growth: N/A'));
  }
  }
});

test('seven-card decks keep 4:5 geometry, strict CSP and data-derived latency bars', () => {
  for (const file of ['deep-dives/2026-12-20-knolo.cards.html', 'deep-dives/2026-12-20-knolo.cards.en.html']) {
    const html = fs.readFileSync(path.join(radar, file), 'utf8');
    assert.equal((html.match(/class="card" data-card="/g) || []).length, 7);
    assert.ok(html.includes('width:900px;height:1125px'));
    assert.ok(html.includes("default-src 'none'; style-src 'unsafe-inline'"));
    assert.equal((html.match(/<script\b/g) || []).length, 0);
    assert.equal((html.match(/<link\b/g) || []).length, 0);
    assert.ok(html.includes('product_independently_reproduced=false'));
    assert.ok(!/\.bar\{[^}]*min-width/.test(html), 'Tiny measured bars must not be inflated by a visual minimum');
    const actual = [...html.matchAll(/class="bar (blue|gray)" style="width:([\d.]+)%"/g)].map(match => Number(match[2]));
    const rows = report.reference_contract.latency.rows;
    const max = Math.max(...rows.map(row => row.verified_median_ms));
    const expected = rows.flatMap(row => [row.verified_median_ms / max * 100, row.read_only_median_ms / max * 100]);
    assert.equal(actual.length, expected.length);
    actual.forEach((value, index) => assert.ok(Math.abs(value - expected[index]) < 1e-5));
  }
});

test('new bilingual entrypoints resolve all local HTML and Markdown links', () => {
  const files = [
    'workshops/github-trending-radar/cards.html',
    'workshops/github-trending-radar/cards.en.html',
    'workshops/github-trending-radar/deep-dives/2026-12-20-knolo.cards.html',
    'workshops/github-trending-radar/deep-dives/2026-12-20-knolo.cards.en.html',
    'workshops/github-trending-radar/daily/2026-12-20.html',
    'workshops/github-trending-radar/daily/2026-12-20.en.html',
    'workshops/github-trending-radar/daily/2026-12-20.cards.html',
    'workshops/github-trending-radar/daily/2026-12-20.cards.en.html',
    'workshops/github-trending-radar/daily/2026-12-20.md',
    'workshops/github-trending-radar/daily/2026-12-20.en.md',
    'workshops/github-trending-radar/docs/2026-12-20-knolo-enterprise-knowledge-selection-faq.md',
    'workshops/github-trending-radar/docs/2026-12-20-knolo-enterprise-knowledge-selection-faq.en.md',
  ];
  for (const file of files) {
    const html = read(file);
    const links = file.endsWith('.md')
      ? [...html.matchAll(/\]\(([^)]+)\)/g)].map(match => match[1])
      : [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map(match => match[1]);
    for (const link of links) {
      if (/^(?:https?:|data:|#)/.test(link)) continue;
      const local = path.resolve(root, path.dirname(file), link.split(/[?#]/)[0]);
      assert.ok(fs.existsSync(local), `${file}: missing ${link}`);
    }
  }
});

test('Knolo evidence links remain independent of the homepage current deck', () => {
  for (const suffix of ['', '.en']) {
    const faq = read(`workshops/github-trending-radar/docs/2026-12-20-knolo-enterprise-knowledge-selection-faq${suffix}.md`);
    assert.ok(faq.includes('../deep-dives/2026-12-20-knolo.cards'));
    assert.ok(faq.includes('../report-2026-12-20-knolo.json'));
    assert.ok(!/\]\(\.\.\/cards(?:\.en)?\.html\)/.test(faq));
    const deck = read(`workshops/github-trending-radar/deep-dives/2026-12-20-knolo.cards${suffix}.html`);
    assert.ok(deck.includes('href="../report-2026-12-20-knolo.json"'));
    assert.ok(deck.includes(`href="2026-12-20-knolo.cards${suffix ? '' : '.en'}.html"`));
  }
});

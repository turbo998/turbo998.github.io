const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {parseTrending,hash} = require('../scripts/collect-nightly-radar.cjs');
const {makeReport,tcoTotal,evaluateArtifact,renderCards} = require('../scripts/build-nightly-radar.cjs');
const root = path.resolve(__dirname,'..');
const base = path.join(root,'workshops','github-trending-radar');
const dir = path.join(base,'nightly','2026-12-20');

const article = (stars,today) => `<article class="Box-row"><h2><a href="/acme/tool">acme/tool</a></h2><p>Enterprise tool</p>${stars===null?'':`<a href="/acme/tool/stargazers">${stars}</a>`}${today===null?'':`<span>${today} stars today</span>`}</article>`;
assert.equal(parseTrending(article('1,234','234'))[0].stars_today_displayed,234);
assert.equal(parseTrending(article('1,234',null))[0].stars_today_displayed,null);
assert.equal(parseTrending(article(null,'234'))[0].stars_displayed,null);
assert.throws(()=>parseTrending(article('1.2k','234')),/exact star count/);

const editorial = JSON.parse(fs.readFileSync(path.join(dir,'editorial.json'),'utf8'));
const snapshot = JSON.parse(fs.readFileSync(path.resolve(dir,editorial.snapshot),'utf8'));
const report = JSON.parse(fs.readFileSync(path.join(dir,'report.json'),'utf8'));
assert.equal(report.top15.length,15);
assert.equal(report.fastest_rising_day_badge.length,8);
assert.equal(report.new_repository_discovery_proxy.length,8);
assert.equal(report.source_snapshot_sha256,hash(JSON.stringify(snapshot)));
assert.equal(report.source_snapshot_file_sha256,hash(fs.readFileSync(path.resolve(dir,editorial.snapshot))));
for(const source of [...snapshot.snapshots,...snapshot.searches]) {
  assert.equal(hash(fs.readFileSync(path.join(base,'evidence','2026-12-20',source.evidence_file))),source.sha256);
}
for(const row of report.top15) {
  const source = snapshot.snapshots.find(item=>item.url===row.source_url);
  const raw = source.rows.find(item=>item.full_name===row.repo);
  assert.equal(row.stars_today_displayed,raw.stars_today_displayed);
  assert.equal(row.stars_displayed,raw.stars_displayed);
  assert.equal(row.growth_24h_pct,null);
  assert.equal(row.day_badge_normalization_denominator,row.stars_displayed-row.stars_today_displayed);
  assert.equal(row.day_badge_normalized_pct,row.stars_today_displayed/row.day_badge_normalization_denominator*100);
}
const broken = structuredClone(snapshot);
const candidate = broken.snapshots[0].rows.find(row=>row.full_name===editorial.candidates[0].repo);
candidate.stars_displayed = candidate.stars_today_displayed;
assert.throws(()=>makeReport(broken,editorial),/denominator/);
for(const row of report.new_repository_discovery_proxy) {
  assert.ok(row.age_days>0&&row.age_days<=14);
  assert.equal(row.lifetime_average_stars_per_day,row.stargazers_count/row.age_days);
  assert.equal(row.growth_24h_pct,null);
  assert.equal(row.recent_slope,null);
}
assert.equal(report.tco.paths[0].monthly_total_usd,7400);
assert.equal(report.tco.paths[1].monthly_total_usd,4620);
assert.equal(report.tco.paths[2].monthly_total_usd,4880);
assert.equal(report.tco.paths[3].monthly_total_usd,2950);
for(const item of report.tco.paths) assert.equal(item.monthly_total_usd,tcoTotal(report.tco,item));
assert.equal(report.tco.cinetic_vs_manual_delta_usd,2780);
assert.equal(report.tco.cinetic_vs_manual_saving_pct,2780/7400*100);

const approved = {id:'approved',approved_claims:true,asset_rights:true,export_reviewed:true};
assert.equal(evaluateArtifact(approved).approved,true);
assert.equal(evaluateArtifact({...approved,asset_rights:false}).approved,false);
assert.equal(evaluateArtifact({...approved,approved_claims:false}).approved,false);
assert.throws(()=>evaluateArtifact({...approved,export_reviewed:undefined}),/boolean export_reviewed/);
assert.throws(()=>evaluateArtifact(approved,['approved_claims','asset_rights']),/cannot be removed/);
assert.deepEqual(evaluateArtifact(approved).approved,evaluateArtifact(approved,['export_reviewed','asset_rights','approved_claims']).approved);
for(const row of report.approval_demo.latency) {
  assert.equal(row.primary_raw_ms.length,7);
  assert.equal(row.baseline_raw_ms.length,7);
  assert.ok([...row.primary_raw_ms,...row.baseline_raw_ms].every(value=>Number.isFinite(value)&&value>0));
  const mid = values=>[...values].sort((a,b)=>a-b)[3];
  assert.equal(row.primary_median_ms,mid(row.primary_raw_ms));
  assert.equal(row.baseline_median_ms,mid(row.baseline_raw_ms));
}

function checkLinks(file) {
  const text=fs.readFileSync(file,'utf8');
  for(const match of text.matchAll(/href="([^"]+)"/g)) {
    const href=match[1].replace(/&amp;/g,'&');
    if(/^(https?:|data:|#)/.test(href)) continue;
    const target=path.resolve(path.dirname(file),href.split(/[?#]/)[0]);
    assert.ok(fs.existsSync(target),`${file}: missing ${href}`);
  }
}
for(const en of [false,true]) {
  const suffix=en?'.en':'';
  const cards=fs.readFileSync(path.join(dir,`cards${suffix}.html`),'utf8');
  assert.equal(cards,renderCards(report,en));
  assert.equal((cards.match(/<article class="card"/g)||[]).length,7);
  assert.match(cards,/width:900px;height:1125px/);
  assert.match(cards,/default-src 'none'; style-src 'unsafe-inline'/);
  assert.doesNotMatch(cards,/<script|<iframe|<link|<img|url\(/);
  assert.match(cards,/confidence: not_measured/);
  checkLinks(path.join(dir,`workbench${suffix}.html`));
  const faq=fs.readFileSync(path.join(dir,`cinetic-enterprise-content-selection-faq${suffix}.md`),'utf8');
  assert.equal((faq.match(/^## /gm)||[]).length,6);
  assert.equal((faq.match(/```mermaid/g)||[]).length,3);
  assert.equal((faq.match(/^- \[ \]/gm)||[]).length,8);
}
for(const file of ['github-radar.html','zh-github-radar.html']) {
  const html=fs.readFileSync(path.join(root,file),'utf8');
  assert.equal((html.match(/id="nightly-radar-current"/g)||[]).length,1);
  assert.match(html,/#V8/);
  assert.match(html,/2026-12-20/);
}
for(const file of ['cards.html','cards.en.html','cards.zh-CN.html']) {
  const canonical=path.join(base,file);
  assert.equal((fs.readFileSync(canonical,'utf8').match(/<article class="card"/g)||[]).length,7);
  checkLinks(canonical);
  assert.ok(fs.existsSync(path.join(base,'archive','2026-11-08',file)));
}
const observedFile=path.join(dir,'observed-velocity.json');
if(fs.existsSync(observedFile)) {
  const observed=JSON.parse(fs.readFileSync(observedFile,'utf8'));
  const sample=JSON.parse(fs.readFileSync(path.join(base,'evidence','2026-12-20',observed.observation_source),'utf8'));
  for(const row of observed.rows) {
    const start=report.new_repository_discovery_proxy.find(item=>item.full_name===row.repo);
    const end=sample.observations.find(item=>item.repo===row.repo);
    assert.equal(row.observed_net_delta,end.stars_total-start.stargazers_count);
    assert.equal(row.interval_hours,(Date.parse(end.collected_at_bjt)-Date.parse(start.collected_at_bjt))/3600000);
    assert.equal(row.observed_stars_per_hour,row.observed_net_delta/row.interval_hours);
    assert.equal(row.growth_24h_pct,null);
  }
  assert.equal(new Set(observed.rows.map(row=>row.repo)).size,8);
}
console.log('NIGHTLY_RADAR_R1_PASS: source hashes, real denominators, null missing metrics, TCO, approval fixtures, timing medians, 7-card format and bilingual links');

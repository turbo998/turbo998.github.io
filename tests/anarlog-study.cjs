const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const crypto=require('node:crypto');
const {evaluate,prepare,cards}=require('../scripts/build-anarlog-study.cjs');
const root=path.resolve(__dirname,'..'),dir=path.join(root,'workshops','github-trending-radar','nightly','2026-12-20','anarlog');
const read=name=>JSON.parse(fs.readFileSync(path.join(dir,name),'utf8'));
const inputs=read('inputs.json'),sources=read('sources.json'),report=read('report.json');
const hash=data=>crypto.createHash('sha256').update(data).digest('hex');
assert.equal(report.inputs_sha256,hash(fs.readFileSync(path.join(dir,'inputs.json'))));
assert.equal(report.sources_sha256,hash(fs.readFileSync(path.join(dir,'sources.json'))));
for(const item of inputs.cases)assert.equal(evaluate(item.action,item.trusted,inputs.reference_policy).state,item.expected);
assert.equal(evaluate('cloud_enrichment',{processing_contract:true,approved_route:true,classification_allowed:null},inputs.reference_policy).state,'REVIEW_REFERENCE');
assert.throws(()=>evaluate('unknown',{},inputs.reference_policy),/Unknown reference action/);
assert.throws(()=>evaluate('local_capture',{recording_basis:true},inputs.reference_policy),/Invalid trusted field/);
assert.throws(()=>evaluate('local_capture',{recording_basis:'true',device_storage:true},inputs.reference_policy),/Invalid trusted field/);
const invalid=structuredClone(inputs);invalid.tco.paths[1].model_budget_usd=NaN;
assert.throws(()=>prepare(invalid,sources),/invalid model_budget_usd/);
assert.deepEqual(report.tco.paths.map(item=>item.monthly_total_usd),[6000,3260,2900]);
assert.equal(report.tco.local_vs_manual_delta_usd,2740);
assert.equal(report.tco.managed_license_break_even_usd,1360);
assert.equal(report.tco.managed_per_user_break_even_usd,27.2);
assert.equal(report.model_confidence,null);
assert.equal(report.meeting_latency_ms,null);
assert.equal(report.actual_customer_roi,null);
assert.deepEqual(report.sources.reported_startup.cold_launch_ms,[4404.8,248.7]);
assert.equal(report.sources.reported_startup.independently_reproduced,false);
assert.equal(report.daily_badge.growth_24h_pct,null);
for(const en of [false,true]) {
  const suffix=en?'.en':'';
  const html=fs.readFileSync(path.join(dir,`cards${suffix}.html`),'utf8');
  assert.equal(html,cards(report,en));
  assert.equal((html.match(/<article class="card"/g)||[]).length,7);
  assert.match(html,/width:900px;height:1125px/);
  assert.match(html,/default-src 'none'; style-src 'unsafe-inline'/);
  assert.doesNotMatch(html,/<script|<iframe|<img|<link/);
  const faq=fs.readFileSync(path.join(dir,`anarlog-meeting-knowledge-selection-faq${suffix}.md`),'utf8');
  assert.equal((faq.match(/^## /gm)||[]).length,6);
  assert.equal((faq.match(/```mermaid/g)||[]).length,3);
  assert.equal((faq.match(/^- \[ \]/gm)||[]).length,8);
  const page=fs.readFileSync(path.join(dir,`workbench${suffix}.html`),'utf8');
  for(const match of page.matchAll(/href="([^"]+)"/g)) {
    const href=match[1].replace(/&amp;/g,'&');if(/^(?:[a-z][a-z\d+.-]*:|#)/i.test(href))continue;
    assert.ok(fs.existsSync(path.resolve(dir,href.split(/[?#]/)[0])),`Missing local link: ${href}`);
  }
}
console.log('ANARLOG_STUDY_PASS: six reference cases, unknown/invalid inputs, synthetic TCO and denominators, exact reported source values, bilingual six-part FAQs and seven cards');

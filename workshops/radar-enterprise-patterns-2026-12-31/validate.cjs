const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const {breakEven} = require('./build.cjs');
const {tco} = require('../../scripts/build-radar-shift.cjs');
const json = name => JSON.parse(fs.readFileSync(path.join(__dirname,name),'utf8'));
const sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
let topics = 0, pages = 0;
const icon = fs.readFileSync(path.join(__dirname,'icons','apim.svg'));
assert.equal(sha(icon),json('icons/provenance.json').icons[0].sha256);
for(const name of fs.readdirSync(__dirname).filter(name=>name.endsWith('.topic.json'))) {
  const topic = json(name), report = json(`${topic.slug}.report.json`);
  const evidence=json(topic.evidence_file||'evidence.json');
  assert.equal(topic.shift_date,'2026-12-31');
  assert.deepEqual(tco(topic.tco),report.tco_paths);
  assert.deepEqual(breakEven(topic.tco,0,1),report.synthetic_break_even);
  const crossover=report.synthetic_break_even;
  if(crossover.equal_cost_volume!==null) {
    const n=crossover.equal_cost_volume;
    assert.ok(Math.abs((crossover.fixed_first+n*crossover.variable_first)-(crossover.fixed_second+n*crossover.variable_second))<1e-8);
  }
  assert.equal(breakEven({...topic.tco,paths:[topic.tco.paths[0],topic.tco.paths[0]]},0,1).equal_cost_volume,null);
  assert.equal(report.model_latency_ms,null);
  assert.equal(report.independently_reproduced,false);
  if(topic.local_lab_file) {
    const lab=json(topic.local_lab_file);
    assert.equal(report.local_reference_fixture.sha256,sha(fs.readFileSync(path.join(__dirname,topic.local_lab_file))));
    assert.deepEqual(require('./settlement-lab.cjs').runFixtures(),lab.cases);
    assert.equal(lab.upstream_products_executed,false);
  }
  assert.equal(report.github_fact.growth_24h_pct,null);
  assert.ok(evidence.candidates.some(item=>item.repo===topic.repo));
  assert.equal(report.evidence_sha256,sha(fs.readFileSync(path.join(__dirname,topic.evidence_file||'evidence.json'))));
  for(const suffix of ['', '.en']) {
    const faq=fs.readFileSync(path.join(__dirname,`${topic.slug}${suffix}.md`),'utf8');
    assert.equal((faq.match(/^## /gm)||[]).length,6);
    assert.equal((faq.match(/```mermaid/g)||[]).length,3);
    assert.equal((faq.match(/^- \[ \]/gm)||[]).length,8);
    const deck=fs.readFileSync(path.join(__dirname,`${topic.slug}.cards${suffix}.html`),'utf8');
    assert.equal((deck.match(/<article class="card"/g)||[]).length,7);
    assert.match(deck,/width:900px;height:1125px/);
    assert.match(deck,/default-src 'none'; style-src 'unsafe-inline'/);
    assert.doesNotMatch(deck,/<script|<iframe|<img|<link|url\(/i);
    if(report.github_fact.stars_today_displayed===null) {
      assert.match(deck,/unknown \(capture gap\) risers/);
      assert.doesNotMatch(deck,/0 risers/);
    }
    const svg=fs.readFileSync(path.join(__dirname,`${topic.slug}${suffix}.svg`),'utf8');
    assert.ok(svg.includes(icon.toString('base64')));
    assert.match(svg,/Optional Azure API Management gateway/);
    pages+=2;
  }
  topics++;
}
assert.ok(topics>0);
for(const name of fs.readdirSync(__dirname).filter(name=>name.endsWith('.html'))) {
  const html=fs.readFileSync(path.join(__dirname,name),'utf8');
  assert.doesNotMatch(html,/\+null|\b(?:NaN|Infinity)\b|file:\/\/|(?:^|[\s"'=])(?:[A-Za-z]:[\\/]|\\\\)/i);
  for(const match of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) new vm.Script(match[1],{filename:name});
  for(const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const url=match[1].replace(/&amp;/g,'&');
    if(/^(?:https?:|data:|#)/.test(url)) continue;
    assert.ok(fs.existsSync(path.resolve(__dirname,url.split(/[?#]/)[0])),`${name}: ${url}`);
  }
}
console.log(JSON.stringify({status:'passed',topics,bilingual_study_and_deck_pages:pages,
  checks:'sealed formulas, crossover equality, no measured-value coercion, six sections, three Mermaid diagrams, eight checklist items, seven cards, official icon bytes, local references and inline syntax',
  upstream_product_execution:false}));

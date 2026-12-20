const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const {calculate,prepare}=require('../scripts/build-skills-study.cjs');
const dir=path.resolve(__dirname,'..','workshops','github-trending-radar','nightly','2026-12-20','skills');
const inputs=JSON.parse(fs.readFileSync(path.join(dir,'inputs.json'),'utf8'));
const sources=JSON.parse(fs.readFileSync(path.join(dir,'sources.json'),'utf8'));
const report=prepare(inputs,sources);
assert.deepEqual(report.cases.map(x=>x.actual),inputs.cases.map(x=>x.expected));
assert.deepEqual(report.tco.paths.map(x=>x.scoped_subtotal_usd),[3600,2920]);
assert.equal(calculate(inputs.tco,20).scoped_difference_usd,-20);
assert.equal(calculate(inputs.tco,21).scoped_difference_usd,15);
assert.equal(report.tco.first_positive_integer_task_count,21);
assert.deepEqual(calculate(inputs.tco,0).paths.map(x=>x.scoped_subtotal_usd),[0,720]);
for(const tasks of [-1,Infinity,NaN,1.5])assert.throws(()=>calculate(inputs.tco,tasks),/Invalid task count/);
assert.throws(()=>calculate({...inputs.tco,setup_amortization_months:0}),/Invalid amortization/);
assert.equal(report.model_called,false);
assert.equal(report.model_latency_ms,null);
for(const file of ['cards.html','cards.en.html']) {
  const text=fs.readFileSync(path.join(dir,file),'utf8');
  assert.equal((text.match(/class="card"/g)||[]).length,7);
  assert.match(text,/default-src 'none'; style-src 'unsafe-inline'/);
  assert.doesNotMatch(text,/<script\b/);
}
for(const file of ['agent-skills-enterprise-selection-faq.md','agent-skills-enterprise-selection-faq.en.md']) {
  const text=fs.readFileSync(path.join(dir,file),'utf8');
  assert.equal((text.match(/^## [①②③④⑤⑥]/gm)||[]).length,6);
  assert.equal((text.match(/```mermaid/g)||[]).length,3);
  assert.equal((text.match(/^- \[ \]/gm)||[]).length,8);
}
console.log('SKILLS_STUDY_PASS: six reference cases, unknown authority, exact integer budget crossover and reported/missing metric boundaries');

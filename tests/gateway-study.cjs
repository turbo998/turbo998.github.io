const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const {calculate,prepare}=require('../scripts/build-gateway-study.cjs');
const {evaluateReferenceAction}=require('../scripts/lib/reference-policy.cjs');
const dir=path.resolve(__dirname,'..','workshops','github-trending-radar','nightly','2026-12-20','gateway');
const inputs=JSON.parse(fs.readFileSync(path.join(dir,'inputs.json'),'utf8'));
const sources=JSON.parse(fs.readFileSync(path.join(dir,'sources.json'),'utf8'));
const report=prepare(inputs,sources);
assert.deepEqual(report.cases.map(item=>item.actual),inputs.cases.map(item=>item.expected));
assert.equal(evaluateReferenceAction('dispatch',inputs.cases[2].trusted,inputs.reference_policy).state,'REVIEW_REFERENCE');
assert.throws(()=>evaluateReferenceAction('dispatch',{...inputs.cases[0].trusted,budget_reserved:'true'},inputs.reference_policy),/Invalid trusted field/);
assert.throws(()=>evaluateReferenceAction('dispatch',{},inputs.reference_policy),/Invalid trusted field/);
assert.throws(()=>evaluateReferenceAction('invalid',{},inputs.reference_policy),/Unknown reference action/);
assert.equal(report.tco.base_model_usd,2700);
assert.deepEqual(report.tco.paths.map(item=>item.scoped_subtotal_usd),[4795,4135]);
assert.deepEqual(calculate(inputs.tco,0).paths.map(item=>item.scoped_subtotal_usd),[1960,1300]);
assert.deepEqual(calculate(inputs.tco,600000).paths.map(item=>item.scoped_subtotal_usd),[7630,6970]);
for(const value of [-1,NaN,Infinity,1.5])assert.throws(()=>calculate(inputs.tco,value),/Request count/);
assert.throws(()=>calculate({...inputs.tco,setup_amortization_months:0}),/amortization/);
assert.throws(()=>calculate({...inputs.tco,attempt_multiplier:null}),/attempt multiplier/);
for(const file of ['cards.html','cards.en.html']) {
  const html=fs.readFileSync(path.join(dir,file),'utf8');
  assert.equal((html.match(/class="card"/g)||[]).length,7);
  assert.match(html,/default-src 'none'; style-src 'unsafe-inline'/);
  assert.doesNotMatch(html,/<script\b/);
  assert.match(html,/Five options lack|五种方案缺少/);
}
for(const file of ['enterprise-ai-gateway-selection-faq.md','enterprise-ai-gateway-selection-faq.en.md']) {
  const text=fs.readFileSync(path.join(dir,file),'utf8');
  assert.equal((text.match(/^## [①②③④⑤⑥]/gm)||[]).length,6);
  assert.equal((text.match(/```mermaid/g)||[]).length,3);
  assert.equal((text.match(/^- \[ \]/gm)||[]).length,8);
  assert.match(text,/Microsoft\.ApiManagement\/aigateways/);
  assert.match(text,/Microsoft\.ApiManagement\/service/);
}
console.log('GATEWAY_STUDY_PASS: six reference branches, unknown preservation, scoped budget formula and null product measurements');

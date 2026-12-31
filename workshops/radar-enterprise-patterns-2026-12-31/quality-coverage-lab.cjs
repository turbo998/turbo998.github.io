const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');

function assessCoverage(plan,results) {
  assert.ok(Array.isArray(plan.cases)&&plan.cases.length>0);
  assert.ok(Array.isArray(plan.checks)&&plan.checks.length>0);
  assert.equal(new Set(plan.cases).size,plan.cases.length);
  assert.equal(new Set(plan.checks).size,plan.checks.length);
  assert.ok([...plan.cases,...plan.checks].every(id=>typeof id==='string'&&id.length>0));
  assert.ok(typeof plan.contract_version==='string'&&plan.contract_version.length>0);
  assert.ok(Number.isSafeInteger(plan.budget_cents)&&plan.budget_cents>=0);
  assert.equal(typeof plan.require_fresh,'boolean');
  assert.ok(Array.isArray(results));
  const rows=new Map();
  for(const row of results) {
    assert.ok(plan.cases.includes(row.case_id),'Unexpected case');
    assert.ok(!rows.has(row.case_id),'Duplicate case');
    assert.ok(['fresh','cache'].includes(row.source));
    assert.ok(typeof row.contract_version==='string');
    assert.ok(row.billed_cents===null||(Number.isSafeInteger(row.billed_cents)&&row.billed_cents>=0));
    assert.ok(Array.isArray(row.checks));
    const checks=new Map();
    for(const check of row.checks) {
      assert.ok(plan.checks.includes(check.id),'Unexpected check');
      assert.ok(!checks.has(check.id),'Duplicate check');
      assert.ok(['pass','fail','error','ungraded','skipped'].includes(check.status));
      checks.set(check.id,check.status);
    }
    rows.set(row.case_id,{...row,checks});
  }
  const counts={planned:plan.cases.length*plan.checks.length,observed:0,pass:0,fail:0,error:0,ungraded:0,skipped:0,stale:0,missing:0,cached_cases:0,unknown_cost_cases:0};
  let knownBilledCents=0;
  for(const caseId of plan.cases) {
    const row=rows.get(caseId);
    if(!row||row.billed_cents===null) counts.unknown_cost_cases++;
    else {
      knownBilledCents+=row.billed_cents;
      assert.ok(Number.isSafeInteger(knownBilledCents));
    }
    if(row?.source==='cache') counts.cached_cases++;
    for(const checkId of plan.checks) {
      if(!row||!row.checks.has(checkId)) {counts.missing++;continue;}
      counts.observed++;
      if(row.contract_version!==plan.contract_version) counts.stale++;
      else counts[row.checks.get(checkId)]++;
    }
  }
  assert.equal(counts.pass+counts.fail+counts.error+counts.ungraded+counts.skipped+counts.stale+counts.missing,counts.planned);
  const totalBilledCents=counts.unknown_cost_cases===0?knownBilledCents:null;
  const reasons=[];
  if(counts.fail>0) reasons.push('explicit_check_failure');
  if(knownBilledCents>plan.budget_cents) reasons.push('known_subtotal_exceeds_budget');
  for(const key of ['error','ungraded','skipped','stale','missing']) if(counts[key]>0) reasons.push(key);
  if(counts.unknown_cost_cases>0) reasons.push('billing_unknown');
  if(plan.require_fresh&&counts.cached_cases>0) reasons.push('fresh_calls_required');
  const rejected=counts.fail>0||knownBilledCents>plan.budget_cents;
  return {
    state:rejected?'REJECT':reasons.length?'HOLD':'READY_FOR_REVIEW',
    counts,known_billed_subtotal_cents:knownBilledCents,total_billed_cents:totalBilledCents,
    budget_cents:plan.budget_cents,reasons,
    meaning:'Post-run evidence eligibility under this reference policy, not business approval or a pre-call spending limit.'
  };
}

function runFixtures() {
  const plan={cases:['synthetic-a','synthetic-b'],checks:['schema','business'],contract_version:'synthetic-v1',budget_cents:500,require_fresh:true};
  const complete=()=>plan.cases.map((caseId,index)=>({
    case_id:caseId,source:'fresh',contract_version:plan.contract_version,billed_cents:index===0?120:130,
    checks:plan.checks.map(id=>({id,status:'pass'}))
  }));
  const cases=[
    ['complete_known_fresh',rows=>rows,'READY_FOR_REVIEW',{pass:4},250],
    ['partial_grading',rows=>{rows[1].checks.pop();return rows;},'HOLD',{pass:3,missing:1},250],
    ['ungraded_results',rows=>{for(const row of rows) for(const check of row.checks) check.status='ungraded';return rows;},'HOLD',{pass:0,ungraded:4},250],
    ['grader_error',rows=>{rows[1].checks[1].status='error';return rows;},'HOLD',{pass:3,error:1},250],
    ['explicit_failure',rows=>{rows[1].checks[1].status='fail';return rows;},'REJECT',{pass:3,fail:1},250],
    ['unknown_billing',rows=>{rows[1].billed_cents=null;return rows;},'HOLD',{pass:4,unknown_cost_cases:1},null],
    ['cached_replay_when_fresh_required',rows=>{rows[1].source='cache';return rows;},'HOLD',{pass:4,cached_cases:1},250],
    ['old_contract_results',rows=>{rows[1].contract_version='synthetic-v0';return rows;},'HOLD',{pass:2,stale:2},250],
    ['known_budget_exceeded',rows=>{rows[1].billed_cents=430;return rows;},'REJECT',{pass:4},550],
    ['empty_execution',()=>[],'HOLD',{pass:0,missing:4,unknown_cost_cases:2},null]
  ].map(([name,mutate,state,expected,total])=>{
    const result=assessCoverage(plan,mutate(complete()));
    assert.equal(result.state,state);
    for(const [key,value] of Object.entries(expected)) assert.equal(result.counts[key],value);
    assert.equal(result.total_billed_cents,total);
    return {case:name,...result};
  });
  const duplicate=complete();duplicate.push(structuredClone(duplicate[0]));
  assert.throws(()=>assessCoverage(plan,duplicate),/Duplicate case/);
  const duplicateCheck=complete();duplicateCheck[0].checks.push(structuredClone(duplicateCheck[0].checks[0]));
  assert.throws(()=>assessCoverage(plan,duplicateCheck),/Duplicate check/);
  assert.throws(()=>assessCoverage({...plan,cases:[]},[]));
  return cases;
}

if(require.main===module) {
  const cases=runFixtures();
  const filename=path.join(__dirname,'quality-coverage-lab.report.json');
  if(process.argv.includes('--seal')) {
    if(fs.existsSync(filename)) assert.deepEqual(JSON.parse(fs.readFileSync(filename)).cases,cases);
    else fs.writeFileSync(filename,JSON.stringify({
      provenance:'measured',inputs:'synthetic',independently_reproduced:false,
      executed_at_bjt:new Date(Date.now()+8*3600000).toISOString().replace('Z','+08:00'),
      implementation:'Original offline coverage/accounting contract, not promptfoo, LangWatch, Opik or model code.',
      scope:'Ten synthetic result-ledger fixtures and three malformed-input guards actually executed. Check states and cents are authored fixture inputs, not model judgments or provider bills.',
      limitations:'No model/provider, judge, CI action, tracing platform, network, durable store, production release or pre-call budget enforcement. Only the supplied ledger is reconciled; unreported attempts/costs cannot be discovered.',
      upstream_products_or_models_executed:false,cases
    },null,2)+'\n',{flag:'wx'});
  }
  console.log(JSON.stringify({status:'passed',fixtures:cases.length,malformed_input_guards:3,cases,upstream_products_or_models_executed:false}));
}
module.exports={assessCoverage,runFixtures};

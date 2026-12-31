const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

class LostAcknowledgement extends Error {}

function provider({lookupAvailable=true,loseAcknowledgement=true}={}) {
  const receipts=new Map();
  let effects=0, calls=0;
  return {
    submit(key) {
      calls++;
      const receipt={operation:key,receipt:`fixture-receipt-${++effects}`};
      receipts.set(key,receipt);
      if(loseAcknowledgement&&calls===1) throw new LostAcknowledgement('Synthetic provider accepted the request but its response was lost');
      return receipt;
    },
    lookup(key) {
      return lookupAvailable?{known:true,receipt:receipts.get(key)||null}:{known:false};
    },
    counters() { return {provider_calls:calls,provider_effects:effects}; }
  };
}

function approved(approval,request,now) {
  return approval.reviewer==='fixture-authorized-reviewer'&&approval.operation===request.operation&&
    approval.resource_version===request.resource_version&&approval.expires_at_ms>now;
}

function guardedCall(remote,request,approval,now,ledger) {
  if(!approved(approval,request,now)) return {status:'approval_required',may_retry:false};
  const recorded=ledger.get(request.operation);
  if(recorded?.status==='confirmed') return {...recorded,may_retry:false};
  const current=remote.lookup(request.operation);
  if(current.known&&current.receipt) {
    const confirmed={status:'confirmed',receipt:current.receipt};
    ledger.set(request.operation,confirmed);
    return {...confirmed,may_retry:false};
  }
  if(recorded) return {status:'HOLD_effect_unknown',may_retry:false};
  ledger.set(request.operation,{status:'attempt_started'});
  try {
    const confirmed={status:'confirmed',receipt:remote.submit(request.operation)};
    ledger.set(request.operation,confirmed);
    return {...confirmed,may_retry:false};
  } catch(error) {
    if(!(error instanceof LostAcknowledgement)) throw error;
    const observed=remote.lookup(request.operation);
    if(observed.known&&observed.receipt) {
      ledger.set(request.operation,{status:'confirmed',receipt:observed.receipt});
      return {status:'confirmed_after_reconciliation',receipt:observed.receipt,may_retry:false};
    }
    ledger.set(request.operation,{status:'HOLD_effect_unknown'});
    return {status:'HOLD_effect_unknown',may_retry:false};
  }
}

function runFixtures() {
  const request={operation:'fixture-case-1:publish:v1',resource_version:1};
  const approval={reviewer:'fixture-authorized-reviewer',operation:request.operation,resource_version:1,expires_at_ms:1000};
  const naive=provider();
  try { naive.submit(request.operation); } catch(error) { if(!(error instanceof LostAcknowledgement)) throw error; }
  naive.submit(request.operation);
  assert.equal(naive.counters().provider_effects,2);

  const reconciled=provider();
  const restored=guardedCall(reconciled,request,approval,100,new Map());
  assert.equal(restored.status,'confirmed_after_reconciliation');
  assert.equal(reconciled.counters().provider_effects,1);

  const ambiguous=provider({lookupAvailable:false});
  const uncertainLedger=new Map();
  const uncertain=guardedCall(ambiguous,request,approval,100,uncertainLedger);
  assert.equal(uncertain.status,'HOLD_effect_unknown');
  assert.equal(uncertain.may_retry,false);
  assert.equal(guardedCall(ambiguous,request,approval,200,uncertainLedger).status,'HOLD_effect_unknown');
  assert.equal(ambiguous.counters().provider_calls,1);

  const expired=provider({loseAcknowledgement:false});
  const rejected=guardedCall(expired,request,approval,1001,new Map());
  assert.equal(rejected.status,'approval_required');
  assert.equal(expired.counters().provider_effects,0);

  return [
    {case:'naive_retry_after_lost_ack',outcome:'duplicate_effect',...naive.counters()},
    {case:'guarded_reconcile_after_lost_ack',outcome:restored.status,...reconciled.counters()},
    {case:'no_lookup_after_lost_ack',outcome:uncertain.status,...ambiguous.counters()},
    {case:'expired_approval',outcome:rejected.status,...expired.counters()}
  ];
}

if(require.main===module) {
  const cases=runFixtures();
  const filename=path.join(__dirname,'settlement-lab.report.json');
  if(process.argv[2]==='--seal') {
    if(fs.existsSync(filename)) {
      assert.deepEqual(JSON.parse(fs.readFileSync(filename)).cases,cases,'Do not mutate sealed local fixture results');
    } else {
      fs.writeFileSync(filename,JSON.stringify({
        schema:'reference-functional-fixtures/1',
        shift_date:'2026-12-31',
        measured_at_bjt:new Date(Date.now()+8*3600000).toISOString().replace('Z','+08:00'),
        inputs:'synthetic; virtual times, a deliberately non-idempotent in-memory provider and a Map standing in for a durable operation ledger',
        execution:'measured local Node.js assertions; not a model or upstream product benchmark',
        cases,
        upstream_products_executed:false,
        model_calls:0,
        limits:'The toy Map is not durable storage; production needs a durable business ledger. The provider can expose lookup results. Real systems may have delayed effects, unavailable lookup, different guarantees and independently authorized recovery. Unknown effects remain HOLD across repeated calls.',
        approval_boundary:'The fixture reviewer string is not authentication. Production approval must be derived from an authenticated authorized identity and bound to resource/action/version/expiry.'
      },null,2)+'\n',{flag:'wx'});
    }
  }
  console.log(JSON.stringify({status:'passed',cases,upstream_products_executed:false}));
}
module.exports={runFixtures};

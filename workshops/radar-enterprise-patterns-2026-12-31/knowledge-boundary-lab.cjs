const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');

function createBoundary(authorize) {
  const index=new Map();
  function indexDocument(document) {
    assert.ok(document.id&&Number.isSafeInteger(document.revision));
    index.set(document.id,structuredClone(document));
  }
  function evidence(principal,documentId) {
    assert.ok(principal.id&&documentId);
    const decision=authorize(principal,documentId);
    if(decision.state==='unknown') return {status:'HOLD_authorization_unknown',items:[]};
    if(decision.state==='denied') return {status:'denied',items:[]};
    assert.equal(decision.state,'allowed');
    assert.equal(decision.documentId,documentId);
    const candidate=index.get(documentId);
    if(!candidate||candidate.revision!==decision.revision) return {status:'HOLD_index_version_mismatch',items:[]};
    return {status:'candidate_ready_not_answer_verified',items:[structuredClone(candidate)]};
  }
  function validateCitation(principal,citation) {
    const current=evidence(principal,citation.id);
    if(current.items.length===0) return current;
    if(current.items[0].revision!==citation.revision) return {status:'HOLD_citation_version_changed',items:[]};
    return current;
  }
  return {indexDocument,evidence,validateCitation};
}

function runFixtures() {
  const principal=Object.freeze({id:'synthetic-reader'});
  const document={id:'synthetic-manual',revision:1,text:'Synthetic maintenance policy, version one.'};
  const scenarios=[
    ['current_allowed_version',(state,boundary)=>boundary.validateCitation(principal,document),'candidate_ready_not_answer_verified',1],
    ['revoked_after_warm_cache',(state,boundary)=>{state.allowed=false;return boundary.evidence(principal,document.id);},'denied',0],
    ['authorizer_unavailable_after_warm_cache',(state,boundary)=>{state.available=false;return boundary.evidence(principal,document.id);},'HOLD_authorization_unknown',0],
    ['source_changed_index_not_refreshed',(state,boundary)=>{state.revision=2;return boundary.evidence(principal,document.id);},'HOLD_index_version_mismatch',0],
    ['deleted_after_warm_cache',(state,boundary)=>{state.deleted=true;return boundary.evidence(principal,document.id);},'denied',0],
    ['citation_stale_after_index_refresh',(state,boundary)=>{state.revision=2;boundary.indexDocument({...document,revision:2,text:'Synthetic maintenance policy, version two.'});return boundary.validateCitation(principal,document);},'HOLD_citation_version_changed',0]
  ];
  return scenarios.map(([name,action,expectedStatus,expectedItems])=>{
    const state={available:true,allowed:true,deleted:false,revision:1,calls:0};
    const boundary=createBoundary((actor,id)=>{
      state.calls++;
      assert.equal(actor,principal);
      assert.equal(id,document.id);
      if(!state.available) return {state:'unknown'};
      if(!state.allowed||state.deleted) return {state:'denied'};
      return {state:'allowed',documentId:id,revision:state.revision};
    });
    boundary.indexDocument(document);
    const warm=boundary.evidence(principal,document.id);
    assert.equal(warm.items.length,1);
    const result=action(state,boundary);
    assert.equal(result.status,expectedStatus);
    assert.equal(result.items.length,expectedItems);
    if(expectedItems===0) assert.ok(!JSON.stringify(result).includes(document.text));
    return {case:name,status:result.status,evidence_items_returned:result.items.length,authorizer_calls_including_warmup:state.calls};
  });
}

if(require.main===module) {
  const cases=runFixtures();
  const filename=path.join(__dirname,'knowledge-boundary-lab.report.json');
  if(process.argv.includes('--seal')) {
    if(fs.existsSync(filename)) assert.deepEqual(JSON.parse(fs.readFileSync(filename)).cases,cases);
    else fs.writeFileSync(filename,JSON.stringify({
      provenance:'measured',inputs:'synthetic',independently_reproduced:false,
      executed_at_bjt:new Date(Date.now()+8*3600000).toISOString().replace('Z','+08:00'),
      implementation:'Original local contract reference, not RAGFlow/Dify/Foundry code.',
      scope:'Version-bound document evidence behind a simulated authoritative access decision; candidate readiness is not answer correctness.',
      limitations:'Caller authentication, real authorization service, durable storage, networking, source sync, semantic search and model generation are not implemented. Map is a test cache, not production persistence. Availability and revisions are synthetic fixture state.',
      upstream_products_or_models_executed:false,cases
    },null,2)+'\n',{flag:'wx'});
  }
  console.log(JSON.stringify({status:'passed',cases,upstream_products_or_models_executed:false}));
}
module.exports={runFixtures};

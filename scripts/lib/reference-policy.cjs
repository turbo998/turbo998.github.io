function evaluateReferenceAction(action,trusted,policy) {
  const fields=policy[action];
  if(!Array.isArray(fields)||fields.length===0)throw new Error('Unknown reference action');
  const checks=fields.map(field=>{
    if(!Object.hasOwn(trusted,field)||!(typeof trusted[field]==='boolean'||trusted[field]===null))throw new Error(`Invalid trusted field: ${field}`);
    return {field,value:trusted[field]};
  });
  const state=checks.some(check=>check.value===false)?'DENY_REFERENCE':checks.some(check=>check.value===null)?'REVIEW_REFERENCE':'ALLOW_REFERENCE';
  return {state,checks,model_confidence:null};
}
module.exports={evaluateReferenceAction};

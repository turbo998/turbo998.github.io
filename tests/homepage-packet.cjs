const assert=require('node:assert/strict');
const crypto=require('node:crypto');
const path=require('node:path');
const fs=require('node:fs');
const {execFileSync}=require('node:child_process');
const {inside,destination,inspectHtml,validateLinks,gitBlobs,integrate,publicRepositoryName}=require('../scripts/integrate-homepage-packet.cjs');
const {publicExportProfile}=require('../scripts/integrate-security-export.cjs');
const root=path.resolve(__dirname,'..');
assert.equal(publicRepositoryName('turbo998/example'),'turbo998/example');
assert.equal(publicRepositoryName('https://github.com/turbo998/example.git'),'turbo998/example');
assert.throws(()=>publicRepositoryName('https://example.com/turbo998/example'),/canonical public GitHub/);
assert.throws(()=>publicRepositoryName('https://user:password@github.com/turbo998/example'),/canonical public GitHub/);
assert.throws(()=>publicRepositoryName('https://github.com/turbo998/example?ref=main'),/canonical public GitHub/);
assert.throws(()=>inside(root,'..\\outside.html'),/escapes/);
assert.throws(()=>inside(root,'workshops\\nightly\\..\\..\\scripts\\unsafe.cjs'),/escapes/);
assert.throws(()=>inside(root,'C:\\private\\file.html'),/relative/);
assert.equal(inside(root,'docs\\nightly\\test.html'),path.join(root,'docs','nightly','test.html'));
const visualExport={producer:'visual',source_visibility:'PRIVATE',requested_web_root:'animation/night-2026-12-22',
  authorized_for_publication:true,public_export_declaration:{status:'sanitized_static_export',source_identifiers_in_public_ledger:false}};
assert.equal(publicExportProfile(visualExport,'2026-12-22').payloadDirectory,'public');
assert.throws(()=>publicExportProfile({...visualExport,authorized_for_publication:false},'2026-12-22'),/authorization is required/);
assert.throws(()=>publicExportProfile({...visualExport,public_export_declaration:{status:'sanitized_static_export',source_identifiers_in_public_ledger:true}},'2026-12-22'),/identifiers must be excluded/);
assert.throws(()=>publicExportProfile({...visualExport,requested_web_root:'animation/another-night'},'2026-12-22'));
assert.throws(()=>publicExportProfile({...visualExport,producer:'unknown'},'2026-12-22'),/Unknown private-source/);
assert.equal(publicExportProfile({producer:'security',source_repository_visibility:'PRIVATE',requested_web_root:'workshops/security-public-night-2026-12-22'},'2026-12-22').payloadDirectory,'payload');
const symbolic=path.join(root,'docs','nightly','dangling-target.html');
const originalStat=fs.lstatSync;
fs.lstatSync=(file,options)=>file===symbolic?{isSymbolicLink:()=>true}:originalStat(file,options);
try {assert.throws(()=>destination(root,'docs\\nightly\\dangling-target.html'),/Symbolic target/);}
finally {fs.lstatSync=originalStat;}
const content="console.log('synthetic demo');";
const digest=crypto.createHash('sha256').update(content).digest('base64');
const html=policy=>`<meta http-equiv="Content-Security-Policy" content="${policy}"><script>${content}</script>`;
assert.equal(inspectHtml(html(`default-src 'none'; style-src 'unsafe-inline'; script-src 'sha256-${digest}'`),'fixture').inline_scripts,1);
assert.throws(()=>inspectHtml(html("default-src 'none'; style-src 'unsafe-inline'"),'fixture'),/script does not match/);
assert.throws(()=>inspectHtml('<meta http-equiv="Content-Security-Policy" content="default-src \'none\'"><img src="https://example.com/remote.png">','fixture'),/non-inline/);
assert.throws(()=>inspectHtml('<h1>No policy</h1>','fixture'),/missing offline CSP/);
assert.throws(()=>inspectHtml('<meta http-equiv="Content-Security-Policy" content="default-src \'none\'"><article>One</article></article>','fixture'),/unbalanced article/);
const linkRecord=content=>({target:'workshops/fixture/index.html',destination:path.join(root,'workshops','fixture','index.html'),content:Buffer.from(content)});
assert.deepEqual(validateLinks([linkRecord('<script>const template = `<a href="${en ? "one" : "two"}">`;</script><a href="#real">Real</a>')],{packages:[]}),[]);
assert.throws(()=>validateLinks([linkRecord('<script src="missing-packet-script.js"></script>')],{packages:[]}),/missing local link/);
const revision=execFileSync('git',['-C',root,'rev-parse','HEAD'],{encoding:'utf8'}).trim();
const batch=gitBlobs(root,revision,['README.md','scripts/integrate-homepage-packet.cjs','README.md']);
assert.equal(batch.size,2);
for(const [file,bytes] of batch)assert.deepEqual(bytes,execFileSync('git',['-C',root,'show',`${revision}:${file}`]));
assert.throws(()=>gitBlobs(root,revision,['missing-packet-fixture.json']),/source Git blob is missing/);
assert.throws(()=>gitBlobs(root,revision,['README.md\nHEAD']),/batch separators/);
const fixture=path.join(require('node:os').tmpdir(),`packet-shift-${process.pid}.json`);
try {
  fs.writeFileSync(fixture,JSON.stringify({shift_date:'2026-12-20'}));
  assert.throws(()=>integrate(fixture,root,'ai-infra-h5/fixture','2026-12-22'),/explicitly selected shift/);
  fs.writeFileSync(fixture,JSON.stringify({shift_date:'2026-12-22',authorized_for_publication:false}));
  assert.throws(()=>integrate(fixture,root,'ai-infra-h5/fixture','2026-12-22'),/authorization is required/);
} finally {
  fs.unlinkSync(fixture);
}
console.log('HOMEPAGE_PACKET_GUARDS_PASS: path confinement, offline resources and actual script hash enforcement');

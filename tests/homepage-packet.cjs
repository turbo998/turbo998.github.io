const assert=require('node:assert/strict');
const crypto=require('node:crypto');
const path=require('node:path');
const fs=require('node:fs');
const {inside,destination,inspectHtml}=require('../scripts/integrate-homepage-packet.cjs');
const root=path.resolve(__dirname,'..');
assert.throws(()=>inside(root,'..\\outside.html'),/escapes/);
assert.throws(()=>inside(root,'workshops\\nightly\\..\\..\\scripts\\unsafe.cjs'),/escapes/);
assert.throws(()=>inside(root,'C:\\private\\file.html'),/relative/);
assert.equal(inside(root,'docs\\nightly\\test.html'),path.join(root,'docs','nightly','test.html'));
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
console.log('HOMEPAGE_PACKET_GUARDS_PASS: path confinement, offline resources and actual script hash enforcement');

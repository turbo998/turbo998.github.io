const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const {buildNightlyHomepage}=require('../scripts/build-nightly-homepage.cjs');
const {sha256}=require('../scripts/integrate-homepage-packet.cjs');
const root=path.resolve(__dirname,'..');
const result=buildNightlyHomepage({root});
assert.ok(result.packages>=3);
const snapshots=new Map(result.pages.map(file=>[file,fs.readFileSync(path.join(root,file),'utf8')]));
buildNightlyHomepage({root});
for(const [file,text] of snapshots) {
  const actual=fs.readFileSync(path.join(root,file),'utf8');
  assert.equal(actual,text,`${file}: rebuild must be idempotent`);
  const scope=file.startsWith('nightly-')?actual:[...actual.matchAll(/<!-- nightly-homepage(?:-cta)?:start -->([\s\S]*?)<!-- nightly-homepage(?:-cta)?:end -->/g)].map(match=>match[1]).join('');
  for(const match of scope.matchAll(/href="([^"]+)"/g)) {
    const href=match[1].replace(/&amp;/g,'&');
    if(/^(?:[a-z][a-z\d+.-]*:|#)/i.test(href))continue;
    const relative=href.split(/[?#]/)[0];
    if(!relative)continue;
    assert.ok(fs.existsSync(path.resolve(path.dirname(path.join(root,file)),relative)),`${file}: missing ${href}`);
  }
  if(!file.startsWith('nightly-'))assert.equal((actual.match(/id="nightly-research"/g)||[]).length,1);
}
const en=fs.readFileSync(path.join(root,'nightly-2026-12-20.en.html'),'utf8');
assert.match(en,/ai-infra-h5\/nightly-2026-12-20\/index\.html\?lang=en/);
assert.match(en,/nightly-2026-12-20\.html/);
const registry=JSON.parse(fs.readFileSync(path.join(root,'docs','nightly','2026-12-20','integrated-packages.json'),'utf8'));
for(const packet of registry.packages) {
  assert.match(packet.source_commit,/^[a-f\d]{40}$/);
  for(const file of packet.files)assert.equal(sha256(fs.readFileSync(path.join(root,file.target))),file.sha256,`${file.target}: integration changed packet bytes`);
}
console.log('NIGHTLY_HOMEPAGE_PASS: preserved package bytes, idempotent scoped entry injection, real new local links and bilingual collection');

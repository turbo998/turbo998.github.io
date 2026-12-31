const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const crypto=require('node:crypto');
const {build}=require('./build.cjs');
const sha=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
const files=JSON.parse(fs.readFileSync(path.join(__dirname,'accepted-base-files.json'),'utf8')).files;
const label=process.argv[2];
assert.match(label,/^increment-r\d+-r\d+$/,'Use a new independent increment label');
const snapshots=files.map(file=>{
  assert.ok(!file.path.split('/').some(part=>part==='..'||part==='.'||!part));
  const filename=path.join(__dirname,...file.path.split('/'));
  const bytes=fs.readFileSync(filename);
  assert.equal(sha(bytes),file.sha256,`Accepted base changed before generation: ${file.path}`);
  return {...file,filename,bytes};
});
const navigation=new Set(['index.html','index.en.html','workbench.html','workbench.en.html']);
try {
  build();
  for(const snapshot of snapshots) {
    if(navigation.has(snapshot.path)) continue;
    assert.equal(sha(fs.readFileSync(snapshot.filename)),snapshot.sha256,`Generation changed accepted base bytes: ${snapshot.path}`);
  }
  for(const suffix of ['', '.en']) {
    const source=fs.readFileSync(path.join(__dirname,`index${suffix}.html`),'utf8');
    const target=path.join(__dirname,`${label}${suffix}.html`);
    const output=source.replace(/href="index(\.en)?\.html"/g,(_,language='')=>`href="${label}${language}.html"`);
    if(fs.existsSync(target)) assert.equal(fs.readFileSync(target,'utf8'),output,'Never overwrite an existing increment entry with changed bytes');
    else fs.writeFileSync(target,output,{flag:'wx'});
  }
} finally {
  for(const snapshot of snapshots) fs.writeFileSync(snapshot.filename,snapshot.bytes);
}
for(const snapshot of snapshots) assert.equal(sha(fs.readFileSync(snapshot.filename)),snapshot.sha256);
console.log(JSON.stringify({accepted_base_files_preserved:snapshots.length,independent_entries:[`${label}.html`,`${label}.en.html`]}));

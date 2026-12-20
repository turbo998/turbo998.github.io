const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const {inside,destination,inspectHtml,validateLinks,sha256}=require('./integrate-homepage-packet.cjs');
const root=path.resolve(__dirname,'..');
const registryFile=path.join(root,'docs','nightly','2026-12-20','integrated-packages.json');

function integrate(receiptPath,packetPath,topic) {
  assert.match(topic,/^[a-z\d-]+$/,'Use a topic slug, not a path');
  const receipt=JSON.parse(fs.readFileSync(receiptPath,'utf8'));
  assert.equal(receipt.night,'2026-12-20');
  assert.match(receipt.source_sha,/^[a-f\d]{40}$/);
  const commit=execFileSync('git',['-C',receipt.workspace,'rev-parse',`${receipt.source_sha}^{commit}`],{encoding:'utf8'}).trim();
  assert.equal(commit,receipt.source_sha,'Source Git commit must match the complete receipt');
  assert.equal(sha256(fs.readFileSync(receipt.public_archive)),receipt.public_archive_sha256,'Immutable public archive hash');
  const webRoot=`workshops/github-trending-radar/nightly/2026-12-20/${topic}`;
  const registry=fs.existsSync(registryFile)?JSON.parse(fs.readFileSync(registryFile,'utf8')):{schema_version:'nightly-integrated-packages/1',shift_date:'2026-12-20',packages:[]};
  const prior=registry.packages.find(item=>item.web_root===webRoot);
  const records=receipt.archive_files.map(source=>{
    assert.match(source,/\.(?:md|html|svg|json|mjs)$/i,'Only declared static assets and source modules may be archived');
    const file=inside(packetPath,source);
    assert.ok(fs.lstatSync(file).isFile()&&!fs.lstatSync(file).isSymbolicLink(),'Archive entries must be regular files');
    const content=fs.readFileSync(file),target=webRoot+'/'+source,targetFile=destination(root,target);
    const text=content.toString('utf8');
    assert.doesNotMatch(text,/C:\\\\?Users\\\\?qichen2|gh[pousr]_[A-Za-z\d]{25,}/,`${source}: private content is not publishable`);
    if(fs.existsSync(targetFile)) {
      const owned=prior?.files.find(item=>item.target===target);
      assert.ok(owned,'An existing unowned target cannot be overwritten');
      assert.equal(sha256(fs.readFileSync(targetFile)),owned.sha256,'Unexpected local modification');
    }
    return {source,target,destination:targetFile,content,sha256:sha256(content),
      inspection:source.endsWith('.html')?inspectHtml(text,source,true):null};
  });
  assert.equal(new Set(records.map(item=>item.target)).size,records.length);
  const external=validateLinks(records,registry,true);
  for(const record of records) {
    fs.mkdirSync(path.dirname(record.destination),{recursive:true});
    fs.writeFileSync(record.destination,record.content);
    assert.equal(sha256(fs.readFileSync(record.destination)),record.sha256);
  }
  registry.packages=registry.packages.filter(item=>item.web_root!==webRoot);
  registry.packages.push({domain:'radar',topic,source_round:receipt.round,source_repository:'turbo998/Kee-Tech-Assets',
    source_commit:commit,web_root:webRoot,public_archive_sha256:receipt.public_archive_sha256,
    provenance:'measured repository observations; synthetic reference contracts and TCO; reported product capabilities',
    independently_reproduced:false,source_remote_publication:'not_yet_verified',
    publisher_validation:'Source Git object, immutable ZIP hash, regular files, per-file hashes, CSP and local assets/links verified',
    source_transform:'Public archive transformations are producer-reported; archive bytes preserved unchanged',
    external_links:external,files:records.map(({source,target,sha256,inspection})=>({source,target,sha256,inspection}))});
  fs.mkdirSync(path.dirname(registryFile),{recursive:true});
  fs.writeFileSync(registryFile,JSON.stringify(registry,null,2)+'\n');
  const attributesFile=path.join(root,'.gitattributes'),attribute=`${webRoot}/** -text -whitespace`;
  if(!fs.readFileSync(attributesFile,'utf8').split(/\r?\n/).includes(attribute))fs.appendFileSync(attributesFile,attribute+'\n');
  console.log(JSON.stringify({topic,source_commit:commit,files:records.length,web_root:webRoot,
    publisher_validation:'portable package hashes, CSP, links and asset closure passed'},null,2));
}
if(require.main===module)integrate(process.argv[2],process.argv[3],process.argv[4]);

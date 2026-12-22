const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const {execFileSync} = require('node:child_process');

const root = path.resolve(__dirname,'..');
const sha256 = data => crypto.createHash('sha256').update(data).digest('hex');
const git = (workspace,args) => execFileSync('git',['-C',workspace,...args],{maxBuffer:8*1024*1024});
const slash = text => text.split(path.sep).join('/');
const local = text => text.replace(/[\\/]/g,path.sep);

function publicRepositoryName(value) {
  if(/^[\w.-]+\/[\w.-]+$/.test(value))return value;
  const url=new URL(value);
  assert.ok(url.protocol==='https:'&&url.hostname==='github.com'&&!url.port&&!url.username&&!url.password&&!url.search&&!url.hash,'Expected a canonical public GitHub repository URL');
  const repo=url.pathname.replace(/^\/|\/$/g,'').replace(/\.git$/,'');
  assert.match(repo,/^[\w.-]+\/[\w.-]+$/,'Expected owner/repository');
  return repo;
}

function gitBlobs(workspace,revision,sources) {
  assert.match(revision,/^[a-f\d]{40,64}$/,'Expected a complete Git revision');
  const names=[...new Set(sources.map(source=>slash(local(source))))];
  assert.ok(names.length,'Expected source files');
  for(const name of names)assert.doesNotMatch(name,/[\r\n]/,'Source paths cannot contain batch separators');
  const output=execFileSync('git',['-C',workspace,'cat-file','--batch'],{
    input:names.map(name=>`${revision}:${name}\n`).join(''),maxBuffer:64*1024*1024
  });
  const result=new Map();let offset=0;
  for(const name of names) {
    const newline=output.indexOf(10,offset);
    assert.ok(newline>=offset,'Missing Git batch header');
    const header=output.subarray(offset,newline).toString('utf8').match(/^[a-f\d]{40,64} blob (\d+)$/);
    assert.ok(header,`${name}: source Git blob is missing or not a file`);
    const size=Number(header[1]),start=newline+1,end=start+size;
    assert.ok(Number.isSafeInteger(size)&&end<output.length&&output[end]===10,'Invalid Git batch framing');
    result.set(name,output.subarray(start,end));offset=end+1;
  }
  assert.equal(offset,output.length,'Unexpected Git batch output');
  return result;
}

function inside(base,relative) {
  assert.ok(relative&&!path.isAbsolute(local(relative)),`Expected relative path: ${relative}`);
  assert.ok(!local(relative).split(path.sep).some(part=>part==='.'||part==='..'),`Path escapes its approved root: ${relative}`);
  const resolved=path.resolve(base,local(relative));
  assert.ok(resolved.startsWith(path.resolve(base)+path.sep),`Path escapes its approved root: ${relative}`);
  return resolved;
}

function destination(rootDirectory,relative) {
  const file=inside(rootDirectory,relative);
  let current=rootDirectory;
  for(const part of path.relative(rootDirectory,file).split(path.sep)) {
    current=path.join(current,part);
    const stat=fs.lstatSync(current,{throwIfNoEntry:false});
    if(stat)assert.ok(!stat.isSymbolicLink(),`Symbolic target is outside the static packet contract: ${relative}`);
  }
  return file;
}

function inspectHtml(text,file,allowLocalResources=false) {
  const policy=text.match(/<meta\b[^>]*http-equiv=["']Content-Security-Policy["'][^>]*content="([^"]+)"/i)?.[1];
  assert.ok(policy&&policy.includes("default-src 'none'"),`${file}: missing offline CSP`);
  assert.doesNotMatch(text,/<(?:iframe|form)\b/i,`${file}: embedded frames or forms are outside the static packet contract`);
  const resources=[...text.matchAll(/<(script|img|link|image|video|audio|source)\b[^>]*(?:src|href)=["']([^"']+)["']/gi)];
  for(const [,tag,url] of resources) {
    assert.ok(/^data:/i.test(url)||(allowLocalResources&&!/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(url)),`${file}: non-inline ${tag} resource ${url}`);
  }
  assert.doesNotMatch(text,/document\.cookie|navigator\.credentials|window\.opener/,`${file}: private browser capabilities are outside the packet contract`);
  const scripts=[...text.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(match=>match[1]);
  const markup=text.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<!--[\s\S]*?-->/g,'');
  for(const tag of ['main','article','aside','section','nav','header','footer']) {
    const opened=[...markup.matchAll(new RegExp(`<${tag}\\b`,'gi'))].length;
    const closed=[...markup.matchAll(new RegExp(`</${tag}\\s*>`,'gi'))].length;
    assert.equal(opened,closed,`${file}: unbalanced ${tag} containers`);
  }
  const scriptPolicy=policy.match(/(?:^|;)\s*script-src\s+([^;]*)/i)?.[1]||'';
  if(!scriptPolicy.includes("'unsafe-inline'")&&scripts.length) {
    for(const script of scripts) {
      const digest=crypto.createHash('sha256').update(script).digest('base64');
      assert.ok(policy.includes(`'sha256-${digest}'`),`${file}: inline script does not match its CSP hash`);
    }
  }
  return {csp:policy,inline_scripts:scripts.length,automatic_external_resources:0,
    local_resources:resources.filter(([, ,url])=>!/^data:/i.test(url)).map(([,tag,url])=>({tag,url}))};
}

function validateLinks(records,registry,verifyMarkdown=false) {
  const targets=new Set([...registry.packages.flatMap(item=>item.files.map(file=>file.target)),...records.map(item=>item.target)]);
  const external=[];
  for(const record of records) {
    if(!record.target.endsWith('.html')&&!(verifyMarkdown&&record.target.endsWith('.md')))continue;
    const text=record.content.toString('utf8');
    const markup=text.replace(/(<script\b[^>]*>)[\s\S]*?(<\/script\s*>)/gi,'$1$2')
      .replace(/<style\b[^>]*>[\s\S]*?<\/style\s*>/gi,'').replace(/<!--[\s\S]*?-->/g,'');
    const references=record.target.endsWith('.md')?[...text.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)]:[...markup.matchAll(/(?:href|src)=["']([^"']+)["']/g)];
    for(const match of references) {
      const href=match[1].replace(/&amp;/g,'&');
      if(/^data:|^#/i.test(href))continue;
      if(/^https?:/i.test(href)){external.push({file:record.target,url:href,verification:'not_yet_remote_verified'});continue;}
      if(/^[a-z][a-z\d+.-]*:/i.test(href))continue;
      const relative=href.split(/[?#]/)[0];
      if(!relative)continue;
      const resolved=path.resolve(path.dirname(record.destination),local(decodeURIComponent(relative)));
      assert.ok(resolved.startsWith(root+path.sep),`${record.target}: local link escapes site root`);
      const target=slash(path.relative(root,resolved));
      assert.ok(targets.has(target)||fs.existsSync(resolved),`${record.target}: missing local link ${href}`);
    }
  }
  return external;
}

function integrate(manifestPath,sourceWorkspace,webRoot,expectedShift='2026-12-20',domain) {
  const manifest=JSON.parse(fs.readFileSync(manifestPath,'utf8'));
  assert.match(expectedShift,/^\d{4}-\d{2}-\d{2}$/,'Expected an explicit shift date');
  assert.equal(manifest.shift_date,expectedShift,'Only the explicitly selected shift may be integrated');
  if(expectedShift!=='2026-12-20')assert.equal(manifest.authorized_for_publication,true,'Publication authorization is required');
  const sourceRepository=publicRepositoryName(manifest.source_repository);
  const entrypoints=manifest.entrypoints||manifest.bilingual_entrypoints||{};
  assert.ok(typeof entrypoints==='object'&&!Array.isArray(entrypoints),'Expected an entrypoint map');
  if(expectedShift!=='2026-12-20')assert.ok(Object.keys(entrypoints).length,'Explicit bilingual entrypoints are required');
  const siteRelative=value=>{
    assert.equal(typeof value,'string','Expected a site-relative path');
    return value.startsWith('/')?value.slice(1):value;
  };
  const registryFile=path.join(root,'docs','nightly',expectedShift,'integrated-packages.json');
  if(expectedShift!=='2026-12-20') {
    const visibility=JSON.parse(execFileSync('gh',['api',`repos/${sourceRepository}`],{encoding:'utf8'}));
    assert.equal(visibility.private,false,'Only explicitly public source repositories may be inspected');
    assert.equal(visibility.visibility,'public','Source visibility must be public');
  }
  assert.match(webRoot,/^(?:voice|(?:ai-infra-h5|workshops|articles|voice|animation|game)\/[a-z\d/_-]+)$/i,'Web root must be a named static publication directory');
  assert.equal(siteRelative(manifest.requested_web_root),webRoot,'The exact target root must be explicitly selected');
  assert.match(manifest.source_head,/^[a-f\d]{40}$/,'A full source commit is required');
  const remote=git(sourceWorkspace,['remote','get-url','origin']).toString('utf8').trim();
  assert.ok(remote.endsWith(`/${sourceRepository}.git`)||remote.endsWith(`:${sourceRepository}.git`),'Source repository mismatch');
  assert.equal(git(sourceWorkspace,['cat-file','-t',manifest.source_head]).toString('utf8').trim(),'commit','Source commit does not exist');
  const generated=manifest.generated_assets===true;
  if(generated) {
    assert.match(manifest.source_tree,/^[a-f\d]{40,64}$/,'Generated assets require a source tree');
    assert.equal(git(sourceWorkspace,['rev-parse',`${manifest.source_head}^{tree}`]).toString('utf8').trim(),manifest.source_tree,'Generated source tree mismatch');
    assert.match(manifest.artifact_sha256,/^[a-f\d]{64}$/,'Generated assets require an immutable archive hash');
    assert.equal(sha256(fs.readFileSync(manifest.artifact_path)),manifest.artifact_sha256,'Generated archive hash mismatch');
  }
  if(manifest.source_tree)assert.equal(git(sourceWorkspace,['rev-parse',`${manifest.source_head}^{tree}`]).toString('utf8').trim(),manifest.source_tree,'Source tree mismatch');
  const registry=fs.existsSync(registryFile)?JSON.parse(fs.readFileSync(registryFile,'utf8')):{schema_version:'nightly-integrated-packages/1',shift_date:expectedShift,packages:[]};
  assert.equal(registry.shift_date,expectedShift,'Registry shift mismatch');
  const previous=registry.packages.find(item=>item.web_root===webRoot);
  const sourceBlobs=generated?null:gitBlobs(sourceWorkspace,manifest.source_head,manifest.files.flatMap(item=>{
    if(item.derived!==true)return [item.source];
    assert.ok(Array.isArray(item.inputs)&&item.inputs.length,'Derived files require exact source inputs');
    return item.inputs.map(input=>input.path);
  }));
  const records=manifest.files.map(original=>{
    const item={...original,target:siteRelative(original.target)};
    assert.ok(item.target.startsWith(webRoot+'/'),`Unapproved target: ${item.target}`);
    assert.match(item.target,/(?:\.(?:html|md|svg|json|js|mjs|cjs|css|png|jpe?g|webp|gif|mp4|webm|mp3|wav|woff2|glb|bin|wasm)|\/(?:LICENSE|NOTICE))$/i,'Only declared static assets, licenses and source modules may be published');
    const targetDirectory=path.join(root,local(webRoot));
    inside(targetDirectory,item.target.slice(webRoot.length+1));
    const targetFile=destination(root,item.target);
    const input=inside(manifest.package_directory,item.packet_path||item.local||path.basename(local(item.target)));
    assert.ok(fs.lstatSync(input).isFile()&&!fs.lstatSync(input).isSymbolicLink(),`${item.target}: expected a regular file`);
    const content=fs.readFileSync(input);
    assert.equal(sha256(content),item.sha256,`${item.target}: packet hash`);
    assert.equal(content.length,item.bytes,`${item.target}: packet byte count`);
    const derived=item.derived===true;
    const source=generated||derived?null:sourceBlobs.get(slash(local(item.source)));
    if(derived) {
      assert.ok(item.generator?.path&&item.generator?.recipe,'Derived files require a declared generation recipe');
      assert.match(item.generator.sha256,/^[a-f\d]{64}$/,'Derived files require a generator hash');
      const generator=expectedShift==='2026-12-20'?item.generator.path:destination(manifest.package_directory,item.generator.relative_path);
      assert.equal(path.resolve(item.generator.path),path.resolve(generator),'Generation recipe must be frozen inside the immutable packet');
      assert.ok(fs.lstatSync(generator).isFile(),'Expected a regular frozen generation recipe');
      assert.equal(sha256(fs.readFileSync(generator)),item.generator.sha256,'Generation script changed');
      for(const input of item.inputs) {
        assert.equal(input.source_head,manifest.source_head,'Derived input revision mismatch');
        assert.equal(sha256(sourceBlobs.get(slash(local(input.path)))),input.sha256,'Derived input source hash mismatch');
      }
    } else if(!generated) {
      assert.equal(sha256(source),item.source_sha256||item.sha256,`${item.source}: source Git blob hash`);
      if(Array.isArray(item.transformation)) {
        let replayed=source.toString('utf8');
        for(const change of item.transformation) {
          assert.ok(typeof change.from==='string'&&change.from&&typeof change.to==='string','Explicit link transformations are required');
          replayed=replayed.split(change.from).join(change.to);
        }
        assert.equal(sha256(Buffer.from(replayed)),item.sha256,`${item.source}: undeclared content transformation`);
      }
    }
    const text=content.toString('utf8');
    if(manifest.require_preserved_structure&&!generated&&!derived) {
      const permitted=value=>value.replace(/\r\n/g,'\n')
        .replace(/(<a\b[^>]*\bhref=)(["'])([^"'<>]*)\2/gi,'$1$2ARCHIVED_LINK$2')
        .replace(/(\[[^\]]*\])\(([^)]+)\)/g,'$1(ARCHIVED_LINK)');
      assert.equal(permitted(text),permitted(source.toString('utf8')),`${item.target}: unexpected changes beyond permitted link transformation`);
    }
    const inlineScripts=value=>[...value.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(match=>match[1]);
    if(!generated&&!derived)assert.deepEqual(inlineScripts(text),inlineScripts(source.toString('utf8')),`${item.target}: packet must preserve source inline scripts`);
    assert.doesNotMatch(text,/[A-Za-z]:[\\/]Users[\\/]|\.copilot[\\/]|gh[pousr]_[A-Za-z\d]{25,}/i,`${item.target}: private paths or credentials must not be published`);
    if(manifest.source_repository_private)assert.ok(!text.includes('https://github.com/'+manifest.source_repository),`${item.target}: private repository URLs are not publishable`);
    if(fs.existsSync(targetFile)) {
      const old=previous?.files.find(file=>file.target===item.target);
      assert.ok(old,`${item.target}: will not overwrite an unowned existing file`);
      assert.equal(sha256(fs.readFileSync(targetFile)),old.sha256,`${item.target}: unexpected local modification`);
    }
    return {...item,source_sha256:source?sha256(source):null,
      source_inputs:derived?item.inputs.map(input=>({path:input.path,source_head:input.source_head,sha256:input.sha256})):null,
      generator_sha256:derived?item.generator.sha256:null,
      destination:targetFile,content,inspection:item.target.endsWith('.html')?inspectHtml(text,item.target,manifest.allow_local_resources===true):null};
  });
  assert.equal(new Set(records.map(item=>item.target)).size,records.length,'Duplicate targets');
  for(const target of Object.values(entrypoints)) {
    assert.ok(records.some(record=>record.target===siteRelative(target).split(/[?#]/)[0]),'Entry points must identify an explicit packet file');
  }
  if(manifest.rounds)for(const round of manifest.rounds)for(const language of ['zh','en']) {
    assert.ok(records.some(record=>record.target===webRoot+'/'+round[language]),'Round FAQ must identify an explicit packet file');
  }
  const external=validateLinks(records,registry,manifest.verify_markdown_links===true);
  for(const record of records) {
    fs.mkdirSync(path.dirname(record.destination),{recursive:true});
    fs.writeFileSync(record.destination,record.content);
    assert.equal(sha256(fs.readFileSync(record.destination)),record.sha256,`${record.target}: integrated hash`);
  }
  const hasDerived=records.some(record=>record.derived===true);
  const entry={domain:domain||manifest.domain,source_repository:manifest.source_repository_private?'private source repository':sourceRepository,source_commit:manifest.source_head,
    web_root:webRoot,provenance:manifest.provenance||'Reported public-source capabilities; per-topic calculations retain their declared provenance',independently_reproduced:false,
    integrated_at_bjt:new Date(Date.now()+8*3600000).toISOString().replace('Z','+08:00'),
    source_validation:'reported_by_producer; not reexecuted by publisher',
    publisher_validation:generated?'source Git commit/tree, immutable archive and output hashes, CSP and local links; build not independently reproduced':hasDerived?'copied Git blobs, derived-input and generator hashes, output hashes, CSP, private-path checks and local links verified; derived build and product tests not independently reproduced':'source Git blobs and packet hashes, CSP, private-path checks and local links verified',
    generated_assets:generated,source_tree:manifest.source_tree||null,
    source_remote_publication:'not_yet_verified',external_links:external,
    source_reported_night_rounds:manifest.night_round_count??null,
    source_reported_preparatory_topics:manifest.preparatory_topic_count??manifest.pre_window_commits?.length??null,
    entrypoints:Object.fromEntries(Object.entries(entrypoints).map(([language,target])=>[language,siteRelative(target)])),rounds:manifest.rounds||null,
    files:records.map(({source,target,sha256,source_sha256,source_inputs,generator_sha256,transform,inspection,derived})=>({source,target,sha256,source_sha256,source_inputs,generator_sha256,transform,inspection,derived:derived===true}))};
  registry.packages=registry.packages.filter(item=>item.web_root!==webRoot);
  registry.packages.push(entry);
  fs.mkdirSync(path.dirname(registryFile),{recursive:true});
  fs.writeFileSync(registryFile,JSON.stringify(registry,null,2)+'\n');
  const attributesFile=path.join(root,'.gitattributes');
  const attribute=`${webRoot}/** -text -whitespace`;
  const attributes=fs.readFileSync(attributesFile,'utf8');
  if(!attributes.split(/\r?\n/).includes(attribute))fs.appendFileSync(attributesFile,attribute+'\n');
  console.log(JSON.stringify({domain:entry.domain,source_commit:entry.source_commit,web_root:webRoot,
    files:records.length,external_links_requiring_closeout_verification:external.length,
    publisher_validation:entry.publisher_validation},null,2));
}

if(require.main===module)integrate(process.argv[2],process.argv[3],process.argv[4],process.argv[5],process.argv[6]);
module.exports={inside,destination,inspectHtml,validateLinks,sha256,gitBlobs,integrate,publicRepositoryName};

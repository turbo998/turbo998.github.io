const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const {execFileSync} = require('node:child_process');

const root = path.resolve(__dirname, '..');
const hash = text => crypto.createHash('sha256').update(text).digest('hex');
const decode = text => text.replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&')
  .replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
const integer = text => {
  if (!/^\d[\d,]*$/.test(text)) throw new Error(`Expected an exact star count, received: ${text}`);
  const value = Number(text.replace(/,/g, ''));
  if (!Number.isSafeInteger(value)) throw new Error(`Unsafe star count: ${text}`);
  return value;
};
const bjt = () => new Date(Date.now() + 8 * 3600000).toISOString().replace('Z', '+08:00');

function assertWindow(shiftDate) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(shiftDate)) throw new Error('Use YYYY-MM-DD shift date');
  const now = bjt();
  const hour = Number(now.slice(11, 13));
  if (!(hour >= 23 || hour < 6)) throw new Error('Research is permitted only 23:00-06:00 BJT');
  const expected = hour >= 23 ? now.slice(0, 10) : new Date(Date.now() + 8 * 3600000 - 86400000).toISOString().slice(0, 10);
  if (shiftDate !== expected) throw new Error(`Expected active shift ${expected}, not ${shiftDate}`);
}

function parseTrending(html) {
  return [...html.matchAll(/<article\b[^>]*class="[^"]*\bBox-row\b[^"]*"[^>]*>([\s\S]*?)<\/article>/g)]
    .map((match, index) => {
      const article = match[1];
      const heading = article.match(/<h2\b[\s\S]*?<\/h2>/)?.[0];
      const repo = heading?.match(/href="\/([^"/]+\/[^"/]+)"/)?.[1];
      if (!repo) throw new Error(`Trending row ${index + 1}: repository missing`);
      const star = article.match(new RegExp(`href="/${repo.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}/stargazers"[^>]*>([\\s\\S]*?)</a>`));
      const today = decode(article).match(/([\d,]+)\s+stars today/);
      return {
        source_position: index + 1,
        full_name: repo,
        description: decode(article.match(/<p\b[\s\S]*?<\/p>/)?.[0] || ''),
        stars_displayed: star ? integer(decode(star[1])) : null,
        stars_today_displayed: today ? integer(today[1]) : null
      };
    });
}

function api(endpoint) {
  return JSON.parse(execFileSync('gh', ['api', endpoint], {encoding: 'utf8', timeout: 90000, maxBuffer: 8 * 1024 * 1024}));
}

async function collect(shiftDate, includeSearches = true) {
  assertWindow(shiftDate);
  const dir = path.join(root, 'workshops', 'github-trending-radar', 'evidence', shiftDate);
  fs.mkdirSync(dir, {recursive: true});
  const stamp = bjt().slice(11, 19).replace(/:/g, '');
  const snapshots = [];
  for (const language of ['', 'python', 'typescript']) {
    const url = `https://github.com/trending${language ? '/' + language : ''}?since=daily`;
    const response = await fetch(url, {signal: AbortSignal.timeout(90000)});
    if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
    const text = await response.text();
    const rows = parseTrending(text);
    if (!rows.length) throw new Error(`${url}: no parseable Trending rows`);
    const collected = bjt(), responseHash = hash(text);
    const file = `trending-${language || 'all'}-${stamp}.rows.json`;
    const facts = JSON.stringify({schema_version: 'trending-facts/1', url, collected_at_bjt: collected,
      response_sha256: responseHash, rows}, null, 2) + '\n';
    fs.writeFileSync(path.join(dir, file), facts);
    const privateDir = process.env.RADAR_PRIVATE_EVIDENCE_DIR;
    if(privateDir) {
      if(!path.isAbsolute(privateDir))throw new Error('RADAR_PRIVATE_EVIDENCE_DIR must be absolute');
      if(path.resolve(privateDir)===root||path.resolve(privateDir).startsWith(root+path.sep))throw new Error('Raw capture retention must remain outside the publication repository');
      fs.mkdirSync(privateDir, {recursive: true});
      fs.writeFileSync(path.join(privateDir, `trending-${language || 'all'}-${stamp}.html.txt`), text);
    }
    snapshots.push({url, collected_at_bjt: collected, server_date: response.headers.get('date'),
      etag: response.headers.get('etag'), evidence_file: file, sha256: hash(facts),
      response_sha256: responseHash, raw_response_retention: privateDir ? 'local research evidence only; not redistributed' : 'not retained; digest and factual rows only', rows});
  }
  const cutoff = new Date(new Date(shiftDate + 'T00:00:00Z').getTime() - 14 * 86400000)
    .toISOString().slice(0, 10);
  const queries = includeSearches ? ['agent', 'rag', 'mcp', 'llm'].map(topic =>
    `is:public archived:false created:>=${cutoff} topic:${topic}`) : [];
  const searches = [];
  for (let index = 0; index < queries.length; index++) {
    const endpoint = `search/repositories?q=${encodeURIComponent(queries[index])}&sort=stars&order=desc&per_page=15`;
    const data = api(endpoint);
    const text = JSON.stringify(data, null, 2) + '\n';
    const file = `new-${index + 1}-${stamp}.json`;
    fs.writeFileSync(path.join(dir, file), text);
    searches.push({url: 'https://api.github.com/' + endpoint, query: queries[index],
      collected_at_bjt: bjt(), evidence_file: file, sha256: hash(text),
      incomplete_results: data.incomplete_results, total_count: data.total_count,
      items: data.items.map(item => ({full_name: item.full_name, description: item.description,
        created_at: item.created_at, pushed_at: item.pushed_at, stargazers_count: item.stargazers_count,
        license: item.license?.spdx_id || null, html_url: item.html_url}))});
  }
  const result = {schema_version: 'nightly-radar-evidence/1', shift_date: shiftDate,
    collected_at_bjt: bjt(), provenance: 'measured', scope: includeSearches ?
      'GitHub daily Trending pages plus explicit public topic queries; not an exhaustive AI universe' :
      'GitHub daily Trending pages only; no new-repository discovery query in this observation',
    snapshots, searches};
  const file = path.join(dir, `snapshot-${stamp}.json`);
  fs.writeFileSync(file, JSON.stringify(result, null, 2) + '\n');
  console.log(JSON.stringify({file, snapshots: snapshots.map(({url, collected_at_bjt, rows}) =>
    ({url, collected_at_bjt, count: rows.length})), searches: searches.map(({query, total_count}) =>
    ({query, total_count}))}, null, 2));
}

function retainFactualSnapshot(shiftDate, snapshotName, privateDir) {
  assertWindow(shiftDate);
  if(!path.isAbsolute(privateDir))throw new Error('An absolute session-only raw evidence directory is required');
  if(path.resolve(privateDir)===root||path.resolve(privateDir).startsWith(root+path.sep))throw new Error('Raw capture retention must remain outside the publication repository');
  if(!/^snapshot-\d{6}\.json$/.test(snapshotName))throw new Error('Expected an explicit snapshot filename');
  const dir=path.join(root,'workshops','github-trending-radar','evidence',shiftDate);
  const snapshotFile=path.join(dir,snapshotName);
  const snapshot=JSON.parse(fs.readFileSync(snapshotFile,'utf8'));
  const records=snapshot.snapshots.map(source=>{
    if(!/^trending-[\w-]+\.html\.txt$/.test(source.evidence_file))throw new Error('Only this shift raw Trending captures may be converted');
    const file=path.join(dir,source.evidence_file), bytes=fs.readFileSync(file);
    if(hash(bytes)!==source.sha256)throw new Error('Original capture digest mismatch');
    return {source,file,bytes};
  });
  fs.mkdirSync(privateDir,{recursive:true});
  for(const record of records) {
    const retained=path.join(privateDir,path.basename(record.file));
    if(fs.existsSync(retained)) {
      if(hash(fs.readFileSync(retained))!==record.source.sha256)throw new Error('Existing local retention differs');
    } else fs.writeFileSync(retained,record.bytes,{flag:'wx'});
    const responseHash=record.source.sha256;
    const name=record.source.evidence_file.replace(/\.html\.txt$/,'.rows.json');
    const facts=JSON.stringify({schema_version:'trending-facts/1',url:record.source.url,
      collected_at_bjt:record.source.collected_at_bjt,response_sha256:responseHash,rows:record.source.rows},null,2)+'\n';
    fs.writeFileSync(path.join(dir,name),facts);
    Object.assign(record.source,{evidence_file:name,sha256:hash(facts),response_sha256:responseHash,
      raw_response_retention:'local research evidence only; not redistributed'});
  }
  fs.writeFileSync(snapshotFile,JSON.stringify(snapshot,null,2)+'\n');
  for(const record of records)fs.unlinkSync(record.file);
  console.log(JSON.stringify({snapshot:snapshotFile,factual_sources:records.length,
    raw_captures_retained_locally:true,full_pages_redistributed:false},null,2));
}

function collectMetadata(shiftDate, repos) {
  assertWindow(shiftDate);
  const records = repos.map(repo => {
    if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) throw new Error(`Invalid public repository name: ${repo}`);
    const metadata = api(`repos/${repo}`);
    if (metadata.private) throw new Error(`${repo}: private repositories are out of scope`);
    const releases = api(`repos/${repo}/releases?per_page=3`);
    return {url: metadata.html_url, collected_at_bjt: bjt(), full_name: metadata.full_name,
      description: metadata.description, created_at: metadata.created_at, pushed_at: metadata.pushed_at,
      stargazers_count: metadata.stargazers_count, archived: metadata.archived,
      default_branch: metadata.default_branch, license: metadata.license?.spdx_id || null,
      topics: metadata.topics, releases: releases.map(({tag_name, published_at, html_url, prerelease}) =>
        ({tag_name, published_at, html_url, prerelease}))};
  });
  const file = path.join(root, 'workshops', 'github-trending-radar', 'evidence', shiftDate,
    `metadata-${bjt().slice(11, 19).replace(/:/g, '')}.json`);
  fs.writeFileSync(file, JSON.stringify({provenance: 'measured', records}, null, 2) + '\n');
  console.log(JSON.stringify({file, records: records.map(({full_name, stargazers_count, created_at, license, releases}) =>
    ({full_name, stargazers_count, created_at, license, latest_release: releases[0] || null}))}, null, 2));
}

function observeNewRepositories(shiftDate) {
  assertWindow(shiftDate);
  const editorial=JSON.parse(fs.readFileSync(path.join(root,'workshops','github-trending-radar','nightly',shiftDate,'editorial.json'),'utf8'));
  const observations=editorial.new_repo_watch.map(repo=>{
    const metadata=api(`repos/${repo}`);
    if(metadata.private)throw new Error(`${repo}: private repository outside the observation scope`);
    if(!Number.isSafeInteger(metadata.stargazers_count)||metadata.stargazers_count<0)throw new Error(`${repo}: invalid observed star count`);
    return {repo:metadata.full_name,url:metadata.html_url,api_url:`https://api.github.com/repos/${repo}`,
      collected_at_bjt:bjt(),stars_total:metadata.stargazers_count,created_at:metadata.created_at,license:metadata.license?.spdx_id||null};
  });
  const file=path.join(root,'workshops','github-trending-radar','evidence',shiftDate,`new-observations-${bjt().slice(11,19).replace(/:/g,'')}.json`);
  fs.writeFileSync(file,JSON.stringify({shift_date:shiftDate,provenance:'measured',scope:'Same eight-repository discovery pool; observed interval is not exact 24h growth',observations},null,2)+'\n');
  console.log(JSON.stringify({file,observations},null,2));
}

async function collectPublicSources(shiftDate, repos) {
  assertWindow(shiftDate);
  const records = [];
  for (const repo of repos) {
    if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) throw new Error(`Invalid repository: ${repo}`);
    const metadata = api(`repos/${repo}`);
    if (metadata.private || metadata.visibility !== 'public') throw new Error(`${repo}: public sources only`);
    const commit = api(`repos/${repo}/commits/${encodeURIComponent(metadata.default_branch)}`);
    const readme = api(`repos/${repo}/readme?ref=${commit.sha}`);
    const bytes = Buffer.from(readme.content.replace(/\s/g, ''), 'base64');
    const record = {
      full_name: metadata.full_name, source_head: commit.sha, visibility: metadata.visibility,
      collected_at_bjt: bjt(), license: metadata.license?.spdx_id || null,
      readme: {path: readme.path, url: `https://github.com/${metadata.full_name}/blob/${commit.sha}/${readme.path}`,
        sha256: hash(bytes), bytes: bytes.length},
      upstream_capabilities: 'anonymized_reported', independently_reproduced: false
    };
    records.push(record);
    console.log(JSON.stringify(record));
    console.log(`--- ${metadata.full_name} README ---\n${bytes.toString('utf8')}\n--- END README ---`);
  }
  const dir = path.join(root, 'workshops', 'github-trending-radar', 'evidence', shiftDate);
  fs.mkdirSync(dir, {recursive: true});
  const file = path.join(dir, `public-sources-${bjt().slice(11, 19).replace(/:/g, '')}.json`);
  fs.writeFileSync(file, JSON.stringify({schema_version: 'public-source-pins/1', shift_date: shiftDate, records}, null, 2) + '\n');
  console.log(JSON.stringify({file, repositories: records.length}));
}

function collectReleaseNotes(shiftDate, identifiers) {
  assertWindow(shiftDate);
  const records = identifiers.map(identifier => {
    const match = identifier.match(/^([\w.-]+\/[\w.-]+)@([^@\s]+)$/);
    if (!match) throw new Error(`Expected owner/repo@tag: ${identifier}`);
    const [, repo, tag] = match;
    const metadata = api(`repos/${repo}`);
    if (metadata.private) throw new Error(`${repo}: public release sources only`);
    const release = api(`repos/${repo}/releases/tags/${encodeURIComponent(tag)}`);
    const body = release.body || '';
    return {repository: metadata.full_name, tag: release.tag_name, published_at: release.published_at,
      source_url: release.html_url, title: release.name, collected_at_bjt: bjt(),
      body_sha256: hash(body), body_bytes: Buffer.byteLength(body), provenance: 'anonymized_reported',
      independently_reproduced: false};
  });
  const file = path.join(root, 'workshops', 'github-trending-radar', 'evidence', shiftDate,
    `release-notes-${bjt().slice(11, 19).replace(/:/g, '')}.json`);
  fs.writeFileSync(file, JSON.stringify({shift_date: shiftDate, records}, null, 2) + '\n');
  console.log(JSON.stringify({file, records}, null, 2));
}

if (require.main === module) {
  if (process.argv[3] === '--trending-only') {
    collect(process.argv[2],false).catch(error=>{console.error(error);process.exitCode=1;});
  } else if (process.argv[3] === '--retain-facts') {
    retainFactualSnapshot(process.argv[2],process.argv[4],process.argv[5]);
  } else if (process.argv[3] === '--release-notes') {
    collectReleaseNotes(process.argv[2], process.argv.slice(4));
  } else if (process.argv[3] === '--sources') {
    collectPublicSources(process.argv[2], process.argv.slice(4)).catch(error => {console.error(error); process.exitCode = 1;});
  } else if (process.argv[3] === '--observe') {
    observeNewRepositories(process.argv[2]);
  } else if (process.argv[3] === '--metadata') {
    collectMetadata(process.argv[2], process.argv.slice(4));
  } else {
    collect(process.argv[2]).catch(error => {console.error(error); process.exitCode = 1;});
  }
}
module.exports = {parseTrending, hash, bjt};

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

async function collect(shiftDate) {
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
    const file = `trending-${language || 'all'}-${stamp}.html`;
    fs.writeFileSync(path.join(dir, file), text);
    snapshots.push({url, collected_at_bjt: bjt(), server_date: response.headers.get('date'),
      etag: response.headers.get('etag'), evidence_file: file, sha256: hash(text), rows});
  }
  const cutoff = new Date(new Date(shiftDate + 'T00:00:00Z').getTime() - 14 * 86400000)
    .toISOString().slice(0, 10);
  const queries = ['agent', 'rag', 'mcp', 'llm'].map(topic =>
    `is:public archived:false created:>=${cutoff} topic:${topic}`);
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
    collected_at_bjt: bjt(), provenance: 'measured', scope: 'GitHub daily Trending pages plus explicit public topic queries; not an exhaustive AI universe',
    snapshots, searches};
  const file = path.join(dir, `snapshot-${stamp}.json`);
  fs.writeFileSync(file, JSON.stringify(result, null, 2) + '\n');
  console.log(JSON.stringify({file, snapshots: snapshots.map(({url, collected_at_bjt, rows}) =>
    ({url, collected_at_bjt, count: rows.length})), searches: searches.map(({query, total_count}) =>
    ({query, total_count}))}, null, 2));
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

if (require.main === module) {
  if (process.argv[3] === '--observe') {
    observeNewRepositories(process.argv[2]);
  } else if (process.argv[3] === '--metadata') {
    collectMetadata(process.argv[2], process.argv.slice(4));
  } else {
    collect(process.argv[2]).catch(error => {console.error(error); process.exitCode = 1;});
  }
}
module.exports = {parseTrending, hash, bjt};

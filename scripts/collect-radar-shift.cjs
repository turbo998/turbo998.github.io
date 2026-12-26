const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const {hash, bjt, parseTrending} = require('./radar-shift-common.cjs');
const {observedMetric} = require('./build-radar-shift.cjs');
const base = path.resolve(__dirname, '..', 'workshops', 'github-trending-radar');
const api = endpoint => JSON.parse(execFileSync('gh', ['api', endpoint], {encoding: 'utf8', timeout: 90000, maxBuffer: 4 * 1024 * 1024}));
const write = (file, value) => {
  fs.mkdirSync(path.dirname(file), {recursive: true});
  const temporary = `${file}.${process.pid}.tmp`;
  fs.writeFileSync(temporary, JSON.stringify(value, null, 2) + '\n', {flag: 'wx'});
  fs.renameSync(temporary, file);
};

function assertWindow(shift) {
  const now = bjt(), start = Date.parse(shift + 'T23:00:00+08:00'), end = start + 7 * 3600000;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(shift) || Date.now() < start || Date.now() >= end) throw new Error(`Outside the permitted shift: ${now}`);
}

async function capture(shift, apiOnly = false, githubRoute = null) {
  assertWindow(shift);
  if (githubRoute) {
    if (githubRoute !== '20.6.7.17' || !api('meta').git.includes('20.6.7.16/28')) {
      throw new Error('Only the independently resolved and officially verified GitHub address is allowed');
    }
  }
  const dir = path.join(base, 'evidence', shift), stamp = bjt().slice(11, 19).replace(/:/g, '');
  const snapshots = [], searches = [];
  for (const language of apiOnly ? [] : ['', 'python', 'typescript']) {
    const url = `https://github.com/trending${language ? '/' + language : ''}?since=daily`;
    let text, serverDate = null;
    if (githubRoute) {
      text = execFileSync('curl', ['--fail', '--http1.1', '--resolve', `github.com:443:${githubRoute}`,
        '--connect-timeout', '10', '--max-time', '60', '--silent', '--show-error', url],
        {encoding: 'utf8', timeout: 65000, maxBuffer: 16 * 1024 * 1024});
    } else {
      const response = await fetch(url, {signal: AbortSignal.timeout(60000)});
      if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
      text = await response.text();
      serverDate = response.headers.get('date');
    }
    const rows = parseTrending(text);
    if (!rows.length) throw new Error(`${url}: no parseable Trending rows`);
    const collected = bjt(), file = `trending-${language || 'all'}-${stamp}.rows.json`;
    const facts = {schema_version: 'trending-facts/1', url, collected_at_bjt: collected,
      response_sha256: hash(text), rows};
    write(path.join(dir, file), facts);
    snapshots.push({url, collected_at_bjt: collected, server_date: serverDate,
      transport: githubRoute ? 'Bounded HTTP/1.1; official GitHub address; unchanged hostname/TLS; public pages without credentials' : 'Node HTTPS fetch',
      evidence_file: file, sha256: hash(JSON.stringify(facts, null, 2) + '\n'),
      response_sha256: hash(text), raw_response_retention: 'not redistributed; source digest and factual rows only', rows});
  }
  const cutoff = new Date(Date.parse(shift + 'T00:00:00+08:00') - 14 * 86400000).toISOString().slice(0, 10);
  for (const topic of ['agent', 'rag', 'mcp', 'llm']) {
    const query = `is:public archived:false created:>=${cutoff} topic:${topic}`;
    const endpoint = `search/repositories?q=${encodeURIComponent(query)}&sort=stars&order=desc&per_page=15`;
    const data = api(endpoint), collected = bjt(), file = `new-${topic}-${stamp}.json`;
    const items = data.items.map(item => ({full_name: item.full_name, description: item.description,
      created_at: item.created_at, pushed_at: item.pushed_at, stargazers_count: item.stargazers_count,
      license: item.license?.spdx_id || null, html_url: item.html_url}));
    const facts = {schema_version: 'public-discovery-facts/1', url: 'https://api.github.com/' + endpoint,
      query, collected_at_bjt: collected, total_count: data.total_count, incomplete_results: data.incomplete_results, items};
    write(path.join(dir, file), facts);
    searches.push({...facts, evidence_file: file, sha256: hash(JSON.stringify(facts, null, 2) + '\n')});
  }
  const result = {schema_version: 'nightly-radar-evidence/1', shift_date: shift, collected_at_bjt: bjt(),
    provenance: 'measured', scope: apiOnly ?
      'Public discovery queries only. Trending transport failed; daily badges and daily ranking remain unknown.' :
      'Captured daily Trending and explicit public topic searches; not exhaustive/global/quality rankings.',
    snapshots, searches};
  const file = `snapshot-${stamp}.json`;
  write(path.join(dir, file), result);
  console.log(JSON.stringify({file, snapshots: snapshots.map(x => ({url: x.url, at: x.collected_at_bjt,
    rows: x.rows})), searches: searches.map(x => ({query: x.query, items: x.items}))}, null, 2));
}

function metadata(shift, repos) {
  assertWindow(shift);
  const records = repos.map(repo => {
    if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) throw new Error('Invalid repository');
    const data = api(`repos/${repo}`);
    if (data.private || data.archived) throw new Error(`${repo}: active public source required`);
    const releases = api(`repos/${repo}/releases?per_page=3`);
    return {full_name: data.full_name, url: data.html_url, collected_at_bjt: bjt(),
      description: data.description, created_at: data.created_at, pushed_at: data.pushed_at,
      stargazers_count: data.stargazers_count, archived: data.archived, default_branch: data.default_branch,
      license: data.license?.spdx_id || null, releases: releases.map(({tag_name, published_at, html_url, prerelease}) =>
        ({tag_name, published_at, html_url, prerelease}))};
  });
  const file = `metadata-${bjt().slice(11, 19).replace(/:/g, '')}.json`;
  write(path.join(base, 'evidence', shift, file), {provenance: 'measured', records});
  console.log(JSON.stringify({file, records}, null, 2));
}

function sources(shift, repos) {
  assertWindow(shift);
  const records = repos.map(repo => {
    if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) throw new Error(`Invalid repository: ${repo}`);
    const metadata = api(`repos/${repo}`);
    if (metadata.private || metadata.visibility !== 'public') throw new Error('Public sources only');
    const head = api(`repos/${repo}/commits/${encodeURIComponent(metadata.default_branch)}`).sha;
    const readme = api(`repos/${repo}/readme?ref=${head}`), bytes = Buffer.from(readme.content.replace(/\s/g, ''), 'base64');
    const record = {repo, source_head: head, at_bjt: bjt(), license: metadata.license?.spdx_id || null,
      url: `https://github.com/${repo}/blob/${head}/${readme.path}`, readme_sha256: hash(bytes),
      provenance: 'anonymized_reported', independently_reproduced: false};
    console.log(JSON.stringify(record));
    console.log(bytes.toString('utf8').split('\n').filter(line => /^(#|[-*] \*\*)|pipeline|Human|License|license|CI|MCP|OpenUI Lang|tracing|authentication|data|retention/i.test(line)).slice(0, 80).join('\n'));
    return record;
  });
  write(path.join(base, 'evidence', shift, `reviewed-sources-${bjt().slice(11, 19).replace(/:/g, '')}-${hash(repos.join(',')).slice(0, 8)}.json`), {shift, records});
}

async function observe(shift, target, baselineOnly = false) {
  assertWindow(shift);
  if (target) {
    const when = Date.parse(target), closing = Date.parse(shift + 'T23:00:00+08:00') + 6.25 * 3600000;
    if (!Number.isFinite(when) || when < Date.now() || when > closing) throw new Error('Observation target must be a future timestamp no later than 05:15 BJT');
    console.log(JSON.stringify({phase: 'waiting-for-independent-observation-endpoint', target_bjt: target, started_at_bjt: bjt()}));
    await new Promise(resolve => setTimeout(resolve, when - Date.now()));
  }
  assertWindow(shift);
  const dir = path.join(base, 'nightly', shift);
  const poolFile = path.join(dir, 'watch-pool.json');
  const pool = fs.existsSync(poolFile) ? JSON.parse(fs.readFileSync(poolFile, 'utf8')) : null;
  const report = fs.existsSync(path.join(dir, 'report.json')) ? JSON.parse(fs.readFileSync(path.join(dir, 'report.json'), 'utf8')) : null;
  if (!pool && !report) throw new Error('An explicit observation pool or sealed report is required');
  const names = pool ? pool.repos : report.new_watch.map(x => x.repo);
  if (new Set(names).size !== names.length || names.some(repo => !/^[\w.-]+\/[\w.-]+$/.test(repo))) throw new Error('Invalid observation pool');
  const baselineName = fs.existsSync(poolFile) ? 'rest-baseline-five.json' : 'rest-baseline.json';
  const baselineFile = path.join(dir, baselineName);
  if (baselineOnly && fs.existsSync(baselineFile)) throw new Error('Do not overwrite an immutable cohort baseline');
  if (!baselineOnly && !fs.existsSync(baselineFile) && baselineName !== 'rest-baseline.json') {
    throw new Error('Capture the new cohort baseline before computing its velocity');
  }
  if (!baselineOnly && !fs.existsSync(baselineFile)) {
    const evidenceDir = path.join(base, 'evidence', shift);
    const samples = fs.readdirSync(evidenceDir).filter(name => /^window-\d+\.json$/.test(name)).map(name => {
      const bytes = fs.readFileSync(path.join(evidenceDir, name)), data = JSON.parse(bytes);
      return {name, sha256: hash(bytes), observations: data.observations};
    }).filter(sample => sample.observations?.length === report.new_watch.length)
      .sort((a, b) => Date.parse(a.observations[0].at) - Date.parse(b.observations[0].at));
    if (!samples.length) throw new Error('Capture an initial same-endpoint REST baseline before computing velocity');
    const first = samples[0];
    for (const item of first.observations) {
      assertRestEndpoint(item);
    }
    write(baselineFile, {schema: 'repository-rest-baseline/1', shift_date: shift, observations: first.observations,
      source_file: `../../evidence/${shift}/${first.name}`, source_sha256: first.sha256,
      scope: 'Repository REST totals only. Search-index discovery counts are not a comparable velocity baseline.'});
  }
  const baseline = baselineOnly ? null : JSON.parse(fs.readFileSync(baselineFile, 'utf8'));
  if (baseline && (baseline.observations.length !== names.length ||
      baseline.observations.some(item => !names.includes(item.repo)))) {
    throw new Error('REST baseline must use exactly the same discovery pool');
  }
  const observations = [];
  for (const repo of names) {
    const sourceUrl = `https://api.github.com/repos/${repo}`;
    const response = await fetch(sourceUrl, {headers: {'Accept': 'application/vnd.github+json'}, signal: AbortSignal.timeout(60000)});
    if (!response.ok) throw new Error(`Public REST observation ${sourceUrl}: HTTP ${response.status}`);
    const metadata = await response.json();
    if (metadata.private || metadata.archived || metadata.full_name.toLowerCase() !== repo.toLowerCase()) throw new Error('Repository identity, activity or visibility changed');
    const at = bjt(), days = (Date.parse(at) - Date.parse(metadata.created_at)) / 86400000;
    if (!(days > 0 && (pool?.cohort_kind === 'established-enterprise-projects' || days <= 14))) {
      throw new Error('New-repository observation pool requires age within 14 days; established projects must be explicitly labelled');
    }
    observations.push({repo, stars: metadata.stargazers_count, at, source_url: sourceUrl, created_at: metadata.created_at,
      server_date: response.headers.get('date'), transport: 'public REST via fetch; no credentials'});
  }
  if (baselineOnly) {
    const file = `baseline-five-${bjt().slice(11, 19).replace(/:/g, '')}.json`;
    const data = {schema: 'repository-rest-baseline/1', shift_date: shift, observations,
      cohort_kind: pool?.cohort_kind || 'new-repositories',
      scope: 'Explicit common cohort; no velocity exists until a second same-endpoint observation.'};
    write(path.join(base, 'evidence', shift, file), data);
    write(baselineFile, {...data, source_file: `../../evidence/${shift}/${file}`, source_sha256: hash(JSON.stringify(data, null, 2) + '\n')});
    console.log(JSON.stringify({file, baseline: baselineName, observations, velocity: 'not_measured'}, null, 2));
    return;
  }
  const rows = observations.map(end => ({...observedMetric(baseline.observations.find(x => x.repo === end.repo), end), source_url: end.source_url}))
    .sort((a, b) => b.observed_stars_per_hour - a.observed_stars_per_hour || a.repo.localeCompare(b.repo));
  const file = `window-${bjt().slice(11, 19).replace(/:/g, '')}.json`, result = {schema: 'observed-radar-window/1', shift_date: shift,
    provenance: 'measured', source_baseline: `${baselineName}/observations`,
    baseline_sha256: hash(fs.readFileSync(baselineFile)), velocity_ranking_eligible: true, observations, rows,
    cohort_kind: pool?.cohort_kind || 'new-repositories',
    scope: `Same ${names.length} selected ${pool?.cohort_kind === 'established-enterprise-projects' ? 'established enterprise projects' : 'new repositories'}; same REST endpoints and exact per-row hours. Not 24h growth, global ranking or a forecast.`};
  write(path.join(base, 'evidence', shift, file), result);
  write(path.join(dir, 'observed-velocity.json'), {...result, observation_file: `../../evidence/${shift}/${file}`,
    observation_sha256: hash(JSON.stringify(result, null, 2) + '\n')});
  console.log(JSON.stringify({file, rows}, null, 2));
}

function assertRestEndpoint(item) {
  if (item.source_url !== `https://api.github.com/repos/${item.repo}`) throw new Error('Velocity baseline must use the same repository REST endpoint');
}

async function main() {
  const [shift, action, ...args] = process.argv.slice(2);
  if (action === '--capture') await capture(shift, args[0] === '--api-only', args[0] === '--github-route' ? args[1] : null);
  else if (action === '--metadata') metadata(shift, args);
  else if (action === '--sources') sources(shift, args);
  else if (action === '--observe') await observe(shift, args[0]);
  else if (action === '--baseline') await observe(shift, args[0], true);
  else throw new Error('Use YYYY-MM-DD --sources owner/repo... or --observe|--baseline [future-BJT-timestamp]');
}
if (require.main === module) main().catch(error => {console.error(error); process.exitCode = 1;});
module.exports = {assertWindow, capture, metadata};

const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {performance} = require('node:perf_hooks');
const os = require('node:os');
const {hash, bjt} = require('./collect-nightly-radar.cjs');

const root = path.resolve(__dirname, '..');
const esc = value => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const money = value => '$' + value.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
const pct = value => value === null ? 'not_measured' : value.toFixed(2) + '%';
const median = values => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];
const write = (file, text) => {fs.mkdirSync(path.dirname(file), {recursive: true}); fs.writeFileSync(file, text);};
const gateNames = ['approved_claims', 'asset_rights', 'export_reviewed'];

function evaluateArtifact(item, names = gateNames) {
  if (!item || typeof item.id !== 'string' || !item.id) throw new Error('Artifact id is required');
  for (const name of gateNames) {
    if (typeof item[name] !== 'boolean') throw new Error(`${item.id}: boolean ${name} is required`);
  }
  assert.deepEqual([...names].sort(), [...gateNames].sort(), 'The three required gates cannot be removed');
  const checks = names.map(name => ({gate: name, passed: item[name]}));
  return {id: item.id, checks, passed: checks.filter(check => check.passed).length,
    total: checks.length, approved: checks.every(check => check.passed), model_confidence: null};
}

function tcoTotal(model, input) {
  return model.monthly_films * input.hours_per_film * model.labor_usd_per_hour +
    input.operations_hours_per_month * model.labor_usd_per_hour +
    input.infra_usd + input.model_usd + input.media_usd + input.license_usd +
    input.setup_hours * model.labor_usd_per_hour / model.setup_amortization_months;
}

function makeReport(snapshot, editorial, metadata = []) {
  const rows = editorial.candidates.map(candidate => {
    const source = snapshot.snapshots.find(page => page.rows.some(row => row.full_name === candidate.repo));
    assert.ok(source, `${candidate.repo}: no Trending evidence`);
    const row = source.rows.find(row => row.full_name === candidate.repo);
    const baseline = row.stars_displayed !== null && row.stars_today_displayed !== null
      ? row.stars_displayed - row.stars_today_displayed : null;
    if (baseline !== null && baseline <= 0) throw new Error(`${candidate.repo}: invalid day-badge denominator`);
    return {...candidate, ...row, source_url: source.url, collected_at_bjt: source.collected_at_bjt,
      evidence_file: source.evidence_file, evidence_sha256: source.sha256,
      day_badge_normalization_denominator: baseline,
      day_badge_normalized_pct: baseline === null ? null : row.stars_today_displayed / baseline * 100,
      growth_24h_pct: null, growth_24h_reason: 'No exact t-24h snapshot; the GitHub stars-today window is not a timestamped 24h series',
      license: metadata.find(item => item.full_name === candidate.repo)?.license || null};
  }).sort((a, b) => (b.stars_today_displayed ?? -1) - (a.stars_today_displayed ?? -1) || a.repo.localeCompare(b.repo));
  assert.equal(new Set(rows.map(row => row.repo)).size, rows.length);
  const rising = rows.filter(row => row.stars_today_displayed !== null).slice(0, 8);
  const newWatch = editorial.new_repo_watch.map(repo => {
    const source = snapshot.searches.find(query => query.items.some(item => item.full_name === repo));
    assert.ok(source, `${repo}: new-repository source missing`);
    const item = source.items.find(entry => entry.full_name === repo);
    const days = (Date.parse(source.collected_at_bjt) - Date.parse(item.created_at)) / 86400000;
    assert.ok(days > 0 && days <= 14, `${repo}: not created within the preceding 14 days`);
    return {...item, source_url: source.url, collected_at_bjt: source.collected_at_bjt,
      age_days: days, lifetime_average_stars_per_day: item.stargazers_count / days,
      stars_today: null, growth_24h_pct: null, recent_slope: null,
      reason: 'Lifetime stars / exact age is a discovery proxy, not a daily or recent growth slope'};
  }).sort((a, b) => b.lifetime_average_stars_per_day - a.lifetime_average_stars_per_day);
  const tco = editorial.round_1.tco;
  const totals = tco.paths.map(input => ({...input, monthly_total_usd: tcoTotal(tco, input)}));
  const manual = totals.find(item => item.id === 'manual').monthly_total_usd;
  return {schema_version: 'nightly-radar/1', shift_date: editorial.shift_date, round: 1,
    sealed_at_bjt: bjt(), scope_en: editorial.scope_en, scope_zh: editorial.scope_zh,
    source_snapshot: path.basename(editorial.snapshot), source_snapshot_sha256: hash(JSON.stringify(snapshot)),
    source_snapshot_hash_basis: 'JSON.stringify of the parsed snapshot; raw per-source bytes have separate SHA-256 fields',
    provenance: {trending: 'measured', upstream_capabilities: 'anonymized_reported',
      tco: 'synthetic', approval_fixtures: 'synthetic', approval_demo_latency: 'measured'},
    independently_reproduced: false, topic: editorial.round_1.repo,
    sources: editorial.round_1.sources, top15: rows, fastest_rising_day_badge: rising,
    new_repository_discovery_proxy: newWatch, p0_actions: editorial.p0_actions,
    tco: {...tco, paths: totals, cinetic_vs_manual_delta_usd: manual - totals[1].monthly_total_usd,
      cinetic_vs_manual_saving_pct: (manual - totals[1].monthly_total_usd) / manual * 100}};
}

function benchmarkApproval() {
  const fixtures = [
    {id: 'approved-feature', approved_claims: true, asset_rights: true, export_reviewed: true},
    {id: 'unlicensed-audio', approved_claims: true, asset_rights: false, export_reviewed: true},
    {id: 'unsupported-claim', approved_claims: false, asset_rights: true, export_reviewed: false}
  ];
  const results = fixtures.map(item => evaluateArtifact(item));
  const reversed = fixtures.map(item => evaluateArtifact(item, [...gateNames].reverse()));
  const timings = [];
  for (const load of [1, 3, 6, 10]) {
    const batch = Array.from({length: load}, (_, index) => fixtures[index % fixtures.length]);
    const batched = [], separate = [];
    for (let repeat = 0; repeat < 7; repeat++) {
      let start = performance.now();
      const grouped = JSON.parse(execFileSync(process.execPath, [__filename, '--gate'], {input: JSON.stringify(batch), encoding: 'utf8'}));
      batched.push(performance.now() - start);
      start = performance.now();
      const oneByOne = batch.map(item => JSON.parse(execFileSync(process.execPath, [__filename, '--gate'],
        {input: JSON.stringify([item]), encoding: 'utf8'}))[0]);
      separate.push(performance.now() - start);
      assert.deepEqual(grouped, oneByOne);
    }
    timings.push({load, repeats: 7, primary_raw_ms: batched, baseline_raw_ms: separate,
      primary_median_ms: median(batched), baseline_median_ms: median(separate)});
  }
  return {fixture_provenance: 'synthetic', timing_provenance: 'measured',
    scope: 'Local deterministic approval demonstration only; no Cinetic, model, video renderer or production service executed',
    environment: {node: process.version, platform: os.platform(), architecture: os.arch(),
      cpu_model: os.cpus()[0].model, logical_cores: os.cpus().length},
    fixtures, results, reversed, latency: timings,
    model_confidence: null, model_quality: null, video_render_latency_ms: null};
}

function table(headers, rows) {
  return '<div class="table-scroll"><table><thead><tr>' + headers.map(header => `<th>${esc(header)}</th>`).join('') +
    '</tr></thead><tbody>' + rows.map(row => '<tr>' + row.map(cell => `<td>${cell}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>';
}

function observedVelocityMarkup(data,en) {
  if(!data)return '';
  const stem=data.render_stem||'observed-velocity';
  assert.match(stem,/^observed-velocity(?:-closing)?$/);
  return `<section id="observed-velocity"><h2>${en?'New-repository velocity in the observed window':'新仓观测窗口飙升榜'}</h2>${table(['#','Repository',en?'Observed net stars':'观测净增Star',en?'Window/h':'窗口/小时',en?'Observed stars/h':'观测Star/小时','24h'],data.rows.map((row,index)=>[
    `#B${index+1}`,esc(row.repo),row.observed_net_delta,row.interval_hours.toFixed(4),row.observed_stars_per_hour.toFixed(2),'not_measured'
  ]))}<p>${en?'Two timestamped REST totals from the same eight-repository pool. Windows differ; this is not daily growth, a global ranking, a forecast or an audit of individual star events. Zero is an observed zero delta, not missing data.':'同一八仓库池的两次带时间REST总Star观察。窗口不完全相同；不是全天增长、全球排名、预测或逐个Star事件审计。零值表示观测净增为零，不是缺失值。'}</p><a href="${stem}.json">${en?'Exact timestamps and denominators':'精确时间与分母'}</a> · <a href="${stem}.svg">SVG</a></section>`;
}

function observedVelocitySvg(data) {
  const max=Math.max(...data.rows.map(row=>row.observed_stars_per_hour));
  assert.ok(max>0,'At least one positive measured rate is needed for the chart');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1160" viewBox="0 0 1600 1160" role="img" aria-labelledby="title desc"><title id="title">New-repository velocity within the observed night window</title><desc id="desc">Eight selected repositories, measured REST star-total differences divided by each exact observed interval. Not 24-hour growth or a global ranking.</desc><rect width="1600" height="1160" fill="#f8fafc"/><g font-family="Segoe UI,Arial,sans-serif" fill="#0f172a"><text x="70" y="85" font-size="40" font-weight="700">New-repository velocity within the observed window</text><text x="70" y="134" font-size="22" fill="#475569">2026-12-20 night shift · same eight-repository pool · exact per-row timestamps in ${esc(data.render_stem||'observed-velocity')}.json</text>${data.rows.map((row,index)=>{
    const width=row.observed_stars_per_hour>0?row.observed_stars_per_hour/max*510:0;
    return `<text x="70" y="${219+index*91}" font-size="24" font-weight="700">#B${index+1}</text><text x="165" y="${219+index*91}" font-size="24">${esc(row.repo)}</text>${row.observed_stars_per_hour>0?`<rect x="790" y="${196+index*91}" width="${width}" height="31" rx="4" fill="#3b82f6"/>`:''}<text x="1320" y="${220+index*91}" font-size="25" font-weight="700">${row.observed_stars_per_hour.toFixed(2)}/h</text><text x="165" y="${252+index*91}" font-size="19" fill="#475569">Observed delta ${row.observed_net_delta} / ${row.interval_hours.toFixed(4)} hours · exact 24h growth: not_measured</text>`;
  }).join('')}<rect x="70" y="975" width="1460" height="117" rx="15" fill="#0f172a"/><text x="97" y="1019" font-size="23" fill="#f8fafc">Scope: REST observations, not individual star-event auditing. Different intervals are explicit.</text><text x="97" y="1060" font-size="21" fill="#cbd5e1">No daily extrapolation, artificial minimum bars, missing-value zeros or product-readiness claims.</text></g></svg>`;
}

const theme = `
:root{color-scheme:light;--cp-bg:#f7f4ef;--cp-bg-elevated:#fcfbf8;--cp-surface:#ffffff;--cp-surface-soft:#f5f5f5;--cp-border:#dedede;--cp-border-strong:#919191;--cp-text:#242424;--cp-text-muted:#5c5c5c;--cp-text-soft:#6f6f6f;--cp-accent:#b11f4b;--cp-accent-hover:#9a1a41;--cp-accent-soft:rgba(177,31,75,.08);--cp-accent-fg:#ffffff;--cp-success:#16a34a;--cp-danger:#dc2626;--cp-warning:#f59e0b;--cp-link:#0078d4;--cp-shadow:0 18px 48px rgba(0,0,0,.12);--cp-overlay:rgba(255,255,255,.8);--cp-panel:rgba(255,255,255,.86);--cp-panel-strong:rgba(255,255,255,.96);--cp-sheen:rgba(255,255,255,.55);--cp-highlight:rgba(177,31,75,.12)}
html[data-theme="dark"]{color-scheme:dark;--cp-bg:#3d3b3a;--cp-bg-elevated:#343231;--cp-surface:#292929;--cp-surface-soft:#2e2e2e;--cp-border:#474747;--cp-border-strong:#5f5f5f;--cp-text:#dedede;--cp-text-muted:#919191;--cp-text-soft:#b0b0b0;--cp-accent:#fd8ea1;--cp-accent-hover:#fb7b91;--cp-accent-soft:rgba(253,142,161,.14);--cp-accent-fg:#1a1a1a;--cp-success:#4ade80;--cp-danger:#f87171;--cp-warning:#fbbf24;--cp-link:#4da6ff;--cp-shadow:0 18px 48px rgba(0,0,0,.32);--cp-overlay:rgba(41,41,41,.88);--cp-panel:rgba(41,41,41,.72);--cp-panel-strong:rgba(41,41,41,.96);--cp-sheen:rgba(255,255,255,.04);--cp-highlight:rgba(253,142,161,.12)}
*{box-sizing:border-box}body{margin:0;background:var(--cp-bg);color:var(--cp-text);font-family:"Segoe UI",Aptos,Calibri,-apple-system,BlinkMacSystemFont,sans-serif;line-height:1.6}main{max-width:1280px;margin:auto;padding:28px;overflow-wrap:anywhere}a{color:var(--cp-link)}nav{display:flex;flex-wrap:wrap;gap:16px}h1{font-size:clamp(28px,4vw,46px);line-height:1.15}h2{margin-top:36px}section,.notice{background:var(--cp-surface);border:1px solid var(--cp-border);border-radius:16px;padding:24px;margin:20px 0}.notice{border-left:5px solid var(--cp-accent)}.muted{color:var(--cp-text-soft)}code,pre{font-family:Consolas,"Courier New",monospace}.table-scroll{overflow-x:auto;max-width:100%}table{width:100%;border-collapse:collapse;font-size:14px}td,th{padding:12px 10px;text-align:left;border-bottom:1px solid var(--cp-border);vertical-align:top}th{color:var(--cp-text-soft)}.tag{color:var(--cp-accent);font-weight:700}input,button{font:inherit;padding:10px 14px;border:1px solid var(--cp-border-strong);border-radius:10px;background:var(--cp-surface);color:var(--cp-text)}input{width:min(100%,520px)}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}.grid>div{background:var(--cp-surface-soft);padding:18px;border-radius:10px;min-width:0}svg{width:100%;height:auto}summary{cursor:pointer;font-weight:700}a:focus-visible,input:focus-visible,summary:focus-visible{outline:3px solid var(--cp-accent);outline-offset:3px}@media(max-width:700px){main{padding:16px}section,.notice{padding:16px}.grid{grid-template-columns:minmax(0,1fr)}td,th{min-width:130px}}
`;

function independentTopicLinks(prefix,en,shiftDate) {
  const labels={anarlog:'Anarlog',gateway:en?'AI gateway selection':'AI网关选型',skills:en?'Skills and enterprise tools':'Skills与企业工具'};
  return Object.keys(labels).filter(topic=>fs.existsSync(path.join(root,'workshops','github-trending-radar','nightly',shiftDate,topic,'report.json')))
    .map(topic=>`<a href="${prefix}${topic}/workbench${en?'.en':''}.html">${labels[topic]}</a>`).join(' · ');
}

function workbench(report, architecture, en,observed=null) {
  const lang = en ? 'en' : 'zh-CN', suffix = en ? '.en' : '';
  const term = (zh, eng) => en ? eng : zh;
  const rows = report.top15.map((row, index) => [
    `#${index + 1}`, `<a href="https://github.com/${esc(row.repo)}">${esc(row.repo)}</a>`,
    `+${row.stars_today_displayed}`, esc(en ? row.business_en : row.business_zh),
    esc(en ? row.attention_en : row.attention_zh), esc(en ? row.selection_en : row.selection_zh)
  ]);
  const velocity = report.fastest_rising_day_badge.map((row, index) => [
    `#V${index + 1}`, esc(row.repo), `+${row.stars_today_displayed}<br>24h: not_measured`,
    `${pct(row.day_badge_normalized_pct)}<br>${row.stars_today_displayed}/${row.day_badge_normalization_denominator}`,
    esc(en ? row.business_en : row.business_zh), esc(en ? row.selection_en : row.selection_zh)
  ]);
  const discovered = report.new_repository_discovery_proxy.map((row, index) => [
    `#B${index + 1}`, `<a href="${esc(row.html_url)}">${esc(row.full_name)}</a>`, row.stargazers_count,
    row.age_days.toFixed(3), row.lifetime_average_stars_per_day.toFixed(2), '24h / recent slope: not_measured'
  ]);
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data:">
<script>(()=>{const param=new URLSearchParams(window.location.search).get("scoutTheme");const theme=param||(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.setAttribute("data-theme",theme);})();</script>
<title>${term('企业AI应用与选型夜间工作台','Enterprise AI application and selection workbench')} · ${report.shift_date}</title><style>${theme}</style></head><body><main>
<nav><a href="../../../../${en ? '' : 'zh-'}github-radar.html">Radar</a><a href="workbench${en ? '' : '.en'}.html">${en ? '中文' : 'English'}</a><a href="cinetic-enterprise-content-selection-faq${suffix}.md">FAQ</a><a href="cards${suffix}.html">7-Card</a><a href="report.json">${term('封存数据','Sealed data')}</a></nav>
<p>${independentTopicLinks('',en,report.shift_date)}</p>
<p class="tag">2026-12-20 NIGHT SHIFT · ROUND 1 · LOCAL RESEARCH</p><h1>${term('企业应用先行；热度不等于投产条件','Enterprise applications first. Popularity is not production readiness.')}</h1>
<div class="notice"><strong>${term('真实24h增长率：缺失。','True 24-hour growth: missing.')}</strong> ${term('今日增量是GitHub徽标；代理归一化不能冒充滚动24h增长。所有TCO是合成情景，未运行Cinetic或模型。','Daily deltas are GitHub badges; normalized proxies are not rolling 24h growth. All TCO is synthetic. No Cinetic or model was executed.')}</div>
<div class="grid"><div><strong>15</strong><br>${term('企业相关Trending候选','Enterprise-related Trending candidates')}</div><div><strong>8</strong><br>${term('日徽标飙升项；非全网榜单','Day-badge rising entries; not a global ranking')}</div><div><strong>${report.sealed_at_bjt}</strong><br>${term('封存时间，不是全部源采集时间','Seal time, not every source acquisition time')}</div></div>
<section id="fastest-rising"><h2>${term('🚀 当日热度提升最快榜单','Fastest-rising day-badge leaderboard')}</h2>${table(['Rank','Repository',term('今日新增 / 24h率','Today / 24h growth'),term('徽标代理 / 分母','Badge proxy / denominator'),term('业务定位','Application'),term('选型建议','Selection')],velocity)}<p class="muted">${term('公式：今日徽标/(同页总Star−今日徽标)。分母是推算值，不是t−24h实测。排序仅限这15个已筛选候选。','Formula: daily badge/(same-page total stars−daily badge). The denominator is inferred, not measured at t−24h. Ordering is limited to these 15 selected candidates.')}</p></section>
${observedVelocityMarkup(observed,en)}
<section><h2>${term('Top 15：应用、集成与选择','Top 15: applications, integration and selection')}</h2><p>${esc(en ? report.scope_en : report.scope_zh)}</p><label for="repo-filter">${term('按项目、场景或选型搜索','Search repository, use case or selection')}</label><br><input id="repo-filter" type="search" placeholder="${term('例如：知识、网关、content','For example: knowledge, gateway, content')}"><div id="candidate-table">${table(['#','Repository','+Stars today',term('业务定位','Use case'),term('架构师关注点','Architect concern'),term('怎么选','Selection')],rows)}</div></section>
<section><h2>${term('新仓发现代理：不是近期增长斜率','New-repository discovery proxy, not recent velocity')}</h2>${table(['#','Repository','Stars',term('精确年龄/天','Exact age/days'),term('生涯均值Star/天','Lifetime stars/day'),'Missing'],discovered)}<p>${term('仅列采集时前14天内新建、已筛选的公开仓库；不把软件名相似的来源不明镜像当可信项目。','Only selected public repositories created within the preceding 14 days are included; similarly named, unverified software mirrors are excluded.')}</p></section>
<section><h2>${term('🚨 架构师P0行动','Architect P0 actions')}</h2>${report.p0_actions.map(item=>`<p><strong>${item.id}</strong> ${esc(en ? item.en : item.zh)}</p>`).join('')}</section>
<section><h2>${term('首轮：可编辑企业内容生产参考架构','Round 1: editable enterprise-content reference architecture')}</h2>${architecture}<p>${term('图为建议集成架构，不是上游内置部署；官方图标原样嵌入，普通矩形是企业自有逻辑。','Proposed integration, not an upstream built-in deployment. Official icons are embedded unchanged; plain rectangles represent enterprise logic.')}</p></section>
<section><h2>${term('TCO情景：假设先行，不能当实测','TCO scenario: assumptions, not measurements')}</h2>${table(['Path',term('小时/片','Hours/film'),term('运维小时/月','Operations h/month'),term('月总额','Monthly total')],report.tco.paths.map(item=>[esc(item.id),item.hours_per_film,item.operations_hours_per_month,money(item.monthly_total_usd)]))}<p>${term('synthetic：20片/月，$60/小时，建设摊销3个月。托管订阅是占位假设；税、法务、返工和质量差异未包括。','synthetic: 20 films/month, $60/hour, setup amortized over three months. The managed subscription is a placeholder; tax, legal review, reshoots and quality differences are excluded.')}</p></section>
<section><h2>${term('来源与缺失门禁','Sources and missing-evidence gates')}</h2>${report.sources.map(source=>`<p><a href="${esc(source.url)}">${esc(source.url)}</a><br>${esc(source.fact)}</p>`).join('')}<p>${term('采集快照与逐项采集时间见report.json及evidence；24h分母、真实ROI、模型置信度、实际视频延迟全部缺失。','See report.json and evidence for per-source times. Exact 24h baselines, actual ROI, model confidence and video latency are missing.')}</p></section>
</main><script>document.getElementById('repo-filter').addEventListener('input',event=>{const term=event.target.value.toLocaleLowerCase();for(const row of document.querySelectorAll('#candidate-table tbody tr'))row.hidden=!row.textContent.toLocaleLowerCase().includes(term);});</script></body></html>\n`;
}

function architectureSvg() {
  const icons = {
    gateway: '10042-icon-service-API-Management-Services.svg',
    worker: '10031-icon-service-Batch-Accounts.svg',
    storage: '10086-icon-service-Storage-Accounts.svg',
    monitor: '00012-icon-service-Application-Insights.svg'
  };
  const icon = (name, x, y) => `<image x="${x}" y="${y}" width="54" height="54" href="data:image/svg+xml;base64,${fs.readFileSync(path.join(root,'assets','vendor','azure-v25',icons[name])).toString('base64')}"/>`;
  const box = (x,y,w,title,subtitle,name) => `<rect x="${x}" y="${y}" width="${w}" height="122" rx="14" fill="#fff" stroke="#cbd5e1"/>${name?icon(name,x+18,y+22):''}<text x="${x+(name?88:24)}" y="${y+45}" font-size="23" font-weight="700">${esc(title)}</text><text x="${x+24}" y="${y+92}" font-size="18" fill="#475569">${esc(subtitle)}</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="960" viewBox="0 0 1600 960" role="img" aria-labelledby="title desc"><title id="title">Enterprise content production: isolated rendering and human release</title><desc id="desc">Suggested Cinetic integration. Azure icons are official unmodified V25 assets. The orchestration, agent and approval logic are enterprise-owned.</desc><defs><marker id="arrow" markerWidth="12" markerHeight="12" refX="10" refY="5" orient="auto"><path d="M0 0L10 5L0 10" fill="#3b82f6"/></marker></defs><rect width="1600" height="960" fill="#f8fafc"/><g font-family="Segoe UI,Arial,sans-serif" fill="#0f172a"><text x="60" y="76" font-size="38" font-weight="700">Editable content does not remove enterprise release controls</text><text x="60" y="115" font-size="22" fill="#475569">Cinetic v3 · Proposed reference architecture · 2026-12-20 · No upstream deployment claimed</text><rect x="44" y="160" width="1512" height="248" rx="18" fill="#eef2ff"/><text x="68" y="195" font-size="21" font-weight="700">CONTROL PLANE — identity, budgets, state, version-bound approvals</text>${box(70,230,310,'Content workbench','Approved brief + asset references')}${box(420,230,340,'API Management','Authentication, quotas, policy','gateway')}${box(810,230,340,'Job orchestration','Version + retry + budget ledger')}${box(1190,230,310,'Human approval','Claims + rights + export review')}<rect x="44" y="455" width="1512" height="258" rx="18" fill="#f1f5f9"/><text x="68" y="490" font-size="21" font-weight="700">DATA PLANE — authorized inputs, isolated generation, no CMS credentials in workers</text>${box(70,528,310,'Coding agent','Pinned Cinetic + restricted workspace')}${box(420,528,340,'Azure Batch','Queued render jobs; bounded retries','worker')}${box(810,528,340,'Azure Storage','Source, film, captions, rights manifest','storage')}${box(1190,528,310,'CMS publisher','Idempotent; approved digest only')}<g stroke="#3b82f6" stroke-width="3" fill="none" marker-end="url(#arrow)"><path d="M380 291H415"/><path d="M760 291H805"/><path d="M1150 291H1185"/><path d="M980 352V425H225V523"/><path d="M380 589H415"/><path d="M760 589H805"/><path d="M1150 589H1185"/><path d="M1345 352V523"/></g>${icon('monitor',74,756)}<text x="150" y="785" font-size="24" font-weight="700">Application Insights / enterprise telemetry</text><text x="150" y="822" font-size="21" fill="#475569">Record costs, failed jobs, revisions, reviewer identity and artifact digest. Do not log secrets.</text><text x="70" y="893" font-size="20" fill="#475569">MIT covers the skill package only. Fonts, recordings, brand assets and renderer licenses require independent review.</text><text x="70" y="928" font-size="18" fill="#64748b">Official icons: Microsoft Azure V25 · Standard boxes: enterprise logic · Upstream capabilities: reported, not reproduced</text></g></svg>`;
}

function renderCards(report, en) {
  const t = (zh, english) => en ? english : zh;
  const evaluation = report.approval_demo;
  const decisions = evaluation.results;
  const autoCount = decisions.filter(result=>result.approved).length;
  const conditionPass = decisions.reduce((sum,result)=>sum+result.passed,0);
  const conditionTotal = decisions.reduce((sum,result)=>sum+result.total,0);
  const callout = text => `<div class="callout">${text}</div>`;
  const decision = result => `<div class="decision"><span class="pill">${result.approved?'Act automatically':'Send to a human'}</span><strong>${esc(result.id)}</strong> <code>choice</code><p>${result.passed}/${result.total} ${t('确定性条件满足；不是模型概率','deterministic conditions satisfied; not model probability')}</p><p>${result.checks.map(check=>`${check.passed?'✓':'✕'} ${esc(check.gate)}`).join(' · ')}</p><small>confidence: not_measured</small></div>`;
  const maxLatency = Math.max(...evaluation.latency.flatMap(item=>[item.primary_median_ms,item.baseline_median_ms]));
  const latency = evaluation.latency.map(item=>`<div class="latency"><strong>${item.load} ${t('任务','jobs')}</strong><div>Batch <span class="bar primary" style="width:${item.primary_median_ms/maxLatency*420}px"></span> <b>${item.primary_median_ms.toFixed(2)} ms</b></div><div>Separate <span class="bar baseline" style="width:${item.baseline_median_ms/maxLatency*420}px"></span> <b>${item.baseline_median_ms.toFixed(2)} ms</b></div></div>`).join('');
  const cards = [
    {eye:'HANDS-ON · ENTERPRISE CONTENT',title:t('可编辑影片仍需三个发布门禁','Editable films still need three release gates'),body:`<div class="workbench"><div><h3>${t('场景','Scenarios')}</h3><p>Feature film</p><p>Unlicensed audio</p><p>Unsupported claim</p><p>All 3 gates → Auto<br>Any miss → Human</p></div><div><h3>${t('结构化输入','Structured input')}</h3><pre>{"approved_claims": true,\n "asset_rights": true,\n "export_reviewed": true}</pre></div><div><h3>${t('演示输出','Demo output')}</h3><p>${autoCount}/${decisions.length} Auto</p><p>${decisions.length-autoCount}/${decisions.length} Human</p><p>Model tokens: not_measured</p><p>Model latency: not_measured</p></div></div>${callout(t('Cinetic v3能力来自上游文档，未复现。合成审批样本与TCO；只有本机Node演示计时为measured。','Cinetic v3 capabilities are reported, not reproduced. Approval fixtures and TCO are synthetic; only local Node-demo timing is measured.'))}${callout(esc(evaluation.environment.cpu_model)+' · '+esc(evaluation.environment.node)+' · Windows · No model/API charges')}`},
    {eye:'SCENARIO: RELEASE REVIEW',title:t('3个样本：1个放行，2个退回','Three fixtures: one clears, two return'),body:`<blockquote>${t('“为已批准功能制作可编辑影片，交付字幕、素材授权与导出审核。”这是合成测试brief，不是客户任务。','“Produce an editable film for an approved feature, with captions, rights and export review.” This is a synthetic brief, not a customer task.')}</blockquote>${decisions.map(decision).join('')}${callout(t('不画模型概率条：模型没有运行。3/3是确定性条件计数，不是置信度或真实业务成功率。','No model probability bars: no model ran. A 3/3 count is deterministic gate coverage, not confidence or business success.'))}`},
    {eye:'WHAT I TESTED',title:t(`${conditionTotal}个条件中${conditionPass}个通过；${decisions.length-autoCount}个样本被拦截`,`${conditionPass} of ${conditionTotal} conditions pass; ${decisions.length-autoCount} fixtures are held`),body:table(['SCENARIO','QUESTION/TASK','MODEL ANSWER','ACTION'],decisions.map(result=>[esc(result.id),esc(result.checks.map(check=>`${check.gate}:${check.passed}`).join(', ')),`${t('未调用模型；规则结果','No model; rule result')} ${result.passed}/${result.total} ${result.approved?'':'<b class="miss">✕</b>'}`,result.approved?'Auto':'Human']))+callout(t('样本分母3；条件分母9；放行1/3。不是Cinetic评测、客户自动化率或模型命中率。','Fixture denominator 3; condition denominator 9; approval 1/3. Not a Cinetic evaluation, customer automation rate or model accuracy.'))+callout(t('未授权音频与未经核实的文案被退回。模型置信度不能代替确定性发布审批。','Unlicensed audio and unsupported copy return for review. Model confidence cannot replace deterministic release approval.'))},
    {eye:'UNDER THE HOOD',title:t('发布控制与内容生成分离','Release control is separate from generation'),body:`<pre class="dark">${esc(JSON.stringify(evaluation.fixtures[1],null,2))}</pre><p class="arrow">↓ deterministic offline demo / no publication side effects</p><pre class="dark">${esc(JSON.stringify({id:decisions[1].id,checks:Object.fromEntries(decisions[1].checks.map(check=>[check.gate,check.passed])),passed:decisions[1].passed,total:decisions[1].total,approved:decisions[1].approved,model_confidence:decisions[1].model_confidence},null,2))}</pre>${callout(t('这是报告附带的本地门禁演示，不是Cinetic内部实现。企业发布服务须绑定实际产物摘要、审批人与版本。','This is a local report demonstration, not Cinetic internals. The enterprise publisher must bind actual digests, reviewers and versions.'))}`},
    {eye:'ROBUSTNESS CHECK',title:t('反转检查顺序，三个规则结果不变','Reverse gate order: all three rule outcomes hold'),body:table(['QUESTION/ANSWER','ORIGINAL','REVERSED','CHANGE (PTS)'],decisions.map((result,index)=>[esc(result.id),`${result.passed}/${result.total}`,`${evaluation.reversed[index].passed}/${evaluation.reversed[index].total}`,((evaluation.reversed[index].passed/evaluation.reversed[index].total-result.passed/result.total)*100).toFixed(1)]))+callout(t('偏移=反转后条件通过比例−原条件通过比例，乘100。只检查合成规则顺序；模型提示扰动、影片一致性与真实数据鲁棒性未测试。','Change = (reversed gate-pass fraction − original fraction) × 100. Only synthetic rule order is checked; model prompt perturbation, film consistency and real-data robustness were not tested.'))},
    {eye:'LATENCY',title:t('逐任务新进程增加本地门禁开销','Per-job processes add local gate overhead'),body:`${latency}${callout(t('每个负载7次；展示中位数，原始计时封存在report.json。Batch为每组一个Node进程，Separate为每任务一个进程。','Seven repeats per load; medians shown; raw timing is sealed in report.json. Batch uses one Node process per group; Separate uses one per job.'))}${callout(t('测的是本机进程调用与规则演示，不是Cinetic渲染或模型延迟，不可推导企业交付SLA。','Measures local process invocation and rules, not Cinetic rendering or model latency. It cannot establish a delivery SLA.'))}`},
    {eye:'MY TAKE',title:t('精确改版适合代码；低运维优先托管','Code fits precise revisions; managed fits lower operations'),body:`<div class="fit"><div><h3>✅ Good fit</h3><p>${t('产品UI讲解<br>频繁文案改版<br>可审查源码<br>已授权品牌素材','Product UI explainers<br>Frequent copy revisions<br>Reviewable source<br>Authorized brand assets')}</p></div><div><h3>⛔ Not for</h3><p>${t('无人审核发布<br>声音/音乐未授权<br>把重建画面当实拍<br>把合成TCO当ROI','Unreviewed publishing<br>Unlicensed audio<br>Reconstruction as recording<br>Synthetic TCO as ROI')}</p></div></div><div class="dark">${t('Cinetic技能包MIT；素材、字体与Remotion路径独立许可。并非完整企业发布平台。','MIT on the Cinetic skill; separate terms for assets, fonts and the Remotion path. Not a complete enterprise publishing platform.')}<p>synthetic / anonymized_reported · independently_reproduced=false<br>measured: local approval-demo timing only<br>report.json · FAQ · official Azure V25 icons</p></div>${callout(t('TCO合成情景：Cinetic $4,620/月 vs 手工$7,400/月；假设差额$2,780，不是实测节省。','Synthetic TCO: Cinetic $4,620/month vs manual $7,400/month. The assumed $2,780 delta is not measured savings.'))}`}
  ];
  const css = `*{box-sizing:border-box}body{margin:0;padding:28px;background:#e2e8f0;color:#0f172a;font-family:"Segoe UI",Aptos,Calibri,sans-serif}main{display:grid;justify-content:center;gap:28px}.card{width:900px;height:1125px;background:#f8fafc;border-radius:16px;position:relative;overflow:hidden;padding:52px;display:flex;flex-direction:column}.accent{position:absolute;inset:0 0 auto;height:10px;background:linear-gradient(90deg,#6366f1,#4f46e5,#3b82f6)}.eye{font-size:14px;font-weight:700;letter-spacing:.12em;color:#4f46e5}h1{font-size:42px;line-height:1.12;margin:20px 0 24px}h3{margin:8px 0;font-size:20px}.body{display:grid;gap:16px;flex:1;align-content:center;font-size:18px;line-height:1.45}.callout,blockquote{margin:0;background:#eef2f6;border-radius:12px;padding:18px;font-size:17px}.workbench{display:grid;grid-template-columns:1fr 1.25fr 1fr;border:1px solid #cbd5e1;border-radius:12px}.workbench>div{padding:16px;min-width:0}.workbench p{font-size:16px}.decision{background:white;border:1px solid #cbd5e1;border-radius:12px;padding:18px}.decision p{margin:10px 0}.pill{float:right;background:#fef3c7;color:#92400e;border-radius:999px;padding:6px 12px;font-size:14px}small{color:#64748b}pre,code{font-family:Consolas,"Courier New",monospace}pre{font-size:17px;white-space:pre-wrap;overflow-wrap:anywhere}.dark{background:#0f172a;color:#e2e8f0;border-radius:12px;padding:24px;font-size:17px;line-height:1.45}.arrow{color:#3b82f6;font-weight:700}table{border-collapse:collapse;width:100%;font-size:16px}th,td{padding:14px 10px;border-bottom:1px solid #cbd5e1;text-align:left;vertical-align:top}th{font-size:13px;color:#64748b}.miss{color:#b91c1c}.latency{margin:6px 0}.latency>div{display:flex;align-items:center;gap:10px;margin:12px 0;font-size:16px}.bar{display:inline-block;height:22px;flex-shrink:0;border-radius:4px}.primary{background:#3b82f6}.baseline{background:#cbd5e1}.fit{display:grid;grid-template-columns:1fr 1fr;gap:20px}.fit>div{padding:22px;background:#dcfce7;border-radius:12px}.fit>div+div{background:#fee2e2}footer{margin-top:24px;border-top:1px solid #cbd5e1;padding-top:16px;display:flex;justify-content:space-between;font-size:13px;color:#64748b}@media(max-width:950px){body{padding:12px}main{display:block}.card{zoom:calc((100vw - 24px)/900px);margin:0 auto 28px}}@media print{body{padding:0;background:white}.card{border-radius:0;break-after:page;zoom:1}main{gap:0}}`;
  return `<!doctype html><html lang="${en?'en':'zh-CN'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'"><title>Cinetic enterprise selection · 7-Card · ${report.shift_date}</title><style>${css}</style></head><body><main>${cards.map((card,index)=>`<article class="card" id="card-${index+1}"><div class="accent"></div><div class="eye">${index+1} / 7 · ${card.eye}</div><h1>${card.title}</h1><div class="body">${card.body}</div><footer><span>Enterprise content · SYNTHETIC FIXTURES / REPORTED CAPABILITIES</span><span>${index+1} / 7</span></footer></article>`).join('')}</main></body></html>\n`;
}

function leaderboardSvg(report) {
  const rows = report.fastest_rising_day_badge;
  const max = Math.max(...rows.map(row=>row.stars_today_displayed));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1180" viewBox="0 0 1600 1180" role="img" aria-labelledby="title desc"><title id="title">Fastest-rising enterprise AI candidates, daily GitHub badge</title><desc id="desc">Eight selected repositories ordered by GitHub's stars-today badge. True 24-hour growth is unmeasured. Bar coordinates derive from sealed report.json.</desc><rect width="1600" height="1180" fill="#f8fafc"/><g font-family="Segoe UI,Arial,sans-serif" fill="#0f172a"><text x="70" y="85" font-size="42" font-weight="700">Fastest-rising enterprise AI candidates</text><text x="70" y="132" font-size="23" fill="#475569">2026-12-20 · Daily Trending badge, not exact 24h growth · selected 15-repository universe</text>${rows.map((row,index)=>`<text x="70" y="${214+index*93}" font-size="23" font-weight="700">#V${index+1}</text><text x="155" y="${214+index*93}" font-size="24">${esc(row.repo)}</text><rect x="750" y="${192+index*93}" width="${row.stars_today_displayed/max*520}" height="30" rx="5" fill="#3b82f6"/><text x="1300" y="${216+index*93}" font-size="24" font-weight="700">+${row.stars_today_displayed}</text><text x="155" y="${246+index*93}" font-size="18" fill="#475569">Badge proxy ${pct(row.day_badge_normalized_pct)} = ${row.stars_today_displayed} / ${row.day_badge_normalization_denominator} · true 24h: missing</text>`).join('')}<rect x="70" y="985" width="1460" height="130" rx="16" fill="#0f172a"/><text x="98" y="1025" font-size="23" fill="#f8fafc">Architect P0: content rights · permission-aware knowledge · server-side approvals · gateway contracts</text><text x="98" y="1065" font-size="21" fill="#cbd5e1">Raw HTML collected 23:25:52–23:25:55 BJT. No measured t−24h baseline. TCO and approvals are synthetic.</text><text x="70" y="1151" font-size="18" fill="#64748b">Source: GitHub daily Trending · sealed report.json · no fabricated bar coordinates or missing-value zeros</text></g></svg>`;
}

function dailyMarkdown(report, en) {
  const text = (zh, english) => en ? english : zh;
  const top = report.top15.map((row,index)=>`| #${index+1} | [${row.repo}](https://github.com/${row.repo}) | +${row.stars_today_displayed} | ${en?row.business_en:row.business_zh} | ${en?row.selection_en:row.selection_zh} |`).join('\n');
  const rising = report.fastest_rising_day_badge.map((row,index)=>`| #V${index+1} | [${row.repo}](https://github.com/${row.repo}) | +${row.stars_today_displayed}; 24h: **not_measured** | ${en?row.business_en:row.business_zh} | ${en?row.attention_en:row.attention_zh} | ${en?row.selection_en:row.selection_zh} |`).join('\n');
  return `# ${text('GitHub AI企业应用夜间雷达','GitHub AI enterprise application night radar')} · 2026-12-20\n\n[${en?'中文':'English'}](2026-12-20${en?'':'.en'}.md) · [H5](../nightly/2026-12-20/workbench${en?'.en':''}.html) · [FAQ](../nightly/2026-12-20/cinetic-enterprise-content-selection-faq${en?'.en':''}.md) · [7-Card](../nightly/2026-12-20/cards${en?'.en':''}.html)\n\n${en?report.scope_en:report.scope_zh}\n\n## Top 15\n\n| # | Repository | GitHub +Stars today | ${text('业务定位','Application')} | ${text('选型建议','Selection')} |\n|---|---|---|---|---|\n${top}\n\n## ${text('🚀 当日热度提升最快榜单','Fastest-rising day-badge leaderboard')}\n\n| ${text('飙升排名','Rank')} | Repository | ${text('今日新增Star与24h增长率','Today stars & 24h rate')} | ${text('业务定位','Application')} | ${text('架构师为何关注','Architect concern')} | ${text('选型建议','Selection')} |\n|---|---|---|---|---|---|\n${rising}\n\n${text('真实24h增长分母缺失。徽标归一化公式是 today/(同页total−today)，不是滚动24h增长。每个仓库的推算分母、百分比、原始页面哈希与采集时间见report.json。','True 24h baselines are missing. Day-badge normalization is today/(same-page total−today), not rolling 24h growth. Inferred denominators, percentages, raw-page hashes and per-repository acquisition times are in report.json.')}\n\n## ${text('新仓发现代理：不是近期增长斜率','New-repository discovery proxy, not recent velocity')}\n\n| Repository | Stars | ${text('精确年龄/天','Exact age/days')} | ${text('生涯均值Star/天','Lifetime stars/day')} | 24h / recent slope |\n|---|---:|---:|---:|---|\n${report.new_repository_discovery_proxy.map(row=>`| [${row.full_name}](${row.html_url}) | ${row.stargazers_count} | ${row.age_days.toFixed(3)} | ${row.lifetime_average_stars_per_day.toFixed(2)} | not_measured |`).join('\n')}\n\n${text('这些公开仓库在采集前14天内创建。生涯均值只作发现代理；不宣称最近斜率最高，也不等同于企业成熟度。','These public repositories were created within 14 days before acquisition. Lifetime averages are discovery proxies, not a ranking of recent slope or enterprise maturity.')}\n\n## ${text('🚨 架构师P0任务清单','Architect P0 action list')}\n\n${report.p0_actions.map(item=>`- **${item.id}** ${en?item.en:item.zh}`).join('\n')}\n\n## ${text('Round 1：企业内容生产选型','Round 1: enterprise content selection')}\n\n${text('优先研究Cinetic v3：精确产品文案、可编辑动效与频繁改版，对比Remotion、Manim及托管视频服务。首轮FAQ包含六段式说明、三种Mermaid图、完整TCO输入与企业引入Checklist。','Investigate Cinetic v3 for exact product copy, editable motion and frequent revisions, compared with Remotion, Manim and managed video. The six-part FAQ includes three Mermaid views, complete TCO inputs and adoption checks.')}\n\n${text('元数据和Trending为measured；上游能力为anonymized_reported且未独立复现；TCO和审批样本为synthetic。本机规则演示计时不能当模型或影片延迟。','Metadata and Trending are measured; upstream capabilities are reported, not independently reproduced; TCO and approval fixtures are synthetic. Local rule-demo timing is not model or film latency.')}\n\n[Sealed report](../nightly/2026-12-20/report.json) · [Raw evidence](../evidence/2026-12-20/snapshot-232547.json)\n`;
}

function updateEntrypoint(report, en) {
  const file = path.join(root, en ? 'github-radar.html' : 'zh-github-radar.html');
  let html = fs.readFileSync(file, 'utf8');
  const prefix = 'workshops/github-trending-radar/nightly/2026-12-20/';
  const block = `<!-- nightly-radar-current:start --><section class="panel-box" id="nightly-radar-current"><p><strong>2026-12-20 · ${en?'CURRENT NIGHT SHIFT / LOCAL RESEARCH':'本班新采集 / 本地研究'}</strong></p><h2>${en?'Enterprise applications and selection: 15 candidates, 8 day-badge risers':'企业应用与选型：15个候选、8个日徽标飙升项'}</h2><p>${esc(en?report.scope_en:report.scope_zh)}</p><p>${en?'True 24h growth is missing. Prior material below is an archive, not this shift’s output.':'真实24h增长率缺失。下方旧资料属于历史归档，不计入本班成果。'}</p><p><a href="${prefix}workbench${en?'.en':''}.html">${en?'Open current workbench':'打开本班工作台'}</a> · <a href="${prefix}cinetic-enterprise-content-selection-faq${en?'.en':''}.md">Cinetic FAQ</a> · <a href="${prefix}cards${en?'.en':''}.html">7-Card</a> · <a href="${prefix}report.json">${en?'Evidence':'封存证据'}</a></p>${table(['Rank','Repository','+Stars today','24h'],report.fastest_rising_day_badge.map((row,index)=>[`#V${index+1}`,esc(row.repo),`+${row.stars_today_displayed}`,'not_measured']))}</section><!-- nightly-radar-current:end -->`;
  const currentBlock=block.replace('</section><!-- nightly-radar-current:end -->',`<p>${independentTopicLinks(prefix,en,report.shift_date)}</p></section><!-- nightly-radar-current:end -->`);
  if (html.includes('<!-- nightly-radar-current:start -->')) {
    html = html.replace(/<!-- nightly-radar-current:start -->[\s\S]*?<!-- nightly-radar-current:end -->/, currentBlock);
  } else {
    assert.match(html, /<main\b[^>]*>/);
    html = html.replace(/<main\b[^>]*>/, match => match + currentBlock);
  }
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${en?'GitHub AI enterprise radar':'GitHub AI企业应用雷达'} · 2026-12-20</title>`);
  html = html.replace(/<meta name="description" content="[^"]*" \/>/,
    `<meta name="description" content="${en?'Enterprise AI application radar: 15 selected Trending candidates, day-badge velocity with explicit missing 24h baselines, bilingual selection FAQs and evidence-backed visual reports.':'企业AI应用雷达：15个Trending候选、明确缺失24h分母的日徽标飙升榜、双语架构选型FAQ与封存视觉报告。'}" />`);
  write(file, html);
}

function updateCanonicalCards(report) {
  const radar = path.join(root,'workshops','github-trending-radar');
  for(const name of ['cards.html','cards.en.html','cards.zh-CN.html']) {
    const file=path.join(radar,name);
    const old=fs.readFileSync(file,'utf8');
    const archive=path.join(radar,'archive','2026-11-08',name);
    if(!old.includes('<!-- nightly-shift:2026-12-20 -->')&&!fs.existsSync(archive)) {
      const archived=old.replace(/href="([^"]+)"/g,(_,href)=>{
        if(/^(?:[a-z][a-z\d+.-]*:|#)/i.test(href)||['cards.html','cards.en.html','cards.zh-CN.html'].includes(href)) return `href="${href}"`;
        const [target,...tail]=href.split(/(?=[?#])/);
        const relative=path.relative(path.dirname(archive),path.resolve(radar,target)).split(path.sep).join('/');
        return `href="${relative}${tail.join('')}"`;
      });
      write(archive,archived);
    }
    const en=name==='cards.en.html';
    let html=renderCards(report,en).replace('<body>','<body><!-- nightly-shift:2026-12-20 -->');
    const nav=`<nav style="max-width:900px;margin:0 auto 24px"><a href="../../${en?'':'zh-'}github-radar.html">Radar</a> · <a href="cards${en?'':'.en'}.html">${en?'中文':'English'}</a> · <a href="nightly/2026-12-20/cinetic-enterprise-content-selection-faq${en?'.en':''}.md">FAQ</a> · <a href="archive/2026-11-08/${name}">${en?'Previous archive':'历史归档'}</a></nav>`;
    html=html.replace('<main>',nav+'<main>');
    write(file,html);
  }
}

function build(shiftDate) {
  const dir = path.join(root, 'workshops', 'github-trending-radar', 'nightly', shiftDate);
  const editorial = JSON.parse(fs.readFileSync(path.join(dir, 'editorial.json'), 'utf8'));
  const evidenceDir = path.join(root, 'workshops', 'github-trending-radar', 'evidence', shiftDate);
  const snapshot = JSON.parse(fs.readFileSync(path.resolve(dir, editorial.snapshot), 'utf8'));
  for (const source of [...snapshot.snapshots, ...snapshot.searches]) {
    assert.equal(hash(fs.readFileSync(path.join(evidenceDir,source.evidence_file))), source.sha256, source.evidence_file);
  }
  const metadataFiles = fs.readdirSync(evidenceDir).filter(file=>file.startsWith('metadata-')).sort();
  const metadata = metadataFiles.length ? JSON.parse(fs.readFileSync(path.join(evidenceDir,metadataFiles.at(-1)),'utf8')).records : [];
  const reportFile = path.join(dir, 'report.json');
  let report;
  if (fs.existsSync(reportFile)) {
    report = JSON.parse(fs.readFileSync(reportFile,'utf8'));
    assert.equal(report.source_snapshot_sha256, hash(JSON.stringify(snapshot)), 'Do not silently reseal different evidence');
    assert.equal(report.editorial_sha256, hash(fs.readFileSync(path.join(dir,'editorial.json'))), 'Editorial changed; use a new round or explicitly remove the uncommitted draft seal');
  } else {
    report = makeReport(snapshot, editorial, metadata);
    report.source_snapshot_file_sha256 = hash(fs.readFileSync(path.resolve(dir,editorial.snapshot)));
    report.editorial_sha256 = hash(fs.readFileSync(path.join(dir,'editorial.json')));
    report.approval_demo = benchmarkApproval();
    write(reportFile, JSON.stringify(report,null,2)+'\n');
  }
  const architecture = architectureSvg();
  const observedFile=path.join(dir,fs.existsSync(path.join(dir,'observed-velocity-closing.json'))?'observed-velocity-closing.json':'observed-velocity.json');
  const observed=fs.existsSync(observedFile)?JSON.parse(fs.readFileSync(observedFile,'utf8')):null;
  if(observed)write(path.join(dir,(observed.render_stem||'observed-velocity')+'.svg'),observedVelocitySvg(observed));
  write(path.join(dir,'cinetic-architecture.svg'),architecture);
  write(path.join(dir,'fastest-rising.svg'),leaderboardSvg(report));
  for (const en of [false,true]) {
    const suffix = en ? '.en' : '';
    write(path.join(dir,`workbench${suffix}.html`),workbench(report,architecture,en,observed));
    write(path.join(dir,`cards${suffix}.html`),renderCards(report,en));
    write(path.join(root,'workshops','github-trending-radar','daily',`${shiftDate}${suffix}.md`),dailyMarkdown(report,en));
    updateEntrypoint(report,en);
  }
  updateCanonicalCards(report);
  console.log(JSON.stringify({shift:shiftDate,round:1,sealed_at_bjt:report.sealed_at_bjt,top15:report.top15.length,
    daily_risers:report.fastest_rising_day_badge.length,new_discovery:report.new_repository_discovery_proxy.length,
    tco:report.tco.paths.map(({id,monthly_total_usd})=>({id,monthly_total_usd})),
    latency_scope:report.approval_demo.scope,metadata_available:metadata.length},null,2));
}

if (require.main === module) {
  if (process.argv[2] === '--gate') {
    const items = JSON.parse(fs.readFileSync(0,'utf8'));
    if (!Array.isArray(items)) throw new Error('Expected an artifact array');
    process.stdout.write(JSON.stringify(items.map(item=>evaluateArtifact(item))));
  } else {
    build(process.argv[2]);
  }
}
module.exports = {makeReport,tcoTotal,evaluateArtifact,renderCards,workbench,theme};

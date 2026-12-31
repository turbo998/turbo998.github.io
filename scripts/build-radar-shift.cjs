const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {hash, bjt, theme} = require('./radar-shift-common.cjs');

const root = path.resolve(__dirname, '..');
const base = path.join(root, 'workshops', 'github-trending-radar');
const esc = value => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const write = (file, text) => {fs.mkdirSync(path.dirname(file), {recursive: true}); fs.writeFileSync(file, text);};
const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const term = (value, en) => value[en ? 'en' : 'zh'];
const table = (headers, rows) => `<div class="table-scroll" style="overflow-x:auto;max-width:100%"><table><thead><tr>${headers.map(x => `<th scope="col">${esc(x)}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${row.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const mdTable = (headers, rows) => [headers, headers.map(() => '---'), ...rows].map(row => '| ' + row.map(x => String(x).replace(/\|/g, '/').replace(/\n/g, ' ')).join(' | ') + ' |').join('\n');

function dailyMetric(row) {
  for (const name of ['stars_displayed', 'stars_today_displayed']) {
    if (row[name] !== null && (!Number.isSafeInteger(row[name]) || row[name] < 0)) throw new Error(`Invalid ${name}`);
  }
  const denominator = row.stars_displayed !== null && row.stars_today_displayed !== null ? row.stars_displayed - row.stars_today_displayed : null;
  if (denominator !== null && denominator <= 0) throw new Error('Invalid daily-badge denominator');
  return {day_badge_denominator: denominator, day_badge_normalized_pct: denominator === null ? null : row.stars_today_displayed / denominator * 100,
    growth_24h_pct: null, growth_24h_reason: 'No exact t-24h observation; stars-today badge is an upstream-defined window.'};
}

function observedMetric(start, end) {
  assert.equal(start.repo, end.repo, 'Observation must use the same repository');
  if (start.source_url || end.source_url) assert.equal(start.source_url, end.source_url, 'Observation must use the same endpoint');
  for (const item of [start, end]) assert.ok(Number.isSafeInteger(item.stars) && item.stars >= 0);
  const hours = (Date.parse(end.at) - Date.parse(start.at)) / 3600000;
  assert.ok(Number.isFinite(hours) && hours > 0, 'Positive timestamped observation interval required');
  const delta = end.stars - start.stars;
  return {repo: start.repo, start_at_bjt: start.at, end_at_bjt: end.at, start_stars: start.stars, end_stars: end.stars,
    interval_hours: hours, observed_net_stars: delta, observed_stars_per_hour: delta / hours,
    observed_growth_pct: start.stars === 0 ? null : delta / start.stars * 100, growth_24h_pct: null};
}

function tco(model) {
  for (const key of ['volume', 'labor_usd_per_hour', 'amortization_months']) assert.ok(Number.isFinite(model[key]) && model[key] > 0, key);
  return model.paths.map(item => {
    for (const key of ['human_hours_per_task', 'ops_hours', 'runtime_usd', 'model_usd', 'license_usd', 'setup_hours']) assert.ok(Number.isFinite(item[key]) && item[key] >= 0, key);
    const human = model.volume * item.human_hours_per_task;
    const total = (human + item.ops_hours + item.setup_hours / model.amortization_months) * model.labor_usd_per_hour + item.runtime_usd + item.model_usd + item.license_usd;
    return {...item, retained_human_hours: human, monthly_total_usd: total, provenance: 'synthetic'};
  });
}

function factualDiscovery(shift) {
  const dir = path.join(base, 'evidence', shift);
  for (const name of fs.readdirSync(dir).filter(x => /^snapshot-\d+\.json$/.test(x))) {
    const snapshot = read(path.join(dir, name));
    for (const source of snapshot.searches) {
      const file = path.join(dir, source.evidence_file);
      const current = read(file);
      if (current.schema_version === 'public-discovery-facts/1') continue;
      assert.equal(hash(fs.readFileSync(file)), source.sha256);
      const original = source.sha256;
      const text = JSON.stringify({schema_version: 'public-discovery-facts/1', url: source.url, query: source.query,
        collected_at_bjt: source.collected_at_bjt, response_sha256: original, total_count: source.total_count,
        incomplete_results: source.incomplete_results, items: source.items}, null, 2) + '\n';
      write(file, text);
      Object.assign(source, {response_sha256: original, sha256: hash(text), raw_response_retention: 'not redistributed; factual metadata only'});
    }
    write(path.join(dir, name), JSON.stringify(snapshot, null, 2) + '\n');
  }
}

function seal(shift, editorial) {
  const evidenceDir = path.join(base, 'evidence', shift);
  const snapshotFile = path.join(evidenceDir, editorial.snapshot);
  const snapshot = read(snapshotFile), metadata = read(path.join(evidenceDir, editorial.metadata)).records;
  for (const source of [...snapshot.snapshots, ...snapshot.searches]) assert.equal(hash(fs.readFileSync(path.join(evidenceDir, source.evidence_file))), source.sha256);
  const rows = editorial.candidates.map(candidate => {
    const meta = metadata.find(x => x.full_name === candidate.repo);
    assert.ok(meta && !meta.archived, `Missing active public metadata: ${candidate.repo}`);
    const fallback = editorial.ranking_mode === 'api-observation-fallback';
    const page = fallback ? {url: `https://api.github.com/repos/${candidate.repo}`,
      collected_at_bjt: meta.collected_at_bjt, evidence_file: editorial.metadata,
      sha256: hash(fs.readFileSync(path.join(evidenceDir, editorial.metadata)))} :
      snapshot.snapshots.find(x => x.rows.some(row => row.full_name === candidate.repo));
    assert.ok(page, `Missing Trending source: ${candidate.repo}`);
    const row = fallback ? {full_name: candidate.repo, description: meta.description,
      source_position: null, stars_displayed: meta.stargazers_count, stars_today_displayed: null} :
      page.rows.find(x => x.full_name === candidate.repo);
    return {...candidate, ...row, ...dailyMetric(row), source_url: page.url, sampled_at_bjt: page.collected_at_bjt,
      evidence_file: page.evidence_file, evidence_sha256: page.sha256, license: meta.license, created_at: meta.created_at,
      latest_release: meta.releases[0] || null};
  });
  assert.equal(rows.length, 15); assert.equal(new Set(rows.map(x => x.repo)).size, 15);
  if (editorial.ranking_mode !== 'api-observation-fallback') {
    rows.sort((a, b) => (b.stars_today_displayed ?? -1) - (a.stars_today_displayed ?? -1) || a.repo.localeCompare(b.repo));
  }
  const discovery = editorial.new_watch.map(repo => {
    const source = snapshot.searches.find(x => x.items.some(row => row.full_name === repo));
    assert.ok(source, `Missing discovery source: ${repo}`);
    const item = source.items.find(x => x.full_name === repo);
    const days = (Date.parse(source.collected_at_bjt) - Date.parse(item.created_at)) / 86400000;
    assert.ok(days > 0 && days <= 14, `Not a 14-day new repository: ${repo}`);
    return {repo, stars: item.stargazers_count, at: source.collected_at_bjt, created_at: item.created_at,
      age_days: days, lifetime_average_stars_per_day: item.stargazers_count / days, source_url: source.url,
      recent_slope: null, growth_24h_pct: null, adoption_status: 'discovery only; not a trust or production certification'};
  });
  return {schema_version: 'enterprise-radar-shift/1', shift_date: shift, sealed_at_bjt: bjt(),
    editorial_sha256: hash(JSON.stringify(editorial)), snapshot_sha256: hash(fs.readFileSync(snapshotFile)),
    metadata_sha256: hash(fs.readFileSync(path.join(evidenceDir, editorial.metadata))),
    scope: editorial.scope, ranking_mode: editorial.ranking_mode || 'captured-trending-badges',
    top15: rows, fastest_rising: rows.filter(x => x.stars_today_displayed !== null).slice(0, 8),
    new_watch: discovery, p0_actions: editorial.p0_actions, capability_breakthroughs: editorial.capability_breakthroughs,
    provenance: {capture: 'measured', upstream_capabilities: 'anonymized_reported', tco: 'synthetic'},
    independently_reproduced: false, model_benchmark_executed: false, model_latency_ms: null};
}

function architecture(topic, en) {
  const labels = topic.flow.map(x => term(x, en));
  const nodes = labels.map((label, i) => {
    const x = 55 + (i % 4) * 385, y = i < 4 ? 170 : 420;
    const lines = label.split(' / ');
    let officialIcon = '';
    if (/\bAPIM\b/.test(label)) {
      const iconDir = path.join(base, 'nightly', topic.shift_date, 'icons'), bytes = fs.readFileSync(path.join(iconDir, 'apim.svg'));
      const provenance = read(path.join(iconDir, 'provenance.json')).icons.find(item => item.file === 'apim.svg');
      assert.ok(provenance && provenance.unmodified === true);
      assert.equal(hash(bytes), provenance.sha256, 'Official icon bytes must remain unmodified');
      officialIcon = `<image x="${x + 286}" y="${y + 12}" width="36" height="36" preserveAspectRatio="xMidYMid meet" aria-label="Microsoft Azure API Management official icon" href="data:image/svg+xml;base64,${bytes.toString('base64')}"/>`;
    }
    return `<rect x="${x}" y="${y}" width="340" height="135" rx="12" fill="#fff" stroke="#64748b"/><text x="${x + 18}" y="${y + 38}" font-size="21" font-weight="700">${i + 1}. ${esc(lines[0])}</text>${lines.slice(1).map((line, n) => `<text x="${x + 18}" y="${y + 76 + n * 25}" font-size="18">${esc(line)}</text>`).join('')}${officialIcon}`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="760" viewBox="0 0 1600 760" role="img" aria-labelledby="title desc"><title id="title">${esc(term(topic.title, en))}</title><desc id="desc">${esc(term(topic.conclusion, en))} ${en ? 'Conceptual reference architecture, not a deployed system. Numbered text boxes are architectural responsibilities, not substitute vendor icons.' : '概念参考架构，并非已部署系统。编号文本框表示架构职责，不是厂商服务图标。'}</desc><defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#475569"/></marker></defs><rect width="1600" height="760" fill="#f8fafc"/><g font-family="Segoe UI,Arial,sans-serif" fill="#0f172a"><text x="55" y="70" font-size="31" font-weight="700">${esc(topic.repo)} · ${en ? 'enterprise integration' : '企业集成参考架构'}</text><text x="55" y="115" font-size="20">${en ? 'Control plane: identity, policy and approval. Data plane: isolated execution and scoped data.' : '控制平面：身份、策略、审批；数据平面：隔离执行、按权限访问数据。'}</text>${nodes}${[0, 1, 2, 4, 5, 6].map(i => `<path d="M ${395 + (i % 4) * 385} ${i < 4 ? 237 : 487} h 45" fill="none" stroke="#475569" stroke-width="3" marker-end="url(#arrow)"/>`).join('')}<path d="M 1495 305 V 365 H 225 V 420" fill="none" stroke="#475569" stroke-width="3" marker-end="url(#arrow)"/><rect x="55" y="620" width="1490" height="95" rx="12" fill="#0f172a"/><text x="80" y="660" fill="#fff" font-size="23">${en ? 'Approval, source access and transaction authority remain separate. Observe outcomes, not agent confidence.' : '审批人、数据权限与事务写入权分离；验收业务结果，不以 Agent 自信代替授权。'}</text><text x="80" y="694" fill="#cbd5e1" font-size="19">${en ? 'Reference design · no vendor performance claims · source links and assumptions in the FAQ' : '参考设计 · 无厂商性能实测声明 · 来源与假设见 FAQ'}</text></g></svg>`;
}

function mermaid(topic, en) {
  const labels = topic.flow.map(x => term(x, en).replace(/"/g, "'"));
  const need = term(topic.matrix[0][1], en).replace(/"/g, "'");
  const alternatives = topic.matrix.slice(1).map(row => row[0]).join(' / ').replace(/"/g, "'");
  return [
    `flowchart TD\n A["${en ? 'Enterprise requirement' : '企业需求'}"] --> B{"${en ? 'Need ' : '是否需要'}${need}${en ? '?' : '？'}"}\n B -->|${en ? 'Yes' : '是'}| C["${topic.repo} + ${en ? 'reviewed pilot' : '受控试点'}"]\n B -->|${en ? 'No' : '否'}| D["${en ? 'Compare ' : '比较'}${alternatives}"]\n C --> E["${en ? 'Business, license, quality and TCO gates' : '业务、许可、质量与TCO验收'}"]\n D --> E`,
    `flowchart LR\n${labels.map((label, i) => ` N${i}["${label}"]`).join('\n')}\n${labels.slice(1).map((_, i) => ` N${i} --> N${i + 1}`).join('\n')}`,
    `sequenceDiagram\n participant U as ${en ? 'Requester' : '请求者'}\n participant P as ${en ? 'Policy' : '策略服务'}\n participant A as Agent\n participant D as ${en ? 'Enterprise data' : '企业数据'}\n participant H as ${en ? 'Reviewer' : '评审者'}\n U->>P: ${en ? 'Scoped business task' : '带范围的业务任务'}\n P->>A: ${en ? 'Approved identity and limits' : '核准身份与边界'}\n A->>D: ${en ? 'Permission-trimmed read' : '按权限读取'}\n A->>H: ${en ? 'Evidence and proposed change' : '证据与变更建议'}\n H->>P: ${en ? 'Separate write approval' : '独立写入审批'}\n P-->>U: ${en ? 'Audited completion or explicit failure' : '可审计完成或显式失败'}`
  ];
}

function topicMarkdown(topic, en) {
  const suffix = en ? '.en' : '', totals = tco(topic.tco);
  const verifiedOn = topic.sources_verified_on || topic.shift_date;
  assert.match(verifiedOn, /^\d{4}-\d{2}-\d{2}$/, 'Source verification needs a recorded date');
  const azureNote = topic.sources.some(item => /learn\.microsoft\.com\/(?:en-us\/)?azure\//.test(item.url)) ?
    `\n> ${en ? 'Verified on' : '核查日期'} ${verifiedOn} · ${en ? 'Source-grounding confidence: Medium (current official documentation, not a runtime or model confidence score). All cost inputs are synthetic; confirm current pricing and features before commitments.' : '来源核查把握：中（当前官方文档，不是运行效果或模型置信度）。全部成本输入为合成情景；承诺前复核当前价格与功能。'} [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)\n` : '';
  const sections = en ? ['Executive selection conclusion', 'Customer and architect Q&A', 'Visual selection and integration', 'Open-source and managed-service decision matrix', 'Planning ROI / TCO and 7-card evidence', 'Enterprise adoption checklist'] :
    ['📌 核心结论速览', '🎯 客户与架构师灵魂拷问 Q&A', '🧭 直观可视化图解', '📊 同类开源与商业云服务横向选型矩阵', '🧪 应用落地收益/TCO 与 7-Card', '🛠️ 企业引入与架构评审 Checklist'];
  return `# ${term(topic.title, en)}\n\n> ${en ? 'English | [中文]' : '中文 | [English]'}(${topic.slug}${en ? '' : '.en'}.md) · ${topic.repo} · ${topic.shift_date} · Round ${topic.round}\n> ${en ? 'Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.' : '来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。'}\n\n## ${sections[0]}\n\n${term(topic.conclusion, en)}\n\n${term(topic.business, en)}\n\n## ${sections[1]}\n\n${topic.qa.map((item, i) => `### Q${i + 1}: ${term(item.question, en)}\n\n${term(item.answer, en)}`).join('\n\n')}\n\n## ${sections[2]}\n\n![${en ? 'Numbered enterprise responsibility flow' : '编号式企业职责流'}](${topic.slug}${suffix}.svg)\n\n${mermaid(topic, en).map(code => '```mermaid\n' + code + '\n```').join('\n\n')}\n\n## ${sections[3]}\n\n${mdTable(en ? ['Option', 'Position / use case', 'Integration cost', 'Operations', 'Protocol / license', 'TCO boundary'] : ['方案', '定位/场景', '集成成本', '运维复杂度', '协议/许可', 'TCO边界'], topic.matrix.map(row => row.map(x => typeof x === 'string' ? x : term(x, en))))}\n\n${term(topic.tradeoff, en)}\n\n## ${sections[4]}\n\n${term(topic.tco.explanation, en)}\n\n${en ? 'Formula' : '公式'}: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.\n\n${en ? 'Inputs' : '输入'}: ${topic.tco.volume} ${en ? 'tasks/month' : '任务/月'}; $${topic.tco.labor_usd_per_hour}/h; ${topic.tco.amortization_months} ${en ? 'months setup amortization' : '个月摊销'}.\n\n${mdTable(en ? ['Path', 'Human h/task', 'Ops h/month', 'Setup h', 'Runtime $', 'Model $', 'License $', 'Monthly total $'] : ['路径', '人工h/任务', '运维h/月', '建设h', '运行$','模型$','许可$','月总成本$'], totals.map(x => [term(x.label, en), x.human_hours_per_task, x.ops_hours, x.setup_hours, x.runtime_usd, x.model_usd, x.license_usd, x.monthly_total_usd.toFixed(2)]))}\n\n${term(topic.tco.caveat, en)}\n\n[${en ? '7-card evidence deck' : '7-Card 证据卡片'}](${topic.slug}.cards${suffix}.html) · [${en ? 'Interactive learning page' : '交互学习页面'}](${topic.slug}${suffix}.html) · [${en ? 'Sealed topic data' : '封存专题数据'}](${topic.slug}.report.json)\n\n## ${sections[5]}\n\n${topic.checklist.map(x => '- [ ] ' + term(x, en)).join('\n')}\n\n${en ? '**Public sources**' : '**公开来源**'}:\n${topic.sources.map(x => `- [${x.label}](${x.url})`).join('\n')}\n\n  ${en ? 'AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.' : 'AI辅助整理；架构评审与试点验收仍由客户团队负责。'}\n${azureNote}`;
}

function htmlShell(title, body, en) {
  return `<!doctype html><html lang="${en ? 'en' : 'zh-CN'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data:"><script>(()=>{const param=new URLSearchParams(window.location.search).get("scoutTheme");const theme=param||(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.setAttribute("data-theme",theme);})();</script><title>${esc(title)}</title><style>${theme}.table-scroll table{min-width:760px}.tco-output{font-weight:700;color:var(--cp-accent)}input[type=number]{width:130px}.card-link{display:inline-block;padding:8px 12px;border:1px solid var(--cp-border);border-radius:10px}</style></head><body><main>${body}</main></body></html>`;
}

function topicHtml(topic, en) {
  const suffix = en ? '.en' : '', totals = tco(topic.tco);
  const body = `<nav><a href="workbench${suffix}.html">Radar</a><a href="${topic.slug}${en ? '' : '.en'}.html">${en ? '中文' : 'English'}</a><a href="${topic.slug}${suffix}.md">FAQ</a><a href="${topic.slug}.cards${suffix}.html">7-Card</a></nav><p class="tag">ROUND ${topic.round} · ${topic.shift_date} · SOURCE REVIEW / SYNTHETIC TCO</p><h1>${esc(term(topic.title, en))}</h1><div class="notice">${esc(term(topic.conclusion, en))}</div><p>${esc(term(topic.business, en))}</p><section><h2>${en ? 'Three architecture questions' : '三个架构选型问题'}</h2>${topic.qa.map((x, i) => `<details${i === 0 ? ' open' : ''}><summary>Q${i + 1} ${esc(term(x.question, en))}</summary><p>${esc(term(x.answer, en))}</p></details>`).join('')}</section><section><h2>${en ? 'Reference architecture' : '企业参考架构'}</h2>${architecture(topic, en)}</section><section><h2>${en ? 'Compare at the right layer' : '在正确层次横向比较'}</h2>${table(en ? ['Option', 'Use case', 'Integration', 'Operations', 'License / protocol', 'TCO'] : ['方案', '场景', '集成', '运维', '许可/协议', 'TCO'], topic.matrix.map(row => row.map(x => esc(typeof x === 'string' ? x : term(x, en)))))}<p>${esc(term(topic.tradeoff, en))}</p></section><section><h2>${en ? 'Synthetic TCO calculator, not a quote' : '合成TCO计算器，不是报价'}</h2><p>${esc(term(topic.tco.explanation, en))}</p><label for="volume">${en ? 'Tasks per month' : '每月任务数'}</label> <input id="volume" type="number" min="1" max="100000" value="${topic.tco.volume}"><div id="tco-results">${table([en ? 'Path' : '路径', en ? 'Monthly USD' : '月成本USD'], totals.map(x => [esc(term(x.label, en)), x.monthly_total_usd.toFixed(2)]))}</div><p id="tco-error" role="alert"></p><p>${esc(term(topic.tco.caveat, en))}</p></section><section><h2>${en ? 'Adoption checklist' : '引入验收清单'}</h2>${topic.checklist.map((x, i) => `<p><label><input type="checkbox" style="width:auto"> ${i + 1}. ${esc(term(x, en))}</label></p>`).join('')}<p>${en ? 'Checklist state is not saved or uploaded.' : '勾选状态不保存、不上传。'}</p></section><section><h2>${en ? 'Sources and provenance' : '来源与口径'}</h2><p>anonymized_reported · independently_reproduced=false · model latency: not_measured</p>${topic.sources.map(x => `<p><a href="${esc(x.url)}">${esc(x.label)}</a></p>`).join('')}<a href="${topic.slug}.report.json">${en ? 'Sealed inputs' : '封存输入'}</a></section><script>const model=${JSON.stringify(topic.tco).replace(/</g, '\\u003c')};const labels=${JSON.stringify(totals.map(x => term(x.label, en))).replace(/</g, '\\u003c')};document.getElementById('volume').addEventListener('input',event=>{const n=event.target.valueAsNumber;const error=document.getElementById('tco-error');if(!Number.isSafeInteger(n)||n<1||n>100000){error.textContent=${JSON.stringify(en ? 'Enter an integer from 1 to 100000. Previous valid results remain shown.' : '请输入1到100000的整数；保留上次有效结果。')};return;}error.textContent='';const rows=model.paths.map((x,i)=>{const total=(n*x.human_hours_per_task+x.ops_hours+x.setup_hours/model.amortization_months)*model.labor_usd_per_hour+x.runtime_usd+x.model_usd+x.license_usd;const tr=document.createElement('tr');for(const v of [labels[i],total.toFixed(2)]){const td=document.createElement('td');td.textContent=v;tr.appendChild(td);}return tr;});document.querySelector('#tco-results tbody').replaceChildren(...rows);});</script>`;
  return htmlShell(term(topic.title, en), body, en);
}

function cards(topic, report, en) {
  const totals = tco(topic.tco), max = Math.max(...totals.map(x => x.monthly_total_usd));
  const titles = en ? [
    `${topic.repo}: the application layer does not grant write authority`,
    'One business request crosses three governance boundaries',
    `${topic.matrix.length} options, compared at their actual product layer`,
    'Identity, execution and write approval are separate contracts',
    'Three pilot perturbations remain unmeasured',
    'Product latency is unmeasured; TCO is synthetic',
    'Controlled pilot first; no production certification'
  ] : [
    `${topic.repo}：应用层不授予写入权限`,
    '一个业务请求，三个治理边界',
    `${topic.matrix.length}个选项：按真实产品层次比较`,
    '身份、执行与写入审批是独立契约',
    '三类试点扰动尚未实测',
    '产品延迟未测；TCO为合成情景',
    '先受控试点，不声明生产认证'
  ];
  if (topic.use_card_headline) titles[0] = term(topic.card_headline, en);
  if (topic.card_headline) titles[0] = term(topic.card_headline, en);
  const badgeCount = report.ranking_mode === 'api-observation-fallback' ? 'unknown (capture gap)' : report.fastest_rising.length;
  const bodies = [
    `<div class="cols"><div><h3>${en ? 'Business' : '业务场景'}</h3><p>${esc(term(topic.business, en))}</p></div><div><h3>Contract</h3><pre>{ "scope": "approved",\n  "tools": "allowlist",\n  "write": "human-approved" }</pre></div><div><h3>Evidence</h3><p>${report.top15.length} candidates / ${badgeCount} risers</p><p>model latency: not_measured<br>tokens: not_measured<br>confidence: not_measured</p></div></div><div class="callout">GitHub capture: measured. Product capabilities: anonymized_reported. No upstream agent or model executed.</div>`,
    `<blockquote>${esc(term(topic.qa[1].question, en))}</blockquote>${[1, 4, 6].map((index, i) => `<div class="decision"><b>${i + 1} · choice</b><h3>${esc(term(topic.flow[index], en))}</h3><p>${en ? 'Verify the caller, permitted scope and accountable reviewer before this boundary is crossed.' : '跨越此边界前，核验调用者、允许范围与负责的评审者。'}</p><span>Confirm · confidence: not_measured</span></div>`).join('')}<div class="callout">${en ? 'Reference responsibilities, not measured model decisions. Full trade-offs and evidence are in the bilingual FAQ.' : '参考职责，不是实测模型决策。完整权衡与证据见双语FAQ。'}</div>`,
    table(en ? ['SCENARIO', 'QUESTION / TASK', 'SOURCE / PROPOSED ANSWER', 'ACTION'] : ['场景', '问题/任务', '来源/建议答案', '动作'], topic.matrix.map(row => [esc(row[0]), esc(term(row[1], en)), esc(term(row[5], en)), 'Confirm'])) + '<div class="callout">No model answer or hit-rate was measured. Product-layer mismatch is not a benchmark miss.</div>',
    `<pre>{\n  "caller_identity": "verified",\n  "data_scope": "permission-trimmed",\n  "allowed_tools": ["read", "propose"],\n  "transaction_approval": "separate"\n}</pre><p class="arrow">↓ ${en ? 'Policy and deterministic acceptance' : '策略与确定性验收'}</p><pre>&lt;answer&gt;\nproposal + evidence + explicit failure\n&lt;/answer&gt;\nReviewer approves writes; backend enforces scope.</pre><div class="callout">Reference architecture, not an executed protocol trace.</div>`,
    table(['QUESTION / ANSWER', 'ORIGINAL', 'PERTURBED', 'CHANGE (PTS)'], [
      [en ? 'Requester / approver separation' : '请求者/审批者分离', 'not_measured', 'not_measured', 'not_measured'],
      [en ? 'Duplicate or stale event' : '重复/过期事件', 'not_measured', 'not_measured', 'not_measured'],
      [en ? 'Provider / host failure' : '模型/主机故障', 'not_measured', 'not_measured', 'not_measured']
    ]) + `<div class="callout">${en ? 'Run these pilot cases with fixed versions and audited expected outcomes. No zero scores or invented probability bars.' : '用固定版本与可审计预期结果跑试点；不填零分，不编概率条。'}</div>`,
    `<p>${en ? 'No primary/baseline product latency samples; no latency bars are rendered.' : '无产品主路径/基线延迟样本，因此不绘制延迟条。'}</p><h3>SYNTHETIC · USD / MONTH</h3>${totals.map(x => `<div class="cost"><b>${esc(term(x.label, en))} · $${x.monthly_total_usd.toFixed(2)}</b><div class="track"><div style="width:${x.monthly_total_usd / max * 100}%"></div></div></div>`).join('')}<div class="callout">${esc(term(topic.tco.caveat, en))}</div>`,
    `<div class="cols two"><div class="good"><h3>✅ Good fit</h3><p>${esc(term(topic.conclusion, en))}</p><p>${esc(term(topic.checklist[0], en))}</p></div><div class="bad"><h3>⛔ Not for</h3><p>${esc(term(topic.tradeoff, en))}</p><p>Automatic production approval based on popularity or confidence.</p></div></div><pre>Readiness: pilot only\nLicense: verify pinned upstream components\nProvenance: measured + anonymized_reported + synthetic\nindependently_reproduced=false</pre>`
  ];
  const eyebrows = ['HANDS-ON · ENTERPRISE SELECTION', 'SCENARIO: SCOPED ENTERPRISE TASK', 'WHAT I REVIEWED', 'UNDER THE HOOD', 'ROBUSTNESS CHECK', 'LATENCY / PLANNING TCO', 'MY TAKE'];
  return `<!doctype html><html lang="${en ? 'en' : 'zh-CN'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'"><title>${esc(term(topic.title, en))} · 7-Card</title><style>*{box-sizing:border-box}body{margin:0;background:#e2e8f0;font-family:"Segoe UI",Aptos,Calibri,sans-serif;color:#0f172a}main{width:max-content;margin:24px auto}.card{width:900px;height:1125px;padding:48px;position:relative;background:#fff;margin:0 0 32px;border-top:10px solid #3b82f6;overflow:hidden}h1{font-size:36px;line-height:1.15;margin:18px 0 24px;overflow-wrap:anywhere}.eyebrow{color:#2563eb;font-size:14px;font-weight:700;letter-spacing:.1em}p,td,th{font-size:18px;line-height:1.5}.cols{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.cols>div,.decision,blockquote,.callout{background:#f1f5f9;border-radius:12px;padding:18px;margin:16px 0}.two{grid-template-columns:1fr 1fr}.good{background:#dcfce7!important}.bad{background:#fee2e2!important}pre{background:#0f172a;color:#e2e8f0;padding:22px;border-radius:12px;font:18px/1.6 Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere}.arrow{color:#3b82f6;text-align:center;font-weight:700}table{border-collapse:collapse;width:100%;table-layout:fixed}td,th{border-bottom:1px solid #e2e8f0;padding:12px 6px;text-align:left;overflow-wrap:anywhere;font-size:16px}.track{height:20px;background:#cbd5e1;margin:10px 0 22px}.track>div{height:100%;background:#3b82f6}.cost{margin:20px 0}.footer{position:absolute;left:48px;right:48px;bottom:25px;padding-top:14px;border-top:1px solid #e2e8f0;font-size:13px;display:flex;justify-content:space-between}.callout{font-size:17px}nav{max-width:900px;margin:20px auto;padding:12px}a{color:#2563eb}@media screen and (max-width:924px){main{zoom:calc((100vw - 24px) / 900px)}}@media print{body{background:white}main{margin:0}.card{margin:0;break-after:page}@page{size:900px 1125px;margin:0}}</style></head><body><nav><a href="https://github.com/${esc(topic.repo)}">Upstream</a> · <a href="https://github.com/turbo998/benchmark-harness-engineering/blob/main/docs/research/visual-report-card-format.md">Format</a></nav><main>${titles.map((title, i) => `<article class="card"><div class="eyebrow">${i + 1} / 7 · ${eyebrows[i]}</div><h1>${esc(title)}</h1>${bodies[i]}<div class="footer"><span>Architecture review, NOT a model benchmark · ${report.shift_date}</span><span>${i + 1} / 7</span></div></article>`).join('')}</main></body></html>`;
}

function leaderboardSvg(report, en) {
  if (!report.fastest_rising.length) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="900" viewBox="0 0 1800 900" role="img"><title>${en ? 'Daily-badge ranking unavailable' : '当日徽标榜不可用'}</title><rect width="1800" height="900" fill="#f8fafc"/><g font-family="Segoe UI,Arial,sans-serif" fill="#0f172a"><text x="65" y="110" font-size="38">${report.shift_date} · ${en ? 'Daily Trending badges: unknown' : '每日Trending徽标：unknown'}</text><text x="65" y="210" font-size="27">${en ? 'Source transport failed; no daily ranking or fabricated bars.' : '来源连接失败；不生成日增量排名或虚构坐标。'}</text><text x="65" y="310" font-size="26">${en ? '15 verified enterprise candidates are an editorial observation set.' : '15个已核企业候选是人工筛选观察集，不是热榜排名。'}</text><text x="65" y="410" font-size="26">${en ? 'Growth requires two same-repository REST observations and actual hours.' : '增速需要同仓同REST端点双观测与真实时间分母。'}</text><text x="65" y="560" font-size="24">${en ? 'See report.json, observed-velocity.json and P0 adoption actions.' : '参阅report.json、observed-velocity.json及P0引入行动。'}</text></g></svg>`;
  }
  const max = Math.max(...report.fastest_rising.map(x => x.stars_today_displayed));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="1500" viewBox="0 0 1800 1500" role="img" aria-labelledby="title desc"><title id="title">${en ? 'Fastest-rising enterprise AI candidates' : '企业AI候选当日热度提升最快榜单'}</title><desc id="desc">Eight selected candidates ranked by captured GitHub stars-today badges. Not a global or measured 24-hour ranking. Sources and denominators are sealed in report.json.</desc><rect width="1800" height="1500" fill="#f8fafc"/><g font-family="Segoe UI,Arial,sans-serif" fill="#0f172a"><text x="65" y="80" font-size="39" font-weight="700">${en ? '8 daily-badge risers; exact 24h growth is unknown' : '8个日徽标飙升项；精确24h增长未知'}</text><text x="65" y="130" font-size="23">${report.shift_date} · ${en ? '15 selected enterprise candidates, not all GitHub AI projects' : '15个企业相关候选，不是全GitHub AI项目排名'}</text>${report.fastest_rising.map((row, i) => `<text x="65" y="${211 + i * 126}" font-size="26" font-weight="700">#V${i + 1}</text><text x="160" y="${211 + i * 126}" font-size="26">${esc(row.repo)}</text><rect x="850" y="${185 + i * 126}" width="${row.stars_today_displayed / max * 500}" height="31" rx="4" fill="#3b82f6"/><text x="1380" y="${212 + i * 126}" font-size="27" font-weight="700">+${row.stars_today_displayed}</text><text x="160" y="${250 + i * 126}" font-size="21">${esc(term(row.business, en))}</text><text x="160" y="${280 + i * 126}" font-size="18" fill="#475569">${esc(term(row.selection, en))}</text>`).join('')}<rect x="65" y="1250" width="1670" height="180" rx="14" fill="#0f172a"/><text x="90" y="1293" font-size="24" fill="white">${en ? 'SA P0: separate requester / approver; verify license, data egress, quality and full TCO.' : 'SA P0：请求/审批分离；核验许可、数据外发、业务质量与完整TCO。'}</text><text x="90" y="1337" font-size="21" fill="#cbd5e1">GitHub-reported badge ≠ measured rolling 24h. Exact timestamps / source hashes: report.json.</text><text x="90" y="1380" font-size="21" fill="#cbd5e1">${en ? 'New-repository slope requires two exact endpoints. No invented growth rate.' : '新仓增长斜率需要两次精确端点观察；不虚构增长率。'}</text></g></svg>`;
}

function windowSvg(observed, en) {
  if (observed.status === 'awaiting-second-sample') {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="600" viewBox="0 0 1600 600" role="img"><title>${en ? 'Growth unknown until the second sample' : '第二次采样前增速未知'}</title><rect width="1600" height="600" fill="#f8fafc"/><g font-family="Segoe UI,Arial,sans-serif" fill="#0f172a"><text x="60" y="120" font-size="38">${en ? 'Five-repository baseline captured; velocity unknown' : '已采五仓基线；增速unknown'}</text><text x="60" y="220" font-size="27">${en ? 'Do not substitute lifetime stars, yesterday samples or fabricated zero values.' : '不以累计Star、昨日样本或虚构零值代替增长。'}</text><text x="60" y="340" font-size="25">${en ? 'A later same-repository REST observation supplies the real interval.' : '后续同仓同REST观测提供真实增长和时间分母。'}</text><text x="60" y="450" font-size="23">rest-baseline-five.json · observation-status.json</text></g></svg>`;
  }
  if (observed.velocity_ranking_eligible !== true) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="600" viewBox="0 0 1600 600" role="img"><title>${en ? 'Comparable REST baseline required' : '需要可比较的REST基线'}</title><rect width="1600" height="600" fill="#f8fafc"/><g font-family="Segoe UI,Arial,sans-serif" fill="#0f172a"><text x="60" y="120" font-size="38">${en ? 'Search-index → REST differences are a discovery proxy' : '搜索索引 → REST 差额只能作为发现代理'}</text><text x="60" y="210" font-size="27">${en ? 'Not a verified growth rate. No velocity bars are rendered.' : '不是已核验增速，因此不绘制增速条。'}</text><text x="60" y="300" font-size="26">${en ? 'Use two observations from the same repository REST endpoint.' : '后续只使用同一仓库REST端点的两次观察。'}</text><text x="60" y="400" font-size="23">Original capture retained; source comparability correction in observed-velocity.json.</text></g></svg>`;
  }
  const max = Math.max(...observed.rows.map(x => Math.abs(x.observed_stars_per_hour)));
  const count = observed.rows.length, footer = 190 + count * 165, height = footer + 160;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="${height}" viewBox="0 0 1600 ${height}" role="img" aria-labelledby="title desc"><title id="title">${en ? 'Measured new-repository window velocity' : '新仓实测窗口热度增速'}</title><desc id="desc">${count} selected new repositories. Net star differences divided by exact per-row timestamp intervals. Not 24-hour growth, individual star-event auditing or a global ranking.</desc><rect width="1600" height="${height}" fill="#f8fafc"/><g font-family="Segoe UI,Arial,sans-serif" fill="#0f172a"><text x="60" y="80" font-size="37" font-weight="700">${count}${en ? ' new repositories; exact observed endpoints' : '个新仓：只按精确观测端点计算'}</text><text x="60" y="130" font-size="22">${en ? 'Net stars/hour, not daily extrapolation. Zero is an observed zero, not missing data.' : '净增Star/小时，不外推全天；零值是实测零增量，不是缺失数据。'}</text>${observed.rows.map((x, i) => `<text x="60" y="${225 + i * 165}" font-size="26" font-weight="700">#N${i + 1} ${esc(x.repo)}</text>${max > 0 && x.observed_stars_per_hour !== 0 ? `<rect x="${x.observed_stars_per_hour < 0 ? 990 - Math.abs(x.observed_stars_per_hour) / max * 400 : 990}" y="${195 + i * 165}" width="${Math.abs(x.observed_stars_per_hour) / max * 400}" height="34" fill="${x.observed_stars_per_hour < 0 ? '#dc2626' : '#3b82f6'}"/>` : ''}<text x="1400" y="${224 + i * 165}" font-size="26">${x.observed_stars_per_hour.toFixed(3)}/h</text><text x="60" y="${271 + i * 165}" font-size="20">${x.start_stars} → ${x.end_stars} · Δ ${x.observed_net_stars} / ${x.interval_hours.toFixed(6)} h · 24h: not_measured</text><text x="60" y="${308 + i * 165}" font-size="19" fill="#475569">${esc(x.start_at_bjt)} → ${esc(x.end_at_bjt)}</text>`).join('')}<rect x="60" y="${footer}" width="1480" height="100" rx="12" fill="#0f172a"/><text x="85" y="${footer + 43}" fill="#fff" font-size="22">${en ? 'Same selected pool. Discovery is not a trust or production certification.' : '同一已筛选仓库池；发现与增长不代表可信或生产认证。'}</text><text x="85" y="${footer + 79}" fill="#cbd5e1" font-size="19">Exact sources, denominators and capture hash: observed-velocity.json</text></g></svg>`;
}

function workbench(report, topics, en, observed) {
  const suffix = en ? '.en' : '';
  const velocityRows = report.fastest_rising.map((row, i) => [`#V${i + 1}`, `<a href="https://github.com/${esc(row.repo)}">${esc(row.repo)}</a>`,
    `+${row.stars_today_displayed}<br>24h: not_measured`, esc(term(row.business, en)), esc(term(row.attention, en)), esc(term(row.selection, en))]);
  const body = `<nav><a href="../../../../${en ? '' : 'zh-'}github-radar.html">Homepage radar</a><a href="workbench${en ? '' : '.en'}.html">${en ? '中文' : 'English'}</a><a href="report.json">${en ? 'Sealed source data' : '封存来源数据'}</a></nav><p class="tag">${report.shift_date} NIGHT SHIFT · ENTERPRISE APPLICATIONS</p><h1>${en ? '15 application candidates; evidence before adoption' : '15个企业应用候选：先验收证据，再决定引入'}</h1><div class="notice">${esc(term(report.scope, en))}<br>${en ? 'True 24h growth and upstream product latency: not_measured. Source review is not a benchmark.' : '精确24h增长和上游产品延迟：not_measured。来源核查不是benchmark。'}</div><section id="fastest-rising"><h2>${en ? '🚀 Fastest-rising / day-badge Top 8' : '🚀 当日热度提升最快榜单 Top 8'}</h2>${table(en ? ['RANK', 'REPOSITORY', 'TODAY / 24H', 'BUSINESS APPLICATION', 'WHY ARCHITECTS CARE', 'SELECTION'] : ['飙升排名', '仓库', '今日新增/24h增长率', '业务定位', '架构师为何关注', '选型建议'], velocityRows)}<p>${en ? 'Source-defined daily badge; no exact t−24h baseline. This is a selected-candidate ranking, not a global quality ranking.' : '来源定义的日徽标；没有精确t−24h基线。这是已筛选候选排名，不是全网质量排名。'}</p><a href="summary${suffix}.svg">HD SVG</a></section><section id="top15"><h2>Top 15</h2><label for="filter">${en ? 'Search repository / use case' : '搜索仓库/业务场景'}</label><br><input id="filter" type="search"><div id="candidates">${table(['#', 'Repository', '+Stars today', en ? 'Business' : '场景', en ? 'Selection' : '选型'], report.top15.map((x, i) => [`#${i + 1}`, `<a href="https://github.com/${esc(x.repo)}">${esc(x.repo)}</a>`, x.stars_today_displayed === null ? 'not_measured' : '+' + x.stars_today_displayed, esc(term(x.business, en)), esc(term(x.selection, en))]))}</div></section><section id="new-watch"><h2>${en ? 'New repositories: discovery proxy, not recent slope' : '新仓黑马：发现代理，不是近期斜率'}</h2>${table(['Repository', 'Stars', en ? 'Age / days' : '年龄/天', en ? 'Lifetime stars/day' : '生涯均值Star/天', '24h'], report.new_watch.map(x => [esc(x.repo), x.stars, x.age_days.toFixed(4), x.lifetime_average_stars_per_day.toFixed(2), 'not_measured']))}<p>${en ? 'Selected public repositories created within 14 days. Similar-name mirrors and unrelated commercial-software downloads are excluded. Discovery does not imply trust.' : '仅筛选采集时14天内新建的公开仓库；同名镜像、无关商用软件下载项排除。被发现不代表可信。'}</p></section>${observed ? `<section id="observed-velocity"><h2>${en ? 'Measured new-repository window velocity' : '新仓实测窗口热度增速'}</h2>${table(['Repository', 'Δ stars', 'Hours', 'Stars/h', '24h'], observed.rows.map(x => [esc(x.repo), x.observed_net_stars, x.interval_hours.toFixed(4), x.observed_stars_per_hour.toFixed(3), 'not_measured']))}<p>${en ? 'Exact per-row endpoints are in observed-velocity.json; no daily extrapolation.' : '逐行精确端点在observed-velocity.json；不外推全天。'}</p><a href="observed-velocity.json">Endpoints</a></section>` : ''}<section><h2>${en ? '🚨 SA P0 action items' : '🚨 架构师高优先级行动清单'}</h2>${report.p0_actions.map(x => `<p><b>${esc(x.id)}</b> ${esc(term(x, en))}</p>`).join('')}</section><section><h2>${en ? 'Today vs recent capability releases' : '当日与近期能力突破分开追踪'}</h2>${report.capability_breakthroughs.map(x => `<p><a href="${esc(x.url)}">${esc(x.repo)} · ${esc(x.tag)}</a> · ${esc(x.published_at_bjt)} · ${esc(term(x.finding, en))}</p>`).join('')}</section><section id="topics"><h2>${en ? 'Independent application / selection rounds' : '独立应用/架构选型专题'}</h2>${topics.map(x => `<p><b>Round ${x.round}</b> <a href="${x.slug}${suffix}.html">${esc(term(x.title, en))}</a> · <a href="${x.slug}${suffix}.md">FAQ</a> · <a href="${x.slug}.cards${suffix}.html">7-Card</a></p>`).join('')}</section><script>document.getElementById('filter').addEventListener('input',event=>{const query=event.target.value.toLocaleLowerCase();for(const row of document.querySelectorAll('#candidates tbody tr'))row.hidden=!row.textContent.toLocaleLowerCase().includes(query);});</script>`;
  let page = scopeLabels(htmlShell(en ? 'Enterprise GitHub AI radar' : '企业GitHub AI雷达', body, en), report, en);
  const notesFile = path.join(base, 'nightly', report.shift_date, 'watch-notes.json');
  if (observed?.velocity_ranking_eligible === true && fs.existsSync(notesFile)) {
    const notes = read(notesFile).notes;
    assert.equal(notes.length, observed.rows.length, 'Growth commentary must match the actual cohort');
    const rows = observed.rows.map((row, index) => {
      const note = notes.find(item => item.repo === row.repo);
      assert.ok(note, 'Missing source-reviewed growth commentary');
      return [`#N${index + 1}`, `<a href="${esc(note.source_url)}">${esc(row.repo)}</a>`,
        `${row.observed_net_stars} / ${row.interval_hours.toFixed(6)}h<br>${row.observed_stars_per_hour.toFixed(3)} Stars/h<br>24h: unknown`,
        esc(term(note.business, en)), esc(term(note.attention, en)), esc(term(note.selection, en))];
    });
    const section = `<section id="observed-velocity"><h2>${en ? 'Fastest-rising Top5 · measured newcomer interval' : 'Fastest-Rising Top5 · 新仓实测区间'}</h2>${table(en ?
      ['RANK','REPOSITORY','NET STARS / ACTUAL HOURS','APPLICATION','WHY ARCHITECTS CARE','SELECTION'] :
      ['增速顺序','仓库','净增Star/实际小时','业务定位','架构师为何关注','选型建议'], rows)}<p>${esc(observed.scope)}</p><p>${en ?
      'Exact timestamps and denominator per row are retained. Not a global or rolling-24h ranking; zero is an observed zero.' :
      '逐行保留精确时间与分母；不是全网或滚动24h榜，零是实测零。'}</p><a href="observed-velocity.json">Endpoints</a> · <a href="observed-velocity${suffix}.svg">SVG</a></section>`;
    page = page.replace(/<section id="observed-velocity">[\s\S]*?<\/section>/, section);
  }
  return observed && observed.velocity_ranking_eligible !== true ? page.replace(/<section id="observed-velocity">[\s\S]*?<\/section>/,
    `<section id="observed-velocity"><h2>${en ? 'Comparable REST baseline required' : '需要可比较的REST基线'}</h2><p>${en ? 'The initial search-index to repository-REST difference is only a discovery proxy, not verified velocity. A subsequent same-endpoint pair is required. Original capture and correction remain auditable.' : '初始搜索索引到仓库REST的差额只是发现代理，不是核验增速；需要后续同端点双采样。原始采集与口径纠正保留可审计。'}</p><a href="observed-velocity.json">Source comparability</a></section>`) : page;
}

function scopeLabels(html, report, en) {
  const times = report.top15.map(row => row.sampled_at_bjt).filter(Boolean).sort();
  const capture = times.length ? `${times[0]} → ${times.at(-1)}` : 'unknown';
  html = html.replaceAll(en ? 'Captured 23:10:23–23:10:29 BJT. Not global AI rank or exact 24h growth.' : '23:10:23–23:10:29 BJT采集，不是全网AI排名或精确24h增幅。',
    en ? `Captured: ${capture}. Not a global or exact-24h ranking.` : `采集：${capture}；不是全网或精确24h榜。`);
  if (report.source_file) {
    assert.match(report.source_file, /^[\w.-]+\.json$/);
    html = html.replace(/href="([^"]*\/)?report\.json"/g, (match, prefix = '') =>
      /^https?:/i.test(prefix) ? match : `href="${prefix}${report.source_file}"`);
  }
  if (report.ranking_mode !== 'api-observation-fallback') return html;
  return html.replaceAll(en ? '🚀 Fastest-rising / day-badge Top 8' : '🚀 当日热度提升最快榜单 Top 8',
    en ? 'Daily-badge ranking: unknown (source unavailable)' : '当日徽标榜：unknown（来源不可用）')
    .replaceAll(en ? '15 enterprise candidates, 8 daily-badge risers' : '15个企业应用候选、8个日徽标飙升项',
      en ? '15 enterprise candidates; daily badges unknown' : '15个企业候选；日徽标未知')
    .replaceAll(en ? 'Daily badges: the top three of our selected pool' : '日徽标：本观察池前三',
      en ? 'Three editorial examples; daily badges unknown' : '三个人工选型示例；日徽标未知')
    .replaceAll('+null', 'unknown')
    .replaceAll(en ? '0 daily-badge risers.' : '0个日徽标飙升项。',
      en ? 'daily-badge risers unknown.' : '日徽标飙升项未知。')
    .replaceAll(en ? 'Full Top 8 and Top 15' : '完整Top8与Top15',
      en ? 'Full candidate set and source scope' : '完整候选与口径说明');
}

function briefing(report, topics, en, observed, publications = [], holds = []) {
  const suffix = en ? '.en' : '';
  for (const item of publications) {
    assert.equal(item.source_publication_verified, true, 'Only source-verified packages may appear in the briefing');
    assert.match(item.entry_path, /^workshops\/[a-z\d/_.-]+\.html$/i);
    assert.ok(item.entry_path.split('/').every(part => part && part !== '.' && part !== '..'), 'Unsafe cross-domain entry path');
    assert.ok(item.entry_path.includes(report.shift_date), 'Cross-domain entry must belong to this shift');
    assert.doesNotMatch(item.entry_path, /playbook/i, 'Playbook publication remains on HOLD');
  }
  const headlines = {
    'stablyai/orca': {zh: '自有执行环境选受控Orca试点；标准GitHub委派先比较托管Agent。', en: 'Pilot Orca for owned execution; compare managed agents for standard GitHub delegation.'},
    'thesysdev/openui': {zh: '界面描述、用户交互与工具访问分层，先复用受控组件库。', en: 'Separate UI descriptions, interaction and tools; reuse governed components.'},
    'BerriAI/litellm': {zh: '模型适配与API治理分开选；叠加网关必须有明确分工。', en: 'Separate model adaptation from API governance; layered gateways need clear ownership.'},
    'mlflow/mlflow': {zh: '按追踪与协作需求选评测平台，不把Judge分数当审批。', en: 'Select evaluation by tracing/collaboration needs; judge scores are not approvals.'},
    'huizhi-ai/AI-IAM': {zh: '既有IdP优先，新仓Agent权限不能替代企业身份底座。', en: 'Reuse the IdP; new agent authorization does not replace enterprise identity.'},
    'TencentCloud/Octop': {zh: '小团队多渠道助理可试点；本地状态不等于模型数据本地。', en: 'Pilot small-team multichannel assistance; local state does not mean local model data.'}
  };
  const leader = topics.find(topic => topic.repo === report.top15[0]?.repo);
  const preferred = leader ? [leader, ...topics.filter(topic => topic !== leader)] : topics;
  const picks = preferred.slice(0, 6).map(({round, repo, slug, card_headline, title}) =>
    ({round, repo, slug, card_headline: card_headline || headlines[repo] || title}));
  const body = `<nav><a href="briefing${en ? '' : '.en'}.html">${en ? '中文' : 'English'}</a><a href="workbench${suffix}.html">${en ? 'Full workbench' : '完整工作台'}</a><a href="report.json">${en ? 'Source evidence' : '来源证据'}</a></nav><p class="tag">${report.shift_date} · ${en ? 'THREE-MINUTE NIGHT BRIEFING' : '三分钟夜班简报'}</p><h1>${topics.length}${en ? ' application FAQs; select on business and architecture' : '个应用FAQ：按业务与架构选型'}</h1><p>${en ? 'Independent bilingual studies, not model benchmarks. ' : '独立双语专题，不是模型benchmark。'}${report.top15.length}${en ? ' selected application candidates · ' : '个筛选应用候选 · '}${report.fastest_rising.length}${en ? ' daily-badge risers.' : '个日徽标飙升项。'}</p><div class="notice">${en ? 'Use cases → identity and data → tools and approval → operations and TCO. Managed services first for standard workflows; owned components when customization is worth their operating cost.' : '应用场景 → 身份与数据 → 工具与审批 → 运维与TCO。标准流程先比较托管服务；定制收益能覆盖运维投入再自建。'}</div><section><h2>${en ? 'Six useful architecture entries' : '六个优先学习入口'}</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px">${picks.map(topic => `<article style="border:1px solid var(--cp-border);border-radius:16px;padding:16px;background:var(--cp-surface)"><h3>R${topic.round} · ${esc(topic.repo)}</h3><p>${esc(term(topic.card_headline, en))}</p><a class="card-link" href="${topic.slug}${suffix}.html">${en ? 'Use case, architecture and TCO' : '场景、架构与TCO'}</a> <a href="${topic.slug}.cards${suffix}.html">7-Card</a></article>`).join('')}</div></section><section><h2>${en ? 'Daily badges: the top three of our selected pool' : '日徽标：本观察池前三'}</h2>${table([en ? 'Repository' : '仓库', '+Stars today', en ? 'Business value' : '业务价值'], report.top15.slice(0, 3).map(row => [esc(row.repo), '+' + row.stars_today_displayed, esc(term(row.business, en))]))}<p>${en ? 'Captured 23:10:23–23:10:29 BJT. Not global AI rank or exact 24h growth.' : '23:10:23–23:10:29 BJT采集，不是全网AI排名或精确24h增幅。'} <a href="workbench${suffix}.html#fastest-rising">${en ? 'Full Top 8 and Top 15' : '完整Top8与Top15'}</a></p></section><section><h2>${en ? 'Measured new-repository Top 5 window' : '新仓实测窗口 Top5'}</h2>${observed?.velocity_ranking_eligible === true ? table([en ? 'Repository' : '仓库', en ? 'Net stars' : '净增Star', en ? 'Exact interval / h' : '实际间隔/h', 'Stars/h'], observed.rows.map(row => [esc(row.repo), row.observed_net_stars, row.interval_hours.toFixed(6), row.observed_stars_per_hour.toFixed(3)])) : `<p>${en ? 'Same-endpoint paired observations are not yet available; velocity is unknown.' : '同端点双观测尚不可用，增速未知。'}</p>`}<p>${en ? 'Net star difference / actual timestamp interval. Same repository REST endpoint, not a global or rolling-24h ranking. Formal-verification projects are observed but not deep-dived.' : '净增Star/实际时间间隔，同仓同REST端点，不是全球或滚动24h榜；形式证明项目仅观察、不深挖。'} <a href="observed-velocity.json">${en ? 'Exact endpoints and denominators' : '精确端点与分母'}</a> · <a href="observed-velocity${suffix}.svg">SVG</a></p></section><section><h2>${en ? 'SA P0: five adoption decisions' : 'SA P0：五项引入决策'}</h2>${report.p0_actions.map(item => `<details><summary>${esc(item.id)} · ${esc(term(item, en))}</summary><p><a href="workbench${suffix}.html#topics">${en ? 'Related application and selection evidence' : '相关应用与选型证据'}</a></p></details>`).join('')}</section><section><h2>${en ? 'Verified capability news for this shift date' : '本班日期的已核能力动态'}</h2>${report.capability_breakthroughs.slice(0, 2).map(item => `<p><a href="${esc(item.url)}">${esc(item.repo)} · ${esc(item.tag)}</a><br>${esc(term(item.finding, en))}</p>`).join('')}</section><section><h2>${en ? 'Accepted cross-domain learning packages' : '已验收跨域学习包'}</h2>${publications.length ? publications.map(item => `<article><p>${esc(en ? item.summary_en : item.summary_zh)}</p><a class="card-link" href="../../../../${esc(item.entry_path)}">${en ? 'Open the study package' : '打开学习包'}</a></article>`).join('') : `<p>${en ? 'Source-pending packages have no published entry here; Playbook remains excluded.' : '源发布依赖未闭合的包不在此挂入口；Playbook保持隔离。'}</p>`}</section><footer><p>${en ? 'GitHub captures: measured. Product capabilities: source-reported, independently_reproduced=false. All TCO: synthetic, not quotes. Model quality/latency and exact 24h growth: not_measured.' : 'GitHub采集：measured；产品能力：来源报告、independently_reproduced=false；全部TCO：synthetic、不是报价；模型质量/延迟与精确24h增长：not_measured。'}</p><a href="workbench${suffix}.html#topics">${en ? 'All independent FAQs and visual assets' : '全部独立FAQ与视觉资产'}</a></footer>`;
  const gates = `<section><h2>${en ? 'Publication gates, not missing-data success' : '发布门禁，不把缺失当成功'}</h2><p>${en ? 'Playbook remains excluded until quality and authorization HOLD is lifted. Source-pending or unaccepted packages have no live entry.' : 'Playbook质量/授权HOLD未解除，保持隔离；源依赖未闭合或未验收的包不挂在线入口。'}</p>${holds.map(item => `<p><strong>${esc(item.domain)}</strong> · ${esc(term(item, en))}</p>`).join('')}</section>`;
  const compact = body.replace(en ? 'Six useful architecture entries' : '六个优先学习入口',
    `${picks.length}${en ? ' useful architecture entries' : '个优先学习入口'}`).replace('<footer>', gates + '<footer>')
    .replaceAll('<article>', '<article class="domain-card">');
  const page = scopeLabels(htmlShell(en ? 'Three-minute enterprise AI night briefing' : '三分钟企业AI夜班简报',
    `<style>.domain-card{border:1px solid var(--cp-border);border-radius:16px;padding:16px;margin:12px 0;background:var(--cp-surface)}.domain-card p{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}</style>` + compact, en), report, en);
  return observed ? page : page.replaceAll('href="observed-velocity.json"', 'href="observation-status.json"');
}

function mergeHomepageHtml(html, block, title) {
  assert.match(html, /<main\b[^>]*>/, 'Homepage requires a main element');
  if (/<!-- nightly-radar-current:start -->[\s\S]*?<!-- nightly-radar-current:end -->/.test(html)) {
    html = html.replace(/<!-- nightly-radar-current:start -->[\s\S]*?<!-- nightly-radar-current:end -->/, block);
  } else {
    html = html.replace(/<main\b[^>]*>/, match => match + block);
  }
  return html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
}

function updateHomepage(report, topics, en, observed) {
  const file = path.join(root, `${en ? '' : 'zh-'}github-radar.html`), prefix = `workshops/github-trending-radar/nightly/${report.shift_date}/`, suffix = en ? '.en' : '';
  let html = fs.readFileSync(file, 'utf8');
  const block = `<!-- nightly-radar-current:start --><section class="panel-box" id="nightly-radar-current"><p><strong>${report.shift_date} · ${en ? 'CURRENT SHIFT EVIDENCE' : '本班来源证据'}</strong></p><h2>${en ? '15 enterprise candidates, 8 daily-badge risers' : '15个企业应用候选、8个日徽标飙升项'}</h2><p>${esc(term(report.scope, en))}</p><p><a href="${prefix}workbench${suffix}.html">${en ? 'Workbench, measured windows and P0 actions' : '工作台、实测窗口与P0行动'}</a> · <a href="${prefix}summary${suffix}.svg">HD SVG</a> · <a href="${prefix}report.json">${en ? 'Source evidence' : '来源证据'}</a></p>${table(en ? ['Rank', 'Repository', 'Today / exact 24h', 'Application', 'Architect concern', 'Selection'] : ['排名', '仓库', '今日徽标/精确24h', '业务场景', '架构师关注', '选型建议'], report.fastest_rising.map((x, i) => [`#V${i + 1}`, `<a href="https://github.com/${esc(x.repo)}">${esc(x.repo)}</a>`, `+${x.stars_today_displayed}<br>24h: not_measured`, esc(term(x.business, en)), esc(term(x.attention, en)), esc(term(x.selection, en))]))}<p>${topics.map(x => `<a href="${prefix}${x.slug}${suffix}.html">R${x.round} · ${esc(x.repo)}</a>`).join(' · ')}</p><p>${en ? 'Earlier entries remain historical; missing metrics are not zero. This shift is architecture research, not a model benchmark.' : '旧内容保留为历史资料；缺失指标不是零。本班为架构选型研究，不是模型benchmark。'}</p></section><!-- nightly-radar-current:end -->`;
  const newWindow = observed?.velocity_ranking_eligible === true ? `<p><strong>${en ? 'Measured new-window leader' : '新仓实测窗口增速第一'}: ${esc(observed.rows[0].repo)}</strong> · ${observed.rows[0].observed_net_stars} / ${observed.rows[0].interval_hours.toFixed(4)}h = ${observed.rows[0].observed_stars_per_hour.toFixed(3)} Stars/h. <a href="${prefix}observed-velocity${suffix}.svg">SVG</a> · <a href="${prefix}observed-velocity.json">${en ? 'Exact endpoints and denominator' : '精确端点与分母'}</a>. ${en ? 'Not 24h growth or a global ranking.' : '不是24h增长或全网排名。'}</p>` : observed ? `<p>${en ? 'Initial discovery-to-REST differences are a proxy, not verified velocity. Same-endpoint REST sampling is required.' : '初始发现值与REST差额是代理，不是核验增速；需要同REST端点双采样。'} <a href="${prefix}observed-velocity.json">Source comparability</a></p>` : '';
  const brief = `<p><a href="${prefix}briefing${suffix}.html"><strong>${en ? 'Three-minute night briefing and accepted study packages' : '三分钟夜班简报与已验收学习包'}</strong></a></p>`;
  html = mergeHomepageHtml(html, scopeLabels(block.replace('</section><!-- nightly-radar-current:end -->', brief + newWindow + '</section><!-- nightly-radar-current:end -->'), report, en),
    `${en ? 'GitHub AI enterprise radar' : 'GitHub AI企业应用雷达'} · ${report.shift_date}`);
  write(file, html);
}

function build(shift) {
  assert.match(shift, /^\d{4}-\d{2}-\d{2}$/);
  const dir = path.join(base, 'nightly', shift), editorial = read(path.join(dir, 'editorial.json'));
  const reportFile = path.join(dir, 'report.json');
  let report;
  if (fs.existsSync(reportFile)) {
    report = read(reportFile);
    assert.equal(report.editorial_sha256, hash(JSON.stringify(editorial)), 'Do not mutate sealed editorial inputs');
    assert.equal(report.snapshot_sha256, hash(fs.readFileSync(path.join(base, 'evidence', shift, editorial.snapshot))), 'Do not mutate sealed snapshot');
  } else {
    report = seal(shift, editorial);
    write(reportFile, JSON.stringify(report, null, 2) + '\n');
  }
  const topics = fs.readdirSync(dir).filter(x => /^r\d+-[\w-]+\.topic\.json$/.test(x)).map(name => read(path.join(dir, name))).sort((a, b) => a.round - b.round);
  const publicationsFile = path.join(dir, 'publication-links.json');
  const publicationRecord = fs.existsSync(publicationsFile) ? read(publicationsFile) : {packages: [], excluded_packages: []};
  const publications = publicationRecord.packages, publicationHolds = publicationRecord.excluded_packages;
  assert.ok(Array.isArray(publications), 'Publication links must be an explicit array');
  assert.ok(Array.isArray(publicationHolds), 'Publication holds must be an explicit array');
  const supplementFile = path.join(dir, 'release-supplement.json');
  let displayReport = fs.existsSync(supplementFile) ? {...report,
    capability_breakthroughs: [...read(supplementFile).capability_breakthroughs, ...report.capability_breakthroughs]} : report;
  const dayEditorialFile = path.join(dir, 'day-badge-editorial.json');
  if (fs.existsSync(dayEditorialFile)) {
    const expected = seal(shift, read(dayEditorialFile)), dayFile = path.join(dir, 'day-badge-report.json');
    if (fs.existsSync(dayFile)) {
      const day = read(dayFile);
      assert.deepEqual({...day, sealed_at_bjt: expected.sealed_at_bjt}, expected,
        'Do not mutate sealed supplemental daily-badge sources or editorial inputs');
      displayReport = {...day, source_file: 'day-badge-report.json'};
    } else {
      write(dayFile, JSON.stringify(expected, null, 2) + '\n');
      displayReport = {...expected, source_file: 'day-badge-report.json'};
    }
  }
  const observed = fs.existsSync(path.join(dir, 'observed-velocity.json')) ? read(path.join(dir, 'observed-velocity.json')) : null;
  if (observed) {
    const observationFile = path.resolve(dir, observed.observation_file);
    assert.equal(path.dirname(observationFile), path.join(base, 'evidence', shift), 'Observation source must belong to this shift');
    const observationHash = hash(fs.readFileSync(observationFile));
    if (observed.observation_sha256) assert.equal(observed.observation_sha256, observationHash);
    else {
      observed.observation_sha256 = observationHash;
      write(path.join(dir, 'observed-velocity.json'), JSON.stringify(observed, null, 2) + '\n');
    }
    if (observed.source_baseline === 'report.json/new_watch') {
      assert.equal(observed.rows.length, report.new_watch.length);
      Object.assign(observed, {velocity_ranking_eligible: false, baseline_kind: 'search-index-to-repository-rest',
        source_comparability_correction: 'Initial search-index totals may lag repository REST totals. Their difference is a discovery proxy, not verified velocity. Use a subsequent same-REST-endpoint pair.'});
      write(path.join(dir, 'observed-velocity.json'), JSON.stringify(observed, null, 2) + '\n');
    } else {
      assert.match(observed.source_baseline, /^rest-baseline(?:-five)?\.json\/observations$/);
      const baselineFile = path.join(dir, observed.source_baseline.split('/')[0]), baseline = read(baselineFile);
      assert.equal(observed.rows.length, baseline.observations.length);
      assert.equal(new Set(observed.rows.map(x => x.repo)).size, baseline.observations.length);
      assert.equal(hash(fs.readFileSync(baselineFile)), observed.baseline_sha256);
      assert.equal(hash(fs.readFileSync(path.resolve(dir, baseline.source_file))), baseline.source_sha256);
      assert.equal(observed.velocity_ranking_eligible, true);
      for (const row of observed.rows) {
        const start = baseline.observations.find(x => x.repo === row.repo), end = observed.observations.find(x => x.repo === row.repo);
        assert.ok(start && end, 'Missing observation endpoint');
        const expected = observedMetric(start, end);
        for (const key of Object.keys(expected)) assert.deepEqual(row[key], expected[key], key);
      }
    }
  }
  for (const topic of topics) {
    assert.equal(topic.shift_date, shift); assert.equal(topic.flow.length, 8); assert.equal(topic.qa.length, 3);
    const topicSeal = path.join(dir, `${topic.slug}.report.json`), data = {...topic, tco_paths: tco(topic.tco), model_benchmark_executed: false, model_latency_ms: null, independently_reproduced: false};
    if (fs.existsSync(topicSeal)) assert.deepEqual(read(topicSeal), data, 'Use a new round instead of mutating sealed topic inputs');
    else write(topicSeal, JSON.stringify(data, null, 2) + '\n');
    for (const en of [false, true]) {
      const suffix = en ? '.en' : '';
      write(path.join(dir, `${topic.slug}${suffix}.md`), topicMarkdown(topic, en));
      write(path.join(dir, `${topic.slug}${suffix}.html`), topicHtml(topic, en));
      write(path.join(dir, `${topic.slug}${suffix}.svg`), architecture(topic, en));
      if (topic.card_source_file) assert.equal(topic.card_source_file, 'day-badge-report.json',
        'A topic may reference only this shift sealed daily-badge supplement');
      const cardReport = topic.card_source_file ? read(path.join(dir, topic.card_source_file)) : report;
      write(path.join(dir, `${topic.slug}.cards${suffix}.html`), cards(topic, cardReport, en));
    }
  }
  assert.ok(topics.length, 'At least one independent topic required');
  const canonicalTopic = topics.find(topic => topic.repo === displayReport.top15[0]?.repo) || topics[0];
  for (const en of [false, true]) {
    const suffix = en ? '.en' : '';
    write(path.join(dir, `workbench${suffix}.html`), workbench(displayReport, topics, en, observed));
    write(path.join(dir, `briefing${suffix}.html`), briefing(displayReport, topics, en, observed, publications, publicationHolds));
    write(path.join(dir, `summary${suffix}.svg`), leaderboardSvg(displayReport, en)
      .replaceAll('report.json', displayReport.source_file || 'report.json'));
    if (observed) write(path.join(dir, `observed-velocity${suffix}.svg`), windowSvg(observed, en));
    else {
      write(path.join(dir, `observed-velocity${suffix}.svg`), windowSvg({status: 'awaiting-second-sample'}, en));
      write(path.join(dir, 'observation-status.json'), JSON.stringify({status: 'awaiting-second-sample',
        shift_date: shift, baseline_file: fs.existsSync(path.join(dir, 'rest-baseline-five.json')) ? 'rest-baseline-five.json' : null,
        measured_velocity: null, growth_24h_pct: null, no_old_shift_samples: true}, null, 2) + '\n');
    }
    const canonical = path.join(base, `cards${suffix}.html`);
    write(canonical, cards(canonicalTopic, displayReport, en));
    updateHomepage(displayReport, topics, en, observed);
    write(path.join(base, 'daily', `${shift}${suffix}.md`), `# ${shift} · ${en ? 'Enterprise GitHub AI radar' : '企业GitHub AI雷达'}\n\n${term(displayReport.scope, en)}\n\n${mdTable([displayReport.ranking_mode === 'api-observation-fallback' ? 'Editorial order' : 'Rank', 'Repository', '+Stars today', '24h', en ? 'Application' : '业务场景', en ? 'Selection' : '选型'], displayReport.top15.map((x, i) => [i + 1, x.repo, x.stars_today_displayed ?? 'unknown', 'not_measured', term(x.business, en), term(x.selection, en)]))}\n\n${topics.map(x => `- [Round ${x.round}: ${term(x.title, en)}](../nightly/${shift}/${x.slug}${suffix}.md)`).join('\n')}\n\n[${en ? 'Current workbench, full sources, velocity and P0 actions' : '完整来源、飙升榜与P0行动'}](../nightly/${shift}/workbench${suffix}.html)\n`);
  }
  write(path.join(base, 'cards.zh-CN.html'), cards(canonicalTopic, displayReport, false));
  for (const en of [false, true]) {
    const suffix = en ? '.en' : '', file = path.join(dir, `README${suffix}.md`);
    if (!fs.existsSync(file)) continue;
    const links = topics.map(x => `- [R${x.round}: ${term(x.title, en)}](${x.slug}${suffix}.html)`).join('\n');
    const section = en ? 'Learning entries' : '学习入口';
    const end = en ? 'Reproduction and limitations' : '复现与边界';
    const text = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n').replace(new RegExp(`(## ${section}\\n)[\\s\\S]*?(\\n## ${end})`),
      `$1\n${links}\n- [${en ? 'Daily-badge HD SVG' : '日徽标高清SVG'}](summary${suffix}.svg) · [${en ? 'Measured new-window SVG' : '新仓实测窗口SVG'}](observed-velocity${suffix}.svg)\n- [7-Card](${topics[0].slug}.cards${suffix}.html)\n$2`);
    write(file, text);
  }
  console.log(JSON.stringify({shift, topics: topics.map(x => ({round: x.round, repo: x.repo})), top15: displayReport.top15.length, risers: displayReport.fastest_rising.length, new_watch: displayReport.new_watch.length, model_benchmark: false}, null, 2));
}

if (require.main === module) {
  if (process.argv[3] === '--facts') factualDiscovery(process.argv[2]);
  else build(process.argv[2]);
}
module.exports = {dailyMetric, observedMetric, tco, seal, architecture, cards, topicMarkdown, mergeHomepageHtml, htmlShell, briefing, build};

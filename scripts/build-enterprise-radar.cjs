const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {hash, bjt} = require('./collect-nightly-radar.cjs');
const {theme} = require('./build-nightly-radar.cjs');
const {esc, table, renderDeck} = require('./lib/study-view.cjs');

const root = path.resolve(__dirname, '..');
const radar = path.join(root, 'workshops', 'github-trending-radar');
const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const write = (file, data) => {
  fs.mkdirSync(path.dirname(file), {recursive: true});
  fs.writeFileSync(file, data);
};
const json = (file, value) => write(file, JSON.stringify(value, null, 2) + '\n');
const text = (value, en) => typeof value === 'string' ? value : value[en ? 'en' : 'zh'];
const money = value => '$' + value.toLocaleString('en-US', {maximumFractionDigits: 2, minimumFractionDigits: 2});
const safeNumber = (value, name) => {
  assert.ok(Number.isFinite(value) && value >= 0, `Invalid ${name}`);
  return value;
};

function economics(input) {
  for (const name of ['units_monthly', 'baseline_minutes_per_unit', 'labor_usd_per_hour', 'amortization_months']) safeNumber(input[name], name);
  assert.ok(input.amortization_months > 0, 'Amortization must be positive');
  const baseline = input.units_monthly * input.baseline_minutes_per_unit / 60 * input.labor_usd_per_hour;
  const paths = input.paths.map(item => {
    for (const field of ['residual_minutes_per_unit', 'operations_hours_monthly', 'setup_hours', 'infrastructure_model_license_usd_monthly']) safeNumber(item[field], field);
    const labor = input.units_monthly * item.residual_minutes_per_unit / 60 * input.labor_usd_per_hour;
    const operations = item.operations_hours_monthly * input.labor_usd_per_hour;
    const setup = item.setup_hours * input.labor_usd_per_hour / input.amortization_months;
    const monthly = labor + operations + setup + item.infrastructure_model_license_usd_monthly;
    const contribution = (input.baseline_minutes_per_unit - item.residual_minutes_per_unit) / 60 * input.labor_usd_per_hour;
    return {...item, residual_labor_usd: labor, operations_usd: operations, amortized_setup_usd: setup,
      monthly_total_usd: monthly, opportunity_vs_manual_usd: baseline - monthly,
      break_even_units_monthly: contribution > 0 ? (operations + setup + item.infrastructure_model_license_usd_monthly) / contribution : null};
  });
  return {...input, manual_monthly_usd: baseline, paths, actual_savings_usd: null, actual_vendor_quote_usd: null};
}

function buildRanking(editorial, evidenceDir) {
  const snapshot = read(path.join(evidenceDir, editorial.snapshot));
  const metadata = read(path.join(evidenceDir, editorial.metadata)).records;
  const firstSeen = new Map();
  for (const page of snapshot.snapshots) for (const row of page.rows) {
    if (!firstSeen.has(row.full_name)) firstSeen.set(row.full_name, {row, page});
  }
  const rows = editorial.candidates.map(item => {
    const source = firstSeen.get(item.repo);
    assert.ok(source, `${item.repo}: missing captured Trending evidence`);
    assert.match(source.page.response_sha256, /^[a-f\d]{64}$/, 'A complete original-response digest is required');
    const meta = metadata.find(record => record.full_name === item.repo);
    assert.ok(meta, `${item.repo}: missing verified public metadata`);
    return {...item, source_position: source.row.source_position, stars_today_badge: source.row.stars_today_displayed,
      page_total_stars: source.row.stars_displayed, exact_24h_delta: null, exact_24h_growth_pct: null,
      missing_reason: 'No aligned t-24h observation; GitHub daily badges are not an exact rolling 24-hour series.',
      source_url: source.page.url, observed_at_bjt: source.page.collected_at_bjt,
      evidence_file: source.page.evidence_file, evidence_sha256: source.page.sha256,
      response_sha256: source.page.response_sha256, metadata: meta};
  }).sort((a, b) => (b.stars_today_badge ?? -1) - (a.stars_today_badge ?? -1) || a.repo.localeCompare(b.repo));
  assert.equal(rows.length, 15, 'Exactly fifteen editorial candidates are required');
  assert.equal(new Set(rows.map(row => row.repo)).size, rows.length, 'Duplicate editorial candidate');
  const newMetadata = read(path.join(evidenceDir, editorial.new_metadata)).records;
  const newRows = editorial.new_repository_watch.map(repo => {
    const item = newMetadata.find(record => record.full_name === repo);
    assert.ok(item, `${repo}: missing discovery metadata`);
    const age = (Date.parse(item.collected_at_bjt) - Date.parse(item.created_at)) / 86400000;
    assert.ok(age > 0 && age <= 14, `${repo}: outside the exact fourteen-day discovery window`);
    return {...item, age_days: age, lifetime_average_stars_per_day: item.stargazers_count / age,
      recent_slope: null, stars_today_badge: null, exact_24h_delta: null, exact_24h_growth_pct: null,
      license_review_required: !item.license || item.license === 'NOASSERTION'};
  }).sort((a, b) => b.lifetime_average_stars_per_day - a.lifetime_average_stars_per_day);
  const after = editorial.observation_after ? read(path.join(evidenceDir, editorial.observation_after)).records : null;
  const observed = after ? newRows.map(before => {
    const end = after.find(item => item.full_name === before.full_name);
    if (!end) return {repo: before.full_name, observed_net_star_delta: null, sampled_stars_per_hour: null,
      exact_24h_growth_pct: null, missing_reason: 'No matching later observation'};
    assert.equal(end.created_at, before.created_at, 'Repository creation identity changed between observations');
    const hours = (Date.parse(end.collected_at_bjt) - Date.parse(before.collected_at_bjt)) / 3600000;
    assert.ok(hours > 0 && Number.isFinite(hours), 'Observed window must be positive');
    assert.ok(Number.isSafeInteger(end.stargazers_count) && end.stargazers_count >= 0);
    const delta = end.stargazers_count - before.stargazers_count;
    return {repo: before.full_name, before_stars: before.stargazers_count, after_stars: end.stargazers_count,
      before_at_bjt: before.collected_at_bjt, after_at_bjt: end.collected_at_bjt,
      interval_hours: hours, observed_net_star_delta: delta, sampled_stars_per_hour: delta / hours,
      exact_24h_delta: null, exact_24h_growth_pct: null};
  }).sort((a, b) => (b.sampled_stars_per_hour ?? -Infinity) - (a.sampled_stars_per_hour ?? -Infinity)) : [];
  const releases = editorial.release_notes ? read(path.join(evidenceDir, editorial.release_notes)).records : [];
  const updates = (editorial.official_updates || []).map(item => {
    const source = releases.find(record => record.repository === item.repository && record.tag === item.tag);
    assert.ok(source, `${item.repository}@${item.tag}: missing captured first-party release`);
    return {...item, ...source};
  });
  const closing = editorial.closing_snapshot ? read(path.join(evidenceDir, editorial.closing_snapshot)) : null;
  const closingRows = closing ? editorial.candidates.map(item => {
    const page = closing.snapshots.find(page => page.rows.some(row => row.full_name === item.repo));
    const row = page?.rows.find(row => row.full_name === item.repo);
    return {repo:item.repo,stars_today_badge:row?.stars_today_displayed??null,
      observed_at_bjt:page?.collected_at_bjt??null,source_url:page?.url??null,
      coverage:row?'present':'not_in_captured_pages',exact_24h_delta:null,exact_24h_growth_pct:null};
  }) : [];
  return {schema_version: 'enterprise-radar/1', shift_date: editorial.shift_date, scope: editorial.scope,
    exclusions: editorial.exclusions, source_snapshot: editorial.snapshot,
    provenance: {collection: 'measured', daily_badge: 'anonymized_reported', capabilities: 'anonymized_reported'},
    product_independently_reproduced: false, top15: rows,
    velocity_top8: rows.filter(row => row.stars_today_badge !== null).slice(0, 8),
    new_repository_discovery: {scope: 'Selected public repositories created in the preceding fourteen days; lifetime average is a discovery proxy, not recent velocity.', rows: newRows},
    observed_velocity: {before_file: editorial.new_metadata, after_file: editorial.observation_after || null,
      scope: 'Selected eight-repository pool; each row uses its exact observed interval. Net stars/hour is not exact24h, a forecast, an event audit or a global ranking.', rows: observed},
    closing_observation:{source_snapshot:editorial.closing_snapshot||null,
      scope:'Partial re-observation of the original selected cohort, not a new complete ranking. Not captured does not mean zero stars or zero growth.',rows:closingRows},
    official_updates: updates,
    p0_actions: editorial.p0_actions};
}

function closingMarkup(report, en) {
  const rows=report.closing_observation.rows;
  if(!rows.length)return '';
  const present=rows.filter(row=>row.coverage==='present').length;
  return `<section id="closing-observation"><h2>${en?'Closing re-observation':'收官复观'} · ${present}/${rows.length}</h2><p>${en?'The original Top15/daily-badge board keeps its initial timestamps. The closing capture covers only part of that cohort; missing badges stay null, not zero. Neither board is exact24h growth.':'原始Top15/日徽标榜保留初次时间。收官页面只捕获该筛选池的一部分；未捕获徽标保持null，不当作零值。两者都不是精确24h增长。'}</p>${table(en?['REPOSITORY','CLOSING BADGE','CAPTURE / BJT','COVERAGE']:['仓库','收官徽标','采集/北京时间','覆盖'],rows.map(row=>[esc(row.repo),row.stars_today_badge??'null',row.observed_at_bjt??'null',row.source_url?`<a href="${esc(row.source_url)}">${en?'captured':'已捕获'}</a>`:(en?'not in captured pages':'不在本次页面')]))}</section>`;
}

function observedMarkup(report, en) {
  if (!report.observed_velocity.rows.length) return '';
  return `<section id="observed-velocity"><h2>${en ? 'Measured new-repository velocity in the observed window' : '新仓观测窗口实测飙升榜'}</h2>${table(en ? ['RANK', 'REPOSITORY', 'OBSERVED NET STARS', 'WINDOW / HOURS', 'NET STARS / HOUR', 'EXACT 24H'] : ['排名', '仓库', '观测净增', '窗口/小时', '净增Star/小时', '精确24h'], report.observed_velocity.rows.map((row, i) => [
    `#N${i + 1}`, esc(row.repo), row.observed_net_star_delta ?? 'null', row.interval_hours?.toFixed(4) ?? 'null',
    row.sampled_stars_per_hour?.toFixed(2) ?? 'null', 'null']))}<p>${en ? 'Each rate uses that repository’s own two timestamped REST totals. Zero means an observed zero net difference, not a missing value. Different intervals are explicit; no daily extrapolation or global-ranking claim.' : '每行使用该仓库两次带时间 REST 总量。零表示观测净差为零，不是缺失值。各行窗口并非完全同步；不外推全天，不称全球排名。'}</p><a href="observed-velocity.json">${en ? 'Exact endpoints and denominators' : '精确端点与分母'}</a></section>`;
}

function updatesMarkup(report, en) {
  return `<section id="official-updates"><h2>${en ? 'First-party capability and reliability changes, not invented breakthroughs' : '官方能力与可靠性更新：不把维护活动硬说成突破'}</h2>${table(en ? ['RELEASE / UTC', 'REPORTED CHANGE', 'SA ACTION'] : ['版本 / UTC', '上游报告的变化', '架构师行动'], report.official_updates.map(item => [
    `<a href="${esc(item.source_url)}">${esc(item.repository)}@${esc(item.tag)}</a><br>${esc(item.published_at)}`,
    esc(text(item.finding, en)), esc(text(item.action, en))]))}<p>anonymized_reported · independently_reproduced=false</p></section>`;
}

function architecture(topic, en) {
  const lines = topic.architecture.map((lane, index) => {
    const y = 160 + index * 205;
    const nodes = lane.nodes.map((node, at) => {
      const x = 95 + at * 480;
      return `<rect x="${x}" y="${y + 60}" width="430" height="80" rx="10" fill="#ffffff" stroke="#919191"/><text x="${x + 215}" y="${y + 107}" text-anchor="middle" font-size="21">${esc(text(node, en))}</text>${at < lane.nodes.length - 1 ? `<path d="M${x + 432} ${y + 100}h44" stroke="#b11f4b" stroke-width="3" marker-end="url(#arrow)"/>` : ''}`;
    }).join('');
    return `<rect x="65" y="${y}" width="1470" height="170" rx="14" fill="#f5f5f5" stroke="#dedede"/><text x="90" y="${y + 35}" font-size="25" font-weight="700">${esc(text(lane.lane, en))}</text>${nodes}${index < topic.architecture.length - 1 ? `<path d="M800 ${y + 174}v25" stroke="#b11f4b" stroke-width="3" marker-end="url(#arrow)"/>` : ''}`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1120" viewBox="0 0 1600 1120" role="img" aria-labelledby="title description"><title id="title">${esc(text(topic.finding, en))}</title><desc id="description">${esc(en ? 'Conceptual enterprise integration, not a deployed system. Component boxes are labels, not vendor icons. Solid arrows show task/result flow, not network-policy enforcement.' : '企业集成参考图，不是已部署系统。方框是组件标签，不是厂商图标。实线表示任务与结果流，不代表网络策略强制执行。')}</desc><defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="none" stroke="#b11f4b"/></marker></defs><rect width="1600" height="1120" fill="#f7f4ef"/><g fill="#242424" font-family="Segoe UI,Arial,sans-serif"><text x="65" y="65" font-size="35" font-weight="700">${esc(topic.repository)} · ${en ? 'Enterprise integration reference' : '企业集成参考架构'}</text><text x="65" y="113" font-size="23">${esc(en ? 'Reported capabilities; proposed enterprise controls; independently_reproduced=false' : '上游能力整理 + 建议企业控制；independently_reproduced=false')}</text>${lines}<text x="65" y="1030" font-size="22">${esc(en ? 'Keep business authority outside model decisions. Verify the final state in the system of record.' : '业务授权独立于模型判断；最终结果由业务系统独立读回验证。')}</text><text x="65" y="1070" font-size="20">${esc(en ? 'No model/product execution, benchmark, cloud quote or production SLA is claimed.' : '未宣称执行产品/模型、完成性能基准、取得云报价或满足生产 SLA。')}</text></g></svg>\n`;
}

function matrix(topic, en) {
  return table(en ? ['OPTION / POSITION', 'USE CASE', 'INTEGRATION', 'OPERATIONS', 'LICENSE', 'TCO'] :
    ['方案 / 定位', '应用场景', '集成成本', '运维复杂度', '协议许可', 'TCO'], topic.matrix.map(row =>
    [`<strong>${esc(row.name)}</strong><br>${esc(text(row.position, en))}`, ...['fit', 'integration', 'operations', 'license', 'cost'].map(key => esc(text(row[key], en)))]));
}

function budgetTable(econ, en) {
  return table(en ? ['SYNTHETIC PATH', 'HUMAN HANDLING', 'OPERATIONS', 'SETUP / MONTH', 'OTHER ASSUMPTION', 'TOTAL / MONTH'] :
    ['合成路径', '残留人工', '运维人工', '初建摊销 / 月', '其他成本假设', '月 TCO'],
  econ.paths.map(item => [esc(text(item.label, en)), money(item.residual_labor_usd), money(item.operations_usd),
    money(item.amortized_setup_usd), money(item.infrastructure_model_license_usd_monthly), `<strong>${money(item.monthly_total_usd)}</strong>`]));
}

function shell(title, body, en) {
  return `<!doctype html><html lang="${en ? 'en' : 'zh-CN'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src 'self' data:"><script>(()=>{const param=new URLSearchParams(window.location.search).get("scoutTheme");const theme=param||(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.setAttribute("data-theme",theme);})();</script><title>${esc(title)}</title><style>${theme}.checklist{list-style:none;padding:0}.checklist li{margin:12px 0}.provenance{font-size:14px;color:var(--cp-text-soft)}pre{white-space:pre-wrap;overflow-wrap:anywhere}img{max-width:100%;height:auto}</style></head><body><main>${body}</main></body></html>\n`;
}

function topicHtml(topic, report, en) {
  const suffix = en ? '.en' : '';
  return shell(text(topic.title, en), `<nav><a href="workbench${suffix}.html">Radar</a><a href="${topic.id}${en ? '' : '.en'}.html">${en ? '中文' : 'English'}</a><a href="${topic.id}.faq${suffix}.md">Markdown / Mermaid</a><a href="${topic.id}.cards${suffix}.html">7-Card</a><a href="${topic.id}.report.json">report.json</a></nav><p class="tag">ROUND ${topic.round} · ${esc(topic.repository)} · APPLICATION / ARCHITECTURE / SELECTION</p><h1>${esc(text(topic.title, en))}</h1><div class="notice">${esc(en ? 'Architecture and selection assessment, not a model benchmark. Reported capabilities / synthetic economics; product_independently_reproduced=false. Product latency, quality and vendor quotes are not measured.' : '应用架构与选型评审，不是模型 benchmark。上游能力整理 / 合成经济情景；product_independently_reproduced=false。未测产品延迟、质量与供应商报价。')}</div><section><h2>01 · ${en ? 'Executive summary' : '核心结论速览'}</h2>${topic.summary.map(item => `<p>${esc(text(item, en))}</p>`).join('')}</section><section><h2>02 · ${en ? 'Customer and architect Q&A' : '客户与架构师 Q&A'}</h2>${topic.qa.map(item => `<h3>${esc(text(item.q, en))}</h3><p>${esc(text(item.a, en))}</p>`).join('')}</section><section><h2>03 · ${en ? 'Decision, integration and business flow' : '选型、集成与业务流图解'}</h2>${architecture(topic, en)}<p>${en ? 'Three Mermaid diagrams are preserved in the Markdown FAQ; no external renderer is loaded.' : '三张 Mermaid 图完整保留在 Markdown FAQ；本页不加载外部渲染器。'}</p>${['decision_mermaid', 'architecture_mermaid', 'sequence_mermaid'].map(key => `<details><summary>${esc(key)}</summary><pre>${esc(topic[key])}</pre></details>`).join('')}</section><section><h2>04 · ${en ? 'Open-source and managed-service decision matrix' : '开源与托管服务横向选型矩阵'}</h2>${matrix(topic, en)}</section><section><h2>05 · ${en ? 'Synthetic TCO, not measured ROI' : '合成 TCO 推演，不是实测 ROI'}</h2><p>${esc(text(topic.economics.disclaimer, en))}</p><p>${en ? 'Assumed monthly units' : '假设月任务量'}: ${report.economics.units_monthly}; ${en ? 'manual handling' : '人工基线'}: ${report.economics.baseline_minutes_per_unit} min/unit; ${en ? 'labor' : '人工单价'}: ${money(report.economics.labor_usd_per_hour)}/h; ${en ? 'setup amortization' : '初建摊销'}: ${report.economics.amortization_months} months. ${en ? 'Manual monthly baseline' : '纯人工月基线'}: ${money(report.economics.manual_monthly_usd)}.</p>${budgetTable(report.economics, en)}<pre>${en ? 'TCO = residual human hours × labor rate + operations hours × rate\\n    + setup hours × rate / amortization months + other assumed monthly costs' : 'TCO = 残留人工小时 × 时薪 + 运维小时 × 时薪\\n    + 初建小时 × 时薪 / 摊销月数 + 其他月成本假设'}</pre><p>${en ? 'Break-even is against this manual baseline, not a claim that one vendor is cheaper. Any omitted risk, failure or governance cost changes the answer.' : '盈亏平衡只相对此处人工基线，不代表某供应商更便宜；遗漏的风险、失败与治理成本都会改变答案。'}</p>${table(en ? ['PATH', 'BREAK-EVEN UNITS/MONTH', 'ACTUAL SAVINGS'] : ['路径', '假设盈亏平衡任务量/月', '真实节省'], report.economics.paths.map(item => [esc(text(item.label, en)), item.break_even_units_monthly === null ? 'not_measured' : item.break_even_units_monthly.toFixed(2), 'not_measured']))}</section><section><h2>06 · ${en ? 'Enterprise introduction and architecture checklist' : '企业引入与架构评审 Checklist'}</h2><ul class="checklist">${topic.checklist.map(item => `<li>☐ ${esc(text(item, en))}</li>`).join('')}</ul></section><section><h2>${en ? 'Sources and evidence boundary' : '来源与证据边界'}</h2><p class="provenance">source_head: ${esc(report.source_pin.source_head)} · ${esc(report.source_pin.license || 'license_review_required')} · ${esc(report.sealed_at_bjt)}</p>${topic.sources.map(item => `<p><a href="${esc(item.url)}">${esc(item.label)}</a></p>`).join('')}<p>${en ? 'Original analysis; upstream code, screenshots, logos and benchmark datasets are not redistributed. Component labels are not hand-drawn service icons.' : '本页为原创选型分析，未复制分发上游代码、截图、Logo 或 benchmark 数据集；组件标签不是手绘服务图标。'}</p></section>`, en);
}

function topicMarkdown(topic, report, en) {
  const s = en ? '.en' : '';
  const parts = [`# ${text(topic.title, en)}`, `> ${en ? 'Language: English' : '语言：中文'} | [${en ? '中文' : 'English'}](${topic.id}.faq${en ? '' : '.en'}.md) | [H5](${topic.id}${s}.html) | [7-Card](${topic.id}.cards${s}.html)`,
    `> anonymized_reported / synthetic · product_independently_reproduced=false · source_head: \`${report.source_pin.source_head}\``,
    `## 01 · ${en ? 'Executive summary' : '核心结论速览'}`, ...topic.summary.map(item => text(item, en)),
    `## 02 · ${en ? 'Customer and architect Q&A' : '客户与架构师 Q&A'}`,
    ...topic.qa.flatMap(item => [`### ${text(item.q, en)}`, text(item.a, en)]),
    `## 03 · ${en ? 'Visual decision and architecture guide' : '直观可视化图解'}`,
    ...['decision_mermaid', 'architecture_mermaid', 'sequence_mermaid'].map(key => '```mermaid\n' + topic[key] + '\n```'),
    `![${topic.repository}](${topic.id}.architecture${s}.svg)`,
    `## 04 · ${en ? 'Decision matrix' : '横向选型决策矩阵'}`,
    en ? '| Option / position | Use case | Integration | Operations | License | TCO |' : '| 方案 / 定位 | 适用场景 | 集成成本 | 运维复杂度 | 协议许可 | TCO |',
    '|---|---|---|---|---|---|',
    ...topic.matrix.map(row => `| ${row.name}: ${text(row.position, en)} | ${['fit', 'integration', 'operations', 'license', 'cost'].map(key => text(row[key], en).replace(/\|/g, '&#124;')).join(' | ')} |`),
    `## 05 · ${en ? 'Synthetic economics and seven-card report' : '合成定量收益 / TCO 与七卡报告'}`,
    text(topic.economics.disclaimer, en),
    `${en ? 'Assumptions' : '假设'}: ${report.economics.units_monthly} units/month × ${report.economics.baseline_minutes_per_unit} min/unit × ${money(report.economics.labor_usd_per_hour)}/h. ${en ? 'Manual baseline' : '人工基线'}: ${money(report.economics.manual_monthly_usd)}/month. ${en ? 'Setup amortization' : '初建摊销'}: ${report.economics.amortization_months} months.`,
    en ? '| Synthetic path | Residual minutes/unit | Operations hours/month | Setup hours | Other assumed cost/month | Monthly TCO | Opportunity vs manual |' : '| 合成路径 | 残留分钟/单 | 运维小时/月 | 初建小时 | 其他月成本假设 | 月 TCO | 相对人工机会差额 |',
    '|---|---:|---:|---:|---:|---:|---:|',
    ...report.economics.paths.map(item => `| ${text(item.label, en)} | ${item.residual_minutes_per_unit} | ${item.operations_hours_monthly} | ${item.setup_hours} | ${money(item.infrastructure_model_license_usd_monthly)} | ${money(item.monthly_total_usd)} | ${money(item.opportunity_vs_manual_usd)} |`),
    '```text\nTCO = volume * residual_minutes / 60 * labor_rate\n    + operations_hours * labor_rate\n    + setup_hours * labor_rate / amortization_months\n    + other_assumed_monthly_costs\n```',
    en ? 'These are sensitivity inputs, not vendor comparisons established by measurement. Success rate, latency, confidence, actual quote and actual savings: null.' : '这些是敏感性分析输入，不是测量得出的供应商对比。成功率、延迟、置信度、实际报价与真实节省：null。',
    `## 06 · ${en ? 'Enterprise introduction checklist' : '企业引入与架构评审 Checklist'}`,
    ...topic.checklist.map(item => '- [ ] ' + text(item, en)),
    `## ${en ? 'Sources and provenance' : '来源与口径'}`,
    ...topic.sources.map(item => `- [${item.label}](${item.url})`),
    `[${en ? 'Sealed report' : '封存报告'}](${topic.id}.report.json) · ${report.sealed_at_bjt}`,
    en ? 'Original analysis, not a redistribution of upstream code, screenshots or benchmark datasets.' : '原创分析，不重新分发上游代码、截图或 benchmark 数据集。'];
  return parts.join('\n\n') + '\n';
}

function topicCards(topic, report, en) {
  const t = (zh, eng) => en ? eng : zh;
  const callout = value => `<div class="callout">${value}</div>`;
  const pending = t('未运行；不是失败或零延迟', 'Not executed; neither failure nor zero latency');
  const pages = [
    {eye: 'HANDS-ON · ENTERPRISE SELECTION', title: esc(text(topic.finding, en)), body:
      `<div class="workbench"><div><h3>${t('业务场景', 'Business task')}</h3><p>${esc(text(topic.acceptance_cases[0].case, en))}</p><p>${t('先接口，再界面', 'API before GUI')}</p></div><div><h3>${t('结构化评审输入', 'Review input')}</h3><pre>${esc(JSON.stringify({repository: topic.repository, evidence: 'pinned upstream', run_product: false}, null, 2))}</pre></div><div><h3>${t('证据边界', 'Evidence boundary')}</h3><p>Latency: null<br>Tokens: null<br>Confidence: null</p></div></div>${callout(t('架构选型评审，不是模型 benchmark。没有调用产品或模型，也没有云报价。', 'Architecture selection assessment, not a model benchmark. No product/model execution or cloud quote.'))}${callout('anonymized_reported / synthetic · independently_reproduced=false')}`},
    {eye: 'SCENARIO: CONTROLLED BUSINESS TRIAL', title: t('先分清“可试点”与“可自动提交”', 'Separate trial eligibility from authority to commit'), body:
      `<blockquote>${esc(text(topic.acceptance_cases[0].task, en))}</blockquote>${topic.acceptance_cases.map(item => `<div class="decision"><span class="pill">${text(item.expected, en).includes('✕') ? 'Send to a human' : 'Confirm'}</span><strong>${esc(text(item.case, en))}</strong> <code>choice</code><p>${esc(text(item.expected, en))}</p><small>${t('拟议验收要求，未执行；confidence=null', 'Proposed acceptance requirement, not executed; confidence=null')}</small></div>`).join('')}${callout(t('不绘概率条：没有概率测量。模型建议不授予业务权限。', 'No probability bars: probabilities were not measured. Model suggestions confer no business authority.'))}`},
    {eye: 'WHAT I TESTED', title: t('三个验收情景已定义，产品执行仍待验证', 'Three acceptance scenarios defined; product execution pending'), body:
      table(['SCENARIO', 'QUESTION / TASK', 'MODEL ANSWER', 'ACTION'], topic.acceptance_cases.map(item => [esc(text(item.case, en)), esc(text(item.task, en)), 'not_executed', esc(text(item.expected, en))])) +
      callout(t('✕ 表示拟拦截的越权请求，不是已测模型失误。没有产品命中率或自动化率。', '✕ marks a request that should be denied, not an observed model error. No product accuracy or automation rate.')) +
      callout(t('采集实测只覆盖公共元数据与日徽标快照；不代表产品运行验收。', 'Measured collection covers public metadata and captured daily badges, not product runtime acceptance.'))},
    {eye: 'UNDER THE HOOD', title: t('任务提案和业务授权必须分离', 'Task proposals and business authority must remain separate'), body:
      `<pre class="dark">${esc(JSON.stringify({task: text(topic.acceptance_cases[0].case, true), source_revision: report.source_pin.source_head, execution_authority: 'scoped_service_identity', final_authority: 'existing_business_system'}, null, 2))}</pre><p class="arrow">↓ ${t('建议的企业边界；不是声称已部署的代码', 'Proposed enterprise boundary; not deployed code')}</p><pre class="dark">request → identity / policy\n        → bounded execution\n        → independent readback\n        → human / business approval\n        → authorized system outcome</pre>${callout(t('保留系统记录、租户权限与审批凭证；不要用模型自述代替最终状态。', 'Preserve systems of record, tenant authority and approval evidence; do not substitute a model claim for final state.'))}`},
    {eye: 'ROBUSTNESS CHECK', title: t('上下文、权限与重复请求变化仍需实测', 'Changed context, permissions and duplicate requests still need testing'), body:
      table(['QUESTION / ANSWER', 'ORIGINAL', 'PERTURBED', 'CHANGE (PTS)'], [
        [t('输入/上下文变化', 'Input/context change'), 'not_executed', 'not_executed', 'null'],
        [t('身份/会话失效', 'Expired identity/session'), 'not_executed', 'not_executed', 'null'],
        [t('重复请求/恢复', 'Duplicate request/recovery'), 'not_executed', 'not_executed', 'null']]) +
      callout(t('缺少实测时不填零、不宣称“鲁棒”。把这些场景纳入同一业务验收集。', 'Do not fill missing measurements with zero or claim robustness. Include these scenarios in the same business acceptance set.'))},
    {eye: 'LATENCY', title: t('没有运行产品，因此没有可信延迟条形图', 'No product run means no defensible latency bars'), body:
      table(['PATH', 'MEDIAN', 'P95', 'REPEATS'], topic.economics.paths.map(item => [esc(text(item.label, en)), 'null', 'null', 'not_executed'])) +
      callout(pending) + callout(t('后续用相同任务与目标环境测量端到端耗时，纳入等待、复核和失败返工；不要拿本地 JSON 处理时间代替产品延迟。', 'Measure end-to-end time with the same tasks and target environment, including waiting, review and rework. Local JSON-processing time is not product latency.'))},
    {eye: 'MY TAKE', title: t('按接口、团队与治理成本选择，不按 Star 采购', 'Choose by interface, team and governance cost, not stars'), body:
      `<div class="fit"><div><h3>✅ Good fit</h3><p>${esc(text(topic.selection_bounds.good, en))}</p></div><div><h3>⛔ Not for</h3><p>${esc(text(topic.selection_bounds.avoid, en))}</p></div></div><div class="dark">${esc(topic.repository)} · ${esc(report.source_pin.license || 'license_review_required')}<p>product_independently_reproduced=false<br>Latency / confidence / actual quote: null</p></div>${callout(t('合成月 TCO：', 'Synthetic monthly TCO: ') + report.economics.paths.map(item => `${esc(item.id)} ${money(item.monthly_total_usd)}`).join(' · ') + t('。不是供应商价格或真实节省。', '. Not vendor prices or actual savings.'))}`}
  ];
  return renderDeck(pages, en, `${topic.repository} · ${t('应用与选型七卡', 'application and selection cards')}`, {
    footer: 'REPORTED CAPABILITIES · SYNTHETIC ECONOMICS · NOT A MODEL BENCHMARK'
  });
}

function rankingTable(report, en, velocity) {
  const rows = velocity ? report.velocity_top8 : report.top15;
  return table(en ? ['RANK', 'REPOSITORY', 'TODAY BADGE / EXACT 24H', 'APPLICATION', 'ARCHITECT CONCERN', 'SELECTION'] :
    ['排名', '仓库', '今日徽标 / 精确24h', '业务应用', '架构师为何关注', '选型建议'],
  rows.map((row, i) => [`#${velocity ? 'V' : ''}${i + 1}`, `<a href="https://github.com/${esc(row.repo)}">${esc(row.repo)}</a>`,
    `${row.stars_today_badge === null ? 'null' : '+' + row.stars_today_badge}<br>24h: null`, ...['use', 'concern', 'selection'].map(key => esc(text(row[key], en)))]));
}

function summarySvg(report, en) {
  const max = Math.max(...report.velocity_top8.map(row => row.stars_today_badge));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="1400" viewBox="0 0 1800 1400" role="img" aria-labelledby="title desc"><title id="title">${en ? 'Fastest-rising daily badges in the selected enterprise AI pool' : '企业 AI 筛选池当日徽标飙升榜'}</title><desc id="desc">Reported stars-today badges, not exact 24-hour growth, quality scores or a global ranking. Bars scale directly from the sealed report.</desc><rect width="1800" height="1400" fill="#f7f4ef"/><g font-family="Segoe UI,Arial,sans-serif" fill="#242424"><text x="70" y="80" font-size="40" font-weight="700">${en ? 'Enterprise AI: daily-badge velocity, not exact 24h growth' : '企业 AI：日徽标飙升，不冒充精确 24h 增长'}</text><text x="70" y="133" font-size="24">${report.shift_date} · ${en ? '15 selected candidates / 3 Trending pages / 8 risers' : '15 个筛选候选 / 3 个 Trending 页面 / 8 个飙升项'}</text>${report.velocity_top8.map((row, i) => {
    const y = 210 + i * 105;
    return `<text x="70" y="${y + 25}" font-size="25">#V${i + 1}</text><text x="170" y="${y + 25}" font-size="25">${esc(row.repo)}</text><rect x="780" y="${y}" width="${row.stars_today_badge / max * 740}" height="31" fill="#3B82F6"/><text x="1550" y="${y + 25}" font-size="27" font-weight="700">+${row.stars_today_badge}</text><text x="170" y="${y + 60}" font-size="21" fill="#5c5c5c">${esc(text(row.use, en))} · exact 24h: null</text>`;
  }).join('')}<rect x="70" y="1090" width="1660" height="225" rx="14" fill="#0F172A"/><text x="100" y="1140" font-size="27" fill="#ffffff">${en ? 'P0: interface choice → scoped execution → business approval → independent readback' : 'P0：接口选型 → 受限执行 → 业务审批 → 独立读回'}</text><text x="100" y="1190" font-size="23" fill="#CBD5E1">${en ? 'Agent sandbox and target desktop are separate authority boundaries.' : 'Agent 沙箱与目标桌面是两个权限边界；热度不是投产验收。'}</text><text x="100" y="1240" font-size="22" fill="#CBD5E1">${en ? 'measured: collection · anonymized_reported: daily badge · no exact t−24h baseline' : 'measured：采集 · anonymized_reported：日徽标 · 缺少精确 t−24h 基线'}</text><text x="100" y="1280" font-size="22" fill="#CBD5E1">report.json · product_independently_reproduced=false</text></g></svg>\n`;
}

function observedSvg(report, en) {
  const rows = report.observed_velocity.rows;
  const positive = rows.map(row => row.sampled_stars_per_hour).filter(value => value !== null && value > 0);
  const max = positive.length ? Math.max(...positive) : null;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="1320" viewBox="0 0 1800 1320" role="img" aria-labelledby="title desc"><title id="title">${en ? 'New repositories: measured velocity within the observed window' : '新仓：观测窗口内的实测增长速度'}</title><desc id="desc">Two timestamped REST totals per repository. Positive-rate bars only. Missing and nonpositive values are labeled, not plotted as positive bars. Not exact 24-hour growth, an event audit, a forecast or a global ranking.</desc><rect width="1800" height="1320" fill="#f7f4ef"/><g font-family="Segoe UI,Arial,sans-serif" fill="#242424"><text x="70" y="80" font-size="39" font-weight="700">${en ? 'New repositories: actual endpoints, no 24h extrapolation' : '新仓飙升：保留真实端点，不外推 24h'}</text><text x="70" y="135" font-size="23">${esc(report.observed_velocity.before_file)} → ${esc(report.observed_velocity.after_file)}</text>${rows.map((row, i) => {
    const y = 215 + i * 105;
    return `<text x="70" y="${y + 22}" font-size="24">#N${i + 1}</text><text x="170" y="${y + 22}" font-size="24">${esc(row.repo)}</text>${row.sampled_stars_per_hour > 0 ? `<rect x="835" y="${y}" width="${row.sampled_stars_per_hour / max * 630}" height="28" fill="#3B82F6"/>` : ''}<text x="1490" y="${y + 22}" font-size="27" font-weight="700">${row.sampled_stars_per_hour?.toFixed(2) ?? 'null'}/h</text><text x="170" y="${y + 60}" font-size="21" fill="#5c5c5c">Δ ${row.observed_net_star_delta ?? 'null'} / ${row.interval_hours?.toFixed(4) ?? 'null'} h · ${row.before_stars ?? 'null'} → ${row.after_stars ?? 'null'} stars · exact 24h: null</text>`;
  }).join('')}<rect x="70" y="1110" width="1660" height="130" rx="14" fill="#0F172A"/><text x="100" y="1160" font-size="24" fill="#ffffff">${en ? 'Eight selected repositories; intervals differ slightly and are explicit in observed-velocity.json.' : '人工筛选的八仓库池；各行窗口略有差异，精确时间保留在 observed-velocity.json。'}</text><text x="100" y="1205" font-size="23" fill="#CBD5E1">${en ? 'Zero is an observed zero net difference. Missing values remain null. Popularity does not establish trust.' : '零值是观测净差为零；缺失仍为 null。热度不能证明可信与投产条件。'}</text></g></svg>\n`;
}

function build(shift) {
  assert.match(shift, /^\d{4}-\d{2}-\d{2}$/);
  const dir = path.join(radar, 'nightly', shift), evidenceDir = path.join(radar, 'evidence', shift);
  const editorial = read(path.join(dir, 'editorial.json'));
  assert.equal(editorial.shift_date, shift);
  const ranking = buildRanking(editorial, evidenceDir);
  const pins = [editorial.source_pins, ...(editorial.additional_source_pins || [])]
    .flatMap(file => read(path.join(evidenceDir, file)).records);
  const topics = fs.readdirSync(dir).filter(name => /^r\d+-[\w-]+\.json$/.test(name)).map(name => read(path.join(dir, name))).sort((a, b) => a.round - b.round);
  assert.ok(topics.length, 'At least one independent topic is required');
  const reports = topics.map(topic => {
    const pin = pins.find(item => item.full_name === topic.repository);
    assert.ok(pin, `${topic.repository}: missing immutable public source pin`);
    const fingerprint = hash(JSON.stringify({topic, pin}));
    const file = path.join(dir, `${topic.id}.report.json`);
    const previous = fs.existsSync(file) ? read(file) : null;
    const report = {schema_version: 'enterprise-selection-study/1', shift_date: shift, round: topic.round,
      topic: topic.id, repository: topic.repository, input_sha256: fingerprint,
      sealed_at_bjt: previous?.input_sha256 === fingerprint ? previous.sealed_at_bjt : bjt(), source_pin: pin,
      provenance: {upstream: 'anonymized_reported', economics: 'synthetic'},
      product_independently_reproduced: false, product_runtime: {executed: false, latency_ms: null, accuracy: null, confidence: null, model_tokens: null},
      acceptance_cases: topic.acceptance_cases, economics: economics(topic.economics), sources: topic.sources};
    json(file, report);
    for (const en of [false, true]) {
      const s = en ? '.en' : '';
      write(path.join(dir, `${topic.id}${s}.html`), topicHtml(topic, report, en));
      write(path.join(dir, `${topic.id}.faq${s}.md`), topicMarkdown(topic, report, en));
      write(path.join(dir, `${topic.id}.architecture${s}.svg`), architecture(topic, en));
      write(path.join(dir, `${topic.id}.cards${s}.html`), topicCards(topic, report, en));
    }
    return report;
  });
  json(path.join(dir, 'report.json'), ranking);
  json(path.join(dir, 'observed-velocity.json'), ranking.observed_velocity);
  json(path.join(dir, 'round-index.json'), {shift_date: shift, rounds: topics.map(topic => ({
    round: topic.round, id: topic.id, repository: topic.repository, zh: `${topic.id}.html`, en: `${topic.id}.en.html`
  }))});
  for (const en of [false, true]) {
    const s = en ? '.en' : '';
    const topicLinks = topics.map(topic => `<p><strong>Round ${topic.round} · ${esc(topic.repository)}</strong><br><a href="${topic.id}${s}.html">${esc(text(topic.title, en))}</a> · <a href="${topic.id}.cards${s}.html">7-Card</a></p>`).join('');
    const archives = fs.readdirSync(path.join(radar, 'nightly')).filter(name => name !== shift &&
      /^\d{4}-\d{2}-\d{2}$/.test(name) && fs.existsSync(path.join(radar, 'nightly', name, `workbench${s}.html`)))
      .sort().reverse().slice(0, 3).map(name => `<a href="workshops/github-trending-radar/nightly/${name}/workbench${s}.html">${name}</a>`).join(' · ');
    const discovery = table(['#', 'REPOSITORY', 'STARS', en ? 'AGE / DAYS' : '年龄/天', en ? 'LIFETIME STARS/DAY' : '生涯均值Star/天', 'EXACT 24H / SLOPE', 'LICENSE'], ranking.new_repository_discovery.rows.map((row, i) => [
      `#B${i + 1}`, `<a href="${esc(row.url)}">${esc(row.full_name)}</a>`, row.stargazers_count, row.age_days.toFixed(3),
      row.lifetime_average_stars_per_day.toFixed(2), 'null / null', esc(row.license_review_required ? 'license_review_required' : row.license)]));
    const body = `<nav><a href="../../../../${en ? '' : 'zh-'}github-radar.html">Radar</a><a href="workbench${en ? '' : '.en'}.html">${en ? '中文' : 'English'}</a><a href="report.json">${en ? 'Evidence' : '封存证据'}</a><a href="summary${s}.svg">SVG</a></nav><p class="tag">${shift} · ENTERPRISE APPLICATIONS / ARCHITECTURE / SELECTION</p><h1>${en ? 'Use popularity to choose a pilot, not authorize production' : '用热度发现试点，不用热度代替投产评审'}</h1><div class="notice">${esc(text(ranking.scope, en))}<p>${en ? 'Daily badge: reported. Exact 24h delta/rate: null. No model benchmark or product execution is implied.' : '日徽标：上游 reported。精确 24h 增量/增长率：null。不暗示完成模型 benchmark 或产品运行。'}</p></div><section id="fastest-rising"><h2>${en ? 'Fastest-rising daily badges · #V1–#V8' : '🚀 当日热度提升最快榜单 · #V1–#V8'}</h2>${rankingTable(ranking, en, true)}</section><section id="top15"><h2>Top 15 · ${en ? 'Enterprise-related selected pool' : '企业相关筛选池'}</h2>${rankingTable(ranking, en, false)}<p>${esc(text(ranking.exclusions, en))}</p></section><section id="new-repositories"><h2>${en ? 'New repositories: discovery proxy, not recent growth' : '新仓黑马：先看发现代理，不伪造近期斜率'}</h2>${discovery}<p>${en ? 'Lifetime stars divided by exact age is a discovery proxy. Recent slope and 24h growth remain null until observations support them. The pool is selected, not exhaustive; public visibility and stars do not establish trust.' : '总 Star / 精确仓龄只是发现代理。近期斜率与 24h 增长在证据不足时保持 null。该池为人工筛选，不完整；公开可见和高 Star 不等于可信。'}</p></section><section id="p0"><h2>${en ? 'High-priority SA action items' : '🚨 架构选型与应用落地 P0 行动清单'}</h2>${ranking.p0_actions.map(item => `<p><strong>${item.id}</strong> ${esc(text(item, en))}</p>`).join('')}</section><section><h2>${en ? 'Independent application and selection FAQs' : '独立应用场景与选型 FAQ 专题'}</h2>${topicLinks}</section><section><h2>${en ? 'Evidence and licenses' : '证据与许可'}</h2><p>${en ? 'Every row retains its capture timestamp, source URL and SHA-256. REST totals and page totals may differ because collection times differ. Licenses are metadata observations, not legal clearance.' : '每行保留采集时间、源 URL 与 SHA-256。REST 总量与页面总量可能因采集时间不同而不同。许可是元数据观察，不是法务放行。'}</p></section>`;
    const declines = ranking.observed_velocity.rows.filter(row => row.observed_net_star_delta < 0);
    const declineNote = declines.length ? `<aside class="notice"><strong>${en ? `${declines.length} selected repository has an observed net star decline.` : `本窗口有 ${declines.length} 个筛选仓库出现总 Star 净回落。`}</strong> ${en ? 'The two REST totals do not establish the cause, individual star events, quality or manipulation. Negative values remain negative; they are not missing values or positive bars.' : '两次 REST 总量无法证明原因、逐次 Star 事件、项目质量或人为操纵。负值保持为负，不改成缺失或正向柱形。'} <a href="observed-velocity-initial.json">${en ? 'Immutable first window' : '初次窗口封存数据'}</a></aside>` : '';
    const discoveryNote = `<aside class="notice">${en ? 'The discovery table retains initial collection totals and exact ages; it is not a live counter. Current observed changes are shown separately above.' : '新仓发现表保留初次采集的总量与精确仓龄，不是实时计数器；较新窗口的净变化另列于上方。'}</aside>`;
    const enhanced = body.replace('<section id="top15">', closingMarkup(ranking, en) + observedMarkup(ranking, en) + declineNote + '<section id="top15">')
      .replace('<section id="new-repositories">', discoveryNote + '<section id="new-repositories">')
      .replace('<section id="p0">', updatesMarkup(ranking, en) + '<section id="p0">');
    write(path.join(dir, `workbench${s}.html`), shell(en ? 'Enterprise AI Radar' : '企业 AI 应用雷达', enhanced, en));
    write(path.join(dir, `summary${s}.svg`), summarySvg(ranking, en));
    write(path.join(dir, `observed-velocity${s}.svg`), observedSvg(ranking, en));
    write(path.join(radar, `cards${s}.html`), topicCards(topics[0], reports[0], en));
    const homepage = path.join(root, `${en ? '' : 'zh-'}github-radar.html`);
    let html = fs.readFileSync(homepage, 'utf8');
    const marker = /<!-- nightly-radar-current:start -->[\s\S]*?<!-- nightly-radar-current:end -->/;
    assert.match(html, marker, 'Existing current-radar insertion marker is required');
    const base = `workshops/github-trending-radar/nightly/${shift}/`;
    const current = `<section class="panel-box" id="nightly-radar-current"><p><strong>${shift} · ${en ? 'CURRENT EVIDENCE / RESEARCH' : '本班证据 / 应用选型研究'}</strong></p><h2>${en ? '15 candidates, 8 daily-badge risers; exact 24h growth remains unknown' : '15 个候选、8 个日徽标飙升项；精确 24h 增长仍未知'}</h2><p>${esc(text(ranking.scope, en))}</p><p><a href="${base}workbench${s}.html">${en ? 'Open current workbench and P0 actions' : '打开本班工作台与 P0 行动'}</a> · <a href="${base}${topics[0].id}${s}.html">NOCA FAQ</a> · <a href="${base}${topics[0].id}.cards${s}.html">7-Card</a> · <a href="${base}summary${s}.svg">SVG</a> · <a href="${base}report.json">${en ? 'Evidence' : '证据'}</a></p>${rankingTable(ranking, en, true)}<p>${en ? 'Earlier material is historical, not current-shift output. Previous workbenches:' : '旧资料是历史归档，不计入本班成果。往期工作台：'} ${archives}</p></section>`;
    const observedCallout = `<p><strong>${en ? 'Measured new-repository window:' : '新仓实测窗口榜：'}</strong> <a href="${base}workbench${s}.html#observed-velocity">${en ? 'Exact endpoints and net stars/hour' : '精确端点与观测净增 Star/小时'}</a> · <a href="${base}observed-velocity${s}.svg">SVG</a>. ${en ? 'Not exact 24h growth.' : '不是精确 24h 增长。'}</p>`;
    html = html.replace(marker, `<!-- nightly-radar-current:start -->${current.replace('</section>', observedCallout + '</section>')}<!-- nightly-radar-current:end -->`)
      .replace(/(<title>[^<]*? · )\d{4}-\d{2}-\d{2}(<\/title>)/, `$1${shift}$2`);
    write(homepage, html);
  }
  console.log(JSON.stringify({shift, candidates: ranking.top15.length, risers: ranking.velocity_top8.length,
    rounds: topics.map(topic => topic.id), product_executed: false}, null, 2));
}

if (require.main === module) build(process.argv[2]);
module.exports = {economics, buildRanking, architecture, build};

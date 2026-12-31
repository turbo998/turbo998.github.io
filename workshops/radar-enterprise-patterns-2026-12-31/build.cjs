const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const {architecture, cards, htmlShell, topicMarkdown, tco} = require('../../scripts/build-radar-shift.cjs');
const root = __dirname;
const read = name => JSON.parse(fs.readFileSync(path.join(root, name), 'utf8'));
const sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const escape = text => String(text).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const local = (value, en) => value[en ? 'en' : 'zh'];

function breakEven(model, first, second) {
  const cost = item => ({
    fixed: (item.ops_hours + item.setup_hours / model.amortization_months) * model.labor_usd_per_hour + item.runtime_usd + item.model_usd + item.license_usd,
    variable: item.human_hours_per_task * model.labor_usd_per_hour
  });
  const a = cost(model.paths[first]), b = cost(model.paths[second]);
  const divisor = a.variable - b.variable;
  return {first, second, fixed_first: a.fixed, fixed_second: b.fixed, variable_first: a.variable,
    variable_second: b.variable, equal_cost_volume: divisor === 0 ? null : (b.fixed - a.fixed) / divisor,
    assumptions: 'Synthetic linear scenario; model/runtime/license held fixed in the displayed range, not real scaling prices.'};
}

function renderHtml(topic, en, evidence) {
  const suffix = en ? '.en' : '';
  const totals = tco(topic.tco);
  const point = breakEven(topic.tco, 0, 1);
  const rows = totals.map(item => `<tr><td>${escape(local(item.label,en))}</td><td>${item.monthly_total_usd.toFixed(2)}</td></tr>`).join('');
  const lab=topic.local_lab_file?read(topic.local_lab_file):null;
  const labSection=lab?`<section><h2>${en?'Measured local reference fixtures, not product tests':'本地参考夹具实测，不是产品测试'}</h2><p>${en?'Inputs and provider are synthetic. Counts below are internal fixture ground truth, not observable outcomes in an external service. The unknown business outcome remains HOLD.':'输入和提供方是合成的。下表计数是夹具内部真值，不是外部服务可观测结果；未知业务状态仍保持HOLD。'}</p><div class="table-scroll"><table><thead><tr><th>CASE</th><th>OUTCOME</th><th>FIXTURE CALLS</th><th>FIXTURE EFFECTS</th></tr></thead><tbody>${lab.cases.map(item=>`<tr><td>${escape(item.case)}</td><td>${escape(item.outcome)}</td><td>${item.provider_calls}</td><td>${item.provider_effects}</td></tr>`).join('')}</tbody></table></div><p><a href="${topic.local_lab_file}">${en?'Sealed reference results':'封存参考结果'}</a> · <a href="settlement-lab.cjs">${en?'Original reference implementation':'原创参考实现'}</a></p></section>`:'';
  const body = `<nav><a href="index${suffix}.html">${en?'Study collection':'专题合集'}</a> · <a href="${topic.slug}${en?'':'.en'}.html">${en?'中文':'English'}</a> · <a href="${topic.slug}${suffix}.md">FAQ</a> · <a href="${topic.slug}.cards${suffix}.html">7-Card</a></nav>
<p class="tag">${topic.shift_date} · R${topic.round} · SOURCE REVIEW / SYNTHETIC TCO</p>
<h1>${escape(local(topic.title,en))}</h1><div class="notice">${escape(local(topic.conclusion,en))}</div><p>${escape(local(topic.business,en))}</p>
<section><h2>${en?'Three decisions before the pilot':'试点前的三个选型问题'}</h2>${topic.qa.map((q,i)=>`<details${i===0?' open':''}><summary>Q${i+1} · ${escape(local(q.question,en))}</summary><p>${escape(local(q.answer,en))}</p></details>`).join('')}</section>
<section><h2>${en?'Reference integration, not a deployed system':'参考集成，不是已部署系统'}</h2><img class="architecture" src="${topic.slug}${suffix}.svg" alt="${en?'Reference architecture':'参考架构'}"><p><a href="${topic.slug}${suffix}.svg">${en?'Open HD SVG':'打开高清SVG'}</a> · ${en?'The API Management icon denotes only the optional Azure gateway adapter, not this open-source project.':'API Management图标仅表示可选Azure网关适配，不代表开源项目本身。'}</p></section>
<section><h2>${en?'Compare equivalent layers and accepted outcomes':'按相同层次和验收结果比较'}</h2><div class="table-scroll"><table><thead><tr>${(en?['Option','Use case','Integration','Operations','License','TCO boundary']:['方案','场景','集成','运维','许可','TCO边界']).map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${topic.matrix.map(row=>`<tr>${row.map(cell=>`<td>${escape(typeof cell==='string'?cell:local(cell,en))}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p>${escape(local(topic.tradeoff,en))}</p></section>
<section><h2>${en?'Failure drill: what still needs acceptance':'故障演练：哪些仍需真实验收'}</h2>${topic.pilot_cases.map(item=>`<details><summary>${escape(local(item.name,en))} · not_measured</summary><p>${escape(local(item.expected,en))}</p></details>`).join('')}</section>
${labSection}<section><h2>${en?'Synthetic TCO, not platform prices':'合成TCO，不是平台价格'}</h2><p>${escape(local(topic.tco.explanation,en))}</p><p>${en?'Linear break-even against the first two paths':'前两路径线性情景成本拐点'}: ${point.equal_cost_volume===null?'no finite crossover':point.equal_cost_volume.toFixed(2)} ${en?'tasks/month':'任务/月'}. ${en?'Fixed costs and retained human work are explicit; quality is assumed equal, not measured.':'固定成本与保留人工显式列出；假设同质量，未实测。'}</p>
<label for="volume">${en?'Monthly tasks':'每月任务量'}</label> <input id="volume" type="number" min="1" max="100000" value="${topic.tco.volume}"><div id="results"><table><thead><tr><th scope="col">${en?'Path':'路径'}</th><th scope="col">USD/month</th></tr></thead><tbody>${rows}</tbody></table></div><p id="input-error" role="alert"></p><p>${escape(local(topic.tco.caveat,en))}</p><p><a href="${topic.slug}.report.json">${en?'Sealed assumptions, source pins and crossover':'封存假设、来源与拐点公式'}</a></p></section>
<section><h2>${en?'Architecture acceptance checklist':'架构验收清单'}</h2>${topic.checklist.map(item=>`<p><label><input type="checkbox"> ${escape(local(item,en))}</label></p>`).join('')}<p>${en?'Local-only controls; no input is saved or sent.':'仅本地控件；输入不保存、不发送。'}</p></section>
<section><h2>${en?'Current evidence and capability news':'当前证据与能力动态'}</h2><p>${escape(local(topic.capability_news,en))}</p><p>${en?'GitHub facts':'GitHub事实'}: ${evidence.stars_today_displayed===null?'unknown':`+${evidence.stars_today_displayed}`} ${en?'upstream-defined daily badge':'来源定义的每日徽标'}; ${escape(evidence.sampled_at_bjt)}. ${en?'Not exact 24h growth or adoption proof.':'不是精确24h增幅或采用证明。'}</p>${topic.sources.map(item=>`<p><a href="${escape(item.url)}">${escape(item.label)}</a></p>`).join('')}<p>measured GitHub facts · anonymized_reported capabilities · independently_reproduced=false · synthetic TCO · NOT a model benchmark</p></section>
<script>const model=${JSON.stringify(topic.tco).replace(/</g,'\\u003c')};const labels=${JSON.stringify(totals.map(item=>local(item.label,en))).replace(/</g,'\\u003c')};document.getElementById('volume').addEventListener('input',event=>{const n=event.target.valueAsNumber;const error=document.getElementById('input-error');if(!Number.isSafeInteger(n)||n<1||n>100000){error.textContent=${JSON.stringify(en?'Enter an integer from 1 to 100000; previous valid results remain.':'请输入1至100000整数；保留上次有效结果。')};return;}error.textContent='';const rows=model.paths.map((item,i)=>{const total=(n*item.human_hours_per_task+item.ops_hours+item.setup_hours/model.amortization_months)*model.labor_usd_per_hour+item.runtime_usd+item.model_usd+item.license_usd;const tr=document.createElement('tr');for(const value of [labels[i],total.toFixed(2)]){const td=document.createElement('td');td.textContent=value;tr.appendChild(td);}return tr;});document.querySelector('#results tbody').replaceChildren(...rows);});</script>`;
  return htmlShell(local(topic.title,en),'<style>.architecture{display:block;width:100%;height:auto}.table-scroll{overflow:auto}table{width:100%;border-collapse:collapse}th,td{text-align:left;padding:10px;border-bottom:1px solid var(--cp-border)}.table-scroll table{min-width:800px}input[type=number]{width:140px}#input-error{color:var(--cp-danger)}section{margin-block:28px}</style>'+body,en)
    .replace("img-src data:", "img-src 'self' data:");
}

function build() {
  const icon = fs.readFileSync(path.join(root,'icons','apim.svg'));
  const iconProvenance = read('icons/provenance.json');
  assert.equal(sha(icon),iconProvenance.icons[0].sha256);
  const topics = fs.readdirSync(root).filter(name=>/\.topic\.json$/.test(name)).map(read).sort((a,b)=>a.round-b.round);
  assert.ok(topics.length);
  for (const topic of topics) {
    const evidenceFile=topic.evidence_file||'evidence.json';
    assert.match(evidenceFile,/^[\w.-]+\.json$/,'Evidence must be a file in this study root');
    const evidence=read(evidenceFile);
    assert.equal(topic.shift_date,'2026-12-31');
    assert.equal(topic.qa.length,3);
    assert.equal(topic.flow.length,8);
    assert.equal(topic.checklist.length,8);
    const fact = evidence.candidates.find(item=>item.repo===topic.repo);
    assert.ok(fact);
    const sealed = {...topic,tco_paths:tco(topic.tco),synthetic_break_even:breakEven(topic.tco,0,1),github_fact:fact,
      evidence_sha256:sha(fs.readFileSync(path.join(root,evidenceFile))),model_benchmark_executed:false,model_latency_ms:null,independently_reproduced:false};
    if(topic.local_lab_file) {
      assert.match(topic.local_lab_file,/^[\w.-]+\.json$/);
      sealed.local_reference_fixture={file:topic.local_lab_file,sha256:sha(fs.readFileSync(path.join(root,topic.local_lab_file))),results:read(topic.local_lab_file)};
    }
    const seal = path.join(root,`${topic.slug}.report.json`);
    if(fs.existsSync(seal)) assert.deepEqual(read(`${topic.slug}.report.json`),sealed,'Do not mutate sealed study inputs');
    else fs.writeFileSync(seal,JSON.stringify(sealed,null,2)+'\n');
    for (const en of [false,true]) {
      const suffix = en?'.en':'';
      fs.writeFileSync(path.join(root,`${topic.slug}${suffix}.md`),topicMarkdown(topic,en)
        .replace(/(Verified on|核查日期) \d{4}-\d{2}-\d{2}/g,`$1 ${topic.source_verified_date || topic.shift_date}`));
      fs.writeFileSync(path.join(root,`${topic.slug}${suffix}.html`),renderHtml(topic,en,fact));
      const svg = architecture(topic,en).replace('</g></svg>',`<text x="1095" y="601" font-size="18">Optional Azure API Management gateway</text><image x="1455" y="630" width="56" height="56" preserveAspectRatio="xMidYMid meet" aria-label="Optional Azure API Management gateway" href="data:image/svg+xml;base64,${icon.toString('base64')}"/></g></svg>`);
      fs.writeFileSync(path.join(root,`${topic.slug}${suffix}.svg`),svg);
      const badgeRows=evidence.candidates.filter(item=>item.stars_today_displayed!==null);
      fs.writeFileSync(path.join(root,`${topic.slug}.cards${suffix}.html`),cards(topic,{shift_date:topic.shift_date,top15:evidence.candidates,fastest_rising:badgeRows,ranking_mode:badgeRows.length?'selected-observed-badges':'api-observation-fallback'},en));
    }
  }
  for(const en of [false,true]) {
    const suffix=en?'.en':'';
    const body=`<nav><a href="index${en?'':'.en'}.html">${en?'中文':'English'}</a></nav><h1>${en?'Enterprise application selection studies':'企业应用架构与选型专题'}</h1><p>2026-12-31 · ${topics.length} ${en?'independent bilingual studies; reported capabilities and synthetic TCO, not product benchmarks.':'个独立双语专题；来源报告能力与合成TCO，不是产品Benchmark。'}</p>${topics.map(topic=>`<article><h2>R${topic.round} · ${escape(topic.repo)}</h2><p>${escape(local(topic.conclusion,en))}</p><a href="${topic.slug}${suffix}.html">${en?'Interactive study':'交互学习'}</a> · <a href="${topic.slug}${suffix}.md">FAQ</a> · <a href="${topic.slug}.cards${suffix}.html">7-Card</a></article>`).join('')}<p>${en?'No upstream software/model was executed. External links lead to public documentation only.':'未执行上游软件或模型；外链仅指向公开文档。'}</p>`;
    fs.writeFileSync(path.join(root,`index${suffix}.html`),htmlShell(en?'Enterprise application selection studies':'企业应用选型专题',body,en));
    fs.writeFileSync(path.join(root,`workbench${suffix}.html`),htmlShell(en?'Study navigation':'专题导航',body,en));
  }
  console.log(JSON.stringify({topics:topics.length,assets_per_topic:10,scope:'own date-scoped root only; no homepage or remote writes'}));
}
if(require.main===module) build();
module.exports={breakEven,build};

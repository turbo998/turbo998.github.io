const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const crypto=require('node:crypto');
const {theme}=require('./build-nightly-radar.cjs');
const root=path.resolve(__dirname,'..');
const dir=path.join(root,'workshops','github-trending-radar','nightly','2026-12-20','anarlog');
const hash=data=>crypto.createHash('sha256').update(data).digest('hex');
const esc=value=>String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const money=value=>'$'+value.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});

function evaluate(action,trusted,policy) {
  const fields=policy[action];
  if(!Array.isArray(fields))throw new Error('Unknown reference action');
  const checks=fields.map(field=>{
    if(!Object.hasOwn(trusted,field)||!(typeof trusted[field]==='boolean'||trusted[field]===null))throw new Error(`Invalid trusted field: ${field}`);
    return {field,value:trusted[field]};
  });
  const state=checks.some(check=>check.value===false)?'DENY_REFERENCE':checks.some(check=>check.value===null)?'REVIEW_REFERENCE':'ALLOW_REFERENCE';
  return {state,checks,model_confidence:null};
}

function prepare(inputs,sources) {
  const tco=inputs.tco;
  assert.ok(Number.isFinite(tco.monthly_tasks)&&tco.monthly_tasks>=0);
  assert.ok(Number.isFinite(tco.labor_usd_hour)&&tco.labor_usd_hour>=0);
  assert.ok(Number.isFinite(tco.setup_months)&&tco.setup_months>0);
  for(const item of tco.paths)for(const field of ['minutes_per_task','operations_hours','model_budget_usd','device_budget_usd','license_budget_usd','setup_hours']) {
    assert.ok(Number.isFinite(item[field])&&item[field]>=0,`${item.id}: invalid ${field}`);
  }
  assert.equal(sources.reported_startup.cold_launch_ms.length,2);
  assert.ok(sources.reported_startup.cold_launch_ms.every(value=>Number.isFinite(value)&&value>0));
  const paths=tco.paths.map(item=>({...item,monthly_labor_usd:tco.monthly_tasks*item.minutes_per_task/60*tco.labor_usd_hour,
    monthly_total_usd:tco.monthly_tasks*item.minutes_per_task/60*tco.labor_usd_hour+
      item.operations_hours*tco.labor_usd_hour+item.model_budget_usd+item.device_budget_usd+item.license_budget_usd+
      item.setup_hours*tco.labor_usd_hour/tco.setup_months}));
  const cases=inputs.cases.map(item=>{
    const actual=evaluate(item.action,item.trusted,inputs.reference_policy);
    const reversed=evaluate(item.action,Object.fromEntries(Object.entries(item.trusted).reverse()),inputs.reference_policy);
    assert.equal(actual.state,item.expected,item.id);assert.equal(reversed.state,item.expected,item.id+' key order');
    return {...item,actual:actual.state,checks:actual.checks,reversed:reversed.state,model_confidence:null};
  });
  return {schema_version:'meeting-knowledge-study/1',shift_date:'2026-12-20',topic:'fastrepl/anarlog',round:3,
    sealed_at_bjt:new Date(Date.now()+8*3600000).toISOString().replace('Z','+08:00'),
    provenance:{capabilities:'anonymized_reported',startup:sources.reported_startup.provenance,tco:'synthetic',reference_input:'synthetic',reference_outcomes:'measured local reference function only'},
    product_independently_reproduced:false,sources,tco:{...tco,paths,
      local_vs_manual_delta_usd:paths[0].monthly_total_usd-paths[1].monthly_total_usd,
      managed_license_break_even_usd:paths[1].monthly_total_usd-(paths[2].monthly_total_usd-paths[2].license_budget_usd),
      managed_per_user_break_even_usd:(paths[1].monthly_total_usd-(paths[2].monthly_total_usd-paths[2].license_budget_usd))/tco.managed_users},
    reference_policy:inputs.reference_policy,cases,model_confidence:null,meeting_latency_ms:null,transcription_quality:null,actual_customer_roi:null,
    daily_badge:{stars_today:532,source:'https://github.com/trending?since=daily',collected_at_bjt:'2026-12-20T23:25:52.007+08:00',growth_24h_pct:null}};
}

const table=(headers,rows)=>`<div class="table-scroll"><table><thead><tr>${headers.map(value=>`<th>${esc(value)}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(value=>`<td>${value}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
function architecture() {
  const icon=fs.readFileSync(path.join(root,'assets','vendor','azure-v25','10042-icon-service-API-Management-Services.svg')).toString('base64');
  const nodes=[['Authorized capture','Basis + device policy'],['Local notes','SQLite, audio, retention'],['Approved AI route','Local or approved provider'],['Human review','Version + recipient review'],['Enterprise exporter','Identity, scope, retention']];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900" role="img" aria-labelledby="title desc"><title id="title">Recording, AI processing and sharing are separate approvals</title><desc id="desc">Proposed enterprise integration, not a built-in Anarlog deployment. Official Azure API Management icon represents an optional gateway implementation.</desc><defs><marker id="a" markerWidth="12" markerHeight="12" refX="10" refY="5" orient="auto"><path d="M0 0L10 5L0 10" fill="#3b82f6"/></marker></defs><rect width="1600" height="900" fill="#f8fafc"/><g font-family="Segoe UI,Arial,sans-serif" fill="#0f172a"><text x="60" y="82" font-size="39" font-weight="700">Recording, AI processing and sharing are separate approvals</text><text x="60" y="125" font-size="23" fill="#475569">Local-first is a route choice, not a universal privacy or certification claim.</text><rect x="60" y="176" width="1480" height="130" rx="16" fill="#0f172a"/><text x="86" y="220" font-size="25" fill="#f8fafc">CONTROL PLANE — trusted classification, approved providers, retention and human release</text><text x="86" y="268" font-size="21" fill="#cbd5e1">Model-generated identity and permission claims are not trusted configuration.</text>${nodes.map((node,index)=>`<rect x="${60+index*300}" y="375" width="270" height="155" rx="14" fill="#fff" stroke="#cbd5e1"/><text x="${80+index*300}" y="424" font-size="24" font-weight="700">${esc(node[0])}</text><text x="${80+index*300}" y="476" font-size="18" fill="#475569">${esc(node[1])}</text>${index<4?`<path d="M${330+index*300} 450H${355+index*300}" stroke="#3b82f6" stroke-width="3" marker-end="url(#a)"/>`:''}`).join('')}<image x="88" y="617" width="64" height="64" href="data:image/svg+xml;base64,${icon}"/><text x="178" y="647" font-size="25" font-weight="700">Optional Azure API Management gateway pattern</text><text x="178" y="690" font-size="21" fill="#475569">Verify OpenAI-compatible client configuration, authentication and residency. Not an upstream default.</text><text x="60" y="776" font-size="23" fill="#475569">Destination: approved CRM / permission-aware knowledge. A copied summary does not inherit meeting ACLs.</text><text x="60" y="833" font-size="20" fill="#64748b">Vendor capabilities: reported, not reproduced · Reference controls and budgets: synthetic · No meeting/model execution</text></g></svg>`;
}

function cards(report,en) {
  const t=(zh,english)=>en?english:zh;
  const callout=text=>`<div class="callout">${text}</div>`;
  const outcomes=report.cases;
  const pair=report.sources.reported_startup.cold_launch_ms;
  const max=Math.max(...pair);
  const decision=item=>`<div class="decision"><code>choice · ${esc(item.action)}</code><span class="pill">Confirm / Reference only</span><p><strong>${esc(item.actual)}</strong></p><p>${item.checks.map(check=>`${esc(check.field)}=${check.value===null?'unknown':check.value}`).join(' · ')}</p><small>Model confidence: not_measured</small></div>`;
  const pages=[
    {eye:'HANDS-ON · MEETING KNOWLEDGE',title:t('本地、AI处理与分享是三条边界','Local capture, AI and sharing are three boundaries'),body:`<div class="workbench"><div><h3>Scenarios</h3><p>Local capture</p><p>Cloud enrichment</p><p>Enterprise export</p></div><div><h3>Trusted input</h3><pre>{recording_basis,\n processing_contract,\n recipient_scope}</pre><p>${t('未知信息要求复核','Unknown information requires review')}</p></div><div><h3>Reference output</h3><p>${outcomes.filter(item=>item.actual==='ALLOW_REFERENCE').length}/${outcomes.length} Allow</p><p>${outcomes.filter(item=>item.actual==='DENY_REFERENCE').length}/${outcomes.length} Deny</p><p>${outcomes.filter(item=>item.actual==='REVIEW_REFERENCE').length}/${outcomes.length} Review</p><p>Model latency: not_measured</p></div></div>${callout(t('源于Anarlog文档的架构评估；没有安装应用、采集会议或调用模型。参考输入和预算为synthetic。','Architecture assessment from Anarlog documentation. No application, meeting capture or model execution. Reference inputs and budgets are synthetic.'))}`},
    {eye:'SCENARIO: PRIVATE MEETING',title:t('获准录音不等于获准云处理','Recording approval is not cloud-processing approval'),body:`<blockquote>${t('合成brief：获准本地整理内部复盘；云模型合同不成立；仅审核后向指定团队导出。','Synthetic brief: local preparation is approved; no cloud-model contract; export only to approved recipients after review.')}</blockquote>${[outcomes[0],outcomes[2],outcomes[4]].map(decision).join('')}${callout(t('规则结果不是法律认定或模型概率；可信策略来自会议和隐私负责人，不来自生成文本。','Rule outcomes are not legal determinations or model probabilities. Trusted policy comes from meeting/privacy owners, not generated text.'))}`},
    {eye:'WHAT I TESTED',title:t(`${outcomes.length}个参考样本保留拒绝与未知`,`${outcomes.length} reference fixtures retain denials and unknowns`),body:table(['SCENARIO','QUESTION/TASK','CONTROL ANSWER','ACTION'],outcomes.map(item=>[esc(item.id),esc(item.action),esc(item.actual),item.actual==='ALLOW_REFERENCE'?'Reference allow':item.actual==='REVIEW_REFERENCE'?'Human review':'<b class="miss">✕ Deny']))+callout(t(`${outcomes.filter(item=>item.actual===item.expected).length}/${outcomes.length}符合预设参考结果；不是产品命中率、录音合法率或真实企业安全指标。`,`${outcomes.filter(item=>item.actual===item.expected).length}/${outcomes.length} match expected reference outcomes; not product accuracy, recording legality or enterprise security efficacy.`))+callout(t('null保留为未知；不会默认为false或成功。未运行任何ASR/LLM。','Null remains unknown, never silently coerced to false or success. No ASR/LLM ran.'))},
    {eye:'UNDER THE HOOD',title:t('可信策略与候选动作分离','Trusted policy is separate from the candidate action'),body:`<pre class="dark">${esc(JSON.stringify({trusted:outcomes[3].trusted,candidate:{action:outcomes[3].action}},null,2))}</pre><p class="arrow">↓ local reference checks; no external effects</p><pre class="dark">${esc(JSON.stringify({state:outcomes[3].actual,model_confidence:null,meeting_latency_ms:null},null,2))}</pre>${callout(t('这是报告的参考函数，不是Anarlog内部权限实现。实际身份、分类和审批必须由可信服务提供。','This is the report reference function, not Anarlog authorization internals. Real identity, classification and approval require trusted services.'))}`},
    {eye:'ROBUSTNESS CHECK',title:t('六个结果不受配置键顺序影响','All six outcomes survive configuration-key reversal'),body:table(['QUESTION/ANSWER','ORIGINAL','REVERSED','CHANGE'],outcomes.map(item=>[esc(item.id),esc(item.actual),esc(item.reversed),item.actual===item.reversed?'unchanged':'changed']))+callout(t('仅为结构顺序检查；语义转写、说话人区分、摘要质量和模型鲁棒性未测试。','Structural key-order check only. Transcription semantics, speakers, summaries and model robustness are untested.'))},
    {eye:'LATENCY · ANONYMIZED REPORTED',title:t('上游启动样本不是会议SLA','Upstream startup is not meeting latency'),body:`<p>macOS · ${report.sources.reported_startup.fixture_notes.toLocaleString('en-US')} notes · upstream reported</p>${pair.map((value,index)=>`<div class="latency"><strong>${esc(report.sources.reported_startup.versions[index])}</strong><div><span class="bar ${index===0?'baseline':'primary'}" style="width:${value/max*420}px"></span><b>${value.toFixed(1)} ms</b></div></div>`).join('')}${callout(t('4,404.8与248.7ms从固定README提取并封存；未独立复现，重复次数缺失。仅是旧版/新版UI启动比较。','4,404.8 and 248.7 ms were extracted from the pinned README and sealed. Not independently reproduced; repeat count missing. Old/new UI startup only.'))}${callout(t('不能推导Windows ARM性能、会议转写延迟、模型吞吐或真实ROI。','Does not establish Windows ARM performance, transcription latency, model throughput or actual ROI.'))}`},
    {eye:'MY TAKE',title:t('模型与副本路径决定隐私边界','Model and copy routes determine privacy boundaries'),body:`<div class="fit"><div><h3>✅ Good fit</h3><p>${t('受控本地笔记<br>自选批准模型<br>可审查Markdown<br>明确接收范围','Governed local notes<br>Approved model choice<br>Reviewable Markdown<br>Explicit recipients')}</p></div><div><h3>⛔ Not for</h3><p>${t('未获准采集<br>未经评审云处理<br>无审核自动分享<br>将MIT当认证','Unapproved capture<br>Unreviewed cloud processing<br>Automatic unreviewed sharing<br>MIT as certification')}</p></div></div><div class="dark">Anarlog core: MIT · Pro/cloud terms separate<br>CloudSync ciphertext ≠ readable shared/API copy<br>No SOC 2 / ISO 27001 / HIPAA claimed by upstream</div>${callout(t(`合成TCO：本地${money(report.tco.paths[1].monthly_total_usd)} vs人工${money(report.tco.paths[0].monthly_total_usd)}。差额是机会假设，不是实际节省。`,`Synthetic TCO: local ${money(report.tco.paths[1].monthly_total_usd)} vs manual ${money(report.tco.paths[0].monthly_total_usd)}. Hypothetical opportunity, not realized savings.`))}`}
  ];
  const css=fs.readFileSync(path.join(root,'workshops','github-trending-radar','nightly','2026-12-20','cards.html'),'utf8').match(/<style>([\s\S]*?)<\/style>/)[1];
  return `<!doctype html><html lang="${en?'en':'zh-CN'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'"><title>Anarlog meeting knowledge · 7-Card</title><style>${css}</style></head><body><main>${pages.map((page,index)=>`<article class="card" id="card-${index+1}"><div class="accent"></div><div class="eye">${index+1} / 7 · ${page.eye}</div><h1>${page.title}</h1><div class="body">${page.body}</div><footer><span>REPORTED CAPABILITIES · SYNTHETIC REFERENCE / TCO</span><span>${index+1} / 7</span></footer></article>`).join('')}</main></body></html>\n`;
}

function workbench(report,svg,en) {
  const suffix=en?'.en':'',t=(zh,english)=>en?english:zh;
  const rows=report.cases.map(item=>[esc(item.id),esc(item.action),esc(item.actual)]);
  return `<!doctype html><html lang="${en?'en':'zh-CN'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data:"><script>(()=>{const q=new URLSearchParams(location.search).get("scoutTheme");document.documentElement.dataset.theme=q||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");})();</script><title>Anarlog · ${t('企业会议知识与选型','Enterprise meeting knowledge and selection')}</title><style>${theme}</style></head><body><main><nav><a href="../../../../../${en?'':'zh-'}github-radar.html">Radar</a><a href="workbench${en?'':'.en'}.html">${en?'中文':'English'}</a><a href="anarlog-meeting-knowledge-selection-faq${suffix}.md">FAQ</a><a href="cards${suffix}.html">7-Card</a><a href="report.json">Data</a></nav><p class="tag">ROUND 3 · MEETING KNOWLEDGE · 2026-12-20 SHIFT</p><h1>${t('本地优先不是全功能离线承诺','Local-first is not an all-features-offline promise')}</h1><div class="notice">${t('录音依据、AI处理和分享分开审批；Pro同步、分享与Cloud API须单独治理。没有运行应用、模型或真实会议。','Approve recording basis, AI processing and sharing separately. Govern Pro sync, sharing and Cloud API independently. No application, model or real meeting ran.')}</div><section><h2>${t('企业集成参考架构','Enterprise integration reference architecture')}</h2>${svg}</section><section><h2>${t('合成参考规则，不是产品权限测试','Synthetic reference rules, not product authorization tests')}</h2>${table(['Case','Action','Reference outcome'],rows)}<p>${t('未知分类要求人工补齐，不以模型置信度放行。','Unknown classification requires review, not model-confidence approval.')}</p></section><section><h2>${t('合成TCO输入敏感度','Synthetic TCO sensitivity')}</h2><label for="tasks">${t('月整理任务数','Monthly preparation tasks')}</label><br><input id="tasks" type="number" min="0" step="100" value="${report.tco.monthly_tasks}"><p id="tco-result" role="status">${t('预算假设，不是厂商报价','Budget assumptions, not vendor quotes')}</p>${table(['Path','Minutes/task','Monthly assumed cost'],report.tco.paths.map(item=>[esc(item.id),item.minutes_per_task,money(item.monthly_total_usd)]))}<p>${t('托管许可$1,000为假设。含建设摊销；共用既有会议平台成本不重复计入。','Managed licensing of $1,000 is assumed. Includes setup amortization; shared existing platform costs are not counted twice.')}</p></section><section><h2>${t('来源与边界','Sources and limits')}</h2><p><a href="${esc(report.sources.readme_url)}">Pinned Anarlog README</a></p>${report.sources.sources.map(source=>`<p><a href="${esc(source.url)}">${esc(source.url)}</a><br>${esc(source.fact)}</p>`).join('')}<p>Meeting latency / quality / actual ROI: not_measured. Source acquisition: ${esc(report.sources.collected_at_bjt)}</p></section></main><script>const model=${JSON.stringify(report.tco)};const input=document.getElementById('tasks');const out=document.getElementById('tco-result');function update(){const n=input.valueAsNumber;if(!Number.isFinite(n)||n<0){out.textContent='Enter a finite nonnegative task-count assumption.';return;}const totals=model.paths.map(p=>({id:p.id,cost:n*p.minutes_per_task/60*model.labor_usd_hour+p.operations_hours*model.labor_usd_hour+p.model_budget_usd+p.device_budget_usd+p.license_budget_usd+p.setup_hours*model.labor_usd_hour/model.setup_months}));out.textContent='Synthetic monthly totals: '+totals.map(p=>p.id+' $'+p.cost.toFixed(2)).join(' · ')+'. Not vendor prices or measured ROI.';}input.addEventListener('input',update);update();</script></body></html>\n`;
}

function build() {
  const inputsFile=path.join(dir,'inputs.json'),sourcesFile=path.join(dir,'sources.json');
  const inputs=JSON.parse(fs.readFileSync(inputsFile,'utf8')),sources=JSON.parse(fs.readFileSync(sourcesFile,'utf8'));
  const reportFile=path.join(dir,'report.json');
  let report;
  if(fs.existsSync(reportFile)){report=JSON.parse(fs.readFileSync(reportFile,'utf8'));assert.equal(report.inputs_sha256,hash(fs.readFileSync(inputsFile)));assert.equal(report.sources_sha256,hash(fs.readFileSync(sourcesFile)));}
  else{report=prepare(inputs,sources);report.inputs_sha256=hash(fs.readFileSync(inputsFile));report.sources_sha256=hash(fs.readFileSync(sourcesFile));fs.writeFileSync(reportFile,JSON.stringify(report,null,2)+'\n');}
  const svg=architecture();fs.writeFileSync(path.join(dir,'architecture.svg'),svg);
  for(const en of [false,true]){const suffix=en?'.en':'';fs.writeFileSync(path.join(dir,`cards${suffix}.html`),cards(report,en));fs.writeFileSync(path.join(dir,`workbench${suffix}.html`),workbench(report,svg,en));}
  console.log(JSON.stringify({topic:report.topic,round:report.round,reference_cases:report.cases.length,tco:report.tco.paths.map(({id,monthly_total_usd})=>({id,monthly_total_usd})),product_execution:false},null,2));
}
module.exports={evaluate,prepare,cards};
if(require.main===module)build();

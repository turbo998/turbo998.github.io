const fs=require('node:fs');
const path=require('node:path');
const crypto=require('node:crypto');
const assert=require('node:assert/strict');
const {theme}=require('./build-nightly-radar.cjs');
const {evaluateReferenceAction}=require('./lib/reference-policy.cjs');
const root=path.resolve(__dirname,'..');
const dir=path.join(root,'workshops','github-trending-radar','nightly','2026-12-20','gateway');
const hash=data=>crypto.createHash('sha256').update(data).digest('hex');
const esc=value=>String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const money=value=>'$'+value.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});

function calculate(tco,requests=tco.monthly_requests) {
  assert.ok(Number.isSafeInteger(requests)&&requests>=0,'Request count must be a nonnegative safe integer');
  for(const field of ['input_tokens_per_request','output_tokens_per_request','input_usd_per_million_tokens','output_usd_per_million_tokens','labor_usd_per_hour']) {
    assert.ok(Number.isFinite(tco[field])&&tco[field]>=0,`Invalid ${field}`);
  }
  assert.ok(Number.isFinite(tco.attempt_multiplier)&&tco.attempt_multiplier>=1,'Invalid attempt multiplier');
  assert.ok(Number.isFinite(tco.setup_amortization_months)&&tco.setup_amortization_months>0,'Invalid amortization');
  const base_model_usd=requests*(tco.input_tokens_per_request*tco.input_usd_per_million_tokens+
    tco.output_tokens_per_request*tco.output_usd_per_million_tokens)/1e6;
  const model_usd=base_model_usd*tco.attempt_multiplier;
  const paths=tco.paths.map(item=>{
    for(const field of ['gateway_monthly_usd','operations_hours_monthly','setup_hours'])assert.ok(Number.isFinite(item[field])&&item[field]>=0,`${item.id}: invalid ${field}`);
    const operations_usd=item.operations_hours_monthly*tco.labor_usd_per_hour;
    const setup_usd=item.setup_hours*tco.labor_usd_per_hour/tco.setup_amortization_months;
    return {...item,model_usd,operations_usd,setup_usd,scoped_subtotal_usd:model_usd+item.gateway_monthly_usd+operations_usd+setup_usd};
  });
  return {requests,base_model_usd,model_usd,paths,provenance:'synthetic',complete_procurement_tco:false};
}

function prepare(inputs,sources) {
  const cases=inputs.cases.map(item=>{
    const actual=evaluateReferenceAction(item.action,item.trusted,inputs.reference_policy);
    const reversed=evaluateReferenceAction(item.action,Object.fromEntries(Object.entries(item.trusted).reverse()),inputs.reference_policy);
    assert.equal(actual.state,item.expected,item.id);assert.equal(reversed.state,item.expected,item.id+' reversed');
    return {...item,actual:actual.state,reversed:reversed.state,checks:actual.checks,model_confidence:null};
  });
  const tco=calculate(inputs.tco);
  assert.equal(tco.paths.length,2);
  return {schema_version:'enterprise-gateway-study/1',shift_date:'2026-12-20',round:4,topic:'enterprise-ai-gateway',
    sealed_at_bjt:new Date(Date.now()+8*3600000).toISOString().replace('Z','+08:00'),
    provenance:{capabilities:'anonymized_reported',tco:'synthetic',reference_input:'synthetic',reference_checks:'local deterministic reference only'},
    independently_reproduced:false,product_deployed:false,model_called:false,sources,reference_policy:inputs.reference_policy,cases,
    tco:{inputs:inputs.tco,...tco,scoped_difference_usd:tco.paths[0].scoped_subtotal_usd-tco.paths[1].scoped_subtotal_usd},
    product_latency_p95_ms:null,product_throughput_rps:null,model_quality:null,actual_customer_roi:null,actual_vendor_prices:null,
    product_benchmark_status:'not_measured'};
}

const table=(headers,rows)=>`<div class="table-scroll"><table><thead><tr>${headers.map(value=>`<th>${esc(value)}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(value=>`<td>${value}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

function architecture() {
  const icon=fs.readFileSync(path.join(root,'assets','vendor','azure-v25','10042-icon-service-API-Management-Services.svg')).toString('base64');
  const boxes=[['Enterprise application','Support / knowledge / coding'],['Trusted identity and policy','Tenant, classification, budget'],['Selected AI gateway','Approved routing and deadlines'],['Approved model deployment','Binding and capability contract']];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000" viewBox="0 0 1600 1000" role="img" aria-labelledby="title desc"><title id="title">One endpoint does not merge provider contracts</title><desc id="desc">Proposed integration with separate control and data planes. The official APIM icon represents business API management, not a substitute icon for the dedicated AI Gateway product.</desc><defs><marker id="a" markerWidth="12" markerHeight="12" refX="10" refY="5" orient="auto"><path d="M0 0L10 5L0 10" fill="#3b82f6"/></marker></defs><rect width="1600" height="1000" fill="#f8fafc"/><g font-family="Segoe UI,Arial,sans-serif" fill="#0f172a"><text x="60" y="83" font-size="40" font-weight="700">One endpoint does not merge provider contracts</text><text x="60" y="131" font-size="23" fill="#475569">A managed gateway and a self-hosted proxy both require explicit model and data boundaries.</text><rect x="60" y="186" width="1480" height="140" rx="16" fill="#0f172a"/><text x="88" y="232" font-size="25" fill="#f8fafc">CONTROL PLANE — contracts, model bindings, capability checks, secrets and price versions</text><text x="88" y="284" font-size="22" fill="#cbd5e1">Trusted configuration, not generated identity claims. Reserve budget; bound total attempts.</text>${boxes.map((item,index)=>`<rect x="${60+index*375}" y="401" width="340" height="160" rx="14" fill="#fff" stroke="#cbd5e1"/><text x="${82+index*375}" y="451" font-size="24" font-weight="700">${esc(item[0])}</text><text x="${82+index*375}" y="502" font-size="19" fill="#475569">${esc(item[1])}</text>${index<3?`<path d="M${400+index*375} 479H${427+index*375}" stroke="#3b82f6" stroke-width="3" marker-end="url(#a)"/>`:''}`).join('')}<path d="M981 561V633H600" fill="none" stroke="#3b82f6" stroke-width="3" marker-end="url(#a)"/><rect x="60" y="612" width="520" height="166" rx="14" fill="#fff" stroke="#cbd5e1"/><image x="83" y="641" width="60" height="60" href="data:image/svg+xml;base64,${icon}"/><text x="170" y="660" font-size="25" font-weight="700">Business APIs / optional APIM</text><text x="84" y="735" font-size="21" fill="#475569">MCP tools → business identity → data ACLs</text><rect x="685" y="612" width="855" height="166" rx="14" fill="#fff" stroke="#cbd5e1"/><text x="714" y="661" font-size="25" font-weight="700">OBSERVABILITY — actual route, binding, usage and rejection</text><text x="714" y="711" font-size="21" fill="#475569">Redact sensitive content. Reconcile estimated spend with invoices.</text><text x="60" y="846" font-size="24">Microsoft AI Gateway: Microsoft.ApiManagement/aigateways</text><text x="60" y="888" font-size="24">APIM service: Microsoft.ApiManagement/service · existing AI workloads remain supported</text><text x="60" y="950" font-size="20" fill="#64748b">Reported capabilities · Synthetic reference controls and budget · No product/model execution</text></g></svg>`;
}

function cards(report,en) {
  const t=(zh,english)=>en?english:zh,callout=text=>`<div class="callout">${text}</div>`;
  const cases=report.cases,allow=cases.filter(item=>item.actual==='ALLOW_REFERENCE').length;
  const decision=item=>{
    const exceptions=item.checks.filter(check=>check.value!==true);
    const shown=exceptions.length?exceptions:item.checks.filter(check=>['provider_contract','budget_reserved','capability_contract'].includes(check.field));
    return `<div class="decision"><code>choice · ${esc(item.action)}</code><span class="pill">Confirm / Reference only</span><p><strong>${esc(item.actual)}</strong></p><p>${shown.map(check=>`${esc(check.field)}=${check.value===null?'unknown':check.value}`).join(' · ')}</p><small>Model confidence: not_measured · Full checks: report.json</small></div>`;
  };
  const pages=[
    {eye:'HANDS-ON · AI GATEWAY',title:t('一个接口不合并供应商合同','One endpoint does not merge provider contracts'),body:`<div class="workbench"><div><h3>Scenarios</h3><p>Support</p><p>Knowledge</p><p>Coding</p><p>Unknown → Review</p></div><div><h3>Trusted contract</h3><pre>{tenant,\n provider_contract,\n budget,\n capability}</pre></div><div><h3>Reference decisions</h3><p>${allow}/${cases.length} Allow</p><p>${cases.filter(item=>item.actual==='DENY_REFERENCE').length}/${cases.length} Deny</p><p>${cases.filter(item=>item.actual==='REVIEW_REFERENCE').length}/${cases.length} Review</p><p>Latency: not_measured</p></div></div>${callout(t('五种候选方案未部署或实测。配置与预算样本为synthetic；上游性能宣传不构成企业SLA。','Five candidates were not deployed or measured. Inputs and budgets are synthetic; upstream performance claims are not enterprise SLAs.'))}`},
    {eye:'SCENARIO: FALLBACK CONTRACT',title:t('请求别名不是实际模型证明','A requested alias is not served-model proof'),body:`<blockquote>${t('合成场景：客服请求拟切换提供商；合同与预算必须获准，成功路由还需核对真实模型绑定。','Synthetic scenario: support requests may change provider; contract and budget must be approved, and successful routes need model-binding verification.')}</blockquote>${[cases[0],cases[2],cases[5]].map(decision).join('')}${callout(t('置信度未知；参考结果不是产品内部权限实现或供应商认证。','Confidence is unknown. Reference results are not product authorization internals or vendor certification.'))}`},
    {eye:'WHAT I TESTED',title:t('六个样本保留拒绝与未知','Six fixtures retain denials and unknowns'),body:table(['SCENARIO','QUESTION/TASK','CONTROL ANSWER','ACTION'],cases.map(item=>[esc(item.id),esc(item.action),esc(item.actual),item.actual==='ALLOW_REFERENCE'?'Reference allow':item.actual==='REVIEW_REFERENCE'?'Human review':'<b class="miss">✕ Deny']))+callout(t('6/6符合预设参考结果，不是任何网关的授权命中率。','6/6 match expected reference outcomes, not gateway authorization accuracy.'))+callout(t('配置未知不当成免费；未测流式、工具语义或真实fallback。','Unknown configuration is not free. Streaming, tool semantics and real fallback were not tested.'))},
    {eye:'UNDER THE HOOD',title:t('发出请求和放行结果是两个关口','Dispatch and release are two separate gates'),body:`<pre class="dark">${esc(JSON.stringify({dispatch:report.reference_policy.dispatch},null,2))}</pre><p class="arrow">↓ deterministic report reference only</p><pre class="dark">${esc(JSON.stringify({release:report.reference_policy.release,model_confidence:null,product_latency_p95_ms:null},null,2))}</pre>${callout(t('生产系统需可信路由记录、模型绑定与业务权限；不可由生成内容自行声明。','Production needs trusted route records, model bindings and business authorization, not claims in generated content.'))}`},
    {eye:'ROBUSTNESS CHECK',title:t('六个结果不受键顺序反转影响','All six outcomes survive key-order reversal'),body:table(['QUESTION/ANSWER','ORIGINAL','REVERSED','CHANGE'],cases.map(item=>[esc(item.id),esc(item.actual),esc(item.reversed),item.actual===item.reversed?'unchanged':'changed']))+callout(t('只测试结构键顺序，不是模型鲁棒性、跨供应商语义等价或安全效果。','Structural key order only, not model robustness, cross-provider equivalence or security effectiveness.'))},
    {eye:'LATENCY',title:t('五种方案缺少可比的实测延迟','Five options lack comparable measured latency'),body:table(['OPTION','P95','LOAD','REPEATS'],report.sources.comparison_options.map(item=>[esc(item),'not_measured','not_measured','not_measured']))+callout(t('不把不同上游机器和负载拼成横向柱图；缺失值保持null，不画零值。','Do not combine different upstream machines and loads into a bar comparison. Missing values stay null, not zero.'))+callout(t('生产试点评审：同一模型、输入/输出、流式协议与失败注入；分别测网关开销和端到端延迟。','Pilot on the same model, I/O, streaming contract and failure injection; measure gateway overhead separately from end-to-end latency.'))},
    {eye:'MY TAKE',title:t('先定合同和运维，再选网关','Set contract and operations before choosing a gateway'),body:`<div class="fit"><div><h3>✅ Good fit</h3><p>${t('公开数据个人实验<br>有运维团队的自建代理<br>托管模型与工具治理<br>既有API平台复用','Public-data experiments<br>Owned proxy operations<br>Managed model/tool governance<br>Existing API program reuse')}</p></div><div><h3>⛔ Not for</h3><p>${t('免费额度当SLA<br>别名当模型身份证<br>未知价格填零<br>OSS许可当企业全包','Free quota as SLA<br>Aliases as model proof<br>Unknown prices as zero<br>OSS as complete enterprise license')}</p></div></div><div class="dark">AI Gateway: aigateways · APIM: service<br>Separate products; existing APIM AI remains supported<br>License, region, edition and scope require review</div>${callout(t(`合成范围小计：自建${money(report.tco.paths[0].scoped_subtotal_usd)} / 托管${money(report.tco.paths[1].scoped_subtotal_usd)}。不是完整采购TCO。`,`Synthetic scoped subtotal: self-host ${money(report.tco.paths[0].scoped_subtotal_usd)} / managed ${money(report.tco.paths[1].scoped_subtotal_usd)}. Not complete procurement TCO.`))}`}
  ];
  const css=fs.readFileSync(path.join(root,'workshops','github-trending-radar','nightly','2026-12-20','cards.html'),'utf8').match(/<style>([\s\S]*?)<\/style>/)[1];
  return `<!doctype html><html lang="${en?'en':'zh-CN'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'"><title>Enterprise AI gateway · 7-Card</title><style>${css}</style></head><body><main>${pages.map((item,index)=>`<article class="card" id="card-${index+1}"><div class="accent"></div><div class="eye">${index+1} / 7 · ${item.eye}</div><h1>${item.title}</h1><div class="body">${item.body}</div><footer><span>REPORTED CAPABILITIES · SYNTHETIC REFERENCE / BUDGET</span><span>${index+1} / 7</span></footer></article>`).join('')}</main></body></html>\n`;
}

function workbench(report,svg,en) {
  const t=(zh,english)=>en?english:zh,suffix=en?'.en':'';
  const optionRows=report.sources.comparison_options.map(item=>[esc(item),'not_measured','not_measured']);
  return `<!doctype html><html lang="${en?'en':'zh-CN'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data:"><script>(()=>{const q=new URLSearchParams(location.search).get("scoutTheme");document.documentElement.dataset.theme=q==="light"||q==="dark"?q:(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");})();</script><title>AI gateway · ${t('企业应用与选型','Enterprise applications and selection')}</title><style>${theme}</style></head><body><main><nav><a href="../../../../../${en?'':'zh-'}github-radar.html">Radar</a><a href="workbench${en?'':'.en'}.html">${en?'中文':'English'}</a><a href="enterprise-ai-gateway-selection-faq${suffix}.md">FAQ</a><a href="cards${suffix}.html">7-Card</a><a href="report.json">Data</a></nav><p class="tag">ROUND 4 · ENTERPRISE AI GATEWAY · 2026-12-20 SHIFT</p><h1>${t('一个接口，不等于一份供应商合同','One endpoint is not one provider contract')}</h1><div class="notice">${t('freellmapi个人实验、自建代理与托管网关分别评审。Microsoft AI Gateway和APIM service是不同资源；自建代理仍可能将数据发到云模型。','Review personal experimentation, owned proxies and managed gateways separately. Microsoft AI Gateway and APIM service are distinct resources; self-hosted proxies can still send data to cloud models.')}</div><section><h2>${t('企业集成参考架构','Enterprise integration reference')}</h2>${svg}</section><section><h2>${t('合成规则样本，不是产品授权测试','Synthetic reference fixtures, not product authorization tests')}</h2>${table(['Case','Action','Reference'],report.cases.map(item=>[esc(item.id),esc(item.action),esc(item.actual)]))}<p>${t('null保留为未知；模型置信度不赋予权限。','Null stays unknown; model confidence does not grant authority.')}</p></section><section><h2>${t('预算敏感度：同样的模型和请求量','Budget sensitivity: identical model and request volume')}</h2><label for="requests">${t('月请求数（合成假设）','Monthly requests (synthetic assumption)')}</label><br><input id="requests" type="number" min="0" step="1000" value="${report.tco.inputs.monthly_requests}"><p id="budget-result" role="status" aria-live="polite"></p>${table(['Path','Model','Operations','Setup','Scoped subtotal'],report.tco.paths.map(item=>[esc(item.id),money(item.model_usd),money(item.operations_usd),money(item.setup_usd),money(item.scoped_subtotal_usd)]))}<p>${t('单价、网关和人力全为示例预算；商业许可/支持、税费和既有身份平台分摊待报价。不是Azure或开源商业版报价、完整采购TCO或实际ROI。','All unit, gateway and staffing prices are illustrative. Commercial licensing/support, tax and existing identity allocations require quotes. Not vendor pricing, complete procurement TCO or actual ROI.')}</p></section><section><h2>${t('性能证据明确缺失','Performance evidence is explicitly missing')}</h2>${table(['Option','P95','Throughput'],optionRows)}<p>${t('未部署产品或调用模型；不复用宣传数字绘制横向性能柱。','No product deployment or model calls; no comparative bars made from promotional numbers.')}</p></section><section><h2>${t('固定版本来源','Pinned sources')}</h2>${report.sources.repositories.map(item=>`<p><a href="${esc(item.readme_url)}">${esc(item.repository)}</a><br>${esc(item.finding)}<br>${esc(item.license)}</p>`).join('')}${report.sources.documents.map(item=>`<p><a href="${esc(item.url)}">${esc(item.url)}</a><br>${esc(item.finding)}</p>`).join('')}</section></main><script>const model=${JSON.stringify(report.tco.inputs)};const input=document.getElementById('requests'),output=document.getElementById('budget-result');function update(){const n=input.valueAsNumber;if(!Number.isSafeInteger(n)||n<0){output.textContent=${JSON.stringify(t('请输入非负安全整数请求量。','Enter a nonnegative safe-integer request count.'))};return;}const provider=n*(model.input_tokens_per_request*model.input_usd_per_million_tokens+model.output_tokens_per_request*model.output_usd_per_million_tokens)/1e6*model.attempt_multiplier;const totals=model.paths.map(p=>({id:p.id,total:provider+p.gateway_monthly_usd+p.operations_hours_monthly*model.labor_usd_per_hour+p.setup_hours*model.labor_usd_per_hour/model.setup_amortization_months}));output.textContent=${JSON.stringify(t('合成范围小计：','Synthetic scoped subtotals: '))}+totals.map(p=>p.id+' $'+p.total.toFixed(2)).join(' · ')+${JSON.stringify(t('。不是报价或已实现节省。','. Not quotes or realized savings.'))};}input.addEventListener('input',update);update();</script></body></html>\n`;
}

function build() {
  const inputFile=path.join(dir,'inputs.json'),sourceFile=path.join(dir,'sources.json'),reportFile=path.join(dir,'report.json');
  const inputs=JSON.parse(fs.readFileSync(inputFile,'utf8')),sources=JSON.parse(fs.readFileSync(sourceFile,'utf8'));
  let report;
  if(fs.existsSync(reportFile)) {
    report=JSON.parse(fs.readFileSync(reportFile,'utf8'));
    assert.equal(report.inputs_sha256,hash(fs.readFileSync(inputFile)));assert.equal(report.sources_sha256,hash(fs.readFileSync(sourceFile)));
  } else {
    report=prepare(inputs,sources);report.inputs_sha256=hash(fs.readFileSync(inputFile));report.sources_sha256=hash(fs.readFileSync(sourceFile));
    fs.writeFileSync(reportFile,JSON.stringify(report,null,2)+'\n');
  }
  const svg=architecture();fs.writeFileSync(path.join(dir,'architecture.svg'),svg);
  for(const en of [false,true]) {
    const suffix=en?'.en':'';
    fs.writeFileSync(path.join(dir,`cards${suffix}.html`),cards(report,en));
    fs.writeFileSync(path.join(dir,`workbench${suffix}.html`),workbench(report,svg,en));
  }
  console.log(JSON.stringify({round:4,cases:report.cases.length,tco:report.tco.paths.map(({id,scoped_subtotal_usd})=>({id,scoped_subtotal_usd})),product_benchmark:'not_measured'},null,2));
}
module.exports={calculate,prepare};
if(require.main===module)build();

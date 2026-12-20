const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const {theme}=require('./build-nightly-radar.cjs');
const shift='2026-12-20';
const escape=value=>String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const strip=text=>text.replace(/<!-- nightly-homepage:start -->[\s\S]*?<!-- nightly-homepage:end -->/g,'')
  .replace(/<!-- nightly-homepage-cta:start -->[\s\S]*?<!-- nightly-homepage-cta:end -->/g,'');
const group=domain=>({'ai-infra':'infra',radar:'benchmarks',playbook:'infra',data:'data-infra',commerce:'commerce',
  voice:'voice',visual:'animation',security:'security'}[domain]||'benchmarks');
const title=(root,file)=>fs.readFileSync(path.join(root,file),'utf8').match(/<title>([\s\S]*?)<\/title>/i)?.[1]||path.basename(file);

function packages(root) {
  const registry=path.join(root,'docs','nightly',shift,'integrated-packages.json');
  const result=fs.existsSync(registry)?JSON.parse(fs.readFileSync(registry,'utf8')).packages.filter(item=>!item.publication_gate?.startsWith('hold')):[];
  const base=`workshops/github-trending-radar/nightly/${shift}`;
  if(fs.existsSync(path.join(root,base,'report.json'))) {
    result.unshift({domain:'radar',topic:'cinetic',web_root:base,provenance:'Reported Cinetic capabilities; synthetic TCO and approval fixtures; measured local rule-demo timing',
      files:['workbench.html','workbench.en.html','cards.html','cards.en.html'].map(name=>({target:base+'/'+name}))});
  }
  if(fs.existsSync(path.join(root,base,'anarlog','report.json'))) {
    result.splice(Math.min(1,result.length),0,{domain:'radar',topic:'anarlog',web_root:base+'/anarlog',
      provenance:'Reported product capabilities and upstream startup fixture; synthetic TCO and local reference cases; no application/model execution',
      files:['workbench.html','workbench.en.html','cards.html','cards.en.html'].map(name=>({target:base+'/anarlog/'+name}))});
  }
  if(fs.existsSync(path.join(root,base,'gateway','report.json'))) {
    result.splice(Math.min(2,result.length),0,{domain:'radar',topic:'gateway',web_root:base+'/gateway',
      provenance:'Pinned reported capabilities; synthetic scoped budget and reference cases; no gateway or model benchmark',
      files:['workbench.html','workbench.en.html','cards.html','cards.en.html'].map(name=>({target:base+'/gateway/'+name}))});
  }
  if(fs.existsSync(path.join(root,base,'skills','report.json'))) {
    result.splice(Math.min(3,result.length),0,{domain:'radar',topic:'skills',web_root:base+'/skills',
      provenance:'Pinned skills and official MCP/platform documents; upstream SDK scores not reproduced; synthetic task budgets and reference controls',
      files:['workbench.html','workbench.en.html','cards.html','cards.en.html'].map(name=>({target:base+'/skills/'+name}))});
  }
  return result.map(item=>({...item,track:group(item.domain),
    rounds:item.rounds||(item.topic==='frameworks'&&fs.existsSync(path.join(root,item.web_root,'round-index.json'))?
      JSON.parse(fs.readFileSync(path.join(root,item.web_root,'round-index.json'),'utf8')).rounds:null),
    html:item.files.filter(file=>file.target.endsWith('.html')).map(file=>({...file,title:title(root,file.target),
      query_language:fs.readFileSync(path.join(root,file.target),'utf8').includes('data-lang="en"'),
      declared_language:fs.readFileSync(path.join(root,file.target),'utf8').match(/<html\b[^>]*lang=["']([^"']+)["']/i)?.[1]||null}))}));
}

function links(item,en) {
  const preferred=item.html.filter(file=>en?(file.declared_language?.startsWith('en')||file.query_language):file.declared_language?.startsWith('zh'));
  const selected=preferred.length?preferred:item.html;
  const ordered=[...selected].sort((a,b)=>a.target.split('/').length-b.target.split('/').length||a.target.localeCompare(b.target));
  const entryTarget=item.entrypoints?.[en?'en':'zh']||item.entrypoints?.bilingual;
  const primary=item.html.find(file=>file.target===entryTarget)||ordered.find(file=>/\/index(?:\.en)?\.html$/.test(file.target))||
    ordered.find(file=>/workbench|lab\.en\.html|lab\.html/.test(file.target))||ordered[0];
  const secondary=ordered.find(file=>file!==primary&&/cards/.test(file.target));
  const brief=[primary,secondary].filter(Boolean);
  const entry=file=>`<li><a href="${escape(file.target+(en&&file.query_language?'?lang=en':''))}">${escape(file.title)}</a></li>`;
  return '<ul>'+brief.map(entry).join('')+'</ul><details><summary>'+ (en?'All topic workbenches and reports':'全部专题工作台与报告')+'</summary><ul>'+
    ordered.filter(file=>!brief.includes(file)).map(entry).join('')+'</ul></details>';
}

function purpose(item,en) {
  const descriptions={
    cinetic:['可编辑产品讲解与品牌文案改版；比较代码工具链与托管内容平台。','Editable product explainers and brand-copy revisions; code-based tooling versus managed content platforms.'],
    knolo:['固定版本知识交接、权限与引用核验；比较本地知识包、RAG与托管检索。','Pinned knowledge handoff, authorization and citation checks; local packages versus RAG and managed retrieval.'],
    frameworks:['固定知识、采购审批前端与可恢复事件调查；三类开源组件分别对比托管业务服务。','Pinned knowledge, procurement-approval UIs and durable incident investigation; open components versus managed business services.'],
    anarlog:['会议知识的录音、AI处理与分享独立授权；比较本地助手与M365托管治理。','Separate recording, AI-processing and sharing authority for meeting knowledge; local assistants versus managed M365 governance.'],
    gateway:['比较个人模型聚合、自建代理与微软托管网关；区分合同、租户、预算与实际模型绑定。','Compare personal aggregation, owned proxies and Microsoft managed gateways; separate contract, tenant, budget and served-model bindings.'],
    skills:['版本化SDK指导、受授权MCP工具与托管业务流程；方法知识不授予权限。','Versioned SDK guidance, authorized MCP tools and managed business processes; procedural knowledge does not grant authority.'],
    'ai-infra':['围绕企业RAG与Agent的容量、预算、队列和SLO进行明确假设的选型推演。','Explicit capacity, budget, queue and SLO assumptions for enterprise RAG and agent architecture.'],
    data:['企业智能问数、湖仓接入与数据治理；先统一指标和权限，再比较平台与成本。','Data agents, lakehouse ingestion and governance; define metrics and permissions before platform and cost comparisons.'],
    commerce:['报价、采购、退款与续订流程；模型提案不能替代确定性资金授权。','Quotes, purchasing, refunds and renewals; model proposals do not replace deterministic financial authority.'],
    security:['对Shell、MCP、Computer Use与出站能力分别设置身份、隔离和验收边界。','Separate identity, isolation and acceptance boundaries for Shell, MCP, Computer Use and egress.'],
    voice:['把实时语音、业务工具和人工接管接入已有企业流程。','Integrate realtime speech, business tools and human handoff with existing enterprise workflows.'],
    visual:['可修改内容资产、版本与品牌审批；不将演示预算当作实际生产收益。','Editable content assets, versions and brand review; demonstration budgets are not production benefits.'],
    playbook:['企业运营场景的端到端Agent架构；以封存假设和条件化选型解释边界。','End-to-end agents for enterprise operations, with sealed assumptions and conditional selection boundaries.']
  };
  return (descriptions[item.topic]||descriptions[item.domain]||['企业应用与架构选型专题。','Enterprise application and architecture selection.'])[en?1:0];
}

function render(root,items,en) {
  const roundLinks=item=>{
    if(!item.rounds)return '';
    const content=item.rounds.map(round=>{
      const target=item.web_root+'/'+round[en?'en':'zh'];
      assert.ok(item.files.some(file=>file.target===target),'Round FAQ is outside declared package');
      const text=fs.readFileSync(path.join(root,target),'utf8');
      const heading=target.endsWith('.md')?text.match(/^#\s+(.+)$/m)?.[1]:text.match(/<title>([\s\S]*?)<\/title>/i)?.[1];
      return `<h3>${escape(heading||round.topic)}</h3><p><a href="${escape(target)}">${en?'Read this independent FAQ':'阅读独立选型FAQ'}</a> · ${escape(round.repository)}</p>`;
    }).join('');
    return item.rounds.length>8?`<details><summary>${en?'Independent business topics':'独立业务专题'} · ${item.rounds.length}</summary><div>${content}</div></details>`:`<div>${content}</div>`;
  };
  return `<!doctype html><html lang="${en?'en':'zh-CN'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'"><title>${en?'Enterprise AI application research':'企业AI应用与架构选型研究'} · ${shift}</title>
<script>(()=>{const q=new URLSearchParams(location.search).get("scoutTheme");document.documentElement.dataset.theme=q||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");})();</script><style>${theme}</style></head><body><main>
<nav><a href="${en?'index.html':'zh.html'}">${en?'Home':'首页'}</a><a href="nightly-${shift}${en?'':'.en'}.html">${en?'中文':'English'}</a><a href="${en?'github-radar.html':'zh-github-radar.html'}">GitHub AI Radar</a></nav>
<p class="tag">ENTERPRISE APPLICATIONS · ARCHITECTURE · SELECTION</p><h1>${en?'Enterprise AI research: verified artifacts, explicit limits':'企业AI研究：封存交付物与明确边界'}</h1>
<div class="notice">${en?'This collection contains independently checked local artifact packages, not certified products or a cloud-service performance ranking. Synthetic calculations and reported capabilities remain labeled. Repository and website publication are separate checks.':'本合集只收录经独立核包的本地交付物，不是产品认证或云服务性能排行榜。合成计算与上游能力保持明确标注；仓库和网站是否发布须单独核验。'}</div>
<section><h2>${en?'Applications and selection before implementation detail':'先看应用场景与选型，再看实现细节'}</h2><p>${en?'Start with the business bottleneck, authorization boundary, integration effort and operating cost. The current Radar separates GitHub daily badges from exact 24-hour growth; missing baselines are not filled with zeros.':'先明确业务痛点、权限边界、集成投入与运维成本。本班Radar区分GitHub日徽标和精确24小时增长；缺失分母不填零。'}</p></section>
${items.map(item=>`<section data-nightly-domain="${escape(item.domain)}"><p class="tag">${escape(item.domain)}${item.topic?' · '+escape(item.topic):''}</p><h2>${escape(item.topic||item.html.find(file=>/\/index\.html$/.test(file.target))?.title||item.domain)}</h2><p>${escape(purpose(item,en))}</p><p class="muted">${escape(item.provenance)}</p>${roundLinks(item)}${links(item,en)}${item.source_commit?`<details><summary>${en?'Artifact provenance':'交付物来源'}</summary><p>${escape(item.source_repository)} · <code>${escape(item.source_commit)}</code></p><p>${escape(item.publisher_validation)}</p><p>${en?'Source remote publication is a separate closeout check; a local SHA is not an online receipt.':'来源远端发布是独立收官检查；本地SHA不等于已在线收据。'}</p></details>`:''}</section>`).join('')}
<section><h2>${en?'Evidence and enterprise adoption':'证据与企业引入'}</h2><p>${en?'Use the original sealed report for numeric denominators and assumptions. Recheck source licenses, customer permissions, workload quality, actual invoices and operation staffing before production adoption. No live customer data, payment or model benchmark is implied.':'量化分母和假设以原始封存report为准。企业引入前重新核验许可、客户权限、工作负载质量、实际账单与运维人力。本合集不暗示使用了真实客户数据、支付或模型基准。'}</p></section>
</main></body></html>\n`;
}

function buildNightlyHomepage({root=path.resolve(__dirname,'..')}={}) {
  const items=packages(root);
  if(!items.length)return {packages:0,pages:[]};
  const generated=[];
  for(const en of [false,true]) {
    const file=`nightly-${shift}${en?'.en':''}.html`;
    fs.writeFileSync(path.join(root,file),render(root,items,en));generated.push(file);
  }
  const targets=['index.html','zh.html','studio/index.html','studio/zh-index.html',
    ...new Set(items.map(item=>item.track).flatMap(track=>[`studio/${track}.html`,`studio/zh-${track}.html`]))];
  for(const file of targets) {
    const full=path.join(root,file);
    if(!fs.existsSync(full))continue;
    const en=!(file==='zh.html'||path.basename(file).startsWith('zh-'));
    let html=strip(fs.readFileSync(full,'utf8'));
    const href=(file.startsWith('studio/')?'../':'')+`nightly-${shift}${en?'.en':''}.html`;
    const excerpt=`<!-- nightly-homepage:start --><section class="section" id="nightly-research"><div class="section-heading"><p class="eyebrow">${shift} · ${en?'APPLICATION RESEARCH':'应用与选型研究'}</p><h2>${en?'Enterprise scenarios, integration architecture and selection':'企业应用场景、端到端架构与方案选择'}</h2><p class="section-intro">${en?'Cinetic editable content, pinned knowledge handoff and independently checked enterprise research artifacts. Synthetic TCO is not measured ROI.':'Cinetic可编辑内容、固定版本知识交接与独立核包的企业技术资产。合成TCO不等于实测ROI。'}</p><div class="actions"><a class="button primary" href="${href}">${en?'Open current research collection':'打开本班研究合集'}</a></div></div></section><!-- nightly-homepage:end -->`;
    assert.match(html,/<main\b[^>]*>/,file);
    const at=html.indexOf('</section>',html.indexOf('<main'));
    html=at<0?html.replace('</main>',excerpt+'</main>'):html.slice(0,at+10)+excerpt+html.slice(at+10);
    if(['index.html','zh.html'].includes(file)) {
      const cta=`<!-- nightly-homepage-cta:start --><a class="button" href="${href}">${shift} ${en?'Research':'研究合集'}</a><!-- nightly-homepage-cta:end -->`;
      html=html.replace('<div class="actions">','<div class="actions">'+cta);
    }
    fs.writeFileSync(full,html);generated.push(file);
  }
  return {packages:items.length,pages:generated};
}
module.exports={buildNightlyHomepage,packages};
if(require.main===module)console.log(JSON.stringify(buildNightlyHomepage(),null,2));

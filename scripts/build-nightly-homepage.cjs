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
  return result.map(item=>({...item,track:group(item.domain),
    html:item.files.filter(file=>file.target.endsWith('.html')).map(file=>({...file,title:title(root,file.target),
      query_language:fs.readFileSync(path.join(root,file.target),'utf8').includes('data-lang="en"')}))}));
}

function links(item,en) {
  const preferred=item.html.filter(file=>en?/\.en\.html$|\/index\.html$/.test(file.target):!file.target.endsWith('.en.html'));
  const selected=preferred.length?preferred:item.html;
  return selected.map(file=>`<li><a href="${escape(file.target+(en&&file.query_language?'?lang=en':''))}">${escape(file.title)}</a></li>`).join('');
}

function render(root,items,en) {
  return `<!doctype html><html lang="${en?'en':'zh-CN'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'"><title>${en?'Enterprise AI application research':'企业AI应用与架构选型研究'} · ${shift}</title>
<script>(()=>{const q=new URLSearchParams(location.search).get("scoutTheme");document.documentElement.dataset.theme=q||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");})();</script><style>${theme}</style></head><body><main>
<nav><a href="${en?'index.html':'zh.html'}">${en?'Home':'首页'}</a><a href="nightly-${shift}${en?'':'.en'}.html">${en?'中文':'English'}</a><a href="${en?'github-radar.html':'zh-github-radar.html'}">GitHub AI Radar</a></nav>
<p class="tag">ENTERPRISE APPLICATIONS · ARCHITECTURE · SELECTION</p><h1>${en?'Enterprise AI research: verified artifacts, explicit limits':'企业AI研究：封存交付物与明确边界'}</h1>
<div class="notice">${en?'This collection contains independently checked local artifact packages, not certified products or a cloud-service performance ranking. Synthetic calculations and reported capabilities remain labeled. Repository and website publication are separate checks.':'本合集只收录经独立核包的本地交付物，不是产品认证或云服务性能排行榜。合成计算与上游能力保持明确标注；仓库和网站是否发布须单独核验。'}</div>
<section><h2>${en?'Applications and selection before implementation detail':'先看应用场景与选型，再看实现细节'}</h2><p>${en?'Start with the business bottleneck, authorization boundary, integration effort and operating cost. The current Radar separates GitHub daily badges from exact 24-hour growth; missing baselines are not filled with zeros.':'先明确业务痛点、权限边界、集成投入与运维成本。本班Radar区分GitHub日徽标和精确24小时增长；缺失分母不填零。'}</p></section>
${items.map(item=>`<section data-nightly-domain="${escape(item.domain)}"><p class="tag">${escape(item.domain)}${item.topic?' · '+escape(item.topic):''}</p><h2>${escape(item.topic||item.html.find(file=>/\/index\.html$/.test(file.target))?.title||item.domain)}</h2><p>${escape(item.provenance)}</p><ul>${links(item,en)}</ul>${item.source_commit?`<details><summary>${en?'Artifact provenance':'交付物来源'}</summary><p>${escape(item.source_repository)} · <code>${escape(item.source_commit)}</code></p><p>${escape(item.publisher_validation)}</p><p>${en?'Source remote publication is a separate closeout check; a local SHA is not an online receipt.':'来源远端发布是独立收官检查；本地SHA不等于已在线收据。'}</p></details>`:''}</section>`).join('')}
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

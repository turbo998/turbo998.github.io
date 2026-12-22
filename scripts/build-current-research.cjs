const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {theme} = require('./build-nightly-radar.cjs');
const {sha256, destination} = require('./integrate-homepage-packet.cjs');
const {esc} = require('./lib/study-view.cjs');

const root = path.resolve(__dirname, '..');
const info = {
  'ai-infra': {track:'infra',zh:'企业 AI 基础设施',en:'Enterprise AI infrastructure',
    description:{zh:'容量、队列、预算与恢复的显式假设；保留资料与本班新题在入口分别计数。',en:'Explicit capacity, queue, budget and recovery assumptions. Retained work and new-shift topics are counted separately at the entrypoint.'}},
  data: {track:'data-infra',zh:'企业 Data + AI',en:'Enterprise Data + AI',
    description:{zh:'数据粒度、CDC 恢复、权限撤销与成本模型；数据链路绿灯不等于业务结果正确。',en:'Data grain, CDC recovery, permission revocation and economics. A green data pipeline does not establish a correct business outcome.'}},
  security: {track:'security',zh:'Agent 安全公开选编',en:'Curated public agent-security studies',
    description:{zh:'沙箱、终端与独立人工复核边界。仅收净化公开产物，不提供产品防护率或私有源码认证。',en:'Sandbox, endpoint and independent-human-review boundaries. Sanitized public outputs only, not product efficacy or private-source certification.'}},
  commerce: {track:'commerce',zh:'商业 Agent 与业务授权',en:'Commercial agents and business authority',
    description:{zh:'采购、订阅、差旅与商业流程选型；模型提案不能替代可执行交易授权。',en:'Procurement, subscriptions, travel and business-workflow selection. Model proposals do not replace transaction authority.'}},
  voice: {track:'voice',zh:'企业语音应用架构',en:'Enterprise voice application architecture',
    description:{zh:'呼叫、会议、展厅与长会话的选型和发布准入；真实报价、账户可用性与时延分别验证。',en:'Selection and release acceptance for calls, meetings, showrooms and long sessions. Verify quotes, account eligibility and latency separately.'}}
};
const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const tr = (value, en) => value[en ? 'en' : 'zh'];

function acceptedPackages(shift) {
  const registry = read(path.join(root, 'docs', 'nightly', shift, 'integrated-packages.json'));
  assert.equal(registry.shift_date, shift);
  return registry.packages.filter(item => item.publisher_acceptance?.status === 'accepted' &&
    !item.publication_gate?.startsWith('hold')).map(item => {
    assert.ok(info[item.domain], `Unknown public curation domain: ${item.domain}`);
    for (const file of item.files) {
      assert.equal(sha256(fs.readFileSync(destination(root, file.target))), file.sha256, `${file.target}: changed after acceptance`);
    }
    const zh = item.entrypoints?.zh || item.entrypoints?.['zh-CN'];
    const en = item.entrypoints?.en;
    assert.ok(zh && en, `${item.domain}: explicit bilingual entries required`);
    return {...item, entries:{zh,en}};
  });
}

function render(shift, items, rounds, en) {
  const s = en ? '.en' : '';
  const base = `workshops/github-trending-radar/nightly/${shift}/`;
  const sections = items.map(item => `<section data-domain="${esc(item.domain)}"><p class="tag">${esc(item.domain)}</p><h2>${esc(info[item.domain][en?'en':'zh'])}</h2><p>${esc(tr(info[item.domain].description,en))}</p><p><a href="${esc(item.entries[en?'en':'zh'])}">${en?'Open the selected bilingual package':'打开已选双语公开包'}</a></p><details><summary>${en?'Acceptance scope and provenance':'验收范围与来源'}</summary><p>${esc(item.publisher_acceptance.scope)}</p><p>${esc(item.provenance)}</p>${item.source_commit?`<p><a href="https://github.com/${esc(item.source_repository)}/tree/${esc(item.source_commit)}">${esc(item.source_repository)}</a> · <code>${esc(item.source_commit)}</code></p>`:`<p>${en?'Public export only. Private source, origin identifiers and operational manifests are not distributed.':'仅公开选编。私有源代码、来源标识与内部运维清单不随本页分发。'}</p>`}<p>${en?'Artifact checks do not certify cloud services, model quality, production security or actual ROI.':'文件与展示校验不是云服务、模型质量、生产安全或真实 ROI 认证。'}</p></details></section>`).join('');
  const topicLinks = rounds.map(round => {
    const file = base + round[en?'en':'zh'];
    const title = fs.readFileSync(path.join(root, file), 'utf8').match(/<title>([\s\S]*?)<\/title>/i)?.[1];
    assert.ok(title, `Missing topic title: ${file}`);
    return `<p><strong>Round ${round.round} · ${esc(round.repository)}</strong><br><a href="${file}">${title}</a> · <a href="${base}${round.id}.cards${s}.html">7-Card</a></p>`;
  }).join('');
  return `<!doctype html><html lang="${en?'en':'zh-CN'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'"><script>(()=>{const p=new URLSearchParams(location.search).get("scoutTheme");document.documentElement.dataset.theme=p||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");})();</script><title>${en?'Enterprise AI application research':'企业 AI 应用与架构选型研究'} · ${shift}</title><style>${theme}</style></head><body><main>
<nav><a href="${en?'index.html':'zh.html'}">${en?'Home':'首页'}</a><a href="nightly-${shift}${en?'':'.en'}.html">${en?'中文':'English'}</a><a href="${en?'github-radar.html':'zh-github-radar.html'}">GitHub AI Radar</a></nav>
<p class="tag">${shift} · APPLICATIONS / ARCHITECTURE / SELECTION</p><h1>${en?'Choose the business boundary before the agent framework':'先定业务边界，再选 Agent 框架'}</h1>
<div class="notice">${en?'Original scenario guides and independently checked public artifact packages, not product certification. Reported capabilities, synthetic calculations and measured repository observations remain separate. Source publication and website deployment are separate checks.':'原创场景指南与独立核包的公开资产，不是产品认证。上游能力、合成推演与实测仓库观察分别标注；源仓发布与网站部署单独核验。'}</div>
<section><h2>${en?'Three-minute architect briefing':'三分钟架构师导读'}</h2><p>${en?'Prefer authorized APIs over screen automation. Keep model reviews, UI events and skill instructions separate from business authority. Local indexes still need version, permission and model-egress checks. Compare managed services using actual integration and operating effort, not license labels alone.':'有接口先用受控 API，不优先屏幕点击。模型审查、UI 事件与技能说明均不能替代业务授权。本地索引仍需核查版本、权限和模型外发。托管选型比较真实集成与运维投入，不只比较许可标签。'}</p><p>${en?'GitHub daily badges are reported signals; exact 24h growth remains unknown. New-repository changes use real timestamped windows, including observed declines without inferred causes.':'GitHub 日徽标是上游报告信号，精确 24h 增长仍未知。新仓速度使用真实双时点窗口，回落保留负值且不推断原因。'}</p><a href="${base}workbench${s}.html">${en?'Top 15, fastest-rising boards and priority actions':'Top 15、飙升双榜与 P0 行动'}</a> · <a href="${base}summary${s}.svg">SVG</a> · <a href="${base}observed-velocity${s}.svg">${en?'Observed-window SVG':'实测窗口 SVG'}</a></section>
<section data-domain="radar"><h2>${en?'Independent application and selection FAQs':'独立应用与选型 FAQ'}</h2><p>${rounds.length} ${en?'independent topics; each has six sections, three Mermaid diagrams, architecture SVG, decision matrix, synthetic economics and seven 4:5 cards.':'个独立专题，各含六段式 FAQ、三张 Mermaid、SVG 架构图、选型矩阵、合成经济推演与七张 4:5 卡。'}</p>${topicLinks}</section>
${sections}<section><h2>${en?'Evidence and limitations':'证据与使用边界'}</h2><p>${en?'Only explicitly accepted public assets are listed. Producer reports and prior-version checks are not silently promoted to current acceptance. Unknown quality, prices, latency and production outcomes remain unknown.':'这里只列显式验收的公开资产。不把生产者自述或旧版本校验静默外推为当前验收。未知质量、价格、时延与生产效果保持未知。'}</p><p><a href="docs/nightly/${shift}/integrated-packages.json">${en?'Public package ledger':'公开包台账'}</a> · <a href="docs/nightly/${shift}/official-icon-verification.json">${en?'Official vendor icon byte verification':'官方图标字节核验'}</a></p></section></main></body></html>\n`;
}

function build(shift) {
  assert.match(shift,/^\d{4}-\d{2}-\d{2}$/);
  const items = acceptedPackages(shift);
  const rounds = read(path.join(root,'workshops','github-trending-radar','nightly',shift,'round-index.json')).rounds;
  for (const en of [false,true]) fs.writeFileSync(path.join(root,`nightly-${shift}${en?'.en':''}.html`),render(shift,items,rounds,en));
  const tracks = [...new Set(['benchmarks',...items.map(item=>info[item.domain].track)])];
  const files = ['index.html','zh.html','studio/index.html','studio/zh-index.html',
    ...tracks.flatMap(track=>[`studio/${track}.html`,`studio/zh-${track}.html`])];
  const updated = [], skipped = [];
  for (const file of files) {
    const full = path.join(root,file);
    if(!fs.existsSync(full)){skipped.push({file,reason:'No existing page'});continue;}
    let html = fs.readFileSync(full,'utf8');
    const marker=/<!-- nightly-homepage:start -->[\s\S]*?<!-- nightly-homepage:end -->/;
    if(!marker.test(html)){skipped.push({file,reason:'No owned nightly insertion marker'});continue;}
    const en=!(file==='zh.html'||path.basename(file).startsWith('zh-'));
    const href=(file.startsWith('studio/')?'../':'')+`nightly-${shift}${en?'.en':''}.html`;
    const section=`<section class="section" id="nightly-research"><div class="section-heading"><p class="eyebrow">${shift} · ${en?'APPLICATION RESEARCH':'应用与选型研究'}</p><h2>${en?'Enterprise scenarios, integration architecture and selection':'企业应用场景、集成架构与方案选型'}</h2><p class="section-intro">${en?'Independent FAQs, real observed GitHub velocity and accepted public research packages. Synthetic TCO is not measured ROI.':'独立 FAQ、GitHub 真实窗口热度与已核验公开研究包。合成 TCO 不等于实测 ROI。'}</p><div class="actions"><a class="button primary" href="${href}">${en?'Open the current research collection':'打开本班研究合集'}</a></div></div></section>`;
    html=html.replace(marker,`<!-- nightly-homepage:start -->${section}<!-- nightly-homepage:end -->`);
    html=html.replace(/<!-- nightly-homepage-cta:start -->[\s\S]*?<!-- nightly-homepage-cta:end -->/,`<!-- nightly-homepage-cta:start --><a class="button" href="${href}">${shift} ${en?'Research':'研究合集'}</a><!-- nightly-homepage-cta:end -->`);
    fs.writeFileSync(full,html);updated.push(file);
  }
  assert.ok(['index.html','zh.html','studio/index.html','studio/zh-index.html'].every(file=>updated.includes(file)),'Both homepages and hub entries must retain their owned insertion markers');
  console.log(JSON.stringify({shift,rounds:rounds.length,accepted_packages:items.length,updated,skipped},null,2));
}
if(require.main===module)build(process.argv[2]);
module.exports={build,acceptedPackages};

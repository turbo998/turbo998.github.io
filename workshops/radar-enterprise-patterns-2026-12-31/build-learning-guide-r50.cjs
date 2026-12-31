const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const {htmlShell}=require('../../scripts/build-radar-shift.cjs');
const root=__dirname;
const limit=50;
const esc=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const local=(value,en)=>value[en?'en':'zh'];
const routes=[
  {id:'knowledge',rounds:[26,27,28,29,30,36],start:[26,27,36],contract:28,
    title:{zh:'知识问答与企业搜索',en:'Knowledge answers and search'},
    goal:{zh:'先确认谁能看、资料是否新，再选择应用平台或检索组件。',en:'Establish access and freshness before choosing an app platform or retrieval components.'},
    gate:{zh:'用当前身份、源版本、撤权和引用支持验收，不只看答案演示。',en:'Accept current identity, revisions, revocation and citation support, not one answer demo.'}},
  {id:'workflow',rounds:[1,4,5,7,8,9,12,25,50],start:[1,12,50],contract:7,
    title:{zh:'跨系统流程与跨天审批',en:'Cross-system flows and approvals'},
    goal:{zh:'区分短任务、耐久流程和已有云编排，避免多套重试。',en:'Separate short jobs, durable flows and existing cloud orchestration; avoid stacked retries.'},
    gate:{zh:'故障后继续、接收端去重和真实业务回执用同一案例验证。',en:'Test continuation, receiver deduplication and real receipts on equal cases.'}},
  {id:'apps',rounds:[2,6,26,31,33],start:[2,6,33],
    title:{zh:'内部业务应用与团队自动化',en:'Internal apps and team automation'},
    goal:{zh:'低代码加速交付，但身份、连接器和商业许可仍需设计。',en:'Low code speeds delivery while identity, connectors and commercial rights remain explicit.'},
    gate:{zh:'先列业务角色、数据范围、凭据所有者与发布回滚责任。',en:'Define business roles, data scope, credential ownership and release/rollback duties.'}},
  {id:'coding',rounds:[23,24,45],start:[23,24,45],
    title:{zh:'研发Agent与代码交付',en:'Coding agents and delivery'},
    goal:{zh:'区分编码循环、执行环境、任务状态与企业集成。',en:'Separate the coding loop, execution environment, task state and enterprise integration.'},
    gate:{zh:'按真实仓库任务验权限、测试、差异审查与恢复，不照搬宣传成绩。',en:'Accept permissions, tests, diff review and recovery on real tasks, not vendor scores.'}},
  {id:'runtime',rounds:[3,10,11,20,25,37,38,39,43,44,45],start:[10,11,25],
    title:{zh:'Agent运行时、状态与记忆',en:'Agent runtimes, state and memory'},
    goal:{zh:'框架、协议、耐久层和托管服务不是同一选型层。',en:'Frameworks, protocols, durability and managed services are different selection layers.'},
    gate:{zh:'约定工具权限、人审恢复、状态/记忆范围和遗忘责任。',en:'Define tool rights, review/resume semantics, state/memory scope and erasure ownership.'}},
  {id:'interaction',rounds:[17,18,19,31,32,34,35],start:[18,19,35],
    title:{zh:'企业交互、生成式UI与聊天门户',en:'Enterprise interaction and chat'},
    goal:{zh:'协议和组件不等完整应用，聊天门户也不是执行沙箱。',en:'Protocols/components are not complete apps, and a chat portal is not an execution sandbox.'},
    gate:{zh:'核身份、共享、重连、后台恢复和工具执行位置；存量迁移单列。',en:'Review identity, sharing, reconnect, recovery and tool execution; separate legacy migration.'}},
  {id:'access',rounds:[13,14,20,21,22,40,41,42],start:[13,21,41],
    title:{zh:'模型、工具与协议接入',en:'Model, tool and protocol access'},
    goal:{zh:'统一入口之前，明确模型请求、MCP工具和A2A委托各自边界。',en:'Separate model traffic, MCP tools and A2A delegation before unifying entry points.'},
    gate:{zh:'目录可见、协议成功与真实业务授权分别验，预算与未知回执不混用。',en:'Accept catalog visibility, protocol success and business authorization separately.'}},
  {id:'quality',rounds:[15,16,46,47,48,49],start:[46,47,48],contract:49,
    title:{zh:'可观测、质量运营与CI回归',en:'Observability, quality and CI'},
    goal:{zh:'先复用既有观测，再补数据集、评审、网关或组织治理缺口。',en:'Reuse existing observation before adding datasets, review, gateway or governance.'},
    gate:{zh:'计划/实际覆盖、Judge出站、缓存、缺失与费用分别解释。',en:'Explain planned/actual coverage, judge egress, cache, missing data and billing.'}}
];
const references=new Set([7,28,49]);
const migrations=new Set([17,32]);
const topics=fs.readdirSync(root).filter(name=>/^r\d+-.*\.topic\.json$/.test(name))
  .map(name=>JSON.parse(fs.readFileSync(path.join(root,name))))
  .filter(topic=>topic.round<=limit).sort((a,b)=>a.round-b.round);
assert.deepEqual(topics.map(topic=>topic.round),Array.from({length:limit},(_,index)=>index+1));
const byRound=new Map(topics.map(topic=>[topic.round,topic]));
for(const topic of topics) {
  assert.ok(routes.some(route=>route.rounds.includes(topic.round)),`Unclassified R${topic.round}`);
  for(const suffix of ['.html','.en.html','.cards.html','.cards.en.html','.report.json']) assert.ok(fs.existsSync(path.join(root,topic.slug+suffix)));
}
for(const route of routes) {
  for(const round of [...route.rounds,...route.start,...(route.contract?[route.contract]:[])]) assert.ok(byRound.has(round));
  assert.ok(route.start.every(round=>!migrations.has(round)&&!references.has(round)));
}
const gates=[
  {zh:'业务：同一任务、合格条件和负责人。',en:'Business: equal tasks, acceptance and owner.'},
  {zh:'身份：真实主体、租户、工具与数据范围。',en:'Identity: real actors, tenants, tools and data scope.'},
  {zh:'数据：出站、索引、记忆、日志、保留和删除。',en:'Data: egress, index, memory, logs, retention and deletion.'},
  {zh:'执行：批准、重复副作用、未知回执与取消。',en:'Execution: approval, duplicates, unknown receipts and cancellation.'},
  {zh:'恢复：状态源、重试、升级、超时与演练。',en:'Recovery: state authority, retries, upgrades, timeout and drills.'},
  {zh:'许可：固定版本、核心、企业模块、模型和合同。',en:'Rights: pinned versions, core, enterprise modules, models and contracts.'},
  {zh:'证据：计划覆盖、缺失、合成与实测不可混报。',en:'Evidence: planned coverage, missing, synthetic and measured stay distinct.'},
  {zh:'成本：保留人工、平台、模型、运维与同质量口径。',en:'Cost: retained labor, platform, models, operations and equal quality.'}
];
function render(en) {
  const suffix=en?'.en':'';
  const studyLink=(round,brief=false)=>{
    const topic=byRound.get(round);
    const label=brief?(references.has(round)?(en?'Original local contract':'原创本地合约'):topic.repo):local(topic.title,en);
    return `<a href="${esc(topic.slug+suffix)}.html">R${round} · ${esc(label)}</a>`;
  };
  const body=`<style>
    .guide-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:16px}.guide-card{border:1px solid var(--cp-border);border-radius:16px;padding:18px;background:var(--cp-surface);min-width:0}.guide-card h3{margin-top:0;font-size:20px;line-height:1.35}.guide-card p{margin:12px 0}.guide-card ul{padding-left:20px}.guide-meta{font-size:13px;color:var(--cp-text-soft)}.guide-badge{display:inline-block;padding:3px 8px;border:1px solid var(--cp-border-strong);border-radius:10px;color:var(--cp-accent);margin:3px 4px 3px 0}.guide-controls{display:flex;flex-wrap:wrap;gap:14px;align-items:end}.guide-controls label{display:block;font-weight:600}.guide-controls>div{flex:1 1 240px}.guide-controls input,.guide-controls select{width:100%;max-width:100%}select{font:inherit;padding:10px 14px;border:1px solid var(--cp-border-strong);border-radius:10px;background:var(--cp-surface);color:var(--cp-text)}button{cursor:pointer}button:focus-visible,select:focus-visible{outline:3px solid var(--cp-accent);outline-offset:3px}[hidden]{display:none!important}.guide-links{display:flex;flex-wrap:wrap;gap:14px}.guide-count{font-weight:700;color:var(--cp-accent)}.guide-route-button{margin-top:8px}.guide-grid article{align-self:start}
  </style>
  <nav aria-label="${en?'Study navigation':'学习导航'}"><a href="learning-guide-r1-r50${en?'':'.en'}.html">${en?'中文':'English'}</a><a href="#routes">${en?'Choose a business problem':'先选业务问题'}</a><a href="#library">${en?'Search the studies':'筛选专题'}</a><a href="#review">${en?'Architecture review':'架构评审'}</a></nav>
  <p class="tag">2026-12-31 · ${en?'CURATED LEARNING ROUTES, NOT A RANKING':'编辑性学习路线，不是排名'}</p>
  <h1>${en?'Start with the business problem, not 50 study titles':'先选业务问题，不必从头读完50篇专题'}</h1>
  <p>${en?'Eight routes organize 50 studies, including three original offline references and two legacy-migration studies. Route order is editorial, not benchmark, popularity or production-readiness scoring.':'8条业务学习路线组织50篇专题，含3项原创离线参考、2项存量迁移专题。路线顺序是编辑性导航，不代表评测、热度或生产成熟度评分。'}</p>
  <div class="notice">${en?'Choose one problem → read the starting shortlist → compare an adequate managed/existing alternative → use equal business cases and the review contract. Product facts and verification dates stay in each study. This navigation does not refresh them.':'选一个业务问题 → 读起步候选 → 比较可用的托管/既有替代 → 按同一业务任务与验收合约试点。产品事实和核验日期见各专题，导航构建不会把旧事实变新。'}</div>
  <section id="routes"><h2>${en?'Eight starting routes':'8条起步路线'}</h2><div class="guide-grid">${routes.map(route=>`<article class="guide-card" data-route-card="${route.id}"><h3>${esc(local(route.title,en))}</h3><p>${esc(local(route.goal,en))}</p><ul>${route.start.map(round=>`<li>${studyLink(round,true)}</li>`).join('')}</ul><p class="guide-meta">${esc(local(route.gate,en))}</p>${route.contract?`<p>${en?'Reference contract':'参考合约'}: ${studyLink(route.contract,true)}</p>`:''}<button type="button" class="guide-route-button" data-route="${route.id}">${en?'Filter this area':'筛选这个领域'}</button></article>`).join('')}</div></section>
  <section id="library"><h2>${en?'Find the next relevant study':'找到下一篇相关专题'}</h2><div class="guide-controls"><div><label for="guide-search">${en?'Keyword, product or problem':'关键词、产品或问题'}</label><input id="guide-search" type="search" autocomplete="off"></div><div><label for="guide-category">${en?'Business area':'业务领域'}</label><select id="guide-category"><option value="">${en?'All studies':'全部专题'}</option>${routes.map(route=>`<option value="${route.id}">${esc(local(route.title,en))}</option>`).join('')}<option value="migration">${en?'Legacy migration only':'仅存量迁移'}</option><option value="reference">${en?'Original offline references':'原创离线参考'}</option></select></div><button type="button" id="guide-reset">${en?'Reset filters':'重置筛选'}</button></div><p id="guide-count" class="guide-count" role="status" aria-live="polite"></p><p id="guide-empty" hidden>${en?'No matching study. Change the keyword or area.':'没有匹配专题，请更换关键词或领域。'}</p><div id="guide-library" class="guide-grid">${topics.map(topic=>{
    const groups=routes.filter(route=>route.rounds.includes(topic.round)).map(route=>route.id);
    const badges=[references.has(topic.round)?(en?'Original reference · no vendor test':'原创参考 · 非产品测试'):null,migrations.has(topic.round)?(en?'Legacy migration · not a new adoption recommendation':'存量迁移 · 非新引入建议'):null].filter(Boolean);
    const search=[topic.repo,topic.title.zh,topic.title.en,topic.card_headline.zh,topic.card_headline.en].join(' ').toLowerCase();
    return `<article class="guide-card" data-study="${topic.round}" data-categories="${groups.join(' ')}${migrations.has(topic.round)?' migration':''}${references.has(topic.round)?' reference':''}" data-search="${esc(search)}"><p class="guide-meta">R${topic.round} · ${references.has(topic.round)?(en?'Original local contract':'原创本地合约'):esc(topic.repo)}</p><h3>${esc(local(topic.title,en))}</h3>${badges.map(badge=>`<span class="guide-badge">${esc(badge)}</span>`).join('')}<p>${esc(local(topic.card_headline,en))}</p><div class="guide-links"><a href="${topic.slug+suffix}.html">${en?'FAQ + diagrams + TCO':'FAQ · 架构 · TCO'}</a><a href="${topic.slug}.cards${suffix}.html">7-Card</a><a href="${topic.slug}.report.json">${en?'Sealed assumptions':'封存假设'}</a></div></article>`;
  }).join('')}</div><noscript><p>${en?'JavaScript is off. All 50 studies and links remain available; use browser text search.':'JavaScript未启用，全部50篇专题与链接仍可访问，可用浏览器文字查找。'}</p></noscript></section>
  <section id="review"><h2>${en?'Carry the same eight questions into every review':'每次评审都带上这8个问题'}</h2><ol>${gates.map(gate=>`<li>${esc(local(gate,en))}</li>`).join('')}</ol><p>${en?'All product capabilities are source-reported unless a study explicitly records execution. All TCO assumptions are synthetic, not quotes. Local reference fixtures are not model benchmarks or vendor certification.':'产品能力除非专题明确记录执行，否则均为来源报告。全部TCO是假设情景，不是报价；本地参考夹具不是模型Benchmark或产品认证。'}</p></section>
  <script>
  const search=document.getElementById('guide-search'),category=document.getElementById('guide-category'),cards=[...document.querySelectorAll('[data-study]')];
  function filterStudies(){const query=search.value.trim().toLowerCase(),group=category.value;let visible=0;for(const card of cards){const matches=(!query||card.dataset.search.includes(query))&&(!group||card.dataset.categories.split(' ').includes(group));card.hidden=!matches;if(matches)visible++;}document.getElementById('guide-count').textContent=visible+' / '+cards.length+' ${en?'matching studies':'篇匹配专题'}';document.getElementById('guide-empty').hidden=visible!==0;}
  search.addEventListener('input',filterStudies);category.addEventListener('change',filterStudies);document.getElementById('guide-reset').addEventListener('click',()=>{search.value='';category.value='';filterStudies();});
  for(const button of document.querySelectorAll('[data-route]'))button.addEventListener('click',()=>{search.value='';category.value=button.dataset.route;filterStudies();document.getElementById('library').scrollIntoView();});
  filterStudies();
  </script>`;
  return htmlShell(en?'Enterprise AI application learning routes':'企业AI应用学习路线',body,en);
}
assert.ok(process.argv.slice(2).every(arg=>arg==='--check'));
const outputs=[];
for(const en of [false,true]) {
  const name=`learning-guide-r1-r50${en?'.en':''}.html`,target=path.join(root,name),content=render(en);
  if(fs.existsSync(target)) assert.equal(fs.readFileSync(target,'utf8'),content,`Snapshot differs: ${name}`);
  else {
    assert.ok(!process.argv.includes('--check'),`Missing snapshot: ${name}`);
    fs.writeFileSync(target,content,{flag:'wx'});
  }
  outputs.push(name);
}
console.log(JSON.stringify({topics:topics.length,routes:routes.length,original_references:references.size,migration_only_studies:migrations.size,outputs,remote_requests:0}));

import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"ixbrl-remotion-d3-waterfall-musetalk-sec-gate-recommended":{id:"ixbrl-remotion-d3-waterfall-musetalk-sec-gate-recommended",label:"SEC iXBRL AST Lock + Remotion / D3.js 60fps Charts + 8-Locale MuseTalk CFO PIP (Recommended)",tag:"100% GAAP/Non-GAAP Truth · 3.5 Min Post-Close Publish · $0.22/Video · +$6.55M/Yr",description:"Compiles audited SEC 10-Q/10-K iXBRL filings and ERP variance tables into 8-locale investor & boardroom video briefings within 3.5 minutes of market close using deterministic D3.js + Remotion SVG charts and AKS MuseTalk PIP.",recommendedStack:"Stage 1 iXBRL SHA-256 Figure Lock + Stage 2 Remotion/D3.js 60fps Revenue Bridge & Reg-G Safe-Harbor Gate + Stage 3 8-Locale Azure Speech & MuseTalk PIP",defaultInput:{presetId:"ixbrl-remotion-d3-waterfall-musetalk-sec-gate-recommended",quarterlyBriefingsAndBuDecksCount:140,lockIxbrlSha256LedgerParser:!0,enableRemotionD3AnimatedWaterfallAndSecFooter:!0,enable8LocaleAzureSpeechMuseTalkCfoPip:!0}},"divisional-fpa-monthly-variance-bridge-remotion-batch":{id:"divisional-fpa-monthly-variance-bridge-remotion-batch",label:"Enterprise FP&A Mode: Automated Monthly BU EBITDA Bridge & Variance Video Briefings",tag:"$0.12/Video · Direct Fabric / Snowflake SQL to 60fps D3 Waterfall",description:"Streams governed Microsoft Fabric / ERP actual-vs-budget variance tables directly into parameterized Remotion + D3.js waterfall templates for 140 global business units.",recommendedStack:"Fabric OneLake / ERP SQL + D3.js SVG Waterfall + Remotion Lambda + SSML Narration",defaultInput:{presetId:"divisional-fpa-monthly-variance-bridge-remotion-batch",quarterlyBriefingsAndBuDecksCount:200,lockIxbrlSha256LedgerParser:!0,enableRemotionD3AnimatedWaterfallAndSecFooter:!0,enable8LocaleAzureSpeechMuseTalkCfoPip:!0}},"multilingual-8locale-investor-relations-roadshow-briefing":{id:"multilingual-8locale-investor-relations-roadshow-briefing",label:"Global Institutional Roadshow Mode: 8-Locale CFO Avatar + SEC Reg-G Reconciliation Gate",tag:"100% GAAP-to-Non-GAAP Footnote Lock · Instant EN/ZH/JA/DE/FR/AR IR Portal Sync",description:"Enforces mandatory SEC Regulation G reconciliation tables alongside 8-locale SSML-synced CFO avatar commentary and C2PA cryptographic signing.",recommendedStack:"iXBRL Reg-G Validator + Remotion Dual-Chart Layout + AKS MuseTalk CFO Avatar + C2PA v2.1",defaultInput:{presetId:"multilingual-8locale-investor-relations-roadshow-briefing",quarterlyBriefingsAndBuDecksCount:160,lockIxbrlSha256LedgerParser:!0,enableRemotionD3AnimatedWaterfallAndSecFooter:!0,enable8LocaleAzureSpeechMuseTalkCfoPip:!0}},"naive-ai-video-chart-generation-and-72hr-agency-edit":{id:"naive-ai-video-chart-generation-and-72hr-agency-edit",label:"Naive AI Video Chart Generation or 72-Hour Manual IR Agency Rush Edit (Anti-Pattern)",tag:"0.0% AI Chart Number Accuracy · $4,800 Rush Agency Fee · Misses Market Window",description:"Anti-pattern: diffusion video models hallucinate 100% of financial bar heights and axis numbers (securities compliance violation), while manual agency motion graphics take 72 hours after market close.",recommendedStack:"Pixel Diffusion Chart Generation or 72-Hr Manual After-Effects Agency Rush (Anti-Pattern)",defaultInput:{presetId:"naive-ai-video-chart-generation-and-72hr-agency-edit",quarterlyBriefingsAndBuDecksCount:140,lockIxbrlSha256LedgerParser:!1,enableRemotionD3AnimatedWaterfallAndSecFooter:!1,enable8LocaleAzureSpeechMuseTalkCfoPip:!1}}};function g(a){const e=a.lockIxbrlSha256LedgerParser&&a.enableRemotionD3AnimatedWaterfallAndSecFooter?100:0,r=a.lockIxbrlSha256LedgerParser&&a.enableRemotionD3AnimatedWaterfallAndSecFooter?3.5:4320,n=a.presetId==="naive-ai-video-chart-generation-and-72hr-agency-edit"?4800:a.presetId==="divisional-fpa-monthly-variance-bridge-remotion-batch"?.12:.22,i=4800,s=e===100&&r<=5&&n<=.5,c=Math.min(Math.max(a.quarterlyBriefingsAndBuDecksCount/140,.4),2.5),d=s?Number((6.55+(c-1)*.62).toFixed(2)):0;return{financialFigureAccuracyPct:e,postFilingPublishLatencyMins:r,costPerEarningsVideoUsd:n,naiveAgencyRushFeePerVideoUsd:i,earningsVideoAuditPass:s,annualIrAndFpaAutomationSavingsMillionUsd:d}}const t={...l["ixbrl-remotion-d3-waterfall-musetalk-sec-gate-recommended"].defaultInput};function o(){const a=document.querySelector("#app");if(!a)return;const e=g(t),r=l[t.presetId];a.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 673 · 462nd Workbench · Domain 3 (#domain-production #91)</span>
          <h1>Enterprise Investor Relations &amp; Quarterly Earnings Video Compiler Studio</h1>
          <p class="subtitle">${r.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.earningsVideoAuditPass?"pass":"fail"}">
          ${e.earningsVideoAuditPass?"100% iXBRL GAAP TRUTH · 3.5 MIN POST-CLOSE · $0.22/VIDEO":"0% AI CHART ACCURACY · 72-HR AGENCY EARNINGS DELAY"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Investor Earnings Video Compiler Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="ixbrl-remotion-d3-waterfall-musetalk-sec-gate-recommended"?"active":""}">
          Recommended: iXBRL SHA-256 Lock + Remotion/D3.js Charts + 8-Locale MuseTalk
        </button>
        <button id="preset-fpa" class="preset-btn ${t.presetId==="divisional-fpa-monthly-variance-bridge-remotion-batch"?"active":""}">
          Enterprise FP&amp;A Mode: 200-BU Monthly EBITDA Bridge ($0.12/Video)
        </button>
        <button id="preset-roadshow" class="preset-btn ${t.presetId==="multilingual-8locale-investor-relations-roadshow-briefing"?"active":""}">
          Global IR Roadshow Mode: SEC Reg-G Gate + 8-Locale CFO Avatar
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-ai-video-chart-generation-and-72hr-agency-edit"?"active":""}">
          Naive AI Video Chart Generation / 72-Hr Agency Edit (0% Chart Truth)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">GAAP / Non-GAAP Figure Truth</span>
          <strong id="kpi-truth" class="kpi-val">${e.financialFigureAccuracyPct.toFixed(1)}%</strong>
          <span class="kpi-sub">SHA-256 locked to audited SEC iXBRL filing</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Post-Close Publish Latency</span>
          <strong id="kpi-latency" class="kpi-val">${e.postFilingPublishLatencyMins<=10?`${e.postFilingPublishLatencyMins.toFixed(1)} mins`:"72 hrs"}</strong>
          <span class="kpi-sub">Live before earnings call Q&amp;A begins</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Earnings Briefing</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerEarningsVideoUsd.toFixed(2)} / video</strong>
          <span class="kpi-sub">vs $${e.naiveAgencyRushFeePerVideoUsd.toFixed(0)} rush financial agency edit</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual IR &amp; FP&amp;A Video ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualIrAndFpaAutomationSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${t.quarterlyBriefingsAndBuDecksCount} BU &amp; investor briefings</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Earnings Video Compiler Controls</h2>
          <label class="control-row">
            <span>Quarterly IR &amp; BU Variance Videos: <strong>${t.quarterlyBriefingsAndBuDecksCount} briefings</strong></span>
            <input id="slider-decks" type="range" min="40" max="280" step="20" value="${t.quarterlyBriefingsAndBuDecksCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-ixbrl" type="checkbox" ${t.lockIxbrlSha256LedgerParser?"checked":""} />
            <span>Stage 1: Audited SEC iXBRL / ERP Ledger SHA-256 Figure Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-d3" type="checkbox" ${t.enableRemotionD3AnimatedWaterfallAndSecFooter?"checked":""} />
            <span>Stage 2: Remotion + D3.js 60fps Waterfall &amp; Reg-G Safe-Harbor Gate</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-cfo" type="checkbox" ${t.enable8LocaleAzureSpeechMuseTalkCfoPip?"checked":""} />
            <span>Stage 3: 8-Locale Azure Speech SSML + AKS MuseTalk CFO Avatar</span>
          </label>
          <div class="routing-pill">
            <strong>Active Financial Video Architecture:</strong><br/>
            <span>${r.recommendedStack}</span>
          </div>
        </aside>

        <section id="earnings-stage" class="stage-panel">
          <div class="stage-header">
            <span>SEC iXBRL / ERP Ledger -> Remotion + D3.js 60fps Animated Bridge Charts -> 8-Locale CFO Avatar Video</span>
            <span>GAAP Truth: ${e.financialFigureAccuracyPct.toFixed(1)}% · Publish: ${e.postFilingPublishLatencyMins<=10?`${e.postFilingPublishLatencyMins.toFixed(1)}m`:"72h"}</span>
          </div>
          <svg id="earnings-svg" viewBox="0 0 820 340" role="img" aria-label="Enterprise Investor Relations & Quarterly Earnings Video Compiler">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Stage 1: Audited iXBRL / ERP Ledger Parser -->
            <rect x="20" y="24" width="246" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="36" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. iXBRL SHA-256 LEDGER LOCK</text>
            <rect x="36" y="70" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="94" fill="#f8fafc" font-size="11" font-weight="700">Zero-Hallucination Data Binding:</text>
            <text x="48" y="114" fill="#cbd5e1" font-size="10">• Parses SEC 10-Q/10-K iXBRL tags</text>
            <text x="48" y="132" fill="#cbd5e1" font-size="10">• Verifies GAAP vs Non-GAAP bridge</text>
            <text x="48" y="152" fill="#34d399" font-size="10" font-weight="700">Figure Accuracy: ${e.financialFigureAccuracyPct.toFixed(1)}% (Zero LLM Math)</text>

            <rect x="36" y="190" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="214" fill="#a855f7" font-size="11" font-weight="700">Why AI Video Models Are Banned:</text>
            <text x="48" y="234" fill="#cbd5e1" font-size="10">Sora 2 / Veo 3 invent fake bar heights</text>
            <text x="48" y="252" fill="#cbd5e1" font-size="10">and corrupt EPS digits (SEC violation)</text>
            <text x="48" y="272" fill="#38bdf8" font-size="10" font-weight="700">100% Deterministic D3 + Remotion</text>

            <!-- Stage 2: Remotion + D3.js 60fps Animated Bridge Charts -->
            <rect x="286" y="24" width="246" height="292" rx="12" fill="#111827" stroke="${e.earningsVideoAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="302" y="52" fill="#34d399" font-size="13" font-weight="700">2. REMOTION + D3.JS COMPILER</text>
            <rect x="302" y="70" width="214" height="130" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="314" y="94" fill="#f8fafc" font-size="11" font-weight="700">60fps Vector Financial Charts:</text>
            <text x="314" y="116" fill="#cbd5e1" font-size="10">• Exact D3.js scaleLinear() bar heights</text>
            <text x="314" y="132" fill="#38bdf8" font-size="10">• YoY / QoQ basis-point delta badges</text>
            <text x="314" y="152" fill="#cbd5e1" font-size="10">• Mandatory SEC Reg-G &amp; Safe-Harbor</text>
            <text x="314" y="168" fill="#a855f7" font-size="10">  4.5:1 WCAG AA legal footer lock</text>
            <text x="314" y="190" fill="#34d399" font-size="11" font-weight="700">Publish: ${e.postFilingPublishLatencyMins<=10?`${e.postFilingPublishLatencyMins.toFixed(1)} mins`:"72 hrs"} ($${e.costPerEarningsVideoUsd.toFixed(2)})</text>

            <rect x="302" y="214" width="214" height="82" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="314" y="238" fill="#38bdf8" font-size="11" font-weight="700">Zero Embargo Leakage (On-Prem/VPC):</text>
            <text x="314" y="258" fill="#cbd5e1" font-size="10">Renders inside isolated VPC container</text>
            <text x="314" y="276" fill="#cbd5e1" font-size="10">prior to market-close press release</text>

            <!-- Stage 3: 8-Locale CFO Avatar & C2PA Audit Trail -->
            <rect x="552" y="24" width="248" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="568" y="52" fill="#c084fc" font-size="13" font-weight="700">3. 8-LOCALE CFO AVATAR &amp; C2PA</text>
            <rect x="568" y="70" width="216" height="156" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="580" y="94" fill="#f8fafc" font-size="11" font-weight="700">Global Institutional Reach:</text>
            <text x="580" y="116" fill="#cbd5e1" font-size="10">1. Azure AI Speech SSML lexicon</text>
            <text x="580" y="132" fill="#cbd5e1" font-size="10">   locks GAAP/EBITDA pronunciation</text>
            <text x="580" y="152" fill="#cbd5e1" font-size="10">2. Word marks trigger D3 bar glow</text>
            <text x="580" y="168" fill="#cbd5e1" font-size="10">   at exact spoken millisecond</text>
            <text x="580" y="192" fill="#38bdf8" font-size="10" font-weight="700">3. HSM C2PA v2.1 Signed MP4</text>
            <text x="580" y="208" fill="#34d399" font-size="10" font-weight="700">   blocks deepfake market spoofing</text>

            <rect x="568" y="242" width="216" height="54" rx="8" fill="#064e3b" />
            <text x="580" y="264" fill="#ecfdf5" font-size="11" font-weight="700">Investor Relations &amp; FP&amp;A ROI</text>
            <text x="580" y="284" fill="#a7f3d0" font-size="12" font-weight="700">Savings: +$${e.annualIrAndFpaAutomationSavingsMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const n=(i,s)=>{document.querySelector(i)?.addEventListener("click",()=>{Object.assign(t,l[s].defaultInput),o()})};n("#preset-recommended","ixbrl-remotion-d3-waterfall-musetalk-sec-gate-recommended"),n("#preset-fpa","divisional-fpa-monthly-variance-bridge-remotion-batch"),n("#preset-roadshow","multilingual-8locale-investor-relations-roadshow-briefing"),n("#preset-naive","naive-ai-video-chart-generation-and-72hr-agency-edit"),document.querySelector("#slider-decks")?.addEventListener("input",i=>{t.quarterlyBriefingsAndBuDecksCount=Number(i.target.value),o()}),document.querySelector("#toggle-ixbrl")?.addEventListener("change",i=>{t.lockIxbrlSha256LedgerParser=i.target.checked,o()}),document.querySelector("#toggle-d3")?.addEventListener("change",i=>{t.enableRemotionD3AnimatedWaterfallAndSecFooter=i.target.checked,o()}),document.querySelector("#toggle-cfo")?.addEventListener("change",i=>{t.enable8LocaleAzureSpeechMuseTalkCfoPip=i.target.checked,o()})}o();

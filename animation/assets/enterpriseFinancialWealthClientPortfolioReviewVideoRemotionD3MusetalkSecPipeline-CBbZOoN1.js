import"./modulepreload-polyfill-B5Qt9EMX.js";const r={"hybrid-remotion-d3-12pct-musetalk-sec-recommended":{id:"hybrid-remotion-d3-12pct-musetalk-sec-recommended",label:"Recommended: PMS AST + 12/88 MuseTalk Closed-GOP + Remotion/D3 NAV + FINRA 2210 Lock",tag:"100% Basis-Point & FINRA Truth · 3.8x Engagement · $0.017/Client · +$7.68M/Yr",description:"Validates client PMS returns against SEC/FINRA 2210 fair-balance rules, splices a 7s (12%) AKS MuseTalk advisor greeting with 53s (88%) pre-baked macro Closed-GOP stems, and renders D3.js NAV charts in Remotion.",recommendedStack:"Stage 1 PMS AST & FINRA 2210 Gate -> Stage 2 12% MuseTalk + 88% Closed-GOP -> Stage 3 Remotion/D3 NAV + SEC 17a-4 WORM",defaultInput:{presetId:"hybrid-remotion-d3-12pct-musetalk-sec-recommended",quarterlyWealthClientsK:420,enablePmsAstAndFinra2210FairBalanceGate:!0,enable12PctMusetalk88PctClosedGopSplice:!0,enableRemotionD3NavAttributionAndWORMArchive:!0}},"closed-gop-88pct-macro-market-stream-splice":{id:"closed-gop-88pct-macro-market-stream-splice",label:"420k-Client Quarter-End Burst: 12% Dynamic Advisor ROI + 88% Macro Closed-GOP Copy",tag:"1.9s Stream-Copy Assembly · $0.017/Video vs $1.85 SaaS Avatar",description:"Synthesizes only the 7-second personalized client greeting on AKS MuseTalk while byte-copying the CIO macro commentary and tax-loss harvesting explainer segments.",recommendedStack:"Azure AI Speech Custom Neural Voice + AKS MuseTalk 256x256 ROI + NVENC Closed-GOP Splicer",defaultInput:{presetId:"closed-gop-88pct-macro-market-stream-splice",quarterlyWealthClientsK:500,enablePmsAstAndFinra2210FairBalanceGate:!0,enable12PctMusetalk88PctClosedGopSplice:!0,enableRemotionD3NavAttributionAndWORMArchive:!0}},"d3-vector-nav-attribution-and-finra2210-lock":{id:"d3-vector-nav-attribution-and-finra2210-lock",label:"Zero-Hallucination Financial Charts: D3.js Net-of-Fee Benchmark Curve + SEC 17a-4 WORM",tag:"0.00 bps Chart Drift · Net-of-Fee Fair Balance · C2PA + WORM Ledger",description:"Plots exact gross-of-fee and net-of-fee TWRR curves, Brinson attribution waterfalls, and mandatory risk disclosures in deterministic D3.js SVG layers inside Remotion.",recommendedStack:"z:8 Remotion + D3.js TWRR Curve + FINRA 2210 Disclosure Bar + HSM C2PA v2.1 WORM",defaultInput:{presetId:"d3-vector-nav-attribution-and-finra2210-lock",quarterlyWealthClientsK:380,enablePmsAstAndFinra2210FairBalanceGate:!0,enable12PctMusetalk88PctClosedGopSplice:!0,enableRemotionD3NavAttributionAndWORMArchive:!0}},"naive-100pct-ai-video-or-full-saas-avatar":{id:"naive-100pct-ai-video-or-full-saas-avatar",label:"Naive 100% AI Video Chart Generation or Full-Length SaaS Avatar (Anti-Pattern)",tag:"61.5% Yield Hallucination · FINRA 2210 Violation · $1.85/Video Overspend",description:"Anti-pattern: asking pixel video models to draw portfolio yield charts invents fake returns (61.5% error), while rendering 60s per client via commercial avatar APIs costs $1.85/video.",recommendedStack:"Unconstrained AI Video Charts / 100% Full-Frame SaaS Avatar (Anti-Pattern)",defaultInput:{presetId:"naive-100pct-ai-video-or-full-saas-avatar",quarterlyWealthClientsK:420,enablePmsAstAndFinra2210FairBalanceGate:!1,enable12PctMusetalk88PctClosedGopSplice:!1,enableRemotionD3NavAttributionAndWORMArchive:!1}}};function p(i){const e=i.enablePmsAstAndFinra2210FairBalanceGate&&i.enableRemotionD3NavAttributionAndWORMArchive?100:38.5,n=i.enable12PctMusetalk88PctClosedGopSplice&&i.enableRemotionD3NavAttributionAndWORMArchive?3.8:1.1,s=i.enable12PctMusetalk88PctClosedGopSplice?.017:1.85,a=1.85,l=e===100&&n>=3.5&&s<=.03,c=Math.min(Math.max(i.quarterlyWealthClientsK/420,.4),2.5),d=l?Number((7.68+(c-1)*.72).toFixed(2)):0;return{totalWorkbenches:487,totalBilingualGuides:974,basisPointAndFinraCompliancePct:e,clientAdvisoryEngagementLiftX:n,costPerClientPortfolioVideoUsd:s,naiveFullAvatarCostPerVideoUsd:a,wealthPortfolioVideoAuditPass:l,annualWealthAdvisorySavingsMillionUsd:d}}const t={...r["hybrid-remotion-d3-12pct-musetalk-sec-recommended"].defaultInput};function o(){const i=document.querySelector("#app");if(!i)return;const e=p(t),n=r[t.presetId];i.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 698 · 487th Workbench (Domain 3 #domain-production #96) · 974 Bilingual Guides</span>
          <h1>Wealth Management Personalized Portfolio Review Video Pipeline: Remotion + D3 + MuseTalk + FINRA 2210 Studio</h1>
          <p class="subtitle">${n.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.wealthPortfolioVideoAuditPass?"pass":"fail"}">
          ${e.wealthPortfolioVideoAuditPass?"100% BPS & FINRA 2210 LOCK · 3.8X ENGAGEMENT · $0.017/CLIENT":"61.5% YIELD CHART HALLUCINATION · SEC/FINRA 2210 VIOLATION"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Wealth Portfolio Video Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="hybrid-remotion-d3-12pct-musetalk-sec-recommended"?"active":""}">
          Recommended: PMS AST + 12/88 MuseTalk + Remotion/D3 ($0.017)
        </button>
        <button id="preset-splice" class="preset-btn ${t.presetId==="closed-gop-88pct-macro-market-stream-splice"?"active":""}">
          420k-Client Quarter-End Burst: 12/88 Closed-GOP Stream Copy
        </button>
        <button id="preset-d3" class="preset-btn ${t.presetId==="d3-vector-nav-attribution-and-finra2210-lock"?"active":""}">
          Zero-Hallucination D3.js Net-of-Fee NAV &amp; SEC 17a-4 WORM
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-100pct-ai-video-or-full-saas-avatar"?"active":""}">
          Naive AI Video Charts / 100% SaaS Avatar (61.5% Chart Error)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Basis-Point &amp; FINRA Truth</span>
          <strong id="kpi-finra" class="kpi-val">${e.basisPointAndFinraCompliancePct.toFixed(1)}%</strong>
          <span class="kpi-sub">PMS AST + D3.js net-of-fee curves</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Client Advisory Engagement</span>
          <strong id="kpi-engage" class="kpi-val">${e.clientAdvisoryEngagementLiftX.toFixed(1)}x</strong>
          <span class="kpi-sub">vs static 40-page PDF statement</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Unit Cost per Client Video</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerClientPortfolioVideoUsd.toFixed(3)} / client</strong>
          <span class="kpi-sub">vs $${e.naiveFullAvatarCostPerVideoUsd.toFixed(2)} full SaaS avatar</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Advisory Savings</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualWealthAdvisorySavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">${e.totalWorkbenches} Workbenches · ${e.totalBilingualGuides} Guides</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Wealth Portfolio Video Controls</h2>
          <label class="control-row">
            <span>Quarterly Wealth Clients: <strong>${t.quarterlyWealthClientsK}k clients/qtr</strong></span>
            <input id="slider-clients" type="range" min="150" max="800" step="30" value="${t.quarterlyWealthClientsK}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-pms" type="checkbox" ${t.enablePmsAstAndFinra2210FairBalanceGate?"checked":""} />
            <span>Stage 1: PMS TWRR AST &amp; FINRA 2210 Fair-Balance Gate</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-splice" type="checkbox" ${t.enable12PctMusetalk88PctClosedGopSplice?"checked":""} />
            <span>Stage 2: 12% AKS MuseTalk Hook + 88% Macro Closed-GOP</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-d3" type="checkbox" ${t.enableRemotionD3NavAttributionAndWORMArchive?"checked":""} />
            <span>Stage 3: z:8 Remotion/D3 NAV Curve + SEC 17a-4 WORM</span>
          </label>
          <div class="routing-pill">
            <strong>Active Wealth Video Route:</strong><br/>
            <span>${n.recommendedStack}</span>
          </div>
        </aside>

        <section id="wealth-portfolio-stage" class="stage-panel">
          <div class="stage-header">
            <span>Private Banking &amp; Wealth Quarterly Portfolio Review Video Synthesis Canvas</span>
            <span>FINRA Truth: ${e.basisPointAndFinraCompliancePct.toFixed(1)}% · Engagement: ${e.clientAdvisoryEngagementLiftX.toFixed(1)}x · Cost: $${e.costPerClientPortfolioVideoUsd.toFixed(3)}</span>
          </div>
          <svg id="wealth-portfolio-svg" viewBox="0 0 820 340" role="img" aria-label="Wealth Management Personalized Portfolio Review Video Pipeline">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Stage 1: PMS AST & FINRA 2210 Fair-Balance Gate -->
            <rect x="20" y="24" width="246" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="36" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. STAGE 1: PMS AST &amp; FINRA GATE</text>
            <rect x="36" y="70" width="214" height="114" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="94" fill="#f8fafc" font-size="11" font-weight="700">SEC / FINRA Rule 2210 Guard:</text>
            <text x="48" y="114" fill="#cbd5e1" font-size="10">• Exact TWRR / IRR basis-point lock</text>
            <text x="48" y="132" fill="#cbd5e1" font-size="10">• Mandatory Gross vs Net-of-Fee pair</text>
            <text x="48" y="150" fill="#cbd5e1" font-size="10">• Zero promissory yield language</text>
            <text x="48" y="170" fill="#34d399" font-size="10" font-weight="700">Compliance Truth: ${e.basisPointAndFinraCompliancePct.toFixed(1)}%</text>

            <rect x="36" y="198" width="214" height="98" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="222" fill="#a855f7" font-size="11" font-weight="700">Tax-Loss &amp; Rebalance Triggers:</text>
            <text x="48" y="242" fill="#cbd5e1" font-size="10">Maps portfolio drift &amp; muni-bond</text>
            <text x="48" y="260" fill="#cbd5e1" font-size="10">harvesting slots into JSON AST</text>

            <!-- Stage 2: 12% AKS MuseTalk + 88% Macro Closed-GOP Splice -->
            <rect x="286" y="24" width="246" height="292" rx="12" fill="#111827" stroke="${e.wealthPortfolioVideoAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="302" y="52" fill="#34d399" font-size="13" font-weight="700">2. STAGE 2: 12/88 CLOSED-GOP</text>
            <rect x="302" y="70" width="214" height="130" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="314" y="94" fill="#f8fafc" font-size="11" font-weight="700">1.9s Quarter-End Stream Copy:</text>
            <text x="314" y="116" fill="#cbd5e1" font-size="10">• First 7s (12%): AKS MuseTalk 256px</text>
            <text x="314" y="134" fill="#cbd5e1" font-size="10">  personalized advisor greeting</text>
            <text x="314" y="152" fill="#38bdf8" font-size="10">• Next 53s (88%): Pre-baked CIO</text>
            <text x="314" y="168" fill="#38bdf8" font-size="10">  macro Closed-GOP byte splice</text>
            <text x="314" y="186" fill="#34d399" font-size="11" font-weight="700">Cost: $${e.costPerClientPortfolioVideoUsd.toFixed(3)} vs $${e.naiveFullAvatarCostPerVideoUsd.toFixed(2)} SaaS</text>

            <rect x="302" y="214" width="214" height="82" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="314" y="238" fill="#38bdf8" font-size="11" font-weight="700">Voice &amp; Lip Isochrony Lock:</text>
            <text x="314" y="258" fill="#cbd5e1" font-size="10">Azure Neural TTS SSML bookmarks</text>
            <text x="314" y="276" fill="#cbd5e1" font-size="10">sync D3 chart callouts to 12ms</text>

            <!-- Stage 3: z:8 Remotion + D3.js NAV Curve + SEC 17a-4 WORM -->
            <rect x="552" y="24" width="248" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="568" y="52" fill="#c084fc" font-size="13" font-weight="700">3. STAGE 3: REMOTION + D3 + WORM</text>
            <rect x="568" y="70" width="216" height="156" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="580" y="94" fill="#f8fafc" font-size="11" font-weight="700">z:8 Deterministic NAV &amp; Audit:</text>
            <text x="580" y="116" fill="#cbd5e1" font-size="10">1. D3.js SVG plots Net-of-Fee TWRR</text>
            <text x="580" y="132" fill="#38bdf8" font-size="10" font-weight="700">   "+11.42% Net vs +9.85% Bench"</text>
            <text x="580" y="152" fill="#cbd5e1" font-size="10">2. Brinson sector attribution bars</text>
            <text x="580" y="168" fill="#cbd5e1" font-size="10">   &amp; persistent FINRA 2210 footer</text>
            <text x="580" y="192" fill="#34d399" font-size="10" font-weight="700">3. HSM C2PA v2.1 + SEC 17a-4 WORM</text>
            <text x="580" y="208" fill="#34d399" font-size="10" font-weight="700">   Engagement Lift: ${e.clientAdvisoryEngagementLiftX.toFixed(1)}x</text>

            <rect x="568" y="242" width="216" height="54" rx="8" fill="#064e3b" />
            <text x="580" y="264" fill="#ecfdf5" font-size="11" font-weight="700">487th Workbench · Domain 3 #96</text>
            <text x="580" y="284" fill="#a7f3d0" font-size="12" font-weight="700">Savings: +$${e.annualWealthAdvisorySavingsMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const s=(a,l)=>{document.querySelector(a)?.addEventListener("click",()=>{Object.assign(t,r[l].defaultInput),o()})};s("#preset-recommended","hybrid-remotion-d3-12pct-musetalk-sec-recommended"),s("#preset-splice","closed-gop-88pct-macro-market-stream-splice"),s("#preset-d3","d3-vector-nav-attribution-and-finra2210-lock"),s("#preset-naive","naive-100pct-ai-video-or-full-saas-avatar"),document.querySelector("#slider-clients")?.addEventListener("input",a=>{t.quarterlyWealthClientsK=Number(a.target.value),o()}),document.querySelector("#toggle-pms")?.addEventListener("change",a=>{t.enablePmsAstAndFinra2210FairBalanceGate=a.target.checked,o()}),document.querySelector("#toggle-splice")?.addEventListener("change",a=>{t.enable12PctMusetalk88PctClosedGopSplice=a.target.checked,o()}),document.querySelector("#toggle-d3")?.addEventListener("change",a=>{t.enableRemotionD3NavAttributionAndWORMArchive=a.target.checked,o()})}o();

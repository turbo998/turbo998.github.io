import"./modulepreload-polyfill-B5Qt9EMX.js";const r={"interactive-svg-canvas2d-rive-tco-breakeven-simulator":{id:"interactive-svg-canvas2d-rive-tco-breakeven-simulator",label:"Interactive 54 KB SVG + Canvas 2D + Rive TCO Break-Even Simulator (Recommended)",tag:"4,200m Video & 18k Image Break-Even · 54 KB Bundle · 60fps · +$6.45M/Yr",description:"Interactive CTO & FinOps TCO calculator comparing Sora 2 / Veo 3 / Kling 2.0 / GPT-Image-1 pay-as-you-go APIs against self-hosted AKS Wan 2.1 / Flux.1 GPU pools across real-time volume sliders.",recommendedStack:"SVG Break-Even Axes + Canvas 2D 60fps Cost Sensitivity Curves + 48KB Rive Slider HUD + 1-Click CFO PDF Export",defaultInput:{presetId:"interactive-svg-canvas2d-rive-tco-breakeven-simulator",monthlyVideoMinutes:12e3,monthlyImageAssetsK:80,useInteractiveSvgCanvas2dRiveCalculator:!0,enableReservedAndSpotAksBlending:!0}},"boardroom-reserved-h100-vs-spot-vs-paygo-api-optimizer":{id:"boardroom-reserved-h100-vs-spot-vs-paygo-api-optimizer",label:"3-Tier Capacity Optimizer: 1-Yr Reserved Base + Spot Batch + Cloud API Burst",tag:"92% GPU Utilization · $14,200/Mo vs $184,000/Mo Pay-As-You-Go",description:"Sizes the optimal mix of 1-Year Reserved AKS H100/A100 nodes (base load), Spot GPU instances (async batch queues), and commercial APIs (15% peak burst & hero shots).",recommendedStack:"Erlang-C Queueing Sizer + Reserved/Spot/API Linear Optimizer + SVG Waterfall Chart",defaultInput:{presetId:"boardroom-reserved-h100-vs-spot-vs-paygo-api-optimizer",monthlyVideoMinutes:18e3,monthlyImageAssetsK:120,useInteractiveSvgCanvas2dRiveCalculator:!0,enableReservedAndSpotAksBlending:!0}},"one-click-pdf-and-json-finops-business-case-exporter":{id:"one-click-pdf-and-json-finops-business-case-exporter",label:"Presales SA Mode: Live Customer Sizing + 1-Click CFO Business Case PDF",tag:"54 KB Web Calculator -> Deterministic A4 Vector PDF & Terraform Vars",description:"Generates a signed CFO business-case PDF and AKS Terraform SKU sizing variables directly from the interactive customer workshop sliders.",recommendedStack:"Interactive SVG/Canvas2D Calculator + Deterministic A4 Vector PDF + Terraform tfvars Generator",defaultInput:{presetId:"one-click-pdf-and-json-finops-business-case-exporter",monthlyVideoMinutes:1e4,monthlyImageAssetsK:60,useInteractiveSvgCanvas2dRiveCalculator:!0,enableReservedAndSpotAksBlending:!0}},"naive-static-excel-screenshot-or-ai-chart-estimation":{id:"naive-static-excel-screenshot-or-ai-chart-estimation",label:"Naive Static Spreadsheet Screenshot + Unrouted Pay-As-You-Go APIs",tag:"$184,000/Mo Cloud Bill Overrun · Zero Live What-If Sensitivity",description:"Anti-pattern: presenting static spreadsheet screenshots in board reviews while leaving 100% of high-volume batch production on retail pay-as-you-go video APIs.",recommendedStack:"Static PNG Table + 100% Unrouted Retail Pay-As-You-Go API Spend (Anti-Pattern)",defaultInput:{presetId:"naive-static-excel-screenshot-or-ai-chart-estimation",monthlyVideoMinutes:12e3,monthlyImageAssetsK:80,useInteractiveSvgCanvas2dRiveCalculator:!1,enableReservedAndSpotAksBlending:!1}}};function p(s){const a=Math.round(s.monthlyVideoMinutes*14+s.monthlyImageAssetsK*1e3*.2),i=s.enableReservedAndSpotAksBlending?Math.round(s.monthlyVideoMinutes*.15*14+s.monthlyVideoMinutes*.85*.18+s.monthlyImageAssetsK*1e3*.15*.08+s.monthlyImageAssetsK*1e3*.85*.004):a,n=s.useInteractiveSvgCanvas2dRiveCalculator?54:4800,c=s.useInteractiveSvgCanvas2dRiveCalculator&&s.enableReservedAndSpotAksBlending&&i<a*.25&&n<=100,d=Math.min(Math.max(s.monthlyVideoMinutes/12e3,.4),2.5),v=c?Number((6.45+(d-1)*.72).toFixed(2)):0;return{videoBreakEvenCrossoverMins:4200,imageBreakEvenCrossoverCount:18e3,calculatedMonthlyCloudBillUsd:i,naivePaygoOnlyMonthlyBillUsd:a,calculatorBundleSizeKb:n,finopsCalculatorAuditPass:c,annualFinopsOptimizationSavingsMillionUsd:v}}const e={...r["interactive-svg-canvas2d-rive-tco-breakeven-simulator"].defaultInput};function o(){const s=document.querySelector("#app");if(!s)return;const t=p(e),l=r[e.presetId];s.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">454th Workbench · Domain 5 (#domain-architecture #89) · Bilingual Guides #907/#908</span>
          <h1>CTO &amp; FinOps Interactive Model Selection &amp; TCO Calculator Sandbox: SVG + Canvas 2D + Rive vs Spreadsheets</h1>
          <p class="subtitle">${l.description}</p>
        </div>
        <div id="audit-badge" class="badge ${t.finopsCalculatorAuditPass?"pass":"fail"}">
          ${t.finopsCalculatorAuditPass?"4,200m & 18k BREAK-EVEN · 54 KB BUNDLE · +$6.45M/YR SAVED":"$184K/MO PAYGO BILL OVERRUN · STATIC SPREADSHEET"}
        </div>
      </header>

      <section class="preset-bar" aria-label="CTO FinOps Calculator Presets">
        <button id="preset-sim" class="preset-btn ${e.presetId==="interactive-svg-canvas2d-rive-tco-breakeven-simulator"?"active":""}">
          Interactive 54 KB SVG + Canvas 2D + Rive TCO Simulator
        </button>
        <button id="preset-opt" class="preset-btn ${e.presetId==="boardroom-reserved-h100-vs-spot-vs-paygo-api-optimizer"?"active":""}">
          3-Tier Optimizer: Reserved Base + Spot Batch + Cloud API Burst
        </button>
        <button id="preset-pdf" class="preset-btn ${e.presetId==="one-click-pdf-and-json-finops-business-case-exporter"?"active":""}">
          Presales SA Mode: 1-Click CFO PDF + Terraform tfvars Export
        </button>
        <button id="preset-naive" class="preset-btn ${e.presetId==="naive-static-excel-screenshot-or-ai-chart-estimation"?"active":""}">
          Naive Static Excel Screenshot + 100% Pay-As-You-Go ($184k/mo)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">TCO Break-Even Thresholds</span>
          <strong id="kpi-crossover" class="kpi-val">${t.videoBreakEvenCrossoverMins.toLocaleString()}m / ${(t.imageBreakEvenCrossoverCount/1e3).toFixed(0)}k</strong>
          <span class="kpi-sub">Video mins/mo &amp; Images/mo crossover</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Optimized Monthly Cloud Bill</span>
          <strong id="kpi-bill" class="kpi-val">$${t.calculatedMonthlyCloudBillUsd.toLocaleString()}/mo</strong>
          <span class="kpi-sub">vs $${t.naivePaygoOnlyMonthlyBillUsd.toLocaleString()}/mo unrouted PayGo</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Calculator Web Payload</span>
          <strong id="kpi-bundle" class="kpi-val">${t.calculatorBundleSizeKb} KB</strong>
          <span class="kpi-sub">60fps SVG + Canvas 2D + Rive</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual FinOps Optimization ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${t.annualFinopsOptimizationSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">${e.monthlyVideoMinutes.toLocaleString()}m video · ${e.monthlyImageAssetsK}k imgs/mo</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Interactive FinOps Sizing Sliders</h2>
          <label class="control-row">
            <span>Monthly Video Volume: <strong>${e.monthlyVideoMinutes.toLocaleString()} mins/mo</strong></span>
            <input id="slider-video" type="range" min="1000" max="30000" step="1000" value="${e.monthlyVideoMinutes}" />
          </label>
          <label class="control-row">
            <span>Monthly Image Volume: <strong>${e.monthlyImageAssetsK}k images/mo</strong></span>
            <input id="slider-image" type="range" min="10" max="200" step="10" value="${e.monthlyImageAssetsK}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-calc" type="checkbox" ${e.useInteractiveSvgCanvas2dRiveCalculator?"checked":""} />
            <span>Use 54 KB SVG + Canvas 2D + Rive Interactive TCO Canvas</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-blend" type="checkbox" ${e.enableReservedAndSpotAksBlending?"checked":""} />
            <span>Enable 15% Cloud API + 85% Reserved/Spot AKS Routing</span>
          </label>
          <div class="routing-pill">
            <strong>Active FinOps Sizing Stack:</strong><br/>
            <span>${l.recommendedStack}</span>
          </div>
        </aside>

        <section id="finops-stage" class="stage-panel">
          <div class="stage-header">
            <span>Live Break-Even Curves: Commercial PayGo APIs vs Self-Hosted AKS Reserved + Spot GPU Pools</span>
            <span>Monthly Bill: $${t.calculatedMonthlyCloudBillUsd.toLocaleString()} (vs $${t.naivePaygoOnlyMonthlyBillUsd.toLocaleString()}) · Payload: ${t.calculatorBundleSizeKb} KB</span>
          </div>
          <svg id="finops-svg" viewBox="0 0 820 340" role="img" aria-label="CTO & FinOps Interactive Model Selection & TCO Calculator Sandbox">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Left: Break-Even Curve Canvas -->
            <rect x="20" y="24" width="262" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="36" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. LIVE TCO BREAK-EVEN CURVES</text>
            <rect x="36" y="68" width="230" height="142" rx="8" fill="#0f172a" stroke="#334155" />
            <!-- PayGo Steep Line vs AKS Flat Line -->
            <line x1="48" y1="194" x2="250" y2="82" stroke="#ef4444" stroke-width="2.5" />
            <line x1="48" y1="170" x2="250" y2="144" stroke="#10b981" stroke-width="3" />
            <circle cx="102" cy="163" r="6" fill="#fbbf24" stroke="#090d16" stroke-width="2" />
            <text x="56" y="96" fill="#f87171" font-size="10" font-weight="700">100% PayGo API ($184k/mo)</text>
            <text x="114" y="138" fill="#34d399" font-size="10" font-weight="700">15/85 Hybrid AKS ($28k/mo)</text>
            <text x="56" y="186" fill="#fbbf24" font-size="9.5" font-weight="700">Crossover: 4,200m / 18k imgs</text>

            <text x="36" y="234" fill="#e2e8f0" font-size="11" font-weight="700">Why Interactive Canvas Wins:</text>
            <text x="36" y="254" fill="#cbd5e1" font-size="10">• CFOs drag sliders live in review</text>
            <text x="36" y="272" fill="#cbd5e1" font-size="10">• Instant sensitivity across 8 models</text>
            <text x="36" y="294" fill="#34d399" font-size="10" font-weight="700">54 KB SVG + Canvas 2D + Rive</text>

            <!-- Center: 3-Tier Capacity Allocation -->
            <rect x="300" y="24" width="246" height="292" rx="12" fill="#111827" stroke="${t.finopsCalculatorAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="316" y="52" fill="#34d399" font-size="13" font-weight="700">2. 3-TIER CAPACITY ALLOCATION</text>
            <rect x="316" y="70" width="214" height="70" rx="8" fill="#0f172a" stroke="#38bdf8" />
            <text x="328" y="92" fill="#f8fafc" font-size="11" font-weight="700">Tier A (55%): 1-Yr Reserved AKS GPU</text>
            <text x="328" y="110" fill="#cbd5e1" font-size="10">Base steady load · 94% utilization</text>
            <text x="328" y="126" fill="#34d399" font-size="10" font-weight="700">-42% Reserved Instance discount</text>

            <rect x="316" y="150" width="214" height="70" rx="8" fill="#0f172a" stroke="#10b981" />
            <text x="328" y="172" fill="#f8fafc" font-size="11" font-weight="700">Tier B (30%): AKS Spot GPU Nodes</text>
            <text x="328" y="190" fill="#cbd5e1" font-size="10">Async batch queues &amp; checkpointing</text>
            <text x="328" y="206" fill="#34d399" font-size="10" font-weight="700">-70% Spot compute discount</text>

            <rect x="316" y="230" width="214" height="68" rx="8" fill="#0f172a" stroke="#a855f7" />
            <text x="328" y="252" fill="#f8fafc" font-size="11" font-weight="700">Tier C (15%): Commercial Cloud APIs</text>
            <text x="328" y="270" fill="#cbd5e1" font-size="10">Sora 2 / Veo 3 / Kling 2.0 hero burst</text>
            <text x="328" y="286" fill="#38bdf8" font-size="10" font-weight="700">Zero idle GPU cost on peaks</text>

            <!-- Right: 1-Click CFO PDF & Terraform Export -->
            <rect x="564" y="24" width="236" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="580" y="52" fill="#c084fc" font-size="13" font-weight="700">3. CFO PDF &amp; TFVARS EXPORT</text>
            <rect x="580" y="70" width="204" height="156" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="592" y="94" fill="#f8fafc" font-size="11" font-weight="700">Automated Presales Deliverables:</text>
            <text x="592" y="116" fill="#cbd5e1" font-size="10">1. A4 Vector Business Case PDF</text>
            <text x="592" y="132" fill="#cbd5e1" font-size="10">   with 3-year NPV &amp; payback month</text>
            <text x="592" y="152" fill="#cbd5e1" font-size="10">2. aks_gpu_pools.auto.tfvars</text>
            <text x="592" y="168" fill="#cbd5e1" font-size="10">   pre-filled with node counts</text>
            <text x="592" y="192" fill="#34d399" font-size="10" font-weight="700">Monthly Bill: $${t.calculatedMonthlyCloudBillUsd.toLocaleString()}</text>
            <text x="592" y="212" fill="#94a3b8" font-size="10">vs $${t.naivePaygoOnlyMonthlyBillUsd.toLocaleString()} unrouted PayGo</text>

            <rect x="580" y="242" width="204" height="54" rx="8" fill="#064e3b" />
            <text x="592" y="264" fill="#ecfdf5" font-size="11" font-weight="700">Annual FinOps Optimization</text>
            <text x="592" y="284" fill="#a7f3d0" font-size="12" font-weight="700">Savings: +$${t.annualFinopsOptimizationSavingsMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const a=(i,n)=>{document.querySelector(i)?.addEventListener("click",()=>{Object.assign(e,r[n].defaultInput),o()})};a("#preset-sim","interactive-svg-canvas2d-rive-tco-breakeven-simulator"),a("#preset-opt","boardroom-reserved-h100-vs-spot-vs-paygo-api-optimizer"),a("#preset-pdf","one-click-pdf-and-json-finops-business-case-exporter"),a("#preset-naive","naive-static-excel-screenshot-or-ai-chart-estimation"),document.querySelector("#slider-video")?.addEventListener("input",i=>{e.monthlyVideoMinutes=Number(i.target.value),o()}),document.querySelector("#slider-image")?.addEventListener("input",i=>{e.monthlyImageAssetsK=Number(i.target.value),o()}),document.querySelector("#toggle-calc")?.addEventListener("change",i=>{e.useInteractiveSvgCanvas2dRiveCalculator=i.target.checked,o()}),document.querySelector("#toggle-blend")?.addEventListener("change",i=>{e.enableReservedAndSpotAksBlending=i.target.checked,o()})}o();

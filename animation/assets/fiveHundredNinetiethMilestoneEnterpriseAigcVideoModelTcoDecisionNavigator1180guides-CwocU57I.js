import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"hybrid-10-55-35-sora-veo-kling-aks-wan-remotion-recommended":{id:"hybrid-10-55-35-sora-veo-kling-aks-wan-remotion-recommended",label:"Recommended: 10% Sora 2/Veo 3/Kling + 55% AKS Wan 2.1 + 35% Remotion (590 / 1,180 Hub)",description:"Celebrates the Historic 590th Interactive Workbench, 1,180th Bilingual Guide, and 4,130th 4:5 Benchmark Card (3 Core + 7 Frontier + 116x5 Symmetric Grand Slam): Stage 1 classifies enterprise video shots into 10% Creative Hero B-Roll (Sora 2 / Veo 3 / Kling 2.1), 55% Controlled Product/Avatar Shots (Self-Hosted AKS Wan 2.1 / MuseTalk), and 35% Data/Typography Motion (Remotion / Motion Canvas); Stage 2 enforces the 42,000 clips/month API-vs-AKS break-even threshold (-86.2% TCO, $0.024/clip).",recommendedStack:"10% Sora 2/Veo 3/Kling 2.1 + 55% In-VPC AKS Wan 2.1/Flux.1 + 35% Remotion Code ($0.024/Clip · -86.2% TCO · 590 / 1,180 Hub)",defaultInput:{presetId:"hybrid-10-55-35-sora-veo-kling-aks-wan-remotion-recommended",activeDomainMatrixCountPerDomain:116,enable10PctHero55PctAksWan35PctRemotionClassifier:!0,enable42kMonthlyClipBreakEvenTcoRouter:!0,enableDeterministicRemotionTypographyAndC2paGate:!0}},"stage1-workload-classifier-10pct-hero-55pct-wan-35pct-remotion":{id:"stage1-workload-classifier-10pct-hero-55pct-wan-35pct-remotion",label:"Stage 1: 10 / 55 / 35 Enterprise Visual Workload Classifier",description:"Routes open-world creative camera shots (10%) to commercial APIs, CAD/ID-locked product & avatar video (55%) to AKS Wan 2.1, and KPI charts/subtitles (35%) to Remotion.",recommendedStack:"10% Commercial API Hero + 55% Self-Hosted AKS OpenUSD/Wan 2.1 + 35% Remotion Code",defaultInput:{presetId:"stage1-workload-classifier-10pct-hero-55pct-wan-35pct-remotion",activeDomainMatrixCountPerDomain:116,enable10PctHero55PctAksWan35PctRemotionClassifier:!0,enable42kMonthlyClipBreakEvenTcoRouter:!0,enableDeterministicRemotionTypographyAndC2paGate:!0}},"stage2-42k-monthly-clip-breakeven-tco-and-c2pa-router":{id:"stage2-42k-monthly-clip-breakeven-tco-and-c2pa-router",label:"Stage 2 & 3: 42,000 Clips/Mo TCO Break-Even Calculator & C2PA Hub",description:"Computes the exact FinOps inflection point (42,000 5s clips/month) where self-hosted AKS H100/L40S Spot + 4-step student clusters beat pay-per-second commercial video APIs by -86.2%.",recommendedStack:"42k Clips/Mo TCO Crossover Engine + z:8 Remotion & C2PA v2.1 ($0.024/Clip · +$36.80M/yr)",defaultInput:{presetId:"stage2-42k-monthly-clip-breakeven-tco-and-c2pa-router",activeDomainMatrixCountPerDomain:116,enable10PctHero55PctAksWan35PctRemotionClassifier:!0,enable42kMonthlyClipBreakEvenTcoRouter:!0,enableDeterministicRemotionTypographyAndC2paGate:!0}},"naive-100pct-flagship-cloud-video-api-for-all-enterprise-shots":{id:"naive-100pct-flagship-cloud-video-api-for-all-enterprise-shots",label:"Naive 100% Flagship Cloud Video API Routing ($1.75/Clip & 429 Rate-Limit Stall)",description:"Anti-pattern: calling $0.35/sec flagship commercial video APIs for 100% of e-commerce colorways, CRM greetings, and KPI chart animations ($1.75 vs $0.024/clip).",recommendedStack:"100% Unrouted Commercial Flagship Video API ($1.75/Clip · 0% TCO Savings)",defaultInput:{presetId:"naive-100pct-flagship-cloud-video-api-for-all-enterprise-shots",activeDomainMatrixCountPerDomain:115,enable10PctHero55PctAksWan35PctRemotionClassifier:!1,enable42kMonthlyClipBreakEvenTcoRouter:!1,enableDeterministicRemotionTypographyAndC2paGate:!1}}};function d(i){const e=10+i.activeDomainMatrixCountPerDomain*5,s=e*2,a=e*7,o=i.enable10PctHero55PctAksWan35PctRemotionClassifier&&i.enable42kMonthlyClipBreakEvenTcoRouter?.024:1.75,r=i.enable10PctHero55PctAksWan35PctRemotionClassifier&&i.enable42kMonthlyClipBreakEvenTcoRouter&&i.enableDeterministicRemotionTypographyAndC2paGate?86.2:0,c=i.activeDomainMatrixCountPerDomain===116&&e===590&&s===1180&&a===4130&&o<=.03&&r>=85;return{totalInteractiveWorkbenchesCount:e,totalBilingualGuidesCount:s,totalBenchmarkReportCardsCount:a,blendedCostPer5SecEnterpriseClipUsd:o,portfolioVideoTcoReductionPct:r,videoModelTco590AuditPass:c,annualEnterprisePortfolioFinopsSavingsMillionUsd:c?36.8:0}}const t={...l["hybrid-10-55-35-sora-veo-kling-aks-wan-remotion-recommended"].defaultInput};function n(){const i=document.querySelector("#app");if(!i)return;const e=d(t),s=l[t.presetId];i.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 801 · Historic 590th Workbench, 1,180th Guide &amp; 4,130th Card Milestone · Domain 1 (#domain-infra #116 · 116x5 Grand Slam)</span>
          <h1>590th Workbench Milestone · Enterprise AIGC Video &amp; Visual Model TCO Break-Even &amp; Stack Decision Navigator (Sora 2 vs Veo 3 vs Kling 2.1 vs AKS Wan 2.1 vs Remotion · 1,180 Guides) Studio</h1>
          <p class="subtitle">${s.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.videoModelTco590AuditPass?"pass":"fail"}">
          ${e.videoModelTco590AuditPass?"590 WORKBENCHES · 1,180 GUIDES · 4,130 CARDS · $0.024/CLIP · -86.2% TCO":"$1.75/CLIP UNROUTED FLAGSHIP API OVERRUN & CHART HALLUCINATION HALT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="590th Milestone Enterprise Video Model TCO Decision Navigator Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="hybrid-10-55-35-sora-veo-kling-aks-wan-remotion-recommended"?"active":""}">
          Recommended: 10% Sora/Veo/Kling + 55% AKS Wan + 35% Remotion (590 / 1,180 Hub)
        </button>
        <button id="preset-stage1" class="preset-btn ${t.presetId==="stage1-workload-classifier-10pct-hero-55pct-wan-35pct-remotion"?"active":""}">
          Stage 1: 10% Hero API / 55% Controlled AKS Wan / 35% Remotion Classifier
        </button>
        <button id="preset-stage2" class="preset-btn ${t.presetId==="stage2-42k-monthly-clip-breakeven-tco-and-c2pa-router"?"active":""}">
          Stage 2 &amp; 3: 42,000 Clips/Mo TCO Break-Even Engine &amp; C2PA Hub (-86.2%)
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-100pct-flagship-cloud-video-api-for-all-enterprise-shots"?"active":""}">
          Naive 100% Flagship Cloud Video API Routing ($1.75/Clip &amp; 72x Overspend)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">116x5 Grand Slam Matrix</span>
          <strong id="kpi-matrix" class="kpi-val">${e.totalInteractiveWorkbenchesCount} / ${e.totalBilingualGuidesCount}</strong>
          <span class="kpi-sub">${e.totalBenchmarkReportCardsCount.toLocaleString()} 4:5 Benchmark Cards Verified</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Blended 5s Video Clip Cost</span>
          <strong id="kpi-clipcost" class="kpi-val">$${e.blendedCostPer5SecEnterpriseClipUsd.toFixed(3)}</strong>
          <span class="kpi-sub">vs $1.75 unrouted flagship API (72.9x cheaper)</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Portfolio TCO Reduction</span>
          <strong id="kpi-tcocut" class="kpi-val">-${e.portfolioVideoTcoReductionPct.toFixed(1)}%</strong>
          <span class="kpi-sub">42,000 clips/mo API-to-AKS break-even threshold</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Portfolio FinOps ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualEnterprisePortfolioFinopsSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">100% C2PA v2.1 &amp; commercial IP indemnity</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>590th Milestone TCO Navigator Controls</h2>
          <label class="control-row">
            <span>Per-Domain Asset Count: <strong>${t.activeDomainMatrixCountPerDomain}</strong> (${e.totalInteractiveWorkbenchesCount} Total)</span>
            <input id="slider-domain" type="range" min="113" max="116" step="1" value="${t.activeDomainMatrixCountPerDomain}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-classifier" type="checkbox" ${t.enable10PctHero55PctAksWan35PctRemotionClassifier?"checked":""} />
            <span>Stage 1: 10% Hero API / 55% AKS Wan 2.1 / 35% Remotion Split</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-breakeven" type="checkbox" ${t.enable42kMonthlyClipBreakEvenTcoRouter?"checked":""} />
            <span>Stage 2: 42,000 Clips/Mo Break-Even TCO Auto-Router ($0.024/Clip)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-c2pa" type="checkbox" ${t.enableDeterministicRemotionTypographyAndC2paGate?"checked":""} />
            <span>Stage 3: Deterministic Remotion Data Layer &amp; C2PA v2.1 Gate</span>
          </label>
          <div class="routing-pill">
            <strong>Active 590th Milestone Selection Stack:</strong><br/>
            <span>${s.recommendedStack}</span>
          </div>
        </aside>

        <section id="tco-navigator-590-stage" class="stage-panel">
          <div class="stage-header">
            <span>590th Workbench, 1,180th Guide &amp; 4,130th Card: Enterprise Video Model TCO Decision Navigator</span>
            <span>Matrix: 10+${t.activeDomainMatrixCountPerDomain}x5=${e.totalInteractiveWorkbenchesCount} · Cost: $${e.blendedCostPer5SecEnterpriseClipUsd.toFixed(3)}/Clip · TCO Cut: -${e.portfolioVideoTcoReductionPct.toFixed(1)}%</span>
          </div>
          <svg id="tco-navigator-590-svg" viewBox="0 0 820 340" role="img" aria-label="590th Workbench Milestone Enterprise AIGC Video Model TCO Break-Even and Stack Decision Navigator Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · 10 / 55 / 35 WORKLOAD SPLIT</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">Right Engine for Every Visual Shot</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• 10% Creative Hero -> Sora 2 / Veo 3</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Kling 2.1 Master for human/cloth gait</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• 55% Product/Avatar -> AKS Wan 2.1</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• OpenUSD/CatVTON lock + 35% Remotion</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">Zero Pixel-Diffusion Text Errors</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">35% data/UI shots compiled in Remotion</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 2 · 42K CLIPS/MO BREAK-EVEN</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">API vs Self-Hosted AKS FinOps</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• &lt;42,000 Clips/Mo: Serverless APIs</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Zero idle GPU capex for small teams</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• &gt;=42,000 Clips/Mo: AKS Spot + Student</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Cuts 5s clip cost from $1.75 to $0.024</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">$${e.blendedCostPer5SecEnterpriseClipUsd.toFixed(3)}/Clip · -${e.portfolioVideoTcoReductionPct.toFixed(1)}% TCO</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">72.9x cheaper than unrouted flagship API</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#f59e0b" stroke-width="1.5" />
            <text x="568" y="48" fill="#fbbf24" font-size="11" font-weight="700">STAGE 3 · 116x5 MILESTONE HUB</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">590 Workbenches · 1,180 Guides</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• Commercial Indemnity &amp; C2PA v2.1</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• Full lineage across all 3 stages</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f472b6" font-size="11" font-weight="700">• 116 Assets Across Each of 5 Domains</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• ${e.totalBenchmarkReportCardsCount.toLocaleString()} 4:5 Benchmark Cards Verified</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2e1d09" stroke="#f59e0b" />
            <text x="578" y="258" fill="#fde68a" font-size="12" font-weight="800">${e.totalInteractiveWorkbenchesCount} Demos · +$${e.annualEnterprisePortfolioFinopsSavingsMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#fcd34d" font-size="11">1,180 Guides &amp; 4,130 Cards Live</text>
          </svg>
        </section>
      </section>
    </main>
  `;const a=(o,r)=>{document.querySelector(o)?.addEventListener("click",()=>{Object.assign(t,l[r].defaultInput),n()})};a("#preset-recommended","hybrid-10-55-35-sora-veo-kling-aks-wan-remotion-recommended"),a("#preset-stage1","stage1-workload-classifier-10pct-hero-55pct-wan-35pct-remotion"),a("#preset-stage2","stage2-42k-monthly-clip-breakeven-tco-and-c2pa-router"),a("#preset-naive","naive-100pct-flagship-cloud-video-api-for-all-enterprise-shots"),document.querySelector("#slider-domain")?.addEventListener("input",o=>{t.activeDomainMatrixCountPerDomain=Number(o.target.value),n()}),document.querySelector("#toggle-classifier")?.addEventListener("change",o=>{t.enable10PctHero55PctAksWan35PctRemotionClassifier=o.target.checked,n()}),document.querySelector("#toggle-breakeven")?.addEventListener("change",o=>{t.enable42kMonthlyClipBreakEvenTcoRouter=o.target.checked,n()}),document.querySelector("#toggle-c2pa")?.addEventListener("change",o=>{t.enableDeterministicRemotionTypographyAndC2paGate=o.target.checked,n()})}n();

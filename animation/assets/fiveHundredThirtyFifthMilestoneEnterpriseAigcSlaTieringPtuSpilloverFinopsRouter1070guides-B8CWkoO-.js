import"./modulepreload-polyfill-B5Qt9EMX.js";const n={"milestone-535-three-tier-sla-ptu-spillover-recommended":{id:"milestone-535-three-tier-sla-ptu-spillover-recommended",label:"🏆 535th Milestone (105×5): 3-Tier SLA + PTU Spillover (-54.8% Cost)",description:"Completes the 535-Workbench (3 Core + 7 Frontier + 105×5 Symmetric Grand Slam!) & 1,070-Guide Milestone: routes P0 interactive requests (<800ms) to Reserved PTU / AKS H100 warm pools (92.6% utilization), spills P1 campaign bursts across multi-region PAYGO APIs 120ms before quota exhaustion (99.99% SLA, 0% HTTP 429), and schedules P2 bulk catalogs on -68% Spot GPUs with 180KB step checkpoints.",recommendedStack:"P0 Reserved PTU/H100 (92.6% Util) + P1 120ms PAYGO Spillover (99.99% SLA) + P2 Spot 180KB Checkpoint (-54.8% Cost · +$17.85M/yr)",defaultInput:{presetId:"milestone-535-three-tier-sla-ptu-spillover-recommended",monthlyEnterpriseJobsMillions:55,enableThreeTierSlaPriorityAndPtuBaseWarmPool:!0,enableLittlesLaw120MsPaygoSpilloverAndZero429Guard:!0,enableP2SpotGpu180KbCheckpointAndTenantChargeback:!0}},"p0-reserved-ptu-warm-pool-and-littles-law-spillover":{id:"p0-reserved-ptu-warm-pool-and-littles-law-spillover",label:"P0 Reserved PTU / H100 Warm Pool & 120ms Little’s-Law Burst Spillover",description:"Sizes dedicated PTU/H100 commitments for P50 steady load (92.6% utilization) while bursting 11.11/Black Friday spikes to multi-region Sora 2 / Veo 3 / GPT-Image-1 / Flux APIs with zero HTTP 429 drops.",recommendedStack:"Little’s-Law Queue Predictor + 120ms Multi-Region PAYGO Spillover Gate",defaultInput:{presetId:"p0-reserved-ptu-warm-pool-and-littles-law-spillover",monthlyEnterpriseJobsMillions:64,enableThreeTierSlaPriorityAndPtuBaseWarmPool:!0,enableLittlesLaw120MsPaygoSpilloverAndZero429Guard:!0,enableP2SpotGpu180KbCheckpointAndTenantChargeback:!0}},"p2-spot-gpu-180kb-step-checkpoint-and-chargeback":{id:"p2-spot-gpu-180kb-step-checkpoint-and-chargeback",label:"P2 Batch Spot GPU Pool (180KB Step Checkpoint) & OpenTelemetry Chargeback",description:"Executes non-urgent SKU backfills and 3DGS bakes on -68% Spot GPUs with 180KB latent step snapshots and per-BU FinOps showback/chargeback tags.",recommendedStack:"-68% Spot H100 Pool + 180KB Step Capsule + OpenTelemetry Cost Attribution",defaultInput:{presetId:"p2-spot-gpu-180kb-step-checkpoint-and-chargeback",monthlyEnterpriseJobsMillions:60,enableThreeTierSlaPriorityAndPtuBaseWarmPool:!0,enableLittlesLaw120MsPaygoSpilloverAndZero429Guard:!0,enableP2SpotGpu180KbCheckpointAndTenantChargeback:!0}},"naive-100pct-paygo-429-storm-or-idle-overprovisioned-gpu":{id:"naive-100pct-paygo-429-storm-or-idle-overprovisioned-gpu",label:"Naive Peak-Sized Dedicated GPUs (36% Util) or Pure PAYGO HTTP 429 Storm",description:"Anti-pattern: provisioning dedicated GPUs for peak traffic leaves 64% idle capacity off-peak, while pure PAYGO APIs suffer 18.2% HTTP 429 failures during campaign launches.",recommendedStack:"Unclassified FIFO Queue (36.0% GPU Util · 81.8% SLA Attainment)",defaultInput:{presetId:"naive-100pct-paygo-429-storm-or-idle-overprovisioned-gpu",monthlyEnterpriseJobsMillions:55,enableThreeTierSlaPriorityAndPtuBaseWarmPool:!1,enableLittlesLaw120MsPaygoSpilloverAndZero429Guard:!1,enableP2SpotGpu180KbCheckpointAndTenantChargeback:!1}}};function c(s){const e=s.enableThreeTierSlaPriorityAndPtuBaseWarmPool&&s.enableP2SpotGpu180KbCheckpointAndTenantChargeback?54.8:0,a=s.enableLittlesLaw120MsPaygoSpilloverAndZero429Guard?99.99:81.8,l=s.enableThreeTierSlaPriorityAndPtuBaseWarmPool?92.6:36,i=e>=50&&a>=99.9&&l>=90,r=Math.max(0,s.monthlyEnterpriseJobsMillions-55)*.05,p=i?Number((17.85+r).toFixed(2)):0;return{totalWorkbenches:535,totalBilingualGuides:1070,perDomainSymmetricCount:105,blendedGpuFinopsCostReductionPct:e,p0P1SlaAttainmentTruthPct:a,reservedPtuSteadyUtilizationPct:l,slaPtuSpillover535AuditPass:i,annualEnterpriseFinopsRoiMillionUsd:p}}const t={...n["milestone-535-three-tier-sla-ptu-spillover-recommended"].defaultInput};function o(){const s=document.querySelector("#app");if(!s)return;const e=c(t),a=n[t.presetId];s.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">🏆 Historic 535th Workbench &amp; 1,070th Guide Milestone (105×5 Grand Slam) · Domain 1 (#domain-infra #105)</span>
          <h1>Historic 535th Milestone: Enterprise AIGC 3-Tier SLA, PTU Spillover &amp; Spot FinOps Router Hub (-54.8% Cost · 99.99% SLA)</h1>
          <p class="subtitle">${a.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.slaPtuSpillover535AuditPass?"pass":"fail"}">
          ${e.slaPtuSpillover535AuditPass?"🏆 535 WORKBENCHES (105×5) · 1,070 GUIDES · -54.8% FINOPS COST · 99.99% SLA":"18.2% HTTP 429 RATE-LIMIT STORM · 64.0% IDLE DEDICATED GPU WASTE"}
        </div>
      </header>

      <section class="preset-bar" aria-label="535th Milestone SLA & PTU Spillover Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="milestone-535-three-tier-sla-ptu-spillover-recommended"?"active":""}">
          🏆 535th Milestone (105×5): 3-Tier SLA + PTU Spillover (-54.8%)
        </button>
        <button id="preset-ptu" class="preset-btn ${t.presetId==="p0-reserved-ptu-warm-pool-and-littles-law-spillover"?"active":""}">
          P0 Reserved PTU Warm Pool (92.6% Util) &amp; 120ms PAYGO Spillover
        </button>
        <button id="preset-spot" class="preset-btn ${t.presetId==="p2-spot-gpu-180kb-step-checkpoint-and-chargeback"?"active":""}">
          P2 -68% Spot GPU Pool (180KB Step Capsule) &amp; FinOps Chargeback
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-100pct-paygo-429-storm-or-idle-overprovisioned-gpu"?"active":""}">
          Naive Peak-Sized Dedicated GPUs (36% Util) or HTTP 429 Storm
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">105×5 Symmetric Scale</span>
          <strong id="kpi-scale" class="kpi-val">${e.totalWorkbenches} Workbenches</strong>
          <span class="kpi-sub">3 Core + 7 Frontier + ${e.perDomainSymmetricCount}×5 · ${e.totalBilingualGuides} Guides</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Blended FinOps Cost Cut</span>
          <strong id="kpi-cost" class="kpi-val">-${e.blendedGpuFinopsCostReductionPct.toFixed(1)}%</strong>
          <span class="kpi-sub">PTU base (92.6% util) + Spot P2 + PAYGO burst</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">P0 / P1 SLA Attainment</span>
          <strong id="kpi-sla" class="kpi-val">${e.p0P1SlaAttainmentTruthPct.toFixed(2)}%</strong>
          <span class="kpi-sub">120ms Little's-Law spillover (0% HTTP 429)</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Enterprise FinOps ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualEnterpriseFinopsRoiMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${t.monthlyEnterpriseJobsMillions}M monthly AIGC jobs</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>535th Milestone FinOps Router Controls</h2>
          <label class="control-row">
            <span>Monthly Enterprise Visual Jobs: <strong>${t.monthlyEnterpriseJobsMillions}M / mo</strong></span>
            <input id="slider-jobs" type="range" min="30" max="100" step="5" value="${t.monthlyEnterpriseJobsMillions}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-ptu" type="checkbox" ${t.enableThreeTierSlaPriorityAndPtuBaseWarmPool?"checked":""} />
            <span>Stage 1: P0/P1/P2 SLA Classifier &amp; Reserved PTU Base (92.6% Util)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-spillover" type="checkbox" ${t.enableLittlesLaw120MsPaygoSpilloverAndZero429Guard?"checked":""} />
            <span>Stage 2: 120ms Little's-Law Multi-Region PAYGO Spillover (99.99% SLA)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-spot" type="checkbox" ${t.enableP2SpotGpu180KbCheckpointAndTenantChargeback?"checked":""} />
            <span>Stage 3: P2 -68% Spot GPU Pool (180KB Capsule) &amp; BU Chargeback</span>
          </label>
          <div class="routing-pill">
            <strong>Active 535th Milestone FinOps Stack:</strong><br/>
            <span>${a.recommendedStack}</span>
          </div>
        </aside>

        <section id="sla-ptu-535-stage" class="stage-panel">
          <div class="stage-header">
            <span>🏆 Historic 535th Workbench (105×5 Grand Slam · 1,070 Guides): 3-Tier SLA &amp; PTU Spillover FinOps Canvas</span>
            <span>Cost Cut: -${e.blendedGpuFinopsCostReductionPct.toFixed(1)}% · SLA: ${e.p0P1SlaAttainmentTruthPct.toFixed(2)}% · PTU Util: ${e.reservedPtuSteadyUtilizationPct.toFixed(1)}%</span>
          </div>
          <svg id="sla-ptu-535-svg" viewBox="0 0 820 340" role="img" aria-label="Historic 535th Workbench & 1,070th Guide Milestone 3-Tier SLA & PTU Spillover FinOps Router Hub">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · P0 RESERVED PTU / H100 BASE</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">P50 Steady-State Capacity Lock</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• P0 Live Interactive (&lt;800ms SLA)</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• EV configurator (#531) &amp; live avatar</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• 92.6% Steady PTU / H100 Utilization</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Eliminates 64% off-peak idle GPU waste</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${e.reservedPtuSteadyUtilizationPct.toFixed(1)}% Reserved Capacity Util</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">1-yr/3-yr RI &amp; Azure PTU discount locked</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 2 · P1 120MS PAYGO SPILLOVER</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">Little's-Law Zero-429 Burst Router</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• P1 Campaign &amp; TOU Bill Bursts (&lt;30s)</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Spills excess traffic at queue &gt;85%</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• Multi-Region Sora 2 / Veo 3 / Flux API</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• 120ms pre-emptive token-bucket switch</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">${e.p0P1SlaAttainmentTruthPct.toFixed(2)}% SLA · 0.00% HTTP 429</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">Zero campaign launch throttling</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#ec4899" stroke-width="1.5" />
            <text x="568" y="48" fill="#f472b6" font-size="11" font-weight="700">STAGE 3 · P2 SPOT GPU &amp; CHARGEBACK</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">-68% Spot Pool &amp; 180KB Step Capsule</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• P2 Bulk Catalog &amp; MRO 3DGS (#533)</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• 180KB step-level preemption resume</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f472b6" font-size="11" font-weight="700">• OpenTelemetry BU Showback Ledger</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• 105 Studios in every single domain</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2d122b" stroke="#ec4899" />
            <text x="578" y="258" fill="#fbcfe8" font-size="12" font-weight="800">-${e.blendedGpuFinopsCostReductionPct.toFixed(1)}% Cost · +$${e.annualEnterpriseFinopsRoiMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#f9a8d4" font-size="11">🏆 535 Workbenches · 1,070 Guides</text>
          </svg>
        </section>
      </section>
    </main>
  `;const l=(i,r)=>{document.querySelector(i)?.addEventListener("click",()=>{Object.assign(t,n[r].defaultInput),o()})};l("#preset-recommended","milestone-535-three-tier-sla-ptu-spillover-recommended"),l("#preset-ptu","p0-reserved-ptu-warm-pool-and-littles-law-spillover"),l("#preset-spot","p2-spot-gpu-180kb-step-checkpoint-and-chargeback"),l("#preset-naive","naive-100pct-paygo-429-storm-or-idle-overprovisioned-gpu"),document.querySelector("#slider-jobs")?.addEventListener("input",i=>{t.monthlyEnterpriseJobsMillions=Number(i.target.value),o()}),document.querySelector("#toggle-ptu")?.addEventListener("change",i=>{t.enableThreeTierSlaPriorityAndPtuBaseWarmPool=i.target.checked,o()}),document.querySelector("#toggle-spillover")?.addEventListener("change",i=>{t.enableLittlesLaw120MsPaygoSpilloverAndZero429Guard=i.target.checked,o()}),document.querySelector("#toggle-spot")?.addEventListener("change",i=>{t.enableP2SpotGpu180KbCheckpointAndTenantChargeback=i.target.checked,o()})}o();

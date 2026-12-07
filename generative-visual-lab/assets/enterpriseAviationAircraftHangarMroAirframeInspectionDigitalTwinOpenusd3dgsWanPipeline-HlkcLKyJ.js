import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"amm-openusd-lock-cosmos-wan-20mb-spz-3dgs-recommended":{id:"amm-openusd-lock-cosmos-wan-20mb-spz-3dgs-recommended",label:"Recommended: AMM OpenUSD Lock + Cosmos/Wan + 20MB SPZ 3DGS ($0.18/Case)",description:"Stage 1 locks Airbus/Boeing AMM fuselage station frames (STA 1240), stringer bays, and pitot/static port coordinates in OpenUSD (100.0% structural station truth); Stage 2 synthesizes rare lightning-strike entry/exit burn marks and borescope turbine blade pitting in AKS NVIDIA Cosmos / Wan 2.1 ($0.18/scenario vs $120,000/day wide-body AOG grounding); Stage 3 bakes a 20MB SPZ 3DGS hangar twin running at 60fps in iPad WebGPU with FAA 14 CFR Part 145 sign-off HUD.",recommendedStack:"AMM/IPC OpenUSD Station Lock (100%) + AKS Cosmos/Wan Defect Pass + 20MB SPZ 3DGS (60fps · $0.18/case · +$9.12M/yr)",defaultInput:{presetId:"amm-openusd-lock-cosmos-wan-20mb-spz-3dgs-recommended",annualCertifiedAmtInspectorsCount:4200,enableAmmOpenUsdFuselageStationAndRivetPitchLock:!0,enableCosmosWanControlledLightningAndBorescopeDefectPass:!0,enable20MbSpz3dgsWebGpu60FpsAndFaaPart145Hud:!0}},"amm-sta-frame-stringer-rivet-pitch-openusd-lock":{id:"amm-sta-frame-stringer-rivet-pitch-openusd-lock",label:"AMM / SRM Fuselage Frame (STA) & Stringer Rivet-Pitch OpenUSD Hard Lock",description:"Prevents diffusion models from inventing non-existent static ports or shifting lap-joint rivet rows outside Structural Repair Manual (SRM) tolerances.",recommendedStack:"Boeing/Airbus SRM OpenUSD Depth/Normal Cage + Rivet Grid Mask",defaultInput:{presetId:"amm-sta-frame-stringer-rivet-pitch-openusd-lock",annualCertifiedAmtInspectorsCount:5e3,enableAmmOpenUsdFuselageStationAndRivetPitchLock:!0,enableCosmosWanControlledLightningAndBorescopeDefectPass:!0,enable20MbSpz3dgsWebGpu60FpsAndFaaPart145Hud:!0}},"cosmos-wan-lightning-burn-and-20mb-spz-ipad-walkaround":{id:"cosmos-wan-lightning-burn-and-20mb-spz-ipad-walkaround",label:"Cosmos/Wan Lightning-Strike Synthesis & 20MB SPZ 3DGS iPad 60fps Twin",description:"Generates rare Zone 1A/2A lightning attachment pitting and hydraulic fluid leaks, baked into a 20MB SPZ 3DGS scene for zero-cloud-GPU hangar iPads.",recommendedStack:"AKS Cosmos/Wan Regional Defect Inpaint + 20MB SPZ 3DGS + Part 145 HUD",defaultInput:{presetId:"cosmos-wan-lightning-burn-and-20mb-spz-ipad-walkaround",annualCertifiedAmtInspectorsCount:4600,enableAmmOpenUsdFuselageStationAndRivetPitchLock:!0,enableCosmosWanControlledLightningAndBorescopeDefectPass:!0,enable20MbSpz3dgsWebGpu60FpsAndFaaPart145Hud:!0}},"naive-t2v-fuselage-warping-or-150k-day-aog-grounding":{id:"naive-t2v-fuselage-warping-or-150k-day-aog-grounding",label:"Naive End-to-End T2V (53.8% Rivet/Station Drift) or $120k/Day AOG Bay",description:"Anti-pattern: unconstrained T2V warps fuselage lap joints and invents fake pitot tubes (violating FAA Part 145), while physical wide-body hangar grounding costs $120,000/day.",recommendedStack:"Unconstrained T2V (46.2% SRM Truth) or Physical Hangar Bay ($120k/day)",defaultInput:{presetId:"naive-t2v-fuselage-warping-or-150k-day-aog-grounding",annualCertifiedAmtInspectorsCount:4200,enableAmmOpenUsdFuselageStationAndRivetPitchLock:!1,enableCosmosWanControlledLightningAndBorescopeDefectPass:!1,enable20MbSpz3dgsWebGpu60FpsAndFaaPart145Hud:!1}}};function p(a){const e=a.enableAmmOpenUsdFuselageStationAndRivetPitchLock?100:46.2,o=a.enable20MbSpz3dgsWebGpu60FpsAndFaaPart145Hud?60:12,i=a.enableAmmOpenUsdFuselageStationAndRivetPitchLock&&a.enableCosmosWanControlledLightningAndBorescopeDefectPass?.18:12e4,n=12e4,r=e===100&&o>=60&&i<=.25,d=Math.max(0,a.annualCertifiedAmtInspectorsCount-4200)*5e-4,c=r?Number((9.12+d).toFixed(2)):0;return{ammFuselageStationAndRivetTruthPct:e,ipadBrowserWalkaroundFps:o,costPerSyntheticMroDefectScenarioUsd:i,naiveAircraftGroundingTrainingCostPerDayUsd:n,aviationMroTwinAuditPass:r,annualAirlineMroTrainingSavingsMillionUsd:c}}const t={...l["amm-openusd-lock-cosmos-wan-20mb-spz-3dgs-recommended"].defaultInput};function s(){const a=document.querySelector("#app");if(!a)return;const e=p(t),o=l[t.presetId];a.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 744 · 533rd Workbench · Domain 4 (#domain-spatial #105)</span>
          <h1>Aviation MRO Aircraft Hangar Airframe Inspection Digital Twin: AMM OpenUSD Lock + Cosmos/Wan + 20MB SPZ 3DGS Studio</h1>
          <p class="subtitle">${o.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.aviationMroTwinAuditPass?"pass":"fail"}">
          ${e.aviationMroTwinAuditPass?"100.0% AMM/SRM STATION LOCK · 60FPS SPZ 3DGS · $0.18/SCENARIO":"53.8% RIVET/STATION DRIFT · $120,000/DAY AOG GROUNDING"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Aviation MRO Digital Twin Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="amm-openusd-lock-cosmos-wan-20mb-spz-3dgs-recommended"?"active":""}">
          Recommended: AMM OpenUSD + Cosmos/Wan + 20MB SPZ 3DGS ($0.18)
        </button>
        <button id="preset-amm" class="preset-btn ${t.presetId==="amm-sta-frame-stringer-rivet-pitch-openusd-lock"?"active":""}">
          AMM / SRM Fuselage Frame (STA) &amp; Rivet-Pitch OpenUSD Lock
        </button>
        <button id="preset-spz" class="preset-btn ${t.presetId==="cosmos-wan-lightning-burn-and-20mb-spz-ipad-walkaround"?"active":""}">
          Cosmos/Wan Lightning Burn &amp; 20MB SPZ 3DGS iPad 60fps Twin
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-t2v-fuselage-warping-or-150k-day-aog-grounding"?"active":""}">
          Naive T2V (53.8% Rivet Drift) or $120k/Day Wide-Body AOG Bay
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">AMM / SRM Station Truth</span>
          <strong id="kpi-truth" class="kpi-val">${e.ammFuselageStationAndRivetTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">STA 1240 frame &amp; lap-joint rivet lock</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">iPad Hangar Twin Frame Rate</span>
          <strong id="kpi-fps" class="kpi-val">${e.ipadBrowserWalkaroundFps} fps</strong>
          <span class="kpi-sub">20MB SPZ 3DGS ($0/hr cloud GPU)</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Defect Scenario</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerSyntheticMroDefectScenarioUsd.toFixed(2)}</strong>
          <span class="kpi-sub">vs $${e.naiveAircraftGroundingTrainingCostPerDayUsd.toLocaleString()}/day AOG grounding</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Airline MRO Savings</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualAirlineMroTrainingSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${t.annualCertifiedAmtInspectorsCount} FAA/EASA AMT inspectors</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Aviation MRO Twin Controls</h2>
          <label class="control-row">
            <span>Certified AMT Inspectors Trained/Yr: <strong>${t.annualCertifiedAmtInspectorsCount}</strong></span>
            <input id="slider-amts" type="range" min="2000" max="8000" step="400" value="${t.annualCertifiedAmtInspectorsCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-amm" type="checkbox" ${t.enableAmmOpenUsdFuselageStationAndRivetPitchLock?"checked":""} />
            <span>Stage 1: AMM/SRM Fuselage Frame (STA) &amp; Rivet OpenUSD Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-cosmos" type="checkbox" ${t.enableCosmosWanControlledLightningAndBorescopeDefectPass?"checked":""} />
            <span>Stage 2: AKS Cosmos / Wan 2.1 Lightning &amp; Borescope Defect Pass</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-spz" type="checkbox" ${t.enable20MbSpz3dgsWebGpu60FpsAndFaaPart145Hud?"checked":""} />
            <span>Stage 3: 20MB SPZ 3DGS 60fps iPad Twin &amp; FAA Part 145 HUD</span>
          </label>
          <div class="routing-pill">
            <strong>Active Aviation MRO Spatial Stack:</strong><br/>
            <span>${o.recommendedStack}</span>
          </div>
        </aside>

        <section id="aviation-mro-stage" class="stage-panel">
          <div class="stage-header">
            <span>533rd Workbench: Aviation Hangar C-Check Airframe Inspection 3DGS Twin</span>
            <span>SRM Truth: ${e.ammFuselageStationAndRivetTruthPct.toFixed(1)}% · iPad WebGPU: ${e.ipadBrowserWalkaroundFps}fps · $${e.costPerSyntheticMroDefectScenarioUsd.toFixed(2)}/Scenario</span>
          </div>
          <svg id="aviation-mro-svg" viewBox="0 0 820 340" role="img" aria-label="Aviation Hangar MRO Airframe Inspection Digital Twin Pipeline Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · AMM / SRM OPENUSD LOCK</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">Fuselage Station &amp; Rivet Pitch Cage</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• STA 1240 Frame &amp; Stringer S-14L</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Exact pitot/static &amp; AoA vane coords</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• Lap-Joint 3-Row Countersunk Rivets</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Zero T2V rivet-row hallucination</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${e.ammFuselageStationAndRivetTruthPct.toFixed(1)}% SRM Structural Truth</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">FAA 14 CFR Part 145 &amp; EASA Part-145</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 2 · AKS COSMOS / WAN 2.1 DEFECT</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">Rare Lightning &amp; Borescope Synthesis</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• Zone 1A/2A Lightning Entry/Exit Burn</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• CFRP delamination &amp; copper mesh scorch</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• Skydrol Hydraulic Weep &amp; Blade Nick</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Multi-view consistent PBR baking</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">$${e.costPerSyntheticMroDefectScenarioUsd.toFixed(2)} / Defect vs $120k/Day AOG</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">Zero wide-body aircraft grounding</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#ec4899" stroke-width="1.5" />
            <text x="568" y="48" fill="#f472b6" font-size="11" font-weight="700">STAGE 3 · 20MB SPZ 3DGS + PART 145 HUD</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">60fps iPad Walkaround &amp; SRM Gauge</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• 20MB SPZ Compressed 3DGS Hangar</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• $0/hr cloud GPU (vs $4.50/hr Pixel Stream)</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f472b6" font-size="11" font-weight="700">• SRM Allowable Damage Limit Callout</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• Digital AMT non-routine card sign-off</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2d122b" stroke="#ec4899" />
            <text x="578" y="258" fill="#fbcfe8" font-size="12" font-weight="800">${e.ipadBrowserWalkaroundFps}fps WebGPU · +$${e.annualAirlineMroTrainingSavingsMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#f9a8d4" font-size="11">-44.2% AOG Inspection Rework</text>
          </svg>
        </section>
      </section>
    </main>
  `;const i=(n,r)=>{document.querySelector(n)?.addEventListener("click",()=>{Object.assign(t,l[r].defaultInput),s()})};i("#preset-recommended","amm-openusd-lock-cosmos-wan-20mb-spz-3dgs-recommended"),i("#preset-amm","amm-sta-frame-stringer-rivet-pitch-openusd-lock"),i("#preset-spz","cosmos-wan-lightning-burn-and-20mb-spz-ipad-walkaround"),i("#preset-naive","naive-t2v-fuselage-warping-or-150k-day-aog-grounding"),document.querySelector("#slider-amts")?.addEventListener("input",n=>{t.annualCertifiedAmtInspectorsCount=Number(n.target.value),s()}),document.querySelector("#toggle-amm")?.addEventListener("change",n=>{t.enableAmmOpenUsdFuselageStationAndRivetPitchLock=n.target.checked,s()}),document.querySelector("#toggle-cosmos")?.addEventListener("change",n=>{t.enableCosmosWanControlledLightningAndBorescopeDefectPass=n.target.checked,s()}),document.querySelector("#toggle-spz")?.addEventListener("change",n=>{t.enable20MbSpz3dgsWebGpu60FpsAndFaaPart145Hud=n.target.checked,s()})}s();

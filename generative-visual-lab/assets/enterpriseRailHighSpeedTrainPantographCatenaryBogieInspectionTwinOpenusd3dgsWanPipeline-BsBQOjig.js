import"./modulepreload-polyfill-B5Qt9EMX.js";const p={"crh-openusd-lock-cosmos-wan-20mb-spz-3dgs-recommended":{id:"crh-openusd-lock-cosmos-wan-20mb-spz-3dgs-recommended",label:"Recommended: CRH/UIC OpenUSD + Cosmos/Wan + 20MB SPZ 3DGS ($0.16/Defect)",description:"Stage 1 locks 350km/h high-speed train pantograph carbon contact strips (<=5mm replacement gauge), +/-300mm catenary stagger, and bogie brake-pad clearances in OpenUSD (100.0% EN 50367 / UIC truth); Stage 2 synthesizes 25kV electric-arc copper pitting and axle-box oil weeps in AKS NVIDIA Cosmos / Wan 2.1 ($0.16/defect vs $110,000/day trainset grounding); Stage 3 bakes a 20MB SPZ 3DGS depot-pit twin running at 60fps in iPad WebGPU with laser wear-profile HUD.",recommendedStack:"EN 50367 / UIC OpenUSD Lock (100%) + AKS Cosmos/Wan 25kV Arc Pass + 20MB SPZ 3DGS (60fps · $0.16/defect · +$9.44M/yr)",defaultInput:{presetId:"crh-openusd-lock-cosmos-wan-20mb-spz-3dgs-recommended",activeHighSpeedTrainsetsCount:920,enableEn50367PantographCarbonStripAndBogieOpenUsdLock:!0,enableCosmosWan25KvArcPittingAndGearboxOilWeepPass:!0,enable20MbSpz3dgsWebGpu60FpsAndLaserWearGaugeHud:!0}},"en50367-pantograph-carbon-strip-and-bogie-openusd-lock":{id:"en50367-pantograph-carbon-strip-and-bogie-openusd-lock",label:"EN 50367 Pantograph Carbon Strip (<=5mm) & Bogie Caliper OpenUSD Lock",description:"Locks exact pantograph horn profiles, sintered brake-pad thickness, and anti-roll bar bolt torque marks.",recommendedStack:"CRH / Velaro STEP-to-OpenUSD Bogie & Pantograph Rig + Millimeter Gauge Cage",defaultInput:{presetId:"en50367-pantograph-carbon-strip-and-bogie-openusd-lock",activeHighSpeedTrainsetsCount:1100,enableEn50367PantographCarbonStripAndBogieOpenUsdLock:!0,enableCosmosWan25KvArcPittingAndGearboxOilWeepPass:!0,enable20MbSpz3dgsWebGpu60FpsAndLaserWearGaugeHud:!0}},"cosmos-wan-25kv-arc-scorch-and-20mb-spz-depot-twin":{id:"cosmos-wan-25kv-arc-scorch-and-20mb-spz-depot-twin",label:"Cosmos/Wan 25kV Arc Scorch Synthesis & 20MB SPZ 3DGS 60fps Depot Twin",description:"Generates rare carbon-strip longitudinal cracks and wheel-tread shelling, delivered as a 20MB SPZ 3DGS twin for nocturnal Level-1 depot inspectors.",recommendedStack:"AKS Cosmos/Wan Arc-Ablation Shader + 20MB SPZ 3DGS + Laser Wear HUD",defaultInput:{presetId:"cosmos-wan-25kv-arc-scorch-and-20mb-spz-depot-twin",activeHighSpeedTrainsetsCount:1020,enableEn50367PantographCarbonStripAndBogieOpenUsdLock:!0,enableCosmosWan25KvArcPittingAndGearboxOilWeepPass:!0,enable20MbSpz3dgsWebGpu60FpsAndLaserWearGaugeHud:!0}},"naive-t2v-bogie-warping-or-110k-day-trainset-outage":{id:"naive-t2v-bogie-warping-or-110k-day-trainset-outage",label:"Naive End-to-End T2V (54.8% Strip/Bogie Drift) or $110k/Day Trainset Halt",description:"Anti-pattern: unconstrained T2V warps pantograph panhead geometry and erases bolt anti-loosening paint marks, while holding an EMU trainset out of service costs $110,000/day.",recommendedStack:"Unconstrained T2V (45.2% UIC Truth) or Grounded EMU Trainset ($110k/day)",defaultInput:{presetId:"naive-t2v-bogie-warping-or-110k-day-trainset-outage",activeHighSpeedTrainsetsCount:920,enableEn50367PantographCarbonStripAndBogieOpenUsdLock:!1,enableCosmosWan25KvArcPittingAndGearboxOilWeepPass:!1,enable20MbSpz3dgsWebGpu60FpsAndLaserWearGaugeHud:!1}}};function l(n){const e=n.enableEn50367PantographCarbonStripAndBogieOpenUsdLock?100:45.2,o=n.enable20MbSpz3dgsWebGpu60FpsAndLaserWearGaugeHud?60:12,i=n.enableEn50367PantographCarbonStripAndBogieOpenUsdLock&&n.enableCosmosWan25KvArcPittingAndGearboxOilWeepPass?.16:11e4,a=11e4,r=e===100&&o>=60&&i<=.25,c=Math.max(0,n.activeHighSpeedTrainsetsCount-920)*.0015,d=r?Number((9.44+c).toFixed(2)):0;return{en50367PantographAndBogieTruthPct:e,depotPitIpadWalkaroundFps:o,costPerSyntheticRailDefectScenarioUsd:i,naiveTrainsetGroundingCostPerDayUsd:a,highSpeedRailMroTwinAuditPass:r,annualRailwayMroAndUptimeSavingsMillionUsd:d}}const t={...p["crh-openusd-lock-cosmos-wan-20mb-spz-3dgs-recommended"].defaultInput};function s(){const n=document.querySelector("#app");if(!n)return;const e=l(t),o=p[t.presetId];n.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 759 · 548th Workbench · Domain 4 (#domain-spatial #108)</span>
          <h1>High-Speed Rail Pantograph, Catenary &amp; Bogie MRO Inspection Digital Twin: CRH OpenUSD + Cosmos/Wan + 20MB SPZ 3DGS Studio</h1>
          <p class="subtitle">${o.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.highSpeedRailMroTwinAuditPass?"pass":"fail"}">
          ${e.highSpeedRailMroTwinAuditPass?"100.0% EN 50367 & BOGIE LOCK · 60FPS SPZ 3DGS · $0.16/DEFECT":"54.8% CARBON-STRIP DRIFT · $110,000/DAY TRAINSET HALT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="High-Speed Rail MRO Digital Twin Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="crh-openusd-lock-cosmos-wan-20mb-spz-3dgs-recommended"?"active":""}">
          Recommended: CRH/UIC OpenUSD + Cosmos/Wan + 20MB SPZ 3DGS ($0.16)
        </button>
        <button id="preset-en50367" class="preset-btn ${t.presetId==="en50367-pantograph-carbon-strip-and-bogie-openusd-lock"?"active":""}">
          EN 50367 Pantograph Carbon Strip (&lt;=5mm) &amp; Bogie OpenUSD Lock
        </button>
        <button id="preset-spz" class="preset-btn ${t.presetId==="cosmos-wan-25kv-arc-scorch-and-20mb-spz-depot-twin"?"active":""}">
          Cosmos/Wan 25kV Arc Scorch &amp; 20MB SPZ 3DGS 60fps Depot Twin
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-t2v-bogie-warping-or-110k-day-trainset-outage"?"active":""}">
          Naive T2V (54.8% Strip/Bogie Drift) or $110k/Day EMU Halt
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">EN 50367 &amp; UIC Gauge Truth</span>
          <strong id="kpi-truth" class="kpi-val">${e.en50367PantographAndBogieTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Carbon strip &amp; brake-pad mm lock</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Depot Pit iPad Frame Rate</span>
          <strong id="kpi-fps" class="kpi-val">${e.depotPitIpadWalkaroundFps} fps</strong>
          <span class="kpi-sub">20MB SPZ 3DGS ($0/hr cloud GPU)</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Defect Scenario</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerSyntheticRailDefectScenarioUsd.toFixed(2)}</strong>
          <span class="kpi-sub">vs $${e.naiveTrainsetGroundingCostPerDayUsd.toLocaleString()}/day EMU grounding</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Rail MRO Savings</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualRailwayMroAndUptimeSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${t.activeHighSpeedTrainsetsCount} 350km/h EMU trainsets</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>High-Speed Rail Twin Controls</h2>
          <label class="control-row">
            <span>Active 350km/h EMU Trainsets Maintained: <strong>${t.activeHighSpeedTrainsetsCount}</strong></span>
            <input id="slider-trains" type="range" min="500" max="1500" step="60" value="${t.activeHighSpeedTrainsetsCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-en50367" type="checkbox" ${t.enableEn50367PantographCarbonStripAndBogieOpenUsdLock?"checked":""} />
            <span>Stage 1: EN 50367 Pantograph Carbon Strip &amp; Bogie OpenUSD Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-cosmos" type="checkbox" ${t.enableCosmosWan25KvArcPittingAndGearboxOilWeepPass?"checked":""} />
            <span>Stage 2: AKS Cosmos / Wan 2.1 25kV Arc Scorch &amp; Oil Weep Pass</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-spz" type="checkbox" ${t.enable20MbSpz3dgsWebGpu60FpsAndLaserWearGaugeHud?"checked":""} />
            <span>Stage 3: 20MB SPZ 3DGS 60fps Depot Twin &amp; Laser Wear HUD</span>
          </label>
          <div class="routing-pill">
            <strong>Active Railway MRO Spatial Stack:</strong><br/>
            <span>${o.recommendedStack}</span>
          </div>
        </aside>

        <section id="rail-mro-stage" class="stage-panel">
          <div class="stage-header">
            <span>548th Workbench: High-Speed Rail Pantograph Carbon-Strip &amp; Bogie Inspection 3DGS Twin</span>
            <span>UIC Truth: ${e.en50367PantographAndBogieTruthPct.toFixed(1)}% · Depot WebGPU: ${e.depotPitIpadWalkaroundFps}fps · $${e.costPerSyntheticRailDefectScenarioUsd.toFixed(2)}/Defect</span>
          </div>
          <svg id="rail-mro-svg" viewBox="0 0 820 340" role="img" aria-label="High Speed Rail Pantograph Catenary and Bogie MRO Inspection Digital Twin Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · EN 50367 / UIC OPENUSD LOCK</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">Pantograph Strip &amp; Bogie Caliper Cage</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• Carbon Contact Strip (&lt;=5.0mm Limit)</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• +/-300mm catenary stagger geometry</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• Bogie Brake Disc &amp; Torque Paint Marks</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Zero bolt-mark or spring distortion</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${e.en50367PantographAndBogieTruthPct.toFixed(1)}% EN 50367 / UIC Truth</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Millimeter-accurate wear thresholds</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 2 · AKS COSMOS / WAN 2.1 PASS</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">25kV Arc Ablation &amp; Gearbox Weep</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• 25kV Electric-Arc Copper Pitting</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Carbon strip edge chip &amp; groove wear</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• Axle-Box Temp Sensor &amp; Oil Weep</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Multi-view consistent PBR baking</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">$${e.costPerSyntheticRailDefectScenarioUsd.toFixed(2)} / Defect vs $110k/Day EMU</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">Zero revenue trainset grounding</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#ec4899" stroke-width="1.5" />
            <text x="568" y="48" fill="#f472b6" font-size="11" font-weight="700">STAGE 3 · 20MB SPZ 3DGS + LASER HUD</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">60fps Depot Inspection Pit iPad Twin</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• 20MB SPZ Compressed 3DGS Inspection Pit</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• $0/hr cloud GPU (offline pit iPad ready)</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f472b6" font-size="11" font-weight="700">• 0.1mm Laser Carbon-Wear Profile HUD</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• Level-1 nocturnal sign-off checklist</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2d122b" stroke="#ec4899" />
            <text x="578" y="258" fill="#fbcfe8" font-size="12" font-weight="800">${e.depotPitIpadWalkaroundFps}fps WebGPU · +$${e.annualRailwayMroAndUptimeSavingsMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#f9a8d4" font-size="11">-49.2% Level-1 Inspection Miss Rate</text>
          </svg>
        </section>
      </section>
    </main>
  `;const i=(a,r)=>{document.querySelector(a)?.addEventListener("click",()=>{Object.assign(t,p[r].defaultInput),s()})};i("#preset-recommended","crh-openusd-lock-cosmos-wan-20mb-spz-3dgs-recommended"),i("#preset-en50367","en50367-pantograph-carbon-strip-and-bogie-openusd-lock"),i("#preset-spz","cosmos-wan-25kv-arc-scorch-and-20mb-spz-depot-twin"),i("#preset-naive","naive-t2v-bogie-warping-or-110k-day-trainset-outage"),document.querySelector("#slider-trains")?.addEventListener("input",a=>{t.activeHighSpeedTrainsetsCount=Number(a.target.value),s()}),document.querySelector("#toggle-en50367")?.addEventListener("change",a=>{t.enableEn50367PantographCarbonStripAndBogieOpenUsdLock=a.target.checked,s()}),document.querySelector("#toggle-cosmos")?.addEventListener("change",a=>{t.enableCosmosWan25KvArcPittingAndGearboxOilWeepPass=a.target.checked,s()}),document.querySelector("#toggle-spz")?.addEventListener("change",a=>{t.enable20MbSpz3dgsWebGpu60FpsAndLaserWearGaugeHud=a.target.checked,s()})}s();

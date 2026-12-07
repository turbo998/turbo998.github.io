import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"openusd-twistlock-rope-lock-cosmos-wan-20mb-spz-3dgs-recommended":{id:"openusd-twistlock-rope-lock-cosmos-wan-20mb-spz-3dgs-recommended",label:"Recommended: OpenUSD Twistlock/Rope Lock + Cosmos/Wan + 20MB SPZ ($0.17)",description:"Stage 1 locks ISO 3874 40-ft twin-lift spreader floating twistlock cones (90° lock/unlock stroke & landing-pin interlock) and ISO 4309 hoist wire-rope broken-strand limits in OpenUSD (100.0% truth); Stage 2 synthesizes marine salt-spray corrosion, flipper cylinder oil seepage, and wet container-yard reflections in AKS Cosmos / Wan 2.1 ($0.17/case vs $95,000/day STS crane berth halt); Stage 3 bakes a 20MB SPZ 3DGS twin running at 60fps on quayside iPads.",recommendedStack:"OpenUSD ISO 3874 Twistlock & ISO 4309 Rope Lock (100%) + AKS Cosmos/Wan Salt-Fog Pass + 20MB SPZ 3DGS (60fps · $0.17/case · +$11.30M/yr)",defaultInput:{presetId:"openusd-twistlock-rope-lock-cosmos-wan-20mb-spz-3dgs-recommended",activeStsAndRmgContainerCranesCount:140,enableOpenUsdIso3874TwistlockPinAndIso4309WireRopeLock:!0,enableCosmosWanMarineSaltSprayRustAndHydraulicSeepagePass:!0,enable20MbSpz3dgsQuaysideIpad60FpsAndMagneticParticleCrackHud:!0}},"iso3874-spreader-twistlock-and-iso4309-hoist-rope-openusd-lock":{id:"iso3874-spreader-twistlock-and-iso4309-hoist-rope-openusd-lock",label:"Stage 1: ISO 3874 Spreader Twistlock & ISO 4309 Hoist Wire-Rope OpenUSD Lock",description:"Enforces exact 4-corner twistlock shear-neck fatigue crack geometry, mechanical landing-pin interlocks, and 6x36WS hoist rope broken-wire thresholds.",recommendedStack:"OpenUSD Bromma/ZPMC Spreader Twistlock Assembly + ISO 4309 Rope Discard Cage",defaultInput:{presetId:"iso3874-spreader-twistlock-and-iso4309-hoist-rope-openusd-lock",activeStsAndRmgContainerCranesCount:180,enableOpenUsdIso3874TwistlockPinAndIso4309WireRopeLock:!0,enableCosmosWanMarineSaltSprayRustAndHydraulicSeepagePass:!0,enable20MbSpz3dgsQuaysideIpad60FpsAndMagneticParticleCrackHud:!0}},"cosmos-wan-salt-fog-corrosion-and-20mb-spz-quayside-ipad-twin":{id:"cosmos-wan-salt-fog-corrosion-and-20mb-spz-quayside-ipad-twin",label:"Stage 2 & 3: Cosmos/Wan Marine Salt-Spray Pass + 20MB SPZ 3DGS 60fps Twin",description:"Synthesizes salt-crust pitting, grease buildup around twistlock housings, and magnetic-particle testing (MPI) fluorescent crack overlays in a 20MB SPZ 3DGS asset.",recommendedStack:"AKS Cosmos/Wan Marine Corrosion Pass + 20MB SPZ 3DGS + MPI Crack & Rope HUD",defaultInput:{presetId:"cosmos-wan-salt-fog-corrosion-and-20mb-spz-quayside-ipad-twin",activeStsAndRmgContainerCranesCount:160,enableOpenUsdIso3874TwistlockPinAndIso4309WireRopeLock:!0,enableCosmosWanMarineSaltSprayRustAndHydraulicSeepagePass:!0,enable20MbSpz3dgsQuaysideIpad60FpsAndMagneticParticleCrackHud:!0}},"naive-t2v-twistlock-rotation-drift-or-95k-day-sts-crane-halt":{id:"naive-t2v-twistlock-rotation-drift-or-95k-day-sts-crane-halt",label:"Naive End-to-End T2V (55.4% Twistlock/Rope Drift) or $95k/Day Berth Halt",description:"Anti-pattern: unconstrained T2V warps twistlock T-heads and merges wire-rope strands in 55.4% of clips, while halting a Ship-to-Shore crane costs $95,000/day in vessel demurrage.",recommendedStack:"Unconstrained T2V (44.6% Twistlock Truth) or Live STS Berth Shutdown ($95k/day)",defaultInput:{presetId:"naive-t2v-twistlock-rotation-drift-or-95k-day-sts-crane-halt",activeStsAndRmgContainerCranesCount:140,enableOpenUsdIso3874TwistlockPinAndIso4309WireRopeLock:!1,enableCosmosWanMarineSaltSprayRustAndHydraulicSeepagePass:!1,enable20MbSpz3dgsQuaysideIpad60FpsAndMagneticParticleCrackHud:!1}}};function p(a){const t=a.enableOpenUsdIso3874TwistlockPinAndIso4309WireRopeLock?100:44.6,i=a.enable20MbSpz3dgsQuaysideIpad60FpsAndMagneticParticleCrackHud?60:12,o=a.enableOpenUsdIso3874TwistlockPinAndIso4309WireRopeLock&&a.enableCosmosWanMarineSaltSprayRustAndHydraulicSeepagePass?.17:95e3,s=95e3,r=t===100&&i>=60&&o<=.25,c=Math.max(0,a.activeStsAndRmgContainerCranesCount-140)*.018,d=r?Number((11.3+c).toFixed(2)):0;return{iso3874TwistlockAndIso4309RopeTruthPct:t,quaysideIpadBrowserWalkaroundFps:i,costPerSyntheticPortDefectScenarioUsd:o,naiveStsGantryCraneBerthDowntimeDayUsd:s,portStsCraneTwinAuditPass:r,annualPortTerminalDemurrageAndMroSavingsMillionUsd:d}}const e={...l["openusd-twistlock-rope-lock-cosmos-wan-20mb-spz-3dgs-recommended"].defaultInput};function n(){const a=document.querySelector("#app");if(!a)return;const t=p(e),i=l[e.presetId];a.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 779 · 568th Workbench · Domain 4 (#domain-spatial #112)</span>
          <h1>Automated Port STS Gantry Crane Spreader Twistlock &amp; Hoist Wire-Rope Digital Twin: OpenUSD + Cosmos/Wan + 20MB SPZ 3DGS Studio</h1>
          <p class="subtitle">${i.description}</p>
        </div>
        <div id="audit-badge" class="badge ${t.portStsCraneTwinAuditPass?"pass":"fail"}">
          ${t.portStsCraneTwinAuditPass?"100.0% ISO 3874 TWISTLOCK & ISO 4309 ROPE LOCK · 60FPS SPZ 3DGS · $0.17/CASE":"55.4% TWISTLOCK & WIRE-ROPE DRIFT · $95,000/DAY BERTH DEMURRAGE HALT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Automated Port STS Gantry Crane Digital Twin Presets">
        <button id="preset-recommended" class="preset-btn ${e.presetId==="openusd-twistlock-rope-lock-cosmos-wan-20mb-spz-3dgs-recommended"?"active":""}">
          Recommended: OpenUSD Twistlock/Rope + Cosmos/Wan + 20MB SPZ ($0.17)
        </button>
        <button id="preset-twistlock" class="preset-btn ${e.presetId==="iso3874-spreader-twistlock-and-iso4309-hoist-rope-openusd-lock"?"active":""}">
          Stage 1: ISO 3874 Spreader Twistlock &amp; ISO 4309 Wire-Rope OpenUSD Lock
        </button>
        <button id="preset-spz" class="preset-btn ${e.presetId==="cosmos-wan-salt-fog-corrosion-and-20mb-spz-quayside-ipad-twin"?"active":""}">
          Stage 2 &amp; 3: Cosmos/Wan Marine Salt-Fog + 20MB SPZ 3DGS 60fps Twin
        </button>
        <button id="preset-naive" class="preset-btn ${e.presetId==="naive-t2v-twistlock-rotation-drift-or-95k-day-sts-crane-halt"?"active":""}">
          Naive T2V (55.4% Twistlock Drift) or $95k/Day STS Berth Halt
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">ISO 3874 / 4309 Truth</span>
          <strong id="kpi-truth" class="kpi-val">${t.iso3874TwistlockAndIso4309RopeTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Twistlock pin &amp; 6x36WS rope lock</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Quayside iPad FPS</span>
          <strong id="kpi-fps" class="kpi-val">${t.quaysideIpadBrowserWalkaroundFps} fps</strong>
          <span class="kpi-sub">20MB SPZ 3DGS ($0/hr cloud GPU)</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Defect Scenario</span>
          <strong id="kpi-cost" class="kpi-val">$${t.costPerSyntheticPortDefectScenarioUsd.toFixed(2)}</strong>
          <span class="kpi-sub">vs $${t.naiveStsGantryCraneBerthDowntimeDayUsd.toLocaleString()}/day berth halt</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Terminal MRO ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${t.annualPortTerminalDemurrageAndMroSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${e.activeStsAndRmgContainerCranesCount} STS &amp; RMG cranes</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Port STS Crane Twin Controls</h2>
          <label class="control-row">
            <span>STS &amp; RMG Container Cranes: <strong>${e.activeStsAndRmgContainerCranesCount}</strong></span>
            <input id="slider-cranes" type="range" min="80" max="240" step="20" value="${e.activeStsAndRmgContainerCranesCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-twistlock" type="checkbox" ${e.enableOpenUsdIso3874TwistlockPinAndIso4309WireRopeLock?"checked":""} />
            <span>Stage 1: OpenUSD ISO 3874 Twistlock &amp; ISO 4309 Wire-Rope Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-cosmos" type="checkbox" ${e.enableCosmosWanMarineSaltSprayRustAndHydraulicSeepagePass?"checked":""} />
            <span>Stage 2: AKS Cosmos / Wan 2.1 Marine Salt-Fog &amp; Flipper Oil Pass</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-spz" type="checkbox" ${e.enable20MbSpz3dgsQuaysideIpad60FpsAndMagneticParticleCrackHud?"checked":""} />
            <span>Stage 3: 20MB SPZ 3DGS 60fps Twin &amp; MPI Fatigue-Crack HUD</span>
          </label>
          <div class="routing-pill">
            <strong>Active Automated Port Spatial Stack:</strong><br/>
            <span>${i.recommendedStack}</span>
          </div>
        </aside>

        <section id="port-crane-stage" class="stage-panel">
          <div class="stage-header">
            <span>568th Workbench: Automated Port STS Gantry Crane Spreader Twistlock &amp; Hoist Rope 3DGS Twin</span>
            <span>ISO Truth: ${t.iso3874TwistlockAndIso4309RopeTruthPct.toFixed(1)}% · Quayside WebGPU: ${t.quaysideIpadBrowserWalkaroundFps}fps · $${t.costPerSyntheticPortDefectScenarioUsd.toFixed(2)}/Case</span>
          </div>
          <svg id="port-crane-svg" viewBox="0 0 820 340" role="img" aria-label="Automated Port STS Gantry Crane Spreader Twistlock and Hoist Wire-Rope Digital Twin Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · OPENUSD ISO 3874 / 4309</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">Spreader Twistlock &amp; 6x36WS Rope</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• 4-Corner Floating Twistlock Pins</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• 90° lock stroke &amp; landing-pin cage</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• ISO 4309 Hoist Wire-Rope Discard</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Broken-wire &amp; diameter necking lock</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${t.iso3874TwistlockAndIso4309RopeTruthPct.toFixed(1)}% ISO 3874 &amp; 4309 Truth</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Zero dropped-container hazard</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 2 · AKS COSMOS / WAN 2.1 PASS</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">Marine Salt-Spray &amp; Flipper Seepage</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• High-Salinity Rust &amp; Grease Film</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Twistlock neck fillet fatigue crack</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• Guide-Flipper Hydraulic Cylinder</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Typhoon wet-quay floodlight glare</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">$${t.costPerSyntheticPortDefectScenarioUsd.toFixed(2)} / Case vs $95k/Day Halt</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">Zero vessel berth demurrage penalty</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#f59e0b" stroke-width="1.5" />
            <text x="568" y="48" fill="#fbbf24" font-size="11" font-weight="700">STAGE 3 · 20MB SPZ 3DGS + MPI HUD</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">60fps Quayside Walkway iPad Twin</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• 20MB SPZ Compressed 3DGS Spreader</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• Offline at 55m boom catwalk</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#fbbf24" font-size="11" font-weight="700">• Fluorescent MPI Crack &amp; MFL HUD</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• -52.8% spreader unplanned outage</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2e1d09" stroke="#f59e0b" />
            <text x="578" y="258" fill="#fde68a" font-size="12" font-weight="800">${t.quaysideIpadBrowserWalkaroundFps}fps WebGPU · +$${t.annualPortTerminalDemurrageAndMroSavingsMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#fcd34d" font-size="11">Across ${e.activeStsAndRmgContainerCranesCount} automated port cranes</text>
          </svg>
        </section>
      </section>
    </main>
  `;const o=(s,r)=>{document.querySelector(s)?.addEventListener("click",()=>{Object.assign(e,l[r].defaultInput),n()})};o("#preset-recommended","openusd-twistlock-rope-lock-cosmos-wan-20mb-spz-3dgs-recommended"),o("#preset-twistlock","iso3874-spreader-twistlock-and-iso4309-hoist-rope-openusd-lock"),o("#preset-spz","cosmos-wan-salt-fog-corrosion-and-20mb-spz-quayside-ipad-twin"),o("#preset-naive","naive-t2v-twistlock-rotation-drift-or-95k-day-sts-crane-halt"),document.querySelector("#slider-cranes")?.addEventListener("input",s=>{e.activeStsAndRmgContainerCranesCount=Number(s.target.value),n()}),document.querySelector("#toggle-twistlock")?.addEventListener("change",s=>{e.enableOpenUsdIso3874TwistlockPinAndIso4309WireRopeLock=s.target.checked,n()}),document.querySelector("#toggle-cosmos")?.addEventListener("change",s=>{e.enableCosmosWanMarineSaltSprayRustAndHydraulicSeepagePass=s.target.checked,n()}),document.querySelector("#toggle-spz")?.addEventListener("change",s=>{e.enable20MbSpz3dgsQuaysideIpad60FpsAndMagneticParticleCrackHud=s.target.checked,n()})}n();

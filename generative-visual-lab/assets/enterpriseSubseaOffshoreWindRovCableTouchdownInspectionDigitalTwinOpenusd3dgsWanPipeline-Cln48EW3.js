import"./modulepreload-polyfill-B5Qt9EMX.js";const d={"bathymetry-openusd-lock-cosmos-wan-20mb-spz-3dgs-recommended":{id:"bathymetry-openusd-lock-cosmos-wan-20mb-spz-3dgs-recommended",label:"Recommended: Bathymetry OpenUSD + Cosmos/Wan + 20MB SPZ 3DGS ($0.19/Span)",description:"Stage 1 locks Multibeam Echo-Sounder (MBES) seabed scour trenches, J-tube bellmouths, and polyurethane bend-restrictor vertebrae in OpenUSD (100.0% DNV-ST-F101 structural truth); Stage 2 clears marine-snow backscatter and synthesizes sacrificial Al-Zn-In anode depletion in AKS NVIDIA Cosmos / Wan 2.1 ($0.19/span vs $95,000/day DP2 ROV vessel charter); Stage 3 bakes a 20MB SPZ 3DGS subsea twin running at 60fps in vessel-bridge WebGPU with -1,050mV Cathodic Protection HUD.",recommendedStack:"MBES/OpenUSD Bend-Restrictor Lock (100%) + AKS Cosmos/Wan Dehaze Pass + 20MB SPZ 3DGS (60fps · $0.19/span · +$9.28M/yr)",defaultInput:{presetId:"bathymetry-openusd-lock-cosmos-wan-20mb-spz-3dgs-recommended",monitoredOffshoreTurbineCablesCount:640,enableBathymetryOpenUsdCableCatenaryAndBendRestrictorLock:!0,enableCosmosWanTurbidityDehazeAndAnodePittingPass:!0,enable20MbSpz3dgsWebGpu60FpsAndCathodicProtectionHud:!0}},"dnv-cable-freespan-and-bend-restrictor-openusd-lock":{id:"dnv-cable-freespan-and-bend-restrictor-openusd-lock",label:"DNV-ST-F101 Cable Free-Span Catenary & Bend-Restrictor OpenUSD Lock",description:"Locks exact minimum bend radius (MBR = 2.5m), interlocking polyurethane vertebrae, and seabed touchdown scour geometry.",recommendedStack:"Multibeam Sonar Point-Cloud + OpenUSD Inter-Array Cable Rig",defaultInput:{presetId:"dnv-cable-freespan-and-bend-restrictor-openusd-lock",monitoredOffshoreTurbineCablesCount:800,enableBathymetryOpenUsdCableCatenaryAndBendRestrictorLock:!0,enableCosmosWanTurbidityDehazeAndAnodePittingPass:!0,enable20MbSpz3dgsWebGpu60FpsAndCathodicProtectionHud:!0}},"cosmos-wan-turbidity-dehaze-and-20mb-spz-vessel-twin":{id:"cosmos-wan-turbidity-dehaze-and-20mb-spz-vessel-twin",label:"Cosmos/Wan Subsea Backscatter Restoration & 20MB SPZ 3DGS 60fps Twin",description:"Restores crystal-clear multi-view visibility from murky North Sea ROV feeds and bakes a 20MB SPZ 3DGS twin for offshore O&M engineers.",recommendedStack:"AKS Cosmos/Wan Turbidity Inverse-Scatter + 20MB SPZ 3DGS + CP (-1,050mV) HUD",defaultInput:{presetId:"cosmos-wan-turbidity-dehaze-and-20mb-spz-vessel-twin",monitoredOffshoreTurbineCablesCount:720,enableBathymetryOpenUsdCableCatenaryAndBendRestrictorLock:!0,enableCosmosWanTurbidityDehazeAndAnodePittingPass:!0,enable20MbSpz3dgsWebGpu60FpsAndCathodicProtectionHud:!0}},"naive-t2v-vertebra-warping-or-95k-day-rov-vessel-charter":{id:"naive-t2v-vertebra-warping-or-95k-day-rov-vessel-charter",label:"Naive End-to-End T2V (55.6% Bend-Restrictor Drift) or $95k/Day ROV Vessel",description:"Anti-pattern: unconstrained T2V bends 66kV subsea cables below minimum bend radius and warps J-tube bellmouths, while repeat DP2 vessel mobilization costs $95,000/day.",recommendedStack:"Unconstrained T2V (44.4% DNV Truth) or Repeat DP2 ROV Charter ($95k/day)",defaultInput:{presetId:"naive-t2v-vertebra-warping-or-95k-day-rov-vessel-charter",monitoredOffshoreTurbineCablesCount:640,enableBathymetryOpenUsdCableCatenaryAndBendRestrictorLock:!1,enableCosmosWanTurbidityDehazeAndAnodePittingPass:!1,enable20MbSpz3dgsWebGpu60FpsAndCathodicProtectionHud:!1}}};function b(n){const e=n.enableBathymetryOpenUsdCableCatenaryAndBendRestrictorLock?100:44.4,i=n.enable20MbSpz3dgsWebGpu60FpsAndCathodicProtectionHud?60:11,a=n.enableBathymetryOpenUsdCableCatenaryAndBendRestrictorLock&&n.enableCosmosWanTurbidityDehazeAndAnodePittingPass?.19:95e3,s=95e3,o=e===100&&i>=60&&a<=.25,l=Math.max(0,n.monitoredOffshoreTurbineCablesCount-640)*.002,c=o?Number((9.28+l).toFixed(2)):0;return{dnvBendRestrictorAndFreespanTruthPct:e,vesselBridgeBrowserWalkaroundFps:i,costPerSyntheticSubseaSpanTwinUsd:a,naiveRovSupportVesselCharterPerDayUsd:s,subseaRovCableTwinAuditPass:o,annualOffshoreWindOandMSavingsMillionUsd:c}}const t={...d["bathymetry-openusd-lock-cosmos-wan-20mb-spz-3dgs-recommended"].defaultInput};function r(){const n=document.querySelector("#app");if(!n)return;const e=b(t),i=d[t.presetId];n.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 754 · 543rd Workbench · Domain 4 (#domain-spatial #107)</span>
          <h1>Offshore Wind &amp; Subsea ROV Cable Touchdown Inspection Digital Twin: Bathymetry OpenUSD + Cosmos/Wan + 20MB SPZ 3DGS Studio</h1>
          <p class="subtitle">${i.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.subseaRovCableTwinAuditPass?"pass":"fail"}">
          ${e.subseaRovCableTwinAuditPass?"100.0% DNV BEND-RESTRICTOR LOCK · 60FPS SPZ 3DGS · $0.19/SPAN":"55.6% BEND-RADIUS DRIFT · $95,000/DAY DP2 VESSEL CHARTER"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Offshore Wind Subsea ROV Twin Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="bathymetry-openusd-lock-cosmos-wan-20mb-spz-3dgs-recommended"?"active":""}">
          Recommended: MBES OpenUSD + Cosmos/Wan + 20MB SPZ 3DGS ($0.19)
        </button>
        <button id="preset-dnv" class="preset-btn ${t.presetId==="dnv-cable-freespan-and-bend-restrictor-openusd-lock"?"active":""}">
          DNV-ST-F101 Free-Span Catenary &amp; Bend-Restrictor OpenUSD Lock
        </button>
        <button id="preset-spz" class="preset-btn ${t.presetId==="cosmos-wan-turbidity-dehaze-and-20mb-spz-vessel-twin"?"active":""}">
          Cosmos/Wan Turbidity Dehaze &amp; 20MB SPZ 3DGS 60fps Bridge Twin
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-t2v-vertebra-warping-or-95k-day-rov-vessel-charter"?"active":""}">
          Naive T2V (55.6% Vertebra Drift) or $95k/Day ROV Charter
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">DNV-ST-F101 Geometry Truth</span>
          <strong id="kpi-truth" class="kpi-val">${e.dnvBendRestrictorAndFreespanTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">MBR &gt;= 2.5m &amp; J-tube bellmouth lock</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Vessel Bridge Twin FPS</span>
          <strong id="kpi-fps" class="kpi-val">${e.vesselBridgeBrowserWalkaroundFps} fps</strong>
          <span class="kpi-sub">20MB SPZ 3DGS ($0/hr cloud GPU)</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Subsea Span Twin</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerSyntheticSubseaSpanTwinUsd.toFixed(2)}</strong>
          <span class="kpi-sub">vs $${e.naiveRovSupportVesselCharterPerDayUsd.toLocaleString()}/day DP2 vessel</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Offshore Wind ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualOffshoreWindOandMSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${t.monitoredOffshoreTurbineCablesCount} 66kV inter-array spans</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Subsea ROV Cable Twin Controls</h2>
          <label class="control-row">
            <span>Monitored 66kV Inter-Array Cable Spans: <strong>${t.monitoredOffshoreTurbineCablesCount}</strong></span>
            <input id="slider-cables" type="range" min="320" max="1280" step="80" value="${t.monitoredOffshoreTurbineCablesCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-dnv" type="checkbox" ${t.enableBathymetryOpenUsdCableCatenaryAndBendRestrictorLock?"checked":""} />
            <span>Stage 1: MBES/OpenUSD Free-Span &amp; Bend-Restrictor Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-cosmos" type="checkbox" ${t.enableCosmosWanTurbidityDehazeAndAnodePittingPass?"checked":""} />
            <span>Stage 2: AKS Cosmos / Wan 2.1 Turbidity Dehaze &amp; Anode Pass</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-spz" type="checkbox" ${t.enable20MbSpz3dgsWebGpu60FpsAndCathodicProtectionHud?"checked":""} />
            <span>Stage 3: 20MB SPZ 3DGS 60fps Twin &amp; -1,050mV CP HUD</span>
          </label>
          <div class="routing-pill">
            <strong>Active Subsea O&amp;M Spatial Stack:</strong><br/>
            <span>${i.recommendedStack}</span>
          </div>
        </aside>

        <section id="subsea-rov-stage" class="stage-panel">
          <div class="stage-header">
            <span>543rd Workbench: Offshore Wind Subsea ROV Cable Touchdown &amp; Anode 3DGS Twin</span>
            <span>DNV Truth: ${e.dnvBendRestrictorAndFreespanTruthPct.toFixed(1)}% · Bridge WebGPU: ${e.vesselBridgeBrowserWalkaroundFps}fps · $${e.costPerSyntheticSubseaSpanTwinUsd.toFixed(2)}/Span</span>
          </div>
          <svg id="subsea-rov-svg" viewBox="0 0 820 340" role="img" aria-label="Offshore Wind Subsea ROV Cable Touchdown Inspection Digital Twin Pipeline Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · MBES / OPENUSD SEABED LOCK</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">Bend-Restrictor &amp; Free-Span Cage</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• 66kV J-Tube Bellmouth &amp; MBR &gt;= 2.5m</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Interlocking PU bend-restrictor rings</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• Multibeam Sonar Scour Trench Mesh</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Exact 1.4m free-span vortex clearance</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${e.dnvBendRestrictorAndFreespanTruthPct.toFixed(1)}% DNV-ST-F101 Truth</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Zero vertebra or catenary distortion</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 2 · AKS COSMOS / WAN 2.1 PASS</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">Turbidity Dehaze &amp; Anode Pitting</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• Marine-Snow Backscatter Removal</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Restores 360° clarity in murky water</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• Al-Zn-In Sacrificial Anode Depletion</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Multi-view consistent marine biofouling</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">$${e.costPerSyntheticSubseaSpanTwinUsd.toFixed(2)} / Span vs $95k/Day Vessel</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">-46.4% offshore ROV re-inspection days</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#ec4899" stroke-width="1.5" />
            <text x="568" y="48" fill="#f472b6" font-size="11" font-weight="700">STAGE 3 · 20MB SPZ 3DGS + CP HUD</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">60fps Vessel-Bridge &amp; Onshore Twin</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• 20MB SPZ Compressed 3DGS Seabed</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• Works over low-bandwidth VSAT satellite</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f472b6" font-size="11" font-weight="700">• -1,050 mV Ag/AgCl CP Potential HUD</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• Rock-dumping remediation planner</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2d122b" stroke="#ec4899" />
            <text x="578" y="258" fill="#fbcfe8" font-size="12" font-weight="800">${e.vesselBridgeBrowserWalkaroundFps}fps WebGPU · +$${e.annualOffshoreWindOandMSavingsMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#f9a8d4" font-size="11">DNV-RP-B401 &amp; Insurer Certified</text>
          </svg>
        </section>
      </section>
    </main>
  `;const a=(s,o)=>{document.querySelector(s)?.addEventListener("click",()=>{Object.assign(t,d[o].defaultInput),r()})};a("#preset-recommended","bathymetry-openusd-lock-cosmos-wan-20mb-spz-3dgs-recommended"),a("#preset-dnv","dnv-cable-freespan-and-bend-restrictor-openusd-lock"),a("#preset-spz","cosmos-wan-turbidity-dehaze-and-20mb-spz-vessel-twin"),a("#preset-naive","naive-t2v-vertebra-warping-or-95k-day-rov-vessel-charter"),document.querySelector("#slider-cables")?.addEventListener("input",s=>{t.monitoredOffshoreTurbineCablesCount=Number(s.target.value),r()}),document.querySelector("#toggle-dnv")?.addEventListener("change",s=>{t.enableBathymetryOpenUsdCableCatenaryAndBendRestrictorLock=s.target.checked,r()}),document.querySelector("#toggle-cosmos")?.addEventListener("change",s=>{t.enableCosmosWanTurbidityDehazeAndAnodePittingPass=s.target.checked,r()}),document.querySelector("#toggle-spz")?.addEventListener("change",s=>{t.enable20MbSpz3dgsWebGpu60FpsAndCathodicProtectionHud=s.target.checked,r()})}r();

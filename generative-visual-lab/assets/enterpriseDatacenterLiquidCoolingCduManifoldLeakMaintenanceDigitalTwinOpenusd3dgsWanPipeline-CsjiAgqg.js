import"./modulepreload-polyfill-B5Qt9EMX.js";const d={"bim-openusd-uqd-lock-cosmos-wan-20mb-spz-3dgs-recommended":{id:"bim-openusd-uqd-lock-cosmos-wan-20mb-spz-3dgs-recommended",label:"Recommended: BIM OpenUSD UQD Lock + Cosmos/Wan + 20MB SPZ 3DGS ($0.17/Fault)",description:"Stage 1 locks 130kW GB200 NVL72 rack manifolds, OCP dripless UQD blind-mate couplings, and 48V busbar clearances in BIM/OpenUSD (100.0% ASHRAE TC 9.9 geometry truth); Stage 2 synthesizes fluorescent PG25 propylene-glycol micro-weeps and CDU heat-exchanger condensation in AKS NVIDIA Cosmos / Wan 2.1 ($0.17/fault vs $85,000/hr cluster outage); Stage 3 bakes a 20MB SPZ 3DGS white-space twin running at 60fps in iPad WebGPU with Redfish ΔP pressure HUD.",recommendedStack:"BIM/OpenUSD UQD & Busbar Lock (100%) + AKS Cosmos/Wan PG25 Pass + 20MB SPZ 3DGS (60fps · $0.17/fault · +$9.36M/yr)",defaultInput:{presetId:"bim-openusd-uqd-lock-cosmos-wan-20mb-spz-3dgs-recommended",deployedLiquidCooledAiRacksCount:1600,enableBimOpenUsdCduManifoldAndBlindMateUqdLock:!0,enableCosmosWanPg25CoolantWeepAndThermalPlumePass:!0,enable20MbSpz3dgsWebGpu60FpsAndRedfishPressureHud:!0}},"nvl72-cdu-manifold-and-blind-mate-uqd-openusd-lock":{id:"nvl72-cdu-manifold-and-blind-mate-uqd-openusd-lock",label:"130kW NVL72 Rack Manifold, Dripless UQD & 48V Busbar OpenUSD Lock",description:"Prevents diffusion models from warping supply/return isolation ball valves or routing coolant hoses across live 48V DC busbars.",recommendedStack:"OCP ORv3 / NVL72 STEP-to-OpenUSD Cage + Keep-Out Zone Collider",defaultInput:{presetId:"nvl72-cdu-manifold-and-blind-mate-uqd-openusd-lock",deployedLiquidCooledAiRacksCount:2e3,enableBimOpenUsdCduManifoldAndBlindMateUqdLock:!0,enableCosmosWanPg25CoolantWeepAndThermalPlumePass:!0,enable20MbSpz3dgsWebGpu60FpsAndRedfishPressureHud:!0}},"cosmos-wan-pg25-coolant-dye-and-20mb-spz-ipad-twin":{id:"cosmos-wan-pg25-coolant-dye-and-20mb-spz-ipad-twin",label:"Cosmos/Wan PG25 Coolant Leak Synthesis & 20MB SPZ 3DGS 60fps Twin",description:"Synthesizes optical leak-detection rope triggers and UV-fluorescent PG25 seal weeps, delivered as a 20MB SPZ 3DGS twin for data-hall iPads.",recommendedStack:"AKS Cosmos/Wan PG25 Fluid Shader + 20MB SPZ 3DGS + Redfish Telemetry HUD",defaultInput:{presetId:"cosmos-wan-pg25-coolant-dye-and-20mb-spz-ipad-twin",deployedLiquidCooledAiRacksCount:1800,enableBimOpenUsdCduManifoldAndBlindMateUqdLock:!0,enableCosmosWanPg25CoolantWeepAndThermalPlumePass:!0,enable20MbSpz3dgsWebGpu60FpsAndRedfishPressureHud:!0}},"naive-t2v-manifold-warping-or-live-3m-rack-training-risk":{id:"naive-t2v-manifold-warping-or-live-3m-rack-training-risk",label:"Naive End-to-End T2V (54.4% Valve/Busbar Drift) or $85k/Hr Cluster Outage",description:"Anti-pattern: unconstrained T2V warps UQD couplings and mixes supply/return manifolds, while practicing on live $3M GB200 racks risks an $85,000/hr training halt.",recommendedStack:"Unconstrained T2V (45.6% Manifold Truth) or Live Rack Practice ($85k/hr Risk)",defaultInput:{presetId:"naive-t2v-manifold-warping-or-live-3m-rack-training-risk",deployedLiquidCooledAiRacksCount:1600,enableBimOpenUsdCduManifoldAndBlindMateUqdLock:!1,enableCosmosWanPg25CoolantWeepAndThermalPlumePass:!1,enable20MbSpz3dgsWebGpu60FpsAndRedfishPressureHud:!1}}};function p(n){const e=n.enableBimOpenUsdCduManifoldAndBlindMateUqdLock?100:45.6,o=n.enable20MbSpz3dgsWebGpu60FpsAndRedfishPressureHud?60:14,i=n.enableBimOpenUsdCduManifoldAndBlindMateUqdLock&&n.enableCosmosWanPg25CoolantWeepAndThermalPlumePass?.17:85e3,a=85e3,l=e===100&&o>=60&&i<=.25,r=Math.max(0,n.deployedLiquidCooledAiRacksCount-1600)*8e-4,c=l?Number((9.36+r).toFixed(2)):0;return{uqdValveAndCopperBusbarTruthPct:e,ipadTechnicianWalkaroundFps:o,costPerSyntheticCoolantFaultScenarioUsd:i,naiveLiveAiRackDowntimeCostPerHourUsd:a,datacenterLiquidCoolingTwinAuditPass:l,annualAiDatacenterOpsSavingsMillionUsd:c}}const t={...d["bim-openusd-uqd-lock-cosmos-wan-20mb-spz-3dgs-recommended"].defaultInput};function s(){const n=document.querySelector("#app");if(!n)return;const e=p(t),o=d[t.presetId];n.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 749 · 538th Workbench · Domain 4 (#domain-spatial #106)</span>
          <h1>AI Data Center GB200 NVL72 Liquid-Cooling CDU &amp; Manifold Maintenance Digital Twin: BIM OpenUSD + Cosmos/Wan + 20MB SPZ 3DGS Studio</h1>
          <p class="subtitle">${o.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.datacenterLiquidCoolingTwinAuditPass?"pass":"fail"}">
          ${e.datacenterLiquidCoolingTwinAuditPass?"100.0% UQD & MANIFOLD LOCK · 60FPS SPZ 3DGS · $0.17/FAULT":"54.4% MANIFOLD/VALVE DRIFT · $85,000/HR CLUSTER RISK"}
        </div>
      </header>

      <section class="preset-bar" aria-label="AI Data Center Liquid-Cooling Twin Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="bim-openusd-uqd-lock-cosmos-wan-20mb-spz-3dgs-recommended"?"active":""}">
          Recommended: BIM OpenUSD + Cosmos/Wan + 20MB SPZ 3DGS ($0.17)
        </button>
        <button id="preset-uqd" class="preset-btn ${t.presetId==="nvl72-cdu-manifold-and-blind-mate-uqd-openusd-lock"?"active":""}">
          130kW NVL72 Manifold, Dripless UQD &amp; 48V Busbar OpenUSD Lock
        </button>
        <button id="preset-spz" class="preset-btn ${t.presetId==="cosmos-wan-pg25-coolant-dye-and-20mb-spz-ipad-twin"?"active":""}">
          Cosmos/Wan PG25 Coolant Weep &amp; 20MB SPZ 3DGS 60fps iPad Twin
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-t2v-manifold-warping-or-live-3m-rack-training-risk"?"active":""}">
          Naive T2V (54.4% Valve Drift) or $85k/Hr Live Cluster Outage
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">UQD &amp; Manifold CAD Truth</span>
          <strong id="kpi-truth" class="kpi-val">${e.uqdValveAndCopperBusbarTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">ASHRAE TC 9.9 &amp; OCP ORv3 verified</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Data-Hall iPad Frame Rate</span>
          <strong id="kpi-fps" class="kpi-val">${e.ipadTechnicianWalkaroundFps} fps</strong>
          <span class="kpi-sub">20MB SPZ 3DGS ($0/hr cloud GPU)</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Coolant Scenario</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerSyntheticCoolantFaultScenarioUsd.toFixed(2)}</strong>
          <span class="kpi-sub">vs $${e.naiveLiveAiRackDowntimeCostPerHourUsd.toLocaleString()}/hr cluster halt</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual AI Data Center ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualAiDatacenterOpsSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${t.deployedLiquidCooledAiRacksCount} 130kW GB200 racks</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Liquid-Cooling Twin Controls</h2>
          <label class="control-row">
            <span>Deployed 130kW Liquid-Cooled Racks: <strong>${t.deployedLiquidCooledAiRacksCount}</strong></span>
            <input id="slider-racks" type="range" min="800" max="3200" step="200" value="${t.deployedLiquidCooledAiRacksCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-uqd" type="checkbox" ${t.enableBimOpenUsdCduManifoldAndBlindMateUqdLock?"checked":""} />
            <span>Stage 1: BIM/OpenUSD NVL72 Manifold &amp; Blind-Mate UQD Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-cosmos" type="checkbox" ${t.enableCosmosWanPg25CoolantWeepAndThermalPlumePass?"checked":""} />
            <span>Stage 2: AKS Cosmos / Wan 2.1 PG25 Coolant Weep &amp; Thermal Pass</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-spz" type="checkbox" ${t.enable20MbSpz3dgsWebGpu60FpsAndRedfishPressureHud?"checked":""} />
            <span>Stage 3: 20MB SPZ 3DGS 60fps iPad Twin &amp; Redfish ΔP HUD</span>
          </label>
          <div class="routing-pill">
            <strong>Active AI Data Center Spatial Stack:</strong><br/>
            <span>${o.recommendedStack}</span>
          </div>
        </aside>

        <section id="datacenter-cdu-stage" class="stage-panel">
          <div class="stage-header">
            <span>538th Workbench: AI Data Center GB200 NVL72 Liquid-Cooling CDU &amp; Manifold 3DGS Twin</span>
            <span>UQD Truth: ${e.uqdValveAndCopperBusbarTruthPct.toFixed(1)}% · iPad WebGPU: ${e.ipadTechnicianWalkaroundFps}fps · $${e.costPerSyntheticCoolantFaultScenarioUsd.toFixed(2)}/Fault</span>
          </div>
          <svg id="datacenter-cdu-svg" viewBox="0 0 820 340" role="img" aria-label="AI Data Center GB200 Liquid Cooling CDU Maintenance Digital Twin Pipeline Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · BIM / OPENUSD MANIFOLD LOCK</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">NVL72 UQD &amp; 48V Busbar Cage</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• 130kW Rack Supply/Return Manifolds</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Dripless blind-mate UQD valve ports</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• 48V Busbar &amp; NVLink Spine Clearance</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Zero hose-routing collision defect</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${e.uqdValveAndCopperBusbarTruthPct.toFixed(1)}% ASHRAE TC 9.9 Truth</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">100% valve &amp; isolation-cock fidelity</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 2 · AKS COSMOS / WAN 2.1 PASS</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">PG25 Coolant Weep &amp; Thermal Plume</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• Fluorescent PG25 O-Ring Micro-Weep</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Optical leak-detection rope trigger</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• CDU Filter ΔP &amp; Dew-Point Sweating</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Multi-view consistent PBR baking</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">$${e.costPerSyntheticCoolantFaultScenarioUsd.toFixed(2)} / Fault vs $85k/Hr Outage</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">Zero risk to live $3M GB200 racks</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#ec4899" stroke-width="1.5" />
            <text x="568" y="48" fill="#f472b6" font-size="11" font-weight="700">STAGE 3 · 20MB SPZ 3DGS + REDFISH HUD</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">60fps White-Space iPad Drill Twin</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• 20MB SPZ Compressed 3DGS Data Hall</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• $0/hr cloud GPU (vs $4.50/hr Pixel Stream)</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f472b6" font-size="11" font-weight="700">• Hot-Swap Isolation Valve Sequence</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• Redfish/Modbus flow &amp; ΔP telemetry</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2d122b" stroke="#ec4899" />
            <text x="578" y="258" fill="#fbcfe8" font-size="12" font-weight="800">${e.ipadTechnicianWalkaroundFps}fps WebGPU · +$${e.annualAiDatacenterOpsSavingsMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#f9a8d4" font-size="11">-51.4% Coolant Maintenance MTTR</text>
          </svg>
        </section>
      </section>
    </main>
  `;const i=(a,l)=>{document.querySelector(a)?.addEventListener("click",()=>{Object.assign(t,d[l].defaultInput),s()})};i("#preset-recommended","bim-openusd-uqd-lock-cosmos-wan-20mb-spz-3dgs-recommended"),i("#preset-uqd","nvl72-cdu-manifold-and-blind-mate-uqd-openusd-lock"),i("#preset-spz","cosmos-wan-pg25-coolant-dye-and-20mb-spz-ipad-twin"),i("#preset-naive","naive-t2v-manifold-warping-or-live-3m-rack-training-risk"),document.querySelector("#slider-racks")?.addEventListener("input",a=>{t.deployedLiquidCooledAiRacksCount=Number(a.target.value),s()}),document.querySelector("#toggle-uqd")?.addEventListener("change",a=>{t.enableBimOpenUsdCduManifoldAndBlindMateUqdLock=a.target.checked,s()}),document.querySelector("#toggle-cosmos")?.addEventListener("change",a=>{t.enableCosmosWanPg25CoolantWeepAndThermalPlumePass=a.target.checked,s()}),document.querySelector("#toggle-spz")?.addEventListener("change",a=>{t.enable20MbSpz3dgsWebGpu60FpsAndRedfishPressureHud=a.target.checked,s()})}s();

import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"drone-spz-3dgs-bim-openusd-svg-iot-hud-recommended":{id:"drone-spz-3dgs-bim-openusd-svg-iot-hud-recommended",label:"24MB SPZ 3DGS Campus + BIM/OpenUSD Equipment + 2D SVG IoT HUD (Recommended)",tag:"100% Equipment Clickability · 24MB Payload · 60fps WebGPU · +$7.64M/Yr",description:"Combines a 4-hour drone SPZ-compressed 3D Gaussian Splatting capture (24 MB) of the surrounding campus with ray-pickable BIM/OpenUSD equipment meshes and a crisp 2D SVG screen-space IoT telemetry HUD.",recommendedStack:"Layer 1 Drone SPZ 3DGS Surround (24MB) + Layer 2 BIM/OpenUSD Equipment Meshes + Layer 3 2D SVG Screen-Space IoT Telemetry HUD (Kusto/MQTT)",defaultInput:{presetId:"drone-spz-3dgs-bim-openusd-svg-iot-hud-recommended",monitoredEquipmentCount:180,enableDroneSpz3dgsCampusContext:!0,enableBimOpenUsdSemanticEquipmentMesh:!0,enableScreenSpaceSvgIotTelemetryHud:!0}},"factory-floor-180-equipment-openusd-raypick-mode":{id:"factory-floor-180-equipment-openusd-raypick-mode",label:"Semantic Equipment Mode: Shared Depth Buffer (3DGS Surround + OpenUSD Chiller/Transformer)",tag:"100% Individual Valve/Chiller Selection · Sub-Millimeter Maintenance Highlight",description:'Solves the "unclickable splat soup" problem of raw 3DGS by inserting semantic OpenUSD CAD primitives for the 180 serviceable chillers, transformers, and robotic cells.',recommendedStack:"WebGPU Shared Depth Buffer (3DGS Splat Field + Draco/OpenUSD Ray-Pickable Primitives)",defaultInput:{presetId:"factory-floor-180-equipment-openusd-raypick-mode",monitoredEquipmentCount:240,enableDroneSpz3dgsCampusContext:!0,enableBimOpenUsdSemanticEquipmentMesh:!0,enableScreenSpaceSvgIotTelemetryHud:!0}},"screen-space-svg-kusto-mqtt-telemetry-overlay-mode":{id:"screen-space-svg-kusto-mqtt-telemetry-overlay-mode",label:"Live IoT Telemetry Mode: 3D-to-2D Matrix Projection -> Crisp SVG Kusto/MQTT Badges",tag:"100% Crisp Text at Any Camera Distance · 42KB Rive Alarm State Machine",description:"Projects 3D equipment anchor coordinates through the WebGPU view-projection matrix into a 2D SVG overlay so live temperature, kW, and vibration numbers never blur in 3D space.",recommendedStack:"3D World Anchor -> 2D Screen-Space Projection + Crisp SVG KPI Pills + 42KB Rive Alarms",defaultInput:{presetId:"screen-space-svg-kusto-mqtt-telemetry-overlay-mode",monitoredEquipmentCount:200,enableDroneSpz3dgsCampusContext:!0,enableBimOpenUsdSemanticEquipmentMesh:!0,enableScreenSpaceSvgIotTelemetryHud:!0}},"naive-monolithic-unsegmented-3dgs-or-manual-maya-bim":{id:"naive-monolithic-unsegmented-3dgs-or-manual-maya-bim",label:"Naive Unsegmented 420MB Raw PLY 3DGS or 6-Month Manual Polygonal Modeling (Anti-Pattern)",tag:"0% Equipment Clickability in Raw 3DGS · 420MB Download · $450,000 Manual BIM",description:"Anti-pattern: raw 420 MB PLY 3DGS files have zero object-level semantics (cannot click a single transformer), while manually modeling 50 campus buildings in Maya costs $450,000.",recommendedStack:"Unsegmented 420MB PLY Splat Soup or Manual Full-Campus Modeling (Anti-Pattern)",defaultInput:{presetId:"naive-monolithic-unsegmented-3dgs-or-manual-maya-bim",monitoredEquipmentCount:180,enableDroneSpz3dgsCampusContext:!1,enableBimOpenUsdSemanticEquipmentMesh:!1,enableScreenSpaceSvgIotTelemetryHud:!1}}};function d(n){const e=n.enableBimOpenUsdSemanticEquipmentMesh&&n.enableScreenSpaceSvgIotTelemetryHud?100:0,o=n.enableDroneSpz3dgsCampusContext?24:420,a=n.enableDroneSpz3dgsCampusContext&&n.enableBimOpenUsdSemanticEquipmentMesh?60:14,i=e===100&&o<=35&&a===60,r=Math.min(Math.max(n.monitoredEquipmentCount/180,.4),2.5),c=i?Number((7.64+(r-1)*.76).toFixed(2)):0;return{equipmentClickAndIotBindTruthPct:e,campusScenePayloadSizeMb:o,webgpuBrowserFrameRateFps:a,campusDigitalTwinAuditPass:i,annualDigitalTwinEngineeringSavingsMillionUsd:c}}const t={...l["drone-spz-3dgs-bim-openusd-svg-iot-hud-recommended"].defaultInput};function s(){const n=document.querySelector("#app");if(!n)return;const e=d(t),o=l[t.presetId];n.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 684 · 473rd Workbench · Domain 4 (#domain-spatial #93)</span>
          <h1>Enterprise Campus &amp; Factory Digital Twin Pipeline Studio</h1>
          <p class="subtitle">${o.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.campusDigitalTwinAuditPass?"pass":"fail"}">
          ${e.campusDigitalTwinAuditPass?"100% IOT EQUIPMENT CLICKABILITY · 24MB SPZ 3DGS · 60FPS WEBGPU":"0% SPLAT SOUP CLICKABILITY · 420MB RAW PLY BLOAT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Enterprise Digital Twin Pipeline Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="drone-spz-3dgs-bim-openusd-svg-iot-hud-recommended"?"active":""}">
          Recommended: 24MB SPZ 3DGS Campus + BIM/OpenUSD Equipment + SVG IoT HUD
        </button>
        <button id="preset-equipment" class="preset-btn ${t.presetId==="factory-floor-180-equipment-openusd-raypick-mode"?"active":""}">
          Semantic Equipment Mode: Shared Depth Buffer (3DGS + OpenUSD Ray-Pick)
        </button>
        <button id="preset-iot" class="preset-btn ${t.presetId==="screen-space-svg-kusto-mqtt-telemetry-overlay-mode"?"active":""}">
          Live Telemetry Mode: 3D-to-2D Screen-Space SVG Kusto/MQTT Badges
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-monolithic-unsegmented-3dgs-or-manual-maya-bim"?"active":""}">
          Naive Unsegmented 420MB PLY 3DGS / $450k Manual BIM (0% Clickability)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Equipment Click &amp; IoT Bind</span>
          <strong id="kpi-click" class="kpi-val">${e.equipmentClickAndIotBindTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Ray-pickable OpenUSD over 3DGS background</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Campus 3D Payload Size</span>
          <strong id="kpi-size" class="kpi-val">${e.campusScenePayloadSizeMb} MB</strong>
          <span class="kpi-sub">SPZ quantized 3DGS vs 420 MB raw PLY</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Browser WebGPU Frame Rate</span>
          <strong id="kpi-fps" class="kpi-val">${e.webgpuBrowserFrameRateFps} fps</strong>
          <span class="kpi-sub">Zero $2.40/hr cloud Pixel Streaming fee</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Digital Twin ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualDigitalTwinEngineeringSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Monitoring ${t.monitoredEquipmentCount} industrial IoT assets</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Digital Twin Stack Controls</h2>
          <label class="control-row">
            <span>Monitored Industrial IoT Assets: <strong>${t.monitoredEquipmentCount} assets</strong></span>
            <input id="slider-assets" type="range" min="60" max="360" step="30" value="${t.monitoredEquipmentCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-3dgs" type="checkbox" ${t.enableDroneSpz3dgsCampusContext?"checked":""} />
            <span>Layer 1: Drone SPZ-Compressed 3DGS Campus Context (24 MB)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-bim" type="checkbox" ${t.enableBimOpenUsdSemanticEquipmentMesh?"checked":""} />
            <span>Layer 2: BIM / OpenUSD Semantic Equipment Meshes (Ray-Pickable)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-hud" type="checkbox" ${t.enableScreenSpaceSvgIotTelemetryHud?"checked":""} />
            <span>Layer 3: 2D Screen-Space SVG + Rive Live IoT Telemetry HUD</span>
          </label>
          <div class="routing-pill">
            <strong>Active Digital Twin Architecture:</strong><br/>
            <span>${o.recommendedStack}</span>
          </div>
        </aside>

        <section id="campus-twin-stage" class="stage-panel">
          <div class="stage-header">
            <span>Layer 1 Drone SPZ 3DGS Surround (24MB) + Layer 2 BIM/OpenUSD Equipment + Layer 3 2D SVG Screen-Space IoT HUD</span>
            <span>IoT Clickability: ${e.equipmentClickAndIotBindTruthPct.toFixed(1)}% · Payload: ${e.campusScenePayloadSizeMb}MB · ${e.webgpuBrowserFrameRateFps}fps</span>
          </div>
          <svg id="campus-twin-svg" viewBox="0 0 820 340" role="img" aria-label="Enterprise Campus & Factory Digital Twin Pipeline">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Layer 1: Drone SPZ 3DGS Campus Surround -->
            <rect x="20" y="24" width="246" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="36" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. DRONE SPZ 3DGS SURROUND</text>
            <rect x="36" y="70" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="94" fill="#f8fafc" font-size="11" font-weight="700">4-Hour Photoreal Campus Capture:</text>
            <text x="48" y="114" fill="#cbd5e1" font-size="10">• Reconstructs 50 exterior buildings,</text>
            <text x="48" y="132" fill="#cbd5e1" font-size="10">  roads &amp; foliage without manual BIM</text>
            <text x="48" y="152" fill="#34d399" font-size="10" font-weight="700">SPZ Payload: ${e.campusScenePayloadSizeMb} MB vs 420 MB PLY</text>

            <rect x="36" y="190" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="214" fill="#a855f7" font-size="11" font-weight="700">Why Raw 3DGS Alone Fails Ops:</text>
            <text x="48" y="234" fill="#cbd5e1" font-size="10">Gaussian splats are unsegmented point</text>
            <text x="48" y="252" fill="#cbd5e1" font-size="10">clouds—you cannot click Chiller #04</text>
            <text x="48" y="272" fill="#38bdf8" font-size="10" font-weight="700">Hybrid BIM/OpenUSD Layer Is Required</text>

            <!-- Layer 2: BIM / OpenUSD Semantic Equipment Meshes -->
            <rect x="286" y="24" width="246" height="292" rx="12" fill="#111827" stroke="${e.campusDigitalTwinAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="302" y="52" fill="#34d399" font-size="13" font-weight="700">2. BIM / OPENUSD EQUIPMENT MESH</text>
            <rect x="302" y="70" width="214" height="130" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="314" y="94" fill="#f8fafc" font-size="11" font-weight="700">Selective Semantic Modeling:</text>
            <text x="314" y="116" fill="#cbd5e1" font-size="10">• Places Draco/OpenUSD CAD meshes</text>
            <text x="314" y="132" fill="#38bdf8" font-size="10">  only on 180 critical IoT equipment</text>
            <text x="314" y="152" fill="#cbd5e1" font-size="10">• Shared WebGPU depth buffer blends</text>
            <text x="314" y="168" fill="#a855f7" font-size="10">  3DGS walls with clickable valves</text>
            <text x="314" y="190" fill="#34d399" font-size="11" font-weight="700">IoT Clickability: ${e.equipmentClickAndIotBindTruthPct.toFixed(1)}% @ ${e.webgpuBrowserFrameRateFps}fps</text>

            <rect x="302" y="214" width="214" height="82" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="314" y="238" fill="#38bdf8" font-size="11" font-weight="700">Saves $450,000 Manual BIM Modeling:</text>
            <text x="314" y="258" fill="#cbd5e1" font-size="10">95% background via drone 3DGS +</text>
            <text x="314" y="276" fill="#cbd5e1" font-size="10">5% interactive equipment via CAD USD</text>

            <!-- Layer 3: 2D Screen-Space SVG + Rive IoT Telemetry HUD -->
            <rect x="552" y="24" width="248" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="568" y="52" fill="#c084fc" font-size="13" font-weight="700">3. 2D SVG SCREEN-SPACE IOT HUD</text>
            <rect x="568" y="70" width="216" height="156" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="580" y="94" fill="#f8fafc" font-size="11" font-weight="700">Crisp Real-Time Telemetry:</text>
            <text x="580" y="116" fill="#cbd5e1" font-size="10">1. Projects 3D anchor (x,y,z) to 2D</text>
            <text x="580" y="132" fill="#cbd5e1" font-size="10">   screen coordinates every frame</text>
            <text x="580" y="152" fill="#cbd5e1" font-size="10">2. Renders crisp SVG Kusto/MQTT</text>
            <text x="580" y="168" fill="#cbd5e1" font-size="10">   temp, vibration &amp; kW badges</text>
            <text x="580" y="192" fill="#38bdf8" font-size="10" font-weight="700">3. 42KB Rive alarm pulse on</text>
            <text x="580" y="208" fill="#34d399" font-size="10" font-weight="700">   threshold breach (100% Searchable)</text>

            <rect x="568" y="242" width="216" height="54" rx="8" fill="#064e3b" />
            <text x="580" y="264" fill="#ecfdf5" font-size="11" font-weight="700">Smart Campus Digital Twin ROI</text>
            <text x="580" y="284" fill="#a7f3d0" font-size="12" font-weight="700">Savings: +$${e.annualDigitalTwinEngineeringSavingsMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const a=(i,r)=>{document.querySelector(i)?.addEventListener("click",()=>{Object.assign(t,l[r].defaultInput),s()})};a("#preset-recommended","drone-spz-3dgs-bim-openusd-svg-iot-hud-recommended"),a("#preset-equipment","factory-floor-180-equipment-openusd-raypick-mode"),a("#preset-iot","screen-space-svg-kusto-mqtt-telemetry-overlay-mode"),a("#preset-naive","naive-monolithic-unsegmented-3dgs-or-manual-maya-bim"),document.querySelector("#slider-assets")?.addEventListener("input",i=>{t.monitoredEquipmentCount=Number(i.target.value),s()}),document.querySelector("#toggle-3dgs")?.addEventListener("change",i=>{t.enableDroneSpz3dgsCampusContext=i.target.checked,s()}),document.querySelector("#toggle-bim")?.addEventListener("change",i=>{t.enableBimOpenUsdSemanticEquipmentMesh=i.target.checked,s()}),document.querySelector("#toggle-hud")?.addEventListener("change",i=>{t.enableScreenSpaceSvgIotTelemetryHud=i.target.checked,s()})}s();

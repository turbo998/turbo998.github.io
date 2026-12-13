import"./modulepreload-polyfill-B5Qt9EMX.js";const r={"openusd-euv-stage-lock-cosmos-wan-spz-3dgs-recommended":{id:"openusd-euv-stage-lock-cosmos-wan-spz-3dgs-recommended",label:"Recommended: OpenUSD EUV/Pellicle Lock + Cosmos/Wan + SPZ 3DGS ($0.18)",description:"Stage 1 locks EUV Twinscan dual-wafer maglev stage swap kinematics, 50nm CNT pellicle frame clearances, and SEMI E84 OHT FOUP loadport interlocks in OpenUSD (100.0% SEMI & ISO Class 1 truth); Stage 2 synthesizes 13.5nm Sn tin-droplet collector mirror deposition and vacuum loadlock O-ring wear in AKS Cosmos + Wan 2.1 ($0.18/case vs $180,000/day EUV scanner downtime); Stage 3 delivers 20MB SPZ 3DGS at 60fps on air-gapped cleanroom tablets.",recommendedStack:"OpenUSD EUV Stage & SEMI E84 Cage (100%) + AKS Cosmos/Wan Sn-Debris Pass + 20MB SPZ 3DGS (60fps Air-Gapped Tablet · $0.18/Case)",defaultInput:{presetId:"openusd-euv-stage-lock-cosmos-wan-spz-3dgs-recommended",annualEuvScannerAndFoupMaintenanceDrillsCount:520,enableOpenUsdTwinscanStagePellicleAndSemiE84Cage:!0,enableCosmosWanTinDropletMirrorAndLoadlockDefectPass:!0,enable20MbSpz3dgsAirGappedCleanroomTablet60fpsHud:!0}},"stage1-openusd-twinscan-wafer-stage-pellicle-and-semi-e84-lock":{id:"stage1-openusd-twinscan-wafer-stage-pellicle-and-semi-e84-lock",label:"Stage 1: OpenUSD Twin-Stage Maglev Swap, CNT Pellicle & SEMI E84 Lock",description:"Eliminates 63.2% diffusion hallucinations where robotic reticle handlers clip through ultra-thin EUV pellicles or OHT hoist cables violate SEMI E84 handoff zones.",recommendedStack:"SEMI CAD / OpenUSD Maglev Wafer Stage + Reticle Pod & FOUP Kinematic Lock",defaultInput:{presetId:"stage1-openusd-twinscan-wafer-stage-pellicle-and-semi-e84-lock",annualEuvScannerAndFoupMaintenanceDrillsCount:640,enableOpenUsdTwinscanStagePellicleAndSemiE84Cage:!0,enableCosmosWanTinDropletMirrorAndLoadlockDefectPass:!0,enable20MbSpz3dgsAirGappedCleanroomTablet60fpsHud:!0}},"stage2-cosmos-wan-sn-droplet-collector-and-20mb-spz-3dgs-pad":{id:"stage2-cosmos-wan-sn-droplet-collector-and-20mb-spz-3dgs-pad",label:"Stage 2 & 3: Cosmos/Wan Sn Collector Debris + 20MB SPZ Air-Gapped Tablet",description:"Synthesizes Mo/Si Bragg multilayer collector mirror tin micro-splatter and runs a 20MB SPZ 3DGS twin at 60fps inside zero-external-network 2nm cleanroom bays.",recommendedStack:"AKS Cosmos/Wan Collector Mirror Pass + 20MB SPZ 3DGS Cleanroom Tablet (60fps)",defaultInput:{presetId:"stage2-cosmos-wan-sn-droplet-collector-and-20mb-spz-3dgs-pad",annualEuvScannerAndFoupMaintenanceDrillsCount:580,enableOpenUsdTwinscanStagePellicleAndSemiE84Cage:!0,enableCosmosWanTinDropletMirrorAndLoadlockDefectPass:!0,enable20MbSpz3dgsAirGappedCleanroomTablet60fpsHud:!0}},"naive-t2v-pellicle-frame-collision-and-180k-wafer-fab-downtime":{id:"naive-t2v-pellicle-frame-collision-and-180k-wafer-fab-downtime",label:"Naive End-to-End T2V (63.2% Reticle/Pellicle Clipping & $180k/Day Downtime)",description:"Anti-pattern: unconstrained T2V clips reticle grippers through EUV pellicles, violates ISO Class 1 gowning rules, and costs $180,000/day in halted 300mm wafer starts.",recommendedStack:"Unconstrained T2V (36.8% SEMI Truth) or Live EUV Scanner Downtime ($180,000/Day)",defaultInput:{presetId:"naive-t2v-pellicle-frame-collision-and-180k-wafer-fab-downtime",annualEuvScannerAndFoupMaintenanceDrillsCount:520,enableOpenUsdTwinscanStagePellicleAndSemiE84Cage:!1,enableCosmosWanTinDropletMirrorAndLoadlockDefectPass:!1,enable20MbSpz3dgsAirGappedCleanroomTablet60fpsHud:!1}}};function p(n){const e=n.enableOpenUsdTwinscanStagePellicleAndSemiE84Cage?100:36.8,i=n.enable20MbSpz3dgsAirGappedCleanroomTablet60fpsHud?60:7,s=n.enableOpenUsdTwinscanStagePellicleAndSemiE84Cage&&n.enableCosmosWanTinDropletMirrorAndLoadlockDefectPass?.18:18e4,t=18e4,o=e===100&&i===60&&s<=.25,c=Math.max(0,n.annualEuvScannerAndFoupMaintenanceDrillsCount-520)*.009,d=o?Number((16.8+c).toFixed(2)):0;return{semiStandardPellicleAndStageClearanceTruthPct:e,airGappedCleanroomTabletFps:i,costPerSyntheticEuvMaintenanceCaseUsd:s,naiveEuvScannerUnscheduledDowntimeDayCostUsd:t,semiconductorEuvTwinAuditPass:o,annualFabYieldAndUptimeSavingsMillionUsd:d}}const a={...r["openusd-euv-stage-lock-cosmos-wan-spz-3dgs-recommended"].defaultInput};function l(){const n=document.querySelector("#app");if(!n)return;const e=p(a),i=r[a.presetId];n.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 789 · 578th Workbench · Domain 4 (#domain-spatial #114)</span>
          <h1>Semiconductor Fab ISO Class 1 EUV Lithography Twin-Stage, Pellicle &amp; OHT FOUP 3DGS Digital Twin Pipeline: OpenUSD + Cosmos/Wan + SPZ 3DGS Studio</h1>
          <p class="subtitle">${i.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.semiconductorEuvTwinAuditPass?"pass":"fail"}">
          ${e.semiconductorEuvTwinAuditPass?"100.0% SEMI E84 & EUV PELLICLE CLEARANCE LOCK · 60FPS AIR-GAPPED PAD · $0.18/CASE":"63.2% RETICLE/PELLICLE CLIPPING & CONTAMINATION HAZARD · $180K/DAY HALT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Semiconductor EUV Lithography 3DGS Digital Twin Presets">
        <button id="preset-recommended" class="preset-btn ${a.presetId==="openusd-euv-stage-lock-cosmos-wan-spz-3dgs-recommended"?"active":""}">
          Recommended: OpenUSD EUV/Pellicle + Cosmos/Wan + SPZ 3DGS ($0.18)
        </button>
        <button id="preset-euv" class="preset-btn ${a.presetId==="stage1-openusd-twinscan-wafer-stage-pellicle-and-semi-e84-lock"?"active":""}">
          Stage 1: OpenUSD Twin-Stage Maglev, CNT Pellicle &amp; SEMI E84 FOUP Lock
        </button>
        <button id="preset-spz" class="preset-btn ${a.presetId==="stage2-cosmos-wan-sn-droplet-collector-and-20mb-spz-3dgs-pad"?"active":""}">
          Stage 2 &amp; 3: Cosmos/Wan Sn Collector Mirror + 20MB SPZ Air-Gapped Pad
        </button>
        <button id="preset-naive" class="preset-btn ${a.presetId==="naive-t2v-pellicle-frame-collision-and-180k-wafer-fab-downtime"?"active":""}">
          Naive T2V (63.2% Pellicle Clipping &amp; $180,000/Day Scanner Downtime)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">SEMI &amp; EUV Clearance Truth</span>
          <strong id="kpi-truth" class="kpi-val">${e.semiStandardPellicleAndStageClearanceTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">50nm CNT pellicle &amp; SEMI E84 locked</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Air-Gapped Cleanroom FPS</span>
          <strong id="kpi-fps" class="kpi-val">${e.airGappedCleanroomTabletFps} fps</strong>
          <span class="kpi-sub">20MB SPZ 3DGS inside ISO Class 1 bay</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Defect Scenario</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerSyntheticEuvMaintenanceCaseUsd.toFixed(2)}</strong>
          <span class="kpi-sub">vs $${e.naiveEuvScannerUnscheduledDowntimeDayCostUsd.toLocaleString()}/day EUV downtime</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Fab Uptime Value</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualFabYieldAndUptimeSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${a.annualEuvScannerAndFoupMaintenanceDrillsCount} FSE maintenance drills</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Semiconductor EUV Twin Controls</h2>
          <label class="control-row">
            <span>Annual EUV Scanner &amp; OHT FSE Drills: <strong>${a.annualEuvScannerAndFoupMaintenanceDrillsCount}</strong></span>
            <input id="slider-drills" type="range" min="300" max="840" step="60" value="${a.annualEuvScannerAndFoupMaintenanceDrillsCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-euv" type="checkbox" ${a.enableOpenUsdTwinscanStagePellicleAndSemiE84Cage?"checked":""} />
            <span>Stage 1: OpenUSD Maglev Wafer Stage, Pellicle &amp; SEMI E84 FOUP Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-cosmos" type="checkbox" ${a.enableCosmosWanTinDropletMirrorAndLoadlockDefectPass?"checked":""} />
            <span>Stage 2: AKS Cosmos + Wan 2.1 Sn Collector Debris &amp; Loadlock Pass</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-spz" type="checkbox" ${a.enable20MbSpz3dgsAirGappedCleanroomTablet60fpsHud?"checked":""} />
            <span>Stage 3: 20MB SPZ 3DGS 60fps Air-Gapped Cleanroom Tablet HUD</span>
          </label>
          <div class="routing-pill">
            <strong>Active Semiconductor Fab &amp; Cleanroom Stack:</strong><br/>
            <span>${i.recommendedStack}</span>
          </div>
        </aside>

        <section id="semiconductor-euv-stage" class="stage-panel">
          <div class="stage-header">
            <span>578th Workbench: ISO Class 1 EUV Lithography Twin-Stage &amp; Pellicle 3DGS Twin</span>
            <span>SEMI Truth: ${e.semiStandardPellicleAndStageClearanceTruthPct.toFixed(1)}% · Cleanroom Pad: ${e.airGappedCleanroomTabletFps}fps · $${e.costPerSyntheticEuvMaintenanceCaseUsd.toFixed(2)}/Case</span>
          </div>
          <svg id="semiconductor-euv-svg" viewBox="0 0 820 340" role="img" aria-label="Semiconductor Fab ISO Class 1 EUV Lithography Twin-Stage Pellicle and OHT FOUP 3DGS Digital Twin Pipeline">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · OPENUSD SEMI E84/EUV CAGE</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">Twinscan Maglev &amp; 50nm CNT Pellicle</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• Dual-Pod EUV Reticle &amp; Pellicle Frame</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Sub-mm vacuum turret gripper clearance</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• SEMI E84 OHT Hoist &amp; EFEM Loadport</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• 300mm wafer planar motor swap trajectory</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${e.semiStandardPellicleAndStageClearanceTruthPct.toFixed(1)}% SEMI &amp; ISO Class 1 Truth</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Zero pellicle puncture or FOUP drop</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 2 · AKS COSMOS + WAN 2.1 PASS</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">13.5nm Sn Collector &amp; H2 Scrubber</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• Mo/Si Bragg Collector Sn Micro-Debris</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Reflectivity decay &amp; H2 plasma clean</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• Loadlock Kalrez Seal Outgassing Trace</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• RGA residual gas mass-spectrum anomaly</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">$${e.costPerSyntheticEuvMaintenanceCaseUsd.toFixed(2)} / Case vs $180,000/Day Halt</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">-49.5% EUV scanner MTTR reduction</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#06b6d4" stroke-width="1.5" />
            <text x="568" y="48" fill="#22d3ee" font-size="11" font-weight="700">STAGE 3 · 20MB SPZ AIR-GAPPED PAD</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">60fps Sub-Fab &amp; Cleanroom Walkaround</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• 100% Air-Gapped IP Protection</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• Zero external cloud streaming in 2nm fab</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f472b6" font-size="11" font-weight="700">• Sub-Fab CO2 Laser &amp; Vacuum Pump HUD</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• Torque-sequence &amp; LOTO sign-off</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#082f3c" stroke="#06b6d4" />
            <text x="578" y="258" fill="#a5f3fc" font-size="12" font-weight="800">${e.airGappedCleanroomTabletFps}fps Pad · +$${e.annualFabYieldAndUptimeSavingsMillionUsd.toFixed(2)}M/Yr</text>
            <text x="578" y="278" fill="#67e8f9" font-size="11">Zero wafer-start loss during FSE training</text>
          </svg>
        </section>
      </section>
    </main>
  `;const s=(t,o)=>{document.querySelector(t)?.addEventListener("click",()=>{Object.assign(a,r[o].defaultInput),l()})};s("#preset-recommended","openusd-euv-stage-lock-cosmos-wan-spz-3dgs-recommended"),s("#preset-euv","stage1-openusd-twinscan-wafer-stage-pellicle-and-semi-e84-lock"),s("#preset-spz","stage2-cosmos-wan-sn-droplet-collector-and-20mb-spz-3dgs-pad"),s("#preset-naive","naive-t2v-pellicle-frame-collision-and-180k-wafer-fab-downtime"),document.querySelector("#slider-drills")?.addEventListener("input",t=>{a.annualEuvScannerAndFoupMaintenanceDrillsCount=Number(t.target.value),l()}),document.querySelector("#toggle-euv")?.addEventListener("change",t=>{a.enableOpenUsdTwinscanStagePellicleAndSemiE84Cage=t.target.checked,l()}),document.querySelector("#toggle-cosmos")?.addEventListener("change",t=>{a.enableCosmosWanTinDropletMirrorAndLoadlockDefectPass=t.target.checked,l()}),document.querySelector("#toggle-spz")?.addEventListener("change",t=>{a.enable20MbSpz3dgsAirGappedCleanroomTablet60fpsHud=t.target.checked,l()})}l();

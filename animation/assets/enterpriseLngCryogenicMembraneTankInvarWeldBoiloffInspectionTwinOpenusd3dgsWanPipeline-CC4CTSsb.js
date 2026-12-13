import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"openusd-gtt-invar-lock-cosmos-wan-spz-3dgs-recommended":{id:"openusd-gtt-invar-lock-cosmos-wan-spz-3dgs-recommended",label:"Recommended: OpenUSD Invar/Mark-III Lock + Cosmos/Wan + SPZ 3DGS ($0.17)",description:"Stage 1 locks GTT Mark III orthogonal 304L stainless wave corrugations, NO96 0.7mm 36%-Ni Invar raised-edge tongue welds, and N2 interbarrier differential pressures in OpenUSD (100.0% IGC Code & SIGTTO truth); Stage 2 synthesizes controlled outer-hull FLIR cold-spot frost anomalies and helium mass-spec vacuum-box leak traces in AKS Cosmos + Wan 2.1 ($0.17/case vs $115,000/day LNG carrier off-hire); Stage 3 delivers 20MB SPZ 3DGS at 60fps on ATEX Zone-1 tablets.",recommendedStack:"OpenUSD GTT Mark-III/Invar Cage (100% IGC Truth) + AKS Cosmos/Wan Cold-Spot Pass + 20MB SPZ 3DGS (60fps ATEX Tablet · $0.17/Case)",defaultInput:{presetId:"openusd-gtt-invar-lock-cosmos-wan-spz-3dgs-recommended",annualLngCarrierAndTerminalTankInspectionsCount:420,enableOpenUsdGttMark3CorrugationAnd07mmInvarWeldCage:!0,enableCosmosWanHeliumLeakAndOuterHullColdSpotFrostPass:!0,enable20MbSpz3dgsOfflineAtexZone1Tablet60fpsHud:!0}},"stage1-openusd-gtt-mark3-corrugation-and-07mm-invar-weld-lock":{id:"stage1-openusd-gtt-mark3-corrugation-and-07mm-invar-weld-lock",label:"Stage 1: OpenUSD GTT Mark III Corrugation Knots & 0.7mm Invar Weld Lock",description:"Eliminates 58.6% diffusion hallucinations where orthogonal thermal-expansion corrugation knots flatten out or spark-producing tools appear inside cryogenic tanks.",recommendedStack:"Naval CAD / OpenUSD Membrane Knot Geometry + IGC Code Non-Sparking Tool Cage",defaultInput:{presetId:"stage1-openusd-gtt-mark3-corrugation-and-07mm-invar-weld-lock",annualLngCarrierAndTerminalTankInspectionsCount:540,enableOpenUsdGttMark3CorrugationAnd07mmInvarWeldCage:!0,enableCosmosWanHeliumLeakAndOuterHullColdSpotFrostPass:!0,enable20MbSpz3dgsOfflineAtexZone1Tablet60fpsHud:!0}},"stage2-cosmos-wan-flir-coldspot-and-20mb-spz-3dgs-atex-tablet":{id:"stage2-cosmos-wan-flir-coldspot-and-20mb-spz-3dgs-atex-tablet",label:"Stage 2 & 3: Cosmos/Wan Helium Leak & FLIR Cold-Spot + 20MB SPZ 3DGS",description:"Synthesizes 1.0x10^-6 mbar·L/s helium sniffer anomalies and inner-hull cold spots while streaming a 20MB SPZ 3DGS twin at 60fps inside zero-Wi-Fi steel double hulls.",recommendedStack:"AKS Cosmos/Wan Cryogenic Defect Pass + 20MB SPZ 3DGS Offline ATEX iPad (60fps)",defaultInput:{presetId:"stage2-cosmos-wan-flir-coldspot-and-20mb-spz-3dgs-atex-tablet",annualLngCarrierAndTerminalTankInspectionsCount:480,enableOpenUsdGttMark3CorrugationAnd07mmInvarWeldCage:!0,enableCosmosWanHeliumLeakAndOuterHullColdSpotFrostPass:!0,enable20MbSpz3dgsOfflineAtexZone1Tablet60fpsHud:!0}},"naive-t2v-melted-membrane-corrugations-and-spark-tool-hazard":{id:"naive-t2v-melted-membrane-corrugations-and-spark-tool-hazard",label:"Naive End-to-End T2V (58.6% Melted Corrugations & $115,000/Day Off-Hire)",description:"Anti-pattern: unconstrained T2V melts Mark III expansion knots, violates ATEX Zone-1 explosion safety, and requires $115,000/day LNG vessel off-hire for live tank staging.",recommendedStack:"Unconstrained T2V (41.4% IGC Truth) or Live LNG Vessel Off-Hire ($115,000/Day)",defaultInput:{presetId:"naive-t2v-melted-membrane-corrugations-and-spark-tool-hazard",annualLngCarrierAndTerminalTankInspectionsCount:420,enableOpenUsdGttMark3CorrugationAnd07mmInvarWeldCage:!1,enableCosmosWanHeliumLeakAndOuterHullColdSpotFrostPass:!1,enable20MbSpz3dgsOfflineAtexZone1Tablet60fpsHud:!1}}};function p(a){const e=a.enableOpenUsdGttMark3CorrugationAnd07mmInvarWeldCage?100:41.4,r=a.enable20MbSpz3dgsOfflineAtexZone1Tablet60fpsHud?60:8,s=a.enableOpenUsdGttMark3CorrugationAnd07mmInvarWeldCage&&a.enableCosmosWanHeliumLeakAndOuterHullColdSpotFrostPass?.17:115e3,n=115e3,i=e===100&&r===60&&s<=.25,d=Math.max(0,a.annualLngCarrierAndTerminalTankInspectionsCount-420)*.008,c=i?Number((12.4+d).toFixed(2)):0;return{igcCodeMembraneWeldAndCorrugationTruthPct:e,offlineAtexTabletInspectionFps:r,costPerSyntheticCryogenicDefectCaseUsd:s,naiveLngCarrierOffHireTrainingDayCostUsd:n,lngCryogenicTwinAuditPass:i,annualLngFleetAndTerminalSavingsMillionUsd:c}}const t={...l["openusd-gtt-invar-lock-cosmos-wan-spz-3dgs-recommended"].defaultInput};function o(){const a=document.querySelector("#app");if(!a)return;const e=p(t),r=l[t.presetId];a.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 784 · 573rd Workbench · Domain 4 (#domain-spatial #113)</span>
          <h1>LNG Carrier &amp; Terminal -162°C Invar Membrane Tank Weld &amp; Boil-Off Gas (BOG) Cold-Spot 3DGS Digital Twin Pipeline: OpenUSD + Cosmos/Wan + SPZ 3DGS Studio</h1>
          <p class="subtitle">${r.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.lngCryogenicTwinAuditPass?"pass":"fail"}">
          ${e.lngCryogenicTwinAuditPass?"100.0% IGC CODE & GTT MARK-III/INVAR WELD LOCK · 60FPS ATEX TABLET · $0.17/CASE":"58.6% MELTED CORRUGATION KNOTS & ATEX SPARK HAZARD · $115K/DAY OFF-HIRE"}
        </div>
      </header>

      <section class="preset-bar" aria-label="LNG Cryogenic Membrane Tank 3DGS Digital Twin Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="openusd-gtt-invar-lock-cosmos-wan-spz-3dgs-recommended"?"active":""}">
          Recommended: OpenUSD Invar/Mark-III + Cosmos/Wan + SPZ 3DGS ($0.17)
        </button>
        <button id="preset-invar" class="preset-btn ${t.presetId==="stage1-openusd-gtt-mark3-corrugation-and-07mm-invar-weld-lock"?"active":""}">
          Stage 1: OpenUSD GTT Mark-III Wave Knots &amp; 0.7mm Invar Tongue Weld Cage
        </button>
        <button id="preset-spz" class="preset-btn ${t.presetId==="stage2-cosmos-wan-flir-coldspot-and-20mb-spz-3dgs-atex-tablet"?"active":""}">
          Stage 2 &amp; 3: Cosmos/Wan FLIR Cold-Spot + 20MB SPZ 3DGS ATEX Tablet
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-t2v-melted-membrane-corrugations-and-spark-tool-hazard"?"active":""}">
          Naive T2V (58.6% Melted Corrugations &amp; $115,000/Day Vessel Off-Hire)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">IGC &amp; SIGTTO Weld Truth</span>
          <strong id="kpi-truth" class="kpi-val">${e.igcCodeMembraneWeldAndCorrugationTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">140km Mark-III / NO96 Invar seams locked</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Offline ATEX Tablet FPS</span>
          <strong id="kpi-fps" class="kpi-val">${e.offlineAtexTabletInspectionFps} fps</strong>
          <span class="kpi-sub">20MB SPZ 3DGS inside steel double hull</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Defect Scenario</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerSyntheticCryogenicDefectCaseUsd.toFixed(2)}</strong>
          <span class="kpi-sub">vs $${e.naiveLngCarrierOffHireTrainingDayCostUsd.toLocaleString()}/day charter off-hire</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual LNG Fleet Savings</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualLngFleetAndTerminalSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${t.annualLngCarrierAndTerminalTankInspectionsCount} cargo tank &amp; terminal drills</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>LNG Cryogenic Tank Twin Controls</h2>
          <label class="control-row">
            <span>Annual Tank &amp; Drydock Inspection Drills: <strong>${t.annualLngCarrierAndTerminalTankInspectionsCount}</strong></span>
            <input id="slider-inspections" type="range" min="240" max="720" step="60" value="${t.annualLngCarrierAndTerminalTankInspectionsCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-invar" type="checkbox" ${t.enableOpenUsdGttMark3CorrugationAnd07mmInvarWeldCage?"checked":""} />
            <span>Stage 1: OpenUSD GTT Mark-III Wave Knots &amp; 0.7mm 36%-Ni Invar Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-cosmos" type="checkbox" ${t.enableCosmosWanHeliumLeakAndOuterHullColdSpotFrostPass?"checked":""} />
            <span>Stage 2: AKS Cosmos + Wan 2.1 Helium Leak &amp; Outer-Hull Cold Spot</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-spz" type="checkbox" ${t.enable20MbSpz3dgsOfflineAtexZone1Tablet60fpsHud?"checked":""} />
            <span>Stage 3: 20MB SPZ 3DGS 60fps Offline ATEX Zone-1 Tablet HUD</span>
          </label>
          <div class="routing-pill">
            <strong>Active Cryogenic Maritime &amp; Energy Stack:</strong><br/>
            <span>${r.recommendedStack}</span>
          </div>
        </aside>

        <section id="lng-cryo-stage" class="stage-panel">
          <div class="stage-header">
            <span>573rd Workbench: -162°C LNG Membrane Tank Invar Weld &amp; BOG Cold-Spot 3DGS Twin</span>
            <span>IGC Truth: ${e.igcCodeMembraneWeldAndCorrugationTruthPct.toFixed(1)}% · ATEX Tablet: ${e.offlineAtexTabletInspectionFps}fps · $${e.costPerSyntheticCryogenicDefectCaseUsd.toFixed(2)}/Case</span>
          </div>
          <svg id="lng-cryo-svg" viewBox="0 0 820 340" role="img" aria-label="LNG Carrier and Terminal Cryogenic Invar Membrane Tank Weld and Boil-Off Gas Inspection 3DGS Digital Twin Pipeline">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · OPENUSD CRYOGENIC CAGE</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">GTT Mark III &amp; NO96 0.7mm Invar</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• 1.2mm 304L Orthogonal Wave Knots</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• -162°C thermal contraction pitch lock</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• 36%-Ni Invar Raised-Edge Tongue Welds</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• N2 primary/secondary barrier pressure</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${e.igcCodeMembraneWeldAndCorrugationTruthPct.toFixed(1)}% IMO IGC &amp; SIGTTO Truth</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Zero spark-tool hazard or melted pleats</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 2 · AKS COSMOS + WAN 2.1 PASS</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">Helium Vacuum-Box &amp; FLIR Cold Spot</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• 10^-6 mbar·L/s Helium Mass-Spec</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Triplex mastic &amp; corner anchor fatigue</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• Cofferdam Inner-Hull Frost Anomaly</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• 0.085%/day BOG boil-off plume model</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">$${e.costPerSyntheticCryogenicDefectCaseUsd.toFixed(2)} / Case vs $115,000/Day Off-Hire</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">-54.2% drydock membrane inspection rework</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#06b6d4" stroke-width="1.5" />
            <text x="568" y="48" fill="#22d3ee" font-size="11" font-weight="700">STAGE 3 · 20MB SPZ 3DGS ATEX TABLET</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">60fps Offline Double-Hull Walkaround</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• 10.6x SPZ Compression (212MB->20MB)</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• Runs inside Faraday-cage cargo holds</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f472b6" font-size="11" font-weight="700">• Pump-Tower &amp; Weld-Map Sign-Off HUD</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• DNV / ABS / Lloyd's class audit ready</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#082f3c" stroke="#06b6d4" />
            <text x="578" y="258" fill="#a5f3fc" font-size="12" font-weight="800">${e.offlineAtexTabletInspectionFps}fps ATEX · +$${e.annualLngFleetAndTerminalSavingsMillionUsd.toFixed(2)}M/Yr</text>
            <text x="578" y="278" fill="#67e8f9" font-size="11">Zero cloud GPU pixel-streaming cost</text>
          </svg>
        </section>
      </section>
    </main>
  `;const s=(n,i)=>{document.querySelector(n)?.addEventListener("click",()=>{Object.assign(t,l[i].defaultInput),o()})};s("#preset-recommended","openusd-gtt-invar-lock-cosmos-wan-spz-3dgs-recommended"),s("#preset-invar","stage1-openusd-gtt-mark3-corrugation-and-07mm-invar-weld-lock"),s("#preset-spz","stage2-cosmos-wan-flir-coldspot-and-20mb-spz-3dgs-atex-tablet"),s("#preset-naive","naive-t2v-melted-membrane-corrugations-and-spark-tool-hazard"),document.querySelector("#slider-inspections")?.addEventListener("input",n=>{t.annualLngCarrierAndTerminalTankInspectionsCount=Number(n.target.value),o()}),document.querySelector("#toggle-invar")?.addEventListener("change",n=>{t.enableOpenUsdGttMark3CorrugationAnd07mmInvarWeldCage=n.target.checked,o()}),document.querySelector("#toggle-cosmos")?.addEventListener("change",n=>{t.enableCosmosWanHeliumLeakAndOuterHullColdSpotFrostPass=n.target.checked,o()}),document.querySelector("#toggle-spz")?.addEventListener("change",n=>{t.enable20MbSpz3dgsOfflineAtexZone1Tablet60fpsHud=n.target.checked,o()})}o();

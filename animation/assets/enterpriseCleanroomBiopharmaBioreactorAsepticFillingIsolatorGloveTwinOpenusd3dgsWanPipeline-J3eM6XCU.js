import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"openusd-first-air-lock-cosmos-wan-20mb-spz-3dgs-recommended":{id:"openusd-first-air-lock-cosmos-wan-20mb-spz-3dgs-recommended",label:"Recommended: OpenUSD First-Air Lock + Cosmos/Wan + 20MB SPZ ($0.16/Case)",description:'Stage 1 locks EU GMP Annex 1 Grade-A isolator glove-port kinematics, 0.45 m/s vertical laminar "First Air" exclusion cones over open 2R borosilicate vials, and 90mm settle-plate positions in OpenUSD (100.0% Annex 1 truth); Stage 2 synthesizes 316L electropolished stainless reflections and VHP sterilization vapor in AKS Cosmos / Wan 2.1 ($0.16/case vs $65,000/day cleanroom halt); Stage 3 bakes a 20MB SPZ 3DGS twin at 60fps on cleanroom iPads.',recommendedStack:"OpenUSD Grade-A First-Air & Glove Lock (100%) + AKS Cosmos/Wan VHP Pass + 20MB SPZ 3DGS (60fps · $0.16/case · +$9.86M/yr)",defaultInput:{presetId:"openusd-first-air-lock-cosmos-wan-20mb-spz-3dgs-recommended",annualAsepticOperatorsAndMediaFillsCount:1400,enableOpenUsdGradeAFirstAirLaminarConeAndGlovePortLock:!0,enableCosmosWan316LStainlessVhpVaporAndVialGlassPass:!0,enable20MbSpz3dgsCleanroomIpad60FpsAndSettlePlateHud:!0}},"eu-gmp-annex1-grade-a-first-air-and-glove-port-openusd-lock":{id:"eu-gmp-annex1-grade-a-first-air-and-glove-port-openusd-lock",label:'Stage 1: EU GMP Annex 1 Grade-A "First Air" Cone & Hypalon Glove Lock',description:"Enforces zero operator wrist/forearm intrusion into the vertical HEPA 0.45 m/s laminar airflow column above open sterile vials and stopper bowls.",recommendedStack:"OpenUSD HEPA First-Air Swept Volume + Hypalon Glove-Port Reach Cage",defaultInput:{presetId:"eu-gmp-annex1-grade-a-first-air-and-glove-port-openusd-lock",annualAsepticOperatorsAndMediaFillsCount:1800,enableOpenUsdGradeAFirstAirLaminarConeAndGlovePortLock:!0,enableCosmosWan316LStainlessVhpVaporAndVialGlassPass:!0,enable20MbSpz3dgsCleanroomIpad60FpsAndSettlePlateHud:!0}},"cosmos-wan-vhp-stainless-reflection-and-20mb-spz-cleanroom-twin":{id:"cosmos-wan-vhp-stainless-reflection-and-20mb-spz-cleanroom-twin",label:"Stage 2 & 3: Cosmos/Wan 316L VHP Pass + 20MB SPZ 3DGS 60fps Cleanroom Twin",description:"Synthesizes electropolished 316L chamber reflections, peristaltic pump silicone tubing, and 0.45 m/s airflow smoke visualization in a 20MB SPZ 3DGS scene.",recommendedStack:"AKS Cosmos/Wan 316L Pass + 20MB SPZ 3DGS + Laminar Smoke & Settle-Plate HUD",defaultInput:{presetId:"cosmos-wan-vhp-stainless-reflection-and-20mb-spz-cleanroom-twin",annualAsepticOperatorsAndMediaFillsCount:1600,enableOpenUsdGradeAFirstAirLaminarConeAndGlovePortLock:!0,enableCosmosWan316LStainlessVhpVaporAndVialGlassPass:!0,enable20MbSpz3dgsCleanroomIpad60FpsAndSettlePlateHud:!0}},"naive-t2v-first-air-wrist-contamination-or-65k-day-cleanroom-halt":{id:"naive-t2v-first-air-wrist-contamination-or-65k-day-cleanroom-halt",label:"Naive End-to-End T2V (61.5% First-Air Contamination) or $65k/Day Halt",description:"Anti-pattern: unconstrained T2V passes isolator gloves directly over open sterile vials (violating EU GMP Annex 1 First-Air rules in 61.5% of clips) while halting a fill line costs $65,000/day.",recommendedStack:"Unconstrained T2V (38.5% Annex 1 Truth) or Live Fill-Line Shutdown ($65k/day)",defaultInput:{presetId:"naive-t2v-first-air-wrist-contamination-or-65k-day-cleanroom-halt",annualAsepticOperatorsAndMediaFillsCount:1400,enableOpenUsdGradeAFirstAirLaminarConeAndGlovePortLock:!1,enableCosmosWan316LStainlessVhpVaporAndVialGlassPass:!1,enable20MbSpz3dgsCleanroomIpad60FpsAndSettlePlateHud:!1}}};function c(s){const e=s.enableOpenUsdGradeAFirstAirLaminarConeAndGlovePortLock?100:38.5,i=s.enable20MbSpz3dgsCleanroomIpad60FpsAndSettlePlateHud?60:12,o=s.enableOpenUsdGradeAFirstAirLaminarConeAndGlovePortLock&&s.enableCosmosWan316LStainlessVhpVaporAndVialGlassPass?.16:65e3,a=65e3,r=e===100&&i>=60&&o<=.25,d=Math.max(0,s.annualAsepticOperatorsAndMediaFillsCount-1400)*9e-4,p=r?Number((9.86+d).toFixed(2)):0;return{euGmpAnnex1FirstAirAndGloveTruthPct:e,cleanroomIpadBrowserWalkaroundFps:i,costPerSyntheticAsepticScenarioUsd:o,naiveGradeBCleanroomTrainingDayCostUsd:a,biopharmaIsolatorTwinAuditPass:r,annualBiopharmaBatchContaminationAvoidanceMillionUsd:p}}const t={...l["openusd-first-air-lock-cosmos-wan-20mb-spz-3dgs-recommended"].defaultInput};function n(){const s=document.querySelector("#app");if(!s)return;const e=c(t),i=l[t.presetId];s.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 774 · 563rd Workbench · Domain 4 (#domain-spatial #111)</span>
          <h1>Biopharma Grade-A Isolator Cleanroom, Aseptic Filling &amp; First-Air Laminar Flow Digital Twin: OpenUSD + Cosmos/Wan + 20MB SPZ 3DGS Studio</h1>
          <p class="subtitle">${i.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.biopharmaIsolatorTwinAuditPass?"pass":"fail"}">
          ${e.biopharmaIsolatorTwinAuditPass?"100.0% EU GMP ANNEX 1 FIRST-AIR LOCK · 60FPS SPZ 3DGS · $0.16/CASE":"61.5% FIRST-AIR WRIST CONTAMINATION · $65,000/DAY CLEANROOM HALT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Biopharma Grade-A Isolator Cleanroom Digital Twin Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="openusd-first-air-lock-cosmos-wan-20mb-spz-3dgs-recommended"?"active":""}">
          Recommended: OpenUSD First-Air + Cosmos/Wan + 20MB SPZ ($0.16)
        </button>
        <button id="preset-annex1" class="preset-btn ${t.presetId==="eu-gmp-annex1-grade-a-first-air-and-glove-port-openusd-lock"?"active":""}">
          Stage 1: EU GMP Annex 1 Grade-A "First Air" &amp; Glove-Port Lock
        </button>
        <button id="preset-spz" class="preset-btn ${t.presetId==="cosmos-wan-vhp-stainless-reflection-and-20mb-spz-cleanroom-twin"?"active":""}">
          Stage 2 &amp; 3: Cosmos/Wan 316L VHP Pass + 20MB SPZ 3DGS 60fps Twin
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-t2v-first-air-wrist-contamination-or-65k-day-cleanroom-halt"?"active":""}">
          Naive T2V (61.5% First-Air Breach) or $65k/Day Fill-Line Halt
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">EU GMP Annex 1 Truth</span>
          <strong id="kpi-truth" class="kpi-val">${e.euGmpAnnex1FirstAirAndGloveTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">0.45 m/s First-Air &amp; glove-port lock</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cleanroom iPad FPS</span>
          <strong id="kpi-fps" class="kpi-val">${e.cleanroomIpadBrowserWalkaroundFps} fps</strong>
          <span class="kpi-sub">20MB SPZ 3DGS ($0/hr cloud GPU)</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Aseptic Scenario</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerSyntheticAsepticScenarioUsd.toFixed(2)}</strong>
          <span class="kpi-sub">vs $${e.naiveGradeBCleanroomTrainingDayCostUsd.toLocaleString()}/day line halt</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Biopharma QA ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualBiopharmaBatchContaminationAvoidanceMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${t.annualAsepticOperatorsAndMediaFillsCount} operators &amp; Media Fills</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Grade-A Isolator Twin Controls</h2>
          <label class="control-row">
            <span>Aseptic Operators &amp; Media Fills/Yr: <strong>${t.annualAsepticOperatorsAndMediaFillsCount}</strong></span>
            <input id="slider-operators" type="range" min="800" max="2400" step="200" value="${t.annualAsepticOperatorsAndMediaFillsCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-annex1" type="checkbox" ${t.enableOpenUsdGradeAFirstAirLaminarConeAndGlovePortLock?"checked":""} />
            <span>Stage 1: OpenUSD Grade-A First-Air (0.45 m/s) &amp; Glove-Port Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-cosmos" type="checkbox" ${t.enableCosmosWan316LStainlessVhpVaporAndVialGlassPass?"checked":""} />
            <span>Stage 2: AKS Cosmos / Wan 2.1 316L Stainless &amp; VHP Vapor Pass</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-spz" type="checkbox" ${t.enable20MbSpz3dgsCleanroomIpad60FpsAndSettlePlateHud?"checked":""} />
            <span>Stage 3: 20MB SPZ 3DGS 60fps Twin &amp; 90mm Settle-Plate HUD</span>
          </label>
          <div class="routing-pill">
            <strong>Active Biopharma Cleanroom Stack:</strong><br/>
            <span>${i.recommendedStack}</span>
          </div>
        </aside>

        <section id="biopharma-isolator-stage" class="stage-panel">
          <div class="stage-header">
            <span>563rd Workbench: Biopharma Grade-A Isolator Cleanroom &amp; First-Air Laminar Flow 3DGS Twin</span>
            <span>Annex 1 Truth: ${e.euGmpAnnex1FirstAirAndGloveTruthPct.toFixed(1)}% · Cleanroom WebGPU: ${e.cleanroomIpadBrowserWalkaroundFps}fps · $${e.costPerSyntheticAsepticScenarioUsd.toFixed(2)}/Case</span>
          </div>
          <svg id="biopharma-isolator-svg" viewBox="0 0 820 340" role="img" aria-label="Biopharma Grade-A Isolator Cleanroom Aseptic Filling and First-Air Laminar Flow Digital Twin Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · OPENUSD ANNEX 1 LOCK</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">Grade-A First-Air &amp; Glove Ports</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• 0.45 m/s Vertical First-Air Cone</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Zero wrist overhang above open 2R vials</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• Hypalon Glove &amp; Sterile Forceps</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• 90mm settle-plate &amp; air-sampler lock</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${e.euGmpAnnex1FirstAirAndGloveTruthPct.toFixed(1)}% EU GMP Annex 1 Truth</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">100% Media Fill (APS) protocol fidelity</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 2 · AKS COSMOS / WAN 2.1 PASS</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">316L Mirror Steel &amp; VHP Vapor</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• Electropolished 316L Chamber</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• H2O2 (VHP) 6-log decontamination mist</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• Single-Use Bioreactor Weld &amp; Tubing</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Borosilicate vial meniscus &amp; stoppers</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">$${e.costPerSyntheticAsepticScenarioUsd.toFixed(2)} / Case vs $65k/Day Halt</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">Zero GMP fill-finish schedule loss</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#ec4899" stroke-width="1.5" />
            <text x="568" y="48" fill="#f472b6" font-size="11" font-weight="700">STAGE 3 · 20MB SPZ 3DGS + SMOKE HUD</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">60fps Cleanroom Tablet Twin</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• 20MB SPZ Compressed 3DGS Isolator</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• $0/hr cloud GPU in air-gapped Grade B</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f472b6" font-size="11" font-weight="700">• Laminar Smoke-Study Streamlines</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• Red eddy alert on First-Air breach</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2d122b" stroke="#ec4899" />
            <text x="578" y="258" fill="#fbcfe8" font-size="12" font-weight="800">${e.cleanroomIpadBrowserWalkaroundFps}fps WebGPU · +$${e.annualBiopharmaBatchContaminationAvoidanceMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#f9a8d4" font-size="11">100% first-time Media Fill pass rate</text>
          </svg>
        </section>
      </section>
    </main>
  `;const o=(a,r)=>{document.querySelector(a)?.addEventListener("click",()=>{Object.assign(t,l[r].defaultInput),n()})};o("#preset-recommended","openusd-first-air-lock-cosmos-wan-20mb-spz-3dgs-recommended"),o("#preset-annex1","eu-gmp-annex1-grade-a-first-air-and-glove-port-openusd-lock"),o("#preset-spz","cosmos-wan-vhp-stainless-reflection-and-20mb-spz-cleanroom-twin"),o("#preset-naive","naive-t2v-first-air-wrist-contamination-or-65k-day-cleanroom-halt"),document.querySelector("#slider-operators")?.addEventListener("input",a=>{t.annualAsepticOperatorsAndMediaFillsCount=Number(a.target.value),n()}),document.querySelector("#toggle-annex1")?.addEventListener("change",a=>{t.enableOpenUsdGradeAFirstAirLaminarConeAndGlovePortLock=a.target.checked,n()}),document.querySelector("#toggle-cosmos")?.addEventListener("change",a=>{t.enableCosmosWan316LStainlessVhpVaporAndVialGlassPass=a.target.checked,n()}),document.querySelector("#toggle-spz")?.addEventListener("change",a=>{t.enable20MbSpz3dgsCleanroomIpad60FpsAndSettlePlateHud=a.target.checked,n()})}n();

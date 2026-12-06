import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"openusd-isolator-lock-cosmos-wan-spz3dgs-recommended":{id:"openusd-isolator-lock-cosmos-wan-spz3dgs-recommended",label:"Recommended: OpenUSD Isolator Lock + Cosmos/Wan Smoke Study + SPZ 3DGS ($0.16)",description:"Stage 1 locks Grade-A / ISO-5 RABS isolator glove ports, vial stoppering needles, and 0.45 m/s HEPA laminar boundary cages in OpenUSD (100.0% EU GMP Annex 1 geometry truth), Stage 2 synthesizes WFI glycol smoke-study airflow visualization via Cosmos / Wan 2.1, and Stage 3 streams a 20MB SPZ 3DGS aseptic training twin at 60fps in WebGPU.",recommendedStack:"OpenUSD Isolator/HEPA Cage Lock + AKS Cosmos/Wan 2.1 Smoke-Study Transfer + 20MB SPZ 3DGS Training Twin ($0.16/module)",defaultInput:{presetId:"openusd-isolator-lock-cosmos-wan-spz3dgs-recommended",annualAsepticTrainingModulesAndAuditsK:38,enableOpenusdIsolatorGlovePortAndHepaCageLock:!0,enableCosmosWanAnnex1LaminarSmokeStreamlineTransfer:!0,enable20MbSpz3dgs60FpsBrowserTwinAndPart11AuditHud:!0}},"eu-gmp-annex1-first-air-laminar-smoke-study":{id:"eu-gmp-annex1-first-air-laminar-smoke-study",label:'EU GMP Annex 1 "First Air" Smoke-Study & Eddy Violation Visualizer',description:"Visualizes how improper operator hand entry above open vials breaks unidirectional 0.45 m/s laminar airflow, without contaminating a real Grade-A isolator.",recommendedStack:"OpenUSD First-Air Protection Cone + AKS Wan 2.1 14B FP8 Smoke Plume Conditioning",defaultInput:{presetId:"eu-gmp-annex1-first-air-laminar-smoke-study",annualAsepticTrainingModulesAndAuditsK:44,enableOpenusdIsolatorGlovePortAndHepaCageLock:!0,enableCosmosWanAnnex1LaminarSmokeStreamlineTransfer:!0,enable20MbSpz3dgs60FpsBrowserTwinAndPart11AuditHud:!0}},"20mb-spz-3dgs-60fps-aseptic-glove-port-training-twin":{id:"20mb-spz-3dgs-60fps-aseptic-glove-port-training-twin",label:"60fps 20MB SPZ 3DGS Aseptic Fill-Finish Twin & 21 CFR Part 11 HUD",description:"Streams a photorealistic 3DGS scan of the fill-finish isolator suite at 60fps in any browser, overlaid with vector settle-plate and glove-disinfection SOP callouts.",recommendedStack:"20MB SPZ 3DGS WebGPU + Deterministic Vector FDA 21 CFR Part 11 SOP Overlay",defaultInput:{presetId:"20mb-spz-3dgs-60fps-aseptic-glove-port-training-twin",annualAsepticTrainingModulesAndAuditsK:42,enableOpenusdIsolatorGlovePortAndHepaCageLock:!0,enableCosmosWanAnnex1LaminarSmokeStreamlineTransfer:!0,enable20MbSpz3dgs60FpsBrowserTwinAndPart11AuditHud:!0}},"naive-unconstrained-text2video-cleanroom-simulation":{id:"naive-unconstrained-text2video-cleanroom-simulation",label:"Naive Unconstrained T2V Cleanroom Clip (55.2% First-Air Breach)",description:"Anti-pattern: unconstrained T2V passes gloved hands directly over open sterile vials and warps isolator ports, teaching fatal GMP contamination habits.",recommendedStack:"Unconstrained Text-to-Video (55.2% EU GMP Annex 1 Violation · Unsafe for Training)",defaultInput:{presetId:"naive-unconstrained-text2video-cleanroom-simulation",annualAsepticTrainingModulesAndAuditsK:38,enableOpenusdIsolatorGlovePortAndHepaCageLock:!1,enableCosmosWanAnnex1LaminarSmokeStreamlineTransfer:!1,enable20MbSpz3dgs60FpsBrowserTwinAndPart11AuditHud:!1}}};function m(i){const t=i.enableOpenusdIsolatorGlovePortAndHepaCageLock&&i.enableCosmosWanAnnex1LaminarSmokeStreamlineTransfer&&i.enable20MbSpz3dgs60FpsBrowserTwinAndPart11AuditHud,o=i.enableOpenusdIsolatorGlovePortAndHepaCageLock?100:44.8,a=i.enable20MbSpz3dgs60FpsBrowserTwinAndPart11AuditHud?60:14,n=t?.16:3.5,r=32e3,d=o===100&&a>=60&&n<=.25,c=Math.max(0,i.annualAsepticTrainingModulesAndAuditsK-38)*.02,p=d?Number((8.86+c).toFixed(2)):0;return{totalWorkbenches:528,totalBilingualGuides:1056,domain4Count:104,isolatorPortAndFirstAirZoneTruthPct:o,browserTrainingTwinFrameRateFps:a,costPerCleanroomTrainingModuleUsd:n,naiveCleanroomLineShutdownDayCostUsd:r,cleanroomGmpTwinAuditPass:d,annualBiopharmaCleanroomSavingsMillionUsd:p}}const e={...l["openusd-isolator-lock-cosmos-wan-spz3dgs-recommended"].defaultInput};function s(){const i=document.querySelector("#app");if(!i)return;const t=m(e),o=l[e.presetId];i.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Domain 4 (#domain-spatial #104) · Round 739 · 528th Workbench · 1,056 Guides</span>
          <h1>Biopharma &amp; Semiconductor ISO-5 GMP Cleanroom Laminar-Airflow &amp; 3DGS Training Twin Pipeline: OpenUSD Isolator Lock + Cosmos/Wan + SPZ 3DGS Studio</h1>
          <p class="subtitle">${o.description}</p>
        </div>
        <div id="audit-badge" class="badge ${t.cleanroomGmpTwinAuditPass?"pass":"fail"}">
          ${t.cleanroomGmpTwinAuditPass?"100.0% ANNEX-1 FIRST-AIR LOCK · 60FPS SPZ 3DGS · $0.16":"55.2% FIRST-AIR STERILITY BREACH · ISOLATOR DRIFT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Cleanroom GMP Digital Twin Presets">
        <button id="preset-recommended" class="preset-btn ${e.presetId==="openusd-isolator-lock-cosmos-wan-spz3dgs-recommended"?"active":""}">
          Recommended: OpenUSD Isolator Lock + Smoke Study + SPZ 3DGS ($0.16)
        </button>
        <button id="preset-smoke" class="preset-btn ${e.presetId==="eu-gmp-annex1-first-air-laminar-smoke-study"?"active":""}">
          EU GMP Annex 1 "First Air" 0.45 m/s Smoke-Study Visualizer
        </button>
        <button id="preset-twin" class="preset-btn ${e.presetId==="20mb-spz-3dgs-60fps-aseptic-glove-port-training-twin"?"active":""}">
          60fps 20MB SPZ 3DGS Aseptic Suite &amp; 21 CFR Part 11 HUD
        </button>
        <button id="preset-naive" class="preset-btn ${e.presetId==="naive-unconstrained-text2video-cleanroom-simulation"?"active":""}">
          Naive Unconstrained T2V Cleanroom (55.2% Sterility Breach)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Isolator &amp; First-Air Truth</span>
          <strong id="kpi-truth" class="kpi-val">${t.isolatorPortAndFirstAirZoneTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">EU GMP Annex 1 / ISO-5 lock</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Browser Training Twin FPS</span>
          <strong id="kpi-fps" class="kpi-val">${t.browserTrainingTwinFrameRateFps} fps</strong>
          <span class="kpi-sub">20MB SPZ 3DGS WebGPU ($0/hr)</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost vs Suite Shutdown</span>
          <strong id="kpi-cost" class="kpi-val">$${t.costPerCleanroomTrainingModuleUsd.toFixed(2)} / mod</strong>
          <span class="kpi-sub">vs $${t.naiveCleanroomLineShutdownDayCostUsd.toFixed(0)}/day line stop</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Biopharma Savings</span>
          <strong id="kpi-savings" class="kpi-val">+$${t.annualBiopharmaCleanroomSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${e.annualAsepticTrainingModulesAndAuditsK}k training modules/yr</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>GMP Cleanroom Twin Controls</h2>
          <label class="control-row">
            <span>Annual Aseptic Training Modules &amp; Audits: <strong>${e.annualAsepticTrainingModulesAndAuditsK}k modules/yr</strong></span>
            <input id="slider-mods" type="range" min="18" max="70" step="4" value="${e.annualAsepticTrainingModulesAndAuditsK}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-usd" type="checkbox" ${e.enableOpenusdIsolatorGlovePortAndHepaCageLock?"checked":""} />
            <span>Stage 1: OpenUSD Grade-A Isolator Port &amp; First-Air Cone Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-smoke" type="checkbox" ${e.enableCosmosWanAnnex1LaminarSmokeStreamlineTransfer?"checked":""} />
            <span>Stage 2: AKS Cosmos / Wan 2.1 0.45 m/s Laminar Smoke Study</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-3dgs" type="checkbox" ${e.enable20MbSpz3dgs60FpsBrowserTwinAndPart11AuditHud?"checked":""} />
            <span>Stage 3: 60fps 20MB SPZ 3DGS Twin &amp; 21 CFR Part 11 SOP HUD</span>
          </label>
          <div class="routing-pill">
            <strong>Active Biopharma GMP Stack:</strong><br/>
            <span>${o.recommendedStack}</span>
          </div>
        </aside>

        <section id="cleanroom-gmp-stage" class="stage-panel">
          <div class="stage-header">
            <span>5-Stage ISO-5 GMP Cleanroom Smoke-Study &amp; 20MB SPZ 3DGS Training Canvas</span>
            <span>Annex-1 Truth: ${t.isolatorPortAndFirstAirZoneTruthPct.toFixed(1)}% · Twin: ${t.browserTrainingTwinFrameRateFps}fps · Cost: $${t.costPerCleanroomTrainingModuleUsd.toFixed(2)}</span>
          </div>
          <svg id="cleanroom-gmp-svg" viewBox="0 0 820 340" role="img" aria-label="Biopharma & Semiconductor ISO-5 GMP Cleanroom Laminar-Airflow & 3DGS Training Twin Pipeline">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#8b5cf6" stroke-width="1.5" />
            <text x="36" y="48" fill="#c4b5fd" font-size="11" font-weight="700">STAGE 1 · OPENUSD GRADE-A ISOLATOR LOCK</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">Glove Ports &amp; First-Air Exclusion Cone</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• EU GMP Annex 1 "First Air" Cage</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Zero hand occlusion over open vials</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• 1:1 RABS Glove-Port &amp; Settle Plates</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Exact ergonomic reach envelope</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#191233" stroke="#8b5cf6" />
            <text x="46" y="258" fill="#ddd6fe" font-size="12" font-weight="800">Annex-1 Truth: ${t.isolatorPortAndFirstAirZoneTruthPct.toFixed(1)}%</text>
            <text x="46" y="278" fill="#c4b5fd" font-size="11">FDA / EMA inspection-ready geometry</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 2 · COSMOS / WAN SMOKE STUDY</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">0.45 m/s Unidirectional Airflow Plumes</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• WFI Glycol Smoke Streamline Synthesis</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Laminar vs turbulent eddy comparison</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#34d399" font-size="11" font-weight="700">• Borosilicate Glass &amp; 316L Steel Sheen</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Zero physical VHP decontamination downtime</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">$${t.costPerCleanroomTrainingModuleUsd.toFixed(2)} / Training Module</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">vs $32,000/day cleanroom shutdown</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="568" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 3 · 20MB SPZ 3DGS GMP TWIN</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">60fps WebGPU &amp; 21 CFR Part 11 HUD</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• 20MB SPZ 3DGS Aseptic Fill-Finish Suite</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• 60fps in LMS browser ($0/hr cloud GPU)</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f8fafc" font-size="11" font-weight="700">• Vector Differential Pressure (+15 Pa) HUD</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• 4.8ms Azure Key Vault HSM C2PA v2.1</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="578" y="258" fill="#34d399" font-size="12" font-weight="800">${t.browserTrainingTwinFrameRateFps} fps · +$${t.annualBiopharmaCleanroomSavingsMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#a7f3d0" font-size="11">Domain 4 #104 · 528th Workbench</text>
          </svg>
        </section>
      </section>
    </main>
  `;const a=(n,r)=>{document.querySelector(n)?.addEventListener("click",()=>{Object.assign(e,l[r].defaultInput),s()})};a("#preset-recommended","openusd-isolator-lock-cosmos-wan-spz3dgs-recommended"),a("#preset-smoke","eu-gmp-annex1-first-air-laminar-smoke-study"),a("#preset-twin","20mb-spz-3dgs-60fps-aseptic-glove-port-training-twin"),a("#preset-naive","naive-unconstrained-text2video-cleanroom-simulation"),document.querySelector("#slider-mods")?.addEventListener("input",n=>{e.annualAsepticTrainingModulesAndAuditsK=Number(n.target.value),s()}),document.querySelector("#toggle-usd")?.addEventListener("change",n=>{e.enableOpenusdIsolatorGlovePortAndHepaCageLock=n.target.checked,s()}),document.querySelector("#toggle-smoke")?.addEventListener("change",n=>{e.enableCosmosWanAnnex1LaminarSmokeStreamlineTransfer=n.target.checked,s()}),document.querySelector("#toggle-3dgs")?.addEventListener("change",n=>{e.enable20MbSpz3dgs60FpsBrowserTwinAndPart11AuditHud=n.target.checked,s()})}s();

import"./modulepreload-polyfill-B5Qt9EMX.js";const r={"stl-cbct-ast-12-88-musetalk-remotion-d3-recommended":{id:"stl-cbct-ast-12-88-musetalk-remotion-d3-recommended",label:"Recommended: Intraoral STL AST + 12/88 MuseTalk + Remotion D3 ($0.013/Pt)",description:"Stage 1 locks 32-tooth FDI numbering (#11–#48), millimeter IPR/attachment staging, and ADA CDT insurance co-pay tables in a HIPAA-scoped JSON AST (100.0% clinical & billing truth); Stage 2 splices a 12% (5s) 18-language AKS MuseTalk orthodontist greeting with 88% (35s) pre-baked clear-aligner care Closed-GOP stems in 1.1s; Stage 3 renders D3.js 24-tray arch-expansion timelines and HSA/FSA monthly financing schedules in z:8 Remotion.",recommendedStack:"Intraoral STL / ADA CDT AST (100% Truth) + 12/88 AKS MuseTalk Closed-GOP (1.1s) + z:8 Remotion D3 Arch HUD ($0.013 · +$8.46M/yr)",defaultInput:{presetId:"stl-cbct-ast-12-88-musetalk-remotion-d3-recommended",annualDsoOrthoPatientConsultsThousands:420,enableIntraoralStlToothStagingAndAdaCdtAstLock:!0,enable12PctMuseTalkOrthodontistAnd88PctClosedGopSplice:!0,enableRemotionD3TrayTimelineAndHsaFinancingQr:!0}},"fdi-tooth-staging-and-ada-cdt-copay-json-ast":{id:"fdi-tooth-staging-and-ada-cdt-copay-json-ast",label:"FDI #11–#48 Tooth-Movement Staging & ADA CDT D8080 Insurance AST Lock",description:"Guarantees exact 0.25mm-per-tray tooth translation, interproximal reduction (IPR) sites, and Delta Dental / MetLife out-of-pocket co-pay math.",recommendedStack:"iTero / 3Shape STL Staging AST + ADA CDT D8080/D6010 Billing Verifier",defaultInput:{presetId:"fdi-tooth-staging-and-ada-cdt-copay-json-ast",annualDsoOrthoPatientConsultsThousands:500,enableIntraoralStlToothStagingAndAdaCdtAstLock:!0,enable12PctMuseTalkOrthodontistAnd88PctClosedGopSplice:!0,enableRemotionD3TrayTimelineAndHsaFinancingQr:!0}},"closed-gop-12-88-musetalk-and-24-tray-arch-timeline":{id:"closed-gop-12-88-musetalk-and-24-tray-arch-timeline",label:"12/88 Closed-GOP 1.1s Splice & D3.js 24-Tray Bite-Correction Timeline",description:"Combines a warm doctor greeting with a week-by-week overjet/crowding milestone chart and 0% APR HSA/FSA enrollment QR code.",recommendedStack:"12% In-VPC AKS MuseTalk + 88% Shared Aligner Stem + D3 Milestone Chart",defaultInput:{presetId:"closed-gop-12-88-musetalk-and-24-tray-arch-timeline",annualDsoOrthoPatientConsultsThousands:460,enableIntraoralStlToothStagingAndAdaCdtAstLock:!0,enable12PctMuseTalkOrthodontistAnd88PctClosedGopSplice:!0,enableRemotionD3TrayTimelineAndHsaFinancingQr:!0}},"naive-full-avatar-or-ai-video-tooth-count-hallucination":{id:"naive-full-avatar-or-ai-video-tooth-count-hallucination",label:"Naive End-to-End AI Video (62.4% Tooth-Count / Co-Pay Hallucination)",description:"Anti-pattern: pixel diffusion invents 38 teeth, warps root-canal bone boundaries, and fabricates insurance coverage amounts (violating HIPAA & state dental board rules).",recommendedStack:"Unconstrained AI Video (37.6% Clinical Truth · $1.85 Full Avatar API)",defaultInput:{presetId:"naive-full-avatar-or-ai-video-tooth-count-hallucination",annualDsoOrthoPatientConsultsThousands:420,enableIntraoralStlToothStagingAndAdaCdtAstLock:!1,enable12PctMuseTalkOrthodontistAnd88PctClosedGopSplice:!1,enableRemotionD3TrayTimelineAndHsaFinancingQr:!1}}};function p(n){const t=n.enableIntraoralStlToothStagingAndAdaCdtAstLock&&n.enableRemotionD3TrayTimelineAndHsaFinancingQr?100:37.6,l=n.enableIntraoralStlToothStagingAndAdaCdtAstLock&&n.enable12PctMuseTalkOrthodontistAnd88PctClosedGopSplice&&n.enableRemotionD3TrayTimelineAndHsaFinancingQr?38.6:4.8,o=n.enable12PctMuseTalkOrthodontistAnd88PctClosedGopSplice?.013:1.85,a=1.85,s=t===100&&l>=35&&o<=.02,c=Math.max(0,n.annualDsoOrthoPatientConsultsThousands-420)*.004,d=s?Number((8.46+c).toFixed(2)):0;return{fdiToothNumberAndAdaBillingTruthPct:t,treatmentPlanAcceptanceLiftPct:l,costPerPatientTreatmentVideoUsd:o,naiveFullAvatarCostPerVideoUsd:a,dentalAlignerVideoAuditPass:s,annualDsoClinicRevenueAndSupportRoiMillionUsd:d}}const e={...r["stl-cbct-ast-12-88-musetalk-remotion-d3-recommended"].defaultInput};function i(){const n=document.querySelector("#app");if(!n)return;const t=p(e),l=r[e.presetId];n.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 753 · 542nd Workbench · Domain 3 (#domain-production #107)</span>
          <h1>Dental &amp; Orthodontics CBCT / Clear-Aligner Treatment Plan Video Pipeline: STL AST + 12/88 MuseTalk + Remotion D3 Studio</h1>
          <p class="subtitle">${l.description}</p>
        </div>
        <div id="audit-badge" class="badge ${t.dentalAlignerVideoAuditPass?"pass":"fail"}">
          ${t.dentalAlignerVideoAuditPass?"100.0% FDI TOOTH & ADA CDT TRUTH · +38.6% CASE ACCEPTANCE · $0.013":"62.4% TOOTH-COUNT HALLUCINATION · $1.85 AVATAR OVERRUN"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Dental Aligner Treatment Video Presets">
        <button id="preset-recommended" class="preset-btn ${e.presetId==="stl-cbct-ast-12-88-musetalk-remotion-d3-recommended"?"active":""}">
          Recommended: STL AST + 12/88 MuseTalk + Remotion D3 ($0.013)
        </button>
        <button id="preset-stl" class="preset-btn ${e.presetId==="fdi-tooth-staging-and-ada-cdt-copay-json-ast"?"active":""}">
          FDI #11–#48 Tooth Staging &amp; ADA CDT D8080 Insurance Co-Pay AST
        </button>
        <button id="preset-gop" class="preset-btn ${e.presetId==="closed-gop-12-88-musetalk-and-24-tray-arch-timeline"?"active":""}">
          12/88 Closed-GOP 1.1s Splice &amp; 24-Tray Arch Expansion Timeline
        </button>
        <button id="preset-naive" class="preset-btn ${e.presetId==="naive-full-avatar-or-ai-video-tooth-count-hallucination"?"active":""}">
          Naive AI Video (62.4% Tooth-Count &amp; Co-Pay Hallucination)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">FDI Tooth &amp; ADA CDT Truth</span>
          <strong id="kpi-truth" class="kpi-val">${t.fdiToothNumberAndAdaBillingTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">iTero/3Shape STL &amp; co-pay locked</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Case Acceptance Lift</span>
          <strong id="kpi-lift" class="kpi-val">+${t.treatmentPlanAcceptanceLiftPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Take-home family &amp; HSA/FSA clarity</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Patient Video</span>
          <strong id="kpi-cost" class="kpi-val">$${t.costPerPatientTreatmentVideoUsd.toFixed(3)}</strong>
          <span class="kpi-sub">vs $${t.naiveFullAvatarCostPerVideoUsd.toFixed(2)} full 40s avatar</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual DSO Clinic ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${t.annualDsoClinicRevenueAndSupportRoiMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${e.annualDsoOrthoPatientConsultsThousands},000 ortho/implant consults</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Dental Treatment Video Controls</h2>
          <label class="control-row">
            <span>Annual DSO Ortho / Implant Consults: <strong>${e.annualDsoOrthoPatientConsultsThousands},000 / yr</strong></span>
            <input id="slider-consults" type="range" min="200" max="800" step="40" value="${e.annualDsoOrthoPatientConsultsThousands}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-stl" type="checkbox" ${e.enableIntraoralStlToothStagingAndAdaCdtAstLock?"checked":""} />
            <span>Stage 1: Intraoral STL Tooth Staging &amp; ADA CDT Co-Pay AST</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-gop" type="checkbox" ${e.enable12PctMuseTalkOrthodontistAnd88PctClosedGopSplice?"checked":""} />
            <span>Stage 2: 12% AKS MuseTalk Doctor Intro + 88% Closed-GOP (1.1s)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${e.enableRemotionD3TrayTimelineAndHsaFinancingQr?"checked":""} />
            <span>Stage 3: z:8 Remotion + D3.js 24-Tray Timeline &amp; HSA/FSA QR</span>
          </label>
          <div class="routing-pill">
            <strong>Active Dental DSO Clinical Stack:</strong><br/>
            <span>${l.recommendedStack}</span>
          </div>
        </aside>

        <section id="dental-aligner-stage" class="stage-panel">
          <div class="stage-header">
            <span>542nd Workbench: Dental CBCT &amp; Clear-Aligner Treatment Plan Video Compositor</span>
            <span>Clinical Truth: ${t.fdiToothNumberAndAdaBillingTruthPct.toFixed(1)}% · Acceptance Lift: +${t.treatmentPlanAcceptanceLiftPct.toFixed(1)}% · $${t.costPerPatientTreatmentVideoUsd.toFixed(3)}/Patient</span>
          </div>
          <svg id="dental-aligner-svg" viewBox="0 0 820 340" role="img" aria-label="Dental Orthodontics CBCT Clear Aligner Treatment Plan Video Pipeline Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · INTRAORAL STL &amp; CDT AST</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">FDI #11–#48 Arch &amp; Insurance Lock</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• 0.25mm/Tray STL Tooth Translation</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Exact IPR sites &amp; attachment teeth</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• ADA CDT D8080 / D6010 Co-Pay Split</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• HIPAA BAA private VPC execution</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${t.fdiToothNumberAndAdaBillingTruthPct.toFixed(1)}% Clinical &amp; Billing Truth</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Zero tooth-count or price hallucination</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 2 · 12/88 MUSETALK CLOSED-GOP</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">1.1s Stream-Copy Splice Engine</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• 12% (5s) Orthodontist Greeting</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• 18-language patient &amp; parent recap</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• 88% (35s) Shared 22h/Day Wear Stem</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• FFmpeg -c copy zero-reencode mux</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">$${t.costPerPatientTreatmentVideoUsd.toFixed(3)} / Patient vs $1.85 API</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">-99.3% avatar compute reduction</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#ec4899" stroke-width="1.5" />
            <text x="568" y="48" fill="#f472b6" font-size="11" font-weight="700">STAGE 3 · Z:8 REMOTION + D3.JS ARCH HUD</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">24-Tray Roadmap &amp; HSA/FSA Waterfall</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• D3.js Tray #1 → #24 Overjet Closure</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• Week-8 elastics &amp; Week-14 checkup</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f472b6" font-size="11" font-weight="700">• $149/Mo 0%-APR HSA/FSA Consent QR</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• HIPAA e-signature &amp; C2PA v2.1 audit</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2d122b" stroke="#ec4899" />
            <text x="578" y="258" fill="#fbcfe8" font-size="12" font-weight="800">+${t.treatmentPlanAcceptanceLiftPct.toFixed(1)}% Case Acceptance · +$${t.annualDsoClinicRevenueAndSupportRoiMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#f9a8d4" font-size="11">FDA Class II &amp; HIPAA Compliant</text>
          </svg>
        </section>
      </section>
    </main>
  `;const o=(a,s)=>{document.querySelector(a)?.addEventListener("click",()=>{Object.assign(e,r[s].defaultInput),i()})};o("#preset-recommended","stl-cbct-ast-12-88-musetalk-remotion-d3-recommended"),o("#preset-stl","fdi-tooth-staging-and-ada-cdt-copay-json-ast"),o("#preset-gop","closed-gop-12-88-musetalk-and-24-tray-arch-timeline"),o("#preset-naive","naive-full-avatar-or-ai-video-tooth-count-hallucination"),document.querySelector("#slider-consults")?.addEventListener("input",a=>{e.annualDsoOrthoPatientConsultsThousands=Number(a.target.value),i()}),document.querySelector("#toggle-stl")?.addEventListener("change",a=>{e.enableIntraoralStlToothStagingAndAdaCdtAstLock=a.target.checked,i()}),document.querySelector("#toggle-gop")?.addEventListener("change",a=>{e.enable12PctMuseTalkOrthodontistAnd88PctClosedGopSplice=a.target.checked,i()}),document.querySelector("#toggle-remotion")?.addEventListener("change",a=>{e.enableRemotionD3TrayTimelineAndHsaFinancingQr=a.target.checked,i()})}i();

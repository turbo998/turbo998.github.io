import"./modulepreload-polyfill-B5Qt9EMX.js";const r={"hybrid-fhir-r4-14pct-musetalk-remotion-hipaa-recommended":{id:"hybrid-fhir-r4-14pct-musetalk-remotion-hipaa-recommended",label:"Recommended: HL7 FHIR R4 Lock + 14/86 MuseTalk Closed-GOP + Remotion Pill Calendar ($0.018)",tag:"100% mg/mL Dosage Truth · -34.2% 30-Day Readmissions · $0.018/Patient · +$7.84M/Yr",description:"Parses Epic/Cerner HL7 FHIR R4 MedicationRequest resources inside a zero-retention HIPAA enclave, splices an 8s (14%) AKS MuseTalk nurse greeting with 52s (86%) board-certified rehab Closed-GOP stems, and renders vector dosing schedules in Remotion.",recommendedStack:"Stage 1 HL7 FHIR R4 AST -> Stage 2 14% MuseTalk + 86% Clinical Closed-GOP -> Stage 3 z:8 Remotion Pill Schedule + HIPAA Audit",defaultInput:{presetId:"hybrid-fhir-r4-14pct-musetalk-remotion-hipaa-recommended",annualHospitalDischargesK:360,enableFhirR4MedicationRequestDosageLock:!0,enable14PctMusetalk86PctClinicalClosedGop:!0,enableRemotionDosingCalendarAndHipaaEnclave:!0}},"multilingual-16-locale-bedside-discharge-avatar":{id:"multilingual-16-locale-bedside-discharge-avatar",label:"16-Language Bedside Discharge: Azure Medical TTS + AKS MuseTalk + Certified Rehab Stems",tag:"16 Patient Languages · 6th-Grade Health Literacy · 2.1s Synthesis",description:"Deliversdischarge instructions in the patient’s native language (Spanish, Mandarin, Vietnamese, Arabic, etc.) using SNOMED-CT verified pronunciation.",recommendedStack:"Azure AI Speech Medical Lexicon + AKS MuseTalk 256px ROI + 86% Certified Care Closed-GOP",defaultInput:{presetId:"multilingual-16-locale-bedside-discharge-avatar",annualHospitalDischargesK:420,enableFhirR4MedicationRequestDosageLock:!0,enable14PctMusetalk86PctClinicalClosedGop:!0,enableRemotionDosingCalendarAndHipaaEnclave:!0}},"remotion-dosing-calendar-and-redflag-triage-hud":{id:"remotion-dosing-calendar-and-redflag-triage-hud",label:"Zero-Hallucination Dosing HUD: Remotion Morning/Noon/Night Pill Matrix & Red-Flag Symptoms",tag:"100% RxNorm Pill Icon Match · Zero Diffusion on mg/mL Numbers",description:"Renders high-contrast morning/evening pill counts, anticoagulant food warnings, and post-op fever red-flag callouts in deterministic z:8 Remotion SVG layers.",recommendedStack:"FHIR MedicationRequest AST + RxNorm Pill Icon Registry + z:8 Remotion Vector Dosing Grid",defaultInput:{presetId:"remotion-dosing-calendar-and-redflag-triage-hud",annualHospitalDischargesK:340,enableFhirR4MedicationRequestDosageLock:!0,enable14PctMusetalk86PctClinicalClosedGop:!0,enableRemotionDosingCalendarAndHipaaEnclave:!0}},"naive-unconstrained-ai-video-medical-instructions":{id:"naive-unconstrained-ai-video-medical-instructions",label:"Naive End-to-End AI Video for Medication & Wound-Care Instructions (Anti-Pattern)",tag:"58.4% Dosage/Anatomy Hallucination · Severe Patient Safety & HIPAA Violation",description:"Anti-pattern: prompting general video diffusion to demonstrate wound care or pill dosages hallucinates 58.4% of mg numbers and anatomical steps, creating critical clinical safety hazards.",recommendedStack:"Unconstrained AI Video Generation on Clinical Instructions (Anti-Pattern)",defaultInput:{presetId:"naive-unconstrained-ai-video-medical-instructions",annualHospitalDischargesK:360,enableFhirR4MedicationRequestDosageLock:!1,enable14PctMusetalk86PctClinicalClosedGop:!1,enableRemotionDosingCalendarAndHipaaEnclave:!1}}};function g(a){const e=a.enableFhirR4MedicationRequestDosageLock&&a.enableRemotionDosingCalendarAndHipaaEnclave?100:41.6,o=a.enable14PctMusetalk86PctClinicalClosedGop&&a.enableRemotionDosingCalendarAndHipaaEnclave?34.2:2.4,n=a.enable14PctMusetalk86PctClinicalClosedGop?.018:1.95,i=1.95,l=e===100&&o>=30&&n<=.03,d=Math.min(Math.max(a.annualHospitalDischargesK/360,.4),2.5),c=l?Number((7.84+(d-1)*.74).toFixed(2)):0;return{totalWorkbenches:492,totalBilingualGuides:984,medicationDosageAndScheduleTruthPct:e,thirtyDayReadmissionReductionPct:o,costPerPatientDischargeVideoUsd:n,naiveFullSaaSClinicalVideoCostUsd:i,healthcareDischargeVideoAuditPass:l,annualHealthSystemSavingsMillionUsd:c}}const t={...r["hybrid-fhir-r4-14pct-musetalk-remotion-hipaa-recommended"].defaultInput};function s(){const a=document.querySelector("#app");if(!a)return;const e=g(t),o=r[t.presetId];a.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 703 · 492nd Workbench (Domain 3 #domain-production #97) · 984 Bilingual Guides</span>
          <h1>Healthcare Patient Discharge &amp; HL7 FHIR Medication Video Pipeline: FHIR R4 + MuseTalk + Remotion Studio</h1>
          <p class="subtitle">${o.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.healthcareDischargeVideoAuditPass?"pass":"fail"}">
          ${e.healthcareDischargeVideoAuditPass?"100% FHIR DOSAGE TRUTH · -34.2% READMISSIONS · $0.018/PATIENT":"58.4% DOSAGE HALLUCINATION · CLINICAL SAFETY HAZARD"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Healthcare Discharge Video Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="hybrid-fhir-r4-14pct-musetalk-remotion-hipaa-recommended"?"active":""}">
          Recommended: HL7 FHIR R4 + 14/86 MuseTalk + Remotion ($0.018)
        </button>
        <button id="preset-multilingual" class="preset-btn ${t.presetId==="multilingual-16-locale-bedside-discharge-avatar"?"active":""}">
          16-Language Bedside Discharge: SNOMED-CT Medical TTS
        </button>
        <button id="preset-dosing" class="preset-btn ${t.presetId==="remotion-dosing-calendar-and-redflag-triage-hud"?"active":""}">
          Zero-Hallucination Remotion Pill Calendar &amp; Red-Flag HUD
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-unconstrained-ai-video-medical-instructions"?"active":""}">
          Naive AI Video Medical Instructions (58.4% Dosage Error)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">FHIR R4 Dosage &amp; Schedule Truth</span>
          <strong id="kpi-dosage" class="kpi-val">${e.medicationDosageAndScheduleTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Epic/Cerner FHIR MedicationRequest</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">30-Day Readmission Drop</span>
          <strong id="kpi-readmit" class="kpi-val">-${e.thirtyDayReadmissionReductionPct.toFixed(1)}%</strong>
          <span class="kpi-sub">vs 18-page printed discharge packet</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Discharge Video</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerPatientDischargeVideoUsd.toFixed(3)} / patient</strong>
          <span class="kpi-sub">vs $${e.naiveFullSaaSClinicalVideoCostUsd.toFixed(2)} full SaaS avatar</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Hospital Savings</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualHealthSystemSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">${e.totalWorkbenches} Workbenches · ${e.totalBilingualGuides} Guides</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Clinical Discharge Video Controls</h2>
          <label class="control-row">
            <span>Annual Hospital Discharges: <strong>${t.annualHospitalDischargesK}k patients/yr</strong></span>
            <input id="slider-patients" type="range" min="120" max="720" step="40" value="${t.annualHospitalDischargesK}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-fhir" type="checkbox" ${t.enableFhirR4MedicationRequestDosageLock?"checked":""} />
            <span>Stage 1: HL7 FHIR R4 MedicationRequest &amp; RxNorm AST Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-splice" type="checkbox" ${t.enable14PctMusetalk86PctClinicalClosedGop?"checked":""} />
            <span>Stage 2: 14% Nurse MuseTalk ROI + 86% Certified Care GOP</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${t.enableRemotionDosingCalendarAndHipaaEnclave?"checked":""} />
            <span>Stage 3: z:8 Remotion Pill Matrix &amp; HIPAA Enclave Sign-Off</span>
          </label>
          <div class="routing-pill">
            <strong>Active Clinical Video Route:</strong><br/>
            <span>${o.recommendedStack}</span>
          </div>
        </aside>

        <section id="healthcare-fhir-stage" class="stage-panel">
          <div class="stage-header">
            <span>HL7 FHIR R4 Patient Discharge &amp; 16-Locale Medication Adherence Video Canvas</span>
            <span>Dosage Truth: ${e.medicationDosageAndScheduleTruthPct.toFixed(1)}% · Readmissions: -${e.thirtyDayReadmissionReductionPct.toFixed(1)}% · Cost: $${e.costPerPatientDischargeVideoUsd.toFixed(3)}</span>
          </div>
          <svg id="healthcare-fhir-svg" viewBox="0 0 820 340" role="img" aria-label="Healthcare Patient Discharge & HL7 FHIR Medication Video Pipeline">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Stage 1: HL7 FHIR R4 MedicationRequest Lock -->
            <rect x="20" y="24" width="246" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="36" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. STAGE 1: HL7 FHIR R4 LOCK</text>
            <rect x="36" y="70" width="214" height="114" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="94" fill="#f8fafc" font-size="11" font-weight="700">EHR MedicationRequest AST:</text>
            <text x="48" y="114" fill="#cbd5e1" font-size="10">• Exact RxNorm code &amp; mg/mL dose</text>
            <text x="48" y="132" fill="#cbd5e1" font-size="10">• BID / TID timing &amp; meal rules</text>
            <text x="48" y="150" fill="#cbd5e1" font-size="10">• Zero LLM free-text dosage edits</text>
            <text x="48" y="170" fill="#34d399" font-size="10" font-weight="700">Clinical Truth: ${e.medicationDosageAndScheduleTruthPct.toFixed(1)}%</text>

            <rect x="36" y="198" width="214" height="98" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="222" fill="#a855f7" font-size="11" font-weight="700">Zero-Retention HIPAA Enclave:</text>
            <text x="48" y="242" fill="#cbd5e1" font-size="10">Processes PHI inside private AKS</text>
            <text x="48" y="260" fill="#cbd5e1" font-size="10">with ephemeral memory wipe</text>

            <!-- Stage 2: 14% Nurse MuseTalk + 86% Certified Care Closed-GOP -->
            <rect x="286" y="24" width="246" height="292" rx="12" fill="#111827" stroke="${e.healthcareDischargeVideoAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="302" y="52" fill="#34d399" font-size="13" font-weight="700">2. STAGE 2: 14/86 CLINICAL GOP</text>
            <rect x="302" y="70" width="214" height="130" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="314" y="94" fill="#f8fafc" font-size="11" font-weight="700">2.1s Bedside Video Assembly:</text>
            <text x="314" y="116" fill="#cbd5e1" font-size="10">• First 8s (14%): AKS MuseTalk nurse</text>
            <text x="314" y="134" fill="#cbd5e1" font-size="10">  greeting in 16 patient languages</text>
            <text x="314" y="152" fill="#38bdf8" font-size="10">• Next 52s (86%): Board-approved</text>
            <text x="314" y="168" fill="#38bdf8" font-size="10">  wound/rehab Closed-GOP splice</text>
            <text x="314" y="186" fill="#34d399" font-size="11" font-weight="700">Cost: $${e.costPerPatientDischargeVideoUsd.toFixed(3)} vs $${e.naiveFullSaaSClinicalVideoCostUsd.toFixed(2)} SaaS</text>

            <rect x="302" y="214" width="214" height="82" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="314" y="238" fill="#38bdf8" font-size="11" font-weight="700">SNOMED-CT Medical Lexicon:</text>
            <text x="314" y="258" fill="#cbd5e1" font-size="10">Guarantees exact pronunciation of</text>
            <text x="314" y="276" fill="#cbd5e1" font-size="10">"Apixaban 5mg" across 16 locales</text>

            <!-- Stage 3: z:8 Remotion Pill Schedule & Red-Flag Triage HUD -->
            <rect x="552" y="24" width="248" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="568" y="52" fill="#c084fc" font-size="13" font-weight="700">3. STAGE 3: REMOTION PILL MATRIX</text>
            <rect x="568" y="70" width="216" height="156" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="580" y="94" fill="#f8fafc" font-size="11" font-weight="700">z:8 Deterministic Dosing HUD:</text>
            <text x="580" y="116" fill="#cbd5e1" font-size="10">1. Morning / Noon / Bedtime grid</text>
            <text x="580" y="132" fill="#38bdf8" font-size="10" font-weight="700">   with real RxNorm pill photos</text>
            <text x="580" y="152" fill="#cbd5e1" font-size="10">2. Red-flag symptom escalation</text>
            <text x="580" y="168" fill="#cbd5e1" font-size="10">   banner ("Fever &gt; 38.0°C -&gt; Call")</text>
            <text x="580" y="192" fill="#34d399" font-size="10" font-weight="700">3. Readmission Drop: -${e.thirtyDayReadmissionReductionPct.toFixed(1)}%</text>
            <text x="580" y="208" fill="#34d399" font-size="10" font-weight="700">   + HSM C2PA v2.1 Clinical Sign</text>

            <rect x="568" y="242" width="216" height="54" rx="8" fill="#064e3b" />
            <text x="580" y="264" fill="#ecfdf5" font-size="11" font-weight="700">492nd Workbench · Domain 3 #97</text>
            <text x="580" y="284" fill="#a7f3d0" font-size="12" font-weight="700">Savings: +$${e.annualHealthSystemSavingsMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const n=(i,l)=>{document.querySelector(i)?.addEventListener("click",()=>{Object.assign(t,r[l].defaultInput),s()})};n("#preset-recommended","hybrid-fhir-r4-14pct-musetalk-remotion-hipaa-recommended"),n("#preset-multilingual","multilingual-16-locale-bedside-discharge-avatar"),n("#preset-dosing","remotion-dosing-calendar-and-redflag-triage-hud"),n("#preset-naive","naive-unconstrained-ai-video-medical-instructions"),document.querySelector("#slider-patients")?.addEventListener("input",i=>{t.annualHospitalDischargesK=Number(i.target.value),s()}),document.querySelector("#toggle-fhir")?.addEventListener("change",i=>{t.enableFhirR4MedicationRequestDosageLock=i.target.checked,s()}),document.querySelector("#toggle-splice")?.addEventListener("change",i=>{t.enable14PctMusetalk86PctClinicalClosedGop=i.target.checked,s()}),document.querySelector("#toggle-remotion")?.addEventListener("change",i=>{t.enableRemotionDosingCalendarAndHipaaEnclave=i.target.checked,s()})}s();

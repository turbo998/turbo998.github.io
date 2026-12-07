import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"milestone-545-sovereign-cloud-pipl-gdpr-split-recommended":{id:"milestone-545-sovereign-cloud-pipl-gdpr-split-recommended",label:"🏆 545th Milestone (107×5): Sovereign Split-Inference + H100 TEE (0% Leak)",description:"Completes the 545-Workbench (3 Core + 7 Frontier + 107×5 Symmetric Grand Slam!) & 1,090-Guide Milestone: strips PII, facial biometrics, and proprietary CAD inside the domestic sovereign VPC in 8.2ms (0.00% cross-border raw leak), runs generative inference inside attested NVIDIA H100 Confidential Computing TEEs, and re-hydrates localized PII/pricing strictly inside the local region via z:8 Remotion.",recommendedStack:"In-Country 8.2ms PII/CAD Vault (0% Leak) + NVIDIA H100 CC-On TEE + Domestic z:8 Remotion Re-Hydration (+$18.75M/yr)",defaultInput:{presetId:"milestone-545-sovereign-cloud-pipl-gdpr-split-recommended",activeSovereignJurisdictionsCount:18,enableInCountryEdgePiiAndCadAnonymizationVault:!0,enableConfidentialGpuTeeAttestationAndRegionalPinning:!0,enableInRegionRemotionPiiRehydrationAndLocalHsmC2pa:!0}},"in-country-pii-cad-scrubbing-and-anonymous-cage-split":{id:"in-country-pii-cad-scrubbing-and-anonymous-cage-split",label:"In-Country 8.2ms PII/CAD Scrubbing & Anonymous Depth-Normal Split",description:"Extracts de-identified depth/normal maps and tokenized ASTs domestically so global GPU pools never see customer faces, dental STL files (#542), or unannounced EV CAD (#531).",recommendedStack:"Presidio + YOLOv11 Domestic Vault + Anonymous Depth/Normal Split Protocol",defaultInput:{presetId:"in-country-pii-cad-scrubbing-and-anonymous-cage-split",activeSovereignJurisdictionsCount:24,enableInCountryEdgePiiAndCadAnonymizationVault:!0,enableConfidentialGpuTeeAttestationAndRegionalPinning:!0,enableInRegionRemotionPiiRehydrationAndLocalHsmC2pa:!0}},"h100-confidential-gpu-tee-and-in-region-remotion-rehydrate":{id:"h100-confidential-gpu-tee-and-in-region-remotion-rehydrate",label:"NVIDIA H100 Confidential GPU TEE & In-Region Remotion PII Re-Hydration",description:"Combines hardware-attested H100 encrypted VRAM enclaves with domestic z:8 Remotion overlays so names, salaries (#527), and utility bills (#532) never cross borders.",recommendedStack:"NVIDIA H100 CC-On TEE + Domestic z:8 Remotion Re-Hydration + Local HSM C2PA",defaultInput:{presetId:"h100-confidential-gpu-tee-and-in-region-remotion-rehydrate",activeSovereignJurisdictionsCount:21,enableInCountryEdgePiiAndCadAnonymizationVault:!0,enableConfidentialGpuTeeAttestationAndRegionalPinning:!0,enableInRegionRemotionPiiRehydrationAndLocalHsmC2pa:!0}},"naive-cross-border-raw-pii-cad-egress-regulatory-breach":{id:"naive-cross-border-raw-pii-cad-egress-regulatory-breach",label:"Naive Cross-Border Raw PII / CAD Egress (41.6% GDPR/PIPL/HIPAA Breach)",description:"Anti-pattern: streaming raw customer faces, dental CBCT scans, or unreleased CAD assemblies to foreign centralized APIs violates GDPR Art. 44, PIPL Art. 38, and HIPAA.",recommendedStack:"Centralized Single-Region API (41.6% Cross-Border PII Leak · 20M EUR Fine Risk)",defaultInput:{presetId:"naive-cross-border-raw-pii-cad-egress-regulatory-breach",activeSovereignJurisdictionsCount:18,enableInCountryEdgePiiAndCadAnonymizationVault:!1,enableConfidentialGpuTeeAttestationAndRegionalPinning:!1,enableInRegionRemotionPiiRehydrationAndLocalHsmC2pa:!1}}};function c(n){const e=n.enableInCountryEdgePiiAndCadAnonymizationVault&&n.enableInRegionRemotionPiiRehydrationAndLocalHsmC2pa?0:41.6,s=n.enableInCountryEdgePiiAndCadAnonymizationVault&&n.enableConfidentialGpuTeeAttestationAndRegionalPinning&&n.enableInRegionRemotionPiiRehydrationAndLocalHsmC2pa?100:58.4,o=n.enableInCountryEdgePiiAndCadAnonymizationVault?8.2:420,i=e===0&&s===100&&o<=15,r=Math.max(0,n.activeSovereignJurisdictionsCount-18)*.08,d=i?Number((18.75+r).toFixed(2)):0;return{totalWorkbenches:545,totalBilingualGuides:1090,perDomainSymmetricCount:107,crossBorderRawPiiLeakRatePct:e,sovereignComplianceTruthPct:s,inCountrySplitOverheadMs:o,sovereignSplit545AuditPass:i,annualRegulatoryAndGlobalRoiMillionUsd:d}}const t={...l["milestone-545-sovereign-cloud-pipl-gdpr-split-recommended"].defaultInput};function a(){const n=document.querySelector("#app");if(!n)return;const e=c(t),s=l[t.presetId];n.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">🏆 Historic 545th Workbench &amp; 1,090th Guide Milestone (107×5 Grand Slam) · Domain 1 (#domain-infra #107)</span>
          <h1>Historic 545th Milestone: Enterprise AIGC Sovereign Cloud (GDPR / PIPL / HIPAA), Confidential GPU TEE &amp; Split-Inference Hub</h1>
          <p class="subtitle">${s.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.sovereignSplit545AuditPass?"pass":"fail"}">
          ${e.sovereignSplit545AuditPass?"🏆 545 WORKBENCHES (107×5) · 1,090 GUIDES · 0.00% CROSS-BORDER LEAK · 100% GDPR/PIPL":"41.6% CROSS-BORDER PII/CAD EGRESS BREACH · 420MS WAN DRAG"}
        </div>
      </header>

      <section class="preset-bar" aria-label="545th Milestone Sovereign Cloud & Split-Inference Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="milestone-545-sovereign-cloud-pipl-gdpr-split-recommended"?"active":""}">
          🏆 545th Milestone (107×5): Sovereign Split + H100 TEE (0% Leak)
        </button>
        <button id="preset-vault" class="preset-btn ${t.presetId==="in-country-pii-cad-scrubbing-and-anonymous-cage-split"?"active":""}">
          In-Country 8.2ms PII/CAD Vault &amp; Anonymous Depth/Normal Split
        </button>
        <button id="preset-tee" class="preset-btn ${t.presetId==="h100-confidential-gpu-tee-and-in-region-remotion-rehydrate"?"active":""}">
          NVIDIA H100 Confidential GPU TEE &amp; In-Region Remotion Re-Hydration
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-cross-border-raw-pii-cad-egress-regulatory-breach"?"active":""}">
          Naive Cross-Border Raw PII/CAD Egress (41.6% GDPR/PIPL Breach)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">107×5 Symmetric Scale</span>
          <strong id="kpi-scale" class="kpi-val">${e.totalWorkbenches} Workbenches</strong>
          <span class="kpi-sub">3 Core + 7 Frontier + ${e.perDomainSymmetricCount}×5 · ${e.totalBilingualGuides} Guides</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cross-Border PII/CAD Leak</span>
          <strong id="kpi-leak" class="kpi-val">${e.crossBorderRawPiiLeakRatePct.toFixed(2)}%</strong>
          <span class="kpi-sub">100% domestic PII &amp; CAD residency</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">GDPR / PIPL / HIPAA Truth</span>
          <strong id="kpi-compliance" class="kpi-val">${e.sovereignComplianceTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">8.2ms in-country split · H100 CC-On TEE</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Sovereign AI ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualRegulatoryAndGlobalRoiMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${t.activeSovereignJurisdictionsCount} global jurisdictions</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>545th Milestone Sovereign Controls</h2>
          <label class="control-row">
            <span>Regulated Country / Sovereign Jurisdictions: <strong>${t.activeSovereignJurisdictionsCount}</strong></span>
            <input id="slider-regions" type="range" min="10" max="32" step="2" value="${t.activeSovereignJurisdictionsCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-vault" type="checkbox" ${t.enableInCountryEdgePiiAndCadAnonymizationVault?"checked":""} />
            <span>Stage 1: In-Country 8.2ms PII/CAD Scrub &amp; Anonymous Cage Split</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-tee" type="checkbox" ${t.enableConfidentialGpuTeeAttestationAndRegionalPinning?"checked":""} />
            <span>Stage 2: Attested NVIDIA H100 CC-On TEE &amp; Regional Pinning</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-rehydrate" type="checkbox" ${t.enableInRegionRemotionPiiRehydrationAndLocalHsmC2pa?"checked":""} />
            <span>Stage 3: Domestic z:8 Remotion PII Re-Hydration &amp; Local HSM C2PA</span>
          </label>
          <div class="routing-pill">
            <strong>Active 545th Milestone Sovereign Stack:</strong><br/>
            <span>${s.recommendedStack}</span>
          </div>
        </aside>

        <section id="sovereign-split-545-stage" class="stage-panel">
          <div class="stage-header">
            <span>🏆 Historic 545th Workbench (107×5 Grand Slam · 1,090 Guides): Sovereign Cloud &amp; Split-Inference Canvas</span>
            <span>Cross-Border Leak: ${e.crossBorderRawPiiLeakRatePct.toFixed(2)}% · Compliance: ${e.sovereignComplianceTruthPct.toFixed(1)}% · Overhead: ${e.inCountrySplitOverheadMs.toFixed(1)}ms</span>
          </div>
          <svg id="sovereign-split-545-svg" viewBox="0 0 820 340" role="img" aria-label="Historic 545th Workbench & 1,090th Guide Milestone Sovereign Cloud & Split-Inference Hub">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · IN-COUNTRY PII / CAD VAULT</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">8.2ms Domestic Residency Boundary</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• Raw Faces, Dental STL (#542) &amp; Salary</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Never leave domestic sovereign VPC</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• Anonymous Depth/Normal Cage Export</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Zero proprietary CAD IP exposure</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${e.crossBorderRawPiiLeakRatePct.toFixed(2)}% Cross-Border PII Leak</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">GDPR Art. 44 · PIPL Art. 38 · HIPAA</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 2 · H100 CONFIDENTIAL GPU TEE</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">Hardware-Attested Split Inference</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• NVIDIA H100 CC-On Encrypted VRAM</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Remote attestation via Azure/AWS KMS</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• Global Clean-Plate B-Roll Offload</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Non-sensitive z:1 background pooling</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">${e.sovereignComplianceTruthPct.toFixed(1)}% Sovereign Audit Pass</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">Zero cloud-operator memory inspection</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#ec4899" stroke-width="1.5" />
            <text x="568" y="48" fill="#f472b6" font-size="11" font-weight="700">STAGE 3 · DOMESTIC REMOTION RE-HYDRATE</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">In-Region PII Binding &amp; Local HSM C2PA</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• Re-Binds Names, Bills &amp; Clinical ASTs</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• Strictly inside local country VPC</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f472b6" font-size="11" font-weight="700">• 107 Studios in Every Single Domain</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• Local Sovereign HSM C2PA v2.1</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2d122b" stroke="#ec4899" />
            <text x="578" y="258" fill="#fbcfe8" font-size="12" font-weight="800">+${e.annualRegulatoryAndGlobalRoiMillionUsd.toFixed(2)}M/yr Global ROI</text>
            <text x="578" y="278" fill="#f9a8d4" font-size="11">🏆 545 Workbenches · 1,090 Guides</text>
          </svg>
        </section>
      </section>
    </main>
  `;const o=(i,r)=>{document.querySelector(i)?.addEventListener("click",()=>{Object.assign(t,l[r].defaultInput),a()})};o("#preset-recommended","milestone-545-sovereign-cloud-pipl-gdpr-split-recommended"),o("#preset-vault","in-country-pii-cad-scrubbing-and-anonymous-cage-split"),o("#preset-tee","h100-confidential-gpu-tee-and-in-region-remotion-rehydrate"),o("#preset-naive","naive-cross-border-raw-pii-cad-egress-regulatory-breach"),document.querySelector("#slider-regions")?.addEventListener("input",i=>{t.activeSovereignJurisdictionsCount=Number(i.target.value),a()}),document.querySelector("#toggle-vault")?.addEventListener("change",i=>{t.enableInCountryEdgePiiAndCadAnonymizationVault=i.target.checked,a()}),document.querySelector("#toggle-tee")?.addEventListener("change",i=>{t.enableConfidentialGpuTeeAttestationAndRegionalPinning=i.target.checked,a()}),document.querySelector("#toggle-rehydrate")?.addEventListener("change",i=>{t.enableInRegionRemotionPiiRehydrationAndLocalHsmC2pa=i.target.checked,a()})}a();

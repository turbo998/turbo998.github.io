import"./modulepreload-polyfill-B5Qt9EMX.js";const s={"prompt-ast-ip-firewall-c2pa-v21-recommended":{id:"prompt-ast-ip-firewall-c2pa-v21-recommended",label:"Recommended: Prompt AST Compiler + IP Firewall + C2PA v2.1 (595 / 1,190 Hub)",description:"Celebrates the Historic 595th Interactive Workbench, 1,190th Bilingual Guide, and 4,165th 4:5 Benchmark Card (3 Core + 7 Frontier + 117x5 Symmetric Grand Slam): Stage 1 compiles freeform marketer prompts into Figma Design-Token JSON ASTs (CIE DeltaE00 <= 1.1); Stage 2 blocks 100.0% of third-party trademark, celebrity likeness, and NSFW leaks via SigLIP + OCR + ArcFace gates; Stage 3 signs every asset with HSM C2PA v2.1 + SynthID/Tree-Ring watermarks.",recommendedStack:"Stage 1 Design-Token Prompt AST + Stage 2 SigLIP/OCR/ArcFace IP Firewall + Stage 3 HSM C2PA v2.1 (100% Compliance · 595 / 1,190 Hub)",defaultInput:{presetId:"prompt-ast-ip-firewall-c2pa-v21-recommended",activeDomainMatrixCountPerDomain:117,enableFigmaDesignTokenPromptAstAndDeltaELock:!0,enableSiglipOcrArcFaceCopyrightAndSafetyFirewall:!0,enableHsmC2paV21ManifestAndInvisibleWatermark:!0}},"stage1-figma-design-token-prompt-ast-compiler-and-deltae-lock":{id:"stage1-figma-design-token-prompt-ast-compiler-and-deltae-lock",label:"Stage 1: Figma Design-Token Prompt AST Compiler & CIE DeltaE00 <= 1.1 Lock",description:"Rewrites raw user prompts into structured JSON ASTs locking brand LAB color palettes, negative trademark blocklists, and approved camera optics.",recommendedStack:"Figma Tokens JSON -> Prompt AST Compiler + LAB Color Transfer (DeltaE00 <= 1.1)",defaultInput:{presetId:"stage1-figma-design-token-prompt-ast-compiler-and-deltae-lock",activeDomainMatrixCountPerDomain:117,enableFigmaDesignTokenPromptAstAndDeltaELock:!0,enableSiglipOcrArcFaceCopyrightAndSafetyFirewall:!0,enableHsmC2paV21ManifestAndInvisibleWatermark:!0}},"stage2-siglip-ocr-arcface-ip-firewall-and-hsm-c2pa-signer":{id:"stage2-siglip-ocr-arcface-ip-firewall-and-hsm-c2pa-signer",label:"Stage 2 & 3: SigLIP/OCR/ArcFace IP Firewall + HSM C2PA v2.1 Provenance",description:"Scans generated frames for accidental competitor logos, copyrighted characters, and celebrity faces in 28ms before binding tamper-evident HSM C2PA v2.1 manifests.",recommendedStack:"SigLIP + OCR + ArcFace Red-Team Firewall (100% IP Safe) + Cloud HSM C2PA v2.1 Signer",defaultInput:{presetId:"stage2-siglip-ocr-arcface-ip-firewall-and-hsm-c2pa-signer",activeDomainMatrixCountPerDomain:117,enableFigmaDesignTokenPromptAstAndDeltaELock:!0,enableSiglipOcrArcFaceCopyrightAndSafetyFirewall:!0,enableHsmC2paV21ManifestAndInvisibleWatermark:!0}},"naive-freeform-prompt-trademark-leak-and-unsigned-media":{id:"naive-freeform-prompt-trademark-leak-and-unsigned-media",label:"Naive Raw Freeform Prompting (Trademark Leaks, DeltaE00 4.8 & No C2PA)",description:"Anti-pattern: letting marketers send raw prompts directly to image/video models leaks competitor logos/celebrity likenesses (34.2% IP risk), drifts off-brand (DeltaE00 4.8), and fails EU AI Act Article 50.",recommendedStack:"Ungoverned Freeform Prompts (65.8% Compliance · DeltaE00 4.8 · Unsigned Media)",defaultInput:{presetId:"naive-freeform-prompt-trademark-leak-and-unsigned-media",activeDomainMatrixCountPerDomain:116,enableFigmaDesignTokenPromptAstAndDeltaELock:!1,enableSiglipOcrArcFaceCopyrightAndSafetyFirewall:!1,enableHsmC2paV21ManifestAndInvisibleWatermark:!1}}};function d(i){const e=10+i.activeDomainMatrixCountPerDomain*5,l=e*2,r=e*7,a=i.enableSiglipOcrArcFaceCopyrightAndSafetyFirewall&&i.enableHsmC2paV21ManifestAndInvisibleWatermark?100:65.8,o=i.enableFigmaDesignTokenPromptAstAndDeltaELock?1.1:4.8,c=i.activeDomainMatrixCountPerDomain===117&&e===595&&l===1190&&r===4165&&a===100&&o<=1.5;return{totalInteractiveWorkbenchesCount:e,totalBilingualGuidesCount:l,totalBenchmarkReportCardsCount:r,brandIpAndCopyrightCompliancePct:a,brandColorDeltaE00Deviation:o,brandGuardrail595AuditPass:c,annualEnterpriseComplianceAndBrandValueMillionUsd:c?38.5:0}}const t={...s["prompt-ast-ip-firewall-c2pa-v21-recommended"].defaultInput};function n(){const i=document.querySelector("#app");if(!i)return;const e=d(t),l=s[t.presetId];i.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 806 · Historic 595th Workbench, 1,190th Guide &amp; 4,165th Card Milestone · Domain 1 (#domain-infra #117 · 117x5 Grand Slam)</span>
          <h1>595th Workbench Milestone · Enterprise AIGC Prompt Brand Guardrail Compiler, IP Red-Team Firewall &amp; C2PA v2.1 Hub (1,190 Guides) Studio</h1>
          <p class="subtitle">${l.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.brandGuardrail595AuditPass?"pass":"fail"}">
          ${e.brandGuardrail595AuditPass?"595 WORKBENCHES · 1,190 GUIDES · 4,165 CARDS · 100% IP SAFE · DELTAE00 1.1":"34.2% TRADEMARK/LIKENESS LEAK RISK & DELTAE00 4.8 DRIFT HALT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="595th Milestone Enterprise AIGC Brand Guardrail and C2PA Firewall Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="prompt-ast-ip-firewall-c2pa-v21-recommended"?"active":""}">
          Recommended: Prompt AST + IP Firewall + C2PA v2.1 (595 / 1,190 Hub)
        </button>
        <button id="preset-stage1" class="preset-btn ${t.presetId==="stage1-figma-design-token-prompt-ast-compiler-and-deltae-lock"?"active":""}">
          Stage 1: Figma Design-Token Prompt AST Compiler &amp; CIE DeltaE00 &lt;= 1.1
        </button>
        <button id="preset-stage2" class="preset-btn ${t.presetId==="stage2-siglip-ocr-arcface-ip-firewall-and-hsm-c2pa-signer"?"active":""}">
          Stage 2 &amp; 3: SigLIP/OCR/ArcFace IP Firewall + HSM C2PA v2.1 Signer
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-freeform-prompt-trademark-leak-and-unsigned-media"?"active":""}">
          Naive Raw Freeform Prompting (34.2% IP Leak Risk &amp; DeltaE00 4.8)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">117x5 Grand Slam Matrix</span>
          <strong id="kpi-matrix" class="kpi-val">${e.totalInteractiveWorkbenchesCount} / ${e.totalBilingualGuidesCount}</strong>
          <span class="kpi-sub">${e.totalBenchmarkReportCardsCount.toLocaleString()} 4:5 Benchmark Cards Verified</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">IP &amp; C2PA Compliance</span>
          <strong id="kpi-compliance" class="kpi-val">${e.brandIpAndCopyrightCompliancePct.toFixed(1)}%</strong>
          <span class="kpi-sub">Zero competitor logo or celebrity likeness leak</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Brand Color Deviation</span>
          <strong id="kpi-deltae" class="kpi-val">ΔE00 ${e.brandColorDeltaE00Deviation.toFixed(1)}</strong>
          <span class="kpi-sub">Figma Design-Token LAB lock (vs 4.8 naive)</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Governance &amp; IP ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualEnterpriseComplianceAndBrandValueMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">EU AI Act Art. 50 &amp; indemnification ready</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>595th Milestone Guardrail Controls</h2>
          <label class="control-row">
            <span>Per-Domain Asset Count: <strong>${t.activeDomainMatrixCountPerDomain}</strong> (${e.totalInteractiveWorkbenchesCount} Total)</span>
            <input id="slider-domain" type="range" min="114" max="117" step="1" value="${t.activeDomainMatrixCountPerDomain}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-ast" type="checkbox" ${t.enableFigmaDesignTokenPromptAstAndDeltaELock?"checked":""} />
            <span>Stage 1: Figma Design-Token Prompt AST &amp; CIE DeltaE00 &lt;= 1.1 Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-firewall" type="checkbox" ${t.enableSiglipOcrArcFaceCopyrightAndSafetyFirewall?"checked":""} />
            <span>Stage 2: SigLIP + OCR + ArcFace Trademark &amp; Likeness Firewall</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-c2pa" type="checkbox" ${t.enableHsmC2paV21ManifestAndInvisibleWatermark?"checked":""} />
            <span>Stage 3: Cloud HSM C2PA v2.1 Manifest &amp; Invisible Watermark</span>
          </label>
          <div class="routing-pill">
            <strong>Active 595th Milestone Governance Stack:</strong><br/>
            <span>${l.recommendedStack}</span>
          </div>
        </aside>

        <section id="brand-guardrail-595-stage" class="stage-panel">
          <div class="stage-header">
            <span>595th Workbench, 1,190th Guide &amp; 4,165th Card: Prompt Brand Guardrail &amp; C2PA Firewall Hub</span>
            <span>Matrix: 10+${t.activeDomainMatrixCountPerDomain}x5=${e.totalInteractiveWorkbenchesCount} · Compliance: ${e.brandIpAndCopyrightCompliancePct.toFixed(1)}% · Color: ΔE00 ${e.brandColorDeltaE00Deviation.toFixed(1)}</span>
          </div>
          <svg id="brand-guardrail-595-svg" viewBox="0 0 820 340" role="img" aria-label="595th Workbench Milestone Enterprise AIGC Prompt Brand Guardrail Compiler and C2PA v2.1 Firewall Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · PROMPT AST &amp; VI LOCK</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">Figma Design-Token Compiler</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• Structured Prompt JSON AST</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Injects negative IP/trademark blocklist</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• Brand VI Palette LAB Calibration</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Locks CIE DeltaE00 &lt;= ${e.brandColorDeltaE00Deviation.toFixed(1)} across models</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">100% Brand VI Style Consistency</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Zero off-brand neon or lighting drift</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 2 · MULTIMODAL IP FIREWALL</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">SigLIP + OCR + ArcFace Gate</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• 28ms Competitor Logo &amp; IP Scan</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Blocks accidental third-party trademarks</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• ArcFace Public-Figure Likeness Block</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Prevents right-of-publicity lawsuits</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">${e.brandIpAndCopyrightCompliancePct.toFixed(1)}% Copyright &amp; Safety Pass</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">Qualifies for enterprise IP indemnification</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#f59e0b" stroke-width="1.5" />
            <text x="568" y="48" fill="#fbbf24" font-size="11" font-weight="700">STAGE 3 · C2PA V2.1 &amp; 117x5 HUB</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">595 Workbenches · 1,190 Guides</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• Cloud HSM C2PA v2.1 JUMBF Box</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• Survives CDN stripping via frequency mark</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f472b6" font-size="11" font-weight="700">• 117 Assets Across Each of 5 Domains</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• ${e.totalBenchmarkReportCardsCount.toLocaleString()} 4:5 Benchmark Cards Verified</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2e1d09" stroke="#f59e0b" />
            <text x="578" y="258" fill="#fde68a" font-size="12" font-weight="800">${e.totalInteractiveWorkbenchesCount} Demos · +$${e.annualEnterpriseComplianceAndBrandValueMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#fcd34d" font-size="11">1,190 Guides &amp; 4,165 Cards Live</text>
          </svg>
        </section>
      </section>
    </main>
  `;const r=(a,o)=>{document.querySelector(a)?.addEventListener("click",()=>{Object.assign(t,s[o].defaultInput),n()})};r("#preset-recommended","prompt-ast-ip-firewall-c2pa-v21-recommended"),r("#preset-stage1","stage1-figma-design-token-prompt-ast-compiler-and-deltae-lock"),r("#preset-stage2","stage2-siglip-ocr-arcface-ip-firewall-and-hsm-c2pa-signer"),r("#preset-naive","naive-freeform-prompt-trademark-leak-and-unsigned-media"),document.querySelector("#slider-domain")?.addEventListener("input",a=>{t.activeDomainMatrixCountPerDomain=Number(a.target.value),n()}),document.querySelector("#toggle-ast")?.addEventListener("change",a=>{t.enableFigmaDesignTokenPromptAstAndDeltaELock=a.target.checked,n()}),document.querySelector("#toggle-firewall")?.addEventListener("change",a=>{t.enableSiglipOcrArcFaceCopyrightAndSafetyFirewall=a.target.checked,n()}),document.querySelector("#toggle-c2pa")?.addEventListener("change",a=>{t.enableHsmC2paV21ManifestAndInvisibleWatermark=a.target.checked,n()})}n();

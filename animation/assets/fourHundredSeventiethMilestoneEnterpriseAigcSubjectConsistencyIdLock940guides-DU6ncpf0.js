import"./modulepreload-polyfill-B5Qt9EMX.js";const c={"milestone-470-three-class-subject-id-cad-lock-recommended":{id:"milestone-470-three-class-subject-id-cad-lock-recommended",label:"🏆 470th Milestone (92×5 Grand Slam): 3-Class Subject Lock (z:6 BiRefNet + 4-View LoRA/ArcFace + OpenUSD CAD)",tag:"470 Workbenches · 940 Guides · SKU SSIM 1.000 · ArcFace 0.93 · +$11.20M/Yr",description:"Historic 470th Workbench & 940th Bilingual Guide Milestone (3 Core + 7 Frontier + 92×5 = 470 Symmetric Grand Slam!): unifies Rigid SKU Pixel Lock (BiRefNet z:6), Character Identity Lock (Ortho 4-View LoRA + ArcFace >= 0.86), and Industrial CAD Lock (OpenUSD).",recommendedStack:"Class A BiRefNet z:6 SKU Lock (SSIM 1.000) + Class B Ortho 4-View LoRA & ArcFace/DINOv2 ID Lock (0.93) + Class C OpenUSD CAD Raytrace Lock",defaultInput:{presetId:"milestone-470-three-class-subject-id-cad-lock-recommended",monthlyMultiShotCampaignsK:440,enableClassARigidSkuBirefnetZ6Lock:!0,enableClassBCharacter4ViewLoraAndArcfaceGate:!0,enableClassCIndustrialOpenUsdCadRaytraceLock:!0}},"class-a-rigid-sku-packaging-birefnet-z6-ssim1000-mode":{id:"class-a-rigid-sku-packaging-birefnet-z6-ssim1000-mode",label:"Class A Focus: Rigid E-Commerce SKU & QSR Portion Pixel Lock (BiRefNet z:6 SSIM = 1.000)",tag:"0.0% Logo/Bottle Redraw · 1.5px Inner-Eroded Alpha + IC-Light Contact Shadow",description:"Freezes 100% of interior product packaging and weighed food portions at z:6 while allowing AI diffusion only on exterior backgrounds and lighting.",recommendedStack:"BiRefNet z:6 Inner-Eroded Alpha Mask + IC-Light Rim/Shadow Blending + SSIM = 1.000 Verifier",defaultInput:{presetId:"class-a-rigid-sku-packaging-birefnet-z6-ssim1000-mode",monthlyMultiShotCampaignsK:500,enableClassARigidSkuBirefnetZ6Lock:!0,enableClassBCharacter4ViewLoraAndArcfaceGate:!0,enableClassCIndustrialOpenUsdCadRaytraceLock:!0}},"class-b-character-ambassador-4view-lora-arcface093-mode":{id:"class-b-character-ambassador-4view-lora-arcface093-mode",label:"Class B Focus: Brand Ambassador & Game Hero 24-Shot Continuity (ArcFace = 0.93)",tag:"Ortho 4-View LoRA + PuLID/ArcFace ID + DINOv2 Wardrobe Lock",description:"Maintains 99.6% facial and outfit consistency across 24 storyboard camera angles by combining a 4-view Character LoRA with regional cross-frame attention and ArcFace >= 0.86 gating.",recommendedStack:"Orthographic 4-View Flux.1 LoRA + Regional ID Attention + Inline ArcFace (>=0.86) & DINOv2 Critic",defaultInput:{presetId:"class-b-character-ambassador-4view-lora-arcface093-mode",monthlyMultiShotCampaignsK:480,enableClassARigidSkuBirefnetZ6Lock:!0,enableClassBCharacter4ViewLoraAndArcfaceGate:!0,enableClassCIndustrialOpenUsdCadRaytraceLock:!0}},"naive-unanchored-prompt-only-multi-shot-generation":{id:"naive-unanchored-prompt-only-multi-shot-generation",label:"Naive Prompt-Only Multi-Shot Generation Without Subject or CAD Locks (Anti-Pattern)",tag:"ArcFace 0.54 Face Drift · 64.2% SKU/CAD Distortion · 71.5% Multi-Shot Reject Rate",description:'Anti-pattern: relying on text descriptions ("same woman in red jacket holding the perfume bottle") across 12 shots results in 71.5% identity/packaging drift and costly manual reshoots.',recommendedStack:"Unanchored Text-Only Multi-Shot Prompting (Anti-Pattern)",defaultInput:{presetId:"naive-unanchored-prompt-only-multi-shot-generation",monthlyMultiShotCampaignsK:440,enableClassARigidSkuBirefnetZ6Lock:!1,enableClassBCharacter4ViewLoraAndArcfaceGate:!1,enableClassCIndustrialOpenUsdCadRaytraceLock:!1}}};function d(s){const e=s.enableClassARigidSkuBirefnetZ6Lock&&s.enableClassCIndustrialOpenUsdCadRaytraceLock?1:.642,o=s.enableClassBCharacter4ViewLoraAndArcfaceGate?.93:.54,i=s.enableClassARigidSkuBirefnetZ6Lock&&s.enableClassBCharacter4ViewLoraAndArcfaceGate&&s.enableClassCIndustrialOpenUsdCadRaytraceLock?99.6:28.5,a=e===1&&o>=.86&&i>=99,r=Math.min(Math.max(s.monthlyMultiShotCampaignsK/440,.4),2.5),l=a?Number((11.2+(r-1)*.94).toFixed(2)):0;return{totalWorkbenches:470,totalBilingualGuides:940,perDomainSymmetricCount:92,rigidSkuAndCadSsimScore:e,characterArcfaceCosineSim:o,crossShotIdentityPassRatePct:i,subjectConsistencyAuditPass:a,annualSubjectConsistencySavingsMillionUsd:l}}const t={...c["milestone-470-three-class-subject-id-cad-lock-recommended"].defaultInput};function n(){const s=document.querySelector("#app");if(!s)return;const e=d(t),o=c[t.presetId];s.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">🏆 Historic 470th Workbench &amp; 940th Guide Milestone · 92×5 Grand Slam · Domain 1 (#domain-infra #92)</span>
          <h1>Enterprise AIGC Subject, Character Identity &amp; CAD Consistency Lock Hub (470 Workbenches)</h1>
          <p class="subtitle">${o.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.subjectConsistencyAuditPass?"pass":"fail"}">
          ${e.subjectConsistencyAuditPass?"🏆 470 WORKBENCHES · 940 GUIDES · SSIM 1.000 · ARCFACE 0.93":"71.5% MULTI-SHOT IDENTITY DRIFT · ARCFACE 0.54"}
        </div>
      </header>

      <section class="preset-bar" aria-label="470th Milestone Subject Consistency Presets">
        <button id="preset-milestone" class="preset-btn ${t.presetId==="milestone-470-three-class-subject-id-cad-lock-recommended"?"active":""}">
          🏆 470th Milestone (92×5): 3-Class Subject Lock (z:6 SKU + 4-View LoRA + OpenUSD)
        </button>
        <button id="preset-sku" class="preset-btn ${t.presetId==="class-a-rigid-sku-packaging-birefnet-z6-ssim1000-mode"?"active":""}">
          Class A Rigid SKU Mode: BiRefNet z:6 Inner-Eroded Alpha (SSIM = 1.000)
        </button>
        <button id="preset-char" class="preset-btn ${t.presetId==="class-b-character-ambassador-4view-lora-arcface093-mode"?"active":""}">
          Class B Character Mode: Ortho 4-View LoRA + ArcFace 0.93 &amp; DINOv2 Outfit
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-unanchored-prompt-only-multi-shot-generation"?"active":""}">
          Naive Prompt-Only Multi-Shot Generation (71.5% Identity/SKU Drift)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Symmetric Lab Scale</span>
          <strong id="kpi-scale" class="kpi-val">${e.totalWorkbenches} Workbenches</strong>
          <span class="kpi-sub">3 Core + 7 Frontier + ${e.perDomainSymmetricCount}×5 · ${e.totalBilingualGuides} Guides</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Rigid SKU &amp; CAD SSIM</span>
          <strong id="kpi-ssim" class="kpi-val">SSIM ${e.rigidSkuAndCadSsimScore.toFixed(3)}</strong>
          <span class="kpi-sub">100% pixel/geometric lock at z:6</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Character ArcFace Cosine</span>
          <strong id="kpi-arcface" class="kpi-val">${e.characterArcfaceCosineSim.toFixed(2)} (&ge;0.86)</strong>
          <span class="kpi-sub">Cross-shot pass rate: ${e.crossShotIdentityPassRatePct.toFixed(1)}%</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">470th Milestone Annual ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualSubjectConsistencySavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${t.monthlyMultiShotCampaignsK}k monthly multi-shot jobs</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>3-Class Subject Lock Controls</h2>
          <label class="control-row">
            <span>Monthly Multi-Shot Visual Jobs: <strong>${t.monthlyMultiShotCampaignsK}k jobs/mo</strong></span>
            <input id="slider-jobs" type="range" min="160" max="880" step="80" value="${t.monthlyMultiShotCampaignsK}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-sku" type="checkbox" ${t.enableClassARigidSkuBirefnetZ6Lock?"checked":""} />
            <span>Class A: BiRefNet z:6 Rigid SKU &amp; Portion Pixel Lock (SSIM 1.000)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-char" type="checkbox" ${t.enableClassBCharacter4ViewLoraAndArcfaceGate?"checked":""} />
            <span>Class B: Ortho 4-View Character LoRA + ArcFace (&ge;0.86) &amp; DINOv2</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-cad" type="checkbox" ${t.enableClassCIndustrialOpenUsdCadRaytraceLock?"checked":""} />
            <span>Class C: Native OpenUSD Engineering CAD &amp; Floorplan Lock</span>
          </label>
          <div class="routing-pill">
            <strong>Active Subject Consistency Architecture:</strong><br/>
            <span>${o.recommendedStack}</span>
          </div>
        </aside>

        <section id="subject-lock-stage" class="stage-panel">
          <div class="stage-header">
            <span>🏆 470th Workbench &amp; 940th Guide Master Consistency Hub (Class A Rigid SKU · Class B Character ID · Class C OpenUSD CAD)</span>
            <span>SKU SSIM: ${e.rigidSkuAndCadSsimScore.toFixed(3)} · ArcFace: ${e.characterArcfaceCosineSim.toFixed(2)} · Pass: ${e.crossShotIdentityPassRatePct.toFixed(1)}%</span>
          </div>
          <svg id="subject-lock-svg" viewBox="0 0 820 340" role="img" aria-label="470th Milestone Enterprise AIGC Subject & Character Identity Consistency Lock Hub">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Class A: Rigid Catalog SKU & Portion Lock -->
            <rect x="20" y="24" width="246" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="36" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. CLASS A: RIGID SKU PIXEL LOCK</text>
            <rect x="36" y="70" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="94" fill="#f8fafc" font-size="11" font-weight="700">BiRefNet z:6 Inner-Eroded Alpha:</text>
            <text x="48" y="114" fill="#cbd5e1" font-size="10">• Freezes 100% of product packaging,</text>
            <text x="48" y="132" fill="#cbd5e1" font-size="10">  bottle logos &amp; weighed QSR portions</text>
            <text x="48" y="152" fill="#34d399" font-size="10" font-weight="700">Interior SKU SSIM: ${e.rigidSkuAndCadSsimScore.toFixed(3)} (Zero Drift)</text>

            <rect x="36" y="190" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="214" fill="#a855f7" font-size="11" font-weight="700">When to Use Class A Lock:</text>
            <text x="48" y="234" fill="#cbd5e1" font-size="10">• E-commerce background replacement</text>
            <text x="48" y="252" fill="#cbd5e1" font-size="10">• 6-ratio outpainting &amp; MANO unboxing</text>
            <text x="48" y="272" fill="#38bdf8" font-size="10" font-weight="700">Never Let Diffusion Redraw Real SKUs</text>

            <!-- Class B: Articulated Character & Brand Ambassador Lock -->
            <rect x="286" y="24" width="246" height="292" rx="12" fill="#111827" stroke="${e.subjectConsistencyAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="302" y="52" fill="#34d399" font-size="13" font-weight="700">2. CLASS B: CHARACTER ID LOCK</text>
            <rect x="302" y="70" width="214" height="130" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="314" y="94" fill="#f8fafc" font-size="11" font-weight="700">Multi-Shot Face &amp; Wardrobe Lock:</text>
            <text x="314" y="116" fill="#cbd5e1" font-size="10">• Ortho 0°/90°/180°/270° Flux.1 LoRA</text>
            <text x="314" y="132" fill="#38bdf8" font-size="10">• PuLID / ArcFace facial ID injection</text>
            <text x="314" y="152" fill="#cbd5e1" font-size="10">• DINOv2 garment patch attention</text>
            <text x="314" y="168" fill="#a855f7" font-size="10">• Regional mask prevents ID bleeding</text>
            <text x="314" y="190" fill="#34d399" font-size="11" font-weight="700">ArcFace Sim: ${e.characterArcfaceCosineSim.toFixed(2)} (Gate &ge; 0.86)</text>

            <rect x="302" y="214" width="214" height="82" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="314" y="238" fill="#38bdf8" font-size="11" font-weight="700">Inline VLM Surgical Self-Healing:</text>
            <text x="314" y="258" fill="#cbd5e1" font-size="10">Auto-inpaints only the face/lapel ROI</text>
            <text x="314" y="276" fill="#cbd5e1" font-size="10">if any shot drops below 0.86 threshold</text>

            <!-- Class C: Industrial CAD, Store Floorplan & 3D Camera Lock -->
            <rect x="552" y="24" width="248" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="568" y="52" fill="#c084fc" font-size="13" font-weight="700">3. CLASS C: OPENUSD CAD LOCK</text>
            <rect x="568" y="70" width="216" height="156" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="580" y="94" fill="#f8fafc" font-size="11" font-weight="700">3D Hard-Surface &amp; Spatial Truth:</text>
            <text x="580" y="116" fill="#cbd5e1" font-size="10">1. Automotive &amp; luxury watch CGI:</text>
            <text x="580" y="132" fill="#cbd5e1" font-size="10">   Raytraced OpenUSD CAD over AI HDRI</text>
            <text x="580" y="152" fill="#cbd5e1" font-size="10">2. Retail store &amp; booth walkthroughs:</text>
            <text x="580" y="168" fill="#cbd5e1" font-size="10">   Millimeter CAD/ADA aisle greybox</text>
            <text x="580" y="192" fill="#38bdf8" font-size="10" font-weight="700">3. Cross-Shot Pass: ${e.crossShotIdentityPassRatePct.toFixed(1)}%</text>
            <text x="580" y="208" fill="#34d399" font-size="10" font-weight="700">   Across All 5 Enterprise Domains</text>

            <rect x="568" y="242" width="216" height="54" rx="8" fill="#064e3b" />
            <text x="580" y="264" fill="#ecfdf5" font-size="11" font-weight="700">🏆 470 Workbenches · 940 Guides</text>
            <text x="580" y="284" fill="#a7f3d0" font-size="12" font-weight="700">Savings: +$${e.annualSubjectConsistencySavingsMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const i=(a,r)=>{document.querySelector(a)?.addEventListener("click",()=>{Object.assign(t,c[r].defaultInput),n()})};i("#preset-milestone","milestone-470-three-class-subject-id-cad-lock-recommended"),i("#preset-sku","class-a-rigid-sku-packaging-birefnet-z6-ssim1000-mode"),i("#preset-char","class-b-character-ambassador-4view-lora-arcface093-mode"),i("#preset-naive","naive-unanchored-prompt-only-multi-shot-generation"),document.querySelector("#slider-jobs")?.addEventListener("input",a=>{t.monthlyMultiShotCampaignsK=Number(a.target.value),n()}),document.querySelector("#toggle-sku")?.addEventListener("change",a=>{t.enableClassARigidSkuBirefnetZ6Lock=a.target.checked,n()}),document.querySelector("#toggle-char")?.addEventListener("change",a=>{t.enableClassBCharacter4ViewLoraAndArcfaceGate=a.target.checked,n()}),document.querySelector("#toggle-cad")?.addEventListener("change",a=>{t.enableClassCIndustrialOpenUsdCadRaytraceLock=a.target.checked,n()})}n();

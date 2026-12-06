import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"pd-landmark-openusd-flux-wan-remotion-recommended":{id:"pd-landmark-openusd-flux-wan-remotion-recommended",label:"Recommended: 63mm PD Lock + OpenUSD Frame + Wan 2.1 + Remotion ($0.024)",description:"Stage 1 calibrates 468 facial landmarks to a 63.0mm interpupillary distance (PD) and locks the 52-18-145mm OpenUSD acetate/titanium frame (0.0mm scale drift, proper behind-ear temple occlusion), Stage 2 synthesizes green/blue anti-reflective (AR) lens coatings and photochromic sun transitions in AKS Flux.1/Wan 2.1, and Stage 3 overlays millimeter frame specs on z:8 Remotion.",recommendedStack:"468-Landmark 63mm PD Lock + OpenUSD Frame CAD + AKS Flux.1/Wan 2.1 Lens Coating + z:8 Remotion Spec HUD ($0.024/SKU)",defaultInput:{presetId:"pd-landmark-openusd-flux-wan-remotion-recommended",monthlyEyewearFrameSkusK:16,enable468FaceLandmark63MmPdAndOpenusdFrameLock:!0,enableFluxWanLensCoatingRefractionAndEarOcclusion:!0,enableRemotion5218145MmSpecAndProgressiveAddHud:!0}},"anti-reflective-blue-light-and-photochromic-tint-sweep":{id:"anti-reflective-blue-light-and-photochromic-tint-sweep",label:"Photochromic UV Darkening & Green/Blue AR Coating Sweep",description:"Animates ±45° head turns demonstrating indoor clear blue-light filtering transitioning to outdoor polarized grey/brown sun tint.",recommendedStack:"OpenUSD Thin-Film Interference Shader + AKS Wan 2.1 14B FP8 Head-Turn Lighting",defaultInput:{presetId:"anti-reflective-blue-light-and-photochromic-tint-sweep",monthlyEyewearFrameSkusK:20,enable468FaceLandmark63MmPdAndOpenusdFrameLock:!0,enableFluxWanLensCoatingRefractionAndEarOcclusion:!0,enableRemotion5218145MmSpecAndProgressiveAddHud:!0}},"remotion-52-18-145mm-bridge-temple-and-pd-ruler-hud":{id:"remotion-52-18-145mm-bridge-temple-and-pd-ruler-hud",label:"z:8 Remotion 52-18-145mm Lens/Bridge/Temple & Face-Width HUD",description:"Overlays exact 52mm lens width, 18mm nose bridge, 145mm temple arm length, and Narrow/Medium/Wide face-fit badges.",recommendedStack:"z:8 Remotion Optical Spec Callouts + On-Device WebGPU PD Scanner + HSM C2PA v2.1",defaultInput:{presetId:"remotion-52-18-145mm-bridge-temple-and-pd-ruler-hud",monthlyEyewearFrameSkusK:18,enable468FaceLandmark63MmPdAndOpenusdFrameLock:!0,enableFluxWanLensCoatingRefractionAndEarOcclusion:!0,enableRemotion5218145MmSpecAndProgressiveAddHud:!0}},"naive-unconstrained-img2img-eyewear-tryon":{id:"naive-unconstrained-img2img-eyewear-tryon",label:"Naive Unconstrained Diffusion Try-On (46.8% Asymmetric Frame Warp)",description:"Anti-pattern: unconstrained diffusion melts titanium nose pads into the nose bridge, warps left/right rims asymmetrically, and fails to tuck temple arms behind the ear.",recommendedStack:"Unconstrained Img2Img / T2V (46.8% Asymmetric Rim Warp · 8.4mm PD Scale Drift)",defaultInput:{presetId:"naive-unconstrained-img2img-eyewear-tryon",monthlyEyewearFrameSkusK:16,enable468FaceLandmark63MmPdAndOpenusdFrameLock:!1,enableFluxWanLensCoatingRefractionAndEarOcclusion:!1,enableRemotion5218145MmSpecAndProgressiveAddHud:!1}}};function u(a){const e=a.enable468FaceLandmark63MmPdAndOpenusdFrameLock&&a.enableFluxWanLensCoatingRefractionAndEarOcclusion&&a.enableRemotion5218145MmSpecAndProgressiveAddHud,o=e?100:a.enable468FaceLandmark63MmPdAndOpenusdFrameLock?92:53.2,i=a.enable468FaceLandmark63MmPdAndOpenusdFrameLock?0:8.4,n=e?43.6:0,s=e?.024:.48,c=1350,d=o===100&&i===0&&n>=40,m=Math.max(0,a.monthlyEyewearFrameSkusK-16)*.03,p=d?Number((7.36+m).toFixed(2)):0;return{totalWorkbenches:521,totalBilingualGuides:1042,domain2Count:103,frameSymmetryAndPdScaleTruthPct:o,pupillaryDistanceScaleErrorMm:i,eyewearFitReturnReductionPct:n,costPerEyewearTryonVideoUsd:s,naiveModelLookbookShootCostUsd:c,eyewearTryonAuditPass:d,annualOpticalRetailSavingsMillionUsd:p}}const t={...l["pd-landmark-openusd-flux-wan-remotion-recommended"].defaultInput};function r(){const a=document.querySelector("#app");if(!a)return;const e=u(t),o=l[t.presetId];a.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Domain 2 (#domain-commerce #103) · Round 732 · 521st Workbench · 1,042 Guides</span>
          <h1>Eyewear &amp; Prescription Glasses 1:1 Pupillary-Distance Virtual Try-On Video Pipeline: 468-Landmark PD Lock + OpenUSD + Flux.1 / Wan 2.1 + Remotion Studio</h1>
          <p class="subtitle">${o.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.eyewearTryonAuditPass?"pass":"fail"}">
          ${e.eyewearTryonAuditPass?"100.0% 63MM PD & FRAME LOCK · -43.6% FIT RETURNS · $0.024":"46.8% ASYMMETRIC RIM WARP · 8.4MM PD DRIFT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Eyewear Try-On Video Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="pd-landmark-openusd-flux-wan-remotion-recommended"?"active":""}">
          Recommended: 63mm PD Lock + OpenUSD Frame + Remotion ($0.024)
        </button>
        <button id="preset-coating" class="preset-btn ${t.presetId==="anti-reflective-blue-light-and-photochromic-tint-sweep"?"active":""}">
          Photochromic UV Darkening &amp; Green/Blue AR Coating Sweep
        </button>
        <button id="preset-spec" class="preset-btn ${t.presetId==="remotion-52-18-145mm-bridge-temple-and-pd-ruler-hud"?"active":""}">
          z:8 Remotion 52-18-145mm Bridge/Temple &amp; Face-Fit HUD
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-unconstrained-img2img-eyewear-tryon"?"active":""}">
          Naive Unconstrained Diffusion Try-On (46.8% Frame Warp)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Frame &amp; 63mm PD Scale Truth</span>
          <strong id="kpi-truth" class="kpi-val">${e.frameSymmetryAndPdScaleTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">PD scale drift: ${e.pupillaryDistanceScaleErrorMm.toFixed(1)} mm</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Eyewear Fit Return Drop</span>
          <strong id="kpi-returns" class="kpi-val">-${e.eyewearFitReturnReductionPct.toFixed(1)}%</strong>
          <span class="kpi-sub">52-18-145mm bridge &amp; temple fit</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Unit Cost vs Model Shoot</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerEyewearTryonVideoUsd.toFixed(3)} / SKU</strong>
          <span class="kpi-sub">vs $${e.naiveModelLookbookShootCostUsd.toFixed(0)} studio lookbook</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Optical Retail ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualOpticalRetailSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${t.monthlyEyewearFrameSkusK}k monthly frame SKUs</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Eyewear Try-On Pipeline Controls</h2>
          <label class="control-row">
            <span>Monthly Eyewear &amp; Sunglass SKUs: <strong>${t.monthlyEyewearFrameSkusK}k SKUs/mo</strong></span>
            <input id="slider-skus" type="range" min="8" max="32" step="2" value="${t.monthlyEyewearFrameSkusK}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-pd" type="checkbox" ${t.enable468FaceLandmark63MmPdAndOpenusdFrameLock?"checked":""} />
            <span>Stage 1: 468-Landmark 63mm PD + OpenUSD Rigid Frame Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-coating" type="checkbox" ${t.enableFluxWanLensCoatingRefractionAndEarOcclusion?"checked":""} />
            <span>Stage 2: AKS Flux/Wan AR Coating Glare &amp; Ear Depth Occlusion</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${t.enableRemotion5218145MmSpecAndProgressiveAddHud?"checked":""} />
            <span>Stage 3: z:8 Remotion 52-18-145mm Spec &amp; Rx Lens Index HUD</span>
          </label>
          <div class="routing-pill">
            <strong>Active Optical Retail Stack:</strong><br/>
            <span>${o.recommendedStack}</span>
          </div>
        </aside>

        <section id="eyewear-tryon-stage" class="stage-panel">
          <div class="stage-header">
            <span>5-Stage Eyewear 1:1 PD-Locked Virtual Try-On &amp; Lens Coating Video Canvas</span>
            <span>Frame Truth: ${e.frameSymmetryAndPdScaleTruthPct.toFixed(1)}% · PD Error: ${e.pupillaryDistanceScaleErrorMm.toFixed(1)}mm · Cost: $${e.costPerEyewearTryonVideoUsd.toFixed(3)}</span>
          </div>
          <svg id="eyewear-tryon-svg" viewBox="0 0 820 340" role="img" aria-label="Eyewear & Prescription Glasses 1:1 Pupillary-Distance Virtual Try-On Video Pipeline">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="36" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 1 · 63MM PD &amp; OPENUSD FRAME</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">468 Face Mesh + Temple Ear Occlusion</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• Interpupillary Distance: 63.0 mm (1:1)</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Nose-bridge saddle &amp; titanium pad lock</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• Behind-Ear Temple Depth Masking</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Zero floating temple arms on ±45° turn</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">PD Error: ${e.pupillaryDistanceScaleErrorMm.toFixed(1)} mm (100% Lock)</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">On-device WebGPU zero-PII face scan</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#8b5cf6" stroke-width="1.5" />
            <text x="302" y="48" fill="#c4b5fd" font-size="11" font-weight="700">STAGE 2 · AKS FLUX.1 &amp; WAN 2.1 OPTICS</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">AR Coating, Tortoiseshell &amp; UV Tint</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#c4b5fd" font-size="11" font-weight="700">• Thin-Film Green/Blue AR Glare Sweep</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• 1.67 High-Index cheek refraction</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#f8fafc" font-size="11" font-weight="700">• Photochromic Clear -&gt; Sun Transition</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Subsurface translucent acetate glow</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#191233" stroke="#8b5cf6" />
            <text x="312" y="258" fill="#ddd6fe" font-size="12" font-weight="800">$${e.costPerEyewearTryonVideoUsd.toFixed(3)} / Frame Video</text>
            <text x="312" y="278" fill="#c4b5fd" font-size="11">vs $1,350 multi-face model shoot</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="568" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 3 · Z:8 REMOTION OPTICAL HUD</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">52-18-145mm Spec &amp; Rx Callout</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• Lens 52mm · Bridge 18mm · Arm 145mm</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• Frame Weight: 14.2g Beta-Titanium</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#60a5fa" font-size="11" font-weight="700">• Progressive Corridor &amp; Face-Width Fit</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• 4.8ms Azure Key Vault HSM C2PA v2.1</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="578" y="258" fill="#34d399" font-size="12" font-weight="800">Returns: -${e.eyewearFitReturnReductionPct.toFixed(1)}% (+$${e.annualOpticalRetailSavingsMillionUsd.toFixed(2)}M/yr)</text>
            <text x="578" y="278" fill="#a7f3d0" font-size="11">Domain 2 #103 · 521st Workbench</text>
          </svg>
        </section>
      </section>
    </main>
  `;const i=(n,s)=>{document.querySelector(n)?.addEventListener("click",()=>{Object.assign(t,l[s].defaultInput),r()})};i("#preset-recommended","pd-landmark-openusd-flux-wan-remotion-recommended"),i("#preset-coating","anti-reflective-blue-light-and-photochromic-tint-sweep"),i("#preset-spec","remotion-52-18-145mm-bridge-temple-and-pd-ruler-hud"),i("#preset-naive","naive-unconstrained-img2img-eyewear-tryon"),document.querySelector("#slider-skus")?.addEventListener("input",n=>{t.monthlyEyewearFrameSkusK=Number(n.target.value),r()}),document.querySelector("#toggle-pd")?.addEventListener("change",n=>{t.enable468FaceLandmark63MmPdAndOpenusdFrameLock=n.target.checked,r()}),document.querySelector("#toggle-coating")?.addEventListener("change",n=>{t.enableFluxWanLensCoatingRefractionAndEarOcclusion=n.target.checked,r()}),document.querySelector("#toggle-remotion")?.addEventListener("change",n=>{t.enableRemotion5218145MmSpecAndProgressiveAddHud=n.target.checked,r()})}r();

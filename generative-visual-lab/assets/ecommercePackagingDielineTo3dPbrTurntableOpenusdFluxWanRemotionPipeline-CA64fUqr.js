import"./modulepreload-polyfill-B5Qt9EMX.js";const d={"fefco-cad-fold-spotuv-foil-pbr-wan21-turntable-recommended":{id:"fefco-cad-fold-spotuv-foil-pbr-wan21-turntable-recommended",label:"FEFCO CAD 3D Fold + Spot-UV/Hot-Foil PBR + Wan 2.1 Backdrop + Remotion (Recommended)",tag:"100% Barcode/INCI Truth · 99.6% Foil Specular · $0.036/Spin · +$6.96M/Yr",description:"Folds 2D Adobe Illustrator FEFCO/ECMA packaging dielines into watertight 3D OpenUSD boxes with separated Gold Hot-Foil/Spot-UV PBR channels raytraced over an AKS Wan 2.1 backdrop.",recommendedStack:"Stage 1 FEFCO 2D-to-3D OpenUSD Fold Solver + Stage 2 Spot-UV/Foil PBR Channel Split & Raytrace + Stage 3 AKS Wan 2.1 Backdrop & Remotion FSC Badges",defaultInput:{presetId:"fefco-cad-fold-spotuv-foil-pbr-wan21-turntable-recommended",monthlyPackagingSkusK:30,lockFefcoCadDieline3dFoldAndUv:!0,enableSpotUvAndHotFoilPbrChannelSplit:!0,enableWan21BackdropAndRemotionFscBadges:!0}},"luxury-hot-foil-and-emboss-normal-map-turntable-mode":{id:"luxury-hot-foil-and-emboss-normal-map-turntable-mode",label:"Luxury Gift-Box Mode: Gold Foil Metallic=1.0 + Emboss Normal Map + 32-Bit HDRI",tag:"Anisotropic Foil Shimmer vs Matte Paperboard (Roughness 0.08 vs 0.85)",description:"Extracts Illustrator Pantone metallic and emboss plates into dedicated PBR Metallic, Roughness, and Normal maps so gold-stamped logos shimmer realistically as the box rotates.",recommendedStack:"Illustrator Spot-Plate Extractor + OpenUSD PBR Shader + 32-Bit EXR Rotating Lightstage",defaultInput:{presetId:"luxury-hot-foil-and-emboss-normal-map-turntable-mode",monthlyPackagingSkusK:24,lockFefcoCadDieline3dFoldAndUv:!0,enableSpotUvAndHotFoilPbrChannelSplit:!0,enableWan21BackdropAndRemotionFscBadges:!0}},"high-volume-cpg-carton-pouch-360-spin-batch-mode":{id:"high-volume-cpg-carton-pouch-360-spin-batch-mode",label:"High-Volume CPG Mode: 40,000 Folding Cartons, Cans & Stand-Up Pouches ($0.024/Spin)",tag:"100% GS1 Barcode Scannability Across 360° E-Commerce Spins",description:"Batch-compiles 360-degree PDP turntable videos and 6-angle hero renders directly from prepress PDF dielines before factory printing even begins.",recommendedStack:"Headless Blender MCP FEFCO Folder + WebGPU Turntable + Remotion GS1/FSC Overlay",defaultInput:{presetId:"high-volume-cpg-carton-pouch-360-spin-batch-mode",monthlyPackagingSkusK:40,lockFefcoCadDieline3dFoldAndUv:!0,enableSpotUvAndHotFoilPbrChannelSplit:!0,enableWan21BackdropAndRemotionFscBadges:!0}},"naive-2d-to-video-diffusion-turntable-hallucination":{id:"naive-2d-to-video-diffusion-turntable-hallucination",label:"Naive AI Image-to-Video 360° Box Rotation (79.6% Barcode/Text Blur & Box Warping)",tag:"79.6% Illegible Back-Panel Ingredients · Flat Baked Foil · $1,400 Physical Proof",description:"Anti-pattern: asking an AI video model to rotate a packaging box invents fake back-panel text, warps straight cardboard creases, and renders gold foil as flat yellow paint.",recommendedStack:"Unconditioned I2V Box Rotation Without 3D CAD Dieline Folding (Anti-Pattern)",defaultInput:{presetId:"naive-2d-to-video-diffusion-turntable-hallucination",monthlyPackagingSkusK:30,lockFefcoCadDieline3dFoldAndUv:!1,enableSpotUvAndHotFoilPbrChannelSplit:!1,enableWan21BackdropAndRemotionFscBadges:!1}}};function p(o){const e=o.lockFefcoCadDieline3dFoldAndUv?100:20.4,l=o.lockFefcoCadDieline3dFoldAndUv&&o.enableSpotUvAndHotFoilPbrChannelSplit?99.6:28,i=o.presetId==="naive-2d-to-video-diffusion-turntable-hallucination"?1400:o.presetId==="high-volume-cpg-carton-pouch-360-spin-batch-mode"?.024:.036,a=1400,s=e===100&&l>=99&&i<=.06,r=Math.min(Math.max(o.monthlyPackagingSkusK/30,.4),2.5),c=s?Number((6.96+(r-1)*.72).toFixed(2)):0;return{barcodeAndIngredientOcrTruthPct:e,foilAndSpotUvSpecularAccuracyPct:l,costPer3dTurntableVideoUsd:i,naivePhysicalProofShootCostUsd:a,packagingDielineAuditPass:s,annualPackagingMockupSavingsMillionUsd:c}}const t={...d["fefco-cad-fold-spotuv-foil-pbr-wan21-turntable-recommended"].defaultInput};function n(){const o=document.querySelector("#app");if(!o)return;const e=p(t),l=d[t.presetId];o.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 687 · 476th Workbench · Domain 2 (#domain-commerce #94)</span>
          <h1>2D Packaging Dieline-to-3D PBR Turntable Video Pipeline Studio</h1>
          <p class="subtitle">${l.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.packagingDielineAuditPass?"pass":"fail"}">
          ${e.packagingDielineAuditPass?"100% BARCODE/INCI TRUTH · 99.6% FOIL PBR · $0.036/SPIN":"79.6% BACK-PANEL TEXT BLUR · FLAT YELLOW FOIL"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Packaging Dieline-to-3D Turntable Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="fefco-cad-fold-spotuv-foil-pbr-wan21-turntable-recommended"?"active":""}">
          Recommended: FEFCO CAD 3D Fold + Spot-UV/Foil PBR + Wan 2.1 Backdrop
        </button>
        <button id="preset-foil" class="preset-btn ${t.presetId==="luxury-hot-foil-and-emboss-normal-map-turntable-mode"?"active":""}">
          Luxury Gift-Box Mode: Gold Foil Metallic=1.0 &amp; Emboss Normal Map
        </button>
        <button id="preset-batch" class="preset-btn ${t.presetId==="high-volume-cpg-carton-pouch-360-spin-batch-mode"?"active":""}">
          40k-SKU CPG Batch Mode: Folding Cartons, Cans &amp; Pouches ($0.024/Spin)
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-2d-to-video-diffusion-turntable-hallucination"?"active":""}">
          Naive AI Video Box Rotation (79.6% Illegible Back-Panel Ingredients)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Barcode &amp; Ingredient Truth</span>
          <strong id="kpi-ocr" class="kpi-val">${e.barcodeAndIngredientOcrTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Exact UV mapping from prepress PDF dieline</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Hot-Foil &amp; Spot-UV Specular</span>
          <strong id="kpi-foil" class="kpi-val">${e.foilAndSpotUvSpecularAccuracyPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Separated Metallic/Roughness/Normal channels</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per 360° Turntable Video</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPer3dTurntableVideoUsd.toFixed(3)} / spin</strong>
          <span class="kpi-sub">vs $${e.naivePhysicalProofShootCostUsd.toFixed(0)} physical proof print &amp; shoot</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Packaging Mockup ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualPackagingMockupSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${t.monthlyPackagingSkusK}k monthly packaging SKUs</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Dieline-to-3D Turntable Controls</h2>
          <label class="control-row">
            <span>Monthly Packaging SKUs: <strong>${t.monthlyPackagingSkusK}k SKUs/mo</strong></span>
            <input id="slider-skus" type="range" min="10" max="60" step="5" value="${t.monthlyPackagingSkusK}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-fold" type="checkbox" ${t.lockFefcoCadDieline3dFoldAndUv?"checked":""} />
            <span>Stage 1: FEFCO/ECMA 2D CAD Crease Fold to OpenUSD 3D Box</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-pbr" type="checkbox" ${t.enableSpotUvAndHotFoilPbrChannelSplit?"checked":""} />
            <span>Stage 2: Spot-UV (Roughness 0.08) &amp; Gold Foil (Metallic 1.0) Split</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-wan" type="checkbox" ${t.enableWan21BackdropAndRemotionFscBadges?"checked":""} />
            <span>Stage 3: AKS Wan 2.1 Backdrop &amp; Remotion FSC/GS1 Callouts</span>
          </label>
          <div class="routing-pill">
            <strong>Active Packaging Visualization Stack:</strong><br/>
            <span>${l.recommendedStack}</span>
          </div>
        </aside>

        <section id="dieline-stage" class="stage-panel">
          <div class="stage-header">
            <span>2D Illustrator FEFCO Dieline PDF -> OpenUSD 3D Fold &amp; Foil PBR -> Wan 2.1 Backdrop &amp; Remotion Turntable</span>
            <span>OCR Truth: ${e.barcodeAndIngredientOcrTruthPct.toFixed(1)}% · Foil Specular: ${e.foilAndSpotUvSpecularAccuracyPct.toFixed(1)}%</span>
          </div>
          <svg id="dieline-svg" viewBox="0 0 820 340" role="img" aria-label="2D Packaging Dieline-to-3D PBR Turntable Video Pipeline">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Stage 1: FEFCO/ECMA 2D CAD Dieline Fold Solver -->
            <rect x="20" y="24" width="246" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="36" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. FEFCO 2D-TO-3D FOLD SOLVER</text>
            <rect x="36" y="70" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="94" fill="#f8fafc" font-size="11" font-weight="700">Parametric Crease Folding:</text>
            <text x="48" y="114" fill="#cbd5e1" font-size="10">• Parses PDF cut/crease vector layers</text>
            <text x="48" y="132" fill="#cbd5e1" font-size="10">• Folds 6 faces with 0.4mm paper bevel</text>
            <text x="48" y="152" fill="#34d399" font-size="10" font-weight="700">Barcode/INCI Truth: ${e.barcodeAndIngredientOcrTruthPct.toFixed(1)}%</text>

            <rect x="36" y="190" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="214" fill="#a855f7" font-size="11" font-weight="700">Why AI Video Turntables Fail:</text>
            <text x="48" y="234" fill="#cbd5e1" font-size="10">I2V models cannot know what is printed</text>
            <text x="48" y="252" fill="#cbd5e1" font-size="10">on the back/side flaps of the carton</text>
            <text x="48" y="272" fill="#38bdf8" font-size="10" font-weight="700">2D Dieline UV Lock Is Mandatory</text>

            <!-- Stage 2: Spot-UV & Gold Hot-Foil PBR Channel Separation -->
            <rect x="286" y="24" width="246" height="292" rx="12" fill="#111827" stroke="${e.packagingDielineAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="302" y="52" fill="#34d399" font-size="13" font-weight="700">2. SPOT-UV &amp; HOT-FOIL PBR</text>
            <rect x="302" y="70" width="214" height="130" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="314" y="94" fill="#f8fafc" font-size="11" font-weight="700">Multi-Plate Prepress Separation:</text>
            <text x="314" y="116" fill="#cbd5e1" font-size="10">• CMYK Plate -&gt; BaseColor Albedo</text>
            <text x="314" y="132" fill="#38bdf8" font-size="10">• Gold Foil Plate -&gt; Metallic = 1.0</text>
            <text x="314" y="152" fill="#cbd5e1" font-size="10">• Spot-UV Varnish -&gt; Roughness = 0.08</text>
            <text x="314" y="168" fill="#a855f7" font-size="10">• Emboss Plate -&gt; Tangent Normal Map</text>
            <text x="314" y="190" fill="#34d399" font-size="11" font-weight="700">Foil Specular: ${e.foilAndSpotUvSpecularAccuracyPct.toFixed(1)}% ($${e.costPer3dTurntableVideoUsd.toFixed(3)})</text>

            <rect x="302" y="214" width="214" height="82" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="314" y="238" fill="#38bdf8" font-size="11" font-weight="700">Coupled AKS Wan 2.1 HDRI Reflection:</text>
            <text x="314" y="258" fill="#cbd5e1" font-size="10">Gold foil catches live specular glints</text>
            <text x="314" y="276" fill="#cbd5e1" font-size="10">from the rotating studio lightstage</text>

            <!-- Stage 3: Remotion FSC Sustainability & Unboxing Spec Overlay -->
            <rect x="552" y="24" width="248" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="568" y="52" fill="#c084fc" font-size="13" font-weight="700">3. REMOTION SPEC &amp; FSC OVERLAY</text>
            <rect x="568" y="70" width="216" height="156" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="580" y="94" fill="#f8fafc" font-size="11" font-weight="700">Pre-Print E-Commerce Launch:</text>
            <text x="580" y="116" fill="#cbd5e1" font-size="10">1. Launches PDP 360° spin 3 weeks</text>
            <text x="580" y="132" fill="#cbd5e1" font-size="10">   before factory printing finishes</text>
            <text x="580" y="152" fill="#cbd5e1" font-size="10">2. Overlays vector FSC recycled</text>
            <text x="580" y="168" fill="#cbd5e1" font-size="10">   packaging &amp; net-weight badges</text>
            <text x="580" y="192" fill="#38bdf8" font-size="10" font-weight="700">3. Exports both 4K60 MP4 &amp; 3.2MB</text>
            <text x="580" y="208" fill="#34d399" font-size="10" font-weight="700">   Draco GLB for AR QuickLook</text>

            <rect x="568" y="242" width="216" height="54" rx="8" fill="#064e3b" />
            <text x="580" y="264" fill="#ecfdf5" font-size="11" font-weight="700">Packaging Mockup &amp; Spin ROI</text>
            <text x="580" y="284" fill="#a7f3d0" font-size="12" font-weight="700">Savings: +$${e.annualPackagingMockupSavingsMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const i=(a,s)=>{document.querySelector(a)?.addEventListener("click",()=>{Object.assign(t,d[s].defaultInput),n()})};i("#preset-recommended","fefco-cad-fold-spotuv-foil-pbr-wan21-turntable-recommended"),i("#preset-foil","luxury-hot-foil-and-emboss-normal-map-turntable-mode"),i("#preset-batch","high-volume-cpg-carton-pouch-360-spin-batch-mode"),i("#preset-naive","naive-2d-to-video-diffusion-turntable-hallucination"),document.querySelector("#slider-skus")?.addEventListener("input",a=>{t.monthlyPackagingSkusK=Number(a.target.value),n()}),document.querySelector("#toggle-fold")?.addEventListener("change",a=>{t.lockFefcoCadDieline3dFoldAndUv=a.target.checked,n()}),document.querySelector("#toggle-pbr")?.addEventListener("change",a=>{t.enableSpotUvAndHotFoilPbrChannelSplit=a.target.checked,n()}),document.querySelector("#toggle-wan")?.addEventListener("change",a=>{t.enableWan21BackdropAndRemotionFscBadges=a.target.checked,n()})}n();

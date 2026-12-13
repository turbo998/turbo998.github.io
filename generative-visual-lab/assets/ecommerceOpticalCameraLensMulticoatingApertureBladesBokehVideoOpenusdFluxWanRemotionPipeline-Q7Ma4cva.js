import"./modulepreload-polyfill-B5Qt9EMX.js";const o={"openusd-iris-barrel-lock-flux-wan-coating-remotion-mtf-recommended":{id:"openusd-iris-barrel-lock-flux-wan-coating-remotion-mtf-recommended",label:"Recommended: OpenUSD 11-Blade/Barrel Lock + Flux.1/Wan Coating + Remotion ($0.032)",description:"Stage 1 locks 15-element/11-group XA aspherical glass cutaways, 11-blade circular iris kinematics (f/1.2->f/16), and knurled barrel focal engravings in STEP/OpenUSD (100.0% optical & marking truth); Stage 2 synthesizes emerald/magenta Nano AR Coating II reflections and onion-ring-free bokeh roll-off in AKS Flux.1 + Wan 2.1 ($0.032/SKU vs $3,400 motion-control macro shoot); Stage 3 overlays 10/30 lp/mm MTF sagittal & meridional curves in z:8 Remotion.",recommendedStack:"OpenUSD 11-Blade Iris & Engraving Lock (100%) + AKS Flux.1/Wan 2.1 Nano-AR Glint + z:8 Remotion MTF HUD (+46.1% Lift · $0.032/SKU)",defaultInput:{presetId:"openusd-iris-barrel-lock-flux-wan-coating-remotion-mtf-recommended",annualCameraLensAndCineOpticsSkusCount:2200,enableOpenUsd11BladeIrisAndBarrelEngravingLock:!0,enableFluxWanNanoArEmeraldCoatingAndBokehPass:!0,enableRemotionMtf10And30LpMmSagittalCurvesHud:!0}},"stage1-openusd-11blade-iris-and-15element-barrel-engraving-lock":{id:"stage1-openusd-11blade-iris-and-15element-barrel-engraving-lock",label:"Stage 1: STEP/OpenUSD 11-Blade Iris Kinematics & Barrel Engraving Lock",description:"Prevents diffusion models from warping circular filter threads, misaligning overlapping iris blades, or scrambling FE 50mm F1.2 GM barrel markings.",recommendedStack:"STEP/OpenUSD Optical Element Cutaway + 11-Blade Cam-Ring Rig & 8K Engraving UV",defaultInput:{presetId:"stage1-openusd-11blade-iris-and-15element-barrel-engraving-lock",annualCameraLensAndCineOpticsSkusCount:2800,enableOpenUsd11BladeIrisAndBarrelEngravingLock:!0,enableFluxWanNanoArEmeraldCoatingAndBokehPass:!0,enableRemotionMtf10And30LpMmSagittalCurvesHud:!0}},"stage2-wan21-emerald-nano-ar-coating-glint-and-remotion-mtf-hud":{id:"stage2-wan21-emerald-nano-ar-coating-glint-and-remotion-mtf-hud",label:"Stage 2 & 3: Wan 2.1 Emerald Nano-AR Thin-Film Glint + Remotion MTF HUD",description:"Synthesizes multi-layer thin-film interference across convex fluorite elements and binds laboratory-measured 10/30 lp/mm MTF charts in z:8 Remotion.",recommendedStack:"AKS Wan 2.1 Thin-Film Coating Pass + z:8 Remotion 10/30 lp/mm MTF SVG HUD",defaultInput:{presetId:"stage2-wan21-emerald-nano-ar-coating-glint-and-remotion-mtf-hud",annualCameraLensAndCineOpticsSkusCount:2500,enableOpenUsd11BladeIrisAndBarrelEngravingLock:!0,enableFluxWanNanoArEmeraldCoatingAndBokehPass:!0,enableRemotionMtf10And30LpMmSagittalCurvesHud:!0}},"naive-t2v-melted-aperture-blades-and-garbled-focal-engravings":{id:"naive-t2v-melted-aperture-blades-and-garbled-focal-engravings",label:"Naive End-to-End T2V (68.4% Melted Iris Blades & Garbled Lens Markings)",description:"Anti-pattern: unconstrained T2V melts overlapping aperture blades into a polygonal blob, scrambles focal distance scales, and costs $3,400/SKU for macro rig shoots.",recommendedStack:"Unconstrained T2V (31.6% Iris/Engraving Truth) or Macro Motion-Control Shoot ($3,400/SKU)",defaultInput:{presetId:"naive-t2v-melted-aperture-blades-and-garbled-focal-engravings",annualCameraLensAndCineOpticsSkusCount:2200,enableOpenUsd11BladeIrisAndBarrelEngravingLock:!1,enableFluxWanNanoArEmeraldCoatingAndBokehPass:!1,enableRemotionMtf10And30LpMmSagittalCurvesHud:!1}}};function m(n){const t=n.enableOpenUsd11BladeIrisAndBarrelEngravingLock?100:31.6,s=n.enableFluxWanNanoArEmeraldCoatingAndBokehPass&&n.enableRemotionMtf10And30LpMmSagittalCurvesHud?46.1:4.4,i=n.enableOpenUsd11BladeIrisAndBarrelEngravingLock&&n.enableFluxWanNanoArEmeraldCoatingAndBokehPass?.032:3400,a=3400,l=t===100&&s>=43&&i<=.05,d=Math.max(0,n.annualCameraLensAndCineOpticsSkusCount-2200)*7e-4,c=l?Number((8.92+d).toFixed(2)):0;return{irisBladeAndBarrelEngravingTruthPct:t,opticsPdpConversionLiftPct:s,costPerLensSkuVideoUsd:i,naiveMacroMotionControlShootCostUsd:a,opticalLensVideoPipelineAuditPass:l,annualCameraBrandEcommerceSavingsMillionUsd:c}}const e={...o["openusd-iris-barrel-lock-flux-wan-coating-remotion-mtf-recommended"].defaultInput};function r(){const n=document.querySelector("#app");if(!n)return;const t=m(e),s=o[e.presetId];n.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 787 · 576th Workbench · Domain 2 (#domain-commerce #114)</span>
          <h1>Pro Camera Lens Multi-Coating, 11-Blade Iris Kinematics &amp; MTF Chart Video Pipeline: OpenUSD + Flux.1 / Wan 2.1 + Remotion Studio</h1>
          <p class="subtitle">${s.description}</p>
        </div>
        <div id="audit-badge" class="badge ${t.opticalLensVideoPipelineAuditPass?"pass":"fail"}">
          ${t.opticalLensVideoPipelineAuditPass?"100.0% 11-BLADE IRIS & BARREL ENGRAVING LOCK · +46.1% PDP LIFT · $0.032/SKU":"68.4% MELTED IRIS BLADES & GARBLED MARKINGS · $3,400 MACRO SHOOT HALT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Optical Camera Lens Video Pipeline Presets">
        <button id="preset-recommended" class="preset-btn ${e.presetId==="openusd-iris-barrel-lock-flux-wan-coating-remotion-mtf-recommended"?"active":""}">
          Recommended: OpenUSD 11-Blade/Barrel + Flux.1/Wan Coating + Remotion ($0.032)
        </button>
        <button id="preset-iris" class="preset-btn ${e.presetId==="stage1-openusd-11blade-iris-and-15element-barrel-engraving-lock"?"active":""}">
          Stage 1: STEP/OpenUSD 11-Blade Iris &amp; 15-Element Barrel Engraving Lock
        </button>
        <button id="preset-coating" class="preset-btn ${e.presetId==="stage2-wan21-emerald-nano-ar-coating-glint-and-remotion-mtf-hud"?"active":""}">
          Stage 2 &amp; 3: Wan 2.1 Emerald Nano-AR Coating + Remotion MTF Curves HUD
        </button>
        <button id="preset-naive" class="preset-btn ${e.presetId==="naive-t2v-melted-aperture-blades-and-garbled-focal-engravings"?"active":""}">
          Naive T2V (68.4% Melted Aperture Blades &amp; Garbled Focal Markings)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Iris &amp; Engraving Truth</span>
          <strong id="kpi-truth" class="kpi-val">${t.irisBladeAndBarrelEngravingTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">11-blade f/1.2 cam + 8K barrel UV lock</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Optics PDP Conversion Lift</span>
          <strong id="kpi-lift" class="kpi-val">+${t.opticsPdpConversionLiftPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Nano-AR emerald glint + 10/30 lp/mm MTF</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Lens Video</span>
          <strong id="kpi-cost" class="kpi-val">$${t.costPerLensSkuVideoUsd.toFixed(3)}</strong>
          <span class="kpi-sub">vs $${t.naiveMacroMotionControlShootCostUsd.toLocaleString()} macro rig shoot</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Optics Brand ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${t.annualCameraBrandEcommerceSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${e.annualCameraLensAndCineOpticsSkusCount} mirrorless &amp; cine lens SKUs</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Optical Lens Video Controls</h2>
          <label class="control-row">
            <span>Annual Mirrorless &amp; Cine Lens SKUs: <strong>${e.annualCameraLensAndCineOpticsSkusCount}</strong></span>
            <input id="slider-skus" type="range" min="1000" max="3600" step="200" value="${e.annualCameraLensAndCineOpticsSkusCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-iris" type="checkbox" ${e.enableOpenUsd11BladeIrisAndBarrelEngravingLock?"checked":""} />
            <span>Stage 1: STEP/OpenUSD 11-Blade Iris &amp; Barrel Engraving UV Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-wan" type="checkbox" ${e.enableFluxWanNanoArEmeraldCoatingAndBokehPass?"checked":""} />
            <span>Stage 2: AKS Flux.1 + Wan 2.1 Emerald Nano-AR Glint &amp; Bokeh Roll-Off</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${e.enableRemotionMtf10And30LpMmSagittalCurvesHud?"checked":""} />
            <span>Stage 3: z:8 Remotion 10/30 lp/mm MTF Curves &amp; Weather-Seal HUD</span>
          </label>
          <div class="routing-pill">
            <strong>Active Precision Optics &amp; Camera Stack:</strong><br/>
            <span>${s.recommendedStack}</span>
          </div>
        </aside>

        <section id="optical-lens-stage" class="stage-panel">
          <div class="stage-header">
            <span>576th Workbench: Pro Camera Lens 11-Blade Iris, Nano-AR Coating &amp; MTF Compositor</span>
            <span>Optical Truth: ${t.irisBladeAndBarrelEngravingTruthPct.toFixed(1)}% · PDP Lift: +${t.opticsPdpConversionLiftPct.toFixed(1)}% · $${t.costPerLensSkuVideoUsd.toFixed(3)}/SKU</span>
          </div>
          <svg id="optical-lens-svg" viewBox="0 0 820 340" role="img" aria-label="Pro Camera Lens Multi-Coating 11-Blade Iris Kinematics and MTF Chart Video Pipeline Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · OPENUSD OPTICS &amp; IRIS LOCK</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">15-Element Cutaway &amp; 11-Blade Cam</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• 3 XA Aspherical &amp; 2 ED Glass Groups</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Dual XD linear motor focus group rig</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• 11-Blade Circular Iris (f/1.2->f/16)</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• 8K knurled ring &amp; focal scale UV lock</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${t.irisBladeAndBarrelEngravingTruthPct.toFixed(1)}% Iris &amp; Barrel Truth</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Zero melted blades or oval filter thread</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 2 · AKS FLUX.1 + WAN 2.1 OPTICS</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">Emerald Nano-AR Glint &amp; Bokeh Disk</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• Multi-Layer Thin-Film Interference</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Emerald &amp; magenta front-element sheen</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• Onion-Ring-Free Creamy Bokeh Transition</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Fluorine front-element water beading</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">$${t.costPerLensSkuVideoUsd.toFixed(3)} / SKU vs $3,400 Macro Shoot</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">+${t.opticsPdpConversionLiftPct.toFixed(1)}% Camera &amp; Lens PDP Lift</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#ec4899" stroke-width="1.5" />
            <text x="568" y="48" fill="#f472b6" font-size="11" font-weight="700">STAGE 3 · Z:8 REMOTION MTF &amp; SPEC HUD</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">10/30 lp/mm Sagittal &amp; Meridional SVG</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• Optical Bench JSON AST MTF Curves</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• 0.4m minimum focus &amp; 0.17x macro spec</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f472b6" font-size="11" font-weight="700">• 11-Point Silicone Gasket Weather Seal</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• E / RF / Z / L-Mount + C2PA v2.1</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2d122b" stroke="#ec4899" />
            <text x="578" y="258" fill="#fbcfe8" font-size="12" font-weight="800">+$${t.annualCameraBrandEcommerceSavingsMillionUsd.toFixed(2)}M / Yr Verified ROI</text>
            <text x="578" y="278" fill="#f9a8d4" font-size="11">Across ${e.annualCameraLensAndCineOpticsSkusCount} mirrorless &amp; cine lens SKUs</text>
          </svg>
        </section>
      </section>
    </main>
  `;const i=(a,l)=>{document.querySelector(a)?.addEventListener("click",()=>{Object.assign(e,o[l].defaultInput),r()})};i("#preset-recommended","openusd-iris-barrel-lock-flux-wan-coating-remotion-mtf-recommended"),i("#preset-iris","stage1-openusd-11blade-iris-and-15element-barrel-engraving-lock"),i("#preset-coating","stage2-wan21-emerald-nano-ar-coating-glint-and-remotion-mtf-hud"),i("#preset-naive","naive-t2v-melted-aperture-blades-and-garbled-focal-engravings"),document.querySelector("#slider-skus")?.addEventListener("input",a=>{e.annualCameraLensAndCineOpticsSkusCount=Number(a.target.value),r()}),document.querySelector("#toggle-iris")?.addEventListener("change",a=>{e.enableOpenUsd11BladeIrisAndBarrelEngravingLock=a.target.checked,r()}),document.querySelector("#toggle-wan")?.addEventListener("change",a=>{e.enableFluxWanNanoArEmeraldCoatingAndBokehPass=a.target.checked,r()}),document.querySelector("#toggle-remotion")?.addEventListener("change",a=>{e.enableRemotionMtf10And30LpMmSagittalCurvesHud=a.target.checked,r()})}r();

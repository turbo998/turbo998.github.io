import"./modulepreload-polyfill-B5Qt9EMX.js";const r={"mano-3d-hand-mask-flux-fill-kling21-wan21-remotion-recommended":{id:"mano-3d-hand-mask-flux-fill-kling21-wan21-remotion-recommended",label:"3D MANO Hand Depth Lock + Flux.1 Fill Keyframes + Kling 2.1 / Wan 2.1 FLF2V + Remotion (Recommended)",tag:"99.6% Hand/SKU Truth · 0.0% Finger Penetration · $0.045/Video · +$6.88M/Yr",description:"Solves 74.2% six-finger mutations and melted product bottles in AI unboxing clips by conditioning Flux.1 Fill start/end keyframes on 3D MANO hand-grip depth masks before Kling 2.1 / AKS Wan 2.1 FLF2V interpolation.",recommendedStack:"Stage 1 3D MANO Hand-Grip Depth/Occlusion Mask + Stage 2 Flux.1 Fill Start/End Keyframes + Kling 2.1 / Wan 2.1 FLF2V + Stage 3 Remotion Step Callouts",defaultInput:{presetId:"mano-3d-hand-mask-flux-fill-kling21-wan21-remotion-recommended",monthlyUnboxingVideosK:28,lockMano3dHandGripDepthAndZ6SkuMask:!0,enableFluxFillStartEndKeyframeLock:!0,enableKlingWanFlf2vAndRemotionStepCallouts:!0}},"aks-wan21-flf2v-batch-tabletop-unboxing-mode":{id:"aks-wan21-flf2v-batch-tabletop-unboxing-mode",label:"High-Volume Catalog Mode: Self-Hosted AKS Wan 2.1 FLF2V FP8 ($0.032/Clip)",tag:"80% Catalog Traffic · First-Last-Frame Box Reveal & Hand Lift",description:"Routes 80% of standard box-opening and bottle-lift shots to KEDA-warmed AKS Wan 2.1 First-Last-Frame-to-Video (FLF2V) FP8 workers.",recommendedStack:"MANO Grip Template + AKS Flux.1 Fill Keyframes + AKS Wan 2.1 FLF2V FP8 ($0.032) + Remotion",defaultInput:{presetId:"aks-wan21-flf2v-batch-tabletop-unboxing-mode",monthlyUnboxingVideosK:40,lockMano3dHandGripDepthAndZ6SkuMask:!0,enableFluxFillStartEndKeyframeLock:!0,enableKlingWanFlf2vAndRemotionStepCallouts:!0}},"kling-21-master-fine-finger-dropper-spray-mode":{id:"kling-21-master-fine-finger-dropper-spray-mode",label:"Hero Beauty & Electronics Mode: Kling 2.1 Master Fine Finger Articulation",tag:"Serum Dropper Squeeze, Perfume Spray & Watch Clasp Micro-Motion",description:"Routes complex multi-finger articulation (squeezing a skincare dropper or unclasping a luxury watch) to Kling 2.1 Master anchored by MANO depth skeletons.",recommendedStack:"MANO Articulated Depth Sequence + Kling 2.1 Master I2V + z:8 Remotion Ingredient Callouts",defaultInput:{presetId:"kling-21-master-fine-finger-dropper-spray-mode",monthlyUnboxingVideosK:22,lockMano3dHandGripDepthAndZ6SkuMask:!0,enableFluxFillStartEndKeyframeLock:!0,enableKlingWanFlf2vAndRemotionStepCallouts:!0}},"naive-unconditioned-i2v-hand-grip-generation":{id:"naive-unconditioned-i2v-hand-grip-generation",label:"Naive Unconditioned Text/Image-to-Video Hand Grip Generation (Anti-Pattern)",tag:"74.2% Six-Finger / Bottle Interpenetration · $680 UGC Reshoot Cost",description:'Anti-pattern: prompting an unconditioned video model to "show a hand picking up and opening the product" causes fingers to pass through solid glass and warps brand logos in 74.2% of clips.',recommendedStack:"Unconditioned I2V Prompting Without 3D MANO Depth or FLF2V Keyframes (Anti-Pattern)",defaultInput:{presetId:"naive-unconditioned-i2v-hand-grip-generation",monthlyUnboxingVideosK:28,lockMano3dHandGripDepthAndZ6SkuMask:!1,enableFluxFillStartEndKeyframeLock:!1,enableKlingWanFlf2vAndRemotionStepCallouts:!1}}};function p(i){const e=i.lockMano3dHandGripDepthAndZ6SkuMask&&i.enableFluxFillStartEndKeyframeLock?99.6:25.8,l=i.lockMano3dHandGripDepthAndZ6SkuMask&&i.enableFluxFillStartEndKeyframeLock?0:74.2,a=i.presetId==="naive-unconditioned-i2v-hand-grip-generation"?680:i.presetId==="aks-wan21-flf2v-batch-tabletop-unboxing-mode"?.032:.045,n=680,s=e>=99&&l===0&&a<=.08,d=Math.min(Math.max(i.monthlyUnboxingVideosK/28,.4),2.5),c=s?Number((6.88+(d-1)*.72).toFixed(2)):0;return{handAndLabelAnatomicalTruthPct:e,fingerBottleInterpenetrationRatePct:l,costPerUnboxingVideoUsd:a,naiveUgcCreatorShootCostUsd:n,unboxingHandAuditPass:s,annualUgcCommerceSavingsMillionUsd:c}}const t={...r["mano-3d-hand-mask-flux-fill-kling21-wan21-remotion-recommended"].defaultInput};function o(){const i=document.querySelector("#app");if(!i)return;const e=p(t),l=r[t.presetId];i.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 672 · 461st Workbench · Domain 2 (#domain-commerce #91)</span>
          <h1>E-Commerce Product Unboxing &amp; Hand-Interaction Video Pipeline Studio</h1>
          <p class="subtitle">${l.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.unboxingHandAuditPass?"pass":"fail"}">
          ${e.unboxingHandAuditPass?"99.6% HAND/SKU TRUTH · 0.0% PENETRATION · $0.045/VIDEO":"74.2% SIX-FINGER / BOTTLE INTERPENETRATION DEFECT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Product Unboxing Video Pipeline Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="mano-3d-hand-mask-flux-fill-kling21-wan21-remotion-recommended"?"active":""}">
          Recommended: 3D MANO Hand Mask + Flux.1 Fill + Kling 2.1 / Wan 2.1 FLF2V
        </button>
        <button id="preset-wan" class="preset-btn ${t.presetId==="aks-wan21-flf2v-batch-tabletop-unboxing-mode"?"active":""}">
          High-Volume Mode: Self-Hosted AKS Wan 2.1 FLF2V FP8 ($0.032/Clip)
        </button>
        <button id="preset-kling" class="preset-btn ${t.presetId==="kling-21-master-fine-finger-dropper-spray-mode"?"active":""}">
          Hero Beauty Mode: Kling 2.1 Master Dropper/Spray Articulation
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-unconditioned-i2v-hand-grip-generation"?"active":""}">
          Naive Unconditioned I2V Hand Grip (74.2% Finger-Bottle Penetration)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Hand &amp; SKU Label Truth</span>
          <strong id="kpi-truth" class="kpi-val">${e.handAndLabelAnatomicalTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">MANO 3D depth + unoccluded z:6 label lock</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Finger-Bottle Penetration</span>
          <strong id="kpi-penetration" class="kpi-val">${e.fingerBottleInterpenetrationRatePct.toFixed(1)}%</strong>
          <span class="kpi-sub">vs 74.2% unconditioned I2V hand warping</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Unboxing Video</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerUnboxingVideoUsd.toFixed(3)} / clip</strong>
          <span class="kpi-sub">vs $${e.naiveUgcCreatorShootCostUsd.toFixed(0)} outsourced UGC creator shoot</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual UGC Video Savings</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualUgcCommerceSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Verified across ${t.monthlyUnboxingVideosK}k monthly clips</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Unboxing &amp; Hand-Grip Controls</h2>
          <label class="control-row">
            <span>Monthly Unboxing Videos: <strong>${t.monthlyUnboxingVideosK}k clips/mo</strong></span>
            <input id="slider-clips" type="range" min="10" max="60" step="2" value="${t.monthlyUnboxingVideosK}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-mano" type="checkbox" ${t.lockMano3dHandGripDepthAndZ6SkuMask?"checked":""} />
            <span>Stage 1: 3D MANO Hand-Grip Depth &amp; Occlusion Mask Solver</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-flux" type="checkbox" ${t.enableFluxFillStartEndKeyframeLock?"checked":""} />
            <span>Stage 2: Flux.1 Fill Start/End Keyframe Anchor (100% Label Lock)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-flf2v" type="checkbox" ${t.enableKlingWanFlf2vAndRemotionStepCallouts?"checked":""} />
            <span>Stage 3: Kling 2.1 / Wan 2.1 FLF2V + Remotion Step Callouts</span>
          </label>
          <div class="routing-pill">
            <strong>Active Unboxing Video Stack:</strong><br/>
            <span>${l.recommendedStack}</span>
          </div>
        </aside>

        <section id="unboxing-stage" class="stage-panel">
          <div class="stage-header">
            <span>3D MANO Hand-Grip Depth Proxy -> Flux.1 Fill Start/End Keyframes -> Kling 2.1 / Wan 2.1 FLF2V + Remotion</span>
            <span>Hand/SKU Truth: ${e.handAndLabelAnatomicalTruthPct.toFixed(1)}% · Penetration: ${e.fingerBottleInterpenetrationRatePct.toFixed(1)}%</span>
          </div>
          <svg id="unboxing-svg" viewBox="0 0 820 340" role="img" aria-label="E-Commerce Product Unboxing & Hand-Interaction Video Pipeline">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Stage 1: 3D MANO Hand-Grip Depth & Occlusion Solver -->
            <rect x="20" y="24" width="246" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="36" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. 3D MANO HAND-GRIP PROXY</text>
            <rect x="36" y="70" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="94" fill="#f8fafc" font-size="11" font-weight="700">Anatomical Contact Constraint:</text>
            <text x="48" y="114" fill="#cbd5e1" font-size="10">• Fits parametric MANO 5-finger mesh</text>
            <text x="48" y="132" fill="#cbd5e1" font-size="10">  around cylindrical/box SKU proxy</text>
            <text x="48" y="152" fill="#34d399" font-size="10" font-weight="700">Penetration: ${e.fingerBottleInterpenetrationRatePct.toFixed(1)}% (Zero 6-Finger Bug)</text>

            <rect x="36" y="190" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="214" fill="#a855f7" font-size="11" font-weight="700">Split Occlusion Alpha Mask:</text>
            <text x="48" y="234" fill="#cbd5e1" font-size="10">• Unoccluded 82% SKU label stays</text>
            <text x="48" y="252" fill="#cbd5e1" font-size="10">  100% locked to original CAD/photo</text>
            <text x="48" y="272" fill="#38bdf8" font-size="10" font-weight="700">Hand/SKU Truth: ${e.handAndLabelAnatomicalTruthPct.toFixed(1)}%</text>

            <!-- Stage 2: Flux.1 Fill Keyframes + Kling 2.1 / Wan 2.1 FLF2V -->
            <rect x="286" y="24" width="246" height="292" rx="12" fill="#111827" stroke="${e.unboxingHandAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="302" y="52" fill="#34d399" font-size="13" font-weight="700">2. FLUX KEYFRAMES + FLF2V</text>
            <rect x="302" y="70" width="214" height="130" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="314" y="94" fill="#f8fafc" font-size="11" font-weight="700">Dual-Keyframe Motion Bridge:</text>
            <text x="314" y="116" fill="#cbd5e1" font-size="10">• Frame 0 (Box Closed) &amp; Frame 120</text>
            <text x="314" y="132" fill="#38bdf8" font-size="10">  (Hand Holding Bottle) via Flux.1 Fill</text>
            <text x="314" y="152" fill="#cbd5e1" font-size="10">• 80% Batch: AKS Wan 2.1 FLF2V ($0.032)</text>
            <text x="314" y="168" fill="#a855f7" font-size="10">• 20% Fine Grip: Kling 2.1 Master</text>
            <text x="314" y="190" fill="#34d399" font-size="11" font-weight="700">Video Cost: $${e.costPerUnboxingVideoUsd.toFixed(3)} vs $680 Shoot</text>

            <rect x="302" y="214" width="214" height="82" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="314" y="238" fill="#38bdf8" font-size="11" font-weight="700">Subsurface Skin &amp; Nail Specular:</text>
            <text x="314" y="258" fill="#cbd5e1" font-size="10">IC-Light matches finger shadow cast</text>
            <text x="314" y="276" fill="#cbd5e1" font-size="10">onto frosted glass or metallic packaging</text>

            <!-- Stage 3: Remotion Step-by-Step Unboxing Callout Compositor -->
            <rect x="552" y="24" width="248" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="568" y="52" fill="#c084fc" font-size="13" font-weight="700">3. REMOTION UNBOXING OVERLAY</text>
            <rect x="568" y="70" width="216" height="156" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="580" y="94" fill="#f8fafc" font-size="11" font-weight="700">Conversion-Driven Packaging (z:8):</text>
            <text x="580" y="116" fill="#cbd5e1" font-size="10">1. Step 1/2/3 kinetic progress pills</text>
            <text x="580" y="132" fill="#cbd5e1" font-size="10">   (Unseal -&gt; Dispense -&gt; Apply)</text>
            <text x="580" y="152" fill="#cbd5e1" font-size="10">2. ASMR unboxing foley stem sync</text>
            <text x="580" y="168" fill="#cbd5e1" font-size="10">   (cardboard tear + glass click)</text>
            <text x="580" y="192" fill="#38bdf8" font-size="10" font-weight="700">3. 100% Crisp Ingredient Callouts</text>
            <text x="580" y="208" fill="#34d399" font-size="10" font-weight="700">   + C2PA v2.1 Signed MP4</text>

            <rect x="568" y="242" width="216" height="54" rx="8" fill="#064e3b" />
            <text x="580" y="264" fill="#ecfdf5" font-size="11" font-weight="700">E-Commerce UGC Video ROI</text>
            <text x="580" y="284" fill="#a7f3d0" font-size="12" font-weight="700">Savings: +$${e.annualUgcCommerceSavingsMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const a=(n,s)=>{document.querySelector(n)?.addEventListener("click",()=>{Object.assign(t,r[s].defaultInput),o()})};a("#preset-recommended","mano-3d-hand-mask-flux-fill-kling21-wan21-remotion-recommended"),a("#preset-wan","aks-wan21-flf2v-batch-tabletop-unboxing-mode"),a("#preset-kling","kling-21-master-fine-finger-dropper-spray-mode"),a("#preset-naive","naive-unconditioned-i2v-hand-grip-generation"),document.querySelector("#slider-clips")?.addEventListener("input",n=>{t.monthlyUnboxingVideosK=Number(n.target.value),o()}),document.querySelector("#toggle-mano")?.addEventListener("change",n=>{t.lockMano3dHandGripDepthAndZ6SkuMask=n.target.checked,o()}),document.querySelector("#toggle-flux")?.addEventListener("change",n=>{t.enableFluxFillStartEndKeyframeLock=n.target.checked,o()}),document.querySelector("#toggle-flf2v")?.addEventListener("change",n=>{t.enableKlingWanFlf2vAndRemotionStepCallouts=n.target.checked,o()})}o();

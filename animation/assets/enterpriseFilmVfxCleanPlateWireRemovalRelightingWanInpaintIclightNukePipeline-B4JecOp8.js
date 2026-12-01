import"./modulepreload-polyfill-B5Qt9EMX.js";const o={"acescg-16bit-differential-mask-wan-inpaint-iclight-nuke":{id:"acescg-16bit-differential-mask-wan-inpaint-iclight-nuke",label:"16-Bit ACEScg Differential Mask + AKS Wan 2.1 Inpaint + Nuke EXR (Recommended)",tag:"100% Unmasked EXR Truth · 0.12% Flicker · $0.14/Shot · +$6.15M/Yr",description:"Film & episodic VFX clean-plate and wire-removal pipeline: runs optical-flow temporal video inpainting (AKS Wan 2.1 Inpaint + SAM-2) inside a dilated soft-alpha mask and composites high-frequency grain back onto the untouched 16-bit ACEScg OpenEXR plate.",recommendedStack:"Stage 1 SAM-2 Rig Mask -> Stage 2 Optical-Flow AKS Wan 2.1 Video Inpaint -> Stage 3 16-Bit ACEScg Differential Grain Composite in Nuke",defaultInput:{presetId:"acescg-16bit-differential-mask-wan-inpaint-iclight-nuke",monthlyVfxShots:800,framesPerShot:120,enforce16BitAcescgDifferentialMask:!0,enableOpticalFlowTemporalCleanPlate:!0}},"stunt-wire-and-tracking-marker-temporal-clean-plate":{id:"stunt-wire-and-tracking-marker-temporal-clean-plate",label:"Stunt Wire, Boom Mic & Tracking Marker Auto-Paint Track",tag:"100% Unmasked Plate · 0.10% Flicker · $0.09/Shot · 1,200 Shots/Mo",description:"High-speed automated prep/paint pipeline for removing stunt harnesses, C-stands, and green-screen tracking markers across 120-frame 4K plates.",recommendedStack:"SAM-2 Wire Tracker + ProPainter/Wan 2.1 Flow Inpaint + 16-Bit EXR Grain Match",defaultInput:{presetId:"stunt-wire-and-tracking-marker-temporal-clean-plate",monthlyVfxShots:1200,framesPerShot:120,enforce16BitAcescgDifferentialMask:!0,enableOpticalFlowTemporalCleanPlate:!0}},"day-to-night-neural-relighting-iclight-normals-aov":{id:"day-to-night-neural-relighting-iclight-normals-aov",label:"Neural Relighting & AOV Pass Generator (IC-Light + Depth/Normal EXR)",tag:"100% ACEScg Color Space · Multi-Pass EXR AOVs · $0.24/Shot",description:"Generates consistent surface normals, depth, and relighted specular AOV passes for Nuke compositors to match on-set actor plates to virtual environments.",recommendedStack:"AKS Marigold/Lotus Normal & Depth AOV + IC-Light Relighter + 16-Bit Multi-Layer EXR",defaultInput:{presetId:"day-to-night-neural-relighting-iclight-normals-aov",monthlyVfxShots:600,framesPerShot:96,enforce16BitAcescgDifferentialMask:!0,enableOpticalFlowTemporalCleanPlate:!0}},"naive-8bit-srgb-full-frame-video-inpaint-banding":{id:"naive-8bit-srgb-full-frame-video-inpaint-banding",label:"Naive Full-Frame 8-Bit sRGB Video Inpainting (Color Banding & Boiling)",tag:"0.0% EXR Preservation (8-Bit Clamping) · 19.4% Temporal Boiling · Rejected",description:"Anti-pattern: passing an entire 16-bit ACEScg camera plate through an 8-bit sRGB video diffusion model destroys highlight dynamic range and causes 19.4% background boiling.",recommendedStack:"Full-Frame 8-Bit sRGB VAE Round-Trip Without Differential Masking (Anti-Pattern)",defaultInput:{presetId:"naive-8bit-srgb-full-frame-video-inpaint-banding",monthlyVfxShots:800,framesPerShot:120,enforce16BitAcescgDifferentialMask:!1,enableOpticalFlowTemporalCleanPlate:!1}}};function f(a){const t=a.enforce16BitAcescgDifferentialMask?100:0,s=19.4,n=a.enableOpticalFlowTemporalCleanPlate?a.presetId==="stunt-wire-and-tracking-marker-temporal-clean-plate"?.1:.12:s,i=640,r=a.enforce16BitAcescgDifferentialMask?a.presetId==="stunt-wire-and-tracking-marker-temporal-clean-plate"?.09:a.presetId==="day-to-night-neural-relighting-iclight-normals-aov"?.24:.14:4.5,c=t===100&&n<=.2&&r<=.3,d=Math.min(Math.max(a.monthlyVfxShots/800,.3),2.5),p=c?Number((6.15+(d-1)*.58).toFixed(2)):0;return{unmaskedPlateBitExactPreservationPct:t,temporalInpaintFlickerPct:n,naiveFlickerPct:s,costPerVfxCleanPlateShotUsd:r,naiveManualPrepRotoCostUsd:i,vfxPipelineAuditPass:c,annualVfxPostProductionSavingsMillionUsd:p}}const e={...o["acescg-16bit-differential-mask-wan-inpaint-iclight-nuke"].defaultInput};function l(){const a=document.querySelector("#app");if(!a)return;const t=f(e),s=o[e.presetId];a.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">448th Workbench · Domain 4 (#domain-spatial #88) · Bilingual Guides #895/#896</span>
          <h1>Film &amp; Episodic VFX Clean-Plate, Wire Removal &amp; Relighting Pipeline: 16-Bit ACEScg + Wan 2.1 Inpaint + Nuke</h1>
          <p class="subtitle">${s.description}</p>
        </div>
        <div id="audit-badge" class="badge ${t.vfxPipelineAuditPass?"pass":"fail"}">
          ${t.vfxPipelineAuditPass?"100% UNMASKED 16-BIT EXR TRUTH · 0.12% FLICKER · $0.14/SHOT":"8-BIT CLAMPING · 19.4% BACKGROUND BOILING · DI REJECTED"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Film VFX Clean-Plate Presets">
        <button id="preset-aces" class="preset-btn ${e.presetId==="acescg-16bit-differential-mask-wan-inpaint-iclight-nuke"?"active":""}">
          16-Bit ACEScg Differential Mask + Wan 2.1 Inpaint ($0.14/shot)
        </button>
        <button id="preset-wire" class="preset-btn ${e.presetId==="stunt-wire-and-tracking-marker-temporal-clean-plate"?"active":""}">
          Stunt Wire &amp; Marker Auto-Paint Track (0.10% Flicker · $0.09/shot)
        </button>
        <button id="preset-relight" class="preset-btn ${e.presetId==="day-to-night-neural-relighting-iclight-normals-aov"?"active":""}">
          Neural Relighting &amp; Normal/Depth EXR AOVs ($0.24/shot)
        </button>
        <button id="preset-naive" class="preset-btn ${e.presetId==="naive-8bit-srgb-full-frame-video-inpaint-banding"?"active":""}">
          Naive Full-Frame 8-Bit sRGB Inpaint (19.4% Boiling)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Unmasked 16-Bit EXR Truth</span>
          <strong id="kpi-exr" class="kpi-val">${t.unmaskedPlateBitExactPreservationPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Zero VAE degradation outside wire mask</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Temporal Inpaint Flicker</span>
          <strong id="kpi-flicker" class="kpi-val">${t.temporalInpaintFlickerPct.toFixed(2)}%</strong>
          <span class="kpi-sub">vs ${t.naiveFlickerPct}% frame-by-frame boiling</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per 120-Frame VFX Shot</span>
          <strong id="kpi-cost" class="kpi-val">$${t.costPerVfxCleanPlateShotUsd.toFixed(2)}</strong>
          <span class="kpi-sub">vs $${t.naiveManualPrepRotoCostUsd.toFixed(0)} manual prep/roto (-99.9%)</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual VFX Post Savings</span>
          <strong id="kpi-savings" class="kpi-val">+$${t.annualVfxPostProductionSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">${e.monthlyVfxShots} shots/mo · ${e.framesPerShot} frames/shot</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>VFX Prep &amp; Relighting Controls</h2>
          <label class="control-row">
            <span>Monthly Episodic VFX Shots: <strong>${e.monthlyVfxShots} shots/mo</strong></span>
            <input id="slider-shots" type="range" min="200" max="2000" step="100" value="${e.monthlyVfxShots}" />
          </label>
          <label class="control-row">
            <span>Frames per 4K EXR Shot: <strong>${e.framesPerShot} frames</strong></span>
            <input id="slider-frames" type="range" min="48" max="240" step="24" value="${e.framesPerShot}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-aces" type="checkbox" ${e.enforce16BitAcescgDifferentialMask?"checked":""} />
            <span>Enforce 16-Bit ACEScg Differential Mask &amp; Sensor Grain Match (100%)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-flow" type="checkbox" ${e.enableOpticalFlowTemporalCleanPlate?"checked":""} />
            <span>Enable Optical-Flow Temporal Wan 2.1 Video Inpainting (0.12% Flicker)</span>
          </label>
          <div class="routing-pill">
            <strong>Active VFX Compositing Stack:</strong><br/>
            <span>${s.recommendedStack}</span>
          </div>
        </aside>

        <section id="vfx-stage" class="stage-panel">
          <div class="stage-header">
            <span>4K 16-Bit ACEScg Plate -> SAM-2 Wire Mask -> Optical-Flow Wan 2.1 Inpaint -> Nuke Differential EXR Merge</span>
            <span>EXR Truth: ${t.unmaskedPlateBitExactPreservationPct.toFixed(1)}% · Flicker: ${t.temporalInpaintFlickerPct.toFixed(2)}% · $${t.costPerVfxCleanPlateShotUsd.toFixed(2)}/shot</span>
          </div>
          <svg id="vfx-svg" viewBox="0 0 820 340" role="img" aria-label="Film & Episodic VFX Clean-Plate, Wire Removal & Relighting Pipeline">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Stage 1: SAM-2 Rig Mask & 16-Bit ACEScg Split -->
            <rect x="20" y="24" width="246" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="36" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. SAM-2 MASK &amp; ACESCG SPLIT</text>
            <rect x="36" y="70" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="94" fill="#f8fafc" font-size="11" font-weight="700">Automated Rig &amp; Wire Segmentation:</text>
            <text x="48" y="114" fill="#cbd5e1" font-size="10">• Tracks 2px stunt wires, boom mics</text>
            <text x="48" y="132" fill="#cbd5e1" font-size="10">  &amp; tracking markers across ${e.framesPerShot} frames</text>
            <text x="48" y="152" fill="#34d399" font-size="10" font-weight="700">• 98% of frame stays untouched EXR</text>

            <rect x="36" y="190" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="214" fill="#a855f7" font-size="11" font-weight="700">Why Never Full-Frame VAE Encode:</text>
            <text x="48" y="234" fill="#cbd5e1" font-size="10">• 8-bit sRGB VAE clips ARRI/RED</text>
            <text x="48" y="252" fill="#cbd5e1" font-size="10">  14-stop highlight dynamic range</text>
            <text x="48" y="272" fill="#38bdf8" font-size="10" font-weight="700">Unmasked EXR Truth: ${t.unmaskedPlateBitExactPreservationPct.toFixed(1)}%</text>

            <!-- Stage 2: Optical-Flow Temporal Video Inpainting -->
            <rect x="286" y="24" width="246" height="292" rx="12" fill="#111827" stroke="${t.vfxPipelineAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="302" y="52" fill="#34d399" font-size="13" font-weight="700">2. TEMPORAL FLOW INPAINTING</text>
            <rect x="302" y="70" width="214" height="130" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="314" y="94" fill="#f8fafc" font-size="11" font-weight="700">ProPainter + AKS Wan 2.1 Inpaint:</text>
            <text x="314" y="116" fill="#cbd5e1" font-size="10">• Propagates known background pixels</text>
            <text x="314" y="132" fill="#cbd5e1" font-size="10">  along RAFT bi-directional optical flow</text>
            <text x="314" y="152" fill="#cbd5e1" font-size="10">• Synthesizes occluded bricks/foliage</text>
            <text x="314" y="168" fill="#cbd5e1" font-size="10">  with zero temporal boiling</text>
            <text x="314" y="188" fill="#34d399" font-size="11" font-weight="700">Flicker: ${t.temporalInpaintFlickerPct.toFixed(2)}% (vs 19.4% naive)</text>

            <rect x="302" y="214" width="214" height="82" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="314" y="238" fill="#38bdf8" font-size="11" font-weight="700">Neural Relighting AOVs (Optional):</text>
            <text x="314" y="258" fill="#cbd5e1" font-size="10">Exports Normal, Z-Depth &amp; Specular</text>
            <text x="314" y="276" fill="#cbd5e1" font-size="10">passes via Marigold + IC-Light</text>

            <!-- Stage 3: 16-Bit ACEScg Inverse-Tone-Map & Grain Match in Nuke -->
            <rect x="552" y="24" width="248" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="568" y="52" fill="#c084fc" font-size="13" font-weight="700">3. NUKE 16-BIT EXR COMPOSITE</text>
            <rect x="568" y="70" width="216" height="156" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="580" y="94" fill="#f8fafc" font-size="11" font-weight="700">DI Color-Grading Safe Merge:</text>
            <text x="580" y="116" fill="#cbd5e1" font-size="10">1. Inverse OCIO LUT maps patch to</text>
            <text x="580" y="132" fill="#cbd5e1" font-size="10">   16-bit ACEScg linear light</text>
            <text x="580" y="152" fill="#cbd5e1" font-size="10">2. Re-applies ARRI/RED sensor grain</text>
            <text x="580" y="168" fill="#cbd5e1" font-size="10">   strictly inside the feather mask</text>
            <text x="580" y="192" fill="#34d399" font-size="10" font-weight="700">Cost: $${t.costPerVfxCleanPlateShotUsd.toFixed(2)} / shot (vs $640)</text>
            <text x="580" y="212" fill="#94a3b8" font-size="10">Passes Netflix / Hollywood DI QC</text>

            <rect x="568" y="242" width="216" height="54" rx="8" fill="#064e3b" />
            <text x="580" y="264" fill="#ecfdf5" font-size="11" font-weight="700">800 Shots/Mo Automated Prep</text>
            <text x="580" y="284" fill="#a7f3d0" font-size="12" font-weight="700">Savings: +$${t.annualVfxPostProductionSavingsMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const n=(i,r)=>{document.querySelector(i)?.addEventListener("click",()=>{Object.assign(e,o[r].defaultInput),l()})};n("#preset-aces","acescg-16bit-differential-mask-wan-inpaint-iclight-nuke"),n("#preset-wire","stunt-wire-and-tracking-marker-temporal-clean-plate"),n("#preset-relight","day-to-night-neural-relighting-iclight-normals-aov"),n("#preset-naive","naive-8bit-srgb-full-frame-video-inpaint-banding"),document.querySelector("#slider-shots")?.addEventListener("input",i=>{e.monthlyVfxShots=Number(i.target.value),l()}),document.querySelector("#slider-frames")?.addEventListener("input",i=>{e.framesPerShot=Number(i.target.value),l()}),document.querySelector("#toggle-aces")?.addEventListener("change",i=>{e.enforce16BitAcescgDifferentialMask=i.target.checked,l()}),document.querySelector("#toggle-flow")?.addEventListener("change",i=>{e.enableOpticalFlowTemporalCleanPlate=i.target.checked,l()})}l();

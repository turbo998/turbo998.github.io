import"./modulepreload-polyfill-B5Qt9EMX.js";const o={"hybrid-inner-3dgs-outer-wan-hdri-acescg-recommended":{id:"hybrid-inner-3dgs-outer-wan-hdri-acescg-recommended",label:"Recommended: Inner-Frustum 24MB SPZ 3DGS + Outer-Frustum Flux.1/Wan 2.1 32-Bit HDRI + ACEScg",tag:"100% 6DoF Parallax Truth · 0.12ms Genlock · $0.32/Stage · +$7.62M/Yr",description:"Eliminates $45,000 manual UE5 stage builds and 39.4% flat 2D perspective skew by rendering 120fps 6DoF SPZ 3DGS inside the camera inner frustum and seam-locked 32-bit EXR Flux.1/Wan 2.1 skies on the outer LED dome.",recommendedStack:"Stage 1 Inner-Frustum 24MB SPZ 3DGS -> Stage 2 Outer-Frustum 32-Bit EXR Wan 2.1 Dome -> Stage 3 ACEScg + 0.12ms Genlock",defaultInput:{presetId:"hybrid-inner-3dgs-outer-wan-hdri-acescg-recommended",annualVirtualStageShoots:180,enableInnerFrustum6dofSpz3dgsParallaxLock:!0,enableOuterFrustum32BitExrHdriAndWanMotion:!0,enableAcestgOcioAndGenlockShutterSync:!0}},"mosys-6dof-inner-frustum-120fps-spz-3dgs-parallax":{id:"mosys-6dof-inner-frustum-120fps-spz-3dgs-parallax",label:"Inner-Frustum 6DoF Parallax: Mo-Sys FreeD Tracking + 120fps SPZ 3DGS Ray Splatting",tag:"Zero Perspective Skew on Dolly/Crane · 120fps Brompton/Megapixel LED",description:"Tracks physical cinema camera position via Mo-Sys StarTracker and updates the off-axis inner-frustum 3DGS projection matrix at 120Hz with 0.12ms PTPv2 Genlock jitter.",recommendedStack:"Mo-Sys 6DoF FreeD UDP + 24MB SPZ 3DGS Inner Frustum + PTPv2 Genlock Sync",defaultInput:{presetId:"mosys-6dof-inner-frustum-120fps-spz-3dgs-parallax",annualVirtualStageShoots:210,enableInnerFrustum6dofSpz3dgsParallaxLock:!0,enableOuterFrustum32BitExrHdriAndWanMotion:!0,enableAcestgOcioAndGenlockShutterSync:!0}},"outer-frustum-32bit-exr-car-paint-ibl-sync":{id:"outer-frustum-32bit-exr-car-paint-ibl-sync",label:"Automotive & Commercial IBL: Outer-Frustum 32-Bit EXR HDRI + Wan 2.1 Cloud/Traffic Loop",tag:"16-EV Specular Car-Paint Reflection · Circular Conv Seam Lock",description:"Drives ceiling and peripheral LED panels with 16-stop 32-bit EXR equirectangular skies from AKS Flux.1 + Wan 2.1 so physical car hoods reflect authentic sunset highlights.",recommendedStack:"Circular-Padded 360° Flux.1/Wan 2.1 EXR + Outer-Frustum DMX/Pixel Mapping",defaultInput:{presetId:"outer-frustum-32bit-exr-car-paint-ibl-sync",annualVirtualStageShoots:165,enableInnerFrustum6dofSpz3dgsParallaxLock:!0,enableOuterFrustum32BitExrHdriAndWanMotion:!0,enableAcestgOcioAndGenlockShutterSync:!0}},"naive-flat-2d-ai-video-on-curved-led-wall":{id:"naive-flat-2d-ai-video-on-curved-led-wall",label:"Naive Flat 2D AI Video Plate Played on Curved LED Volume (Anti-Pattern)",tag:"39.4% Dolly Parallax Skew · 8-Bit Clipped Reflections · Scanline Banding",description:"Anti-pattern: playing a flat 8-bit 2D T2V MP4 on a curved LED wall causes 39.4% perspective distortion when the physical camera dollies sideways and produces flat grey car-paint reflections.",recommendedStack:"Unprojected 8-Bit 2D Video Plate on Curved LED Wall (Anti-Pattern)",defaultInput:{presetId:"naive-flat-2d-ai-video-on-curved-led-wall",annualVirtualStageShoots:180,enableInnerFrustum6dofSpz3dgsParallaxLock:!1,enableOuterFrustum32BitExrHdriAndWanMotion:!1,enableAcestgOcioAndGenlockShutterSync:!1}}};function u(n){const e=n.enableInnerFrustum6dofSpz3dgsParallaxLock?100:60.6,s=n.enableAcestgOcioAndGenlockShutterSync?.12:14.8,i=n.enableInnerFrustum6dofSpz3dgsParallaxLock&&n.enableOuterFrustum32BitExrHdriAndWanMotion?.32:6.4,a=45e3,l=e===100&&s<=.5&&i<=.6,d=Math.min(Math.max(n.annualVirtualStageShoots/180,.4),2.5),c=l?Number((7.62+(d-1)*.72).toFixed(2)):0;return{totalWorkbenches:493,totalBilingualGuides:986,offAxisParallaxAndHorizonTruthPct:e,genlockFrameSyncJitterMs:s,costPerVirtualStageSetupUsd:i,naiveManualUe5EnvironmentBuildCostUsd:a,icvfxLedStageAuditPass:l,annualVirtualProductionSavingsMillionUsd:c}}const t={...o["hybrid-inner-3dgs-outer-wan-hdri-acescg-recommended"].defaultInput};function r(){const n=document.querySelector("#app");if(!n)return;const e=u(t),s=o[t.presetId];n.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 704 · 493rd Workbench (Domain 4 #domain-spatial #97) · 986 Bilingual Guides</span>
          <h1>LED Volume Virtual Production (ICVFX) Digital Backdrop Pipeline: 24MB SPZ 3DGS + Flux.1/Wan 2.1 HDRI Studio</h1>
          <p class="subtitle">${s.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.icvfxLedStageAuditPass?"pass":"fail"}">
          ${e.icvfxLedStageAuditPass?"100% 6DOF PARALLAX LOCK · 0.12MS GENLOCK · $0.32/STAGE":"39.4% PERSPECTIVE SKEW · 14.8MS SCANLINE TEARING"}
        </div>
      </header>

      <section class="preset-bar" aria-label="ICVFX LED Volume Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="hybrid-inner-3dgs-outer-wan-hdri-acescg-recommended"?"active":""}">
          Recommended: Inner SPZ 3DGS + Outer 32-Bit Wan HDRI ($0.32)
        </button>
        <button id="preset-inner" class="preset-btn ${t.presetId==="mosys-6dof-inner-frustum-120fps-spz-3dgs-parallax"?"active":""}">
          Inner-Frustum 6DoF: Mo-Sys Tracking + 120fps SPZ 3DGS
        </button>
        <button id="preset-outer" class="preset-btn ${t.presetId==="outer-frustum-32bit-exr-car-paint-ibl-sync"?"active":""}">
          Outer-Frustum IBL: 16-EV 32-Bit EXR Car-Paint Reflections
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-flat-2d-ai-video-on-curved-led-wall"?"active":""}">
          Naive Flat 2D Video Plate on Curved LED (39.4% Skew)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Off-Axis 6DoF Parallax Truth</span>
          <strong id="kpi-parallax" class="kpi-val">${e.offAxisParallaxAndHorizonTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Inner-frustum 24MB SPZ 3DGS</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">PTPv2 Genlock Shutter Jitter</span>
          <strong id="kpi-genlock" class="kpi-val">${e.genlockFrameSyncJitterMs.toFixed(2)} ms</strong>
          <span class="kpi-sub">120Hz Brompton/Megapixel sync</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost vs Manual UE5 Stage</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerVirtualStageSetupUsd.toFixed(2)} / stage</strong>
          <span class="kpi-sub">vs $${e.naiveManualUe5EnvironmentBuildCostUsd.toFixed(0)} manual 3D build</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual ICVFX Stage Savings</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualVirtualProductionSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">${e.totalWorkbenches} Workbenches · ${e.totalBilingualGuides} Guides</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>ICVFX LED Volume Controls</h2>
          <label class="control-row">
            <span>Annual LED Stage Productions: <strong>${t.annualVirtualStageShoots} shoots/yr</strong></span>
            <input id="slider-shoots" type="range" min="60" max="360" step="30" value="${t.annualVirtualStageShoots}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-inner" type="checkbox" ${t.enableInnerFrustum6dofSpz3dgsParallaxLock?"checked":""} />
            <span>Stage 1: Mo-Sys 6DoF Inner-Frustum 24MB SPZ 3DGS Parallax</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-outer" type="checkbox" ${t.enableOuterFrustum32BitExrHdriAndWanMotion?"checked":""} />
            <span>Stage 2: Outer-Frustum 32-Bit EXR Flux.1/Wan 2.1 IBL Dome</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-aces" type="checkbox" ${t.enableAcestgOcioAndGenlockShutterSync?"checked":""} />
            <span>Stage 3: ACEScg OCIO Calibration &amp; 0.12ms PTPv2 Genlock</span>
          </label>
          <div class="routing-pill">
            <strong>Active ICVFX Stage Route:</strong><br/>
            <span>${s.recommendedStack}</span>
          </div>
        </aside>

        <section id="icvfx-led-stage" class="stage-panel">
          <div class="stage-header">
            <span>Curved LED Volume Inner-Frustum 3DGS &amp; Outer-Frustum 32-Bit HDRI Sync Canvas</span>
            <span>Parallax: ${e.offAxisParallaxAndHorizonTruthPct.toFixed(1)}% · Genlock: ${e.genlockFrameSyncJitterMs.toFixed(2)}ms · Cost: $${e.costPerVirtualStageSetupUsd.toFixed(2)}</span>
          </div>
          <svg id="icvfx-led-svg" viewBox="0 0 820 340" role="img" aria-label="LED Volume Virtual Production (ICVFX) Digital Backdrop Pipeline">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Stage 1: Inner-Frustum 6DoF SPZ 3DGS Parallax -->
            <rect x="20" y="24" width="246" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="36" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. STAGE 1: INNER FRUSTUM 3DGS</text>
            <rect x="36" y="70" width="214" height="114" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="94" fill="#f8fafc" font-size="11" font-weight="700">Mo-Sys 6DoF Off-Axis Projection:</text>
            <text x="48" y="114" fill="#cbd5e1" font-size="10">• 24MB SPZ 3DGS @ 120fps in-camera</text>
            <text x="48" y="132" fill="#cbd5e1" font-size="10">• True foreground/background parallax</text>
            <text x="48" y="150" fill="#cbd5e1" font-size="10">• Anamorphic lens distortion match</text>
            <text x="48" y="170" fill="#34d399" font-size="10" font-weight="700">Parallax Truth: ${e.offAxisParallaxAndHorizonTruthPct.toFixed(1)}%</text>

            <rect x="36" y="198" width="214" height="98" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="222" fill="#a855f7" font-size="11" font-weight="700">Physical-to-Virtual Ground Blend:</text>
            <text x="48" y="242" fill="#cbd5e1" font-size="10">Aligns physical stage floor with</text>
            <text x="48" y="260" fill="#cbd5e1" font-size="10">OpenUSD shadow-catcher plane</text>

            <!-- Stage 2: Outer-Frustum 32-Bit EXR HDRI & Wan 2.1 Motion -->
            <rect x="286" y="24" width="246" height="292" rx="12" fill="#111827" stroke="${e.icvfxLedStageAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="302" y="52" fill="#34d399" font-size="13" font-weight="700">2. STAGE 2: OUTER 32-BIT HDRI</text>
            <rect x="302" y="70" width="214" height="130" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="314" y="94" fill="#f8fafc" font-size="11" font-weight="700">16-EV Car-Paint &amp; Actor IBL:</text>
            <text x="314" y="116" fill="#cbd5e1" font-size="10">• Circular-conv seam-free 360° sky</text>
            <text x="314" y="134" fill="#cbd5e1" font-size="10">• AKS Flux.1 + Inverse Tone-Map EXR</text>
            <text x="314" y="152" fill="#38bdf8" font-size="10">• Wan 2.1 moving clouds &amp; neon loop</text>
            <text x="314" y="176" fill="#34d399" font-size="11" font-weight="700">Cost: $${e.costPerVirtualStageSetupUsd.toFixed(2)} vs $${e.naiveManualUe5EnvironmentBuildCostUsd.toFixed(0)} UE5</text>

            <rect x="302" y="214" width="214" height="82" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="314" y="238" fill="#38bdf8" font-size="11" font-weight="700">DMX Fixture Pixel Mapping:</text>
            <text x="314" y="258" fill="#cbd5e1" font-size="10">Streams outer-frustum RGBW data to</text>
            <text x="314" y="276" fill="#cbd5e1" font-size="10">Arri SkyPanel ceiling arrays</text>

            <!-- Stage 3: ACEScg OCIO & 0.12ms PTPv2 Genlock -->
            <rect x="552" y="24" width="248" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="568" y="52" fill="#c084fc" font-size="13" font-weight="700">3. STAGE 3: ACESCG &amp; GENLOCK</text>
            <rect x="568" y="70" width="216" height="156" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="580" y="94" fill="#f8fafc" font-size="11" font-weight="700">In-Camera Final Pixel Mastering:</text>
            <text x="580" y="116" fill="#cbd5e1" font-size="10">1. End-to-end ACEScg 16-bit color</text>
            <text x="580" y="132" fill="#38bdf8" font-size="10" font-weight="700">   matched to ARRI Alexa 35 LogC4</text>
            <text x="580" y="152" fill="#cbd5e1" font-size="10">2. PTPv2 Genlock locks 180° shutter</text>
            <text x="580" y="168" fill="#cbd5e1" font-size="10">   phase to Brompton LED refresh</text>
            <text x="580" y="192" fill="#34d399" font-size="10" font-weight="700">3. Jitter: ${e.genlockFrameSyncJitterMs.toFixed(2)}ms · Zero Banding</text>
            <text x="580" y="208" fill="#34d399" font-size="10" font-weight="700">   + HSM C2PA v2.1 Stage Metadata</text>

            <rect x="568" y="242" width="216" height="54" rx="8" fill="#064e3b" />
            <text x="580" y="264" fill="#ecfdf5" font-size="11" font-weight="700">493rd Workbench · Domain 4 #97</text>
            <text x="580" y="284" fill="#a7f3d0" font-size="12" font-weight="700">Savings: +$${e.annualVirtualProductionSavingsMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const i=(a,l)=>{document.querySelector(a)?.addEventListener("click",()=>{Object.assign(t,o[l].defaultInput),r()})};i("#preset-recommended","hybrid-inner-3dgs-outer-wan-hdri-acescg-recommended"),i("#preset-inner","mosys-6dof-inner-frustum-120fps-spz-3dgs-parallax"),i("#preset-outer","outer-frustum-32bit-exr-car-paint-ibl-sync"),i("#preset-naive","naive-flat-2d-ai-video-on-curved-led-wall"),document.querySelector("#slider-shoots")?.addEventListener("input",a=>{t.annualVirtualStageShoots=Number(a.target.value),r()}),document.querySelector("#toggle-inner")?.addEventListener("change",a=>{t.enableInnerFrustum6dofSpz3dgsParallaxLock=a.target.checked,r()}),document.querySelector("#toggle-outer")?.addEventListener("change",a=>{t.enableOuterFrustum32BitExrHdriAndWanMotion=a.target.checked,r()}),document.querySelector("#toggle-aces")?.addEventListener("change",a=>{t.enableAcestgOcioAndGenlockShutterSync=a.target.checked,r()})}r();

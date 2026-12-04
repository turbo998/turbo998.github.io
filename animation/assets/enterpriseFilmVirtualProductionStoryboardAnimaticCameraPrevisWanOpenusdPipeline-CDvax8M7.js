import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"openusd-camera-blocking-wan21-cameractrl-fbx-crane-recommended":{id:"openusd-camera-blocking-wan21-cameractrl-fbx-crane-recommended",label:"OpenUSD 3D Camera Blocking + Wan 2.1 CameraCtrl + FCPXML/USD Crane Export (Recommended)",tag:"100% 180° Axis Continuity · 100% Bolt Crane USD Parity · $1.85/Seq · +$7.56M/Yr",description:"Compiles 2D storyboards into 24-shot 3D animatic previs sequences by locking ARRI lens focal lengths and 180-degree eyelines in OpenUSD, rendering photoreal shots via AKS Wan 2.1 CameraCtrl + LoRA, and exporting .usd/.fbx motion-control crane tracks.",recommendedStack:"Stage 1 OpenUSD 3D Camera & 180° Axis Lock + Stage 2 AKS Wan 2.1 Plücker CameraCtrl + LoRA ($0.042/shot) + Stage 3 FCPXML & USD/FBX Crane Track Export",defaultInput:{presetId:"openusd-camera-blocking-wan21-cameractrl-fbx-crane-recommended",monthlyPrevisSequencesCount:110,lockOpenUsd3dCameraAnd180AxisBlocking:!0,enableWan21CameraCtrlPluckerAndCharacterLora:!0,enableFcpxmlAndUsdBoltCraneTrackExport:!0}},"led-volume-icvfx-bolt-motion-control-camera-export-mode":{id:"led-volume-icvfx-bolt-motion-control-camera-export-mode",label:"LED Stage ICVFX Mode: Direct USD/FBX Camera Spline Export to Bolt Motion-Control Arm",tag:"Zero On-Set Camera Re-Blocking · Sub-Millimeter Virtual-to-Physical Frustum Sync",description:"Exports the approved OpenUSD virtual camera spline (focal length, T-stop, dolly/pan/tilt curves) directly into the physical Bolt robot and Unreal nDisplay LED wall.",recommendedStack:"OpenUSD Virtual ARRI Camera + Flair/FBX Motion-Control Curve Exporter + Unreal nDisplay",defaultInput:{presetId:"led-volume-icvfx-bolt-motion-control-camera-export-mode",monthlyPrevisSequencesCount:140,lockOpenUsd3dCameraAnd180AxisBlocking:!0,enableWan21CameraCtrlPluckerAndCharacterLora:!0,enableFcpxmlAndUsdBoltCraneTrackExport:!0}},"runway-gen4-veo3-hero-vfx-shot-previs-mode":{id:"runway-gen4-veo3-hero-vfx-shot-previs-mode",label:"Hero VFX Sequence Mode: 85% AKS Wan 2.1 CameraCtrl + 15% Runway Gen-4 / Veo 3",tag:"Complex Fluid/Destruction Previs + OpenTimelineIO NLE Roundtrip",description:"Routes 85% of dialogue and blocking shots to self-hosted AKS Wan 2.1 CameraCtrl while dispatching 15% of complex pyrotechnic/fluid previs shots to Runway Gen-4 and Veo 3.",recommendedStack:"85% AKS Wan 2.1 CameraCtrl + 15% Runway Gen-4 / Veo 3 + OpenTimelineIO DaVinci/Premiere Export",defaultInput:{presetId:"runway-gen4-veo3-hero-vfx-shot-previs-mode",monthlyPrevisSequencesCount:95,lockOpenUsd3dCameraAnd180AxisBlocking:!0,enableWan21CameraCtrlPluckerAndCharacterLora:!0,enableFcpxmlAndUsdBoltCraneTrackExport:!0}},"naive-script-to-t2v-without-3d-camera-blocking":{id:"naive-script-to-t2v-without-3d-camera-blocking",label:"Naive Screenplay-to-Video Prompting Without 3D Camera Blocking (Anti-Pattern)",tag:"69.4% 180-Degree Axis Violations · 0% Camera Crane Coordinates · $65,000 Rework",description:"Anti-pattern: generating multi-shot sequences from text prompts alone breaks the 180-degree eyeline rule in 69.4% of cuts and produces flat MP4s with zero 3D camera data for physical film crews.",recommendedStack:"Unconditioned Multi-Shot Text-to-Video Without OpenUSD Camera Rig (Anti-Pattern)",defaultInput:{presetId:"naive-script-to-t2v-without-3d-camera-blocking",monthlyPrevisSequencesCount:110,lockOpenUsd3dCameraAnd180AxisBlocking:!1,enableWan21CameraCtrlPluckerAndCharacterLora:!1,enableFcpxmlAndUsdBoltCraneTrackExport:!1}}};function p(o){const e=o.lockOpenUsd3dCameraAnd180AxisBlocking&&o.enableWan21CameraCtrlPluckerAndCharacterLora?100:30.6,i=o.lockOpenUsd3dCameraAnd180AxisBlocking&&o.enableFcpxmlAndUsdBoltCraneTrackExport?100:0,n=o.presetId==="naive-script-to-t2v-without-3d-camera-blocking"?65e3:1.85,a=65e3,s=e===100&&i===100&&n<=5,c=Math.min(Math.max(o.monthlyPrevisSequencesCount/110,.4),2.5),d=s?Number((7.56+(c-1)*.78).toFixed(2)):0;return{shotAxisAndLensContinuityPct:e,motionControlCraneExportParityPct:i,costPerPrevisSequenceUsd:n,naiveManual3dPrevisHouseCostUsd:a,storyboardPrevisAuditPass:s,annualFilmPreproductionSavingsMillionUsd:d}}const t={...l["openusd-camera-blocking-wan21-cameractrl-fbx-crane-recommended"].defaultInput};function r(){const o=document.querySelector("#app");if(!o)return;const e=p(t),i=l[t.presetId];o.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 679 · 468th Workbench · Domain 4 (#domain-spatial #92)</span>
          <h1>Film &amp; Commercial Storyboard-to-3D Animatic Previs Pipeline Studio</h1>
          <p class="subtitle">${i.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.storyboardPrevisAuditPass?"pass":"fail"}">
          ${e.storyboardPrevisAuditPass?"100% 180° AXIS CONTINUITY · 100% USD CRANE TRACK · $1.85/SEQ":"69.4% EYELINE AXIS VIOLATIONS · 0% CAMERA CRANE DATA"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Film Storyboard-to-3D Previs Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="openusd-camera-blocking-wan21-cameractrl-fbx-crane-recommended"?"active":""}">
          Recommended: OpenUSD 3D Blocking + Wan 2.1 CameraCtrl + USD Crane Export
        </button>
        <button id="preset-icvfx" class="preset-btn ${t.presetId==="led-volume-icvfx-bolt-motion-control-camera-export-mode"?"active":""}">
          LED Stage ICVFX Mode: Direct USD/FBX Spline to Bolt Motion-Control Arm
        </button>
        <button id="preset-vfx" class="preset-btn ${t.presetId==="runway-gen4-veo3-hero-vfx-shot-previs-mode"?"active":""}">
          Hero VFX Mode: 85% AKS Wan 2.1 + 15% Runway Gen-4 / Veo 3 + OTIO
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-script-to-t2v-without-3d-camera-blocking"?"active":""}">
          Naive Script-to-T2V Prompting (69.4% Axis Violations &amp; Zero Crane Data)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">180° Axis &amp; Lens Continuity</span>
          <strong id="kpi-continuity" class="kpi-val">${e.shotAxisAndLensContinuityPct.toFixed(1)}%</strong>
          <span class="kpi-sub">ARRI 24/35/50/85mm focal &amp; eyeline lock</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Motion-Control Crane Parity</span>
          <strong id="kpi-crane" class="kpi-val">${e.motionControlCraneExportParityPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Exports .usd/.fbx camera splines to LED stage</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per 24-Shot Previs</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerPrevisSequenceUsd.toFixed(2)} / seq</strong>
          <span class="kpi-sub">vs $${e.naiveManual3dPrevisHouseCostUsd.toFixed(0)} manual 3D previz house</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Pre-Production ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualFilmPreproductionSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${t.monthlyPrevisSequencesCount} monthly previs sequences</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>3D Animatic Previs Controls</h2>
          <label class="control-row">
            <span>Monthly 24-Shot Previs Sequences: <strong>${t.monthlyPrevisSequencesCount} sequences/mo</strong></span>
            <input id="slider-seqs" type="range" min="40" max="220" step="20" value="${t.monthlyPrevisSequencesCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-usd" type="checkbox" ${t.lockOpenUsd3dCameraAnd180AxisBlocking?"checked":""} />
            <span>Stage 1: OpenUSD 3D Proxy Blocking &amp; 180-Degree Axis Guard</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-wan" type="checkbox" ${t.enableWan21CameraCtrlPluckerAndCharacterLora?"checked":""} />
            <span>Stage 2: AKS Wan 2.1 6DoF Plücker CameraCtrl + Character LoRA</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-export" type="checkbox" ${t.enableFcpxmlAndUsdBoltCraneTrackExport?"checked":""} />
            <span>Stage 3: Export FCPXML / OTIO Timeline &amp; USD Bolt Crane Spline</span>
          </label>
          <div class="routing-pill">
            <strong>Active Virtual Production Previs Stack:</strong><br/>
            <span>${i.recommendedStack}</span>
          </div>
        </aside>

        <section id="previs-stage" class="stage-panel">
          <div class="stage-header">
            <span>OpenUSD 3D Stage &amp; ARRI Lens Blocking -> AKS Wan 2.1 Plücker CameraCtrl -> FCPXML &amp; Bolt Crane USD Export</span>
            <span>Continuity: ${e.shotAxisAndLensContinuityPct.toFixed(1)}% · Crane Export: ${e.motionControlCraneExportParityPct.toFixed(1)}%</span>
          </div>
          <svg id="previs-svg" viewBox="0 0 820 340" role="img" aria-label="Film & Commercial Storyboard-to-3D Animatic Previs Pipeline">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Stage 1: OpenUSD 3D Camera & 180-Degree Axis Blocking -->
            <rect x="20" y="24" width="246" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="36" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. OPENUSD 3D CAMERA BLOCKING</text>
            <rect x="36" y="70" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="94" fill="#f8fafc" font-size="11" font-weight="700">Cinematography Rule Enforcement:</text>
            <text x="48" y="114" fill="#cbd5e1" font-size="10">• Locks ARRI Super35 sensor &amp; prime</text>
            <text x="48" y="132" fill="#cbd5e1" font-size="10">  lenses (24mm / 35mm / 50mm / 85mm)</text>
            <text x="48" y="152" fill="#34d399" font-size="10" font-weight="700">180° Axis Continuity: ${e.shotAxisAndLensContinuityPct.toFixed(1)}%</text>

            <rect x="36" y="190" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="214" fill="#a855f7" font-size="11" font-weight="700">Why Text-Only Video Fails Directing:</text>
            <text x="48" y="234" fill="#cbd5e1" font-size="10">69.4% of T2V cuts cross the 180°</text>
            <text x="48" y="252" fill="#cbd5e1" font-size="10">action line, reversing actor eyelines</text>
            <text x="48" y="272" fill="#38bdf8" font-size="10" font-weight="700">3D Proxy Stage Solves Spatial Logic</text>

            <!-- Stage 2: AKS Wan 2.1 Plücker CameraCtrl + Character LoRA -->
            <rect x="286" y="24" width="246" height="292" rx="12" fill="#111827" stroke="${e.storyboardPrevisAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="302" y="52" fill="#34d399" font-size="13" font-weight="700">2. WAN 2.1 PLÜCKER CAMERACTRL</text>
            <rect x="302" y="70" width="214" height="130" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="314" y="94" fill="#f8fafc" font-size="11" font-weight="700">6DoF Ray + Depth Guided Render:</text>
            <text x="314" y="116" fill="#cbd5e1" font-size="10">• Injects OpenUSD Z-Depth, OpenPose &amp;</text>
            <text x="314" y="132" fill="#38bdf8" font-size="10">  6D Plücker camera ray embeddings</text>
            <text x="314" y="152" fill="#cbd5e1" font-size="10">• 85% Blocking: AKS Wan 2.1 ($0.042)</text>
            <text x="314" y="168" fill="#a855f7" font-size="10">• 15% Hero VFX: Runway Gen-4 / Veo 3</text>
            <text x="314" y="190" fill="#34d399" font-size="11" font-weight="700">24-Shot Seq: $${e.costPerPrevisSequenceUsd.toFixed(2)} vs $65k House</text>

            <rect x="302" y="214" width="214" height="82" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="314" y="238" fill="#38bdf8" font-size="11" font-weight="700">Persistent Cast Character LoRA:</text>
            <text x="314" y="258" fill="#cbd5e1" font-size="10">Locks lead actor wardrobe &amp; facial</text>
            <text x="314" y="276" fill="#cbd5e1" font-size="10">features across all 24 camera angles</text>

            <!-- Stage 3: FCPXML / OTIO Edit & Bolt Motion-Control Crane Export -->
            <rect x="552" y="24" width="248" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="568" y="52" fill="#c084fc" font-size="13" font-weight="700">3. OTIO &amp; BOLT CRANE EXPORT</text>
            <rect x="568" y="70" width="216" height="156" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="580" y="94" fill="#f8fafc" font-size="11" font-weight="700">Physical Set Handoff:</text>
            <text x="580" y="116" fill="#cbd5e1" font-size="10">1. Exports frame-accurate FCPXML /</text>
            <text x="580" y="132" fill="#cbd5e1" font-size="10">   OpenTimelineIO to Premiere/Resolve</text>
            <text x="580" y="152" fill="#cbd5e1" font-size="10">2. Exports .usd/.fbx camera splines</text>
            <text x="580" y="168" fill="#cbd5e1" font-size="10">   directly to physical Bolt crane</text>
            <text x="580" y="192" fill="#38bdf8" font-size="10" font-weight="700">3. Saves 2.5 shoot days on LED</text>
            <text x="580" y="208" fill="#34d399" font-size="10" font-weight="700">   volume stages (${e.motionControlCraneExportParityPct.toFixed(1)}% Parity)</text>

            <rect x="568" y="242" width="216" height="54" rx="8" fill="#064e3b" />
            <text x="580" y="264" fill="#ecfdf5" font-size="11" font-weight="700">Film &amp; TVC Pre-Production ROI</text>
            <text x="580" y="284" fill="#a7f3d0" font-size="12" font-weight="700">Savings: +$${e.annualFilmPreproductionSavingsMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const n=(a,s)=>{document.querySelector(a)?.addEventListener("click",()=>{Object.assign(t,l[s].defaultInput),r()})};n("#preset-recommended","openusd-camera-blocking-wan21-cameractrl-fbx-crane-recommended"),n("#preset-icvfx","led-volume-icvfx-bolt-motion-control-camera-export-mode"),n("#preset-vfx","runway-gen4-veo3-hero-vfx-shot-previs-mode"),n("#preset-naive","naive-script-to-t2v-without-3d-camera-blocking"),document.querySelector("#slider-seqs")?.addEventListener("input",a=>{t.monthlyPrevisSequencesCount=Number(a.target.value),r()}),document.querySelector("#toggle-usd")?.addEventListener("change",a=>{t.lockOpenUsd3dCameraAnd180AxisBlocking=a.target.checked,r()}),document.querySelector("#toggle-wan")?.addEventListener("change",a=>{t.enableWan21CameraCtrlPluckerAndCharacterLora=a.target.checked,r()}),document.querySelector("#toggle-export")?.addEventListener("change",a=>{t.enableFcpxmlAndUsdBoltCraneTrackExport=a.target.checked,r()})}r();

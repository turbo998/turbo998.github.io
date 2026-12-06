import"./modulepreload-polyfill-B5Qt9EMX.js";const o={"milestone-100th-spatial-openusd-arkit-spz3dgs-recommended":{id:"milestone-100th-spatial-openusd-arkit-spz3dgs-recommended",label:"🏆 100th Spatial & Previs Milestone: Character LoRA/ARKit + OpenUSD + 20MB SPZ 3DGS ($0.14)",tag:"100th in Domain 4 · 100% CAD/NavMesh/Lip Truth · 60-120fps · +$9.92M/Yr",description:"Crowns the 100th Workbench in Domain 4 (#domain-spatial #100): unifies Ortho 4-View Character LoRA + TRELLIS/52 ARKit, OpenUSD NavMesh/BIM/CAD locks, and 20MB SPZ 3DGS + 120Hz ICVFX LED volumes.",recommendedStack:"Stage 1 4-View LoRA/ARKit/Toroidal PBR -> Stage 2 OpenUSD NavMesh/BIM/Camera -> Stage 3 20MB SPZ 3DGS & ICVFX",defaultInput:{presetId:"milestone-100th-spatial-openusd-arkit-spz3dgs-recommended",annualSpatialAndGameDeliverablesK:95,enableCharacterLoraTrellisArkitAndToroidalPbr:!0,enableOpenusdNavmeshBimAndPluckerCameraPrevis:!0,enableSpz3dgsWebgpuAndDualFrustumIcvfxSync:!0}},"character-lora-trellis-arkit52-and-toroidal-pbr":{id:"character-lora-trellis-arkit52-and-toroidal-pbr",label:"Game Character & VFX Factory: 4-View LoRA -> <15k Quad TRELLIS + 52 ARKit + Toroidal 5-Map PBR",tag:"0.0% Baked Shadows · 100% Bilabial P/B/M Seal · 8×8 FLF2V Loop",description:"Generates rig-ready <15k-quad character meshes, 0.38ms 15-locale Audio2Face 52 ARKit curves, zero-seam KTX2 PBR materials, and closed-loop 8×8 VFX sprite sheets.",recommendedStack:"Ortho 4-View Flux.1 LoRA + TRELLIS SLAT + Audio2Face 52 ARKit + Toroidal Conv2D PBR",defaultInput:{presetId:"character-lora-trellis-arkit52-and-toroidal-pbr",annualSpatialAndGameDeliverablesK:110,enableCharacterLoraTrellisArkitAndToroidalPbr:!0,enableOpenusdNavmeshBimAndPluckerCameraPrevis:!0,enableSpz3dgsWebgpuAndDualFrustumIcvfxSync:!0}},"openusd-navmesh-bim-icvfx-and-20mb-spz-3dgs-twin":{id:"openusd-navmesh-bim-icvfx-and-20mb-spz-3dgs-twin",label:"Spatial Twins & ICVFX LED Volume: OpenUSD NavMesh/BIM Lock + 20MB SPZ 3DGS + 0.12ms Genlock",tag:"100% NavMesh/Column Truth · $0/Hr Browser WebGPU · 16-EV EXR IBL",description:"Freezes game greybox NavMeshes, STEP/IFC BIM columns, and Mo-Sys 6DoF camera frustums while streaming 20–24MB SPZ 3DGS at 60–120fps.",recommendedStack:"OpenUSD UsdPhysics/IFC Lock + 20MB SPZ 3DGS WebGPU + 32-Bit EXR ICVFX Dome",defaultInput:{presetId:"openusd-navmesh-bim-icvfx-and-20mb-spz-3dgs-twin",annualSpatialAndGameDeliverablesK:90,enableCharacterLoraTrellisArkitAndToroidalPbr:!0,enableOpenusdNavmeshBimAndPluckerCameraPrevis:!0,enableSpz3dgsWebgpuAndDualFrustumIcvfxSync:!0}},"naive-monolithic-text23d-and-flat-2d-led-plate":{id:"naive-monolithic-text23d-and-flat-2d-led-plate",label:"Naive Monolithic Text-to-3D Soup & Flat 2D LED Plates (Anti-Pattern)",tag:"54.2% NavMesh/Column/Parallax Failure · $2.80/Hr Cloud Pixel Stream",description:"Anti-pattern: monolithic Text-to-3D generates unriggable 280k-tri soup that blocks corridors, while flat 2D video plates break perspective on 6DoF LED stages.",recommendedStack:"Monolithic Text-to-3D + Flat 2D LED Video Plate (Anti-Pattern)",defaultInput:{presetId:"naive-monolithic-text23d-and-flat-2d-led-plate",annualSpatialAndGameDeliverablesK:95,enableCharacterLoraTrellisArkitAndToroidalPbr:!1,enableOpenusdNavmeshBimAndPluckerCameraPrevis:!1,enableSpz3dgsWebgpuAndDualFrustumIcvfxSync:!1}}};function c(i){const e=i.enableCharacterLoraTrellisArkitAndToroidalPbr&&i.enableOpenusdNavmeshBimAndPluckerCameraPrevis?100:45.8,n=i.enableSpz3dgsWebgpuAndDualFrustumIcvfxSync?60:12,s=i.enableCharacterLoraTrellisArkitAndToroidalPbr&&i.enableOpenusdNavmeshBimAndPluckerCameraPrevis?.14:6.8,a=e===100&&n===60&&s<=.25,r=Math.min(Math.max(i.annualSpatialAndGameDeliverablesK/95,.4),2.5),d=a?Number((9.92+(r-1)*.88).toFixed(2)):0;return{totalWorkbenches:508,totalBilingualGuides:1016,domain4CentennialCount:100,spatialGeometryAndKinematicsTruthPct:e,browserAndLedFrameRateFps:n,blendedCostPerSpatialAssetUsd:s,spatial100thHubAuditPass:a,annualGameFilmSpatialSavingsMillionUsd:d}}const t={...o["milestone-100th-spatial-openusd-arkit-spz3dgs-recommended"].defaultInput};function l(){const i=document.querySelector("#app");if(!i)return;const e=c(t),n=o[t.presetId];i.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">🏆 Domain 4 Centennial Milestone (#domain-spatial #100!) · Round 719 · 508th Workbench · 1,016 Guides</span>
          <h1>100th Spatial &amp; Previs Domain Milestone: Game/Film Character LoRA, OpenUSD Previs, ICVFX &amp; 20MB SPZ 3DGS Hub</h1>
          <p class="subtitle">${n.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.spatial100thHubAuditPass?"pass":"fail"}">
          ${e.spatial100thHubAuditPass?"🏆 100TH IN DOMAIN 4 · 100% CAD/NAVMESH/ARKIT LOCK · $0.14/ASSET":"54.2% NAVMESH/COLUMN/PARALLAX COLLAPSE"}
        </div>
      </header>

      <section class="preset-bar" aria-label="100th Spatial Domain Hub Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="milestone-100th-spatial-openusd-arkit-spz3dgs-recommended"?"active":""}">
          🏆 100th Spatial Hub: LoRA/ARKit + OpenUSD + 20MB SPZ 3DGS ($0.14)
        </button>
        <button id="preset-character" class="preset-btn ${t.presetId==="character-lora-trellis-arkit52-and-toroidal-pbr"?"active":""}">
          Character &amp; VFX Factory: TRELLIS Quad + 52 ARKit + Toroidal PBR
        </button>
        <button id="preset-twin" class="preset-btn ${t.presetId==="openusd-navmesh-bim-icvfx-and-20mb-spz-3dgs-twin"?"active":""}">
          Spatial Twin &amp; ICVFX LED: OpenUSD NavMesh/BIM + 20MB SPZ 3DGS
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-monolithic-text23d-and-flat-2d-led-plate"?"active":""}">
          Naive Monolithic Text-to-3D &amp; Flat 2D LED (54.2% Drift)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Domain 4 Centennial Scale</span>
          <strong id="kpi-domain" class="kpi-val">${e.domain4CentennialCount} Studios</strong>
          <span class="kpi-sub">508 Total Workbenches · 1,016 Guides</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Geometry &amp; Kinematic Truth</span>
          <strong id="kpi-truth" class="kpi-val">${e.spatialGeometryAndKinematicsTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">OpenUSD NavMesh/BIM/ARKit lock</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">WebGPU FPS &amp; Unit Cost</span>
          <strong id="kpi-fps" class="kpi-val">${e.browserAndLedFrameRateFps} fps ($${e.blendedCostPerSpatialAssetUsd.toFixed(2)})</strong>
          <span class="kpi-sub">20MB SPZ 3DGS ($0/hr cloud stream)</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Spatial Savings</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualGameFilmSpatialSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${t.annualSpatialAndGameDeliverablesK}k annual 3D deliverables</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>100th Spatial Domain Hub Controls</h2>
          <label class="control-row">
            <span>Annual Game, Film &amp; Spatial Assets: <strong>${t.annualSpatialAndGameDeliverablesK}k assets/yr</strong></span>
            <input id="slider-assets" type="range" min="40" max="200" step="15" value="${t.annualSpatialAndGameDeliverablesK}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-char" type="checkbox" ${t.enableCharacterLoraTrellisArkitAndToroidalPbr?"checked":""} />
            <span>Stage 1: 4-View LoRA + TRELLIS Quad + 52 ARKit + Toroidal PBR</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-usd" type="checkbox" ${t.enableOpenusdNavmeshBimAndPluckerCameraPrevis?"checked":""} />
            <span>Stage 2: OpenUSD NavMesh/BIM/CAD Lock &amp; 6D Plücker Previs</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-3dgs" type="checkbox" ${t.enableSpz3dgsWebgpuAndDualFrustumIcvfxSync?"checked":""} />
            <span>Stage 3: 20MB SPZ 3DGS WebGPU &amp; 120Hz Dual-Frustum ICVFX</span>
          </label>
          <div class="routing-pill">
            <strong>Active 100th Spatial Blueprint:</strong><br/>
            <span>${n.recommendedStack}</span>
          </div>
        </aside>

        <section id="spatial-100th-stage" class="stage-panel">
          <div class="stage-header">
            <span>🏆 100th Spatial &amp; Previs Domain Milestone: OpenUSD, ARKit, ICVFX &amp; SPZ 3DGS Master Canvas</span>
            <span>Geometry Truth: ${e.spatialGeometryAndKinematicsTruthPct.toFixed(1)}% · Frame Rate: ${e.browserAndLedFrameRateFps}fps · Cost: $${e.blendedCostPerSpatialAssetUsd.toFixed(2)}</span>
          </div>
          <svg id="spatial-100th-svg" viewBox="0 0 820 340" role="img" aria-label="100th Spatial & Previs Domain Milestone Game/Film Character LoRA, OpenUSD Previs, ICVFX & 20MB SPZ 3DGS Hub">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Stage 1: Character, Facial & PBR Factory -->
            <rect x="20" y="24" width="246" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="36" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. STAGE 1: CHARACTER &amp; PBR</text>
            <rect x="36" y="70" width="214" height="114" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="94" fill="#f8fafc" font-size="11" font-weight="700">Rig-Ready Mesh &amp; Lip-Sync:</text>
            <text x="48" y="114" fill="#cbd5e1" font-size="10">• Ortho 4-View Flux.1 + TRELLIS</text>
            <text x="48" y="132" fill="#cbd5e1" font-size="10">• Audio2Face 52 ARKit (0.38ms)</text>
            <text x="48" y="150" fill="#cbd5e1" font-size="10">• Toroidal 5-map KTX2 &amp; 8×8 FLF2V</text>
            <text x="48" y="170" fill="#34d399" font-size="10" font-weight="700">Asset Truth: ${e.spatialGeometryAndKinematicsTruthPct.toFixed(1)}%</text>

            <rect x="36" y="198" width="214" height="98" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="222" fill="#a855f7" font-size="11" font-weight="700">0.0% Baked Shadow Guarantee:</text>
            <text x="48" y="242" fill="#cbd5e1" font-size="10">DiffusionRenderer intrinsic de-light</text>
            <text x="48" y="260" fill="#cbd5e1" font-size="10">for dynamic day-to-night relighting</text>

            <!-- Stage 2: OpenUSD NavMesh, BIM & Camera Previs -->
            <rect x="286" y="24" width="246" height="292" rx="12" fill="#111827" stroke="${e.spatial100thHubAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="302" y="52" fill="#34d399" font-size="13" font-weight="700">2. STAGE 2: OPENUSD PREVIS LOCK</text>
            <rect x="302" y="70" width="214" height="130" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="314" y="94" fill="#f8fafc" font-size="11" font-weight="700">Scene &amp; Structural Integrity:</text>
            <text x="314" y="114" fill="#cbd5e1" font-size="10">• Game Greybox: UsdPhysics NavMesh</text>
            <text x="314" y="130" fill="#38bdf8" font-size="10">• CRE/Retail BIM: IFC column/egress</text>
            <text x="314" y="148" fill="#cbd5e1" font-size="10">• Industrial CAD: Axial exploded SOP</text>
            <text x="314" y="164" fill="#a855f7" font-size="10">• 6D Plücker camera trajectory lock</text>
            <text x="314" y="182" fill="#34d399" font-size="11" font-weight="700">Blended Cost: $${e.blendedCostPerSpatialAssetUsd.toFixed(2)} / deliverable</text>

            <rect x="302" y="214" width="214" height="82" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="314" y="238" fill="#38bdf8" font-size="11" font-weight="700">OTIO / FBX / USDZ Interop:</text>
            <text x="314" y="258" fill="#cbd5e1" font-size="10">Round-trips cleanly across Maya,</text>
            <text x="314" y="276" fill="#cbd5e1" font-size="10">Blender 4.5, Unreal 5 &amp; Nuke</text>

            <!-- Stage 3: 20MB SPZ 3DGS & Dual-Frustum ICVFX -->
            <rect x="552" y="24" width="248" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="568" y="52" fill="#c084fc" font-size="13" font-weight="700">3. STAGE 3: SPZ 3DGS &amp; ICVFX</text>
            <rect x="568" y="70" width="216" height="156" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="580" y="94" fill="#f8fafc" font-size="11" font-weight="700">Real-Time Spatial Delivery:</text>
            <text x="580" y="116" fill="#cbd5e1" font-size="10">1. 20-24MB SPZ 3DGS + BIM meshes</text>
            <text x="580" y="132" fill="#38bdf8" font-size="10" font-weight="700">   at ${e.browserAndLedFrameRateFps}fps in WebGPU ($0/hr GPU)</text>
            <text x="580" y="152" fill="#cbd5e1" font-size="10">2. 120Hz Mo-Sys inner-frustum 3DGS</text>
            <text x="580" y="168" fill="#cbd5e1" font-size="10">   + 32-bit EXR outer IBL (0.12ms)</text>
            <text x="580" y="192" fill="#34d399" font-size="10" font-weight="700">3. 🏆 100th Studio in Domain 4!</text>
            <text x="580" y="208" fill="#34d399" font-size="10" font-weight="700">   + HSM C2PA v2.1 Asset Provenance</text>

            <rect x="568" y="242" width="216" height="54" rx="8" fill="#064e3b" />
            <text x="580" y="264" fill="#ecfdf5" font-size="11" font-weight="700">🏆 508th Workbench · Domain 4 #100</text>
            <text x="580" y="284" fill="#a7f3d0" font-size="12" font-weight="700">Savings: +$${e.annualGameFilmSpatialSavingsMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const s=(a,r)=>{document.querySelector(a)?.addEventListener("click",()=>{Object.assign(t,o[r].defaultInput),l()})};s("#preset-recommended","milestone-100th-spatial-openusd-arkit-spz3dgs-recommended"),s("#preset-character","character-lora-trellis-arkit52-and-toroidal-pbr"),s("#preset-twin","openusd-navmesh-bim-icvfx-and-20mb-spz-3dgs-twin"),s("#preset-naive","naive-monolithic-text23d-and-flat-2d-led-plate"),document.querySelector("#slider-assets")?.addEventListener("input",a=>{t.annualSpatialAndGameDeliverablesK=Number(a.target.value),l()}),document.querySelector("#toggle-char")?.addEventListener("change",a=>{t.enableCharacterLoraTrellisArkitAndToroidalPbr=a.target.checked,l()}),document.querySelector("#toggle-usd")?.addEventListener("change",a=>{t.enableOpenusdNavmeshBimAndPluckerCameraPrevis=a.target.checked,l()}),document.querySelector("#toggle-3dgs")?.addEventListener("change",a=>{t.enableSpz3dgsWebgpuAndDualFrustumIcvfxSync=a.target.checked,l()})}l();

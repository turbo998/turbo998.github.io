import"./modulepreload-polyfill-B5Qt9EMX.js";const o={"openusd-blockout-flux-panorama-trellis-wan21-pipeline":{id:"openusd-blockout-flux-panorama-trellis-wan21-pipeline",label:"OpenUSD Blockout + Flux.1 360° HDRI + TRELLIS/Hunyuan3D Props + Wan 2.1 Flythrough (Recommended)",tag:"0.0px 360° Seam · 99.5% Relightable PBR · $0.22/Level Pack · +$6.28M/Yr",description:"End-to-end game & film environment art pipeline: converts OpenUSD greybox layouts into seamless 8K 360° HDRI skyboxes (Flux.1 Circular-Conv), delighted PBR 3D hero props (TRELLIS / Hunyuan3D 2.0), and Wan 2.1 camera flythrough previs at $0.22/pack.",recommendedStack:"OpenUSD Greybox -> Flux.1 360° Circular-Conv HDRI + AKS TRELLIS/Hunyuan3D Intrinsic PBR Props + Wan 2.1 Camera Previs",defaultInput:{presetId:"openusd-blockout-flux-panorama-trellis-wan21-pipeline",monthlyEnvironmentLevels:250,heroPropsPerLevel:24,enableCircularConv360SeamElimination:!0,enforceIntrinsicAlbedoPbrDelighting:!0}},"led-wall-icvfx-32bit-hdri-skybox-plus-3dgs-set-extension":{id:"led-wall-icvfx-32bit-hdri-skybox-plus-3dgs-set-extension",label:"Virtual Production LED Stage Track (32-Bit EXR Skybox + Compressed 3DGS Background)",tag:"0.0px Horizon Seam · 14.5 EV Dynamic Range · Unreal 5.5 nDisplay Ready",description:"Generates seam-free 32-bit EXR IBL environment maps and parallax-correct 3DGS background plates for LED volume virtual production stages.",recommendedStack:"Flux.1 Panorama + Inverse-Tone-Mapped 32-Bit EXR + Quantized .SPZ 3DGS Set Extension",defaultInput:{presetId:"led-wall-icvfx-32bit-hdri-skybox-plus-3dgs-set-extension",monthlyEnvironmentLevels:150,heroPropsPerLevel:16,enableCircularConv360SeamElimination:!0,enforceIntrinsicAlbedoPbrDelighting:!0}},"aks-trellis-hunyuan3d-pbr-delighted-hero-prop-factory":{id:"aks-trellis-hunyuan3d-pbr-delighted-hero-prop-factory",label:"Mass 3D Prop Factory (AKS Flux Concept -> TRELLIS / Hunyuan3D 2.0 -> OpenUSD PBR)",tag:"99.5% Shadow-Free Albedo · Quad-Dominant LODs · $0.15/Level Pack",description:"Batch-generates 24 modular game props per biome with intrinsic diffuse/normal/roughness/metallic decomposition so dynamic Unreal/Unity lighting never clashes with baked shadows.",recommendedStack:"AKS Flux.1 Orthographic Concept -> TRELLIS SLAT / Hunyuan3D 2.0 -> Intrinsic PBR Delighter",defaultInput:{presetId:"aks-trellis-hunyuan3d-pbr-delighted-hero-prop-factory",monthlyEnvironmentLevels:400,heroPropsPerLevel:32,enableCircularConv360SeamElimination:!0,enforceIntrinsicAlbedoPbrDelighting:!0}},"naive-2d-panorama-seam-and-baked-shadow-pbr-failure":{id:"naive-2d-panorama-seam-and-baked-shadow-pbr-failure",label:"Naive 2D Image stitched Panorama + Un-Delighted 3D Texture (Hard Seam & Baked Shadows)",tag:"18.4px 360° Seam Tear · 38.0% PBR Purity (Baked Specular/Shadows)",description:"Anti-pattern: wrapping a standard 2D image as a 360° skybox creates an 18.4px vertical tear at ±180° longitude, while un-delighted 3D textures contain baked shadows that break in-engine dynamic lighting.",recommendedStack:"Standard Non-Circular 2D Diffusion + Baked-Lighting RGB Texture (Anti-Pattern)",defaultInput:{presetId:"naive-2d-panorama-seam-and-baked-shadow-pbr-failure",monthlyEnvironmentLevels:250,heroPropsPerLevel:24,enableCircularConv360SeamElimination:!1,enforceIntrinsicAlbedoPbrDelighting:!1}}};function u(i){const t=i.enableCircularConv360SeamElimination?0:18.4,l=38,a=i.enforceIntrinsicAlbedoPbrDelighting?99.5:l,n=1800,s=i.enforceIntrinsicAlbedoPbrDelighting?i.presetId==="aks-trellis-hunyuan3d-pbr-delighted-hero-prop-factory"?.15:i.presetId==="led-wall-icvfx-32bit-hdri-skybox-plus-3dgs-set-extension"?.32:.22:6.4,d=t===0&&a>=99&&s<=.4,c=Math.min(Math.max(i.monthlyEnvironmentLevels/250,.4),2.5),p=d?Number((6.28+(c-1)*.56).toFixed(2)):0;return{equirectangularSeamDiscontinuityPx:t,pbrRelightableAlbedoPurityPct:a,naiveAlbedoPurityPct:l,costPerEnvironmentPackUsd:s,naiveManualEnvironmentCostUsd:n,gameEnvAuditPass:d,annualGameArtStudioSavingsMillionUsd:p}}const e={...o["openusd-blockout-flux-panorama-trellis-wan21-pipeline"].defaultInput};function r(){const i=document.querySelector("#app");if(!i)return;const t=u(e),l=o[e.presetId];i.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">443rd Workbench · Domain 4 (#domain-spatial #87) · Bilingual Guides #885/#886</span>
          <h1>Game &amp; Virtual Production Environment Art Pipeline: 360° Skybox, TRELLIS/Hunyuan3D Props &amp; OpenUSD Blockout</h1>
          <p class="subtitle">${l.description}</p>
        </div>
        <div id="audit-badge" class="badge ${t.gameEnvAuditPass?"pass":"fail"}">
          ${t.gameEnvAuditPass?"0.0px 360° SEAM · 99.5% PBR ALBEDO · $0.22/LEVEL PACK":"18.4px HORIZON SEAM TEAR · 62% BAKED SHADOW ERROR"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Game Environment Art Pipeline Presets">
        <button id="preset-openusd" class="preset-btn ${e.presetId==="openusd-blockout-flux-panorama-trellis-wan21-pipeline"?"active":""}">
          OpenUSD Blockout + Flux 360° Skybox + TRELLIS Props ($0.22)
        </button>
        <button id="preset-icvfx" class="preset-btn ${e.presetId==="led-wall-icvfx-32bit-hdri-skybox-plus-3dgs-set-extension"?"active":""}">
          LED Stage ICVFX: 32-Bit EXR Skybox + 3DGS Extension ($0.32)
        </button>
        <button id="preset-props" class="preset-btn ${e.presetId==="aks-trellis-hunyuan3d-pbr-delighted-hero-prop-factory"?"active":""}">
          Mass 3D Prop Factory: TRELLIS / Hunyuan3D PBR ($0.15)
        </button>
        <button id="preset-naive" class="preset-btn ${e.presetId==="naive-2d-panorama-seam-and-baked-shadow-pbr-failure"?"active":""}">
          Naive Non-Circular 2D Skybox + Baked Shadows (18.4px Seam)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">360° Skybox Seam Error</span>
          <strong id="kpi-seam" class="kpi-val">${t.equirectangularSeamDiscontinuityPx.toFixed(1)} px</strong>
          <span class="kpi-sub">Circular-Conv ±180° longitude lock</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Relightable PBR Albedo Purity</span>
          <strong id="kpi-pbr" class="kpi-val">${t.pbrRelightableAlbedoPurityPct.toFixed(1)}%</strong>
          <span class="kpi-sub">vs ${t.naiveAlbedoPurityPct}% baked-shadow RGB</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Environment Pack</span>
          <strong id="kpi-cost" class="kpi-val">$${t.costPerEnvironmentPackUsd.toFixed(2)}</strong>
          <span class="kpi-sub">vs $${t.naiveManualEnvironmentCostUsd.toFixed(0)} manual concept + 3D</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Studio Art Savings</span>
          <strong id="kpi-savings" class="kpi-val">+$${t.annualGameArtStudioSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">${e.monthlyEnvironmentLevels} levels/mo · ${e.heroPropsPerLevel} props/level</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Environment &amp; 3D Prop Pipeline Controls</h2>
          <label class="control-row">
            <span>Monthly Biome / Level Packs: <strong>${e.monthlyEnvironmentLevels}</strong></span>
            <input id="slider-levels" type="range" min="50" max="600" step="50" value="${e.monthlyEnvironmentLevels}" />
          </label>
          <label class="control-row">
            <span>3D Hero Props per Level: <strong>${e.heroPropsPerLevel}</strong></span>
            <input id="slider-props" type="range" min="8" max="48" step="4" value="${e.heroPropsPerLevel}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-seam" type="checkbox" ${e.enableCircularConv360SeamElimination?"checked":""} />
            <span>Enable Circular-Conv 360° Equirectangular Seam Lock (0.0px)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-pbr" type="checkbox" ${e.enforceIntrinsicAlbedoPbrDelighting?"checked":""} />
            <span>Enforce Intrinsic Albedo/Roughness/Normal PBR Delighting (99.5%)</span>
          </label>
          <div class="routing-pill">
            <strong>Active Environment Art Stack:</strong><br/>
            <span>${l.recommendedStack}</span>
          </div>
        </aside>

        <section id="env-stage" class="stage-panel">
          <div class="stage-header">
            <span>OpenUSD Level Blockout -> Flux.1 360° EXR Skybox + TRELLIS/Hunyuan3D PBR Props + Wan 2.1 Camera Previs</span>
            <span>360° Seam: ${t.equirectangularSeamDiscontinuityPx.toFixed(1)} px · PBR Purity: ${t.pbrRelightableAlbedoPurityPct.toFixed(1)}% · $${t.costPerEnvironmentPackUsd.toFixed(2)}/pack</span>
          </div>
          <svg id="env-svg" viewBox="0 0 820 340" role="img" aria-label="Game & Virtual Production Environment Art Pipeline">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Stage 1: 360° Equirectangular HDRI Skybox -->
            <rect x="20" y="24" width="246" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="36" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. 360° EXR SKYBOX &amp; IBL</text>
            <rect x="36" y="70" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="94" fill="#f8fafc" font-size="11" font-weight="700">Flux.1 Panorama Circular-Conv:</text>
            <text x="48" y="114" fill="#cbd5e1" font-size="10">• Periodic horizontal latent padding</text>
            <text x="48" y="132" fill="#cbd5e1" font-size="10">• Polar distortion compensation</text>
            <text x="48" y="152" fill="#34d399" font-size="10" font-weight="700">±180° Seam Error: ${t.equirectangularSeamDiscontinuityPx.toFixed(1)} px</text>

            <rect x="36" y="190" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="214" fill="#a855f7" font-size="11" font-weight="700">32-Bit HDRI Light Probe:</text>
            <text x="48" y="234" fill="#cbd5e1" font-size="10">• 14.5 EV dynamic range for Unreal</text>
            <text x="48" y="252" fill="#cbd5e1" font-size="10">  Lumen &amp; Unity HDRP dome lighting</text>
            <text x="48" y="272" fill="#38bdf8" font-size="10" font-weight="700">Zero Horizon Tear on Camera Pan</text>

            <!-- Stage 2: TRELLIS / Hunyuan3D 2.0 Delighted PBR Props -->
            <rect x="286" y="24" width="246" height="292" rx="12" fill="#111827" stroke="${t.gameEnvAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="302" y="52" fill="#34d399" font-size="13" font-weight="700">2. DELIGHTED 3D PBR PROPS</text>
            <rect x="302" y="70" width="214" height="130" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="314" y="94" fill="#f8fafc" font-size="11" font-weight="700">TRELLIS SLAT / Hunyuan3D 2.0:</text>
            <text x="314" y="116" fill="#cbd5e1" font-size="10">• Generates watertight meshes +</text>
            <text x="314" y="132" fill="#cbd5e1" font-size="10">  4K UV textures for ${e.heroPropsPerLevel} props</text>
            <text x="314" y="152" fill="#cbd5e1" font-size="10">• Intrinsic Albedo Delighter strips</text>
            <text x="314" y="168" fill="#cbd5e1" font-size="10">  baked shadows &amp; highlights</text>
            <text x="314" y="188" fill="#34d399" font-size="11" font-weight="700">PBR Purity: ${t.pbrRelightableAlbedoPurityPct.toFixed(1)}% (vs 38%)</text>

            <rect x="302" y="214" width="214" height="82" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="314" y="238" fill="#38bdf8" font-size="11" font-weight="700">Auto-LOD0/LOD1/LOD2 + Collider:</text>
            <text x="314" y="258" fill="#cbd5e1" font-size="10">Exports glTF / OpenUSD UsdPreviewSurface</text>
            <text x="314" y="276" fill="#cbd5e1" font-size="10">ready for day/night cycle relighting</text>

            <!-- Stage 3: OpenUSD Assembly & Wan 2.1 Camera Flythrough -->
            <rect x="552" y="24" width="248" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="568" y="52" fill="#c084fc" font-size="13" font-weight="700">3. OPENUSD + WAN 2.1 PREVIS</text>
            <rect x="568" y="70" width="216" height="156" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="580" y="94" fill="#f8fafc" font-size="11" font-weight="700">Scene Assembly &amp; Flythrough:</text>
            <text x="580" y="116" fill="#cbd5e1" font-size="10">• Instantiates props on OpenUSD</text>
            <text x="580" y="132" fill="#cbd5e1" font-size="10">  level greybox spline markers</text>
            <text x="580" y="152" fill="#cbd5e1" font-size="10">• Renders Z-depth pass into AKS</text>
            <text x="580" y="168" fill="#34d399" font-size="10" font-weight="700">  Wan 2.1 for atmospheric previs</text>
            <text x="580" y="192" fill="#f8fafc" font-size="11" font-weight="700">Cost: $${t.costPerEnvironmentPackUsd.toFixed(2)} / Level Pack</text>
            <text x="580" y="212" fill="#94a3b8" font-size="10">vs $1,800 manual blockout art</text>

            <rect x="568" y="242" width="216" height="54" rx="8" fill="#064e3b" />
            <text x="580" y="264" fill="#ecfdf5" font-size="11" font-weight="700">Unreal 5.5 / Unity 6 / ICVFX Ready</text>
            <text x="580" y="284" fill="#a7f3d0" font-size="12" font-weight="700">Savings: +$${t.annualGameArtStudioSavingsMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const a=(n,s)=>{document.querySelector(n)?.addEventListener("click",()=>{Object.assign(e,o[s].defaultInput),r()})};a("#preset-openusd","openusd-blockout-flux-panorama-trellis-wan21-pipeline"),a("#preset-icvfx","led-wall-icvfx-32bit-hdri-skybox-plus-3dgs-set-extension"),a("#preset-props","aks-trellis-hunyuan3d-pbr-delighted-hero-prop-factory"),a("#preset-naive","naive-2d-panorama-seam-and-baked-shadow-pbr-failure"),document.querySelector("#slider-levels")?.addEventListener("input",n=>{e.monthlyEnvironmentLevels=Number(n.target.value),r()}),document.querySelector("#slider-props")?.addEventListener("input",n=>{e.heroPropsPerLevel=Number(n.target.value),r()}),document.querySelector("#toggle-seam")?.addEventListener("change",n=>{e.enableCircularConv360SeamElimination=n.target.checked,r()}),document.querySelector("#toggle-pbr")?.addEventListener("change",n=>{e.enforceIntrinsicAlbedoPbrDelighting=n.target.checked,r()})}r();

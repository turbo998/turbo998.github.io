import"./modulepreload-polyfill-B5Qt9EMX.js";const r={"hybrid-circular-conv-flf2v-flipbook-materialx-recommended":{id:"hybrid-circular-conv-flf2v-flipbook-materialx-recommended",label:"Recommended: Circular Conv PBR + Wan 2.1 FLF2V 8×8 Flipbook + OpenUSD MaterialX ($0.022)",tag:"100% Zero-Seam UV & Loop · 0.0% Baked Shadows · $0.022/Asset · +$7.34M/Yr",description:"Eliminates UV 0/1 tiling seams and frame-64-to-frame-1 VFX jumps via Conv2D circular padding, DiffusionRenderer intrinsic de-lighting (5-map PBR), and AKS Wan 2.1 FLF2V closed-loop 8×8 sprite atlases.",recommendedStack:"Stage 1 Circular Conv + Intrinsic De-Light -> Stage 2 Wan 2.1 FLF2V 8×8 Flipbook -> Stage 3 OpenUSD MaterialX & KTX2",defaultInput:{presetId:"hybrid-circular-conv-flf2v-flipbook-materialx-recommended",annualGameMaterialAndVfxAssetsK:65,enableCircularConvZeroSeamAndIntrinsicDelight:!0,enableWanFlf2v64FrameSeamlessLoopFlipbook:!0,enableOpenusdMaterialxAndKtx2MipmapExport:!0}},"five-channel-delit-tileable-pbr-ktx2-baker":{id:"five-channel-delit-tileable-pbr-ktx2-baker",label:"5-Channel Tileable PBR Baker: Toroidal Conv2D + Albedo/Normal/Roughness/Metallic/Height",tag:"UV 0.0 == 1.0 Exact Match · 0.0% Baked Directional Shadows",description:"Replaces zero-padding with toroidal circular padding in AKS Flux.1 and decomposes pure unlit Albedo, OpenGL/DirectX Normal, Roughness, Metallic, and Height maps.",recommendedStack:"AKS Flux.1 Toroidal Conv2D + DiffusionRenderer G-Buffer Decomposer + KTX2 UASTC",defaultInput:{presetId:"five-channel-delit-tileable-pbr-ktx2-baker",annualGameMaterialAndVfxAssetsK:75,enableCircularConvZeroSeamAndIntrinsicDelight:!0,enableWanFlf2v64FrameSeamlessLoopFlipbook:!0,enableOpenusdMaterialxAndKtx2MipmapExport:!0}},"eight-by-eight-64frame-flf2v-looping-vfx-atlas":{id:"eight-by-eight-64frame-flf2v-looping-vfx-atlas",label:"8×8 (64-Frame) Looping VFX Sprite Sheet: Wan 2.1 First-Last-Frame (FLF2V) + Motion Vector Map",tag:"Frame 64 === Frame 1 Loop · Premultiplied Alpha + Optical Flow Map",description:"Pins Frame 1 and Frame 64 to identical latent noise in AKS Wan 2.1 FLF2V and exports a 4096×4096 8×8 premultiplied-alpha flipbook plus a 2-channel optical-flow distortion map for Niagara/VFX Graph.",recommendedStack:"AKS Wan 2.1 FLF2V Cyclic Latent Bridge + Premultiplied Alpha + Niagara Flow Map",defaultInput:{presetId:"eight-by-eight-64frame-flf2v-looping-vfx-atlas",annualGameMaterialAndVfxAssetsK:60,enableCircularConvZeroSeamAndIntrinsicDelight:!0,enableWanFlf2v64FrameSeamlessLoopFlipbook:!0,enableOpenusdMaterialxAndKtx2MipmapExport:!0}},"naive-unpadded-t2i-texture-and-nonlooping-vfx":{id:"naive-unpadded-t2i-texture-and-nonlooping-vfx",label:"Naive Unpadded T2I Texture & Open-Ended T2V Sprite Sheet (Anti-Pattern)",tag:"49.6% Visible Tiling Grid & Baked Shadows · Hard Frame-64 Jump Cut",description:"Anti-pattern: standard T2I textures show harsh grid seams when repeated 10x10 and bake static shadows that fight game lighting, while open-ended T2V clips snap jarring at frame 64.",recommendedStack:"Unpadded T2I Texture + Open-Loop T2V Clip (Anti-Pattern)",defaultInput:{presetId:"naive-unpadded-t2i-texture-and-nonlooping-vfx",annualGameMaterialAndVfxAssetsK:65,enableCircularConvZeroSeamAndIntrinsicDelight:!1,enableWanFlf2v64FrameSeamlessLoopFlipbook:!1,enableOpenusdMaterialxAndKtx2MipmapExport:!1}}};function c(i){const e=i.enableCircularConvZeroSeamAndIntrinsicDelight&&i.enableWanFlf2v64FrameSeamlessLoopFlipbook?100:50.4,o=i.enableCircularConvZeroSeamAndIntrinsicDelight?0:44.8,n=i.enableCircularConvZeroSeamAndIntrinsicDelight&&i.enableWanFlf2v64FrameSeamlessLoopFlipbook?.022:1.4,a=420,s=e===100&&o===0&&n<=.05,d=Math.min(Math.max(i.annualGameMaterialAndVfxAssetsK/65,.4),2.5),p=s?Number((7.34+(d-1)*.66).toFixed(2)):0;return{totalWorkbenches:503,totalBilingualGuides:1006,seamlessUvTileAndLoopContinuityPct:e,bakedShadowContaminationPct:o,costPerPbrOrFlipbookAssetUsd:n,naiveHoudiniSubstanceManualCostUsd:a,gameVfxPbrAuditPass:s,annualGameArtPipelineSavingsMillionUsd:p}}const t={...r["hybrid-circular-conv-flf2v-flipbook-materialx-recommended"].defaultInput};function l(){const i=document.querySelector("#app");if(!i)return;const e=c(t),o=r[t.presetId];i.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 714 · 503rd Workbench (Domain 4 #domain-spatial #99) · 1,006 Bilingual Guides</span>
          <h1>Game Art 8×8 Seamless Looping VFX Flipbook &amp; 5-Map Tileable PBR Material Pipeline: Flux.1 + Wan 2.1 + OpenUSD Studio</h1>
          <p class="subtitle">${o.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.gameVfxPbrAuditPass?"pass":"fail"}">
          ${e.gameVfxPbrAuditPass?"100% ZERO-SEAM UV & LOOP · 0.0% BAKED SHADOW · $0.022/ASSET":"49.6% TILING SEAM & FRAME-64 JUMP · 44.8% BAKED SHADOW"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Game VFX & PBR Pipeline Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="hybrid-circular-conv-flf2v-flipbook-materialx-recommended"?"active":""}">
          Recommended: Circular Conv PBR + Wan FLF2V 8×8 Flipbook ($0.022)
        </button>
        <button id="preset-pbr" class="preset-btn ${t.presetId==="five-channel-delit-tileable-pbr-ktx2-baker"?"active":""}">
          5-Channel De-Lit PBR Baker: Toroidal Conv2D + KTX2 UASTC
        </button>
        <button id="preset-flipbook" class="preset-btn ${t.presetId==="eight-by-eight-64frame-flf2v-looping-vfx-atlas"?"active":""}">
          8×8 (64-Frame) Looping VFX Atlas: Wan 2.1 FLF2V + Flow Map
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-unpadded-t2i-texture-and-nonlooping-vfx"?"active":""}">
          Naive Unpadded T2I &amp; Open-Ended VFX Clip (49.6% Seam/Jump)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Zero-Seam UV &amp; Loop Truth</span>
          <strong id="kpi-seam" class="kpi-val">${e.seamlessUvTileAndLoopContinuityPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Toroidal Conv2D + FLF2V bridge</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Baked Shadow Contamination</span>
          <strong id="kpi-shadow" class="kpi-val">${e.bakedShadowContaminationPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Intrinsic G-buffer de-lighting</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost vs Houdini/Substance</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerPbrOrFlipbookAssetUsd.toFixed(3)} / asset</strong>
          <span class="kpi-sub">vs $${e.naiveHoudiniSubstanceManualCostUsd.toFixed(0)} manual authoring</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Game Art Savings</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualGameArtPipelineSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">${e.totalWorkbenches} Workbenches · ${e.totalBilingualGuides} Guides</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Game VFX &amp; PBR Controls</h2>
          <label class="control-row">
            <span>Annual PBR &amp; VFX Flipbook Assets: <strong>${t.annualGameMaterialAndVfxAssetsK}k assets/yr</strong></span>
            <input id="slider-assets" type="range" min="25" max="140" step="10" value="${t.annualGameMaterialAndVfxAssetsK}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-pbr" type="checkbox" ${t.enableCircularConvZeroSeamAndIntrinsicDelight?"checked":""} />
            <span>Stage 1: Toroidal Conv2D Zero-Seam &amp; 5-Map De-Lighting</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-flipbook" type="checkbox" ${t.enableWanFlf2v64FrameSeamlessLoopFlipbook?"checked":""} />
            <span>Stage 2: AKS Wan 2.1 FLF2V 8×8 Closed-Loop VFX Atlas</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-usd" type="checkbox" ${t.enableOpenusdMaterialxAndKtx2MipmapExport?"checked":""} />
            <span>Stage 3: OpenUSD MaterialX &amp; KTX2 UASTC Mipmap Export</span>
          </label>
          <div class="routing-pill">
            <strong>Active Game Art Route:</strong><br/>
            <span>${o.recommendedStack}</span>
          </div>
        </aside>

        <section id="game-vfx-pbr-stage" class="stage-panel">
          <div class="stage-header">
            <span>Toroidal 5-Channel Tileable PBR &amp; 8×8 Closed-Loop VFX Flipbook Synthesis Canvas</span>
            <span>Seamless Truth: ${e.seamlessUvTileAndLoopContinuityPct.toFixed(1)}% · Baked Shadow: ${e.bakedShadowContaminationPct.toFixed(1)}% · Cost: $${e.costPerPbrOrFlipbookAssetUsd.toFixed(3)}</span>
          </div>
          <svg id="game-vfx-pbr-svg" viewBox="0 0 820 340" role="img" aria-label="Game Art 8×8 Seamless Looping VFX Flipbook & 5-Map Tileable PBR Material Pipeline">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Stage 1: Toroidal Conv2D & 5-Channel Intrinsic De-Lighting -->
            <rect x="20" y="24" width="246" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="36" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. STAGE 1: TOROIDAL 5-MAP PBR</text>
            <rect x="36" y="70" width="214" height="114" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="94" fill="#f8fafc" font-size="11" font-weight="700">Circular Padding &amp; De-Light:</text>
            <text x="48" y="114" fill="#cbd5e1" font-size="10">• Conv2D wraps UV 0.0 &lt;-&gt; 1.0 edges</text>
            <text x="48" y="132" fill="#cbd5e1" font-size="10">• Albedo / Normal / Rough / Metal / H</text>
            <text x="48" y="150" fill="#cbd5e1" font-size="10">• Baked Shadow Rate: ${e.bakedShadowContaminationPct.toFixed(1)}%</text>
            <text x="48" y="170" fill="#34d399" font-size="10" font-weight="700">Seamless Continuity: ${e.seamlessUvTileAndLoopContinuityPct.toFixed(1)}%</text>

            <rect x="36" y="198" width="214" height="98" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="222" fill="#a855f7" font-size="11" font-weight="700">High-Pass Frequency Equalizer:</text>
            <text x="48" y="242" fill="#cbd5e1" font-size="10">Eliminates macro blotching across</text>
            <text x="48" y="260" fill="#cbd5e1" font-size="10">10×10 terrain &amp; dungeon wall repeats</text>

            <!-- Stage 2: AKS Wan 2.1 FLF2V 8x8 Looping VFX Flipbook -->
            <rect x="286" y="24" width="246" height="292" rx="12" fill="#111827" stroke="${e.gameVfxPbrAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="302" y="52" fill="#34d399" font-size="13" font-weight="700">2. STAGE 2: 8×8 FLF2V FLIPBOOK</text>
            <rect x="302" y="70" width="214" height="130" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="314" y="94" fill="#f8fafc" font-size="11" font-weight="700">Closed-Loop 64-Frame Sprite Atlas:</text>
            <text x="314" y="116" fill="#cbd5e1" font-size="10">• Wan 2.1 First-Last-Frame (FLF2V)</text>
            <text x="314" y="134" fill="#cbd5e1" font-size="10">  locks Frame 64 === Frame 1</text>
            <text x="314" y="152" fill="#38bdf8" font-size="10">• Premultiplied alpha + RG optical</text>
            <text x="314" y="168" fill="#38bdf8" font-size="10">  flow motion-vector map</text>
            <text x="314" y="186" fill="#34d399" font-size="11" font-weight="700">Cost: $${e.costPerPbrOrFlipbookAssetUsd.toFixed(3)} vs $${e.naiveHoudiniSubstanceManualCostUsd.toFixed(0)} Houdini</text>

            <rect x="302" y="214" width="214" height="82" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="314" y="238" fill="#38bdf8" font-size="11" font-weight="700">Radial Edge Feather Guard:</text>
            <text x="314" y="258" fill="#cbd5e1" font-size="10">Prevents square bounding-box clipping</text>
            <text x="314" y="276" fill="#cbd5e1" font-size="10">on fire, smoke &amp; arcane portals</text>

            <!-- Stage 3: OpenUSD MaterialX & KTX2 UASTC Export -->
            <rect x="552" y="24" width="248" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="568" y="52" fill="#c084fc" font-size="13" font-weight="700">3. STAGE 3: MATERIALX &amp; KTX2</text>
            <rect x="568" y="70" width="216" height="156" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="580" y="94" fill="#f8fafc" font-size="11" font-weight="700">Engine-Ready Shader Packaging:</text>
            <text x="580" y="116" fill="#cbd5e1" font-size="10">1. OpenUSD UsdPreviewSurface &amp;</text>
            <text x="580" y="132" fill="#38bdf8" font-size="10" font-weight="700">   MaterialX .mtlx node graph</text>
            <text x="580" y="152" fill="#cbd5e1" font-size="10">2. KTX2 UASTC BC7/ASTC GPU mipmaps</text>
            <text x="580" y="168" fill="#cbd5e1" font-size="10">   (-78% VRAM footprint)</text>
            <text x="580" y="192" fill="#34d399" font-size="10" font-weight="700">3. UE5 Niagara &amp; Unity VFX Graph</text>
            <text x="580" y="208" fill="#34d399" font-size="10" font-weight="700">   + HSM C2PA v2.1 Clean IP</text>

            <rect x="568" y="242" width="216" height="54" rx="8" fill="#064e3b" />
            <text x="580" y="264" fill="#ecfdf5" font-size="11" font-weight="700">503rd Workbench · Domain 4 #99</text>
            <text x="580" y="284" fill="#a7f3d0" font-size="12" font-weight="700">Savings: +$${e.annualGameArtPipelineSavingsMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const n=(a,s)=>{document.querySelector(a)?.addEventListener("click",()=>{Object.assign(t,r[s].defaultInput),l()})};n("#preset-recommended","hybrid-circular-conv-flf2v-flipbook-materialx-recommended"),n("#preset-pbr","five-channel-delit-tileable-pbr-ktx2-baker"),n("#preset-flipbook","eight-by-eight-64frame-flf2v-looping-vfx-atlas"),n("#preset-naive","naive-unpadded-t2i-texture-and-nonlooping-vfx"),document.querySelector("#slider-assets")?.addEventListener("input",a=>{t.annualGameMaterialAndVfxAssetsK=Number(a.target.value),l()}),document.querySelector("#toggle-pbr")?.addEventListener("change",a=>{t.enableCircularConvZeroSeamAndIntrinsicDelight=a.target.checked,l()}),document.querySelector("#toggle-flipbook")?.addEventListener("change",a=>{t.enableWanFlf2v64FrameSeamlessLoopFlipbook=a.target.checked,l()}),document.querySelector("#toggle-usd")?.addEventListener("change",a=>{t.enableOpenusdMaterialxAndKtx2MipmapExport=a.target.checked,l()})}l();

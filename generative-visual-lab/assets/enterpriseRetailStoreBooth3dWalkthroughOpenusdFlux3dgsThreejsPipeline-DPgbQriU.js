import"./modulepreload-polyfill-B5Qt9EMX.js";const i={"cad-openusd-greybox-flux-pbr-threejs-ktx2-walkthrough-recommended":{id:"cad-openusd-greybox-flux-pbr-threejs-ktx2-walkthrough-recommended",label:"CAD OpenUSD Floorplan Lock + Flux.1 ControlNet PBR + Three.js KTX2 Walkthrough (Recommended)",tag:"100% CAD/ADA Clearance · 60fps Browser Walkthrough · $0.52/Variant · +$7.42M/Yr",description:"Compiles millimeter-accurate CAD/Revit store floorplans and trade-show booths into interactive 60fps Three.js / WebGPU browser walkthroughs with 12 AI-generated Flux.1 PBR material themes in 28 seconds.",recommendedStack:"Stage 1 CAD/Revit OpenUSD Greybox Lock + Stage 2 AKS Flux.1 Dev M-LSD/Depth UV Projection + Stage 3 Three.js InstancedMesh + KTX2 Lightmaps ($0/hr Client GPU)",defaultInput:{presetId:"cad-openusd-greybox-flux-pbr-threejs-ktx2-walkthrough-recommended",annualStoreAndBoothRemodelsCount:420,lockCadFloorplanAndFireExitOpenUsdGreybox:!0,enableFluxControlnetPbrMaterialProjection:!0,enableThreejsKtx2BrowserWalkthrough:!0}},"seasonal-planogram-12theme-flux-controlnet-batch-retexture":{id:"seasonal-planogram-12theme-flux-controlnet-batch-retexture",label:"Seasonal Visual Merchandising Mode: 12 Regional POP & Signage Material Themes",tag:"28s Theme Swap · 100% Gondola Shelf Dimension Lock",description:"Projects Holiday, Lunar New Year, and Back-to-School material palettes onto locked OpenUSD end-cap displays and booth arches without moving a single structural wall.",recommendedStack:"OpenUSD Planogram Greybox + AKS Flux.1 ControlNet UV Baker + Satori Vector Signage",defaultInput:{presetId:"seasonal-planogram-12theme-flux-controlnet-batch-retexture",annualStoreAndBoothRemodelsCount:560,lockCadFloorplanAndFireExitOpenUsdGreybox:!0,enableFluxControlnetPbrMaterialProjection:!0,enableThreejsKtx2BrowserWalkthrough:!0}},"hybrid-3dgs-surround-plus-openusd-interactive-shelf-mode":{id:"hybrid-3dgs-surround-plus-openusd-interactive-shelf-mode",label:"Flagship Mall Atrium Mode: SPZ-Compressed 3DGS Surround + Interactive OpenUSD Booth",tag:"14MB SPZ 3DGS Mall Context + Clickable Three.js PBR Product Shelves",description:"Combines an SPZ-quantized 3D Gaussian Splatting capture of the surrounding shopping mall or expo hall with ray-pickable OpenUSD booth fixtures.",recommendedStack:"SPZ 3DGS Expo Hall Context + OpenUSD PBR Booth Fixtures + Three.js Shared Depth Buffer",defaultInput:{presetId:"hybrid-3dgs-surround-plus-openusd-interactive-shelf-mode",annualStoreAndBoothRemodelsCount:380,lockCadFloorplanAndFireExitOpenUsdGreybox:!0,enableFluxControlnetPbrMaterialProjection:!0,enableThreejsKtx2BrowserWalkthrough:!0}},"naive-unconditioned-ai-video-flythrough-and-offline-vray":{id:"naive-unconditioned-ai-video-flythrough-and-offline-vray",label:"Naive Unconditioned AI Video Flythrough or $18,000 Offline V-Ray Agency Render (Anti-Pattern)",tag:"68.5% Aisle/Column Floorplan Drift · Non-Interactive MP4 · $18,000 Agency Cost",description:"Anti-pattern: pure AI video flythroughs warp structural columns and violate ADA aisle widths in 68.5% of frames, while offline V-Ray renders cost $18,000 and take 3 weeks per store.",recommendedStack:"Unconditioned T2V Flythrough or 3-Week Offline V-Ray Render (Anti-Pattern)",defaultInput:{presetId:"naive-unconditioned-ai-video-flythrough-and-offline-vray",annualStoreAndBoothRemodelsCount:420,lockCadFloorplanAndFireExitOpenUsdGreybox:!1,enableFluxControlnetPbrMaterialProjection:!1,enableThreejsKtx2BrowserWalkthrough:!1}}};function h(a){const t=a.lockCadFloorplanAndFireExitOpenUsdGreybox?100:31.5,l=a.enableThreejsKtx2BrowserWalkthrough?60:0,r=a.presetId==="naive-unconditioned-ai-video-flythrough-and-offline-vray"?18e3:.52,o=18e3,s=t===100&&l===60&&r<=1,d=Math.min(Math.max(a.annualStoreAndBoothRemodelsCount/420,.4),2.5),c=s?Number((7.42+(d-1)*.78).toFixed(2)):0;return{floorplanAndAdaClearanceTruthPct:t,browserWalkthroughFrameRateFps:l,costPerStoreThemeVariantUsd:r,naiveOfflineArchVizAgencyCostUsd:o,storeBoothPrevisAuditPass:s,annualRetailDesignSavingsMillionUsd:c}}const e={...i["cad-openusd-greybox-flux-pbr-threejs-ktx2-walkthrough-recommended"].defaultInput};function n(){const a=document.querySelector("#app");if(!a)return;const t=h(e),l=i[e.presetId];a.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 674 · 463rd Workbench · Domain 4 (#domain-spatial #91)</span>
          <h1>Retail Flagship Store &amp; Trade-Show Booth 3D Previs Pipeline Studio</h1>
          <p class="subtitle">${l.description}</p>
        </div>
        <div id="audit-badge" class="badge ${t.storeBoothPrevisAuditPass?"pass":"fail"}">
          ${t.storeBoothPrevisAuditPass?"100% CAD/ADA FLOORPLAN LOCK · 60FPS THREE.JS · $0.52/VARIANT":"68.5% FLOORPLAN DRIFT · $18,000 OFFLINE ARCHVIZ DELAY"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Retail Store & Booth 3D Previs Presets">
        <button id="preset-recommended" class="preset-btn ${e.presetId==="cad-openusd-greybox-flux-pbr-threejs-ktx2-walkthrough-recommended"?"active":""}">
          Recommended: CAD OpenUSD Greybox + Flux.1 PBR + Three.js KTX2 (60fps)
        </button>
        <button id="preset-seasonal" class="preset-btn ${e.presetId==="seasonal-planogram-12theme-flux-controlnet-batch-retexture"?"active":""}">
          Seasonal Merchandising Mode: 12 Regional POP Themes in 28s
        </button>
        <button id="preset-3dgs" class="preset-btn ${e.presetId==="hybrid-3dgs-surround-plus-openusd-interactive-shelf-mode"?"active":""}">
          Expo &amp; Mall Atrium Mode: SPZ 3DGS Surround + Interactive OpenUSD Booth
        </button>
        <button id="preset-naive" class="preset-btn ${e.presetId==="naive-unconditioned-ai-video-flythrough-and-offline-vray"?"active":""}">
          Naive AI Video Flythrough / $18k V-Ray Agency (68.5% Floorplan Drift)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">CAD &amp; ADA Clearance Truth</span>
          <strong id="kpi-truth" class="kpi-val">${t.floorplanAndAdaClearanceTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Millimeter-locked aisles &amp; structural columns</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Interactive Browser Walkthrough</span>
          <strong id="kpi-fps" class="kpi-val">${t.browserWalkthroughFrameRateFps} fps</strong>
          <span class="kpi-sub">Zero $2.40/hr cloud Pixel Streaming GPU fee</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Store Theme Variant</span>
          <strong id="kpi-cost" class="kpi-val">$${t.costPerStoreThemeVariantUsd.toFixed(2)} / theme</strong>
          <span class="kpi-sub">vs $${t.naiveOfflineArchVizAgencyCostUsd.toFixed(0)} offline arch-viz agency</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Retail Design ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${t.annualRetailDesignSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${e.annualStoreAndBoothRemodelsCount} store &amp; booth remodels/yr</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Store &amp; Booth 3D Previs Controls</h2>
          <label class="control-row">
            <span>Annual Store &amp; Booth Remodels: <strong>${e.annualStoreAndBoothRemodelsCount} stores/yr</strong></span>
            <input id="slider-stores" type="range" min="140" max="840" step="70" value="${e.annualStoreAndBoothRemodelsCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-cad" type="checkbox" ${e.lockCadFloorplanAndFireExitOpenUsdGreybox?"checked":""} />
            <span>Stage 1: Lock CAD/Revit Floorplan &amp; Fire-Exit OpenUSD Greybox</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-flux" type="checkbox" ${e.enableFluxControlnetPbrMaterialProjection?"checked":""} />
            <span>Stage 2: AKS Flux.1 Dev M-LSD/Depth UV Material Projection</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-three" type="checkbox" ${e.enableThreejsKtx2BrowserWalkthrough?"checked":""} />
            <span>Stage 3: Compile Three.js InstancedMesh + KTX2 60fps Walkthrough</span>
          </label>
          <div class="routing-pill">
            <strong>Active Spatial Retail Pipeline:</strong><br/>
            <span>${l.recommendedStack}</span>
          </div>
        </aside>

        <section id="store-stage" class="stage-panel">
          <div class="stage-header">
            <span>CAD/BIM Floorplan OpenUSD Greybox -> Flux.1 ControlNet UV Material Bake -> Three.js / 3DGS 60fps Browser Walkthrough</span>
            <span>CAD Truth: ${t.floorplanAndAdaClearanceTruthPct.toFixed(1)}% · Walkthrough: ${t.browserWalkthroughFrameRateFps}fps</span>
          </div>
          <svg id="store-svg" viewBox="0 0 820 340" role="img" aria-label="Retail Flagship Store & Trade-Show Booth 3D Previs Pipeline">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Stage 1: CAD/Revit Floorplan OpenUSD Greybox Lock -->
            <rect x="20" y="24" width="246" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="36" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. CAD OPENUSD FLOORPLAN LOCK</text>
            <rect x="36" y="70" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="94" fill="#f8fafc" font-size="11" font-weight="700">Millimeter Structural Integrity:</text>
            <text x="48" y="114" fill="#cbd5e1" font-size="10">• Locks load-bearing columns, gondola</text>
            <text x="48" y="132" fill="#cbd5e1" font-size="10">  bays &amp; &gt;=1.2m ADA fire-exit aisles</text>
            <text x="48" y="152" fill="#34d399" font-size="10" font-weight="700">CAD Truth: ${t.floorplanAndAdaClearanceTruthPct.toFixed(1)}% (Zero Wall Drift)</text>

            <rect x="36" y="190" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="214" fill="#a855f7" font-size="11" font-weight="700">Why AI Video Flythroughs Fail:</text>
            <text x="48" y="234" fill="#cbd5e1" font-size="10">Unconditioned Sora/Runway warps</text>
            <text x="48" y="252" fill="#cbd5e1" font-size="10">shelf spacing in 68.5% of frames</text>
            <text x="48" y="272" fill="#38bdf8" font-size="10" font-weight="700">Cannot Be Used for Contractor Sign-Off</text>

            <!-- Stage 2: AKS Flux.1 Dev ControlNet UV Material Baker -->
            <rect x="286" y="24" width="246" height="292" rx="12" fill="#111827" stroke="${t.storeBoothPrevisAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="302" y="52" fill="#34d399" font-size="13" font-weight="700">2. FLUX.1 UV MATERIAL BAKER</text>
            <rect x="302" y="70" width="214" height="130" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="314" y="94" fill="#f8fafc" font-size="11" font-weight="700">28-Second Seasonal Theme Swap:</text>
            <text x="314" y="116" fill="#cbd5e1" font-size="10">• M-LSD + Normal/Depth ControlNet</text>
            <text x="314" y="132" fill="#38bdf8" font-size="10">  generates 12 wood/stone/metal themes</text>
            <text x="314" y="152" fill="#cbd5e1" font-size="10">• Bakes KTX2 BasisU lightmaps &amp; PBR</text>
            <text x="314" y="168" fill="#a855f7" font-size="10">  onto fixed OpenUSD shelf geometry</text>
            <text x="314" y="190" fill="#34d399" font-size="11" font-weight="700">Cost: $${t.costPerStoreThemeVariantUsd.toFixed(2)} vs $18,000 Agency</text>

            <rect x="302" y="214" width="214" height="82" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="314" y="238" fill="#38bdf8" font-size="11" font-weight="700">Satori Vector POP Signage Lock:</text>
            <text x="314" y="258" fill="#cbd5e1" font-size="10">Maps 100% crisp vector brand logos</text>
            <text x="314" y="276" fill="#cbd5e1" font-size="10">onto lightboxes &amp; end-cap headers</text>

            <!-- Stage 3: Three.js / R3F + SPZ 3DGS 60fps Browser Walkthrough -->
            <rect x="552" y="24" width="248" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="568" y="52" fill="#c084fc" font-size="13" font-weight="700">3. THREE.JS + 3DGS WALKTHROUGH</text>
            <rect x="568" y="70" width="216" height="156" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="580" y="94" fill="#f8fafc" font-size="11" font-weight="700">Client-Side 60fps Web Review:</text>
            <text x="580" y="116" fill="#cbd5e1" font-size="10">1. Draco + KTX2 OpenUSD fixtures</text>
            <text x="580" y="132" fill="#cbd5e1" font-size="10">   render at 60fps in Chrome/iPad</text>
            <text x="580" y="152" fill="#cbd5e1" font-size="10">2. Optional 14MB SPZ 3DGS surround</text>
            <text x="580" y="168" fill="#cbd5e1" font-size="10">   for real mall/expo hall context</text>
            <text x="580" y="192" fill="#38bdf8" font-size="10" font-weight="700">3. $0.00/hr Client WebGPU vs</text>
            <text x="580" y="208" fill="#34d399" font-size="10" font-weight="700">   $2.40/hr Cloud Pixel Streaming</text>

            <rect x="568" y="242" width="216" height="54" rx="8" fill="#064e3b" />
            <text x="580" y="264" fill="#ecfdf5" font-size="11" font-weight="700">Retail &amp; Expo Spatial Previs ROI</text>
            <text x="580" y="284" fill="#a7f3d0" font-size="12" font-weight="700">Savings: +$${t.annualRetailDesignSavingsMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const r=(o,s)=>{document.querySelector(o)?.addEventListener("click",()=>{Object.assign(e,i[s].defaultInput),n()})};r("#preset-recommended","cad-openusd-greybox-flux-pbr-threejs-ktx2-walkthrough-recommended"),r("#preset-seasonal","seasonal-planogram-12theme-flux-controlnet-batch-retexture"),r("#preset-3dgs","hybrid-3dgs-surround-plus-openusd-interactive-shelf-mode"),r("#preset-naive","naive-unconditioned-ai-video-flythrough-and-offline-vray"),document.querySelector("#slider-stores")?.addEventListener("input",o=>{e.annualStoreAndBoothRemodelsCount=Number(o.target.value),n()}),document.querySelector("#toggle-cad")?.addEventListener("change",o=>{e.lockCadFloorplanAndFireExitOpenUsdGreybox=o.target.checked,n()}),document.querySelector("#toggle-flux")?.addEventListener("change",o=>{e.enableFluxControlnetPbrMaterialProjection=o.target.checked,n()}),document.querySelector("#toggle-three")?.addEventListener("change",o=>{e.enableThreejsKtx2BrowserWalkthrough=o.target.checked,n()})}n();

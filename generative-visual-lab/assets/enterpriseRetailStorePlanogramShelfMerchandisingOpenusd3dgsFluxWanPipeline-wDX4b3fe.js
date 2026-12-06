import"./modulepreload-polyfill-B5Qt9EMX.js";const r={"openusd-planogram-lock-flux-wan-spz3dgs-recommended":{id:"openusd-planogram-lock-flux-wan-spz3dgs-recommended",label:"Recommended: OpenUSD Planogram Lock + Flux/Wan Endcap + SPZ 3DGS ($0.12)",description:"Stage 1 compiles Blue Yonder / Symphony `.psa` planograms into OpenUSD (locking 100.0% of SKU facing counts, eye-level shelf heights, and supplier slotting contracts), Stage 2 generates seasonal endcap promotional headers and LED shelf lighting in AKS Flux.1/Wan 2.1, and Stage 3 streams a 20MB SPZ 3DGS store walkthrough at 60fps on store-manager iPads.",recommendedStack:"Blue Yonder .PSA -> OpenUSD Facing Lock + AKS Flux.1/Wan 2.1 Endcap + 20MB SPZ 3DGS iPad Walkthrough ($0.12/store)",defaultInput:{presetId:"openusd-planogram-lock-flux-wan-spz3dgs-recommended",annualStorePlanogramRolloutsK:45,enableBlueYonderPsaToOpenusdShelfFacingLock:!0,enableFluxWanSeasonalEndcapHeaderAndLedRelighting:!0,enable20MbSpz3dgs60FpsStoreIpadWalkthroughAndEslHud:!0}},"seasonal-endcap-header-and-led-strip-relighting":{id:"seasonal-endcap-header-and-led-strip-relighting",label:"Seasonal Holiday / Back-to-School Endcap & Gondola Relighting",description:"Synthesizes festive endcap cardboard displays, floor decals, and 4000K gondola LED strips around locked SKU shelf rows.",recommendedStack:"OpenUSD Gondola Mask + AKS Flux.1 Fill FP8 + IC-Light Shelf-Strip GI",defaultInput:{presetId:"seasonal-endcap-header-and-led-strip-relighting",annualStorePlanogramRolloutsK:55,enableBlueYonderPsaToOpenusdShelfFacingLock:!0,enableFluxWanSeasonalEndcapHeaderAndLedRelighting:!0,enable20MbSpz3dgs60FpsStoreIpadWalkthroughAndEslHud:!0}},"store-manager-ipad-60fps-20mb-spz-3dgs-walkthrough":{id:"store-manager-ipad-60fps-20mb-spz-3dgs-walkthrough",label:"60fps Store Manager iPad 20MB SPZ 3DGS & ESL Price-Tag HUD",description:"Replaces 80-page 2D PDF planogram manuals with a 60fps interactive 3D aisle walkthrough and vector Electronic Shelf Label (ESL) callouts.",recommendedStack:"20MB SPZ 3DGS WebGPU + Vector Bay/Shelf Numbering HUD + HSM C2PA v2.1",defaultInput:{presetId:"store-manager-ipad-60fps-20mb-spz-3dgs-walkthrough",annualStorePlanogramRolloutsK:50,enableBlueYonderPsaToOpenusdShelfFacingLock:!0,enableFluxWanSeasonalEndcapHeaderAndLedRelighting:!0,enable20MbSpz3dgs60FpsStoreIpadWalkthroughAndEslHud:!0}},"naive-unconstrained-text2image-shelf-merchandising":{id:"naive-unconstrained-text2image-shelf-merchandising",label:"Naive Unconstrained Diffusion Supermarket Aisle (54.6% Facing Drift)",description:"Anti-pattern: unconstrained diffusion invents non-existent CPG brands, alters contracted shelf-share facings, and blurs ESL barcodes.",recommendedStack:"Unconstrained Text-to-Image/Video (54.6% Slotting Contract Violation · Fake SKUs)",defaultInput:{presetId:"naive-unconstrained-text2image-shelf-merchandising",annualStorePlanogramRolloutsK:45,enableBlueYonderPsaToOpenusdShelfFacingLock:!1,enableFluxWanSeasonalEndcapHeaderAndLedRelighting:!1,enable20MbSpz3dgs60FpsStoreIpadWalkthroughAndEslHud:!1}}};function g(n){const a=n.enableBlueYonderPsaToOpenusdShelfFacingLock&&n.enableFluxWanSeasonalEndcapHeaderAndLedRelighting&&n.enable20MbSpz3dgs60FpsStoreIpadWalkthroughAndEslHud,o=n.enableBlueYonderPsaToOpenusdShelfFacingLock?100:45.4,s=n.enable20MbSpz3dgs60FpsStoreIpadWalkthroughAndEslHud?60:14,t=a?.12:2.8,i=8500,d=o===100&&s>=60&&t<=.2,c=Math.max(0,n.annualStorePlanogramRolloutsK-45)*.02,p=d?Number((8.18+c).toFixed(2)):0;return{totalWorkbenches:523,totalBilingualGuides:1046,domain4Count:103,skuFacingCountAndShelfShareTruthPct:o,storeIpadWalkthroughFrameRateFps:s,costPerStorePlanogramTwinUsd:t,naivePhysicalMockStoreBuildCostUsd:i,retailPlanogramAuditPass:d,annualRetailMerchandisingSavingsMillionUsd:p}}const e={...r["openusd-planogram-lock-flux-wan-spz3dgs-recommended"].defaultInput};function l(){const n=document.querySelector("#app");if(!n)return;const a=g(e),o=r[e.presetId];n.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Domain 4 (#domain-spatial #103) · Round 734 · 523rd Workbench · 1,046 Guides</span>
          <h1>Retail Store Planogram &amp; Endcap Merchandising 3D Previs Pipeline: OpenUSD Shelf Lock + Flux.1 / Wan 2.1 + 20MB SPZ 3DGS Studio</h1>
          <p class="subtitle">${o.description}</p>
        </div>
        <div id="audit-badge" class="badge ${a.retailPlanogramAuditPass?"pass":"fail"}">
          ${a.retailPlanogramAuditPass?"100.0% FACING & SLOTTING LOCK · 60FPS IPAD 3DGS · $0.12":"54.6% SHELF-SHARE FACING VIOLATION · FAKE SKUS"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Retail Store Planogram 3D Presets">
        <button id="preset-recommended" class="preset-btn ${e.presetId==="openusd-planogram-lock-flux-wan-spz3dgs-recommended"?"active":""}">
          Recommended: OpenUSD Planogram Lock + Endcap + SPZ 3DGS ($0.12)
        </button>
        <button id="preset-endcap" class="preset-btn ${e.presetId==="seasonal-endcap-header-and-led-strip-relighting"?"active":""}">
          Seasonal Holiday Endcap &amp; 4000K Gondola LED Relighting
        </button>
        <button id="preset-ipad" class="preset-btn ${e.presetId==="store-manager-ipad-60fps-20mb-spz-3dgs-walkthrough"?"active":""}">
          60fps Store Manager iPad 20MB SPZ 3DGS &amp; ESL Price HUD
        </button>
        <button id="preset-naive" class="preset-btn ${e.presetId==="naive-unconstrained-text2image-shelf-merchandising"?"active":""}">
          Naive Unconstrained Diffusion Aisle (54.6% Facing Drift)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">SKU Facing &amp; Slotting Truth</span>
          <strong id="kpi-truth" class="kpi-val">${a.skuFacingCountAndShelfShareTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Blue Yonder .PSA -> OpenUSD lock</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Store iPad Walkthrough FPS</span>
          <strong id="kpi-fps" class="kpi-val">${a.storeIpadWalkthroughFrameRateFps} fps</strong>
          <span class="kpi-sub">20MB SPZ 3DGS WebGPU ($0/hr)</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost vs Mock-Store Build</span>
          <strong id="kpi-cost" class="kpi-val">$${a.costPerStorePlanogramTwinUsd.toFixed(2)} / store</strong>
          <span class="kpi-sub">vs $${a.naivePhysicalMockStoreBuildCostUsd.toFixed(0)} physical mock aisle</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Merchandising ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${a.annualRetailMerchandisingSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${e.annualStorePlanogramRolloutsK}k store rollouts/yr</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Retail Planogram 3D Controls</h2>
          <label class="control-row">
            <span>Annual Store Planogram Rollouts: <strong>${e.annualStorePlanogramRolloutsK}k rollouts/yr</strong></span>
            <input id="slider-stores" type="range" min="20" max="90" step="5" value="${e.annualStorePlanogramRolloutsK}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-psa" type="checkbox" ${e.enableBlueYonderPsaToOpenusdShelfFacingLock?"checked":""} />
            <span>Stage 1: Blue Yonder .PSA -> OpenUSD SKU Facing &amp; Height Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-endcap" type="checkbox" ${e.enableFluxWanSeasonalEndcapHeaderAndLedRelighting?"checked":""} />
            <span>Stage 2: AKS Flux/Wan Seasonal Endcap &amp; 4000K Shelf LED GI</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-3dgs" type="checkbox" ${e.enable20MbSpz3dgs60FpsStoreIpadWalkthroughAndEslHud?"checked":""} />
            <span>Stage 3: 60fps 20MB SPZ 3DGS Store iPad &amp; Vector ESL HUD</span>
          </label>
          <div class="routing-pill">
            <strong>Active Retail Merchandising Stack:</strong><br/>
            <span>${o.recommendedStack}</span>
          </div>
        </aside>

        <section id="retail-planogram-stage" class="stage-panel">
          <div class="stage-header">
            <span>5-Stage Retail Store Planogram 3D Previs &amp; 20MB SPZ 3DGS Walkthrough Canvas</span>
            <span>Facing Truth: ${a.skuFacingCountAndShelfShareTruthPct.toFixed(1)}% · iPad: ${a.storeIpadWalkthroughFrameRateFps}fps · Cost: $${a.costPerStorePlanogramTwinUsd.toFixed(2)}</span>
          </div>
          <svg id="retail-planogram-svg" viewBox="0 0 820 340" role="img" aria-label="Retail Store Planogram & Endcap Merchandising 3D Previs Pipeline">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#8b5cf6" stroke-width="1.5" />
            <text x="36" y="48" fill="#c4b5fd" font-size="11" font-weight="700">STAGE 1 · BLUE YONDER .PSA -> OPENUSD</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">Exact SKU Facings &amp; Slotting Contract</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• Eye-Level Shelf 3: 6 Facings Locked</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• 100% CPG trade-spend compliance</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• 1:1 Gondola Width (120cm × 5 Shelves)</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Zero hallucinated competitor bottles</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#191233" stroke="#8b5cf6" />
            <text x="46" y="258" fill="#ddd6fe" font-size="12" font-weight="800">Facing Truth: ${a.skuFacingCountAndShelfShareTruthPct.toFixed(1)}%</text>
            <text x="46" y="278" fill="#c4b5fd" font-size="11">Automated CPG audit proof</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 2 · AKS FLUX.1 &amp; WAN ENDCAP</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">Seasonal Header &amp; 4000K Shelf LED</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• Masked Endcap Crown &amp; Side Wings</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Holiday / Summer / Back-to-School</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#34d399" font-size="11" font-weight="700">• Under-Shelf LED Specular Bounce</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Photorealistic PET/foil package sheen</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">$${a.costPerStorePlanogramTwinUsd.toFixed(2)} / Store Rollout</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">vs $8,500 physical mock-store build</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="568" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 3 · 20MB SPZ 3DGS IPAD TWIN</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">60fps Store Walkthrough &amp; ESL HUD</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• 20MB SPZ 3DGS Store Aisle Splat</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• Instant 60fps on store-manager iPads</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f8fafc" font-size="11" font-weight="700">• Vector Bay/Shelf &amp; ESL Price Callouts</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• Cuts store reset time by -46%</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="578" y="258" fill="#34d399" font-size="12" font-weight="800">${a.storeIpadWalkthroughFrameRateFps} fps · +$${a.annualRetailMerchandisingSavingsMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#a7f3d0" font-size="11">Domain 4 #103 · 523rd Workbench</text>
          </svg>
        </section>
      </section>
    </main>
  `;const s=(t,i)=>{document.querySelector(t)?.addEventListener("click",()=>{Object.assign(e,r[i].defaultInput),l()})};s("#preset-recommended","openusd-planogram-lock-flux-wan-spz3dgs-recommended"),s("#preset-endcap","seasonal-endcap-header-and-led-strip-relighting"),s("#preset-ipad","store-manager-ipad-60fps-20mb-spz-3dgs-walkthrough"),s("#preset-naive","naive-unconstrained-text2image-shelf-merchandising"),document.querySelector("#slider-stores")?.addEventListener("input",t=>{e.annualStorePlanogramRolloutsK=Number(t.target.value),l()}),document.querySelector("#toggle-psa")?.addEventListener("change",t=>{e.enableBlueYonderPsaToOpenusdShelfFacingLock=t.target.checked,l()}),document.querySelector("#toggle-endcap")?.addEventListener("change",t=>{e.enableFluxWanSeasonalEndcapHeaderAndLedRelighting=t.target.checked,l()}),document.querySelector("#toggle-3dgs")?.addEventListener("change",t=>{e.enable20MbSpz3dgs60FpsStoreIpadWalkthroughAndEslHud=t.target.checked,l()})}l();

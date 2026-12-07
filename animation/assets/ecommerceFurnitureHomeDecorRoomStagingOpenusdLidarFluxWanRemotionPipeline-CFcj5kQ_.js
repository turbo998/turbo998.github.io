import"./modulepreload-polyfill-B5Qt9EMX.js";const s={"lidar-openusd-metric-lock-flux-wan-remotion-recommended":{id:"lidar-openusd-metric-lock-flux-wan-remotion-recommended",label:"Recommended: LiDAR Metric Lock + OpenUSD 1:1 CAD + Flux/Wan + Remotion ($0.028)",description:"Stage 1 locks 1:1 millimeter furniture CAD inside an Apple RoomPlan LiDAR metric depth map (0.0mm scale drift vs 35% sofa shrinkage in naive Img2Img), Stage 2 synthesizes hardwood floor contact shadows and sunlight pans in AKS Flux.1 Fill + Wan 2.1, and Stage 3 overlays cm/inch dimensions and 80cm doorway clearance checks on z:8 Remotion.",recommendedStack:"RoomPlan LiDAR Metric Depth + OpenUSD 1:1 CAD Cage + AKS Flux.1/Wan 2.1 + z:8 Remotion Dimension HUD ($0.028/SKU)",defaultInput:{presetId:"lidar-openusd-metric-lock-flux-wan-remotion-recommended",monthlyFurnitureSkusStagedK:14,enableLidarRoomplanAndOpenusd1To1MetricLock:!0,enableFluxFillHardwoodFloorReflectionAndWanPan:!0,enableRemotionCmDimensionAndDoorwayClearanceHud:!0}},"ten-upholstery-wood-grain-pbr-material-swaps":{id:"ten-upholstery-wood-grain-pbr-material-swaps",label:"10-Fabric Bouclé, Top-Grain Leather & Walnut PBR Swaps",description:"Swaps 10 physical upholstery fabrics and solid wood veneers across identical OpenUSD furniture geometry without re-shooting physical studio rooms.",recommendedStack:"OpenUSD MaterialX UV Lock + IC-Light Specular Roughness + AKS Flux.1 Fill FP8",defaultInput:{presetId:"ten-upholstery-wood-grain-pbr-material-swaps",monthlyFurnitureSkusStagedK:18,enableLidarRoomplanAndOpenusd1To1MetricLock:!0,enableFluxFillHardwoodFloorReflectionAndWanPan:!0,enableRemotionCmDimensionAndDoorwayClearanceHud:!0}},"remotion-clearance-walkway-and-doorway-fit-hud":{id:"remotion-clearance-walkway-and-doorway-fit-hud",label:"z:8 Remotion 240×98×76cm Ruler & 75cm Walkway Clearance HUD",description:"Renders vector dimension arrows, rug footprint ratios, and elevator/doorway diagonal clearance badges to prevent white-glove delivery refusals.",recommendedStack:"z:8 Remotion Vector Dimension Callouts + Doorway Fit Verifier + HSM C2PA v2.1",defaultInput:{presetId:"remotion-clearance-walkway-and-doorway-fit-hud",monthlyFurnitureSkusStagedK:16,enableLidarRoomplanAndOpenusd1To1MetricLock:!0,enableFluxFillHardwoodFloorReflectionAndWanPan:!0,enableRemotionCmDimensionAndDoorwayClearanceHud:!0}},"naive-unconstrained-img2img-room-staging":{id:"naive-unconstrained-img2img-room-staging",label:"Naive Unconstrained Img2Img Room Staging (340mm Scale Shrinkage)",description:"Anti-pattern: pasting a sofa into a room via unconstrained Img2Img shrinks a 240cm sectional by 340mm to make the room look bigger, triggering expensive two-man freight returns.",recommendedStack:"Unconstrained Img2Img / T2V (44.2% Scale Distortion · High White-Glove Freight Return Rate)",defaultInput:{presetId:"naive-unconstrained-img2img-room-staging",monthlyFurnitureSkusStagedK:14,enableLidarRoomplanAndOpenusd1To1MetricLock:!1,enableFluxFillHardwoodFloorReflectionAndWanPan:!1,enableRemotionCmDimensionAndDoorwayClearanceHud:!1}}};function g(n){const e=n.enableLidarRoomplanAndOpenusd1To1MetricLock&&n.enableFluxFillHardwoodFloorReflectionAndWanPan&&n.enableRemotionCmDimensionAndDoorwayClearanceHud,r=e?100:n.enableLidarRoomplanAndOpenusd1To1MetricLock?92.5:55.8,i=n.enableLidarRoomplanAndOpenusd1To1MetricLock?0:340,o=e?48.5:n.enableLidarRoomplanAndOpenusd1To1MetricLock?31:0,l=e?.028:.49,c=2200,d=r===100&&i===0&&o>=45,u=Math.max(0,n.monthlyFurnitureSkusStagedK-14)*.04,m=d?Number((7.42+u).toFixed(2)):0;return{totalWorkbenches:511,totalBilingualGuides:1022,domain2Count:101,metricScaleAndUpholsteryTruthPct:r,dimensionalScaleErrorMm:i,oversizedFreightReturnReductionPct:o,costPerStagedRoomVideoUsd:l,naiveWarehouseRoomsetBuildCostUsd:c,furnitureStagingAuditPass:d,annualFurnitureEcommerceSavingsMillionUsd:m}}const t={...s["lidar-openusd-metric-lock-flux-wan-remotion-recommended"].defaultInput};function a(){const n=document.querySelector("#app");if(!n)return;const e=g(t),r=s[t.presetId];n.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Domain 2 (#domain-commerce #101) · Round 722 · 511th Workbench · 1,022 Guides</span>
          <h1>Furniture &amp; Home Decor Room Staging Video Pipeline: LiDAR Metric Lock + OpenUSD 1:1 CAD + Flux.1 / Wan 2.1 + Remotion Studio</h1>
          <p class="subtitle">${r.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.furnitureStagingAuditPass?"pass":"fail"}">
          ${e.furnitureStagingAuditPass?"100.0% 1:1 METRIC SCALE LOCK · -48.5% FREIGHT RETURNS · $0.028":"340MM SOFA SHRINKAGE · 44.2% SCALE DISTORTION"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Furniture Room Staging Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="lidar-openusd-metric-lock-flux-wan-remotion-recommended"?"active":""}">
          Recommended: LiDAR Metric + OpenUSD 1:1 CAD + Remotion ($0.028)
        </button>
        <button id="preset-swaps" class="preset-btn ${t.presetId==="ten-upholstery-wood-grain-pbr-material-swaps"?"active":""}">
          10-Fabric Bouclé, Leather &amp; Walnut Veneer PBR Swaps
        </button>
        <button id="preset-hud" class="preset-btn ${t.presetId==="remotion-clearance-walkway-and-doorway-fit-hud"?"active":""}">
          z:8 Remotion 240×98×76cm Ruler &amp; Doorway Fit HUD
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-unconstrained-img2img-room-staging"?"active":""}">
          Naive Unconstrained Img2Img Staging (340mm Scale Error)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">1:1 Metric Scale &amp; Fabric Truth</span>
          <strong id="kpi-scale" class="kpi-val">${e.metricScaleAndUpholsteryTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Scale drift: ${e.dimensionalScaleErrorMm.toFixed(1)} mm</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Freight Return Reduction</span>
          <strong id="kpi-returns" class="kpi-val">-${e.oversizedFreightReturnReductionPct.toFixed(1)}%</strong>
          <span class="kpi-sub">White-glove two-man delivery</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Unit Cost vs Room Build</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerStagedRoomVideoUsd.toFixed(3)} / SKU</strong>
          <span class="kpi-sub">vs $${e.naiveWarehouseRoomsetBuildCostUsd.toFixed(0)} studio room set</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Furniture Savings</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualFurnitureEcommerceSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${t.monthlyFurnitureSkusStagedK}k monthly SKUs</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Furniture Staging Pipeline Controls</h2>
          <label class="control-row">
            <span>Monthly Furniture SKUs Staged: <strong>${t.monthlyFurnitureSkusStagedK}k SKUs/mo</strong></span>
            <input id="slider-skus" type="range" min="6" max="30" step="2" value="${t.monthlyFurnitureSkusStagedK}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-lidar" type="checkbox" ${t.enableLidarRoomplanAndOpenusd1To1MetricLock?"checked":""} />
            <span>Stage 1: RoomPlan LiDAR Metric Depth + OpenUSD 1:1 CAD Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-flux" type="checkbox" ${t.enableFluxFillHardwoodFloorReflectionAndWanPan?"checked":""} />
            <span>Stage 2: AKS Flux.1 Fill Floor Reflection + Wan 2.1 Sunlight Pan</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${t.enableRemotionCmDimensionAndDoorwayClearanceHud?"checked":""} />
            <span>Stage 3: z:8 Remotion 240×98×76cm Ruler &amp; 80cm Doorway Fit HUD</span>
          </label>
          <div class="routing-pill">
            <strong>Active Furniture Staging Stack:</strong><br/>
            <span>${r.recommendedStack}</span>
          </div>
        </aside>

        <section id="furniture-staging-stage" class="stage-panel">
          <div class="stage-header">
            <span>5-Stage Furniture Metric-Locked Room Staging &amp; Clearance Video Canvas</span>
            <span>Scale Truth: ${e.metricScaleAndUpholsteryTruthPct.toFixed(1)}% · Error: ${e.dimensionalScaleErrorMm.toFixed(1)}mm · Cost: $${e.costPerStagedRoomVideoUsd.toFixed(3)}</span>
          </div>
          <svg id="furniture-staging-svg" viewBox="0 0 820 340" role="img" aria-label="Furniture & Home Decor Room Staging Video Pipeline">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="36" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 1 · LIDAR METRIC &amp; 1:1 OPENUSD</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">RoomPlan Depth + 2,400mm Sofa CAD</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• True Metric Camera: 1 unit === 1.00 m</text>
            <text x="46" y="128" fill="#93c5fd" font-size="11">• Sofa Bounding Box: 240 × 98 × 76 cm</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#f8fafc" font-size="11" font-weight="700">• 10 Upholstery &amp; Veneer PBR Swaps</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Bouclé / Top-Grain Leather / Walnut</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">Scale Error: ${e.dimensionalScaleErrorMm.toFixed(1)} mm</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Zero deceptive room-size distortion</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#8b5cf6" stroke-width="1.5" />
            <text x="302" y="48" fill="#c4b5fd" font-size="11" font-weight="700">STAGE 2 · AKS FLUX.1 FILL &amp; WAN 2.1</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">Floor Contact AO &amp; Sunlight Sweep</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#c4b5fd" font-size="11" font-weight="700">• Oak Parquet Contact Shadow &amp; GI</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• IC-Light window sunlight bounce</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#f8fafc" font-size="11" font-weight="700">• 5 Indoor Architecture Style Presets</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Japandi / Mid-Century / Industrial Loft</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#191233" stroke="#8b5cf6" />
            <text x="312" y="258" fill="#ddd6fe" font-size="12" font-weight="800">$${e.costPerStagedRoomVideoUsd.toFixed(3)} / Staged Room Video</text>
            <text x="312" y="278" fill="#c4b5fd" font-size="11">vs $2,200 physical warehouse room build</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="568" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 3 · Z:8 REMOTION CLEARANCE HUD</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">Vector Rulers &amp; Doorway Fit Badge</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• 3D-Projected Vector Dimension Lines</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• W: 240cm · D: 98cm · Seat H: 43cm</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#60a5fa" font-size="11" font-weight="700">• 78cm Walkway &amp; 80cm Doorway Check</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• Prevents freight refusal at elevator</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="578" y="258" fill="#34d399" font-size="12" font-weight="800">Returns: -${e.oversizedFreightReturnReductionPct.toFixed(1)}% (+$${e.annualFurnitureEcommerceSavingsMillionUsd.toFixed(2)}M/yr)</text>
            <text x="578" y="278" fill="#a7f3d0" font-size="11">Domain 2 #101 · 511th Workbench</text>
          </svg>
        </section>
      </section>
    </main>
  `;const i=(o,l)=>{document.querySelector(o)?.addEventListener("click",()=>{Object.assign(t,s[l].defaultInput),a()})};i("#preset-recommended","lidar-openusd-metric-lock-flux-wan-remotion-recommended"),i("#preset-swaps","ten-upholstery-wood-grain-pbr-material-swaps"),i("#preset-hud","remotion-clearance-walkway-and-doorway-fit-hud"),i("#preset-naive","naive-unconstrained-img2img-room-staging"),document.querySelector("#slider-skus")?.addEventListener("input",o=>{t.monthlyFurnitureSkusStagedK=Number(o.target.value),a()}),document.querySelector("#toggle-lidar")?.addEventListener("change",o=>{t.enableLidarRoomplanAndOpenusd1To1MetricLock=o.target.checked,a()}),document.querySelector("#toggle-flux")?.addEventListener("change",o=>{t.enableFluxFillHardwoodFloorReflectionAndWanPan=o.target.checked,a()}),document.querySelector("#toggle-remotion")?.addEventListener("change",o=>{t.enableRemotionCmDimensionAndDoorwayClearanceHud=o.target.checked,a()})}a();

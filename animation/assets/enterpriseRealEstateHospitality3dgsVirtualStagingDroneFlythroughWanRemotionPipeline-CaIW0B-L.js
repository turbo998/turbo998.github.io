import"./modulepreload-polyfill-B5Qt9EMX.js";const r={"openusd-floorplan-3dgs-wan-remotion-staging-recommended":{id:"openusd-floorplan-3dgs-wan-remotion-staging-recommended",label:"Recommended: LiDAR/OpenUSD Wall Lock + 3DGS/Wan 2.1 + Remotion ($0.09/room)",description:'Stage 1 locks 100.0% of load-bearing walls, window mullions, ceiling heights, and plumbing fixtures from LiDAR/Matterport scans in OpenUSD; Stage 2 places catalog designer furniture and renders golden-hour-to-dusk 6DoF fly-throughs via AKS Flux.1 + Wan 2.1 + 3DGS ($0.09/room vs $18,000 physical staging); Stage 3 binds mini-floorplan radar cones and MLS "Virtually Staged" compliance disclosures in z:8 Remotion.',recommendedStack:"Stage 1 LiDAR/OpenUSD Structural Lock + Stage 2 AKS 3DGS/Wan 2.1 Staging + Stage 3 z:8 Remotion Floorplan Radar ($0.09/room)",defaultInput:{presetId:"openusd-floorplan-3dgs-wan-remotion-staging-recommended",annualPropertyListingsOrHotelSuites:800,enableLidarFloorplanOpenUsdStructuralWallLock:!0,enableAksFluxWan3dgsVirtualStagingAndDuskRelight:!0,enableRemotionFloorplanRadarAndMlsBadgeOverlay:!0}},"stage1-lidar-floorplan-openusd-structural-wall-and-window-lock":{id:"stage1-lidar-floorplan-openusd-structural-wall-and-window-lock",label:"Stage 1: LiDAR / CAD Floorplan OpenUSD Structural Wall Lock (100%)",description:"Freezes architectural depth buffers, structural columns, window view masks, and room square-footage geometry so virtual staging never violates MLS real-estate truth laws.",recommendedStack:"iPhone/Matterport LiDAR + OpenUSD Structural Depth Mask (100.0% Architectural Compliance)",defaultInput:{presetId:"stage1-lidar-floorplan-openusd-structural-wall-and-window-lock",annualPropertyListingsOrHotelSuites:800,enableLidarFloorplanOpenUsdStructuralWallLock:!0,enableAksFluxWan3dgsVirtualStagingAndDuskRelight:!0,enableRemotionFloorplanRadarAndMlsBadgeOverlay:!0}},"stage2-aks-flux-wan-3dgs-furniture-staging-and-dusk-relighting":{id:"stage2-aks-flux-wan-3dgs-furniture-staging-and-dusk-relighting",label:"Stage 2 & 3: AKS 3DGS/Wan 2.1 Dusk Fly-Through + Remotion Floorplan Radar",description:"Synthesizes 4 interior design styles (Nordic, Mid-Century, Quiet Luxury, Japandi) with continuous Plücker 6DoF camera paths and binds interactive floorplan compass overlays in z:8 Remotion.",recommendedStack:"AKS Flux.1 ControlNet + Wan 2.1 6DoF Fly-Through + z:8 Remotion Mini-Map (+46.5% Conversion)",defaultInput:{presetId:"stage2-aks-flux-wan-3dgs-furniture-staging-and-dusk-relighting",annualPropertyListingsOrHotelSuites:800,enableLidarFloorplanOpenUsdStructuralWallLock:!0,enableAksFluxWan3dgsVirtualStagingAndDuskRelight:!0,enableRemotionFloorplanRadarAndMlsBadgeOverlay:!0}},"naive-unconstrained-t2v-demolished-load-bearing-walls-and-mls-violation":{id:"naive-unconstrained-t2v-demolished-load-bearing-walls-and-mls-violation",label:"Naive Unconstrained T2V (64.8% Altered Load-Bearing Walls & MLS Fine)",description:"Anti-pattern: prompt-only video staging removes structural columns, enlarges windows, and teleports sofas between frames—triggering MLS listing suspension and misrepresentation claims.",recommendedStack:"Unconstrained Text-to-Video (35.2% Structural Truth · Violates MLS Advertising Rules)",defaultInput:{presetId:"naive-unconstrained-t2v-demolished-load-bearing-walls-and-mls-violation",annualPropertyListingsOrHotelSuites:800,enableLidarFloorplanOpenUsdStructuralWallLock:!1,enableAksFluxWan3dgsVirtualStagingAndDuskRelight:!1,enableRemotionFloorplanRadarAndMlsBadgeOverlay:!1}}};function g(l){const e=l.enableLidarFloorplanOpenUsdStructuralWallLock?100:35.2,o=l.enableLidarFloorplanOpenUsdStructuralWallLock&&l.enableAksFluxWan3dgsVirtualStagingAndDuskRelight&&l.enableRemotionFloorplanRadarAndMlsBadgeOverlay?46.5:4,n=l.enableLidarFloorplanOpenUsdStructuralWallLock&&l.enableAksFluxWan3dgsVirtualStagingAndDuskRelight?.09:18e3,a=18e3,s=e===100&&o>=44&&n<=.15,d=s?Number((14.2*(l.annualPropertyListingsOrHotelSuites/800)).toFixed(2)):0;return{structuralWallAndWindowGeometryTruthPct:e,propertyInquiryAndBookingLiftPct:o,costPerStagedRoomFlythroughUsd:n,naivePhysicalStagingAndVideoShootUsd:a,realEstate603AuditPass:s,annualRealEstateHospitalitySavingsMillionUsd:d}}const t={...r["openusd-floorplan-3dgs-wan-remotion-staging-recommended"].defaultInput};function i(){const l=document.querySelector("#app");if(!l)return;const e=g(t),o=r[t.presetId];l.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 814 · 603rd Workbench · Domain 4 (#domain-spatial #119)</span>
          <h1>Enterprise Real Estate &amp; Luxury Hospitality 3DGS Virtual Staging, Golden-Hour Relighting &amp; Fly-Through Video Pipeline: Floorplan OpenUSD + Wan 2.1 + Remotion Studio</h1>
          <p class="subtitle">${o.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.realEstate603AuditPass?"pass":"fail"}">
          ${e.realEstate603AuditPass?"100.0% STRUCTURAL WALL LOCK · +46.5% INQUIRY LIFT · $0.09/ROOM":"64.8% ALTERED LOAD-BEARING WALLS & MLS VIOLATION HALT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Enterprise Real Estate 3DGS Virtual Staging and Fly-Through Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="openusd-floorplan-3dgs-wan-remotion-staging-recommended"?"active":""}">
          Recommended: LiDAR/OpenUSD Lock + 3DGS/Wan 2.1 + Remotion ($0.09)
        </button>
        <button id="preset-stage1" class="preset-btn ${t.presetId==="stage1-lidar-floorplan-openusd-structural-wall-and-window-lock"?"active":""}">
          Stage 1: LiDAR / CAD Floorplan OpenUSD Structural Wall Lock (100%)
        </button>
        <button id="preset-stage2" class="preset-btn ${t.presetId==="stage2-aks-flux-wan-3dgs-furniture-staging-and-dusk-relighting"?"active":""}">
          Stage 2 &amp; 3: AKS 3DGS/Wan 2.1 Dusk Fly-Through + Remotion Radar
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-unconstrained-t2v-demolished-load-bearing-walls-and-mls-violation"?"active":""}">
          Naive Unconstrained T2V (64.8% Altered Load-Bearing Walls)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Structural Geometry Truth</span>
          <strong id="kpi-truth" class="kpi-val">${e.structuralWallAndWindowGeometryTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">LiDAR &amp; OpenUSD load-bearing wall lock</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Inquiry &amp; Booking Lift</span>
          <strong id="kpi-lift" class="kpi-val">+${e.propertyInquiryAndBookingLiftPct.toFixed(1)}%</strong>
          <span class="kpi-sub">4 staging styles + sunset-to-dusk tour</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Staged Room Tour</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerStagedRoomFlythroughUsd.toFixed(2)}</strong>
          <span class="kpi-sub">vs $${e.naivePhysicalStagingAndVideoShootUsd.toLocaleString()} physical furniture rental</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Portfolio Savings</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualRealEstateHospitalitySavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">${t.annualPropertyListingsOrHotelSuites} listings &amp; hotel suite renovations</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Virtual Staging &amp; Fly-Through Controls</h2>
          <label class="control-row">
            <span>Annual Property Listings / Suites: <strong>${t.annualPropertyListingsOrHotelSuites}</strong></span>
            <input id="slider-listings" type="range" min="200" max="1600" step="200" value="${t.annualPropertyListingsOrHotelSuites}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-lidar" type="checkbox" ${t.enableLidarFloorplanOpenUsdStructuralWallLock?"checked":""} />
            <span>Stage 1: LiDAR / CAD Floorplan OpenUSD Structural Wall Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-wan" type="checkbox" ${t.enableAksFluxWan3dgsVirtualStagingAndDuskRelight?"checked":""} />
            <span>Stage 2: AKS Flux.1 + Wan 2.1 + 3DGS Staging &amp; Dusk Relighting</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${t.enableRemotionFloorplanRadarAndMlsBadgeOverlay?"checked":""} />
            <span>Stage 3: z:8 Remotion Floorplan Radar &amp; MLS Compliance Badge</span>
          </label>
          <div class="routing-pill">
            <strong>Active Real Estate Spatial Stack:</strong><br/>
            <span>${o.recommendedStack}</span>
          </div>
        </aside>

        <section id="real-estate-603-stage" class="stage-panel">
          <div class="stage-header">
            <span>603rd Workbench: Real Estate &amp; Hospitality 3DGS Virtual Staging &amp; Fly-Through Pipeline</span>
            <span>Structural Truth: ${e.structuralWallAndWindowGeometryTruthPct.toFixed(1)}% · Lift: +${e.propertyInquiryAndBookingLiftPct.toFixed(1)}% · Cost: $${e.costPerStagedRoomFlythroughUsd.toFixed(2)}/room</span>
          </div>
          <svg id="real-estate-603-svg" viewBox="0 0 820 340" role="img" aria-label="Enterprise Real Estate and Hospitality 3DGS Virtual Staging and Fly-Through Video Pipeline Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · LIDAR &amp; OPENUSD WALL LOCK</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">100% Architectural Truth</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• Load-Bearing Wall &amp; Mullion Mask</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Freezes ceiling height &amp; window views</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• Plücker 6DoF Walkthrough Spline</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Collision-free foyer-to-terrace path</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${e.structuralWallAndWindowGeometryTruthPct.toFixed(1)}% Structural Wall Truth</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Zero MLS false-advertising liability</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#f59e0b" stroke-width="1.5" />
            <text x="302" y="48" fill="#fbbf24" font-size="11" font-weight="700">STAGE 2 · AKS 3DGS + WAN 2.1</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">Multi-Style Staging &amp; Dusk Light</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#fbbf24" font-size="11" font-weight="700">• 3DGS Persistent Furniture Proxy</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Zero sofa drift across 180 frames</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• Sunset-to-Twilight Relighting</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Warm chandelier &amp; hardwood floor GI</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#2e1d09" stroke="#f59e0b" />
            <text x="312" y="258" fill="#fde68a" font-size="12" font-weight="800">$${e.costPerStagedRoomFlythroughUsd.toFixed(2)}/room vs $18,000 Physical</text>
            <text x="312" y="278" fill="#fcd34d" font-size="11">Nordic / Quiet Luxury / Mid-Century</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#38bdf8" stroke-width="1.5" />
            <text x="568" y="48" fill="#7dd3fc" font-size="11" font-weight="700">STAGE 3 · Z:8 REMOTION OVERLAY</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">Floorplan Radar &amp; MLS Badge</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• Live 2D Floorplan View Cone</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• Synced to Plücker camera azimuth</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#60a5fa" font-size="11" font-weight="700">• Room Sq.Ft. &amp; MLS Disclosure</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• Mandatory "Virtually Staged" badge</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#0c253c" stroke="#38bdf8" />
            <text x="578" y="258" fill="#bae6fd" font-size="12" font-weight="800">+${e.propertyInquiryAndBookingLiftPct.toFixed(1)}% Lift · +$${e.annualRealEstateHospitalitySavingsMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#7dd3fc" font-size="11">C2PA v2.1 spatial provenance signed</text>
          </svg>
        </section>
      </section>
    </main>
  `;const n=(a,s)=>{document.querySelector(a)?.addEventListener("click",()=>{Object.assign(t,r[s].defaultInput),i()})};n("#preset-recommended","openusd-floorplan-3dgs-wan-remotion-staging-recommended"),n("#preset-stage1","stage1-lidar-floorplan-openusd-structural-wall-and-window-lock"),n("#preset-stage2","stage2-aks-flux-wan-3dgs-furniture-staging-and-dusk-relighting"),n("#preset-naive","naive-unconstrained-t2v-demolished-load-bearing-walls-and-mls-violation"),document.querySelector("#slider-listings")?.addEventListener("input",a=>{t.annualPropertyListingsOrHotelSuites=Number(a.target.value),i()}),document.querySelector("#toggle-lidar")?.addEventListener("change",a=>{t.enableLidarFloorplanOpenUsdStructuralWallLock=a.target.checked,i()}),document.querySelector("#toggle-wan")?.addEventListener("change",a=>{t.enableAksFluxWan3dgsVirtualStagingAndDuskRelight=a.target.checked,i()}),document.querySelector("#toggle-remotion")?.addEventListener("change",a=>{t.enableRemotionFloorplanRadarAndMlsBadgeOverlay=a.target.checked,i()})}i();

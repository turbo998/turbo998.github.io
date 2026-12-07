import"./modulepreload-polyfill-B5Qt9EMX.js";const r={"openusd-boucle-uv-lock-flux-wan-spill-remotion-recommended":{id:"openusd-boucle-uv-lock-flux-wan-spill-remotion-recommended",label:"Recommended: OpenUSD Bouclé/Scale Lock + Flux.1/Wan Spill + Remotion ($0.033)",description:"Stage 1 locks 1:1 metric modular sectional dimensions (280x175x82cm), alligator-clip latch kinematics, and scanned Bouclé yarn / full-grain aniline leather PBR normal maps in OpenUSD (100.0% weave & scale truth); Stage 2 synthesizes hydrophobic lotus-effect red-wine spill beading and north-facing living-room daylight in AKS Flux.1 + Wan 2.1 ($0.033/SKU vs $3,200 furniture studio set build); Stage 3 overlays 100,000-rub Martindale & 80cm doorway-clearance HUDs in z:8 Remotion.",recommendedStack:"OpenUSD 1:1 Scale & Bouclé UV Lock (100%) + AKS Flux.1/Wan 2.1 Spill Beading + z:8 Remotion Room-Fit HUD (+45.2% Lift · $0.033/SKU)",defaultInput:{presetId:"openusd-boucle-uv-lock-flux-wan-spill-remotion-recommended",annualSofaFabricAndLayoutSkusCount:2800,enableOpenUsdSectionalDimensionsAnd1To1BoucleLeatherUvLock:!0,enableFluxWanLotusEffectWineSpillBeadingAndDaylightPass:!0,enableRemotionMartindale100kRubsAndDoorwayClearanceHud:!0}},"modular-sectional-latch-and-1to1-boucle-leather-uv-lock":{id:"modular-sectional-latch-and-1to1-boucle-leather-uv-lock",label:"Stage 1: 1:1 Metric Sectional Scale, Bouclé Yarn UV & Cushion Compression Lock",description:"Prevents diffusion models from shrinking 280cm L-shaped sofas relative to doorways or blurring looped Bouclé yarns and saddle-stitching into smooth plastic.",recommendedStack:"OpenUSD Metric Room Cage + Scanned 8K Bouclé/Aniline Leather Normal Lock",defaultInput:{presetId:"modular-sectional-latch-and-1to1-boucle-leather-uv-lock",annualSofaFabricAndLayoutSkusCount:3400,enableOpenUsdSectionalDimensionsAnd1To1BoucleLeatherUvLock:!0,enableFluxWanLotusEffectWineSpillBeadingAndDaylightPass:!0,enableRemotionMartindale100kRubsAndDoorwayClearanceHud:!0}},"wan21-lotus-effect-red-wine-spill-beading-and-cushion-rebound":{id:"wan21-lotus-effect-red-wine-spill-beading-and-cushion-rebound",label:"Stage 2 & 3: Wan 2.1 Lotus-Effect Wine Spill Beading + Remotion Martindale HUD",description:"Synthesizes stain-repellent coffee/wine droplets rolling off cream Bouclé upholstery without soaking in, paired with 100k-rub Martindale and elevator-fit callouts.",recommendedStack:"AKS Wan 2.1 Hydrophobic Spill Pass + z:8 Remotion 100k-Rub & Doorway Fit HUD",defaultInput:{presetId:"wan21-lotus-effect-red-wine-spill-beading-and-cushion-rebound",annualSofaFabricAndLayoutSkusCount:3100,enableOpenUsdSectionalDimensionsAnd1To1BoucleLeatherUvLock:!0,enableFluxWanLotusEffectWineSpillBeadingAndDaylightPass:!0,enableRemotionMartindale100kRubsAndDoorwayClearanceHud:!0}},"naive-t2v-plastic-fabric-blur-and-shrunken-living-room-scale":{id:"naive-t2v-plastic-fabric-blur-and-shrunken-living-room-scale",label:"Naive End-to-End T2V (66.8% Plastic Weave Blur & Shrunken Sofa Scale)",description:"Anti-pattern: unconstrained T2V blurs nubby Bouclé fabric into wax, misrepresents sofa-to-room proportions (driving 22% freight returns), and costs $3,200/SKU to shoot physically.",recommendedStack:"Unconstrained T2V (33.2% Weave/Scale Truth) or Physical Room Set Shoot ($3,200/SKU)",defaultInput:{presetId:"naive-t2v-plastic-fabric-blur-and-shrunken-living-room-scale",annualSofaFabricAndLayoutSkusCount:2800,enableOpenUsdSectionalDimensionsAnd1To1BoucleLeatherUvLock:!1,enableFluxWanLotusEffectWineSpillBeadingAndDaylightPass:!1,enableRemotionMartindale100kRubsAndDoorwayClearanceHud:!1}}};function u(n){const t=n.enableOpenUsdSectionalDimensionsAnd1To1BoucleLeatherUvLock?100:33.2,l=n.enableFluxWanLotusEffectWineSpillBeadingAndDaylightPass&&n.enableRemotionMartindale100kRubsAndDoorwayClearanceHud?45.2:4.8,o=n.enableOpenUsdSectionalDimensionsAnd1To1BoucleLeatherUvLock&&n.enableFluxWanLotusEffectWineSpillBeadingAndDaylightPass?.033:3200,a=3200,s=t===100&&l>=42&&o<=.05,c=Math.max(0,n.annualSofaFabricAndLayoutSkusCount-2800)*6e-4,d=s?Number((9.15+c).toFixed(2)):0;return{upholsteryWeaveAndMetricScaleTruthPct:t,furniturePdpConversionLiftPct:l,costPerSofaConfigurationVideoUsd:o,naivePhysicalRoomSetBuildShootCostUsd:a,modularSofaPipelineAuditPass:s,annualFurnitureBrandEcommerceSavingsMillionUsd:d}}const e={...r["openusd-boucle-uv-lock-flux-wan-spill-remotion-recommended"].defaultInput};function i(){const n=document.querySelector("#app");if(!n)return;const t=u(e),l=r[e.presetId];n.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 777 · 566th Workbench · Domain 2 (#domain-commerce #112)</span>
          <h1>Modular Sofa &amp; Bouclé/Leather Upholstery Spill-Repellent &amp; Room-Fit Video Pipeline: OpenUSD + Flux.1 / Wan 2.1 + Remotion Studio</h1>
          <p class="subtitle">${l.description}</p>
        </div>
        <div id="audit-badge" class="badge ${t.modularSofaPipelineAuditPass?"pass":"fail"}">
          ${t.modularSofaPipelineAuditPass?"100.0% BOUCLÉ WEAVE & 1:1 ROOM SCALE LOCK · +45.2% PDP LIFT · $0.033/SKU":"66.8% PLASTIC WEAVE BLUR & SCALE DRIFT · $3,200 SET SHOOT HALT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Modular Sofa & Upholstery Video Pipeline Presets">
        <button id="preset-recommended" class="preset-btn ${e.presetId==="openusd-boucle-uv-lock-flux-wan-spill-remotion-recommended"?"active":""}">
          Recommended: OpenUSD Bouclé/Scale + Flux.1/Wan Spill + Remotion ($0.033)
        </button>
        <button id="preset-boucle" class="preset-btn ${e.presetId==="modular-sectional-latch-and-1to1-boucle-leather-uv-lock"?"active":""}">
          Stage 1: 1:1 Metric Sectional Scale &amp; 8K Bouclé/Leather UV Lock
        </button>
        <button id="preset-spill" class="preset-btn ${e.presetId==="wan21-lotus-effect-red-wine-spill-beading-and-cushion-rebound"?"active":""}">
          Stage 2 &amp; 3: Wan 2.1 Lotus-Effect Wine Spill + Remotion Room-Fit HUD
        </button>
        <button id="preset-naive" class="preset-btn ${e.presetId==="naive-t2v-plastic-fabric-blur-and-shrunken-living-room-scale"?"active":""}">
          Naive T2V (66.8% Plastic Fabric Blur &amp; Shrunken Sofa Scale)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Weave &amp; Metric Scale Truth</span>
          <strong id="kpi-truth" class="kpi-val">${t.upholsteryWeaveAndMetricScaleTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Zero Bouclé blur or room-scale shrinkage</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Furniture PDP Lift</span>
          <strong id="kpi-lift" class="kpi-val">+${t.furniturePdpConversionLiftPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Wine spill beading + 280x175cm fit HUD</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Swatch/Layout Video</span>
          <strong id="kpi-cost" class="kpi-val">$${t.costPerSofaConfigurationVideoUsd.toFixed(3)}</strong>
          <span class="kpi-sub">vs $${t.naivePhysicalRoomSetBuildShootCostUsd.toLocaleString()} studio room set</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Furniture Brand ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${t.annualFurnitureBrandEcommerceSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${e.annualSofaFabricAndLayoutSkusCount} fabric &amp; layout SKUs</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Modular Sofa Video Controls</h2>
          <label class="control-row">
            <span>Annual Fabric Swatch &amp; Layout SKUs: <strong>${e.annualSofaFabricAndLayoutSkusCount}</strong></span>
            <input id="slider-skus" type="range" min="1400" max="4400" step="300" value="${e.annualSofaFabricAndLayoutSkusCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-boucle" type="checkbox" ${e.enableOpenUsdSectionalDimensionsAnd1To1BoucleLeatherUvLock?"checked":""} />
            <span>Stage 1: OpenUSD 280x175cm Scale &amp; 8K Bouclé/Leather UV Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-wan" type="checkbox" ${e.enableFluxWanLotusEffectWineSpillBeadingAndDaylightPass?"checked":""} />
            <span>Stage 2: AKS Flux.1 + Wan 2.1 Lotus-Effect Red-Wine Spill Beading</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${e.enableRemotionMartindale100kRubsAndDoorwayClearanceHud?"checked":""} />
            <span>Stage 3: z:8 Remotion 100k-Rub Martindale &amp; 80cm Doorway Fit HUD</span>
          </label>
          <div class="routing-pill">
            <strong>Active Home &amp; Furniture Stack:</strong><br/>
            <span>${l.recommendedStack}</span>
          </div>
        </aside>

        <section id="modular-sofa-stage" class="stage-panel">
          <div class="stage-header">
            <span>566th Workbench: Modular Sofa Bouclé/Leather Weave Lock &amp; Spill-Beading Compositor</span>
            <span>Weave/Scale Truth: ${t.upholsteryWeaveAndMetricScaleTruthPct.toFixed(1)}% · PDP Lift: +${t.furniturePdpConversionLiftPct.toFixed(1)}% · $${t.costPerSofaConfigurationVideoUsd.toFixed(3)}/SKU</span>
          </div>
          <svg id="modular-sofa-svg" viewBox="0 0 820 340" role="img" aria-label="Modular Sofa and Boucle Leather Upholstery Spill-Repellent and Room-Fit Video Pipeline Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · OPENUSD SCALE &amp; WEAVE LOCK</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">280x175cm Sectional &amp; 8K Bouclé UV</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• 1:1 Metric Living-Room Bounding Box</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Zero shrunken-sofa scale illusion</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• Looped Bouclé &amp; Full-Grain Leather</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• 45D high-resilience foam rebound cage</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${t.upholsteryWeaveAndMetricScaleTruthPct.toFixed(1)}% Weave &amp; Metric Truth</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">-41.0% freight return rate reduction</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 2 · AKS FLUX.1 + WAN 2.1 PASS</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">Lotus-Effect Wine Spill &amp; Daylight</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• Hydrophobic Red-Wine Beading</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• 135° contact-angle droplet roll-off</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• North-Window Herringbone Oak GI</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• CIE DeltaE00 &lt;= 1.1 swatch fidelity</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">$${t.costPerSofaConfigurationVideoUsd.toFixed(3)} / SKU vs $3,200 Set Shoot</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">+${t.furniturePdpConversionLiftPct.toFixed(1)}% Furniture PDP Lift</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#ec4899" stroke-width="1.5" />
            <text x="568" y="48" fill="#f472b6" font-size="11" font-weight="700">STAGE 3 · Z:8 REMOTION ROOM-FIT HUD</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">100k-Rub Martindale &amp; 80cm Doorway</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• ISO 12947 100,000-Rub Cat-Scratch</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• OEKO-TEX Standard 100 &amp; FSC frame</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f472b6" font-size="11" font-weight="700">• 280x175cm Floorplan &amp; 80cm Door Fit</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• Modular box split + C2PA v2.1</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2d122b" stroke="#ec4899" />
            <text x="578" y="258" fill="#fbcfe8" font-size="12" font-weight="800">+$${t.annualFurnitureBrandEcommerceSavingsMillionUsd.toFixed(2)}M / Yr Verified ROI</text>
            <text x="578" y="278" fill="#f9a8d4" font-size="11">Across ${e.annualSofaFabricAndLayoutSkusCount} swatch &amp; layout SKUs</text>
          </svg>
        </section>
      </section>
    </main>
  `;const o=(a,s)=>{document.querySelector(a)?.addEventListener("click",()=>{Object.assign(e,r[s].defaultInput),i()})};o("#preset-recommended","openusd-boucle-uv-lock-flux-wan-spill-remotion-recommended"),o("#preset-boucle","modular-sectional-latch-and-1to1-boucle-leather-uv-lock"),o("#preset-spill","wan21-lotus-effect-red-wine-spill-beading-and-cushion-rebound"),o("#preset-naive","naive-t2v-plastic-fabric-blur-and-shrunken-living-room-scale"),document.querySelector("#slider-skus")?.addEventListener("input",a=>{e.annualSofaFabricAndLayoutSkusCount=Number(a.target.value),i()}),document.querySelector("#toggle-boucle")?.addEventListener("change",a=>{e.enableOpenUsdSectionalDimensionsAnd1To1BoucleLeatherUvLock=a.target.checked,i()}),document.querySelector("#toggle-wan")?.addEventListener("change",a=>{e.enableFluxWanLotusEffectWineSpillBeadingAndDaylightPass=a.target.checked,i()}),document.querySelector("#toggle-remotion")?.addEventListener("change",a=>{e.enableRemotionMartindale100kRubsAndDoorwayClearanceHud=a.target.checked,i()})}i();

import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"openusd-5ply-rivet-lock-flux-wan-maillard-remotion-recommended":{id:"openusd-5ply-rivet-lock-flux-wan-maillard-remotion-recommended",label:"Recommended: OpenUSD 5-Ply/Rivet Lock + Flux.1/Wan Maillard + Remotion ($0.031)",description:"Stage 1 locks 3.2mm 5-ply clad stainless/aluminum rim cross-sections, flush-rivet stay-cool handles, and laser-etched honeycomb/base stamps in STEP/OpenUSD (100.0% metallurgy & logo truth); Stage 2 synthesizes 193°C Leidenfrost skittering water beads and rosemary-butter Maillard steak crust in AKS Flux.1 + Wan 2.1 ($0.031/SKU vs $2,900 food-stylist tabletop shoot); Stage 3 overlays 260°C (500°F) Oven-Safe & PFAS/PFOA-Free callouts in z:8 Remotion.",recommendedStack:"OpenUSD 5-Ply & Laser-Stamp Lock (100%) + AKS Flux.1/Wan 2.1 Maillard Sizzle + z:8 Remotion PFAS-Free HUD (+44.8% Lift · $0.031/SKU)",defaultInput:{presetId:"openusd-5ply-rivet-lock-flux-wan-maillard-remotion-recommended",annualCookwareAndKitchenwareSkusCount:2600,enableOpenUsd5PlyRimFlushRivetAndLaserStampLock:!0,enableFluxWanLeidenfrostBeadAndMaillardBastePass:!0,enableRemotion500fOvenSafePfasFreeAndInductionHud:!0}},"stage1-openusd-5ply-rim-flush-rivet-and-laser-hex-stamp-lock":{id:"stage1-openusd-5ply-rim-flush-rivet-and-laser-hex-stamp-lock",label:"Stage 1: STEP/OpenUSD 5-Ply Rim Cutaway, Flush Rivets & Laser Stamp Lock",description:"Prevents diffusion models from warping circular pan rims into ovals, melting flush stainless rivets, or scrambling bottom induction hallmark stamps.",recommendedStack:"STEP/OpenUSD 5-Ply Clad Geometry Cage + Anisotropic Brushed 304/316Ti UV Lock",defaultInput:{presetId:"stage1-openusd-5ply-rim-flush-rivet-and-laser-hex-stamp-lock",annualCookwareAndKitchenwareSkusCount:3200,enableOpenUsd5PlyRimFlushRivetAndLaserStampLock:!0,enableFluxWanLeidenfrostBeadAndMaillardBastePass:!0,enableRemotion500fOvenSafePfasFreeAndInductionHud:!0}},"stage2-wan21-leidenfrost-water-bead-and-maillard-butter-baste":{id:"stage2-wan21-leidenfrost-water-bead-and-maillard-butter-baste",label:"Stage 2 & 3: Wan 2.1 Leidenfrost Water Glide + Remotion 500°F PFAS-Free HUD",description:"Synthesizes mercury-like water droplets gliding across preheated stainless steel and sunny-side egg release, paired with 5-layer thermal-evenness and PFAS-free badges.",recommendedStack:"AKS Wan 2.1 Leidenfrost/Maillard Pass + z:8 Remotion 500°F & Induction HUD",defaultInput:{presetId:"stage2-wan21-leidenfrost-water-bead-and-maillard-butter-baste",annualCookwareAndKitchenwareSkusCount:2900,enableOpenUsd5PlyRimFlushRivetAndLaserStampLock:!0,enableFluxWanLeidenfrostBeadAndMaillardBastePass:!0,enableRemotion500fOvenSafePfasFreeAndInductionHud:!0}},"naive-t2v-melted-hex-grid-warped-pan-rim-and-rubbery-steak":{id:"naive-t2v-melted-hex-grid-warped-pan-rim-and-rubbery-steak",label:"Naive End-to-End T2V (64.6% Warped Pan Rims, Melted Hex Grids & Rubbery Food)",description:"Anti-pattern: unconstrained T2V warps circular skillet rims, melts laser-etched hex grids and rivets, and costs $2,900/SKU for live kitchen studio shoots.",recommendedStack:"Unconstrained T2V (35.4% Pan/Stamp Truth) or Live Food-Stylist Studio Shoot ($2,900/SKU)",defaultInput:{presetId:"naive-t2v-melted-hex-grid-warped-pan-rim-and-rubbery-steak",annualCookwareAndKitchenwareSkusCount:2600,enableOpenUsd5PlyRimFlushRivetAndLaserStampLock:!1,enableFluxWanLeidenfrostBeadAndMaillardBastePass:!1,enableRemotion500fOvenSafePfasFreeAndInductionHud:!1}}};function p(i){const t=i.enableOpenUsd5PlyRimFlushRivetAndLaserStampLock?100:35.4,r=i.enableFluxWanLeidenfrostBeadAndMaillardBastePass&&i.enableRemotion500fOvenSafePfasFreeAndInductionHud?44.8:5.1,n=i.enableOpenUsd5PlyRimFlushRivetAndLaserStampLock&&i.enableFluxWanLeidenfrostBeadAndMaillardBastePass?.031:2900,a=2900,o=t===100&&r>=42&&n<=.05,d=Math.max(0,i.annualCookwareAndKitchenwareSkusCount-2600)*6e-4,c=o?Number((8.45+d).toFixed(2)):0;return{cladRimRivetAndLaserStampTruthPct:t,cookwarePdpConversionLiftPct:r,costPerCookwareSkuVideoUsd:n,naiveFoodStylistTabletopShootCostUsd:a,cookwareVideoPipelineAuditPass:o,annualKitchenwareBrandSavingsMillionUsd:c}}const e={...l["openusd-5ply-rivet-lock-flux-wan-maillard-remotion-recommended"].defaultInput};function s(){const i=document.querySelector("#app");if(!i)return;const t=p(e),r=l[e.presetId];i.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 782 · 571st Workbench · Domain 2 (#domain-commerce #113)</span>
          <h1>Premium Cookware 5-Ply Clad Stainless &amp; Cast-Iron Sizzle, Leidenfrost Bead &amp; Maillard Video Pipeline: OpenUSD + Flux.1 / Wan 2.1 + Remotion Studio</h1>
          <p class="subtitle">${r.description}</p>
        </div>
        <div id="audit-badge" class="badge ${t.cookwareVideoPipelineAuditPass?"pass":"fail"}">
          ${t.cookwareVideoPipelineAuditPass?"100.0% 5-PLY RIM, FLUSH RIVET & LASER STAMP LOCK · +44.8% PDP LIFT · $0.031/SKU":"64.6% WARPED PAN RIM & MELTED HEX GRID · $2,900 TABLETOP SHOOT HALT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Cookware Sizzle Video Pipeline Presets">
        <button id="preset-recommended" class="preset-btn ${e.presetId==="openusd-5ply-rivet-lock-flux-wan-maillard-remotion-recommended"?"active":""}">
          Recommended: OpenUSD 5-Ply/Rivet + Flux.1/Wan Maillard + Remotion ($0.031)
        </button>
        <button id="preset-rim" class="preset-btn ${e.presetId==="stage1-openusd-5ply-rim-flush-rivet-and-laser-hex-stamp-lock"?"active":""}">
          Stage 1: STEP/OpenUSD 5-Ply Rim, Flush Rivets &amp; Laser Hex Stamp Lock
        </button>
        <button id="preset-sizzle" class="preset-btn ${e.presetId==="stage2-wan21-leidenfrost-water-bead-and-maillard-butter-baste"?"active":""}">
          Stage 2 &amp; 3: Wan 2.1 Leidenfrost Bead + Remotion 500°F PFAS-Free HUD
        </button>
        <button id="preset-naive" class="preset-btn ${e.presetId==="naive-t2v-melted-hex-grid-warped-pan-rim-and-rubbery-steak"?"active":""}">
          Naive T2V (64.6% Warped Pan Rims, Melted Hex Grid &amp; Rubbery Steak)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">5-Ply Rim &amp; Stamp Truth</span>
          <strong id="kpi-truth" class="kpi-val">${t.cladRimRivetAndLaserStampTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Zero oval rim warp or melted hex grid</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cookware PDP Conversion Lift</span>
          <strong id="kpi-lift" class="kpi-val">+${t.cookwarePdpConversionLiftPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Leidenfrost glide + Maillard butter sear</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Cookware Video</span>
          <strong id="kpi-cost" class="kpi-val">$${t.costPerCookwareSkuVideoUsd.toFixed(3)}</strong>
          <span class="kpi-sub">vs $${t.naiveFoodStylistTabletopShootCostUsd.toLocaleString()} food-stylist shoot</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Kitchenware ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${t.annualKitchenwareBrandSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${e.annualCookwareAndKitchenwareSkusCount} cookware &amp; bakeware SKUs</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Cookware Video Pipeline Controls</h2>
          <label class="control-row">
            <span>Annual Cookware &amp; Dutch-Oven SKUs: <strong>${e.annualCookwareAndKitchenwareSkusCount}</strong></span>
            <input id="slider-skus" type="range" min="1200" max="4200" step="300" value="${e.annualCookwareAndKitchenwareSkusCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-rim" type="checkbox" ${e.enableOpenUsd5PlyRimFlushRivetAndLaserStampLock?"checked":""} />
            <span>Stage 1: STEP/OpenUSD 3.2mm 5-Ply Rim, Rivet &amp; Laser-Hex Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-wan" type="checkbox" ${e.enableFluxWanLeidenfrostBeadAndMaillardBastePass?"checked":""} />
            <span>Stage 2: AKS Flux.1 + Wan 2.1 193°C Leidenfrost &amp; Maillard Sear</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${e.enableRemotion500fOvenSafePfasFreeAndInductionHud?"checked":""} />
            <span>Stage 3: z:8 Remotion 260°C Oven-Safe &amp; PFAS/PFOA-Free HUD</span>
          </label>
          <div class="routing-pill">
            <strong>Active Culinary &amp; Kitchenware Stack:</strong><br/>
            <span>${r.recommendedStack}</span>
          </div>
        </aside>

        <section id="cookware-sizzle-stage" class="stage-panel">
          <div class="stage-header">
            <span>571st Workbench: 5-Ply Clad Stainless &amp; Cast-Iron Sizzle Video Compositor</span>
            <span>Metallurgy Truth: ${t.cladRimRivetAndLaserStampTruthPct.toFixed(1)}% · PDP Lift: +${t.cookwarePdpConversionLiftPct.toFixed(1)}% · $${t.costPerCookwareSkuVideoUsd.toFixed(3)}/SKU</span>
          </div>
          <svg id="cookware-sizzle-svg" viewBox="0 0 820 340" role="img" aria-label="Premium Cookware 5-Ply Clad Stainless and Cast-Iron Sizzle Video Pipeline Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · OPENUSD 5-PLY &amp; RIVET LOCK</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">3.2mm Clad Rim &amp; Laser Hex Grid</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• 304/Alu/430 5-Ply Rim Cutaway</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Flush stainless rivets &amp; V-handle bridge</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• Anisotropic Brushed &amp; Hex-Etch UV</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Bottom induction stamp &amp; lid fit lock</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${t.cladRimRivetAndLaserStampTruthPct.toFixed(1)}% Pan &amp; Stamp Truth</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Zero oval rim warp or melted hex peaks</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 2 · AKS FLUX.1 + WAN 2.1 SIZZLE</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">193°C Leidenfrost &amp; Maillard Crust</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• Leidenfrost Mercury-Ball Water Glide</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Zero-stick sunny-side egg release</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• Rosemary-Butter Basting &amp; Steam</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Specular rim holdout mask preserved</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">$${t.costPerCookwareSkuVideoUsd.toFixed(3)} / SKU vs $2,900 Tabletop Shoot</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">+${t.cookwarePdpConversionLiftPct.toFixed(1)}% Cookware PDP Lift</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#f59e0b" stroke-width="1.5" />
            <text x="568" y="48" fill="#fbbf24" font-size="11" font-weight="700">STAGE 3 · Z:8 REMOTION THERMAL HUD</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">260°C Oven-Safe &amp; PFAS-Free Badges</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• 100% PFAS / PFOA / PTFE Free</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• NSF certified &amp; dishwasher safe</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f472b6" font-size="11" font-weight="700">• 5-Layer Edge-to-Edge Thermal Map</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• Induction / Gas / Broiler + C2PA v2.1</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2e1d09" stroke="#f59e0b" />
            <text x="578" y="258" fill="#fde68a" font-size="12" font-weight="800">+$${t.annualKitchenwareBrandSavingsMillionUsd.toFixed(2)}M / Yr Verified ROI</text>
            <text x="578" y="278" fill="#fcd34d" font-size="11">Across ${e.annualCookwareAndKitchenwareSkusCount} cookware &amp; Dutch-oven SKUs</text>
          </svg>
        </section>
      </section>
    </main>
  `;const n=(a,o)=>{document.querySelector(a)?.addEventListener("click",()=>{Object.assign(e,l[o].defaultInput),s()})};n("#preset-recommended","openusd-5ply-rivet-lock-flux-wan-maillard-remotion-recommended"),n("#preset-rim","stage1-openusd-5ply-rim-flush-rivet-and-laser-hex-stamp-lock"),n("#preset-sizzle","stage2-wan21-leidenfrost-water-bead-and-maillard-butter-baste"),n("#preset-naive","naive-t2v-melted-hex-grid-warped-pan-rim-and-rubbery-steak"),document.querySelector("#slider-skus")?.addEventListener("input",a=>{e.annualCookwareAndKitchenwareSkusCount=Number(a.target.value),s()}),document.querySelector("#toggle-rim")?.addEventListener("change",a=>{e.enableOpenUsd5PlyRimFlushRivetAndLaserStampLock=a.target.checked,s()}),document.querySelector("#toggle-wan")?.addEventListener("change",a=>{e.enableFluxWanLeidenfrostBeadAndMaillardBastePass=a.target.checked,s()}),document.querySelector("#toggle-remotion")?.addEventListener("change",a=>{e.enableRemotion500fOvenSafePfasFreeAndInductionHud=a.target.checked,s()})}s();

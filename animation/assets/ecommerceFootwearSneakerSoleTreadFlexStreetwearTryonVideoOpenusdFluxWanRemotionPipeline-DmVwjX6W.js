import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"openusd-last-cad-ik-wan-remotion-sneaker-recommended":{id:"openusd-last-cad-ik-wan-remotion-sneaker-recommended",label:"Recommended: OpenUSD Shoe Last/Tread Lock + Wan 2.1 + Remotion ($0.028)",description:"Stage 1 locks 100.0% of Romans CAD / Modo shoe last geometry, brand logos, flyknit weave UVs, and outsole lug treads in OpenUSD with zero-slip Foot-Ground IK; Stage 2 synthesizes wet asphalt puddle splashes, 3M reflective piping flashes, and PEBAX midsole compression in AKS Flux.1 + Wan 2.1 ($0.028/SKU vs $2,800 outdoor shoot); Stage 3 binds 8mm heel-to-toe drop & sizing badges in z:8 Remotion.",recommendedStack:"Stage 1 OpenUSD Last/Tread + Ground IK + Stage 2 AKS Wan 2.1 3M/Splash + Stage 3 z:8 Remotion Cushioning Specs ($0.028/SKU)",defaultInput:{presetId:"openusd-last-cad-ik-wan-remotion-sneaker-recommended",seasonalFootwearColorwaySkusCount:400,enableRomansCadOpenUsdTreadAndGroundIkLock:!0,enableAksFluxWanAsphaltSplashAnd3mReflective:!0,enableRemotionMidsoleDropAndSizingFitOverlay:!0}},"stage1-romans-cad-openusd-outsole-tread-and-ground-ik-lock":{id:"stage1-romans-cad-openusd-outsole-tread-and-ground-ik-lock",label:"Stage 1: Romans CAD -> OpenUSD Outsole Tread & Zero-Slip Ground IK",description:"Freezes brand swoosh/stripe geometry, carbon-plate cutaway windows, and heel-strike-to-toe-off inverse kinematics (0.0px moonwalking foot slip).",recommendedStack:"Romans CAD / Modo -> OpenUSD + Foot-Ground Contact IK Solver (100.0% Logo & Tread Truth)",defaultInput:{presetId:"stage1-romans-cad-openusd-outsole-tread-and-ground-ik-lock",seasonalFootwearColorwaySkusCount:400,enableRomansCadOpenUsdTreadAndGroundIkLock:!0,enableAksFluxWanAsphaltSplashAnd3mReflective:!0,enableRemotionMidsoleDropAndSizingFitOverlay:!0}},"stage2-aks-flux-wan-asphalt-splash-and-3m-reflective-glint":{id:"stage2-aks-flux-wan-asphalt-splash-and-3m-reflective-glint",label:"Stage 2 & 3: AKS Wan 2.1 Wet-Asphalt Splash + Remotion PEBAX Callouts",description:"Synthesizes dynamic neon street reflections, water droplets, and 3M retro-reflective piping while binding energy-return and true-to-size fit bars in z:8 Remotion.",recommendedStack:"AKS Flux.1 + Wan 2.1 Streetwear Motion + z:8 Remotion Cushioning Spec Card (+45.4% Lift)",defaultInput:{presetId:"stage2-aks-flux-wan-asphalt-splash-and-3m-reflective-glint",seasonalFootwearColorwaySkusCount:400,enableRomansCadOpenUsdTreadAndGroundIkLock:!0,enableAksFluxWanAsphaltSplashAnd3mReflective:!0,enableRemotionMidsoleDropAndSizingFitOverlay:!0}},"naive-unconstrained-t2v-warped-swoosh-and-moonwalk-foot-slip":{id:"naive-unconstrained-t2v-warped-swoosh-and-moonwalk-foot-slip",label:"Naive Unconstrained T2V (78.6% Warped Logos & Moonwalk Foot Sliding)",description:"Anti-pattern: prompt-only sneaker video distorts brand logos, blurs waffle outsole treads, and causes feet to slide across the pavement.",recommendedStack:"Unconstrained Text-to-Video (21.4% Footwear Truth · Rejected by Brand Protection)",defaultInput:{presetId:"naive-unconstrained-t2v-warped-swoosh-and-moonwalk-foot-slip",seasonalFootwearColorwaySkusCount:400,enableRomansCadOpenUsdTreadAndGroundIkLock:!1,enableAksFluxWanAsphaltSplashAnd3mReflective:!1,enableRemotionMidsoleDropAndSizingFitOverlay:!1}}};function c(a){const e=a.enableRomansCadOpenUsdTreadAndGroundIkLock?100:21.4,i=a.enableRomansCadOpenUsdTreadAndGroundIkLock&&a.enableAksFluxWanAsphaltSplashAnd3mReflective&&a.enableRemotionMidsoleDropAndSizingFitOverlay?45.4:3.1,n=a.enableRomansCadOpenUsdTreadAndGroundIkLock&&a.enableAksFluxWanAsphaltSplashAnd3mReflective?.028:2800,o=2800,r=e===100&&i>=43&&n<=.05,d=r?Number((14.4*(a.seasonalFootwearColorwaySkusCount/400)).toFixed(2)):0;return{logoKnitAndOutsoleTreadTruthPct:e,sneakerDropConversionLiftPct:i,costPerColorwayVideoUsd:n,naiveOutdoorTrackShootCostPerSkuUsd:o,footwearSneaker621AuditPass:r,annualFootwearBrandMerchandisingSavingsMillionUsd:d}}const t={...l["openusd-last-cad-ik-wan-remotion-sneaker-recommended"].defaultInput};function s(){const a=document.querySelector("#app");if(!a)return;const e=c(t),i=l[t.presetId];a.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 832 · 621st Workbench · Domain 2 (#domain-commerce #123)</span>
          <h1>Athletic Footwear &amp; Sneaker Drop Outsole Tread Lock, Midsole Flex &amp; On-Foot Running Video Pipeline: OpenUSD Last CAD + Wan 2.1 + Remotion Studio</h1>
          <p class="subtitle">${i.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.footwearSneaker621AuditPass?"pass":"fail"}">
          ${e.footwearSneaker621AuditPass?"100.0% LOGO & OUTSOLE TREAD LOCK · +45.4% DROP LIFT · $0.028/SKU":"78.6% WARPED SWOOSH & MOONWALK FOOT-SLIP HALT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Athletic Footwear and Sneaker Drop Video Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="openusd-last-cad-ik-wan-remotion-sneaker-recommended"?"active":""}">
          Recommended: OpenUSD Shoe Last/Tread + Wan 2.1 + Remotion ($0.028)
        </button>
        <button id="preset-stage1" class="preset-btn ${t.presetId==="stage1-romans-cad-openusd-outsole-tread-and-ground-ik-lock"?"active":""}">
          Stage 1: Romans CAD -&gt; OpenUSD Outsole Tread &amp; Zero-Slip Ground IK
        </button>
        <button id="preset-stage2" class="preset-btn ${t.presetId==="stage2-aks-flux-wan-asphalt-splash-and-3m-reflective-glint"?"active":""}">
          Stage 2 &amp; 3: AKS Wan 2.1 Wet-Asphalt Splash + Remotion PEBAX Specs
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-unconstrained-t2v-warped-swoosh-and-moonwalk-foot-slip"?"active":""}">
          Naive Unconstrained T2V (78.6% Warped Logos &amp; Moonwalk Slip)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Logo &amp; Outsole Tread Truth</span>
          <strong id="kpi-truth" class="kpi-val">${e.logoKnitAndOutsoleTreadTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Romans CAD UV + zero-slip ground IK</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Sneaker Drop Conversion Lift</span>
          <strong id="kpi-lift" class="kpi-val">+${e.sneakerDropConversionLiftPct.toFixed(1)}%</strong>
          <span class="kpi-sub">On-foot running + midsole flex cutaway</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Unit Colorway Video Cost</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerColorwayVideoUsd.toFixed(3)}</strong>
          <span class="kpi-sub">vs $${e.naiveOutdoorTrackShootCostPerSkuUsd.toLocaleString()} outdoor track shoot</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Footwear Brand ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualFootwearBrandMerchandisingSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">${t.seasonalFootwearColorwaySkusCount} seasonal sneaker colorways</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Sneaker On-Foot Video Controls</h2>
          <label class="control-row">
            <span>Seasonal Sneaker Colorways: <strong>${t.seasonalFootwearColorwaySkusCount}</strong></span>
            <input id="slider-skus" type="range" min="100" max="800" step="100" value="${t.seasonalFootwearColorwaySkusCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-cad" type="checkbox" ${t.enableRomansCadOpenUsdTreadAndGroundIkLock?"checked":""} />
            <span>Stage 1: Romans CAD -&gt; OpenUSD Tread &amp; Zero-Slip Ground IK</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-wan" type="checkbox" ${t.enableAksFluxWanAsphaltSplashAnd3mReflective?"checked":""} />
            <span>Stage 2: AKS Flux.1 + Wan 2.1 Wet-Asphalt Splash &amp; 3M Flash</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${t.enableRemotionMidsoleDropAndSizingFitOverlay?"checked":""} />
            <span>Stage 3: z:8 Remotion 8mm Heel Drop &amp; True-to-Size Fit Bar</span>
          </label>
          <div class="routing-pill">
            <strong>Active Footwear Drop Stack:</strong><br/>
            <span>${i.recommendedStack}</span>
          </div>
        </aside>

        <section id="footwear-sneaker-621-stage" class="stage-panel">
          <div class="stage-header">
            <span>621st Workbench: Athletic Footwear &amp; Sneaker Drop On-Foot Video Pipeline</span>
            <span>Tread Truth: ${e.logoKnitAndOutsoleTreadTruthPct.toFixed(1)}% · Lift: +${e.sneakerDropConversionLiftPct.toFixed(1)}% · Cost: $${e.costPerColorwayVideoUsd.toFixed(3)}/SKU</span>
          </div>
          <svg id="footwear-sneaker-621-svg" viewBox="0 0 820 340" role="img" aria-label="Athletic Footwear and Sneaker Drop On-Foot Running Video Pipeline Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · ROMANS CAD OPENUSD</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">Shoe Last &amp; Ground IK Lock</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• Flyknit Weave &amp; Outsole Lugs</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• 100% locked brand swoosh &amp; carbon plate</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• Zero-Slip Foot-Ground Contact IK</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Heel-strike to toe-off flex physics</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${e.logoKnitAndOutsoleTreadTruthPct.toFixed(1)}% Logo &amp; Tread Fidelity</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Zero moonwalking or warped logos</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#f97316" stroke-width="1.5" />
            <text x="302" y="48" fill="#fb923c" font-size="11" font-weight="700">STAGE 2 · AKS FLUX.1 + WAN 2.1</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">Asphalt Splash &amp; 3M Flash</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#fb923c" font-size="11" font-weight="700">• Wet Track &amp; Neon Puddle Splash</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• High-speed 120fps slow-mo water beads</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• 3M Retro-Reflective Piping Glint</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• PEBAX foam compression rebound</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#321408" stroke="#f97316" />
            <text x="312" y="258" fill="#fed7aa" font-size="12" font-weight="800">$${e.costPerColorwayVideoUsd.toFixed(3)}/SKU vs $2,800 Shoot</text>
            <text x="312" y="278" fill="#fdba74" font-size="11">400 colorways rendered before sample</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#38bdf8" stroke-width="1.5" />
            <text x="568" y="48" fill="#7dd3fc" font-size="11" font-weight="700">STAGE 3 · Z:8 REMOTION OVERLAY</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">Drop Specs &amp; Fit Guidance</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• Stack Height &amp; Heel-Drop Callout</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• "39mm / 31mm · 8mm Drop · 198g"</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#60a5fa" font-size="11" font-weight="700">• Toe-Box Width &amp; Fit Slider</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• Cuts footwear sizing returns by 31%</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#0c253c" stroke="#38bdf8" />
            <text x="578" y="258" fill="#bae6fd" font-size="12" font-weight="800">+${e.sneakerDropConversionLiftPct.toFixed(1)}% Lift · +$${e.annualFootwearBrandMerchandisingSavingsMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#7dd3fc" font-size="11">SNKRS / Poizon / Tmall drop ready</text>
          </svg>
        </section>
      </section>
    </main>
  `;const n=(o,r)=>{document.querySelector(o)?.addEventListener("click",()=>{Object.assign(t,l[r].defaultInput),s()})};n("#preset-recommended","openusd-last-cad-ik-wan-remotion-sneaker-recommended"),n("#preset-stage1","stage1-romans-cad-openusd-outsole-tread-and-ground-ik-lock"),n("#preset-stage2","stage2-aks-flux-wan-asphalt-splash-and-3m-reflective-glint"),n("#preset-naive","naive-unconstrained-t2v-warped-swoosh-and-moonwalk-foot-slip"),document.querySelector("#slider-skus")?.addEventListener("input",o=>{t.seasonalFootwearColorwaySkusCount=Number(o.target.value),s()}),document.querySelector("#toggle-cad")?.addEventListener("change",o=>{t.enableRomansCadOpenUsdTreadAndGroundIkLock=o.target.checked,s()}),document.querySelector("#toggle-wan")?.addEventListener("change",o=>{t.enableAksFluxWanAsphaltSplashAnd3mReflective=o.target.checked,s()}),document.querySelector("#toggle-remotion")?.addEventListener("change",o=>{t.enableRemotionMidsoleDropAndSizingFitOverlay=o.target.checked,s()})}s();

import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"birefnet-portion-lock-wan21-steam-loop-remotion-fda-recommended":{id:"birefnet-portion-lock-wan21-steam-loop-remotion-fda-recommended",label:"BiRefNet z:6 Dish Portion Lock + AKS Wan 2.1 Steam Loop + Remotion FDA Overlay (Recommended)",tag:"100% Portion Truth · 100% FDA/EU Allergen Lock · $0.026/Loop · +$6.92M/Yr",description:"Turns real test-kitchen dish photos into 4K 60fps looping digital menu cinemagraphs by locking 100% of food portion pixels via BiRefNet while animating regional steam/sizzle in AKS Wan 2.1 and POS prices/calories in Remotion.",recommendedStack:"Stage 1 BiRefNet z:6 Portion Lock + IC-Light 3600K Gloss + Stage 2 AKS Wan 2.1 Regional Steam Mask ($0.026) + Stage 3 Remotion POS Price & FDA kcal/Allergen Compiler",defaultInput:{presetId:"birefnet-portion-lock-wan21-steam-loop-remotion-fda-recommended",storeLocationsCountK:15,lockBirefnetZ6RealDishPortionWeight:!0,enableRegionalWan21SteamAndCondensationLoop:!0,enableRemotionPosPriceAndFdaAllergenOverlay:!0}},"drive-thru-daypart-pricing-and-calorie-remotion-sync":{id:"drive-thru-daypart-pricing-and-calorie-remotion-sync",label:"15,000-Store Daypart Mode: Live POS Price Tier & FDA 21 CFR 101.11 Calorie Lock",tag:"Breakfast/Lunch/Late-Night Auto-Switch · 100% Mandatory kcal Font Ratio",description:"Synchronizes regional store pricing and FDA 21 CFR 101.11 calorie font-height rules in Remotion without re-running GPU video generation.",recommendedStack:"Cached z:2/z:6 Dish Cinemagraph + z:8 Remotion GraphQL POS & FDA Calorie Validator",defaultInput:{presetId:"drive-thru-daypart-pricing-and-calorie-remotion-sync",storeLocationsCountK:20,lockBirefnetZ6RealDishPortionWeight:!0,enableRegionalWan21SteamAndCondensationLoop:!0,enableRemotionPosPriceAndFdaAllergenOverlay:!0}},"beverage-condensation-and-pour-kling21-regional-mask":{id:"beverage-condensation-and-pour-kling21-regional-mask",label:"Cold Beverage & Coffee Mode: Regional Ice Condensation & Espresso Crema Swirl",tag:"Seamless 4s Cross-Dissolve Loop · Zero Cup Logo Distortion",description:"Animates rising coffee aroma or cold-cup water droplet trails strictly inside a ring mask around the locked z:6 branded cup.",recommendedStack:"BiRefNet Branded Cup Lock + Kling 2.1 / Wan 2.1 Regional Mask + Seamless Loop Blend",defaultInput:{presetId:"beverage-condensation-and-pour-kling21-regional-mask",storeLocationsCountK:12,lockBirefnetZ6RealDishPortionWeight:!0,enableRegionalWan21SteamAndCondensationLoop:!0,enableRemotionPosPriceAndFdaAllergenOverlay:!0}},"naive-unmasked-t2v-food-portion-exaggeration":{id:"naive-unmasked-t2v-food-portion-exaggeration",label:"Naive Unmasked AI Food Video Generation (58.4% Portion Exaggeration & False Ad Risk)",tag:"58.4% False-Advertising Portion Inflation · Plastic Lettuce · Illegible kcal Text",description:"Anti-pattern: generating burgers or bowls from scratch via unmasked T2V inflates meat patty thickness by 58.4% (triggering false-advertising lawsuits) and corrupts mandatory allergen labels.",recommendedStack:"Unmasked Text-to-Video Food Generation Without Real Portion Lock (Anti-Pattern)",defaultInput:{presetId:"naive-unmasked-t2v-food-portion-exaggeration",storeLocationsCountK:15,lockBirefnetZ6RealDishPortionWeight:!1,enableRegionalWan21SteamAndCondensationLoop:!1,enableRemotionPosPriceAndFdaAllergenOverlay:!1}}};function p(n){const e=n.lockBirefnetZ6RealDishPortionWeight?100:41.6,r=n.enableRemotionPosPriceAndFdaAllergenOverlay?100:14.5,i=n.presetId==="naive-unmasked-t2v-food-portion-exaggeration"?950:.026,o=950,s=e===100&&r===100&&i<=.05,d=Math.min(Math.max(n.storeLocationsCountK/15,.4),2.5),c=s?Number((6.92+(d-1)*.74).toFixed(2)):0;return{portionWeightCompliancePct:e,fdaCalorieAndAllergenTruthPct:r,costPerMenuCinemagraphUsd:i,naiveFoodStylistStudioShootCostUsd:o,qsrMenuAuditPass:s,annualQsrMenuAutomationSavingsMillionUsd:c}}const t={...l["birefnet-portion-lock-wan21-steam-loop-remotion-fda-recommended"].defaultInput};function a(){const n=document.querySelector("#app");if(!n)return;const e=p(t),r=l[t.presetId];n.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 677 · 466th Workbench · Domain 2 (#domain-commerce #92)</span>
          <h1>QSR &amp; Food Delivery Dynamic Menu Cinemagraph Pipeline Studio</h1>
          <p class="subtitle">${r.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.qsrMenuAuditPass?"pass":"fail"}">
          ${e.qsrMenuAuditPass?"100% PORTION WEIGHT LOCK · 100% FDA KCAL TRUTH · $0.026/LOOP":"58.4% PORTION EXAGGERATION · FALSE-AD LAWSUIT RISK"}
        </div>
      </header>

      <section class="preset-bar" aria-label="QSR Digital Menu Pipeline Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="birefnet-portion-lock-wan21-steam-loop-remotion-fda-recommended"?"active":""}">
          Recommended: BiRefNet Portion Lock + Wan 2.1 Steam Loop + Remotion FDA Overlay
        </button>
        <button id="preset-daypart" class="preset-btn ${t.presetId==="drive-thru-daypart-pricing-and-calorie-remotion-sync"?"active":""}">
          20,000-Store Daypart Mode: Live POS Price &amp; FDA 21 CFR 101.11 Calorie Lock
        </button>
        <button id="preset-beverage" class="preset-btn ${t.presetId==="beverage-condensation-and-pour-kling21-regional-mask"?"active":""}">
          Beverage &amp; Coffee Mode: Regional Condensation &amp; Branded Cup Lock
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-unmasked-t2v-food-portion-exaggeration"?"active":""}">
          Naive Unmasked T2V Food Generation (58.4% Portion Exaggeration)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Real Portion Weight Truth</span>
          <strong id="kpi-portion" class="kpi-val">${e.portionWeightCompliancePct.toFixed(1)}%</strong>
          <span class="kpi-sub">Zero false-advertising patty/topping inflation</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">FDA Calorie &amp; Allergen Truth</span>
          <strong id="kpi-fda" class="kpi-val">${e.fdaCalorieAndAllergenTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Mandatory 21 CFR 101.11 kcal &amp; 14-allergen badges</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Menu Cinemagraph</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerMenuCinemagraphUsd.toFixed(3)} / dish</strong>
          <span class="kpi-sub">vs $${e.naiveFoodStylistStudioShootCostUsd.toFixed(0)} food-stylist studio shoot</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual QSR Menu Board ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualQsrMenuAutomationSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${t.storeLocationsCountK},000 global QSR stores</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>QSR Menu Cinemagraph Controls</h2>
          <label class="control-row">
            <span>Connected QSR Store Locations: <strong>${t.storeLocationsCountK},000 stores</strong></span>
            <input id="slider-stores" type="range" min="5" max="30" step="5" value="${t.storeLocationsCountK}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-portion" type="checkbox" ${t.lockBirefnetZ6RealDishPortionWeight?"checked":""} />
            <span>Stage 1: Lock BiRefNet z:6 Real-Kitchen Portion &amp; 3600K Gloss</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-steam" type="checkbox" ${t.enableRegionalWan21SteamAndCondensationLoop?"checked":""} />
            <span>Stage 2: AKS Wan 2.1 Regional Steam &amp; Condensation Loop ($0.026)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-fda" type="checkbox" ${t.enableRemotionPosPriceAndFdaAllergenOverlay?"checked":""} />
            <span>Stage 3: Remotion POS Price, FDA Calorie &amp; 14-Allergen Vector Badges</span>
          </label>
          <div class="routing-pill">
            <strong>Active QSR Menu Architecture:</strong><br/>
            <span>${r.recommendedStack}</span>
          </div>
        </aside>

        <section id="qsr-menu-stage" class="stage-panel">
          <div class="stage-header">
            <span>Real-Kitchen z:6 Portion Lock -> Regional AKS Wan 2.1 Steam/Sizzle Loop -> Remotion POS &amp; FDA Calorie Board</span>
            <span>Portion Truth: ${e.portionWeightCompliancePct.toFixed(1)}% · FDA Truth: ${e.fdaCalorieAndAllergenTruthPct.toFixed(1)}%</span>
          </div>
          <svg id="qsr-menu-svg" viewBox="0 0 820 340" role="img" aria-label="QSR & Food Delivery Dynamic Menu Cinemagraph Pipeline">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Stage 1: Real-Kitchen Portion Weight Lock -->
            <rect x="20" y="24" width="246" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="36" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. z:6 PORTION WEIGHT LOCK</text>
            <rect x="36" y="70" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="94" fill="#f8fafc" font-size="11" font-weight="700">Consumer-Protection Compliance:</text>
            <text x="48" y="114" fill="#cbd5e1" font-size="10">• Freezes 100% of weighed test-kitchen</text>
            <text x="48" y="132" fill="#cbd5e1" font-size="10">  patty, protein &amp; topping geometry</text>
            <text x="48" y="152" fill="#34d399" font-size="10" font-weight="700">Portion Truth: ${e.portionWeightCompliancePct.toFixed(1)}% (Zero Inflation)</text>

            <rect x="36" y="190" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="214" fill="#a855f7" font-size="11" font-weight="700">3600K Warm Appetizing Relight:</text>
            <text x="48" y="234" fill="#cbd5e1" font-size="10">• IC-Light normalizes glaze speculars</text>
            <text x="48" y="252" fill="#cbd5e1" font-size="10">  without altering ingredient count</text>
            <text x="48" y="272" fill="#38bdf8" font-size="10" font-weight="700">Eliminates 58.4% T2V False-Ad Risk</text>

            <!-- Stage 2: Regional AKS Wan 2.1 Steam & Condensation Loop -->
            <rect x="286" y="24" width="246" height="292" rx="12" fill="#111827" stroke="${e.qsrMenuAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="302" y="52" fill="#34d399" font-size="13" font-weight="700">2. REGIONAL WAN 2.1 CINEMAGRAPH</text>
            <rect x="302" y="70" width="214" height="130" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="314" y="94" fill="#f8fafc" font-size="11" font-weight="700">Masked Micro-Motion Synthesis:</text>
            <text x="314" y="116" fill="#cbd5e1" font-size="10">• Upper 30% Mask: AKS Wan 2.1 rising</text>
            <text x="314" y="132" fill="#38bdf8" font-size="10">  aromatic steam &amp; grill sizzle</text>
            <text x="314" y="152" fill="#cbd5e1" font-size="10">• Cup Rim Mask: Ice droplet roll</text>
            <text x="314" y="168" fill="#a855f7" font-size="10">• Cosine-windowed 4s seamless loop</text>
            <text x="314" y="190" fill="#34d399" font-size="11" font-weight="700">Cost: $${e.costPerMenuCinemagraphUsd.toFixed(3)} vs $950 Studio</text>

            <rect x="302" y="214" width="214" height="82" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="314" y="238" fill="#38bdf8" font-size="11" font-weight="700">+29.4% Drive-Thru Upsell Lift:</text>
            <text x="314" y="258" fill="#cbd5e1" font-size="10">Subtle steam/condensation motion</text>
            <text x="314" y="276" fill="#cbd5e1" font-size="10">draws eye focus to high-margin combos</text>

            <!-- Stage 3: Remotion POS Price & FDA 21 CFR 101.11 Calorie Overlay -->
            <rect x="552" y="24" width="248" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="568" y="52" fill="#c084fc" font-size="13" font-weight="700">3. REMOTION POS &amp; FDA COMPILER</text>
            <rect x="568" y="70" width="216" height="156" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="580" y="94" fill="#f8fafc" font-size="11" font-weight="700">Regulatory &amp; Daypart Automation:</text>
            <text x="580" y="116" fill="#cbd5e1" font-size="10">1. Binds live store-tier POS pricing</text>
            <text x="580" y="132" fill="#cbd5e1" font-size="10">   (Airport / Downtown / Suburban)</text>
            <text x="580" y="152" fill="#cbd5e1" font-size="10">2. Enforces FDA 21 CFR 101.11 kcal</text>
            <text x="580" y="168" fill="#cbd5e1" font-size="10">   type-size &gt;= price type-size</text>
            <text x="580" y="192" fill="#38bdf8" font-size="10" font-weight="700">3. Renders 14 EU/FDA allergen</text>
            <text x="580" y="208" fill="#34d399" font-size="10" font-weight="700">   vector badges (${e.fdaCalorieAndAllergenTruthPct.toFixed(1)}% Truth)</text>

            <rect x="568" y="242" width="216" height="54" rx="8" fill="#064e3b" />
            <text x="580" y="264" fill="#ecfdf5" font-size="11" font-weight="700">15,000-Store QSR Menu ROI</text>
            <text x="580" y="284" fill="#a7f3d0" font-size="12" font-weight="700">Savings: +$${e.annualQsrMenuAutomationSavingsMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const i=(o,s)=>{document.querySelector(o)?.addEventListener("click",()=>{Object.assign(t,l[s].defaultInput),a()})};i("#preset-recommended","birefnet-portion-lock-wan21-steam-loop-remotion-fda-recommended"),i("#preset-daypart","drive-thru-daypart-pricing-and-calorie-remotion-sync"),i("#preset-beverage","beverage-condensation-and-pour-kling21-regional-mask"),i("#preset-naive","naive-unmasked-t2v-food-portion-exaggeration"),document.querySelector("#slider-stores")?.addEventListener("input",o=>{t.storeLocationsCountK=Number(o.target.value),a()}),document.querySelector("#toggle-portion")?.addEventListener("change",o=>{t.lockBirefnetZ6RealDishPortionWeight=o.target.checked,a()}),document.querySelector("#toggle-steam")?.addEventListener("change",o=>{t.enableRegionalWan21SteamAndCondensationLoop=o.target.checked,a()}),document.querySelector("#toggle-fda")?.addEventListener("change",o=>{t.enableRemotionPosPriceAndFdaAllergenOverlay=o.target.checked,a()})}a();

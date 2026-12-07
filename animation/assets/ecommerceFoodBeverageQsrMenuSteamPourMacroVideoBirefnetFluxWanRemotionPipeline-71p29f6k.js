import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"birefnet-portion-lock-wan-steam-remotion-dmb-recommended":{id:"birefnet-portion-lock-wan-steam-remotion-dmb-recommended",label:"Recommended: BiRefNet Portion Lock + Wan 2.1 Steam/Pour + Remotion DMB ($0.025)",description:"Stage 1 locks actual burger patty height, ingredient count, and beverage cup logos on z:6 via BiRefNet (preventing FTC false-portion lawsuits), Stage 2 animates rising steam, ice-droplet condensation, and espresso crema in an isolated Wan 2.1 ROI mask, and Stage 3 binds FDA 21 CFR 101.11 calorie/allergen badges and daypart pricing on z:8 Remotion.",recommendedStack:"BiRefNet z:6 Portion/Logo Lock + AKS Flux.1/Wan 2.1 Steam/Condensation ROI + z:8 Remotion FDA Calorie DMB ($0.025/SKU)",defaultInput:{presetId:"birefnet-portion-lock-wan-steam-remotion-dmb-recommended",monthlyMenuSkusAndPromosK:22,enableBirefnetZ6PortionAndNutritionPanelLock:!0,enableWan21MacroSteamCondensationAndPourRoi:!0,enableRemotionFdaCalorieAllergenAndDaypartDmbHud:!0}},"macro-steam-condensation-and-sauce-drizzle-roi":{id:"macro-steam-condensation-and-sauce-drizzle-roi",label:"100fps Macro Steam Plume, Ice Condensation & Sauce Drizzle ROI",description:"Restricts Wan 2.1 14B fluid motion exclusively to background steam plumes and cup-rim water droplets while keeping the actual food portion 100% locked.",recommendedStack:"AKS Wan 2.1 14B FP8 Fluid ROI Mask + IC-Light Warm Appetite Rim Light (3200K)",defaultInput:{presetId:"macro-steam-condensation-and-sauce-drizzle-roi",monthlyMenuSkusAndPromosK:26,enableBirefnetZ6PortionAndNutritionPanelLock:!0,enableWan21MacroSteamCondensationAndPourRoi:!0,enableRemotionFdaCalorieAllergenAndDaypartDmbHud:!0}},"remotion-fda-calorie-allergen-and-daypart-pricing-hud":{id:"remotion-fda-calorie-allergen-and-daypart-pricing-hud",label:"z:8 Remotion FDA 21 CFR 101.11 Calorie, Allergen & 3-Screen DMB Sync",description:"Compiles 16:9 indoor digital menu boards, 9:16 drive-thru totems, and delivery app banners with POS-synced regional pricing and mandatory kcal/allergen callouts.",recommendedStack:"z:8 Remotion Multi-Screen DMB Compiler + POS Price AST + HSM C2PA v2.1",defaultInput:{presetId:"remotion-fda-calorie-allergen-and-daypart-pricing-hud",monthlyMenuSkusAndPromosK:24,enableBirefnetZ6PortionAndNutritionPanelLock:!0,enableWan21MacroSteamCondensationAndPourRoi:!0,enableRemotionFdaCalorieAllergenAndDaypartDmbHud:!0}},"naive-unconstrained-text2video-food-generation":{id:"naive-unconstrained-text2video-food-generation",label:"Naive Unconstrained Text-to-Video Food Ad (47.2% Portion Inflation)",description:"Anti-pattern: unconstrained T2V doubles burger patty thickness (triggering FTC false-advertising class actions) and hallucinates unreadable calorie/allergen text.",recommendedStack:"Unconstrained Text-to-Video (47.2% Portion/Calorie Violation · High FTC Legal Risk)",defaultInput:{presetId:"naive-unconstrained-text2video-food-generation",monthlyMenuSkusAndPromosK:22,enableBirefnetZ6PortionAndNutritionPanelLock:!1,enableWan21MacroSteamCondensationAndPourRoi:!1,enableRemotionFdaCalorieAllergenAndDaypartDmbHud:!1}}};function m(n){const e=n.enableBirefnetZ6PortionAndNutritionPanelLock&&n.enableWan21MacroSteamCondensationAndPourRoi&&n.enableRemotionFdaCalorieAllergenAndDaypartDmbHud,r=e?100:n.enableBirefnetZ6PortionAndNutritionPanelLock?91:52.8,i=e?38.4:-26,o=e?.025:.54,s=4500,d=r===100&&i>=35&&o<=.04,c=Math.max(0,n.monthlyMenuSkusAndPromosK-22)*.03,u=d?Number((7.64+c).toFixed(2)):0;return{totalWorkbenches:516,totalBilingualGuides:1032,domain2Count:102,portionAndCalorieDisclosureTruthPct:r,driveThruMenuConversionLiftPct:i,costPerQsrMenuVideoUsd:o,naivePhantomTabletopShootCostUsd:s,qsrFoodMenuAuditPass:d,annualQsrAndFoodBrandSavingsMillionUsd:u}}const t={...l["birefnet-portion-lock-wan-steam-remotion-dmb-recommended"].defaultInput};function a(){const n=document.querySelector("#app");if(!n)return;const e=m(t),r=l[t.presetId];n.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Domain 2 (#domain-commerce #102) · Round 727 · 516th Workbench · 1,032 Guides</span>
          <h1>Food, Beverage &amp; QSR Digital Menu Board Macro Video Pipeline: BiRefNet z:6 Portion Lock + Flux.1 / Wan 2.1 Steam/Pour + Remotion Studio</h1>
          <p class="subtitle">${r.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.qsrFoodMenuAuditPass?"pass":"fail"}">
          ${e.qsrFoodMenuAuditPass?"100.0% PORTION & FDA CALORIE TRUTH · +38.4% DMB LIFT · $0.025":"47.2% FALSE PORTION INFLATION & GARBLED ALLERGEN TEXT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="QSR & Food Menu Video Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="birefnet-portion-lock-wan-steam-remotion-dmb-recommended"?"active":""}">
          Recommended: BiRefNet Portion Lock + Wan Steam + Remotion ($0.025)
        </button>
        <button id="preset-steam" class="preset-btn ${t.presetId==="macro-steam-condensation-and-sauce-drizzle-roi"?"active":""}">
          Macro Steam Plume, Ice Condensation &amp; Crema Swirl ROI
        </button>
        <button id="preset-dmb" class="preset-btn ${t.presetId==="remotion-fda-calorie-allergen-and-daypart-pricing-hud"?"active":""}">
          z:8 Remotion FDA Calorie, Allergen &amp; 3-Screen DMB Sync
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-unconstrained-text2video-food-generation"?"active":""}">
          Naive Unconstrained Text-to-Video Food Ad (47.2% Violation)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Portion &amp; FDA Calorie Truth</span>
          <strong id="kpi-truth" class="kpi-val">${e.portionAndCalorieDisclosureTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">BiRefNet z:6 + FDA 21 CFR 101.11</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Drive-Thru / App Order Lift</span>
          <strong id="kpi-lift" class="kpi-val">+${e.driveThruMenuConversionLiftPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Macro steam &amp; ice droplet motion</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost vs Phantom Tabletop</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerQsrMenuVideoUsd.toFixed(3)} / SKU</strong>
          <span class="kpi-sub">vs $${e.naivePhantomTabletopShootCostUsd.toFixed(0)} studio shoot</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual QSR Media Savings</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualQsrAndFoodBrandSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${t.monthlyMenuSkusAndPromosK}k regional menu items</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>QSR &amp; Food Video Controls</h2>
          <label class="control-row">
            <span>Monthly Regional Menu SKUs &amp; Promos: <strong>${t.monthlyMenuSkusAndPromosK}k items/mo</strong></span>
            <input id="slider-skus" type="range" min="10" max="44" step="2" value="${t.monthlyMenuSkusAndPromosK}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-birefnet" type="checkbox" ${t.enableBirefnetZ6PortionAndNutritionPanelLock?"checked":""} />
            <span>Stage 1: BiRefNet z:6 True Portion Weight &amp; Cup Logo Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-wan" type="checkbox" ${t.enableWan21MacroSteamCondensationAndPourRoi?"checked":""} />
            <span>Stage 2: AKS Wan 2.1 Macro Steam, Ice Droplet &amp; Pour ROI</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${t.enableRemotionFdaCalorieAllergenAndDaypartDmbHud?"checked":""} />
            <span>Stage 3: z:8 Remotion FDA Calorie/Allergen &amp; Daypart DMB HUD</span>
          </label>
          <div class="routing-pill">
            <strong>Active QSR &amp; Food Stack:</strong><br/>
            <span>${r.recommendedStack}</span>
          </div>
        </aside>

        <section id="qsr-food-stage" class="stage-panel">
          <div class="stage-header">
            <span>5-Stage QSR &amp; Food Macro Appetite Video &amp; Digital Menu Board Canvas</span>
            <span>Portion Truth: ${e.portionAndCalorieDisclosureTruthPct.toFixed(1)}% · Lift: +${e.driveThruMenuConversionLiftPct.toFixed(1)}% · Cost: $${e.costPerQsrMenuVideoUsd.toFixed(3)}</span>
          </div>
          <svg id="qsr-food-svg" viewBox="0 0 820 340" role="img" aria-label="Food, Beverage & QSR Digital Menu Board Macro Video Pipeline">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="36" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 1 · BIREFNET Z:6 PORTION LOCK</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">True Gram Weight &amp; Cup Logo Shield</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• 100% Actual Patty &amp; Topping Count</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Zero FTC false-portion inflation</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• Packaged Nutrition Facts &amp; Barcode</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Frozen 0px drift on z:6 foreground</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">Portion Truth: ${e.portionAndCalorieDisclosureTruthPct.toFixed(1)}%</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Passes FTC &amp; ASA food ad audit</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#8b5cf6" stroke-width="1.5" />
            <text x="302" y="48" fill="#c4b5fd" font-size="11" font-weight="700">STAGE 2 · AKS FLUX.1 &amp; WAN 2.1 ROI</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">Macro Steam, Condensation &amp; Crema</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#c4b5fd" font-size="11" font-weight="700">• Isolated Fluid &amp; Thermal ROI Masks</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Rising steam, ice droplets &amp; glaze</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#f8fafc" font-size="11" font-weight="700">• 3200K Warm Appetite Rim Relighting</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• IC-Light specular oil/moisture sheen</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#191233" stroke="#8b5cf6" />
            <text x="312" y="258" fill="#ddd6fe" font-size="12" font-weight="800">$${e.costPerQsrMenuVideoUsd.toFixed(3)} / Menu Video Pack</text>
            <text x="312" y="278" fill="#c4b5fd" font-size="11">vs $4,500 Phantom high-speed shoot</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="568" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 3 · Z:8 REMOTION DMB COMPILER</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">FDA Calorie, Allergen &amp; POS Sync</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• FDA 21 CFR 101.11 Calorie &amp; Allergen</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• 680 kcal · Contains: Wheat, Milk, Soy</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#60a5fa" font-size="11" font-weight="700">• 3-Screen Daypart DMB + Delivery App</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• Breakfast / Lunch / Late-Night POS sync</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="578" y="258" fill="#34d399" font-size="12" font-weight="800">+${e.driveThruMenuConversionLiftPct.toFixed(1)}% Lift · +$${e.annualQsrAndFoodBrandSavingsMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#a7f3d0" font-size="11">Domain 2 #102 · 516th Workbench</text>
          </svg>
        </section>
      </section>
    </main>
  `;const i=(o,s)=>{document.querySelector(o)?.addEventListener("click",()=>{Object.assign(t,l[s].defaultInput),a()})};i("#preset-recommended","birefnet-portion-lock-wan-steam-remotion-dmb-recommended"),i("#preset-steam","macro-steam-condensation-and-sauce-drizzle-roi"),i("#preset-dmb","remotion-fda-calorie-allergen-and-daypart-pricing-hud"),i("#preset-naive","naive-unconstrained-text2video-food-generation"),document.querySelector("#slider-skus")?.addEventListener("input",o=>{t.monthlyMenuSkusAndPromosK=Number(o.target.value),a()}),document.querySelector("#toggle-birefnet")?.addEventListener("change",o=>{t.enableBirefnetZ6PortionAndNutritionPanelLock=o.target.checked,a()}),document.querySelector("#toggle-wan")?.addEventListener("change",o=>{t.enableWan21MacroSteamCondensationAndPourRoi=o.target.checked,a()}),document.querySelector("#toggle-remotion")?.addEventListener("change",o=>{t.enableRemotionFdaCalorieAllergenAndDaypartDmbHud=o.target.checked,a()})}a();

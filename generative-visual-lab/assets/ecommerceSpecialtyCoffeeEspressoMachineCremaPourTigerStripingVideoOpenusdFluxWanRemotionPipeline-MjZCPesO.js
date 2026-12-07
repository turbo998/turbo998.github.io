import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"openusd-e61-gauge-lock-flux-wan-crema-remotion-recommended":{id:"openusd-e61-gauge-lock-flux-wan-crema-remotion-recommended",label:"Recommended: OpenUSD E61/9-Bar Lock + Flux.1/Wan Crema + Remotion ($0.030)",description:"Stage 1 locks E61 chrome brass groupheads, 58mm bottomless portafilter filter baskets, and 9.0 Bar manometer needle/dial geometry in STEP/OpenUSD (100.0% hardware truth); Stage 2 synthesizes viscous hazelnut tiger-striped espresso crema coalescence and velvety latte-art microfoam in AKS Flux.1 + Wan 2.1 ($0.030/SKU vs $2,400 tabletop shoot); Stage 3 overlays 93.0°C PID dual-boiler telemetry in z:8 Remotion.",recommendedStack:"STEP/OpenUSD E61 & 9-Bar Gauge Lock (100%) + AKS Flux.1/Wan 2.1 Crema Macro + z:8 Remotion PID HUD (+43.6% Lift · $0.030/SKU)",defaultInput:{presetId:"openusd-e61-gauge-lock-flux-wan-crema-remotion-recommended",annualKitchenApplianceAndFinishSkusCount:2400,enableOpenUsdE61GroupheadBottomlessBasketAnd9BarGaugeLock:!0,enableFluxWanHazelnutTigerStripedCremaAndSteamMicrofoamPass:!0,enableRemotionPid93CelsiusExtractionCurveAndScaGoldCupHud:!0}},"e61-chrome-grouphead-bottomless-portafilter-and-9bar-gauge-lock":{id:"e61-chrome-grouphead-bottomless-portafilter-and-9bar-gauge-lock",label:"Stage 1: E61 Mirror-Chrome Grouphead, 58mm Portafilter & 9.0 Bar Gauge Lock",description:"Prevents mirror-polished 304 stainless panels from warping while locking the rotary-pump manometer needle at 9.0 Bar and Walnut wood paddle handles.",recommendedStack:"STEP/OpenUSD E61 Grouphead & Manometer Lock + BiRefNet Alpha Holdout",defaultInput:{presetId:"e61-chrome-grouphead-bottomless-portafilter-and-9bar-gauge-lock",annualKitchenApplianceAndFinishSkusCount:3e3,enableOpenUsdE61GroupheadBottomlessBasketAnd9BarGaugeLock:!0,enableFluxWanHazelnutTigerStripedCremaAndSteamMicrofoamPass:!0,enableRemotionPid93CelsiusExtractionCurveAndScaGoldCupHud:!0}},"wan21-hazelnut-tiger-striped-crema-and-microfoam-rosetta-pour":{id:"wan21-hazelnut-tiger-striped-crema-and-microfoam-rosetta-pour",label:"Stage 2 & 3: Wan 2.1 Tiger-Striped Crema Macro + Remotion 93.0°C PID Curve",description:"Synthesizes syrupy rat-tail espresso extraction streams merging at the basket center alongside crisp vector 93.0°C PID stability and 1:2 brew-ratio callouts.",recommendedStack:"AKS Wan 2.1 Crema Coalescence Pass + z:8 Remotion 93.0°C PID & Brew-Ratio HUD",defaultInput:{presetId:"wan21-hazelnut-tiger-striped-crema-and-microfoam-rosetta-pour",annualKitchenApplianceAndFinishSkusCount:2700,enableOpenUsdE61GroupheadBottomlessBasketAnd9BarGaugeLock:!0,enableFluxWanHazelnutTigerStripedCremaAndSteamMicrofoamPass:!0,enableRemotionPid93CelsiusExtractionCurveAndScaGoldCupHud:!0}},"naive-t2v-melted-portafilter-spouts-and-spinning-9bar-needle":{id:"naive-t2v-melted-portafilter-spouts-and-spinning-9bar-needle",label:"Naive End-to-End T2V (69.2% Melted Portafilter & Spinning Gauge Needle)",description:"Anti-pattern: unconstrained video diffusion melts the 58mm portafilter lugs, spins the 9-Bar pressure gauge backwards, and costs $2,400/SKU for food-stylist shoots.",recommendedStack:"Unconstrained T2V (30.8% Gauge/Grouphead Truth) or Tabletop Shoot ($2,400/SKU)",defaultInput:{presetId:"naive-t2v-melted-portafilter-spouts-and-spinning-9bar-needle",annualKitchenApplianceAndFinishSkusCount:2400,enableOpenUsdE61GroupheadBottomlessBasketAnd9BarGaugeLock:!1,enableFluxWanHazelnutTigerStripedCremaAndSteamMicrofoamPass:!1,enableRemotionPid93CelsiusExtractionCurveAndScaGoldCupHud:!1}}};function p(n){const t=n.enableOpenUsdE61GroupheadBottomlessBasketAnd9BarGaugeLock?100:30.8,r=n.enableFluxWanHazelnutTigerStripedCremaAndSteamMicrofoamPass&&n.enableRemotionPid93CelsiusExtractionCurveAndScaGoldCupHud?43.6:5.2,i=n.enableOpenUsdE61GroupheadBottomlessBasketAnd9BarGaugeLock&&n.enableFluxWanHazelnutTigerStripedCremaAndSteamMicrofoamPass?.03:2400,a=2400,s=t===100&&r>=40&&i<=.05,d=Math.max(0,n.annualKitchenApplianceAndFinishSkusCount-2400)*6e-4,c=s?Number((7.95+d).toFixed(2)):0;return{e61GroupheadAnd9BarPressureGaugeTruthPct:t,kitchenAppliancePdpConversionLiftPct:r,costPerEspressoMachineSkuVideoUsd:i,naiveHighSpeedTabletopCoffeeShootCostUsd:a,espressoMachinePipelineAuditPass:s,annualApplianceBrandEcommerceSavingsMillionUsd:c}}const e={...l["openusd-e61-gauge-lock-flux-wan-crema-remotion-recommended"].defaultInput};function o(){const n=document.querySelector("#app");if(!n)return;const t=p(e),r=l[e.presetId];n.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 772 · 561st Workbench · Domain 2 (#domain-commerce #111)</span>
          <h1>Specialty Coffee &amp; Espresso Machine E61 Portafilter, 9-Bar Gauge &amp; Tiger-Striped Crema Video Pipeline: OpenUSD + Flux.1 / Wan 2.1 + Remotion Studio</h1>
          <p class="subtitle">${r.description}</p>
        </div>
        <div id="audit-badge" class="badge ${t.espressoMachinePipelineAuditPass?"pass":"fail"}">
          ${t.espressoMachinePipelineAuditPass?"100.0% E61 GROUPHEAD & 9-BAR GAUGE LOCK · +43.6% PDP LIFT · $0.030/SKU":"69.2% MELTED PORTAFILTER & GAUGE DRIFT · $2,400 SHOOT HALT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Specialty Espresso Machine Video Pipeline Presets">
        <button id="preset-recommended" class="preset-btn ${e.presetId==="openusd-e61-gauge-lock-flux-wan-crema-remotion-recommended"?"active":""}">
          Recommended: OpenUSD E61/9-Bar + Flux.1/Wan Crema + Remotion ($0.030)
        </button>
        <button id="preset-e61" class="preset-btn ${e.presetId==="e61-chrome-grouphead-bottomless-portafilter-and-9bar-gauge-lock"?"active":""}">
          Stage 1: E61 Mirror-Chrome Grouphead &amp; 9.0 Bar Manometer OpenUSD Lock
        </button>
        <button id="preset-crema" class="preset-btn ${e.presetId==="wan21-hazelnut-tiger-striped-crema-and-microfoam-rosetta-pour"?"active":""}">
          Stage 2 &amp; 3: Wan 2.1 Tiger-Striped Crema + Remotion 93.0°C PID HUD
        </button>
        <button id="preset-naive" class="preset-btn ${e.presetId==="naive-t2v-melted-portafilter-spouts-and-spinning-9bar-needle"?"active":""}">
          Naive T2V (69.2% Melted Portafilter &amp; Spinning 9-Bar Needle)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">E61 &amp; 9-Bar Gauge Truth</span>
          <strong id="kpi-truth" class="kpi-val">${t.e61GroupheadAnd9BarPressureGaugeTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Zero portafilter or manometer dial drift</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Appliance PDP Lift</span>
          <strong id="kpi-lift" class="kpi-val">+${t.kitchenAppliancePdpConversionLiftPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Tiger-striped crema + 93.0°C PID HUD</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Finish Video</span>
          <strong id="kpi-cost" class="kpi-val">$${t.costPerEspressoMachineSkuVideoUsd.toFixed(3)}</strong>
          <span class="kpi-sub">vs $${t.naiveHighSpeedTabletopCoffeeShootCostUsd.toLocaleString()} tabletop shoot</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Appliance ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${t.annualApplianceBrandEcommerceSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${e.annualKitchenApplianceAndFinishSkusCount} machine &amp; grinder SKUs</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Espresso Machine Video Controls</h2>
          <label class="control-row">
            <span>Annual Machine, Wood-Trim &amp; Grinder SKUs: <strong>${e.annualKitchenApplianceAndFinishSkusCount}</strong></span>
            <input id="slider-skus" type="range" min="1200" max="4200" step="300" value="${e.annualKitchenApplianceAndFinishSkusCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-e61" type="checkbox" ${e.enableOpenUsdE61GroupheadBottomlessBasketAnd9BarGaugeLock?"checked":""} />
            <span>Stage 1: STEP/OpenUSD E61 Chrome Grouphead &amp; 9.0 Bar Gauge Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-wan" type="checkbox" ${e.enableFluxWanHazelnutTigerStripedCremaAndSteamMicrofoamPass?"checked":""} />
            <span>Stage 2: AKS Flux.1 + Wan 2.1 Tiger-Striped Crema &amp; Microfoam</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${e.enableRemotionPid93CelsiusExtractionCurveAndScaGoldCupHud?"checked":""} />
            <span>Stage 3: z:8 Remotion 93.0°C PID Dual-Boiler &amp; 1:2 Ratio HUD</span>
          </label>
          <div class="routing-pill">
            <strong>Active Specialty Coffee Stack:</strong><br/>
            <span>${r.recommendedStack}</span>
          </div>
        </aside>

        <section id="espresso-machine-stage" class="stage-panel">
          <div class="stage-header">
            <span>561st Workbench: Specialty Espresso Machine E61 Portafilter &amp; Tiger-Striped Crema Compositor</span>
            <span>E61/Gauge Truth: ${t.e61GroupheadAnd9BarPressureGaugeTruthPct.toFixed(1)}% · PDP Lift: +${t.kitchenAppliancePdpConversionLiftPct.toFixed(1)}% · $${t.costPerEspressoMachineSkuVideoUsd.toFixed(3)}/SKU</span>
          </div>
          <svg id="espresso-machine-svg" viewBox="0 0 820 340" role="img" aria-label="Specialty Coffee and Espresso Machine E61 Portafilter 9-Bar Gauge and Tiger-Striped Crema Video Pipeline Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · STEP / OPENUSD E61 LOCK</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">58mm Bottomless Basket &amp; 9-Bar Dial</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• Mirror-Chrome E61 Grouphead Lock</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Walnut flow-control paddle kinematics</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• 9.0 Bar Pump Manometer Needle</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Pre-infusion 3 Bar -&gt; 9 Bar ramp</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${t.e61GroupheadAnd9BarPressureGaugeTruthPct.toFixed(1)}% E61 &amp; Manometer Truth</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Zero melted portafilter lugs or dials</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#d97706" stroke-width="1.5" />
            <text x="302" y="48" fill="#fbbf24" font-size="11" font-weight="700">STAGE 2 · AKS FLUX.1 + WAN 2.1 CREMA</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">Hazelnut Tiger-Striping &amp; Microfoam</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#fbbf24" font-size="11" font-weight="700">• Rat-Tail Espresso Coalescence</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Mahogany-hazelnut tiger striping</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• 2.0 Bar Dry-Steam Microfoam Swirl</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Warm walnut &amp; travertine café bar</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#2e1d09" stroke="#d97706" />
            <text x="312" y="258" fill="#fde68a" font-size="12" font-weight="800">$${t.costPerEspressoMachineSkuVideoUsd.toFixed(3)} / SKU vs $2,400 Shoot</text>
            <text x="312" y="278" fill="#fcd34d" font-size="11">+${t.kitchenAppliancePdpConversionLiftPct.toFixed(1)}% Appliance PDP Lift</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#ec4899" stroke-width="1.5" />
            <text x="568" y="48" fill="#f472b6" font-size="11" font-weight="700">STAGE 3 · Z:8 REMOTION PID TELEMETRY</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">93.0°C Dual-Boiler &amp; 18g-&gt;36g HUD</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• +/-0.1°C PID Thermal Curve</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• 18.0g dose -&gt; 36.0g yield in 27s</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f472b6" font-size="11" font-weight="700">• Rotary Pump 42 dBA Quiet Badge</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• 28-locale voltage/plug &amp; C2PA v2.1</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2d122b" stroke="#ec4899" />
            <text x="578" y="258" fill="#fbcfe8" font-size="12" font-weight="800">+$${t.annualApplianceBrandEcommerceSavingsMillionUsd.toFixed(2)}M / Yr Verified ROI</text>
            <text x="578" y="278" fill="#f9a8d4" font-size="11">Across ${e.annualKitchenApplianceAndFinishSkusCount} kitchen appliance SKUs</text>
          </svg>
        </section>
      </section>
    </main>
  `;const i=(a,s)=>{document.querySelector(a)?.addEventListener("click",()=>{Object.assign(e,l[s].defaultInput),o()})};i("#preset-recommended","openusd-e61-gauge-lock-flux-wan-crema-remotion-recommended"),i("#preset-e61","e61-chrome-grouphead-bottomless-portafilter-and-9bar-gauge-lock"),i("#preset-crema","wan21-hazelnut-tiger-striped-crema-and-microfoam-rosetta-pour"),i("#preset-naive","naive-t2v-melted-portafilter-spouts-and-spinning-9bar-needle"),document.querySelector("#slider-skus")?.addEventListener("input",a=>{e.annualKitchenApplianceAndFinishSkusCount=Number(a.target.value),o()}),document.querySelector("#toggle-e61")?.addEventListener("change",a=>{e.enableOpenUsdE61GroupheadBottomlessBasketAnd9BarGaugeLock=a.target.checked,o()}),document.querySelector("#toggle-wan")?.addEventListener("change",a=>{e.enableFluxWanHazelnutTigerStripedCremaAndSteamMicrofoamPass=a.target.checked,o()}),document.querySelector("#toggle-remotion")?.addEventListener("change",a=>{e.enableRemotionPid93CelsiusExtractionCurveAndScaGoldCupHud=a.target.checked,o()})}o();

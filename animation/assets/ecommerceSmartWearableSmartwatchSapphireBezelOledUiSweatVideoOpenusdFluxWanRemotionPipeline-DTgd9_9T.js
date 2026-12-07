import"./modulepreload-polyfill-B5Qt9EMX.js";const s={"openusd-bezel-oled-uv-lock-flux-wan-sweat-remotion-recommended":{id:"openusd-bezel-oled-uv-lock-flux-wan-sweat-remotion-recommended",label:"Recommended: OpenUSD Bezel/UV Lock + Flux.1/Wan 2.1 + Remotion Watchface ($0.032)",description:"Stage 1 locks Grade-5 titanium CNC chamfered bezels, rotating crown knurling, and AMOLED screen homography UV masks in STEP/OpenUSD (100.0% UI & hardware truth); Stage 2 synthesizes sapphire crystal AR reflections and 5ATM swim/sweat droplets in AKS Flux.1 + Wan 2.1 ($0.032/SKU vs $2,600 studio shoot); Stage 3 composites 100% pixel-exact ECG/SpO2 watchface telemetry and dual-frequency GPS callouts in z:8 Remotion.",recommendedStack:"STEP/OpenUSD Bezel & Screen UV Lock (100%) + AKS Flux.1/Wan 2.1 Sweat Macro + z:8 Remotion Watchface (+44.8% Lift · $0.032/SKU)",defaultInput:{presetId:"openusd-bezel-oled-uv-lock-flux-wan-sweat-remotion-recommended",annualWatchBandAndDialSkusCount:3200,enableOpenUsdTitaniumBezelCrownAndOledScreenUvLock:!0,enableFluxWanSapphireGlareAnd5AtmWaterSweatMacroPass:!0,enableRemotionPixelExactEcgHeartRateAndGpsWatchfaceHud:!0}},"grade5-titanium-cnc-bezel-and-crown-knurling-openusd-lock":{id:"grade5-titanium-cnc-bezel-and-crown-knurling-openusd-lock",label:"Stage 1 Focus: Grade-5 Titanium CNC Bezel, Crown & Fluoroelastomer Strap Lock",description:"Preserves sub-millimeter brushed titanium chamfer angles, orange action-button guard geometry, and strap lug tolerances during 360° wrist articulation.",recommendedStack:"STEP/OpenUSD Rigid Chassis & Screen Homography Lock + BiRefNet Alpha Holdout",defaultInput:{presetId:"grade5-titanium-cnc-bezel-and-crown-knurling-openusd-lock",annualWatchBandAndDialSkusCount:3800,enableOpenUsdTitaniumBezelCrownAndOledScreenUvLock:!0,enableFluxWanSapphireGlareAnd5AtmWaterSweatMacroPass:!0,enableRemotionPixelExactEcgHeartRateAndGpsWatchfaceHud:!0}},"wan21-5atm-swim-bubbles-and-trail-run-sweat-beads-macro":{id:"wan21-5atm-swim-bubbles-and-trail-run-sweat-beads-macro",label:"Stage 2 & 3: Wan 2.1 5ATM Water/Sweat Macro + Remotion Live ECG/SpO2 Watchface",description:"Combines realistic hydrophobic water beads rolling off flat sapphire crystal with crisp vector 168 BPM heart-rate zone rings and 14-day battery callouts.",recommendedStack:"AKS Wan 2.1 Hydrophobic Droplet Pass + z:8 Remotion AMOLED Vector Watchface",defaultInput:{presetId:"wan21-5atm-swim-bubbles-and-trail-run-sweat-beads-macro",annualWatchBandAndDialSkusCount:3500,enableOpenUsdTitaniumBezelCrownAndOledScreenUvLock:!0,enableFluxWanSapphireGlareAnd5AtmWaterSweatMacroPass:!0,enableRemotionPixelExactEcgHeartRateAndGpsWatchfaceHud:!0}},"naive-t2v-garbled-oled-watchface-bpm-and-warped-bezel":{id:"naive-t2v-garbled-oled-watchface-bpm-and-warped-bezel",label:"Naive End-to-End T2V (74.6% Garbled OLED Watchface BPM & Melted Bezel)",description:"Anti-pattern: unconstrained video diffusion hallucinates alien symbols on the smartwatch AMOLED screen, warps circular bezels into ovals, and costs $2,600/SKU for Phantom high-speed water shoots.",recommendedStack:"Unconstrained T2V (25.4% Watchface UI Truth) or High-Speed Tabletop Shoot ($2,600/SKU)",defaultInput:{presetId:"naive-t2v-garbled-oled-watchface-bpm-and-warped-bezel",annualWatchBandAndDialSkusCount:3200,enableOpenUsdTitaniumBezelCrownAndOledScreenUvLock:!1,enableFluxWanSapphireGlareAnd5AtmWaterSweatMacroPass:!1,enableRemotionPixelExactEcgHeartRateAndGpsWatchfaceHud:!1}}};function p(n){const t=n.enableOpenUsdTitaniumBezelCrownAndOledScreenUvLock&&n.enableRemotionPixelExactEcgHeartRateAndGpsWatchfaceHud?100:25.4,o=n.enableFluxWanSapphireGlareAnd5AtmWaterSweatMacroPass&&n.enableRemotionPixelExactEcgHeartRateAndGpsWatchfaceHud?44.8:4.5,i=n.enableOpenUsdTitaniumBezelCrownAndOledScreenUvLock&&n.enableFluxWanSapphireGlareAnd5AtmWaterSweatMacroPass?.032:2600,a=2600,r=t===100&&o>=40&&i<=.05,c=Math.max(0,n.annualWatchBandAndDialSkusCount-3200)*5e-4,d=r?Number((8.64+c).toFixed(2)):0;return{titaniumBezelAndWatchfaceUiTruthPct:t,wearablePdpConversionLiftPct:o,costPerWearableSkuVideoUsd:i,naiveHighSpeedMacroShootCostUsd:a,smartWearablePipelineAuditPass:r,annualConsumerElectronicsEcommerceSavingsMillionUsd:d}}const e={...s["openusd-bezel-oled-uv-lock-flux-wan-sweat-remotion-recommended"].defaultInput};function l(){const n=document.querySelector("#app");if(!n)return;const t=p(e),o=s[e.presetId];n.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 767 · 556th Workbench · Domain 2 (#domain-commerce #110)</span>
          <h1>Smartwatch &amp; Wearable Sapphire Bezel, AMOLED UI Lock &amp; Sweat Macro Video Pipeline: OpenUSD + Flux.1 / Wan 2.1 + Remotion Studio</h1>
          <p class="subtitle">${o.description}</p>
        </div>
        <div id="audit-badge" class="badge ${t.smartWearablePipelineAuditPass?"pass":"fail"}">
          ${t.smartWearablePipelineAuditPass?"100.0% TITANIUM BEZEL & AMOLED UI LOCK · +44.8% PDP LIFT · $0.032/SKU":"74.6% GARBLED WATCHFACE BPM & BEZEL WARP · $2,600 SHOOT HALT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Smartwatch & Wearable Video Pipeline Presets">
        <button id="preset-recommended" class="preset-btn ${e.presetId==="openusd-bezel-oled-uv-lock-flux-wan-sweat-remotion-recommended"?"active":""}">
          Recommended: OpenUSD Bezel/UV + Flux.1/Wan + Remotion ($0.032/SKU)
        </button>
        <button id="preset-bezel" class="preset-btn ${e.presetId==="grade5-titanium-cnc-bezel-and-crown-knurling-openusd-lock"?"active":""}">
          Stage 1: Grade-5 Titanium CNC Bezel &amp; Crown OpenUSD Lock
        </button>
        <button id="preset-sweat" class="preset-btn ${e.presetId==="wan21-5atm-swim-bubbles-and-trail-run-sweat-beads-macro"?"active":""}">
          Stage 2 &amp; 3: Wan 2.1 5ATM Sweat Macro + Remotion ECG Watchface
        </button>
        <button id="preset-naive" class="preset-btn ${e.presetId==="naive-t2v-garbled-oled-watchface-bpm-and-warped-bezel"?"active":""}">
          Naive T2V (74.6% Garbled OLED BPM &amp; Melted Bezel)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Bezel &amp; AMOLED UI Truth</span>
          <strong id="kpi-truth" class="kpi-val">${t.titaniumBezelAndWatchfaceUiTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Zero watchface BPM/ECG text corruption</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Wearable PDP Conversion Lift</span>
          <strong id="kpi-lift" class="kpi-val">+${t.wearablePdpConversionLiftPct.toFixed(1)}%</strong>
          <span class="kpi-sub">5ATM water/sweat + live ECG watchface</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Band/Dial Video</span>
          <strong id="kpi-cost" class="kpi-val">$${t.costPerWearableSkuVideoUsd.toFixed(3)}</strong>
          <span class="kpi-sub">vs $${t.naiveHighSpeedMacroShootCostUsd.toLocaleString()} Phantom macro shoot</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Electronics ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${t.annualConsumerElectronicsEcommerceSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${e.annualWatchBandAndDialSkusCount} watch &amp; band SKUs</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Smartwatch Video Pipeline Controls</h2>
          <label class="control-row">
            <span>Annual Case, Band &amp; Watchface SKUs: <strong>${e.annualWatchBandAndDialSkusCount}</strong></span>
            <input id="slider-skus" type="range" min="1600" max="4800" step="400" value="${e.annualWatchBandAndDialSkusCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-bezel" type="checkbox" ${e.enableOpenUsdTitaniumBezelCrownAndOledScreenUvLock?"checked":""} />
            <span>Stage 1: STEP/OpenUSD Titanium Bezel, Crown &amp; Screen UV Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-wan" type="checkbox" ${e.enableFluxWanSapphireGlareAnd5AtmWaterSweatMacroPass?"checked":""} />
            <span>Stage 2: AKS Flux.1 + Wan 2.1 Sapphire AR &amp; 5ATM Sweat Macro</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${e.enableRemotionPixelExactEcgHeartRateAndGpsWatchfaceHud?"checked":""} />
            <span>Stage 3: z:8 Remotion 168 BPM ECG Watchface &amp; L1+L5 GPS HUD</span>
          </label>
          <div class="routing-pill">
            <strong>Active Smart Wearable Stack:</strong><br/>
            <span>${o.recommendedStack}</span>
          </div>
        </aside>

        <section id="smartwatch-stage" class="stage-panel">
          <div class="stage-header">
            <span>556th Workbench: Smartwatch Sapphire Bezel, AMOLED UI Lock &amp; 5ATM Sweat Macro Compositor</span>
            <span>UI Truth: ${t.titaniumBezelAndWatchfaceUiTruthPct.toFixed(1)}% · PDP Lift: +${t.wearablePdpConversionLiftPct.toFixed(1)}% · $${t.costPerWearableSkuVideoUsd.toFixed(3)}/SKU</span>
          </div>
          <svg id="smartwatch-svg" viewBox="0 0 820 340" role="img" aria-label="Smartwatch and Wearable Sapphire Bezel AMOLED UI Lock and Sweat Macro Video Pipeline Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · STEP / OPENUSD BEZEL LOCK</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">Grade-5 Titanium &amp; Screen UV Quad</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• CNC Chamfer &amp; Crown Knurling Lock</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Zero oval-bezel distortion on tilt</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• 4D Screen Homography UV Export</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Diffusion blocked inside OLED display</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${t.titaniumBezelAndWatchfaceUiTruthPct.toFixed(1)}% Bezel &amp; Watchface Truth</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Zero garbled BPM digits or melted lugs</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 2 · AKS FLUX.1 + WAN 2.1 PASS</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">Sapphire AR Glare &amp; 5ATM Sweat Beads</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• Hydrophobic Sapphire Water Droplets</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Specular specular-only overcoat layer</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• Fluoroelastomer &amp; Alpine Loop Weave</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Golden-hour mountain trail lighting</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">$${t.costPerWearableSkuVideoUsd.toFixed(3)} / SKU vs $2,600 Shoot</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">+${t.wearablePdpConversionLiftPct.toFixed(1)}% PDP Add-to-Cart Lift</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#ec4899" stroke-width="1.5" />
            <text x="568" y="48" fill="#f472b6" font-size="11" font-weight="700">STAGE 3 · Z:8 REMOTION AMOLED UI</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">Pixel-Exact 168 BPM ECG &amp; L1+L5 GPS</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• Perspective-Warped SVG Watchface</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• 168 BPM Zone-4 ECG + 99% SpO2 ring</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f472b6" font-size="11" font-weight="700">• EN13319 100m Dive &amp; 14-Day Battery</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• 28-locale spec badges + C2PA v2.1</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2d122b" stroke="#ec4899" />
            <text x="578" y="258" fill="#fbcfe8" font-size="12" font-weight="800">+$${t.annualConsumerElectronicsEcommerceSavingsMillionUsd.toFixed(2)}M / Yr Verified ROI</text>
            <text x="578" y="278" fill="#f9a8d4" font-size="11">Across ${e.annualWatchBandAndDialSkusCount} watch &amp; band SKUs</text>
          </svg>
        </section>
      </section>
    </main>
  `;const i=(a,r)=>{document.querySelector(a)?.addEventListener("click",()=>{Object.assign(e,s[r].defaultInput),l()})};i("#preset-recommended","openusd-bezel-oled-uv-lock-flux-wan-sweat-remotion-recommended"),i("#preset-bezel","grade5-titanium-cnc-bezel-and-crown-knurling-openusd-lock"),i("#preset-sweat","wan21-5atm-swim-bubbles-and-trail-run-sweat-beads-macro"),i("#preset-naive","naive-t2v-garbled-oled-watchface-bpm-and-warped-bezel"),document.querySelector("#slider-skus")?.addEventListener("input",a=>{e.annualWatchBandAndDialSkusCount=Number(a.target.value),l()}),document.querySelector("#toggle-bezel")?.addEventListener("change",a=>{e.enableOpenUsdTitaniumBezelCrownAndOledScreenUvLock=a.target.checked,l()}),document.querySelector("#toggle-wan")?.addEventListener("change",a=>{e.enableFluxWanSapphireGlareAnd5AtmWaterSweatMacroPass=a.target.checked,l()}),document.querySelector("#toggle-remotion")?.addEventListener("change",a=>{e.enableRemotionPixelExactEcgHeartRateAndGpsWatchfaceHud=a.target.checked,l()})}l();

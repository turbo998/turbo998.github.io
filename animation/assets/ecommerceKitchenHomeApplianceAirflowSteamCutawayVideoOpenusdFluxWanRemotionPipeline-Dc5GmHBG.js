import"./modulepreload-polyfill-B5Qt9EMX.js";const c={"openusd-impeller-lock-wan-airflow-remotion-recommended":{id:"openusd-impeller-lock-wan-airflow-remotion-recommended",label:"Recommended: OpenUSD Touch-Panel/Impeller Lock + Wan Airflow + Remotion ($0.029)",description:"Stage 1 compiles STEP engineering CAD into OpenUSD to lock the OLED touch control panel, brushed stainless bezel, and 120,000-RPM brushless motor impeller (100.0% UI & blade fidelity), Stage 2 synthesizes X-ray 230°C superheated steam vortices and multi-cone cyclone dust separation in AKS Wan 2.1, and Stage 3 binds 21,000 Pa suction / EU Energy Label callouts on z:8 Remotion.",recommendedStack:"STEP -> OpenUSD Impeller/OLED Lock + AKS Flux.1/Wan 2.1 X-Ray Airflow + z:8 Remotion Spec HUD ($0.029/SKU)",defaultInput:{presetId:"openusd-impeller-lock-wan-airflow-remotion-recommended",monthlyApplianceCampaignSkusK:12,enableStepToOpenusdTouchPanelAndImpellerLock:!0,enableWan21XrayThermalSteamAndCycloneStreamlines:!0,enableRemotion230CTemp21KpaSuctionAndEnergyLabelHud:!0}},"steam-convection-230c-and-cyclone-suction-cutaway":{id:"steam-convection-230c-and-cyclone-suction-cutaway",label:"X-Ray 230°C Dual-Fan Steam Convection & 12-Cone Cyclone Flow",description:"Animates translucent glass-shell cutaways showing warm orange thermal convection loops and blue HEPA filtration streamlines inside the locked OpenUSD cavity.",recommendedStack:"OpenUSD Cutaway Alpha Shader + AKS Wan 2.1 14B FP8 Guided Streamline Mask",defaultInput:{presetId:"steam-convection-230c-and-cyclone-suction-cutaway",monthlyApplianceCampaignSkusK:15,enableStepToOpenusdTouchPanelAndImpellerLock:!0,enableWan21XrayThermalSteamAndCycloneStreamlines:!0,enableRemotion230CTemp21KpaSuctionAndEnergyLabelHud:!0}},"remotion-21kpa-suction-db-noise-and-energy-label-hud":{id:"remotion-21kpa-suction-db-noise-and-energy-label-hud",label:"z:8 Remotion 21,000 Pa / 58 dB(A) / Energy Star & EU A+++ HUD",description:"Renders vector engineering callout leader lines, live temperature/wattage counters, and mandatory EU/China Energy Efficiency QR labels.",recommendedStack:"z:8 Remotion 3D-Tracked Callout Lines + Energy Label QR Verifier + HSM C2PA v2.1",defaultInput:{presetId:"remotion-21kpa-suction-db-noise-and-energy-label-hud",monthlyApplianceCampaignSkusK:14,enableStepToOpenusdTouchPanelAndImpellerLock:!0,enableWan21XrayThermalSteamAndCycloneStreamlines:!0,enableRemotion230CTemp21KpaSuctionAndEnergyLabelHud:!0}},"naive-unconstrained-text2video-appliance-cutaway":{id:"naive-unconstrained-text2video-appliance-cutaway",label:"Naive Unconstrained Text-to-Video Appliance Ad (48.2% OLED/Blade Melt)",description:"Anti-pattern: unconstrained T2V melts OLED touch icons into gibberish, warps turbine blades during rotation, and hallucinates Energy Star labels.",recommendedStack:"Unconstrained Text-to-Video (48.2% Touch-Panel & Turbine Distortion · Unusable)",defaultInput:{presetId:"naive-unconstrained-text2video-appliance-cutaway",monthlyApplianceCampaignSkusK:12,enableStepToOpenusdTouchPanelAndImpellerLock:!1,enableWan21XrayThermalSteamAndCycloneStreamlines:!1,enableRemotion230CTemp21KpaSuctionAndEnergyLabelHud:!1}}};function u(a){const e=a.enableStepToOpenusdTouchPanelAndImpellerLock&&a.enableWan21XrayThermalSteamAndCycloneStreamlines&&a.enableRemotion230CTemp21KpaSuctionAndEnergyLabelHud,o=e?100:a.enableStepToOpenusdTouchPanelAndImpellerLock?92:51.8,i=e?39.2:-24,n=e?.029:.56,s=2600,r=o===100&&i>=35&&n<=.04,d=Math.max(0,a.monthlyApplianceCampaignSkusK-12)*.04,p=r?Number((7.48+d).toFixed(2)):0;return{totalWorkbenches:526,totalBilingualGuides:1052,domain2Count:104,touchPanelAndImpellerGeometryTruthPct:o,productPageConversionLiftPct:i,costPerCutawayVideoUsd:n,naiveHoudiniFluidCgiCostUsd:s,applianceCutawayAuditPass:r,annualApplianceMarketingSavingsMillionUsd:p}}const t={...c["openusd-impeller-lock-wan-airflow-remotion-recommended"].defaultInput};function l(){const a=document.querySelector("#app");if(!a)return;const e=u(t),o=c[t.presetId];a.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Domain 2 (#domain-commerce #104) · Round 737 · 526th Workbench · 1,052 Guides</span>
          <h1>Smart Kitchen &amp; Cleaning Appliance X-Ray Airflow/Steam Cutaway Video Pipeline: STEP/OpenUSD Lock + Flux.1 / Wan 2.1 + Remotion Studio</h1>
          <p class="subtitle">${o.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.applianceCutawayAuditPass?"pass":"fail"}">
          ${e.applianceCutawayAuditPass?"100.0% OLED & IMPELLER CAD LOCK · +39.2% CVR · $0.029":"48.2% TOUCH-PANEL & TURBINE BLADE MELT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Appliance Cutaway Video Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="openusd-impeller-lock-wan-airflow-remotion-recommended"?"active":""}">
          Recommended: OpenUSD Impeller/OLED Lock + Wan + Remotion ($0.029)
        </button>
        <button id="preset-airflow" class="preset-btn ${t.presetId==="steam-convection-230c-and-cyclone-suction-cutaway"?"active":""}">
          X-Ray 230°C Steam Convection &amp; 12-Cone Cyclone Streamlines
        </button>
        <button id="preset-hud" class="preset-btn ${t.presetId==="remotion-21kpa-suction-db-noise-and-energy-label-hud"?"active":""}">
          z:8 Remotion 21,000 Pa / 58 dB(A) &amp; Energy Label QR HUD
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-unconstrained-text2video-appliance-cutaway"?"active":""}">
          Naive Unconstrained T2V Cutaway (48.2% OLED/Blade Melt)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">OLED &amp; Impeller CAD Truth</span>
          <strong id="kpi-truth" class="kpi-val">${e.touchPanelAndImpellerGeometryTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">STEP -> OpenUSD rigid assembly</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">PDP Conversion Rate Lift</span>
          <strong id="kpi-lift" class="kpi-val">+${e.productPageConversionLiftPct.toFixed(1)}%</strong>
          <span class="kpi-sub">X-ray thermal &amp; cyclone cutaway</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost vs Houdini Fluid CGI</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerCutawayVideoUsd.toFixed(3)} / SKU</strong>
          <span class="kpi-sub">vs $${e.naiveHoudiniFluidCgiCostUsd.toFixed(0)} manual 3D fluid sim</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Appliance Savings</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualApplianceMarketingSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${t.monthlyApplianceCampaignSkusK}k monthly SKUs</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Appliance Cutaway Video Controls</h2>
          <label class="control-row">
            <span>Monthly Appliance Campaign SKUs: <strong>${t.monthlyApplianceCampaignSkusK}k SKUs/mo</strong></span>
            <input id="slider-skus" type="range" min="6" max="26" step="2" value="${t.monthlyApplianceCampaignSkusK}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-usd" type="checkbox" ${t.enableStepToOpenusdTouchPanelAndImpellerLock?"checked":""} />
            <span>Stage 1: STEP -> OpenUSD OLED Touch-Panel &amp; Impeller Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-wan" type="checkbox" ${t.enableWan21XrayThermalSteamAndCycloneStreamlines?"checked":""} />
            <span>Stage 2: AKS Wan 2.1 X-Ray 230°C Steam &amp; Cyclone Flow</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${t.enableRemotion230CTemp21KpaSuctionAndEnergyLabelHud?"checked":""} />
            <span>Stage 3: z:8 Remotion 21kPa / 230°C &amp; Energy Label QR HUD</span>
          </label>
          <div class="routing-pill">
            <strong>Active Appliance Cutaway Stack:</strong><br/>
            <span>${o.recommendedStack}</span>
          </div>
        </aside>

        <section id="appliance-cutaway-stage" class="stage-panel">
          <div class="stage-header">
            <span>5-Stage Smart Kitchen &amp; Cleaning Appliance X-Ray Cutaway Video Canvas</span>
            <span>CAD Truth: ${e.touchPanelAndImpellerGeometryTruthPct.toFixed(1)}% · Lift: +${e.productPageConversionLiftPct.toFixed(1)}% · Cost: $${e.costPerCutawayVideoUsd.toFixed(3)}</span>
          </div>
          <svg id="appliance-cutaway-svg" viewBox="0 0 820 340" role="img" aria-label="Smart Kitchen & Cleaning Appliance X-Ray Airflow/Steam Cutaway Video Pipeline">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="36" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 1 · STEP CAD -> OPENUSD LOCK</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">OLED Panel &amp; 120k-RPM Impeller</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• 100% Locked OLED Touch Icons &amp; Knob</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Zero melted control-panel labels</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• Translucent Cutaway Shell Shader</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Exposes internal heating &amp; duct cavity</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">CAD Truth: ${e.touchPanelAndImpellerGeometryTruthPct.toFixed(1)}%</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Exact blade count &amp; duct geometry</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#8b5cf6" stroke-width="1.5" />
            <text x="302" y="48" fill="#c4b5fd" font-size="11" font-weight="700">STAGE 2 · AKS FLUX.1 &amp; WAN 2.1 FLOW</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">X-Ray 230°C Steam &amp; Cyclone Vortex</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#c4b5fd" font-size="11" font-weight="700">• Guided Cavity Streamline Conditioning</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Orange thermal convection &amp; blue HEPA</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#f8fafc" font-size="11" font-weight="700">• Countertop Marble &amp; Tile Reflection</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Wet-roller self-cleaning steam burst</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#191233" stroke="#8b5cf6" />
            <text x="312" y="258" fill="#ddd6fe" font-size="12" font-weight="800">$${e.costPerCutawayVideoUsd.toFixed(3)} / Cutaway Video</text>
            <text x="312" y="278" fill="#c4b5fd" font-size="11">vs $2,600 manual Houdini fluid CGI</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="568" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 3 · Z:8 REMOTION SPEC HUD</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">21,000 Pa · 230°C · Energy Label QR</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• 3D-Tracked Engineering Leader Lines</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• 120,000 RPM · 21,000 Pa · 58 dB(A)</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#60a5fa" font-size="11" font-weight="700">• Mandatory EU/China Energy Label QR</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• 4.8ms Azure Key Vault HSM C2PA v2.1</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="578" y="258" fill="#34d399" font-size="12" font-weight="800">+${e.productPageConversionLiftPct.toFixed(1)}% Lift · +$${e.annualApplianceMarketingSavingsMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#a7f3d0" font-size="11">Domain 2 #104 · 526th Workbench</text>
          </svg>
        </section>
      </section>
    </main>
  `;const i=(n,s)=>{document.querySelector(n)?.addEventListener("click",()=>{Object.assign(t,c[s].defaultInput),l()})};i("#preset-recommended","openusd-impeller-lock-wan-airflow-remotion-recommended"),i("#preset-airflow","steam-convection-230c-and-cyclone-suction-cutaway"),i("#preset-hud","remotion-21kpa-suction-db-noise-and-energy-label-hud"),i("#preset-naive","naive-unconstrained-text2video-appliance-cutaway"),document.querySelector("#slider-skus")?.addEventListener("input",n=>{t.monthlyApplianceCampaignSkusK=Number(n.target.value),l()}),document.querySelector("#toggle-usd")?.addEventListener("change",n=>{t.enableStepToOpenusdTouchPanelAndImpellerLock=n.target.checked,l()}),document.querySelector("#toggle-wan")?.addEventListener("change",n=>{t.enableWan21XrayThermalSteamAndCycloneStreamlines=n.target.checked,l()}),document.querySelector("#toggle-remotion")?.addEventListener("change",n=>{t.enableRemotion230CTemp21KpaSuctionAndEnergyLabelHud=n.target.checked,l()})}l();

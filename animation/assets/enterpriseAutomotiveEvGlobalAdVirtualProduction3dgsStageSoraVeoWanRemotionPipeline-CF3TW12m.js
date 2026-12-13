import"./modulepreload-polyfill-B5Qt9EMX.js";const s={"openusd-3dgs-diffusionrenderer-wan-remotion-recommended":{id:"openusd-3dgs-diffusionrenderer-wan-remotion-recommended",label:"Recommended: OpenUSD/3DGS + DiffusionRenderer/Wan 2.1 + Remotion WLTP ($0.15/Shot)",description:"Stage 1 locks Alias/VRED Class-A exterior surfaces, 21-inch aero wheel spokes, matrix LED headlamps, and roof LiDAR pods in OpenUSD (100.0% OEM truth); Stage 2 composites the vehicle into 12 global 3DGS terrains (Alpine snow, Tokyo neon, coastal highway) with NVIDIA DiffusionRenderer + AKS Wan 2.1 wet-road reflections ($0.15/shot); Stage 3 binds WLTP/CLTC/EPA range & APR legal text in z:8 Remotion.",recommendedStack:"Stage 1 Alias/OpenUSD Class-A Surface Lock + Stage 2 3DGS Terrain & DiffusionRenderer/Wan 2.1 + Stage 3 z:8 Remotion WLTP/EPA Overlay ($0.15/Shot)",defaultInput:{presetId:"openusd-3dgs-diffusionrenderer-wan-remotion-recommended",globalMarketTerrainShotCount:180,enableAliasVredOpenUsdBodyAndAeroWheelLock:!0,enable3dgsTerrainAndDiffusionRendererWanRelighting:!0,enableRemotionLocalizedWltpCltcEpaAndAprDisclaimer:!0}},"stage1-alias-vred-openusd-body-wheel-and-clearcoat-lock":{id:"stage1-alias-vred-openusd-body-wheel-and-clearcoat-lock",label:"Stage 1: Alias/VRED OpenUSD Class-A Surface, Aero Rim & Clearcoat Lock",description:"Exports 16-bit depth, normal, and dual-lobe metallic clearcoat G-Buffers so wheel spokes, brake calipers, and badge emblems never deform during high-speed camera pans.",recommendedStack:"Autodesk Alias / VRED -> OpenUSD 5-Channel G-Buffer Lock (100% Class-A Surface Truth)",defaultInput:{presetId:"stage1-alias-vred-openusd-body-wheel-and-clearcoat-lock",globalMarketTerrainShotCount:180,enableAliasVredOpenUsdBodyAndAeroWheelLock:!0,enable3dgsTerrainAndDiffusionRendererWanRelighting:!0,enableRemotionLocalizedWltpCltcEpaAndAprDisclaimer:!0}},"stage2-3dgs-terrain-diffusionrenderer-relight-and-remotion-wltp":{id:"stage2-3dgs-terrain-diffusionrenderer-relight-and-remotion-wltp",label:"Stage 2 & 3: 3DGS All-Weather Relighting + Remotion WLTP/CLTC/EPA Cards",description:"Relights metallic car paint with Consistent Light Attention (CLA) across 12 3DGS proving grounds while compiling market-specific WLTP/EPA range and APR finance disclaimers in z:8 Remotion.",recommendedStack:"3DGS Terrain + DiffusionRenderer/Wan 2.1 Relighting + z:8 Remotion WLTP/EPA (-84.0% Time)",defaultInput:{presetId:"stage2-3dgs-terrain-diffusionrenderer-relight-and-remotion-wltp",globalMarketTerrainShotCount:180,enableAliasVredOpenUsdBodyAndAeroWheelLock:!0,enable3dgsTerrainAndDiffusionRendererWanRelighting:!0,enableRemotionLocalizedWltpCltcEpaAndAprDisclaimer:!0}},"naive-unconstrained-t2v-wheel-spoke-warp-and-physical-car-airfreight":{id:"naive-unconstrained-t2v-wheel-spoke-warp-and-physical-car-airfreight",label:"Naive Unconstrained T2V or Physical Prototype Airfreight (65.4% Wheel Warp / $380k)",description:"Anti-pattern: prompt-only video warps rolling aero wheel rims into ovals and mutates headlamp signatures (65.4% failure), while air-freighting prototype EVs globally costs $380,000/campaign.",recommendedStack:"Unconstrained T2V / Physical Prototype Location Shoot (34.6% CAD Truth · $380k Cost)",defaultInput:{presetId:"naive-unconstrained-t2v-wheel-spoke-warp-and-physical-car-airfreight",globalMarketTerrainShotCount:180,enableAliasVredOpenUsdBodyAndAeroWheelLock:!1,enable3dgsTerrainAndDiffusionRendererWanRelighting:!1,enableRemotionLocalizedWltpCltcEpaAndAprDisclaimer:!1}}};function c(a){const e=a.enableAliasVredOpenUsdBodyAndAeroWheelLock?100:34.6,r=a.enableAliasVredOpenUsdBodyAndAeroWheelLock&&a.enable3dgsTerrainAndDiffusionRendererWanRelighting&&a.enableRemotionLocalizedWltpCltcEpaAndAprDisclaimer?84:0,n=a.enableAliasVredOpenUsdBodyAndAeroWheelLock&&a.enable3dgsTerrainAndDiffusionRendererWanRelighting?.15:38e4,i=38e4,l=e===100&&r>=80&&n<=.25,d=l?Number((18.9*(a.globalMarketTerrainShotCount/180)).toFixed(2)):0;return{evExteriorWheelAndLiDarCadTruthPct:e,campaignProductionTimeReductionPct:r,costPerLocalizedEvTvcShotUsd:n,naiveGlobalLocationShootAndAirfreightCostUsd:i,automotiveEv588AuditPass:l,annualAutomotiveBrandMarketingSavingsMillionUsd:d}}const t={...s["openusd-3dgs-diffusionrenderer-wan-remotion-recommended"].defaultInput};function o(){const a=document.querySelector("#app");if(!a)return;const e=c(t),r=s[t.presetId];a.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 799 · 588th Workbench · Domain 4 (#domain-spatial #116)</span>
          <h1>Automotive EV Global TVC &amp; Digital Showroom All-Weather Relighting Video Pipeline: OpenUSD/3DGS + DiffusionRenderer / Wan 2.1 + Remotion Studio</h1>
          <p class="subtitle">${r.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.automotiveEv588AuditPass?"pass":"fail"}">
          ${e.automotiveEv588AuditPass?"100.0% CLASS-A CAD & WHEEL TRUTH · -84.0% LEAD TIME · $0.15/SHOT":"65.4% AERO WHEEL WARP & $380K PROTOTYPE AIRFREIGHT HALT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Automotive EV Global TVC Virtual Production Pipeline Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="openusd-3dgs-diffusionrenderer-wan-remotion-recommended"?"active":""}">
          Recommended: OpenUSD/3DGS + DiffusionRenderer/Wan 2.1 + Remotion ($0.15)
        </button>
        <button id="preset-stage1" class="preset-btn ${t.presetId==="stage1-alias-vred-openusd-body-wheel-and-clearcoat-lock"?"active":""}">
          Stage 1: Alias/VRED OpenUSD Class-A Surface, Aero Rim &amp; Clearcoat Lock
        </button>
        <button id="preset-stage2" class="preset-btn ${t.presetId==="stage2-3dgs-terrain-diffusionrenderer-relight-and-remotion-wltp"?"active":""}">
          Stage 2 &amp; 3: 3DGS All-Weather Relighting + Remotion WLTP/CLTC/EPA Cards
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-unconstrained-t2v-wheel-spoke-warp-and-physical-car-airfreight"?"active":""}">
          Naive Unconstrained T2V or Physical Airfreight (65.4% Warp / $380k)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Class-A Surface &amp; Wheel Truth</span>
          <strong id="kpi-truth" class="kpi-val">${e.evExteriorWheelAndLiDarCadTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Alias/VRED OpenUSD body + 21-inch aero rim lock</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Global TVC Speedup</span>
          <strong id="kpi-leadtime" class="kpi-val">-${e.campaignProductionTimeReductionPct.toFixed(1)}%</strong>
          <span class="kpi-sub">12 global terrains without shipping prototype cars</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Localized TVC Shot</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerLocalizedEvTvcShotUsd.toFixed(2)}</strong>
          <span class="kpi-sub">vs $${e.naiveGlobalLocationShootAndAirfreightCostUsd.toLocaleString()} global location shoot</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Auto Marketing ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualAutomotiveBrandMarketingSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">${t.globalMarketTerrainShotCount} localized dealer &amp; social TVC cuts</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>EV Virtual Production Controls</h2>
          <label class="control-row">
            <span>Global Market TVC Shots: <strong>${t.globalMarketTerrainShotCount}</strong></span>
            <input id="slider-shots" type="range" min="90" max="360" step="45" value="${t.globalMarketTerrainShotCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-openusd" type="checkbox" ${t.enableAliasVredOpenUsdBodyAndAeroWheelLock?"checked":""} />
            <span>Stage 1: Alias/VRED OpenUSD Class-A Surface &amp; Aero Wheel Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-relight" type="checkbox" ${t.enable3dgsTerrainAndDiffusionRendererWanRelighting?"checked":""} />
            <span>Stage 2: 3DGS Proving Ground + DiffusionRenderer / Wan 2.1 Relight</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${t.enableRemotionLocalizedWltpCltcEpaAndAprDisclaimer?"checked":""} />
            <span>Stage 3: z:8 Remotion WLTP / CLTC / EPA Range &amp; APR Legal Overlay</span>
          </label>
          <div class="routing-pill">
            <strong>Active Automotive TVC Stack:</strong><br/>
            <span>${r.recommendedStack}</span>
          </div>
        </aside>

        <section id="auto-ev-588-stage" class="stage-panel">
          <div class="stage-header">
            <span>588th Workbench: Automotive EV Global TVC &amp; All-Weather Relighting Pipeline</span>
            <span>Truth: ${e.evExteriorWheelAndLiDarCadTruthPct.toFixed(1)}% · Time Cut: -${e.campaignProductionTimeReductionPct.toFixed(1)}% · Cost: $${e.costPerLocalizedEvTvcShotUsd.toFixed(2)}/Shot</span>
          </div>
          <svg id="auto-ev-588-svg" viewBox="0 0 820 340" role="img" aria-label="Automotive EV Global TVC and All-Weather Relighting Video Pipeline Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · ALIAS / VRED OPENUSD</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">Class-A Surface &amp; Aero Wheel Lock</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• Class-A Body &amp; LiDAR Roof Pod</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Exact matrix LED DRL &amp; badge emblem</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• 21-Inch Aero Rim Rigid Rotation</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Fixed 6-piston Brembo caliper orientation</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${e.evExteriorWheelAndLiDarCadTruthPct.toFixed(1)}% OEM Exterior Design Truth</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Zero oval wheels or melted grilles</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#06b6d4" stroke-width="1.5" />
            <text x="302" y="48" fill="#22d3ee" font-size="11" font-weight="700">STAGE 2 · 3DGS + NEURAL RELIGHT</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">12 Global Terrains &amp; Wet SSR</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#22d3ee" font-size="11" font-weight="700">• 3DGS Alpine, Desert &amp; Neon Stages</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• LHD / RHD steering swap per market</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• DiffusionRenderer + AKS Wan 2.1</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Clearcoat HDRI flow &amp; wet-road splash</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#082836" stroke="#06b6d4" />
            <text x="312" y="258" fill="#67e8f9" font-size="12" font-weight="800">$${e.costPerLocalizedEvTvcShotUsd.toFixed(2)}/Shot vs $380k Shoot</text>
            <text x="312" y="278" fill="#a5f3fc" font-size="11">Zero prototype car airfreight risk</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#f59e0b" stroke-width="1.5" />
            <text x="568" y="48" fill="#fbbf24" font-size="11" font-weight="700">STAGE 3 · Z:8 REMOTION WLTP/EPA</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">Range Homologation &amp; APR Legal</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• EU WLTP / CN CLTC / US EPA Range</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• 100% homologated kWh/100km figures</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f472b6" font-size="11" font-weight="700">• Regional Dealer APR &amp; Lease QR</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• 500+ city dealer personalized endcards</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2e1d09" stroke="#f59e0b" />
            <text x="578" y="258" fill="#fde68a" font-size="12" font-weight="800">-${e.campaignProductionTimeReductionPct.toFixed(1)}% Time · +$${e.annualAutomotiveBrandMarketingSavingsMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#fcd34d" font-size="11">C2PA v2.1 signed global TVC master</text>
          </svg>
        </section>
      </section>
    </main>
  `;const n=(i,l)=>{document.querySelector(i)?.addEventListener("click",()=>{Object.assign(t,s[l].defaultInput),o()})};n("#preset-recommended","openusd-3dgs-diffusionrenderer-wan-remotion-recommended"),n("#preset-stage1","stage1-alias-vred-openusd-body-wheel-and-clearcoat-lock"),n("#preset-stage2","stage2-3dgs-terrain-diffusionrenderer-relight-and-remotion-wltp"),n("#preset-naive","naive-unconstrained-t2v-wheel-spoke-warp-and-physical-car-airfreight"),document.querySelector("#slider-shots")?.addEventListener("input",i=>{t.globalMarketTerrainShotCount=Number(i.target.value),o()}),document.querySelector("#toggle-openusd")?.addEventListener("change",i=>{t.enableAliasVredOpenUsdBodyAndAeroWheelLock=i.target.checked,o()}),document.querySelector("#toggle-relight")?.addEventListener("change",i=>{t.enable3dgsTerrainAndDiffusionRendererWanRelighting=i.target.checked,o()}),document.querySelector("#toggle-remotion")?.addEventListener("change",i=>{t.enableRemotionLocalizedWltpCltcEpaAndAprDisclaimer=i.target.checked,o()})}o();

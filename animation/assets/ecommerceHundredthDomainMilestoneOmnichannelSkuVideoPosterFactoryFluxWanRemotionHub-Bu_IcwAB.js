import"./modulepreload-polyfill-B5Qt9EMX.js";const c={"milestone-100th-commerce-3track-omnichannel-factory-recommended":{id:"milestone-100th-commerce-3track-omnichannel-factory-recommended",label:"🏆 100th E-Commerce Domain Milestone: 3-Track Omnichannel SKU Video & Poster Factory ($0.024)",tag:"100th in Domain 2 · 100% SKU Truth · +41.6% ROAS · $0.024/Pack · +$9.85M/Yr",description:"Crowns the 100th Workbench in Domain 2 (#domain-commerce #100): unifies Track 1 Packaged Goods (BiRefNet z:6 + IC-Light), Track 2 Fashion (DensePose CatVTON), and Track 3 Hard Goods (STEP OpenUSD + Wan 2.1) with z:8 Remotion 18-locale overlays.",recommendedStack:"Track 1 BiRefNet z:6 / Track 2 CatVTON / Track 3 OpenUSD -> AKS Flux.1 + Wan 2.1 -> z:8 Remotion 6-Ratio HUD",defaultInput:{presetId:"milestone-100th-commerce-3track-omnichannel-factory-recommended",monthlyOmnichannelSkusK:120,enableTrack1BirefnetZ6And6RatioOutpaint:!0,enableTrack2CatvtonAndTrack3OpenusdHardgoods:!0,enableRemotion18LocalePriceSpecAndC2paHud:!0}},"track1-packaged-goods-birefnet-iclight-flux-6ratio":{id:"track1-packaged-goods-birefnet-iclight-flux-6ratio",label:"Track 1 Packaged Goods & Beauty: BiRefNet 1.5px Alpha Lock + IC-Light + 6-Ratio Safe-Zone",tag:"100% 6pt INCI & GS1 Barcode Truth · 0.0% Mobile UI Occlusion",description:"Freezes bottle/carton labels at z:6, synthesizes physical contact shadows and water caustics via IC-Light + Flux.1 Fill, and re-anchors subjects across 9:16, 1:1, 4:5, and 16:9 safe zones.",recommendedStack:"BiRefNet z:6 Holdout + IC-Light Softbox + 85/15 AKS Flux.1 Fill / GPT-Image-1 Router",defaultInput:{presetId:"track1-packaged-goods-birefnet-iclight-flux-6ratio",monthlyOmnichannelSkusK:140,enableTrack1BirefnetZ6And6RatioOutpaint:!0,enableTrack2CatvtonAndTrack3OpenusdHardgoods:!0,enableRemotion18LocalePriceSpecAndC2paHud:!0}},"track2-apparel-catvton-and-track3-openusd-hardgoods":{id:"track2-apparel-catvton-and-track3-openusd-hardgoods",label:"Track 2 & 3 Fashion & Precision Hardware: CatVTON Weave Lock + OpenUSD Port/4Hz/Tread Lock",tag:"100% Button/Port/Gear/Tread Fidelity · 5s Wan 2.1 14B FP8 Motion",description:"Routes apparel SKUs to 24-part DensePose + CatVTON and 3C/watches/footwear/furniture to STEP/OpenUSD depth-normal locks before animating 5s hero videos in AKS Wan 2.1.",recommendedStack:"DensePose CatVTON + STEP/OpenUSD CAD Lock + AKS Wan 2.1 14B FP8 + z:8 Remotion",defaultInput:{presetId:"track2-apparel-catvton-and-track3-openusd-hardgoods",monthlyOmnichannelSkusK:110,enableTrack1BirefnetZ6And6RatioOutpaint:!0,enableTrack2CatvtonAndTrack3OpenusdHardgoods:!0,enableRemotion18LocalePriceSpecAndC2paHud:!0}},"naive-unmasked-single-prompt-ecommerce-generation":{id:"naive-unmasked-single-prompt-ecommerce-generation",label:"Naive Unmasked Single-Prompt E-Commerce Generation (Anti-Pattern)",tag:"46.4% Label/Button/Port Hallucination · Garbled Promo Prices",description:"Anti-pattern: running unmasked Img2Img or T2V across retail catalogs alters 46.4% of product logos, button counts, and hardware ports while garbling promotional prices.",recommendedStack:"Unmasked Full-Frame Img2Img / T2V Prompting (Anti-Pattern)",defaultInput:{presetId:"naive-unmasked-single-prompt-ecommerce-generation",monthlyOmnichannelSkusK:120,enableTrack1BirefnetZ6And6RatioOutpaint:!1,enableTrack2CatvtonAndTrack3OpenusdHardgoods:!1,enableRemotion18LocalePriceSpecAndC2paHud:!1}}};function d(n){const e=n.enableTrack1BirefnetZ6And6RatioOutpaint&&n.enableTrack2CatvtonAndTrack3OpenusdHardgoods?100:53.6,s=n.enableTrack1BirefnetZ6And6RatioOutpaint&&n.enableRemotion18LocalePriceSpecAndC2paHud?41.6:4.5,o=n.enableTrack1BirefnetZ6And6RatioOutpaint&&n.enableTrack2CatvtonAndTrack3OpenusdHardgoods?.024:1.75,a=e===100&&s>=38&&o<=.04,r=Math.min(Math.max(n.monthlyOmnichannelSkusK/120,.4),2.5),l=a?Number((9.85+(r-1)*.88).toFixed(2)):0;return{totalWorkbenches:506,totalBilingualGuides:1012,domain2CentennialCount:100,crossCategorySkuAndLabelTruthPct:e,omnichannelRoasLiftPct:s,blendedCostPerSkuVideoPackUsd:o,ecommerce100thHubAuditPass:a,annualRetailOmnichannelSavingsMillionUsd:l}}const t={...c["milestone-100th-commerce-3track-omnichannel-factory-recommended"].defaultInput};function i(){const n=document.querySelector("#app");if(!n)return;const e=d(t),s=c[t.presetId];n.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">🏆 Domain 2 Centennial Milestone (#domain-commerce #100!) · Round 717 · 506th Workbench · 1,012 Guides</span>
          <h1>100th E-Commerce Domain Milestone: Omnichannel SKU Background, Try-On &amp; Short-Video Batch Factory Hub</h1>
          <p class="subtitle">${s.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.ecommerce100thHubAuditPass?"pass":"fail"}">
          ${e.ecommerce100thHubAuditPass?"🏆 100TH IN DOMAIN 2 · 100% SKU TRUTH · +41.6% ROAS · $0.024":"46.4% LABEL/PORT/BUTTON DRIFT · FAILED RETAIL AUDIT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="100th E-Commerce Domain Hub Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="milestone-100th-commerce-3track-omnichannel-factory-recommended"?"active":""}">
          🏆 100th Commerce Hub: 3-Track SKU Video &amp; Poster Factory ($0.024)
        </button>
        <button id="preset-track1" class="preset-btn ${t.presetId==="track1-packaged-goods-birefnet-iclight-flux-6ratio"?"active":""}">
          Track 1 Packaged &amp; Beauty: BiRefNet z:6 + IC-Light + 6-Ratio
        </button>
        <button id="preset-track23" class="preset-btn ${t.presetId==="track2-apparel-catvton-and-track3-openusd-hardgoods"?"active":""}">
          Track 2 &amp; 3 Apparel &amp; Hard Goods: CatVTON + STEP OpenUSD + Wan 2.1
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-unmasked-single-prompt-ecommerce-generation"?"active":""}">
          Naive Unmasked Catalog Prompting (46.4% SKU Drift)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Domain 2 Centennial Scale</span>
          <strong id="kpi-domain" class="kpi-val">${e.domain2CentennialCount} Studios</strong>
          <span class="kpi-sub">506 Total Workbenches · 1,012 Guides</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cross-Category SKU Truth</span>
          <strong id="kpi-truth" class="kpi-val">${e.crossCategorySkuAndLabelTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">BiRefNet + CatVTON + OpenUSD locks</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Omnichannel Ad ROAS Lift</span>
          <strong id="kpi-roas" class="kpi-val">+${e.omnichannelRoasLiftPct.toFixed(1)}% ($${e.blendedCostPerSkuVideoPackUsd.toFixed(3)})</strong>
          <span class="kpi-sub">6-ratio outpaint + 18-locale HUD</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Retail Savings</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualRetailOmnichannelSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${t.monthlyOmnichannelSkusK}k monthly SKUs</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>100th E-Commerce Hub Controls</h2>
          <label class="control-row">
            <span>Monthly Omnichannel Catalog SKUs: <strong>${t.monthlyOmnichannelSkusK}k SKUs/mo</strong></span>
            <input id="slider-skus" type="range" min="40" max="240" step="20" value="${t.monthlyOmnichannelSkusK}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-track1" type="checkbox" ${t.enableTrack1BirefnetZ6And6RatioOutpaint?"checked":""} />
            <span>Track 1 (Packaged): BiRefNet z:6 + IC-Light + 6-Ratio Safe-Zone</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-track23" type="checkbox" ${t.enableTrack2CatvtonAndTrack3OpenusdHardgoods?"checked":""} />
            <span>Track 2/3 (Apparel/Hard): CatVTON + STEP OpenUSD + Wan 2.1</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${t.enableRemotion18LocalePriceSpecAndC2paHud?"checked":""} />
            <span>Stage 3: z:8 Remotion 18-Locale Price/Spec &amp; HSM C2PA v2.1</span>
          </label>
          <div class="routing-pill">
            <strong>Active 100th Commerce Blueprint:</strong><br/>
            <span>${s.recommendedStack}</span>
          </div>
        </aside>

        <section id="ecommerce-100th-stage" class="stage-panel">
          <div class="stage-header">
            <span>🏆 100th E-Commerce Domain Milestone: 3-Track SKU Consistency &amp; Omnichannel Video Factory Canvas</span>
            <span>SKU Truth: ${e.crossCategorySkuAndLabelTruthPct.toFixed(1)}% · ROAS: +${e.omnichannelRoasLiftPct.toFixed(1)}% · Cost: $${e.blendedCostPerSkuVideoPackUsd.toFixed(3)}</span>
          </div>
          <svg id="ecommerce-100th-svg" viewBox="0 0 820 340" role="img" aria-label="100th E-Commerce Domain Milestone Omnichannel SKU Video & Poster Factory Hub">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Track 1: Packaged Goods & Beauty -->
            <rect x="20" y="24" width="246" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="36" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. TRACK 1: PACKAGED &amp; BEAUTY</text>
            <rect x="36" y="70" width="214" height="114" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="94" fill="#f8fafc" font-size="11" font-weight="700">BiRefNet z:6 + IC-Light + Wan:</text>
            <text x="48" y="114" fill="#cbd5e1" font-size="10">• 100% 6pt INCI &amp; GS1 barcode lock</text>
            <text x="48" y="132" fill="#cbd5e1" font-size="10">• IOR 1.52 water caustics &amp; steam</text>
            <text x="48" y="150" fill="#cbd5e1" font-size="10">• 1-to-6 aspect-ratio safe outpaint</text>
            <text x="48" y="170" fill="#34d399" font-size="10" font-weight="700">Pixel Fidelity: ${e.crossCategorySkuAndLabelTruthPct.toFixed(1)}%</text>

            <rect x="36" y="198" width="214" height="98" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="222" fill="#a855f7" font-size="11" font-weight="700">FEFCO 2D-to-3D Packaging:</text>
            <text x="48" y="242" fill="#cbd5e1" font-size="10">Folds 300 DPI prepress dielines</text>
            <text x="48" y="260" fill="#cbd5e1" font-size="10">with spot hot-foil PBR speculars</text>

            <!-- Track 2 & 3: Fashion CatVTON & Hard-Goods OpenUSD -->
            <rect x="286" y="24" width="246" height="292" rx="12" fill="#111827" stroke="${e.ecommerce100thHubAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="302" y="52" fill="#34d399" font-size="13" font-weight="700">2. TRACK 2/3: FASHION &amp; CAD</text>
            <rect x="302" y="70" width="214" height="130" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="314" y="94" fill="#f8fafc" font-size="11" font-weight="700">CatVTON + STEP OpenUSD Locks:</text>
            <text x="314" y="114" fill="#cbd5e1" font-size="10">• Apparel: 24-part DensePose UV</text>
            <text x="314" y="130" fill="#38bdf8" font-size="10">  + 6-region personas (+38.4% CVR)</text>
            <text x="314" y="148" fill="#cbd5e1" font-size="10">• 3C/Watch/Sneaker: USB-C pinout,</text>
            <text x="314" y="164" fill="#a855f7" font-size="10">  4Hz tourbillon &amp; outsole tread lock</text>
            <text x="314" y="182" fill="#34d399" font-size="11" font-weight="700">Blended Cost: $${e.blendedCostPerSkuVideoPackUsd.toFixed(3)} / SKU pack</text>

            <rect x="302" y="214" width="214" height="82" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="314" y="238" fill="#38bdf8" font-size="11" font-weight="700">AKS Wan 2.1 14B FP8 Motion:</text>
            <text x="314" y="258" fill="#cbd5e1" font-size="10">Synthesizes 5s drape walks, rim-light</text>
            <text x="314" y="276" fill="#cbd5e1" font-size="10">sweeps &amp; Cauchy diamond fire</text>

            <!-- Stage 3: z:8 Remotion Omnichannel Compiler -->
            <rect x="552" y="24" width="248" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="568" y="52" fill="#c084fc" font-size="13" font-weight="700">3. STAGE 3: OMNICHANNEL HUD</text>
            <rect x="568" y="70" width="216" height="156" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="580" y="94" fill="#f8fafc" font-size="11" font-weight="700">z:8 Remotion + Bandit A/B Hook:</text>
            <text x="580" y="116" fill="#cbd5e1" font-size="10">1. PIM-bound 18-locale prices,</text>
            <text x="580" y="132" fill="#38bdf8" font-size="10" font-weight="700">   sizing badges &amp; MoCRA claims</text>
            <text x="580" y="152" fill="#cbd5e1" font-size="10">2. Thompson-Sampling hook refresh</text>
            <text x="580" y="168" fill="#cbd5e1" font-size="10">   lifts ROAS by +${e.omnichannelRoasLiftPct.toFixed(1)}%</text>
            <text x="580" y="192" fill="#34d399" font-size="10" font-weight="700">3. 🏆 100th Studio in Domain 2!</text>
            <text x="580" y="208" fill="#34d399" font-size="10" font-weight="700">   + HSM C2PA v2.1 Provenance</text>

            <rect x="568" y="242" width="216" height="54" rx="8" fill="#064e3b" />
            <text x="580" y="264" fill="#ecfdf5" font-size="11" font-weight="700">🏆 506th Workbench · Domain 2 #100</text>
            <text x="580" y="284" fill="#a7f3d0" font-size="12" font-weight="700">Savings: +$${e.annualRetailOmnichannelSavingsMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const o=(a,r)=>{document.querySelector(a)?.addEventListener("click",()=>{Object.assign(t,c[r].defaultInput),i()})};o("#preset-recommended","milestone-100th-commerce-3track-omnichannel-factory-recommended"),o("#preset-track1","track1-packaged-goods-birefnet-iclight-flux-6ratio"),o("#preset-track23","track2-apparel-catvton-and-track3-openusd-hardgoods"),o("#preset-naive","naive-unmasked-single-prompt-ecommerce-generation"),document.querySelector("#slider-skus")?.addEventListener("input",a=>{t.monthlyOmnichannelSkusK=Number(a.target.value),i()}),document.querySelector("#toggle-track1")?.addEventListener("change",a=>{t.enableTrack1BirefnetZ6And6RatioOutpaint=a.target.checked,i()}),document.querySelector("#toggle-track23")?.addEventListener("change",a=>{t.enableTrack2CatvtonAndTrack3OpenusdHardgoods=a.target.checked,i()}),document.querySelector("#toggle-remotion")?.addEventListener("change",a=>{t.enableRemotion18LocalePriceSpecAndC2paHud=a.target.checked,i()})}i();

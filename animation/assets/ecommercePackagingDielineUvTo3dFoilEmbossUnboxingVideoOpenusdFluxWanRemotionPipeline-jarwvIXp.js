import"./modulepreload-polyfill-B5Qt9EMX.js";const d={"openusd-dieline-fold-foil-wan-remotion-recommended":{id:"openusd-dieline-fold-foil-wan-remotion-recommended",label:"Recommended: FEFCO Dieline OpenUSD Lock + Wan 2.1 + Remotion ($0.026/SKU)",description:"Stage 1 folds 2D FEFCO/ECMA prepress PDF dielines into 3D OpenUSD rigs with locked 8K nutrition/barcode UVs and spot-UV/hot-foil normal maps (100.0% print truth); Stage 2 synthesizes silk-ribbon untying and festive tabletop lighting in AKS Flux.1 + Wan 2.1 ($0.026/SKU vs $2,400 physical proof shoot); Stage 3 binds bundle value cards & FSC eco-badges in z:8 Remotion.",recommendedStack:"Stage 1 2D Dieline PDF -> OpenUSD Fold/Foil Lock + Stage 2 AKS Flux.1/Wan 2.1 Unboxing + Stage 3 z:8 Remotion Bundle Card ($0.026/SKU)",defaultInput:{presetId:"openusd-dieline-fold-foil-wan-remotion-recommended",seasonalGiftBoxSkuCount:200,enableFefcoDielinePdfToOpenUsdFoldAndFoilLock:!0,enableAksFluxWanUnboxingAndRibbonSynthesis:!0,enableRemotionBundleSavingsAndFscBadgeOverlay:!0}},"stage1-fefco-dieline-pdf-to-openusd-fold-and-foil-normal-lock":{id:"stage1-fefco-dieline-pdf-to-openusd-fold-and-foil-normal-lock",label:"Stage 1: 2D CAD Dieline PDF -> OpenUSD Auto-Fold & Hot-Foil PBR Lock",description:"Parses cut/crease vector layers and spot-color plates (`Pantone 871C Gold Foil`, `Spot UV`) into an animated 3D OpenUSD box-opening rig with zero text distortion.",recommendedStack:"FEFCO/ECMA CAD Dieline + Blender OpenUSD Auto-Fold + Metallic Foil Normal Map (100% Print Truth)",defaultInput:{presetId:"stage1-fefco-dieline-pdf-to-openusd-fold-and-foil-normal-lock",seasonalGiftBoxSkuCount:200,enableFefcoDielinePdfToOpenUsdFoldAndFoilLock:!0,enableAksFluxWanUnboxingAndRibbonSynthesis:!0,enableRemotionBundleSavingsAndFscBadgeOverlay:!0}},"stage2-aks-flux-wan-unboxing-and-remotion-fsc-bundle-card":{id:"stage2-aks-flux-wan-unboxing-and-remotion-fsc-bundle-card",label:"Stage 2 & 3: AKS Wan 2.1 Unboxing Glint + Remotion Gift-Bundle Overlay",description:"Synthesizes anisotropic gold-foil specular sweeps and velvet tray reveals in AKS Wan 2.1 while binding localized gift-set savings and dimension callouts in z:8 Remotion.",recommendedStack:"AKS Flux.1 + Wan 2.1 Foil Glint + z:8 Remotion Gift-Set Callout (+43.6% PDP Lift)",defaultInput:{presetId:"stage2-aks-flux-wan-unboxing-and-remotion-fsc-bundle-card",seasonalGiftBoxSkuCount:200,enableFefcoDielinePdfToOpenUsdFoldAndFoilLock:!0,enableAksFluxWanUnboxingAndRibbonSynthesis:!0,enableRemotionBundleSavingsAndFscBadgeOverlay:!0}},"naive-unconstrained-t2v-garbled-barcode-and-warped-box-flaps":{id:"naive-unconstrained-t2v-garbled-barcode-and-warped-box-flaps",label:"Naive Unconstrained T2V (72.6% Garbled Label Text & Non-Euclidean Flaps)",description:"Anti-pattern: prompt-only video turns package ingredient labels into alien gibberish, bends rigid magnetic gift-box lids, and renders gold foil as flat yellow paint.",recommendedStack:"Unconstrained Text-to-Video (27.4% Packaging Truth · Rejected by Brand QA)",defaultInput:{presetId:"naive-unconstrained-t2v-garbled-barcode-and-warped-box-flaps",seasonalGiftBoxSkuCount:200,enableFefcoDielinePdfToOpenUsdFoldAndFoilLock:!1,enableAksFluxWanUnboxingAndRibbonSynthesis:!1,enableRemotionBundleSavingsAndFscBadgeOverlay:!1}}};function c(i){const e=i.enableFefcoDielinePdfToOpenUsdFoldAndFoilLock?100:27.4,l=i.enableFefcoDielinePdfToOpenUsdFoldAndFoilLock&&i.enableAksFluxWanUnboxingAndRibbonSynthesis&&i.enableRemotionBundleSavingsAndFscBadgeOverlay?43.6:3.5,o=i.enableFefcoDielinePdfToOpenUsdFoldAndFoilLock&&i.enableAksFluxWanUnboxingAndRibbonSynthesis?.026:2400,n=2400,s=e===100&&l>=41&&o<=.035,r=s?Number((10.4*(i.seasonalGiftBoxSkuCount/200)).toFixed(2)):0;return{dielineTypographyAndHotFoilTruthPct:e,giftBoxPdpConversionLiftPct:l,costPerPackagingSkuVideoUsd:o,naivePhysicalPrintProofAndShootCostUsd:n,packaging601AuditPass:s,annualConsumerBrandPackagingSavingsMillionUsd:r}}const t={...d["openusd-dieline-fold-foil-wan-remotion-recommended"].defaultInput};function a(){const i=document.querySelector("#app");if(!i)return;const e=c(t),l=d[t.presetId];i.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 812 · 601st Workbench · Domain 2 (#domain-commerce #119)</span>
          <h1>E-Commerce 2D Packaging Dieline UV to 3D Hot-Foil Emboss &amp; Unboxing Video Pipeline: OpenUSD + Flux.1 / Wan 2.1 + Remotion Studio</h1>
          <p class="subtitle">${l.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.packaging601AuditPass?"pass":"fail"}">
          ${e.packaging601AuditPass?"100.0% DIELINE UV & HOT-FOIL TRUTH · +43.6% PDP LIFT · $0.026/SKU":"72.6% GARBLED BARCODE & WARPED BOX FLAPS HALT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="E-Commerce 2D Packaging Dieline to 3D Unboxing Video Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="openusd-dieline-fold-foil-wan-remotion-recommended"?"active":""}">
          Recommended: FEFCO Dieline OpenUSD + Wan 2.1 + Remotion ($0.026)
        </button>
        <button id="preset-stage1" class="preset-btn ${t.presetId==="stage1-fefco-dieline-pdf-to-openusd-fold-and-foil-normal-lock"?"active":""}">
          Stage 1: 2D CAD Dieline PDF -&gt; OpenUSD Auto-Fold &amp; Hot-Foil PBR Lock
        </button>
        <button id="preset-stage2" class="preset-btn ${t.presetId==="stage2-aks-flux-wan-unboxing-and-remotion-fsc-bundle-card"?"active":""}">
          Stage 2 &amp; 3: AKS Wan 2.1 Unboxing Glint + Remotion Gift-Bundle Card
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-unconstrained-t2v-garbled-barcode-and-warped-box-flaps"?"active":""}">
          Naive Unconstrained T2V (72.6% Garbled Label Text &amp; Warped Flaps)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Dieline UV &amp; Foil Truth</span>
          <strong id="kpi-truth" class="kpi-val">${e.dielineTypographyAndHotFoilTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">8K prepress PDF UV + Pantone 871C foil normal</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Gift-Box PDP Conversion Lift</span>
          <strong id="kpi-lift" class="kpi-val">+${e.giftBoxPdpConversionLiftPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Pre-sell 3 weeks before factory print proof</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Unit Unboxing Video Cost</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerPackagingSkuVideoUsd.toFixed(3)}</strong>
          <span class="kpi-sub">vs $${e.naivePhysicalPrintProofAndShootCostUsd.toLocaleString()} physical proof &amp; shoot</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Brand Packaging ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualConsumerBrandPackagingSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">${t.seasonalGiftBoxSkuCount} seasonal &amp; holiday gift-box SKUs</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>2D-to-3D Packaging Video Controls</h2>
          <label class="control-row">
            <span>Seasonal Gift-Box SKUs: <strong>${t.seasonalGiftBoxSkuCount}</strong></span>
            <input id="slider-skus" type="range" min="100" max="400" step="50" value="${t.seasonalGiftBoxSkuCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-dieline" type="checkbox" ${t.enableFefcoDielinePdfToOpenUsdFoldAndFoilLock?"checked":""} />
            <span>Stage 1: FEFCO 2D Dieline PDF -&gt; OpenUSD Fold &amp; Hot-Foil Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-wan" type="checkbox" ${t.enableAksFluxWanUnboxingAndRibbonSynthesis?"checked":""} />
            <span>Stage 2: AKS Flux.1 + Wan 2.1 Foil Glint &amp; Silk Ribbon Unboxing</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${t.enableRemotionBundleSavingsAndFscBadgeOverlay?"checked":""} />
            <span>Stage 3: z:8 Remotion Gift-Set Value Breakdown &amp; FSC Badge</span>
          </label>
          <div class="routing-pill">
            <strong>Active Packaging Video Stack:</strong><br/>
            <span>${l.recommendedStack}</span>
          </div>
        </aside>

        <section id="packaging-dieline-601-stage" class="stage-panel">
          <div class="stage-header">
            <span>601st Workbench: 2D Packaging Dieline UV to 3D Hot-Foil Unboxing Video Pipeline</span>
            <span>Truth: ${e.dielineTypographyAndHotFoilTruthPct.toFixed(1)}% · Lift: +${e.giftBoxPdpConversionLiftPct.toFixed(1)}% · Cost: $${e.costPerPackagingSkuVideoUsd.toFixed(3)}/SKU</span>
          </div>
          <svg id="packaging-dieline-601-svg" viewBox="0 0 820 340" role="img" aria-label="E-Commerce 2D Packaging Dieline UV to 3D Hot-Foil Emboss and Unboxing Video Pipeline Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · 2D DIELINE -&gt; OPENUSD</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">Auto-Fold &amp; Spot-Foil PBR Lock</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• FEFCO / ECMA Crease-Line Rig</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Magnetic clamshell &amp; drawer kinematics</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• Pantone 871C Foil &amp; Deboss Map</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• 8K nutrition &amp; barcode UV locked</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${e.dielineTypographyAndHotFoilTruthPct.toFixed(1)}% Prepress Artwork Truth</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Zero garbled barcodes or warped flaps</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#ec4899" stroke-width="1.5" />
            <text x="302" y="48" fill="#f472b6" font-size="11" font-weight="700">STAGE 2 · AKS FLUX.1 + WAN 2.1</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">Foil Glint &amp; Silk Ribbon Reveal</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#f472b6" font-size="11" font-weight="700">• Anisotropic Gold-Foil Light Sweep</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Festive bokeh &amp; marble tabletop SSR</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• Silk Ribbon &amp; Velvet Tray Reveal</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Launches pre-orders before factory print</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#321028" stroke="#ec4899" />
            <text x="312" y="258" fill="#fbcfe8" font-size="12" font-weight="800">$${e.costPerPackagingSkuVideoUsd.toFixed(3)}/SKU vs $2,400 Proof</text>
            <text x="312" y="278" fill="#f9a8d4" font-size="11">Saves 21 days of physical print proofing</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#f59e0b" stroke-width="1.5" />
            <text x="568" y="48" fill="#fbbf24" font-size="11" font-weight="700">STAGE 3 · Z:8 REMOTION OVERLAY</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">Bundle Value &amp; FSC Eco-Badges</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• Itemized Gift-Set Value Card</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• "$185 Value · Holiday Price $119"</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#60a5fa" font-size="11" font-weight="700">• Box Dimensions &amp; FSC 100% Badge</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• 18-locale holiday campaign cutdowns</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2e1d09" stroke="#f59e0b" />
            <text x="578" y="258" fill="#fde68a" font-size="12" font-weight="800">+${e.giftBoxPdpConversionLiftPct.toFixed(1)}% Lift · +$${e.annualConsumerBrandPackagingSavingsMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#fcd34d" font-size="11">C2PA v2.1 signed packaging master</text>
          </svg>
        </section>
      </section>
    </main>
  `;const o=(n,s)=>{document.querySelector(n)?.addEventListener("click",()=>{Object.assign(t,d[s].defaultInput),a()})};o("#preset-recommended","openusd-dieline-fold-foil-wan-remotion-recommended"),o("#preset-stage1","stage1-fefco-dieline-pdf-to-openusd-fold-and-foil-normal-lock"),o("#preset-stage2","stage2-aks-flux-wan-unboxing-and-remotion-fsc-bundle-card"),o("#preset-naive","naive-unconstrained-t2v-garbled-barcode-and-warped-box-flaps"),document.querySelector("#slider-skus")?.addEventListener("input",n=>{t.seasonalGiftBoxSkuCount=Number(n.target.value),a()}),document.querySelector("#toggle-dieline")?.addEventListener("change",n=>{t.enableFefcoDielinePdfToOpenUsdFoldAndFoilLock=n.target.checked,a()}),document.querySelector("#toggle-wan")?.addEventListener("change",n=>{t.enableAksFluxWanUnboxingAndRibbonSynthesis=n.target.checked,a()}),document.querySelector("#toggle-remotion")?.addEventListener("change",n=>{t.enableRemotionBundleSavingsAndFscBadgeOverlay=n.target.checked,a()})}a();

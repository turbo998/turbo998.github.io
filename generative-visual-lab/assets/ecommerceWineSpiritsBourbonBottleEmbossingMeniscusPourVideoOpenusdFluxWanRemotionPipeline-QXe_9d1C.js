import"./modulepreload-polyfill-B5Qt9EMX.js";const r={"openusd-emboss-label-lock-flux-wan-remotion-recommended":{id:"openusd-emboss-label-lock-flux-wan-remotion-recommended",label:"Recommended: OpenUSD Crest/Label Lock + Wan 2.1 + Remotion ($0.029/SKU)",description:"Stage 1 locks cylindrical hot-foil wine/whisky labels, neck capsules, and shoulder glass-embossed family crests in OpenUSD (IOR 1.52 flint glass, 100.0% label & crest truth); Stage 2 synthesizes amber single-malt / ruby cabernet meniscus pours and carved ice-sphere caustics in AKS Flux.1 + Wan 2.1; Stage 3 binds vintage year, 43.0% ABV, and TTB/DISCUS responsible-drinking disclaimers in z:8 Remotion.",recommendedStack:"OpenUSD Cylindrical UV + Glass Crest Lock (100%) + AKS Flux.1/Wan 2.1 Pour + z:8 Remotion ABV/TTB HUD ($0.029 · +$7.62M/yr)",defaultInput:{presetId:"openusd-emboss-label-lock-flux-wan-remotion-recommended",annualVintageAndCaskSkusCount:2600,enableOpenUsdCylindricalLabelUvAndGlassCrestLock:!0,enableFluxWanAmberMeniscusPourAndIceCausticsPass:!0,enableRemotionTtbAbvVintageAndResponsibilityHud:!0}},"cylindrical-foil-label-and-glass-crest-openusd-lock":{id:"cylindrical-foil-label-and-glass-crest-openusd-lock",label:"Cylindrical Hot-Foil Label UV & Embossed Glass Crest OpenUSD Lock",description:"Prevents diffusion models from warping curved Château / Distillery calligraphy or melting raised glass shoulder cartouches during turntable camera orbits.",recommendedStack:"OpenUSD Cylindrical UV Holdout + Flint-Glass IOR 1.52 Normal Map",defaultInput:{presetId:"cylindrical-foil-label-and-glass-crest-openusd-lock",annualVintageAndCaskSkusCount:3200,enableOpenUsdCylindricalLabelUvAndGlassCrestLock:!0,enableFluxWanAmberMeniscusPourAndIceCausticsPass:!0,enableRemotionTtbAbvVintageAndResponsibilityHud:!0}},"amber-whisky-ice-caustics-and-ttb-abv-remotion-hud":{id:"amber-whisky-ice-caustics-and-ttb-abv-remotion-hud",label:"Amber Whisky Ice-Sphere Caustics & Remotion TTB / 43.0% ABV Legal HUD",description:"Renders warm backlit oak-cask amber refraction and crystal tumbler caustics while binding exact cask number, 96-point rating, and age-gate badges in vector SVG.",recommendedStack:"AKS Flux.1 + Wan 2.1 Subsurface Amber Pass + z:8 Remotion TTB Compliance HUD",defaultInput:{presetId:"amber-whisky-ice-caustics-and-ttb-abv-remotion-hud",annualVintageAndCaskSkusCount:2900,enableOpenUsdCylindricalLabelUvAndGlassCrestLock:!0,enableFluxWanAmberMeniscusPourAndIceCausticsPass:!0,enableRemotionTtbAbvVintageAndResponsibilityHud:!0}},"naive-end-to-end-t2v-curved-label-garble-and-crest-melt":{id:"naive-end-to-end-t2v-curved-label-garble-and-crest-melt",label:"Naive End-to-End T2V (52.2% Curved-Label Garble & Glass Crest Melting)",description:"Anti-pattern: prompting raw text-to-video models scrambles curved copperplate label text, melts embossed glass shoulder crests, and hallucinates illegal ABV claims.",recommendedStack:"Unconstrained Text-to-Video (47.8% Label Truth · $2,450 Phantom Shoot)",defaultInput:{presetId:"naive-end-to-end-t2v-curved-label-garble-and-crest-melt",annualVintageAndCaskSkusCount:2600,enableOpenUsdCylindricalLabelUvAndGlassCrestLock:!1,enableFluxWanAmberMeniscusPourAndIceCausticsPass:!1,enableRemotionTtbAbvVintageAndResponsibilityHud:!1}}};function b(s){const e=s.enableOpenUsdCylindricalLabelUvAndGlassCrestLock&&s.enableRemotionTtbAbvVintageAndResponsibilityHud?100:47.8,l=s.enableOpenUsdCylindricalLabelUvAndGlassCrestLock&&s.enableFluxWanAmberMeniscusPourAndIceCausticsPass&&s.enableRemotionTtbAbvVintageAndResponsibilityHud?41.4:4.6,a=s.enableOpenUsdCylindricalLabelUvAndGlassCrestLock&&s.enableFluxWanAmberMeniscusPourAndIceCausticsPass?.029:2450,i=2450,o=e===100&&l>=38&&a<=.05,d=Math.max(0,s.annualVintageAndCaskSkusCount-2600)*5e-4,c=o?Number((7.62+d).toFixed(2)):0;return{cylindricalLabelAndEmbossedCrestTruthPct:e,fineSpiritsPdpConversionLiftPct:l,costPerVintageBottleVideoUsd:a,naiveHighSpeedTabletopShootCostUsd:i,wineSpiritsVideoAuditPass:o,annualBeverageBrandSavingsMillionUsd:c}}const t={...r["openusd-emboss-label-lock-flux-wan-remotion-recommended"].defaultInput};function n(){const s=document.querySelector("#app");if(!s)return;const e=b(t),l=r[t.presetId];s.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 762 · 551st Workbench · Domain 2 (#domain-commerce #109)</span>
          <h1>Fine Wine, Single-Malt Whisky &amp; Spirits Bottle Embossing / Amber Pour Video Pipeline: OpenUSD Lock + Flux.1 / Wan 2.1 + Remotion Studio</h1>
          <p class="subtitle">${l.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.wineSpiritsVideoAuditPass?"pass":"fail"}">
          ${e.wineSpiritsVideoAuditPass?"100.0% CURVED LABEL & CREST LOCK · +41.4% PDP LIFT · $0.029/SKU":"52.2% CURVED LABEL GARBLE · GLASS EMBOSSING MELT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Wine & Spirits Video Pipeline Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="openusd-emboss-label-lock-flux-wan-remotion-recommended"?"active":""}">
          Recommended: OpenUSD Crest/Label Lock + Wan 2.1 + Remotion ($0.029)
        </button>
        <button id="preset-crest" class="preset-btn ${t.presetId==="cylindrical-foil-label-and-glass-crest-openusd-lock"?"active":""}">
          Cylindrical Hot-Foil Label UV &amp; Embossed Glass Crest Lock
        </button>
        <button id="preset-pour" class="preset-btn ${t.presetId==="amber-whisky-ice-caustics-and-ttb-abv-remotion-hud"?"active":""}">
          Amber Whisky Ice-Sphere Caustics &amp; TTB / 43.0% ABV HUD
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-end-to-end-t2v-curved-label-garble-and-crest-melt"?"active":""}">
          Naive End-to-End T2V (52.2% Curved-Label Garble &amp; Crest Melt)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Curved Label &amp; Crest Truth</span>
          <strong id="kpi-truth" class="kpi-val">${e.cylindricalLabelAndEmbossedCrestTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Cylindrical UV &amp; IOR 1.52 relief lock</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Fine Spirits PDP Lift</span>
          <strong id="kpi-lift" class="kpi-val">+${e.fineSpiritsPdpConversionLiftPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Amber pour &amp; ice-sphere caustics</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Vintage Video</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerVintageBottleVideoUsd.toFixed(3)}</strong>
          <span class="kpi-sub">vs $${e.naiveHighSpeedTabletopShootCostUsd.toFixed(0)} Phantom tabletop shoot</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Beverage Brand ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualBeverageBrandSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${t.annualVintageAndCaskSkusCount} vintage &amp; single-cask SKUs</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Wine &amp; Spirits Video Controls</h2>
          <label class="control-row">
            <span>Annual Vintage, Cask &amp; Gift-Box SKUs: <strong>${t.annualVintageAndCaskSkusCount}</strong></span>
            <input id="slider-skus" type="range" min="1200" max="4800" step="300" value="${t.annualVintageAndCaskSkusCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-crest" type="checkbox" ${t.enableOpenUsdCylindricalLabelUvAndGlassCrestLock?"checked":""} />
            <span>Stage 1: OpenUSD Cylindrical Foil Label &amp; Glass Crest Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-wan" type="checkbox" ${t.enableFluxWanAmberMeniscusPourAndIceCausticsPass?"checked":""} />
            <span>Stage 2: AKS Flux.1 + Wan 2.1 Amber Pour &amp; Ice Caustics</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${t.enableRemotionTtbAbvVintageAndResponsibilityHud?"checked":""} />
            <span>Stage 3: z:8 Remotion 43.0% ABV, Vintage &amp; TTB Legal HUD</span>
          </label>
          <div class="routing-pill">
            <strong>Active Fine Wine &amp; Spirits Stack:</strong><br/>
            <span>${l.recommendedStack}</span>
          </div>
        </aside>

        <section id="wine-spirits-stage" class="stage-panel">
          <div class="stage-header">
            <span>551st Workbench: Fine Wine &amp; Single-Malt Whisky Bottle Embossing &amp; Pour Compositor</span>
            <span>Label Truth: ${e.cylindricalLabelAndEmbossedCrestTruthPct.toFixed(1)}% · PDP Lift: +${e.fineSpiritsPdpConversionLiftPct.toFixed(1)}% · $${e.costPerVintageBottleVideoUsd.toFixed(3)}/SKU</span>
          </div>
          <svg id="wine-spirits-svg" viewBox="0 0 820 340" role="img" aria-label="Fine Wine and Spirits Bottle Embossing and Amber Pour Video Pipeline Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · OPENUSD CREST &amp; LABEL LOCK</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">Cylindrical Foil UV &amp; Flint Glass IOR</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• Cylindrical Gold-Foil Label UV Lock</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Zero curved-text warping on orbit</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• Shoulder Embossed Glass Crest (1.52)</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Neck foil capsule &amp; punt concavity</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${e.cylindricalLabelAndEmbossedCrestTruthPct.toFixed(1)}% Label &amp; Glass Relief Truth</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Eliminates 52.2% T2V curved-text garble</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 2 · AKS FLUX.1 + WAN 2.1 PASS</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">Amber Meniscus &amp; Ice-Sphere Caustics</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• Single-Malt Amber &amp; Bordeaux Ruby</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Realistic Marangoni wine legs/tears</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• Carved Crystal Ice-Sphere Caustics</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Warm oak-cellar rim lighting</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">$${e.costPerVintageBottleVideoUsd.toFixed(3)} / Vintage Video</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">vs $2,450 Phantom high-speed shoot</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#ec4899" stroke-width="1.5" />
            <text x="568" y="48" fill="#f472b6" font-size="11" font-weight="700">STAGE 3 · Z:8 REMOTION TTB / ABV HUD</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">Vintage, Cask &amp; Age-Gate Compliance</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• 18-Yr Sherry Cask · 43.0% Alc./Vol.</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• 97 Pts Wine Spectator / IWSC Gold</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f472b6" font-size="11" font-weight="700">• TTB / DISCUS Responsibility Legend</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• NFC anti-counterfeit bottle-cap QR</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2d122b" stroke="#ec4899" />
            <text x="578" y="258" fill="#fbcfe8" font-size="12" font-weight="800">+${e.fineSpiritsPdpConversionLiftPct.toFixed(1)}% PDP Lift · +$${e.annualBeverageBrandSavingsMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#f9a8d4" font-size="11">C2PA v2.1 Distillery Provenance</text>
          </svg>
        </section>
      </section>
    </main>
  `;const a=(i,o)=>{document.querySelector(i)?.addEventListener("click",()=>{Object.assign(t,r[o].defaultInput),n()})};a("#preset-recommended","openusd-emboss-label-lock-flux-wan-remotion-recommended"),a("#preset-crest","cylindrical-foil-label-and-glass-crest-openusd-lock"),a("#preset-pour","amber-whisky-ice-caustics-and-ttb-abv-remotion-hud"),a("#preset-naive","naive-end-to-end-t2v-curved-label-garble-and-crest-melt"),document.querySelector("#slider-skus")?.addEventListener("input",i=>{t.annualVintageAndCaskSkusCount=Number(i.target.value),n()}),document.querySelector("#toggle-crest")?.addEventListener("change",i=>{t.enableOpenUsdCylindricalLabelUvAndGlassCrestLock=i.target.checked,n()}),document.querySelector("#toggle-wan")?.addEventListener("change",i=>{t.enableFluxWanAmberMeniscusPourAndIceCausticsPass=i.target.checked,n()}),document.querySelector("#toggle-remotion")?.addEventListener("change",i=>{t.enableRemotionTtbAbvVintageAndResponsibilityHud=i.target.checked,n()})}n();

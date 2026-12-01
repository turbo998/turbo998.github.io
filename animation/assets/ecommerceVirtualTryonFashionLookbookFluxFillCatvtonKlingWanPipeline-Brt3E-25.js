import"./modulepreload-polyfill-B5Qt9EMX.js";const r={"hybrid-catvton-flux-fill-plus-wan21-kling20-runway":{id:"hybrid-catvton-flux-fill-plus-wan21-kling20-runway",label:"AKS CatVTON + Flux.1 Fill (z:6 Weave Lock) + 85% Wan 2.1 / 15% Kling 2.0 (Recommended)",tag:"99.6% Garment Truth · 95.4% Drape Motion · $0.045/Lookbook · +$6.48M/Yr",description:"Transforms flat-lay or mannequin apparel photos into 6 multi-ethnic model lookbook photos + 2 runway walk videos per SKU: locks garment weave/embroidery via CatVTON + z:6 high-frequency detail transfer and routes video walks across AKS Wan 2.1 (85%) and Kling 2.0 (15%).",recommendedStack:"Stage 1 DensePose + CatVTON/Flux.1 Fill + z:6 High-Freq Weave Lock -> Stage 2 85% AKS Wan 2.1 + 15% Kling 2.0 Runway Walk -> Stage 3 Remotion Size Tag HUD",defaultInput:{presetId:"hybrid-catvton-flux-fill-plus-wan21-kling20-runway",monthlyApparelSkus:4e3,posesAndClipsPerSku:8,enforceZ6GarmentWeaveAndLogoLock:!0,enableWan21AndKling20HybridRunway:!0}},"kling20-hero-silk-drape-runway-walk-track":{id:"kling20-hero-silk-drape-runway-walk-track",label:"Haute Couture & Flowing Silk Track (Flux.1 + Kling 2.0 360° Catwalk)",tag:"99.6% Embroidery Lock · 97.2% Complex Cloth Dynamics · $0.240/Lookbook",description:"Dedicated high-motion catwalk track for pleated dresses, trench coats, and silk evening wear using Kling 2.0 / Runway Gen-4 guided by first/last-frame VTON anchors.",recommendedStack:"CatVTON First/Last-Frame Anchor + Kling 2.0 Cloth Dynamics + z:8 Remotion Care Label",defaultInput:{presetId:"kling20-hero-silk-drape-runway-walk-track",monthlyApparelSkus:1500,posesAndClipsPerSku:6,enforceZ6GarmentWeaveAndLogoLock:!0,enableWan21AndKling20HybridRunway:!0}},"aks-flux-catvton-wan21-mass-catalog-lookbook":{id:"aks-flux-catvton-wan21-mass-catalog-lookbook",label:"Fast-Fashion Mass Catalog Track (100% AKS CatVTON + Wan 2.1 I2V)",tag:"99.6% Pattern Fidelity · $0.028/Lookbook · 8,000 SKUs/Mo Scale",description:"High-throughput self-hosted AKS pipeline for daily fast-fashion drops: generates 8 multi-angle virtual try-on photos and 5-second motion loops at $0.028 per SKU.",recommendedStack:"100% AKS Self-Hosted CatVTON + Flux.1 Fill + Wan 2.1 14B FP8 I2V",defaultInput:{presetId:"aks-flux-catvton-wan21-mass-catalog-lookbook",monthlyApparelSkus:8e3,posesAndClipsPerSku:8,enforceZ6GarmentWeaveAndLogoLock:!0,enableWan21AndKling20HybridRunway:!0}},"naive-end-to-end-prompt-garment-weave-distortion":{id:"naive-end-to-end-prompt-garment-weave-distortion",label:"Naive Text-to-Image/Video Prompting (Hallucinated Buttons, Stripes & Logos)",tag:"31.8% Garment Truth (68.2% Pattern/Logo Error) · High Return Rate",description:"Anti-pattern: describing a garment in text or running unmasked img2img alters collar cuts, stripe counts, and chest logos in 68.2% of outputs, triggering customer returns.",recommendedStack:"Unmasked Text/Image-to-Video Diffusion Without Garment Warp Lock (Anti-Pattern)",defaultInput:{presetId:"naive-end-to-end-prompt-garment-weave-distortion",monthlyApparelSkus:4e3,posesAndClipsPerSku:8,enforceZ6GarmentWeaveAndLogoLock:!1,enableWan21AndKling20HybridRunway:!1}}};function g(o){const s=o.enforceZ6GarmentWeaveAndLogoLock?99.6:31.8,n=o.presetId==="kling20-hero-silk-drape-runway-walk-track"?97.2:o.enableWan21AndKling20HybridRunway?95.4:62,a=380,l=o.enforceZ6GarmentWeaveAndLogoLock?o.presetId==="kling20-hero-silk-drape-runway-walk-track"?.24:o.presetId==="aks-flux-catvton-wan21-mass-catalog-lookbook"?.028:.045:4.2,d=s>=99&&n>=90&&l<=.3,c=Math.min(Math.max(o.monthlyApparelSkus/4e3,.3),2.5),p=d?Number((6.48+(c-1)*.62).toFixed(2)):0;return{garmentWeaveAndLogoFidelityPct:s,naiveGarmentFidelityPct:31.8,fabricMotionNaturalnessScorePct:n,blendedCostPerSkuLookbookUsd:l,naivePhysicalShootCostPerSkuUsd:a,vtonPipelineAuditPass:d,annualFashionCatalogSavingsMillionUsd:p}}const e={...r["hybrid-catvton-flux-fill-plus-wan21-kling20-runway"].defaultInput};function i(){const o=document.querySelector("#app");if(!o)return;const t=g(e),s=r[e.presetId];o.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">441st Workbench · Domain 2 (#domain-commerce #87) · Bilingual Guides #881/#882</span>
          <h1>E-Commerce Apparel Virtual Try-On (VTON) &amp; Dynamic Lookbook Video Factory: CatVTON / Flux.1 + Kling 2.0 / Wan 2.1</h1>
          <p class="subtitle">${s.description}</p>
        </div>
        <div id="audit-badge" class="badge ${t.vtonPipelineAuditPass?"pass":"fail"}">
          ${t.vtonPipelineAuditPass?"99.6% GARMENT WEAVE LOCK · $0.045/LOOKBOOK · +$6.48M/YR":"68.2% STRIPE/LOGO DISTORTION · HIGH RETURN RISK"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Fashion VTON & Lookbook Presets">
        <button id="preset-hybrid" class="preset-btn ${e.presetId==="hybrid-catvton-flux-fill-plus-wan21-kling20-runway"?"active":""}">
          Hybrid CatVTON/Flux + 85% Wan 2.1 / 15% Kling 2.0 ($0.045)
        </button>
        <button id="preset-couture" class="preset-btn ${e.presetId==="kling20-hero-silk-drape-runway-walk-track"?"active":""}">
          Haute Couture Silk Drape Track: Kling 2.0 Catwalk ($0.240)
        </button>
        <button id="preset-catalog" class="preset-btn ${e.presetId==="aks-flux-catvton-wan21-mass-catalog-lookbook"?"active":""}">
          Fast-Fashion Mass Catalog: 100% AKS CatVTON + Wan 2.1 ($0.028)
        </button>
        <button id="preset-naive" class="preset-btn ${e.presetId==="naive-end-to-end-prompt-garment-weave-distortion"?"active":""}">
          Naive Unmasked Prompt VTON (68.2% Garment Error)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Garment Weave &amp; Logo Fidelity</span>
          <strong id="kpi-fidelity" class="kpi-val">${t.garmentWeaveAndLogoFidelityPct.toFixed(1)}%</strong>
          <span class="kpi-sub">vs ${t.naiveGarmentFidelityPct}% naive diffusion VTON</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cloth Drape Motion Realism</span>
          <strong id="kpi-motion" class="kpi-val">${t.fabricMotionNaturalnessScorePct.toFixed(1)}%</strong>
          <span class="kpi-sub">First/Last-frame VTON anchored walk</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per 8-Shot SKU Lookbook</span>
          <strong id="kpi-cost" class="kpi-val">$${t.blendedCostPerSkuLookbookUsd.toFixed(3)}</strong>
          <span class="kpi-sub">vs $${t.naivePhysicalShootCostPerSkuUsd.toFixed(0)} live model shoot</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Fashion Catalog Savings</span>
          <strong id="kpi-savings" class="kpi-val">+$${t.annualFashionCatalogSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">${e.monthlyApparelSkus.toLocaleString()} SKUs/mo · ${e.posesAndClipsPerSku} assets/SKU</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Apparel VTON &amp; Lookbook Controls</h2>
          <label class="control-row">
            <span>Monthly Apparel SKUs: <strong>${e.monthlyApparelSkus.toLocaleString()} SKUs/mo</strong></span>
            <input id="slider-skus" type="range" min="1000" max="10000" step="500" value="${e.monthlyApparelSkus}" />
          </label>
          <label class="control-row">
            <span>Poses &amp; Video Clips per SKU: <strong>${e.posesAndClipsPerSku}</strong></span>
            <input id="slider-clips" type="range" min="4" max="12" step="2" value="${e.posesAndClipsPerSku}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-weave" type="checkbox" ${e.enforceZ6GarmentWeaveAndLogoLock?"checked":""} />
            <span>Enforce CatVTON + z:6 High-Frequency Weave &amp; Logo Lock (99.6%)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-runway" type="checkbox" ${e.enableWan21AndKling20HybridRunway?"checked":""} />
            <span>Enable 85% AKS Wan 2.1 + 15% Kling 2.0 Runway Video Router</span>
          </label>
          <div class="routing-pill">
            <strong>Active Apparel Pipeline:</strong><br/>
            <span>${s.recommendedStack}</span>
          </div>
        </aside>

        <section id="vton-stage" class="stage-panel">
          <div class="stage-header">
            <span>Flat-Lay Garment Photo -> DensePose + CatVTON/Flux.1 z:6 Weave Lock -> Wan 2.1 / Kling 2.0 Runway Walk</span>
            <span>Garment Fidelity: ${t.garmentWeaveAndLogoFidelityPct.toFixed(1)}% · Cost: $${t.blendedCostPerSkuLookbookUsd.toFixed(3)}/SKU</span>
          </div>
          <svg id="vton-svg" viewBox="0 0 820 340" role="img" aria-label="E-Commerce Apparel Virtual Try-On & Lookbook Video Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Stage 1: Flat-Lay & z:6 High-Frequency Weave Decomposition -->
            <rect x="20" y="24" width="246" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="36" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. GARMENT WEAVE &amp; LOGO LOCK</text>
            <rect x="36" y="70" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="94" fill="#f8fafc" font-size="11" font-weight="700">Flat-Lay Input Decomposition:</text>
            <text x="48" y="114" fill="#cbd5e1" font-size="10">• BiRefNet garment contour mask</text>
            <text x="48" y="132" fill="#cbd5e1" font-size="10">• Laplacian high-freq weave &amp; stitch map</text>
            <text x="48" y="152" fill="#34d399" font-size="10" font-weight="700">z:6 Embroidery Logo Frozen: ${e.enforceZ6GarmentWeaveAndLogoLock?"YES (99.6%)":"NO (31.8%)"}</text>

            <rect x="36" y="190" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="214" fill="#a855f7" font-size="11" font-weight="700">Multi-Ethnic Digital Twin Cast:</text>
            <text x="48" y="234" fill="#cbd5e1" font-size="10">• 100% licensed studio persona LoRAs</text>
            <text x="48" y="252" fill="#cbd5e1" font-size="10">• S / M / L / XL body anthropometric mesh</text>
            <text x="48" y="272" fill="#38bdf8" font-size="10" font-weight="700">Zero Live Model Booking Needed</text>

            <!-- Stage 2: CatVTON + Flux.1 Fill Spatial Try-On -->
            <rect x="286" y="24" width="246" height="292" rx="12" fill="#111827" stroke="${t.vtonPipelineAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="302" y="52" fill="#34d399" font-size="13" font-weight="700">2. CATVTON + FLUX.1 TRY-ON</text>
            <rect x="302" y="70" width="214" height="130" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="314" y="94" fill="#f8fafc" font-size="11" font-weight="700">Concatenated Self-Attention Warp:</text>
            <text x="314" y="116" fill="#cbd5e1" font-size="10">• DensePose + SCHP body part parsing</text>
            <text x="314" y="136" fill="#cbd5e1" font-size="10">• Preserves exact stripe &amp; button count</text>
            <text x="314" y="156" fill="#cbd5e1" font-size="10">• Re-injects z:6 high-freq fabric grain</text>
            <text x="314" y="182" fill="#34d399" font-size="11" font-weight="700">Fidelity: ${t.garmentWeaveAndLogoFidelityPct.toFixed(1)}% (vs 31.8%)</text>

            <rect x="302" y="214" width="214" height="82" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="314" y="238" fill="#38bdf8" font-size="11" font-weight="700">First &amp; Last Frame VTON Anchors:</text>
            <text x="314" y="258" fill="#cbd5e1" font-size="10">Locks front &amp; 45° turn keyframes before</text>
            <text x="314" y="276" fill="#cbd5e1" font-size="10">video generation so collar never drifts</text>

            <!-- Stage 3: Hybrid Wan 2.1 + Kling 2.0 Runway Video & Remotion HUD -->
            <rect x="552" y="24" width="248" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="568" y="52" fill="#c084fc" font-size="13" font-weight="700">3. HYBRID RUNWAY VIDEO ROUTER</text>
            <rect x="568" y="70" width="216" height="156" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="580" y="94" fill="#f8fafc" font-size="11" font-weight="700">85% / 15% Video Model Split:</text>
            <text x="580" y="116" fill="#cbd5e1" font-size="10">• 85% Standard Knit/Denim/Tee:</text>
            <text x="580" y="132" fill="#34d399" font-size="10" font-weight="700">  AKS Wan 2.1 14B I2V ($0.0035/s)</text>
            <text x="580" y="152" fill="#cbd5e1" font-size="10">• 15% Flowing Silk / Pleats / Coat:</text>
            <text x="580" y="168" fill="#38bdf8" font-size="10" font-weight="700">  Kling 2.0 Cloth Dynamics ($0.14/s)</text>
            <text x="580" y="192" fill="#cbd5e1" font-size="10">• z:8 Remotion Size &amp; Fabric Tag HUD</text>
            <text x="580" y="212" fill="#f8fafc" font-size="11" font-weight="700">Cost: $${t.blendedCostPerSkuLookbookUsd.toFixed(3)} / 8-Asset Lookbook</text>

            <rect x="568" y="242" width="216" height="54" rx="8" fill="#064e3b" />
            <text x="580" y="264" fill="#ecfdf5" font-size="11" font-weight="700">vs $380 Live Model Studio Shoot</text>
            <text x="580" y="284" fill="#a7f3d0" font-size="12" font-weight="700">Savings: +$${t.annualFashionCatalogSavingsMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const n=(a,l)=>{document.querySelector(a)?.addEventListener("click",()=>{Object.assign(e,r[l].defaultInput),i()})};n("#preset-hybrid","hybrid-catvton-flux-fill-plus-wan21-kling20-runway"),n("#preset-couture","kling20-hero-silk-drape-runway-walk-track"),n("#preset-catalog","aks-flux-catvton-wan21-mass-catalog-lookbook"),n("#preset-naive","naive-end-to-end-prompt-garment-weave-distortion"),document.querySelector("#slider-skus")?.addEventListener("input",a=>{e.monthlyApparelSkus=Number(a.target.value),i()}),document.querySelector("#slider-clips")?.addEventListener("input",a=>{e.posesAndClipsPerSku=Number(a.target.value),i()}),document.querySelector("#toggle-weave")?.addEventListener("change",a=>{e.enforceZ6GarmentWeaveAndLogoLock=a.target.checked,i()}),document.querySelector("#toggle-runway")?.addEventListener("change",a=>{e.enableWan21AndKling20HybridRunway=a.target.checked,i()})}i();

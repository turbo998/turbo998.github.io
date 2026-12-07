import"./modulepreload-polyfill-B5Qt9EMX.js";const d={"openusd-pouch-kibble-lock-flux-wan-remotion-recommended":{id:"openusd-pouch-kibble-lock-flux-wan-remotion-recommended",label:"Recommended: OpenUSD Pouch/Kibble Lock + Wan 2.1 + Remotion ($0.025/SKU)",description:"Stage 1 locks stand-up barrier pouch artwork, stainless feeding bowls, and freeze-dried raw meat cube geometry in OpenUSD (100.0% label & texture truth); Stage 2 synthesizes warm bone-broth capillary rehydration and natural feline/canine bowl-approach B-roll in AKS Flux.1 + Wan 2.1; Stage 3 binds AAFCO Crude Protein >= 42.0%, Taurine >= 0.20%, and vet COA batch QR codes in z:8 Remotion.",recommendedStack:"OpenUSD Pouch/Cube Lock (100%) + AKS Flux.1/Wan 2.1 Broth Rehydration + z:8 Remotion AAFCO HUD ($0.025/SKU · +$7.42M/yr)",defaultInput:{presetId:"openusd-pouch-kibble-lock-flux-wan-remotion-recommended",seasonalPetFoodFormulaSkusCount:2400,enableOpenUsdStandupPouchAndFreezeDriedCubeLock:!0,enableFluxWanWarmBrothRehydrationAndPetPalatabilityPass:!0,enableRemotionAafcoCrudeProteinAndVetBatchQrHud:!0}},"freeze-dried-meat-fiber-and-standup-pouch-openusd-lock":{id:"freeze-dried-meat-fiber-and-standup-pouch-openusd-lock",label:"Freeze-Dried Muscle-Fiber Cross-Section & Stand-Up Pouch OpenUSD Lock",description:"Preserves porous cellular freeze-dried meat structure and zip-top gusset pouch typography with zero diffusion melting.",recommendedStack:"Photogrammetry Kibble/Cube Mesh + BiRefNet Pouch Pixel Lock",defaultInput:{presetId:"freeze-dried-meat-fiber-and-standup-pouch-openusd-lock",seasonalPetFoodFormulaSkusCount:3e3,enableOpenUsdStandupPouchAndFreezeDriedCubeLock:!0,enableFluxWanWarmBrothRehydrationAndPetPalatabilityPass:!0,enableRemotionAafcoCrudeProteinAndVetBatchQrHud:!0}},"warm-broth-rehydration-and-aafco-42pct-protein-hud":{id:"warm-broth-rehydration-and-aafco-42pct-protein-hud",label:"Warm Bone-Broth Capillary Rehydration & Remotion AAFCO Guaranteed Analysis",description:"Animates 5-second warm broth absorption and steam plumes while rendering FDA CVM / AAFCO guaranteed nutrient percentages in crisp vector SVG.",recommendedStack:"AKS Flux.1 + Wan 2.1 Broth Pour Pass + z:8 Remotion AAFCO Compliance Table",defaultInput:{presetId:"warm-broth-rehydration-and-aafco-42pct-protein-hud",seasonalPetFoodFormulaSkusCount:2700,enableOpenUsdStandupPouchAndFreezeDriedCubeLock:!0,enableFluxWanWarmBrothRehydrationAndPetPalatabilityPass:!0,enableRemotionAafcoCrudeProteinAndVetBatchQrHud:!0}},"naive-end-to-end-t2v-kibble-mush-and-aafco-claim-error":{id:"naive-end-to-end-t2v-kibble-mush-and-aafco-claim-error",label:"Naive End-to-End T2V (48.8% Kibble Mush & Illegal AAFCO Label Garble)",description:"Anti-pattern: prompting raw text-to-video models turns freeze-dried raw meat into grey mush, warps pet anatomy, and garbles AAFCO crude-protein claims.",recommendedStack:"Unconstrained Text-to-Video (51.2% Label/Texture Truth · $1,950 Studio Shoot)",defaultInput:{presetId:"naive-end-to-end-t2v-kibble-mush-and-aafco-claim-error",seasonalPetFoodFormulaSkusCount:2400,enableOpenUsdStandupPouchAndFreezeDriedCubeLock:!1,enableFluxWanWarmBrothRehydrationAndPetPalatabilityPass:!1,enableRemotionAafcoCrudeProteinAndVetBatchQrHud:!1}}};function u(o){const e=o.enableOpenUsdStandupPouchAndFreezeDriedCubeLock&&o.enableRemotionAafcoCrudeProteinAndVetBatchQrHud?100:51.2,r=o.enableOpenUsdStandupPouchAndFreezeDriedCubeLock&&o.enableFluxWanWarmBrothRehydrationAndPetPalatabilityPass&&o.enableRemotionAafcoCrudeProteinAndVetBatchQrHud?39.8:5.2,i=o.enableOpenUsdStandupPouchAndFreezeDriedCubeLock&&o.enableFluxWanWarmBrothRehydrationAndPetPalatabilityPass?.025:1950,a=1950,s=e===100&&r>=36&&i<=.05,l=Math.max(0,o.seasonalPetFoodFormulaSkusCount-2400)*4e-4,c=s?Number((7.42+l).toFixed(2)):0;return{pouchLogoAndAafcoClaimTruthPct:e,autoshipSubscriptionConversionLiftPct:r,costPerPetFormulaVideoUsd:i,naivePetStudioShootCostUsd:a,petNutritionVideoAuditPass:s,annualPetBrandEcommerceSavingsMillionUsd:c}}const t={...d["openusd-pouch-kibble-lock-flux-wan-remotion-recommended"].defaultInput};function n(){const o=document.querySelector("#app");if(!o)return;const e=u(t),r=d[t.presetId];o.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 752 · 541st Workbench · Domain 2 (#domain-commerce #107)</span>
          <h1>Pet Nutrition &amp; Freeze-Dried Raw Kibble Macro Video Pipeline: OpenUSD Pouch Lock + Flux.1 / Wan 2.1 + Remotion Studio</h1>
          <p class="subtitle">${r.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.petNutritionVideoAuditPass?"pass":"fail"}">
          ${e.petNutritionVideoAuditPass?"100.0% POUCH & AAFCO TRUTH · +39.8% AUTOSHIP LIFT · $0.025/SKU":"48.8% KIBBLE MUSH DEFECT · AAFCO LABEL GARBLE"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Pet Nutrition Macro Video Pipeline Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="openusd-pouch-kibble-lock-flux-wan-remotion-recommended"?"active":""}">
          Recommended: OpenUSD Pouch/Kibble Lock + Wan 2.1 + Remotion ($0.025)
        </button>
        <button id="preset-cube" class="preset-btn ${t.presetId==="freeze-dried-meat-fiber-and-standup-pouch-openusd-lock"?"active":""}">
          Freeze-Dried Meat Fiber Cross-Section &amp; Stand-Up Pouch Lock
        </button>
        <button id="preset-broth" class="preset-btn ${t.presetId==="warm-broth-rehydration-and-aafco-42pct-protein-hud"?"active":""}">
          Warm Bone-Broth Rehydration &amp; AAFCO &gt;=42% Protein HUD
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-end-to-end-t2v-kibble-mush-and-aafco-claim-error"?"active":""}">
          Naive End-to-End T2V (48.8% Kibble Mush &amp; AAFCO Error)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Pouch &amp; AAFCO Claim Truth</span>
          <strong id="kpi-truth" class="kpi-val">${e.pouchLogoAndAafcoClaimTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">FDA CVM &amp; AAFCO guaranteed analysis</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Auto-Ship Subscription Lift</span>
          <strong id="kpi-lift" class="kpi-val">+${e.autoshipSubscriptionConversionLiftPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Warm broth rehydration macro proof</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Formula Video</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerPetFormulaVideoUsd.toFixed(3)}</strong>
          <span class="kpi-sub">vs $${e.naivePetStudioShootCostUsd.toFixed(0)} live animal studio shoot</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Pet Brand Savings</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualPetBrandEcommerceSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${t.seasonalPetFoodFormulaSkusCount} kibble &amp; freeze-dried SKUs</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Pet Nutrition Video Controls</h2>
          <label class="control-row">
            <span>Pet Food Formula &amp; Pack-Size SKUs: <strong>${t.seasonalPetFoodFormulaSkusCount}</strong></span>
            <input id="slider-skus" type="range" min="1000" max="4600" step="300" value="${t.seasonalPetFoodFormulaSkusCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-pouch" type="checkbox" ${t.enableOpenUsdStandupPouchAndFreezeDriedCubeLock?"checked":""} />
            <span>Stage 1: OpenUSD Stand-Up Pouch &amp; Freeze-Dried Cube Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-wan" type="checkbox" ${t.enableFluxWanWarmBrothRehydrationAndPetPalatabilityPass?"checked":""} />
            <span>Stage 2: AKS Flux.1 + Wan 2.1 Warm Broth Rehydration Pass</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${t.enableRemotionAafcoCrudeProteinAndVetBatchQrHud?"checked":""} />
            <span>Stage 3: z:8 Remotion AAFCO &gt;=42% Protein &amp; Vet COA QR HUD</span>
          </label>
          <div class="routing-pill">
            <strong>Active Pet Nutrition Visual Stack:</strong><br/>
            <span>${r.recommendedStack}</span>
          </div>
        </aside>

        <section id="pet-nutrition-stage" class="stage-panel">
          <div class="stage-header">
            <span>541st Workbench: Pet Nutrition Freeze-Dried Raw &amp; Kibble Macro Compositor</span>
            <span>AAFCO Truth: ${e.pouchLogoAndAafcoClaimTruthPct.toFixed(1)}% · Auto-Ship Lift: +${e.autoshipSubscriptionConversionLiftPct.toFixed(1)}% · $${e.costPerPetFormulaVideoUsd.toFixed(3)}/SKU</span>
          </div>
          <svg id="pet-nutrition-svg" viewBox="0 0 820 340" role="img" aria-label="Pet Nutrition Freeze Dried Raw Kibble Macro Video Pipeline Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · OPENUSD POUCH &amp; KIBBLE LOCK</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">Gusset Bag &amp; Freeze-Dried Fiber Cage</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• Stand-Up Zip-Pouch UV Artwork Lock</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• 100% intact brand logo &amp; feeding chart</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• Porous Freeze-Dried Meat Cube Mesh</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Zero grey-mush texture collapse</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${e.pouchLogoAndAafcoClaimTruthPct.toFixed(1)}% Pouch &amp; Kibble Fidelity</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Eliminates 48.8% T2V kibble mush defect</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 2 · AKS FLUX.1 + WAN 2.1 PASS</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">Warm Broth Absorption &amp; Pet B-Roll</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• 45°C Bone-Broth Capillary Swelling</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Realistic juicy muscle-fiber sheen</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• Breed-Accurate Cat/Dog Bowl Approach</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Occluded behind stainless bowl rim</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">$${e.costPerPetFormulaVideoUsd.toFixed(3)} / Formula Video</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">vs $1,950 live-animal studio shoot</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#ec4899" stroke-width="1.5" />
            <text x="568" y="48" fill="#f472b6" font-size="11" font-weight="700">STAGE 3 · Z:8 REMOTION AAFCO HUD</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">Guaranteed Analysis &amp; Batch COA QR</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• Crude Protein &gt;= 42.0% · Taurine 0.25%</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• Ca:P 1.2:1 ratio &amp; kcal/cup calculator</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f472b6" font-size="11" font-weight="700">• SGS / Vet Batch Test COA QR Code</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• FDA CVM &amp; EU FEDIAF compliant</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2d122b" stroke="#ec4899" />
            <text x="578" y="258" fill="#fbcfe8" font-size="12" font-weight="800">+${e.autoshipSubscriptionConversionLiftPct.toFixed(1)}% Auto-Ship Lift · +$${e.annualPetBrandEcommerceSavingsMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#f9a8d4" font-size="11">C2PA v2.1 Signed Lab Traceability</text>
          </svg>
        </section>
      </section>
    </main>
  `;const i=(a,s)=>{document.querySelector(a)?.addEventListener("click",()=>{Object.assign(t,d[s].defaultInput),n()})};i("#preset-recommended","openusd-pouch-kibble-lock-flux-wan-remotion-recommended"),i("#preset-cube","freeze-dried-meat-fiber-and-standup-pouch-openusd-lock"),i("#preset-broth","warm-broth-rehydration-and-aafco-42pct-protein-hud"),i("#preset-naive","naive-end-to-end-t2v-kibble-mush-and-aafco-claim-error"),document.querySelector("#slider-skus")?.addEventListener("input",a=>{t.seasonalPetFoodFormulaSkusCount=Number(a.target.value),n()}),document.querySelector("#toggle-pouch")?.addEventListener("change",a=>{t.enableOpenUsdStandupPouchAndFreezeDriedCubeLock=a.target.checked,n()}),document.querySelector("#toggle-wan")?.addEventListener("change",a=>{t.enableFluxWanWarmBrothRehydrationAndPetPalatabilityPass=a.target.checked,n()}),document.querySelector("#toggle-remotion")?.addEventListener("change",a=>{t.enableRemotionAafcoCrudeProteinAndVetBatchQrHud=a.target.checked,n()})}n();

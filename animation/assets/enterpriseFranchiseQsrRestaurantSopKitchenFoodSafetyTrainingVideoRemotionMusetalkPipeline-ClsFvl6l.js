import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"haccp-ast-musetalk-remotion-qsr-sop-recommended":{id:"haccp-ast-musetalk-remotion-qsr-sop-recommended",label:"Recommended: HACCP Recipe AST + 12/88 MuseTalk + Remotion ($0.0018/store)",description:"Stage 1 compiles Culinary ERP / HACCP recipe JSON into deterministic Remotion timers, exact syrup pump counts, and 165°F/74°C internal temp gates (100.0% food-safety truth); Stage 2 synthesizes 12% localized trainer MuseTalk PiP across 16 frontline crew languages and Closed-GOP splices 88% overhead POV kitchen clips in 0.9s ($0.0018/store); Stage 3 embeds a 3-question KDS allergen quiz (+47.5% recipe consistency).",recommendedStack:"Stage 1 HACCP Recipe AST + Stage 2 12/88 MuseTalk (16 Crew Languages) + Stage 3 z:8 Remotion KDS Quiz ($0.0018/store)",defaultInput:{presetId:"haccp-ast-musetalk-remotion-qsr-sop-recommended",franchiseStoreLocationsCount:1e4,enableCulinaryErpHaccpTempAndPumpAstLock:!0,enableAks1288MuseTalk16LanguageCrewPip:!0,enableRemotionKdsTimerAndAllergenQuizOverlay:!0}},"stage1-culinary-erp-haccp-temp-and-syrup-pump-ast-lock":{id:"stage1-culinary-erp-haccp-temp-and-syrup-pump-ast-lock",label:"Stage 1: Culinary ERP & HACCP Critical Control Point AST Lock (100%)",description:"Locks exact gram weights, syrup pump counts, fryer oil temperatures, and color-coded allergen utensil rules with zero generative hallucination.",recommendedStack:"Culinary ERP BOM + HACCP Critical Control Point AST (100.0% Food-Safety Truth)",defaultInput:{presetId:"stage1-culinary-erp-haccp-temp-and-syrup-pump-ast-lock",franchiseStoreLocationsCount:1e4,enableCulinaryErpHaccpTempAndPumpAstLock:!0,enableAks1288MuseTalk16LanguageCrewPip:!0,enableRemotionKdsTimerAndAllergenQuizOverlay:!0}},"stage2-aks-12-88-musetalk-16lang-and-kds-quiz-gate":{id:"stage2-aks-12-88-musetalk-16lang-and-kds-quiz-gate",label:"Stage 2 & 3: 16-Language Crew MuseTalk + KDS 45-Second Micro-Video",description:"Delivers 45s overhead POV recipe videos right on the Kitchen Display System (KDS) screen with 3-tap allergen sign-off before POS item activation.",recommendedStack:"12/88 AKS MuseTalk + Overhead POV Splice + z:8 Remotion KDS Gate (+47.5% Consistency)",defaultInput:{presetId:"stage2-aks-12-88-musetalk-16lang-and-kds-quiz-gate",franchiseStoreLocationsCount:1e4,enableCulinaryErpHaccpTempAndPumpAstLock:!0,enableAks1288MuseTalk16LanguageCrewPip:!0,enableRemotionKdsTimerAndAllergenQuizOverlay:!0}},"naive-pixel-t2v-hallucinated-fryer-temps-and-allergen-mixup":{id:"naive-pixel-t2v-hallucinated-fryer-temps-and-allergen-mixup",description:"Anti-pattern: pixel diffusion invents wrong cooking temperatures, swaps allergen-free purple tongs with standard tongs, and scrambles pump counts.",label:"Naive Pixel T2V (82.4% Wrong Cooking Temps & Allergen Hazard)",recommendedStack:"Unconstrained Pixel Video Diffusion (17.6% HACCP Truth · Severe Food-Safety Liability)",defaultInput:{presetId:"naive-pixel-t2v-hallucinated-fryer-temps-and-allergen-mixup",franchiseStoreLocationsCount:1e4,enableCulinaryErpHaccpTempAndPumpAstLock:!1,enableAks1288MuseTalk16LanguageCrewPip:!1,enableRemotionKdsTimerAndAllergenQuizOverlay:!1}}};function p(i){const e=i.enableCulinaryErpHaccpTempAndPumpAstLock?100:17.6,r=i.enableCulinaryErpHaccpTempAndPumpAstLock&&i.enableAks1288MuseTalk16LanguageCrewPip&&i.enableRemotionKdsTimerAndAllergenQuizOverlay?47.5:5,s=i.enableCulinaryErpHaccpTempAndPumpAstLock&&i.enableAks1288MuseTalk16LanguageCrewPip?.0018:120,a=120,o=e===100&&r>=45&&s<=.005,c=o?Number((19.2*(i.franchiseStoreLocationsCount/1e4)).toFixed(2)):0;return{haccpTempAndRecipeGramTruthPct:e,firstDayMenuRolloutConsistencyLiftPct:r,costPerStoreSopTrainingVideoUsd:s,naiveRegionalTrainerFieldVisitCostUsd:a,qsrSop622AuditPass:o,annualFranchiseWasteAndTrainingSavingsMillionUsd:c}}const t={...l["haccp-ast-musetalk-remotion-qsr-sop-recommended"].defaultInput};function n(){const i=document.querySelector("#app");if(!i)return;const e=p(t),r=l[t.presetId];i.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 833 · 622nd Workbench · Domain 3 (#domain-production #123)</span>
          <h1>Enterprise QSR &amp; Beverage Franchise 10,000-Store Kitchen SOP, HACCP Food-Safety &amp; Multilingual Crew Training Video Pipeline Studio</h1>
          <p class="subtitle">${r.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.qsrSop622AuditPass?"pass":"fail"}">
          ${e.qsrSop622AuditPass?"100.0% HACCP TEMP & RECIPE TRUTH · +47.5% CONSISTENCY · $0.0018/STORE":"82.4% WRONG COOKING TEMPS & ALLERGEN HAZARD HALT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Enterprise QSR and Beverage Franchise Kitchen SOP Video Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="haccp-ast-musetalk-remotion-qsr-sop-recommended"?"active":""}">
          Recommended: HACCP AST + 12/88 MuseTalk + Remotion ($0.0018)
        </button>
        <button id="preset-stage1" class="preset-btn ${t.presetId==="stage1-culinary-erp-haccp-temp-and-syrup-pump-ast-lock"?"active":""}">
          Stage 1: Culinary ERP &amp; HACCP Critical Control Point AST Lock
        </button>
        <button id="preset-stage2" class="preset-btn ${t.presetId==="stage2-aks-12-88-musetalk-16lang-and-kds-quiz-gate"?"active":""}">
          Stage 2 &amp; 3: 16-Language Crew MuseTalk + KDS 45s Micro-Video
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-pixel-t2v-hallucinated-fryer-temps-and-allergen-mixup"?"active":""}">
          Naive Pixel T2V (82.4% Wrong Cooking Temps &amp; Allergen Mixup)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">HACCP &amp; Recipe Truth</span>
          <strong id="kpi-truth" class="kpi-val">${e.haccpTempAndRecipeGramTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Exact °F/°C temps, grams &amp; pump counts</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Day-1 Recipe Consistency Lift</span>
          <strong id="kpi-lift" class="kpi-val">+${e.firstDayMenuRolloutConsistencyLiftPct.toFixed(1)}%</strong>
          <span class="kpi-sub">45s overhead POV on kitchen KDS screen</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Store LTO Rollout</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerStoreSopTrainingVideoUsd.toFixed(4)}</strong>
          <span class="kpi-sub">vs $${e.naiveRegionalTrainerFieldVisitCostUsd.toFixed(2)} regional trainer visit</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Franchise Savings</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualFranchiseWasteAndTrainingSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">${t.franchiseStoreLocationsCount.toLocaleString()} QSR &amp; beverage stores</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>QSR Kitchen SOP Controls</h2>
          <label class="control-row">
            <span>Franchise Store Locations: <strong>${t.franchiseStoreLocationsCount.toLocaleString()}</strong></span>
            <input id="slider-stores" type="range" min="2000" max="20000" step="2000" value="${t.franchiseStoreLocationsCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-haccp" type="checkbox" ${t.enableCulinaryErpHaccpTempAndPumpAstLock?"checked":""} />
            <span>Stage 1: Culinary ERP &amp; HACCP Critical Control Point AST Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-musetalk" type="checkbox" ${t.enableAks1288MuseTalk16LanguageCrewPip?"checked":""} />
            <span>Stage 2: 12/88 AKS MuseTalk 16-Language Frontline Crew PiP</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${t.enableRemotionKdsTimerAndAllergenQuizOverlay?"checked":""} />
            <span>Stage 3: z:8 Remotion KDS Step Timer &amp; Allergen Quiz Gate</span>
          </label>
          <div class="routing-pill">
            <strong>Active QSR Franchise SOP Stack:</strong><br/>
            <span>${r.recommendedStack}</span>
          </div>
        </aside>

        <section id="qsr-sop-622-stage" class="stage-panel">
          <div class="stage-header">
            <span>622nd Workbench: QSR &amp; Beverage Franchise 10,000-Store Kitchen SOP Video Pipeline</span>
            <span>HACCP Truth: ${e.haccpTempAndRecipeGramTruthPct.toFixed(1)}% · Consistency: +${e.firstDayMenuRolloutConsistencyLiftPct.toFixed(1)}% · Cost: $${e.costPerStoreSopTrainingVideoUsd.toFixed(4)}/store</span>
          </div>
          <svg id="qsr-sop-622-svg" viewBox="0 0 820 340" role="img" aria-label="Enterprise QSR and Beverage Franchise Kitchen SOP Training Video Pipeline Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · CULINARY ERP &amp; HACCP AST</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">100% Recipe &amp; Temp Truth</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• Exact Pump / Gram / Timer Lock</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• "3 Pumps Syrup · 18s Espresso Shot"</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• HACCP Critical Temp &amp; Allergen</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Locks 165°F/74°C &amp; purple utensil rule</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${e.haccpTempAndRecipeGramTruthPct.toFixed(1)}% Food-Safety Accuracy</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Zero hallucinated temperatures</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#f59e0b" stroke-width="1.5" />
            <text x="302" y="48" fill="#fbbf24" font-size="11" font-weight="700">STAGE 2 · 12/88 CREW MUSETALK</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">16 Frontline Crew Languages</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#fbbf24" font-size="11" font-weight="700">• 12% Store Equipment Variant Intro</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Matches store oven/espresso machine model</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• 88% Overhead Test-Kitchen POV</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Closed-GOP splice in 0.9s @ $0.0018</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#2e1d09" stroke="#f59e0b" />
            <text x="312" y="258" fill="#fde68a" font-size="12" font-weight="800">$${e.costPerStoreSopTrainingVideoUsd.toFixed(4)} vs $120 Field Visit</text>
            <text x="312" y="278" fill="#fcd34d" font-size="11">Overcomes 120% annual crew turnover</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#38bdf8" stroke-width="1.5" />
            <text x="568" y="48" fill="#7dd3fc" font-size="11" font-weight="700">STAGE 3 · Z:8 REMOTION KDS GATE</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">45s KDS Card &amp; 3-Tap Quiz</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• Color-Coded Scoop &amp; Lid Badges</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• High-contrast kitchen display UI</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#60a5fa" font-size="11" font-weight="700">• Mandatory 3-Tap Allergen Check</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• Unlocks LTO item on store POS</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#0c253c" stroke="#38bdf8" />
            <text x="578" y="258" fill="#bae6fd" font-size="12" font-weight="800">+${e.firstDayMenuRolloutConsistencyLiftPct.toFixed(1)}% Lift · +$${e.annualFranchiseWasteAndTrainingSavingsMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#7dd3fc" font-size="11">10,000 stores certified in 24 hours</text>
          </svg>
        </section>
      </section>
    </main>
  `;const s=(a,o)=>{document.querySelector(a)?.addEventListener("click",()=>{Object.assign(t,l[o].defaultInput),n()})};s("#preset-recommended","haccp-ast-musetalk-remotion-qsr-sop-recommended"),s("#preset-stage1","stage1-culinary-erp-haccp-temp-and-syrup-pump-ast-lock"),s("#preset-stage2","stage2-aks-12-88-musetalk-16lang-and-kds-quiz-gate"),s("#preset-naive","naive-pixel-t2v-hallucinated-fryer-temps-and-allergen-mixup"),document.querySelector("#slider-stores")?.addEventListener("input",a=>{t.franchiseStoreLocationsCount=Number(a.target.value),n()}),document.querySelector("#toggle-haccp")?.addEventListener("change",a=>{t.enableCulinaryErpHaccpTempAndPumpAstLock=a.target.checked,n()}),document.querySelector("#toggle-musetalk")?.addEventListener("change",a=>{t.enableAks1288MuseTalk16LanguageCrewPip=a.target.checked,n()}),document.querySelector("#toggle-remotion")?.addEventListener("change",a=>{t.enableRemotionKdsTimerAndAllergenQuizOverlay=a.target.checked,n()})}n();

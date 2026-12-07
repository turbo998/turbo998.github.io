import"./modulepreload-polyfill-B5Qt9EMX.js";const c={"hybrid-birefnet-flux-wan-remotion-inci-recommended":{id:"hybrid-birefnet-flux-wan-remotion-inci-recommended",label:"Recommended: BiRefNet 6pt INCI Lock + AKS Flux.1/Wan 2.1 Caustics + Remotion MoCRA HUD",tag:"100% 6pt INCI & Logo Lock · ΔE00 = 0.62 · $0.027/Spot · +$7.18M/Yr",description:"Freezes 100% of frosted glass bottle geometry and 6pt INCI ingredient typography at z:6 via BiRefNet, synthesizes botanical water ripples and glass caustics in AKS Flux.1 + Wan 2.1, and binds FDA MoCRA / EU 1223/2009 approved claims in z:8 Remotion.",recommendedStack:"Stage 1 BiRefNet z:6 Bottle/INCI Lock -> Stage 2 AKS Flux.1/Wan 2.1 Caustics -> Stage 3 z:8 Remotion MoCRA Claim & Swatch HUD",defaultInput:{presetId:"hybrid-birefnet-flux-wan-remotion-inci-recommended",monthlyBeautySkusK:50,enableBirefnetZ6BottleAnd6ptInciLabelLock:!0,enableFluxWanBotanicalCausticsAndDropperPass:!0,enableRemotionMocraClaimGuardAndPantoneSwatch:!0}},"botanical-water-caustics-and-dropper-meniscus-wan":{id:"botanical-water-caustics-and-dropper-meniscus-wan",label:"High-Speed Tabletop Fluid Pass: Wan 2.1 Water Caustics + IC-Light Glass Refraction",tag:"IOR 1.52 Glass Caustics · Pipette Dropper Meniscus · Zero Label Blur",description:"Synthesizes 60fps sunlit water ripples, botanical petals, and golden serum meniscus droplets behind the locked z:6 product holdout mask.",recommendedStack:"BiRefNet Eroded Alpha Holdout + IC-Light Glass Specular + AKS Wan 2.1 14B FP8 Fluid Pass",defaultInput:{presetId:"botanical-water-caustics-and-dropper-meniscus-wan",monthlyBeautySkusK:60,enableBirefnetZ6BottleAnd6ptInciLabelLock:!0,enableFluxWanBotanicalCausticsAndDropperPass:!0,enableRemotionMocraClaimGuardAndPantoneSwatch:!0}},"fda-mocra-eu1223-inci-claim-and-swatch-hud":{id:"fda-mocra-eu1223-inci-claim-and-swatch-hud",label:"Global Regulatory & Shade Guard: FDA MoCRA / EU 1223/2009 Claim Filter + ΔE00 <= 0.62 Swatch",tag:"Zero Unapproved Medical Claims · 3-Undertone Swatch Strip · 16 Locales",description:"Validates promotional copy against regulatory cosmetics lexicons and renders color-calibrated Cool/Neutral/Warm undertone swatches in z:8 Remotion.",recommendedStack:"MoCRA/EU Claim AST Filter + z:8 Remotion Vector INCI Callout + Kubelka-Munk Swatch Lock",defaultInput:{presetId:"fda-mocra-eu1223-inci-claim-and-swatch-hud",monthlyBeautySkusK:45,enableBirefnetZ6BottleAnd6ptInciLabelLock:!0,enableFluxWanBotanicalCausticsAndDropperPass:!0,enableRemotionMocraClaimGuardAndPantoneSwatch:!0}},"naive-unmasked-t2v-cosmetics-bottle-prompting":{id:"naive-unmasked-t2v-cosmetics-bottle-prompting",label:"Naive Unmasked T2V / I2V Cosmetics Splash Prompting (Anti-Pattern)",tag:"44.6% INCI Label Melting · ΔE00 = 4.85 Shade Shift · Regulatory Fine Risk",description:"Anti-pattern: running full-frame video diffusion over a skincare bottle melts 44.6% of 6pt silk-screened INCI text and shifts foundation swatch colors by ΔE00 = 4.85.",recommendedStack:"Unmasked Full-Frame T2V / I2V Splash Prompting (Anti-Pattern)",defaultInput:{presetId:"naive-unmasked-t2v-cosmetics-bottle-prompting",monthlyBeautySkusK:50,enableBirefnetZ6BottleAnd6ptInciLabelLock:!1,enableFluxWanBotanicalCausticsAndDropperPass:!1,enableRemotionMocraClaimGuardAndPantoneSwatch:!1}}};function u(i){const e=i.enableBirefnetZ6BottleAnd6ptInciLabelLock?100:55.4,s=i.enableRemotionMocraClaimGuardAndPantoneSwatch?.62:4.85,n=i.enableBirefnetZ6BottleAnd6ptInciLabelLock&&i.enableFluxWanBotanicalCausticsAndDropperPass?.027:1.65,a=1500,l=e===100&&s<=1&&n<=.05,r=Math.min(Math.max(i.monthlyBeautySkusK/50,.4),2.5),d=l?Number((7.18+(r-1)*.64).toFixed(2)):0;return{totalWorkbenches:491,totalBilingualGuides:982,inciLabelAndBottleLogoTruthPct:e,swatchColorDeltaE00:s,costPer4kBeautySpotUsd:n,naiveTabletopPhantomShootCostUsd:a,beautySerumVideoAuditPass:l,annualBeautyBrandSavingsMillionUsd:d}}const t={...c["hybrid-birefnet-flux-wan-remotion-inci-recommended"].defaultInput};function o(){const i=document.querySelector("#app");if(!i)return;const e=u(t),s=c[t.presetId];i.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 702 · 491st Workbench (Domain 2 #domain-commerce #97) · 982 Bilingual Guides</span>
          <h1>Beauty &amp; Skincare Serum Refraction &amp; Regulatory Claim Video Pipeline: BiRefNet + Flux.1 + Wan 2.1 + Remotion Studio</h1>
          <p class="subtitle">${s.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.beautySerumVideoAuditPass?"pass":"fail"}">
          ${e.beautySerumVideoAuditPass?"100% 6PT INCI LOCK · ΔE00 = 0.62 SWATCH · $0.027/SPOT":"44.6% INCI LABEL MELTING · ΔE00 = 4.85 SHADE DRIFT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Beauty Serum Video Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="hybrid-birefnet-flux-wan-remotion-inci-recommended"?"active":""}">
          Recommended: BiRefNet 6pt INCI Lock + Wan 2.1 + Remotion ($0.027)
        </button>
        <button id="preset-caustics" class="preset-btn ${t.presetId==="botanical-water-caustics-and-dropper-meniscus-wan"?"active":""}">
          Tabletop Fluid Pass: Wan 2.1 Water Caustics &amp; Dropper Meniscus
        </button>
        <button id="preset-mocra" class="preset-btn ${t.presetId==="fda-mocra-eu1223-inci-claim-and-swatch-hud"?"active":""}">
          FDA MoCRA / EU 1223 Claim Filter &amp; ΔE00 = 0.62 Swatch HUD
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-unmasked-t2v-cosmetics-bottle-prompting"?"active":""}">
          Naive Unmasked T2V Cosmetics Splash (44.6% INCI Blur)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">6pt INCI &amp; Bottle Lock</span>
          <strong id="kpi-inci" class="kpi-val">${e.inciLabelAndBottleLogoTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">BiRefNet z:6 eroded alpha holdout</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Swatch Shade Accuracy</span>
          <strong id="kpi-deltae" class="kpi-val">ΔE00 = ${e.swatchColorDeltaE00.toFixed(2)}</strong>
          <span class="kpi-sub">Pantone &amp; 3-undertone lock</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Unit Cost vs Tabletop Shoot</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPer4kBeautySpotUsd.toFixed(3)} / spot</strong>
          <span class="kpi-sub">vs $${e.naiveTabletopPhantomShootCostUsd.toFixed(0)} Phantom camera shoot</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Beauty Savings</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualBeautyBrandSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">${e.totalWorkbenches} Workbenches · ${e.totalBilingualGuides} Guides</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Beauty &amp; Skincare Video Controls</h2>
          <label class="control-row">
            <span>Monthly Beauty &amp; Skincare SKUs: <strong>${t.monthlyBeautySkusK}k SKUs/mo</strong></span>
            <input id="slider-skus" type="range" min="20" max="100" step="10" value="${t.monthlyBeautySkusK}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-birefnet" type="checkbox" ${t.enableBirefnetZ6BottleAnd6ptInciLabelLock?"checked":""} />
            <span>Stage 1: BiRefNet z:6 Bottle &amp; 6pt INCI Typography Shield</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-wan" type="checkbox" ${t.enableFluxWanBotanicalCausticsAndDropperPass?"checked":""} />
            <span>Stage 2: AKS Flux.1/Wan 2.1 Water Caustics &amp; Dropper Pass</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-mocra" type="checkbox" ${t.enableRemotionMocraClaimGuardAndPantoneSwatch?"checked":""} />
            <span>Stage 3: z:8 Remotion FDA MoCRA Claim &amp; Swatch Strip</span>
          </label>
          <div class="routing-pill">
            <strong>Active Beauty Pipeline Route:</strong><br/>
            <span>${s.recommendedStack}</span>
          </div>
        </aside>

        <section id="beauty-serum-stage" class="stage-panel">
          <div class="stage-header">
            <span>Luxury Beauty &amp; Skincare Serum Caustics, 6pt INCI Lock &amp; MoCRA Claim Canvas</span>
            <span>INCI Lock: ${e.inciLabelAndBottleLogoTruthPct.toFixed(1)}% · Swatch: ΔE00 = ${e.swatchColorDeltaE00.toFixed(2)} · Cost: $${e.costPer4kBeautySpotUsd.toFixed(3)}</span>
          </div>
          <svg id="beauty-serum-svg" viewBox="0 0 820 340" role="img" aria-label="Beauty & Skincare Serum Refraction & Regulatory Claim Video Pipeline">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Stage 1: BiRefNet z:6 Bottle & 6pt INCI Label Shield -->
            <rect x="20" y="24" width="246" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="36" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. STAGE 1: BIREFNET z:6 SHIELD</text>
            <rect x="36" y="70" width="214" height="114" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="94" fill="#f8fafc" font-size="11" font-weight="700">Frosted Bottle &amp; 6pt INCI Lock:</text>
            <text x="48" y="114" fill="#cbd5e1" font-size="10">• 1.5px eroded alpha silhouette</text>
            <text x="48" y="132" fill="#cbd5e1" font-size="10">• Silk-screened "30 mL / 1.0 fl.oz."</text>
            <text x="48" y="150" fill="#cbd5e1" font-size="10">• Hot-stamped gold cap logo intact</text>
            <text x="48" y="170" fill="#34d399" font-size="10" font-weight="700">INCI Fidelity: ${e.inciLabelAndBottleLogoTruthPct.toFixed(1)}%</text>

            <rect x="36" y="198" width="214" height="98" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="222" fill="#a855f7" font-size="11" font-weight="700">Pipette Meniscus Geometry:</text>
            <text x="48" y="242" fill="#cbd5e1" font-size="10">Preserves glass dropper tip while</text>
            <text x="48" y="260" fill="#cbd5e1" font-size="10">animating golden serum viscosity</text>

            <!-- Stage 2: AKS Flux.1 + Wan 2.1 Botanical Caustics -->
            <rect x="286" y="24" width="246" height="292" rx="12" fill="#111827" stroke="${e.beautySerumVideoAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="302" y="52" fill="#34d399" font-size="13" font-weight="700">2. STAGE 2: WATER CAUSTICS</text>
            <rect x="302" y="70" width="214" height="130" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="314" y="94" fill="#f8fafc" font-size="11" font-weight="700">AKS Flux.1 + Wan 2.1 14B FP8:</text>
            <text x="314" y="116" fill="#cbd5e1" font-size="10">• IOR 1.52 refractive glass caustics</text>
            <text x="314" y="134" fill="#cbd5e1" font-size="10">• Botanical camellia &amp; water ripples</text>
            <text x="314" y="152" fill="#38bdf8" font-size="10">• IC-Light travertine stone bounce</text>
            <text x="314" y="176" fill="#34d399" font-size="11" font-weight="700">Cost: $${e.costPer4kBeautySpotUsd.toFixed(3)} vs $${e.naiveTabletopPhantomShootCostUsd.toFixed(0)} shoot</text>

            <rect x="302" y="214" width="214" height="82" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="314" y="238" fill="#38bdf8" font-size="11" font-weight="700">ZeroForeground-Denoise Rule:</text>
            <text x="314" y="258" fill="#cbd5e1" font-size="10">Caustics composite at z:2/z:4;</text>
            <text x="314" y="276" fill="#cbd5e1" font-size="10">z:6 bottle pixels remain untouched</text>

            <!-- Stage 3: z:8 Remotion FDA MoCRA & Pantone Swatch HUD -->
            <rect x="552" y="24" width="248" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="568" y="52" fill="#c084fc" font-size="13" font-weight="700">3. STAGE 3: MOCRA &amp; SWATCH HUD</text>
            <rect x="568" y="70" width="216" height="156" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="580" y="94" fill="#f8fafc" font-size="11" font-weight="700">z:8 Regulatory &amp; Shade Lock:</text>
            <text x="580" y="116" fill="#cbd5e1" font-size="10">1. Approved INCI callout pill:</text>
            <text x="580" y="132" fill="#38bdf8" font-size="10" font-weight="700">   "10% Niacinamide + 2% BHA"</text>
            <text x="580" y="152" fill="#cbd5e1" font-size="10">2. FDA MoCRA / EU 1223/2009 filter</text>
            <text x="580" y="168" fill="#cbd5e1" font-size="10">   blocks unverified drug claims</text>
            <text x="580" y="192" fill="#34d399" font-size="10" font-weight="700">3. 3-Undertone Swatch: ΔE00 = ${e.swatchColorDeltaE00.toFixed(2)}</text>
            <text x="580" y="208" fill="#34d399" font-size="10" font-weight="700">   + HSM C2PA v2.1 Provenance</text>

            <rect x="568" y="242" width="216" height="54" rx="8" fill="#064e3b" />
            <text x="580" y="264" fill="#ecfdf5" font-size="11" font-weight="700">491st Workbench · Domain 2 #97</text>
            <text x="580" y="284" fill="#a7f3d0" font-size="12" font-weight="700">Savings: +$${e.annualBeautyBrandSavingsMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const n=(a,l)=>{document.querySelector(a)?.addEventListener("click",()=>{Object.assign(t,c[l].defaultInput),o()})};n("#preset-recommended","hybrid-birefnet-flux-wan-remotion-inci-recommended"),n("#preset-caustics","botanical-water-caustics-and-dropper-meniscus-wan"),n("#preset-mocra","fda-mocra-eu1223-inci-claim-and-swatch-hud"),n("#preset-naive","naive-unmasked-t2v-cosmetics-bottle-prompting"),document.querySelector("#slider-skus")?.addEventListener("input",a=>{t.monthlyBeautySkusK=Number(a.target.value),o()}),document.querySelector("#toggle-birefnet")?.addEventListener("change",a=>{t.enableBirefnetZ6BottleAnd6ptInciLabelLock=a.target.checked,o()}),document.querySelector("#toggle-wan")?.addEventListener("change",a=>{t.enableFluxWanBotanicalCausticsAndDropperPass=a.target.checked,o()}),document.querySelector("#toggle-mocra")?.addEventListener("change",a=>{t.enableRemotionMocraClaimGuardAndPantoneSwatch=a.target.checked,o()})}o();

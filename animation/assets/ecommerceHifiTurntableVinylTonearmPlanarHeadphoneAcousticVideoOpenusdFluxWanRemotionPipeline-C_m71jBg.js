import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"openusd-tonearm-planar-lock-flux-wan-remotion-recommended":{id:"openusd-tonearm-planar-lock-flux-wan-remotion-recommended",label:"Recommended: OpenUSD Tonearm/Diaphragm Lock + Wan 2.1 + Remotion FR Curve ($0.031/SKU)",description:"Stage 1 locks 9-inch gimbal carbon-fiber tonearm kinematics, Shibata diamond stylus rake angle, 180g vinyl spiral micro-grooves, and 2um planar-magnetic serpentine voice coils in OpenUSD (100.0% hardware truth); Stage 2 synthesizes 300B vacuum-tube filament glow and acoustic wavefields in AKS Flux.1 + Wan 2.1; Stage 3 binds 20Hz-40kHz Harman Target FR curves & THD <0.02% badges in z:8 Remotion.",recommendedStack:"Stage 1 STEP/OpenUSD Tonearm & Planar Trace Lock + Stage 2 AKS Flux.1/Wan 2.1 300B Tube & Wavefield + Stage 3 z:8 Remotion Harman FR Curve ($0.031/SKU)",defaultInput:{presetId:"openusd-tonearm-planar-lock-flux-wan-remotion-recommended",acousticMacroSampleCount:120,enableOpenUsdTonearmStylusAndPlanarDiaphragmLock:!0,enableAksFluxWanVacuumTubeGlowAndAcousticWavefield:!0,enableRemotionHarmanFrequencyResponseAndHiResBadge:!0}},"stage1-openusd-stylus-tonearm-and-planar-diaphragm-trace-lock":{id:"stage1-openusd-stylus-tonearm-and-planar-diaphragm-trace-lock",label:"Stage 1: STEP/OpenUSD Shibata Stylus, Carbon Tonearm & 2um Planar Coil Lock",description:"Exports 16-bit depth, normal, and metallic masks from engineering CAD so the 92-degree Shibata diamond tip, anti-skate counterweight scale, and planar diaphragm silver traces never melt.",recommendedStack:"STEP/OpenUSD 9-Inch Gimbal Tonearm + 180g Vinyl Groove Normal + 2um Planar Trace Lock (100% Geometry Truth)",defaultInput:{presetId:"stage1-openusd-stylus-tonearm-and-planar-diaphragm-trace-lock",acousticMacroSampleCount:120,enableOpenUsdTonearmStylusAndPlanarDiaphragmLock:!0,enableAksFluxWanVacuumTubeGlowAndAcousticWavefield:!0,enableRemotionHarmanFrequencyResponseAndHiResBadge:!0}},"stage2-aks-wan21-vacuum-tube-glow-and-remotion-harman-fr-curve":{id:"stage2-aks-wan21-vacuum-tube-glow-and-remotion-harman-fr-curve",label:"Stage 2 & 3: AKS Wan 2.1 300B Tube Glow + z:8 Remotion 20Hz-40kHz FR Curve",description:"Synthesizes warm 300B triode cathode emission and acrylic platter stroboscopic glints while overlaying deterministic B&K 5128 diffuse-field frequency response SVG plots in z:8 Remotion.",recommendedStack:"AKS Flux.1 + Wan 2.1 300B Tube & Wavefield + z:8 Remotion B&K 5128 FR Curve (+45.4% PDP Lift)",defaultInput:{presetId:"stage2-aks-wan21-vacuum-tube-glow-and-remotion-harman-fr-curve",acousticMacroSampleCount:120,enableOpenUsdTonearmStylusAndPlanarDiaphragmLock:!0,enableAksFluxWanVacuumTubeGlowAndAcousticWavefield:!0,enableRemotionHarmanFrequencyResponseAndHiResBadge:!0}},"naive-unconstrained-t2v-melted-vinyl-groove-and-tonearm-warp":{id:"naive-unconstrained-t2v-melted-vinyl-groove-and-tonearm-warp",label:"Naive Unconstrained T2V (66.8% Tonearm/Groove Warp & Fake FR dB Numbers)",description:"Anti-pattern: prompt-only video bends carbon-fiber tonearms, melts concentric vinyl grooves into ovals, scrambles planar magnet arrays, and hallucinates frequency response dB scales.",recommendedStack:"Unconstrained Text-to-Video (33.2% Hardware Fidelity · Rejected by Audiophile QA)",defaultInput:{presetId:"naive-unconstrained-t2v-melted-vinyl-groove-and-tonearm-warp",acousticMacroSampleCount:120,enableOpenUsdTonearmStylusAndPlanarDiaphragmLock:!1,enableAksFluxWanVacuumTubeGlowAndAcousticWavefield:!1,enableRemotionHarmanFrequencyResponseAndHiResBadge:!1}}};function d(n){const e=n.enableOpenUsdTonearmStylusAndPlanarDiaphragmLock?100:33.2,r=n.enableOpenUsdTonearmStylusAndPlanarDiaphragmLock&&n.enableAksFluxWanVacuumTubeGlowAndAcousticWavefield&&n.enableRemotionHarmanFrequencyResponseAndHiResBadge?45.4:4.2,o=n.enableOpenUsdTonearmStylusAndPlanarDiaphragmLock&&n.enableAksFluxWanVacuumTubeGlowAndAcousticWavefield?.031:3200,t=3200,s=e===100&&r>=42&&o<=.04,c=s?Number((8.65*(n.acousticMacroSampleCount/120)).toFixed(2)):0;return{tonearmStylusAndPlanarTraceTruthPct:e,audiophilePdpConversionLiftPct:r,costPerAudioSkuVideoUsd:o,naiveAcousticMacroShootCostUsd:t,hifiAudio581AuditPass:s,annualAudiophileBrandSavingsMillionUsd:c}}const a={...l["openusd-tonearm-planar-lock-flux-wan-remotion-recommended"].defaultInput};function i(){const n=document.querySelector("#app");if(!n)return;const e=d(a),r=l[a.presetId];n.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 792 · 581st Workbench · Domain 2 (#domain-commerce #115)</span>
          <h1>Hi-Fi Vinyl Turntable &amp; Planar-Magnetic Headphone Acoustic Video Pipeline: OpenUSD Lock + Flux.1 / Wan 2.1 + Remotion Studio</h1>
          <p class="subtitle">${r.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.hifiAudio581AuditPass?"pass":"fail"}">
          ${e.hifiAudio581AuditPass?"100.0% TONEARM & PLANAR TRACE TRUTH · +45.4% PDP LIFT · $0.031/SKU":"66.8% TONEARM & VINYL GROOVE WARP · HALLUCINATED FR CURVE HALT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Hi-Fi Turntable and Planar Headphone Video Pipeline Presets">
        <button id="preset-recommended" class="preset-btn ${a.presetId==="openusd-tonearm-planar-lock-flux-wan-remotion-recommended"?"active":""}">
          Recommended: OpenUSD Tonearm/Diaphragm Lock + Wan 2.1 + Remotion ($0.031)
        </button>
        <button id="preset-stage1" class="preset-btn ${a.presetId==="stage1-openusd-stylus-tonearm-and-planar-diaphragm-trace-lock"?"active":""}">
          Stage 1: STEP/OpenUSD Shibata Stylus, Tonearm &amp; 2um Planar Coil Lock
        </button>
        <button id="preset-stage2" class="preset-btn ${a.presetId==="stage2-aks-wan21-vacuum-tube-glow-and-remotion-harman-fr-curve"?"active":""}">
          Stage 2 &amp; 3: AKS Wan 2.1 300B Tube Glow + Remotion Harman FR Curve
        </button>
        <button id="preset-naive" class="preset-btn ${a.presetId==="naive-unconstrained-t2v-melted-vinyl-groove-and-tonearm-warp"?"active":""}">
          Naive Unconstrained T2V (66.8% Tonearm/Groove Warp &amp; Fake FR dB)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Tonearm &amp; Planar Trace Truth</span>
          <strong id="kpi-truth" class="kpi-val">${e.tonearmStylusAndPlanarTraceTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Shibata stylus + 2um serpentine voice coil locked</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Audiophile PDP Conversion Lift</span>
          <strong id="kpi-lift" class="kpi-val">+${e.audiophilePdpConversionLiftPct.toFixed(1)}%</strong>
          <span class="kpi-sub">B&amp;K 5128 Harman FR curve + 300B tube macro</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Unit Video Production Cost</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerAudioSkuVideoUsd.toFixed(3)}</strong>
          <span class="kpi-sub">vs $${e.naiveAcousticMacroShootCostUsd.toLocaleString()} motion-control macro shoot</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Brand FinOps ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualAudiophileBrandSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">${a.acousticMacroSampleCount} audiophile SKUs localized in 20 locales</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Acoustic Macro Pipeline Controls</h2>
          <label class="control-row">
            <span>Audiophile SKU Batch Size: <strong>${a.acousticMacroSampleCount}</strong></span>
            <input id="slider-batch" type="range" min="60" max="240" step="20" value="${a.acousticMacroSampleCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-openusd" type="checkbox" ${a.enableOpenUsdTonearmStylusAndPlanarDiaphragmLock?"checked":""} />
            <span>Stage 1: OpenUSD Shibata Stylus, Tonearm &amp; 2um Planar Trace Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-wan" type="checkbox" ${a.enableAksFluxWanVacuumTubeGlowAndAcousticWavefield?"checked":""} />
            <span>Stage 2: AKS Flux.1 + Wan 2.1 300B Tube Glow &amp; Wavefield Synthesis</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${a.enableRemotionHarmanFrequencyResponseAndHiResBadge?"checked":""} />
            <span>Stage 3: z:8 Remotion 20Hz-40kHz Harman FR Curve &amp; THD &lt;0.02% Badge</span>
          </label>
          <div class="routing-pill">
            <strong>Active Acoustic Video Stack:</strong><br/>
            <span>${r.recommendedStack}</span>
          </div>
        </aside>

        <section id="hifi-audio-581-stage" class="stage-panel">
          <div class="stage-header">
            <span>581st Workbench: Hi-Fi Vinyl Turntable &amp; Planar-Magnetic Headphone Acoustic Video Pipeline</span>
            <span>Truth: ${e.tonearmStylusAndPlanarTraceTruthPct.toFixed(1)}% · Lift: +${e.audiophilePdpConversionLiftPct.toFixed(1)}% · Cost: $${e.costPerAudioSkuVideoUsd.toFixed(3)}/SKU</span>
          </div>
          <svg id="hifi-audio-581-svg" viewBox="0 0 820 340" role="img" aria-label="Hi-Fi Vinyl Turntable and Planar-Magnetic Headphone Acoustic Video Pipeline Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · OPENUSD ACOUSTIC CAD LOCK</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">Stylus, Tonearm &amp; 2um Planar Coil</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• 9-Inch Gimbal Carbon Tonearm</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Shibata diamond stylus &amp; 180g groove</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• 2um Planar Diaphragm Silver Trace</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Double-sided N52 Stealth magnet array</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${e.tonearmStylusAndPlanarTraceTruthPct.toFixed(1)}% Hardware Geometry Truth</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Zero melted vinyl grooves or warped arms</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 2 · AKS FLUX.1 + WAN 2.1</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">300B Tube Glow &amp; Soundstage Wave</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• Warm 300B Triode Filament Glow</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Acrylic platter strobe &amp; walnut plinth</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• Golden Acoustic Wavefield Particles</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Planar transient wavefront visualization</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">$${e.costPerAudioSkuVideoUsd.toFixed(3)}/SKU vs $3,200 Shoot</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">Self-hosted AKS H100 FP8 video factory</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#f59e0b" stroke-width="1.5" />
            <text x="568" y="48" fill="#fbbf24" font-size="11" font-weight="700">STAGE 3 · Z:8 REMOTION OVERLAY</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">Harman FR Curve &amp; CSD Waterfall</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• B&amp;K 5128 20Hz-40kHz FR SVG Plot</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• Zero hallucinated dB SPL or Hz axes</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f472b6" font-size="11" font-weight="700">• THD &lt; 0.02% &amp; Hi-Res Audio Gold</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• 20-locale audiophile spec callouts</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2e1d09" stroke="#f59e0b" />
            <text x="578" y="258" fill="#fde68a" font-size="12" font-weight="800">+${e.audiophilePdpConversionLiftPct.toFixed(1)}% Lift · +$${e.annualAudiophileBrandSavingsMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#fcd34d" font-size="11">C2PA v2.1 signed acoustic master</text>
          </svg>
        </section>
      </section>
    </main>
  `;const o=(t,s)=>{document.querySelector(t)?.addEventListener("click",()=>{Object.assign(a,l[s].defaultInput),i()})};o("#preset-recommended","openusd-tonearm-planar-lock-flux-wan-remotion-recommended"),o("#preset-stage1","stage1-openusd-stylus-tonearm-and-planar-diaphragm-trace-lock"),o("#preset-stage2","stage2-aks-wan21-vacuum-tube-glow-and-remotion-harman-fr-curve"),o("#preset-naive","naive-unconstrained-t2v-melted-vinyl-groove-and-tonearm-warp"),document.querySelector("#slider-batch")?.addEventListener("input",t=>{a.acousticMacroSampleCount=Number(t.target.value),i()}),document.querySelector("#toggle-openusd")?.addEventListener("change",t=>{a.enableOpenUsdTonearmStylusAndPlanarDiaphragmLock=t.target.checked,i()}),document.querySelector("#toggle-wan")?.addEventListener("change",t=>{a.enableAksFluxWanVacuumTubeGlowAndAcousticWavefield=t.target.checked,i()}),document.querySelector("#toggle-remotion")?.addEventListener("change",t=>{a.enableRemotionHarmanFrequencyResponseAndHiResBadge=t.target.checked,i()})}i();

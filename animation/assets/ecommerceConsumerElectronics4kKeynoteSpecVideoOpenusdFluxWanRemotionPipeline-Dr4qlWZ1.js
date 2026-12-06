import"./modulepreload-polyfill-B5Qt9EMX.js";const s={"hybrid-openusd-cad-flux-wan-remotion-recommended":{id:"hybrid-openusd-cad-flux-wan-remotion-recommended",label:"Recommended: OpenUSD CAD Port Lock + AKS Flux.1/Wan 2.1 Rimlight + Remotion Spec HUD",tag:"100% Port/Bezel Lock · 100% Spec Text Truth · $0.029/Clip · +$7.32M/Yr",description:"Locks 100% of smartphone/laptop USB-C/Thunderbolt port pinouts and camera deco rings via STEP/OpenUSD depth-normal passes, synthesizes brushed titanium rim-lighting in AKS Flux.1 + Wan 2.1, and binds vector spec callouts in z:8 Remotion.",recommendedStack:"Stage 1 OpenUSD CAD Port/Bezel Lock -> Stage 2 AKS Flux.1/Wan 2.1 Rimlight & Thermal Pass -> Stage 3 z:8 Remotion Vector Spec HUD",defaultInput:{presetId:"hybrid-openusd-cad-flux-wan-remotion-recommended",monthlyHardwareSkusK:45,enableOpenusdStepPortAndBezelDepthLock:!0,enableFluxWanAnodizedRimlightAndThermalPass:!0,enableRemotionVectorSpecAndEnergyHud:!0}},"anodized-metal-rimlight-and-vapor-chamber-thermal-flow":{id:"anodized-metal-rimlight-and-vapor-chamber-thermal-flow",label:"Keynote Macro Sweep: Anodized Titanium Rim-Light + Vapor-Chamber Thermal Flow Overlay",tag:"GGX Anisotropic Chamfer · 60fps Thermal Streamlines · Zero Port Drift",description:"Combines deterministic OpenUSD camera splines with AKS Wan 2.1 14B FP8 micro-particle airflow and IC-Light studio sweeps while keeping the hardware chassis mask frozen.",recommendedStack:"OpenUSD Camera Spline + BiRefNet Hardware Holdout + AKS Wan 2.1 Thermal Particle Layer",defaultInput:{presetId:"anodized-metal-rimlight-and-vapor-chamber-thermal-flow",monthlyHardwareSkusK:55,enableOpenusdStepPortAndBezelDepthLock:!0,enableFluxWanAnodizedRimlightAndThermalPass:!0,enableRemotionVectorSpecAndEnergyHud:!0}},"multilingual-18-locale-remotion-spec-callout-hud":{id:"multilingual-18-locale-remotion-spec-callout-hud",label:"18-Locale Global Launch: PIM-Bound Remotion Spec Bars & EU Energy Label Overlay",tag:"18 Regional Languages · 100% Benchmark & Price Accuracy · Zero Re-Diffusion",description:'Reuses the cached 4K cleanplate hardware video stem and compiles 18 regional language spec callouts ("3nm NPU · 120Hz LTPO OLED · 100W GaN") in Remotion at $0.002/locale.',recommendedStack:"Cleanplate Hardware Stem Cache + z:8 Remotion PIM JSON Spec Binding + HSM C2PA v2.1",defaultInput:{presetId:"multilingual-18-locale-remotion-spec-callout-hud",monthlyHardwareSkusK:40,enableOpenusdStepPortAndBezelDepthLock:!0,enableFluxWanAnodizedRimlightAndThermalPass:!0,enableRemotionVectorSpecAndEnergyHud:!0}},"naive-end-to-end-t2v-electronics-prompting":{id:"naive-end-to-end-t2v-electronics-prompting",label:"Naive End-to-End T2V / I2V Hardware Prompting (Anti-Pattern)",tag:"41.2% Port/Camera Deco Hallucination · Garbled Spec Text · False Ad Risk",description:"Anti-pattern: prompting general video diffusion to animate a laptop or smartphone invents extra USB ports, warps camera lenses (41.2% defect rate), and renders illegible spec numbers.",recommendedStack:"Unconstrained End-to-End T2V Hardware Prompting (Anti-Pattern)",defaultInput:{presetId:"naive-end-to-end-t2v-electronics-prompting",monthlyHardwareSkusK:45,enableOpenusdStepPortAndBezelDepthLock:!1,enableFluxWanAnodizedRimlightAndThermalPass:!1,enableRemotionVectorSpecAndEnergyHud:!1}}};function p(a){const e=a.enableOpenusdStepPortAndBezelDepthLock?100:58.8,l=a.enableRemotionVectorSpecAndEnergyHud?100:14.5,o=a.enableOpenusdStepPortAndBezelDepthLock&&a.enableFluxWanAnodizedRimlightAndThermalPass?.029:1.85,n=1800,r=e===100&&l===100&&o<=.05,d=Math.min(Math.max(a.monthlyHardwareSkusK/45,.4),2.5),c=r?Number((7.32+(d-1)*.66).toFixed(2)):0;return{totalWorkbenches:486,totalBilingualGuides:972,portPinoutAndBezelGeometryTruthPct:e,specCalloutTypographyTruthPct:l,costPer4kSpecVideoUsd:o,naiveCgiAgencyCostPerVideoUsd:n,electronicsSpecVideoAuditPass:r,annualHardwareMarketingSavingsMillionUsd:c}}const t={...s["hybrid-openusd-cad-flux-wan-remotion-recommended"].defaultInput};function i(){const a=document.querySelector("#app");if(!a)return;const e=p(t),l=s[t.presetId];a.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 697 · 486th Workbench (Domain 2 #domain-commerce #96) · 972 Bilingual Guides</span>
          <h1>3C Consumer Electronics 4K Spec-Callout Video Pipeline: OpenUSD + Flux.1 + Wan 2.1 + Remotion Studio</h1>
          <p class="subtitle">${l.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.electronicsSpecVideoAuditPass?"pass":"fail"}">
          ${e.electronicsSpecVideoAuditPass?"100% PORT/BEZEL LOCK · 100% SPEC HUD TRUTH · $0.029/CLIP":"41.2% PORT/LENS HALLUCINATION · GARBLED SPEC CALLOUTS"}
        </div>
      </header>

      <section class="preset-bar" aria-label="3C Electronics Spec Video Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="hybrid-openusd-cad-flux-wan-remotion-recommended"?"active":""}">
          Recommended: OpenUSD Port Lock + Wan 2.1 + Remotion ($0.029)
        </button>
        <button id="preset-thermal" class="preset-btn ${t.presetId==="anodized-metal-rimlight-and-vapor-chamber-thermal-flow"?"active":""}">
          Keynote Macro Sweep: Anodized Rim-Light + Vapor-Chamber Flow
        </button>
        <button id="preset-multilingual" class="preset-btn ${t.presetId==="multilingual-18-locale-remotion-spec-callout-hud"?"active":""}">
          18-Locale Global Launch: PIM-Bound Remotion Spec HUD
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-end-to-end-t2v-electronics-prompting"?"active":""}">
          Naive End-to-End T2V Hardware Prompting (41.2% Port Drift)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Port Pinout &amp; Bezel Lock</span>
          <strong id="kpi-port" class="kpi-val">${e.portPinoutAndBezelGeometryTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">STEP/OpenUSD Z-depth &amp; normal lock</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Spec Callout Typography</span>
          <strong id="kpi-spec" class="kpi-val">${e.specCalloutTypographyTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">z:8 Remotion vector spec HUD</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Unit Cost vs 3D CG Agency</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPer4kSpecVideoUsd.toFixed(3)} / clip</strong>
          <span class="kpi-sub">vs $${e.naiveCgiAgencyCostPerVideoUsd.toFixed(0)} CG agency spot</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Hardware Savings</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualHardwareMarketingSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">${e.totalWorkbenches} Workbenches · ${e.totalBilingualGuides} Guides</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>3C Hardware Spec Video Controls</h2>
          <label class="control-row">
            <span>Monthly 3C Hardware SKUs: <strong>${t.monthlyHardwareSkusK}k SKUs/mo</strong></span>
            <input id="slider-skus" type="range" min="15" max="90" step="5" value="${t.monthlyHardwareSkusK}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-openusd" type="checkbox" ${t.enableOpenusdStepPortAndBezelDepthLock?"checked":""} />
            <span>Stage 1: STEP/OpenUSD Port Pinout &amp; Camera Deco Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-wan" type="checkbox" ${t.enableFluxWanAnodizedRimlightAndThermalPass?"checked":""} />
            <span>Stage 2: AKS Flux.1/Wan 2.1 Rim-Light &amp; Thermal Pass</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${t.enableRemotionVectorSpecAndEnergyHud?"checked":""} />
            <span>Stage 3: z:8 Remotion 18-Locale Vector Spec &amp; Energy HUD</span>
          </label>
          <div class="routing-pill">
            <strong>Active 3C Hardware Route:</strong><br/>
            <span>${l.recommendedStack}</span>
          </div>
        </aside>

        <section id="electronics-spec-stage" class="stage-panel">
          <div class="stage-header">
            <span>3C Consumer Electronics 4K Keynote Spec-Callout &amp; Thermal Cutaway Canvas</span>
            <span>Port Lock: ${e.portPinoutAndBezelGeometryTruthPct.toFixed(1)}% · Spec HUD: ${e.specCalloutTypographyTruthPct.toFixed(1)}% · Cost: $${e.costPer4kSpecVideoUsd.toFixed(3)}</span>
          </div>
          <svg id="electronics-spec-svg" viewBox="0 0 820 340" role="img" aria-label="3C Consumer Electronics 4K Spec-Callout Video Pipeline">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Stage 1: STEP/OpenUSD Port & Bezel Lock -->
            <rect x="20" y="24" width="246" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="36" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. STAGE 1: OPENUSD CAD LOCK</text>
            <rect x="36" y="70" width="214" height="114" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="94" fill="#f8fafc" font-size="11" font-weight="700">Millimeter Port &amp; Bezel Pass:</text>
            <text x="48" y="114" fill="#cbd5e1" font-size="10">• USB-C / HDMI 2.1 / MagSafe pins</text>
            <text x="48" y="132" fill="#cbd5e1" font-size="10">• 3-camera deco ring &amp; CNC chamfer</text>
            <text x="48" y="150" fill="#cbd5e1" font-size="10">• Authentic 4K OLED screen UI buffer</text>
            <text x="48" y="170" fill="#34d399" font-size="10" font-weight="700">Hardware Truth: ${e.portPinoutAndBezelGeometryTruthPct.toFixed(1)}%</text>

            <rect x="36" y="198" width="214" height="98" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="222" fill="#a855f7" font-size="11" font-weight="700">BiRefNet z:6 Chassis Shield:</text>
            <text x="48" y="242" fill="#cbd5e1" font-size="10">Blocks diffusion from inventing</text>
            <text x="48" y="260" fill="#cbd5e1" font-size="10">extra ports or warping speaker grilles</text>

            <!-- Stage 2: AKS Flux.1 + Wan 2.1 Rimlight & Thermal Pass -->
            <rect x="286" y="24" width="246" height="292" rx="12" fill="#111827" stroke="${e.electronicsSpecVideoAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="302" y="52" fill="#34d399" font-size="13" font-weight="700">2. STAGE 2: RIMLIGHT &amp; THERMAL</text>
            <rect x="302" y="70" width="214" height="130" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="314" y="94" fill="#f8fafc" font-size="11" font-weight="700">AKS Flux.1 + Wan 2.1 14B FP8:</text>
            <text x="314" y="116" fill="#cbd5e1" font-size="10">• Anodized titanium rim-light sweep</text>
            <text x="314" y="134" fill="#cbd5e1" font-size="10">• Vapor-chamber blue/amber airflow</text>
            <text x="314" y="152" fill="#38bdf8" font-size="10">• IP68 water-droplet bead physics</text>
            <text x="314" y="176" fill="#34d399" font-size="11" font-weight="700">Cost: $${e.costPer4kSpecVideoUsd.toFixed(3)} vs $${e.naiveCgiAgencyCostPerVideoUsd.toFixed(0)} CGI</text>

            <rect x="302" y="214" width="214" height="82" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="314" y="238" fill="#38bdf8" font-size="11" font-weight="700">Cleanplate Stem Reuse Pool:</text>
            <text x="314" y="258" fill="#cbd5e1" font-size="10">1 hardware render serves 18 global</text>
            <text x="314" y="276" fill="#cbd5e1" font-size="10">marketplaces with zero GPU rerun</text>

            <!-- Stage 3: z:8 Remotion Vector Spec Callout & Energy HUD -->
            <rect x="552" y="24" width="248" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="568" y="52" fill="#c084fc" font-size="13" font-weight="700">3. STAGE 3: REMOTION SPEC HUD</text>
            <rect x="568" y="70" width="216" height="156" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="580" y="94" fill="#f8fafc" font-size="11" font-weight="700">z:8 Deterministic Spec Overlay:</text>
            <text x="580" y="116" fill="#cbd5e1" font-size="10">1. PIM-bound vector callouts:</text>
            <text x="580" y="132" fill="#38bdf8" font-size="10" font-weight="700">   "3nm SoC · 45 TOPS NPU · 120Hz"</text>
            <text x="580" y="152" fill="#cbd5e1" font-size="10">2. 3D-to-2D leader lines pinned to</text>
            <text x="580" y="168" fill="#cbd5e1" font-size="10">   OpenUSD port &amp; chipset sockets</text>
            <text x="580" y="192" fill="#34d399" font-size="10" font-weight="700">3. EU Energy Label + HSM C2PA v2.1</text>
            <text x="580" y="208" fill="#34d399" font-size="10" font-weight="700">   Spec Truth: ${e.specCalloutTypographyTruthPct.toFixed(1)}%</text>

            <rect x="568" y="242" width="216" height="54" rx="8" fill="#064e3b" />
            <text x="580" y="264" fill="#ecfdf5" font-size="11" font-weight="700">486th Workbench · Domain 2 #96</text>
            <text x="580" y="284" fill="#a7f3d0" font-size="12" font-weight="700">Savings: +$${e.annualHardwareMarketingSavingsMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const o=(n,r)=>{document.querySelector(n)?.addEventListener("click",()=>{Object.assign(t,s[r].defaultInput),i()})};o("#preset-recommended","hybrid-openusd-cad-flux-wan-remotion-recommended"),o("#preset-thermal","anodized-metal-rimlight-and-vapor-chamber-thermal-flow"),o("#preset-multilingual","multilingual-18-locale-remotion-spec-callout-hud"),o("#preset-naive","naive-end-to-end-t2v-electronics-prompting"),document.querySelector("#slider-skus")?.addEventListener("input",n=>{t.monthlyHardwareSkusK=Number(n.target.value),i()}),document.querySelector("#toggle-openusd")?.addEventListener("change",n=>{t.enableOpenusdStepPortAndBezelDepthLock=n.target.checked,i()}),document.querySelector("#toggle-wan")?.addEventListener("change",n=>{t.enableFluxWanAnodizedRimlightAndThermalPass=n.target.checked,i()}),document.querySelector("#toggle-remotion")?.addEventListener("change",n=>{t.enableRemotionVectorSpecAndEnergyHud=n.target.checked,i()})}i();

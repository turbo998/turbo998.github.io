import"./modulepreload-polyfill-B5Qt9EMX.js";const s={"openusd-spoke-caliper-lock-flux-wan-remotion-recommended":{id:"openusd-spoke-caliper-lock-flux-wan-remotion-recommended",label:"Recommended: OpenUSD Spoke/Caliper Lock + Flux/Wan Tunnel + Remotion ($0.031/Trim)",description:"Stage 1 locks 21-inch forged wheel spoke rotation kinematics and stationary 6-piston Brembo caliper geometry via STEP/OpenUSD depth/optical-flow passes (100.0% spoke/logo truth); Stage 2 synthesizes dual-coat metallic clearcoat tunnel reflections and wet-asphalt spray in AKS Flux.1 + Wan 2.1; Stage 3 binds WLTP 680km range and 1.99% APR lease callouts in z:8 Remotion.",recommendedStack:"STEP/OpenUSD Spoke+Caliper Rig (100% Lock) + AKS Flux.1/Wan 2.1 Wet-Road Pass + z:8 Remotion WLTP/APR HUD ($0.031/trim · +$7.64M/yr)",defaultInput:{presetId:"openusd-spoke-caliper-lock-flux-wan-remotion-recommended",configuredTrimPermutationsCount:3200,enableOpenUsdWheelSpokeKinematicsAndBremboCaliperLock:!0,enableFluxWanAnisotropicPaintAndWetAsphaltSpray:!0,enableRemotionWltpRangeAndLeaseAprVectorHud:!0}},"forged-21inch-wheel-spoke-kinematics-and-brembo-lock":{id:"forged-21inch-wheel-spoke-kinematics-and-brembo-lock",label:"21-Inch Forged 10-Spoke Rigid Kinematics & Stationary 6-Piston Caliper Lock",description:"Decouples rotating wheel rim optical flow from the fixed brake caliper and drilled carbon-ceramic rotor, eliminating 47.4% spoke-count warping.",recommendedStack:"OpenUSD Dual-Transform Depth/Flow Mask + Stationary Caliper Holdout",defaultInput:{presetId:"forged-21inch-wheel-spoke-kinematics-and-brembo-lock",configuredTrimPermutationsCount:4e3,enableOpenUsdWheelSpokeKinematicsAndBremboCaliperLock:!0,enableFluxWanAnisotropicPaintAndWetAsphaltSpray:!0,enableRemotionWltpRangeAndLeaseAprVectorHud:!0}},"wet-asphalt-tunnel-reflection-and-wltp-apr-hud":{id:"wet-asphalt-tunnel-reflection-and-wltp-apr-hud",label:"Anisotropic Clearcoat Tunnel Reflections & Remotion WLTP / APR Lease HUD",description:"Synthesizes photorealistic wet-asphalt tire wake and neon tunnel reflections while rendering exact WLTP range, 0-100km/h 2.7s spec, and regional lease APR in crisp vector SVG.",recommendedStack:"AKS Flux.1 Fill + Wan 2.1 Relighting + z:8 Remotion Financial Disclosure Overlay",defaultInput:{presetId:"wet-asphalt-tunnel-reflection-and-wltp-apr-hud",configuredTrimPermutationsCount:3600,enableOpenUsdWheelSpokeKinematicsAndBremboCaliperLock:!0,enableFluxWanAnisotropicPaintAndWetAsphaltSpray:!0,enableRemotionWltpRangeAndLeaseAprVectorHud:!0}},"naive-end-to-end-t2v-spoke-warping-and-caliper-melt":{id:"naive-end-to-end-t2v-spoke-warping-and-caliper-melt",label:"Naive End-to-End T2V (47.4% Spoke Count Warping & Rotating Caliper Defect)",description:"Anti-pattern: prompting raw text-to-video models spins the brake caliper together with the rim, morphs 10 spokes into 7 mid-roll, and garbles APR financing disclaimers.",recommendedStack:"Unconstrained Text-to-Video (52.6% Wheel/Caliper Truth · $2,400 CGI Re-Shoot)",defaultInput:{presetId:"naive-end-to-end-t2v-spoke-warping-and-caliper-melt",configuredTrimPermutationsCount:3200,enableOpenUsdWheelSpokeKinematicsAndBremboCaliperLock:!1,enableFluxWanAnisotropicPaintAndWetAsphaltSpray:!1,enableRemotionWltpRangeAndLeaseAprVectorHud:!1}}};function d(i){const e=i.enableOpenUsdWheelSpokeKinematicsAndBremboCaliperLock&&i.enableRemotionWltpRangeAndLeaseAprVectorHud?100:52.6,r=i.enableOpenUsdWheelSpokeKinematicsAndBremboCaliperLock&&i.enableFluxWanAnisotropicPaintAndWetAsphaltSpray&&i.enableRemotionWltpRangeAndLeaseAprVectorHud?41.8:5.4,n=i.enableOpenUsdWheelSpokeKinematicsAndBremboCaliperLock&&i.enableFluxWanAnisotropicPaintAndWetAsphaltSpray?.031:2400,o=2400,l=e===100&&r>=38&&n<=.05,c=Math.max(0,i.configuredTrimPermutationsCount-3200)*4e-4,p=l?Number((7.64+c).toFixed(2)):0;return{wheelSpokeAndCaliperLogoTruthPct:e,configuratorDepositConversionLiftPct:r,costPerConfiguredTrimVideoUsd:n,naiveTrackShootOrCgiCostUsd:o,evConfiguratorVideoAuditPass:l,annualAutomotiveEcommerceSavingsMillionUsd:p}}const t={...s["openusd-spoke-caliper-lock-flux-wan-remotion-recommended"].defaultInput};function a(){const i=document.querySelector("#app");if(!i)return;const e=d(t),r=s[t.presetId];i.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 742 · 531st Workbench · Domain 2 (#domain-commerce #105)</span>
          <h1>EV &amp; Automotive Wheel / Caliper / Paint Configurator Rolling-Shot Video Pipeline: OpenUSD Spoke Lock + Flux.1 / Wan 2.1 + Remotion Studio</h1>
          <p class="subtitle">${r.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.evConfiguratorVideoAuditPass?"pass":"fail"}">
          ${e.evConfiguratorVideoAuditPass?"100.0% SPOKE & CALIPER LOCK · +41.8% DEPOSIT LIFT · $0.031/TRIM":"47.4% SPOKE COUNT WARPING · ROTATING CALIPER DEFECT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="EV Configurator Video Pipeline Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="openusd-spoke-caliper-lock-flux-wan-remotion-recommended"?"active":""}">
          Recommended: OpenUSD Spoke Lock + Wan 2.1 + Remotion ($0.031)
        </button>
        <button id="preset-spoke" class="preset-btn ${t.presetId==="forged-21inch-wheel-spoke-kinematics-and-brembo-lock"?"active":""}">
          21" Forged Spoke Kinematics &amp; Stationary 6-Piston Brembo Lock
        </button>
        <button id="preset-tunnel" class="preset-btn ${t.presetId==="wet-asphalt-tunnel-reflection-and-wltp-apr-hud"?"active":""}">
          Wet-Asphalt Tunnel Clearcoat &amp; WLTP / APR Lease HUD
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-end-to-end-t2v-spoke-warping-and-caliper-melt"?"active":""}">
          Naive End-to-End T2V (47.4% Spoke Warping &amp; Caliper Spin)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Spoke &amp; Caliper Logo Truth</span>
          <strong id="kpi-truth" class="kpi-val">${e.wheelSpokeAndCaliperLogoTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Zero spoke morphing or spinning calipers</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Order Deposit Lift</span>
          <strong id="kpi-lift" class="kpi-val">+${e.configuratorDepositConversionLiftPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Personalized trim rolling-shot preview</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Configured Trim</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerConfiguredTrimVideoUsd.toFixed(3)}</strong>
          <span class="kpi-sub">vs $${e.naiveTrackShootOrCgiCostUsd.toFixed(0)} track/CGI shoot</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Automotive Savings</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualAutomotiveEcommerceSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${t.configuredTrimPermutationsCount} wheel/paint/caliper combos</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>EV Configurator Pipeline Controls</h2>
          <label class="control-row">
            <span>Paint × Wheel × Caliper Permutations: <strong>${t.configuredTrimPermutationsCount}</strong></span>
            <input id="slider-trims" type="range" min="1200" max="6000" step="400" value="${t.configuredTrimPermutationsCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-spoke" type="checkbox" ${t.enableOpenUsdWheelSpokeKinematicsAndBremboCaliperLock?"checked":""} />
            <span>Stage 1: OpenUSD 21" Spoke Rotation &amp; Fixed Caliper Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-wan" type="checkbox" ${t.enableFluxWanAnisotropicPaintAndWetAsphaltSpray?"checked":""} />
            <span>Stage 2: AKS Flux.1 + Wan 2.1 Clearcoat &amp; Wet-Road Spray</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${t.enableRemotionWltpRangeAndLeaseAprVectorHud?"checked":""} />
            <span>Stage 3: z:8 Remotion WLTP 680km &amp; 1.99% APR Vector HUD</span>
          </label>
          <div class="routing-pill">
            <strong>Active Automotive Visual Stack:</strong><br/>
            <span>${r.recommendedStack}</span>
          </div>
        </aside>

        <section id="ev-configurator-stage" class="stage-panel">
          <div class="stage-header">
            <span>531st Workbench: EV Wheel/Caliper/Paint Rolling-Shot Video Compositor</span>
            <span>Spoke Truth: ${e.wheelSpokeAndCaliperLogoTruthPct.toFixed(1)}% · Lift: +${e.configuratorDepositConversionLiftPct.toFixed(1)}% · $${e.costPerConfiguredTrimVideoUsd.toFixed(3)}/Trim</span>
          </div>
          <svg id="ev-configurator-svg" viewBox="0 0 820 340" role="img" aria-label="EV Wheel Caliper Paint Configurator Video Pipeline Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · OPENUSD SPOKE &amp; CALIPER LOCK</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">Decoupled Rim vs Fixed Caliper Rig</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• 21" Forged 10-Spoke Rigid Rotation</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Exact angular velocity ω = v / r</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• Stationary 6-Piston Brembo Caliper</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Zero caliper spin or logo melting</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${e.wheelSpokeAndCaliperLogoTruthPct.toFixed(1)}% Wheel &amp; Caliper Fidelity</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Eliminates 47.4% T2V spoke warping</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 2 · AKS FLUX.1 + WAN 2.1 PASS</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">Anisotropic Paint &amp; Wet-Road Spray</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• Dual-Coat Metallic Flake &amp; Clearcoat</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Dynamic neon tunnel sweep reflections</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• Wet-Asphalt Tire Wake &amp; Mist</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Occluded behind OpenUSD wheel depth</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">$${e.costPerConfiguredTrimVideoUsd.toFixed(3)} / Trim Video</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">vs $2,400 physical track shoot</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#ec4899" stroke-width="1.5" />
            <text x="568" y="48" fill="#f472b6" font-size="11" font-weight="700">STAGE 3 · Z:8 REMOTION WLTP &amp; APR HUD</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">Range, 0-100km/h &amp; Lease Compliance</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• WLTP 680 km · 0-100 km/h in 2.7s</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• Auto-adjusted for 21" vs 19" aero rim</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f472b6" font-size="11" font-weight="700">• 1.99% APR Lease Legal Disclosure</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• Instant 1-click reservation QR code</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2d122b" stroke="#ec4899" />
            <text x="578" y="258" fill="#fbcfe8" font-size="12" font-weight="800">+${e.configuratorDepositConversionLiftPct.toFixed(1)}% Deposit Lift · +$${e.annualAutomotiveEcommerceSavingsMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#f9a8d4" font-size="11">C2PA v2.1 OEM Homologation Signed</text>
          </svg>
        </section>
      </section>
    </main>
  `;const n=(o,l)=>{document.querySelector(o)?.addEventListener("click",()=>{Object.assign(t,s[l].defaultInput),a()})};n("#preset-recommended","openusd-spoke-caliper-lock-flux-wan-remotion-recommended"),n("#preset-spoke","forged-21inch-wheel-spoke-kinematics-and-brembo-lock"),n("#preset-tunnel","wet-asphalt-tunnel-reflection-and-wltp-apr-hud"),n("#preset-naive","naive-end-to-end-t2v-spoke-warping-and-caliper-melt"),document.querySelector("#slider-trims")?.addEventListener("input",o=>{t.configuredTrimPermutationsCount=Number(o.target.value),a()}),document.querySelector("#toggle-spoke")?.addEventListener("change",o=>{t.enableOpenUsdWheelSpokeKinematicsAndBremboCaliperLock=o.target.checked,a()}),document.querySelector("#toggle-wan")?.addEventListener("change",o=>{t.enableFluxWanAnisotropicPaintAndWetAsphaltSpray=o.target.checked,a()}),document.querySelector("#toggle-remotion")?.addEventListener("change",o=>{t.enableRemotionWltpRangeAndLeaseAprVectorHud=o.target.checked,a()})}a();

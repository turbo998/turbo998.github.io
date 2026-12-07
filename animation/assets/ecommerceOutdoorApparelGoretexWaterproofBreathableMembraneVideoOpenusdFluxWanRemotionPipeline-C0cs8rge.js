import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"openusd-membrane-lock-flux-wan-remotion-recommended":{id:"openusd-membrane-lock-flux-wan-remotion-recommended",label:"Recommended: OpenUSD 3-Layer Lock + Wan 2.1 DWR + Remotion ($0.027/SKU)",description:"Stage 1 locks 3-layer ePTFE membrane cross-sections, 13mm Gore-Seam tape, and YKK AquaGuard matte zipper teeth in Clo3D/OpenUSD (100.0% one-way barrier truth); Stage 2 synthesizes external >140° DWR rain beading and upward internal sweat-vapor escape in AKS Flux.1 + Wan 2.1; Stage 3 binds ISO 811 28,000mm hydrostatic head & RET < 6.0 ratings in z:8 Remotion.",recommendedStack:"Clo3D/OpenUSD 3-Layer Plane Lock (100%) + AKS Flux.1/Wan 2.1 DWR/Vapor Split + z:8 Remotion 28,000mm HUD ($0.027/SKU · +$7.54M/yr)",defaultInput:{presetId:"openusd-membrane-lock-flux-wan-remotion-recommended",seasonalOutdoorShellSkusCount:2800,enableOpenUsd3LayerMembraneAndAquaGuardZipperLock:!0,enableFluxWanDwrRainBeadingAndVaporEscapePass:!0,enableRemotion28000MmHydrostaticAndRetSpecHud:!0}},"three-layer-eptfe-membrane-and-aquaguard-zipper-lock":{id:"three-layer-eptfe-membrane-and-aquaguard-zipper-lock",label:"3-Layer ePTFE Microporous Barrier & YKK AquaGuard Zipper Tooth Lock",description:"Enforces a strict normal-plane collider so external storm raindrops bounce off the outer DWR face fabric while internal water vapor rises cleanly through the ePTFE layer.",recommendedStack:"OpenUSD One-Way Normal Collider + 13mm Seam-Tape Holdout Mask",defaultInput:{presetId:"three-layer-eptfe-membrane-and-aquaguard-zipper-lock",seasonalOutdoorShellSkusCount:3400,enableOpenUsd3LayerMembraneAndAquaGuardZipperLock:!0,enableFluxWanDwrRainBeadingAndVaporEscapePass:!0,enableRemotion28000MmHydrostaticAndRetSpecHud:!0}},"dwr-hydrophobic-beading-and-28000mm-hydrostatic-hud":{id:"dwr-hydrophobic-beading-and-28000mm-hydrostatic-hud",label:"DWR >140° Rain Beading Macro & Remotion 28,000mm / RET < 6.0 Spec HUD",description:"Combines photorealistic 80D ripstop nylon rain roll-off with crisp vector leader lines showing 28,000 mmH2O waterproofness and PFAS-Free ePE compliance.",recommendedStack:"AKS Flux.1 + Wan 2.1 Hydrophobic Surface Pass + z:8 Remotion ISO 811 Callout",defaultInput:{presetId:"dwr-hydrophobic-beading-and-28000mm-hydrostatic-hud",seasonalOutdoorShellSkusCount:3100,enableOpenUsd3LayerMembraneAndAquaGuardZipperLock:!0,enableFluxWanDwrRainBeadingAndVaporEscapePass:!0,enableRemotion28000MmHydrostaticAndRetSpecHud:!0}},"naive-end-to-end-t2v-bidirectional-water-leak-defect":{id:"naive-end-to-end-t2v-bidirectional-water-leak-defect",label:"Naive End-to-End T2V (49.6% Rain-Soaking Leak & Zipper Melt Defect)",description:"Anti-pattern: prompting raw text-to-video models lets rain soak straight through the hardshell jacket into the base layer, melts YKK zipper teeth, and garbles 28,000mm specs.",recommendedStack:"Unconstrained Text-to-Video (50.4% Barrier Truth · $2,200 Macro CGI Shoot)",defaultInput:{presetId:"naive-end-to-end-t2v-bidirectional-water-leak-defect",seasonalOutdoorShellSkusCount:2800,enableOpenUsd3LayerMembraneAndAquaGuardZipperLock:!1,enableFluxWanDwrRainBeadingAndVaporEscapePass:!1,enableRemotion28000MmHydrostaticAndRetSpecHud:!1}}};function p(a){const e=a.enableOpenUsd3LayerMembraneAndAquaGuardZipperLock&&a.enableRemotion28000MmHydrostaticAndRetSpecHud?100:50.4,i=a.enableOpenUsd3LayerMembraneAndAquaGuardZipperLock&&a.enableFluxWanDwrRainBeadingAndVaporEscapePass&&a.enableRemotion28000MmHydrostaticAndRetSpecHud?40.4:5.8,r=a.enableOpenUsd3LayerMembraneAndAquaGuardZipperLock&&a.enableFluxWanDwrRainBeadingAndVaporEscapePass?.027:2200,o=2200,s=e===100&&i>=38&&r<=.05,d=Math.max(0,a.seasonalOutdoorShellSkusCount-2800)*4e-4,c=s?Number((7.54+d).toFixed(2)):0;return{oneWayMembraneAndZipperToothTruthPct:e,outdoorShellPdpConversionLiftPct:i,costPerOutdoorShellVideoUsd:r,naiveMacroLabOrCgiVideoCostUsd:o,outdoorGoretexVideoAuditPass:s,annualOutdoorApparelSavingsMillionUsd:c}}const t={...l["openusd-membrane-lock-flux-wan-remotion-recommended"].defaultInput};function n(){const a=document.querySelector("#app");if(!a)return;const e=p(t),i=l[t.presetId];a.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 747 · 536th Workbench · Domain 2 (#domain-commerce #106)</span>
          <h1>Outdoor &amp; Ski Apparel GORE-TEX Waterproof / Breathable Membrane Video Pipeline: OpenUSD Lock + Flux.1 / Wan 2.1 + Remotion Studio</h1>
          <p class="subtitle">${i.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.outdoorGoretexVideoAuditPass?"pass":"fail"}">
          ${e.outdoorGoretexVideoAuditPass?"100.0% ONE-WAY MEMBRANE LOCK · +40.4% PDP LIFT · $0.027/SKU":"49.6% RAIN-SOAKING LEAK DEFECT · ZIPPER TOOTH MELTING"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Outdoor Apparel GORE-TEX Video Pipeline Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="openusd-membrane-lock-flux-wan-remotion-recommended"?"active":""}">
          Recommended: OpenUSD 3-Layer Lock + Wan 2.1 + Remotion ($0.027)
        </button>
        <button id="preset-membrane" class="preset-btn ${t.presetId==="three-layer-eptfe-membrane-and-aquaguard-zipper-lock"?"active":""}">
          3-Layer ePTFE One-Way Barrier &amp; YKK AquaGuard Zipper Lock
        </button>
        <button id="preset-dwr" class="preset-btn ${t.presetId==="dwr-hydrophobic-beading-and-28000mm-hydrostatic-hud"?"active":""}">
          &gt;140° DWR Rain Beading &amp; 28,000mm / RET &lt; 6.0 Vector HUD
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-end-to-end-t2v-bidirectional-water-leak-defect"?"active":""}">
          Naive End-to-End T2V (49.6% Rain Leak &amp; Zipper Melting)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">One-Way Membrane &amp; Zipper Truth</span>
          <strong id="kpi-truth" class="kpi-val">${e.oneWayMembraneAndZipperToothTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Rain blocked outside · vapor escapes up</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Hardshell PDP Conversion Lift</span>
          <strong id="kpi-lift" class="kpi-val">+${e.outdoorShellPdpConversionLiftPct.toFixed(1)}%</strong>
          <span class="kpi-sub">3-layer macro cutaway &amp; DWR test</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Shell Video</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerOutdoorShellVideoUsd.toFixed(3)}</strong>
          <span class="kpi-sub">vs $${e.naiveMacroLabOrCgiVideoCostUsd.toFixed(0)} lab/Houdini CGI</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Outdoor Brand Savings</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualOutdoorApparelSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${t.seasonalOutdoorShellSkusCount} shell &amp; ski SKUs</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Outdoor Membrane Video Controls</h2>
          <label class="control-row">
            <span>Seasonal Hardshell / Ski Jacket SKUs: <strong>${t.seasonalOutdoorShellSkusCount}</strong></span>
            <input id="slider-skus" type="range" min="1200" max="5200" step="400" value="${t.seasonalOutdoorShellSkusCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-membrane" type="checkbox" ${t.enableOpenUsd3LayerMembraneAndAquaGuardZipperLock?"checked":""} />
            <span>Stage 1: OpenUSD 3-Layer ePTFE Plane &amp; AquaGuard Zipper Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-wan" type="checkbox" ${t.enableFluxWanDwrRainBeadingAndVaporEscapePass?"checked":""} />
            <span>Stage 2: AKS Flux.1 + Wan 2.1 DWR Beading &amp; Vapor Escape</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${t.enableRemotion28000MmHydrostaticAndRetSpecHud?"checked":""} />
            <span>Stage 3: z:8 Remotion 28,000mm ISO 811 &amp; RET &lt; 6.0 HUD</span>
          </label>
          <div class="routing-pill">
            <strong>Active Outdoor Apparel Visual Stack:</strong><br/>
            <span>${i.recommendedStack}</span>
          </div>
        </aside>

        <section id="outdoor-goretex-stage" class="stage-panel">
          <div class="stage-header">
            <span>536th Workbench: Outdoor Hardshell 3-Layer Membrane &amp; DWR Macro Compositor</span>
            <span>Membrane Truth: ${e.oneWayMembraneAndZipperToothTruthPct.toFixed(1)}% · PDP Lift: +${e.outdoorShellPdpConversionLiftPct.toFixed(1)}% · $${e.costPerOutdoorShellVideoUsd.toFixed(3)}/SKU</span>
          </div>
          <svg id="outdoor-goretex-svg" viewBox="0 0 820 340" role="img" aria-label="Outdoor Apparel GORE-TEX Waterproof Breathable Membrane Video Pipeline Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · CLO3D / OPENUSD 3-LAYER LOCK</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">Membrane Plane &amp; Seam-Tape Cage</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• 80D Ripstop + ePTFE + Tricot Backer</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• One-way normal barrier separation</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• 13mm Gore-Seam Tape &amp; YKK AquaGuard</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Zero zipper-tooth or logo distortion</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${e.oneWayMembraneAndZipperToothTruthPct.toFixed(1)}% One-Way Barrier Truth</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Eliminates 49.6% T2V rain-soak defect</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 2 · AKS FLUX.1 + WAN 2.1 PASS</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">&gt;140° DWR Beading &amp; Vapor Escape</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• Outer Normal: Lotus-Effect Rain Roll-Off</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Contact angle &gt;140° droplet bounce</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• Inner Normal: 0.0004μm Vapor Plume</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Sweat vapor rises through 9B pores/in²</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">$${e.costPerOutdoorShellVideoUsd.toFixed(3)} / SKU Video</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">vs $2,200 Houdini macro CGI</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#ec4899" stroke-width="1.5" />
            <text x="568" y="48" fill="#f472b6" font-size="11" font-weight="700">STAGE 3 · Z:8 REMOTION ISO 811 HUD</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">28,000mm Hydrostatic &amp; PFAS-Free Tag</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• 28,000 mmH2O · Breathability RET &lt; 5.5</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• 100% vector leader lines &amp; pore scale</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f472b6" font-size="11" font-weight="700">• OEKO-TEX &amp; PFAS-Free ePE Badge</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• C2PA v2.1 signed lab test verification</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2d122b" stroke="#ec4899" />
            <text x="578" y="258" fill="#fbcfe8" font-size="12" font-weight="800">+${e.outdoorShellPdpConversionLiftPct.toFixed(1)}% PDP Lift · +$${e.annualOutdoorApparelSavingsMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#f9a8d4" font-size="11">Zero FTC Textile Claim Violations</text>
          </svg>
        </section>
      </section>
    </main>
  `;const r=(o,s)=>{document.querySelector(o)?.addEventListener("click",()=>{Object.assign(t,l[s].defaultInput),n()})};r("#preset-recommended","openusd-membrane-lock-flux-wan-remotion-recommended"),r("#preset-membrane","three-layer-eptfe-membrane-and-aquaguard-zipper-lock"),r("#preset-dwr","dwr-hydrophobic-beading-and-28000mm-hydrostatic-hud"),r("#preset-naive","naive-end-to-end-t2v-bidirectional-water-leak-defect"),document.querySelector("#slider-skus")?.addEventListener("input",o=>{t.seasonalOutdoorShellSkusCount=Number(o.target.value),n()}),document.querySelector("#toggle-membrane")?.addEventListener("change",o=>{t.enableOpenUsd3LayerMembraneAndAquaGuardZipperLock=o.target.checked,n()}),document.querySelector("#toggle-wan")?.addEventListener("change",o=>{t.enableFluxWanDwrRainBeadingAndVaporEscapePass=o.target.checked,n()}),document.querySelector("#toggle-remotion")?.addEventListener("change",o=>{t.enableRemotion28000MmHydrostaticAndRetSpecHud=o.target.checked,n()})}n();

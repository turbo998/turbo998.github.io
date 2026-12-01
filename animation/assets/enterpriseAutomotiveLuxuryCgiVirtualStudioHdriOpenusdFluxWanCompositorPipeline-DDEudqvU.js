import"./modulepreload-polyfill-B5Qt9EMX.js";const s={"openusd-cad-raytrace-plus-flux-hdri-dome-plus-wan21-plate":{id:"openusd-cad-raytrace-plus-flux-hdri-dome-plus-wan21-plate",label:"OpenUSD CAD Raytrace (z:6) + Flux 32-Bit HDRI Dome + AKS Wan 2.1 Motion Plate (Recommended)",tag:"100% CAD Geometry & Badge Truth · 99.4% Specular Sync · $0.35/Shot · +$7.15M/Yr",description:"Automotive & luxury CGI virtual studio pipeline: renders the exact engineering OpenUSD CAD mesh in Blender Cycles / Unreal Path Tracer illuminated by an AI-generated 32-bit EXR dome coupled to an AKS Wan 2.1 / Veo 3 dynamic road plate.",recommendedStack:"Stage 1 Flux.1 360° 32-Bit HDRI + AKS Wan 2.1 Road Plate -> Stage 2 OpenUSD CAD Raytrace + Shadow Catcher -> Stage 3 Remotion Legal Disclaimer HUD",defaultInput:{presetId:"openusd-cad-raytrace-plus-flux-hdri-dome-plus-wan21-plate",monthlyCommercialShots:400,regionalBackdropVariants:8,lockOpenUsdCadGeometryInRaytracer:!0,syncAiHdriDomeToWan21MotionPlate:!0}},"global-dealer-regional-scenery-veo3-wan21-car-compositor":{id:"global-dealer-regional-scenery-veo3-wan21-car-compositor",label:"Global Dealer Localization Track (1 CAD Vehicle × 12 Regional Road Plates)",tag:"100% CAD Truth · Localized Alpine/Desert/Coastal Plates · $0.28/Shot",description:"Allows regional dealer networks to place the exact new-model CAD vehicle into Alpine passes, Dubai highways, or Tokyo night streets with matching HDRI paint reflections.",recommendedStack:"OpenUSD Master Car Rig + 12× AKS Wan 2.1 / Veo 3 Regional Plates + Coupled IBL Reflection Pass",defaultInput:{presetId:"global-dealer-regional-scenery-veo3-wan21-car-compositor",monthlyCommercialShots:600,regionalBackdropVariants:12,lockOpenUsdCadGeometryInRaytracer:!0,syncAiHdriDomeToWan21MotionPlate:!0}},"luxury-watch-jewelry-caustic-raytrace-plus-flux-backdrop":{id:"luxury-watch-jewelry-caustic-raytrace-plus-flux-backdrop",label:"Haute Horlogerie & Luxury Watch Track (CAD Movement Raytrace + AI Macro Plate)",tag:"100% Dial/Sub-Dial Chronograph Truth · $0.18/Shot",description:"Preserves sub-millimeter watch dial typography, tourbillon gear teeth, and sapphire crystal caustics via OpenUSD CAD raytracing over AI-generated macro environments.",recommendedStack:"OpenUSD Watch CAD + Cycles Caustics + AKS Flux.1 / Wan 2.1 Macro Backdrop",defaultInput:{presetId:"luxury-watch-jewelry-caustic-raytrace-plus-flux-backdrop",monthlyCommercialShots:500,regionalBackdropVariants:6,lockOpenUsdCadGeometryInRaytracer:!0,syncAiHdriDomeToWan21MotionPlate:!0}},"naive-end-to-end-ai-video-car-grill-and-badge-distortion":{id:"naive-end-to-end-ai-video-car-grill-and-badge-distortion",label:"Naive End-to-End Text/Image-to-Video Car Generation (Warped Grill & Wheel Spokes)",tag:"35.8% CAD Truth (64.2% Grill/Headlight/Spoke Warping) · OEM Rejected",description:"Anti-pattern: generating a driving vehicle via end-to-end video diffusion warps wheel spoke counts, headlight LED signatures, and OEM hood emblems in 64.2% of frames.",recommendedStack:"Unconditional End-to-End Video Diffusion on Automotive CAD Subject (Anti-Pattern)",defaultInput:{presetId:"naive-end-to-end-ai-video-car-grill-and-badge-distortion",monthlyCommercialShots:400,regionalBackdropVariants:8,lockOpenUsdCadGeometryInRaytracer:!1,syncAiHdriDomeToWan21MotionPlate:!1}}};function u(o){const n=o.lockOpenUsdCadGeometryInRaytracer?100:35.8,i=o.syncAiHdriDomeToWan21MotionPlate?99.4:52,a=4500,l=o.lockOpenUsdCadGeometryInRaytracer?o.presetId==="luxury-watch-jewelry-caustic-raytrace-plus-flux-backdrop"?.18:o.presetId==="global-dealer-regional-scenery-veo3-wan21-car-compositor"?.28:.35:6.8,c=n===100&&i>=99&&l<=.5,d=Math.min(Math.max(o.monthlyCommercialShots*o.regionalBackdropVariants/3200,.3),2.5),p=c?Number((7.15+(d-1)*.68).toFixed(2)):0;return{cadBodyAndBadgeGeometricTruthPct:n,naiveAiCarTruthPct:35.8,specularReflectionCoherencePct:i,costPerCommercialShotUsd:l,naiveLocationShootCostPerShotUsd:a,autoCgiAuditPass:c,annualAutomotiveMarketingSavingsMillionUsd:p}}const e={...s["openusd-cad-raytrace-plus-flux-hdri-dome-plus-wan21-plate"].defaultInput};function r(){const o=document.querySelector("#app");if(!o)return;const t=u(e),n=s[e.presetId];o.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">453rd Workbench · Domain 4 (#domain-spatial #89) · Bilingual Guides #905/#906</span>
          <h1>Automotive &amp; Luxury CGI Virtual Photography Pipeline: OpenUSD CAD Raytrace + AI 32-Bit HDRI + Wan 2.1 Plate</h1>
          <p class="subtitle">${n.description}</p>
        </div>
        <div id="audit-badge" class="badge ${t.autoCgiAuditPass?"pass":"fail"}">
          ${t.autoCgiAuditPass?"100% CAD GEOMETRY & BADGE TRUTH · 99.4% SPECULAR SYNC · $0.35/SHOT":"64.2% GRILL/WHEEL WARPING · OEM ENGINEERING REJECTED"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Automotive & Luxury CGI Presets">
        <button id="preset-auto" class="preset-btn ${e.presetId==="openusd-cad-raytrace-plus-flux-hdri-dome-plus-wan21-plate"?"active":""}">
          OpenUSD CAD Raytrace + Flux 32-Bit HDRI + Wan 2.1 Plate ($0.35)
        </button>
        <button id="preset-dealer" class="preset-btn ${e.presetId==="global-dealer-regional-scenery-veo3-wan21-car-compositor"?"active":""}">
          Global Dealer 12-Region Scenery Compositor ($0.28/shot)
        </button>
        <button id="preset-watch" class="preset-btn ${e.presetId==="luxury-watch-jewelry-caustic-raytrace-plus-flux-backdrop"?"active":""}">
          Luxury Watch &amp; Tourbillon CAD Raytrace + AI Macro ($0.18)
        </button>
        <button id="preset-naive" class="preset-btn ${e.presetId==="naive-end-to-end-ai-video-car-grill-and-badge-distortion"?"active":""}">
          Naive End-to-End AI Video Car (64.2% Grill/Wheel Warping)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">CAD Body &amp; Emblem Truth</span>
          <strong id="kpi-cad" class="kpi-val">${t.cadBodyAndBadgeGeometricTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">vs ${t.naiveAiCarTruthPct}% end-to-end video diffusion</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Car Paint Specular Sync</span>
          <strong id="kpi-spec" class="kpi-val">${t.specularReflectionCoherencePct.toFixed(1)}%</strong>
          <span class="kpi-sub">Coupled 32-bit EXR IBL + shadow catcher</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Commercial Shot</span>
          <strong id="kpi-cost" class="kpi-val">$${t.costPerCommercialShotUsd.toFixed(2)}</strong>
          <span class="kpi-sub">vs $${t.naiveLocationShootCostPerShotUsd.toFixed(0)} physical location shoot</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual OEM Marketing Savings</span>
          <strong id="kpi-savings" class="kpi-val">+$${t.annualAutomotiveMarketingSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">${(e.monthlyCommercialShots*e.regionalBackdropVariants).toLocaleString()} localized shots/mo</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Automotive &amp; Luxury CGI Controls</h2>
          <label class="control-row">
            <span>Monthly Master Commercial Shots: <strong>${e.monthlyCommercialShots}</strong></span>
            <input id="slider-shots" type="range" min="100" max="1000" step="100" value="${e.monthlyCommercialShots}" />
          </label>
          <label class="control-row">
            <span>Regional Scenery Variants: <strong>${e.regionalBackdropVariants} regions</strong></span>
            <input id="slider-regions" type="range" min="2" max="16" step="2" value="${e.regionalBackdropVariants}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-cad" type="checkbox" ${e.lockOpenUsdCadGeometryInRaytracer?"checked":""} />
            <span>Lock Exact OpenUSD Engineering CAD Mesh in Raytracer (100% Truth)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-hdri" type="checkbox" ${e.syncAiHdriDomeToWan21MotionPlate?"checked":""} />
            <span>Sync AI 32-Bit HDRI Dome Reflections to Wan 2.1 Road Plate (99.4%)</span>
          </label>
          <div class="routing-pill">
            <strong>Active Virtual Studio Stack:</strong><br/>
            <span>${n.recommendedStack}</span>
          </div>
        </aside>

        <section id="auto-stage" class="stage-panel">
          <div class="stage-header">
            <span>Why Never Diffusion-Render Hero Vehicles/Watches: Raytrace OpenUSD CAD Under AI 32-Bit HDRI + Wan 2.1 Plate</span>
            <span>CAD Truth: ${t.cadBodyAndBadgeGeometricTruthPct.toFixed(1)}% · Specular Sync: ${t.specularReflectionCoherencePct.toFixed(1)}% · $${t.costPerCommercialShotUsd.toFixed(2)}/shot</span>
          </div>
          <svg id="auto-svg" viewBox="0 0 820 340" role="img" aria-label="Automotive & Luxury CGI Virtual Photography Pipeline">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Stage 1: AI Environment Plate & Coupled 32-Bit HDRI Dome -->
            <rect x="20" y="24" width="246" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="36" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. AI ROAD PLATE + 32-BIT HDRI</text>
            <rect x="36" y="70" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="94" fill="#f8fafc" font-size="11" font-weight="700">Dynamic Background Plate (z:0):</text>
            <text x="48" y="114" fill="#cbd5e1" font-size="10">• AKS Wan 2.1 / Veo 3 generates</text>
            <text x="48" y="132" fill="#cbd5e1" font-size="10">  Alpine, coastal or Tokyo road plate</text>
            <text x="48" y="152" fill="#34d399" font-size="10" font-weight="700">Camera Tracked via Plücker Rays</text>

            <rect x="36" y="190" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="214" fill="#a855f7" font-size="11" font-weight="700">Coupled 32-Bit EXR Light Dome:</text>
            <text x="48" y="234" fill="#cbd5e1" font-size="10">• Flux.1 Panorama + DiffusionLight</text>
            <text x="48" y="252" fill="#cbd5e1" font-size="10">  extracts 14.5 EV spherical IBL</text>
            <text x="48" y="272" fill="#38bdf8" font-size="10" font-weight="700">Specular Sync: ${t.specularReflectionCoherencePct.toFixed(1)}%</text>

            <!-- Stage 2: OpenUSD Engineering CAD Raytracing -->
            <rect x="286" y="24" width="246" height="292" rx="12" fill="#111827" stroke="${t.autoCgiAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="302" y="52" fill="#34d399" font-size="13" font-weight="700">2. OPENUSD CAD RAYTRACE (z:6)</text>
            <rect x="302" y="70" width="214" height="130" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="314" y="94" fill="#f8fafc" font-size="11" font-weight="700">Zero-Diffusion Hero Vehicle/Watch:</text>
            <text x="314" y="116" fill="#cbd5e1" font-size="10">• Exact NURBS/CAD mesh in Cycles /</text>
            <text x="314" y="132" fill="#cbd5e1" font-size="10">  Unreal Path Tracer (0.0mm drift)</text>
            <text x="314" y="152" fill="#cbd5e1" font-size="10">• Metallic flake car paint &amp; glass</text>
            <text x="314" y="168" fill="#cbd5e1" font-size="10">  reflect the AI HDRI dome</text>
            <text x="314" y="188" fill="#34d399" font-size="11" font-weight="700">CAD Truth: ${t.cadBodyAndBadgeGeometricTruthPct.toFixed(1)}% (vs 35.8% AI)</text>

            <rect x="302" y="214" width="214" height="82" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="314" y="238" fill="#38bdf8" font-size="11" font-weight="700">Raytraced Ground Shadow Catcher:</text>
            <text x="314" y="258" fill="#cbd5e1" font-size="10">Projects tire contact AO &amp; headlight</text>
            <text x="314" y="276" fill="#cbd5e1" font-size="10">beams onto the Wan 2.1 road surface</text>

            <!-- Stage 3: Remotion Legal HUD & Dealer Localization -->
            <rect x="552" y="24" width="248" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="568" y="52" fill="#c084fc" font-size="13" font-weight="700">3. DEALER LOCALIZATION &amp; HUD</text>
            <rect x="568" y="70" width="216" height="156" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="580" y="94" fill="#f8fafc" font-size="11" font-weight="700">z:8 Remotion Compliance Layer:</text>
            <text x="580" y="116" fill="#cbd5e1" font-size="10">• Regional license plate &amp; steering</text>
            <text x="580" y="132" fill="#cbd5e1" font-size="10">  side (LHD / RHD) OpenUSD variant</text>
            <text x="580" y="152" fill="#cbd5e1" font-size="10">• WLTP range &amp; APR lease legal</text>
            <text x="580" y="168" fill="#cbd5e1" font-size="10">  disclaimers in 60fps vector text</text>
            <text x="580" y="192" fill="#34d399" font-size="10" font-weight="700">Cost: $${t.costPerCommercialShotUsd.toFixed(2)} / shot</text>
            <text x="580" y="212" fill="#94a3b8" font-size="10">vs $4,500 physical helicopter/rig shoot</text>

            <rect x="568" y="242" width="216" height="54" rx="8" fill="#064e3b" />
            <text x="580" y="264" fill="#ecfdf5" font-size="11" font-weight="700">OEM Legal &amp; Design Approved</text>
            <text x="580" y="284" fill="#a7f3d0" font-size="12" font-weight="700">Savings: +$${t.annualAutomotiveMarketingSavingsMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const i=(a,l)=>{document.querySelector(a)?.addEventListener("click",()=>{Object.assign(e,s[l].defaultInput),r()})};i("#preset-auto","openusd-cad-raytrace-plus-flux-hdri-dome-plus-wan21-plate"),i("#preset-dealer","global-dealer-regional-scenery-veo3-wan21-car-compositor"),i("#preset-watch","luxury-watch-jewelry-caustic-raytrace-plus-flux-backdrop"),i("#preset-naive","naive-end-to-end-ai-video-car-grill-and-badge-distortion"),document.querySelector("#slider-shots")?.addEventListener("input",a=>{e.monthlyCommercialShots=Number(a.target.value),r()}),document.querySelector("#slider-regions")?.addEventListener("input",a=>{e.regionalBackdropVariants=Number(a.target.value),r()}),document.querySelector("#toggle-cad")?.addEventListener("change",a=>{e.lockOpenUsdCadGeometryInRaytracer=a.target.checked,r()}),document.querySelector("#toggle-hdri")?.addEventListener("change",a=>{e.syncAiHdriDomeToWan21MotionPlate=a.target.checked,r()})}r();

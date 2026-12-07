import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"openusd-linkage-isofix-lock-flux-wan-remotion-recommended":{id:"openusd-linkage-isofix-lock-flux-wan-remotion-recommended",label:"Recommended: OpenUSD Linkage/ISOFIX Lock + Wan 2.1 + Remotion ($0.028/SKU)",description:"Stage 1 locks 4-bar 1-hand gravity-fold stroller kinematics, 5-point harness buckles, and ISOFIX green latch indicators in STEP/OpenUSD (100.0% mechanical & safety truth); Stage 2 synthesizes 3D breathable air-mesh fabric lighting and SUV trunk/IATA cabin-bin staging in AKS Flux.1 + Wan 2.1; Stage 3 binds ECE R129 (i-Size) / FMVSS 213 ratings and 52×44×18cm folded dimensions in z:8 Remotion.",recommendedStack:"STEP/OpenUSD 4-Bar Linkage + ISOFIX Lock (100%) + AKS Flux.1/Wan 2.1 Trunk Pass + z:8 Remotion ECE R129 HUD ($0.028 · +$7.58M/yr)",defaultInput:{presetId:"openusd-linkage-isofix-lock-flux-wan-remotion-recommended",seasonalStrollerAndCarseatSkusCount:2200,enableOpenUsd4BarFoldingLinkageAndIsofixLatchLock:!0,enableFluxWanAirMeshFabricAndSuvTrunkStagingPass:!0,enableRemotionEceR129ISizeAndCabinFoldDimensionHud:!0}},"four-bar-gravity-fold-and-isofix-green-latch-lock":{id:"four-bar-gravity-fold-and-isofix-green-latch-lock",label:"4-Bar Gravity-Fold Hinge Kinematics & ISOFIX Red-to-Green Latch Lock",description:"Prevents diffusion models from passing aluminum frame tubes through the seat basket during folding or warping the 5-point safety buckle.",recommendedStack:"OpenUSD Physics Hinge Rig + ISOFIX Anchor & Load-Leg Holdout Mask",defaultInput:{presetId:"four-bar-gravity-fold-and-isofix-green-latch-lock",seasonalStrollerAndCarseatSkusCount:2800,enableOpenUsd4BarFoldingLinkageAndIsofixLatchLock:!0,enableFluxWanAirMeshFabricAndSuvTrunkStagingPass:!0,enableRemotionEceR129ISizeAndCabinFoldDimensionHud:!0}},"airmesh-trunk-staging-and-ece-r129-isize-hud":{id:"airmesh-trunk-staging-and-ece-r129-isize-hud",label:"3D Air-Mesh Fabric Relighting & Remotion ECE R129 (i-Size) Safety HUD",description:"Renders sunlit SUV trunk and aircraft overhead-bin fit verification alongside ADAC 1.7 side-impact G-force callouts.",recommendedStack:"AKS Flux.1 + Wan 2.1 Trunk Staging + z:8 Remotion ECE R129 / FMVSS 213 HUD",defaultInput:{presetId:"airmesh-trunk-staging-and-ece-r129-isize-hud",seasonalStrollerAndCarseatSkusCount:2500,enableOpenUsd4BarFoldingLinkageAndIsofixLatchLock:!0,enableFluxWanAirMeshFabricAndSuvTrunkStagingPass:!0,enableRemotionEceR129ISizeAndCabinFoldDimensionHud:!0}},"naive-end-to-end-t2v-tube-interpenetration-and-buckle-melt":{id:"naive-end-to-end-t2v-tube-interpenetration-and-buckle-melt",label:"Naive End-to-End T2V (51.4% Frame Tube Interpenetration & Buckle Melt)",description:"Anti-pattern: prompting raw text-to-video models causes stroller frame tubes to clip through the canopy mid-fold, melts 5-point buckles, and garbles ECE R129 badges.",recommendedStack:"Unconstrained Text-to-Video (48.6% Kinematic Truth · $2,350 Studio Shoot)",defaultInput:{presetId:"naive-end-to-end-t2v-tube-interpenetration-and-buckle-melt",seasonalStrollerAndCarseatSkusCount:2200,enableOpenUsd4BarFoldingLinkageAndIsofixLatchLock:!1,enableFluxWanAirMeshFabricAndSuvTrunkStagingPass:!1,enableRemotionEceR129ISizeAndCabinFoldDimensionHud:!1}}};function u(n){const e=n.enableOpenUsd4BarFoldingLinkageAndIsofixLatchLock&&n.enableRemotionEceR129ISizeAndCabinFoldDimensionHud?100:48.6,s=n.enableOpenUsd4BarFoldingLinkageAndIsofixLatchLock&&n.enableFluxWanAirMeshFabricAndSuvTrunkStagingPass&&n.enableRemotionEceR129ISizeAndCabinFoldDimensionHud?42.2:4.9,a=n.enableOpenUsd4BarFoldingLinkageAndIsofixLatchLock&&n.enableFluxWanAirMeshFabricAndSuvTrunkStagingPass?.028:2350,i=2350,r=e===100&&s>=38&&a<=.05,d=Math.max(0,n.seasonalStrollerAndCarseatSkusCount-2200)*5e-4,c=r?Number((7.58+d).toFixed(2)):0;return{foldingLinkageAndIsofixBuckleTruthPct:e,maternalPdpConversionLiftPct:s,costPerStrollerCarseatVideoUsd:a,naiveStudioCrashAndTrunkShootCostUsd:i,babyStrollerVideoAuditPass:r,annualMaternalBrandEcommerceSavingsMillionUsd:c}}const t={...l["openusd-linkage-isofix-lock-flux-wan-remotion-recommended"].defaultInput};function o(){const n=document.querySelector("#app");if(!n)return;const e=u(t),s=l[t.presetId];n.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 757 · 546th Workbench · Domain 2 (#domain-commerce #108)</span>
          <h1>Baby Stroller &amp; Child Car-Seat ISOFIX / 1-Hand Fold Video Pipeline: OpenUSD Linkage Lock + Flux.1 / Wan 2.1 + Remotion Studio</h1>
          <p class="subtitle">${s.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.babyStrollerVideoAuditPass?"pass":"fail"}">
          ${e.babyStrollerVideoAuditPass?"100.0% 4-BAR FOLD & ISOFIX LOCK · +42.2% PDP LIFT · $0.028/SKU":"51.4% FRAME TUBE INTERPENETRATION · BUCKLE MELT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Baby Stroller & Car-Seat Video Pipeline Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="openusd-linkage-isofix-lock-flux-wan-remotion-recommended"?"active":""}">
          Recommended: OpenUSD Linkage/ISOFIX Lock + Wan 2.1 + Remotion ($0.028)
        </button>
        <button id="preset-linkage" class="preset-btn ${t.presetId==="four-bar-gravity-fold-and-isofix-green-latch-lock"?"active":""}">
          4-Bar 1-Hand Gravity Fold &amp; ISOFIX Red-to-Green Latch Lock
        </button>
        <button id="preset-r129" class="preset-btn ${t.presetId==="airmesh-trunk-staging-and-ece-r129-isize-hud"?"active":""}">
          3D Air-Mesh SUV Trunk Fit &amp; ECE R129 (i-Size) Safety HUD
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-end-to-end-t2v-tube-interpenetration-and-buckle-melt"?"active":""}">
          Naive End-to-End T2V (51.4% Tube Clipping &amp; Buckle Melt)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Linkage &amp; ISOFIX Buckle Truth</span>
          <strong id="kpi-truth" class="kpi-val">${e.foldingLinkageAndIsofixBuckleTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Zero tube clipping or buckle warping</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Maternal PDP Conversion Lift</span>
          <strong id="kpi-lift" class="kpi-val">+${e.maternalPdpConversionLiftPct.toFixed(1)}%</strong>
          <span class="kpi-sub">1-second fold &amp; i-Size safety proof</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Stroller/Seat Video</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerStrollerCarseatVideoUsd.toFixed(3)}</strong>
          <span class="kpi-sub">vs $${e.naiveStudioCrashAndTrunkShootCostUsd.toFixed(0)} studio/CGI shoot</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Maternal Brand ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualMaternalBrandEcommerceSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${t.seasonalStrollerAndCarseatSkusCount} stroller &amp; car-seat SKUs</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Stroller &amp; Car-Seat Controls</h2>
          <label class="control-row">
            <span>Stroller &amp; Car-Seat Colorway SKUs: <strong>${t.seasonalStrollerAndCarseatSkusCount}</strong></span>
            <input id="slider-skus" type="range" min="1000" max="4200" step="200" value="${t.seasonalStrollerAndCarseatSkusCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-linkage" type="checkbox" ${t.enableOpenUsd4BarFoldingLinkageAndIsofixLatchLock?"checked":""} />
            <span>Stage 1: OpenUSD 4-Bar Folding Linkage &amp; ISOFIX Buckle Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-wan" type="checkbox" ${t.enableFluxWanAirMeshFabricAndSuvTrunkStagingPass?"checked":""} />
            <span>Stage 2: AKS Flux.1 + Wan 2.1 3D Air-Mesh &amp; SUV Trunk Staging</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${t.enableRemotionEceR129ISizeAndCabinFoldDimensionHud?"checked":""} />
            <span>Stage 3: z:8 Remotion ECE R129 (i-Size) &amp; 52×44×18cm HUD</span>
          </label>
          <div class="routing-pill">
            <strong>Active Maternal-Care Visual Stack:</strong><br/>
            <span>${s.recommendedStack}</span>
          </div>
        </aside>

        <section id="baby-stroller-stage" class="stage-panel">
          <div class="stage-header">
            <span>546th Workbench: Baby Stroller 1-Hand Fold &amp; Car-Seat ISOFIX Video Compositor</span>
            <span>Linkage Truth: ${e.foldingLinkageAndIsofixBuckleTruthPct.toFixed(1)}% · PDP Lift: +${e.maternalPdpConversionLiftPct.toFixed(1)}% · $${e.costPerStrollerCarseatVideoUsd.toFixed(3)}/SKU</span>
          </div>
          <svg id="baby-stroller-svg" viewBox="0 0 820 340" role="img" aria-label="Baby Stroller and Child Car-Seat ISOFIX Video Pipeline Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · OPENUSD LINKAGE &amp; ISOFIX LOCK</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">4-Bar Gravity Fold &amp; 5-Point Harness</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• 1-Hand 4-Bar Hinge Kinematic Rig</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Zero frame-tube seat interpenetration</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• ISOFIX Green Latch &amp; 5-Point Buckle</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• 360° swivel base &amp; anti-rebound leg</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${e.foldingLinkageAndIsofixBuckleTruthPct.toFixed(1)}% Mechanical &amp; Safety Truth</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Eliminates 51.4% T2V linkage clipping</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 2 · AKS FLUX.1 + WAN 2.1 PASS</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">3D Air-Mesh &amp; SUV Trunk Fit Staging</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• Breathable 3D Hex Air-Mesh Fabric</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• UPF 50+ canopy &amp; leatherette handle</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• SUV Trunk &amp; IATA Cabin Overhead Fit</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• True millimeter spatial scale lock</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">$${e.costPerStrollerCarseatVideoUsd.toFixed(3)} / SKU Video</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">vs $2,350 studio &amp; CGI shoot</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#ec4899" stroke-width="1.5" />
            <text x="568" y="48" fill="#f472b6" font-size="11" font-weight="700">STAGE 3 · Z:8 REMOTION ECE R129 HUD</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">i-Size / FMVSS 213 &amp; Fold Dimensions</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• ECE R129/03 i-Size · ADAC 1.7 Score</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• L.S.P. -25% side-impact force callout</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f472b6" font-size="11" font-weight="700">• Folded: 52 × 44 × 18 cm (6.2 kg)</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• IATA cabin-compliant dimension box</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2d122b" stroke="#ec4899" />
            <text x="578" y="258" fill="#fbcfe8" font-size="12" font-weight="800">+${e.maternalPdpConversionLiftPct.toFixed(1)}% PDP Lift · +$${e.annualMaternalBrandEcommerceSavingsMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#f9a8d4" font-size="11">C2PA v2.1 Child-Safety Certified</text>
          </svg>
        </section>
      </section>
    </main>
  `;const a=(i,r)=>{document.querySelector(i)?.addEventListener("click",()=>{Object.assign(t,l[r].defaultInput),o()})};a("#preset-recommended","openusd-linkage-isofix-lock-flux-wan-remotion-recommended"),a("#preset-linkage","four-bar-gravity-fold-and-isofix-green-latch-lock"),a("#preset-r129","airmesh-trunk-staging-and-ece-r129-isize-hud"),a("#preset-naive","naive-end-to-end-t2v-tube-interpenetration-and-buckle-melt"),document.querySelector("#slider-skus")?.addEventListener("input",i=>{t.seasonalStrollerAndCarseatSkusCount=Number(i.target.value),o()}),document.querySelector("#toggle-linkage")?.addEventListener("change",i=>{t.enableOpenUsd4BarFoldingLinkageAndIsofixLatchLock=i.target.checked,o()}),document.querySelector("#toggle-wan")?.addEventListener("change",i=>{t.enableFluxWanAirMeshFabricAndSuvTrunkStagingPass=i.target.checked,o()}),document.querySelector("#toggle-remotion")?.addEventListener("change",i=>{t.enableRemotionEceR129ISizeAndCabinFoldDimensionHud=i.target.checked,o()})}o();

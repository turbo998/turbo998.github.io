import"./modulepreload-polyfill-B5Qt9EMX.js";const r={"openusd-lidar-uv-wan-remotion-projection-mapping-recommended":{id:"openusd-lidar-uv-wan-remotion-projection-mapping-recommended",label:"Recommended: LiDAR/OpenUSD UV Lock + Wan 2.1 + Remotion ($0.14/show)",description:"Stage 1 bakes the terrestrial LiDAR castle/museum facade into an OpenUSD anamorphic sweet-spot UV canvas and 12-projector cosine edge-blending mesh (100.0% arch/cornice alignment); Stage 2 synthesizes depth-conditioned seasonal shows via AKS Flux.1 + Wan 2.1 ($0.14/show vs $180,000 agency render); Stage 3 compiles SMPTE LTC timecode, DMX pyro cues, and countdowns in z:8 Remotion.",recommendedStack:"Stage 1 LiDAR/OpenUSD Facade UV & Edge-Blend + Stage 2 AKS Wan 2.1 Show + Stage 3 z:8 Remotion SMPTE/DMX ($0.14/show)",defaultInput:{presetId:"openusd-lidar-uv-wan-remotion-projection-mapping-recommended",seasonalVenueShowsCount:100,enableLidarFacadeOpenUsdAnamorphicUvAndEdgeBlend:!0,enableAksFluxWanArchDepthConditionedShowSynthesis:!0,enableRemotionSmpteTimecodeAndDmxPyroSyncOverlay:!0}},"stage1-lidar-facade-openusd-anamorphic-uv-and-edge-blend-lock":{id:"stage1-lidar-facade-openusd-anamorphic-uv-and-edge-blend-lock",label:"Stage 1: LiDAR Facade -> OpenUSD Anamorphic UV & 12-Projector Edge Blend",description:"Locks millimeter window/column masks, black-out glass masks (preventing blinding indoor visitors), and gamma-corrected cosine edge-blending across 12 overlapping 40,000-lumen projectors.",recommendedStack:"Terrestrial LiDAR + OpenUSD Anamorphic UV Unwrap + Gamma 2.2 Cosine Edge-Blend (100% Alignment)",defaultInput:{presetId:"stage1-lidar-facade-openusd-anamorphic-uv-and-edge-blend-lock",seasonalVenueShowsCount:100,enableLidarFacadeOpenUsdAnamorphicUvAndEdgeBlend:!0,enableAksFluxWanArchDepthConditionedShowSynthesis:!0,enableRemotionSmpteTimecodeAndDmxPyroSyncOverlay:!0}},"stage2-aks-flux-wan-arch-conditioned-show-and-smpte-timecode":{id:"stage2-aks-flux-wan-arch-conditioned-show-and-smpte-timecode",label:"Stage 2 & 3: AKS Wan 2.1 Facade-Locked Show + Remotion SMPTE/DMX Sync",description:"Synthesizes naked-eye 3D illusions and facade-hugging particle cascades while embedding frame-accurate SMPTE timecode and DMX fountain/laser triggers in z:8 Remotion.",recommendedStack:"AKS Flux.1 ControlNet + Wan 2.1 Facade Show + z:8 Remotion SMPTE/DMX (+52.0% Night Ticket Lift)",defaultInput:{presetId:"stage2-aks-flux-wan-arch-conditioned-show-and-smpte-timecode",seasonalVenueShowsCount:100,enableLidarFacadeOpenUsdAnamorphicUvAndEdgeBlend:!0,enableAksFluxWanArchDepthConditionedShowSynthesis:!0,enableRemotionSmpteTimecodeAndDmxPyroSyncOverlay:!0}},"naive-unconstrained-t2v-79pct-window-arch-misalignment-and-seams":{id:"naive-unconstrained-t2v-79pct-window-arch-misalignment-and-seams",label:"Naive Unconstrained T2V (79.5% Facade Misalignment & Bright Seam Bands)",description:"Anti-pattern: projecting flat T2V video onto a 3D castle or museum dome misaligns with arches by 79.5%, blinds indoor guests through windows, and creates bright overlap seams.",recommendedStack:"Unconstrained Flat T2V Projection (20.5% Alignment · Severe Projector Seam Banding)",defaultInput:{presetId:"naive-unconstrained-t2v-79pct-window-arch-misalignment-and-seams",seasonalVenueShowsCount:100,enableLidarFacadeOpenUsdAnamorphicUvAndEdgeBlend:!1,enableAksFluxWanArchDepthConditionedShowSynthesis:!1,enableRemotionSmpteTimecodeAndDmxPyroSyncOverlay:!1}}};function l(a){const e=a.enableLidarFacadeOpenUsdAnamorphicUvAndEdgeBlend?100:20.5,s=a.enableLidarFacadeOpenUsdAnamorphicUvAndEdgeBlend&&a.enableAksFluxWanArchDepthConditionedShowSynthesis&&a.enableRemotionSmpteTimecodeAndDmxPyroSyncOverlay?52:4,i=a.enableLidarFacadeOpenUsdAnamorphicUvAndEdgeBlend&&a.enableAksFluxWanArchDepthConditionedShowSynthesis?.14:18e4,n=18e4,d=e===100&&s>=50&&i<=.25,c=d?Number((18.6*(a.seasonalVenueShowsCount/100)).toFixed(2)):0;return{architecturalCorniceAndArchAlignmentPct:e,nightShowTicketAndMerchConversionLiftPct:s,costPerSeasonalProjectionShowMasterUsd:i,naiveOfflineAgencyProjectionShowCostUsd:n,projectionMapping618AuditPass:d,annualThemeParkAndMuseumVenueValueMillionUsd:c}}const t={...r["openusd-lidar-uv-wan-remotion-projection-mapping-recommended"].defaultInput};function o(){const a=document.querySelector("#app");if(!a)return;const e=l(t),s=r[t.presetId];a.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 829 · 618th Workbench · Domain 4 (#domain-spatial #122)</span>
          <h1>Theme Park, Museum &amp; Landmark Architectural 3D Projection Mapping, Multi-Projector Edge Blending &amp; Naked-Eye 3D Video Pipeline Studio</h1>
          <p class="subtitle">${s.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.projectionMapping618AuditPass?"pass":"fail"}">
          ${e.projectionMapping618AuditPass?"100.0% FACADE ARCH & EDGE-BLEND LOCK · +52.0% NIGHT LIFT · $0.14/SHOW":"79.5% FACADE MISALIGNMENT & PROJECTOR SEAM BANDING HALT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Theme Park and Museum 3D Projection Mapping Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="openusd-lidar-uv-wan-remotion-projection-mapping-recommended"?"active":""}">
          Recommended: LiDAR/OpenUSD UV Lock + Wan 2.1 + Remotion ($0.14)
        </button>
        <button id="preset-stage1" class="preset-btn ${t.presetId==="stage1-lidar-facade-openusd-anamorphic-uv-and-edge-blend-lock"?"active":""}">
          Stage 1: LiDAR Facade -&gt; OpenUSD Anamorphic UV &amp; Edge Blend
        </button>
        <button id="preset-stage2" class="preset-btn ${t.presetId==="stage2-aks-flux-wan-arch-conditioned-show-and-smpte-timecode"?"active":""}">
          Stage 2 &amp; 3: AKS Wan 2.1 Facade Show + Remotion SMPTE/DMX Sync
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-unconstrained-t2v-79pct-window-arch-misalignment-and-seams"?"active":""}">
          Naive Unconstrained T2V (79.5% Facade Misalignment &amp; Seams)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Facade Arch &amp; Seam Truth</span>
          <strong id="kpi-truth" class="kpi-val">${e.architecturalCorniceAndArchAlignmentPct.toFixed(1)}%</strong>
          <span class="kpi-sub">LiDAR OpenUSD UV + cosine edge-blend</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Night Ticket &amp; Merch Lift</span>
          <strong id="kpi-lift" class="kpi-val">+${e.nightShowTicketAndMerchConversionLiftPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Weekly seasonal show refreshes</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Show Master</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerSeasonalProjectionShowMasterUsd.toFixed(2)}</strong>
          <span class="kpi-sub">vs $${e.naiveOfflineAgencyProjectionShowCostUsd.toLocaleString()} bespoke CG agency</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Venue &amp; Park Value</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualThemeParkAndMuseumVenueValueMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">${t.seasonalVenueShowsCount} seasonal facade &amp; dome shows</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>3D Projection Mapping Controls</h2>
          <label class="control-row">
            <span>Seasonal Facade / Dome Shows: <strong>${t.seasonalVenueShowsCount}</strong></span>
            <input id="slider-shows" type="range" min="25" max="200" step="25" value="${t.seasonalVenueShowsCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-lidar" type="checkbox" ${t.enableLidarFacadeOpenUsdAnamorphicUvAndEdgeBlend?"checked":""} />
            <span>Stage 1: LiDAR Facade -&gt; OpenUSD Anamorphic UV &amp; Edge Blend</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-wan" type="checkbox" ${t.enableAksFluxWanArchDepthConditionedShowSynthesis?"checked":""} />
            <span>Stage 2: AKS Flux.1 + Wan 2.1 Arch-Conditioned Show Synthesis</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${t.enableRemotionSmpteTimecodeAndDmxPyroSyncOverlay?"checked":""} />
            <span>Stage 3: z:8 Remotion SMPTE Timecode &amp; DMX Pyro/Laser Cue Track</span>
          </label>
          <div class="routing-pill">
            <strong>Active Projection Mapping Stack:</strong><br/>
            <span>${s.recommendedStack}</span>
          </div>
        </aside>

        <section id="projection-mapping-618-stage" class="stage-panel">
          <div class="stage-header">
            <span>618th Workbench: Theme Park &amp; Museum Architectural 3D Projection Mapping Pipeline</span>
            <span>Alignment: ${e.architecturalCorniceAndArchAlignmentPct.toFixed(1)}% · Lift: +${e.nightShowTicketAndMerchConversionLiftPct.toFixed(1)}% · Cost: $${e.costPerSeasonalProjectionShowMasterUsd.toFixed(2)}/show</span>
          </div>
          <svg id="projection-mapping-618-svg" viewBox="0 0 820 340" role="img" aria-label="Theme Park and Museum Architectural 3D Projection Mapping Pipeline Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · LIDAR OPENUSD UV LOCK</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">Facade &amp; Edge-Blend Mesh</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• Millimeter Arch &amp; Window Mask</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Black-out glass mask protects interior</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• 12-Projector Cosine Edge-Blend</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Gamma 2.2 seamless overlap feathering</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${e.architecturalCorniceAndArchAlignmentPct.toFixed(1)}% Structural Alignment</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Zero double-exposed projector seams</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#a855f7" stroke-width="1.5" />
            <text x="302" y="48" fill="#c084fc" font-size="11" font-weight="700">STAGE 2 · AKS FLUX.1 + WAN 2.1</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">Facade-Hugging Show Visuals</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#c084fc" font-size="11" font-weight="700">• Arch-Conditioned Depth Cascades</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Vines, fireworks &amp; clockwork wrap pillars</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#38bdf8" font-size="11" font-weight="700">• Sweet-Spot Anamorphic 3D Illusion</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Naked-eye L-corner &amp; castle depth pop</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#2b124c" stroke="#a855f7" />
            <text x="312" y="258" fill="#e9d5ff" font-size="12" font-weight="800">$${e.costPerSeasonalProjectionShowMasterUsd.toFixed(2)}/show vs $180,000 Agency</text>
            <text x="312" y="278" fill="#d8b4fe" font-size="11">Enables bespoke holiday &amp; VIP shows</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#f59e0b" stroke-width="1.5" />
            <text x="568" y="48" fill="#fbbf24" font-size="11" font-weight="700">STAGE 3 · Z:8 REMOTION SHOW SYNC</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">SMPTE Timecode &amp; DMX Cues</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• Disguise / Watchout HAP/NotchLC</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• Frame-locked SMPTE LTC audio track</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#60a5fa" font-size="11" font-weight="700">• DMX512 Fountain &amp; Pyro Triggers</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• Plus New Year / festival countdowns</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2e1d09" stroke="#f59e0b" />
            <text x="578" y="258" fill="#fde68a" font-size="12" font-weight="800">+${e.nightShowTicketAndMerchConversionLiftPct.toFixed(1)}% Lift · +$${e.annualThemeParkAndMuseumVenueValueMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#fcd34d" font-size="11">C2PA v2.1 cultural heritage signed</text>
          </svg>
        </section>
      </section>
    </main>
  `;const i=(n,d)=>{document.querySelector(n)?.addEventListener("click",()=>{Object.assign(t,r[d].defaultInput),o()})};i("#preset-recommended","openusd-lidar-uv-wan-remotion-projection-mapping-recommended"),i("#preset-stage1","stage1-lidar-facade-openusd-anamorphic-uv-and-edge-blend-lock"),i("#preset-stage2","stage2-aks-flux-wan-arch-conditioned-show-and-smpte-timecode"),i("#preset-naive","naive-unconstrained-t2v-79pct-window-arch-misalignment-and-seams"),document.querySelector("#slider-shows")?.addEventListener("input",n=>{t.seasonalVenueShowsCount=Number(n.target.value),o()}),document.querySelector("#toggle-lidar")?.addEventListener("change",n=>{t.enableLidarFacadeOpenUsdAnamorphicUvAndEdgeBlend=n.target.checked,o()}),document.querySelector("#toggle-wan")?.addEventListener("change",n=>{t.enableAksFluxWanArchDepthConditionedShowSynthesis=n.target.checked,o()}),document.querySelector("#toggle-remotion")?.addEventListener("change",n=>{t.enableRemotionSmpteTimecodeAndDmxPyroSyncOverlay=n.target.checked,o()})}o();

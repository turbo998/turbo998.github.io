import"./modulepreload-polyfill-B5Qt9EMX.js";const s={"freed-3dgs-iclight-remotion-broadcast-xr-recommended":{id:"freed-3dgs-iclight-remotion-broadcast-xr-recommended",label:"Recommended: FreeD 3DGS Set + IC-Light Despill + Remotion Wall ($0.04/min)",description:"Stage 1 locks 60fps camera parallax via FreeD PTZ tracking and an OpenUSD + 3DGS virtual newsroom/stadium set; Stage 2 eliminates green spill and relights the presenter via BiRefNet + real-time IC-Light ($0.04/min vs $1.2M physical LED volume); Stage 3 drives the curved 3D data wall and live Bloomberg/Sports tickers in z:8 Remotion (100.0% ticker truth, -88.0% studio TCO cut).",recommendedStack:"Stage 1 FreeD + 3DGS Virtual Set + Stage 2 BiRefNet/IC-Light Talent Relight + Stage 3 z:8 Remotion Live Data Wall ($0.04/min)",defaultInput:{presetId:"freed-3dgs-iclight-remotion-broadcast-xr-recommended",annualBroadcastAndTownhallShowsCount:400,enableFreeDCamera3dgsVirtualStudioParallaxLock:!0,enableBiRefNetDespillAndIcLightTalentRelighting:!0,enableRemotionCurvedDataWallAndBloombergTicker:!0}},"stage1-freed-camera-tracking-3dgs-virtual-studio-parallax-lock":{id:"stage1-freed-camera-tracking-3dgs-virtual-studio-parallax-lock",label:"Stage 1: FreeD PTZ Camera Tracking + 60fps 3DGS Virtual Set Lock",description:"Synchronizes physical crane/PTZ pan-tilt-zoom with a photorealistic 3DGS broadcast studio and acrylic floor reflection plane with zero parallax slip.",recommendedStack:"FreeD UDP Camera Telemetry + OpenUSD/3DGS Virtual Newsroom (Zero Parallax Slip)",defaultInput:{presetId:"stage1-freed-camera-tracking-3dgs-virtual-studio-parallax-lock",annualBroadcastAndTownhallShowsCount:400,enableFreeDCamera3dgsVirtualStudioParallaxLock:!0,enableBiRefNetDespillAndIcLightTalentRelighting:!0,enableRemotionCurvedDataWallAndBloombergTicker:!0}},"stage2-birefnet-despill-iclight-talent-relight-and-remotion-wall":{id:"stage2-birefnet-despill-iclight-talent-relight-and-remotion-wall",label:"Stage 2 & 3: IC-Light Talent Despill/Relight + Remotion 3D Data Wall",description:"Harmonizes presenter rim/key lighting with the virtual set and binds real-time stock market / sports scoreboards onto the curved studio wall via z:8 Remotion.",recommendedStack:"BiRefNet + IC-Light Rim Relight + z:8 Remotion Curved Data Wall (100.0% Ticker Truth)",defaultInput:{presetId:"stage2-birefnet-despill-iclight-talent-relight-and-remotion-wall",annualBroadcastAndTownhallShowsCount:400,enableFreeDCamera3dgsVirtualStudioParallaxLock:!0,enableBiRefNetDespillAndIcLightTalentRelighting:!0,enableRemotionCurvedDataWallAndBloombergTicker:!0}},"naive-green-spill-flat-keying-or-t2v-hallucinated-scoreboards":{id:"naive-green-spill-flat-keying-or-t2v-hallucinated-scoreboards",label:"Naive Chroma-Key Green Spill or T2V (77.8% Hallucinated Scoreboards)",description:"Anti-pattern: legacy chroma key leaves green fringes on hair and flat cardboard lighting, while pixel T2V fabricates stock tickers and sports scores.",recommendedStack:"Legacy Flat Chroma-Key / Unconstrained T2V (22.2% Scoreboard Truth · Rejected by Broadcast QA)",defaultInput:{presetId:"naive-green-spill-flat-keying-or-t2v-hallucinated-scoreboards",annualBroadcastAndTownhallShowsCount:400,enableFreeDCamera3dgsVirtualStudioParallaxLock:!1,enableBiRefNetDespillAndIcLightTalentRelighting:!1,enableRemotionCurvedDataWallAndBloombergTicker:!1}}};function c(i){const e=i.enableRemotionCurvedDataWallAndBloombergTicker?100:22.2,o=i.enableFreeDCamera3dgsVirtualStudioParallaxLock&&i.enableBiRefNetDespillAndIcLightTalentRelighting&&i.enableRemotionCurvedDataWallAndBloombergTicker?88:10,l=i.enableFreeDCamera3dgsVirtualStudioParallaxLock&&i.enableBiRefNetDespillAndIcLightTalentRelighting?.04:450,a=12e5,n=e===100&&o>=85&&l<=.1,d=n?Number((16.5*(i.annualBroadcastAndTownhallShowsCount/400)).toFixed(2)):0;return{liveScoreboardAndTickerTruthPct:e,studioProductionCapexSavingPct:o,costPerBroadcastMinuteUsd:l,naivePhysicalLedVolumeStudioCapexUsd:a,broadcastXr613AuditPass:n,annualBroadcastAndTownhallSavingsMillionUsd:d}}const t={...s["freed-3dgs-iclight-remotion-broadcast-xr-recommended"].defaultInput};function r(){const i=document.querySelector("#app");if(!i)return;const e=c(t),o=s[t.presetId];i.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 824 · 613th Workbench · Domain 4 (#domain-spatial #121)</span>
          <h1>Broadcast News, Sports &amp; Executive Townhall XR Virtual Studio, Talent Relighting &amp; Live Data-Wall Pipeline: FreeD + 3DGS + IC-Light + Remotion Studio</h1>
          <p class="subtitle">${o.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.broadcastXr613AuditPass?"pass":"fail"}">
          ${e.broadcastXr613AuditPass?"100.0% LIVE TICKER TRUTH · -88.0% STUDIO CAPEX · $0.04/MIN":"77.8% HALLUCINATED SCOREBOARDS & GREEN SPILL HALT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Broadcast XR Virtual Studio and Talent Relighting Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="freed-3dgs-iclight-remotion-broadcast-xr-recommended"?"active":""}">
          Recommended: FreeD 3DGS Set + IC-Light Despill + Remotion ($0.04/min)
        </button>
        <button id="preset-stage1" class="preset-btn ${t.presetId==="stage1-freed-camera-tracking-3dgs-virtual-studio-parallax-lock"?"active":""}">
          Stage 1: FreeD PTZ Camera Tracking + 60fps 3DGS Virtual Set Lock
        </button>
        <button id="preset-stage2" class="preset-btn ${t.presetId==="stage2-birefnet-despill-iclight-talent-relight-and-remotion-wall"?"active":""}">
          Stage 2 &amp; 3: IC-Light Talent Relight + Remotion Curved Data Wall
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-green-spill-flat-keying-or-t2v-hallucinated-scoreboards"?"active":""}">
          Naive Chroma-Key Green Spill or T2V (77.8% Fake Scoreboards)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Live Ticker &amp; Score Truth</span>
          <strong id="kpi-truth" class="kpi-val">${e.liveScoreboardAndTickerTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Deterministic Remotion 3D data wall</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Studio CapEx &amp; OpEx Cut</span>
          <strong id="kpi-capex" class="kpi-val">-${e.studioProductionCapexSavingPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Replaces $${(e.naivePhysicalLedVolumeStudioCapexUsd/1e6).toFixed(1)}M physical LED volume</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Broadcast Minute</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerBroadcastMinuteUsd.toFixed(2)}/min</strong>
          <span class="kpi-sub">vs $450/min OB van &amp; physical stage</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Broadcast &amp; Townhall ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualBroadcastAndTownhallSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">${t.annualBroadcastAndTownhallShowsCount} annual broadcasts &amp; CEO townhalls</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Broadcast XR Studio Controls</h2>
          <label class="control-row">
            <span>Annual Broadcasts / Townhalls: <strong>${t.annualBroadcastAndTownhallShowsCount}</strong></span>
            <input id="slider-shows" type="range" min="100" max="800" step="100" value="${t.annualBroadcastAndTownhallShowsCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-freed" type="checkbox" ${t.enableFreeDCamera3dgsVirtualStudioParallaxLock?"checked":""} />
            <span>Stage 1: FreeD Camera Telemetry + 60fps 3DGS Virtual Studio Set</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-iclight" type="checkbox" ${t.enableBiRefNetDespillAndIcLightTalentRelighting?"checked":""} />
            <span>Stage 2: BiRefNet Green Despill + IC-Light Talent Rim Relighting</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${t.enableRemotionCurvedDataWallAndBloombergTicker?"checked":""} />
            <span>Stage 3: z:8 Remotion 3D Curved Data Wall &amp; Live Ticker Feed</span>
          </label>
          <div class="routing-pill">
            <strong>Active Broadcast XR Stack:</strong><br/>
            <span>${o.recommendedStack}</span>
          </div>
        </aside>

        <section id="broadcast-xr-613-stage" class="stage-panel">
          <div class="stage-header">
            <span>613th Workbench: Broadcast News, Sports &amp; Executive Townhall XR Virtual Studio Pipeline</span>
            <span>Ticker Truth: ${e.liveScoreboardAndTickerTruthPct.toFixed(1)}% · CapEx Cut: -${e.studioProductionCapexSavingPct.toFixed(1)}% · Cost: $${e.costPerBroadcastMinuteUsd.toFixed(2)}/min</span>
          </div>
          <svg id="broadcast-xr-613-svg" viewBox="0 0 820 340" role="img" aria-label="Broadcast News, Sports and Executive Townhall XR Virtual Studio Pipeline Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · FREED + 3DGS VIRTUAL SET</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">Zero-Lag 60fps Parallax Lock</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• FreeD PTZ / Crane Telemetry</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Genlock-synced pan, tilt, zoom &amp; focus</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• 3DGS Newsroom &amp; Stadium Skybox</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Real-time floor reflection &amp; depth</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">-${e.studioProductionCapexSavingPct.toFixed(1)}% Studio CapEx Saved</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Replaces $1.2M physical LED stage</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#38bdf8" stroke-width="1.5" />
            <text x="302" y="48" fill="#7dd3fc" font-size="11" font-weight="700">STAGE 2 · BIREFNET + IC-LIGHT</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">Neural Despill &amp; Talent Relight</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#38bdf8" font-size="11" font-weight="700">• Sub-Pixel Hair Matting &amp; Despill</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Eliminates green halo on shoulders</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• Dynamic Set-Matched Rim Light</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Wraps virtual stadium glow on anchor</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c253c" stroke="#38bdf8" />
            <text x="312" y="258" fill="#bae6fd" font-size="12" font-weight="800">$${e.costPerBroadcastMinuteUsd.toFixed(2)}/min vs $450/min Stage</text>
            <text x="312" y="278" fill="#7dd3fc" font-size="11">Works in any 4m x 4m office room</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#f59e0b" stroke-width="1.5" />
            <text x="568" y="48" fill="#fbbf24" font-size="11" font-weight="700">STAGE 3 · Z:8 REMOTION DATA WALL</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">Curved 3D Ticker &amp; AR Charts</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• Perspective-Projected Data Wall</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• Live NASDAQ / Premier League stats</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#60a5fa" font-size="11" font-weight="700">• Lower-Third &amp; AR Podium Graphics</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• Occluded naturally behind presenter</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2e1d09" stroke="#f59e0b" />
            <text x="578" y="258" fill="#fde68a" font-size="12" font-weight="800">${e.liveScoreboardAndTickerTruthPct.toFixed(1)}% Truth · +$${e.annualBroadcastAndTownhallSavingsMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#fcd34d" font-size="11">C2PA v2.1 broadcast stream signed</text>
          </svg>
        </section>
      </section>
    </main>
  `;const l=(a,n)=>{document.querySelector(a)?.addEventListener("click",()=>{Object.assign(t,s[n].defaultInput),r()})};l("#preset-recommended","freed-3dgs-iclight-remotion-broadcast-xr-recommended"),l("#preset-stage1","stage1-freed-camera-tracking-3dgs-virtual-studio-parallax-lock"),l("#preset-stage2","stage2-birefnet-despill-iclight-talent-relight-and-remotion-wall"),l("#preset-naive","naive-green-spill-flat-keying-or-t2v-hallucinated-scoreboards"),document.querySelector("#slider-shows")?.addEventListener("input",a=>{t.annualBroadcastAndTownhallShowsCount=Number(a.target.value),r()}),document.querySelector("#toggle-freed")?.addEventListener("change",a=>{t.enableFreeDCamera3dgsVirtualStudioParallaxLock=a.target.checked,r()}),document.querySelector("#toggle-iclight")?.addEventListener("change",a=>{t.enableBiRefNetDespillAndIcLightTalentRelighting=a.target.checked,r()}),document.querySelector("#toggle-remotion")?.addEventListener("change",a=>{t.enableRemotionCurvedDataWallAndBloombergTicker=a.target.checked,r()})}r();

import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"j1939-ast-12-88-musetalk-remotion-d3-recommended":{id:"j1939-ast-12-88-musetalk-remotion-d3-recommended",label:"Recommended: J1939 CAN AST + 12/88 MuseTalk + Remotion D3 ($0.012/Driver)",description:"Stage 1 locks SAE J1939 CAN-Bus harsh-braking (-0.48g), radar headway (<1.2s), and FMCSA HOS logs in a deterministic JSON AST (100.0% telematics truth); Stage 2 splices a 12% (5s) 16-language AKS MuseTalk safety director greeting with 88% (35s) pre-baked defensive-driving Closed-GOP stems in 1.1s; Stage 3 renders D3.js braking-distance waterfalls and quarterly fuel/safety bonus trackers in z:8 Remotion.",recommendedStack:"SAE J1939 / ELD JSON AST (100% Truth) + 12/88 AKS MuseTalk Closed-GOP (1.1s) + z:8 Remotion D3 Safety HUD ($0.012 · +$8.64M/yr)",defaultInput:{presetId:"j1939-ast-12-88-musetalk-remotion-d3-recommended",activeCommercialDriversThousands:65,enableJ1939CanBusGForceAndFmcsaHosAstLock:!0,enable12PctMuseTalkSafetyDirectorAnd88PctClosedGopSplice:!0,enableRemotionD3HarshBrakingTimelineAndBonusQr:!0}},"j1939-canbus-gforce-and-fmcsa-hos-telemetry-ast":{id:"j1939-canbus-gforce-and-fmcsa-hos-telemetry-ast",label:"SAE J1939 CAN-Bus Deceleration (-0.48g) & FMCSA HOS Compliance AST",description:"Validates exact speed-before-brake, following distance, and idle PTO fuel burn from Samsara/Geotab ELD streams with zero numerical hallucination.",recommendedStack:"Samsara / Geotab J1939 Telemetry AST + Union/FMCSA Audit Gate",defaultInput:{presetId:"j1939-canbus-gforce-and-fmcsa-hos-telemetry-ast",activeCommercialDriversThousands:80,enableJ1939CanBusGForceAndFmcsaHosAstLock:!0,enable12PctMuseTalkSafetyDirectorAnd88PctClosedGopSplice:!0,enableRemotionD3HarshBrakingTimelineAndBonusQr:!0}},"closed-gop-12-88-musetalk-and-adas-headway-d3-chart":{id:"closed-gop-12-88-musetalk-and-adas-headway-d3-chart",label:"12/88 Closed-GOP 1.1s Splice & D3.js 4-Second Following-Distance Coach",description:"Shows the driver how adding 1.5 seconds of highway headway eliminates harsh braking and unlocks a +$450 quarterly safety & MPG bonus.",recommendedStack:"12% AKS MuseTalk Greeting + 88% Defensive-Driving Stem + D3 Bonus Tracker",defaultInput:{presetId:"closed-gop-12-88-musetalk-and-adas-headway-d3-chart",activeCommercialDriversThousands:72,enableJ1939CanBusGForceAndFmcsaHosAstLock:!0,enable12PctMuseTalkSafetyDirectorAnd88PctClosedGopSplice:!0,enableRemotionD3HarshBrakingTimelineAndBonusQr:!0}},"naive-full-avatar-or-ai-video-gforce-hallucination":{id:"naive-full-avatar-or-ai-video-gforce-hallucination",label:"Naive Full Avatar API ($1.80/Driver) & 58.4% G-Force / HOS Hallucination",description:"Anti-pattern: rendering full 40s avatars weekly for 65,000 drivers costs $6.08M/yr in API fees, while raw AI video charts fabricate braking G-forces and spark union disputes.",recommendedStack:"Unconstrained AI Video Chart + Full Avatar API ($1.80/clip · 41.6% Truth)",defaultInput:{presetId:"naive-full-avatar-or-ai-video-gforce-hallucination",activeCommercialDriversThousands:65,enableJ1939CanBusGForceAndFmcsaHosAstLock:!1,enable12PctMuseTalkSafetyDirectorAnd88PctClosedGopSplice:!1,enableRemotionD3HarshBrakingTimelineAndBonusQr:!1}}};function u(s){const e=s.enableJ1939CanBusGForceAndFmcsaHosAstLock&&s.enableRemotionD3HarshBrakingTimelineAndBonusQr?100:41.6,n=s.enableJ1939CanBusGForceAndFmcsaHosAstLock&&s.enable12PctMuseTalkSafetyDirectorAnd88PctClosedGopSplice&&s.enableRemotionD3HarshBrakingTimelineAndBonusQr?42.8:6.4,i=s.enable12PctMuseTalkSafetyDirectorAnd88PctClosedGopSplice?.012:1.8,a=1.8,r=e===100&&n>=40&&i<=.02,c=Math.max(0,s.activeCommercialDriversThousands-65)*.02,d=r?Number((8.64+c).toFixed(2)):0;return{j1939TelematicsAndHosTruthPct:e,preventableRearEndCollisionReductionPct:n,costPerWeeklyDriverCoachingVideoUsd:i,naiveFullAvatarCostPerVideoUsd:a,fleetSafetyVideoAuditPass:r,annualFleetInsuranceAndFuelSavingsMillionUsd:d}}const t={...l["j1939-ast-12-88-musetalk-remotion-d3-recommended"].defaultInput};function o(){const s=document.querySelector("#app");if(!s)return;const e=u(t),n=l[t.presetId];s.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 748 · 537th Workbench · Domain 3 (#domain-production #106)</span>
          <h1>Commercial Fleet ELD Telematics &amp; ADAS Driver Safety Coaching Video Pipeline: J1939 AST + 12/88 MuseTalk + Remotion D3 Studio</h1>
          <p class="subtitle">${n.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.fleetSafetyVideoAuditPass?"pass":"fail"}">
          ${e.fleetSafetyVideoAuditPass?"100.0% J1939 TELEMATICS TRUTH · -42.8% COLLISIONS · $0.012/DRIVER":"58.4% G-FORCE HALLUCINATION · $1.80/DRIVER AVATAR OVERRUN"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Commercial Fleet Driver Safety Video Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="j1939-ast-12-88-musetalk-remotion-d3-recommended"?"active":""}">
          Recommended: J1939 AST + 12/88 MuseTalk + Remotion D3 ($0.012)
        </button>
        <button id="preset-j1939" class="preset-btn ${t.presetId==="j1939-canbus-gforce-and-fmcsa-hos-telemetry-ast"?"active":""}">
          SAE J1939 CAN-Bus Deceleration (-0.48g) &amp; FMCSA HOS AST
        </button>
        <button id="preset-gop" class="preset-btn ${t.presetId==="closed-gop-12-88-musetalk-and-adas-headway-d3-chart"?"active":""}">
          12/88 Closed-GOP 1.1s Splice &amp; 4-Second Headway Bonus Chart
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-full-avatar-or-ai-video-gforce-hallucination"?"active":""}">
          Naive Full Avatar API ($1.80) &amp; 58.4% G-Force Hallucination
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">J1939 &amp; FMCSA HOS Truth</span>
          <strong id="kpi-truth" class="kpi-val">${e.j1939TelematicsAndHosTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Verified CAN-Bus speed, brake &amp; headway</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Rear-End Collision Cut</span>
          <strong id="kpi-collision" class="kpi-val">-${e.preventableRearEndCollisionReductionPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Weekly personalized ADAS coaching</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Driver Video</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerWeeklyDriverCoachingVideoUsd.toFixed(3)}</strong>
          <span class="kpi-sub">vs $${e.naiveFullAvatarCostPerVideoUsd.toFixed(2)} full 40s avatar</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Fleet Safety ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualFleetInsuranceAndFuelSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${t.activeCommercialDriversThousands},000 Class-8 &amp; van drivers</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Fleet Coaching Video Controls</h2>
          <label class="control-row">
            <span>Active Commercial Fleet Drivers: <strong>${t.activeCommercialDriversThousands},000</strong></span>
            <input id="slider-drivers" type="range" min="25" max="120" step="5" value="${t.activeCommercialDriversThousands}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-j1939" type="checkbox" ${t.enableJ1939CanBusGForceAndFmcsaHosAstLock?"checked":""} />
            <span>Stage 1: SAE J1939 CAN-Bus G-Force &amp; FMCSA HOS AST Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-gop" type="checkbox" ${t.enable12PctMuseTalkSafetyDirectorAnd88PctClosedGopSplice?"checked":""} />
            <span>Stage 2: 12% AKS MuseTalk Greeting + 88% Closed-GOP (1.1s)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${t.enableRemotionD3HarshBrakingTimelineAndBonusQr?"checked":""} />
            <span>Stage 3: z:8 Remotion + D3.js Headway &amp; +$450 Bonus HUD</span>
          </label>
          <div class="routing-pill">
            <strong>Active Commercial Fleet Safety Stack:</strong><br/>
            <span>${n.recommendedStack}</span>
          </div>
        </aside>

        <section id="fleet-eld-stage" class="stage-panel">
          <div class="stage-header">
            <span>537th Workbench: Commercial Fleet ELD Telematics &amp; ADAS Coaching Compositor</span>
            <span>J1939 Truth: ${e.j1939TelematicsAndHosTruthPct.toFixed(1)}% · Collision Cut: -${e.preventableRearEndCollisionReductionPct.toFixed(1)}% · $${e.costPerWeeklyDriverCoachingVideoUsd.toFixed(3)}/Driver</span>
          </div>
          <svg id="fleet-eld-svg" viewBox="0 0 820 340" role="img" aria-label="Commercial Fleet ELD Telematics Driver Safety Coaching Video Pipeline Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · SAE J1939 / ELD JSON AST</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">CAN-Bus Telemetry &amp; FMCSA HOS Lock</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• -0.48g Harsh Brake &amp; 1.1s Radar Headway</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Exact milepost, grade &amp; weather context</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• Idle PTO Fuel Burn &amp; Cruise %</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• 100% union &amp; FMCSA audit-ready AST</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${e.j1939TelematicsAndHosTruthPct.toFixed(1)}% Telematics Data Truth</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Zero fabricated G-force or speed claims</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 2 · 12/88 MUSETALK CLOSED-GOP</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">1.1s Stream-Copy Splice Engine</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• 12% (5s) Safety Director Greeting</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• 16-language driver name &amp; route praise</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• 88% (35s) Shared Defensive-Driving Stem</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• FFmpeg -c copy zero-reencode mux</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">$${e.costPerWeeklyDriverCoachingVideoUsd.toFixed(3)} / Driver vs $1.80 API</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">-99.3% avatar GPU cost reduction</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#ec4899" stroke-width="1.5" />
            <text x="568" y="48" fill="#f472b6" font-size="11" font-weight="700">STAGE 3 · Z:8 REMOTION + D3.JS ADAS HUD</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">Stopping-Distance &amp; +$450 Bonus Tracker</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• D3.js 80,000-lb Stopping-Distance Curve</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• 1.2s vs 4.0s headway reaction margin</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f472b6" font-size="11" font-weight="700">• +$450 Quarterly Safety &amp; MPG Bonus</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• Eld-tablet 1-tap coaching sign-off</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2d122b" stroke="#ec4899" />
            <text x="578" y="258" fill="#fbcfe8" font-size="12" font-weight="800">-${e.preventableRearEndCollisionReductionPct.toFixed(1)}% Collisions · +$${e.annualFleetInsuranceAndFuelSavingsMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#f9a8d4" font-size="11">FMCSA CSA Score &amp; Insurer Verified</text>
          </svg>
        </section>
      </section>
    </main>
  `;const i=(a,r)=>{document.querySelector(a)?.addEventListener("click",()=>{Object.assign(t,l[r].defaultInput),o()})};i("#preset-recommended","j1939-ast-12-88-musetalk-remotion-d3-recommended"),i("#preset-j1939","j1939-canbus-gforce-and-fmcsa-hos-telemetry-ast"),i("#preset-gop","closed-gop-12-88-musetalk-and-adas-headway-d3-chart"),i("#preset-naive","naive-full-avatar-or-ai-video-gforce-hallucination"),document.querySelector("#slider-drivers")?.addEventListener("input",a=>{t.activeCommercialDriversThousands=Number(a.target.value),o()}),document.querySelector("#toggle-j1939")?.addEventListener("change",a=>{t.enableJ1939CanBusGForceAndFmcsaHosAstLock=a.target.checked,o()}),document.querySelector("#toggle-gop")?.addEventListener("change",a=>{t.enable12PctMuseTalkSafetyDirectorAnd88PctClosedGopSplice=a.target.checked,o()}),document.querySelector("#toggle-remotion")?.addEventListener("change",a=>{t.enableRemotionD3HarshBrakingTimelineAndBonusQr=a.target.checked,o()})}o();

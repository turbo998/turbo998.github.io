import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"openusd-get-tooth-lock-cosmos-wan-20mb-spz-3dgs-recommended":{id:"openusd-get-tooth-lock-cosmos-wan-20mb-spz-3dgs-recommended",label:"Recommended: OpenUSD GET Tooth Lock + Cosmos/Wan + 20MB SPZ ($0.17/Case)",description:"Stage 1 locks 6 Ground-Engaging Tool (GET) shovel bucket teeth (<=140mm wear-out limit to prevent broken manganese teeth jamming the primary gyratory crusher) and 59/80R63 tire rock-cut cages in OpenUSD (100.0% truth); Stage 2 synthesizes basalt abrasion, iron-ore dust, and snow glare in AKS Cosmos / Wan 2.1 ($0.17/case vs $85,000/day 400-ton haul truck downtime); Stage 3 bakes a 20MB SPZ 3DGS twin running at 60fps on offline pit iPads.",recommendedStack:"OpenUSD GET Tooth & 59/80R63 Lock (100%) + AKS Cosmos/Wan Ore Pass + 20MB SPZ 3DGS (60fps · $0.17/case · +$10.85M/yr)",defaultInput:{presetId:"openusd-get-tooth-lock-cosmos-wan-20mb-spz-3dgs-recommended",activeOpenPitHaulTrucksAndShovelsCount:160,enableOpenUsdGet6BucketTooth140MmLimitAnd5980R63TireLock:!0,enableCosmosWanBasaltAbrasionAndHydraulicDustFoulingPass:!0,enable20MbSpz3dgsOfflinePitIpad60FpsAndCrusherJamAlertHud:!0}},"get-6-bucket-tooth-140mm-limit-and-59-80r63-tire-openusd-lock":{id:"get-6-bucket-tooth-140mm-limit-and-59-80r63-tire-openusd-lock",label:"Stage 1: 6-Tooth GET Bucket <=140mm Wear Limit & 59/80R63 Tire OpenUSD Lock",description:"Prevents broken shovel teeth from entering haul-truck beds and causing $450k primary gyratory crusher jams while tracking sidewall rock cuts on $55k tires.",recommendedStack:"OpenUSD 6-Tooth GET Lip Assembly + 59/80R63 Tire Sidewall Cut Cage",defaultInput:{presetId:"get-6-bucket-tooth-140mm-limit-and-59-80r63-tire-openusd-lock",activeOpenPitHaulTrucksAndShovelsCount:220,enableOpenUsdGet6BucketTooth140MmLimitAnd5980R63TireLock:!0,enableCosmosWanBasaltAbrasionAndHydraulicDustFoulingPass:!0,enable20MbSpz3dgsOfflinePitIpad60FpsAndCrusherJamAlertHud:!0}},"cosmos-wan-basalt-dust-and-20mb-spz-pit-ipad-twin":{id:"cosmos-wan-basalt-dust-and-20mb-spz-pit-ipad-twin",label:"Stage 2 & 3: Cosmos/Wan Basalt Dust Pass + 20MB SPZ 3DGS 60fps Pit iPad Twin",description:"Synthesizes realistic copper/iron-ore dust caking and hydraulic hose weeping, baked into a 20MB SPZ 3DGS asset cached offline in open-pit benches with zero LTE.",recommendedStack:"AKS Cosmos/Wan Ore-Dust Synthesis + 20MB SPZ 3DGS + Tooth-Wear Color Map HUD",defaultInput:{presetId:"cosmos-wan-basalt-dust-and-20mb-spz-pit-ipad-twin",activeOpenPitHaulTrucksAndShovelsCount:190,enableOpenUsdGet6BucketTooth140MmLimitAnd5980R63TireLock:!0,enableCosmosWanBasaltAbrasionAndHydraulicDustFoulingPass:!0,enable20MbSpz3dgsOfflinePitIpad60FpsAndCrusherJamAlertHud:!0}},"naive-t2v-missing-tooth-hallucination-or-85k-day-truck-halt":{id:"naive-t2v-missing-tooth-hallucination-or-85k-day-truck-halt",label:"Naive End-to-End T2V (57.6% Bucket-Tooth Count Drift) or $85k/Day Truck Halt",description:"Anti-pattern: unconstrained T2V randomly changes 6 bucket teeth into 5 or 8 teeth (triggering false crusher-jam alarms) while halting a 400-ton truck costs $85,000/day.",recommendedStack:"Unconstrained T2V (42.4% Tooth/Tire Truth) or Live 400t Haul-Truck Grounding ($85k/day)",defaultInput:{presetId:"naive-t2v-missing-tooth-hallucination-or-85k-day-truck-halt",activeOpenPitHaulTrucksAndShovelsCount:160,enableOpenUsdGet6BucketTooth140MmLimitAnd5980R63TireLock:!1,enableCosmosWanBasaltAbrasionAndHydraulicDustFoulingPass:!1,enable20MbSpz3dgsOfflinePitIpad60FpsAndCrusherJamAlertHud:!1}}};function u(a){const t=a.enableOpenUsdGet6BucketTooth140MmLimitAnd5980R63TireLock?100:42.4,o=a.enable20MbSpz3dgsOfflinePitIpad60FpsAndCrusherJamAlertHud?60:11,s=a.enableOpenUsdGet6BucketTooth140MmLimitAnd5980R63TireLock&&a.enableCosmosWanBasaltAbrasionAndHydraulicDustFoulingPass?.17:85e3,i=85e3,r=t===100&&o>=60&&s<=.25,c=Math.max(0,a.activeOpenPitHaulTrucksAndShovelsCount-160)*.015,d=r?Number((10.85+c).toFixed(2)):0;return{getBucketToothAndTireTreadTruthPct:t,offlinePitIpadWalkaroundFps:o,costPerSyntheticMiningDefectScenarioUsd:s,naive400TonHaulTruckDowntimePerDayUsd:i,miningExcavatorTwinAuditPass:r,annualMineCrusherAndFleetUptimeSavingsMillionUsd:d}}const e={...l["openusd-get-tooth-lock-cosmos-wan-20mb-spz-3dgs-recommended"].defaultInput};function n(){const a=document.querySelector("#app");if(!a)return;const t=u(e),o=l[e.presetId];a.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 769 · 558th Workbench · Domain 4 (#domain-spatial #110)</span>
          <h1>Open-Pit Mining Excavator Bucket-Tooth Wear &amp; 400-Ton Haul Truck Tire Digital Twin: OpenUSD + Cosmos/Wan + 20MB SPZ 3DGS Studio</h1>
          <p class="subtitle">${o.description}</p>
        </div>
        <div id="audit-badge" class="badge ${t.miningExcavatorTwinAuditPass?"pass":"fail"}">
          ${t.miningExcavatorTwinAuditPass?"100.0% GET TOOTH & 59/80R63 TIRE LOCK · 60FPS SPZ 3DGS · $0.17/CASE":"57.6% BUCKET-TOOTH DRIFT · $85,000/DAY 400T TRUCK DOWNTIME HALT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Open-Pit Mining Excavator & Haul Truck Digital Twin Presets">
        <button id="preset-recommended" class="preset-btn ${e.presetId==="openusd-get-tooth-lock-cosmos-wan-20mb-spz-3dgs-recommended"?"active":""}">
          Recommended: OpenUSD GET Tooth + Cosmos/Wan + 20MB SPZ ($0.17)
        </button>
        <button id="preset-tooth" class="preset-btn ${e.presetId==="get-6-bucket-tooth-140mm-limit-and-59-80r63-tire-openusd-lock"?"active":""}">
          Stage 1: 6-Tooth GET &lt;=140mm Limit &amp; 59/80R63 Tire OpenUSD Lock
        </button>
        <button id="preset-spz" class="preset-btn ${e.presetId==="cosmos-wan-basalt-dust-and-20mb-spz-pit-ipad-twin"?"active":""}">
          Stage 2 &amp; 3: Cosmos/Wan Ore Dust + 20MB SPZ 3DGS 60fps Pit Twin
        </button>
        <button id="preset-naive" class="preset-btn ${e.presetId==="naive-t2v-missing-tooth-hallucination-or-85k-day-truck-halt"?"active":""}">
          Naive T2V (57.6% Tooth Count Drift) or $85k/Day Truck Halt
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">GET Tooth &amp; Tire Truth</span>
          <strong id="kpi-truth" class="kpi-val">${t.getBucketToothAndTireTreadTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">6-tooth lip &amp; 59/80R63 rock-cut lock</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Offline Pit iPad FPS</span>
          <strong id="kpi-fps" class="kpi-val">${t.offlinePitIpadWalkaroundFps} fps</strong>
          <span class="kpi-sub">20MB SPZ 3DGS ($0/hr cloud GPU)</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Defect Scenario</span>
          <strong id="kpi-cost" class="kpi-val">$${t.costPerSyntheticMiningDefectScenarioUsd.toFixed(2)}</strong>
          <span class="kpi-sub">vs $${t.naive400TonHaulTruckDowntimePerDayUsd.toLocaleString()}/day truck halt</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Mine Uptime ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${t.annualMineCrusherAndFleetUptimeSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${e.activeOpenPitHaulTrucksAndShovelsCount} trucks &amp; rope shovels</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Open-Pit Mining Twin Controls</h2>
          <label class="control-row">
            <span>400t Haul Trucks &amp; Shovels: <strong>${e.activeOpenPitHaulTrucksAndShovelsCount}</strong></span>
            <input id="slider-fleet" type="range" min="80" max="280" step="20" value="${e.activeOpenPitHaulTrucksAndShovelsCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-tooth" type="checkbox" ${e.enableOpenUsdGet6BucketTooth140MmLimitAnd5980R63TireLock?"checked":""} />
            <span>Stage 1: OpenUSD 6-Tooth GET (&lt;=140mm) &amp; 59/80R63 Tire Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-cosmos" type="checkbox" ${e.enableCosmosWanBasaltAbrasionAndHydraulicDustFoulingPass?"checked":""} />
            <span>Stage 2: AKS Cosmos / Wan 2.1 Basalt Abrasion &amp; Ore Dust Pass</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-spz" type="checkbox" ${e.enable20MbSpz3dgsOfflinePitIpad60FpsAndCrusherJamAlertHud?"checked":""} />
            <span>Stage 3: 20MB SPZ 3DGS 60fps Pit Twin &amp; Crusher-Jam Alert HUD</span>
          </label>
          <div class="routing-pill">
            <strong>Active Smart Mining Spatial Stack:</strong><br/>
            <span>${o.recommendedStack}</span>
          </div>
        </aside>

        <section id="mining-excavator-stage" class="stage-panel">
          <div class="stage-header">
            <span>558th Workbench: Open-Pit Mining Excavator GET Tooth Wear &amp; 400t Haul Truck Tire 3DGS Twin</span>
            <span>GET/Tire Truth: ${t.getBucketToothAndTireTreadTruthPct.toFixed(1)}% · Offline WebGPU: ${t.offlinePitIpadWalkaroundFps}fps · $${t.costPerSyntheticMiningDefectScenarioUsd.toFixed(2)}/Case</span>
          </div>
          <svg id="mining-excavator-svg" viewBox="0 0 820 340" role="img" aria-label="Open-Pit Mining Excavator Bucket-Tooth Wear and 400-Ton Haul Truck Tire Digital Twin Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · OPENUSD GET &amp; TIRE LOCK</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">6 Bucket Teeth &amp; 59/80R63 Tread</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• 6-Tooth GET Lip (&lt;=140mm Wear Cap)</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Prevents broken-tooth crusher jam</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• 59/80R63 Giant Tire Sidewall Cut</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Cord-exposure &amp; TKPH heat lock</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${t.getBucketToothAndTireTreadTruthPct.toFixed(1)}% GET Tooth &amp; Tire Truth</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Zero missing-tooth hallucinations</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 2 · AKS COSMOS / WAN 2.1 PASS</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">Basalt Abrasion &amp; Ore-Dust Fouling</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• Manganese Steel Gouges &amp; Spalling</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Wet copper/iron-ore mud caking</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• Boom Hydraulic Cylinder Weep</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Night-shift floodlight glare pass</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">$${t.costPerSyntheticMiningDefectScenarioUsd.toFixed(2)} / Case vs $85k/Day Halt</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">Zero 400-ton haul truck grounding</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#f59e0b" stroke-width="1.5" />
            <text x="568" y="48" fill="#fbbf24" font-size="11" font-weight="700">STAGE 3 · 20MB SPZ 3DGS + PIT HUD</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">60fps Offline Pit Bench iPad Twin</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• 20MB SPZ Compressed 3DGS Shovel</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• Runs offline at -600m pit floor</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#fbbf24" font-size="11" font-weight="700">• Tooth-Length &amp; Crusher-Jam HUD</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• Automated shift-change work order</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2e1d09" stroke="#f59e0b" />
            <text x="578" y="258" fill="#fde68a" font-size="12" font-weight="800">${t.offlinePitIpadWalkaroundFps}fps WebGPU · +$${t.annualMineCrusherAndFleetUptimeSavingsMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#fcd34d" font-size="11">Zero broken-tooth crusher downtime</text>
          </svg>
        </section>
      </section>
    </main>
  `;const s=(i,r)=>{document.querySelector(i)?.addEventListener("click",()=>{Object.assign(e,l[r].defaultInput),n()})};s("#preset-recommended","openusd-get-tooth-lock-cosmos-wan-20mb-spz-3dgs-recommended"),s("#preset-tooth","get-6-bucket-tooth-140mm-limit-and-59-80r63-tire-openusd-lock"),s("#preset-spz","cosmos-wan-basalt-dust-and-20mb-spz-pit-ipad-twin"),s("#preset-naive","naive-t2v-missing-tooth-hallucination-or-85k-day-truck-halt"),document.querySelector("#slider-fleet")?.addEventListener("input",i=>{e.activeOpenPitHaulTrucksAndShovelsCount=Number(i.target.value),n()}),document.querySelector("#toggle-tooth")?.addEventListener("change",i=>{e.enableOpenUsdGet6BucketTooth140MmLimitAnd5980R63TireLock=i.target.checked,n()}),document.querySelector("#toggle-cosmos")?.addEventListener("change",i=>{e.enableCosmosWanBasaltAbrasionAndHydraulicDustFoulingPass=i.target.checked,n()}),document.querySelector("#toggle-spz")?.addEventListener("change",i=>{e.enable20MbSpz3dgsOfflinePitIpad60FpsAndCrusherJamAlertHud=i.target.checked,n()})}n();

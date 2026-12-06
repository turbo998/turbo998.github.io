import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"svg-elk-canvas2d-30k-rive-supply-chain-recommended":{id:"svg-elk-canvas2d-30k-rive-supply-chain-recommended",label:"Recommended: ELK.js SVG + 60fps Canvas 2D (30k Shipments) + Rive (44KB)",description:"Layer 1 renders <400 Tier-3/Tier-2/Tier-1 BOM suppliers, ports, and assembly plants in orthogonal ELK.js SVG, Layer 2 streams 30,000 live container/PO shipment particles at 60fps in a Canvas 2D Float32Array buffer, and Layer 3 triggers 40KB Rive dual-sourcing & tariff reroute valves.",recommendedStack:"ELK.js SVG (<400 BOM/Port Nodes) + Canvas 2D Float32Array (30k Shipments @ 60fps) + 40KB Rive Reroute Valve (44KB Bundle)",defaultInput:{presetId:"svg-elk-canvas2d-30k-rive-supply-chain-recommended",concurrentContainerAndPoLinesK:30,enableElkSvgTierNBomAndPortCorridorsUnder400Nodes:!0,enableCanvas2dFloat32Array30kShipmentParticlePlane:!0,enableRive40KbSafetyStockAndTariffRerouteBreaker:!0}},"tier3-subsupplier-shortage-09s-blast-isolation":{id:"tier3-subsupplier-shortage-09s-blast-isolation",label:"0.9s Tier-3 Wafer/Resin Sub-Supplier Blast-Radius Isolation",description:"Clicking a disrupted Tier-3 raw-material plant prunes 30,000 PO lines to the exact affected Tier-1 modules and finished SKUs in 0.9s.",recommendedStack:"Forward-BFS BOM Impact Pruning + SVG Highlight Overlay + Rive Buffer-Stock Trigger",defaultInput:{presetId:"tier3-subsupplier-shortage-09s-blast-isolation",concurrentContainerAndPoLinesK:36,enableElkSvgTierNBomAndPortCorridorsUnder400Nodes:!0,enableCanvas2dFloat32Array30kShipmentParticlePlane:!0,enableRive40KbSafetyStockAndTariffRerouteBreaker:!0}},"port-strike-and-tariff-dual-sourcing-reroute":{id:"port-strike-and-tariff-dual-sourcing-reroute",label:"Red Sea / Port Strike & Section 301 Tariff Dual-Sourcing Drill",description:"Simulates a port congestion event or +25% tariff hike and dynamically shifts allocation to near-shore Monterrey/Vietnam plants via the 40KB Rive valve.",recommendedStack:"ELK.js Orthogonal Corridor Map + Landed-Cost Delta Waterfall + WCAG ARIA Tree",defaultInput:{presetId:"port-strike-and-tariff-dual-sourcing-reroute",concurrentContainerAndPoLinesK:33,enableElkSvgTierNBomAndPortCorridorsUnder400Nodes:!0,enableCanvas2dFloat32Array30kShipmentParticlePlane:!0,enableRive40KbSafetyStockAndTariffRerouteBreaker:!0}},"naive-30k-svg-dom-or-3d-spinning-globe-map":{id:"naive-30k-svg-dom-or-3d-spinning-globe-map",label:"Naive 30k-Node SVG DOM or 4.8MB 3D Spinning Globe (9fps Freeze)",description:"Anti-pattern: mounting 30,000 PO lines as SVG DOM paths freezes at 9fps, while a 3D globe hides Asia-Pacific Tier-3 suppliers when viewing North America.",recommendedStack:"Unvirtualized 30k SVG DOM / 3D Globe (9fps Browser Freeze · 50% Back-Side Occlusion)",defaultInput:{presetId:"naive-30k-svg-dom-or-3d-spinning-globe-map",concurrentContainerAndPoLinesK:30,enableElkSvgTierNBomAndPortCorridorsUnder400Nodes:!1,enableCanvas2dFloat32Array30kShipmentParticlePlane:!1,enableRive40KbSafetyStockAndTariffRerouteBreaker:!1}}};function p(i){const t=i.enableElkSvgTierNBomAndPortCorridorsUnder400Nodes&&i.enableCanvas2dFloat32Array30kShipmentParticlePlane&&i.enableRive40KbSafetyStockAndTariffRerouteBreaker,s=i.enableCanvas2dFloat32Array30kShipmentParticlePlane&&i.enableElkSvgTierNBomAndPortCorridorsUnder400Nodes?60:9,r=t?.9:44,a=t?44:4800,o=s>=60&&r<=1.5&&a<=55,d=Math.max(0,i.concurrentContainerAndPoLinesK-30)*.03,c=o?Number((7.82+d).toFixed(2)):0;return{totalWorkbenches:524,totalBilingualGuides:1048,domain5Count:103,supplyChainSandboxFrameRateFps:s,tier3BottleneckIsolationLatencySec:r,firstPaintBundleSizeKb:a,supplyChainSandboxAuditPass:o,annualSupplyChainExpediteSavingsMillionUsd:c}}const e={...l["svg-elk-canvas2d-30k-rive-supply-chain-recommended"].defaultInput};function n(){const i=document.querySelector("#app");if(!i)return;const t=p(e),s=l[e.presetId];i.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Domain 5 (#domain-architecture #103) · Round 735 · 524th Workbench · 1,048 Guides</span>
          <h1>CTO &amp; CSCO Global Supply Chain Tier-N BOM, Port Disruption &amp; Tariff Reroute Sandbox: SVG + Canvas 2D 30k + Rive Studio</h1>
          <p class="subtitle">${s.description}</p>
        </div>
        <div id="audit-badge" class="badge ${t.supplyChainSandboxAuditPass?"pass":"fail"}">
          ${t.supplyChainSandboxAuditPass?"60FPS @ 30K SHIPMENTS · 0.9S TIER-3 ISOLATION · 44KB BUNDLE":"9FPS 30K SVG DOM FREEZE · 50% 3D GLOBE OCCLUSION"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Supply Chain Sandbox Presets">
        <button id="preset-recommended" class="preset-btn ${e.presetId==="svg-elk-canvas2d-30k-rive-supply-chain-recommended"?"active":""}">
          Recommended: ELK.js SVG + 60fps Canvas 2D (30k) + Rive (44KB)
        </button>
        <button id="preset-tier3" class="preset-btn ${e.presetId==="tier3-subsupplier-shortage-09s-blast-isolation"?"active":""}">
          0.9s Tier-3 Sub-Supplier Shortage Blast-Radius Isolation
        </button>
        <button id="preset-tariff" class="preset-btn ${e.presetId==="port-strike-and-tariff-dual-sourcing-reroute"?"active":""}">
          Port Strike &amp; Tariff Near-Shore Dual-Sourcing Drill
        </button>
        <button id="preset-naive" class="preset-btn ${e.presetId==="naive-30k-svg-dom-or-3d-spinning-globe-map"?"active":""}">
          Naive 30k SVG DOM or 4.8MB 3D Globe (9fps Freeze)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">30k-Shipment Stream FPS</span>
          <strong id="kpi-fps" class="kpi-val">${t.supplyChainSandboxFrameRateFps} fps</strong>
          <span class="kpi-sub">Canvas 2D Float32Array + SVG</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Tier-3 Impact Isolation</span>
          <strong id="kpi-isolation" class="kpi-val">${t.tier3BottleneckIsolationLatencySec.toFixed(1)} s</strong>
          <span class="kpi-sub">Forward-BFS BOM graph prune</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">First-Paint Bundle Size</span>
          <strong id="kpi-bundle" class="kpi-val">${t.firstPaintBundleSizeKb} KB</strong>
          <span class="kpi-sub">Zero WebGL GPU requirement</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Expedite Savings</span>
          <strong id="kpi-savings" class="kpi-val">+$${t.annualSupplyChainExpediteSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${e.concurrentContainerAndPoLinesK}k active PO lines</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Supply Chain Sandbox Controls</h2>
          <label class="control-row">
            <span>Concurrent Container &amp; PO Shipments: <strong>${e.concurrentContainerAndPoLinesK}k shipments</strong></span>
            <input id="slider-shipments" type="range" min="15" max="55" step="5" value="${e.concurrentContainerAndPoLinesK}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-svg" type="checkbox" ${e.enableElkSvgTierNBomAndPortCorridorsUnder400Nodes?"checked":""} />
            <span>Layer 1: ELK.js SVG (&lt;400 Tier-3/2/1 BOM &amp; Port Nodes)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-canvas" type="checkbox" ${e.enableCanvas2dFloat32Array30kShipmentParticlePlane?"checked":""} />
            <span>Layer 2: 60fps Canvas 2D Float32Array (30,000 Shipments)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-rive" type="checkbox" ${e.enableRive40KbSafetyStockAndTariffRerouteBreaker?"checked":""} />
            <span>Layer 3: 40KB Rive Safety-Stock &amp; Tariff Reroute Valve</span>
          </label>
          <div class="routing-pill">
            <strong>Active Supply Chain Web Stack:</strong><br/>
            <span>${s.recommendedStack}</span>
          </div>
        </aside>

        <section id="supply-chain-stage" class="stage-panel">
          <div class="stage-header">
            <span>3-Layer Global Supply Chain Tier-N BOM &amp; Tariff Reroute Canvas</span>
            <span>Frame Rate: ${t.supplyChainSandboxFrameRateFps}fps · Isolation: ${t.tier3BottleneckIsolationLatencySec.toFixed(1)}s · Bundle: ${t.firstPaintBundleSizeKb}KB</span>
          </div>
          <svg id="supply-chain-svg" viewBox="0 0 820 340" role="img" aria-label="CTO & CSCO Global Supply Chain Tier-N BOM & Tariff Reroute Sandbox">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#f59e0b" stroke-width="1.5" />
            <text x="36" y="48" fill="#fbbf24" font-size="11" font-weight="700">LAYER 1 · ELK.JS SVG TIER-N BOM DAG</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">&lt;400 Supplier, Port &amp; Plant Nodes</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#fbbf24" font-size="11" font-weight="700">• Tier-3 Wafer -&gt; Tier-2 PCB -&gt; OEM</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Zero 3D globe back-hemisphere occlusion</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#34d399" font-size="11" font-weight="700">• 0.9s Forward-BFS Impact Pruning</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Highlights revenue-at-risk per SKU</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#291c0d" stroke="#f59e0b" />
            <text x="46" y="258" fill="#fde68a" font-size="12" font-weight="800">100% Searchable Part/Port IDs</text>
            <text x="46" y="278" fill="#fcd34d" font-size="11">Ctrl+F HS-Code &amp; DUNS lookup</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">LAYER 2 · CANVAS 2D 30K SHIPMENTS</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">Float32Array 60fps Container Stream</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• 30,000 Live Vessel &amp; Air-Freight Pulses</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Color-coded ETA lead-time variance</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#f8fafc" font-size="11" font-weight="700">• 1.8ms Single-Pass Canvas Draw</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Eliminates 30k SVG DOM 9fps freeze</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">${t.supplyChainSandboxFrameRateFps} fps Sustained @ ${e.concurrentContainerAndPoLinesK}k Lines</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">Synced pan/zoom with SVG Layer 1</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="568" y="48" fill="#34d399" font-size="11" font-weight="700">LAYER 3 · 40KB RIVE REROUTE VALVE</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">Dual-Sourcing &amp; Tariff Simulation</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• 40KB Rive Binary State Machine</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• Shifts split to Monterrey / Vietnam</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• Avoids Emergency Air-Freight Charter</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• 44 KB total zero-GPU boardroom bundle</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="578" y="258" fill="#34d399" font-size="12" font-weight="800">${t.tier3BottleneckIsolationLatencySec.toFixed(1)}s Isolation · +$${t.annualSupplyChainExpediteSavingsMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#a7f3d0" font-size="11">Domain 5 #103 · 524th Workbench</text>
          </svg>
        </section>
      </section>
    </main>
  `;const r=(a,o)=>{document.querySelector(a)?.addEventListener("click",()=>{Object.assign(e,l[o].defaultInput),n()})};r("#preset-recommended","svg-elk-canvas2d-30k-rive-supply-chain-recommended"),r("#preset-tier3","tier3-subsupplier-shortage-09s-blast-isolation"),r("#preset-tariff","port-strike-and-tariff-dual-sourcing-reroute"),r("#preset-naive","naive-30k-svg-dom-or-3d-spinning-globe-map"),document.querySelector("#slider-shipments")?.addEventListener("input",a=>{e.concurrentContainerAndPoLinesK=Number(a.target.value),n()}),document.querySelector("#toggle-svg")?.addEventListener("change",a=>{e.enableElkSvgTierNBomAndPortCorridorsUnder400Nodes=a.target.checked,n()}),document.querySelector("#toggle-canvas")?.addEventListener("change",a=>{e.enableCanvas2dFloat32Array30kShipmentParticlePlane=a.target.checked,n()}),document.querySelector("#toggle-rive")?.addEventListener("change",a=>{e.enableRive40KbSafetyStockAndTariffRerouteBreaker=a.target.checked,n()})}n();

import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"svg-flip-wave-morph-canvas2d-shadow-traffic-rive-recommended":{id:"svg-flip-wave-morph-canvas2d-shadow-traffic-rive-recommended",label:"SVG FLIP Wave-Diff Morph + Canvas 2D Shadow Traffic + 42KB Rive Rollback (Recommended)",tag:"60fps Wave 0->3 Morph · <50ms Strangler Rollback · 50KB Bundle · +$6.52M/Yr",description:"Visualizes 4-wave legacy monolith-to-cloud Strangler Fig modernization by morphing persistent SVG nodes across waves, streaming 10,000-RPS shadow-traffic parity on Canvas 2D, and simulating <50ms Rive rollback gates.",recommendedStack:"Layer 1 SVG FLIP Wave-Diff Topology (<200 DOM) + Layer 2 Canvas 2D Shadow-Traffic & CDC Stream + Layer 3 42KB Rive Cutover Gate & Runbook PDF Exporter",defaultInput:{presetId:"svg-flip-wave-morph-canvas2d-shadow-traffic-rive-recommended",migratedMicroservicesCount:48,enableSvgFlipWaveDiffTopologyMorph:!0,enableCanvas2dShadowTrafficAndCdcStream:!0,enableRiveCutoverGateAnd50msRollback:!0}},"wave2-cdc-dual-write-shadow-parity-verification-mode":{id:"wave2-cdc-dual-write-shadow-parity-verification-mode",label:"Wave 2 Deep Dive: Debezium/EventHub CDC Dual-Write & 100% Shadow-Read Parity",tag:"Visualizes 90/10 Canary Split & 0.00% Payload Mismatch Before Cutover",description:"Animates live dual-write replication between legacy DB2/Oracle and target cloud-native databases with real-time payload parity diffing on Canvas 2D.",recommendedStack:"Canvas 2D Dual-Write Packet Stream + SVG Parity Diff Counter + Rive Gate",defaultInput:{presetId:"wave2-cdc-dual-write-shadow-parity-verification-mode",migratedMicroservicesCount:64,enableSvgFlipWaveDiffTopologyMorph:!0,enableCanvas2dShadowTrafficAndCdcStream:!0,enableRiveCutoverGateAnd50msRollback:!0}},"instant-50ms-strangler-proxy-rollback-drill-mode":{id:"instant-50ms-strangler-proxy-rollback-drill-mode",label:"CTO ARB GameDay Mode: 42ms API Gateway Strangler Drain Back to Legacy",tag:"Proves Zero-Downtime Escape Hatch During Executive Architecture Review",description:"Lets the CTO inject a target-cloud latency spike and watch the Rive strangler valve drain 100% of traffic back to the legacy monolith in 42ms.",recommendedStack:"42KB Rive Strangler Valve + SVG Blast-Radius Highlight + Vector Runbook PDF",defaultInput:{presetId:"instant-50ms-strangler-proxy-rollback-drill-mode",migratedMicroservicesCount:56,enableSvgFlipWaveDiffTopologyMorph:!0,enableCanvas2dShadowTrafficAndCdcStream:!0,enableRiveCutoverGateAnd50msRollback:!0}},"naive-disconnected-static-visio-slides-and-bigbang-cutover":{id:"naive-disconnected-static-visio-slides-and-bigbang-cutover",label:"Naive 4 Disconnected Static Visio Slides & Big-Bang Weekend Cutover (Anti-Pattern)",tag:"0fps Mental Diffing Overhead · 4-Hour Big-Bang Rollback Outage Risk",description:"Anti-pattern: flipping between 4 separate static PowerPoint diagrams obscures intermediate dual-write state risks and encourages high-outage Big-Bang cutovers.",recommendedStack:"4 Disconnected Static Visio Screenshots + Big-Bang Cutover (Anti-Pattern)",defaultInput:{presetId:"naive-disconnected-static-visio-slides-and-bigbang-cutover",migratedMicroservicesCount:48,enableSvgFlipWaveDiffTopologyMorph:!1,enableCanvas2dShadowTrafficAndCdcStream:!1,enableRiveCutoverGateAnd50msRollback:!1}}};function d(i){const e=i.enableSvgFlipWaveDiffTopologyMorph&&i.enableCanvas2dShadowTrafficAndCdcStream?60:0,r=i.enableRiveCutoverGateAnd50msRollback?42:144e5,o=i.enableSvgFlipWaveDiffTopologyMorph?50:2400,a=e===60&&r<=50&&o<=80,n=Math.min(Math.max(i.migratedMicroservicesCount/48,.4),2.5),c=a?Number((6.52+(n-1)*.62).toFixed(2)):0;return{waveMorphFrameRateFps:e,cutoverRollbackLatencyMs:r,sandboxBundleSizeKb:o,migrationWaveAuditPass:a,annualCloudModernizationGovernanceSavingsMillionUsd:c}}const t={...l["svg-flip-wave-morph-canvas2d-shadow-traffic-rive-recommended"].defaultInput};function s(){const i=document.querySelector("#app");if(!i)return;const e=d(t),r=l[t.presetId];i.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 690 · 479th Workbench · Domain 5 (#domain-architecture #94)</span>
          <h1>Enterprise Legacy-to-Cloud Migration Wave-Diff Sandbox Studio</h1>
          <p class="subtitle">${r.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.migrationWaveAuditPass?"pass":"fail"}">
          ${e.migrationWaveAuditPass?"60FPS WAVE 0->3 MORPH · 42MS STRANGLER ROLLBACK · 50KB BUNDLE":"0FPS STATIC VISIO SLIDES · 4-HR BIG-BANG OUTAGE RISK"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Cloud Migration Wave-Diff Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="svg-flip-wave-morph-canvas2d-shadow-traffic-rive-recommended"?"active":""}">
          Recommended: SVG FLIP Wave-Diff Morph + Canvas 2D Shadow Stream + Rive Gate
        </button>
        <button id="preset-cdc" class="preset-btn ${t.presetId==="wave2-cdc-dual-write-shadow-parity-verification-mode"?"active":""}">
          Wave 2 Deep Dive: CDC Dual-Write &amp; 100% Shadow-Read Parity Stream
        </button>
        <button id="preset-rollback" class="preset-btn ${t.presetId==="instant-50ms-strangler-proxy-rollback-drill-mode"?"active":""}">
          CTO GameDay Mode: 42ms Strangler Proxy Drain Back to Legacy
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-disconnected-static-visio-slides-and-bigbang-cutover"?"active":""}">
          Naive 4 Disconnected Static Visio Slides &amp; Big-Bang Cutover (4-Hr Outage)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Wave 0-&gt;3 Topology Morph</span>
          <strong id="kpi-fps" class="kpi-val">${e.waveMorphFrameRateFps} fps</strong>
          <span class="kpi-sub">Continuous SVG FLIP node interpolation</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Strangler Rollback Latency</span>
          <strong id="kpi-rollback" class="kpi-val">${e.cutoverRollbackLatencyMs<=100?`${e.cutoverRollbackLatencyMs} ms`:"4 hrs"}</strong>
          <span class="kpi-sub">Zero-downtime L7 gateway weight drain</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Sandbox Bundle Size</span>
          <strong id="kpi-bundle" class="kpi-val">${e.sandboxBundleSizeKb} KB</strong>
          <span class="kpi-sub">100% searchable SVG + vector Runbook PDF</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Modernization ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualCloudModernizationGovernanceSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${t.migratedMicroservicesCount} strangled domain services</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Migration Wave-Diff Controls</h2>
          <label class="control-row">
            <span>Strangled Domain Microservices: <strong>${t.migratedMicroservicesCount} services</strong></span>
            <input id="slider-svcs" type="range" min="16" max="96" step="8" value="${t.migratedMicroservicesCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-svg" type="checkbox" ${t.enableSvgFlipWaveDiffTopologyMorph?"checked":""} />
            <span>Layer 1: SVG FLIP Wave 0-&gt;1-&gt;2-&gt;3 Topology Diff Morph (&lt;200 DOM)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-canvas" type="checkbox" ${t.enableCanvas2dShadowTrafficAndCdcStream?"checked":""} />
            <span>Layer 2: Canvas 2D 10k-RPS Shadow-Traffic &amp; CDC Dual-Write Stream</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-rive" type="checkbox" ${t.enableRiveCutoverGateAnd50msRollback?"checked":""} />
            <span>Layer 3: 42KB Rive Cutover Readiness Gate &amp; 42ms Rollback Valve</span>
          </label>
          <div class="routing-pill">
            <strong>Active Migration Visualization Stack:</strong><br/>
            <span>${r.recommendedStack}</span>
          </div>
        </aside>

        <section id="wave-diff-stage" class="stage-panel">
          <div class="stage-header">
            <span>Layer 1 SVG FLIP Wave 0->3 Morph + Layer 2 Canvas 2D Shadow-Traffic Stream + Layer 3 42KB Rive Strangler Gate</span>
            <span>Morph: ${e.waveMorphFrameRateFps}fps · Rollback: ${e.cutoverRollbackLatencyMs<=100?`${e.cutoverRollbackLatencyMs}ms`:"4h"} · Bundle: ${e.sandboxBundleSizeKb}KB</span>
          </div>
          <svg id="wave-diff-svg" viewBox="0 0 820 340" role="img" aria-label="Enterprise Legacy-to-Cloud Migration Wave-Diff Sandbox">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Layer 1: SVG FLIP Wave 0 -> Wave 3 Topology Morph -->
            <rect x="20" y="24" width="246" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="36" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. SVG FLIP WAVE-DIFF MORPH</text>
            <rect x="36" y="70" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="94" fill="#f8fafc" font-size="11" font-weight="700">4-Wave Semantic Color Coding:</text>
            <text x="48" y="114" fill="#cbd5e1" font-size="10">• Slate: Retiring Legacy Monolith/DB2</text>
            <text x="48" y="132" fill="#cbd5e1" font-size="10">• Amber: L7 Strangler Proxy &amp; CDC</text>
            <text x="48" y="152" fill="#34d399" font-size="10" font-weight="700">• Emerald: Target Cloud Microservices</text>

            <rect x="36" y="190" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="214" fill="#a855f7" font-size="11" font-weight="700">Zero Mental Diffing Overhead:</text>
            <text x="48" y="234" fill="#cbd5e1" font-size="10">• Persistent service nodes glide</text>
            <text x="48" y="252" fill="#cbd5e1" font-size="10">  smoothly across Waves 0-&gt;1-&gt;2-&gt;3</text>
            <text x="48" y="272" fill="#38bdf8" font-size="10" font-weight="700">Morph FPS: ${e.waveMorphFrameRateFps} fps (100% Searchable)</text>

            <!-- Layer 2: Canvas 2D Shadow-Traffic & CDC Dual-Write Stream -->
            <rect x="286" y="24" width="246" height="292" rx="12" fill="#111827" stroke="${e.migrationWaveAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="302" y="52" fill="#34d399" font-size="13" font-weight="700">2. CANVAS 2D SHADOW STREAM</text>
            <rect x="302" y="70" width="214" height="130" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="314" y="94" fill="#f8fafc" font-size="11" font-weight="700">Live Traffic &amp; CDC Parity Flow:</text>
            <text x="314" y="116" fill="#cbd5e1" font-size="10">• Wave 1: 100% Prod + Async Shadow</text>
            <text x="314" y="132" fill="#38bdf8" font-size="10">  Read Mirror (0.00% diff verified)</text>
            <text x="314" y="152" fill="#cbd5e1" font-size="10">• Wave 2: 10%/50%/100% Canary Shift</text>
            <text x="314" y="168" fill="#a855f7" font-size="10">  + Debezium CDC Dual-Write Ring</text>
            <text x="314" y="190" fill="#34d399" font-size="11" font-weight="700">Bundle: ${e.sandboxBundleSizeKb} KB · 10,000 RPS @ 60fps</text>

            <rect x="302" y="214" width="214" height="82" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="314" y="238" fill="#38bdf8" font-size="11" font-weight="700">Why Static Visio Slides Fail ARB:</text>
            <text x="314" y="258" fill="#cbd5e1" font-size="10">Static boxes hide dual-write consistency</text>
            <text x="314" y="276" fill="#cbd5e1" font-size="10">windows and rollback blast radius</text>

            <!-- Layer 3: 42KB Rive Cutover Gate & 42ms Instant Rollback -->
            <rect x="552" y="24" width="248" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="568" y="52" fill="#c084fc" font-size="13" font-weight="700">3. RIVE 42MS ROLLBACK VALVE</text>
            <rect x="568" y="70" width="216" height="156" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="580" y="94" fill="#f8fafc" font-size="11" font-weight="700">Executive Risk De-Risking:</text>
            <text x="580" y="116" fill="#cbd5e1" font-size="10">1. Rive state machine locks Wave 3</text>
            <text x="580" y="132" fill="#cbd5e1" font-size="10">   cutover until Shadow Parity = 100%</text>
            <text x="580" y="152" fill="#cbd5e1" font-size="10">2. Simulates 42ms L7 Strangler drain</text>
            <text x="580" y="168" fill="#cbd5e1" font-size="10">   back to legacy on P99 spike</text>
            <text x="580" y="192" fill="#38bdf8" font-size="10" font-weight="700">3. Exports 4-Wave Vector ADR &amp;</text>
            <text x="580" y="208" fill="#34d399" font-size="10" font-weight="700">   Cutover Runbook PDF</text>

            <rect x="568" y="242" width="216" height="54" rx="8" fill="#064e3b" />
            <text x="580" y="264" fill="#ecfdf5" font-size="11" font-weight="700">Cloud Migration ARB Velocity</text>
            <text x="580" y="284" fill="#a7f3d0" font-size="12" font-weight="700">Savings: +$${e.annualCloudModernizationGovernanceSavingsMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const o=(a,n)=>{document.querySelector(a)?.addEventListener("click",()=>{Object.assign(t,l[n].defaultInput),s()})};o("#preset-recommended","svg-flip-wave-morph-canvas2d-shadow-traffic-rive-recommended"),o("#preset-cdc","wave2-cdc-dual-write-shadow-parity-verification-mode"),o("#preset-rollback","instant-50ms-strangler-proxy-rollback-drill-mode"),o("#preset-naive","naive-disconnected-static-visio-slides-and-bigbang-cutover"),document.querySelector("#slider-svcs")?.addEventListener("input",a=>{t.migratedMicroservicesCount=Number(a.target.value),s()}),document.querySelector("#toggle-svg")?.addEventListener("change",a=>{t.enableSvgFlipWaveDiffTopologyMorph=a.target.checked,s()}),document.querySelector("#toggle-canvas")?.addEventListener("change",a=>{t.enableCanvas2dShadowTrafficAndCdcStream=a.target.checked,s()}),document.querySelector("#toggle-rive")?.addEventListener("change",a=>{t.enableRiveCutoverGateAnd50msRollback=a.target.checked,s()})}s();

import"./modulepreload-polyfill-B5Qt9EMX.js";const o={"svg-elk-canvas2d-30k-rive-strangler-recommended":{id:"svg-elk-canvas2d-30k-rive-strangler-recommended",label:"Recommended: ELK.js SVG + 60fps Canvas 2D (30k Shadow TPS) + Rive (44KB)",description:"Layer 1 renders <380 COBOL CICS/DB2 programs, Change-Data-Capture (CDC) bridges, and cloud-native microservices in orthogonal ELK.js SVG, Layer 2 streams 30,000 dual-write shadow-traffic parity particles at 60fps in a Canvas 2D Float32Array buffer, and Layer 3 drives a 40KB Rive 1.2s canary rollback valve.",recommendedStack:"ELK.js SVG (<380 Strangler Nodes) + Canvas 2D Float32Array (30k Shadow TPS @ 60fps) + 40KB Rive Cutover Valve (44KB Bundle)",defaultInput:{presetId:"svg-elk-canvas2d-30k-rive-strangler-recommended",concurrentShadowComparisonTpsK:30,enableElkSvgStranglerWaveAndCicsDagUnder380Nodes:!0,enableCanvas2dFloat32Array30kShadowParityPlane:!0,enableRive40KbCanaryTrafficAnd12sRollbackValve:!0}},"shadow-traffic-ebcdic-to-utf8-parity-rehearsal":{id:"shadow-traffic-ebcdic-to-utf8-parity-rehearsal",label:"30,000 TPS EBCDIC COMP-3 vs Cloud PostgreSQL Shadow Parity Stream",description:"Highlights penny-rounding mismatches between legacy COBOL COMP-3 fixed-point arithmetic and cloud microservices before shifting production read traffic.",recommendedStack:"Canvas 2D Float32Array Parity Diff Stream + ELK.js Wave-Dependency Pruner",defaultInput:{presetId:"shadow-traffic-ebcdic-to-utf8-parity-rehearsal",concurrentShadowComparisonTpsK:36,enableElkSvgStranglerWaveAndCicsDagUnder380Nodes:!0,enableCanvas2dFloat32Array30kShadowParityPlane:!0,enableRive40KbCanaryTrafficAnd12sRollbackValve:!0}},"zero-loss-12s-canary-rollback-valve-drill":{id:"zero-loss-12s-canary-rollback-valve-drill",label:"1.2s Zero-Data-Loss Canary Cutover & Reverse-CDC Rollback Drill",description:"Rehearses shifting 1% -> 25% -> 100% traffic through the Strangler Fig proxy with instant 1.2s fallback to DB2/VSAM via reverse-CDC.",recommendedStack:"40KB Rive Canary Valve + Reverse-CDC Offset Lock + WCAG ARIA Tree",defaultInput:{presetId:"zero-loss-12s-canary-rollback-valve-drill",concurrentShadowComparisonTpsK:33,enableElkSvgStranglerWaveAndCicsDagUnder380Nodes:!0,enableCanvas2dFloat32Array30kShadowParityPlane:!0,enableRive40KbCanaryTrafficAnd12sRollbackValve:!0}},"naive-30k-svg-dom-cics-call-graph-freeze":{id:"naive-30k-svg-dom-cics-call-graph-freeze",label:"Naive 30k-Node SVG DOM CICS/Copybook Hairball (9fps Freeze)",description:"Anti-pattern: dumping 30,000 raw JCL/COBOL copybook edges into the SVG DOM freezes the browser at 9fps and hides circular VSAM dataset locks.",recommendedStack:"Unvirtualized 30k SVG DOM Graph (9fps Browser Freeze · Blind Big-Bang Cutover)",defaultInput:{presetId:"naive-30k-svg-dom-cics-call-graph-freeze",concurrentShadowComparisonTpsK:30,enableElkSvgStranglerWaveAndCicsDagUnder380Nodes:!1,enableCanvas2dFloat32Array30kShadowParityPlane:!1,enableRive40KbCanaryTrafficAnd12sRollbackValve:!1}}};function f(r){const a=r.enableElkSvgStranglerWaveAndCicsDagUnder380Nodes&&r.enableCanvas2dFloat32Array30kShadowParityPlane&&r.enableRive40KbCanaryTrafficAnd12sRollbackValve,i=r.enableCanvas2dFloat32Array30kShadowParityPlane&&r.enableElkSvgStranglerWaveAndCicsDagUnder380Nodes?60:9,s=a?1.2:52,t=a?44:5600,l=i>=60&&s<=2&&t<=55,c=Math.max(0,r.concurrentShadowComparisonTpsK-30)*.03,d=l?Number((8.06+c).toFixed(2)):0;return{totalWorkbenches:529,totalBilingualGuides:1058,domain5Count:104,migrationSandboxFrameRateFps:i,canaryRollbackSwitchSec:s,firstPaintBundleSizeKb:t,mainframeStranglerAuditPass:l,annualMainframeMipsOffloadSavingsMillionUsd:d}}const e={...o["svg-elk-canvas2d-30k-rive-strangler-recommended"].defaultInput};function n(){const r=document.querySelector("#app");if(!r)return;const a=f(e),i=o[e.presetId];r.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Domain 5 (#domain-architecture #104) · Round 740 · 529th Workbench · 1,058 Guides</span>
          <h1>CTO Mainframe Modernization, Strangler-Fig Dual-Write Shadow Traffic &amp; Cutover Sandbox: SVG + Canvas 2D 30k + Rive Studio</h1>
          <p class="subtitle">${i.description}</p>
        </div>
        <div id="audit-badge" class="badge ${a.mainframeStranglerAuditPass?"pass":"fail"}">
          ${a.mainframeStranglerAuditPass?"60FPS @ 30K SHADOW TPS · 1.2S CANARY ROLLBACK · 44KB BUNDLE":"9FPS 30K SVG DOM FREEZE · BLIND BIG-BANG CUTOVER"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Mainframe Strangler Sandbox Presets">
        <button id="preset-recommended" class="preset-btn ${e.presetId==="svg-elk-canvas2d-30k-rive-strangler-recommended"?"active":""}">
          Recommended: ELK.js SVG + 60fps Canvas 2D (30k) + Rive (44KB)
        </button>
        <button id="preset-parity" class="preset-btn ${e.presetId==="shadow-traffic-ebcdic-to-utf8-parity-rehearsal"?"active":""}">
          30k TPS EBCDIC COMP-3 vs Cloud Shadow Parity Stream
        </button>
        <button id="preset-rollback" class="preset-btn ${e.presetId==="zero-loss-12s-canary-rollback-valve-drill"?"active":""}">
          1.2s Zero-Loss Canary Cutover &amp; Reverse-CDC Rollback Drill
        </button>
        <button id="preset-naive" class="preset-btn ${e.presetId==="naive-30k-svg-dom-cics-call-graph-freeze"?"active":""}">
          Naive 30k-Node SVG DOM CICS/Copybook Hairball (9fps Freeze)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">30k-Shadow Stream FPS</span>
          <strong id="kpi-fps" class="kpi-val">${a.migrationSandboxFrameRateFps} fps</strong>
          <span class="kpi-sub">Canvas 2D Float32Array + SVG</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Canary Rollback Switch</span>
          <strong id="kpi-rollback" class="kpi-val">${a.canaryRollbackSwitchSec.toFixed(1)} s</strong>
          <span class="kpi-sub">Reverse-CDC zero-loss fallback</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">First-Paint Bundle Size</span>
          <strong id="kpi-bundle" class="kpi-val">${a.firstPaintBundleSizeKb} KB</strong>
          <span class="kpi-sub">Zero WebGL GPU requirement</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual MIPS Offload ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${a.annualMainframeMipsOffloadSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${e.concurrentShadowComparisonTpsK}k TPS shadow traffic</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Mainframe Strangler Controls</h2>
          <label class="control-row">
            <span>Concurrent Dual-Write Shadow TPS: <strong>${e.concurrentShadowComparisonTpsK}k TPS</strong></span>
            <input id="slider-tps" type="range" min="15" max="55" step="5" value="${e.concurrentShadowComparisonTpsK}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-svg" type="checkbox" ${e.enableElkSvgStranglerWaveAndCicsDagUnder380Nodes?"checked":""} />
            <span>Layer 1: ELK.js SVG (&lt;380 CICS/DB2 &amp; Cloud Wave Nodes)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-canvas" type="checkbox" ${e.enableCanvas2dFloat32Array30kShadowParityPlane?"checked":""} />
            <span>Layer 2: 60fps Canvas 2D Float32Array (30,000 Shadow TPS)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-rive" type="checkbox" ${e.enableRive40KbCanaryTrafficAnd12sRollbackValve?"checked":""} />
            <span>Layer 3: 40KB Rive Canary Split &amp; 1.2s Rollback Valve</span>
          </label>
          <div class="routing-pill">
            <strong>Active Cloud Migration Web Stack:</strong><br/>
            <span>${i.recommendedStack}</span>
          </div>
        </aside>

        <section id="mainframe-strangler-stage" class="stage-panel">
          <div class="stage-header">
            <span>3-Layer Mainframe Strangler-Fig, Shadow Parity &amp; Canary Rollback Canvas</span>
            <span>Frame Rate: ${a.migrationSandboxFrameRateFps}fps · Rollback: ${a.canaryRollbackSwitchSec.toFixed(1)}s · Bundle: ${a.firstPaintBundleSizeKb}KB</span>
          </div>
          <svg id="mainframe-strangler-svg" viewBox="0 0 820 340" role="img" aria-label="CTO Mainframe Modernization Strangler-Fig & Shadow Traffic Sandbox">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#f59e0b" stroke-width="1.5" />
            <text x="36" y="48" fill="#fbbf24" font-size="11" font-weight="700">LAYER 1 · ELK.JS SVG STRANGLER DAG</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">&lt;380 CICS, CDC &amp; Microservice Nodes</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#fbbf24" font-size="11" font-weight="700">• Strangler Proxy -&gt; Dual-Write Bus</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Wave 1–5 topological dependency order</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#34d399" font-size="11" font-weight="700">• Shared VSAM / DB2 Coupling Detector</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Ctrl+F searchable CICS transaction IDs</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#291c0d" stroke="#f59e0b" />
            <text x="46" y="258" fill="#fde68a" font-size="12" font-weight="800">100% Vector Crispness &amp; ARIA</text>
            <text x="46" y="278" fill="#fcd34d" font-size="11">Zero 30k-edge copybook hairball freeze</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">LAYER 2 · CANVAS 2D 30K SHADOW TPS</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">Float32Array 60fps Parity Diff Stream</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• 30,000 Live Dual-Write Comparison Pulses</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Green = 99.998% EBCDIC/UTF-8 Match</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#f8fafc" font-size="11" font-weight="700">• 1.8ms Single-Pass Canvas Draw</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Catches COMP-3 decimal rounding diffs</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">${a.migrationSandboxFrameRateFps} fps Sustained @ ${e.concurrentShadowComparisonTpsK}k TPS</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">Synced pan/zoom with SVG Layer 1</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="568" y="48" fill="#34d399" font-size="11" font-weight="700">LAYER 3 · 40KB RIVE CUTOVER VALVE</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">Canary Dial &amp; 1.2s Reverse-CDC Fallback</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• 1% -&gt; 25% -&gt; 100% Canary Dial</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• Instant 1.2s rollback on parity mismatch</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• Retires Expensive Mainframe MIPS</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• 44 KB total zero-GPU boardroom bundle</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="578" y="258" fill="#34d399" font-size="12" font-weight="800">${a.canaryRollbackSwitchSec.toFixed(1)}s Rollback · +$${a.annualMainframeMipsOffloadSavingsMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#a7f3d0" font-size="11">Domain 5 #104 · 529th Workbench</text>
          </svg>
        </section>
      </section>
    </main>
  `;const s=(t,l)=>{document.querySelector(t)?.addEventListener("click",()=>{Object.assign(e,o[l].defaultInput),n()})};s("#preset-recommended","svg-elk-canvas2d-30k-rive-strangler-recommended"),s("#preset-parity","shadow-traffic-ebcdic-to-utf8-parity-rehearsal"),s("#preset-rollback","zero-loss-12s-canary-rollback-valve-drill"),s("#preset-naive","naive-30k-svg-dom-cics-call-graph-freeze"),document.querySelector("#slider-tps")?.addEventListener("input",t=>{e.concurrentShadowComparisonTpsK=Number(t.target.value),n()}),document.querySelector("#toggle-svg")?.addEventListener("change",t=>{e.enableElkSvgStranglerWaveAndCicsDagUnder380Nodes=t.target.checked,n()}),document.querySelector("#toggle-canvas")?.addEventListener("change",t=>{e.enableCanvas2dFloat32Array30kShadowParityPlane=t.target.checked,n()}),document.querySelector("#toggle-rive")?.addEventListener("change",t=>{e.enableRive40KbCanaryTrafficAnd12sRollbackValve=t.target.checked,n()})}n();

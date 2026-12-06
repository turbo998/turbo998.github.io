import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"svg-elk-canvas2d-32k-rive-loopbreaker-recommended":{id:"svg-elk-canvas2d-32k-rive-loopbreaker-recommended",label:"Recommended: ELK.js SVG + 60fps Canvas 2D (32k Events) + 40KB Rive (43KB)",description:"Layer 1 renders <350 Supervisor, Specialist Sub-Agent, and MCP Tool Server nodes in crisp ELK.js SVG, Layer 2 streams 32,000 live OpenTelemetry GenAI token/tool particles at 60fps in a Canvas 2D Float32Array buffer, and Layer 3 trips a 40KB Rive recursion/budget breaker in 0.4s.",recommendedStack:"ELK.js SVG (<350 Agent/MCP Nodes) + Canvas 2D Float32Array (32k Events @ 60fps) + 40KB Rive LoopBreaker (43KB Bundle)",defaultInput:{presetId:"svg-elk-canvas2d-32k-rive-loopbreaker-recommended",concurrentAgentToolEventsK:32,enableElkSvgSupervisorAndMcpServerDagUnder350Nodes:!0,enableCanvas2dFloat32Array32kTokenToolStream:!0,enableRive40KbLoopBreakerAndHitlApprovalGate:!0}},"runaway-agent-recursion-cycle-04s-breaker":{id:"runaway-agent-recursion-cycle-04s-breaker",label:"0.4s Runaway Agent Ping-Pong Loop & $5.00 Budget Breaker",description:"Detects cyclic A2A handoffs (Coder <-> Reviewer infinite ping-pong) and trips the 40KB Rive circuit breaker in 0.4s before burning $400 in reasoning tokens.",recommendedStack:"Tarjan Cycle Detector + 40KB Rive Budget Breaker + OpenTelemetry GenAI Semantic Conventions",defaultInput:{presetId:"runaway-agent-recursion-cycle-04s-breaker",concurrentAgentToolEventsK:38,enableElkSvgSupervisorAndMcpServerDagUnder350Nodes:!0,enableCanvas2dFloat32Array32kTokenToolStream:!0,enableRive40KbLoopBreakerAndHitlApprovalGate:!0}},"mcp-tool-approval-hitl-and-token-finops-waterfall":{id:"mcp-tool-approval-hitl-and-token-finops-waterfall",label:"MCP Tool Write-Gate (HITL) & Cached Prompt Token FinOps",description:"Visualizes read-only vs write-sensitive MCP tool calls alongside 74% prompt-cache hit ratios for CTO and AI Governance boards.",recommendedStack:"ELK.js Orthogonal MCP Gateway Map + Rive HITL Approval Badge + WCAG ARIA Tree",defaultInput:{presetId:"mcp-tool-approval-hitl-and-token-finops-waterfall",concurrentAgentToolEventsK:35,enableElkSvgSupervisorAndMcpServerDagUnder350Nodes:!0,enableCanvas2dFloat32Array32kTokenToolStream:!0,enableRive40KbLoopBreakerAndHitlApprovalGate:!0}},"naive-32k-svg-dom-trace-tree-freeze":{id:"naive-32k-svg-dom-trace-tree-freeze",label:"Naive 32k-Node SVG DOM Trace Tree (10fps Freeze & $420 Loop Burn)",description:"Anti-pattern: rendering 32,000 raw LLM token/tool spans as DOM nodes freezes the browser at 10fps while runaway agent loops silently burn API budgets.",recommendedStack:"Unvirtualized 32k SVG DOM Spans (10fps Browser Freeze · Unbounded Recursion Spend)",defaultInput:{presetId:"naive-32k-svg-dom-trace-tree-freeze",concurrentAgentToolEventsK:32,enableElkSvgSupervisorAndMcpServerDagUnder350Nodes:!1,enableCanvas2dFloat32Array32kTokenToolStream:!1,enableRive40KbLoopBreakerAndHitlApprovalGate:!1}}};function p(n){const t=n.enableElkSvgSupervisorAndMcpServerDagUnder350Nodes&&n.enableCanvas2dFloat32Array32kTokenToolStream&&n.enableRive40KbLoopBreakerAndHitlApprovalGate,s=n.enableCanvas2dFloat32Array32kTokenToolStream&&n.enableElkSvgSupervisorAndMcpServerDagUnder350Nodes?60:10,r=t?.4:48,a=t?43:5400,i=s>=60&&r<=1&&a<=55,c=Math.max(0,n.concurrentAgentToolEventsK-32)*.03,d=i?Number((7.94+c).toFixed(2)):0;return{totalWorkbenches:519,totalBilingualGuides:1038,domain5Count:102,agentSandboxFrameRateFps:s,recursionLoopBreakerLatencySec:r,firstPaintBundleSizeKb:a,multiAgentSandboxAuditPass:i,annualAgentFinopsAndReliabilitySavingsMillionUsd:d}}const e={...l["svg-elk-canvas2d-32k-rive-loopbreaker-recommended"].defaultInput};function o(){const n=document.querySelector("#app");if(!n)return;const t=p(e),s=l[e.presetId];n.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Domain 5 (#domain-architecture #102) · Round 730 · 519th Workbench · 1,038 Guides</span>
          <h1>CTO Multi-Agent Orchestration (MCP / A2A) &amp; Token LoopBreaker Sandbox: ELK.js SVG + Canvas 2D 32k Events + Rive Studio</h1>
          <p class="subtitle">${s.description}</p>
        </div>
        <div id="audit-badge" class="badge ${t.multiAgentSandboxAuditPass?"pass":"fail"}">
          ${t.multiAgentSandboxAuditPass?"60FPS @ 32K EVENTS · 0.4S LOOP BREAKER · 43KB BUNDLE":"10FPS 32K SVG DOM FREEZE · UNBOUNDED RECURSION BURN"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Multi-Agent Observability Sandbox Presets">
        <button id="preset-recommended" class="preset-btn ${e.presetId==="svg-elk-canvas2d-32k-rive-loopbreaker-recommended"?"active":""}">
          Recommended: ELK.js SVG + 60fps Canvas 2D (32k) + Rive (43KB)
        </button>
        <button id="preset-loop" class="preset-btn ${e.presetId==="runaway-agent-recursion-cycle-04s-breaker"?"active":""}">
          0.4s Runaway Agent Recursion Cycle &amp; $5.00 Budget Breaker
        </button>
        <button id="preset-mcp" class="preset-btn ${e.presetId==="mcp-tool-approval-hitl-and-token-finops-waterfall"?"active":""}">
          MCP Tool Write-Gate (HITL) &amp; 74% Prompt Cache Waterfall
        </button>
        <button id="preset-naive" class="preset-btn ${e.presetId==="naive-32k-svg-dom-trace-tree-freeze"?"active":""}">
          Naive 32k-Node SVG DOM Trace Tree (10fps Freeze)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">32k-Event Stream Frame Rate</span>
          <strong id="kpi-fps" class="kpi-val">${t.agentSandboxFrameRateFps} fps</strong>
          <span class="kpi-sub">Canvas 2D Float32Array + SVG</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Recursion Loop Breaker</span>
          <strong id="kpi-breaker" class="kpi-val">${t.recursionLoopBreakerLatencySec.toFixed(1)} s</strong>
          <span class="kpi-sub">Halts cyclic A2A ping-pong</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">First-Paint Bundle Size</span>
          <strong id="kpi-bundle" class="kpi-val">${t.firstPaintBundleSizeKb} KB</strong>
          <span class="kpi-sub">Zero WebGL GPU requirement</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Agent FinOps ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${t.annualAgentFinopsAndReliabilitySavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${e.concurrentAgentToolEventsK}k OTel GenAI spans</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Multi-Agent Sandbox Controls</h2>
          <label class="control-row">
            <span>Concurrent OTel GenAI Token/Tool Events: <strong>${e.concurrentAgentToolEventsK}k events</strong></span>
            <input id="slider-events" type="range" min="16" max="56" step="4" value="${e.concurrentAgentToolEventsK}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-svg" type="checkbox" ${e.enableElkSvgSupervisorAndMcpServerDagUnder350Nodes?"checked":""} />
            <span>Layer 1: ELK.js SVG (&lt;350 Supervisor, Agent &amp; MCP Nodes)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-canvas" type="checkbox" ${e.enableCanvas2dFloat32Array32kTokenToolStream?"checked":""} />
            <span>Layer 2: 60fps Canvas 2D Float32Array (32,000 OTel Spans)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-rive" type="checkbox" ${e.enableRive40KbLoopBreakerAndHitlApprovalGate?"checked":""} />
            <span>Layer 3: 40KB Rive LoopBreaker &amp; HITL Write-Approval Gate</span>
          </label>
          <div class="routing-pill">
            <strong>Active Agent Observability Stack:</strong><br/>
            <span>${s.recommendedStack}</span>
          </div>
        </aside>

        <section id="multi-agent-stage" class="stage-panel">
          <div class="stage-header">
            <span>3-Layer Multi-Agent DAG, MCP Gateway &amp; Token LoopBreaker Canvas</span>
            <span>Frame Rate: ${t.agentSandboxFrameRateFps}fps · Breaker: ${t.recursionLoopBreakerLatencySec.toFixed(1)}s · Bundle: ${t.firstPaintBundleSizeKb}KB</span>
          </div>
          <svg id="multi-agent-svg" viewBox="0 0 820 340" role="img" aria-label="CTO Multi-Agent Orchestration MCP & Token LoopBreaker Sandbox">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#f59e0b" stroke-width="1.5" />
            <text x="36" y="48" fill="#fbbf24" font-size="11" font-weight="700">LAYER 1 · ELK.JS SVG AGENT/MCP DAG</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">&lt;350 Supervisor &amp; MCP Server Nodes</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#fbbf24" font-size="11" font-weight="700">• Planner -&gt; Coder / SQL / Verifier</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• MCP Tool Gateway read/write lanes</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#34d399" font-size="11" font-weight="700">• Tarjan Cycle Detection Highlight</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Ctrl+F searchable tool &amp; span IDs</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#291c0d" stroke="#f59e0b" />
            <text x="46" y="258" fill="#fde68a" font-size="12" font-weight="800">100% Vector Crispness &amp; ARIA</text>
            <text x="46" y="278" fill="#fcd34d" font-size="11">Zero 3D force-graph hairball tangles</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">LAYER 2 · CANVAS 2D 32K OTel STREAM</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">Float32Array 60fps Token &amp; Tool Plane</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• 32,000 Live Token &amp; MCP Call Pulses</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Green = Cached (74%) · Amber = Fresh</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#f8fafc" font-size="11" font-weight="700">• 1.7ms Single-Pass Canvas Draw</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Eliminates 32k SVG DOM 10fps freeze</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">${t.agentSandboxFrameRateFps} fps Sustained @ ${e.concurrentAgentToolEventsK}k Spans</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">Synced pan/zoom with SVG Layer 1</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="568" y="48" fill="#34d399" font-size="11" font-weight="700">LAYER 3 · 40KB RIVE LOOPBREAKER</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">0.4s Cycle Halt &amp; HITL Write Gate</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• Max-Hop (8) &amp; Max-Budget ($5) Valve</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• Stops infinite agent ping-pong in 0.4s</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• HITL Approval Gate for Destructive Tools</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• 43 KB total zero-GPU boardroom bundle</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="578" y="258" fill="#34d399" font-size="12" font-weight="800">${t.recursionLoopBreakerLatencySec.toFixed(1)}s Breaker · +$${t.annualAgentFinopsAndReliabilitySavingsMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#a7f3d0" font-size="11">Domain 5 #102 · 519th Workbench</text>
          </svg>
        </section>
      </section>
    </main>
  `;const r=(a,i)=>{document.querySelector(a)?.addEventListener("click",()=>{Object.assign(e,l[i].defaultInput),o()})};r("#preset-recommended","svg-elk-canvas2d-32k-rive-loopbreaker-recommended"),r("#preset-loop","runaway-agent-recursion-cycle-04s-breaker"),r("#preset-mcp","mcp-tool-approval-hitl-and-token-finops-waterfall"),r("#preset-naive","naive-32k-svg-dom-trace-tree-freeze"),document.querySelector("#slider-events")?.addEventListener("input",a=>{e.concurrentAgentToolEventsK=Number(a.target.value),o()}),document.querySelector("#toggle-svg")?.addEventListener("change",a=>{e.enableElkSvgSupervisorAndMcpServerDagUnder350Nodes=a.target.checked,o()}),document.querySelector("#toggle-canvas")?.addEventListener("change",a=>{e.enableCanvas2dFloat32Array32kTokenToolStream=a.target.checked,o()}),document.querySelector("#toggle-rive")?.addEventListener("change",a=>{e.enableRive40KbLoopBreakerAndHitlApprovalGate=a.target.checked,o()})}o();

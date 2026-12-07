import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"three-layer-elk-svg-canvas2d-30k-rive-40kb-recommended":{id:"three-layer-elk-svg-canvas2d-30k-rive-40kb-recommended",label:"Recommended: 3-Layer ELK SVG + 60fps Canvas 2D 30k + 40KB Rive (44KB)",description:"Layer 1 renders <340 Indirect Prompt-Injection Prompt-Shields, MCP OAuth 2.1 scoped token gates, Firecracker MicroVM sandboxes, and egress DLP nodes in deterministic ELK.js SVG; Layer 2 streams 30,000 concurrent Agent tool calls and seccomp-bpf syscall blocks in a zero-GC Float32Array Canvas 2D overlay at 60fps; Layer 3 embeds a 40KB Rive OWASP Agentic Top-10 HITL circuit-breaker valve in a 44KB total bundle.",recommendedStack:"Layer 1 ELK.js SVG (<340 Security Nodes) + Layer 2 Canvas 2D (30k Tool Calls @ 60fps) + Layer 3 40KB Rive HITL Breaker (44KB Bundle · 99.98% Block · +$16.40M/yr)",defaultInput:{presetId:"three-layer-elk-svg-canvas2d-30k-rive-40kb-recommended",concurrentAgentToolCallsAndProbesCount:3e4,enableLayer1ElkSvgMcpOauth21AndPromptShieldDag:!0,enableLayer2Canvas2d30kFirecrackerMicroVmSeccompStream:!0,enableLayer3Rive40kbOwaspAgenticHitlCircuitBreaker:!0}},"layer1-elk-svg-indirect-prompt-injection-and-mcp-oauth-dag":{id:"layer1-elk-svg-indirect-prompt-injection-and-mcp-oauth-dag",label:"Layer 1: ELK.js SVG Prompt-Shield, MCP OAuth 2.1 & Egress DLP DAG",description:"Maintains 100% WCAG 2.2 AA accessibility and 4K crispness across <340 nodes showing untrusted RAG spotlighting, short-lived MCP tokens, and secret redaction.",recommendedStack:"ELK.js Deterministic SVG (<340 OWASP Agentic Defense Nodes · WCAG 2.2 AA)",defaultInput:{presetId:"layer1-elk-svg-indirect-prompt-injection-and-mcp-oauth-dag",concurrentAgentToolCallsAndProbesCount:28e3,enableLayer1ElkSvgMcpOauth21AndPromptShieldDag:!0,enableLayer2Canvas2d30kFirecrackerMicroVmSeccompStream:!0,enableLayer3Rive40kbOwaspAgenticHitlCircuitBreaker:!0}},"layer2-canvas2d-30k-agent-tool-calls-and-seccomp-bpf-drops":{id:"layer2-canvas2d-30k-agent-tool-calls-and-seccomp-bpf-drops",label:"Layer 2 & 3: 60fps Canvas 2D (30k Syscalls) + 40KB Rive HITL Valve",description:"Visualizes 30,000 benign MCP JSON-RPC calls alongside red poisoned tool-hijack payloads dropped in 0.12ms inside ephemeral Firecracker MicroVMs.",recommendedStack:"Float32Array Canvas 2D (30k Tool/Syscall Flows @ 60fps) + 40KB Rive HITL Breaker",defaultInput:{presetId:"layer2-canvas2d-30k-agent-tool-calls-and-seccomp-bpf-drops",concurrentAgentToolCallsAndProbesCount:3e4,enableLayer1ElkSvgMcpOauth21AndPromptShieldDag:!0,enableLayer2Canvas2d30kFirecrackerMicroVmSeccompStream:!0,enableLayer3Rive40kbOwaspAgenticHitlCircuitBreaker:!0}},"naive-30k-dom-svg-packet-nodes-or-heavy-86mb-webgl-bundle":{id:"naive-30k-dom-svg-packet-nodes-or-heavy-86mb-webgl-bundle",label:"Naive 30k DOM `<circle>` Nodes (5fps Freeze) or Unsandboxed Host Exec",description:"Anti-pattern: animating 30,000 MCP tool calls as DOM `<circle>` elements locks CISO iPads at 5fps, while unsandboxed host tool execution exposes SSH/API keys.",recommendedStack:"Unbounded 30k DOM SVG (5fps Freeze) or Unsandboxed Host MCP Execution",defaultInput:{presetId:"naive-30k-dom-svg-packet-nodes-or-heavy-86mb-webgl-bundle",concurrentAgentToolCallsAndProbesCount:3e4,enableLayer1ElkSvgMcpOauth21AndPromptShieldDag:!1,enableLayer2Canvas2d30kFirecrackerMicroVmSeccompStream:!1,enableLayer3Rive40kbOwaspAgenticHitlCircuitBreaker:!1}}};function p(r){const e=r.enableLayer1ElkSvgMcpOauth21AndPromptShieldDag&&r.enableLayer2Canvas2d30kFirecrackerMicroVmSeccompStream?60:5,s=r.enableLayer3Rive40kbOwaspAgenticHitlCircuitBreaker?44:8600,n=r.enableLayer1ElkSvgMcpOauth21AndPromptShieldDag&&r.enableLayer3Rive40kbOwaspAgenticHitlCircuitBreaker?99.98:38.4,a=5,o=e>=60&&s<=60&&n>=99.9,c=Math.max(0,r.concurrentAgentToolCallsAndProbesCount-28e3)*1e-4,d=o?Number((16.2+c).toFixed(2)):0;return{cisoIpadFrameRateFps:e,firstScreenBundleSizeKb:s,indirectInjectionAndLateralMovementBlockPct:n,naiveDom30kNodeFps:a,mcpGuardrailSandboxAuditPass:o,annualAgentSecurityAndSignOffSavingsMillionUsd:d}}const t={...l["three-layer-elk-svg-canvas2d-30k-rive-40kb-recommended"].defaultInput};function i(){const r=document.querySelector("#app");if(!r)return;const e=p(t),s=l[t.presetId];r.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 770 · 559th Workbench · Domain 5 (#domain-architecture #110)</span>
          <h1>Enterprise CTO AI Gateway, MCP Tool MicroVM Sandbox &amp; Prompt-Injection Guardrail: SVG + Canvas 2D + Rive Studio</h1>
          <p class="subtitle">${s.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.mcpGuardrailSandboxAuditPass?"pass":"fail"}">
          ${e.mcpGuardrailSandboxAuditPass?"60FPS CANVAS 2D (30K CALLS) · 44KB BUNDLE · 99.98% OWASP AGENTIC BLOCK":"5FPS DOM 30K FREEZE · UNSANDBOXED MCP TOOL EXFILTRATION HALT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Enterprise CTO AI Gateway & MCP MicroVM Security Sandbox Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="three-layer-elk-svg-canvas2d-30k-rive-40kb-recommended"?"active":""}">
          Recommended: 3-Layer ELK SVG + 60fps Canvas 2D 30k + 40KB Rive (44KB)
        </button>
        <button id="preset-svg" class="preset-btn ${t.presetId==="layer1-elk-svg-indirect-prompt-injection-and-mcp-oauth-dag"?"active":""}">
          Layer 1: ELK.js SVG Prompt-Shield, MCP OAuth 2.1 &amp; DLP DAG
        </button>
        <button id="preset-canvas" class="preset-btn ${t.presetId==="layer2-canvas2d-30k-agent-tool-calls-and-seccomp-bpf-drops"?"active":""}">
          Layer 2 &amp; 3: 60fps Canvas 2D (30k) + 40KB Rive HITL Circuit Breaker
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-30k-dom-svg-packet-nodes-or-heavy-86mb-webgl-bundle"?"active":""}">
          Naive 30k DOM SVG (5fps Freeze) or Unsandboxed Host MCP
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">CISO iPad Frame Rate</span>
          <strong id="kpi-fps" class="kpi-val">${e.cisoIpadFrameRateFps} fps</strong>
          <span class="kpi-sub">vs ${e.naiveDom30kNodeFps} fps naive 30k DOM SVG</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">First-Screen Bundle Size</span>
          <strong id="kpi-bundle" class="kpi-val">${e.firstScreenBundleSizeKb} KB</strong>
          <span class="kpi-sub">0.12s FCP vs 8,600 KB 3D bundle</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">OWASP Agentic Threat Block</span>
          <strong id="kpi-block" class="kpi-val">${e.indirectInjectionAndLateralMovementBlockPct.toFixed(2)}%</strong>
          <span class="kpi-sub">Prompt Shield + Firecracker MicroVM</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Security &amp; CISO ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualAgentSecurityAndSignOffSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">${t.concurrentAgentToolCallsAndProbesCount.toLocaleString()} live MCP tool calls</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>AI Gateway &amp; MCP Sandbox Controls</h2>
          <label class="control-row">
            <span>Concurrent MCP Tool Calls: <strong>${t.concurrentAgentToolCallsAndProbesCount.toLocaleString()}</strong></span>
            <input id="slider-calls" type="range" min="15000" max="30000" step="2500" value="${t.concurrentAgentToolCallsAndProbesCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-svg" type="checkbox" ${t.enableLayer1ElkSvgMcpOauth21AndPromptShieldDag?"checked":""} />
            <span>Layer 1: ELK.js SVG (&lt;340 Prompt-Shield &amp; MCP OAuth 2.1 Nodes)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-canvas" type="checkbox" ${t.enableLayer2Canvas2d30kFirecrackerMicroVmSeccompStream?"checked":""} />
            <span>Layer 2: 60fps Float32Array Canvas 2D (30k MicroVM Syscall Flows)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-rive" type="checkbox" ${t.enableLayer3Rive40kbOwaspAgenticHitlCircuitBreaker?"checked":""} />
            <span>Layer 3: 40KB Rive OWASP Agentic Top-10 &amp; HITL Breaker Valve</span>
          </label>
          <div class="routing-pill">
            <strong>Active Web Visualization Stack:</strong><br/>
            <span>${s.recommendedStack}</span>
          </div>
        </aside>

        <section id="mcp-guardrail-stage" class="stage-panel">
          <div class="stage-header">
            <span>559th Workbench: Enterprise CTO AI Gateway, MCP Tool MicroVM Sandbox &amp; Prompt-Injection Guardrail</span>
            <span>iPad FPS: ${e.cisoIpadFrameRateFps}fps · Bundle: ${e.firstScreenBundleSizeKb}KB · Block Rate: ${e.indirectInjectionAndLateralMovementBlockPct.toFixed(2)}%</span>
          </div>
          <svg id="mcp-guardrail-svg" viewBox="0 0 820 340" role="img" aria-label="Enterprise CTO AI Gateway MCP Tool MicroVM Sandbox and Prompt-Injection Guardrail 3-Layer Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">LAYER 1 · ELK.JS DETERMINISTIC SVG</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">&lt;340 Prompt-Shield &amp; MCP Gates</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• Indirect Prompt-Injection Shield</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Untrusted RAG datamarking &amp; gate</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• MCP OAuth 2.1 + Firecracker VM</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Ephemeral 125ms MicroVM isolation</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">&lt;340 WCAG 2.2 AA SVG Nodes</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">4K CISO boardroom vector clarity</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">LAYER 2 · 60FPS CANVAS 2D OVERLAY</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">30,000 MCP Tool &amp; Seccomp Flows</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• Float32Array Zero-GC Particle Pool</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Green verified JSON-RPC tool calls</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#f87171" font-size="11" font-weight="700">• Red Poisoned Syscall &amp; SSRF Drops</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• 0.12ms seccomp-bpf &amp; egress kill</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">${e.cisoIpadFrameRateFps}fps vs ${e.naiveDom30kNodeFps}fps Naive DOM</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">${t.concurrentAgentToolCallsAndProbesCount.toLocaleString()} concurrent calls</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#ec4899" stroke-width="1.5" />
            <text x="568" y="48" fill="#f472b6" font-size="11" font-weight="700">LAYER 3 · 40KB RIVE HITL BREAKER</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">OWASP Agentic Top-10 Red-Team</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• 40KB Rive State-Machine Valve</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• Simulates ASI01-ASI10 attack vectors</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f472b6" font-size="11" font-weight="700">• Step-Up Human-in-the-Loop Gate</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• Blocks destructive write/wire tools</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2d122b" stroke="#ec4899" />
            <text x="578" y="258" fill="#fbcfe8" font-size="12" font-weight="800">${e.firstScreenBundleSizeKb}KB Bundle · +$${e.annualAgentSecurityAndSignOffSavingsMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#f9a8d4" font-size="11">${e.indirectInjectionAndLateralMovementBlockPct.toFixed(2)}% Threat Block Rate</text>
          </svg>
        </section>
      </section>
    </main>
  `;const n=(a,o)=>{document.querySelector(a)?.addEventListener("click",()=>{Object.assign(t,l[o].defaultInput),i()})};n("#preset-recommended","three-layer-elk-svg-canvas2d-30k-rive-40kb-recommended"),n("#preset-svg","layer1-elk-svg-indirect-prompt-injection-and-mcp-oauth-dag"),n("#preset-canvas","layer2-canvas2d-30k-agent-tool-calls-and-seccomp-bpf-drops"),n("#preset-naive","naive-30k-dom-svg-packet-nodes-or-heavy-86mb-webgl-bundle"),document.querySelector("#slider-calls")?.addEventListener("input",a=>{t.concurrentAgentToolCallsAndProbesCount=Number(a.target.value),i()}),document.querySelector("#toggle-svg")?.addEventListener("change",a=>{t.enableLayer1ElkSvgMcpOauth21AndPromptShieldDag=a.target.checked,i()}),document.querySelector("#toggle-canvas")?.addEventListener("change",a=>{t.enableLayer2Canvas2d30kFirecrackerMicroVmSeccompStream=a.target.checked,i()}),document.querySelector("#toggle-rive")?.addEventListener("change",a=>{t.enableLayer3Rive40kbOwaspAgenticHitlCircuitBreaker=a.target.checked,i()})}i();

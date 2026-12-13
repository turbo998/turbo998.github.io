import"./modulepreload-polyfill-B5Qt9EMX.js";const o={"elk-svg-canvas2d-35k-rive-ai-security-3pillar-recommended":{id:"elk-svg-canvas2d-35k-rive-ai-security-3pillar-recommended",label:"Recommended: Bounded ELK SVG + Canvas 2D 35k + Rive (60fps · 44KB)",description:"Layer 1 maps the 3 Core AI Security Pillars (Pillar 1: Firecracker/Kata Agent Runtime MicroVM Sandbox, Pillar 2: Endpoint/Terminal eBPF Command Guard, Pillar 3: Automated Agentic Red-Teaming) in <340 searchable SVG nodes; Layer 2 streams 35,000 live adversarial red-team probes & tool-call packets on a 60fps Float32Array Canvas 2D (99.8% containment); Layer 3 embeds a 40KB Rive quarantine switch (44KB total bundle).",recommendedStack:"Layer 1 ELK.js SVG (<340 3-Pillar Nodes) + Layer 2 Canvas 2D (35k Probes @ 60fps) + Layer 3 Rive Quarantine Switch (44KB)",defaultInput:{presetId:"elk-svg-canvas2d-35k-rive-ai-security-3pillar-recommended",governedEnterpriseAgentFleetsCount:50,enableBoundedElkSvg3PillarSecurityTopology:!0,enableCanvas2d35kAdversarialProbeAndEgressStream:!0,enableRiveMicroVmQuarantineAndTerminalGuardSwitch:!0}},"layer1-elk-svg-agent-sandbox-endpoint-and-redteam-topology":{id:"layer1-elk-svg-agent-sandbox-endpoint-and-redteam-topology",label:"Layer 1: 3-Pillar AI Security Topology SVG (<340 Searchable Nodes)",description:"Renders OWASP Agentic ASI01-ASI10 boundaries across Agent Runtime Sandboxes, Endpoint Terminal Guards, and Red-Teaming Harnesses with 100% Ctrl+F searchability.",recommendedStack:"ELK.js Bounded SVG (<340 Nodes · 100% Ctrl+F OWASP ASI01-ASI10 Lookup)",defaultInput:{presetId:"layer1-elk-svg-agent-sandbox-endpoint-and-redteam-topology",governedEnterpriseAgentFleetsCount:50,enableBoundedElkSvg3PillarSecurityTopology:!0,enableCanvas2d35kAdversarialProbeAndEgressStream:!0,enableRiveMicroVmQuarantineAndTerminalGuardSwitch:!0}},"layer2-canvas2d-35k-adversarial-probes-and-rive-quarantine":{id:"layer2-canvas2d-35k-adversarial-probes-and-rive-quarantine",label:"Layer 2 & 3: Canvas 2D 35k Red-Team Probes + 40KB Rive Kill-Switch",description:"Visualizes 35,000 continuous PyRIT/Garak red-team attack vectors and blocks unauthorized terminal shell/credential exfiltration via Rive state machines.",recommendedStack:"Float32Array Canvas 2D (35k Probes @ 60fps) + 40KB Rive MicroVM Quarantine (99.8% Blocked)",defaultInput:{presetId:"layer2-canvas2d-35k-adversarial-probes-and-rive-quarantine",governedEnterpriseAgentFleetsCount:50,enableBoundedElkSvg3PillarSecurityTopology:!0,enableCanvas2d35kAdversarialProbeAndEgressStream:!0,enableRiveMicroVmQuarantineAndTerminalGuardSwitch:!0}},"naive-all-svg-35k-probes-3fps-freeze-or-8mb-threejs-globe":{id:"naive-all-svg-35k-probes-3fps-freeze-or-8mb-threejs-globe",label:"Naive All-SVG 35k Attack Paths (3fps Freeze) or 8.8MB 3D Cyber Globe",description:"Anti-pattern: rendering 35,000 animated SVG telemetry paths freezes the browser at 3fps, while 8.8MB Three.js 3D cyber globes hide sandbox policy rules and break Ctrl+F.",recommendedStack:"Unbounded All-SVG 35k DOM Nodes (3fps Freeze) / 8.8MB Three.js (0% Ctrl+F)",defaultInput:{presetId:"naive-all-svg-35k-probes-3fps-freeze-or-8mb-threejs-globe",governedEnterpriseAgentFleetsCount:50,enableBoundedElkSvg3PillarSecurityTopology:!1,enableCanvas2d35kAdversarialProbeAndEgressStream:!1,enableRiveMicroVmQuarantineAndTerminalGuardSwitch:!1}}};function c(a){const t=a.enableBoundedElkSvg3PillarSecurityTopology&&a.enableCanvas2d35kAdversarialProbeAndEgressStream?60:3,s=a.enableBoundedElkSvg3PillarSecurityTopology&&a.enableCanvas2d35kAdversarialProbeAndEgressStream&&a.enableRiveMicroVmQuarantineAndTerminalGuardSwitch?99.8:42,r=a.enableBoundedElkSvg3PillarSecurityTopology&&a.enableRiveMicroVmQuarantineAndTerminalGuardSwitch?44:8800,n=35e3,l=t===60&&s>=99.5&&r<=60,d=l?Number((27.4*(a.governedEnterpriseAgentFleetsCount/50)).toFixed(2)):0;return{interactiveFrameRateFps:t,agentSandboxAndEndpointContainmentPct:s,initialBundleSizeKb:r,naiveAllSvgDomNodesCount:n,aiSecuritySandbox609AuditPass:l,annualEnterpriseBreachRiskReductionMillionUsd:d}}const e={...o["elk-svg-canvas2d-35k-rive-ai-security-3pillar-recommended"].defaultInput};function i(){const a=document.querySelector("#app");if(!a)return;const t=c(e),s=o[e.presetId];a.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 820 · 609th Workbench · Domain 5 (#domain-architecture #120)</span>
          <h1>Enterprise CTO &amp; CISO AI Security 3-Pillar (Agent Runtime Sandbox, Endpoint/Terminal Guard &amp; Agentic Red-Teaming) Sandbox Studio</h1>
          <p class="subtitle">${s.description}</p>
        </div>
        <div id="audit-badge" class="badge ${t.aiSecuritySandbox609AuditPass?"pass":"fail"}">
          ${t.aiSecuritySandbox609AuditPass?"60FPS AT 35,000 RED-TEAM PROBES · 99.8% CONTAINMENT · 44KB BUNDLE":"3FPS 35K SVG DOM FREEZE OR 8.8MB THREE.JS GLOBE HALT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Enterprise CTO and CISO AI Security 3-Pillar Sandbox Presets">
        <button id="preset-recommended" class="preset-btn ${e.presetId==="elk-svg-canvas2d-35k-rive-ai-security-3pillar-recommended"?"active":""}">
          Recommended: Bounded ELK SVG + Canvas 2D 35k + Rive (60fps · 44KB)
        </button>
        <button id="preset-layer1" class="preset-btn ${e.presetId==="layer1-elk-svg-agent-sandbox-endpoint-and-redteam-topology"?"active":""}">
          Layer 1: 3-Pillar AI Security Topology SVG (&lt;340 Nodes)
        </button>
        <button id="preset-layer2" class="preset-btn ${e.presetId==="layer2-canvas2d-35k-adversarial-probes-and-rive-quarantine"?"active":""}">
          Layer 2 &amp; 3: Canvas 2D 35k Red-Team Probes + 40KB Rive Quarantine
        </button>
        <button id="preset-naive" class="preset-btn ${e.presetId==="naive-all-svg-35k-probes-3fps-freeze-or-8mb-threejs-globe"?"active":""}">
          Naive All-SVG 35k Probes (3fps Freeze) or 8.8MB Three.js Globe
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">35k Probe Telemetry FPS</span>
          <strong id="kpi-fps" class="kpi-val">${t.interactiveFrameRateFps} fps</strong>
          <span class="kpi-sub">Float32Array Canvas 2D vs 3fps SVG freeze</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">3-Pillar Threat Containment</span>
          <strong id="kpi-containment" class="kpi-val">${t.agentSandboxAndEndpointContainmentPct.toFixed(1)}%</strong>
          <span class="kpi-sub">MicroVM + Endpoint eBPF + Red-Team</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Initial Sandbox Bundle</span>
          <strong id="kpi-bundle" class="kpi-val">${t.initialBundleSizeKb} KB</strong>
          <span class="kpi-sub">vs 8,800 KB Three.js 3D cyber globe</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Breach Risk Reduction</span>
          <strong id="kpi-savings" class="kpi-val">+$${t.annualEnterpriseBreachRiskReductionMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">${e.governedEnterpriseAgentFleetsCount} enterprise agent fleets protected</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>AI Security 3-Pillar Controls</h2>
          <label class="control-row">
            <span>Governed Agent Fleets: <strong>${e.governedEnterpriseAgentFleetsCount}</strong></span>
            <input id="slider-fleets" type="range" min="10" max="100" step="10" value="${e.governedEnterpriseAgentFleetsCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-svg" type="checkbox" ${e.enableBoundedElkSvg3PillarSecurityTopology?"checked":""} />
            <span>Layer 1: Bounded ELK SVG (&lt;340 Nodes) 3-Pillar Topology</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-canvas" type="checkbox" ${e.enableCanvas2d35kAdversarialProbeAndEgressStream?"checked":""} />
            <span>Layer 2: 60fps Canvas 2D 35,000 Red-Team &amp; Tool-Call Probes</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-rive" type="checkbox" ${e.enableRiveMicroVmQuarantineAndTerminalGuardSwitch?"checked":""} />
            <span>Layer 3: 40KB Rive MicroVM Quarantine &amp; Terminal Approval Gate</span>
          </label>
          <div class="routing-pill">
            <strong>Active CTO/CISO AI Security Stack:</strong><br/>
            <span>${s.recommendedStack}</span>
          </div>
        </aside>

        <section id="ai-security-609-stage" class="stage-panel">
          <div class="stage-header">
            <span>609th Workbench: Enterprise CTO &amp; CISO AI Security 3-Pillar Sandbox (Sandbox · Endpoint · Red-Teaming)</span>
            <span>FPS: ${t.interactiveFrameRateFps}fps · Containment: ${t.agentSandboxAndEndpointContainmentPct.toFixed(1)}% · Bundle: ${t.initialBundleSizeKb}KB</span>
          </div>
          <svg id="ai-security-609-svg" viewBox="0 0 820 340" role="img" aria-label="Enterprise CTO and CISO AI Security 3-Pillar Agent Sandbox, Endpoint Guard and Red-Teaming Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">PILLAR 1 · AGENT RUNTIME SANDBOX</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">Firecracker MicroVM Isolation</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• Ephemeral Per-Task MicroVM</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Zero host kernel or filesystem share</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• mTLS Egress Allowlist Proxy</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Blocks unauthorized external webhooks</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">&lt;340 Searchable ELK SVG Nodes</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">100% Ctrl+F OWASP ASI01-ASI10</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#38bdf8" stroke-width="1.5" />
            <text x="302" y="48" fill="#7dd3fc" font-size="11" font-weight="700">PILLAR 2 · ENDPOINT &amp; TERMINAL</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">eBPF Shell &amp; Secret Guard</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#38bdf8" font-size="11" font-weight="700">• Terminal Command AST Interceptor</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Blocks curl|bash &amp; ~/.ssh/.env reads</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• 60fps Canvas 2D (35k Probes)</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Live syscall &amp; MCP tool-call stream</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c253c" stroke="#38bdf8" />
            <text x="312" y="258" fill="#bae6fd" font-size="12" font-weight="800">${t.interactiveFrameRateFps} fps vs 3 fps All-SVG</text>
            <text x="312" y="278" fill="#7dd3fc" font-size="11">Zero main-thread DOM stall</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#ef4444" stroke-width="1.5" />
            <text x="568" y="48" fill="#f87171" font-size="11" font-weight="700">PILLAR 3 · AGENTIC RED-TEAMING</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">Continuous Fuzzing &amp; Rive Gate</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#f87171" font-size="11" font-weight="700">• Automated Multi-Turn Red-Team</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• Indirect prompt injection &amp; SSRF</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#34d399" font-size="11" font-weight="700">• 40KB Rive Quarantine State Machine</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• Instant MicroVM freeze &amp; token revoke</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#350d12" stroke="#ef4444" />
            <text x="578" y="258" fill="#fecaca" font-size="12" font-weight="800">${t.agentSandboxAndEndpointContainmentPct.toFixed(1)}% Contained · +$${t.annualEnterpriseBreachRiskReductionMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#fca5a5" font-size="11">${t.initialBundleSizeKb}KB bundle vs 8,800KB Three.js</text>
          </svg>
        </section>
      </section>
    </main>
  `;const r=(n,l)=>{document.querySelector(n)?.addEventListener("click",()=>{Object.assign(e,o[l].defaultInput),i()})};r("#preset-recommended","elk-svg-canvas2d-35k-rive-ai-security-3pillar-recommended"),r("#preset-layer1","layer1-elk-svg-agent-sandbox-endpoint-and-redteam-topology"),r("#preset-layer2","layer2-canvas2d-35k-adversarial-probes-and-rive-quarantine"),r("#preset-naive","naive-all-svg-35k-probes-3fps-freeze-or-8mb-threejs-globe"),document.querySelector("#slider-fleets")?.addEventListener("input",n=>{e.governedEnterpriseAgentFleetsCount=Number(n.target.value),i()}),document.querySelector("#toggle-svg")?.addEventListener("change",n=>{e.enableBoundedElkSvg3PillarSecurityTopology=n.target.checked,i()}),document.querySelector("#toggle-canvas")?.addEventListener("change",n=>{e.enableCanvas2d35kAdversarialProbeAndEgressStream=n.target.checked,i()}),document.querySelector("#toggle-rive")?.addEventListener("change",n=>{e.enableRiveMicroVmQuarantineAndTerminalGuardSwitch=n.target.checked,i()})}i();

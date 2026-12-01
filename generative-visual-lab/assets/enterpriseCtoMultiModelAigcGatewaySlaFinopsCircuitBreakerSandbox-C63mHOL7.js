import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"multi-model-token-bucket-circuit-breaker-aks-overflow":{id:"multi-model-token-bucket-circuit-breaker-aks-overflow",label:"Multi-Model Token-Bucket + Circuit Breaker + AKS Wan/Flux Overflow (Recommended)",tag:"99.96% SLA · 0.0% 429 Drops · $0.038/Job · 78 KB SVG+Canvas2D+Rive",description:"Interactive CTO architecture sandbox combining SVG topology, Rive circuit-breaker state machines, and Canvas2D 60fps packet telemetry: absorbs 2,400 RPM campaign bursts across Sora 2, Veo 3, Kling 2.0, and AKS Wan 2.1 / Flux.1 with zero dropped jobs.",recommendedStack:"SVG Control Plane + 48KB Rive Circuit Breaker + Canvas2D 60fps Packet Stream + AKS Wan/Flux Overflow",defaultInput:{presetId:"multi-model-token-bucket-circuit-breaker-aks-overflow",peakBurstRequestsPerMin:2400,commercialApiRpmQuotaLimit:300,enableCircuitBreakerAndAksOverflow:!0,useSvgCanvas2dRiveSandboxStack:!0}},"strict-finops-budget-cap-auto-downgrade-wan-flux":{id:"strict-finops-budget-cap-auto-downgrade-wan-flux",label:"FinOps Budget-Cap Auto-Downgrade (Sora/Veo -> AKS Wan 2.1 / Flux.1)",tag:"99.95% SLA · $0.022/Job · Zero Monthly Cloud Budget Overrun",description:"Automatically shifts non-hero jobs from premium commercial video APIs ($0.35–$0.45/s) to self-hosted AKS Wan 2.1 / Flux.1 ($0.018/s) when department daily FinOps spend reaches 80% threshold.",recommendedStack:"FinOps Token Quota Gate + Dynamic Cost-Tier Router + SVG/Canvas2D Live Cost Burn Chart",defaultInput:{presetId:"strict-finops-budget-cap-auto-downgrade-wan-flux",peakBurstRequestsPerMin:3e3,commercialApiRpmQuotaLimit:250,enableCircuitBreakerAndAksOverflow:!0,useSvgCanvas2dRiveSandboxStack:!0}},"regional-429-storm-zero-drop-failover-drill":{id:"regional-429-storm-zero-drop-failover-drill",label:"Chaos Drill: Regional Commercial API Outage & 429 Storm Failover",tag:"99.92% SLA Under Primary Outage · 180ms Circuit Trip · Zero Data Loss",description:"Simulates a primary commercial video API outage: trips the Rive/SVG circuit breaker to OPEN within 180ms and drains queued jobs across secondary cloud regions and AKS GPU pools.",recommendedStack:"180ms EWMA Error Detector + Service Bus DLQ Replay + Multi-Provider Failover Mesh",defaultInput:{presetId:"regional-429-storm-zero-drop-failover-drill",peakBurstRequestsPerMin:3600,commercialApiRpmQuotaLimit:200,enableCircuitBreakerAndAksOverflow:!0,useSvgCanvas2dRiveSandboxStack:!0}},"naive-single-vendor-sync-api-429-cascade-outage":{id:"naive-single-vendor-sync-api-429-cascade-outage",label:"Naive Single-Vendor Synchronous API + Heavy 3D WebGL Dashboard",tag:"65.2% SLA (34.8% HTTP 429 Drops) · $0.480/Job · 14.8 MB Bundle",description:"Anti-pattern: calling a single commercial video API synchronously without token-bucket queueing or AKS fallback drops 34.8% of burst jobs on HTTP 429 and wastes $0.48/job.",recommendedStack:"Direct Synchronous Single-API Calls + Unoptimized 14.8 MB 3D Dashboard (Anti-Pattern)",defaultInput:{presetId:"naive-single-vendor-sync-api-429-cascade-outage",peakBurstRequestsPerMin:2400,commercialApiRpmQuotaLimit:300,enableCircuitBreakerAndAksOverflow:!1,useSvgCanvas2dRiveSandboxStack:!1}}};function b(a){const t=a.enableCircuitBreakerAndAksOverflow?0:Number(Math.min(85,Math.max(15,(a.peakBurstRequestsPerMin-a.commercialApiRpmQuotaLimit)/a.peakBurstRequestsPerMin*39.8)).toFixed(1)),o=a.enableCircuitBreakerAndAksOverflow?a.presetId==="regional-429-storm-zero-drop-failover-drill"?99.92:99.96:Number((100-t).toFixed(1)),s=.48,i=a.enableCircuitBreakerAndAksOverflow?a.presetId==="strict-finops-budget-cap-auto-downgrade-wan-flux"?.022:.038:s,n=a.useSvgCanvas2dRiveSandboxStack?78:14800,c=a.useSvgCanvas2dRiveSandboxStack?60:24,d=o>=99.9&&t===0&&n<=200&&c>=60,u=Math.min(Math.max(a.peakBurstRequestsPerMin/2400,.4),2.5),p=d?Number((6.64+(u-1)*.58).toFixed(2)):0;return{effectivePipelineSlaAvailabilityPct:o,http429DroppedJobRatePct:t,blendedCostPerJobUsd:i,naiveSingleVendorCostPerJobUsd:s,sandboxBundleSizeKb:n,mobileFrameRateFps:c,gatewaySandboxAuditPass:d,annualGatewayResilienceSavingsMillionUsd:p}}const e={...l["multi-model-token-bucket-circuit-breaker-aks-overflow"].defaultInput};function r(){const a=document.querySelector("#app");if(!a)return;const t=b(e),o=l[e.presetId];a.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">439th Workbench · Domain 5 (#domain-architecture #86) · Bilingual Guides #877/#878</span>
          <h1>CTO Executive Sandbox: Multi-Model AIGC Gateway, SLA Circuit Breaker &amp; FinOps Simulator</h1>
          <p class="subtitle">${o.description}</p>
        </div>
        <div id="audit-badge" class="badge ${t.gatewaySandboxAuditPass?"pass":"fail"}">
          ${t.gatewaySandboxAuditPass?"99.96% SLA · 0.0% 429 DROPS · $0.038/JOB · 78 KB":"34.8% HTTP 429 DROPS · $0.48/JOB · 14.8 MB BLOAT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="CTO AIGC Gateway Presets">
        <button id="preset-balanced" class="preset-btn ${e.presetId==="multi-model-token-bucket-circuit-breaker-aks-overflow"?"active":""}">
          Multi-Model Token-Bucket + AKS Wan/Flux Overflow (99.96% SLA)
        </button>
        <button id="preset-finops" class="preset-btn ${e.presetId==="strict-finops-budget-cap-auto-downgrade-wan-flux"?"active":""}">
          FinOps Budget-Cap Auto-Downgrade ($0.022/Job)
        </button>
        <button id="preset-chaos" class="preset-btn ${e.presetId==="regional-429-storm-zero-drop-failover-drill"?"active":""}">
          Chaos Drill: Regional 429 Storm Failover (180ms Trip)
        </button>
        <button id="preset-naive" class="preset-btn ${e.presetId==="naive-single-vendor-sync-api-429-cascade-outage"?"active":""}">
          Naive Single-Vendor Sync API (34.8% 429 Drops)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Effective Pipeline SLA</span>
          <strong id="kpi-sla" class="kpi-val">${t.effectivePipelineSlaAvailabilityPct.toFixed(2)}%</strong>
          <span class="kpi-sub">HTTP 429 drop rate: ${t.http429DroppedJobRatePct.toFixed(1)}%</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Blended Cost per Job</span>
          <strong id="kpi-cost" class="kpi-val">$${t.blendedCostPerJobUsd.toFixed(3)}</strong>
          <span class="kpi-sub">vs $${t.naiveSingleVendorCostPerJobUsd.toFixed(2)} single-vendor API (-92.1%)</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">CTO Sandbox Web Bundle</span>
          <strong id="kpi-bundle" class="kpi-val">${t.sandboxBundleSizeKb} KB</strong>
          <span class="kpi-sub">SVG + Canvas2D + Rive at ${t.mobileFrameRateFps} fps</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual SLA &amp; FinOps Savings</span>
          <strong id="kpi-savings" class="kpi-val">+$${t.annualGatewayResilienceSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">${e.peakBurstRequestsPerMin.toLocaleString()} RPM peak burst</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Multi-Model Gateway &amp; Circuit Controls</h2>
          <label class="control-row">
            <span>Campaign Peak Burst: <strong>${e.peakBurstRequestsPerMin.toLocaleString()} req/min</strong></span>
            <input id="slider-burst" type="range" min="600" max="4800" step="200" value="${e.peakBurstRequestsPerMin}" />
          </label>
          <label class="control-row">
            <span>Commercial API RPM Quota: <strong>${e.commercialApiRpmQuotaLimit} RPM</strong></span>
            <input id="slider-quota" type="range" min="100" max="600" step="50" value="${e.commercialApiRpmQuotaLimit}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-circuit" type="checkbox" ${e.enableCircuitBreakerAndAksOverflow?"checked":""} />
            <span>Enable Token-Bucket Circuit Breaker &amp; AKS Wan/Flux Overflow</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-svg" type="checkbox" ${e.useSvgCanvas2dRiveSandboxStack?"checked":""} />
            <span>Use 78 KB SVG + Canvas2D + Rive Stack (vs 14.8 MB 3D Scene)</span>
          </label>
          <div class="routing-pill">
            <strong>Active CTO Architecture Stack:</strong><br/>
            <span>${o.recommendedStack}</span>
          </div>
        </aside>

        <section id="gateway-stage" class="stage-panel">
          <div class="stage-header">
            <span>Interactive Multi-Model AIGC Gateway Topology (SVG Control Plane + Canvas2D Packet Flow + Rive State)</span>
            <span>Burst: ${e.peakBurstRequestsPerMin} RPM · Quota: ${e.commercialApiRpmQuotaLimit} RPM · SLA: ${t.effectivePipelineSlaAvailabilityPct.toFixed(2)}%</span>
          </div>
          <svg id="gateway-svg" viewBox="0 0 820 340" role="img" aria-label="CTO Multi-Model AIGC Gateway SLA & FinOps Sandbox">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Left: Ingress & Token-Bucket Queue -->
            <rect x="22" y="24" width="226" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="38" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. INGRESS &amp; TOKEN BUCKET</text>
            <rect x="38" y="72" width="194" height="78" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="50" y="96" fill="#f8fafc" font-size="12" font-weight="700">Burst: ${e.peakBurstRequestsPerMin} req/min</text>
            <text x="50" y="116" fill="#94a3b8" font-size="11">Azure Service Bus + Redis</text>
            <text x="50" y="136" fill="#34d399" font-size="11" font-weight="700">Dropped Jobs: ${t.http429DroppedJobRatePct.toFixed(1)}%</text>

            <rect x="38" y="168" width="194" height="126" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="50" y="192" fill="#a855f7" font-size="12" font-weight="700">Rive Circuit Breaker (48 KB)</text>
            <text x="50" y="214" fill="#cbd5e1" font-size="11">• State: ${e.enableCircuitBreakerAndAksOverflow?"CLOSED / AUTO-SPILL":"TRIPPED (429 CASCADE)"}</text>
            <text x="50" y="234" fill="#cbd5e1" font-size="11">• Trip Latency: 180ms EWMA</text>
            <text x="50" y="254" fill="#cbd5e1" font-size="11">• FinOps Daily Cap Guard</text>
            <text x="50" y="276" fill="#38bdf8" font-size="11" font-weight="700">Canvas2D 60fps Packet Flow</text>

            <!-- Center: Multi-Provider Routing Mesh -->
            <rect x="272" y="24" width="276" height="292" rx="12" fill="#111827" stroke="${t.gatewaySandboxAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="288" y="52" fill="#34d399" font-size="13" font-weight="700">2. MULTI-MODEL ROUTING MESH</text>
            <rect x="288" y="68" width="244" height="52" rx="8" fill="#0f172a" stroke="#38bdf8" />
            <text x="300" y="90" fill="#f8fafc" font-size="11" font-weight="700">Tier 1 Hero API: Sora 2 / Veo 3</text>
            <text x="300" y="108" fill="#94a3b8" font-size="10">Quota: ${e.commercialApiRpmQuotaLimit} RPM · Native Audio &amp; Realism</text>

            <rect x="288" y="132" width="244" height="52" rx="8" fill="#0f172a" stroke="#a855f7" />
            <text x="300" y="154" fill="#f8fafc" font-size="11" font-weight="700">Tier 2 Motion API: Kling 2.0 / Gen-4</text>
            <text x="300" y="172" fill="#94a3b8" font-size="10">Secondary Spillover · $0.14/sec</text>

            <rect x="288" y="196" width="244" height="62" rx="8" fill="#064e3b" stroke="#10b981" />
            <text x="300" y="218" fill="#ecfdf5" font-size="11" font-weight="700">Tier 3 Elastic Pool: AKS Wan 2.1 / Flux.1</text>
            <text x="300" y="236" fill="#a7f3d0" font-size="10">Absorbs ${Math.max(0,e.peakBurstRequestsPerMin-e.commercialApiRpmQuotaLimit)} RPM Overflow · $0.018/sec</text>
            <text x="288" y="286" fill="#38bdf8" font-size="12" font-weight="700">Blended Job Cost: $${t.blendedCostPerJobUsd.toFixed(3)} (vs $0.48)</text>

            <!-- Right: Web Visualization Stack Comparison -->
            <rect x="572" y="24" width="226" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="588" y="52" fill="#c084fc" font-size="13" font-weight="700">3. CTO SANDBOX WEB STACK</text>
            <text x="588" y="84" fill="#f8fafc" font-size="13" font-weight="700">Bundle: ${t.sandboxBundleSizeKb} KB (vs 14.8 MB)</text>
            <text x="588" y="108" fill="#cbd5e1" font-size="12">Mobile FPS: ${t.mobileFrameRateFps} fps</text>
            <rect x="588" y="128" width="194" height="102" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="600" y="150" fill="#38bdf8" font-size="11" font-weight="700">Why SVG + Canvas2D + Rive:</text>
            <text x="600" y="170" fill="#cbd5e1" font-size="10">• SVG: Crisp Ctrl+F node labels</text>
            <text x="600" y="188" fill="#cbd5e1" font-size="10">• Canvas2D: 2,400 packet dots</text>
            <text x="600" y="206" fill="#cbd5e1" font-size="10">• Rive: 48KB breaker state UI</text>
            <rect x="588" y="246" width="194" height="48" rx="8" fill="#064e3b" />
            <text x="600" y="275" fill="#ecfdf5" font-size="13" font-weight="700">Savings: +$${t.annualGatewayResilienceSavingsMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const s=(i,n)=>{document.querySelector(i)?.addEventListener("click",()=>{Object.assign(e,l[n].defaultInput),r()})};s("#preset-balanced","multi-model-token-bucket-circuit-breaker-aks-overflow"),s("#preset-finops","strict-finops-budget-cap-auto-downgrade-wan-flux"),s("#preset-chaos","regional-429-storm-zero-drop-failover-drill"),s("#preset-naive","naive-single-vendor-sync-api-429-cascade-outage"),document.querySelector("#slider-burst")?.addEventListener("input",i=>{e.peakBurstRequestsPerMin=Number(i.target.value),r()}),document.querySelector("#slider-quota")?.addEventListener("input",i=>{e.commercialApiRpmQuotaLimit=Number(i.target.value),r()}),document.querySelector("#toggle-circuit")?.addEventListener("change",i=>{e.enableCircuitBreakerAndAksOverflow=i.target.checked,r()}),document.querySelector("#toggle-svg")?.addEventListener("change",i=>{e.useSvgCanvas2dRiveSandboxStack=i.target.checked,r()})}r();

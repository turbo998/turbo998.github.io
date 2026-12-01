import"./modulepreload-polyfill-B5Qt9EMX.js";const r={"milestone-455-otel-vlm-eval-harness-canary-auto-rollback":{id:"milestone-455-otel-vlm-eval-harness-canary-auto-rollback",label:"🏆 455th Milestone: Golden-100 CI/CD Gate + OpenTelemetry VLM Spans + 2.4s Canary Rollback (Recommended)",tag:"99.9% Drift Catch · 0.0% Escaped Defects · 2.4s Rollback · +$9.80M/Yr",description:"Historic 455th Workbench & 910th Bilingual Guide Milestone (89×5 Symmetric Grand Slam!): unifies CI/CD Golden-100 7-Card benchmark gating, OpenTelemetry gen_ai.visual.* quality spans, and 2.4-second automated canary rollback.",recommendedStack:"Stage 1 CI/CD Golden-100 7-Card Eval Gate + Stage 2 OpenTelemetry VLM Quality Spans (ArcFace/Pantone/OCR/VBench) + Stage 3 2.4s Canary Auto-Rollback",defaultInput:{presetId:"milestone-455-otel-vlm-eval-harness-canary-auto-rollback",monthlyEvaluatedSpansK:350,enableGolden100CiCdRegressionGate:!0,enableOtelRealtimeVlmQualitySpans:!0,enableAutomatedCanaryRollbackRouter:!0}},"golden-100-ci-cd-model-lora-upgrade-regression-gate":{id:"golden-100-ci-cd-model-lora-upgrade-regression-gate",label:"CI/CD Pre-Deploy Gate: Golden-100 Prompt Suite & 7-Card Visual Diff",tag:"Blocks Broken Model/LoRA/Quantization Upgrades Before Production",description:"Runs 100 sealed enterprise golden prompts on every model weight quantization (FP16 -> FP8/INT4), LoRA update, or ComfyUI node bump, blocking deployment if any metric drops >0.5%.",recommendedStack:"100 Sealed Golden Prompts + Deterministic Seed Lock + Automated 7-Card HTML/JSON Regression Diff",defaultInput:{presetId:"golden-100-ci-cd-model-lora-upgrade-regression-gate",monthlyEvaluatedSpansK:250,enableGolden100CiCdRegressionGate:!0,enableOtelRealtimeVlmQualitySpans:!0,enableAutomatedCanaryRollbackRouter:!0}},"realtime-production-sampling-arcface-pantone-ocr-otel":{id:"realtime-production-sampling-arcface-pantone-ocr-otel",label:"Live Production Telemetry: OpenTelemetry gen_ai.visual.* + Azure Monitor / Grafana",tag:"$0.0012/Asset Eval Cost · 100% Traceability From Prompt to CDN",description:"Emits structured OpenTelemetry spans for every production job recording model version, seed, GPU node, Pantone ΔE, ArcFace similarity, OCR accuracy, and unit cost.",recommendedStack:"OpenTelemetry Collector + Azure Monitor / Kusto (KQL) + Async VLM Quality Scorer ($0.0012/asset)",defaultInput:{presetId:"realtime-production-sampling-arcface-pantone-ocr-otel",monthlyEvaluatedSpansK:500,enableGolden100CiCdRegressionGate:!0,enableOtelRealtimeVlmQualitySpans:!0,enableAutomatedCanaryRollbackRouter:!0}},"naive-unmonitored-model-upgrade-silent-quality-drift":{id:"naive-unmonitored-model-upgrade-silent-quality-drift",label:"Naive Unmonitored Model/API Updates (Silent Quality Drift & Campaign Recall)",tag:"18.6% Escaped Defective Assets · 72-Hour Manual Incident Detection",description:"Anti-pattern: upgrading foundation model endpoints or quantizing weights without automated VLM telemetry allows silent logo/character/color regressions to pollute 18.6% of published assets.",recommendedStack:"HTTP 200 Status Check Only Without VLM Semantic Telemetry or Canary Gate (Anti-Pattern)",defaultInput:{presetId:"naive-unmonitored-model-upgrade-silent-quality-drift",monthlyEvaluatedSpansK:350,enableGolden100CiCdRegressionGate:!1,enableOtelRealtimeVlmQualitySpans:!1,enableAutomatedCanaryRollbackRouter:!1}}};function u(a){const e=a.enableGolden100CiCdRegressionGate&&a.enableOtelRealtimeVlmQualitySpans?99.9:a.enableGolden100CiCdRegressionGate||a.enableOtelRealtimeVlmQualitySpans?84:12.5,o=a.enableAutomatedCanaryRollbackRouter?2.4:259200,n=a.enableGolden100CiCdRegressionGate&&a.enableOtelRealtimeVlmQualitySpans&&a.enableAutomatedCanaryRollbackRouter?0:18.6,l=a.enableOtelRealtimeVlmQualitySpans?.0012:0,s=e>=99.5&&n===0&&o<=5,c=Math.min(Math.max(a.monthlyEvaluatedSpansK/350,.4),2.5),d=s?Number((9.8+(c-1)*.82).toFixed(2)):0;return{totalWorkbenches:455,totalBilingualGuides:910,productionQualityDriftDetectionRatePct:e,canaryRollbackLatencySeconds:o,escapedDefectiveAssetRatePct:n,evalHarnessOverheadPerAssetUsd:l,otelEvalAuditPass:s,annualObservabilityQualitySavingsMillionUsd:d}}const t={...r["milestone-455-otel-vlm-eval-harness-canary-auto-rollback"].defaultInput};function i(){const a=document.querySelector("#app");if(!a)return;const e=u(t),o=r[t.presetId];a.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">🏆 Historic 455th Workbench &amp; 910th Guide Milestone · 89×5 Grand Slam · Domain 1 (#domain-infra #89)</span>
          <h1>Enterprise AIGC Production Observability, Automated VLM Eval Harness &amp; OpenTelemetry Drift Router (455 Workbenches)</h1>
          <p class="subtitle">${o.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.otelEvalAuditPass?"pass":"fail"}">
          ${e.otelEvalAuditPass?"🏆 455 WORKBENCHES · 910 GUIDES · 99.9% DRIFT CATCH · 2.4s ROLLBACK":"18.6% ESCAPED DEFECTS · 72-HR SILENT QUALITY DRIFT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="455th Milestone Observability & Eval Presets">
        <button id="preset-milestone" class="preset-btn ${t.presetId==="milestone-455-otel-vlm-eval-harness-canary-auto-rollback"?"active":""}">
          🏆 455th Milestone: Golden-100 CI/CD + OTel VLM Spans + 2.4s Rollback
        </button>
        <button id="preset-golden" class="preset-btn ${t.presetId==="golden-100-ci-cd-model-lora-upgrade-regression-gate"?"active":""}">
          CI/CD Pre-Deploy Gate: Golden-100 Suite &amp; 7-Card Diff
        </button>
        <button id="preset-otel" class="preset-btn ${t.presetId==="realtime-production-sampling-arcface-pantone-ocr-otel"?"active":""}">
          Live Production Telemetry: OpenTelemetry gen_ai.visual.* ($0.0012)
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-unmonitored-model-upgrade-silent-quality-drift"?"active":""}">
          Naive HTTP-200 Only Monitoring (18.6% Escaped Visual Defects)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Quality Drift Detection Rate</span>
          <strong id="kpi-catch" class="kpi-val">${e.productionQualityDriftDetectionRatePct.toFixed(1)}%</strong>
          <span class="kpi-sub">Escaped defective assets: ${e.escapedDefectiveAssetRatePct.toFixed(1)}%</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Canary Auto-Rollback Latency</span>
          <strong id="kpi-rollback" class="kpi-val">${e.canaryRollbackLatencySeconds<=10?`${e.canaryRollbackLatencySeconds.toFixed(1)} s`:"72 hrs"}</strong>
          <span class="kpi-sub">Auto-reroutes on VLM score drop</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">OTel + VLM Eval Overhead</span>
          <strong id="kpi-cost" class="kpi-val">$${e.evalHarnessOverheadPerAssetUsd.toFixed(4)} / job</strong>
          <span class="kpi-sub">Full prompt-to-CDN span lineage</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">455th Milestone Annual ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualObservabilityQualitySavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">${e.totalWorkbenches} Workbenches · ${e.totalBilingualGuides} Guides</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Observability &amp; Eval Harness Controls</h2>
          <label class="control-row">
            <span>Monthly Evaluated OTel Spans: <strong>${t.monthlyEvaluatedSpansK}k jobs/mo</strong></span>
            <input id="slider-spans" type="range" min="100" max="800" step="50" value="${t.monthlyEvaluatedSpansK}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-golden" type="checkbox" ${t.enableGolden100CiCdRegressionGate?"checked":""} />
            <span>Stage 1: CI/CD Golden-100 Prompt Suite &amp; 7-Card Regression Gate</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-otel" type="checkbox" ${t.enableOtelRealtimeVlmQualitySpans?"checked":""} />
            <span>Stage 2: Emit OpenTelemetry gen_ai.visual.* VLM Quality Spans</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-canary" type="checkbox" ${t.enableAutomatedCanaryRollbackRouter?"checked":""} />
            <span>Stage 3: Enable 2.4s Automated Canary Rollback &amp; Model Failover</span>
          </label>
          <div class="routing-pill">
            <strong>Active Observability Architecture:</strong><br/>
            <span>${o.recommendedStack}</span>
          </div>
        </aside>

        <section id="otel-stage" class="stage-panel">
          <div class="stage-header">
            <span>🏆 455th Workbench &amp; 910th Guide Master Observability Pipeline (CI/CD Golden-100 -> OTel VLM Spans -> 2.4s Canary Rollback)</span>
            <span>Drift Catch: ${e.productionQualityDriftDetectionRatePct.toFixed(1)}% · Rollback: ${e.canaryRollbackLatencySeconds<=10?`${e.canaryRollbackLatencySeconds.toFixed(1)}s`:"72h"}</span>
          </div>
          <svg id="otel-svg" viewBox="0 0 820 340" role="img" aria-label="455th Milestone Enterprise AIGC Production Observability & Eval Harness">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Stage 1: CI/CD Golden-100 7-Card Benchmark Gate -->
            <rect x="20" y="24" width="246" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="36" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. CI/CD GOLDEN-100 EVAL GATE</text>
            <rect x="36" y="70" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="94" fill="#f8fafc" font-size="11" font-weight="700">Pre-Deploy Model/LoRA Gate:</text>
            <text x="48" y="114" fill="#cbd5e1" font-size="10">• Runs 100 sealed enterprise prompts</text>
            <text x="48" y="132" fill="#cbd5e1" font-size="10">  on FP8 quantization / node updates</text>
            <text x="48" y="152" fill="#34d399" font-size="10" font-weight="700">Blocks Deploy if Score Drops &gt;0.5%</text>

            <rect x="36" y="190" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="214" fill="#a855f7" font-size="11" font-weight="700">Automated 7-Card Visual Diff:</text>
            <text x="48" y="234" fill="#cbd5e1" font-size="10">• Generates side-by-side 4:5 cards</text>
            <text x="48" y="252" fill="#cbd5e1" font-size="10">• Seals summary.json provenance</text>
            <text x="48" y="272" fill="#38bdf8" font-size="10" font-weight="700">Zero Unverified Weight Promotions</text>

            <!-- Stage 2: OpenTelemetry gen_ai.visual.* Semantic Spans -->
            <rect x="286" y="24" width="246" height="292" rx="12" fill="#111827" stroke="${e.otelEvalAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="302" y="52" fill="#34d399" font-size="13" font-weight="700">2. OPENTELEMETRY VLM SPANS</text>
            <rect x="302" y="70" width="214" height="130" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="314" y="94" fill="#f8fafc" font-size="11" font-weight="700">gen_ai.visual.* Span Attributes:</text>
            <text x="314" y="116" fill="#cbd5e1" font-size="10">• pantone_delta_e: 0.72 (≤ 1.2)</text>
            <text x="314" y="134" fill="#cbd5e1" font-size="10">• arcface_cosine_sim: 0.91 (≥ 0.86)</text>
            <text x="314" y="152" fill="#cbd5e1" font-size="10">• vbench_motion_smoothness: 98.4%</text>
            <text x="314" y="170" fill="#cbd5e1" font-size="10">• z6_sku_ssim: 1.000 · ocr_truth: 100%</text>
            <text x="314" y="190" fill="#34d399" font-size="11" font-weight="700">Drift Catch: ${e.productionQualityDriftDetectionRatePct.toFixed(1)}% ($0.0012/job)</text>

            <rect x="302" y="214" width="214" height="82" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="314" y="238" fill="#38bdf8" font-size="11" font-weight="700">Why HTTP 200 Is Not Enough:</text>
            <text x="314" y="258" fill="#cbd5e1" font-size="10">A broken CFG scale or wrong LoRA returns</text>
            <text x="314" y="276" fill="#cbd5e1" font-size="10">HTTP 200 while outputting melted images</text>

            <!-- Stage 3: 2.4s Automated Canary Rollback & KQL Alerting -->
            <rect x="552" y="24" width="248" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="568" y="52" fill="#c084fc" font-size="13" font-weight="700">3. 2.4S CANARY AUTO-ROLLBACK</text>
            <rect x="568" y="70" width="216" height="156" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="580" y="94" fill="#f8fafc" font-size="11" font-weight="700">Closed-Loop Self-Healing:</text>
            <text x="580" y="116" fill="#cbd5e1" font-size="10">1. Routes 5% traffic to new model</text>
            <text x="580" y="132" fill="#cbd5e1" font-size="10">   revision (Canary Ring)</text>
            <text x="580" y="152" fill="#cbd5e1" font-size="10">2. Kusto/Prometheus EWMA detects</text>
            <text x="580" y="168" fill="#cbd5e1" font-size="10">   VLM quality drop in 2.4 seconds</text>
            <text x="580" y="192" fill="#38bdf8" font-size="10" font-weight="700">3. Drains 100% traffic back to pinned</text>
            <text x="580" y="208" fill="#34d399" font-size="10" font-weight="700">   SHA-256 Last-Known-Good weights</text>

            <rect x="568" y="242" width="216" height="54" rx="8" fill="#064e3b" />
            <text x="580" y="264" fill="#ecfdf5" font-size="11" font-weight="700">🏆 455 Workbenches · 910 Guides</text>
            <text x="580" y="284" fill="#a7f3d0" font-size="12" font-weight="700">Savings: +$${e.annualObservabilityQualitySavingsMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const n=(l,s)=>{document.querySelector(l)?.addEventListener("click",()=>{Object.assign(t,r[s].defaultInput),i()})};n("#preset-milestone","milestone-455-otel-vlm-eval-harness-canary-auto-rollback"),n("#preset-golden","golden-100-ci-cd-model-lora-upgrade-regression-gate"),n("#preset-otel","realtime-production-sampling-arcface-pantone-ocr-otel"),n("#preset-naive","naive-unmonitored-model-upgrade-silent-quality-drift"),document.querySelector("#slider-spans")?.addEventListener("input",l=>{t.monthlyEvaluatedSpansK=Number(l.target.value),i()}),document.querySelector("#toggle-golden")?.addEventListener("change",l=>{t.enableGolden100CiCdRegressionGate=l.target.checked,i()}),document.querySelector("#toggle-otel")?.addEventListener("change",l=>{t.enableOtelRealtimeVlmQualitySpans=l.target.checked,i()}),document.querySelector("#toggle-canary")?.addEventListener("change",l=>{t.enableAutomatedCanaryRollbackRouter=l.target.checked,i()})}i();

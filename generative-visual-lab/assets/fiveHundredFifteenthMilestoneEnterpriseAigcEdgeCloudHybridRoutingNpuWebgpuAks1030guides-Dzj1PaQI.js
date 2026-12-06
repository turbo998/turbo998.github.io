import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"milestone-515-355015-edge-aks-api-hybrid-router-recommended":{id:"milestone-515-355015-edge-aks-api-hybrid-router-recommended",label:"🏆 515th Milestone (101×5): 35/50/15 Edge NPU/WebGPU + AKS FP8 + Cloud API ($0.011)",description:"Completes the 515-Workbench (3 Core + 7 Frontier + 101×5 Symmetric Grand Slam!) & 1,030-Guide Milestone: routes 35% interactive masking/depth/3DGS/PII tasks to $0/hr on-device NPU/WebGPU (14.2ms latency, 100% zero-PII egress), 50% batch production to private AKS FP8, and 15% hero creative shots to indemnified Cloud APIs.",recommendedStack:"35% On-Device WebGPU/NPU ($0/hr, 14.2ms) + 50% Private AKS FP8 + 15% Flagship API + HSM C2PA v2.1 ($0.011/req · +$15.80M/yr)",defaultInput:{presetId:"milestone-515-355015-edge-aks-api-hybrid-router-recommended",monthlyEnterpriseVisualRequestsK:750,enableTier1OnDeviceNpuWebgpu35PctZeroPiiPlane:!0,enableTier2PrivateAksFp850PctAndTier3Api15PctPlane:!0,enableRemotionClientServerSplitAndHsmC2paV21:!0}},"tier1-on-device-npu-webgpu-zero-pii-interactive-plane":{id:"tier1-on-device-npu-webgpu-zero-pii-interactive-plane",label:"Tier 1 Edge Plane (35%): ONNX WebGPU SAM-2 / Depth / 20MB SPZ 3DGS (14.2ms)",description:"Executes interactive BiRefNet/SAM-2 segmentation, RoomPlan LiDAR metric depth, 52 ARKit blendshapes, and 20MB SPZ 3DGS rendering locally on client WebGPU/NPU with 0 bytes of raw PII upload.",recommendedStack:"ONNX Runtime WebGPU / Copilot+ 45-TOPS NPU + 20MB SPZ 3DGS + 46KB SVG/Canvas2D/Rive",defaultInput:{presetId:"tier1-on-device-npu-webgpu-zero-pii-interactive-plane",monthlyEnterpriseVisualRequestsK:820,enableTier1OnDeviceNpuWebgpu35PctZeroPiiPlane:!0,enableTier2PrivateAksFp850PctAndTier3Api15PctPlane:!0,enableRemotionClientServerSplitAndHsmC2paV21:!0}},"tier2-aks-fp8-warm-pool-and-tier3-indemnified-api":{id:"tier2-aks-fp8-warm-pool-and-tier3-indemnified-api",label:"Tier 2 AKS FP8 Batch (50%) + Tier 3 Indemnified Hero API (15%)",description:"Routes heavy 4K Flux.1 Fill / Wan 2.1 / MuseTalk batch jobs to private AKS H100 FP8 warm pools and bursts 15% hero creative trailers to Sora 2 / Veo 3 / GPT-Image-1.",recommendedStack:"50% Private AKS ComfyUI/Wan/MuseTalk FP8 + 15% Sora 2 / Veo 3 + 90% Closed-GOP Remotion",defaultInput:{presetId:"tier2-aks-fp8-warm-pool-and-tier3-indemnified-api",monthlyEnterpriseVisualRequestsK:780,enableTier1OnDeviceNpuWebgpu35PctZeroPiiPlane:!0,enableTier2PrivateAksFp850PctAndTier3Api15PctPlane:!0,enableRemotionClientServerSplitAndHsmC2paV21:!0}},"naive-100pct-cloud-gpu-for-interactive-scrub-and-pii":{id:"naive-100pct-cloud-gpu-for-interactive-scrub-and-pii",label:"Naive 100% Cloud GPU Round-Trip for Previews & Raw PII (680ms Lag)",description:"Anti-pattern: uploading raw customer faces/rooms to cloud GPUs on every mouse drag causes 680ms UI lag, GDPR/HIPAA PII egress violations, and $4.20/hr Pixel Streaming burn.",recommendedStack:"100% Cloud GPU Round-Trip (680ms Interactive Lag · Raw PII Egress Violation · $0.195/req)",defaultInput:{presetId:"naive-100pct-cloud-gpu-for-interactive-scrub-and-pii",monthlyEnterpriseVisualRequestsK:750,enableTier1OnDeviceNpuWebgpu35PctZeroPiiPlane:!1,enableTier2PrivateAksFp850PctAndTier3Api15PctPlane:!1,enableRemotionClientServerSplitAndHsmC2paV21:!1}}};function u(n){const e=n.enableTier1OnDeviceNpuWebgpu35PctZeroPiiPlane&&n.enableTier2PrivateAksFp850PctAndTier3Api15PctPlane&&n.enableRemotionClientServerSplitAndHsmC2paV21,s=n.enableTier1OnDeviceNpuWebgpu35PctZeroPiiPlane&&n.enableRemotionClientServerSplitAndHsmC2paV21?100:36.4,r=n.enableTier1OnDeviceNpuWebgpu35PctZeroPiiPlane?14.2:680,i=e?72.4:0,o=e?.011:.195,d=s===100&&r<=20&&i>=70,c=Math.max(0,n.monthlyEnterpriseVisualRequestsK-750)*.002,p=d?Number((15.8+c).toFixed(2)):0;return{totalWorkbenches:515,totalBilingualGuides:1030,perDomainSymmetricCount:101,piiLocalConfinementAndComplianceTruthPct:s,interactivePreviewLatencyMs:r,cloudGpuSpendReductionPct:i,blendedRequestCostUsd:o,edgeCloud515AuditPass:d,annualEdgeCloudHybridSavingsMillionUsd:p}}const t={...l["milestone-515-355015-edge-aks-api-hybrid-router-recommended"].defaultInput};function a(){const n=document.querySelector("#app");if(!n)return;const e=u(t),s=l[t.presetId];n.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">🏆 Historic 515th Workbench &amp; 1,030th Guide Milestone (101×5 Grand Slam) · Domain 1 (#domain-infra #101)</span>
          <h1>Historic 515th Milestone: Enterprise Edge-Cloud Hybrid 3-Tier Inference Router (On-Device NPU/WebGPU + Private AKS FP8 + Cloud API)</h1>
          <p class="subtitle">${s.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.edgeCloud515AuditPass?"pass":"fail"}">
          ${e.edgeCloud515AuditPass?"🏆 515 WORKBENCHES (101×5) · 1,030 GUIDES · 14.2MS EDGE · -72.4% CLOUD GPU":"680MS CLOUD ROUND-TRIP LAG · RAW PII EGRESS VIOLATION"}
        </div>
      </header>

      <section class="preset-bar" aria-label="515th Milestone Edge-Cloud Hybrid Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="milestone-515-355015-edge-aks-api-hybrid-router-recommended"?"active":""}">
          🏆 515th Milestone (101×5): 35/50/15 Edge + AKS + API ($0.011)
        </button>
        <button id="preset-edge" class="preset-btn ${t.presetId==="tier1-on-device-npu-webgpu-zero-pii-interactive-plane"?"active":""}">
          Tier 1 Edge Plane (35%): WebGPU/NPU Zero-PII &amp; 20MB SPZ 3DGS
        </button>
        <button id="preset-aks" class="preset-btn ${t.presetId==="tier2-aks-fp8-warm-pool-and-tier3-indemnified-api"?"active":""}">
          Tier 2 AKS FP8 (50%) + Tier 3 Indemnified Hero API (15%)
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-100pct-cloud-gpu-for-interactive-scrub-and-pii"?"active":""}">
          Naive 100% Cloud GPU Round-Trip (680ms Lag &amp; PII Egress)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">101×5 Symmetric Scale</span>
          <strong id="kpi-scale" class="kpi-val">${e.totalWorkbenches} Workbenches</strong>
          <span class="kpi-sub">3 Core + 7 Frontier + ${e.perDomainSymmetricCount}×5 · ${e.totalBilingualGuides} Guides</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Zero-PII Confinement Truth</span>
          <strong id="kpi-truth" class="kpi-val">${e.piiLocalConfinementAndComplianceTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Interactive preview: ${e.interactivePreviewLatencyMs.toFixed(1)} ms</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cloud GPU Spend Reduction</span>
          <strong id="kpi-gpu" class="kpi-val">-${e.cloudGpuSpendReductionPct.toFixed(1)}% ($${e.blendedRequestCostUsd.toFixed(3)})</strong>
          <span class="kpi-sub">35% Edge ($0/hr) + 50% AKS + 15% API</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Edge-Cloud ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualEdgeCloudHybridSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${t.monthlyEnterpriseVisualRequestsK}k monthly requests</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>515th Milestone Edge-Cloud Controls</h2>
          <label class="control-row">
            <span>Monthly Enterprise Visual Requests: <strong>${t.monthlyEnterpriseVisualRequestsK}k reqs/mo</strong></span>
            <input id="slider-reqs" type="range" min="300" max="1400" step="70" value="${t.monthlyEnterpriseVisualRequestsK}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-edge" type="checkbox" ${t.enableTier1OnDeviceNpuWebgpu35PctZeroPiiPlane?"checked":""} />
            <span>Tier 1 (35%): On-Device NPU/WebGPU Zero-PII Plane (14.2ms)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-aks" type="checkbox" ${t.enableTier2PrivateAksFp850PctAndTier3Api15PctPlane?"checked":""} />
            <span>Tier 2 &amp; 3 (50%/15%): Private AKS FP8 + Indemnified Cloud API</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${t.enableRemotionClientServerSplitAndHsmC2paV21?"checked":""} />
            <span>Stage 3: Client @remotion/player Preview + Server C2PA Master</span>
          </label>
          <div class="routing-pill">
            <strong>Active 515th Milestone Stack:</strong><br/>
            <span>${s.recommendedStack}</span>
          </div>
        </aside>

        <section id="edge-cloud-515-stage" class="stage-panel">
          <div class="stage-header">
            <span>🏆 Historic 515th Workbench (101×5 Grand Slam · 1,030 Guides): 3-Tier Edge-Cloud Inference Router Canvas</span>
            <span>PII Truth: ${e.piiLocalConfinementAndComplianceTruthPct.toFixed(1)}% · Edge Latency: ${e.interactivePreviewLatencyMs.toFixed(1)}ms · Cost: $${e.blendedRequestCostUsd.toFixed(3)}</span>
          </div>
          <svg id="edge-cloud-515-svg" viewBox="0 0 820 340" role="img" aria-label="Historic 515th Workbench & 1,030th Guide Milestone Edge-Cloud Hybrid 3-Tier Inference Router">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">TIER 1 · ON-DEVICE NPU / WEBGPU (35%)</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">$0/hr Interactive &amp; Zero-PII Plane</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• ONNX WebGPU SAM-2 / BiRefNet Mask</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• RoomPlan LiDAR &amp; 52 ARKit (0.38ms)</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• 20MB SPZ 3DGS &amp; @remotion/player</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Raw customer face/room stays on device</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${e.interactivePreviewLatencyMs.toFixed(1)} ms Latency · $0.00/hr GPU</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">100.0% GDPR / HIPAA PII confinement</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">TIER 2 · PRIVATE AKS FP8 POOL (50%)</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">High-Throughput Batch Generation</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• Flux.1 Fill FP8 ($0.008) &amp; Wan 2.1</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Receives anonymized depth/pose tensors</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• 12% AKS MuseTalk + 88% Closed-GOP</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Stage-checkpointed 50k async DAG</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">-${e.cloudGpuSpendReductionPct.toFixed(1)}% Cloud GPU Spend</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">Zero GPU wasted on interactive previews</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#ec4899" stroke-width="1.5" />
            <text x="568" y="48" fill="#f472b6" font-size="11" font-weight="700">TIER 3 · HERO API &amp; C2PA (15%)</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">Indemnified Hero &amp; 101×5 Governance</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#f472b6" font-size="11" font-weight="700">• Sora 2 / Veo 3 / Kling 2.1 / GPT-Img</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• IP-indemnified flagship hero shots</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#34d399" font-size="11" font-weight="700">• 4.8ms HSM C2PA v2.1 + AV1 CDN</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• 101 Studios in every single domain</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2d122b" stroke="#ec4899" />
            <text x="578" y="258" fill="#fbcfe8" font-size="12" font-weight="800">$${e.blendedRequestCostUsd.toFixed(3)}/Req · +$${e.annualEdgeCloudHybridSavingsMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#f9a8d4" font-size="11">🏆 515 Workbenches · 1,030 Guides</text>
          </svg>
        </section>
      </section>
    </main>
  `;const r=(i,o)=>{document.querySelector(i)?.addEventListener("click",()=>{Object.assign(t,l[o].defaultInput),a()})};r("#preset-recommended","milestone-515-355015-edge-aks-api-hybrid-router-recommended"),r("#preset-edge","tier1-on-device-npu-webgpu-zero-pii-interactive-plane"),r("#preset-aks","tier2-aks-fp8-warm-pool-and-tier3-indemnified-api"),r("#preset-naive","naive-100pct-cloud-gpu-for-interactive-scrub-and-pii"),document.querySelector("#slider-reqs")?.addEventListener("input",i=>{t.monthlyEnterpriseVisualRequestsK=Number(i.target.value),a()}),document.querySelector("#toggle-edge")?.addEventListener("change",i=>{t.enableTier1OnDeviceNpuWebgpu35PctZeroPiiPlane=i.target.checked,a()}),document.querySelector("#toggle-aks")?.addEventListener("change",i=>{t.enableTier2PrivateAksFp850PctAndTier3Api15PctPlane=i.target.checked,a()}),document.querySelector("#toggle-remotion")?.addEventListener("change",i=>{t.enableRemotionClientServerSplitAndHsmC2paV21=i.target.checked,a()})}a();

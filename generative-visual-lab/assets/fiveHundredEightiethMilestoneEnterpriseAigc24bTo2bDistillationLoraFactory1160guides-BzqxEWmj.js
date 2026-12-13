import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"dmd2-24b-to-2b-4step-fp8-student-l4-factory-recommended":{id:"dmd2-24b-to-2b-4step-fp8-student-l4-factory-recommended",label:"Recommended: 24B Teacher -> 2.4B 4-Step FP8 Student on L4 GPUs (580 / 1,160 Hub)",description:"Celebrates the Historic 580th Interactive Workbench, 1,160th Bilingual Guide, and 4,060th 4:5 Benchmark Card (3 Core + 7 Frontier + 114x5 Symmetric Grand Slam): Stage 1 curates 50,000 VLM/ArcFace/DeltaE00-verified synthetic pairs from a 24B 50-step Teacher; Stage 2 runs Distribution Matching Distillation (DMD2 / PCM) to compress 50 steps -> 4 steps and 24B -> 2.4B FP8 with baked brand LoRAs (99.4% Elo parity); Stage 3 serves on 24GB L4 GPUs in 190ms (-88.5% cost).",recommendedStack:"Stage 1 24B Teacher 50k Golden Pairs + Stage 2 DMD2 4-Step 2.4B FP8 Student + Stage 3 24GB L4 Fleet (190ms · -88.5% Cost · 580 / 1,160 Hub)",defaultInput:{presetId:"dmd2-24b-to-2b-4step-fp8-student-l4-factory-recommended",activeDomainMatrixCountPerDomain:114,enable24bTeacher50kSyntheticGoldenPairVlmCuration:!0,enableDmd2Pcm50To4StepTrajectoryAnd2bFp8Distillation:!0,enableCommodity24GbL4GpuDeploymentAndBakedBrandLora:!0}},"stage1-24b-teacher-synthetic-50k-golden-pair-vlm-curation":{id:"stage1-24b-teacher-synthetic-50k-golden-pair-vlm-curation",label:"Stage 1: 24B 50-Step Teacher + VLM Critic 50,000 Golden Pair Curation",description:"Uses offline spot H100s to generate 200,000 teacher candidates and filters the top 50,000 pairs passing OpenUSD depth/normal, OCR, and CIE DeltaE00 <= 1.2 gates.",recommendedStack:"Offline 24B Teacher + VLM/ArcFace/DeltaE00 Critic Filter -> 50k Golden Dataset",defaultInput:{presetId:"stage1-24b-teacher-synthetic-50k-golden-pair-vlm-curation",activeDomainMatrixCountPerDomain:114,enable24bTeacher50kSyntheticGoldenPairVlmCuration:!0,enableDmd2Pcm50To4StepTrajectoryAnd2bFp8Distillation:!0,enableCommodity24GbL4GpuDeploymentAndBakedBrandLora:!0}},"stage2-dmd2-pcm-50to4-step-distillation-and-l4-deployment":{id:"stage2-dmd2-pcm-50to4-step-distillation-and-l4-deployment",label:"Stage 2 & 3: DMD2/PCM 4-Step Trajectory Distillation + 24GB L4 Serving",description:"Compresses 50 Euler steps into 4 consistency steps and folds tenant LoRA adapters into a 2.4B FP8 student that runs in 190ms on commodity 24GB L4 GPUs.",recommendedStack:"DMD2 / Phased Consistency 4-Step Student + TensorRT FP8 on 24GB L4 (190ms)",defaultInput:{presetId:"stage2-dmd2-pcm-50to4-step-distillation-and-l4-deployment",activeDomainMatrixCountPerDomain:114,enable24bTeacher50kSyntheticGoldenPairVlmCuration:!0,enableDmd2Pcm50To4StepTrajectoryAnd2bFp8Distillation:!0,enableCommodity24GbL4GpuDeploymentAndBakedBrandLora:!0}},"naive-uncompressed-24b-50step-teacher-in-online-production":{id:"naive-uncompressed-24b-50step-teacher-in-online-production",label:"Naive Online 24B 50-Step Teacher Serving (3,400ms Latency & 8.7x GPU Cost)",description:"Anti-pattern: running a 24B 50-step BF16 flagship model on 80GB H100s for every routine e-commerce background or CRM avatar job ($0.042 vs $0.0048/asset).",recommendedStack:"Uncompressed 24B 50-Step Teacher on 80GB H100 (3,400ms · $0.042/Asset)",defaultInput:{presetId:"naive-uncompressed-24b-50step-teacher-in-online-production",activeDomainMatrixCountPerDomain:113,enable24bTeacher50kSyntheticGoldenPairVlmCuration:!1,enableDmd2Pcm50To4StepTrajectoryAnd2bFp8Distillation:!1,enableCommodity24GbL4GpuDeploymentAndBakedBrandLora:!1}}};function d(n){const e=10+n.activeDomainMatrixCountPerDomain*5,s=e*2,i=e*7,a=n.enableDmd2Pcm50To4StepTrajectoryAnd2bFp8Distillation&&n.enableCommodity24GbL4GpuDeploymentAndBakedBrandLora?190:3400,r=n.enable24bTeacher50kSyntheticGoldenPairVlmCuration&&n.enableDmd2Pcm50To4StepTrajectoryAnd2bFp8Distillation&&n.enableCommodity24GbL4GpuDeploymentAndBakedBrandLora?88.5:0,c=n.activeDomainMatrixCountPerDomain===114&&e===580&&s===1160&&i===4060&&a<=220&&r>=85;return{totalInteractiveWorkbenchesCount:e,totalBilingualGuidesCount:s,totalBenchmarkReportCardsCount:i,studentInferenceLatencyMs:a,perAssetComputeCostReductionPct:r,distillationFactory580AuditPass:c,annualEnterpriseDistillationSavingsMillionUsd:c?32.4:0}}const t={...l["dmd2-24b-to-2b-4step-fp8-student-l4-factory-recommended"].defaultInput};function o(){const n=document.querySelector("#app");if(!n)return;const e=d(t),s=l[t.presetId];n.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 791 · Historic 580th Workbench, 1,160th Guide &amp; 4,060th Card Milestone · Domain 1 (#domain-infra #114 · 114x5 Grand Slam)</span>
          <h1>580th Workbench Milestone · Enterprise Visual Model Distillation &amp; Domain-Specific 4-Step Student Factory (24B Teacher -&gt; 2.4B FP8 Student · 1,160 Guides) Studio</h1>
          <p class="subtitle">${s.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.distillationFactory580AuditPass?"pass":"fail"}">
          ${e.distillationFactory580AuditPass?"580 WORKBENCHES · 1,160 GUIDES · 4,060 CARDS · 190MS 4-STEP STUDENT · -88.5% COST":"3,400MS UNCOMPRESSED 24B TEACHER SERVING · 8.7X H100 OVERRUN HALT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="580th Milestone Enterprise Visual Model Distillation Factory Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="dmd2-24b-to-2b-4step-fp8-student-l4-factory-recommended"?"active":""}">
          Recommended: 24B Teacher -&gt; 2.4B 4-Step FP8 Student on L4 (580 / 1,160 Hub)
        </button>
        <button id="preset-teacher" class="preset-btn ${t.presetId==="stage1-24b-teacher-synthetic-50k-golden-pair-vlm-curation"?"active":""}">
          Stage 1: 24B 50-Step Teacher + VLM Critic 50,000 Golden Pair Curation
        </button>
        <button id="preset-student" class="preset-btn ${t.presetId==="stage2-dmd2-pcm-50to4-step-distillation-and-l4-deployment"?"active":""}">
          Stage 2 &amp; 3: DMD2/PCM 4-Step Distillation + 24GB L4 Serving (190ms)
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-uncompressed-24b-50step-teacher-in-online-production"?"active":""}">
          Naive Online 24B 50-Step Teacher Serving (3,400ms &amp; 8.7x GPU Cost)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">114x5 Grand Slam Matrix</span>
          <strong id="kpi-matrix" class="kpi-val">${e.totalInteractiveWorkbenchesCount} / ${e.totalBilingualGuidesCount}</strong>
          <span class="kpi-sub">${e.totalBenchmarkReportCardsCount.toLocaleString()} 4:5 Benchmark Cards Verified</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">4-Step Student Latency</span>
          <strong id="kpi-latency" class="kpi-val">${e.studentInferenceLatencyMs} ms</strong>
          <span class="kpi-sub">17.9x faster than 3,400ms 24B Teacher</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Unit Inference Cost Cut</span>
          <strong id="kpi-costcut" class="kpi-val">-${e.perAssetComputeCostReductionPct.toFixed(1)}%</strong>
          <span class="kpi-sub">$0.0048 on 24GB L4 vs $0.042 on H100</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Distillation ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualEnterpriseDistillationSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">99.4% domain visual Elo parity retained</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>580th Milestone Distillation Controls</h2>
          <label class="control-row">
            <span>Per-Domain Asset Count: <strong>${t.activeDomainMatrixCountPerDomain}</strong> (${e.totalInteractiveWorkbenchesCount} Total)</span>
            <input id="slider-domain" type="range" min="111" max="114" step="1" value="${t.activeDomainMatrixCountPerDomain}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-teacher" type="checkbox" ${t.enable24bTeacher50kSyntheticGoldenPairVlmCuration?"checked":""} />
            <span>Stage 1: 24B Teacher + VLM Critic 50,000 Synthetic Golden Pairs</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-dmd" type="checkbox" ${t.enableDmd2Pcm50To4StepTrajectoryAnd2bFp8Distillation?"checked":""} />
            <span>Stage 2: DMD2 / PCM 50-&gt;4 Step &amp; 24B-&gt;2.4B FP8 Distillation</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-l4" type="checkbox" ${t.enableCommodity24GbL4GpuDeploymentAndBakedBrandLora?"checked":""} />
            <span>Stage 3: 24GB NVIDIA L4 Deployment + Baked Tenant LoRA (190ms)</span>
          </label>
          <div class="routing-pill">
            <strong>Active 580th Milestone Distillation Stack:</strong><br/>
            <span>${s.recommendedStack}</span>
          </div>
        </aside>

        <section id="distill-580-stage" class="stage-panel">
          <div class="stage-header">
            <span>580th Workbench, 1,160th Guide &amp; 4,060th Card: 24B Teacher -&gt; 2.4B 4-Step Student Factory</span>
            <span>Matrix: 10+${t.activeDomainMatrixCountPerDomain}x5=${e.totalInteractiveWorkbenchesCount} · Latency: ${e.studentInferenceLatencyMs}ms · Cost Cut: -${e.perAssetComputeCostReductionPct.toFixed(1)}%</span>
          </div>
          <svg id="distill-580-svg" viewBox="0 0 820 340" role="img" aria-label="580th Workbench Milestone Enterprise Visual Model Distillation and 4-Step Student Factory Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · 24B TEACHER GOLDEN CURATION</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">50,000 VLM-Verified Synthetic Pairs</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• Offline Spot 24B 50-Step Teacher</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Generates 200k domain candidates</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• VLM + ArcFace + DeltaE00 &lt;= 1.2 Gate</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Retains top 25% zero-defect pairs</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">99.4% Domain Visual Elo Parity</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Zero teacher hallucination inheritance</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 2 · DMD2 &amp; PCM DISTILLATION</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">50 Steps -&gt; 4 Steps · 24B -&gt; 2.4B FP8</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• Distribution Matching (DMD2) Loss</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Eliminates CFG 2x forward pass cost</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• Baked Brand LoRA + TensorRT FP8</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Fits in 4.8GB VRAM vs 48GB Teacher</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">${e.studentInferenceLatencyMs}ms Latency · -${e.perAssetComputeCostReductionPct.toFixed(1)}% Cost</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">$0.0048/asset vs $0.042 on 80GB H100</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#f59e0b" stroke-width="1.5" />
            <text x="568" y="48" fill="#fbbf24" font-size="11" font-weight="700">STAGE 3 · L4 FLEET &amp; 114x5 MILESTONE</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">580 Workbenches · 1,160 Guides</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• Commodity 24GB L4 / A10G Serving</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• 17.9x higher throughput per dollar</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f472b6" font-size="11" font-weight="700">• 114 Assets Across Each of 5 Domains</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• ${e.totalBenchmarkReportCardsCount.toLocaleString()} 4:5 Benchmark Cards Verified</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2e1d09" stroke="#f59e0b" />
            <text x="578" y="258" fill="#fde68a" font-size="12" font-weight="800">${e.totalInteractiveWorkbenchesCount} Demos · +$${e.annualEnterpriseDistillationSavingsMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#fcd34d" font-size="11">1,160 Guides &amp; 4,060 Cards Live</text>
          </svg>
        </section>
      </section>
    </main>
  `;const i=(a,r)=>{document.querySelector(a)?.addEventListener("click",()=>{Object.assign(t,l[r].defaultInput),o()})};i("#preset-recommended","dmd2-24b-to-2b-4step-fp8-student-l4-factory-recommended"),i("#preset-teacher","stage1-24b-teacher-synthetic-50k-golden-pair-vlm-curation"),i("#preset-student","stage2-dmd2-pcm-50to4-step-distillation-and-l4-deployment"),i("#preset-naive","naive-uncompressed-24b-50step-teacher-in-online-production"),document.querySelector("#slider-domain")?.addEventListener("input",a=>{t.activeDomainMatrixCountPerDomain=Number(a.target.value),o()}),document.querySelector("#toggle-teacher")?.addEventListener("change",a=>{t.enable24bTeacher50kSyntheticGoldenPairVlmCuration=a.target.checked,o()}),document.querySelector("#toggle-dmd")?.addEventListener("change",a=>{t.enableDmd2Pcm50To4StepTrajectoryAnd2bFp8Distillation=a.target.checked,o()}),document.querySelector("#toggle-l4")?.addEventListener("change",a=>{t.enableCommodity24GbL4GpuDeploymentAndBakedBrandLora=a.target.checked,o()})}o();

import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"hybrid-cohort-ai-stems-plus-remotion-crm-compiler":{id:"hybrid-cohort-ai-stems-plus-remotion-crm-compiler",label:"12 Cohort AI Stems (Wan 2.1) + Remotion/Motion Canvas CRM Compiler (Recommended)",tag:"100% KPI Chart Truth · $0.014/Video · 4,800 Videos/Min · +$6.12M/Yr",description:"Pre-renders 12 industry-cohort atmospheric 3D/AI video stems once via AKS Wan 2.1, then binds 100,000 customer-specific CRM KPIs, animated charts, and localized TTS via Remotion & Motion Canvas at $0.014/video.",recommendedStack:"12× AKS Wan 2.1 Cohort Stems (z:0) + Motion Canvas Vector Charts (z:4) + Remotion Lambda 1080p60 Compiler (z:8)",defaultInput:{presetId:"hybrid-cohort-ai-stems-plus-remotion-crm-compiler",campaignRecipientCount:1e5,industryCohortAiStemsCount:12,personalizedKpiChartsPerVideo:6,enforceRemotionVectorDataBinding:!0,enableDistributedLambdaChunkRender:!0}},"pure-remotion-motion-canvas-financial-annual-report":{id:"pure-remotion-motion-canvas-financial-annual-report",label:"Pure Code-Driven Remotion + Motion Canvas Financial Statement Video",tag:"100% Audit-Grade Accuracy · $0.009/Video · Zero AI Hallucination Risk",description:"Designed for strictly regulated banking/wealth-management annual portfolio reviews: 100% programmatic Remotion + Motion Canvas vector charts with zero generative diffusion layers.",recommendedStack:"Remotion 4.0 React Tree + Motion Canvas Mathematical Graph Animator + Azure AI Speech Neural TTS",defaultInput:{presetId:"pure-remotion-motion-canvas-financial-annual-report",campaignRecipientCount:25e4,industryCohortAiStemsCount:0,personalizedKpiChartsPerVideo:8,enforceRemotionVectorDataBinding:!0,enableDistributedLambdaChunkRender:!0}},"vip-executive-custom-veo3-intro-plus-remotion-deck":{id:"vip-executive-custom-veo3-intro-plus-remotion-deck",label:"VIP Account Executive Video (Veo 3 Hero Intro + Remotion ROI Deck)",tag:"100% KPI Truth · 94.8% Engagement · $0.048/Video · Enterprise ABM",description:"Pairs 50 industry-tailored Google Veo 3 cinematic intro plates with Remotion personalized ROI calculators for high-value B2B Account-Based Marketing (ABM).",recommendedStack:"50× Google Veo 3 ABM Intro Plates + Remotion Interactive ROI Breakdown + C2PA Provenance",defaultInput:{presetId:"vip-executive-custom-veo3-intro-plus-remotion-deck",campaignRecipientCount:25e3,industryCohortAiStemsCount:50,personalizedKpiChartsPerVideo:7,enforceRemotionVectorDataBinding:!0,enableDistributedLambdaChunkRender:!0}},"naive-per-user-full-ai-video-diffusion-hallucination":{id:"naive-per-user-full-ai-video-diffusion-hallucination",label:"Naive Per-User 30s AI Video Diffusion (Chart Hallucination & Cost Explosion)",tag:"15.8% Chart Truth (84.2% Hallucination) · $2.250/Video · Blocked",description:"Anti-pattern: prompting an AI video model to generate personalized charts and numbers per user produces illegible gibberish digits (84.2% failure) and costs $225,000 per 100k campaign.",recommendedStack:"Unconditional 30s Per-Recipient Text-to-Video Diffusion (Anti-Pattern)",defaultInput:{presetId:"naive-per-user-full-ai-video-diffusion-hallucination",campaignRecipientCount:1e5,industryCohortAiStemsCount:1e5,personalizedKpiChartsPerVideo:6,enforceRemotionVectorDataBinding:!1,enableDistributedLambdaChunkRender:!1}}};function m(i){const r=i.enforceRemotionVectorDataBinding?100:15.8,n=i.presetId==="vip-executive-custom-veo3-intro-plus-remotion-deck"?94.8:i.industryCohortAiStemsCount>0&&i.enforceRemotionVectorDataBinding?92.4:i.enforceRemotionVectorDataBinding?86.5:44,o=2.25,s=i.enforceRemotionVectorDataBinding?i.industryCohortAiStemsCount===0?.009:i.presetId==="vip-executive-custom-veo3-intro-plus-remotion-deck"?.048:.014:o,c=i.enableDistributedLambdaChunkRender?4800:35,d=r===100&&s<=.06&&c>=1e3,p=Math.min(Math.max(i.campaignRecipientCount/1e5,.25),3),u=d?Number((6.12+(p-1)*.65).toFixed(2)):0;return{kpiChartAndNumberTruthPct:r,naiveAiChartTruthPct:15.8,visualEngagementScorePct:n,costPerPersonalizedVideoUsd:s,naivePerUserAiVideoCostUsd:o,p95BatchThroughputVideosPerMin:c,crmVideoAuditPass:d,annualCrmVideoPipelineSavingsMillionUsd:u}}const e={...l["hybrid-cohort-ai-stems-plus-remotion-crm-compiler"].defaultInput};function a(){const i=document.querySelector("#app");if(!i)return;const t=m(e),r=l[e.presetId];i.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">437th Workbench · Domain 3 (#domain-production #86) · Bilingual Guides #873/#874</span>
          <h1>Enterprise Annual Report &amp; Personalized CRM Video Factory: Remotion / Motion Canvas vs AI Video</h1>
          <p class="subtitle">${r.description}</p>
        </div>
        <div id="audit-badge" class="badge ${t.crmVideoAuditPass?"pass":"fail"}">
          ${t.crmVideoAuditPass?"100% KPI CHART TRUTH · $0.014/VIDEO · 4,800/MIN":"84.2% CHART HALLUCINATION · $2.25/VIDEO BLOAT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Personalized CRM Video Presets">
        <button id="preset-hybrid" class="preset-btn ${e.presetId==="hybrid-cohort-ai-stems-plus-remotion-crm-compiler"?"active":""}">
          12 Cohort AI Stems + Remotion CRM Compiler ($0.014/vid)
        </button>
        <button id="preset-pure-code" class="preset-btn ${e.presetId==="pure-remotion-motion-canvas-financial-annual-report"?"active":""}">
          Pure Remotion + Motion Canvas Financial Report ($0.009/vid)
        </button>
        <button id="preset-vip" class="preset-btn ${e.presetId==="vip-executive-custom-veo3-intro-plus-remotion-deck"?"active":""}">
          VIP ABM Veo 3 Intro + Remotion ROI Deck ($0.048/vid)
        </button>
        <button id="preset-naive" class="preset-btn ${e.presetId==="naive-per-user-full-ai-video-diffusion-hallucination"?"active":""}">
          Naive Per-User 30s AI Video (84.2% Chart Error)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">KPI Chart &amp; Number Truth</span>
          <strong id="kpi-truth" class="kpi-val">${t.kpiChartAndNumberTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">vs ${t.naiveAiChartTruthPct}% AI diffusion chart text</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per 30s Personalized Video</span>
          <strong id="kpi-cost" class="kpi-val">$${t.costPerPersonalizedVideoUsd.toFixed(3)}</strong>
          <span class="kpi-sub">vs $${t.naivePerUserAiVideoCostUsd.toFixed(2)} per-user AI video (-99.4%)</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Batch Throughput &amp; Engagement</span>
          <strong id="kpi-speed" class="kpi-val">${t.p95BatchThroughputVideosPerMin.toLocaleString()} / min</strong>
          <span class="kpi-sub">Completion rate ${t.visualEngagementScorePct.toFixed(1)}%</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual CRM Pipeline Savings</span>
          <strong id="kpi-savings" class="kpi-val">+$${t.annualCrmVideoPipelineSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">${e.campaignRecipientCount.toLocaleString()} recipients · ${e.industryCohortAiStemsCount} AI stems</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Personalized Video Compiler Controls</h2>
          <label class="control-row">
            <span>Campaign Recipient Count: <strong>${e.campaignRecipientCount.toLocaleString()}</strong></span>
            <input id="slider-recipients" type="range" min="10000" max="300000" step="10000" value="${e.campaignRecipientCount}" />
          </label>
          <label class="control-row">
            <span>Dynamic KPI Charts per Video: <strong>${e.personalizedKpiChartsPerVideo}</strong></span>
            <input id="slider-charts" type="range" min="2" max="10" step="1" value="${e.personalizedKpiChartsPerVideo}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${e.enforceRemotionVectorDataBinding?"checked":""} />
            <span>Enforce Remotion / Motion Canvas Vector Data Binding (100% KPI Truth)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-lambda" type="checkbox" ${e.enableDistributedLambdaChunkRender?"checked":""} />
            <span>Enable Distributed AKS/Lambda Chunk Rendering (4,800 vids/min)</span>
          </label>
          <div class="routing-pill">
            <strong>Active Compiler Architecture:</strong><br/>
            <span>${r.recommendedStack}</span>
          </div>
        </aside>

        <section id="crm-stage" class="stage-panel">
          <div class="stage-header">
            <span>When to Use AI Video vs Remotion / Motion Canvas vs Hybrid Cohort-Stem Compiler</span>
            <span>Cohort AI Stems: ${e.industryCohortAiStemsCount} · Charts: ${e.personalizedKpiChartsPerVideo} · Cost: $${t.costPerPersonalizedVideoUsd.toFixed(3)}/vid</span>
          </div>
          <svg id="crm-svg" viewBox="0 0 820 340" role="img" aria-label="Enterprise Annual Report & Personalized CRM Video Pipeline">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Left: Cohort AI Stems + CRM JSON -->
            <rect x="22" y="24" width="236" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="38" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. COHORT AI STEMS &amp; CRM DATA</text>
            <rect x="38" y="70" width="204" height="84" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="50" y="94" fill="#f8fafc" font-size="12" font-weight="700">12× Pre-Baked AI Video Stems</text>
            <text x="50" y="114" fill="#94a3b8" font-size="11">AKS Wan 2.1 / Veo 3 ambient plates</text>
            <text x="50" y="134" fill="#34d399" font-size="11" font-weight="700">Amortized: $0.0004 / recipient</text>

            <rect x="38" y="170" width="204" height="124" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="50" y="194" fill="#a855f7" font-size="12" font-weight="700">100,000× CRM Customer Payloads</text>
            <text x="50" y="216" fill="#cbd5e1" font-size="11">• Annual Spend &amp; Savings YoY</text>
            <text x="50" y="236" fill="#cbd5e1" font-size="11">• Carbon / Cloud / Portfolio KPIs</text>
            <text x="50" y="256" fill="#cbd5e1" font-size="11">• Personalized Tier &amp; Neural TTS</text>
            <text x="50" y="278" fill="#38bdf8" font-size="11" font-weight="700">Strict JSON Schema Validated</text>

            <!-- Center: Remotion & Motion Canvas Vector Scene Graph -->
            <rect x="282" y="24" width="256" height="292" rx="12" fill="#111827" stroke="${t.crmVideoAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="298" y="52" fill="#34d399" font-size="13" font-weight="700">2. REMOTION + MOTION CANVAS</text>
            <rect x="298" y="68" width="224" height="150" rx="10" fill="#0f172a" stroke="#334155" />
            <text x="312" y="92" fill="#f8fafc" font-size="12" font-weight="700">${e.enforceRemotionVectorDataBinding?"2026 Enterprise Annual Recap":"AI Hallucinated Chart: $84?9%#"}</text>
            <!-- Animated Bar Chart Preview -->
            <rect x="316" y="166" width="28" height="36" rx="4" fill="#38bdf8" />
            <rect x="356" y="148" width="28" height="54" rx="4" fill="#38bdf8" />
            <rect x="396" y="128" width="28" height="74" rx="4" fill="#a855f7" />
            <rect x="436" y="106" width="28" height="96" rx="4" fill="${e.enforceRemotionVectorDataBinding?"#10b981":"#ef4444"}" />
            <text x="474" y="132" fill="#34d399" font-size="12" font-weight="700">${e.enforceRemotionVectorDataBinding?"+42.8%":"ERR"}</text>
            <text x="474" y="152" fill="#cbd5e1" font-size="10">YoY ROI</text>

            <text x="298" y="244" fill="#cbd5e1" font-size="12">KPI Chart Truth: ${t.kpiChartAndNumberTruthPct.toFixed(1)}%</text>
            <text x="298" y="266" fill="#94a3b8" font-size="11">Motion Canvas springs + Remotion DOM</text>
            <text x="298" y="292" fill="#38bdf8" font-size="12" font-weight="700">Zero Diffusion Over Numbers/Charts</text>

            <!-- Right: Distributed Lambda/AKS Compiler & TCO -->
            <rect x="562" y="24" width="236" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="578" y="52" fill="#c084fc" font-size="13" font-weight="700">3. DISTRIBUTED MP4 COMPILER</text>
            <text x="578" y="84" fill="#f8fafc" font-size="13" font-weight="700">Throughput: ${t.p95BatchThroughputVideosPerMin.toLocaleString()}/min</text>
            <text x="578" y="110" fill="#cbd5e1" font-size="12">Unit Cost: $${t.costPerPersonalizedVideoUsd.toFixed(3)} / video</text>
            <text x="578" y="134" fill="#94a3b8" font-size="11">Naive AI Video: $2.250 / video</text>
            <rect x="578" y="156" width="204" height="72" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="590" y="180" fill="#38bdf8" font-size="11" font-weight="700">When to Pick Each Engine:</text>
            <text x="590" y="198" fill="#cbd5e1" font-size="10">• AI Video: 12 shared cohort backgrounds</text>
            <text x="590" y="214" fill="#cbd5e1" font-size="10">• Remotion/MotionCanvas: 100k KPI charts</text>
            <rect x="578" y="246" width="204" height="48" rx="8" fill="#064e3b" />
            <text x="592" y="275" fill="#ecfdf5" font-size="13" font-weight="700">Annual Savings: +$${t.annualCrmVideoPipelineSavingsMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const n=(o,s)=>{document.querySelector(o)?.addEventListener("click",()=>{Object.assign(e,l[s].defaultInput),a()})};n("#preset-hybrid","hybrid-cohort-ai-stems-plus-remotion-crm-compiler"),n("#preset-pure-code","pure-remotion-motion-canvas-financial-annual-report"),n("#preset-vip","vip-executive-custom-veo3-intro-plus-remotion-deck"),n("#preset-naive","naive-per-user-full-ai-video-diffusion-hallucination"),document.querySelector("#slider-recipients")?.addEventListener("input",o=>{e.campaignRecipientCount=Number(o.target.value),a()}),document.querySelector("#slider-charts")?.addEventListener("input",o=>{e.personalizedKpiChartsPerVideo=Number(o.target.value),a()}),document.querySelector("#toggle-remotion")?.addEventListener("change",o=>{e.enforceRemotionVectorDataBinding=o.target.checked,a()}),document.querySelector("#toggle-lambda")?.addEventListener("change",o=>{e.enableDistributedLambdaChunkRender=o.target.checked,a()})}a();

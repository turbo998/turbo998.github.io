import"./modulepreload-polyfill-B5Qt9EMX.js";const r={"crm-ast-90pct-closed-gop-cache-remotion-musetalk-recommended":{id:"crm-ast-90pct-closed-gop-cache-remotion-musetalk-recommended",label:"CRM AST + 90% Closed-GOP Stem Cache + Remotion Prospect Site PIP + MuseTalk (Recommended)",tag:"8.6% Exec Reply Rate (+310%) · 1.8s Assembly · $0.024/Video · +$6.84M/Yr",description:"Synthesizes 10,000 personalized B2B ABM sales pitch videos by generating only the first 6-second prospect greeting in AKS MuseTalk and byte-splicing it onto 90% pre-baked Closed-GOP solution chapters over a live Playwright capture of the prospect website.",recommendedStack:"Stage 1 Dynamics 365 / Salesforce AST + Playwright Prospect Site Scroll + Stage 2 10% AKS MuseTalk Intro + 90% Closed-GOP Cache + Stage 3 Remotion ROI Table",defaultInput:{presetId:"crm-ast-90pct-closed-gop-cache-remotion-musetalk-recommended",monthlyTargetAccountsK:25,enablePlaywrightProspectWebsiteAndCrmAst:!0,enable90PctClosedGopStemCacheSplice:!0,enableRemotionDynamicRoiAndMuseTalkIntro:!0}},"enterprise-cxo-custom-roi-waterfall-remotion-deck-mode":{id:"enterprise-cxo-custom-roi-waterfall-remotion-deck-mode",label:"Fortune-500 CXO Mode: Custom 10-K Pain-Point AST + Remotion TCO Savings Bridge",tag:"Injects Account-Specific Cloud Spend & SLA Benchmarks Into 60fps SVG",description:"Parses the target account annual report and CRM deal notes to render a bespoke Remotion TCO bridge chart behind the AE digital twin.",recommendedStack:"Dynamics 365 Opportunity AST + Remotion Custom TCO Chart + AKS MuseTalk PIP",defaultInput:{presetId:"enterprise-cxo-custom-roi-waterfall-remotion-deck-mode",monthlyTargetAccountsK:35,enablePlaywrightProspectWebsiteAndCrmAst:!0,enable90PctClosedGopStemCacheSplice:!0,enableRemotionDynamicRoiAndMuseTalkIntro:!0}},"multilingual-global-territory-ae-avatar-clone-mode":{id:"multilingual-global-territory-ae-avatar-clone-mode",label:"Global EMEA/APAC Territory Mode: Consented AE Voice/Face Clone Across 14 Languages",tag:"Watermarked Consented AE Avatar · Native Japanese/German/Arabic Pitch",description:"Allows Account Executives to pitch prospects in their native language with consented Azure Personal Voice + AKS MuseTalk and C2PA provenance.",recommendedStack:"Azure Consented Personal Voice + AKS MuseTalk + Closed-GOP Stem Splice + C2PA v2.1",defaultInput:{presetId:"multilingual-global-territory-ae-avatar-clone-mode",monthlyTargetAccountsK:30,enablePlaywrightProspectWebsiteAndCrmAst:!0,enable90PctClosedGopStemCacheSplice:!0,enableRemotionDynamicRoiAndMuseTalkIntro:!0}},"naive-full-60sec-avatar-rerender-per-prospect":{id:"naive-full-60sec-avatar-rerender-per-prospect",label:"Naive Full 60-Second SaaS Avatar Re-Render Per Prospect or Manual Loom (Anti-Pattern)",tag:"$1.80/Video SaaS Seat Burn · 240s Render Queue · 2.1% Cold Text Reply Rate",description:"Anti-pattern: re-running lip-sync diffusion across all 60 seconds for 25,000 prospects wastes 90% GPU compute on identical product demo chapters ($1.80/video).",recommendedStack:"Full 60s Per-Prospect Avatar Re-Render Without Closed-GOP Splicing (Anti-Pattern)",defaultInput:{presetId:"naive-full-60sec-avatar-rerender-per-prospect",monthlyTargetAccountsK:25,enablePlaywrightProspectWebsiteAndCrmAst:!1,enable90PctClosedGopStemCacheSplice:!1,enableRemotionDynamicRoiAndMuseTalkIntro:!1}}};function p(a){const e=a.enablePlaywrightProspectWebsiteAndCrmAst&&a.enableRemotionDynamicRoiAndMuseTalkIntro?8.6:2.1,n=2.1,i=a.enable90PctClosedGopStemCacheSplice?1.8:240,o=a.enable90PctClosedGopStemCacheSplice?.024:1.8,l=e>=8&&i<=3&&o<=.05,c=Math.min(Math.max(a.monthlyTargetAccountsK/25,.4),2.5),d=l?Number((6.84+(c-1)*.68).toFixed(2)):0;return{executiveReplyConversionRatePct:e,naiveColdEmailReplyRatePct:n,assemblyLatencySeconds:i,costPerPersonalizedPitchVideoUsd:o,abmPitchVideoAuditPass:l,annualB2bPipelineVelocitySavingsMillionUsd:d}}const t={...r["crm-ast-90pct-closed-gop-cache-remotion-musetalk-recommended"].defaultInput};function s(){const a=document.querySelector("#app");if(!a)return;const e=p(t),n=r[t.presetId];a.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 683 · 472nd Workbench · Domain 3 (#domain-production #93)</span>
          <h1>B2B Account-Based Marketing (ABM) Personalized Pitch Video Engine Studio</h1>
          <p class="subtitle">${n.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.abmPitchVideoAuditPass?"pass":"fail"}">
          ${e.abmPitchVideoAuditPass?"8.6% EXEC REPLY (+310%) · 1.8S SPLICE · $0.024/VIDEO":"$1.80/VIDEO FULL RE-RENDER WASTE · 240S QUEUE"}
        </div>
      </header>

      <section class="preset-bar" aria-label="B2B ABM Personalized Video Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="crm-ast-90pct-closed-gop-cache-remotion-musetalk-recommended"?"active":""}">
          Recommended: CRM AST + 90% Closed-GOP Cache + Remotion Prospect Site PIP
        </button>
        <button id="preset-cxo" class="preset-btn ${t.presetId==="enterprise-cxo-custom-roi-waterfall-remotion-deck-mode"?"active":""}">
          Fortune-500 CXO Mode: 10-K Pain-Point AST + Custom Remotion TCO Bridge
        </button>
        <button id="preset-global" class="preset-btn ${t.presetId==="multilingual-global-territory-ae-avatar-clone-mode"?"active":""}">
          Global Territory Mode: 14-Locale Consented AE Avatar Clone
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-full-60sec-avatar-rerender-per-prospect"?"active":""}">
          Naive Full 60s Per-Prospect Avatar Re-Render ($1.80/Video Overspend)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Executive Reply Conversion</span>
          <strong id="kpi-reply" class="kpi-val">${e.executiveReplyConversionRatePct.toFixed(1)}%</strong>
          <span class="kpi-sub">vs ${e.naiveColdEmailReplyRatePct.toFixed(1)}% cold text email (+310% lift)</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Per-Prospect Video Assembly</span>
          <strong id="kpi-latency" class="kpi-val">${e.assemblyLatencySeconds.toFixed(1)} s</strong>
          <span class="kpi-sub">10% dynamic intro + 90% Closed-GOP splice</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Personalized Pitch</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerPersonalizedPitchVideoUsd.toFixed(3)} / video</strong>
          <span class="kpi-sub">vs $1.80 full-video SaaS avatar API</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual B2B Pipeline ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualB2bPipelineVelocitySavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${t.monthlyTargetAccountsK}k monthly ABM target accounts</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>B2B ABM Pitch Engine Controls</h2>
          <label class="control-row">
            <span>Monthly Target ABM Accounts: <strong>${t.monthlyTargetAccountsK}k accounts/mo</strong></span>
            <input id="slider-accounts" type="range" min="10" max="60" step="5" value="${t.monthlyTargetAccountsK}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-crm" type="checkbox" ${t.enablePlaywrightProspectWebsiteAndCrmAst?"checked":""} />
            <span>Stage 1: Dynamics 365 / Salesforce AST + Playwright Prospect Site Scroll</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-gop" type="checkbox" ${t.enable90PctClosedGopStemCacheSplice?"checked":""} />
            <span>Stage 2: 90% Closed-GOP Pre-Baked Stem Cache + 10% MuseTalk Intro</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${t.enableRemotionDynamicRoiAndMuseTalkIntro?"checked":""} />
            <span>Stage 3: Remotion Account-Specific ROI Table &amp; Animated GIF Thumbnail</span>
          </label>
          <div class="routing-pill">
            <strong>Active ABM Video Stack:</strong><br/>
            <span>${n.recommendedStack}</span>
          </div>
        </aside>

        <section id="abm-pitch-stage" class="stage-panel">
          <div class="stage-header">
            <span>CRM Account AST + Playwright Prospect Website Capture -> 10% MuseTalk Intro + 90% Closed-GOP Cache -> Remotion ROI</span>
            <span>Reply Rate: ${e.executiveReplyConversionRatePct.toFixed(1)}% · Assembly: ${e.assemblyLatencySeconds.toFixed(1)}s · Cost: $${e.costPerPersonalizedPitchVideoUsd.toFixed(3)}</span>
          </div>
          <svg id="abm-pitch-svg" viewBox="0 0 820 340" role="img" aria-label="B2B Account-Based Marketing Personalized Pitch Video Engine">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Stage 1: CRM Intelligence AST + Playwright Prospect Website Scroll -->
            <rect x="20" y="24" width="246" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="36" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. CRM AST + PROSPECT SITE SCROLL</text>
            <rect x="36" y="70" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="94" fill="#f8fafc" font-size="11" font-weight="700">Authentic Visual Hook (0-6s):</text>
            <text x="48" y="114" fill="#cbd5e1" font-size="10">• Headless Playwright scrolls prospect's</text>
            <text x="48" y="132" fill="#cbd5e1" font-size="10">  actual homepage in the background</text>
            <text x="48" y="152" fill="#34d399" font-size="10" font-weight="700">Exec Reply Rate: ${e.executiveReplyConversionRatePct.toFixed(1)}% (+310% Lift)</text>

            <rect x="36" y="190" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="214" fill="#a855f7" font-size="11" font-weight="700">CRM Opportunity Data Binding:</text>
            <text x="48" y="234" fill="#cbd5e1" font-size="10">• Pulls prospect name, role, industry</text>
            <text x="48" y="252" fill="#cbd5e1" font-size="10">  vertical &amp; estimated TCO savings</text>
            <text x="48" y="272" fill="#38bdf8" font-size="10" font-weight="700">Zero Manual AE Loom Recording</text>

            <!-- Stage 2: 10% Dynamic Greeting + 90% Closed-GOP Stem Cache -->
            <rect x="286" y="24" width="246" height="292" rx="12" fill="#111827" stroke="${e.abmPitchVideoAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="302" y="52" fill="#34d399" font-size="13" font-weight="700">2. 90% CLOSED-GOP STEM CACHE</text>
            <rect x="302" y="70" width="214" height="130" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="314" y="94" fill="#f8fafc" font-size="11" font-weight="700">FinOps Prefix-Cache Splicing:</text>
            <text x="314" y="116" fill="#cbd5e1" font-size="10">• 0-6s Intro: AKS MuseTalk synthesizes</text>
            <text x="314" y="132" fill="#38bdf8" font-size="10">  "Hi [First_Name] at [Company]..."</text>
            <text x="314" y="152" fill="#cbd5e1" font-size="10">• 6-60s Core Pitch: Pre-baked industry</text>
            <text x="314" y="168" fill="#a855f7" font-size="10">  Closed-GOP stems spliced via -c copy</text>
            <text x="314" y="190" fill="#34d399" font-size="11" font-weight="700">Assembly: ${e.assemblyLatencySeconds.toFixed(1)}s ($${e.costPerPersonalizedPitchVideoUsd.toFixed(3)}/video)</text>

            <rect x="302" y="214" width="214" height="82" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="314" y="238" fill="#38bdf8" font-size="11" font-weight="700">Neutral Rest-Pose Transition Anchor:</text>
            <text x="314" y="258" fill="#cbd5e1" font-size="10">Locks Frame 180 to canonical closed-lip</text>
            <text x="314" y="276" fill="#cbd5e1" font-size="10">pose for zero-jump splice at t=6.0s</text>

            <!-- Stage 3: Remotion Custom ROI Overlay & Animated GIF Email Preview -->
            <rect x="552" y="24" width="248" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="568" y="52" fill="#c084fc" font-size="13" font-weight="700">3. REMOTION ROI &amp; GIF PREVIEW</text>
            <rect x="568" y="70" width="216" height="156" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="580" y="94" fill="#f8fafc" font-size="11" font-weight="700">Email &amp; Landing Page Conversion:</text>
            <text x="580" y="116" fill="#cbd5e1" font-size="10">1. Auto-renders 3s animated GIF</text>
            <text x="580" y="132" fill="#cbd5e1" font-size="10">   holding whiteboard with [Company]</text>
            <text x="580" y="152" fill="#cbd5e1" font-size="10">2. Interactive Remotion TCO card</text>
            <text x="580" y="168" fill="#cbd5e1" font-size="10">   on landing page + Calendly booker</text>
            <text x="580" y="192" fill="#38bdf8" font-size="10" font-weight="700">3. Consented AE Avatar Watermark</text>
            <text x="580" y="208" fill="#34d399" font-size="10" font-weight="700">   + C2PA v2.1 Enterprise Trust</text>

            <rect x="568" y="242" width="216" height="54" rx="8" fill="#064e3b" />
            <text x="580" y="264" fill="#ecfdf5" font-size="11" font-weight="700">B2B ABM Pipeline Velocity ROI</text>
            <text x="580" y="284" fill="#a7f3d0" font-size="12" font-weight="700">Savings: +$${e.annualB2bPipelineVelocitySavingsMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const i=(o,l)=>{document.querySelector(o)?.addEventListener("click",()=>{Object.assign(t,r[l].defaultInput),s()})};i("#preset-recommended","crm-ast-90pct-closed-gop-cache-remotion-musetalk-recommended"),i("#preset-cxo","enterprise-cxo-custom-roi-waterfall-remotion-deck-mode"),i("#preset-global","multilingual-global-territory-ae-avatar-clone-mode"),i("#preset-naive","naive-full-60sec-avatar-rerender-per-prospect"),document.querySelector("#slider-accounts")?.addEventListener("input",o=>{t.monthlyTargetAccountsK=Number(o.target.value),s()}),document.querySelector("#toggle-crm")?.addEventListener("change",o=>{t.enablePlaywrightProspectWebsiteAndCrmAst=o.target.checked,s()}),document.querySelector("#toggle-gop")?.addEventListener("change",o=>{t.enable90PctClosedGopStemCacheSplice=o.target.checked,s()}),document.querySelector("#toggle-remotion")?.addEventListener("change",o=>{t.enableRemotionDynamicRoiAndMuseTalkIntro=o.target.checked,s()})}s();

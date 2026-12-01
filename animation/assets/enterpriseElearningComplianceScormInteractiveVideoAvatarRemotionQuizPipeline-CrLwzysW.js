import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"musetalk-avatar-remotion-slides-rive-scorm2004-xapi":{id:"musetalk-avatar-remotion-slides-rive-scorm2004-xapi",label:"AKS MuseTalk Avatar + Remotion Vector Slides + Rive Quiz + SCORM/xAPI (Recommended)",tag:"94.6% Retention · 100% LMS xAPI Truth · $0.055/Min · +$6.18M/Yr",description:"Compiles PDF/Markdown compliance policies into interactive SCORM 2004 / xAPI course packages: pairs an AKS MuseTalk instructor avatar with 60fps Remotion policy slides and inline Rive quiz checkpoints.",recommendedStack:"Policy Doc AST -> Azure AI Speech + AKS MuseTalk Avatar + Remotion Vector Slides + 48KB Rive Quiz + SCORM 2004 / xAPI Wrapper",defaultInput:{presetId:"musetalk-avatar-remotion-slides-rive-scorm2004-xapi",monthlyCourseMinutesProduced:3e3,quizCheckpointsPerModule:4,enableBranchingRiveQuizAndXapiTelemetry:!0,routeAbove120MinsToAksMuseTalkRemotion:!0}},"cybersecurity-phishing-branching-scenario-interactive-video":{id:"cybersecurity-phishing-branching-scenario-interactive-video",label:"Cybersecurity & AML Branching Decision Tree Video (Interactive Roleplay)",tag:"96.2% Retention · Instant Remediation Branch · $0.068/Min",description:"Pauses the training video at critical decision nodes using a Rive state machine; wrong answers trigger a 15-second targeted avatar remediation clip before advancing.",recommendedStack:"Rive Decision State Machine + Pre-Baked MuseTalk Remediation Stems + xAPI Statement Emitter",defaultInput:{presetId:"cybersecurity-phishing-branching-scenario-interactive-video",monthlyCourseMinutesProduced:2400,quizCheckpointsPerModule:6,enableBranchingRiveQuizAndXapiTelemetry:!0,routeAbove120MinsToAksMuseTalkRemotion:!0}},"global-24-locale-onboarding-aks-avatar-scorm-factory":{id:"global-24-locale-onboarding-aks-avatar-scorm-factory",label:"Global 24-Locale Employee Onboarding SCORM Factory (100% AKS)",tag:"100% Localized Quiz & Slide Truth · $0.048/Min · 5,000 Mins/Mo",description:"Automatically localizes both the spoken avatar stem, the Remotion vector slides, and the interactive SCORM quiz DOM into 24 languages for Workday/SuccessFactors LMS.",recommendedStack:"24-Locale Azure Neural TTS + AKS MuseTalk + Localized Remotion/Rive SCORM ZIP Compiler",defaultInput:{presetId:"global-24-locale-onboarding-aks-avatar-scorm-factory",monthlyCourseMinutesProduced:5e3,quizCheckpointsPerModule:4,enableBranchingRiveQuizAndXapiTelemetry:!0,routeAbove120MinsToAksMuseTalkRemotion:!0}},"naive-passive-mp4-or-manual-articulate-storyline-build":{id:"naive-passive-mp4-or-manual-articulate-storyline-build",label:"Naive Passive MP4 Video + Manual Articulate Storyline Authoring",tag:"54.0% Retention (Passive Skimming) · $42.00/Min Manual SCORM Cost",description:"Anti-pattern: passive non-interactive MP4 videos allow employees to background-tab without learning (54% retention), while manual Storyline authoring costs $42/finished minute.",recommendedStack:"Passive Linear MP4 + Manual SCORM Authoring & SaaS Per-Minute Billing (Anti-Pattern)",defaultInput:{presetId:"naive-passive-mp4-or-manual-articulate-storyline-build",monthlyCourseMinutesProduced:3e3,quizCheckpointsPerModule:4,enableBranchingRiveQuizAndXapiTelemetry:!1,routeAbove120MinsToAksMuseTalkRemotion:!1}}};function u(n){const t=n.enableBranchingRiveQuizAndXapiTelemetry?n.presetId==="cybersecurity-phishing-branching-scenario-interactive-video"?96.2:94.6:54,o=n.enableBranchingRiveQuizAndXapiTelemetry?100:0,a=42,i=n.routeAbove120MinsToAksMuseTalkRemotion?n.presetId==="global-24-locale-onboarding-aks-avatar-scorm-factory"?.048:n.presetId==="cybersecurity-phishing-branching-scenario-interactive-video"?.068:.055:3.2,r=t>=92&&o===100&&i<=.1,c=Math.min(Math.max(n.monthlyCourseMinutesProduced/3e3,.3),2.5),d=r?Number((6.18+(c-1)*.6).toFixed(2)):0;return{employeeKnowledgeRetentionScorePct:t,lmsScormXapiTelemetryAccuracyPct:o,costPerInteractiveCourseMinuteUsd:i,naiveManualAuthoringCostPerMinUsd:a,scormPipelineAuditPass:r,annualEnterpriseLdSavingsMillionUsd:d}}const e={...l["musetalk-avatar-remotion-slides-rive-scorm2004-xapi"].defaultInput};function s(){const n=document.querySelector("#app");if(!n)return;const t=u(e),o=l[e.presetId];n.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">452nd Workbench · Domain 3 (#domain-production #89) · Bilingual Guides #903/#904</span>
          <h1>Enterprise Compliance &amp; SCORM/xAPI Interactive Avatar Video Factory: MuseTalk + Remotion + Rive Quiz</h1>
          <p class="subtitle">${o.description}</p>
        </div>
        <div id="audit-badge" class="badge ${t.scormPipelineAuditPass?"pass":"fail"}">
          ${t.scormPipelineAuditPass?"94.6% RETENTION · 100% SCORM/xAPI TRUTH · $0.055/MIN":"54.0% PASSIVE SKIMMING · ZERO xAPI QUIZ GATES"}
        </div>
      </header>

      <section class="preset-bar" aria-label="E-Learning SCORM Pipeline Presets">
        <button id="preset-scorm" class="preset-btn ${e.presetId==="musetalk-avatar-remotion-slides-rive-scorm2004-xapi"?"active":""}">
          AKS MuseTalk + Remotion Slides + Rive Quiz + SCORM ($0.055/min)
        </button>
        <button id="preset-branch" class="preset-btn ${e.presetId==="cybersecurity-phishing-branching-scenario-interactive-video"?"active":""}">
          Cybersecurity/AML Branching Roleplay Video (96.2% Retention)
        </button>
        <button id="preset-global" class="preset-btn ${e.presetId==="global-24-locale-onboarding-aks-avatar-scorm-factory"?"active":""}">
          24-Locale Global Onboarding SCORM Factory ($0.048/min)
        </button>
        <button id="preset-naive" class="preset-btn ${e.presetId==="naive-passive-mp4-or-manual-articulate-storyline-build"?"active":""}">
          Naive Passive MP4 / Manual Storyline ($42/min · 54% Retention)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Knowledge Retention Score</span>
          <strong id="kpi-retention" class="kpi-val">${t.employeeKnowledgeRetentionScorePct.toFixed(1)}%</strong>
          <span class="kpi-sub">vs 54.0% passive linear MP4 video</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">LMS SCORM 2004 / xAPI Truth</span>
          <strong id="kpi-xapi" class="kpi-val">${t.lmsScormXapiTelemetryAccuracyPct.toFixed(1)}%</strong>
          <span class="kpi-sub">${e.quizCheckpointsPerModule} inline gated quiz checkpoints</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Interactive Minute</span>
          <strong id="kpi-cost" class="kpi-val">$${t.costPerInteractiveCourseMinuteUsd.toFixed(3)} / min</strong>
          <span class="kpi-sub">vs $${t.naiveManualAuthoringCostPerMinUsd.toFixed(0)}/min manual SCORM build</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Enterprise L&amp;D Savings</span>
          <strong id="kpi-savings" class="kpi-val">+$${t.annualEnterpriseLdSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">${e.monthlyCourseMinutesProduced.toLocaleString()} course mins/mo</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Interactive SCORM &amp; Avatar Controls</h2>
          <label class="control-row">
            <span>Monthly Course Minutes Produced: <strong>${e.monthlyCourseMinutesProduced.toLocaleString()} mins/mo</strong></span>
            <input id="slider-mins" type="range" min="500" max="8000" step="500" value="${e.monthlyCourseMinutesProduced}" />
          </label>
          <label class="control-row">
            <span>Inline Quiz Checkpoints per Module: <strong>${e.quizCheckpointsPerModule} quizzes</strong></span>
            <input id="slider-quizzes" type="range" min="2" max="10" step="1" value="${e.quizCheckpointsPerModule}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-quiz" type="checkbox" ${e.enableBranchingRiveQuizAndXapiTelemetry?"checked":""} />
            <span>Enable Inline Rive Branching Quiz + SCORM/xAPI Telemetry (94.6%)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-aks" type="checkbox" ${e.routeAbove120MinsToAksMuseTalkRemotion?"checked":""} />
            <span>Route &gt;120 Mins/Mo to AKS MuseTalk + Remotion ($0.055/min)</span>
          </label>
          <div class="routing-pill">
            <strong>Active L&amp;D Compiler Stack:</strong><br/>
            <span>${o.recommendedStack}</span>
          </div>
        </aside>

        <section id="scorm-stage" class="stage-panel">
          <div class="stage-header">
            <span>Policy PDF/MD -> AKS MuseTalk Avatar + Remotion Slides + 48KB Rive Branching Quiz + SCORM 2004 / xAPI ZIP</span>
            <span>Retention: ${t.employeeKnowledgeRetentionScorePct.toFixed(1)}% · Checkpoints: ${e.quizCheckpointsPerModule} · $${t.costPerInteractiveCourseMinuteUsd.toFixed(3)}/min</span>
          </div>
          <svg id="scorm-svg" viewBox="0 0 820 340" role="img" aria-label="Enterprise Compliance & SCORM/xAPI Interactive Avatar Video Pipeline">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Stage 1: Policy AST & Avatar/Slide Stems -->
            <rect x="20" y="24" width="246" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="36" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. POLICY AST &amp; AVATAR STEMS</text>
            <rect x="36" y="70" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="94" fill="#f8fafc" font-size="11" font-weight="700">Document-to-Scenario Compiler:</text>
            <text x="48" y="114" fill="#cbd5e1" font-size="10">• Parses SOC2 / GDPR / AML PDFs into</text>
            <text x="48" y="132" fill="#cbd5e1" font-size="10">  chapter scripts + ${e.quizCheckpointsPerModule} quiz gates</text>
            <text x="48" y="152" fill="#34d399" font-size="10" font-weight="700">Generates Correct &amp; Remediation Stems</text>

            <rect x="36" y="190" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="214" fill="#a855f7" font-size="11" font-weight="700">AKS MuseTalk + Remotion Slides:</text>
            <text x="48" y="234" fill="#cbd5e1" font-size="10">• z:4 Remotion 60fps policy diagrams</text>
            <text x="48" y="252" fill="#cbd5e1" font-size="10">• z:6 MuseTalk lip-synced instructor</text>
            <text x="48" y="272" fill="#38bdf8" font-size="10" font-weight="700">$0.055/min (vs $3.20 SaaS avatar)</text>

            <!-- Stage 2: In-Player Rive Branching Quiz Checkpoint -->
            <rect x="286" y="24" width="246" height="292" rx="12" fill="#111827" stroke="${t.scormPipelineAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="302" y="52" fill="#34d399" font-size="13" font-weight="700">2. RIVE BRANCHING QUIZ GATE</text>
            <rect x="302" y="70" width="214" height="130" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="314" y="94" fill="#f8fafc" font-size="11" font-weight="700">Interactive Checkpoint #2 (03:15):</text>
            <rect x="314" y="108" width="190" height="26" rx="6" fill="#064e3b" stroke="#10b981" />
            <text x="324" y="125" fill="#ecfdf5" font-size="9.5" font-weight="700">✓ A. Report suspicious wire to Compliance</text>
            <rect x="314" y="142" width="190" height="26" rx="6" fill="#1e293b" stroke="#475569" />
            <text x="324" y="159" fill="#cbd5e1" font-size="9.5">B. Approve transfer without KYC check</text>
            <text x="314" y="188" fill="#34d399" font-size="11" font-weight="700">Retention: ${t.employeeKnowledgeRetentionScorePct.toFixed(1)}% (vs 54% passive)</text>

            <rect x="302" y="214" width="214" height="82" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="314" y="238" fill="#38bdf8" font-size="11" font-weight="700">Instant Remediation Branching:</text>
            <text x="314" y="258" fill="#cbd5e1" font-size="10">Picking Option B plays a 15s avatar</text>
            <text x="314" y="276" fill="#cbd5e1" font-size="10">explanation clip before retry</text>

            <!-- Stage 3: SCORM 2004 / xAPI LMS Package Exporter -->
            <rect x="552" y="24" width="248" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="568" y="52" fill="#c084fc" font-size="13" font-weight="700">3. SCORM 2004 &amp; xAPI COMPILER</text>
            <rect x="568" y="70" width="216" height="156" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="580" y="94" fill="#f8fafc" font-size="11" font-weight="700">Enterprise LMS Integration:</text>
            <text x="580" y="116" fill="#cbd5e1" font-size="10">1. Emits cmi.interactions.n.result &amp;</text>
            <text x="580" y="132" fill="#cbd5e1" font-size="10">   xAPI experienced/answered verbs</text>
            <text x="580" y="152" fill="#cbd5e1" font-size="10">2. Anti-skip seekbar lock until all</text>
            <text x="580" y="168" fill="#cbd5e1" font-size="10">   ${e.quizCheckpointsPerModule} checkpoints are passed</text>
            <text x="580" y="192" fill="#34d399" font-size="10" font-weight="700">Workday / Cornerstone / Moodle Ready</text>
            <text x="580" y="212" fill="#f8fafc" font-size="11" font-weight="700">Cost: $${t.costPerInteractiveCourseMinuteUsd.toFixed(3)}/min (vs $42 manual)</text>

            <rect x="568" y="242" width="216" height="54" rx="8" fill="#064e3b" />
            <text x="580" y="264" fill="#ecfdf5" font-size="11" font-weight="700">${e.monthlyCourseMinutesProduced.toLocaleString()} Mins/Mo Automated L&amp;D</text>
            <text x="580" y="284" fill="#a7f3d0" font-size="12" font-weight="700">Savings: +$${t.annualEnterpriseLdSavingsMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const a=(i,r)=>{document.querySelector(i)?.addEventListener("click",()=>{Object.assign(e,l[r].defaultInput),s()})};a("#preset-scorm","musetalk-avatar-remotion-slides-rive-scorm2004-xapi"),a("#preset-branch","cybersecurity-phishing-branching-scenario-interactive-video"),a("#preset-global","global-24-locale-onboarding-aks-avatar-scorm-factory"),a("#preset-naive","naive-passive-mp4-or-manual-articulate-storyline-build"),document.querySelector("#slider-mins")?.addEventListener("input",i=>{e.monthlyCourseMinutesProduced=Number(i.target.value),s()}),document.querySelector("#slider-quizzes")?.addEventListener("input",i=>{e.quizCheckpointsPerModule=Number(i.target.value),s()}),document.querySelector("#toggle-quiz")?.addEventListener("change",i=>{e.enableBranchingRiveQuizAndXapiTelemetry=i.target.checked,s()}),document.querySelector("#toggle-aks")?.addEventListener("change",i=>{e.routeAbove120MinsToAksMuseTalkRemotion=i.target.checked,s()})}s();

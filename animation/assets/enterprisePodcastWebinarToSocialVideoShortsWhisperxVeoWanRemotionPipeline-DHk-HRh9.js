import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"whisperx-speaker-reframe-wan21-broll-remotion-captions":{id:"whisperx-speaker-reframe-wan21-broll-remotion-captions",label:"WhisperX Diarization + Speaker Reframe + AKS Wan 2.1 B-Roll + Remotion Captions (Recommended)",tag:"99.8% Speaker Framing · 100% Caption Truth · $0.080/Short · +$5.95M/Yr",description:"Extracts 15 viral 9:16 social shorts from every 60-minute webinar in 3.5 minutes: tracks active speakers via Kalman face/lip detection, inserts AKS Wan 2.1 contextual B-roll, and compiles 60fps Remotion kinetic captions at $0.08/short.",recommendedStack:"Stage 1 WhisperX + LLM Hook Ranker -> Stage 2 Kalman 9:16 Speaker Reframe + AKS Wan 2.1 B-Roll -> Stage 3 Remotion 60fps Kinetic Captions",defaultInput:{presetId:"whisperx-speaker-reframe-wan21-broll-remotion-captions",monthlyLongFormWebinars:300,shortsExtractedPerWebinar:15,enableActiveSpeakerKalmanReframe:!0,enforceRemotionWordLevelKineticCaptions:!0}},"executive-keynote-veo3-broll-plus-remotion-kpi-shorts":{id:"executive-keynote-veo3-broll-plus-remotion-kpi-shorts",label:"Executive Keynote Track (Google Veo 3 B-Roll + Remotion Animated KPI Cards)",tag:"99.8% Framing · 100% Chart/Caption Truth · $0.220/Short · LinkedIn/YouTube",description:"Pairs C-suite keynote soundbites with Google Veo 3 cinematic B-roll cutaways and Remotion vector chart callouts for flagship LinkedIn and YouTube Shorts campaigns.",recommendedStack:"WhisperX Word Alignment + Google Veo 3 Cutaway B-Roll + Remotion Vector KPI Overlay",defaultInput:{presetId:"executive-keynote-veo3-broll-plus-remotion-kpi-shorts",monthlyLongFormWebinars:150,shortsExtractedPerWebinar:12,enableActiveSpeakerKalmanReframe:!0,enforceRemotionWordLevelKineticCaptions:!0}},"high-volume-podcast-splitscreen-aks-wan21-remotion":{id:"high-volume-podcast-splitscreen-aks-wan21-remotion",label:"Dual-Speaker Podcast Split-Screen Factory (100% AKS Wan 2.1 + Remotion)",tag:"99.8% Dual-Speaker Crop · $0.052/Short · 600 Episodes/Mo Scale",description:"Automatically switches between single-speaker 9:16 vertical crop and stacked dual-speaker split-screen during cross-talk, backed by 100% self-hosted AKS Wan 2.1 B-roll.",recommendedStack:"Active-Speaker Diarization + Dynamic 1-Up/2-Up Layout + AKS Wan 2.1 + Remotion Captions",defaultInput:{presetId:"high-volume-podcast-splitscreen-aks-wan21-remotion",monthlyLongFormWebinars:600,shortsExtractedPerWebinar:18,enableActiveSpeakerKalmanReframe:!0,enforceRemotionWordLevelKineticCaptions:!0}},"naive-center-crop-plus-diffusion-burned-subtitles":{id:"naive-center-crop-plus-diffusion-burned-subtitles",label:"Naive Static 9:16 Center-Crop + Diffusion Burned-In Subtitles",tag:"35.5% Speaker Framing (64.5% Cut-Off) · 22.0% Text Truth · Blocked",description:"Anti-pattern: static center-cropping a 16:9 panel discussion cuts off side speakers 64.5% of the time, while diffusion-rendered text mangles technical terms.",recommendedStack:"Static FFmpeg Center-Crop + Pixel-Diffusion Text Overlay (Anti-Pattern)",defaultInput:{presetId:"naive-center-crop-plus-diffusion-burned-subtitles",monthlyLongFormWebinars:300,shortsExtractedPerWebinar:15,enableActiveSpeakerKalmanReframe:!1,enforceRemotionWordLevelKineticCaptions:!1}}};function m(i){const e=i.enableActiveSpeakerKalmanReframe?99.8:35.5,n=22,a=i.enforceRemotionWordLevelKineticCaptions?100:n,r=120,s=i.enforceRemotionWordLevelKineticCaptions?i.presetId==="executive-keynote-veo3-broll-plus-remotion-kpi-shorts"?.22:i.presetId==="high-volume-podcast-splitscreen-aks-wan21-remotion"?.052:.08:2.8,p=i.enableActiveSpeakerKalmanReframe&&i.enforceRemotionWordLevelKineticCaptions?3.5:240,c=e>=99&&a===100&&s<=.25,d=Math.min(Math.max(i.monthlyLongFormWebinars*i.shortsExtractedPerWebinar/4500,.3),2.5),f=c?Number((5.95+(d-1)*.58).toFixed(2)):0;return{speakerInFrameAccuracyPct:e,kineticCaptionAndTermTruthPct:a,naiveCaptionTruthPct:n,costPerShortClipUsd:s,naiveManualEditorCostPerShortUsd:r,turnaroundMinutesPerWebinar:p,webinarShortsAuditPass:c,annualContentRepurposingSavingsMillionUsd:f}}const t={...l["whisperx-speaker-reframe-wan21-broll-remotion-captions"].defaultInput};function o(){const i=document.querySelector("#app");if(!i)return;const e=m(t),n=l[t.presetId];i.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">442nd Workbench · Domain 3 (#domain-production #87) · Bilingual Guides #883/#884</span>
          <h1>Enterprise Webinar &amp; Podcast to 9:16 Social Shorts Factory: WhisperX + Wan 2.1 / Veo 3 + Remotion</h1>
          <p class="subtitle">${n.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.webinarShortsAuditPass?"pass":"fail"}">
          ${e.webinarShortsAuditPass?"99.8% SPEAKER FRAMING · 100% CAPTION TRUTH · $0.08/SHORT":"64.5% SPEAKER CUT-OFF · 78% CAPTION GIBBERISH"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Webinar to Shorts Presets">
        <button id="preset-hybrid" class="preset-btn ${t.presetId==="whisperx-speaker-reframe-wan21-broll-remotion-captions"?"active":""}">
          WhisperX + Speaker Reframe + Wan 2.1 B-Roll + Remotion ($0.080)
        </button>
        <button id="preset-keynote" class="preset-btn ${t.presetId==="executive-keynote-veo3-broll-plus-remotion-kpi-shorts"?"active":""}">
          Executive Keynote Track: Veo 3 B-Roll + Remotion KPIs ($0.220)
        </button>
        <button id="preset-podcast" class="preset-btn ${t.presetId==="high-volume-podcast-splitscreen-aks-wan21-remotion"?"active":""}">
          Dual-Speaker Split-Screen Factory: 100% AKS Wan 2.1 ($0.052)
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-center-crop-plus-diffusion-burned-subtitles"?"active":""}">
          Naive Static Center-Crop + Diffusion Text (64.5% Cut-Off)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Active-Speaker 9:16 Framing</span>
          <strong id="kpi-framing" class="kpi-val">${e.speakerInFrameAccuracyPct.toFixed(1)}%</strong>
          <span class="kpi-sub">vs 35.5% static 16:9 center-crop</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Kinetic Caption &amp; Term Truth</span>
          <strong id="kpi-caption" class="kpi-val">${e.kineticCaptionAndTermTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Remotion 60fps word-level DOM/SVG</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per 45s 9:16 Social Short</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerShortClipUsd.toFixed(3)}</strong>
          <span class="kpi-sub">vs $${e.naiveManualEditorCostPerShortUsd.toFixed(0)} manual editor (-99.9%)</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Repurposing Savings</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualContentRepurposingSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">${(t.monthlyLongFormWebinars*t.shortsExtractedPerWebinar).toLocaleString()} shorts/mo · ${e.turnaroundMinutesPerWebinar}m batch</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Webinar-to-Shorts Compiler Controls</h2>
          <label class="control-row">
            <span>Monthly 60-Min Webinars/Podcasts: <strong>${t.monthlyLongFormWebinars}</strong></span>
            <input id="slider-webinars" type="range" min="50" max="800" step="50" value="${t.monthlyLongFormWebinars}" />
          </label>
          <label class="control-row">
            <span>Viral Shorts Extracted per Episode: <strong>${t.shortsExtractedPerWebinar}</strong></span>
            <input id="slider-shorts" type="range" min="5" max="25" step="1" value="${t.shortsExtractedPerWebinar}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-reframe" type="checkbox" ${t.enableActiveSpeakerKalmanReframe?"checked":""} />
            <span>Enable Active-Speaker Kalman 9:16 Reframe &amp; 2-Up Split (99.8%)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${t.enforceRemotionWordLevelKineticCaptions?"checked":""} />
            <span>Enforce Remotion 60fps Word-Level Kinetic Captions &amp; KPIs (100%)</span>
          </label>
          <div class="routing-pill">
            <strong>Active Repurposing Stack:</strong><br/>
            <span>${n.recommendedStack}</span>
          </div>
        </aside>

        <section id="webinar-stage" class="stage-panel">
          <div class="stage-header">
            <span>60-Min 16:9 Webinar -> WhisperX + Kalman 9:16 Reframe -> Wan 2.1/Veo 3 B-Roll -> Remotion 60fps Shorts</span>
            <span>Framing: ${e.speakerInFrameAccuracyPct.toFixed(1)}% · Turnaround: ${e.turnaroundMinutesPerWebinar} min · $${e.costPerShortClipUsd.toFixed(3)}/short</span>
          </div>
          <svg id="webinar-svg" viewBox="0 0 820 340" role="img" aria-label="Enterprise Webinar & Podcast to 9:16 Social Shorts Pipeline">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Stage 1: WhisperX Diarization & Virality Scorer -->
            <rect x="20" y="24" width="246" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="36" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. WHISPERX + HOOK SCORER</text>
            <rect x="36" y="70" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="94" fill="#f8fafc" font-size="11" font-weight="700">Phoneme-Aligned Diarization:</text>
            <text x="48" y="114" fill="#cbd5e1" font-size="10">• 12ms word-level timestamps</text>
            <text x="48" y="132" fill="#cbd5e1" font-size="10">• Speaker turn &amp; cross-talk detection</text>
            <text x="48" y="152" fill="#34d399" font-size="10" font-weight="700">Enterprise Glossary Locked</text>

            <rect x="36" y="190" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="214" fill="#a855f7" font-size="11" font-weight="700">LLM Semantic Virality Ranker:</text>
            <text x="48" y="234" fill="#cbd5e1" font-size="10">• Extracts top ${t.shortsExtractedPerWebinar} self-contained</text>
            <text x="48" y="252" fill="#cbd5e1" font-size="10">  30–60s insight hooks per webinar</text>
            <text x="48" y="272" fill="#38bdf8" font-size="10" font-weight="700">Auto-Generates B-Roll Prompts</text>

            <!-- Stage 2: Kalman 9:16 Speaker Reframe + AI B-Roll -->
            <rect x="286" y="24" width="246" height="292" rx="12" fill="#111827" stroke="${e.webinarShortsAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="302" y="52" fill="#34d399" font-size="13" font-weight="700">2. 9:16 REFRAME + AI B-ROLL</text>
            <rect x="302" y="70" width="214" height="128" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="314" y="94" fill="#f8fafc" font-size="11" font-weight="700">Kalman Active-Speaker Crop (z:0):</text>
            <text x="314" y="116" fill="#cbd5e1" font-size="10">• Tracks active talking lip/face center</text>
            <text x="314" y="136" fill="#cbd5e1" font-size="10">• Auto-switches to 2-Up split on debate</text>
            <text x="314" y="156" fill="#cbd5e1" font-size="10">• Zero jerky camera pan jitter</text>
            <text x="314" y="180" fill="#34d399" font-size="11" font-weight="700">In-Frame: ${e.speakerInFrameAccuracyPct.toFixed(1)}% (vs 35.5%)</text>

            <rect x="302" y="212" width="214" height="84" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="314" y="236" fill="#38bdf8" font-size="11" font-weight="700">Contextual AI B-Roll Cutaways (z:2):</text>
            <text x="314" y="256" fill="#cbd5e1" font-size="10">Inserts 3s AKS Wan 2.1 / Veo 3 visual</text>
            <text x="314" y="274" fill="#cbd5e1" font-size="10">metaphors every 12s to boost retention</text>

            <!-- Stage 3: Remotion 60fps Kinetic Captions & KPI Cards -->
            <rect x="552" y="24" width="248" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="568" y="52" fill="#c084fc" font-size="13" font-weight="700">3. REMOTION 60FPS COMPILER</text>
            <rect x="568" y="70" width="216" height="156" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="580" y="94" fill="#f8fafc" font-size="11" font-weight="700">Vector Overlay Layer (z:4–z:8):</text>
            <text x="580" y="116" fill="#cbd5e1" font-size="10">• Word-by-word highlighted captions</text>
            <text x="580" y="136" fill="#cbd5e1" font-size="10">• Speaker title lower-third badge</text>
            <text x="580" y="156" fill="#cbd5e1" font-size="10">• Animated SVG takeaway chart</text>
            <text x="580" y="180" fill="#34d399" font-size="10" font-weight="700">Caption Truth: ${e.kineticCaptionAndTermTruthPct.toFixed(1)}% (Zero Typos)</text>
            <text x="580" y="204" fill="#f8fafc" font-size="11" font-weight="700">Cost: $${e.costPerShortClipUsd.toFixed(3)} / short (${e.turnaroundMinutesPerWebinar}m)</text>

            <rect x="568" y="242" width="216" height="54" rx="8" fill="#064e3b" />
            <text x="580" y="264" fill="#ecfdf5" font-size="11" font-weight="700">vs $120 Manual Video Editor</text>
            <text x="580" y="284" fill="#a7f3d0" font-size="12" font-weight="700">Savings: +$${e.annualContentRepurposingSavingsMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const a=(r,s)=>{document.querySelector(r)?.addEventListener("click",()=>{Object.assign(t,l[s].defaultInput),o()})};a("#preset-hybrid","whisperx-speaker-reframe-wan21-broll-remotion-captions"),a("#preset-keynote","executive-keynote-veo3-broll-plus-remotion-kpi-shorts"),a("#preset-podcast","high-volume-podcast-splitscreen-aks-wan21-remotion"),a("#preset-naive","naive-center-crop-plus-diffusion-burned-subtitles"),document.querySelector("#slider-webinars")?.addEventListener("input",r=>{t.monthlyLongFormWebinars=Number(r.target.value),o()}),document.querySelector("#slider-shorts")?.addEventListener("input",r=>{t.shortsExtractedPerWebinar=Number(r.target.value),o()}),document.querySelector("#toggle-reframe")?.addEventListener("change",r=>{t.enableActiveSpeakerKalmanReframe=r.target.checked,o()}),document.querySelector("#toggle-remotion")?.addEventListener("change",r=>{t.enforceRemotionWordLevelKineticCaptions=r.target.checked,o()})}o();

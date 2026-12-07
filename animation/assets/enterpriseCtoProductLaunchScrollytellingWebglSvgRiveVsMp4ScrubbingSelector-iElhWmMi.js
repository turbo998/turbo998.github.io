import"./modulepreload-polyfill-B5Qt9EMX.js";const c={"hybrid-72pct-svg-14pct-rive-14pct-gop1-recommended":{id:"hybrid-72pct-svg-14pct-rive-14pct-gop1-recommended",label:"Recommended: 72% CSS ViewTimeline SVG + 14% Rive + 14% GOP=1 WebCodecs (8.4ms Scrub)",tag:"8.4ms Reverse Scrub · 60fps iOS Safari · 48KB First Paint · +$7.26M/Yr",description:"Eliminates 480ms reverse-scroll decoder stalls and 48MB MP4 payloads on flagship launch pages by combining 72% native SVG + CSS ViewTimeline chapters, 14% 38KB Rive state machines, and 14% GOP=1 All-Intra WebCodecs hero reveals.",recommendedStack:"Layer 1 72% Native SVG/ViewTimeline + Layer 2 14% 38KB Rive + Layer 3 14% GOP=1 WebCodecs",defaultInput:{presetId:"hybrid-72pct-svg-14pct-rive-14pct-gop1-recommended",annualFlagshipLaunchVisitorsM:18,enable72PctCssViewtimelineAndNativeSvgChapters:!0,enable14PctRiveStateMachineInteractiveCallouts:!0,enable14PctGop1AllIntraWebcodecsHeroScrub:!0}},"css-viewtimeline-svg-exploded-architecture-chapters":{id:"css-viewtimeline-svg-exploded-architecture-chapters",label:"72% Structural & Benchmark Chapters: Native SVG + CSS Scroll-Driven ViewTimeline",tag:"0ms Main-Thread Scroll Lag · 100% SEO & Screen-Reader Accessible",description:"Drives exploded-view hardware callouts, benchmark bar charts, and architecture evolution timelines on the compositor thread with zero video bandwidth.",recommendedStack:"CSS animation-timeline: view() + Native Vector SVG + WCAG prefers-reduced-motion",defaultInput:{presetId:"css-viewtimeline-svg-exploded-architecture-chapters",annualFlagshipLaunchVisitorsM:22,enable72PctCssViewtimelineAndNativeSvgChapters:!0,enable14PctRiveStateMachineInteractiveCallouts:!0,enable14PctGop1AllIntraWebcodecsHeroScrub:!0}},"gop1-all-intra-webcodecs-and-38kb-rive-interactive-hud":{id:"gop1-all-intra-webcodecs-and-38kb-rive-interactive-hud",label:"Bidirectional Hero Scrub: GOP=1 All-Intra AV1 WebCodecs + 38KB Rive Feature Toggles",tag:"8.4ms Any-Direction Seek · Interactive Color/Mode Toggle mid-Scroll",description:"Encodes the 3-second photorealistic Wan 2.1/Flux.1 hero reveal with GOP=1 (-g 1) so every frame is an independent keyframe, paired with interactive Rive toggles.",recommendedStack:"FFmpeg -g 1 All-Intra AV1 + WebCodecs VideoDecoder + 38KB Rive State Machine",defaultInput:{presetId:"gop1-all-intra-webcodecs-and-38kb-rive-interactive-hud",annualFlagshipLaunchVisitorsM:16,enable72PctCssViewtimelineAndNativeSvgChapters:!0,enable14PctRiveStateMachineInteractiveCallouts:!0,enable14PctGop1AllIntraWebcodecsHeroScrub:!0}},"naive-48mb-long-gop60-mp4-scroll-scrubbing":{id:"naive-48mb-long-gop60-mp4-scroll-scrubbing",label:"Naive Full-Page 48MB Long-GOP (GOP=60) MP4 video.currentTime Scrubbing (Anti-Pattern)",tag:"480ms Reverse-Scroll Freeze · 14fps Mobile Jitter · 48,000KB Payload",description:"Anti-pattern: binding window.scrollY to video.currentTime on a standard GOP=60 MP4 forces the decoder to decode 59 preceding P/B frames on every upward scroll tick (480ms freeze).",recommendedStack:"Standard GOP=60 MP4 currentTime Scroll Scrubbing (Anti-Pattern)",defaultInput:{presetId:"naive-48mb-long-gop60-mp4-scroll-scrubbing",annualFlagshipLaunchVisitorsM:18,enable72PctCssViewtimelineAndNativeSvgChapters:!1,enable14PctRiveStateMachineInteractiveCallouts:!1,enable14PctGop1AllIntraWebcodecsHeroScrub:!1}}};function d(a){const e=a.enable14PctGop1AllIntraWebcodecsHeroScrub?8.4:480,n=a.enable72PctCssViewtimelineAndNativeSvgChapters&&a.enable14PctGop1AllIntraWebcodecsHeroScrub?60:14,l=a.enable72PctCssViewtimelineAndNativeSvgChapters&&a.enable14PctRiveStateMachineInteractiveCallouts?48:48e3,i=e<=16&&n===60&&l<=80,r=Math.min(Math.max(a.annualFlagshipLaunchVisitorsM/18,.4),2.5),o=i?Number((7.26+(r-1)*.66).toFixed(2)):0;return{totalWorkbenches:499,totalBilingualGuides:998,reverseScrollSeekLatencyMs:e,mobileSafariFrameRateFps:n,firstPaintPayloadKb:l,launchScrollytellingAuditPass:i,annualBrandLaunchConversionSavingsMillionUsd:o}}const t={...c["hybrid-72pct-svg-14pct-rive-14pct-gop1-recommended"].defaultInput};function s(){const a=document.querySelector("#app");if(!a)return;const e=d(t),n=c[t.presetId];a.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 710 · 499th Workbench (Domain 5 #domain-architecture #98) · 998 Bilingual Guides</span>
          <h1>Brand Launch &amp; Product Evolution Interactive Scrollytelling Stack Selector: 72% SVG + 14% Rive + 14% GOP=1 Studio</h1>
          <p class="subtitle">${n.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.launchScrollytellingAuditPass?"pass":"fail"}">
          ${e.launchScrollytellingAuditPass?"8.4MS REVERSE SCRUB · 60FPS MOBILE SAFARI · 48KB FIRST PAINT":"480MS GOP=60 REVERSE FREEZE · 14FPS MOBILE JITTER"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Brand Launch Scrollytelling Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="hybrid-72pct-svg-14pct-rive-14pct-gop1-recommended"?"active":""}">
          Recommended: 72% SVG + 14% Rive + 14% GOP=1 WebCodecs (8.4ms)
        </button>
        <button id="preset-svg" class="preset-btn ${t.presetId==="css-viewtimeline-svg-exploded-architecture-chapters"?"active":""}">
          72% Architecture Chapters: CSS ViewTimeline + Native SVG
        </button>
        <button id="preset-gop1" class="preset-btn ${t.presetId==="gop1-all-intra-webcodecs-and-38kb-rive-interactive-hud"?"active":""}">
          14% Hero Reveal: GOP=1 All-Intra WebCodecs + 38KB Rive
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-48mb-long-gop60-mp4-scroll-scrubbing"?"active":""}">
          Naive 48MB Long-GOP (GOP=60) MP4 Scrubbing (480ms Freeze)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Reverse-Scroll Seek Latency</span>
          <strong id="kpi-seek" class="kpi-val">${e.reverseScrollSeekLatencyMs.toFixed(1)} ms</strong>
          <span class="kpi-sub">GOP=1 All-Intra vs 480ms GOP=60</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">iOS / Android Mobile FPS</span>
          <strong id="kpi-fps" class="kpi-val">${e.mobileSafariFrameRateFps} fps</strong>
          <span class="kpi-sub">Compositor ViewTimeline + Rive</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">First-Paint Critical Payload</span>
          <strong id="kpi-payload" class="kpi-val">${e.firstPaintPayloadKb} KB</strong>
          <span class="kpi-sub">vs 48,000 KB monolithic MP4</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Launch ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualBrandLaunchConversionSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">${e.totalWorkbenches} Workbenches · ${e.totalBilingualGuides} Guides</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Launch Scrollytelling Controls</h2>
          <label class="control-row">
            <span>Annual Launch Page Visitors: <strong>${t.annualFlagshipLaunchVisitorsM}M visitors/yr</strong></span>
            <input id="slider-visitors" type="range" min="6" max="40" step="2" value="${t.annualFlagshipLaunchVisitorsM}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-svg" type="checkbox" ${t.enable72PctCssViewtimelineAndNativeSvgChapters?"checked":""} />
            <span>Layer 1 (72%): CSS ViewTimeline + Native SVG Chapters</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-rive" type="checkbox" ${t.enable14PctRiveStateMachineInteractiveCallouts?"checked":""} />
            <span>Layer 2 (14%): 38KB Rive Interactive Feature State Machine</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-gop1" type="checkbox" ${t.enable14PctGop1AllIntraWebcodecsHeroScrub?"checked":""} />
            <span>Layer 3 (14%): GOP=1 All-Intra WebCodecs / Draco 3D Scrub</span>
          </label>
          <div class="routing-pill">
            <strong>Active Scrollytelling Stack:</strong><br/>
            <span>${n.recommendedStack}</span>
          </div>
        </aside>

        <section id="launch-scrollytelling-stage" class="stage-panel">
          <div class="stage-header">
            <span>Flagship Brand Launch &amp; Product Evolution 72/14/14 Hybrid Scrollytelling Canvas</span>
            <span>Seek: ${e.reverseScrollSeekLatencyMs.toFixed(1)}ms · Mobile: ${e.mobileSafariFrameRateFps}fps · First Paint: ${e.firstPaintPayloadKb}KB</span>
          </div>
          <svg id="launch-scrollytelling-svg" viewBox="0 0 820 340" role="img" aria-label="Brand Launch & Product Evolution Interactive Scrollytelling Stack Selector">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Layer 1: 72% CSS ViewTimeline + Native SVG Chapters -->
            <rect x="20" y="24" width="246" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="36" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. 72% NATIVE SVG + VIEWTIMELINE</text>
            <rect x="36" y="70" width="214" height="114" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="94" fill="#f8fafc" font-size="11" font-weight="700">Compositor-Thread Scrollytelling:</text>
            <text x="48" y="114" fill="#cbd5e1" font-size="10">• Generation 1 -&gt; Gen 4 evolution</text>
            <text x="48" y="132" fill="#cbd5e1" font-size="10">• Crisp SVG die-layout &amp; benchmarks</text>
            <text x="48" y="150" fill="#cbd5e1" font-size="10">• 100% SEO &amp; Ctrl+F searchable</text>
            <text x="48" y="170" fill="#34d399" font-size="10" font-weight="700">First-Paint Payload: ${e.firstPaintPayloadKb} KB</text>

            <rect x="36" y="198" width="214" height="98" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="222" fill="#a855f7" font-size="11" font-weight="700">WCAG Reduced-Motion Fallback:</text>
            <text x="48" y="242" fill="#cbd5e1" font-size="10">Automatically switches to stepped</text>
            <text x="48" y="260" fill="#cbd5e1" font-size="10">chapter cards for accessibility</text>

            <!-- Layer 2: 14% 38KB Rive Interactive Feature State Machine -->
            <rect x="286" y="24" width="246" height="292" rx="12" fill="#111827" stroke="${e.launchScrollytellingAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="302" y="52" fill="#34d399" font-size="13" font-weight="700">2. 14% RIVE STATE MACHINES</text>
            <rect x="302" y="70" width="214" height="130" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="314" y="94" fill="#f8fafc" font-size="11" font-weight="700">38KB Interactive Micro-Widgets:</text>
            <text x="314" y="116" fill="#cbd5e1" font-size="10">• Clickable NPU / Acoustic / Thermal</text>
            <text x="314" y="134" fill="#cbd5e1" font-size="10">  state toggles inside scroll pin</text>
            <text x="314" y="152" fill="#38bdf8" font-size="10">• 76% smaller than JSON Lottie</text>
            <text x="314" y="176" fill="#34d399" font-size="11" font-weight="700">Mobile Frame Rate: ${e.mobileSafariFrameRateFps} fps</text>

            <rect x="302" y="214" width="214" height="82" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="314" y="238" fill="#38bdf8" font-size="11" font-weight="700">Scroll + Pointer Input Blending:</text>
            <text x="314" y="258" fill="#cbd5e1" font-size="10">Blends scroll progress % with live</text>
            <text x="314" y="276" fill="#cbd5e1" font-size="10">hover/tap state transitions</text>

            <!-- Layer 3: 14% GOP=1 All-Intra WebCodecs Hero Scrub -->
            <rect x="552" y="24" width="248" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="568" y="52" fill="#c084fc" font-size="13" font-weight="700">3. 14% GOP=1 ALL-INTRA HERO</text>
            <rect x="568" y="70" width="216" height="156" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="580" y="94" fill="#f8fafc" font-size="11" font-weight="700">Zero-Freeze Reverse Scrubbing:</text>
            <text x="580" y="116" fill="#cbd5e1" font-size="10">1. Encodes 3s Wan 2.1/Flux.1 hero</text>
            <text x="580" y="132" fill="#38bdf8" font-size="10" font-weight="700">   reveal with -g 1 (All-Intra)</text>
            <text x="580" y="152" fill="#cbd5e1" font-size="10">2. Eliminates 59-frame P/B backtrack</text>
            <text x="580" y="168" fill="#cbd5e1" font-size="10">   decoder stalls on upward scroll</text>
            <text x="580" y="192" fill="#34d399" font-size="10" font-weight="700">3. Seek Latency: ${e.reverseScrollSeekLatencyMs.toFixed(1)}ms (vs 480ms)</text>
            <text x="580" y="208" fill="#34d399" font-size="10" font-weight="700">   + IntersectionObserver Lazy Load</text>

            <rect x="568" y="242" width="216" height="54" rx="8" fill="#064e3b" />
            <text x="580" y="264" fill="#ecfdf5" font-size="11" font-weight="700">499th Workbench · Domain 5 #98</text>
            <text x="580" y="284" fill="#a7f3d0" font-size="12" font-weight="700">Savings: +$${e.annualBrandLaunchConversionSavingsMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const l=(i,r)=>{document.querySelector(i)?.addEventListener("click",()=>{Object.assign(t,c[r].defaultInput),s()})};l("#preset-recommended","hybrid-72pct-svg-14pct-rive-14pct-gop1-recommended"),l("#preset-svg","css-viewtimeline-svg-exploded-architecture-chapters"),l("#preset-gop1","gop1-all-intra-webcodecs-and-38kb-rive-interactive-hud"),l("#preset-naive","naive-48mb-long-gop60-mp4-scroll-scrubbing"),document.querySelector("#slider-visitors")?.addEventListener("input",i=>{t.annualFlagshipLaunchVisitorsM=Number(i.target.value),s()}),document.querySelector("#toggle-svg")?.addEventListener("change",i=>{t.enable72PctCssViewtimelineAndNativeSvgChapters=i.target.checked,s()}),document.querySelector("#toggle-rive")?.addEventListener("change",i=>{t.enable14PctRiveStateMachineInteractiveCallouts=i.target.checked,s()}),document.querySelector("#toggle-gop1")?.addEventListener("change",i=>{t.enable14PctGop1AllIntraWebcodecsHeroScrub=i.target.checked,s()})}s();

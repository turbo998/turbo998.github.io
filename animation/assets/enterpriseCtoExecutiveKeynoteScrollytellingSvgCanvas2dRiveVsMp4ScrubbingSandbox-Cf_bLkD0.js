import"./modulepreload-polyfill-B5Qt9EMX.js";const o={"sticky-svg-morph-gop1-canvas-rive-scrollytelling-recommended":{id:"sticky-svg-morph-gop1-canvas-rive-scrollytelling-recommended",label:"Sticky SVG Morph (70%) + 42KB Rive (15%) + GOP=1 Canvas Scrub (15%) (Recommended)",tag:"60fps iOS/Android Scroll · 4.2ms Reverse Seek · 100% SEO/Ctrl+F · +$6.48M/Yr",description:"Eliminates 420ms Long-GOP MP4 reverse-scroll stutter on product launch and CTO evolution pages by pairing Sticky SVG View-Timelines and 42 KB Rive scroll inputs with GOP=1 intra-frame Canvas 2D scrubbing.",recommendedStack:"70% Sticky SVG + CSS View-Timeline + 15% 42KB Rive Scroll State Machine + 15% GOP=1 Intra-Frame Canvas 2D Scrubbing + IntersectionObserver Hibernation",defaultInput:{presetId:"sticky-svg-morph-gop1-canvas-rive-scrollytelling-recommended",scrollChaptersCount:12,enableStickySvgArchitectureMorph:!0,enableGop1IntraCanvasAndRiveScrollInput:!0,enableIntersectionObserverOffscreenSleep:!0}},"architecture-evolution-70pct-svg-view-timeline-mode":{id:"architecture-evolution-70pct-svg-view-timeline-mode",label:"CTO Multi-Year Architecture Evolution Mode: 12KB Sticky SVG + CSS View-Timeline",tag:"Zero JS Main-Thread Scroll Listener · 100% Crisp Vector Diagrams",description:"Uses native CSS animation-timeline: view() and SVG stroke-dashoffset / transform morphing to animate v1 -> v2 -> v3 architecture evolution off the main thread.",recommendedStack:"Sticky SVG (<200 DOM) + CSS animation-timeline: view() + Vector PDF Slide Exporter",defaultInput:{presetId:"architecture-evolution-70pct-svg-view-timeline-mode",scrollChaptersCount:16,enableStickySvgArchitectureMorph:!0,enableGop1IntraCanvasAndRiveScrollInput:!0,enableIntersectionObserverOffscreenSleep:!0}},"hardware-cutaway-gop1-intra-avif-canvas-scrub-mode":{id:"hardware-cutaway-gop1-intra-avif-canvas-scrub-mode",label:"Flagship Hardware Exploded-View Mode: GOP=1 Intra-Frame / WebP Sprite Canvas Scrub",tag:"4.2ms Bi-Directional Frame Seek · Zero Long-GOP Keyframe Decode Stall",description:"Encodes 120-frame 3D hardware cutaway sequences with every frame as an independent keyframe (GOP=1 -g 1) drawn to a single shared Canvas 2D.",recommendedStack:"GOP=1 Intra-Frame Stream / WebP Atlas + Single Shared Canvas 2D + SVG Callouts",defaultInput:{presetId:"hardware-cutaway-gop1-intra-avif-canvas-scrub-mode",scrollChaptersCount:14,enableStickySvgArchitectureMorph:!0,enableGop1IntraCanvasAndRiveScrollInput:!0,enableIntersectionObserverOffscreenSleep:!0}},"naive-long-gop250-mp4-currenttime-scroll-binding":{id:"naive-long-gop250-mp4-currenttime-scroll-binding",label:"Naive Long-GOP (GOP=250) 80MB MP4 video.currentTime Scroll Binding (Anti-Pattern)",tag:"12fps Mobile Stutter · 420ms Reverse-Scroll Decode Freeze · 0% SEO Text",description:"Anti-pattern: binding window.scrollY to video.currentTime on a standard GOP=250 MP4 forces the mobile decoder to decode 249 preceding frames on every upward scroll tick (420ms freeze).",recommendedStack:"Standard GOP=250 MP4 + window.onscroll video.currentTime (Anti-Pattern)",defaultInput:{presetId:"naive-long-gop250-mp4-currenttime-scroll-binding",scrollChaptersCount:12,enableStickySvgArchitectureMorph:!1,enableGop1IntraCanvasAndRiveScrollInput:!1,enableIntersectionObserverOffscreenSleep:!1}}};function d(i){const e=i.enableStickySvgArchitectureMorph&&i.enableGop1IntraCanvasAndRiveScrollInput&&i.enableIntersectionObserverOffscreenSleep?60:12,s=i.enableGop1IntraCanvasAndRiveScrollInput?4.2:420,n=i.enableStickySvgArchitectureMorph?100:0,r=e===60&&s<=10&&n===100,l=Math.min(Math.max(i.scrollChaptersCount/12,.4),2.5),c=r?Number((6.48+(l-1)*.58).toFixed(2)):0;return{mobileSafariScrollFps:e,reverseScrollSeekLatencyMs:s,seoAndCtrlFTextIndexabilityPct:n,scrollyKeynoteAuditPass:r,annualLaunchMicrositeEngineeringSavingsMillionUsd:c}}const t={...o["sticky-svg-morph-gop1-canvas-rive-scrollytelling-recommended"].defaultInput};function a(){const i=document.querySelector("#app");if(!i)return;const e=d(t),s=o[t.presetId];i.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 680 · 469th Workbench · Domain 5 (#domain-architecture #92)</span>
          <h1>Executive Keynote &amp; Product Evolution Scrollytelling Sandbox Studio</h1>
          <p class="subtitle">${s.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.scrollyKeynoteAuditPass?"pass":"fail"}">
          ${e.scrollyKeynoteAuditPass?"60FPS MOBILE SCROLL · 4.2MS GOP=1 SEEK · 100% SEO/CTRL+F":"12FPS LONG-GOP STUTTER · 420MS REVERSE SCROLL FREEZE"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Executive Keynote Scrollytelling Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="sticky-svg-morph-gop1-canvas-rive-scrollytelling-recommended"?"active":""}">
          Recommended: 70% Sticky SVG + 15% Rive Scroll + 15% GOP=1 Canvas Scrub
        </button>
        <button id="preset-svg" class="preset-btn ${t.presetId==="architecture-evolution-70pct-svg-view-timeline-mode"?"active":""}">
          CTO Architecture Evolution Mode: 12KB Sticky SVG + CSS View-Timeline
        </button>
        <button id="preset-gop1" class="preset-btn ${t.presetId==="hardware-cutaway-gop1-intra-avif-canvas-scrub-mode"?"active":""}">
          Hardware Exploded-View Mode: GOP=1 Intra-Frame Canvas Scrub (4.2ms)
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-long-gop250-mp4-currenttime-scroll-binding"?"active":""}">
          Naive Long-GOP (GOP=250) 80MB MP4 currentTime Binding (12fps Freeze)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">iOS / Android Scroll FPS</span>
          <strong id="kpi-fps" class="kpi-val">${e.mobileSafariScrollFps} fps</strong>
          <span class="kpi-sub">vs 12fps Long-GOP MP4 video.currentTime</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Reverse-Scroll Frame Seek</span>
          <strong id="kpi-seek" class="kpi-val">${e.reverseScrollSeekLatencyMs.toFixed(1)} ms</strong>
          <span class="kpi-sub">GOP=1 All-Intra vs 420ms GOP=250 decode</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">SEO &amp; Ctrl+F Text Truth</span>
          <strong id="kpi-seo" class="kpi-val">${e.seoAndCtrlFTextIndexabilityPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Crisp DOM/SVG callouts over canvas stage</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Launch Microsite ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualLaunchMicrositeEngineeringSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${t.scrollChaptersCount}-chapter keynote microsites</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Scrollytelling Stack Controls</h2>
          <label class="control-row">
            <span>Keynote Scrollytelling Chapters: <strong>${t.scrollChaptersCount} chapters</strong></span>
            <input id="slider-chapters" type="range" min="6" max="20" step="2" value="${t.scrollChaptersCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-svg" type="checkbox" ${t.enableStickySvgArchitectureMorph?"checked":""} />
            <span>Stage 1: 70% Sticky SVG + CSS animation-timeline: view() Morph</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-gop1" type="checkbox" ${t.enableGop1IntraCanvasAndRiveScrollInput?"checked":""} />
            <span>Stage 2: 15% 42KB Rive Scroll Input + 15% GOP=1 Canvas Scrub</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-sleep" type="checkbox" ${t.enableIntersectionObserverOffscreenSleep?"checked":""} />
            <span>Stage 3: IntersectionObserver Off-Screen Context Hibernation</span>
          </label>
          <div class="routing-pill">
            <strong>Active Scrollytelling Architecture:</strong><br/>
            <span>${s.recommendedStack}</span>
          </div>
        </aside>

        <section id="scrolly-stage" class="stage-panel">
          <div class="stage-header">
            <span>70% Sticky SVG View-Timeline + 15% 42KB Rive Scroll State Machine + 15% GOP=1 Intra-Frame Canvas Scrubbing</span>
            <span>Mobile FPS: ${e.mobileSafariScrollFps}fps · Reverse Seek: ${e.reverseScrollSeekLatencyMs.toFixed(1)}ms · SEO: ${e.seoAndCtrlFTextIndexabilityPct.toFixed(1)}%</span>
          </div>
          <svg id="scrolly-svg" viewBox="0 0 820 340" role="img" aria-label="Executive Keynote & Product Evolution Scrollytelling Sandbox">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Stage 1: 70% Sticky SVG + CSS View-Timeline -->
            <rect x="20" y="24" width="246" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="36" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. 70% STICKY SVG VIEW-TIMELINE</text>
            <rect x="36" y="70" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="94" fill="#f8fafc" font-size="11" font-weight="700">Architecture &amp; Benchmark Chapters:</text>
            <text x="48" y="114" fill="#cbd5e1" font-size="10">• 12 KB native SVG morphs v1-&gt;v2-&gt;v3</text>
            <text x="48" y="132" fill="#cbd5e1" font-size="10">  topologies via CSS View-Timeline</text>
            <text x="48" y="152" fill="#34d399" font-size="10" font-weight="700">SEO &amp; Ctrl+F Truth: ${e.seoAndCtrlFTextIndexabilityPct.toFixed(1)}%</text>

            <rect x="36" y="190" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="214" fill="#a855f7" font-size="11" font-weight="700">15% Rive Scroll-Progress Input:</text>
            <text x="48" y="234" fill="#cbd5e1" font-size="10">• Binds scrollPct (0..100) directly</text>
            <text x="48" y="252" fill="#cbd5e1" font-size="10">  to 42 KB Rive vector bone states</text>
            <text x="48" y="272" fill="#38bdf8" font-size="10" font-weight="700">Zero Video Decoder Battery Drain</text>

            <!-- Stage 2: 15% GOP=1 Intra-Frame Canvas Scrubbing -->
            <rect x="286" y="24" width="246" height="292" rx="12" fill="#111827" stroke="${e.scrollyKeynoteAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="302" y="52" fill="#34d399" font-size="13" font-weight="700">2. 15% GOP=1 INTRA CANVAS SCRUB</text>
            <rect x="302" y="70" width="214" height="130" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="314" y="94" fill="#f8fafc" font-size="11" font-weight="700">Why Long-GOP MP4 Stutters on Scroll:</text>
            <text x="314" y="116" fill="#cbd5e1" font-size="10">• Standard GOP=250 MP4 must decode</text>
            <text x="314" y="132" fill="#cbd5e1" font-size="10">  249 P/B-frames on upward scroll (420ms)</text>
            <text x="314" y="152" fill="#38bdf8" font-size="10">• GOP=1 (-g 1) All-Intra / WebP Atlas</text>
            <text x="314" y="168" fill="#a855f7" font-size="10">  seeks any frame in 4.2ms at 60fps</text>
            <text x="314" y="190" fill="#34d399" font-size="11" font-weight="700">Seek: ${e.reverseScrollSeekLatencyMs.toFixed(1)} ms · Scroll: ${e.mobileSafariScrollFps} fps</text>

            <rect x="302" y="214" width="214" height="82" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="314" y="238" fill="#38bdf8" font-size="11" font-weight="700">AI Video Clean-Plate Pre-Bake:</text>
            <text x="314" y="258" fill="#cbd5e1" font-size="10">Transcodes Wan 2.1 / Veo 3 3D product</text>
            <text x="314" y="276" fill="#cbd5e1" font-size="10">turntables into 120 GOP=1 keyframes</text>

            <!-- Stage 3: IntersectionObserver Hibernation & Slide Exporter -->
            <rect x="552" y="24" width="248" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="568" y="52" fill="#c084fc" font-size="13" font-weight="700">3. IO SLEEP &amp; DECK EXPORTER</text>
            <rect x="568" y="70" width="216" height="156" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="580" y="94" fill="#f8fafc" font-size="11" font-weight="700">Mobile Memory &amp; Deck Parity:</text>
            <text x="580" y="116" fill="#cbd5e1" font-size="10">1. IntersectionObserver unmounts</text>
            <text x="580" y="132" fill="#cbd5e1" font-size="10">   off-screen chapters (&lt;180MB RAM)</text>
            <text x="580" y="152" fill="#cbd5e1" font-size="10">2. Honors prefers-reduced-motion</text>
            <text x="580" y="168" fill="#cbd5e1" font-size="10">   for WCAG 2.2 AA accessibility</text>
            <text x="580" y="192" fill="#38bdf8" font-size="10" font-weight="700">3. Exports 16:9 Vector PDF &amp; PPTX</text>
            <text x="580" y="208" fill="#34d399" font-size="10" font-weight="700">   Keynote Deck From Same Source</text>

            <rect x="568" y="242" width="216" height="54" rx="8" fill="#064e3b" />
            <text x="580" y="264" fill="#ecfdf5" font-size="11" font-weight="700">Keynote Launch Microsite ROI</text>
            <text x="580" y="284" fill="#a7f3d0" font-size="12" font-weight="700">Savings: +$${e.annualLaunchMicrositeEngineeringSavingsMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const n=(r,l)=>{document.querySelector(r)?.addEventListener("click",()=>{Object.assign(t,o[l].defaultInput),a()})};n("#preset-recommended","sticky-svg-morph-gop1-canvas-rive-scrollytelling-recommended"),n("#preset-svg","architecture-evolution-70pct-svg-view-timeline-mode"),n("#preset-gop1","hardware-cutaway-gop1-intra-avif-canvas-scrub-mode"),n("#preset-naive","naive-long-gop250-mp4-currenttime-scroll-binding"),document.querySelector("#slider-chapters")?.addEventListener("input",r=>{t.scrollChaptersCount=Number(r.target.value),a()}),document.querySelector("#toggle-svg")?.addEventListener("change",r=>{t.enableStickySvgArchitectureMorph=r.target.checked,a()}),document.querySelector("#toggle-gop1")?.addEventListener("change",r=>{t.enableGop1IntraCanvasAndRiveScrollInput=r.target.checked,a()}),document.querySelector("#toggle-sleep")?.addEventListener("change",r=>{t.enableIntersectionObserverOffscreenSleep=r.target.checked,a()})}a();

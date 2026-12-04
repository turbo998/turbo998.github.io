import"./modulepreload-polyfill-B5Qt9EMX.js";const r={"ooxml-pptx-ast-isochronous-musetalk-remotion-28locale-recommended":{id:"ooxml-pptx-ast-isochronous-musetalk-remotion-28locale-recommended",label:"OOXML PPTX AST + Consented Voice/MuseTalk + Remotion 28-Locale Slide Re-Layout (Recommended)",tag:"100% Slide Vector Truth · 12-Min Global Publish · $0.068/Min · +$6.62M/Yr",description:"Localizes 45-minute CEO Townhalls and partner keynotes into 28 languages within 12 minutes by decoupling speaker facial ROI lip-sync (AKS MuseTalk) from native OOXML-to-Remotion vector slide re-layout.",recommendedStack:"Stage 1 OOXML PPTX AST + WhisperX Diarization + Stage 2 Consented Azure Personal Voice & AKS MuseTalk + Stage 3 Remotion Auto-Fit / RTL Slide Compiler",defaultInput:{presetId:"ooxml-pptx-ast-isochronous-musetalk-remotion-28locale-recommended",annualTownhallKeynoteHours:180,extractOoxmlPptxAstAndWhisperxDiarization:!0,enableConsentedPersonalVoiceAndMuseTalkRoi:!0,enableRemotionVectorSlideReflowAndRtlMirror:!0}},"rtl-arabic-hebrew-and-verbose-german-slide-reflow-mode":{id:"rtl-arabic-hebrew-and-verbose-german-slide-reflow-mode",label:"RTL & Verbose Language Mode: German (+32% Length) Auto-Fit & Arabic RTL Mirror",tag:"0.0% Slide Text Overflow · HarfBuzz Shaping + Mirrored KPI Grid",description:"Automatically scales font sizes for German/Spanish text expansion (+32% characters) and mirrors 2-column slide grids for Arabic/Hebrew right-to-left reading order.",recommendedStack:"OOXML Slide AST + Remotion Flex/Grid Auto-Fit Solver + HarfBuzz RTL Shaping",defaultInput:{presetId:"rtl-arabic-hebrew-and-verbose-german-slide-reflow-mode",annualTownhallKeynoteHours:220,extractOoxmlPptxAstAndWhisperxDiarization:!0,enableConsentedPersonalVoiceAndMuseTalkRoi:!0,enableRemotionVectorSlideReflowAndRtlMirror:!0}},"multispeaker-panel-diarization-and-stem-ducking-mode":{id:"multispeaker-panel-diarization-and-stem-ducking-mode",label:"Multi-Executive Panel Mode: pyannote Speaker Diarization + Separate Voice Clones",tag:"Preserves Audience Applause & Stage Ambience Track While Dubbing 4 Speakers",description:"Separates dialogue from stage applause via BS-RoFormer and assigns distinct consented voice clones and facial ROI tracks to each executive on stage.",recommendedStack:"BS-RoFormer Stem Split + pyannote Diarization + Multi-ROI MuseTalk + EBU R128",defaultInput:{presetId:"multispeaker-panel-diarization-and-stem-ducking-mode",annualTownhallKeynoteHours:200,extractOoxmlPptxAstAndWhisperxDiarization:!0,enableConsentedPersonalVoiceAndMuseTalkRoi:!0,enableRemotionVectorSlideReflowAndRtlMirror:!0}},"naive-video-pixel-ocr-slide-inpainting-and-dubbing":{id:"naive-video-pixel-ocr-slide-inpainting-and-dubbing",label:"Naive Pixel-Inpainted Video Slide Translation & Unconstrained Dubbing (Anti-Pattern)",tag:"66.8% Slide Text Overflow/Blur · 10-Day Agency Delay ($840/Min)",description:"Anti-pattern: OCR-scraping and pixel-inpainting translated text directly onto compressed video frames blurs charts and overflows German/Arabic boxes in 66.8% of slides.",recommendedStack:"Pixel Inpainting Over Rasterized Video Slides (Anti-Pattern)",defaultInput:{presetId:"naive-video-pixel-ocr-slide-inpainting-and-dubbing",annualTownhallKeynoteHours:180,extractOoxmlPptxAstAndWhisperxDiarization:!1,enableConsentedPersonalVoiceAndMuseTalkRoi:!1,enableRemotionVectorSlideReflowAndRtlMirror:!1}}};function p(o){const e=o.extractOoxmlPptxAstAndWhisperxDiarization&&o.enableRemotionVectorSlideReflowAndRtlMirror?100:33.2,l=o.enableConsentedPersonalVoiceAndMuseTalkRoi&&o.enableRemotionVectorSlideReflowAndRtlMirror?12:14400,n=o.presetId==="naive-video-pixel-ocr-slide-inpainting-and-dubbing"?840:.068,i=840,s=e===100&&l<=15&&n<=.15,d=Math.min(Math.max(o.annualTownhallKeynoteHours/180,.4),2.5),c=s?Number((6.62+(d-1)*.65).toFixed(2)):0;return{slideTypographyAndLayoutTruthPct:e,postKeynote28LocalePublishMins:l,costPerLocalizedKeynoteMinuteUsd:n,naiveAgencyDubAndSlideRecreateCostUsd:i,townhallLocalizationAuditPass:s,annualExecutiveCommsSavingsMillionUsd:c}}const t={...r["ooxml-pptx-ast-isochronous-musetalk-remotion-28locale-recommended"].defaultInput};function a(){const o=document.querySelector("#app");if(!o)return;const e=p(t),l=r[t.presetId];o.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 688 · 477th Workbench · Domain 3 (#domain-production #94)</span>
          <h1>Executive Keynote &amp; Townhall 28-Locale Localization Factory Studio</h1>
          <p class="subtitle">${l.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.townhallLocalizationAuditPass?"pass":"fail"}">
          ${e.townhallLocalizationAuditPass?"100% VECTOR SLIDE TRUTH · 12-MIN 28-LOCALE PUBLISH · $0.068/MIN":"66.8% SLIDE TEXT OVERFLOW · 10-DAY DUBBING DELAY"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Townhall & Keynote Localization Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="ooxml-pptx-ast-isochronous-musetalk-remotion-28locale-recommended"?"active":""}">
          Recommended: OOXML PPTX AST + Consented MuseTalk + Remotion 28-Locale Slides
        </button>
        <button id="preset-rtl" class="preset-btn ${t.presetId==="rtl-arabic-hebrew-and-verbose-german-slide-reflow-mode"?"active":""}">
          German (+32%) &amp; Arabic RTL Mode: Remotion Auto-Fit &amp; Grid Mirror
        </button>
        <button id="preset-panel" class="preset-btn ${t.presetId==="multispeaker-panel-diarization-and-stem-ducking-mode"?"active":""}">
          Multi-Executive Panel Mode: Diarization + Applause Stem Preservation
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-video-pixel-ocr-slide-inpainting-and-dubbing"?"active":""}">
          Naive Video Pixel Slide Inpainting (66.8% Overflow &amp; Blur)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">28-Locale Slide Layout Truth</span>
          <strong id="kpi-slide" class="kpi-val">${e.slideTypographyAndLayoutTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">OOXML-to-Remotion vector vs 33.2% pixel OCR</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Post-Keynote Publish Latency</span>
          <strong id="kpi-latency" class="kpi-val">${e.postKeynote28LocalePublishMins<=20?`${e.postKeynote28LocalePublishMins.toFixed(0)} mins`:"10 days"}</strong>
          <span class="kpi-sub">All 28 languages live right after Townhall</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Localized Keynote Cost</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerLocalizedKeynoteMinuteUsd.toFixed(3)} / min</strong>
          <span class="kpi-sub">vs $${e.naiveAgencyDubAndSlideRecreateCostUsd.toFixed(0)}/min manual agency dub</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Executive Comms ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualExecutiveCommsSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${t.annualTownhallKeynoteHours} annual keynote hours</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Keynote Localization Controls</h2>
          <label class="control-row">
            <span>Annual Townhall &amp; Summit Hours: <strong>${t.annualTownhallKeynoteHours} hrs/yr</strong></span>
            <input id="slider-hours" type="range" min="60" max="360" step="30" value="${t.annualTownhallKeynoteHours}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-pptx" type="checkbox" ${t.extractOoxmlPptxAstAndWhisperxDiarization?"checked":""} />
            <span>Stage 1: Extract Native OOXML .pptx AST &amp; WhisperX Timecodes</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-voice" type="checkbox" ${t.enableConsentedPersonalVoiceAndMuseTalkRoi?"checked":""} />
            <span>Stage 2: Consented Personal Voice + Isochronous AKS MuseTalk ROI</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-reflow" type="checkbox" ${t.enableRemotionVectorSlideReflowAndRtlMirror?"checked":""} />
            <span>Stage 3: Remotion 28-Locale Auto-Fit &amp; Arabic RTL Slide Mirroring</span>
          </label>
          <div class="routing-pill">
            <strong>Active Townhall Localization Stack:</strong><br/>
            <span>${l.recommendedStack}</span>
          </div>
        </aside>

        <section id="townhall-stage" class="stage-panel">
          <div class="stage-header">
            <span>OOXML .pptx AST + Speaker Video -> Consented Voice &amp; MuseTalk ROI -> Remotion 28-Locale Vector Slide Compositor</span>
            <span>Slide Truth: ${e.slideTypographyAndLayoutTruthPct.toFixed(1)}% · Publish: ${e.postKeynote28LocalePublishMins<=20?`${e.postKeynote28LocalePublishMins.toFixed(0)}m`:"10d"} · $${e.costPerLocalizedKeynoteMinuteUsd.toFixed(3)}/min</span>
          </div>
          <svg id="townhall-svg" viewBox="0 0 820 340" role="img" aria-label="Executive Keynote & Townhall 28-Locale Localization Factory">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Stage 1: Native OOXML .pptx AST & Speaker Stem Separation -->
            <rect x="20" y="24" width="246" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="36" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. OOXML PPTX AST &amp; STEM SPLIT</text>
            <rect x="36" y="70" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="94" fill="#f8fafc" font-size="11" font-weight="700">Why Video Slide Inpainting Fails:</text>
            <text x="48" y="114" fill="#cbd5e1" font-size="10">• Pixel-inpainting German (+32% len)</text>
            <text x="48" y="132" fill="#cbd5e1" font-size="10">  onto MP4 frames overflows boxes</text>
            <text x="48" y="152" fill="#34d399" font-size="10" font-weight="700">OOXML PPTX AST Truth: ${e.slideTypographyAndLayoutTruthPct.toFixed(1)}%</text>

            <rect x="36" y="190" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="214" fill="#a855f7" font-size="11" font-weight="700">BS-RoFormer + pyannote Split:</text>
            <text x="48" y="234" fill="#cbd5e1" font-size="10">• Isolates clean speech from stage</text>
            <text x="48" y="252" fill="#cbd5e1" font-size="10">  applause &amp; diarizes 4 speakers</text>
            <text x="48" y="272" fill="#38bdf8" font-size="10" font-weight="700">100% Stage Ambience Preserved</text>

            <!-- Stage 2: Consented Personal Voice & Isochronous AKS MuseTalk -->
            <rect x="286" y="24" width="246" height="292" rx="12" fill="#111827" stroke="${e.townhallLocalizationAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="302" y="52" fill="#34d399" font-size="13" font-weight="700">2. ISOCHRONOUS MUSETALK DUB</text>
            <rect x="302" y="70" width="214" height="130" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="314" y="94" fill="#f8fafc" font-size="11" font-weight="700">Consented Executive Voice &amp; Lip:</text>
            <text x="314" y="116" fill="#cbd5e1" font-size="10">• Length-constrained LLM translation</text>
            <text x="314" y="132" fill="#38bdf8" font-size="10">  matches English syllable duration ±8%</text>
            <text x="314" y="152" fill="#cbd5e1" font-size="10">• AKS MuseTalk inpaints only 256×256</text>
            <text x="314" y="168" fill="#a855f7" font-size="10">  lower-jaw ROI (preserves gestures)</text>
            <text x="314" y="190" fill="#34d399" font-size="11" font-weight="700">Publish: ${e.postKeynote28LocalePublishMins<=20?`${e.postKeynote28LocalePublishMins.toFixed(0)} mins`:"10 days"} ($${e.costPerLocalizedKeynoteMinuteUsd.toFixed(3)}/min)</text>

            <rect x="302" y="214" width="214" height="82" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="314" y="238" fill="#38bdf8" font-size="11" font-weight="700">Corporate Terminology Glossary Lock:</text>
            <text x="314" y="258" fill="#cbd5e1" font-size="10">Enforces exact product SKU names &amp;</text>
            <text x="314" y="276" fill="#cbd5e1" font-size="10">financial acronyms across 28 locales</text>

            <!-- Stage 3: Remotion 28-Locale Vector Slide Re-Layout -->
            <rect x="552" y="24" width="248" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="568" y="52" fill="#c084fc" font-size="13" font-weight="700">3. REMOTION SLIDE RE-LAYOUT</text>
            <rect x="568" y="70" width="216" height="156" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="580" y="94" fill="#f8fafc" font-size="11" font-weight="700">Vector Slide + Speaker PIP:</text>
            <text x="580" y="116" fill="#cbd5e1" font-size="10">1. Auto-scales DE/ES/FR font size</text>
            <text x="580" y="132" fill="#cbd5e1" font-size="10">   to fit KPI cards with 0% clipping</text>
            <text x="580" y="152" fill="#cbd5e1" font-size="10">2. Mirrors 2-column layouts right-</text>
            <text x="580" y="168" fill="#cbd5e1" font-size="10">   to-left for Arabic &amp; Hebrew</text>
            <text x="580" y="192" fill="#38bdf8" font-size="10" font-weight="700">3. Signs 28 localized MP4s with</text>
            <text x="580" y="208" fill="#34d399" font-size="10" font-weight="700">   HSM C2PA v2.1 executive seal</text>

            <rect x="568" y="242" width="216" height="54" rx="8" fill="#064e3b" />
            <text x="580" y="264" fill="#ecfdf5" font-size="11" font-weight="700">Global Townhall Localization ROI</text>
            <text x="580" y="284" fill="#a7f3d0" font-size="12" font-weight="700">Savings: +$${e.annualExecutiveCommsSavingsMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const n=(i,s)=>{document.querySelector(i)?.addEventListener("click",()=>{Object.assign(t,r[s].defaultInput),a()})};n("#preset-recommended","ooxml-pptx-ast-isochronous-musetalk-remotion-28locale-recommended"),n("#preset-rtl","rtl-arabic-hebrew-and-verbose-german-slide-reflow-mode"),n("#preset-panel","multispeaker-panel-diarization-and-stem-ducking-mode"),n("#preset-naive","naive-video-pixel-ocr-slide-inpainting-and-dubbing"),document.querySelector("#slider-hours")?.addEventListener("input",i=>{t.annualTownhallKeynoteHours=Number(i.target.value),a()}),document.querySelector("#toggle-pptx")?.addEventListener("change",i=>{t.extractOoxmlPptxAstAndWhisperxDiarization=i.target.checked,a()}),document.querySelector("#toggle-voice")?.addEventListener("change",i=>{t.enableConsentedPersonalVoiceAndMuseTalkRoi=i.target.checked,a()}),document.querySelector("#toggle-reflow")?.addEventListener("change",i=>{t.enableRemotionVectorSlideReflowAndRtlMirror=i.target.checked,a()})}a();

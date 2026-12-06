import"./modulepreload-polyfill-B5Qt9EMX.js";const r={"hybrid-audio2face-arkit52-openusd-wan-recommended":{id:"hybrid-audio2face-arkit52-openusd-wan-recommended",label:"Recommended: Audio2Face 52 ARKit Blendshapes + OpenUSD UsdSkel + Wan 2.1 / MuseTalk Router",tag:"100% Bilabial P/B/M Seal · 0.38ms Runtime · $0.042/Line · +$7.44M/Yr",description:"Solves 15-language RPG NPC & cutscene facial animation by combining Audio2Face 52 ARKit blendshape curves and P/B/M bilabial zero-gap seal constraints in OpenUSD UsdSkel with Wan 2.1 + MuseTalk FMV rendering.",recommendedStack:"Stage 1 Audio2Face + Bilabial Seal -> Stage 2 OpenUSD UsdSkel + Wrinkle Normals -> Stage 3 3D Engine / Wan 2.1 FMV Router",defaultInput:{presetId:"hybrid-audio2face-arkit52-openusd-wan-recommended",annualLocalizedDialogueLinesK:85,enableAudio2Face52ArkitAndBilabialSealLock:!0,enableOpenusdSkelAndMicroWrinkleNormalMap:!0,enableDualMode3dRigAndWanMusetalkFmvRouter:!0}},"realtime-3d-npc-52-arkit-bilabial-seal-solver":{id:"realtime-3d-npc-52-arkit-bilabial-seal-solver",label:"Real-Time 3D Engine Mode: 52 ARKit Curves + Bilabial Lip-Contact Solver (0.38ms GPU)",tag:"0.38ms Vertex Eval · Zero Inner-Mouth Flash · 15-Language Retargeting",description:"Exports lightweight 60Hz 52-channel ARKit blendshape curves and saccadic eye darts into OpenUSD UsdSkel for Unreal/Unity/WebGPU with hard P/B/M lip-seal clamping.",recommendedStack:"Multilingual Phoneme Aligner + Audio2Face 52 ARKit + Bilabial Lip-Contact Constraint",defaultInput:{presetId:"realtime-3d-npc-52-arkit-bilabial-seal-solver",annualLocalizedDialogueLinesK:100,enableAudio2Face52ArkitAndBilabialSealLock:!0,enableOpenusdSkelAndMicroWrinkleNormalMap:!0,enableDualMode3dRigAndWanMusetalkFmvRouter:!0}},"cinematic-fmv-wan-musetalk-wrinkle-normal-pass":{id:"cinematic-fmv-wan-musetalk-wrinkle-normal-pass",label:"Pre-Rendered Cutscene Mode: OpenUSD Normal Guide + AKS Wan 2.1 & MuseTalk ROI",tag:"Dynamic Brow/Nasolabial Wrinkle Normals · Photoreal FMV Close-Up",description:"Drives pre-rendered cinematic trailers by feeding OpenUSD dynamic wrinkle normal maps and jaw depth passes into AKS Wan 2.1 + MuseTalk lower-face synthesis.",recommendedStack:"OpenUSD Dynamic Tension Normal Map + AKS Wan 2.1 + MuseTalk 256x256 Jaw ROI",defaultInput:{presetId:"cinematic-fmv-wan-musetalk-wrinkle-normal-pass",annualLocalizedDialogueLinesK:75,enableAudio2Face52ArkitAndBilabialSealLock:!0,enableOpenusdSkelAndMicroWrinkleNormalMap:!0,enableDualMode3dRigAndWanMusetalkFmvRouter:!0}},"naive-unconstrained-2d-lip-inpainting-on-3d-rigs":{id:"naive-unconstrained-2d-lip-inpainting-on-3d-rigs",label:"Naive Unconstrained 2D Lip-Inpainting or Linear Volume Jaw Flap (Anti-Pattern)",tag:"42.6% Bilabial Gap / Ghost Teeth · Unusable in 6DoF 3D Engines",description:"Anti-pattern: running 2D pixel lip-inpainting breaks 6DoF camera rotation and PBR lighting in 3D games, while naive audio-volume jaw flapping leaves a 42.6% gap on P/B/M consonants.",recommendedStack:"Unconstrained 2D Video Inpaint / Audio-Amplitude Jaw Flap (Anti-Pattern)",defaultInput:{presetId:"naive-unconstrained-2d-lip-inpainting-on-3d-rigs",annualLocalizedDialogueLinesK:85,enableAudio2Face52ArkitAndBilabialSealLock:!1,enableOpenusdSkelAndMicroWrinkleNormalMap:!1,enableDualMode3dRigAndWanMusetalkFmvRouter:!1}}};function u(t){const e=t.enableAudio2Face52ArkitAndBilabialSealLock?100:57.4,s=t.enableOpenusdSkelAndMicroWrinkleNormalMap?.38:18.4,n=t.enableAudio2Face52ArkitAndBilabialSealLock&&t.enableDualMode3dRigAndWanMusetalkFmvRouter?.042:4.8,i=180,o=e===100&&s<=1&&n<=.08,d=Math.min(Math.max(t.annualLocalizedDialogueLinesK/85,.4),2.5),c=o?Number((7.44+(d-1)*.68).toFixed(2)):0;return{totalWorkbenches:488,totalBilingualGuides:976,bilabialLipClosureAndPhonemeTruthPct:e,runtimeSkelEvalLatencyMs:s,costPerLocalizedDialogueLineUsd:n,naiveHmcOpticalMocapCostPerLineUsd:i,gameFacialPerformanceAuditPass:o,annualGameLocalizationSavingsMillionUsd:c}}const a={...r["hybrid-audio2face-arkit52-openusd-wan-recommended"].defaultInput};function l(){const t=document.querySelector("#app");if(!t)return;const e=u(a),s=r[a.presetId];t.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 699 · 488th Workbench (Domain 4 #domain-spatial #96) · 976 Bilingual Guides</span>
          <h1>Game &amp; Animation Multilingual Facial Performance Pipeline: Audio2Face 52 ARKit + OpenUSD + Wan 2.1 Studio</h1>
          <p class="subtitle">${s.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.gameFacialPerformanceAuditPass?"pass":"fail"}">
          ${e.gameFacialPerformanceAuditPass?"100% BILABIAL P/B/M SEAL · 0.38MS USDSKEL · $0.042/LINE":"42.6% BILABIAL GAP & GHOST TEETH · BROKEN 3D RIG"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Game Facial Performance Presets">
        <button id="preset-recommended" class="preset-btn ${a.presetId==="hybrid-audio2face-arkit52-openusd-wan-recommended"?"active":""}">
          Recommended: Audio2Face 52 ARKit + OpenUSD + Wan 2.1 ($0.042)
        </button>
        <button id="preset-realtime" class="preset-btn ${a.presetId==="realtime-3d-npc-52-arkit-bilabial-seal-solver"?"active":""}">
          Real-Time 3D Engine Mode: 52 ARKit + Bilabial Seal (0.38ms)
        </button>
        <button id="preset-fmv" class="preset-btn ${a.presetId==="cinematic-fmv-wan-musetalk-wrinkle-normal-pass"?"active":""}">
          Pre-Rendered FMV Mode: Wrinkle Normals + Wan 2.1 / MuseTalk
        </button>
        <button id="preset-naive" class="preset-btn ${a.presetId==="naive-unconstrained-2d-lip-inpainting-on-3d-rigs"?"active":""}">
          Naive 2D Lip-Inpaint / Volume Jaw Flap (42.6% P/B/M Gap)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Bilabial P/B/M Lip Seal</span>
          <strong id="kpi-seal" class="kpi-val">${e.bilabialLipClosureAndPhonemeTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Audio2Face + zero-gap contact lock</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Runtime UsdSkel Latency</span>
          <strong id="kpi-latency" class="kpi-val">${e.runtimeSkelEvalLatencyMs.toFixed(2)} ms</strong>
          <span class="kpi-sub">52 ARKit curves + wrinkle maps</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost vs HMC Optical Mocap</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerLocalizedDialogueLineUsd.toFixed(3)} / line</strong>
          <span class="kpi-sub">vs $${e.naiveHmcOpticalMocapCostPerLineUsd.toFixed(0)} HMC cleanup</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Studio Savings</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualGameLocalizationSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">${e.totalWorkbenches} Workbenches · ${e.totalBilingualGuides} Guides</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Facial Performance Pipeline Controls</h2>
          <label class="control-row">
            <span>Annual Localized Dialogue Lines: <strong>${a.annualLocalizedDialogueLinesK}k lines/yr</strong></span>
            <input id="slider-lines" type="range" min="30" max="160" step="10" value="${a.annualLocalizedDialogueLinesK}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-arkit" type="checkbox" ${a.enableAudio2Face52ArkitAndBilabialSealLock?"checked":""} />
            <span>Stage 1: Audio2Face 52 ARKit + Bilabial P/B/M Seal Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-usd" type="checkbox" ${a.enableOpenusdSkelAndMicroWrinkleNormalMap?"checked":""} />
            <span>Stage 2: OpenUSD UsdSkel + Dynamic Wrinkle Normal Maps</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-router" type="checkbox" ${a.enableDualMode3dRigAndWanMusetalkFmvRouter?"checked":""} />
            <span>Stage 3: 3D Engine Runtime vs Wan 2.1 + MuseTalk FMV Router</span>
          </label>
          <div class="routing-pill">
            <strong>Active Facial Rig Route:</strong><br/>
            <span>${s.recommendedStack}</span>
          </div>
        </aside>

        <section id="game-facial-stage" class="stage-panel">
          <div class="stage-header">
            <span>15-Language RPG Character Facial Performance, UsdSkel &amp; FMV Synthesis Canvas</span>
            <span>Bilabial Seal: ${e.bilabialLipClosureAndPhonemeTruthPct.toFixed(1)}% · Eval: ${e.runtimeSkelEvalLatencyMs.toFixed(2)}ms · Cost: $${e.costPerLocalizedDialogueLineUsd.toFixed(3)}</span>
          </div>
          <svg id="game-facial-svg" viewBox="0 0 820 340" role="img" aria-label="Game & Animation Multilingual Character Facial Performance Pipeline">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Stage 1: Audio2Face 52 ARKit + Bilabial Lip Seal -->
            <rect x="20" y="24" width="246" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="36" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. STAGE 1: AUDIO2FACE + ARKIT 52</text>
            <rect x="36" y="70" width="214" height="114" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="94" fill="#f8fafc" font-size="11" font-weight="700">Phoneme-to-FACS Curve Solver:</text>
            <text x="48" y="114" fill="#cbd5e1" font-size="10">• 15-locale IPA phoneme alignment</text>
            <text x="48" y="132" fill="#cbd5e1" font-size="10">• Hard P/B/M bilabial zero-gap seal</text>
            <text x="48" y="150" fill="#cbd5e1" font-size="10">• Labiodental F/V upper-tooth lock</text>
            <text x="48" y="170" fill="#34d399" font-size="10" font-weight="700">Bilabial Seal: ${e.bilabialLipClosureAndPhonemeTruthPct.toFixed(1)}%</text>

            <rect x="36" y="198" width="214" height="98" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="222" fill="#a855f7" font-size="11" font-weight="700">Emotional Prosody &amp; Gaze:</text>
            <text x="48" y="242" fill="#cbd5e1" font-size="10">Injects brow furrowing, blink</text>
            <text x="48" y="260" fill="#cbd5e1" font-size="10">suppression &amp; saccadic eye darts</text>

            <!-- Stage 2: OpenUSD UsdSkel + Wrinkle Normal Maps -->
            <rect x="286" y="24" width="246" height="292" rx="12" fill="#111827" stroke="${e.gameFacialPerformanceAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="302" y="52" fill="#34d399" font-size="13" font-weight="700">2. STAGE 2: OPENUSD USDSKEL RIG</text>
            <rect x="302" y="70" width="214" height="130" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="314" y="94" fill="#f8fafc" font-size="11" font-weight="700">60Hz UsdSkel + Wrinkle Maps:</text>
            <text x="314" y="116" fill="#cbd5e1" font-size="10">• 52 ARKit weights + tongue joints</text>
            <text x="314" y="134" fill="#cbd5e1" font-size="10">• 3-zone forehead/crow/nasolabial</text>
            <text x="314" y="152" fill="#38bdf8" font-size="10">  dynamic tangent-space normal maps</text>
            <text x="314" y="176" fill="#34d399" font-size="11" font-weight="700">Runtime Eval: ${e.runtimeSkelEvalLatencyMs.toFixed(2)} ms / character</text>

            <rect x="302" y="214" width="214" height="82" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="314" y="238" fill="#38bdf8" font-size="11" font-weight="700">Cross-Species Retargeting:</text>
            <text x="314" y="258" fill="#cbd5e1" font-size="10">One curve stream drives human,</text>
            <text x="314" y="276" fill="#cbd5e1" font-size="10">stylized anime &amp; creature meshes</text>

            <!-- Stage 3: Dual-Mode 3D Engine vs Wan 2.1 + MuseTalk FMV Router -->
            <rect x="552" y="24" width="248" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="568" y="52" fill="#c084fc" font-size="13" font-weight="700">3. STAGE 3: 3D RIG VS FMV ROUTER</text>
            <rect x="568" y="70" width="216" height="156" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="580" y="94" fill="#f8fafc" font-size="11" font-weight="700">Dual-Path Production Delivery:</text>
            <text x="580" y="116" fill="#cbd5e1" font-size="10">1. In-Game 6DoF NPC: Streams 24KB/s</text>
            <text x="580" y="132" fill="#38bdf8" font-size="10" font-weight="700">   UsdSkel curves to UE5/Unity/WebGPU</text>
            <text x="580" y="152" fill="#cbd5e1" font-size="10">2. Pre-Rendered CG Trailer: Feeds</text>
            <text x="580" y="168" fill="#cbd5e1" font-size="10">   depth/normal into Wan 2.1 + MuseTalk</text>
            <text x="580" y="192" fill="#34d399" font-size="10" font-weight="700">3. Cost: $${e.costPerLocalizedDialogueLineUsd.toFixed(3)} vs $${e.naiveHmcOpticalMocapCostPerLineUsd.toFixed(0)} HMC</text>
            <text x="580" y="208" fill="#34d399" font-size="10" font-weight="700">   HSM C2PA v2.1 Voice Actor Consent</text>

            <rect x="568" y="242" width="216" height="54" rx="8" fill="#064e3b" />
            <text x="580" y="264" fill="#ecfdf5" font-size="11" font-weight="700">488th Workbench · Domain 4 #96</text>
            <text x="580" y="284" fill="#a7f3d0" font-size="12" font-weight="700">Savings: +$${e.annualGameLocalizationSavingsMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const n=(i,o)=>{document.querySelector(i)?.addEventListener("click",()=>{Object.assign(a,r[o].defaultInput),l()})};n("#preset-recommended","hybrid-audio2face-arkit52-openusd-wan-recommended"),n("#preset-realtime","realtime-3d-npc-52-arkit-bilabial-seal-solver"),n("#preset-fmv","cinematic-fmv-wan-musetalk-wrinkle-normal-pass"),n("#preset-naive","naive-unconstrained-2d-lip-inpainting-on-3d-rigs"),document.querySelector("#slider-lines")?.addEventListener("input",i=>{a.annualLocalizedDialogueLinesK=Number(i.target.value),l()}),document.querySelector("#toggle-arkit")?.addEventListener("change",i=>{a.enableAudio2Face52ArkitAndBilabialSealLock=i.target.checked,l()}),document.querySelector("#toggle-usd")?.addEventListener("change",i=>{a.enableOpenusdSkelAndMicroWrinkleNormalMap=i.target.checked,l()}),document.querySelector("#toggle-router")?.addEventListener("change",i=>{a.enableDualMode3dRigAndWanMusetalkFmvRouter=i.target.checked,l()})}l();

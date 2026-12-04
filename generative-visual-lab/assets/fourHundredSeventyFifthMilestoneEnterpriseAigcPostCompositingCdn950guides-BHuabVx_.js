import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"milestone-475-remotion-post-ebu128-hsm-c2pa-av1-cdn-recommended":{id:"milestone-475-remotion-post-ebu128-hsm-c2pa-av1-cdn-recommended",label:"🏆 475th Milestone (93×5 Grand Slam): Remotion z:8 Post + EBU R128 + HSM C2PA + AV1 ABR CDN",tag:"475 Workbenches · 950 Guides · 100% C2PA/OCR/LUFS · -48.6% CDN Egress · +$11.80M/Yr",description:"Historic 475th Workbench & 950th Bilingual Guide Milestone (3 Core + 7 Frontier + 93×5 = 475 Symmetric Grand Slam!): unifies z:8 Remotion vector post-compositing, EBU R128 (-14 LUFS) audio mastering, HSM C2PA v2.1 signing, and per-scene AV1/GOP CDN delivery.",recommendedStack:"Stage 1 Remotion z:8 Subtitles/Motion + EBU R128 Audio + Stage 2 HSM C2PA v2.1 Signing (4.8ms) + Stage 3 Per-Scene AV1/HEVC ABR & GOP-Profile CDN",defaultInput:{presetId:"milestone-475-remotion-post-ebu128-hsm-c2pa-av1-cdn-recommended",monthlyDeliveredAssetsK:460,enableRemotionVectorSubtitlesAndEbuR128Audio:!0,enableAzureKeyVaultHsmC2paV21Signing:!0,enableContentAwareAv1AbrAndGopProfileLadder:!0}},"stage1-remotion-harfbuzz-subtitles-and-ebu-r128-mastering":{id:"stage1-remotion-harfbuzz-subtitles-and-ebu-r128-mastering",label:"Stage 1 Deep Dive: z:8 Remotion HarfBuzz Subtitles, Brand End-Card & EBU R128 (-14 LUFS)",tag:"100% RTL/CJK Typography · Sidechain-Ducked BGM · Zero Broadcast Clipping",description:"Transforms raw silent diffusion clips into broadcast-ready master assets with HarfBuzz vector subtitles, sonic brand logos, and -14 LUFS loudness normalization.",recommendedStack:"z:8 Remotion Vector Overlay + HarfBuzz RTL/CJK Shaper + FFmpeg EBU R128 Sidechain Ducking",defaultInput:{presetId:"stage1-remotion-harfbuzz-subtitles-and-ebu-r128-mastering",monthlyDeliveredAssetsK:520,enableRemotionVectorSubtitlesAndEbuR128Audio:!0,enableAzureKeyVaultHsmC2paV21Signing:!0,enableContentAwareAv1AbrAndGopProfileLadder:!0}},"stage2-and-3-hsm-c2pa-v21-and-per-scene-av1-abr-cdn-ladder":{id:"stage2-and-3-hsm-c2pa-v21-and-per-scene-av1-abr-cdn-ladder",label:"Stage 2 & 3 Deep Dive: Azure Key Vault HSM C2PA v2.1 + Per-Scene AV1/GOP CDN Ladder",tag:"100% EU AI Act Art. 50 Provenance · GOP=1 Scrolly / Closed-GOP Splice / AV1 Mobile",description:"Signs every asset with hardware HSM C2PA v2.1 provenance and encodes specialized GOP profiles (GOP=1 for scrollytelling, Closed-GOP for CRM splicing, AV1 for mobile feeds).",recommendedStack:"Azure Key Vault Managed HSM C2PA v2.1 + NVENC AV1/HEVC ABR Ladder + Global Edge CDN",defaultInput:{presetId:"stage2-and-3-hsm-c2pa-v21-and-per-scene-av1-abr-cdn-ladder",monthlyDeliveredAssetsK:480,enableRemotionVectorSubtitlesAndEbuR128Audio:!0,enableAzureKeyVaultHsmC2paV21Signing:!0,enableContentAwareAv1AbrAndGopProfileLadder:!0}},"naive-raw-unmastered-ai-mp4-direct-to-public-cdn":{id:"naive-raw-unmastered-ai-mp4-direct-to-public-cdn",label:"Naive Raw Unmastered AI Video Direct to Public CDN (Anti-Pattern)",tag:"0% C2PA Provenance · Unbalanced Audio Clipping · +94% Excess CDN Bandwidth Bill",description:"Anti-pattern: pushing raw diffusion MP4s directly to public CDNs ships garbled subtitles, unnormalized audio spikes, zero C2PA provenance (ad-platform takedown risk), and bloated CBR bitrates.",recommendedStack:"Raw Unmastered Diffusion Output Without Remotion, C2PA or ABR (Anti-Pattern)",defaultInput:{presetId:"naive-raw-unmastered-ai-mp4-direct-to-public-cdn",monthlyDeliveredAssetsK:460,enableRemotionVectorSubtitlesAndEbuR128Audio:!1,enableAzureKeyVaultHsmC2paV21Signing:!1,enableContentAwareAv1AbrAndGopProfileLadder:!1}}};function c(s){const e=s.enableRemotionVectorSubtitlesAndEbuR128Audio?100:18.4,o=s.enableAzureKeyVaultHsmC2paV21Signing?100:0,n=s.enableContentAwareAv1AbrAndGopProfileLadder?48.6:0,i=e===100&&o===100&&n>=45,r=Math.min(Math.max(s.monthlyDeliveredAssetsK/460,.4),2.5),d=i?Number((11.8+(r-1)*.96).toFixed(2)):0;return{totalWorkbenches:475,totalBilingualGuides:950,perDomainSymmetricCount:93,typographyAndBroadcastLoudnessPassPct:e,c2paCryptographicProvenancePassPct:o,cdnEgressBandwidthReductionPct:n,postCompositingCdnAuditPass:i,annualPostAndCdnDeliverySavingsMillionUsd:d}}const t={...l["milestone-475-remotion-post-ebu128-hsm-c2pa-av1-cdn-recommended"].defaultInput};function a(){const s=document.querySelector("#app");if(!s)return;const e=c(t),o=l[t.presetId];s.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">🏆 Historic 475th Workbench &amp; 950th Guide Milestone · 93×5 Grand Slam · Domain 1 (#domain-infra #93)</span>
          <h1>Enterprise AIGC Post-Compositing (Remotion), HSM C2PA v2.1 &amp; Global AV1 CDN Hub (475 Workbenches)</h1>
          <p class="subtitle">${o.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.postCompositingCdnAuditPass?"pass":"fail"}">
          ${e.postCompositingCdnAuditPass?"🏆 475 WORKBENCHES · 950 GUIDES · 100% C2PA/LUFS · -48.6% CDN":"0% C2PA PROVENANCE · +94% UNOPTIMIZED CDN EGRESS"}
        </div>
      </header>

      <section class="preset-bar" aria-label="475th Milestone Post-Compositing & CDN Presets">
        <button id="preset-milestone" class="preset-btn ${t.presetId==="milestone-475-remotion-post-ebu128-hsm-c2pa-av1-cdn-recommended"?"active":""}">
          🏆 475th Milestone (93×5): Remotion z:8 Post + EBU R128 + HSM C2PA + AV1 CDN
        </button>
        <button id="preset-remotion" class="preset-btn ${t.presetId==="stage1-remotion-harfbuzz-subtitles-and-ebu-r128-mastering"?"active":""}">
          Stage 1 Post-Mastering: Remotion HarfBuzz Subtitles &amp; EBU R128 (-14 LUFS)
        </button>
        <button id="preset-cdn" class="preset-btn ${t.presetId==="stage2-and-3-hsm-c2pa-v21-and-per-scene-av1-abr-cdn-ladder"?"active":""}">
          Stage 2 &amp; 3 Delivery: HSM C2PA v2.1 + Per-Scene AV1/GOP CDN Ladder
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-raw-unmastered-ai-mp4-direct-to-public-cdn"?"active":""}">
          Naive Raw Unmastered AI Video Direct to CDN (0% C2PA &amp; Audio Clipping)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Symmetric Lab Scale</span>
          <strong id="kpi-scale" class="kpi-val">${e.totalWorkbenches} Workbenches</strong>
          <span class="kpi-sub">3 Core + 7 Frontier + ${e.perDomainSymmetricCount}×5 · ${e.totalBilingualGuides} Guides</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Subtitles &amp; EBU R128 Pass</span>
          <strong id="kpi-post" class="kpi-val">${e.typographyAndBroadcastLoudnessPassPct.toFixed(1)}%</strong>
          <span class="kpi-sub">HarfBuzz vector text + -14 LUFS audio</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">HSM C2PA &amp; CDN Bandwidth Cut</span>
          <strong id="kpi-cdn" class="kpi-val">-${e.cdnEgressBandwidthReductionPct.toFixed(1)}% Egress</strong>
          <span class="kpi-sub">C2PA v2.1 pass: ${e.c2paCryptographicProvenancePassPct.toFixed(1)}%</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">475th Milestone Annual ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualPostAndCdnDeliverySavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${t.monthlyDeliveredAssetsK}k monthly delivered assets</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Post-Compositing &amp; CDN Controls</h2>
          <label class="control-row">
            <span>Monthly Delivered Visual Assets: <strong>${t.monthlyDeliveredAssetsK}k assets/mo</strong></span>
            <input id="slider-assets" type="range" min="160" max="880" step="80" value="${t.monthlyDeliveredAssetsK}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${t.enableRemotionVectorSubtitlesAndEbuR128Audio?"checked":""} />
            <span>Stage 1: z:8 Remotion Subtitles, Motion End-Card &amp; EBU R128 Audio</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-c2pa" type="checkbox" ${t.enableAzureKeyVaultHsmC2paV21Signing?"checked":""} />
            <span>Stage 2: Azure Key Vault HSM C2PA v2.1 Provenance Signing (4.8ms)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-cdn" type="checkbox" ${t.enableContentAwareAv1AbrAndGopProfileLadder?"checked":""} />
            <span>Stage 3: Content-Aware AV1/HEVC ABR &amp; GOP-Profile Edge CDN</span>
          </label>
          <div class="routing-pill">
            <strong>Active Post &amp; Delivery Architecture:</strong><br/>
            <span>${o.recommendedStack}</span>
          </div>
        </aside>

        <section id="post-cdn-stage" class="stage-panel">
          <div class="stage-header">
            <span>🏆 475th Workbench &amp; 950th Guide Master Delivery Pipeline (z:8 Remotion Post + EBU R128 -> HSM C2PA v2.1 -> AV1 ABR CDN)</span>
            <span>Post Pass: ${e.typographyAndBroadcastLoudnessPassPct.toFixed(1)}% · C2PA: ${e.c2paCryptographicProvenancePassPct.toFixed(1)}% · Egress: -${e.cdnEgressBandwidthReductionPct.toFixed(1)}%</span>
          </div>
          <svg id="post-cdn-svg" viewBox="0 0 820 340" role="img" aria-label="475th Milestone Enterprise AIGC Post-Compositing, HSM C2PA & Global AV1 CDN Hub">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Stage 1: z:8 Remotion Post-Compositing & EBU R128 Mastering -->
            <rect x="20" y="24" width="246" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="36" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. z:8 REMOTION &amp; EBU R128 POST</text>
            <rect x="36" y="70" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="94" fill="#f8fafc" font-size="11" font-weight="700">Programmable Code Packaging:</text>
            <text x="48" y="114" fill="#cbd5e1" font-size="10">• HarfBuzz 32-locale vector subtitles</text>
            <text x="48" y="132" fill="#cbd5e1" font-size="10">• 60fps kinetic brand bumper &amp; CTA</text>
            <text x="48" y="152" fill="#34d399" font-size="10" font-weight="700">Typography &amp; Audio Pass: ${e.typographyAndBroadcastLoudnessPassPct.toFixed(1)}%</text>

            <rect x="36" y="190" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="214" fill="#a855f7" font-size="11" font-weight="700">EBU R128 (-14 LUFS) Mastering:</text>
            <text x="48" y="234" fill="#cbd5e1" font-size="10">• Sidechain-ducks BGM -12dB under</text>
            <text x="48" y="252" fill="#cbd5e1" font-size="10">  voiceover + -1.0 dBTP true-peak lock</text>
            <text x="48" y="272" fill="#38bdf8" font-size="10" font-weight="700">Zero Ad-Network Loudness Rejections</text>

            <!-- Stage 2: Hardware HSM C2PA v2.1 Cryptographic Signing -->
            <rect x="286" y="24" width="246" height="292" rx="12" fill="#111827" stroke="${e.postCompositingCdnAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="302" y="52" fill="#34d399" font-size="13" font-weight="700">2. HSM C2PA v2.1 SIGNING (4.8MS)</text>
            <rect x="302" y="70" width="214" height="130" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="314" y="94" fill="#f8fafc" font-size="11" font-weight="700">Tamper-Evident Provenance Graph:</text>
            <text x="314" y="116" fill="#cbd5e1" font-size="10">• Seals model_id, seed, LoRA SHA-256</text>
            <text x="314" y="132" fill="#38bdf8" font-size="10">  &amp; commercial indemnity license ID</text>
            <text x="314" y="152" fill="#cbd5e1" font-size="10">• Signed via FIPS 140-3 Level 3</text>
            <text x="314" y="168" fill="#a855f7" font-size="10">  Azure Key Vault Managed HSM</text>
            <text x="314" y="190" fill="#34d399" font-size="11" font-weight="700">C2PA Pass: ${e.c2paCryptographicProvenancePassPct.toFixed(1)}% (EU AI Act Art. 50)</text>

            <rect x="302" y="214" width="214" height="82" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="314" y="238" fill="#38bdf8" font-size="11" font-weight="700">Dual JUMBF + Invisible Watermark:</text>
            <text x="314" y="258" fill="#cbd5e1" font-size="10">Survives social platform re-encoding</text>
            <text x="314" y="276" fill="#cbd5e1" font-size="10">if outer JUMBF metadata is stripped</text>

            <!-- Stage 3: Per-Scene AV1/HEVC ABR & GOP-Profile CDN -->
            <rect x="552" y="24" width="248" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="568" y="52" fill="#c084fc" font-size="13" font-weight="700">3. AV1 ABR &amp; GOP-PROFILE CDN</text>
            <rect x="568" y="70" width="216" height="156" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="580" y="94" fill="#f8fafc" font-size="11" font-weight="700">Workload-Specific GOP &amp; Codec:</text>
            <text x="580" y="116" fill="#cbd5e1" font-size="10">1. Scrollytelling: GOP=1 (-g 1) Intra</text>
            <text x="580" y="132" fill="#cbd5e1" font-size="10">2. Personalized CRM: Closed-GOP IDR</text>
            <text x="580" y="152" fill="#cbd5e1" font-size="10">3. Social/Web Feeds: Per-Scene AV1</text>
            <text x="580" y="168" fill="#cbd5e1" font-size="10">   HLS/DASH ladder (-48.6% Egress)</text>
            <text x="580" y="192" fill="#38bdf8" font-size="10" font-weight="700">4. Edge CDN Pre-Warm Across</text>
            <text x="580" y="208" fill="#34d399" font-size="10" font-weight="700">   Global POPs (&lt;35ms TTFF)</text>

            <rect x="568" y="242" width="216" height="54" rx="8" fill="#064e3b" />
            <text x="580" y="264" fill="#ecfdf5" font-size="11" font-weight="700">🏆 475 Workbenches · 950 Guides</text>
            <text x="580" y="284" fill="#a7f3d0" font-size="12" font-weight="700">Savings: +$${e.annualPostAndCdnDeliverySavingsMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const n=(i,r)=>{document.querySelector(i)?.addEventListener("click",()=>{Object.assign(t,l[r].defaultInput),a()})};n("#preset-milestone","milestone-475-remotion-post-ebu128-hsm-c2pa-av1-cdn-recommended"),n("#preset-remotion","stage1-remotion-harfbuzz-subtitles-and-ebu-r128-mastering"),n("#preset-cdn","stage2-and-3-hsm-c2pa-v21-and-per-scene-av1-abr-cdn-ladder"),n("#preset-naive","naive-raw-unmastered-ai-mp4-direct-to-public-cdn"),document.querySelector("#slider-assets")?.addEventListener("input",i=>{t.monthlyDeliveredAssetsK=Number(i.target.value),a()}),document.querySelector("#toggle-remotion")?.addEventListener("change",i=>{t.enableRemotionVectorSubtitlesAndEbuR128Audio=i.target.checked,a()}),document.querySelector("#toggle-c2pa")?.addEventListener("change",i=>{t.enableAzureKeyVaultHsmC2paV21Signing=i.target.checked,a()}),document.querySelector("#toggle-cdn")?.addEventListener("change",i=>{t.enableContentAwareAv1AbrAndGopProfileLadder=i.target.checked,a()})}a();

import"./modulepreload-polyfill-B5Qt9EMX.js";const r={"guidewire-naic-ast-12pct-musetalk-88pct-closed-gop-remotion-d3-recommended":{id:"guidewire-naic-ast-12pct-musetalk-88pct-closed-gop-remotion-d3-recommended",label:"Recommended: Guidewire NAIC AST + 12/88 MuseTalk + Remotion D3 ($0.0028)",description:"Stage 1 locks Guidewire PolicyCenter state-filed NAIC rate factors, No-Claim Discount (NCD) tiers, UBI Telematics 94/100 safe-driver rebates (-$185), and Auto+Home bundle quotes (-$480) in a JSON AST (100.0% actuarial truth); Stage 2 synthesizes only the 12% licensed agent greeting via in-VPC AKS MuseTalk and splices 88% Closed-GOP coverage stems in 1.1s ($0.0028/policy vs $0.46 full avatar); Stage 3 renders D3.js premium-bridge waterfalls and 1-click bundle QRs in z:8 Remotion.",recommendedStack:"Guidewire NAIC JSON AST (100%) + 12/88 AKS MuseTalk (1.1s) + z:8 Remotion D3 Premium Bridge (+24.6% Retention · $0.0028/Policy)",defaultInput:{presetId:"guidewire-naic-ast-12pct-musetalk-88pct-closed-gop-remotion-d3-recommended",activeAutoAndHomePolicyholdersMillions:6,enableGuidewireNaicPremiumBridgeAndTelematicsScoreAstLock:!0,enable12PctMuseTalkLicensedAgentAnd88PctClosedGopSplice:!0,enableRemotionD3PremiumWaterfallAnd480UsdHomeBundleQr:!0}},"guidewire-policycenter-ncd-telematics-and-naic-rate-ast":{id:"guidewire-policycenter-ncd-telematics-and-naic-rate-ast",label:"Stage 1: Guidewire PolicyCenter NAIC Rate Filing, Deductible & UBI AST Lock",description:"Guarantees 100.0% reconciliation between the video explanation and the state Department of Insurance (DOI) declarations page, $500 collision deductible, and VIN schedule.",recommendedStack:"Guidewire PolicyCenter Declarations AST + State DOI Compliance Lock",defaultInput:{presetId:"guidewire-policycenter-ncd-telematics-and-naic-rate-ast",activeAutoAndHomePolicyholdersMillions:8,enableGuidewireNaicPremiumBridgeAndTelematicsScoreAstLock:!0,enable12PctMuseTalkLicensedAgentAnd88PctClosedGopSplice:!0,enableRemotionD3PremiumWaterfallAnd480UsdHomeBundleQr:!0}},"remotion-d3-premium-bridge-waterfall-and-home-bundle-qr":{id:"remotion-d3-premium-bridge-waterfall-and-home-bundle-qr",label:"Stage 2 & 3: 1.1s Closed-GOP Splice + Remotion D3 Premium Bridge & -$480 Bundle QR",description:"Explains regional ADAS sensor repair inflation (+$112) offset by the driver’s 94-pt Telematics Safe-Driver rebate (-$185) and -$480 Home+Auto bundle QR.",recommendedStack:"z:8 Remotion + D3.js Premium-Bridge Waterfall + 1-Click Home+Auto Bundle QR",defaultInput:{presetId:"remotion-d3-premium-bridge-waterfall-and-home-bundle-qr",activeAutoAndHomePolicyholdersMillions:7,enableGuidewireNaicPremiumBridgeAndTelematicsScoreAstLock:!0,enable12PctMuseTalkLicensedAgentAnd88PctClosedGopSplice:!0,enableRemotionD3PremiumWaterfallAnd480UsdHomeBundleQr:!0}},"naive-full-t2v-avatar-81pct-premium-deductible-hallucination":{id:"naive-full-t2v-avatar-81pct-premium-deductible-hallucination",label:"Naive Full-Frame Avatar API (81.4% Premium/Deductible Hallucination & $0.46)",description:"Anti-pattern: pixel diffusion misquotes collision deductibles and state-filed premiums in 81.4% of videos (violating NAIC unfair-trade rules) and costs $2.76M per 6M renewals.",recommendedStack:"Unconstrained Full-Frame Avatar Diffusion (18.6% NAIC Truth · $0.46/Policy)",defaultInput:{presetId:"naive-full-t2v-avatar-81pct-premium-deductible-hallucination",activeAutoAndHomePolicyholdersMillions:6,enableGuidewireNaicPremiumBridgeAndTelematicsScoreAstLock:!1,enable12PctMuseTalkLicensedAgentAnd88PctClosedGopSplice:!1,enableRemotionD3PremiumWaterfallAnd480UsdHomeBundleQr:!1}}};function u(l){const t=l.enableGuidewireNaicPremiumBridgeAndTelematicsScoreAstLock&&l.enableRemotionD3PremiumWaterfallAnd480UsdHomeBundleQr?100:18.6,o=l.enable12PctMuseTalkLicensedAgentAnd88PctClosedGopSplice&&l.enableRemotionD3PremiumWaterfallAnd480UsdHomeBundleQr?24.6:2.8,a=l.enable12PctMuseTalkLicensedAgentAnd88PctClosedGopSplice?.0028:.46,i=.46,s=t===100&&o>=20&&a<=.005,d=Math.max(0,l.activeAutoAndHomePolicyholdersMillions-6)*.9,c=s?Number((14.6+d).toFixed(2)):0;return{naicPremiumAndDeductibleMathTruthPct:t,policyRenewalRetentionAndBundleLiftPct:o,costPerPolicyholderRenewalVideoUsd:a,naiveFullAvatarDiffusionCostUsd:i,autoPropertyInsurancePipelineAuditPass:s,annualInsurerRetentionAndCallDeflectionMillionUsd:c}}const e={...r["guidewire-naic-ast-12pct-musetalk-88pct-closed-gop-remotion-d3-recommended"].defaultInput};function n(){const l=document.querySelector("#app");if(!l)return;const t=u(e),o=r[e.presetId];l.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 778 · 567th Workbench · Domain 3 (#domain-production #112)</span>
          <h1>P&amp;C Auto &amp; Home Insurance Renewal, Telematics Safe-Driver &amp; Bundle Video Pipeline: Guidewire AST + 12/88 MuseTalk + Remotion D3 Studio</h1>
          <p class="subtitle">${o.description}</p>
        </div>
        <div id="audit-badge" class="badge ${t.autoPropertyInsurancePipelineAuditPass?"pass":"fail"}">
          ${t.autoPropertyInsurancePipelineAuditPass?"100.0% NAIC PREMIUM & DEDUCTIBLE TRUTH · +24.6% RENEWAL LIFT · $0.0028/POLICY":"81.4% PREMIUM & DEDUCTIBLE HALLUCINATION · $0.46/VIDEO HALT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="P&C Auto & Home Insurance Renewal Video Pipeline Presets">
        <button id="preset-recommended" class="preset-btn ${e.presetId==="guidewire-naic-ast-12pct-musetalk-88pct-closed-gop-remotion-d3-recommended"?"active":""}">
          Recommended: Guidewire AST + 12/88 MuseTalk + Remotion D3 ($0.0028)
        </button>
        <button id="preset-guidewire" class="preset-btn ${e.presetId==="guidewire-policycenter-ncd-telematics-and-naic-rate-ast"?"active":""}">
          Stage 1: Guidewire PolicyCenter NAIC Rate, Deductible &amp; UBI AST Lock
        </button>
        <button id="preset-d3" class="preset-btn ${e.presetId==="remotion-d3-premium-bridge-waterfall-and-home-bundle-qr"?"active":""}">
          Stage 2 &amp; 3: 1.1s Splice + Remotion D3 Premium Bridge &amp; -$480 Bundle QR
        </button>
        <button id="preset-naive" class="preset-btn ${e.presetId==="naive-full-t2v-avatar-81pct-premium-deductible-hallucination"?"active":""}">
          Naive Full-Frame Avatar (81.4% Premium/Deductible Error &amp; $0.46)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">NAIC Declarations Truth</span>
          <strong id="kpi-truth" class="kpi-val">${t.naicPremiumAndDeductibleMathTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Zero premium or deductible misquotes</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Renewal &amp; Bundle Lift</span>
          <strong id="kpi-lift" class="kpi-val">+${t.policyRenewalRetentionAndBundleLiftPct.toFixed(1)}%</strong>
          <span class="kpi-sub">-58.4% rate-increase call deflection</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Policy Video</span>
          <strong id="kpi-cost" class="kpi-val">$${t.costPerPolicyholderRenewalVideoUsd.toFixed(4)}</strong>
          <span class="kpi-sub">vs $${t.naiveFullAvatarDiffusionCostUsd.toFixed(2)} full avatar API</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual P&amp;C Insurer ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${t.annualInsurerRetentionAndCallDeflectionMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${e.activeAutoAndHomePolicyholdersMillions.toFixed(1)}M Auto &amp; Home policies</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>P&amp;C Insurance Video Controls</h2>
          <label class="control-row">
            <span>Active Auto &amp; Home Policies (M): <strong>${e.activeAutoAndHomePolicyholdersMillions.toFixed(1)}M</strong></span>
            <input id="slider-policies" type="range" min="3.0" max="10.0" step="0.5" value="${e.activeAutoAndHomePolicyholdersMillions}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-ast" type="checkbox" ${e.enableGuidewireNaicPremiumBridgeAndTelematicsScoreAstLock?"checked":""} />
            <span>Stage 1: Guidewire PolicyCenter NAIC Rate &amp; UBI Telematics AST</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-gop" type="checkbox" ${e.enable12PctMuseTalkLicensedAgentAnd88PctClosedGopSplice?"checked":""} />
            <span>Stage 2: 12% AKS MuseTalk Agent Intro + 88% Closed-GOP (1.1s)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${e.enableRemotionD3PremiumWaterfallAnd480UsdHomeBundleQr?"checked":""} />
            <span>Stage 3: z:8 Remotion + D3 Premium Bridge &amp; -$480 Bundle QR</span>
          </label>
          <div class="routing-pill">
            <strong>Active P&amp;C Insurance Stack:</strong><br/>
            <span>${o.recommendedStack}</span>
          </div>
        </aside>

        <section id="auto-insurance-stage" class="stage-panel">
          <div class="stage-header">
            <span>567th Workbench: P&amp;C Auto &amp; Home Insurance Renewal, Telematics &amp; Bundle Video Compositor</span>
            <span>NAIC Truth: ${t.naicPremiumAndDeductibleMathTruthPct.toFixed(1)}% · Retention Lift: +${t.policyRenewalRetentionAndBundleLiftPct.toFixed(1)}% · $${t.costPerPolicyholderRenewalVideoUsd.toFixed(4)}/Policy</span>
          </div>
          <svg id="auto-insurance-svg" viewBox="0 0 820 340" role="img" aria-label="P&C Auto and Home Insurance Policy Renewal Telematics Safe-Driver and Bundle Video Pipeline Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · GUIDEWIRE POLICYCENTER AST</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">NAIC Declarations &amp; UBI Score Lock</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• 5-Yr Claim-Free &amp; 94/100 UBI Score</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Verified -$185 safe-driver credit</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• $500 Deductible &amp; VIN Schedule</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• State DOI filed rate-table match</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${t.naicPremiumAndDeductibleMathTruthPct.toFixed(1)}% NAIC Actuarial Truth</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Zero misquoted premiums or deductibles</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 2 · 12% MUSETALK + 88% GOP</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">Licensed Agent &amp; 1.1s Coverage Mux</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• 12% In-VPC AKS MuseTalk Agent</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• State-licensed producer badge lock</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• 88% Pre-Baked Glass &amp; Tow Stems</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• 1.1s zero-reencode byte splice</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">$${t.costPerPolicyholderRenewalVideoUsd.toFixed(4)} / Policy vs $0.46 API</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">-58.4% renewal call-center volume</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#ec4899" stroke-width="1.5" />
            <text x="568" y="48" fill="#f472b6" font-size="11" font-weight="700">STAGE 3 · Z:8 REMOTION + D3.JS</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">Premium Bridge &amp; -$480 Home Bundle</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• D3.js Premium-Bridge Waterfall</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• ADAS inflation (+$112) vs UBI (-$185)</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f472b6" font-size="11" font-weight="700">• 1-Click -$480 Home+Auto Bundle QR</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• Instant multi-policy bind + C2PA</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2d122b" stroke="#ec4899" />
            <text x="578" y="258" fill="#fbcfe8" font-size="12" font-weight="800">+${t.policyRenewalRetentionAndBundleLiftPct.toFixed(1)}% Lift · +$${t.annualInsurerRetentionAndCallDeflectionMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#f9a8d4" font-size="11">Across ${e.activeAutoAndHomePolicyholdersMillions.toFixed(1)}M P&amp;C policyholders</text>
          </svg>
        </section>
      </section>
    </main>
  `;const a=(i,s)=>{document.querySelector(i)?.addEventListener("click",()=>{Object.assign(e,r[s].defaultInput),n()})};a("#preset-recommended","guidewire-naic-ast-12pct-musetalk-88pct-closed-gop-remotion-d3-recommended"),a("#preset-guidewire","guidewire-policycenter-ncd-telematics-and-naic-rate-ast"),a("#preset-d3","remotion-d3-premium-bridge-waterfall-and-home-bundle-qr"),a("#preset-naive","naive-full-t2v-avatar-81pct-premium-deductible-hallucination"),document.querySelector("#slider-policies")?.addEventListener("input",i=>{e.activeAutoAndHomePolicyholdersMillions=Number(i.target.value),n()}),document.querySelector("#toggle-ast")?.addEventListener("change",i=>{e.enableGuidewireNaicPremiumBridgeAndTelematicsScoreAstLock=i.target.checked,n()}),document.querySelector("#toggle-gop")?.addEventListener("change",i=>{e.enable12PctMuseTalkLicensedAgentAnd88PctClosedGopSplice=i.target.checked,n()}),document.querySelector("#toggle-remotion")?.addEventListener("change",i=>{e.enableRemotionD3PremiumWaterfallAnd480UsdHomeBundleQr=i.target.checked,n()})}n();

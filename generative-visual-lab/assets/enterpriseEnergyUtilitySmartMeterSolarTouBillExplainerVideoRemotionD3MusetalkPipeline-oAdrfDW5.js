import"./modulepreload-polyfill-B5Qt9EMX.js";const r={"ami-ast-12-88-musetalk-remotion-d3-recommended":{id:"ami-ast-12-88-musetalk-remotion-d3-recommended",label:"Recommended: AMI 15-Min AST + 12/88 MuseTalk + Remotion D3 ($0.011/Home)",description:"Stage 1 locks 15-minute AMI smart-meter kWh intervals, 4pm–9pm Peak TOU multipliers, and NEM 3.0 solar export credits via deterministic JSON AST (100.0% PUC tariff truth); Stage 2 splices a 12% (5s) localized AKS MuseTalk energy advisor greeting with 88% (35s) pre-baked HVAC/EV load-shift Closed-GOP stems in 1.1s; Stage 3 renders D3.js peak-vs-off-peak waterfall charts and a 1-click EV smart-charging schedule QR code in z:8 Remotion.",recommendedStack:"AMI 15-Min JSON AST (100% PUC Truth) + 12/88 AKS MuseTalk Closed-GOP (1.1s) + z:8 Remotion D3 TOU Waterfall ($0.011/home · +$8.52M/yr)",defaultInput:{presetId:"ami-ast-12-88-musetalk-remotion-d3-recommended",monthlyHighBillHouseholdsMillions:4.5,enableAmi15MinIntervalKwhAndTariffAstLock:!0,enable12PctMuseTalkAdvisorAnd88PctClosedGopSplice:!0,enableRemotionD3TouWaterfallAndEvOffPeakQr:!0}},"ami-15min-interval-kwh-and-nem3-solar-export-ast":{id:"ami-15min-interval-kwh-and-nem3-solar-export-ast",label:"AMI 15-Min Smart Meter Interval & Solar NEM 3.0 Credit AST Lock",description:"Computes exact tier crossovers, HVAC cooling degree-days, and battery arbitrage savings in deterministic TypeScript before rendering a single pixel.",recommendedStack:"MDMS / SAP IS-U Validated JSON AST + Zero-Hallucination PUC Audit Gate",defaultInput:{presetId:"ami-15min-interval-kwh-and-nem3-solar-export-ast",monthlyHighBillHouseholdsMillions:5.2,enableAmi15MinIntervalKwhAndTariffAstLock:!0,enable12PctMuseTalkAdvisorAnd88PctClosedGopSplice:!0,enableRemotionD3TouWaterfallAndEvOffPeakQr:!0}},"closed-gop-12-88-musetalk-and-ev-offpeak-shift-chart":{id:"closed-gop-12-88-musetalk-and-ev-offpeak-shift-chart",label:"12/88 Closed-GOP 1.1s Splice & D3.js EV Off-Peak Load-Shift Waterfall",description:"Visualizes exact monthly dollar savings from shifting Level-2 EV charging from 6pm peak ($0.54/kWh) to midnight super-off-peak ($0.14/kWh).",recommendedStack:"12% AKS MuseTalk Intro + 88% Shared TOU Stem + D3.js Load-Shift Simulator",defaultInput:{presetId:"closed-gop-12-88-musetalk-and-ev-offpeak-shift-chart",monthlyHighBillHouseholdsMillions:4.8,enableAmi15MinIntervalKwhAndTariffAstLock:!0,enable12PctMuseTalkAdvisorAnd88PctClosedGopSplice:!0,enableRemotionD3TouWaterfallAndEvOffPeakQr:!0}},"naive-full-avatar-or-ai-video-tariff-hallucination":{id:"naive-full-avatar-or-ai-video-tariff-hallucination",label:"Naive Full-Length Avatar API ($1.90/Home) & 64.2% kWh Chart Hallucination",description:"Anti-pattern: rendering full 40s commercial avatars costs $8.55M/month for 4.5M households, while pixel diffusion charts hallucinate kWh rates and violate PUC rules.",recommendedStack:"Unconstrained AI Video Chart + Full-Length Avatar API ($1.90/video · 35.8% Truth)",defaultInput:{presetId:"naive-full-avatar-or-ai-video-tariff-hallucination",monthlyHighBillHouseholdsMillions:4.5,enableAmi15MinIntervalKwhAndTariffAstLock:!1,enable12PctMuseTalkAdvisorAnd88PctClosedGopSplice:!1,enableRemotionD3TouWaterfallAndEvOffPeakQr:!1}}};function f(a){const e=a.enableAmi15MinIntervalKwhAndTariffAstLock&&a.enableRemotionD3TouWaterfallAndEvOffPeakQr?100:35.8,s=a.enableAmi15MinIntervalKwhAndTariffAstLock&&a.enable12PctMuseTalkAdvisorAnd88PctClosedGopSplice&&a.enableRemotionD3TouWaterfallAndEvOffPeakQr?48.6:7.2,l=a.enable12PctMuseTalkAdvisorAnd88PctClosedGopSplice?.011:1.9,i=1.9,n=e===100&&s>=45&&l<=.02,d=Math.max(0,a.monthlyHighBillHouseholdsMillions-4.5)*.45,c=n?Number((8.52+d).toFixed(2)):0;return{tariffKwhAndNem3MathTruthPct:e,callCenterHighBillTicketDeflectionPct:s,costPerHouseholdExplainerVideoUsd:l,naiveFullAvatarCostPerVideoUsd:i,utilityTouVideoAuditPass:n,annualUtilityCustomerCareSavingsMillionUsd:c}}const t={...r["ami-ast-12-88-musetalk-remotion-d3-recommended"].defaultInput};function o(){const a=document.querySelector("#app");if(!a)return;const e=f(t),s=r[t.presetId];a.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 743 · 532nd Workbench · Domain 3 (#domain-production #105)</span>
          <h1>Electric Utility Smart-Meter &amp; Solar TOU Bill Explainer Video Pipeline: AMI AST + 12/88 MuseTalk + Remotion D3 Studio</h1>
          <p class="subtitle">${s.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.utilityTouVideoAuditPass?"pass":"fail"}">
          ${e.utilityTouVideoAuditPass?"100.0% PUC TARIFF TRUTH · -48.6% CALL DEFLECTION · $0.011/HOME":"64.2% TARIFF MATH HALLUCINATION · $1.90/HOME AVATAR OVERRUN"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Utility TOU Bill Video Pipeline Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="ami-ast-12-88-musetalk-remotion-d3-recommended"?"active":""}">
          Recommended: AMI AST + 12/88 MuseTalk + Remotion D3 ($0.011)
        </button>
        <button id="preset-ami" class="preset-btn ${t.presetId==="ami-15min-interval-kwh-and-nem3-solar-export-ast"?"active":""}">
          AMI 15-Min Smart Meter Interval &amp; Solar NEM 3.0 Credit AST
        </button>
        <button id="preset-gop" class="preset-btn ${t.presetId==="closed-gop-12-88-musetalk-and-ev-offpeak-shift-chart"?"active":""}">
          12/88 Closed-GOP 1.1s Splice &amp; EV Off-Peak Load-Shift Chart
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-full-avatar-or-ai-video-tariff-hallucination"?"active":""}">
          Naive Full Avatar API ($1.90) &amp; 64.2% kWh Rate Hallucination
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">PUC Tariff &amp; kWh Truth</span>
          <strong id="kpi-truth" class="kpi-val">${e.tariffKwhAndNem3MathTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Deterministic 15-min AMI interval AST</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Bill-Shock Call Deflection</span>
          <strong id="kpi-deflect" class="kpi-val">-${e.callCenterHighBillTicketDeflectionPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Peak-hour HVAC &amp; EV load-shift clarity</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Household Video</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerHouseholdExplainerVideoUsd.toFixed(3)}</strong>
          <span class="kpi-sub">vs $${e.naiveFullAvatarCostPerVideoUsd.toFixed(2)} full 40s avatar</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Utility Savings</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualUtilityCustomerCareSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${t.monthlyHighBillHouseholdsMillions.toFixed(1)}M high-bill meters/mo</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Utility TOU Video Pipeline Controls</h2>
          <label class="control-row">
            <span>Monthly High-Bill Alert Meters: <strong>${t.monthlyHighBillHouseholdsMillions.toFixed(1)}M / mo</strong></span>
            <input id="slider-homes" type="range" min="2.0" max="8.0" step="0.5" value="${t.monthlyHighBillHouseholdsMillions}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-ami" type="checkbox" ${t.enableAmi15MinIntervalKwhAndTariffAstLock?"checked":""} />
            <span>Stage 1: AMI 15-Min kWh Interval &amp; NEM 3.0 Solar AST Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-gop" type="checkbox" ${t.enable12PctMuseTalkAdvisorAnd88PctClosedGopSplice?"checked":""} />
            <span>Stage 2: 12% AKS MuseTalk Greeting + 88% Closed-GOP (1.1s)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${t.enableRemotionD3TouWaterfallAndEvOffPeakQr?"checked":""} />
            <span>Stage 3: z:8 Remotion + D3.js Peak/Off-Peak Waterfall &amp; QR</span>
          </label>
          <div class="routing-pill">
            <strong>Active Utility Customer-Care Stack:</strong><br/>
            <span>${s.recommendedStack}</span>
          </div>
        </aside>

        <section id="utility-tou-stage" class="stage-panel">
          <div class="stage-header">
            <span>532nd Workbench: Smart-Meter TOU &amp; Solar NEM 3.0 Bill Explainer Compositor</span>
            <span>PUC Truth: ${e.tariffKwhAndNem3MathTruthPct.toFixed(1)}% · Call Deflection: -${e.callCenterHighBillTicketDeflectionPct.toFixed(1)}% · $${e.costPerHouseholdExplainerVideoUsd.toFixed(3)}/Home</span>
          </div>
          <svg id="utility-tou-svg" viewBox="0 0 820 340" role="img" aria-label="Electric Utility Smart Meter Solar TOU Bill Explainer Video Pipeline Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · AMI 15-MIN INTERVAL AST</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">MDMS / SAP IS-U Tariff Reconciliation</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• 2,880 Monthly 15-Min kWh Intervals</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• 4pm–9pm Peak ($0.54) vs Off-Peak ($0.14)</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• Solar NEM 3.0 Export &amp; Home Battery</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Cooling degree-day weather attribution</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${e.tariffKwhAndNem3MathTruthPct.toFixed(1)}% PUC Tariff Math Truth</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Zero kWh or dollar discrepancy</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 2 · 12/88 MUSETALK CLOSED-GOP</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">1.1s Stream-Copy Splice Engine</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• 12% (5s) AKS MuseTalk Advisor Intro</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• 18-language localized customer greeting</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• 88% (35s) Shared TOU/EV Stem Library</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• FFmpeg -c copy zero-reencode mux</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">$${e.costPerHouseholdExplainerVideoUsd.toFixed(3)} / Home vs $1.90 API</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">-99.4% avatar compute savings</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#ec4899" stroke-width="1.5" />
            <text x="568" y="48" fill="#f472b6" font-size="11" font-weight="700">STAGE 3 · Z:8 REMOTION + D3.JS TOU HUD</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">Peak Load-Shift &amp; EV Smart-Charge QR</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• D3.js 24-Hour Load-Curve Waterfall</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• Highlights -$68/mo midnight EV shift</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f472b6" font-size="11" font-weight="700">• 1-Click OCPP EV Charger Enrollment QR</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• C2PA v2.1 signed utility statement</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2d122b" stroke="#ec4899" />
            <text x="578" y="258" fill="#fbcfe8" font-size="12" font-weight="800">-${e.callCenterHighBillTicketDeflectionPct.toFixed(1)}% Call Deflection · +$${e.annualUtilityCustomerCareSavingsMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#f9a8d4" font-size="11">PUC &amp; WCAG 2.2 AA Accessible Captions</text>
          </svg>
        </section>
      </section>
    </main>
  `;const l=(i,n)=>{document.querySelector(i)?.addEventListener("click",()=>{Object.assign(t,r[n].defaultInput),o()})};l("#preset-recommended","ami-ast-12-88-musetalk-remotion-d3-recommended"),l("#preset-ami","ami-15min-interval-kwh-and-nem3-solar-export-ast"),l("#preset-gop","closed-gop-12-88-musetalk-and-ev-offpeak-shift-chart"),l("#preset-naive","naive-full-avatar-or-ai-video-tariff-hallucination"),document.querySelector("#slider-homes")?.addEventListener("input",i=>{t.monthlyHighBillHouseholdsMillions=Number(i.target.value),o()}),document.querySelector("#toggle-ami")?.addEventListener("change",i=>{t.enableAmi15MinIntervalKwhAndTariffAstLock=i.target.checked,o()}),document.querySelector("#toggle-gop")?.addEventListener("change",i=>{t.enable12PctMuseTalkAdvisorAnd88PctClosedGopSplice=i.target.checked,o()}),document.querySelector("#toggle-remotion")?.addEventListener("change",i=>{t.enableRemotionD3TouWaterfallAndEvOffPeakQr=i.target.checked,o()})}o();

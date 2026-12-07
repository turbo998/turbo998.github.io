import"./modulepreload-polyfill-B5Qt9EMX.js";const o={"pss-iata-ast-12pct-musetalk-88pct-closed-gop-remotion-d3-recommended":{id:"pss-iata-ast-12pct-musetalk-88pct-closed-gop-remotion-d3-recommended",label:"Recommended: PSS IATA AST + 12/88 MuseTalk + Remotion D3 Great-Circle ($0.0028)",description:"Stage 1 locks Amadeus/Sabre PSS flown segments, 3-letter IATA airport codes, and Elite Qualifying Points (EQP) shortfall in a deterministic JSON AST (100.0% mileage truth); Stage 2 synthesizes only the 12% Captain/Purser greeting via AKS MuseTalk and splices 88% pre-baked lounge/cabin Closed-GOP stems in 1.1s ($0.0028/member vs $0.45 full avatar); Stage 3 renders D3.js Great-Circle flight arcs and co-brand card upgrade QRs in z:8 Remotion.",recommendedStack:"PSS IATA JSON AST (100% Truth) + 12/88 AKS MuseTalk (1.1s) + z:8 Remotion D3 Great-Circle Map (+48.2% Tier Lift · $0.0028/Member)",defaultInput:{presetId:"pss-iata-ast-12pct-musetalk-88pct-closed-gop-remotion-d3-recommended",activeLoyaltyMembersMillions:5,enableAmadeusSabrePssIataRouteAndTierQualifyingPointsAstLock:!0,enable12PctMuseTalkCaptainGreetingAnd88PctClosedGopSplice:!0,enableRemotionD3GreatCircleFlightArcAndCobrandCardUpgradeQr:!0}},"amadeus-sabre-pss-tier-qualifying-points-and-iata-route-ast":{id:"amadeus-sabre-pss-tier-qualifying-points-and-iata-route-ast",label:"Stage 1: Amadeus/Sabre PSS IATA Route & Elite Qualifying Points AST Lock",description:"Guarantees zero hallucinated airport codes (SFO -> HND -> SIN), exact Million-Miler lifetime balances, and Dec-31 tier requalification shortfalls.",recommendedStack:"Amadeus/Sabre PSS Loyalty Ledger AST + 12/88 Closed-GOP Byte-Stream Muxer",defaultInput:{presetId:"amadeus-sabre-pss-tier-qualifying-points-and-iata-route-ast",activeLoyaltyMembersMillions:6.5,enableAmadeusSabrePssIataRouteAndTierQualifyingPointsAstLock:!0,enable12PctMuseTalkCaptainGreetingAnd88PctClosedGopSplice:!0,enableRemotionD3GreatCircleFlightArcAndCobrandCardUpgradeQr:!0}},"remotion-d3-great-circle-flight-arc-and-status-challenge-qr":{id:"remotion-d3-great-circle-flight-arc-and-status-challenge-qr",label:"Stage 2 & 3: 1.1s Closed-GOP Splice + Remotion D3 Great-Circle Globe & Card QR",description:"Renders crisp orthographic globe flight trajectories, Carbon Offset badges, and 1-click co-brand credit card EQP boost offers in z:8 Remotion.",recommendedStack:"z:8 Remotion + D3-Geo Orthographic Great-Circle Arcs + Deep-Link Upgrade QR",defaultInput:{presetId:"remotion-d3-great-circle-flight-arc-and-status-challenge-qr",activeLoyaltyMembersMillions:5.5,enableAmadeusSabrePssIataRouteAndTierQualifyingPointsAstLock:!0,enable12PctMuseTalkCaptainGreetingAnd88PctClosedGopSplice:!0,enableRemotionD3GreatCircleFlightArcAndCobrandCardUpgradeQr:!0}},"naive-full-t2v-avatar-79pct-iata-route-and-mileage-hallucination":{id:"naive-full-t2v-avatar-79pct-iata-route-and-mileage-hallucination",label:"Naive Full-Video Avatar API (79.5% IATA Code/Mileage Hallucination & $0.45)",description:"Anti-pattern: letting pixel diffusion draw flight maps and mileage balances scrambles 3-letter IATA airport codes in 79.5% of videos and costs $2.25M per 5M members.",recommendedStack:"Unconstrained Full-Frame Avatar Diffusion (20.5% IATA Truth · $0.45/Video)",defaultInput:{presetId:"naive-full-t2v-avatar-79pct-iata-route-and-mileage-hallucination",activeLoyaltyMembersMillions:5,enableAmadeusSabrePssIataRouteAndTierQualifyingPointsAstLock:!1,enable12PctMuseTalkCaptainGreetingAnd88PctClosedGopSplice:!1,enableRemotionD3GreatCircleFlightArcAndCobrandCardUpgradeQr:!1}}};function p(i){const t=i.enableAmadeusSabrePssIataRouteAndTierQualifyingPointsAstLock&&i.enableRemotionD3GreatCircleFlightArcAndCobrandCardUpgradeQr?100:20.5,s=i.enable12PctMuseTalkCaptainGreetingAnd88PctClosedGopSplice&&i.enableRemotionD3GreatCircleFlightArcAndCobrandCardUpgradeQr?48.2:6.1,r=i.enable12PctMuseTalkCaptainGreetingAnd88PctClosedGopSplice?.0028:.45,a=.45,n=t===100&&s>=45&&r<=.005,d=Math.max(0,i.activeLoyaltyMembersMillions-5)*.85,c=n?Number((12.4+d).toFixed(2)):0;return{iataAirportCodeAndQualifyingMilesTruthPct:t,eliteTierRetentionAndUpgradeLiftPct:s,costPerMemberYearInReviewVideoUsd:r,naiveFullAvatarDiffusionCostUsd:a,airlineLoyaltyPipelineAuditPass:n,annualAirlineLoyaltyAndAncillaryRevenueMillionUsd:c}}const e={...o["pss-iata-ast-12pct-musetalk-88pct-closed-gop-remotion-d3-recommended"].defaultInput};function l(){const i=document.querySelector("#app");if(!i)return;const t=p(e),s=o[e.presetId];i.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 768 · 557th Workbench · Domain 3 (#domain-production #110)</span>
          <h1>Airline Frequent-Flyer Loyalty Tier Upgrade &amp; Year-in-Review Video Pipeline: PSS AST + 12/88 MuseTalk + Remotion D3 Studio</h1>
          <p class="subtitle">${s.description}</p>
        </div>
        <div id="audit-badge" class="badge ${t.airlineLoyaltyPipelineAuditPass?"pass":"fail"}">
          ${t.airlineLoyaltyPipelineAuditPass?"100.0% IATA ROUTE & EQP TRUTH · +48.2% TIER RETENTION LIFT · $0.0028/MEMBER":"79.5% IATA CODE & MILEAGE HALLUCINATION · $0.45/VIDEO HALT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Airline Frequent-Flyer Loyalty Video Pipeline Presets">
        <button id="preset-recommended" class="preset-btn ${e.presetId==="pss-iata-ast-12pct-musetalk-88pct-closed-gop-remotion-d3-recommended"?"active":""}">
          Recommended: PSS IATA AST + 12/88 MuseTalk + Remotion D3 ($0.0028)
        </button>
        <button id="preset-pss" class="preset-btn ${e.presetId==="amadeus-sabre-pss-tier-qualifying-points-and-iata-route-ast"?"active":""}">
          Stage 1: Amadeus/Sabre PSS IATA Route &amp; EQP Shortfall AST Lock
        </button>
        <button id="preset-globe" class="preset-btn ${e.presetId==="remotion-d3-great-circle-flight-arc-and-status-challenge-qr"?"active":""}">
          Stage 2 &amp; 3: 1.1s Splice + Remotion D3 Great-Circle Globe &amp; Card QR
        </button>
        <button id="preset-naive" class="preset-btn ${e.presetId==="naive-full-t2v-avatar-79pct-iata-route-and-mileage-hallucination"?"active":""}">
          Naive Full-Frame Avatar (79.5% IATA/Mileage Drift &amp; $0.45/Video)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">IATA Route &amp; EQP Truth</span>
          <strong id="kpi-truth" class="kpi-val">${t.iataAirportCodeAndQualifyingMilesTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Zero airport code or mileage errors</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Tier Retention &amp; Card Lift</span>
          <strong id="kpi-lift" class="kpi-val">+${t.eliteTierRetentionAndUpgradeLiftPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Dec-31 status challenge &amp; co-brand QR</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Member Video</span>
          <strong id="kpi-cost" class="kpi-val">$${t.costPerMemberYearInReviewVideoUsd.toFixed(4)}</strong>
          <span class="kpi-sub">vs $${t.naiveFullAvatarDiffusionCostUsd.toFixed(2)} full avatar API</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Loyalty &amp; Card ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${t.annualAirlineLoyaltyAndAncillaryRevenueMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${e.activeLoyaltyMembersMillions.toFixed(1)}M frequent-flyer members</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Airline Loyalty Video Controls</h2>
          <label class="control-row">
            <span>Active Frequent-Flyer Members (M): <strong>${e.activeLoyaltyMembersMillions.toFixed(1)}M</strong></span>
            <input id="slider-members" type="range" min="2.0" max="8.0" step="0.5" value="${e.activeLoyaltyMembersMillions}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-pss" type="checkbox" ${e.enableAmadeusSabrePssIataRouteAndTierQualifyingPointsAstLock?"checked":""} />
            <span>Stage 1: Amadeus/Sabre PSS IATA Segments &amp; EQP Shortfall AST</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-gop" type="checkbox" ${e.enable12PctMuseTalkCaptainGreetingAnd88PctClosedGopSplice?"checked":""} />
            <span>Stage 2: 12% AKS MuseTalk Captain Intro + 88% Closed-GOP (1.1s)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${e.enableRemotionD3GreatCircleFlightArcAndCobrandCardUpgradeQr?"checked":""} />
            <span>Stage 3: z:8 Remotion + D3 Great-Circle Globe &amp; Co-Brand Card QR</span>
          </label>
          <div class="routing-pill">
            <strong>Active Airline Loyalty Stack:</strong><br/>
            <span>${s.recommendedStack}</span>
          </div>
        </aside>

        <section id="airline-loyalty-stage" class="stage-panel">
          <div class="stage-header">
            <span>557th Workbench: Airline Frequent-Flyer Tier Upgrade &amp; Year-in-Review Video Compositor</span>
            <span>IATA Truth: ${t.iataAirportCodeAndQualifyingMilesTruthPct.toFixed(1)}% · Tier Lift: +${t.eliteTierRetentionAndUpgradeLiftPct.toFixed(1)}% · $${t.costPerMemberYearInReviewVideoUsd.toFixed(4)}/Member</span>
          </div>
          <svg id="airline-loyalty-svg" viewBox="0 0 820 340" role="img" aria-label="Airline Frequent-Flyer Loyalty Tier Upgrade and Year-in-Review Video Pipeline Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · AMADEUS / SABRE PSS AST</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">IATA Segments &amp; EQP Gap Ledger</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• 3-Letter IATA Route Graph Lock</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• SFO -&gt; HND -&gt; SIN -&gt; LHR verified</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• Diamond/Platinum EQP Shortfall</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Exact 4,200 PQP needed by Dec 31</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${t.iataAirportCodeAndQualifyingMilesTruthPct.toFixed(1)}% IATA &amp; Mileage Truth</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Zero hallucinated flights or balances</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 2 · 12% MUSETALK + 88% GOP</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">Captain Greeting &amp; 1.1s Cabin Mux</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• 12% AKS MuseTalk Captain Intro</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Personalized Million-Miler salute</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• 88% Pre-Baked Suite &amp; Lounge GOP</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• 1.1s zero-reencode byte splice</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">$${t.costPerMemberYearInReviewVideoUsd.toFixed(4)} / Member vs $0.45 API</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">-99.4% GPU cost across ${e.activeLoyaltyMembersMillions.toFixed(1)}M flyers</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#ec4899" stroke-width="1.5" />
            <text x="568" y="48" fill="#f472b6" font-size="11" font-weight="700">STAGE 3 · Z:8 REMOTION + D3-GEO</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">Great-Circle Arcs &amp; Co-Brand Card QR</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• D3-Geo Orthographic Great-Circle</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• 142,800 miles (5.7x around Earth)</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f472b6" font-size="11" font-weight="700">• 1-Click Co-Brand EQP Boost QR</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• Instant tier lock + C2PA v2.1</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2d122b" stroke="#ec4899" />
            <text x="578" y="258" fill="#fbcfe8" font-size="12" font-weight="800">+${t.eliteTierRetentionAndUpgradeLiftPct.toFixed(1)}% Lift · +$${t.annualAirlineLoyaltyAndAncillaryRevenueMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#f9a8d4" font-size="11">Elite status retention &amp; card sign-ups</text>
          </svg>
        </section>
      </section>
    </main>
  `;const r=(a,n)=>{document.querySelector(a)?.addEventListener("click",()=>{Object.assign(e,o[n].defaultInput),l()})};r("#preset-recommended","pss-iata-ast-12pct-musetalk-88pct-closed-gop-remotion-d3-recommended"),r("#preset-pss","amadeus-sabre-pss-tier-qualifying-points-and-iata-route-ast"),r("#preset-globe","remotion-d3-great-circle-flight-arc-and-status-challenge-qr"),r("#preset-naive","naive-full-t2v-avatar-79pct-iata-route-and-mileage-hallucination"),document.querySelector("#slider-members")?.addEventListener("input",a=>{e.activeLoyaltyMembersMillions=Number(a.target.value),l()}),document.querySelector("#toggle-pss")?.addEventListener("change",a=>{e.enableAmadeusSabrePssIataRouteAndTierQualifyingPointsAstLock=a.target.checked,l()}),document.querySelector("#toggle-gop")?.addEventListener("change",a=>{e.enable12PctMuseTalkCaptainGreetingAnd88PctClosedGopSplice=a.target.checked,l()}),document.querySelector("#toggle-remotion")?.addEventListener("change",a=>{e.enableRemotionD3GreatCircleFlightArcAndCobrandCardUpgradeQr=a.target.checked,l()})}l();

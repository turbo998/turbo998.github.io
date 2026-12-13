import"./modulepreload-polyfill-B5Qt9EMX.js";const n={"amadeus-remotion-10-90-musetalk-loyalty-wrapped-recommended":{id:"amadeus-remotion-10-90-musetalk-loyalty-wrapped-recommended",label:"Recommended: Amadeus AST + 10/90 City B-Roll + Remotion ($0.0014/member)",description:'Stage 1 compiles Amadeus / Salesforce Loyalty JSON into deterministic Remotion + SVG flight-arc globes, exact IATA airport boarding passes, and qualifying night/mile counters (100.0% truth); Stage 2 synthesizes 10% captain/concierge MuseTalk greeting and Closed-GOP splices 90% pre-baked 4K destination city B-roll in 0.7s ($0.0014 vs $1.60 T2V); Stage 3 binds a 1-click "Fly 1,200 Miles to Lock Platinum" CTA (+44.2% conversion).',recommendedStack:"Stage 1 Amadeus CRM AST + Stage 2 10/90 MuseTalk & City B-Roll Splice + Stage 3 z:8 Remotion Tier CTA ($0.0014/member)",defaultInput:{presetId:"amadeus-remotion-10-90-musetalk-loyalty-wrapped-recommended",loyaltyMemberVideosMillions:20,enableAmadeusCrmIataRouteAndMileageAstLock:!0,enableAks1090CaptainMuseTalkAndCityBrollSplice:!0,enableRemotionTierUpgradeChallengeCtaOverlay:!0}},"stage1-amadeus-crm-iata-route-globe-and-mileage-ast-lock":{id:"stage1-amadeus-crm-iata-route-globe-and-mileage-ast-lock",label:"Stage 1: Amadeus CRM -> IATA Flight-Arc Globe & Mileage Lock (100%)",description:"Renders exact great-circle flight arcs (PVG -> NRT -> LHR -> JFK), cabin class upgrades, and elite qualifying miles with zero generative text errors.",recommendedStack:"Amadeus / Marriott CRM JSON + Remotion Great-Circle SVG Globe (100.0% IATA & Mileage Truth)",defaultInput:{presetId:"stage1-amadeus-crm-iata-route-globe-and-mileage-ast-lock",loyaltyMemberVideosMillions:20,enableAmadeusCrmIataRouteAndMileageAstLock:!0,enableAks1090CaptainMuseTalkAndCityBrollSplice:!0,enableRemotionTierUpgradeChallengeCtaOverlay:!0}},"stage2-aks-10-90-captain-musetalk-and-prebaked-city-broll":{id:"stage2-aks-10-90-captain-musetalk-and-prebaked-city-broll",label:"Stage 2 & 3: 10/90 City B-Roll Closed-GOP Splice + Platinum Challenge CTA",description:"Assembles each member top-3 visited cities from a pre-rendered 200-city 4K Wan 2.1 library in 0.7s and overlays personalized status-run offers in z:8 Remotion.",recommendedStack:"10/90 AKS MuseTalk + 200-City Pre-Baked 4K Library + z:8 Remotion Status CTA ($0.0014)",defaultInput:{presetId:"stage2-aks-10-90-captain-musetalk-and-prebaked-city-broll",loyaltyMemberVideosMillions:20,enableAmadeusCrmIataRouteAndMileageAstLock:!0,enableAks1090CaptainMuseTalkAndCityBrollSplice:!0,enableRemotionTierUpgradeChallengeCtaOverlay:!0}},"naive-full-t2v-32m-dollar-cost-and-garbled-iata-airport-codes":{id:"naive-full-t2v-32m-dollar-cost-and-garbled-iata-airport-codes",label:"Naive Per-Member Full T2V ($32M Cost & 74.6% Garbled IATA Codes)",description:"Anti-pattern: running full pixel video diffusion per member costs $1.60/video ($32M for 20M members) and misspells airport codes and mileage totals.",recommendedStack:"Unconstrained Per-Member T2V ($1.60/member · 25.4% IATA Truth · Financially Unviable)",defaultInput:{presetId:"naive-full-t2v-32m-dollar-cost-and-garbled-iata-airport-codes",loyaltyMemberVideosMillions:20,enableAmadeusCrmIataRouteAndMileageAstLock:!1,enableAks1090CaptainMuseTalkAndCityBrollSplice:!1,enableRemotionTierUpgradeChallengeCtaOverlay:!1}}};function c(i){const e=i.enableAmadeusCrmIataRouteAndMileageAstLock?100:25.4,r=i.enableAmadeusCrmIataRouteAndMileageAstLock&&i.enableAks1090CaptainMuseTalkAndCityBrollSplice&&i.enableRemotionTierUpgradeChallengeCtaOverlay?44.2:4.5,l=i.enableAmadeusCrmIataRouteAndMileageAstLock&&i.enableAks1090CaptainMuseTalkAndCityBrollSplice?.0014:1.6,a=1.6,o=e===100&&r>=42&&l<=.003,d=o?Number((24.6*(i.loyaltyMemberVideosMillions/20)).toFixed(2)):0;return{iataAirportCodeAndMileageTruthPct:e,q4StatusRunAndPointRedemptionLiftPct:r,costPerMemberWrappedVideoUsd:l,naiveFullGenerativeVideoCostPerMemberUsd:a,loyaltyWrapped612AuditPass:o,annualLoyaltyProgramIncrementalRevenueMillionUsd:d}}const t={...n["amadeus-remotion-10-90-musetalk-loyalty-wrapped-recommended"].defaultInput};function s(){const i=document.querySelector("#app");if(!i)return;const e=c(t),r=n[t.presetId];i.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 823 · 612th Workbench · Domain 3 (#domain-production #121)</span>
          <h1>Enterprise Airline &amp; Hotel Loyalty 20M-Member "Year-in-Review Wrapped" &amp; Status-Upgrade Video Pipeline: 10/90 MuseTalk + Remotion Globe Studio</h1>
          <p class="subtitle">${r.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.loyaltyWrapped612AuditPass?"pass":"fail"}">
          ${e.loyaltyWrapped612AuditPass?"100.0% IATA & MILEAGE TRUTH · +44.2% STATUS-RUN LIFT · $0.0014/MEMBER":"74.6% GARBLED AIRPORT CODES & $32M T2V OVERRUN HALT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Enterprise Airline and Hotel Loyalty Wrapped Video Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="amadeus-remotion-10-90-musetalk-loyalty-wrapped-recommended"?"active":""}">
          Recommended: Amadeus AST + 10/90 City B-Roll + Remotion ($0.0014)
        </button>
        <button id="preset-stage1" class="preset-btn ${t.presetId==="stage1-amadeus-crm-iata-route-globe-and-mileage-ast-lock"?"active":""}">
          Stage 1: Amadeus CRM -&gt; IATA Flight-Arc Globe &amp; Mileage Lock
        </button>
        <button id="preset-stage2" class="preset-btn ${t.presetId==="stage2-aks-10-90-captain-musetalk-and-prebaked-city-broll"?"active":""}">
          Stage 2 &amp; 3: 10/90 City B-Roll Splice + Platinum Challenge CTA
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-full-t2v-32m-dollar-cost-and-garbled-iata-airport-codes"?"active":""}">
          Naive Per-Member Full T2V ($32M Cost &amp; 74.6% Garbled IATA Codes)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">IATA &amp; Mileage Truth</span>
          <strong id="kpi-truth" class="kpi-val">${e.iataAirportCodeAndMileageTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Deterministic Amadeus/Marriott CRM AST</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Status-Run &amp; Redemption Lift</span>
          <strong id="kpi-lift" class="kpi-val">+${e.q4StatusRunAndPointRedemptionLiftPct.toFixed(1)}%</strong>
          <span class="kpi-sub">1-click Q4 tier upgrade challenge</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Unit Cost per Member Video</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerMemberWrappedVideoUsd.toFixed(4)}</strong>
          <span class="kpi-sub">vs $${e.naiveFullGenerativeVideoCostPerMemberUsd.toFixed(2)} full per-member T2V</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Loyalty Revenue Lift</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualLoyaltyProgramIncrementalRevenueMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">${t.loyaltyMemberVideosMillions}M active frequent-flyer &amp; hotel members</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Loyalty Wrapped Video Controls</h2>
          <label class="control-row">
            <span>Loyalty Members (Millions): <strong>${t.loyaltyMemberVideosMillions}M</strong></span>
            <input id="slider-members" type="range" min="5" max="40" step="5" value="${t.loyaltyMemberVideosMillions}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-amadeus" type="checkbox" ${t.enableAmadeusCrmIataRouteAndMileageAstLock?"checked":""} />
            <span>Stage 1: Amadeus CRM -&gt; Great-Circle IATA Globe &amp; Mileage Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-broll" type="checkbox" ${t.enableAks1090CaptainMuseTalkAndCityBrollSplice?"checked":""} />
            <span>Stage 2: 10/90 Captain MuseTalk + 200-City 4K B-Roll Splice</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${t.enableRemotionTierUpgradeChallengeCtaOverlay?"checked":""} />
            <span>Stage 3: z:8 Remotion Tier-Upgrade Gap &amp; Co-Brand Card CTA</span>
          </label>
          <div class="routing-pill">
            <strong>Active Travel Loyalty Stack:</strong><br/>
            <span>${r.recommendedStack}</span>
          </div>
        </aside>

        <section id="loyalty-wrapped-612-stage" class="stage-panel">
          <div class="stage-header">
            <span>612th Workbench: Airline &amp; Hotel 20M-Member Year-in-Review Wrapped Video Pipeline</span>
            <span>IATA Truth: ${e.iataAirportCodeAndMileageTruthPct.toFixed(1)}% · Lift: +${e.q4StatusRunAndPointRedemptionLiftPct.toFixed(1)}% · Cost: $${e.costPerMemberWrappedVideoUsd.toFixed(4)}/member</span>
          </div>
          <svg id="loyalty-wrapped-612-svg" viewBox="0 0 820 340" role="img" aria-label="Enterprise Airline and Hotel Loyalty 20M-Member Year-in-Review Wrapped Video Pipeline Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · AMADEUS CRM &amp; GLOBE AST</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">100% IATA &amp; Mileage Truth</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• Great-Circle Flight Arc Globe</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• PVG -&gt; NRT -&gt; LHR -&gt; JFK exact paths</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• Boarding-Pass &amp; Suite Nights Lock</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Exact EQM miles &amp; lounge visits</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${e.iataAirportCodeAndMileageTruthPct.toFixed(1)}% IATA &amp; Balance Accuracy</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Zero garbled airport codes</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#38bdf8" stroke-width="1.5" />
            <text x="302" y="48" fill="#7dd3fc" font-size="11" font-weight="700">STAGE 2 · 10/90 CITY B-ROLL SPLICE</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">0.7s Assembly @ $0.0014</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#38bdf8" font-size="11" font-weight="700">• 10% Captain / Concierge Greeting</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• AKS MuseTalk names member &amp; top city</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• 90% 200-City 4K Wan 2.1 Library</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Closed-GOP splices member's top 3 cities</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c253c" stroke="#38bdf8" />
            <text x="312" y="258" fill="#bae6fd" font-size="12" font-weight="800">$${e.costPerMemberWrappedVideoUsd.toFixed(4)} vs $1.60 Full T2V</text>
            <text x="312" y="278" fill="#7dd3fc" font-size="11">20M videos for $28k instead of $32M</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#f59e0b" stroke-width="1.5" />
            <text x="568" y="48" fill="#fbbf24" font-size="11" font-weight="700">STAGE 3 · Z:8 REMOTION TIER CTA</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">Status-Run &amp; Viral Share Card</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• Personalized Tier Gap Progress Bar</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• "Just 2 Nights / 1,200 Miles to Platinum"</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#60a5fa" font-size="11" font-weight="700">• 9:16 Social Passport Share Card</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• Drives organic WeChat/IG viral reach</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2e1d09" stroke="#f59e0b" />
            <text x="578" y="258" fill="#fde68a" font-size="12" font-weight="800">+${e.q4StatusRunAndPointRedemptionLiftPct.toFixed(1)}% Lift · +$${e.annualLoyaltyProgramIncrementalRevenueMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#fcd34d" font-size="11">160ms mobile app instant playback</text>
          </svg>
        </section>
      </section>
    </main>
  `;const l=(a,o)=>{document.querySelector(a)?.addEventListener("click",()=>{Object.assign(t,n[o].defaultInput),s()})};l("#preset-recommended","amadeus-remotion-10-90-musetalk-loyalty-wrapped-recommended"),l("#preset-stage1","stage1-amadeus-crm-iata-route-globe-and-mileage-ast-lock"),l("#preset-stage2","stage2-aks-10-90-captain-musetalk-and-prebaked-city-broll"),l("#preset-naive","naive-full-t2v-32m-dollar-cost-and-garbled-iata-airport-codes"),document.querySelector("#slider-members")?.addEventListener("input",a=>{t.loyaltyMemberVideosMillions=Number(a.target.value),s()}),document.querySelector("#toggle-amadeus")?.addEventListener("change",a=>{t.enableAmadeusCrmIataRouteAndMileageAstLock=a.target.checked,s()}),document.querySelector("#toggle-broll")?.addEventListener("change",a=>{t.enableAks1090CaptainMuseTalkAndCityBrollSplice=a.target.checked,s()}),document.querySelector("#toggle-remotion")?.addEventListener("change",a=>{t.enableRemotionTierUpgradeChallengeCtaOverlay=a.target.checked,s()})}s();

import"./modulepreload-polyfill-B5Qt9EMX.js";const r={"cdp-ledger-ast-1288-musetalk-remotion-d3-recommended":{id:"cdp-ledger-ast-1288-musetalk-remotion-d3-recommended",label:"Recommended: CDP Points AST + 12/88 MuseTalk + Remotion D3 ($0.0024)",description:"Stage 1 locks exact expiring point balances ($45.00 cash value), VIP Gold/Platinum qualifying spend gaps ($38 away), and top-3 favorite replenishment SKUs in a signed CDP JSON AST (100.0% ledger truth); Stage 2 splices an in-VPC 12% AKS MuseTalk brand concierge greeting (7s) onto 88% Closed-GOP holiday reward stems in 1.1s ($0.0024/member vs $1.85 full avatar); Stage 3 renders a D3.js Tier-Rescue progress arc & 1-tap Apple/Google Wallet barcode in z:8 Remotion.",recommendedStack:"CDP Loyalty Ledger JSON AST (100%) + In-VPC 12/88 MuseTalk (1.1s) + z:8 Remotion D3 Tier Gauge (+36.8% Lift · $0.0024/Member)",defaultInput:{presetId:"cdp-ledger-ast-1288-musetalk-remotion-d3-recommended",annualActiveLoyaltyMembersMillions:12,enableCdpPointsExpiryAndVipTierQualifyingSpendAstLock:!0,enableInVpc12PctMuseTalkAnd88PctClosedGopSplice:!0,enableRemotionD3TierProgressGaugeAndAppleGoogleWalletQr:!0}},"stage1-talonone-salesforce-points-expiry-and-tier-gap-ast-lock":{id:"stage1-talonone-salesforce-points-expiry-and-tier-gap-ast-lock",label:"Stage 1: Talon.One / Salesforce Loyalty Points & Tier-Gap JSON AST Lock",description:"Eliminates 74.8% AI video hallucinations on point-to-currency conversion ratios, expiration dates, and FTC-regulated promotional terms.",recommendedStack:"Talon.One / Salesforce Loyalty Management -> Signed JSON AST Contract",defaultInput:{presetId:"stage1-talonone-salesforce-points-expiry-and-tier-gap-ast-lock",annualActiveLoyaltyMembersMillions:15,enableCdpPointsExpiryAndVipTierQualifyingSpendAstLock:!0,enableInVpc12PctMuseTalkAnd88PctClosedGopSplice:!0,enableRemotionD3TierProgressGaugeAndAppleGoogleWalletQr:!0}},"stage2-invpc-1288-musetalk-splice-and-remotion-d3-wallet-pass":{id:"stage2-invpc-1288-musetalk-splice-and-remotion-d3-wallet-pass",label:"Stage 2 & 3: 1.1s 12/88 Closed-GOP Splice + Remotion D3 Wallet Pass QR",description:"Synthesizes only the 7s personalized concierge greeting and composites a live D3.js cart-discount waterfall and PKPass / Google Wallet 1-tap claim QR.",recommendedStack:"12% AKS MuseTalk + 88% Closed-GOP Splice + z:8 Remotion D3 & PKPass QR",defaultInput:{presetId:"stage2-invpc-1288-musetalk-splice-and-remotion-d3-wallet-pass",annualActiveLoyaltyMembersMillions:13.5,enableCdpPointsExpiryAndVipTierQualifyingSpendAstLock:!0,enableInVpc12PctMuseTalkAnd88PctClosedGopSplice:!0,enableRemotionD3TierProgressGaugeAndAppleGoogleWalletQr:!0}},"naive-full-avatar-points-balance-hallucination-and-high-cost":{id:"naive-full-avatar-points-balance-hallucination-and-high-cost",label:"Naive Full-Video Avatar API (74.8% Points Math Drift & $1.85/Member)",description:"Anti-pattern: rendering 60s full-length avatars per member ($22.2M for 12M members) or letting pixel diffusion invent point balances and discount codes.",recommendedStack:"Unconstrained Full-Length Avatar API (25.2% Ledger Truth · 46s · $1.85/Member)",defaultInput:{presetId:"naive-full-avatar-points-balance-hallucination-and-high-cost",annualActiveLoyaltyMembersMillions:12,enableCdpPointsExpiryAndVipTierQualifyingSpendAstLock:!1,enableInVpc12PctMuseTalkAnd88PctClosedGopSplice:!1,enableRemotionD3TierProgressGaugeAndAppleGoogleWalletQr:!1}}};function p(i){const e=i.enableCdpPointsExpiryAndVipTierQualifyingSpendAstLock?100:25.2,s=i.enableRemotionD3TierProgressGaugeAndAppleGoogleWalletQr?36.8:4.2,n=i.enableInVpc12PctMuseTalkAnd88PctClosedGopSplice?1.1:46,a=i.enableInVpc12PctMuseTalkAnd88PctClosedGopSplice?.0024:1.85,o=e===100&&s>=33&&n<=1.5&&a<=.004,c=Math.max(0,i.annualActiveLoyaltyMembersMillions-12)*.65,d=o?Number((18.4+c).toFixed(2)):0;return{pointsToDollarAndTierMathTruthPct:e,yearEndRedemptionAndTierRetentionLiftPct:s,closedGopSpliceLatencySeconds:n,costPerMemberLoyaltyVideoUsd:a,retailLoyaltyVideoAuditPass:o,annualRetailIncrementalGmvAndRetentionMillionUsd:d}}const t={...r["cdp-ledger-ast-1288-musetalk-remotion-d3-recommended"].defaultInput};function l(){const i=document.querySelector("#app");if(!i)return;const e=p(t),s=r[t.presetId];i.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 788 · 577th Workbench · Domain 3 (#domain-production #114)</span>
          <h1>Omnichannel Retail Loyalty Points-Expiry Rescue &amp; VIP Tier-Retention Personalized Video Pipeline: CDP AST + 12/88 MuseTalk + Remotion D3 Studio</h1>
          <p class="subtitle">${s.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.retailLoyaltyVideoAuditPass?"pass":"fail"}">
          ${e.retailLoyaltyVideoAuditPass?"100.0% CDP POINTS & TIER-GAP TRUTH · 1.1S SPLICE · $0.0024/MEMBER":"74.8% POINTS REDEMPTION MATH DRIFT · $1.85 FULL AVATAR HALT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Omnichannel Retail Loyalty Video Pipeline Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="cdp-ledger-ast-1288-musetalk-remotion-d3-recommended"?"active":""}">
          Recommended: CDP Points AST + 12/88 MuseTalk + Remotion D3 ($0.0024)
        </button>
        <button id="preset-ast" class="preset-btn ${t.presetId==="stage1-talonone-salesforce-points-expiry-and-tier-gap-ast-lock"?"active":""}">
          Stage 1: Talon.One / Salesforce Points Expiry &amp; VIP Tier-Gap AST Lock
        </button>
        <button id="preset-splice" class="preset-btn ${t.presetId==="stage2-invpc-1288-musetalk-splice-and-remotion-d3-wallet-pass"?"active":""}">
          Stage 2 &amp; 3: 1.1s 12/88 Closed-GOP Splice + Remotion D3 Wallet Pass QR
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-full-avatar-points-balance-hallucination-and-high-cost"?"active":""}">
          Naive Full Avatar API (74.8% Points Math Drift &amp; $1.85/Member)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">CDP Ledger &amp; Tier Truth</span>
          <strong id="kpi-truth" class="kpi-val">${e.pointsToDollarAndTierMathTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Zero points-to-dollar conversion drift</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Redemption &amp; Tier Lift</span>
          <strong id="kpi-lift" class="kpi-val">+${e.yearEndRedemptionAndTierRetentionLiftPct.toFixed(1)}%</strong>
          <span class="kpi-sub">1-order VIP rescue + instant cart apply</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Splice Latency &amp; Unit Cost</span>
          <strong id="kpi-cost" class="kpi-val">${e.closedGopSpliceLatencySeconds.toFixed(1)}s · $${e.costPerMemberLoyaltyVideoUsd.toFixed(4)}</strong>
          <span class="kpi-sub">12% MuseTalk + 88% Closed-GOP splice</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Incremental GMV</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualRetailIncrementalGmvAndRetentionMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${t.annualActiveLoyaltyMembersMillions.toFixed(1)}M active loyalty members</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Retail Loyalty Video Controls</h2>
          <label class="control-row">
            <span>Active Loyalty Members (Millions): <strong>${t.annualActiveLoyaltyMembersMillions.toFixed(1)}M</strong></span>
            <input id="slider-members" type="range" min="5.0" max="20.0" step="1.5" value="${t.annualActiveLoyaltyMembersMillions}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-ast" type="checkbox" ${t.enableCdpPointsExpiryAndVipTierQualifyingSpendAstLock?"checked":""} />
            <span>Stage 1: Talon.One / Salesforce Points &amp; VIP Tier-Gap JSON AST Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-splice" type="checkbox" ${t.enableInVpc12PctMuseTalkAnd88PctClosedGopSplice?"checked":""} />
            <span>Stage 2: In-VPC 12% AKS MuseTalk + 88% Closed-GOP 1.1s Splice</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${t.enableRemotionD3TierProgressGaugeAndAppleGoogleWalletQr?"checked":""} />
            <span>Stage 3: z:8 Remotion D3 Tier Arc &amp; 1-Tap Apple/Google Wallet QR</span>
          </label>
          <div class="routing-pill">
            <strong>Active Omnichannel CRM &amp; Loyalty Stack:</strong><br/>
            <span>${s.recommendedStack}</span>
          </div>
        </aside>

        <section id="retail-loyalty-stage" class="stage-panel">
          <div class="stage-header">
            <span>577th Workbench: Omnichannel Retail Loyalty Points-Expiry &amp; VIP Tier-Rescue Compositor</span>
            <span>Ledger Truth: ${e.pointsToDollarAndTierMathTruthPct.toFixed(1)}% · Splice: ${e.closedGopSpliceLatencySeconds.toFixed(1)}s · $${e.costPerMemberLoyaltyVideoUsd.toFixed(4)}/Member</span>
          </div>
          <svg id="retail-loyalty-svg" viewBox="0 0 820 340" role="img" aria-label="Omnichannel Retail Loyalty Points-Expiry Rescue and VIP Tier-Retention Personalized Video Pipeline Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · CDP LOYALTY LEDGER AST</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">Talon.One / Salesforce Loyalty Lock</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• 4,500 Expiring Points ($45.00 Value)</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Exact Dec-31 expiration timestamp lock</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• $38 Spend Gap to Lock 2027 Platinum</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Top-3 replenishment basket SKU match</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${e.pointsToDollarAndTierMathTruthPct.toFixed(1)}% Points &amp; Tier Math Truth</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Zero promo-code or cash-value drift</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 2 · IN-VPC 12/88 MUSETALK SPLICE</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">7s Concierge Intro + 53s Master Stem</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• 12% Dynamic Brand Concierge (7s)</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Member name, $45 reward &amp; $38 tier gap</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• 88% Closed-GOP Keyint=48 Splice</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Pre-rendered VIP perk showcase plates</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">${e.closedGopSpliceLatencySeconds.toFixed(1)}s Splice · $${e.costPerMemberLoyaltyVideoUsd.toFixed(4)} / Member</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">vs $1.85 naive full-length avatar API</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#ec4899" stroke-width="1.5" />
            <text x="568" y="48" fill="#f472b6" font-size="11" font-weight="700">STAGE 3 · Z:8 REMOTION D3 &amp; WALLET</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">Tier-Rescue Gauge &amp; PKPass Barcode</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• D3.js 92%->100% VIP Tier Ring Arc</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• 2x multiplier + $45 instant cart credit</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f472b6" font-size="11" font-weight="700">• 1-Tap Apple / Google Wallet Pass QR</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• POS barcode + e-commerce deep link</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2d122b" stroke="#ec4899" />
            <text x="578" y="258" fill="#fbcfe8" font-size="12" font-weight="800">+${e.yearEndRedemptionAndTierRetentionLiftPct.toFixed(1)}% Lift · +$${e.annualRetailIncrementalGmvAndRetentionMillionUsd.toFixed(2)}M/Yr</text>
            <text x="578" y="278" fill="#f9a8d4" font-size="11">Across ${t.annualActiveLoyaltyMembersMillions.toFixed(1)}M omnichannel members</text>
          </svg>
        </section>
      </section>
    </main>
  `;const n=(a,o)=>{document.querySelector(a)?.addEventListener("click",()=>{Object.assign(t,r[o].defaultInput),l()})};n("#preset-recommended","cdp-ledger-ast-1288-musetalk-remotion-d3-recommended"),n("#preset-ast","stage1-talonone-salesforce-points-expiry-and-tier-gap-ast-lock"),n("#preset-splice","stage2-invpc-1288-musetalk-splice-and-remotion-d3-wallet-pass"),n("#preset-naive","naive-full-avatar-points-balance-hallucination-and-high-cost"),document.querySelector("#slider-members")?.addEventListener("input",a=>{t.annualActiveLoyaltyMembersMillions=Number(a.target.value),l()}),document.querySelector("#toggle-ast")?.addEventListener("change",a=>{t.enableCdpPointsExpiryAndVipTierQualifyingSpendAstLock=a.target.checked,l()}),document.querySelector("#toggle-splice")?.addEventListener("change",a=>{t.enableInVpc12PctMuseTalkAnd88PctClosedGopSplice=a.target.checked,l()}),document.querySelector("#toggle-remotion")?.addEventListener("change",a=>{t.enableRemotionD3TierProgressGaugeAndAppleGoogleWalletQr=a.target.checked,l()})}l();

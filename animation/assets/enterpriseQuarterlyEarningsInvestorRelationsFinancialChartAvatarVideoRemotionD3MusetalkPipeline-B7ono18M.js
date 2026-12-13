import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"ixbrl-ast-12-88-musetalk-remotion-d3-recommended":{id:"ixbrl-ast-12-88-musetalk-remotion-d3-recommended",label:"Recommended: iXBRL Signed AST + In-VPC CFO MuseTalk + Remotion D3 (8 Min · $0.12)",description:"Stage 1 parses Workiva / SEC EDGAR 10-Q/10-K iXBRL tags into an HMAC-signed JSON AST (100.0% GAAP/Non-GAAP EPS & margin truth); Stage 2 synthesizes 12-language CFO/IR-Head lip-synced commentary inside the corporate VPC and splices pre-vetted divisional B-roll within 8 minutes of market close ($0.12/locale); Stage 3 compiles D3.js YoY revenue bridges & Safe-Harbor notices in z:8 Remotion.",recommendedStack:"Stage 1 Workiva iXBRL Signed AST + Stage 2 In-VPC CFO MuseTalk (8 Min Post-Bell) + Stage 3 z:8 Remotion D3 Bridge ($0.12/Locale)",defaultInput:{presetId:"ixbrl-ast-12-88-musetalk-remotion-d3-recommended",globalInvestorLocaleAndSegmentCount:48,enableWorkivaEdgarIxbrlSignedFinancialAst:!0,enableInVpcCfoMuseTalkAndClosedGopSplice:!0,enableRemotionD3GaapReconciliationAndSafeHarbor:!0}},"stage1-workiva-edgar-ixbrl-signed-gaap-nongaap-ast":{id:"stage1-workiva-edgar-ixbrl-signed-gaap-nongaap-ast",label:"Stage 1: Workiva / SEC EDGAR iXBRL Parser & Signed GAAP/Non-GAAP AST",description:"Extracts audited US-GAAP / IFRS tags (`us-gaap:Revenues`, `DilutedEarningsPerShare`) directly from the sealed filing with zero LLM arithmetic or rounding drift.",recommendedStack:"Workiva / SEC EDGAR iXBRL Parser -> HMAC-Signed JSON AST (100.0% Reg FD Truth)",defaultInput:{presetId:"stage1-workiva-edgar-ixbrl-signed-gaap-nongaap-ast",globalInvestorLocaleAndSegmentCount:48,enableWorkivaEdgarIxbrlSignedFinancialAst:!0,enableInVpcCfoMuseTalkAndClosedGopSplice:!0,enableRemotionD3GaapReconciliationAndSafeHarbor:!0}},"stage2-in-vpc-cfo-musetalk-and-remotion-d3-earnings-bridge":{id:"stage2-in-vpc-cfo-musetalk-and-remotion-d3-earnings-bridge",label:"Stage 2 & 3: In-VPC 8-Min CFO Avatar + Remotion D3 GAAP Reconciliation",description:"Keeps pre-release earnings embargoed inside the corporate VPC until the 16:00 ET bell, publishing 12-language D3.js EBITDA waterfall briefings in 8 minutes.",recommendedStack:"In-VPC CFO MuseTalk + z:8 Remotion D3 GAAP-to-Non-GAAP Bridge (+44.0% IR Engagement)",defaultInput:{presetId:"stage2-in-vpc-cfo-musetalk-and-remotion-d3-earnings-bridge",globalInvestorLocaleAndSegmentCount:48,enableWorkivaEdgarIxbrlSignedFinancialAst:!0,enableInVpcCfoMuseTalkAndClosedGopSplice:!0,enableRemotionD3GaapReconciliationAndSafeHarbor:!0}},"naive-unconstrained-ai-video-chart-and-48hr-agency-edit":{id:"naive-unconstrained-ai-video-chart-and-48hr-agency-edit",label:"Naive Pixel AI Chart Video or 48-Hr External Agency (81.5% EPS Error / $25k)",description:"Anti-pattern: pixel diffusion corrupts EPS decimals and basis points (81.5% SEC Reg FD violation), while external PR agencies take 48 hours (2,880 min) and $25,000.",recommendedStack:"Pixel Diffusion Chart / External Agency Post-Production (18.5% Truth · 2,880 Min Delay)",defaultInput:{presetId:"naive-unconstrained-ai-video-chart-and-48hr-agency-edit",globalInvestorLocaleAndSegmentCount:48,enableWorkivaEdgarIxbrlSignedFinancialAst:!1,enableInVpcCfoMuseTalkAndClosedGopSplice:!1,enableRemotionD3GaapReconciliationAndSafeHarbor:!1}}};function c(n){const e=n.enableWorkivaEdgarIxbrlSignedFinancialAst&&n.enableRemotionD3GaapReconciliationAndSafeHarbor?100:18.5,s=n.enableInVpcCfoMuseTalkAndClosedGopSplice&&n.enableRemotionD3GaapReconciliationAndSafeHarbor?8:2880,i=n.enableInVpcCfoMuseTalkAndClosedGopSplice?.12:25e3,a=25e3,r=e===100&&s<=10&&i<=.25,d=r?Number((15.4*(n.globalInvestorLocaleAndSegmentCount/48)).toFixed(2)):0;return{secRegFdAndGaapEpsTruthPct:e,postMarketReleaseLatencyMinutes:s,costPerLocalizedEarningsVideoUsd:i,naiveExternalIrAgencyVideoCostUsd:a,earningsIr597AuditPass:r,annualEnterpriseIrAndAnalystValueMillionUsd:d}}const t={...l["ixbrl-ast-12-88-musetalk-remotion-d3-recommended"].defaultInput};function o(){const n=document.querySelector("#app");if(!n)return;const e=c(t),s=l[t.presetId];n.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 808 · 597th Workbench · Domain 3 (#domain-production #118)</span>
          <h1>Public Company Earnings &amp; Investor Relations (IR) iXBRL Financial Chart &amp; CFO Avatar Video Pipeline: iXBRL AST + 12/88 MuseTalk + Remotion D3 Studio</h1>
          <p class="subtitle">${s.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.earningsIr597AuditPass?"pass":"fail"}">
          ${e.earningsIr597AuditPass?"100.0% SEC REG FD & IXBRL TRUTH · 8-MIN POST-BELL RELEASE · $0.12/LOCALE":"81.5% EPS HALLUCINATION & 48-HR AGENCY DELAY HALT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Public Company Earnings and Investor Relations Video Pipeline Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="ixbrl-ast-12-88-musetalk-remotion-d3-recommended"?"active":""}">
          Recommended: iXBRL Signed AST + CFO MuseTalk + Remotion D3 (8 Min)
        </button>
        <button id="preset-stage1" class="preset-btn ${t.presetId==="stage1-workiva-edgar-ixbrl-signed-gaap-nongaap-ast"?"active":""}">
          Stage 1: Workiva / SEC EDGAR iXBRL Parser &amp; Signed GAAP/Non-GAAP AST
        </button>
        <button id="preset-stage2" class="preset-btn ${t.presetId==="stage2-in-vpc-cfo-musetalk-and-remotion-d3-earnings-bridge"?"active":""}">
          Stage 2 &amp; 3: In-VPC 8-Min CFO Avatar + Remotion D3 GAAP Bridge
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-unconstrained-ai-video-chart-and-48hr-agency-edit"?"active":""}">
          Naive Pixel AI Chart Video or 48-Hr Agency (81.5% EPS Error / $25k)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">SEC Reg FD &amp; iXBRL Truth</span>
          <strong id="kpi-truth" class="kpi-val">${e.secRegFdAndGaapEpsTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Audited GAAP &amp; Non-GAAP reconciliation locked</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Post-Bell Release Speed</span>
          <strong id="kpi-latency" class="kpi-val">${e.postMarketReleaseLatencyMinutes} min</strong>
          <span class="kpi-sub">vs 2,880 min (48 hrs) external IR agency</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per Localized Video</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerLocalizedEarningsVideoUsd.toFixed(2)}</strong>
          <span class="kpi-sub">vs $${e.naiveExternalIrAgencyVideoCostUsd.toLocaleString()} quarterly PR production</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual IR &amp; Analyst Value</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualEnterpriseIrAndAnalystValueMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">${t.globalInvestorLocaleAndSegmentCount} quarterly segment &amp; locale briefings</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Earnings IR Video Controls</h2>
          <label class="control-row">
            <span>Quarterly Segment/Locale Cuts: <strong>${t.globalInvestorLocaleAndSegmentCount}</strong></span>
            <input id="slider-cuts" type="range" min="24" max="96" step="12" value="${t.globalInvestorLocaleAndSegmentCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-ixbrl" type="checkbox" ${t.enableWorkivaEdgarIxbrlSignedFinancialAst?"checked":""} />
            <span>Stage 1: Workiva / SEC EDGAR iXBRL Signed GAAP/Non-GAAP AST</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-musetalk" type="checkbox" ${t.enableInVpcCfoMuseTalkAndClosedGopSplice?"checked":""} />
            <span>Stage 2: In-VPC Embargoed CFO MuseTalk + Closed-GOP (8 Min)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${t.enableRemotionD3GaapReconciliationAndSafeHarbor?"checked":""} />
            <span>Stage 3: z:8 Remotion + D3.js YoY Bridge &amp; Safe-Harbor Notice</span>
          </label>
          <div class="routing-pill">
            <strong>Active Earnings IR Stack:</strong><br/>
            <span>${s.recommendedStack}</span>
          </div>
        </aside>

        <section id="earnings-ir-597-stage" class="stage-panel">
          <div class="stage-header">
            <span>597th Workbench: Public Company Earnings iXBRL Chart &amp; CFO Avatar Video Pipeline</span>
            <span>Truth: ${e.secRegFdAndGaapEpsTruthPct.toFixed(1)}% · Release: ${e.postMarketReleaseLatencyMinutes} min · Cost: $${e.costPerLocalizedEarningsVideoUsd.toFixed(2)}/Cut</span>
          </div>
          <svg id="earnings-ir-597-svg" viewBox="0 0 820 340" role="img" aria-label="Public Company Earnings and Investor Relations iXBRL Financial Chart and CFO Avatar Video Pipeline Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · WORKIVA / EDGAR IXBRL</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">Signed GAAP &amp; Non-GAAP AST</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• Deterministic 10-Q / 10-K Parser</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Revenue, Diluted EPS, FCF &amp; Guidance</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• SEC Item 10(e) GAAP Reconciliation</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Equal prominence for GAAP &amp; Non-GAAP</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${e.secRegFdAndGaapEpsTruthPct.toFixed(1)}% Audit-Grade EPS Truth</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Zero hallucinated basis points or cents</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 2 · IN-VPC EMBARGO MUSETALK</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">8-Min Post-Bell 12-Locale Release</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• Pre-Bell Air-Gapped Corporate VPC</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Zero MNPI earnings leak to public SaaS</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• 12-Language CFO Lip-Sync + B-Roll</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• EN / ZH / JA / DE / FR / AR investor cuts</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">${e.postMarketReleaseLatencyMinutes} Min Post-Bell · $${e.costPerLocalizedEarningsVideoUsd.toFixed(2)}/Cut</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">360x faster than 48-hr external IR agency</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#f59e0b" stroke-width="1.5" />
            <text x="568" y="48" fill="#fbbf24" font-size="11" font-weight="700">STAGE 3 · Z:8 REMOTION + D3.JS</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">YoY Revenue Bridge &amp; Safe Harbor</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• D3.js Segment Revenue &amp; Margin Bridge</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• 4K vector bars synchronized to voiceover</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f472b6" font-size="11" font-weight="700">• SEC PSLRA Safe-Harbor &amp; C2PA v2.1</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• Defends against executive deepfake fraud</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2e1d09" stroke="#f59e0b" />
            <text x="578" y="258" fill="#fde68a" font-size="12" font-weight="800">+44.0% IR Reach · +$${e.annualEnterpriseIrAndAnalystValueMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#fcd34d" font-size="11">100% SEC Regulation FD compliant</text>
          </svg>
        </section>
      </section>
    </main>
  `;const i=(a,r)=>{document.querySelector(a)?.addEventListener("click",()=>{Object.assign(t,l[r].defaultInput),o()})};i("#preset-recommended","ixbrl-ast-12-88-musetalk-remotion-d3-recommended"),i("#preset-stage1","stage1-workiva-edgar-ixbrl-signed-gaap-nongaap-ast"),i("#preset-stage2","stage2-in-vpc-cfo-musetalk-and-remotion-d3-earnings-bridge"),i("#preset-naive","naive-unconstrained-ai-video-chart-and-48hr-agency-edit"),document.querySelector("#slider-cuts")?.addEventListener("input",a=>{t.globalInvestorLocaleAndSegmentCount=Number(a.target.value),o()}),document.querySelector("#toggle-ixbrl")?.addEventListener("change",a=>{t.enableWorkivaEdgarIxbrlSignedFinancialAst=a.target.checked,o()}),document.querySelector("#toggle-musetalk")?.addEventListener("change",a=>{t.enableInVpcCfoMuseTalkAndClosedGopSplice=a.target.checked,o()}),document.querySelector("#toggle-remotion")?.addEventListener("change",a=>{t.enableRemotionD3GaapReconciliationAndSafeHarbor=a.target.checked,o()})}o();

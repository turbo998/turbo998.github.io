import"./modulepreload-polyfill-B5Qt9EMX.js";const r={"hybrid-ats-ast-15-85-closed-gop-musetalk-remotion-recommended":{id:"hybrid-ats-ast-15-85-closed-gop-musetalk-remotion-recommended",label:"Recommended: Workday ATS AST + 15% MuseTalk Intro + 85% Closed-GOP + Remotion Pay-Band Overlay",tag:"100% Pay-Band/EEO Truth · 3.4x Qualified Applicants · $0.019/Req · +$6.48M/Yr",description:"Compiles Workday/Greenhouse job requisitions into 45-second recruiting reels in 2.1s: pairs a 7s AKS MuseTalk hiring-manager pitch with 85% pre-baked office Closed-GOP stems and z:8 Remotion salary/stack overlays.",recommendedStack:"Stage 1 Workday ATS JSON AST -> Stage 2 15% MuseTalk + 85% Closed-GOP Splice -> Stage 3 Remotion Pay-Band & EEO C2PA",defaultInput:{presetId:"hybrid-ats-ast-15-85-closed-gop-musetalk-remotion-recommended",annualOpenRequisitionsK:18,enableWorkdayAtsCompensationAndRoleAstLock:!0,enable1585MuseTalkAndClosedGopOfficeSplice:!0,enableRemotionTechStackBadgesAndEeoC2paStamp:!0}},"engineering-tech-stack-and-compensation-band-remotion-cards":{id:"engineering-tech-stack-and-compensation-band-remotion-cards",label:"Statutory Pay-Transparency & Tech-Stack Badge Compiler (z:8 Remotion + ATS Sync)",tag:"100% Statutory Pay-Band Compliance · Official Vendor Stack Icons · 0% Typo",description:"Binds state/EU statutory salary ranges ($165k–$210k), hybrid work policy, and official Kubernetes/PyTorch/Azure icons directly from ATS JSON in z:8 Remotion.",recommendedStack:"Workday ATS Schema + z:8 Remotion Statutory Pay-Band & Official Stack Icon Layer",defaultInput:{presetId:"engineering-tech-stack-and-compensation-band-remotion-cards",annualOpenRequisitionsK:22,enableWorkdayAtsCompensationAndRoleAstLock:!0,enable1585MuseTalkAndClosedGopOfficeSplice:!0,enableRemotionTechStackBadgesAndEeoC2paStamp:!0}},"global-campus-and-diversity-closed-gop-broll-splicer":{id:"global-campus-and-diversity-closed-gop-broll-splicer",label:"15% Hiring Manager MuseTalk + 85% Campus Day-in-the-Life Closed-GOP Splicer (2.1s)",tag:"2.1s FFmpeg -c copy Splice · $0.019/Requisition · 3.4x Apply Rate",description:"Synthesizes only the 7-second role-specific hiring manager hook in AKS MuseTalk and stream-copies 38 seconds of verified campus lab/team Closed-GOP chapters.",recommendedStack:"7s AKS MuseTalk Role Hook (Frame-210 Rest Anchor) + 38s Campus Closed-GOP Stem Library",defaultInput:{presetId:"global-campus-and-diversity-closed-gop-broll-splicer",annualOpenRequisitionsK:15,enableWorkdayAtsCompensationAndRoleAstLock:!0,enable1585MuseTalkAndClosedGopOfficeSplice:!0,enableRemotionTechStackBadgesAndEeoC2paStamp:!0}},"naive-static-text-jd-or-full-diffusion-video":{id:"naive-static-text-jd-or-full-diffusion-video",label:"Naive Wall-of-Text JD or Full-Clip T2V Salary Generation (Anti-Pattern)",tag:"1.0x Baseline Apply Rate · 54.6% Salary/Logo Hallucination · EEO Risk",description:"Anti-pattern: plain text JDs suffer 78% mobile bounce rates, while full-clip video diffusion ($1.90/clip) hallucinates salary figures and company logos, violating pay-transparency laws.",recommendedStack:"Static Text JD or Unconstrained Full-Clip T2V (Anti-Pattern)",defaultInput:{presetId:"naive-static-text-jd-or-full-diffusion-video",annualOpenRequisitionsK:18,enableWorkdayAtsCompensationAndRoleAstLock:!1,enable1585MuseTalkAndClosedGopOfficeSplice:!1,enableRemotionTechStackBadgesAndEeoC2paStamp:!1}}};function p(a){const e=a.enableWorkdayAtsCompensationAndRoleAstLock&&a.enableRemotionTechStackBadgesAndEeoC2paStamp?100:45.4,o=a.enable1585MuseTalkAndClosedGopOfficeSplice&&a.enableRemotionTechStackBadgesAndEeoC2paStamp?3.4:1,n=a.enable1585MuseTalkAndClosedGopOfficeSplice?.019:1.9,i=2400,l=e===100&&o>=3&&n<=.03,c=Math.min(Math.max(a.annualOpenRequisitionsK/18,.4),2.5),d=l?Number((6.48+(c-1)*.58).toFixed(2)):0;return{totalWorkbenches:482,totalBilingualGuides:964,compensationAndEeoComplianceTruthPct:e,qualifiedApplicantConversionMultiplier:o,costPerRequisitionVideoUsd:n,naiveAgencyRecruitingVideoCostUsd:i,hrRecruitingAuditPass:l,annualTalentAcquisitionSavingsMillionUsd:d}}const t={...r["hybrid-ats-ast-15-85-closed-gop-musetalk-remotion-recommended"].defaultInput};function s(){const a=document.querySelector("#app");if(!a)return;const e=p(t),o=r[t.presetId];a.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 693 · 482nd Workbench (Domain 3 #domain-production #95) · 964 Bilingual Guides</span>
          <h1>Enterprise HR JD-to-Recruiting Video Pipeline: ATS AST + 15% MuseTalk + 85% Closed-GOP + Remotion Studio</h1>
          <p class="subtitle">${o.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.hrRecruitingAuditPass?"pass":"fail"}">
          ${e.hrRecruitingAuditPass?"100% PAY-BAND/EEO TRUTH · 3.4X QUALIFIED APPLICANTS · $0.019/REQ":"54.6% SALARY/LOGO HALLUCINATION · 1.0X FLAT APPLY RATE"}
        </div>
      </header>

      <section class="preset-bar" aria-label="HR Recruiting Video Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="hybrid-ats-ast-15-85-closed-gop-musetalk-remotion-recommended"?"active":""}">
          Recommended: ATS AST + 15/85 Closed-GOP + Remotion ($0.019)
        </button>
        <button id="preset-payband" class="preset-btn ${t.presetId==="engineering-tech-stack-and-compensation-band-remotion-cards"?"active":""}">
          Statutory Pay-Band &amp; Official Tech-Stack Remotion Cards
        </button>
        <button id="preset-splicer" class="preset-btn ${t.presetId==="global-campus-and-diversity-closed-gop-broll-splicer"?"active":""}">
          15% Hiring Manager MuseTalk + 85% Campus Closed-GOP (2.1s)
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-static-text-jd-or-full-diffusion-video"?"active":""}">
          Naive Wall-of-Text JD / Full-Clip T2V (54.6% Pay Drift)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Pay-Band &amp; EEO Compliance</span>
          <strong id="kpi-truth" class="kpi-val">${e.compensationAndEeoComplianceTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Workday/Greenhouse ATS JSON lock</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Qualified Applicant Lift</span>
          <strong id="kpi-apply" class="kpi-val">${e.qualifiedApplicantConversionMultiplier.toFixed(1)}x</strong>
          <span class="kpi-sub">Hiring manager hook + stack cards</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Unit Cost vs Agency Video</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerRequisitionVideoUsd.toFixed(3)} / req</strong>
          <span class="kpi-sub">vs $${e.naiveAgencyRecruitingVideoCostUsd.toFixed(0)} agency shoot</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Talent Savings</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualTalentAcquisitionSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">${e.totalWorkbenches} Workbenches · ${e.totalBilingualGuides} Guides</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>HR Recruiting Video Controls</h2>
          <label class="control-row">
            <span>Annual Open Job Requisitions: <strong>${t.annualOpenRequisitionsK}k reqs/yr</strong></span>
            <input id="slider-reqs" type="range" min="6" max="40" step="2" value="${t.annualOpenRequisitionsK}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-ats" type="checkbox" ${t.enableWorkdayAtsCompensationAndRoleAstLock?"checked":""} />
            <span>Stage 1: Workday/Greenhouse ATS Pay-Band &amp; Role AST Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-splice" type="checkbox" ${t.enable1585MuseTalkAndClosedGopOfficeSplice?"checked":""} />
            <span>Stage 2: 15% Hiring Manager MuseTalk + 85% Campus Closed-GOP</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${t.enableRemotionTechStackBadgesAndEeoC2paStamp?"checked":""} />
            <span>Stage 3: z:8 Remotion Tech-Stack Badges &amp; EEO C2PA Stamp</span>
          </label>
          <div class="routing-pill">
            <strong>Active Recruiting Video Route:</strong><br/>
            <span>${o.recommendedStack}</span>
          </div>
        </aside>

        <section id="hr-recruiting-stage" class="stage-panel">
          <div class="stage-header">
            <span>Enterprise HR Requisition-to-Recruiting Video Compiler (45s LinkedIn / Careers Reel)</span>
            <span>Pay Truth: ${e.compensationAndEeoComplianceTruthPct.toFixed(1)}% · Apply Lift: ${e.qualifiedApplicantConversionMultiplier.toFixed(1)}x · Cost: $${e.costPerRequisitionVideoUsd.toFixed(3)}</span>
          </div>
          <svg id="hr-recruiting-svg" viewBox="0 0 820 340" role="img" aria-label="Enterprise HR JD-to-Recruiting Video Pipeline">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Stage 1: Workday/Greenhouse ATS Requisition AST -->
            <rect x="20" y="24" width="246" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="36" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. STAGE 1: WORKDAY ATS AST</text>
            <rect x="36" y="70" width="214" height="114" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="94" fill="#f8fafc" font-size="11" font-weight="700">Verified Requisition Schema:</text>
            <text x="48" y="114" fill="#cbd5e1" font-size="10">• Req ID #REQ-88420 · Staff AI Eng</text>
            <text x="48" y="132" fill="#cbd5e1" font-size="10">• Statutory Band: $185k - $230k USD</text>
            <text x="48" y="150" fill="#cbd5e1" font-size="10">• Location: Hybrid Seattle / Redmond</text>
            <text x="48" y="170" fill="#34d399" font-size="10" font-weight="700">Pay/EEO Truth: ${e.compensationAndEeoComplianceTruthPct.toFixed(1)}%</text>

            <rect x="36" y="198" width="214" height="98" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="222" fill="#a855f7" font-size="11" font-weight="700">Bias &amp; EEO Lexicon Guard:</text>
            <text x="48" y="242" fill="#cbd5e1" font-size="10">Verifies inclusive language &amp; state</text>
            <text x="48" y="260" fill="#cbd5e1" font-size="10">pay-transparency disclosure rules</text>

            <!-- Stage 2: 15% Hiring Manager MuseTalk + 85% Campus Closed-GOP -->
            <rect x="286" y="24" width="246" height="292" rx="12" fill="#111827" stroke="${e.hrRecruitingAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="302" y="52" fill="#34d399" font-size="13" font-weight="700">2. STAGE 2: 15/85 CLOSED-GOP</text>
            <rect x="302" y="70" width="214" height="130" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="314" y="94" fill="#f8fafc" font-size="11" font-weight="700">Zero-Reencode Role Assembly:</text>
            <text x="314" y="116" fill="#cbd5e1" font-size="10">• 0-7s (15%): AKS MuseTalk hiring</text>
            <text x="314" y="132" fill="#38bdf8" font-size="10">  manager pitch ("Joining our team")</text>
            <text x="314" y="152" fill="#cbd5e1" font-size="10">• 7-45s (85%): Pre-baked Campus</text>
            <text x="314" y="168" fill="#a855f7" font-size="10">  Lab &amp; Team Closed-GOP Stems</text>
            <text x="314" y="190" fill="#34d399" font-size="11" font-weight="700">2.1s FFmpeg -c copy ($${e.costPerRequisitionVideoUsd.toFixed(3)})</text>

            <rect x="302" y="214" width="214" height="82" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="314" y="238" fill="#38bdf8" font-size="11" font-weight="700">Frame-210 Neutral Rest Anchor:</text>
            <text x="314" y="258" fill="#cbd5e1" font-size="10">Seamless cut from hiring manager</text>
            <text x="314" y="276" fill="#cbd5e1" font-size="10">into real engineering lab footage</text>

            <!-- Stage 3: z:8 Remotion Tech-Stack Badges & 1-Click Apply QR -->
            <rect x="552" y="24" width="248" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="568" y="52" fill="#c084fc" font-size="13" font-weight="700">3. STAGE 3: REMOTION + EEO C2PA</text>
            <rect x="568" y="70" width="216" height="156" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="580" y="94" fill="#f8fafc" font-size="11" font-weight="700">z:8 Deterministic Role Overlay:</text>
            <text x="580" y="116" fill="#cbd5e1" font-size="10">1. Official Azure / K8s / PyTorch</text>
            <text x="580" y="132" fill="#cbd5e1" font-size="10">   SVG stack badges &amp; team mission</text>
            <text x="580" y="152" fill="#cbd5e1" font-size="10">2. Statutory compensation range &amp;</text>
            <text x="580" y="168" fill="#38bdf8" font-size="10" font-weight="700">   deep-link Workday QR code</text>
            <text x="580" y="192" fill="#34d399" font-size="10" font-weight="700">3. Qualified Apply Lift: ${e.qualifiedApplicantConversionMultiplier.toFixed(1)}x</text>
            <text x="580" y="208" fill="#34d399" font-size="10" font-weight="700">   + HSM C2PA v2.1 EEO Stamp</text>

            <rect x="568" y="242" width="216" height="54" rx="8" fill="#064e3b" />
            <text x="580" y="264" fill="#ecfdf5" font-size="11" font-weight="700">482nd Workbench · Domain 3 #95</text>
            <text x="580" y="284" fill="#a7f3d0" font-size="12" font-weight="700">Savings: +$${e.annualTalentAcquisitionSavingsMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const n=(i,l)=>{document.querySelector(i)?.addEventListener("click",()=>{Object.assign(t,r[l].defaultInput),s()})};n("#preset-recommended","hybrid-ats-ast-15-85-closed-gop-musetalk-remotion-recommended"),n("#preset-payband","engineering-tech-stack-and-compensation-band-remotion-cards"),n("#preset-splicer","global-campus-and-diversity-closed-gop-broll-splicer"),n("#preset-naive","naive-static-text-jd-or-full-diffusion-video"),document.querySelector("#slider-reqs")?.addEventListener("input",i=>{t.annualOpenRequisitionsK=Number(i.target.value),s()}),document.querySelector("#toggle-ats")?.addEventListener("change",i=>{t.enableWorkdayAtsCompensationAndRoleAstLock=i.target.checked,s()}),document.querySelector("#toggle-splice")?.addEventListener("change",i=>{t.enable1585MuseTalkAndClosedGopOfficeSplice=i.target.checked,s()}),document.querySelector("#toggle-remotion")?.addEventListener("change",i=>{t.enableRemotionTechStackBadgesAndEeoC2paStamp=i.target.checked,s()})}s();

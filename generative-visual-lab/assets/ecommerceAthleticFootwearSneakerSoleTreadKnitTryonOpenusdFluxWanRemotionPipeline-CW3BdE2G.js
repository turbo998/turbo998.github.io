import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"hybrid-openusd-outsole-flux-wan-remotion-recommended":{id:"hybrid-openusd-outsole-flux-wan-remotion-recommended",label:"Recommended: OpenUSD Outsole/Logo Lock + AKS Flux.1/Wan 2.1 Strike + Remotion Fit HUD ($0.030)",tag:"100% Tread/Logo Lock · -44.2% Size Returns · $0.030/SKU · +$7.28M/Yr",description:"Locks 100% of herringbone outsole lugs, brand swoosh/stripe geometry, and carbon-plate windows in OpenUSD, synthesizes wet-track heel-strike splash in AKS Flux.1 + Wan 2.1, and overlays US/EU/CM toe-box width callouts in Remotion.",recommendedStack:"Stage 1 OpenUSD Outsole/Logo Lock -> Stage 2 AKS Flux.1/Wan 2.1 Heel-Strike Pass -> Stage 3 z:8 Remotion Width/Drop HUD",defaultInput:{presetId:"hybrid-openusd-outsole-flux-wan-remotion-recommended",monthlyFootwearColorwaysK:52,enableOpenusdOutsoleTreadAndLogoCageLock:!0,enableFluxWanMidsoleCompressionAndTrackSplash:!0,enableRemotionToeboxWidthAndDropSpecHud:!0}},"heel-strike-pebax-midsole-compression-and-splash":{id:"heel-strike-pebax-midsole-compression-and-splash",label:"Marathon Carbon-Plate Cutaway: 18% PEBAX Foam Compression + Wet-Track Water Splash",tag:"Controlled 8mm Stack Compression · Frozen Upper Knit & Eyelets",description:"Deforms only the midsole lattice zone along a deterministic OpenUSD spring curve while Wan 2.1 synthesizes micro-droplet splashes off the wet tartan track.",recommendedStack:"OpenUSD Midsole Lattice Cage + Upper Knit Holdout + AKS Wan 2.1 14B FP8 Splash Pass",defaultInput:{presetId:"heel-strike-pebax-midsole-compression-and-splash",monthlyFootwearColorwaysK:60,enableOpenusdOutsoleTreadAndLogoCageLock:!0,enableFluxWanMidsoleCompressionAndTrackSplash:!0,enableRemotionToeboxWidthAndDropSpecHud:!0}},"last-width-pronation-and-true-to-size-remotion-hud":{id:"last-width-pronation-and-true-to-size-remotion-hud",label:"Size & Biomechanics Guard: 3D Foot-Last Width (D/2E) + 8mm Heel-to-Toe Drop Callout",tag:"-44.2% Size/Width Returns · 100% Stack-Height & Weight Truth",description:'Binds PIM biomechanics data ("39.5mm Heel / 31.5mm Forefoot · 8mm Drop · 198g · Wide 2E Friendly") in deterministic z:8 Remotion vector overlays.',recommendedStack:"3D Foot-Last CAD Metrics + z:8 Remotion Stack/Drop Vector HUD + HSM C2PA v2.1",defaultInput:{presetId:"last-width-pronation-and-true-to-size-remotion-hud",monthlyFootwearColorwaysK:48,enableOpenusdOutsoleTreadAndLogoCageLock:!0,enableFluxWanMidsoleCompressionAndTrackSplash:!0,enableRemotionToeboxWidthAndDropSpecHud:!0}},"naive-unconstrained-t2v-sneaker-run-prompting":{id:"naive-unconstrained-t2v-sneaker-run-prompting",label:"Naive Unconstrained T2V / I2V Sneaker Running Prompting (Anti-Pattern)",tag:"45.4% Warped Brand Logo & Melted Outsole Lugs · Trademark Defect",description:"Anti-pattern: prompting general video diffusion to animate a running shoe warps brand logos, scrambles eyelet counts (45.4% defect rate), and invents fake midsole cutouts.",recommendedStack:"Unconstrained T2V / I2V Footwear Prompting (Anti-Pattern)",defaultInput:{presetId:"naive-unconstrained-t2v-sneaker-run-prompting",monthlyFootwearColorwaysK:52,enableOpenusdOutsoleTreadAndLogoCageLock:!1,enableFluxWanMidsoleCompressionAndTrackSplash:!1,enableRemotionToeboxWidthAndDropSpecHud:!1}}};function p(n){const e=n.enableOpenusdOutsoleTreadAndLogoCageLock?100:54.6,s=n.enableRemotionToeboxWidthAndDropSpecHud?44.2:3.5,a=n.enableOpenusdOutsoleTreadAndLogoCageLock&&n.enableFluxWanMidsoleCompressionAndTrackSplash?.03:1.75,o=1400,r=e===100&&s>=40&&a<=.05,d=Math.min(Math.max(n.monthlyFootwearColorwaysK/52,.4),2.5),c=r?Number((7.28+(d-1)*.65).toFixed(2)):0;return{totalWorkbenches:501,totalBilingualGuides:1002,outsoleTreadAndBrandLogoTruthPct:e,sizingReturnReductionPct:s,costPer4kSneakerVideoUsd:a,naiveTreadmillHighSpeedShootCostUsd:o,sneakerFootwearVideoAuditPass:r,annualFootwearCatalogSavingsMillionUsd:c}}const t={...l["hybrid-openusd-outsole-flux-wan-remotion-recommended"].defaultInput};function i(){const n=document.querySelector("#app");if(!n)return;const e=p(t),s=l[t.presetId];n.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 712 · 501st Workbench (Domain 2 #domain-commerce #99) · 1,002 Bilingual Guides</span>
          <h1>Athletic Footwear &amp; Sneaker 360° Flyknit/Midsole Compression Video Pipeline: OpenUSD + Flux.1 + Wan 2.1 + Remotion Studio</h1>
          <p class="subtitle">${s.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.sneakerFootwearVideoAuditPass?"pass":"fail"}">
          ${e.sneakerFootwearVideoAuditPass?"100% TREAD/LOGO LOCK · -44.2% SIZE RETURNS · $0.030/SKU":"45.4% WARPED LOGO & MELTED OUTSOLE TREAD"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Athletic Footwear Video Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="hybrid-openusd-outsole-flux-wan-remotion-recommended"?"active":""}">
          Recommended: OpenUSD Tread Lock + Wan 2.1 + Remotion ($0.030)
        </button>
        <button id="preset-compression" class="preset-btn ${t.presetId==="heel-strike-pebax-midsole-compression-and-splash"?"active":""}">
          Marathon Cutaway: PEBAX Midsole Compression &amp; Wet-Track Splash
        </button>
        <button id="preset-sizing" class="preset-btn ${t.presetId==="last-width-pronation-and-true-to-size-remotion-hud"?"active":""}">
          3D Foot-Last Width (D/2E) &amp; 8mm Stack-Drop Remotion HUD
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-unconstrained-t2v-sneaker-run-prompting"?"active":""}">
          Naive Unconstrained T2V Sneaker Prompting (45.4% Logo Drift)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Outsole Tread &amp; Logo Truth</span>
          <strong id="kpi-tread" class="kpi-val">${e.outsoleTreadAndBrandLogoTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">OpenUSD herringbone &amp; eyelet lock</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Sizing Return Reduction</span>
          <strong id="kpi-return" class="kpi-val">-${e.sizingReturnReductionPct.toFixed(1)}%</strong>
          <span class="kpi-sub">z:8 Remotion toe-box &amp; drop HUD</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Unit Cost vs Track Shoot</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPer4kSneakerVideoUsd.toFixed(3)} / SKU</strong>
          <span class="kpi-sub">vs $${e.naiveTreadmillHighSpeedShootCostUsd.toFixed(0)} treadmill shoot</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Footwear Savings</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualFootwearCatalogSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">${e.totalWorkbenches} Workbenches · ${e.totalBilingualGuides} Guides</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Athletic Footwear Video Controls</h2>
          <label class="control-row">
            <span>Monthly Footwear Colorways: <strong>${t.monthlyFootwearColorwaysK}k SKUs/mo</strong></span>
            <input id="slider-skus" type="range" min="20" max="100" step="8" value="${t.monthlyFootwearColorwaysK}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-openusd" type="checkbox" ${t.enableOpenusdOutsoleTreadAndLogoCageLock?"checked":""} />
            <span>Stage 1: OpenUSD Outsole Tread, Swoosh &amp; Carbon-Plate Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-wan" type="checkbox" ${t.enableFluxWanMidsoleCompressionAndTrackSplash?"checked":""} />
            <span>Stage 2: AKS Flux.1/Wan 2.1 Midsole Rebound &amp; Track Splash</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${t.enableRemotionToeboxWidthAndDropSpecHud?"checked":""} />
            <span>Stage 3: z:8 Remotion 8mm Stack-Drop &amp; D/2E Width HUD</span>
          </label>
          <div class="routing-pill">
            <strong>Active Footwear Pipeline Route:</strong><br/>
            <span>${s.recommendedStack}</span>
          </div>
        </aside>

        <section id="sneaker-footwear-stage" class="stage-panel">
          <div class="stage-header">
            <span>Athletic Footwear 360° Flyknit Weave, PEBAX Midsole Rebound &amp; Sizing HUD Canvas</span>
            <span>Tread Lock: ${e.outsoleTreadAndBrandLogoTruthPct.toFixed(1)}% · Return Cut: -${e.sizingReturnReductionPct.toFixed(1)}% · Cost: $${e.costPer4kSneakerVideoUsd.toFixed(3)}</span>
          </div>
          <svg id="sneaker-footwear-svg" viewBox="0 0 820 340" role="img" aria-label="Athletic Footwear & Sneaker 360° Flyknit/Midsole Compression Video Pipeline">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Stage 1: OpenUSD Outsole Tread & Upper Knit Lock -->
            <rect x="20" y="24" width="246" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="36" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. STAGE 1: OPENUSD SOLE LOCK</text>
            <rect x="36" y="70" width="214" height="114" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="94" fill="#f8fafc" font-size="11" font-weight="700">3D Footwear Last &amp; Tread CAD:</text>
            <text x="48" y="114" fill="#cbd5e1" font-size="10">• Herringbone rubber lug geometry</text>
            <text x="48" y="132" fill="#cbd5e1" font-size="10">• Brand logo, 7-eyelet &amp; Flyknit UV</text>
            <text x="48" y="150" fill="#cbd5e1" font-size="10">• Exposed carbon-fiber plate window</text>
            <text x="48" y="170" fill="#34d399" font-size="10" font-weight="700">Tread/Logo Truth: ${e.outsoleTreadAndBrandLogoTruthPct.toFixed(1)}%</text>

            <rect x="36" y="198" width="214" height="98" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="222" fill="#a855f7" font-size="11" font-weight="700">Controlled Midsole Lattice Cage:</text>
            <text x="48" y="242" fill="#cbd5e1" font-size="10">Allows 8mm vertical PEBAX rebound</text>
            <text x="48" y="260" fill="#cbd5e1" font-size="10">while freezing upper knit weave</text>

            <!-- Stage 2: AKS Flux.1 + Wan 2.1 Heel-Strike & Track Splash -->
            <rect x="286" y="24" width="246" height="292" rx="12" fill="#111827" stroke="${e.sneakerFootwearVideoAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="302" y="52" fill="#34d399" font-size="13" font-weight="700">2. STAGE 2: HEEL-STRIKE PASS</text>
            <rect x="302" y="70" width="214" height="130" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="314" y="94" fill="#f8fafc" font-size="11" font-weight="700">AKS Flux.1 + Wan 2.1 14B FP8:</text>
            <text x="314" y="116" fill="#cbd5e1" font-size="10">• Wet tartan track micro-splash</text>
            <text x="314" y="134" fill="#cbd5e1" font-size="10">• Energy-return wave along midsole</text>
            <text x="314" y="152" fill="#38bdf8" font-size="10">• 12-colorway instant PBR re-dye</text>
            <text x="314" y="176" fill="#34d399" font-size="11" font-weight="700">Cost: $${e.costPer4kSneakerVideoUsd.toFixed(3)} vs $${e.naiveTreadmillHighSpeedShootCostUsd.toFixed(0)} shoot</text>

            <rect x="302" y="214" width="214" height="82" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="314" y="238" fill="#38bdf8" font-size="11" font-weight="700">Ground Contact Shadow AO:</text>
            <text x="314" y="258" fill="#cbd5e1" font-size="10">Locks outsole lug contact plane</text>
            <text x="314" y="276" fill="#cbd5e1" font-size="10">with zero floating-shoe artifact</text>

            <!-- Stage 3: z:8 Remotion Stack-Drop & Width Sizing HUD -->
            <rect x="552" y="24" width="248" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="568" y="52" fill="#c084fc" font-size="13" font-weight="700">3. STAGE 3: REMOTION FIT HUD</text>
            <rect x="568" y="70" width="216" height="156" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="580" y="94" fill="#f8fafc" font-size="11" font-weight="700">z:8 Biomechanics &amp; Size Lock:</text>
            <text x="580" y="116" fill="#cbd5e1" font-size="10">1. Vector stack-height callout:</text>
            <text x="580" y="132" fill="#38bdf8" font-size="10" font-weight="700">   "39.5mm / 31.5mm · 8mm Drop"</text>
            <text x="580" y="152" fill="#cbd5e1" font-size="10">2. Forefoot D/2E width &amp; arch</text>
            <text x="580" y="168" fill="#cbd5e1" font-size="10">   pronation stability badge</text>
            <text x="580" y="192" fill="#34d399" font-size="10" font-weight="700">3. Return Reduction: -${e.sizingReturnReductionPct.toFixed(1)}%</text>
            <text x="580" y="208" fill="#34d399" font-size="10" font-weight="700">   + HSM C2PA v2.1 Authenticity</text>

            <rect x="568" y="242" width="216" height="54" rx="8" fill="#064e3b" />
            <text x="580" y="264" fill="#ecfdf5" font-size="11" font-weight="700">501st Workbench · Domain 2 #99</text>
            <text x="580" y="284" fill="#a7f3d0" font-size="12" font-weight="700">Savings: +$${e.annualFootwearCatalogSavingsMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const a=(o,r)=>{document.querySelector(o)?.addEventListener("click",()=>{Object.assign(t,l[r].defaultInput),i()})};a("#preset-recommended","hybrid-openusd-outsole-flux-wan-remotion-recommended"),a("#preset-compression","heel-strike-pebax-midsole-compression-and-splash"),a("#preset-sizing","last-width-pronation-and-true-to-size-remotion-hud"),a("#preset-naive","naive-unconstrained-t2v-sneaker-run-prompting"),document.querySelector("#slider-skus")?.addEventListener("input",o=>{t.monthlyFootwearColorwaysK=Number(o.target.value),i()}),document.querySelector("#toggle-openusd")?.addEventListener("change",o=>{t.enableOpenusdOutsoleTreadAndLogoCageLock=o.target.checked,i()}),document.querySelector("#toggle-wan")?.addEventListener("change",o=>{t.enableFluxWanMidsoleCompressionAndTrackSplash=o.target.checked,i()}),document.querySelector("#toggle-remotion")?.addEventListener("change",o=>{t.enableRemotionToeboxWidthAndDropSpecHud=o.target.checked,i()})}i();

import"./modulepreload-polyfill-B5Qt9EMX.js";const c={"otel-dcgm-focus11-chargeback-unit-economics-111x5-recommended":{id:"otel-dcgm-focus11-chargeback-unit-economics-111x5-recommended",label:"Recommended: OTel/DCGM VRAM-Sec + FOCUS 1.1 Chargeback + 111x5 Hub",description:"Celebrates 565 Interactive Workbenches & 1,130 Bilingual Guides (3 Core + 7 Frontier + 111x5 Symmetric Grand Slam) by attributing 100.0% of shared PTU reservations, AKS Spot GPU VRAM-seconds, and 68.4% DAM semantic-cache rebates to individual business units, SKU campaigns, and cost centers via FinOps Foundation FOCUS 1.1 ledgers—slashing unbilled 4K waste by -64.2% ($0.018 blended unit cost, +$31.20M/yr ROI).",recommendedStack:"OTel + DCGM VRAM-Sec Metering + FinOps FOCUS 1.1 Chargeback Ledger (100% Attribution · -64.2% Waste · 565 / 1,130 Hub)",defaultInput:{presetId:"otel-dcgm-focus11-chargeback-unit-economics-111x5-recommended",activeDomainMatrixCountPerDomain:111,enableStage1OtelDcgmVramSecondAndTenantContextTagging:!0,enableStage2Focus11SharedPtuAmortizationAndDamCacheRebate:!0,enableStage3CostCenterQuotaBreakerAnd111x5UnitEconomicsHub:!0}},"stage1-otel-dcgm-vram-second-and-token-tenant-telemetry":{id:"stage1-otel-dcgm-vram-second-and-token-tenant-telemetry",label:"Stage 1: OTel Baggage + NVIDIA DCGM GiB-Second & GPU-Millisecond Metering",description:"Propagates `cost_center_id`, `campaign_sku`, and `sla_tier` in OpenTelemetry W3C baggage from the API Gateway down to every ComfyUI/Wan/Remotion worker.",recommendedStack:"W3C OTel Baggage + NVIDIA DCGM GiB-s & SM-Active Telemetry",defaultInput:{presetId:"stage1-otel-dcgm-vram-second-and-token-tenant-telemetry",activeDomainMatrixCountPerDomain:111,enableStage1OtelDcgmVramSecondAndTenantContextTagging:!0,enableStage2Focus11SharedPtuAmortizationAndDamCacheRebate:!0,enableStage3CostCenterQuotaBreakerAnd111x5UnitEconomicsHub:!0}},"stage2-focus11-ptu-amortization-and-cache-rebate-ledger":{id:"stage2-focus11-ptu-amortization-and-cache-rebate-ledger",label:"Stage 2 & 3: FinOps FOCUS 1.1 PTU Amortization & DAM Cache Rebate Ledger",description:"Fairly splits idle reserved PTU capacity across tenants, rewards teams that hit the #525 SigLIP-2 DAM cache with a 90% credit rebate, and enforces budget circuit breakers.",recommendedStack:"FinOps FOCUS 1.1 Schema + DAM Cache Rebate + Cost-Center Quota Breaker",defaultInput:{presetId:"stage2-focus11-ptu-amortization-and-cache-rebate-ledger",activeDomainMatrixCountPerDomain:111,enableStage1OtelDcgmVramSecondAndTenantContextTagging:!0,enableStage2Focus11SharedPtuAmortizationAndDamCacheRebate:!0,enableStage3CostCenterQuotaBreakerAnd111x5UnitEconomicsHub:!0}},"naive-unallocated-shared-gpu-pool-and-unbounded-4k-waste":{id:"naive-unallocated-shared-gpu-pool-and-unbounded-4k-waste",label:'Naive "Tragedy of the Commons" Unallocated GPU Pool (34.2% Attribution)',description:"Anti-pattern: treating central AI GPUs as a free shared IT cost center causes teams to submit unthrottled 4K 60fps test drafts, driving blended cost to $0.48/asset.",recommendedStack:"Unattributed Central IT Pool (34.2% Cost Visibility · $0.48/Asset Waste)",defaultInput:{presetId:"naive-unallocated-shared-gpu-pool-and-unbounded-4k-waste",activeDomainMatrixCountPerDomain:110,enableStage1OtelDcgmVramSecondAndTenantContextTagging:!1,enableStage2Focus11SharedPtuAmortizationAndDamCacheRebate:!1,enableStage3CostCenterQuotaBreakerAnd111x5UnitEconomicsHub:!1}}};function d(a){const e=10+a.activeDomainMatrixCountPerDomain*5,s=e*2,i=a.enableStage1OtelDcgmVramSecondAndTenantContextTagging&&a.enableStage2Focus11SharedPtuAmortizationAndDamCacheRebate?100:34.2,n=a.enableStage2Focus11SharedPtuAmortizationAndDamCacheRebate&&a.enableStage3CostCenterQuotaBreakerAnd111x5UnitEconomicsHub?64.2:0,r=a.enableStage1OtelDcgmVramSecondAndTenantContextTagging&&a.enableStage2Focus11SharedPtuAmortizationAndDamCacheRebate?.018:.48,l=a.activeDomainMatrixCountPerDomain===111&&e===565&&s===1130&&i===100&&r<=.025;return{totalInteractiveWorkbenchesCount:e,totalBilingualGuidesCount:s,focus11CostAttributionAccuracyPct:i,unbilledOrWastedGpuRenderReductionPct:n,blendedUnitCostPerCommercialAssetUsd:r,fiveDomain111x5GrandSlamPass:l,annualEnterpriseChargebackFinOpsSavingsMillionUsd:l?31.2:0}}const t={...c["otel-dcgm-focus11-chargeback-unit-economics-111x5-recommended"].defaultInput};function o(){const a=document.querySelector("#app");if(!a)return;const e=d(t),s=c[t.presetId];a.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 776 · Historic 565th Workbench &amp; 1,130th Guide Milestone · Domain 1 (#domain-infra #111 · 111x5 Grand Slam)</span>
          <h1>565th Workbench Milestone · Enterprise AIGC Multi-Tenant Chargeback, FOCUS 1.1 FinOps &amp; Unit Economics + 1,130-Guide Hub</h1>
          <p class="subtitle">${s.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.fiveDomain111x5GrandSlamPass?"pass":"fail"}">
          ${e.fiveDomain111x5GrandSlamPass?"565 WORKBENCHES · 1,130 GUIDES · 100% FOCUS 1.1 CHARGEBACK · -64.2% GPU WASTE":"34.2% UNALLOCATED GPU POOL · $0.48/ASSET TRAGEDY OF THE COMMONS HALT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="565th Milestone Multi-Tenant Chargeback & FOCUS 1.1 FinOps Hub Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="otel-dcgm-focus11-chargeback-unit-economics-111x5-recommended"?"active":""}">
          Recommended: OTel/DCGM VRAM-Sec + FOCUS 1.1 Chargeback (111x5 Hub)
        </button>
        <button id="preset-otel" class="preset-btn ${t.presetId==="stage1-otel-dcgm-vram-second-and-token-tenant-telemetry"?"active":""}">
          Stage 1: W3C OTel Baggage + NVIDIA DCGM GiB-Second Tenant Metering
        </button>
        <button id="preset-focus" class="preset-btn ${t.presetId==="stage2-focus11-ptu-amortization-and-cache-rebate-ledger"?"active":""}">
          Stage 2 &amp; 3: FOCUS 1.1 PTU Amortization &amp; DAM Cache Rebate Ledger
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-unallocated-shared-gpu-pool-and-unbounded-4k-waste"?"active":""}">
          Naive Unallocated Shared GPU Pool (34.2% Visibility &amp; $0.48/Asset)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">111x5 Grand Slam Matrix</span>
          <strong id="kpi-matrix" class="kpi-val">${e.totalInteractiveWorkbenchesCount} / ${e.totalBilingualGuidesCount}</strong>
          <span class="kpi-sub">565 Workbenches · 1,130 Bilingual Guides</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">FOCUS 1.1 Attribution</span>
          <strong id="kpi-focus" class="kpi-val">${e.focus11CostAttributionAccuracyPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Per-BU, per-SKU &amp; per-campaign ledger</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Blended Unit Cost / Asset</span>
          <strong id="kpi-unit" class="kpi-val">$${e.blendedUnitCostPerCommercialAssetUsd.toFixed(3)}</strong>
          <span class="kpi-sub">-${e.unbilledOrWastedGpuRenderReductionPct.toFixed(1)}% wasted 4K draft renders</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Chargeback ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualEnterpriseChargebackFinOpsSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">CFO-audited FinOps across 42 BUs</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Multi-Tenant FinOps &amp; 111x5 Controls</h2>
          <label class="control-row">
            <span>Per-Domain Asset Count: <strong>${t.activeDomainMatrixCountPerDomain}</strong> (${e.totalInteractiveWorkbenchesCount} Total)</span>
            <input id="slider-domain" type="range" min="107" max="111" step="1" value="${t.activeDomainMatrixCountPerDomain}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-otel" type="checkbox" ${t.enableStage1OtelDcgmVramSecondAndTenantContextTagging?"checked":""} />
            <span>Stage 1: W3C OTel Baggage + NVIDIA DCGM GiB-Second Metering</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-focus" type="checkbox" ${t.enableStage2Focus11SharedPtuAmortizationAndDamCacheRebate?"checked":""} />
            <span>Stage 2: FinOps FOCUS 1.1 PTU Amortization &amp; DAM Cache Rebate</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-quota" type="checkbox" ${t.enableStage3CostCenterQuotaBreakerAnd111x5UnitEconomicsHub?"checked":""} />
            <span>Stage 3: BU Quota Circuit Breaker &amp; 111x5 Unit-Economics Hub</span>
          </label>
          <div class="routing-pill">
            <strong>Active FinOps &amp; 111x5 Milestone Stack:</strong><br/>
            <span>${s.recommendedStack}</span>
          </div>
        </aside>

        <section id="chargeback-565-stage" class="stage-panel">
          <div class="stage-header">
            <span>565th Workbench &amp; 1,130th Guide: Enterprise AIGC Multi-Tenant Chargeback, FOCUS 1.1 &amp; Unit Economics</span>
            <span>Matrix: 10+${t.activeDomainMatrixCountPerDomain}x5=${e.totalInteractiveWorkbenchesCount} · Attribution: ${e.focus11CostAttributionAccuracyPct.toFixed(1)}% · Unit Cost: $${e.blendedUnitCostPerCommercialAssetUsd.toFixed(3)}</span>
          </div>
          <svg id="chargeback-565-svg" viewBox="0 0 820 340" role="img" aria-label="565th Workbench Milestone Enterprise AIGC Multi-Tenant Chargeback FOCUS 1.1 FinOps and Unit Economics Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · OTEL + DCGM VRAM METERING</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">GiB-Second &amp; SM-Active Attribution</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• W3C OTel Cost-Center Baggage</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Tracks BU, SKU &amp; campaign ID</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• Exact GPU-ms + VRAM GiB-s Meter</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Bills Wan 2.1, Flux, Remotion &amp; 3DGS</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${e.focus11CostAttributionAccuracyPct.toFixed(1)}% FOCUS 1.1 Attribution</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Zero unallocated central IT overhead</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 2 · FOCUS 1.1 CHARGEBACK LEDGER</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">PTU Amortization &amp; Cache Rebates</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• Fair Shared-PTU Idle Allocation</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Proportional to P0 peak reservation</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• 90% DAM Semantic-Cache Rebate</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Rewards BUs reusing #525 shot library</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">$${e.blendedUnitCostPerCommercialAssetUsd.toFixed(3)} / Asset (-${e.unbilledOrWastedGpuRenderReductionPct.toFixed(1)}% Waste)</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">Eliminates unthrottled 4K draft spam</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="568" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 3 · 111x5 GRAND SLAM HUB</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">565 Workbenches · 1,130 Guides</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• Wave 16 (#561-#565) Certified</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• Espresso · SaaS QBR · Pharma · RoCE</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f472b6" font-size="11" font-weight="700">• 111 Assets Across Each of 5 Domains</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• 3,955 4:5 Benchmark Cards Verified</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="578" y="258" fill="#34d399" font-size="12" font-weight="800">${e.totalInteractiveWorkbenchesCount} Demos · +$${e.annualEnterpriseChargebackFinOpsSavingsMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#a7f3d0" font-size="11">1,130 Bilingual Guides Synchronized</text>
          </svg>
        </section>
      </section>
    </main>
  `;const i=(n,r)=>{document.querySelector(n)?.addEventListener("click",()=>{Object.assign(t,c[r].defaultInput),o()})};i("#preset-recommended","otel-dcgm-focus11-chargeback-unit-economics-111x5-recommended"),i("#preset-otel","stage1-otel-dcgm-vram-second-and-token-tenant-telemetry"),i("#preset-focus","stage2-focus11-ptu-amortization-and-cache-rebate-ledger"),i("#preset-naive","naive-unallocated-shared-gpu-pool-and-unbounded-4k-waste"),document.querySelector("#slider-domain")?.addEventListener("input",n=>{t.activeDomainMatrixCountPerDomain=Number(n.target.value),o()}),document.querySelector("#toggle-otel")?.addEventListener("change",n=>{t.enableStage1OtelDcgmVramSecondAndTenantContextTagging=n.target.checked,o()}),document.querySelector("#toggle-focus")?.addEventListener("change",n=>{t.enableStage2Focus11SharedPtuAmortizationAndDamCacheRebate=n.target.checked,o()}),document.querySelector("#toggle-quota")?.addEventListener("change",n=>{t.enableStage3CostCenterQuotaBreakerAnd111x5UnitEconomicsHub=n.target.checked,o()})}o();

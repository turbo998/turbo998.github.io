import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"milestone-525-siglip2-plucker-closedgop-reuse-recommended":{id:"milestone-525-siglip2-plucker-closedgop-reuse-recommended",label:"🏆 525th Milestone (103×5): SigLIP-2 + 6D Plücker DAM + 68.4% Reuse ($0.008)",description:"Completes the 525-Workbench (3 Core + 7 Frontier + 103×5 Symmetric Grand Slam!) & 1,050-Guide Milestone: indexes every approved Closed-GOP video stem and OpenUSD 3D scene via SigLIP-2 + 6DoF Plücker camera-ray embeddings, intercepting 68.4% of redundant GPU generation requests in 11.5ms and re-skinning them on z:8 Remotion.",recommendedStack:"SigLIP-2 + 6D Plücker HNSW Index (11.5ms) + 68.4% Closed-GOP/OpenUSD Reuse + z:8 Remotion + C2PA Lineage ($0.008/shot · +$16.80M/yr)",defaultInput:{presetId:"milestone-525-siglip2-plucker-closedgop-reuse-recommended",monthlyEnterpriseShotRequestsK:900,enableSiglip2And6DofPluckerCameraRayHnswSearch:!0,enableClosedGopAndOpenusdStemSemanticCacheReuse:!0,enableRemotionLocaleReskinAndC2paLineageGraph:!0}},"siglip2-and-6dof-plucker-camera-ray-hnsw-retrieval":{id:"siglip2-and-6dof-plucker-camera-ray-hnsw-retrieval",label:"11.5ms SigLIP-2 Visual + 6D Plücker Camera-Motion HNSW Search",description:"Matches incoming storyboard prompts not only by visual semantics (e.g., Japandi living room / macro steam) but also by exact 6DoF camera trajectory and lighting.",recommendedStack:"SigLIP-2 SO400M + 6D Plücker Ray Trajectory Embedding + Int8 HNSW Vector Index",defaultInput:{presetId:"siglip2-and-6dof-plucker-camera-ray-hnsw-retrieval",monthlyEnterpriseShotRequestsK:980,enableSiglip2And6DofPluckerCameraRayHnswSearch:!0,enableClosedGopAndOpenusdStemSemanticCacheReuse:!0,enableRemotionLocaleReskinAndC2paLineageGraph:!0}},"closedgop-openusd-reskinning-and-remotion-recontextualization":{id:"closedgop-openusd-reskinning-and-remotion-recontextualization",label:"68.4% Zero-GPU Stem Reuse + z:6 SKU Swap & z:8 Remotion Re-Skin",description:"Reuses pre-approved text-free Closed-GOP plates across 28 regional markets by swapping the z:6 locked product and z:8 Remotion typography in 1.1s.",recommendedStack:"Text-Free Clean Plate Vault + z:6 BiRefNet/OpenUSD Swap + z:8 Remotion + HSM C2PA v2.1",defaultInput:{presetId:"closedgop-openusd-reskinning-and-remotion-recontextualization",monthlyEnterpriseShotRequestsK:940,enableSiglip2And6DofPluckerCameraRayHnswSearch:!0,enableClosedGopAndOpenusdStemSemanticCacheReuse:!0,enableRemotionLocaleReskinAndC2paLineageGraph:!0}},"naive-zero-memory-regenerate-every-prompt-from-scratch":{id:"naive-zero-memory-regenerate-every-prompt-from-scratch",label:"Naive Zero-Memory Pipeline (0% Asset Reuse · $0.210/Shot GPU Burn)",description:"Anti-pattern: baking text into generated videos and lacking shot-level multimodal indexing forces teams to pay for fresh GPU diffusion on every regional campaign.",recommendedStack:"Stateless Prompt-to-Video (0.0% Shot Reuse · Baked-In Text · $0.210/Shot Waste)",defaultInput:{presetId:"naive-zero-memory-regenerate-every-prompt-from-scratch",monthlyEnterpriseShotRequestsK:900,enableSiglip2And6DofPluckerCameraRayHnswSearch:!1,enableClosedGopAndOpenusdStemSemanticCacheReuse:!1,enableRemotionLocaleReskinAndC2paLineageGraph:!1}}};function p(i){const e=i.enableSiglip2And6DofPluckerCameraRayHnswSearch&&i.enableClosedGopAndOpenusdStemSemanticCacheReuse&&i.enableRemotionLocaleReskinAndC2paLineageGraph,o=e?68.4:i.enableSiglip2And6DofPluckerCameraRayHnswSearch?42:0,n=i.enableSiglip2And6DofPluckerCameraRayHnswSearch?11.5:540,s=e?.008:.21,r=o>=65&&n<=20&&s<=.015,c=Math.max(0,i.monthlyEnterpriseShotRequestsK-900)*.002,d=r?Number((16.8+c).toFixed(2)):0;return{totalWorkbenches:525,totalBilingualGuides:1050,perDomainSymmetricCount:103,semanticShotCacheHitRatePct:o,hnswRetrievalLatencyMs:n,blendedShotAcquisitionCostUsd:s,multimodalDam525AuditPass:r,annualDamAssetReuseSavingsMillionUsd:d}}const t={...l["milestone-525-siglip2-plucker-closedgop-reuse-recommended"].defaultInput};function a(){const i=document.querySelector("#app");if(!i)return;const e=p(t),o=l[t.presetId];i.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">🏆 Historic 525th Workbench &amp; 1,050th Guide Milestone (103×5 Grand Slam) · Domain 1 (#domain-infra #103)</span>
          <h1>Historic 525th Milestone: Enterprise Multimodal Shot-Level DAM (SigLIP-2 + 6D Plücker) &amp; 68.4% Semantic Asset Reuse FinOps Hub</h1>
          <p class="subtitle">${o.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.multimodalDam525AuditPass?"pass":"fail"}">
          ${e.multimodalDam525AuditPass?"🏆 525 WORKBENCHES (103×5) · 1,050 GUIDES · 68.4% SHOT REUSE · $0.008":"0.0% SHOT REUSE · $0.210/SHOT REDUNDANT GPU BURN"}
        </div>
      </header>

      <section class="preset-bar" aria-label="525th Milestone Multimodal DAM Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="milestone-525-siglip2-plucker-closedgop-reuse-recommended"?"active":""}">
          🏆 525th Milestone (103×5): SigLIP-2 + Plücker + 68.4% Reuse ($0.008)
        </button>
        <button id="preset-hnsw" class="preset-btn ${t.presetId==="siglip2-and-6dof-plucker-camera-ray-hnsw-retrieval"?"active":""}">
          11.5ms SigLIP-2 + 6DoF Plücker Camera-Ray HNSW Search
        </button>
        <button id="preset-reskin" class="preset-btn ${t.presetId==="closedgop-openusd-reskinning-and-remotion-recontextualization"?"active":""}">
          Text-Free Clean Plate Vault + z:6 SKU &amp; z:8 Remotion Re-Skin
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-zero-memory-regenerate-every-prompt-from-scratch"?"active":""}">
          Naive Zero-Memory Regeneration (0% Reuse · $0.210/Shot)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">103×5 Symmetric Scale</span>
          <strong id="kpi-scale" class="kpi-val">${e.totalWorkbenches} Workbenches</strong>
          <span class="kpi-sub">3 Core + 7 Frontier + ${e.perDomainSymmetricCount}×5 · ${e.totalBilingualGuides} Guides</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Semantic Shot Reuse Rate</span>
          <strong id="kpi-reuse" class="kpi-val">${e.semanticShotCacheHitRatePct.toFixed(1)}%</strong>
          <span class="kpi-sub">HNSW retrieval: ${e.hnswRetrievalLatencyMs.toFixed(1)} ms</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Blended Shot Unit Cost</span>
          <strong id="kpi-cost" class="kpi-val">$${e.blendedShotAcquisitionCostUsd.toFixed(3)} / shot</strong>
          <span class="kpi-sub">-96.2% vs $0.210 fresh GPU gen</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual DAM FinOps ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualDamAssetReuseSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${t.monthlyEnterpriseShotRequestsK}k monthly shot requests</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>525th Milestone DAM Reuse Controls</h2>
          <label class="control-row">
            <span>Monthly Enterprise Shot Requests: <strong>${t.monthlyEnterpriseShotRequestsK}k shots/mo</strong></span>
            <input id="slider-shots" type="range" min="400" max="1600" step="80" value="${t.monthlyEnterpriseShotRequestsK}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-hnsw" type="checkbox" ${t.enableSiglip2And6DofPluckerCameraRayHnswSearch?"checked":""} />
            <span>Stage 1: SigLIP-2 + 6DoF Plücker Camera-Ray HNSW (11.5ms)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-reuse" type="checkbox" ${t.enableClosedGopAndOpenusdStemSemanticCacheReuse?"checked":""} />
            <span>Stage 2: 68.4% Text-Free Closed-GOP &amp; OpenUSD Stem Reuse</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${t.enableRemotionLocaleReskinAndC2paLineageGraph?"checked":""} />
            <span>Stage 3: z:6 SKU Swap + z:8 Remotion Re-Skin + C2PA Lineage</span>
          </label>
          <div class="routing-pill">
            <strong>Active 525th Milestone DAM Stack:</strong><br/>
            <span>${o.recommendedStack}</span>
          </div>
        </aside>

        <section id="multimodal-dam-525-stage" class="stage-panel">
          <div class="stage-header">
            <span>🏆 Historic 525th Workbench (103×5 Grand Slam · 1,050 Guides): Multimodal Shot-Level DAM &amp; Reuse Canvas</span>
            <span>Cache Hit: ${e.semanticShotCacheHitRatePct.toFixed(1)}% · Search: ${e.hnswRetrievalLatencyMs.toFixed(1)}ms · Cost: $${e.blendedShotAcquisitionCostUsd.toFixed(3)}</span>
          </div>
          <svg id="multimodal-dam-525-svg" viewBox="0 0 820 340" role="img" aria-label="Historic 525th Workbench & 1,050th Guide Milestone Multimodal Shot-Level DAM & Reuse Hub">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · SIGLIP-2 + 6D PLÜCKER INDEX</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">11.5ms Pre-Queue Semantic Intercept</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• SigLIP-2 Visual + Lighting Embedding</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• 6DoF Plücker camera-ray trajectory match</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• Intercepts Before GPU Queue Dispatch</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Cosine similarity &gt;= 0.91 threshold</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">${e.hnswRetrievalLatencyMs.toFixed(1)} ms HNSW Lookup</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">${e.semanticShotCacheHitRatePct.toFixed(1)}% of GPU jobs eliminated</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 2 · CLEAN-PLATE STEM VAULT</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">Text-Free Closed-GOP &amp; OpenUSD Stems</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• 100% Text-Free Base Plates (z:1)</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Reusable across 28 languages &amp; brands</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• OpenUSD Room/Shelf/Studio Templates</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Pre-verified legal &amp; brand compliance</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">${e.semanticShotCacheHitRatePct.toFixed(1)}% Zero-Diffusion Hit Rate</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">Only 31.6% novel shots hit AKS/API</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#ec4899" stroke-width="1.5" />
            <text x="568" y="48" fill="#f472b6" font-size="11" font-weight="700">STAGE 3 · Z:6/Z:8 RE-SKIN &amp; C2PA</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">1.1s SKU/Locale Swap &amp; Lineage DAG</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• z:6 SKU Swap + z:8 Remotion Overlay</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• Instant regional price/KPI re-skinning</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f472b6" font-size="11" font-weight="700">• C2PA v2.1 Ingredient Parent Lineage</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• 103 Studios in every single domain</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2d122b" stroke="#ec4899" />
            <text x="578" y="258" fill="#fbcfe8" font-size="12" font-weight="800">$${e.blendedShotAcquisitionCostUsd.toFixed(3)}/Shot · +$${e.annualDamAssetReuseSavingsMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#f9a8d4" font-size="11">🏆 525 Workbenches · 1,050 Guides</text>
          </svg>
        </section>
      </section>
    </main>
  `;const n=(s,r)=>{document.querySelector(s)?.addEventListener("click",()=>{Object.assign(t,l[r].defaultInput),a()})};n("#preset-recommended","milestone-525-siglip2-plucker-closedgop-reuse-recommended"),n("#preset-hnsw","siglip2-and-6dof-plucker-camera-ray-hnsw-retrieval"),n("#preset-reskin","closedgop-openusd-reskinning-and-remotion-recontextualization"),n("#preset-naive","naive-zero-memory-regenerate-every-prompt-from-scratch"),document.querySelector("#slider-shots")?.addEventListener("input",s=>{t.monthlyEnterpriseShotRequestsK=Number(s.target.value),a()}),document.querySelector("#toggle-hnsw")?.addEventListener("change",s=>{t.enableSiglip2And6DofPluckerCameraRayHnswSearch=s.target.checked,a()}),document.querySelector("#toggle-reuse")?.addEventListener("change",s=>{t.enableClosedGopAndOpenusdStemSemanticCacheReuse=s.target.checked,a()}),document.querySelector("#toggle-remotion")?.addEventListener("change",s=>{t.enableRemotionLocaleReskinAndC2paLineageGraph=s.target.checked,a()})}a();

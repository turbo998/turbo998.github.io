import"./modulepreload-polyfill-B5Qt9EMX.js";const o={"three-layer-elk-svg-canvas2d-30k-rive-40kb-recommended":{id:"three-layer-elk-svg-canvas2d-30k-rive-40kb-recommended",label:"Recommended: 3-Layer ELK SVG + 60fps Canvas 2D 30k + 40KB Rive (44KB)",description:"Layer 1 renders <360 Leiden community clusters, Entra Security-Group ACL gates, and BM25/HNSW/Graph pipes in deterministic ELK.js SVG; Layer 2 streams 30,000 HNSW k-NN probes and 2-hop Knowledge Graph entity walks in a zero-GC Float32Array Canvas 2D overlay at 60fps; Layer 3 embeds a 40KB Rive state machine for Reciprocal Rank Fusion (RRF k=60) & Cross-Encoder reranking in a 44KB total bundle.",recommendedStack:"Layer 1 ELK.js SVG (<360 Nodes) + Layer 2 Canvas 2D (30k HNSW/Graph Particles @ 60fps) + Layer 3 40KB Rive RRF Valve (44KB Bundle · +$15.10M/yr)",defaultInput:{presetId:"three-layer-elk-svg-canvas2d-30k-rive-40kb-recommended",activeHnswAndKnowledgeGraphParticlesCount:3e4,enableLayer1ElkSvgLeidenCommunityAndAclDag:!0,enableLayer2Canvas2d30kHnswAnd2HopEntityParticles:!0,enableLayer3Rive40kbReciprocalRankFusionRrfValve:!0}},"layer1-elk-svg-leiden-community-hierarchy-and-acl-tree":{id:"layer1-elk-svg-leiden-community-hierarchy-and-acl-tree",label:"Layer 1: ELK.js SVG Leiden Community Hierarchy & Row-Level ACL DAG",description:"Maintains 100% WCAG 2.2 AA keyboard accessibility, crisp 4K vector zoom, and pre-retrieval Entra ID security-trimmed index partitions across <360 nodes.",recommendedStack:"ELK.js Deterministic SVG (<360 Leiden Communities & ACL Gates · WCAG 2.2 AA)",defaultInput:{presetId:"layer1-elk-svg-leiden-community-hierarchy-and-acl-tree",activeHnswAndKnowledgeGraphParticlesCount:28e3,enableLayer1ElkSvgLeidenCommunityAndAclDag:!0,enableLayer2Canvas2d30kHnswAnd2HopEntityParticles:!0,enableLayer3Rive40kbReciprocalRankFusionRrfValve:!0}},"layer2-canvas2d-30k-hnsw-vector-and-2hop-entity-particles":{id:"layer2-canvas2d-30k-hnsw-vector-and-2hop-entity-particles",label:"Layer 2 & 3: 60fps Float32Array Canvas 2D (30k) + 40KB Rive RRF Valve",description:"Simulates efSearch=64 HNSW graph hops alongside 2-hop Knowledge Graph subgraph expansion and RRF (k=60) fusion without DOM layout thrashing.",recommendedStack:"Float32Array Canvas 2D (30k Particles @ 60fps) + 40KB Rive RRF & Cross-Encoder Valve",defaultInput:{presetId:"layer2-canvas2d-30k-hnsw-vector-and-2hop-entity-particles",activeHnswAndKnowledgeGraphParticlesCount:3e4,enableLayer1ElkSvgLeidenCommunityAndAclDag:!0,enableLayer2Canvas2d30kHnswAnd2HopEntityParticles:!0,enableLayer3Rive40kbReciprocalRankFusionRrfValve:!0}},"naive-30k-dom-svg-nodes-or-heavy-85mb-threejs-bundle":{id:"naive-30k-dom-svg-nodes-or-heavy-85mb-threejs-bundle",label:"Naive 30k DOM `<circle>` Force Graph (4fps Crash) or 8.5MB Three.js",description:"Anti-pattern: rendering 30,000 individual Knowledge Graph entities as `<circle>` DOM nodes freezes iPad Safari at 4fps, while an 8.5MB 3D hairball takes 5.8s to load.",recommendedStack:"Unbounded 30k DOM SVG Force Graph (4fps Main-Thread Lock) or 8.5MB Three.js Bundle",defaultInput:{presetId:"naive-30k-dom-svg-nodes-or-heavy-85mb-threejs-bundle",activeHnswAndKnowledgeGraphParticlesCount:3e4,enableLayer1ElkSvgLeidenCommunityAndAclDag:!1,enableLayer2Canvas2d30kHnswAnd2HopEntityParticles:!1,enableLayer3Rive40kbReciprocalRankFusionRrfValve:!1}}};function p(r){const e=r.enableLayer1ElkSvgLeidenCommunityAndAclDag&&r.enableLayer2Canvas2d30kHnswAnd2HopEntityParticles?60:4,s=r.enableLayer3Rive40kbReciprocalRankFusionRrfValve?44:8500,n=r.enableLayer1ElkSvgLeidenCommunityAndAclDag&&r.enableLayer3Rive40kbReciprocalRankFusionRrfValve?99.6:61.2,a=4,l=e>=60&&s<=60&&n>=99,c=Math.max(0,r.activeHnswAndKnowledgeGraphParticlesCount-28e3)*1e-4,d=l?Number((14.9+c).toFixed(2)):0;return{executiveIpadFrameRateFps:e,firstScreenBundleSizeKb:s,rrfMultiHopGroundingPrecisionPct:n,naiveDom30kNodeFps:a,graphRagSandboxAuditPass:l,annualGenAiArchitectureApprovalRevenueMillionUsd:d}}const t={...o["three-layer-elk-svg-canvas2d-30k-rive-40kb-recommended"].defaultInput};function i(){const r=document.querySelector("#app");if(!r)return;const e=p(t),s=o[t.presetId];r.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 765 · 554th Workbench · Domain 5 (#domain-architecture #109)</span>
          <h1>Enterprise CTO GraphRAG, HNSW Vector Index &amp; Knowledge Graph Hybrid Retrieval Sandbox: SVG + Canvas 2D + Rive Studio</h1>
          <p class="subtitle">${s.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.graphRagSandboxAuditPass?"pass":"fail"}">
          ${e.graphRagSandboxAuditPass?"60FPS CANVAS 2D (30K PARTICLES) · 44KB BUNDLE · 99.6% RRF MULTI-HOP GROUNDING":"4FPS DOM 30K FORCE-GRAPH FREEZE · 8.5MB THREE.JS BUNDLE HALT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Enterprise GraphRAG Hybrid Retrieval Sandbox Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="three-layer-elk-svg-canvas2d-30k-rive-40kb-recommended"?"active":""}">
          Recommended: 3-Layer ELK SVG + 60fps Canvas 2D 30k + 40KB Rive (44KB)
        </button>
        <button id="preset-svg" class="preset-btn ${t.presetId==="layer1-elk-svg-leiden-community-hierarchy-and-acl-tree"?"active":""}">
          Layer 1: ELK.js SVG Leiden Community Hierarchy &amp; Entra ACL DAG
        </button>
        <button id="preset-canvas" class="preset-btn ${t.presetId==="layer2-canvas2d-30k-hnsw-vector-and-2hop-entity-particles"?"active":""}">
          Layer 2 &amp; 3: 60fps Canvas 2D (30k) + 40KB Rive RRF (k=60) Valve
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-30k-dom-svg-nodes-or-heavy-85mb-threejs-bundle"?"active":""}">
          Naive 30k DOM Force Graph (4fps Freeze) or 8.5MB Three.js
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Executive iPad Frame Rate</span>
          <strong id="kpi-fps" class="kpi-val">${e.executiveIpadFrameRateFps} fps</strong>
          <span class="kpi-sub">vs ${e.naiveDom30kNodeFps} fps naive 30k DOM SVG</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">First-Screen Bundle Size</span>
          <strong id="kpi-bundle" class="kpi-val">${e.firstScreenBundleSizeKb} KB</strong>
          <span class="kpi-sub">0.12s FCP vs 8,500 KB Three.js</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">RRF Multi-Hop Grounding</span>
          <strong id="kpi-grounding" class="kpi-val">${e.rrfMultiHopGroundingPrecisionPct.toFixed(1)}%</strong>
          <span class="kpi-sub">BM25 + HNSW + 2-Hop Leiden GraphRAG</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual GenAI Deal Velocity</span>
          <strong id="kpi-revenue" class="kpi-val">+$${e.annualGenAiArchitectureApprovalRevenueMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">${t.activeHnswAndKnowledgeGraphParticlesCount.toLocaleString()} live retrieval probes</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>GraphRAG Hybrid Retrieval Controls</h2>
          <label class="control-row">
            <span>HNSW &amp; 2-Hop Graph Probes: <strong>${t.activeHnswAndKnowledgeGraphParticlesCount.toLocaleString()}</strong></span>
            <input id="slider-particles" type="range" min="15000" max="30000" step="2500" value="${t.activeHnswAndKnowledgeGraphParticlesCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-svg" type="checkbox" ${t.enableLayer1ElkSvgLeidenCommunityAndAclDag?"checked":""} />
            <span>Layer 1: ELK.js SVG (&lt;360 Leiden Communities &amp; Entra ACL Gates)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-canvas" type="checkbox" ${t.enableLayer2Canvas2d30kHnswAnd2HopEntityParticles?"checked":""} />
            <span>Layer 2: 60fps Float32Array Canvas 2D (30,000 HNSW &amp; 2-Hop Particles)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-rive" type="checkbox" ${t.enableLayer3Rive40kbReciprocalRankFusionRrfValve?"checked":""} />
            <span>Layer 3: 40KB Rive RRF (k=60) &amp; Cross-Encoder Reranker Valve</span>
          </label>
          <div class="routing-pill">
            <strong>Active Web Visualization Stack:</strong><br/>
            <span>${s.recommendedStack}</span>
          </div>
        </aside>

        <section id="graphrag-stage" class="stage-panel">
          <div class="stage-header">
            <span>554th Workbench: Enterprise CTO GraphRAG, HNSW Vector &amp; Knowledge Graph Hybrid Retrieval Sandbox</span>
            <span>iPad FPS: ${e.executiveIpadFrameRateFps}fps · Bundle: ${e.firstScreenBundleSizeKb}KB · RRF Grounding: ${e.rrfMultiHopGroundingPrecisionPct.toFixed(1)}%</span>
          </div>
          <svg id="graphrag-svg" viewBox="0 0 820 340" role="img" aria-label="Enterprise CTO GraphRAG HNSW Vector Index and Knowledge Graph Hybrid Retrieval 3-Layer Web Visualization Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">LAYER 1 · ELK.JS DETERMINISTIC SVG</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">&lt;360 Leiden Communities &amp; ACL Gates</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• Pre-Retrieval Entra ID Security ACL</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Zero post-retrieval data leakage</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• Leiden C0/C1/C2 Community Summary</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• WCAG 2.2 AA &amp; 4K projector zoom</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">&lt;360 Vector DOM Nodes Cap</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">Zero 3D hairball visual clutter</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">LAYER 2 · 60FPS CANVAS 2D OVERLAY</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">30,000 HNSW &amp; 2-Hop Graph Probes</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• Float32Array Zero-GC Particle Buffer</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• HNSW M=16, efSearch=64 layer hops</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• 2-Hop Entity-Relation Traversal</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Drift vs Local vs Global query rays</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">${e.executiveIpadFrameRateFps}fps vs ${e.naiveDom30kNodeFps}fps Naive DOM</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">${t.activeHnswAndKnowledgeGraphParticlesCount.toLocaleString()} concurrent particles</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#ec4899" stroke-width="1.5" />
            <text x="568" y="48" fill="#f472b6" font-size="11" font-weight="700">LAYER 3 · 40KB RIVE RRF VALVE</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">RRF (k=60) &amp; Cross-Encoder Switch</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• 40KB Rive State-Machine Micro-UI</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• BM25 + HNSW + Graph RRF (k=60)</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f472b6" font-size="11" font-weight="700">• L2 Semantic Cache Hit-Rate Dial</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• Cross-Encoder Top-50 -> Top-8 cut</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2d122b" stroke="#ec4899" />
            <text x="578" y="258" fill="#fbcfe8" font-size="12" font-weight="800">${e.firstScreenBundleSizeKb}KB Bundle · +$${e.annualGenAiArchitectureApprovalRevenueMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#f9a8d4" font-size="11">${e.rrfMultiHopGroundingPrecisionPct.toFixed(1)}% Multi-Hop Grounding</text>
          </svg>
        </section>
      </section>
    </main>
  `;const n=(a,l)=>{document.querySelector(a)?.addEventListener("click",()=>{Object.assign(t,o[l].defaultInput),i()})};n("#preset-recommended","three-layer-elk-svg-canvas2d-30k-rive-40kb-recommended"),n("#preset-svg","layer1-elk-svg-leiden-community-hierarchy-and-acl-tree"),n("#preset-canvas","layer2-canvas2d-30k-hnsw-vector-and-2hop-entity-particles"),n("#preset-naive","naive-30k-dom-svg-nodes-or-heavy-85mb-threejs-bundle"),document.querySelector("#slider-particles")?.addEventListener("input",a=>{t.activeHnswAndKnowledgeGraphParticlesCount=Number(a.target.value),i()}),document.querySelector("#toggle-svg")?.addEventListener("change",a=>{t.enableLayer1ElkSvgLeidenCommunityAndAclDag=a.target.checked,i()}),document.querySelector("#toggle-canvas")?.addEventListener("change",a=>{t.enableLayer2Canvas2d30kHnswAnd2HopEntityParticles=a.target.checked,i()}),document.querySelector("#toggle-rive")?.addEventListener("change",a=>{t.enableLayer3Rive40kbReciprocalRankFusionRrfValve=a.target.checked,i()})}i();

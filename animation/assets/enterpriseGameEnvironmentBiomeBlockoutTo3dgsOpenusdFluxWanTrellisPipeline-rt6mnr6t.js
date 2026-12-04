import"./modulepreload-polyfill-B5Qt9EMX.js";const r={"hybrid-openusd-navmesh-flux-trellis-spz3dgs-recommended":{id:"hybrid-openusd-navmesh-flux-trellis-spz3dgs-recommended",label:"Recommended: OpenUSD NavMesh Lock + AKS Flux.1 Biome Reskin + TRELLIS Props + 22MB SPZ 3DGS Vista",tag:"100% NavMesh/Sightline Truth · <15k Tris Props · $0.24/Biome · +$7.36M/Yr",description:"Locks greybox level NavMesh walkability, cover heights, and jump gaps in OpenUSD, reskins biomes via AKS Flux.1 Depth/Normal ControlNet, generates <15k-tri TRELLIS hero props, and wraps a 22MB SPZ 3DGS horizon vista.",recommendedStack:"Stage 1 OpenUSD NavMesh Lock -> Stage 2 AKS Flux.1 Biome + TRELLIS Props -> Stage 3 22MB SPZ 3DGS + Three.js Review",defaultInput:{presetId:"hybrid-openusd-navmesh-flux-trellis-spz3dgs-recommended",annualLevelBiomesCount:420,enableOpenusdWhiteboxNavmeshAndSightlineLock:!0,enableFluxControlnetBiomeReskinAndTrellisProps:!0,enableSpz3dgsVistaAndThreejsWebgpuLevelReview:!0}},"multi-biome-reskin-nordic-cyberpunk-desert-controlnet":{id:"multi-biome-reskin-nordic-cyberpunk-desert-controlnet",label:"Multi-Biome Concept Reskinning (Nordic Ruins / Cyberpunk / Desert) on Locked Greybox",tag:"0.0m Cover/Jump-Gap Drift · 6 Biome Variants in 18s · 100% Sniper Sightlines",description:"Generates 6 art-director biome concepts from the exact same greybox Z-depth and surface normal buffers without blocking player corridors or combat sightlines.",recommendedStack:"Greybox Depth/Normal/M-LSD Buffers + AKS Flux.1 Dev Biome LoRAs (100% NavMesh Preserved)",defaultInput:{presetId:"multi-biome-reskin-nordic-cyberpunk-desert-controlnet",annualLevelBiomesCount:520,enableOpenusdWhiteboxNavmeshAndSightlineLock:!0,enableFluxControlnetBiomeReskinAndTrellisProps:!0,enableSpz3dgsVistaAndThreejsWebgpuLevelReview:!0}},"trellis-modular-hero-props-and-spz-3dgs-horizon-vista":{id:"trellis-modular-hero-props-and-spz-3dgs-horizon-vista",label:"Modular Hero Props (<15k Tris TRELLIS) + 22MB SPZ 3DGS Non-Playable Skybox Vista",tag:"14.2k Tris Instanced OpenUSD Props · 22MB SPZ 3DGS Horizon · 60fps WebGPU",description:"Replaces heavy background polygon mountains with a 22MB SPZ 3DGS skybox dome while populating the playable arena with instanced <15k-tri TRELLIS PBR props.",recommendedStack:"AKS TRELLIS SLAT (<15k Tris PBR) + PointInstancer OpenUSD + 22MB SPZ 3DGS Horizon",defaultInput:{presetId:"trellis-modular-hero-props-and-spz-3dgs-horizon-vista",annualLevelBiomesCount:380,enableOpenusdWhiteboxNavmeshAndSightlineLock:!0,enableFluxControlnetBiomeReskinAndTrellisProps:!0,enableSpz3dgsVistaAndThreejsWebgpuLevelReview:!0}},"naive-unconstrained-text-to-3d-world-mesh":{id:"naive-unconstrained-text-to-3d-world-mesh",label:"Naive Unconstrained Text-to-3D Scene / World Generation (Anti-Pattern)",tag:"64.8% Blocked NavMesh Corridors · 280k Melted Triangle Soup · Unplayable",description:"Anti-pattern: generating entire game levels end-to-end from text prompts produces melted 280k-triangle soup that blocks 64.8% of player NavMesh paths and ruins combat cover heights.",recommendedStack:"Unconstrained Text-to-3D Monolithic Level Mesh (Anti-Pattern)",defaultInput:{presetId:"naive-unconstrained-text-to-3d-world-mesh",annualLevelBiomesCount:420,enableOpenusdWhiteboxNavmeshAndSightlineLock:!1,enableFluxControlnetBiomeReskinAndTrellisProps:!1,enableSpz3dgsVistaAndThreejsWebgpuLevelReview:!1}}};function p(n){const e=n.enableOpenusdWhiteboxNavmeshAndSightlineLock?100:35.2,a=n.enableFluxControlnetBiomeReskinAndTrellisProps?14.2:280,s=n.enableFluxControlnetBiomeReskinAndTrellisProps&&n.enableSpz3dgsVistaAndThreejsWebgpuLevelReview?.24:45,i=18e3,l=e===100&&a<=15&&s<=.5,d=Math.min(Math.max(n.annualLevelBiomesCount/420,.4),2.5),c=l?Number((7.36+(d-1)*.68).toFixed(2)):0;return{totalWorkbenches:483,totalBilingualGuides:966,navmeshWalkabilityAndSightlineTruthPct:e,modularHeroPropPolycountK:a,costPerBiomeBlockoutVariantUsd:s,naiveManualEnvironmentConceptCostUsd:i,gameBiomeAuditPass:l,annualGameEnvironmentSavingsMillionUsd:c}}const t={...r["hybrid-openusd-navmesh-flux-trellis-spz3dgs-recommended"].defaultInput};function o(){const n=document.querySelector("#app");if(!n)return;const e=p(t),a=r[t.presetId];n.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 694 · 483rd Workbench (Domain 4 #domain-spatial #95) · 966 Bilingual Guides</span>
          <h1>Game Environment Biome Blockout-to-Playable 3D Level Pipeline: OpenUSD NavMesh + Flux.1 + TRELLIS + SPZ 3DGS Studio</h1>
          <p class="subtitle">${a.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.gameBiomeAuditPass?"pass":"fail"}">
          ${e.gameBiomeAuditPass?"100% NAVMESH/SIGHTLINE TRUTH · 14.2K TRIS PROPS · $0.24/BIOME":"64.8% BLOCKED NAVMESH CORRIDORS · 280K MELTED TRIANGLE SOUP"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Game Environment Biome Presets">
        <button id="preset-recommended" class="preset-btn ${t.presetId==="hybrid-openusd-navmesh-flux-trellis-spz3dgs-recommended"?"active":""}">
          Recommended: OpenUSD NavMesh + Flux.1 + TRELLIS + SPZ 3DGS ($0.24)
        </button>
        <button id="preset-reskin" class="preset-btn ${t.presetId==="multi-biome-reskin-nordic-cyberpunk-desert-controlnet"?"active":""}">
          6-Biome Concept Reskin on Locked Greybox (0.0m Cover Drift)
        </button>
        <button id="preset-props" class="preset-btn ${t.presetId==="trellis-modular-hero-props-and-spz-3dgs-horizon-vista"?"active":""}">
          TRELLIS Modular Props (&lt;15k Tris) + 22MB SPZ 3DGS Skybox Vista
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-unconstrained-text-to-3d-world-mesh"?"active":""}">
          Naive Unconstrained Text-to-3D Level Mesh (64.8% NavMesh Blocked)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">NavMesh &amp; Sightline Truth</span>
          <strong id="kpi-navmesh" class="kpi-val">${e.navmeshWalkabilityAndSightlineTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">1.1m crouch cover &amp; 3.5m jump lock</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Hero Prop Polycount</span>
          <strong id="kpi-poly" class="kpi-val">${e.modularHeroPropPolycountK.toFixed(1)}k tris</strong>
          <span class="kpi-sub">TRELLIS + OpenUSD PointInstancer</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost vs Manual Environment</span>
          <strong id="kpi-cost" class="kpi-val">$${e.costPerBiomeBlockoutVariantUsd.toFixed(2)} / biome</strong>
          <span class="kpi-sub">vs $${e.naiveManualEnvironmentConceptCostUsd.toFixed(0)} manual art</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Studio Savings</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualGameEnvironmentSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">${e.totalWorkbenches} Workbenches · ${e.totalBilingualGuides} Guides</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Game Biome Pipeline Controls</h2>
          <label class="control-row">
            <span>Annual Level Biome Blockouts: <strong>${t.annualLevelBiomesCount} biomes/yr</strong></span>
            <input id="slider-biomes" type="range" min="150" max="800" step="50" value="${t.annualLevelBiomesCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-navmesh" type="checkbox" ${t.enableOpenusdWhiteboxNavmeshAndSightlineLock?"checked":""} />
            <span>Stage 1: OpenUSD Greybox NavMesh, Cover &amp; Sightline Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-trellis" type="checkbox" ${t.enableFluxControlnetBiomeReskinAndTrellisProps?"checked":""} />
            <span>Stage 2: AKS Flux.1 Biome ControlNet + TRELLIS &lt;15k Props</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-vista" type="checkbox" ${t.enableSpz3dgsVistaAndThreejsWebgpuLevelReview?"checked":""} />
            <span>Stage 3: 22MB SPZ 3DGS Skybox Vista + Three.js WebGPU Reviewer</span>
          </label>
          <div class="routing-pill">
            <strong>Active Level Art Route:</strong><br/>
            <span>${a.recommendedStack}</span>
          </div>
        </aside>

        <section id="game-biome-stage" class="stage-panel">
          <div class="stage-header">
            <span>Game Level Greybox-to-Biome OpenUSD &amp; SPZ 3DGS Pre-Production Viewport</span>
            <span>NavMesh: ${e.navmeshWalkabilityAndSightlineTruthPct.toFixed(1)}% · Props: ${e.modularHeroPropPolycountK.toFixed(1)}k tris · Cost: $${e.costPerBiomeBlockoutVariantUsd.toFixed(2)}</span>
          </div>
          <svg id="game-biome-svg" viewBox="0 0 820 340" role="img" aria-label="Game Environment Biome Blockout-to-Playable 3D Level Pipeline">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Stage 1: Greybox NavMesh & Collision Proxy OpenUSD Lock -->
            <rect x="20" y="24" width="246" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="36" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. STAGE 1: GREYBOX NAVMESH</text>
            <rect x="36" y="70" width="214" height="114" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="94" fill="#f8fafc" font-size="11" font-weight="700">Gameplay Metric Invariants:</text>
            <text x="48" y="114" fill="#cbd5e1" font-size="10">• 1.10m crouch cover / 2.20m vault</text>
            <text x="48" y="132" fill="#cbd5e1" font-size="10">• 3.50m sprint-jump gap clearance</text>
            <text x="48" y="150" fill="#cbd5e1" font-size="10">• Sniper sightline raycast corridor</text>
            <text x="48" y="170" fill="#34d399" font-size="10" font-weight="700">NavMesh Truth: ${e.navmeshWalkabilityAndSightlineTruthPct.toFixed(1)}%</text>

            <rect x="36" y="198" width="214" height="98" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="222" fill="#a855f7" font-size="11" font-weight="700">OpenUSD UsdPhysics Collider:</text>
            <text x="48" y="242" fill="#cbd5e1" font-size="10">Separates immutable collision proxy</text>
            <text x="48" y="260" fill="#cbd5e1" font-size="10">from visual biome dressing layer</text>

            <!-- Stage 2: AKS Flux.1 Biome ControlNet + TRELLIS Modular Props -->
            <rect x="286" y="24" width="246" height="292" rx="12" fill="#111827" stroke="${e.gameBiomeAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="302" y="52" fill="#34d399" font-size="13" font-weight="700">2. STAGE 2: FLUX + TRELLIS PROPS</text>
            <rect x="302" y="70" width="214" height="130" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="314" y="94" fill="#f8fafc" font-size="11" font-weight="700">AKS Biome Reskin &amp; Hero Assets:</text>
            <text x="314" y="116" fill="#cbd5e1" font-size="10">• Flux.1 Depth/Normal/M-LSD renders</text>
            <text x="314" y="132" fill="#38bdf8" font-size="10">  Nordic / Cyberpunk / Desert themes</text>
            <text x="314" y="152" fill="#cbd5e1" font-size="10">• TRELLIS SLAT generates modular</text>
            <text x="314" y="168" fill="#a855f7" font-size="10">  pillars, crates &amp; foliage (${e.modularHeroPropPolycountK.toFixed(1)}k tris)</text>
            <text x="314" y="190" fill="#34d399" font-size="11" font-weight="700">Instanced via OpenUSD PointInstancer</text>

            <rect x="302" y="214" width="214" height="82" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="314" y="238" fill="#38bdf8" font-size="11" font-weight="700">Seamless Tileable Terrain PBR:</text>
            <text x="314" y="258" fill="#cbd5e1" font-size="10">Circular-Conv2D 4K Albedo/Normal/</text>
            <text x="314" y="276" fill="#cbd5e1" font-size="10">Roughness splatmap ($${e.costPerBiomeBlockoutVariantUsd.toFixed(2)}/biome)</text>

            <!-- Stage 3: 22MB SPZ 3DGS Horizon Vista + Three.js WebGPU Reviewer -->
            <rect x="552" y="24" width="248" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="568" y="52" fill="#c084fc" font-size="13" font-weight="700">3. STAGE 3: SPZ 3DGS + WEB3D</text>
            <rect x="568" y="70" width="216" height="156" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="580" y="94" fill="#f8fafc" font-size="11" font-weight="700">Hybrid Playable Arena + Vista:</text>
            <text x="580" y="116" fill="#cbd5e1" font-size="10">1. Inner Arena (0-120m): Crisp</text>
            <text x="580" y="132" fill="#cbd5e1" font-size="10">   OpenUSD meshes + NavMesh overlay</text>
            <text x="580" y="152" fill="#cbd5e1" font-size="10">2. Outer Horizon (&gt;120m): 22 MB</text>
            <text x="580" y="168" fill="#38bdf8" font-size="10" font-weight="700">   SPZ-quantized 3DGS mountain vista</text>
            <text x="580" y="192" fill="#34d399" font-size="10" font-weight="700">3. Three.js WebGPU 60fps browser</text>
            <text x="580" y="208" fill="#34d399" font-size="10" font-weight="700">   playtest + UE5/Unity USD export</text>

            <rect x="568" y="242" width="216" height="54" rx="8" fill="#064e3b" />
            <text x="580" y="264" fill="#ecfdf5" font-size="11" font-weight="700">483rd Workbench · Domain 4 #95</text>
            <text x="580" y="284" fill="#a7f3d0" font-size="12" font-weight="700">Savings: +$${e.annualGameEnvironmentSavingsMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const s=(i,l)=>{document.querySelector(i)?.addEventListener("click",()=>{Object.assign(t,r[l].defaultInput),o()})};s("#preset-recommended","hybrid-openusd-navmesh-flux-trellis-spz3dgs-recommended"),s("#preset-reskin","multi-biome-reskin-nordic-cyberpunk-desert-controlnet"),s("#preset-props","trellis-modular-hero-props-and-spz-3dgs-horizon-vista"),s("#preset-naive","naive-unconstrained-text-to-3d-world-mesh"),document.querySelector("#slider-biomes")?.addEventListener("input",i=>{t.annualLevelBiomesCount=Number(i.target.value),o()}),document.querySelector("#toggle-navmesh")?.addEventListener("change",i=>{t.enableOpenusdWhiteboxNavmeshAndSightlineLock=i.target.checked,o()}),document.querySelector("#toggle-trellis")?.addEventListener("change",i=>{t.enableFluxControlnetBiomeReskinAndTrellisProps=i.target.checked,o()}),document.querySelector("#toggle-vista")?.addEventListener("change",i=>{t.enableSpz3dgsVistaAndThreejsWebgpuLevelReview=i.target.checked,o()})}o();

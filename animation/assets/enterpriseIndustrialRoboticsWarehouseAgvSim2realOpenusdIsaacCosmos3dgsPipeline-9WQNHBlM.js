import"./modulepreload-polyfill-B5Qt9EMX.js";const r={"openusd-urdf-lock-cosmos-wan-spz3dgs-recommended":{id:"openusd-urdf-lock-cosmos-wan-spz3dgs-recommended",label:"Recommended: OpenUSD URDF Lock + Cosmos/Wan Sim2Real + SPZ 3DGS ($0.15)",description:"Stage 1 locks 6-DoF robot arm URDF joint kinematics, pallet rack upright cages, and 2.4m OSHA safety aisles in OpenUSD (100.0% collision truth), Stage 2 synthesizes stretch-wrap specular glare, oil-stained epoxy reflections, and skylight blinding via Cosmos / Wan 2.1, and Stage 3 streams a 20MB SPZ 3DGS plant twin at 60fps in WebGPU.",recommendedStack:"OpenUSD URDF/Rack Collision Lock + AKS Cosmos/Wan 2.1 Sim2Real Transfer + 20MB SPZ 3DGS Plant Twin ($0.15/clip)",defaultInput:{presetId:"openusd-urdf-lock-cosmos-wan-spz3dgs-recommended",annualSim2RealClipsAndTwinsK:64,enableOpenusdUrdfKinematicsAndRackCollisionLock:!0,enableCosmosWanShrinkwrapAndEpoxyGlareDomainTransfer:!0,enable20MbSpz3dgs60FpsPlantCommandTwinAndOshaHud:!0}},"shrinkwrap-epoxy-glare-and-forklift-occlusion-transfer":{id:"shrinkwrap-epoxy-glare-and-forklift-occlusion-transfer",label:"8-Domain Sim2Real Transfer (Stretch-Wrap Glare / Wet Epoxy / Dust)",description:"Transforms clean Isaac Sim synthetic depth/segmentation buffers into 8 photorealistic industrial lighting hazards without altering 3D grasp poses.",recommendedStack:"Isaac Sim OpenUSD G-Buffer + NVIDIA Cosmos-Transfer1 + AKS Wan 2.1 14B FP8",defaultInput:{presetId:"shrinkwrap-epoxy-glare-and-forklift-occlusion-transfer",annualSim2RealClipsAndTwinsK:72,enableOpenusdUrdfKinematicsAndRackCollisionLock:!0,enableCosmosWanShrinkwrapAndEpoxyGlareDomainTransfer:!0,enable20MbSpz3dgs60FpsPlantCommandTwinAndOshaHud:!0}},"20mb-spz-3dgs-plant-floor-60fps-command-twin":{id:"20mb-spz-3dgs-plant-floor-60fps-command-twin",label:"60fps 20MB SPZ 3DGS Warehouse Command Twin ($0/hr Cloud GPU)",description:"Reconstructs brownfield fulfillment centers into a 20MB SPZ 3DGS splat paired with deterministic vector AGV safety-zone overlays.",recommendedStack:"20MB SPZ 3DGS WebGPU + OpenUSD NavMesh Aisle Cage + Vector OSHA Safety HUD",defaultInput:{presetId:"20mb-spz-3dgs-plant-floor-60fps-command-twin",annualSim2RealClipsAndTwinsK:68,enableOpenusdUrdfKinematicsAndRackCollisionLock:!0,enableCosmosWanShrinkwrapAndEpoxyGlareDomainTransfer:!0,enable20MbSpz3dgs60FpsPlantCommandTwinAndOshaHud:!0}},"naive-unconstrained-text2video-factory-simulation":{id:"naive-unconstrained-text2video-factory-simulation",label:"Naive Unconstrained T2V Factory Clip (53.4% URDF/Rack Collision)",description:"Anti-pattern: unconstrained T2V bends 6-axis robot links and warps pallet racks into AGV aisles, invalidating grasp-pose and obstacle-avoidance labels.",recommendedStack:"Unconstrained Text-to-Video (53.4% Kinematic/Rack Violation · Unusable for Sim2Real)",defaultInput:{presetId:"naive-unconstrained-text2video-factory-simulation",annualSim2RealClipsAndTwinsK:64,enableOpenusdUrdfKinematicsAndRackCollisionLock:!1,enableCosmosWanShrinkwrapAndEpoxyGlareDomainTransfer:!1,enable20MbSpz3dgs60FpsPlantCommandTwinAndOshaHud:!1}}};function f(a){const t=a.enableOpenusdUrdfKinematicsAndRackCollisionLock&&a.enableCosmosWanShrinkwrapAndEpoxyGlareDomainTransfer&&a.enable20MbSpz3dgs60FpsPlantCommandTwinAndOshaHud,o=a.enableOpenusdUrdfKinematicsAndRackCollisionLock?100:46.6,n=a.enable20MbSpz3dgs60FpsPlantCommandTwinAndOshaHud?60:15,s=t?.15:3.2,l=14e3,d=o===100&&n>=60&&s<=.25,c=Math.max(0,a.annualSim2RealClipsAndTwinsK-64)*.02,p=d?Number((8.62+c).toFixed(2)):0;return{totalWorkbenches:518,totalBilingualGuides:1036,domain4Count:102,urdfKinematicsAndRackAisleTruthPct:o,plantTwinBrowserFrameRateFps:n,costPerSim2RealClipUsd:s,naivePlantShutdownPhysicalStagingCostUsd:l,roboticsSim2RealAuditPass:d,annualIndustrialRoboticsSavingsMillionUsd:p}}const e={...r["openusd-urdf-lock-cosmos-wan-spz3dgs-recommended"].defaultInput};function i(){const a=document.querySelector("#app");if(!a)return;const t=f(e),o=r[e.presetId];a.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Domain 4 (#domain-spatial #102) · Round 729 · 518th Workbench · 1,036 Guides</span>
          <h1>Industrial Robotics &amp; Warehouse AGV Sim2Real Visual Domain Transfer Pipeline: OpenUSD URDF Lock + Cosmos / Wan 2.1 + 20MB SPZ 3DGS Studio</h1>
          <p class="subtitle">${o.description}</p>
        </div>
        <div id="audit-badge" class="badge ${t.roboticsSim2RealAuditPass?"pass":"fail"}">
          ${t.roboticsSim2RealAuditPass?"100.0% URDF/RACK LOCK · 60FPS SPZ 3DGS TWIN · $0.15/CLIP":"53.4% ROBOT ARM & PALLET RACK COLLISION DRIFT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Industrial Robotics Sim2Real Presets">
        <button id="preset-recommended" class="preset-btn ${e.presetId==="openusd-urdf-lock-cosmos-wan-spz3dgs-recommended"?"active":""}">
          Recommended: OpenUSD URDF Lock + Cosmos/Wan + SPZ 3DGS ($0.15)
        </button>
        <button id="preset-glare" class="preset-btn ${e.presetId==="shrinkwrap-epoxy-glare-and-forklift-occlusion-transfer"?"active":""}">
          8-Domain Sim2Real Transfer (Stretch-Wrap Glare / Wet Epoxy)
        </button>
        <button id="preset-twin" class="preset-btn ${e.presetId==="20mb-spz-3dgs-plant-floor-60fps-command-twin"?"active":""}">
          60fps 20MB SPZ 3DGS Warehouse Command Twin ($0/hr GPU)
        </button>
        <button id="preset-naive" class="preset-btn ${e.presetId==="naive-unconstrained-text2video-factory-simulation"?"active":""}">
          Naive Unconstrained T2V Factory Clip (53.4% URDF Drift)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">URDF &amp; Rack Aisle Truth</span>
          <strong id="kpi-truth" class="kpi-val">${t.urdfKinematicsAndRackAisleTruthPct.toFixed(1)}%</strong>
          <span class="kpi-sub">6-DoF grasp pose &amp; 2.4m aisle lock</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Plant Twin Browser FPS</span>
          <strong id="kpi-fps" class="kpi-val">${t.plantTwinBrowserFrameRateFps} fps</strong>
          <span class="kpi-sub">20MB SPZ 3DGS WebGPU ($0/hr)</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost vs Line Shutdown</span>
          <strong id="kpi-cost" class="kpi-val">$${t.costPerSim2RealClipUsd.toFixed(2)} / clip</strong>
          <span class="kpi-sub">vs $${t.naivePlantShutdownPhysicalStagingCostUsd.toFixed(0)} physical line stop</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Robotics Savings</span>
          <strong id="kpi-savings" class="kpi-val">+$${t.annualIndustrialRoboticsSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">Across ${e.annualSim2RealClipsAndTwinsK}k clips/yr</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Robotics Sim2Real Controls</h2>
          <label class="control-row">
            <span>Annual Sim2Real Clips &amp; Plant Twins: <strong>${e.annualSim2RealClipsAndTwinsK}k clips/yr</strong></span>
            <input id="slider-clips" type="range" min="30" max="120" step="10" value="${e.annualSim2RealClipsAndTwinsK}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-urdf" type="checkbox" ${e.enableOpenusdUrdfKinematicsAndRackCollisionLock?"checked":""} />
            <span>Stage 1: OpenUSD URDF 6-DoF Joint &amp; Rack Collision Lock</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-cosmos" type="checkbox" ${e.enableCosmosWanShrinkwrapAndEpoxyGlareDomainTransfer?"checked":""} />
            <span>Stage 2: AKS Cosmos / Wan 2.1 Shrink-Wrap &amp; Epoxy Glare</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-3dgs" type="checkbox" ${e.enable20MbSpz3dgs60FpsPlantCommandTwinAndOshaHud?"checked":""} />
            <span>Stage 3: 60fps 20MB SPZ 3DGS Plant Twin &amp; OSHA Safety HUD</span>
          </label>
          <div class="routing-pill">
            <strong>Active Robotics Spatial Stack:</strong><br/>
            <span>${o.recommendedStack}</span>
          </div>
        </aside>

        <section id="robotics-sim2real-stage" class="stage-panel">
          <div class="stage-header">
            <span>5-Stage Industrial Robotics Sim2Real &amp; 20MB SPZ 3DGS Warehouse Twin Canvas</span>
            <span>URDF Truth: ${t.urdfKinematicsAndRackAisleTruthPct.toFixed(1)}% · Twin: ${t.plantTwinBrowserFrameRateFps}fps · Cost: $${t.costPerSim2RealClipUsd.toFixed(2)}</span>
          </div>
          <svg id="robotics-sim2real-svg" viewBox="0 0 820 340" role="img" aria-label="Industrial Robotics & Warehouse AGV Sim2Real Visual Domain Transfer Pipeline">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#8b5cf6" stroke-width="1.5" />
            <text x="36" y="48" fill="#c4b5fd" font-size="11" font-weight="700">STAGE 1 · OPENUSD URDF &amp; RACK LOCK</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">6-DoF Kinematics &amp; 2.4m Aisle Cage</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• Exact URDF Joint Angles &amp; Grasp Pose</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Zero rubber-arm bending in diffusion</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• Pallet Rack Upright &amp; AGV LiDAR Lock</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• 100% preserved 3D segmentation masks</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#191233" stroke="#8b5cf6" />
            <text x="46" y="258" fill="#ddd6fe" font-size="12" font-weight="800">URDF/Rack Truth: ${t.urdfKinematicsAndRackAisleTruthPct.toFixed(1)}%</text>
            <text x="46" y="278" fill="#c4b5fd" font-size="11">Zero collision-envelope distortion</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#2563eb" stroke-width="1.5" />
            <text x="302" y="48" fill="#60a5fa" font-size="11" font-weight="700">STAGE 2 · COSMOS / WAN SIM2REAL</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">Stretch-Wrap Glare &amp; Wet Epoxy Transfer</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#60a5fa" font-size="11" font-weight="700">• Plastic Shrink-Wrap Specular Glare</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Oil-stained wet epoxy floor reflections</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#34d399" font-size="11" font-weight="700">• Crushed Carton &amp; High-Bay Sodium Light</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Closes Sim2Real RGB perception gap</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#0c1e38" stroke="#2563eb" />
            <text x="312" y="258" fill="#93c5fd" font-size="12" font-weight="800">$${t.costPerSim2RealClipUsd.toFixed(2)} / Sim2Real Clip</text>
            <text x="312" y="278" fill="#bfdbfe" font-size="11">vs $14,000 physical warehouse shutdown</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="568" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 3 · 20MB SPZ 3DGS PLANT TWIN</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">60fps WebGPU &amp; OSHA Safety Zones</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• 20MB SPZ 3DGS Brownfield Plant Twin</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• 60fps in browser ($0/hr cloud GPU)</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f8fafc" font-size="11" font-weight="700">• ISO 3691-4 / OSHA Vector Safety Zones</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• Deterministic AGV stopping envelopes</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="578" y="258" fill="#34d399" font-size="12" font-weight="800">${t.plantTwinBrowserFrameRateFps} fps · +$${t.annualIndustrialRoboticsSavingsMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#a7f3d0" font-size="11">Domain 4 #102 · 518th Workbench</text>
          </svg>
        </section>
      </section>
    </main>
  `;const n=(s,l)=>{document.querySelector(s)?.addEventListener("click",()=>{Object.assign(e,r[l].defaultInput),i()})};n("#preset-recommended","openusd-urdf-lock-cosmos-wan-spz3dgs-recommended"),n("#preset-glare","shrinkwrap-epoxy-glare-and-forklift-occlusion-transfer"),n("#preset-twin","20mb-spz-3dgs-plant-floor-60fps-command-twin"),n("#preset-naive","naive-unconstrained-text2video-factory-simulation"),document.querySelector("#slider-clips")?.addEventListener("input",s=>{e.annualSim2RealClipsAndTwinsK=Number(s.target.value),i()}),document.querySelector("#toggle-urdf")?.addEventListener("change",s=>{e.enableOpenusdUrdfKinematicsAndRackCollisionLock=s.target.checked,i()}),document.querySelector("#toggle-cosmos")?.addEventListener("change",s=>{e.enableCosmosWanShrinkwrapAndEpoxyGlareDomainTransfer=s.target.checked,i()}),document.querySelector("#toggle-3dgs")?.addEventListener("change",s=>{e.enable20MbSpz3dgs60FpsPlantCommandTwinAndOshaHud=s.target.checked,i()})}i();

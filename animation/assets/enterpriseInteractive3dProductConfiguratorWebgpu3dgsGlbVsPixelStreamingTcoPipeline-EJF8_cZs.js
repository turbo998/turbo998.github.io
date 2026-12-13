import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"threejs-webgpu-draco-glb-spz-3dgs-remotion-recommended":{id:"threejs-webgpu-draco-glb-spz-3dgs-remotion-recommended",label:"Recommended: Client Three.js WebGPU (4.2MB GLB + 8MB 3DGS) + Remotion Share ($0.18/1k)",description:'Stage 1 compresses CAD into a 4.2MB Draco/KTX2 PBR `.glb` + 8MB SPZ 3DGS environment backdrop; Stage 2 runs 60fps interactive customization on the shopper browser via Three.js WebGPU at $0.00 cloud GPU streaming cost (100k+ concurrent scale via CDN); Stage 3 compiles a personalized 15s "My Custom Build" social video in z:8 Remotion on checkout (-94.2% TCO).',recommendedStack:"Stage 1 4.2MB Draco GLB + 8MB SPZ 3DGS + Stage 2 Client Three.js WebGPU ($0 Cloud GPU) + Stage 3 z:8 Remotion Custom Video (-94.2% TCO)",defaultInput:{presetId:"threejs-webgpu-draco-glb-spz-3dgs-remotion-recommended",concurrentLaunchShoppersThousands:50,enableBlenderMcpDracoKtx24MbGlbAndSpz3dgs:!0,enableClientSideThreeJsWebGpuZeroCloudGpuCost:!0,enableOnDemandRemotionCustomBuildShareVideo:!0}},"stage1-blender-mcp-draco-ktx2-4mb-glb-and-8mb-spz-3dgs":{id:"stage1-blender-mcp-draco-ktx2-4mb-glb-and-8mb-spz-3dgs",label:"Stage 1: Blender 4.5 MCP Draco/KTX2 4.2MB GLB & 8MB SPZ 3DGS Backdrop",description:"Compresses 180MB engineering assemblies into a 4.2MB KTX2/Meshopt PBR `.glb` for clickable parts paired with an 8MB SPZ 3DGS photoreal showroom backdrop.",recommendedStack:"Blender 4.5 MCP Quad-Retopo + KTX2 UASTC + 4.2MB GLB + 8MB SPZ 3DGS",defaultInput:{presetId:"stage1-blender-mcp-draco-ktx2-4mb-glb-and-8mb-spz-3dgs",concurrentLaunchShoppersThousands:50,enableBlenderMcpDracoKtx24MbGlbAndSpz3dgs:!0,enableClientSideThreeJsWebGpuZeroCloudGpuCost:!0,enableOnDemandRemotionCustomBuildShareVideo:!0}},"stage2-client-webgpu-0usd-and-remotion-custom-build-video":{id:"stage2-client-webgpu-0usd-and-remotion-custom-build-video",label:"Stage 2 & 3: Client WebGPU ($0/Hr Cloud GPU) + Remotion Social Share Clip",description:"Serves 50,000+ concurrent launch-day shoppers from static CDN edge caches at 60fps and triggers cloud GPU rendering only when a user exports a custom social reveal MP4.",recommendedStack:"Client Three.js WebGPU (60fps · $0/Hr Cloud GPU) + z:8 Remotion Custom Reveal (+37.5% CVR)",defaultInput:{presetId:"stage2-client-webgpu-0usd-and-remotion-custom-build-video",concurrentLaunchShoppersThousands:50,enableBlenderMcpDracoKtx24MbGlbAndSpz3dgs:!0,enableClientSideThreeJsWebGpuZeroCloudGpuCost:!0,enableOnDemandRemotionCustomBuildShareVideo:!0}},"naive-cloud-unreal-pixel-streaming-120usd-hr-and-503-queue":{id:"naive-cloud-unreal-pixel-streaming-120usd-hr-and-503-queue",label:"Naive Cloud Unreal Pixel Streaming ($142/1k Sessions & Launch-Day 503 Queue)",description:'Anti-pattern: dedicating 1 cloud GPU per browsing visitor for Unreal Pixel Streaming costs $142 per 1,000 sessions and collapses into "Queue Full" 503 errors during product launches.',recommendedStack:"1-GPU-per-User Cloud Pixel Streaming ($142.00/1k Sessions · 18fps WebRTC Lag)",defaultInput:{presetId:"naive-cloud-unreal-pixel-streaming-120usd-hr-and-503-queue",concurrentLaunchShoppersThousands:50,enableBlenderMcpDracoKtx24MbGlbAndSpz3dgs:!1,enableClientSideThreeJsWebGpuZeroCloudGpuCost:!1,enableOnDemandRemotionCustomBuildShareVideo:!1}}};function c(o){const t=o.enableBlenderMcpDracoKtx24MbGlbAndSpz3dgs&&o.enableClientSideThreeJsWebGpuZeroCloudGpuCost?94.2:0,i=o.enableBlenderMcpDracoKtx24MbGlbAndSpz3dgs&&o.enableClientSideThreeJsWebGpuZeroCloudGpuCost?60:18,n=o.enableBlenderMcpDracoKtx24MbGlbAndSpz3dgs&&o.enableClientSideThreeJsWebGpuZeroCloudGpuCost?.18:142,s=142,a=t>=92&&i>=60&&n<=.25,d=a?Number((17.4*(o.concurrentLaunchShoppersThousands/50)).toFixed(2)):0;return{cloudGpuStreamingCostReductionPct:t,clientInteractiveFrameRateFps:i,costPer1000ConfiguratorSessionsUsd:n,naivePixelStreamingPer1000SessionsUsd:s,configurator598AuditPass:a,annualEnterpriseConfiguratorSavingsMillionUsd:d}}const e={...l["threejs-webgpu-draco-glb-spz-3dgs-remotion-recommended"].defaultInput};function r(){const o=document.querySelector("#app");if(!o)return;const t=c(e),i=l[e.presetId];o.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">Round 809 · 598th Workbench · Domain 4 (#domain-spatial #118)</span>
          <h1>Enterprise 3D Product Configurator &amp; Social Share Video Pipeline: Three.js WebGPU + 3DGS/GLB vs Unreal Pixel Streaming TCO Studio</h1>
          <p class="subtitle">${i.description}</p>
        </div>
        <div id="audit-badge" class="badge ${t.configurator598AuditPass?"pass":"fail"}">
          ${t.configurator598AuditPass?"60FPS CLIENT WEBGPU · -94.2% CLOUD GPU TCO · $0.18/1K SESSIONS":"$142/1K CLOUD PIXEL STREAMING & LAUNCH-DAY 503 QUEUE HALT"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Enterprise 3D Product Configurator Architecture Presets">
        <button id="preset-recommended" class="preset-btn ${e.presetId==="threejs-webgpu-draco-glb-spz-3dgs-remotion-recommended"?"active":""}">
          Recommended: Client Three.js WebGPU (4.2MB GLB + 3DGS) + Remotion ($0.18/1k)
        </button>
        <button id="preset-stage1" class="preset-btn ${e.presetId==="stage1-blender-mcp-draco-ktx2-4mb-glb-and-8mb-spz-3dgs"?"active":""}">
          Stage 1: Blender 4.5 MCP Draco/KTX2 4.2MB GLB &amp; 8MB SPZ 3DGS Backdrop
        </button>
        <button id="preset-stage2" class="preset-btn ${e.presetId==="stage2-client-webgpu-0usd-and-remotion-custom-build-video"?"active":""}">
          Stage 2 &amp; 3: Client WebGPU ($0 Cloud GPU) + Remotion Custom Share Video
        </button>
        <button id="preset-naive" class="preset-btn ${e.presetId==="naive-cloud-unreal-pixel-streaming-120usd-hr-and-503-queue"?"active":""}">
          Naive Cloud Unreal Pixel Streaming ($142/1k Sessions &amp; 503 Queue Stall)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Cloud GPU TCO Reduction</span>
          <strong id="kpi-tcocut" class="kpi-val">-${t.cloudGpuStreamingCostReductionPct.toFixed(1)}%</strong>
          <span class="kpi-sub">CDN static delivery vs 1-GPU-per-visitor</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Interactive Configurator FPS</span>
          <strong id="kpi-fps" class="kpi-val">${t.clientInteractiveFrameRateFps} fps</strong>
          <span class="kpi-sub">Zero WebRTC input lag on desktop &amp; mobile</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Cost per 1,000 Sessions</span>
          <strong id="kpi-cost" class="kpi-val">$${t.costPer1000ConfiguratorSessionsUsd.toFixed(2)}</strong>
          <span class="kpi-sub">vs $${t.naivePixelStreamingPer1000SessionsUsd.toFixed(2)} Unreal Pixel Streaming</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Configurator ROI</span>
          <strong id="kpi-savings" class="kpi-val">+$${t.annualEnterpriseConfiguratorSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">${e.concurrentLaunchShoppersThousands}k concurrent launch-day shoppers</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>3D Configurator TCO Controls</h2>
          <label class="control-row">
            <span>Concurrent Launch Shoppers (k): <strong>${e.concurrentLaunchShoppersThousands}k</strong></span>
            <input id="slider-shoppers" type="range" min="25" max="100" step="25" value="${e.concurrentLaunchShoppersThousands}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-glb" type="checkbox" ${e.enableBlenderMcpDracoKtx24MbGlbAndSpz3dgs?"checked":""} />
            <span>Stage 1: Blender MCP 4.2MB Draco/KTX2 GLB + 8MB SPZ 3DGS</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-webgpu" type="checkbox" ${e.enableClientSideThreeJsWebGpuZeroCloudGpuCost?"checked":""} />
            <span>Stage 2: Client Three.js WebGPU Rendering ($0.00/Hr Cloud GPU)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-remotion" type="checkbox" ${e.enableOnDemandRemotionCustomBuildShareVideo?"checked":""} />
            <span>Stage 3: z:8 Remotion On-Demand "My Custom Build" Share MP4</span>
          </label>
          <div class="routing-pill">
            <strong>Active 3D Configurator Stack:</strong><br/>
            <span>${i.recommendedStack}</span>
          </div>
        </aside>

        <section id="configurator-598-stage" class="stage-panel">
          <div class="stage-header">
            <span>598th Workbench: Enterprise 3D Product Configurator WebGPU vs Pixel Streaming TCO</span>
            <span>TCO Cut: -${t.cloudGpuStreamingCostReductionPct.toFixed(1)}% · FPS: ${t.clientInteractiveFrameRateFps}fps · Cost: $${t.costPer1000ConfiguratorSessionsUsd.toFixed(2)}/1k Sessions</span>
          </div>
          <svg id="configurator-598-svg" viewBox="0 0 820 340" role="img" aria-label="Enterprise 3D Product Configurator Three.js WebGPU and 3DGS vs Unreal Pixel Streaming TCO Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <rect x="20" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#10b981" stroke-width="1.5" />
            <text x="36" y="48" fill="#34d399" font-size="11" font-weight="700">STAGE 1 · HYBRID GLB + 3DGS ASSET</text>
            <text x="36" y="70" fill="#f8fafc" font-size="13" font-weight="700">4.2MB PBR Mesh + 8MB 3DGS Stage</text>
            <rect x="36" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="108" fill="#34d399" font-size="11" font-weight="700">• 4.2MB Draco/KTX2 Hero Product</text>
            <text x="46" y="128" fill="#94a3b8" font-size="11">• Clickable doors, rims, straps &amp; colors</text>
            <rect x="36" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="46" y="182" fill="#60a5fa" font-size="11" font-weight="700">• 8MB SPZ 3DGS Environment Twin</text>
            <text x="46" y="202" fill="#94a3b8" font-size="11">• Photoreal showroom &amp; HDRI reflections</text>
            <rect x="36" y="236" width="216" height="64" rx="8" fill="#071f18" stroke="#10b981" />
            <text x="46" y="258" fill="#34d399" font-size="12" font-weight="800">1.4s Mobile First-Frame Load</text>
            <text x="46" y="278" fill="#a7f3d0" font-size="11">15x smaller than raw 180MB CAD mesh</text>

            <rect x="286" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#06b6d4" stroke-width="1.5" />
            <text x="302" y="48" fill="#22d3ee" font-size="11" font-weight="700">STAGE 2 · CLIENT THREE.JS WEBGPU</text>
            <text x="302" y="70" fill="#f8fafc" font-size="13" font-weight="700">Infinite CDN Scale @ $0 Cloud GPU</text>
            <rect x="302" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="108" fill="#22d3ee" font-size="11" font-weight="700">• Runs on Shopper GPU / Apple M-Series</text>
            <text x="312" y="128" fill="#94a3b8" font-size="11">• Zero cloud GPU per-minute billing</text>
            <rect x="302" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="312" y="182" fill="#c4b5fd" font-size="11" font-weight="700">• ${e.concurrentLaunchShoppersThousands},000 Concurrent Shoppers</text>
            <text x="312" y="202" fill="#94a3b8" font-size="11">• Zero launch-day HTTP 503 waiting rooms</text>
            <rect x="302" y="236" width="216" height="64" rx="8" fill="#082836" stroke="#06b6d4" />
            <text x="312" y="258" fill="#67e8f9" font-size="12" font-weight="800">$${t.costPer1000ConfiguratorSessionsUsd.toFixed(2)} vs $142.00/1k Sessions</text>
            <text x="312" y="278" fill="#a5f3fc" font-size="11">-${t.cloudGpuStreamingCostReductionPct.toFixed(1)}% cloud GPU TCO reduction</text>

            <rect x="552" y="22" width="248" height="296" rx="12" fill="#111c33" stroke="#f59e0b" stroke-width="1.5" />
            <text x="568" y="48" fill="#fbbf24" font-size="11" font-weight="700">STAGE 3 · Z:8 REMOTION SHARE VIDEO</text>
            <text x="568" y="70" fill="#f8fafc" font-size="13" font-weight="700">"My Custom Build" Viral MP4</text>
            <rect x="568" y="86" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="108" fill="#34d399" font-size="11" font-weight="700">• On-Demand 15s Custom Reveal Reel</text>
            <text x="578" y="128" fill="#94a3b8" font-size="11">• Triggered only by high-intent sharers</text>
            <rect x="568" y="160" width="216" height="62" rx="8" fill="#0b1324" stroke="#1e293b" />
            <text x="578" y="182" fill="#f472b6" font-size="11" font-weight="700">• Personalized Spec Summary Card</text>
            <text x="578" y="202" fill="#94a3b8" font-size="11">• Lifts custom-order conversion +37.5%</text>
            <rect x="568" y="236" width="216" height="64" rx="8" fill="#2e1d09" stroke="#f59e0b" />
            <text x="578" y="258" fill="#fde68a" font-size="12" font-weight="800">${t.clientInteractiveFrameRateFps}fps · +$${t.annualEnterpriseConfiguratorSavingsMillionUsd.toFixed(2)}M/yr</text>
            <text x="578" y="278" fill="#fcd34d" font-size="11">USDZ / GLB native AR QuickLook ready</text>
          </svg>
        </section>
      </section>
    </main>
  `;const n=(s,a)=>{document.querySelector(s)?.addEventListener("click",()=>{Object.assign(e,l[a].defaultInput),r()})};n("#preset-recommended","threejs-webgpu-draco-glb-spz-3dgs-remotion-recommended"),n("#preset-stage1","stage1-blender-mcp-draco-ktx2-4mb-glb-and-8mb-spz-3dgs"),n("#preset-stage2","stage2-client-webgpu-0usd-and-remotion-custom-build-video"),n("#preset-naive","naive-cloud-unreal-pixel-streaming-120usd-hr-and-503-queue"),document.querySelector("#slider-shoppers")?.addEventListener("input",s=>{e.concurrentLaunchShoppersThousands=Number(s.target.value),r()}),document.querySelector("#toggle-glb")?.addEventListener("change",s=>{e.enableBlenderMcpDracoKtx24MbGlbAndSpz3dgs=s.target.checked,r()}),document.querySelector("#toggle-webgpu")?.addEventListener("change",s=>{e.enableClientSideThreeJsWebGpuZeroCloudGpuCost=s.target.checked,r()}),document.querySelector("#toggle-remotion")?.addEventListener("change",s=>{e.enableOnDemandRemotionCustomBuildShareVideo=s.target.checked,r()})}r();

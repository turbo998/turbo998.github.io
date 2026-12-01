import"./modulepreload-polyfill-B5Qt9EMX.js";const l={"tiered-r3f-draco-hero-plus-wan21-turntable-long-tail":{id:"tiered-r3f-draco-hero-plus-wan21-turntable-long-tail",label:"Tiered Stack: Top 5% R3F/Draco Configurator + 95% Wan 2.1 GOP=1 Turntable (Recommended)",tag:"2.4 MB Payload · 480ms FCP · 60fps Mobile · $4.80/SKU Blended · +$6.35M/Yr",description:"Routes flagship configurable SKUs (top 5%) to Three.js / React Three Fiber with Draco + KTX2 (2.8 MB) for live material/part swapping, and routes the remaining 95% catalog SKUs to AKS Wan 2.1 + SV3D 360° GOP=1 Canvas2D turntables ($0.04/SKU).",recommendedStack:"Top 5% Three.js/R3F Draco+KTX2 Configurator + 95% AKS Wan 2.1 GOP=1 Canvas2D Turntable + Rive Hotspot HUD",defaultInput:{presetId:"tiered-r3f-draco-hero-plus-wan21-turntable-long-tail",catalogSkuCount:5e3,requireRealtimeMaterialSwapping:!0,enableDracoKtx2AndGop1Compression:!0,routeLongTailToWan21Turntable:!0}},"r3f-ktx2-draco-realtime-pbr-configurator":{id:"r3f-ktx2-draco-realtime-pbr-configurator",label:"Three.js / R3F + KTX2 + Draco Real-Time 3D Configurator (Flagship SKUs)",tag:"2.8 MB glTF · 520ms FCP · 60fps · Live PBR Material & Exploded View",description:"Full 6-DoF orbit, live PBR trim/color switching, and exploded-part CAD inspection powered by React Three Fiber, BasisU KTX2 textures, and Rive vector HUD overlays.",recommendedStack:"React Three Fiber (Three.js r171) + Draco Mesh + KTX2 UASTC + Rive 48KB Vector Callouts",defaultInput:{presetId:"r3f-ktx2-draco-realtime-pbr-configurator",catalogSkuCount:1500,requireRealtimeMaterialSwapping:!0,enableDracoKtx2AndGop1Compression:!0,routeLongTailToWan21Turntable:!1}},"wan21-sv3d-gop1-canvas2d-turntable-catalog":{id:"wan21-sv3d-gop1-canvas2d-turntable-catalog",label:"AKS Wan 2.1 + SV3D 360° Video Turntable + Canvas2D Scrubbing (Mass Catalog)",tag:"1.8 MB AV1 GOP=1 · 310ms FCP · 60fps · $0.04/SKU Zero-3D-Modeling",description:"Synthesizes photoreal 360° orbital product turntables from a single studio photo via AKS Wan 2.1 + SV3D and serves them in a zero-WebGL Canvas2D drag-scrubber.",recommendedStack:"Single SKU Photo -> AKS SV3D + Wan 2.1 72-Frame Orbit -> 1.8 MB AV1 GOP=1 Canvas2D Scrubber",defaultInput:{presetId:"wan21-sv3d-gop1-canvas2d-turntable-catalog",catalogSkuCount:1e4,requireRealtimeMaterialSwapping:!1,enableDracoKtx2AndGop1Compression:!0,routeLongTailToWan21Turntable:!0}},"naive-uncompressed-145mb-3dgs-ply-mobile-crash":{id:"naive-uncompressed-145mb-3dgs-ply-mobile-crash",label:"Naive Raw 145 MB 3DGS .PLY / Uncompressed glTF on Mobile Web",tag:"145.0 MB Bundle · 11,400ms FCP · 18fps Mobile Crash · $1,200/SKU",description:"Anti-pattern: loading raw uncompressed 3D Gaussian Splatting .ply files or CAD meshes on mobile web causes 11.4s loading stalls, WebGL OOM crashes, and $1,200/SKU manual modeling costs.",recommendedStack:"Uncompressed 145 MB .PLY / Raw CAD glTF + Manual 3D Artist Pipeline (Anti-Pattern)",defaultInput:{presetId:"naive-uncompressed-145mb-3dgs-ply-mobile-crash",catalogSkuCount:5e3,requireRealtimeMaterialSwapping:!0,enableDracoKtx2AndGop1Compression:!1,routeLongTailToWan21Turntable:!1}}};function b(a){const i=a.enableDracoKtx2AndGop1Compression?a.presetId==="wan21-sv3d-gop1-canvas2d-turntable-catalog"?1.8:a.routeLongTailToWan21Turntable?2.4:2.8:145,s=a.enableDracoKtx2AndGop1Compression?a.presetId==="wan21-sv3d-gop1-canvas2d-turntable-catalog"?310:a.routeLongTailToWan21Turntable?480:520:11400,o=a.enableDracoKtx2AndGop1Compression?60:18,n=1200,c=a.enableDracoKtx2AndGop1Compression?a.requireRealtimeMaterialSwapping?a.routeLongTailToWan21Turntable?4.8:95:.04:n,d=i<=5&&s<=800&&o>=60&&c<=100,p=Math.min(Math.max(a.catalogSkuCount/5e3,.3),2.5),u=d?Number((6.35+(p-1)*.55).toFixed(2)):0;return{payloadSizeMb:i,naivePayloadSizeMb:145,mobileFcpMs:s,mobileSustainedFps:o,productionCostPerSkuUsd:c,naiveManual3dCostPerSkuUsd:n,showroomAuditPass:d,annualShowroomSavingsMillionUsd:u}}const t={...l["tiered-r3f-draco-hero-plus-wan21-turntable-long-tail"].defaultInput};function r(){const a=document.querySelector("#app");if(!a)return;const e=b(t),i=l[t.presetId];a.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">438th Workbench · Domain 4 (#domain-spatial #86) · Bilingual Guides #875/#876</span>
          <h1>Enterprise Interactive 3D Product Showroom Selector: Three.js / R3F vs 3DGS vs AI Video Turntable</h1>
          <p class="subtitle">${i.description}</p>
        </div>
        <div id="audit-badge" class="badge ${e.showroomAuditPass?"pass":"fail"}">
          ${e.showroomAuditPass?"2.4 MB BUNDLE · 480ms FCP · 60FPS MOBILE · $4.80/SKU":"145 MB RAW PLY · 11.4s FCP · 18FPS MOBILE CRASH"}
        </div>
      </header>

      <section class="preset-bar" aria-label="3D Product Showroom Stack Presets">
        <button id="preset-tiered" class="preset-btn ${t.presetId==="tiered-r3f-draco-hero-plus-wan21-turntable-long-tail"?"active":""}">
          Tiered R3F Configurator (Top 5%) + Wan 2.1 Turntable (95%)
        </button>
        <button id="preset-r3f" class="preset-btn ${t.presetId==="r3f-ktx2-draco-realtime-pbr-configurator"?"active":""}">
          Three.js / R3F + Draco/KTX2 Real-Time Configurator (2.8 MB)
        </button>
        <button id="preset-turntable" class="preset-btn ${t.presetId==="wan21-sv3d-gop1-canvas2d-turntable-catalog"?"active":""}">
          AKS Wan 2.1 + SV3D GOP=1 Canvas2D Turntable ($0.04/SKU)
        </button>
        <button id="preset-naive" class="preset-btn ${t.presetId==="naive-uncompressed-145mb-3dgs-ply-mobile-crash"?"active":""}">
          Naive Raw 145 MB 3DGS .PLY (11.4s FCP Mobile Crash)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">Initial Web Bundle Size</span>
          <strong id="kpi-bundle" class="kpi-val">${e.payloadSizeMb.toFixed(1)} MB</strong>
          <span class="kpi-sub">vs ${e.naivePayloadSizeMb.toFixed(1)} MB raw 3DGS/CAD (-98.3%)</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Mobile First Contentful Paint</span>
          <strong id="kpi-fcp" class="kpi-val">${e.mobileFcpMs} ms</strong>
          <span class="kpi-sub">Sustained ${e.mobileSustainedFps} fps on iOS/Android</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Blended Production Cost / SKU</span>
          <strong id="kpi-cost" class="kpi-val">$${e.productionCostPerSkuUsd.toFixed(2)}</strong>
          <span class="kpi-sub">vs $${e.naiveManual3dCostPerSkuUsd.toFixed(0)} manual 3D modeling</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual 3D Catalog Savings</span>
          <strong id="kpi-savings" class="kpi-val">+$${e.annualShowroomSavingsMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">${t.catalogSkuCount.toLocaleString()} catalog SKUs</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>3D Showroom &amp; Turntable Router Controls</h2>
          <label class="control-row">
            <span>Catalog SKU Volume: <strong>${t.catalogSkuCount.toLocaleString()} SKUs</strong></span>
            <input id="slider-skus" type="range" min="500" max="15000" step="500" value="${t.catalogSkuCount}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-material" type="checkbox" ${t.requireRealtimeMaterialSwapping?"checked":""} />
            <span>Require Live PBR Material &amp; Part Swapping (Hero SKUs)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-compress" type="checkbox" ${t.enableDracoKtx2AndGop1Compression?"checked":""} />
            <span>Enable Draco/KTX2 Mesh + AV1 GOP=1 Compression (2.4 MB)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-turntable" type="checkbox" ${t.routeLongTailToWan21Turntable?"checked":""} />
            <span>Route 95% Long-Tail SKUs to AKS Wan 2.1 + SV3D Turntable ($0.04/SKU)</span>
          </label>
          <div class="routing-pill">
            <strong>Active Spatial Visualization Stack:</strong><br/>
            <span>${i.recommendedStack}</span>
          </div>
        </aside>

        <section id="showroom-stage" class="stage-panel">
          <div class="stage-header">
            <span>Three.js / R3F Configurator vs Compressed 3DGS vs AI Video Turntable Selection Matrix</span>
            <span>Payload: ${e.payloadSizeMb.toFixed(1)} MB · FCP: ${e.mobileFcpMs} ms · ${e.mobileSustainedFps} fps</span>
          </div>
          <svg id="showroom-svg" viewBox="0 0 820 340" role="img" aria-label="Enterprise 3D Product Showroom vs AI Video Turntable Architecture">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Left: Hero 5% SKUs -> Three.js / R3F Configurator -->
            <rect x="22" y="24" width="246" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="38" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. HERO 5% SKUS: THREE.JS / R3F</text>
            <circle cx="145" cy="135" r="54" fill="#0f172a" stroke="#38bdf8" stroke-width="2" stroke-dasharray="6 4" />
            <polygon points="145,92 184,116 184,158 145,180 106,158 106,116" fill="#1e293b" stroke="#38bdf8" stroke-width="2" />
            <text x="112" y="140" fill="#f8fafc" font-size="11" font-weight="700">2.8 MB glTF</text>
            <text x="38" y="214" fill="#e2e8f0" font-size="12" font-weight="700">When to Pick R3F + Draco/KTX2:</text>
            <text x="38" y="236" fill="#cbd5e1" font-size="11">• Live color / leather / trim swap</text>
            <text x="38" y="256" fill="#cbd5e1" font-size="11">• Interactive exploded CAD parts</text>
            <text x="38" y="276" fill="#cbd5e1" font-size="11">• 6-DoF free camera + Rive HUD</text>
            <text x="38" y="298" fill="#34d399" font-size="11" font-weight="700">520ms FCP · 60fps Mobile WebGL2</text>

            <!-- Center: Long-Tail 95% SKUs -> AKS Wan 2.1 + SV3D GOP=1 Turntable -->
            <rect x="288" y="24" width="246" height="292" rx="12" fill="#111827" stroke="${e.showroomAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="304" y="52" fill="#34d399" font-size="13" font-weight="700">2. 95% CATALOG: AI TURNTABLE</text>
            <ellipse cx="411" cy="138" rx="74" ry="38" fill="#0f172a" stroke="#10b981" stroke-width="2" />
            <rect x="386" y="96" width="50" height="64" rx="8" fill="#065f46" stroke="#34d399" stroke-width="2" />
            <text x="364" y="188" fill="#a7f3d0" font-size="11" font-weight="700">72-Frame 360° GOP=1</text>
            <text x="304" y="214" fill="#e2e8f0" font-size="12" font-weight="700">When to Pick Wan 2.1 + Canvas2D:</text>
            <text x="304" y="236" fill="#cbd5e1" font-size="11">• Single studio photo -> 360° orbit</text>
            <text x="304" y="256" fill="#cbd5e1" font-size="11">• Complex jewelry / glass / fur</text>
            <text x="304" y="276" fill="#cbd5e1" font-size="11">• Zero WebGL GPU battery drain</text>
            <text x="304" y="298" fill="#34d399" font-size="11" font-weight="700">1.8 MB · 310ms FCP · $0.04/SKU</text>

            <!-- Right: Stack Comparison & FinOps Outcome -->
            <rect x="554" y="24" width="244" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="570" y="52" fill="#c084fc" font-size="13" font-weight="700">3. PERFORMANCE &amp; TCO MATRIX</text>
            <text x="570" y="84" fill="#f8fafc" font-size="13" font-weight="700">Bundle: ${e.payloadSizeMb.toFixed(1)} MB (vs 145 MB)</text>
            <text x="570" y="108" fill="#cbd5e1" font-size="12">Mobile FCP: ${e.mobileFcpMs} ms (vs 11.4s)</text>
            <text x="570" y="132" fill="#cbd5e1" font-size="12">Blended Cost: $${e.productionCostPerSkuUsd.toFixed(2)} / SKU</text>
            <rect x="570" y="152" width="212" height="78" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="582" y="174" fill="#38bdf8" font-size="11" font-weight="700">Web 3D Guardrails:</text>
            <text x="582" y="194" fill="#cbd5e1" font-size="10">• Never ship raw &gt;20MB .PLY to mobile</text>
            <text x="582" y="212" fill="#cbd5e1" font-size="10">• Use Rive/SVG for 2D callout badges</text>
            <rect x="570" y="246" width="212" height="48" rx="8" fill="#064e3b" />
            <text x="584" y="275" fill="#ecfdf5" font-size="13" font-weight="700">Catalog Savings: +$${e.annualShowroomSavingsMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const s=(o,n)=>{document.querySelector(o)?.addEventListener("click",()=>{Object.assign(t,l[n].defaultInput),r()})};s("#preset-tiered","tiered-r3f-draco-hero-plus-wan21-turntable-long-tail"),s("#preset-r3f","r3f-ktx2-draco-realtime-pbr-configurator"),s("#preset-turntable","wan21-sv3d-gop1-canvas2d-turntable-catalog"),s("#preset-naive","naive-uncompressed-145mb-3dgs-ply-mobile-crash"),document.querySelector("#slider-skus")?.addEventListener("input",o=>{t.catalogSkuCount=Number(o.target.value),r()}),document.querySelector("#toggle-material")?.addEventListener("change",o=>{t.requireRealtimeMaterialSwapping=o.target.checked,r()}),document.querySelector("#toggle-compress")?.addEventListener("change",o=>{t.enableDracoKtx2AndGop1Compression=o.target.checked,r()}),document.querySelector("#toggle-turntable")?.addEventListener("change",o=>{t.routeLongTailToWan21Turntable=o.target.checked,r()})}r();

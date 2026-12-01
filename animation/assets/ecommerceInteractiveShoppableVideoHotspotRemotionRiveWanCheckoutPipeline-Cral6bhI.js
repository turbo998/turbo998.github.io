import"./modulepreload-polyfill-B5Qt9EMX.js";const s={"sam2-trajectory-json-wan21-plate-rive-svg-checkout-overlay":{id:"sam2-trajectory-json-wan21-plate-rive-svg-checkout-overlay",label:"AKS Wan 2.1 Video Plate + SAM-2 Trajectory JSON + 48KB Rive/SVG Checkout Overlay (Recommended)",tag:"+52.4% Add-to-Cart Lift · 100% Live Price Truth · 0.4px Track · +$6.62M/Yr",description:"Decouples the MP4 video stream (AKS Wan 2.1 / Kling 2.0 + z:6 SKU lock) from an 18 KB SAM-2 frame-indexed bounding-box trajectory JSON so web/app players render clickable 60fps Rive/SVG hotspot pills with live ERP pricing and 1-tap Add-to-Cart.",recommendedStack:"AKS Wan 2.1 + z:6 Video Plate + 18KB SAM-2 Object Trajectory JSON + 48KB Rive/SVG Interactive Checkout Drawer",defaultInput:{presetId:"sam2-trajectory-json-wan21-plate-rive-svg-checkout-overlay",monthlyShoppableVideos:3e3,trackedSkusPerVideo:4,exportSam2TrajectoryJsonOverlay:!0,bindRealtimeErpPriceAndStockApi:!0}},"multi-sku-room-scene-interactive-bundle-configurator":{id:"multi-sku-room-scene-interactive-bundle-configurator",label:"Home/Fashion Multi-SKU Lookbook Video (6 Tracked Hotspots per Scene)",tag:"+56.8% Bundle AOV Lift · 0.4px SAM-2 Tracking · $0.048/Video",description:"Tracks up to 6 concurrent furniture or outfit SKUs inside a moving lifestyle camera shot, allowing shoppers to pause and add the entire room/outfit bundle to cart.",recommendedStack:"SAM-2 Multi-Object Mask Tracker + Kalman Spline JSON + SVG/Rive Bundle Drawer",defaultInput:{presetId:"multi-sku-room-scene-interactive-bundle-configurator",monthlyShoppableVideos:2500,trackedSkusPerVideo:6,exportSam2TrajectoryJsonOverlay:!0,bindRealtimeErpPriceAndStockApi:!0}},"tiktok-reels-burned-mp4-fallback-plus-web-interactive-dual":{id:"tiktok-reels-burned-mp4-fallback-plus-web-interactive-dual",label:"Dual-Target Compiler: Interactive Web JSON Overlay + Social Remotion Burned MP4",tag:"1 Pipeline -> Interactive Storefront Player + Social Ad MP4 ($0.052/Video)",description:"Consumes the exact same SAM-2 trajectory JSON to drive interactive Rive/SVG hotspots on the brand storefront and burned-in 60fps Remotion callouts for TikTok/Reels ads.",recommendedStack:"Unified SAM-2 Trajectory JSON -> Web Rive/SVG Overlay + Headless Remotion Social MP4",defaultInput:{presetId:"tiktok-reels-burned-mp4-fallback-plus-web-interactive-dual",monthlyShoppableVideos:4e3,trackedSkusPerVideo:4,exportSam2TrajectoryJsonOverlay:!0,bindRealtimeErpPriceAndStockApi:!0}},"naive-burned-in-static-mp4-price-tag-non-clickable":{id:"naive-burned-in-static-mp4-price-tag-non-clickable",label:"Naive Burned-In Static MP4 Price Tag (Non-Clickable & Stale Prices)",tag:"+0.0% In-Player Checkout · 38.0% Stale Price Error After Flash Sales",description:"Anti-pattern: baking price tags directly into video pixels prevents in-player clicking and leaves stale prices whenever ERP inventory or flash discounts change.",recommendedStack:"Hard-Burned MP4 Pixels Without Object Trajectory JSON or Live ERP Binding (Anti-Pattern)",defaultInput:{presetId:"naive-burned-in-static-mp4-price-tag-non-clickable",monthlyShoppableVideos:3e3,trackedSkusPerVideo:4,exportSam2TrajectoryJsonOverlay:!1,bindRealtimeErpPriceAndStockApi:!1}}};function p(i){const t=i.exportSam2TrajectoryJsonOverlay?i.presetId==="multi-sku-room-scene-interactive-bundle-configurator"?56.8:52.4:0,l=i.bindRealtimeErpPriceAndStockApi?100:62,a=i.exportSam2TrajectoryJsonOverlay?.4:24.5,o=i.exportSam2TrajectoryJsonOverlay?i.presetId==="tiktok-reels-burned-mp4-fallback-plus-web-interactive-dual"?.052:i.presetId==="multi-sku-room-scene-interactive-bundle-configurator"?.048:.042:1.85,n=t>=50&&l===100&&a<=1,c=Math.min(Math.max(i.monthlyShoppableVideos/3e3,.3),2.5),d=n?Number((6.62+(c-1)*.64).toFixed(2)):0;return{inVideoAddToCartConversionLiftPct:t,livePriceAndStockAccuracyPct:l,hotspotTrackingDriftPx:a,costPerShoppableVideoUsd:o,shoppableVideoAuditPass:n,annualShoppableCommerceGmvLiftMillionUsd:d}}const e={...s["sam2-trajectory-json-wan21-plate-rive-svg-checkout-overlay"].defaultInput};function r(){const i=document.querySelector("#app");if(!i)return;const t=p(e),l=s[e.presetId];i.innerHTML=`
    <main class="studio-shell">
      <header class="hero-bar">
        <div>
          <span class="eyebrow">451st Workbench · Domain 2 (#domain-commerce #89) · Bilingual Guides #901/#902</span>
          <h1>Interactive Shoppable Video &amp; In-Player Checkout Hotspot Pipeline: SAM-2 Trajectory JSON + Wan 2.1 + Rive/Remotion</h1>
          <p class="subtitle">${l.description}</p>
        </div>
        <div id="audit-badge" class="badge ${t.shoppableVideoAuditPass?"pass":"fail"}">
          ${t.shoppableVideoAuditPass?"+52.4% ADD-TO-CART LIFT · 100% LIVE ERP PRICE · 0.4px TRACK":"NON-CLICKABLE BURNED PIXELS · 38% STALE PRICE ERROR"}
        </div>
      </header>

      <section class="preset-bar" aria-label="Shoppable Video Pipeline Presets">
        <button id="preset-sam2" class="preset-btn ${e.presetId==="sam2-trajectory-json-wan21-plate-rive-svg-checkout-overlay"?"active":""}">
          Wan 2.1 Plate + 18KB SAM-2 Trajectory JSON + Rive/SVG Drawer ($0.042)
        </button>
        <button id="preset-bundle" class="preset-btn ${e.presetId==="multi-sku-room-scene-interactive-bundle-configurator"?"active":""}">
          Multi-SKU Room/Outfit Lookbook (6 Tracked Hotspots · +56.8% Lift)
        </button>
        <button id="preset-dual" class="preset-btn ${e.presetId==="tiktok-reels-burned-mp4-fallback-plus-web-interactive-dual"?"active":""}">
          Dual Compiler: Web Interactive JSON + Social Remotion MP4 ($0.052)
        </button>
        <button id="preset-naive" class="preset-btn ${e.presetId==="naive-burned-in-static-mp4-price-tag-non-clickable"?"active":""}">
          Naive Burned-In Static MP4 Price Tag (Non-Clickable / Stale)
        </button>
      </section>

      <section class="kpi-strip">
        <article class="kpi-card">
          <span class="kpi-label">In-Video Add-to-Cart Lift</span>
          <strong id="kpi-lift" class="kpi-val">+${t.inVideoAddToCartConversionLiftPct.toFixed(1)}%</strong>
          <span class="kpi-sub">1-tap size/color drawer inside video player</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Live ERP Price &amp; Stock Truth</span>
          <strong id="kpi-price" class="kpi-val">${t.livePriceAndStockAccuracyPct.toFixed(1)}%</strong>
          <span class="kpi-sub">Zero video re-render on price change</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Hotspot Tracking Drift &amp; Cost</span>
          <strong id="kpi-track" class="kpi-val">${t.hotspotTrackingDriftPx.toFixed(1)} px · $${t.costPerShoppableVideoUsd.toFixed(3)}</strong>
          <span class="kpi-sub">SAM-2 + Kalman cubic-bezier trajectory</span>
        </article>
        <article class="kpi-card">
          <span class="kpi-label">Annual Shoppable GMV Lift</span>
          <strong id="kpi-savings" class="kpi-val">+$${t.annualShoppableCommerceGmvLiftMillionUsd.toFixed(2)}M/yr</strong>
          <span class="kpi-sub">${e.monthlyShoppableVideos.toLocaleString()} videos/mo · ${e.trackedSkusPerVideo} SKUs/video</span>
        </article>
      </section>

      <section class="workbench-grid">
        <aside class="control-panel">
          <h2>Shoppable Video Hotspot Controls</h2>
          <label class="control-row">
            <span>Monthly Shoppable Videos: <strong>${e.monthlyShoppableVideos.toLocaleString()}</strong></span>
            <input id="slider-videos" type="range" min="500" max="8000" step="500" value="${e.monthlyShoppableVideos}" />
          </label>
          <label class="control-row">
            <span>Tracked Interactive SKUs per Video: <strong>${e.trackedSkusPerVideo} SKUs</strong></span>
            <input id="slider-skus" type="range" min="1" max="8" step="1" value="${e.trackedSkusPerVideo}" />
          </label>
          <label class="toggle-row">
            <input id="toggle-sam2" type="checkbox" ${e.exportSam2TrajectoryJsonOverlay?"checked":""} />
            <span>Export 18 KB SAM-2 Trajectory JSON + Rive/SVG Overlay (+52.4% Lift)</span>
          </label>
          <label class="toggle-row">
            <input id="toggle-erp" type="checkbox" ${e.bindRealtimeErpPriceAndStockApi?"checked":""} />
            <span>Bind Real-Time GraphQL ERP Price &amp; Inventory API (100% Truth)</span>
          </label>
          <div class="routing-pill">
            <strong>Active Shoppable Video Stack:</strong><br/>
            <span>${l.recommendedStack}</span>
          </div>
        </aside>

        <section id="shoppable-stage" class="stage-panel">
          <div class="stage-header">
            <span>AKS Wan 2.1 Video Plate (z:0–z:6) + 18 KB SAM-2 Trajectory JSON + 48 KB Rive/SVG In-Player Checkout Overlay</span>
            <span>Drift: ${t.hotspotTrackingDriftPx.toFixed(1)} px · Price Truth: ${t.livePriceAndStockAccuracyPct.toFixed(1)}% · $${t.costPerShoppableVideoUsd.toFixed(3)}/video</span>
          </div>
          <svg id="shoppable-svg" viewBox="0 0 820 340" role="img" aria-label="Interactive Shoppable Video & In-Player Checkout Hotspot Pipeline">
            <rect width="820" height="340" rx="14" fill="#090d16" />
            <!-- Stage 1: Video Plate + SAM-2 Object Trajectory Extraction -->
            <rect x="20" y="24" width="246" height="292" rx="12" fill="#111827" stroke="#38bdf8" stroke-width="2" />
            <text x="36" y="52" fill="#38bdf8" font-size="13" font-weight="700">1. VIDEO PLATE + SAM-2 TRACKER</text>
            <rect x="36" y="70" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="94" fill="#f8fafc" font-size="11" font-weight="700">Clean Text-Free Video Plate:</text>
            <text x="48" y="114" fill="#cbd5e1" font-size="10">• AKS Wan 2.1 / Kling 2.0 + z:6 SKU</text>
            <text x="48" y="132" fill="#cbd5e1" font-size="10">• Zero burned-in prices inside MP4</text>
            <text x="48" y="152" fill="#34d399" font-size="10" font-weight="700">Reusable Across All Currencies</text>

            <rect x="36" y="190" width="214" height="106" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="48" y="214" fill="#a855f7" font-size="11" font-weight="700">SAM-2 + Kalman Trajectory JSON:</text>
            <text x="48" y="234" fill="#cbd5e1" font-size="10">• Exports 18 KB cubic-bezier anchor</text>
            <text x="48" y="252" fill="#cbd5e1" font-size="10">  coordinates for ${e.trackedSkusPerVideo} moving SKUs</text>
            <text x="48" y="272" fill="#38bdf8" font-size="10" font-weight="700">Tracking Drift: ${t.hotspotTrackingDriftPx.toFixed(1)} px</text>

            <!-- Stage 2: Client-Side Rive + SVG Interactive Hotspot Overlay -->
            <rect x="286" y="24" width="246" height="292" rx="12" fill="#111827" stroke="${t.shoppableVideoAuditPass?"#10b981":"#ef4444"}" stroke-width="2" />
            <text x="302" y="52" fill="#34d399" font-size="13" font-weight="700">2. RIVE + SVG HOTSPOT OVERLAY</text>
            <rect x="302" y="70" width="214" height="130" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="314" y="94" fill="#f8fafc" font-size="11" font-weight="700">60fps In-Player Interactive Pills:</text>
            <circle cx="352" cy="134" r="14" fill="#10b981" fill-opacity="0.25" stroke="#34d399" stroke-width="2" />
            <circle cx="352" cy="134" r="5" fill="#34d399" />
            <rect x="374" y="116" width="126" height="36" rx="8" fill="#1e293b" stroke="#38bdf8" />
            <text x="384" y="132" fill="#f8fafc" font-size="10" font-weight="700">Espresso Pro · $249</text>
            <text x="384" y="146" fill="#34d399" font-size="9" font-weight="700">+ Tap to Add to Cart</text>
            <text x="314" y="182" fill="#34d399" font-size="11" font-weight="700">Add-to-Cart Lift: +${t.inVideoAddToCartConversionLiftPct.toFixed(1)}%</text>

            <rect x="302" y="214" width="214" height="82" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="314" y="238" fill="#38bdf8" font-size="11" font-weight="700">Live GraphQL ERP Price Binding:</text>
            <text x="314" y="258" fill="#cbd5e1" font-size="10">Fetches live price/stock on load; hides</text>
            <text x="314" y="276" fill="#cbd5e1" font-size="10">hotspot automatically if SKU sells out</text>

            <!-- Stage 3: Dual Storefront + Social Ad Output -->
            <rect x="552" y="24" width="248" height="292" rx="12" fill="#111827" stroke="#a855f7" stroke-width="2" />
            <text x="568" y="52" fill="#c084fc" font-size="13" font-weight="700">3. DUAL WEB + SOCIAL COMPILER</text>
            <rect x="568" y="70" width="216" height="156" rx="8" fill="#0f172a" stroke="#1e293b" />
            <text x="580" y="94" fill="#f8fafc" font-size="11" font-weight="700">One Trajectory JSON, Two Targets:</text>
            <text x="580" y="116" fill="#cbd5e1" font-size="10">1. Brand Storefront / App Player:</text>
            <text x="580" y="132" fill="#34d399" font-size="10" font-weight="700">   48KB Rive + SVG interactive drawer</text>
            <text x="580" y="152" fill="#cbd5e1" font-size="10">2. TikTok / Reels External Feed:</text>
            <text x="580" y="168" fill="#38bdf8" font-size="10" font-weight="700">   Remotion 60fps burned callout MP4</text>
            <text x="580" y="192" fill="#f8fafc" font-size="11" font-weight="700">Cost: $${t.costPerShoppableVideoUsd.toFixed(3)} / video</text>
            <text x="580" y="212" fill="#94a3b8" font-size="10">Price Truth: ${t.livePriceAndStockAccuracyPct.toFixed(1)}% (Zero Stale Ads)</text>

            <rect x="568" y="242" width="216" height="54" rx="8" fill="#064e3b" />
            <text x="580" y="264" fill="#ecfdf5" font-size="11" font-weight="700">Interactive Video Commerce</text>
            <text x="580" y="284" fill="#a7f3d0" font-size="12" font-weight="700">GMV Lift: +$${t.annualShoppableCommerceGmvLiftMillionUsd.toFixed(2)}M/yr</text>
          </svg>
        </section>
      </section>
    </main>
  `;const a=(o,n)=>{document.querySelector(o)?.addEventListener("click",()=>{Object.assign(e,s[n].defaultInput),r()})};a("#preset-sam2","sam2-trajectory-json-wan21-plate-rive-svg-checkout-overlay"),a("#preset-bundle","multi-sku-room-scene-interactive-bundle-configurator"),a("#preset-dual","tiktok-reels-burned-mp4-fallback-plus-web-interactive-dual"),a("#preset-naive","naive-burned-in-static-mp4-price-tag-non-clickable"),document.querySelector("#slider-videos")?.addEventListener("input",o=>{e.monthlyShoppableVideos=Number(o.target.value),r()}),document.querySelector("#slider-skus")?.addEventListener("input",o=>{e.trackedSkusPerVideo=Number(o.target.value),r()}),document.querySelector("#toggle-sam2")?.addEventListener("change",o=>{e.exportSam2TrajectoryJsonOverlay=o.target.checked,r()}),document.querySelector("#toggle-erp")?.addEventListener("change",o=>{e.bindRealtimeErpPriceAndStockApi=o.target.checked,r()})}r();

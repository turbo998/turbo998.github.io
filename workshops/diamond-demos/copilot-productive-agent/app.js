/* Microsoft Copilot Unified Productive Agent Workbench Engine
   Interactive Stage Console + Deterministic ?cinema=1 1080p Recording Controller */

(function () {
  const D = window.WORKBENCH_DATA;
  const params = new URLSearchParams(window.location.search);
  const IS_CINEMA = params.get("cinema") === "1";
  const docLang = document.documentElement && document.documentElement.dataset ? document.documentElement.dataset.defaultLang : "";
  const INITIAL_LANG = params.get("lang") || docLang || window.WORKBENCH_DEFAULT_LANG || window.DEFAULT_LANG || (D.IS_Enterprise ? "en" : "zh-cn");
  const INITIAL_TAB = params.get("mode") || "chat";

  if (IS_CINEMA) {
    document.body.classList.add("cinema-mode");
  }

  const state = {
    lang: D.I18N[INITIAL_LANG] ? INITIAL_LANG : "en",
    tab: INITIAL_TAB, // chat | cowork | code | autopilot | matrix
    // Mode 1 (Chat) sub-states
    chatStage: IS_CINEMA ? 0 : 2, // 0: empty, 1: answer only, 2: answer + side-by-side Word checklist
    composerText: "",
    composerFocused: false,
    checklist: JSON.parse(JSON.stringify(D.I18N[D.I18N[INITIAL_LANG] ? INITIAL_LANG : "en"].checklistItems)),
    // Mode 2 (Cowork) sub-states
    coworkStage: IS_CINEMA ? 0 : 5, // 0: empty composer, 1..5: steps completed
    coworkPreview: "excel", // fabric | excel | ppt | comms
    coworkApproved: false,
    // Mode 3 (Code) sub-states
    codeVersion: IS_CINEMA ? 1 : 2, // 1: V1 base calculator, 2: V2 with 18% floor guardrail + auto-fix
    skus: JSON.parse(JSON.stringify(D.SKU_DEFAULT)),
    rebatePct: 2.0,
    splitDelivery: true,
    codeExportToast: false,
    publishModalOpen: false,
    publishedLive: false,
    // Mode 4 (Autopilot) sub-states
    apRebateSent: false,
    apCalendarConfirmed: false,
    apQuoteRefreshed: false,
    // Mode 5 (Video Theater)
    videoChapter: "master",
    videoAudioLang: D.IS_Enterprise ? "en" : (INITIAL_LANG === "en" ? "en" : (INITIAL_LANG === "zh-hk" ? "zh-hk" : "zh-cn"))
  };

  function tObj() {
    return D.I18N[state.lang] || D.I18N.en;
  }

  function isZh() {
    return state.lang === "zh-hk" || state.lang === "zh-cn";
  }

  function tr(en, hk, cn) {
    if (state.lang === "zh-hk") return hk;
    if (state.lang === "zh-cn") return cn || hk;
    return en;
  }

  function fmtHKD(n) {
    return "HK$" + Math.round(n).toLocaleString("en-US");
  }

  function computeCalcMetrics() {
    let grossRev = 0;
    let netRev = 0;
    let totalCost = 0;
    let belowFloorCount = 0;

    const rows = state.skus.map((s) => {
      const effUnit = s.unitPrice * (1 - s.discountPct / 100) * (1 - state.rebatePct / 100);
      const rev = effUnit * s.qty;
      const splitExtra = state.splitDelivery && s.code === "ZV-HM-204" ? 6 : 0;
      const cost = (s.unitCost + splitExtra) * s.qty;
      const marginPct = rev > 0 ? ((rev - cost) / rev) * 100 : 0;
      const belowFloor = marginPct < 18.0;
      if (belowFloor) belowFloorCount += 1;
      grossRev += s.unitPrice * s.qty;
      netRev += rev;
      totalCost += cost;
      return { ...s, effUnit, rev, cost, marginPct, belowFloor };
    });

    const blendedMargin = netRev > 0 ? ((netRev - totalCost) / netRev) * 100 : 0;
    return { rows, grossRev, netRev, totalCost, blendedMargin, belowFloorCount };
  }

  function autoFixFloorMargins() {
    state.skus = state.skus.map((s) => {
      const splitExtra = state.splitDelivery && s.code === "ZV-HM-204" ? 6 : 0;
      const targetMargin = 0.186; // safely above 18.0% floor
      const requiredEffUnit = (s.unitCost + splitExtra) / (1 - targetMargin);
      const maxFactor = requiredEffUnit / (s.unitPrice * (1 - state.rebatePct / 100));
      const maxDisc = Math.max(0, (1 - maxFactor) * 100);
      if (s.discountPct > maxDisc) {
        return { ...s, discountPct: Number(maxDisc.toFixed(1)) };
      }
      return s;
    });
    render();
  }

  /* ================= RENDER TOP STAGE CONTROLLER ================= */
  function renderStageTopbar() {
    const L = tObj();
    const tabsHtml = ["chat", "cowork", "code", "autopilot", "matrix"]
      .map((id) => {
        const meta = L.tabs[id];
        return `<button class="stage-tab ${state.tab === id ? "active" : ""}" data-stage-tab="${id}">
          <span>${meta.label}</span>
          <span class="mode-verb">${meta.verb}</span>
        </button>`;
      })
      .join("");

    const langButtons = D.IS_Enterprise
      ? [
          { id: "en", text: "EN" },
          { id: "zh-hk", text: "繁體 (HK)" },
          { id: "zh-cn", text: "简体" }
        ]
      : [
          { id: "zh-cn", text: "中文" },
          { id: "en", text: "EN" },
          { id: "zh-hk", text: "繁體" }
        ];

    const hubHref = state.lang === "en" ? "../../../diamond.html" : "../../../zh-diamond.html";
    const backLinkHtml = !D.IS_Enterprise
      ? `<a class="stage-backlink" href="${hubHref}">${L.backToHub}</a>`
      : "";

    return `
      <header class="stage-topbar">
        <div class="stage-brand">
          ${backLinkHtml}
          <img src="assets/icons/copilot-ribbon.png" alt="Microsoft Copilot" />
          <div>
            <div class="stage-brand-title">${L.brandTitle}</div>
            <div class="stage-brand-sub">${L.brandSub}</div>
          </div>
        </div>
        <nav class="stage-tabs" aria-label="Copilot Operating Modes">${tabsHtml}</nav>
        <div class="stage-controls">
          <div class="lang-switch">
            ${langButtons
              .map(
                (b) =>
                  `<button class="lang-btn ${state.lang === b.id ? "active" : ""}" data-lang="${b.id}">${b.text}</button>`
              )
              .join("")}
          </div>
        </div>
      </header>
      <div class="presenter-cue">
        <div><strong>${L.tabs[state.tab].verb}:</strong> ${L.cues[state.tab]}</div>
        <span class="presenter-cue-badge">${L.cueBadge}</span>
      </div>
    `;
  }

  /* ================= RENDER LEFT SIDEBAR OF M365 COPILOT ================= */
  function renderCopilotSidebar() {
    const topSurface =
      state.tab === "code" ? "code" : state.tab === "autopilot" ? "autopilot" : "home";

    let navHtml = "";
    if (topSurface === "home") {
      navHtml = `
        <div class="sidebar-nav-list">
          <button class="sidebar-nav-item active" data-stage-tab="${state.tab === "cowork" ? "cowork" : "chat"}">
            <span class="sidebar-nav-left"><span class="nav-glyph plus-circle">+</span><span>${tr("New", "新增對話", "新对话")}</span></span>
          </button>
          <button class="sidebar-nav-item"><span class="sidebar-nav-left"><span class="nav-glyph">⌕</span><span>${tr("Search", "搜尋", "搜索")}</span></span></button>
          <button class="sidebar-nav-item"><span class="sidebar-nav-left"><span class="nav-glyph">▤</span><span>${tr("Library", "媒體庫", "库")}</span></span></button>
          <button class="sidebar-nav-item"><span class="sidebar-nav-left"><span class="nav-glyph">⚡</span><span>${tr("Plugins", "外掛程式", "插件")}</span></span></button>
          <button class="sidebar-nav-item"><span class="sidebar-nav-left"><span class="nav-glyph">↻</span><span>${tr("Automations", "自動化", "自动化")}</span></span></button>
          <button class="sidebar-nav-item"><span class="sidebar-nav-left"><span class="nav-glyph">❐</span><span>${tr("Notebooks", "筆記本", "笔记本")}</span></span></button>
        </div>
        <div class="sidebar-section-label">${tr("Pinned", "已釘選", "已固定")}</div>
        <div class="sidebar-nav-list">
          <button class="sidebar-nav-item"><span class="sidebar-nav-left"><img src="assets/icons/copilot-studio.png" alt="" /><span>Researcher</span></span></button>
          <button class="sidebar-nav-item"><span class="sidebar-nav-left"><img src="assets/icons/fabric.png" alt="" /><span>Analyst (Fabric IQ)</span></span></button>
        </div>
        <div class="sidebar-section-label">${tr("Recent", "最近項目", "近期会话")}</div>
        <div class="sidebar-nav-list">
          <button class="sidebar-nav-item ${state.tab === "chat" ? "active" : ""}" data-stage-tab="chat">
            <span class="sidebar-nav-left"><img src="assets/icons/word.png" alt="" /><span>HarbourView 12-SKU Restock</span></span>
          </button>
          <button class="sidebar-nav-item ${state.tab === "cowork" ? "active" : ""}" data-stage-tab="cowork">
            <span class="sidebar-nav-left"><img src="assets/icons/excel.png" alt="" /><span>HarbourView Quote & Deck</span></span>
          </button>
        </div>
      `;
    } else if (topSurface === "code") {
      navHtml = `
        <div class="sidebar-nav-list">
          <button class="sidebar-nav-item"><span class="sidebar-nav-left"><span class="nav-glyph plus-circle">+</span><span>${tr("New session", "新增開發工作階段", "新建会话")}</span></span></button>
          <button class="sidebar-nav-item"><span class="sidebar-nav-left"><span class="nav-glyph">☰</span><span>${tr("My work", "我的應用", "我的工作")}</span></span></button>
          <button class="sidebar-nav-item"><span class="sidebar-nav-left"><span class="nav-glyph">⚡</span><span>${tr("Plugins", "連接器", "插件")}</span></span></button>
        </div>
        <div class="sidebar-section-label">${tr("Cloud Managed Apps", "雲端託管應用", "云端托管应用")}</div>
        <div class="sidebar-nav-list">
          <button class="sidebar-nav-item active">
            <span class="sidebar-nav-left"><img src="assets/icons/power-platform.png" alt="" /><span>Promo Bundle Margin App</span></span>
            <span class="live-dot"></span>
          </button>
          <button class="sidebar-nav-item">
            <span class="sidebar-nav-left"><img src="assets/icons/excel.png" alt="" /><span>HK Rebate Tier Lookup</span></span>
          </button>
        </div>
      `;
    } else {
      navHtml = `
        <div class="sidebar-nav-list">
          <button class="sidebar-nav-item active"><span class="sidebar-nav-left"><span class="nav-glyph">◎</span><span>${tr("Overview", "總覽", "概览")}</span></span></button>
          <button class="sidebar-nav-item"><span class="sidebar-nav-left"><span class="nav-glyph">⚑</span><span>${tr("Goals (3 active)", "目標 (3 項執行中)", "目标 (3 项运行中)")}</span></span></button>
          <button class="sidebar-nav-item">
            <span class="sidebar-nav-left"><img src="assets/icons/copilot-ribbon.png" alt="" /><span>Nova (Daniella's Autopilot)</span></span>
          </button>
        </div>
        <div class="sidebar-section-label">${tr("Also active in", "同時駐留於", "同时在线于")}</div>
        <div class="sidebar-nav-list">
          <button class="sidebar-nav-item">
            <span class="sidebar-nav-left"><img src="assets/icons/teams.png" alt="" /><span>Teams · Sales & RevOps</span></span>
            <span class="live-dot"></span>
          </button>
          <button class="sidebar-nav-item">
            <span class="sidebar-nav-left"><img src="assets/icons/outlook.png" alt="" /><span>Outlook · Key Accounts</span></span>
            <span class="live-dot"></span>
          </button>
        </div>
      `;
    }

    return `
      <aside class="copilot-sidebar">
        <div class="sidebar-brand-row">
          <div class="sidebar-brand-left">
            <img src="assets/icons/copilot-ribbon.png" alt="Copilot" />
            <span>Copilot</span>
          </div>
          <div class="sidebar-chrome-icons">
            <button class="chrome-icon-btn" title="Apps">⋮⋮⋮</button>
            <button class="chrome-icon-btn" title="Sidebar">◫</button>
          </div>
        </div>

        <div class="top-surface-pill" id="top-surface-pill">
          <button class="surface-pill-btn ${topSurface === "home" ? "active" : ""}" id="pill-surface-home" data-surface="home">${tr("Home", "主頁", "主页")}</button>
          <button class="surface-pill-btn ${topSurface === "code" ? "active" : ""}" id="pill-surface-code" data-surface="code">${tr("Code", "代碼", "代码")}</button>
          <button class="surface-pill-btn ${topSurface === "autopilot" ? "active" : ""}" id="pill-surface-autopilot" data-surface="autopilot">Autopilot</button>
        </div>

        ${navHtml}

        <div class="sidebar-spacer"></div>
        <div class="sidebar-user-footer">
          <div class="user-profile-chip">
            <div class="user-avatar">DB<span class="work-pill-mini">Work</span></div>
            <div class="user-meta">
              <div class="user-name">Daniella Booker</div>
              <div class="user-sku" title="${D.USER_UPN}">Commercial Ops · M365 E7</div>
            </div>
          </div>
          <button class="chrome-icon-btn" title="Settings">⚙</button>
        </div>
      </aside>
    `;
  }

  /* ================= MODE 1: COPILOT CHAT (ASSIST) ================= */
  function renderChatMode() {
    const promptText =
      "Summarize HarbourView Lifestyle's 14 unread restock emails, Kat Larsson's Friday warehouse call, and our FY27 Tier-2 Promo Rebate Policy. Flag stock or margin risks and open an Order Gap Checklist.";

    const showAnswer = state.chatStage >= 1;
    const showChecklist = state.chatStage >= 2;

    const leftPane = `
      <div class="pane-scroll">
        <div class="chat-thread">
          ${
            !showAnswer
              ? `<h2 class="editorial-greeting">${tr(
                  "Morning Daniella, what are we tackling first?",
                  "早安 Daniella，我們先處理哪一項工作？",
                  "早安 Daniella，今天先处理哪项任务？"
                )}</h2>`
              : `
                <div class="user-turn-bubble">${promptText}</div>
                <div class="assistant-turn">
                  <div class="assistant-turn-head">
                    <div class="assistant-author">
                      <img src="assets/icons/copilot-ribbon.png" alt="" />
                      <span>Copilot · Work IQ Synthesis</span>
                    </div>
                    <span style="font-size:11.5px;color:#64748b;">Grounded in 3 M365 sources · 2.4s</span>
                  </div>

                  <div class="grounding-strip">
                    <span>References:</span>
                    <span class="source-pill"><img src="assets/icons/outlook.png" alt="" />14 HarbourView Buyer Emails</span>
                    <span class="source-pill"><img src="assets/icons/teams.png" alt="" />Warehouse Call (Kat Larsson · 45m)</span>
                    <span class="source-pill"><img src="assets/icons/sharepoint.png" alt="" />FY27_HK_Rebate_Policy_v3.docx</span>
                  </div>

                  <div class="assistant-prose">
                    <p><strong>Order Snapshot:</strong> Buyer May Chow (HarbourView Lifestyle) requested a binding quote by <strong>tomorrow 2:00 PM</strong> for a <strong>12-SKU seasonal restock & promo bundle (~HK$2.42M)</strong> across 6 Hong Kong flagship stores.</p>
                    <ul>
                      <li><strong>Stock Gap (ZV-HM-204 Aroma Diffuser):</strong> HarbourView requested <strong>500 units</strong>, while Kwai Tsing warehouse holds <strong>320 units ATP</strong>. In Friday's Teams call (<code>31:18</code>), Kat Larsson confirmed <strong>180+ units arrive Thursday afternoon</strong>—eligible for split delivery.</li>
                      <li><strong>Freight Cost Update (ZV-KT-118 Carafe):</strong> New <strong>+3.2% cold-chain terminal surcharge</strong> took effect Monday; using last month's Excel template would understate cost and breach our <strong>18.0% SKU floor margin</strong>.</li>
                      <li><strong>Tier-2 Rebate Rule:</strong> Orders above HK$2.0M qualify for a <strong>2.0% Gold seasonal rebate</strong>, requiring Finance sign-off (<strong>Babak Shammas</strong>) when paired with promo discounts.</li>
                    </ul>
                  </div>

                  <div class="alert-callout">
                    <span>⚠</span>
                    <div><strong>Actionable Next Step:</strong> I've opened <strong>HarbourView_Order_Checklist.docx</strong> on the right with sensitivity label <code>Internal \\ Commercial</code> inherited. Ready to delegate the full 12-SKU quote & slide deck to <strong>Cowork</strong> whenever you're ready.</div>
                  </div>
                </div>
              `
          }
        </div>

        <div class="composer-dock">
          <div class="composer-card ${state.composerFocused ? "focused" : ""}" id="home-composer">
            <div class="composer-input-display ${state.composerText ? "" : "placeholder"}">${
              state.composerText ||
              (showAnswer
                ? tr(
                    "Ask a follow-up or switch to Cowork to delegate the quote package...",
                    "繼續追問，或切換至 Cowork 委派整套報價與提案包...",
                    "继续追问，或切换至 Cowork 委派整套报价与提案包..."
                  )
                : tr("Message Copilot", "向 Copilot 發送訊息", "向 Copilot 发送消息"))
            }</div>
            <div class="composer-toolbar">
              <div class="composer-left-tools">
                <button class="plus-btn" title="Attach work content">+</button>
                <div class="chat-cowork-toggle">
                  <button class="cc-pill-btn active" id="toggle-pill-chat" data-stage-tab="chat">Chat</button>
                  <button class="cc-pill-btn" id="toggle-pill-cowork" data-stage-tab="cowork">Cowork</button>
                </div>
              </div>
              <div class="composer-right-tools">
                <span class="model-selector-pill">Auto · Work IQ ⌄</span>
                <button class="send-circle-btn" id="btn-chat-run" title="Send">↑</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    if (!showChecklist) {
      return `<div class="copilot-body single-pane">${leftPane}</div>`;
    }

    const rightPane = `
      <div class="right-artifact-pane">
        <div class="artifact-topbar">
          <div class="artifact-tab-title">
            <img src="assets/icons/word.png" alt="Word" />
            <span>HarbourView_Order_Checklist.docx</span>
          </div>
          <div class="artifact-actions">
            <button class="btn-primary-sm" data-stage-tab="cowork">Delegate Quote Package in Cowork →</button>
          </div>
        </div>
        <div class="artifact-scroll">
          <div class="word-doc-sheet">
            <div class="doc-sensitivity-bar">
              <span><img src="assets/icons/purview.png" alt="" style="width:13px;vertical-align:middle;margin-right:5px;" /><strong>Purview:</strong> Internal \\ Commercial (Inherited from FY27 Rebate Policy)</span>
              <span>Auto-saved · OneDrive</span>
            </div>
            <h3 class="doc-title">HarbourView Lifestyle — 12-SKU Restock & Promo Readiness</h3>
            <p style="font-size:12.5px;color:#64748b;margin:0;">Owner: Daniella Booker (Sales & Revenue Ops) · Quote Cutoff: Tomorrow 14:00 HKT</p>

            <div class="doc-meta-grid">
              <div class="doc-meta-box"><small>Target Order Value</small><strong>HK$2,418,600</strong></div>
              <div class="doc-meta-box"><small>Stock Exception</small><strong>1 of 12 SKUs (Split)</strong></div>
              <div class="doc-meta-box"><small>Policy Guardrail</small><strong>&ge; 18.0% SKU Floor</strong></div>
            </div>

            <div style="font-size:12.5px;font-weight:700;margin-bottom:8px;color:#334155;">Pre-Quote Action Checklist (Click to toggle)</div>
            ${state.checklist
              .map(
                (item, idx) => `
                <label class="checklist-item ${item.done ? "checked" : ""}" data-check-idx="${idx}">
                  <input type="checkbox" ${item.done ? "checked" : ""} />
                  <span>${item.text}</span>
                </label>
              `
              )
              .join("")}
          </div>
        </div>
      </div>
    `;

    return `<div class="copilot-body split-pane">${leftPane}${rightPane}</div>`;
  }

  /* ================= MODE 2: COPILOT COWORK (DELEGATE) ================= */
  function renderCoworkArtifactPreview() {
    if (state.coworkPreview === "fabric") {
      return `
        <div class="word-doc-sheet">
          <div class="doc-sensitivity-bar">
            <span><img src="assets/icons/fabric.png" alt="" style="width:14px;vertical-align:middle;margin-right:5px;" /><strong>Fabric IQ Semantic Dataset:</strong> zava_hk_inventory_pricing</span>
            <span>Entra OBO Row-Level Security: HK Region</span>
          </div>
          <h3 class="doc-title" style="font-size:16px;">Step 1 Output · Governed ATP Stock & Landed Cost Snapshot</h3>
          <pre style="background:#0f172a;color:#e2e8f0;padding:12px;border-radius:10px;font-size:11.5px;overflow-x:auto;font-family:var(--font-mono);">SELECT sku_code, atp_kwai_tsing, next_vessel_eta, landed_unit_cost_hkd, floor_margin_pct
FROM zava_commercial_iq.hk_seasonal_skus
WHERE account_tier = 'Tier2_KeyAccount' AND promo_wave = 'FY27_Q3';
-- Returned 12 governed SKU records in 380ms (0 manual CSV exports)</pre>
          <p style="font-size:12.5px;color:#334155;margin:10px 0 0;">✔ Automatically bound +3.2% cold-chain surcharge to <code>ZV-KT-118</code> and Thursday vessel ETA (180 units) to <code>ZV-HM-204</code>.</p>
        </div>
      `;
    }

    if (state.coworkPreview === "ppt") {
      const slides = [
        ["SLIDE 01", "HarbourView × Zava Seasonal Restock Proposal", "12-SKU Flagship Assortment · HK$2.42M"],
        ["SLIDE 02", "Assortment & Hero Promo Bundles", "Home Living, Espresso, Bedding & Travel Gear"],
        ["SLIDE 03", "Guaranteed Availability & Split-Delivery Plan", "94% Immediate Dispatch · Remainder Friday AM"],
        ["SLIDE 04", "Tier-2 Gold Rebate (2.0%) & Store Visual Merchandising", "Joint POS launch timeline across 6 HK stores"]
      ];
      return `
        <div class="word-doc-sheet">
          <div class="doc-sensitivity-bar">
            <span><img src="assets/icons/powerpoint.png" alt="" style="width:14px;vertical-align:middle;margin-right:5px;" /><strong>HarbourView_Seasonal_Proposal.pptx</strong> (8 Slides Generated)</span>
            <span>Zava Corporate Template Applied</span>
          </div>
          <div class="ppt-grid">
            ${slides
              .map(
                (s) => `
              <div class="ppt-slide-card">
                <div class="ppt-slide-num">${s[0]}</div>
                <div>
                  <div class="ppt-slide-title">${s[1]}</div>
                  <div class="ppt-slide-sub">${s[2]}</div>
                </div>
              </div>`
              )
              .join("")}
          </div>
        </div>
      `;
    }

    if (state.coworkPreview === "comms") {
      return `
        <div class="word-doc-sheet">
          <div class="doc-sensitivity-bar">
            <span><img src="assets/icons/outlook.png" alt="" style="width:14px;vertical-align:middle;margin-right:5px;" /><img src="assets/icons/teams.png" alt="" style="width:14px;vertical-align:middle;margin-right:5px;" /><strong>Staged Sign-Off Invite & Teams Summary</strong></span>
            <span>${state.coworkApproved ? "Sent & Scheduled ✔" : "Paused for Human Approval"}</span>
          </div>
          <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:12px;margin-bottom:10px;font-size:12.5px;">
            <strong>Outlook Meeting Draft:</strong> 30-Min HarbourView HK$2.42M Quote Sign-Off<br/>
            <strong>Attendees:</strong> Kat Larsson (Factory Ops & Distribution), Babak Shammas (Finance & Procurement)<br/>
            <strong>Open Slot Matched:</strong> Today 16:00–16:30 HKT · Attached: <code>HarbourView_12SKU_Quote.xlsx</code>
          </div>
          <div style="background:#f5f3ff;border:1px solid #ddd6fe;border-radius:10px;padding:12px;font-size:12.5px;">
            <strong>Teams Channel Draft (Sales and Revenue Operations):</strong><br/>
            "@David Power @Babak Shammas — HarbourView 12-SKU restock quote (HK$2,418,600 · 21.4% blended margin · 2.0% Gold rebate) and 8-slide customer deck are ready for final sign-off before tomorrow's 2 PM buyer call."
          </div>
        </div>
      `;
    }

    // Default: Excel 12-SKU Quote Preview
    const calc = computeCalcMetrics();
    return `
      <div class="word-doc-sheet">
        <div class="doc-sensitivity-bar">
          <span><img src="assets/icons/excel.png" alt="" style="width:14px;vertical-align:middle;margin-right:5px;" /><strong>HarbourView_12SKU_Quote.xlsx</strong> · Sheet: <code>Bundle_Pricing</code></span>
          <span>Dynamic Formulas + XLOOKUP Verified</span>
        </div>
        <table class="mini-table">
          <thead>
            <tr>
              <th>SKU</th>
              <th>Product / Assortment</th>
              <th>Qty</th>
              <th>ATP / Delivery</th>
              <th>Net Total</th>
              <th>Margin</th>
            </tr>
          </thead>
          <tbody>
            ${calc.rows
              .map(
                (r) => `
              <tr>
                <td><code>${r.code}</code></td>
                <td>${r.name}</td>
                <td>${r.qty}</td>
                <td>${r.code === "ZV-HM-204" ? "320 Now + 180 Fri" : "Full ATP"}</td>
                <td>${fmtHKD(r.rev)}</td>
                <td><strong>${r.marginPct.toFixed(1)}%</strong></td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderCoworkMode() {
    const s = state.coworkStage;
    const steps = [
      { idx: 1, key: "fabric", icon: "fabric.png", title: "Query Fabric IQ live ATP stock, vessel ETA & landed costs", meta: "zava_hk_inventory_pricing · 12 SKUs verified" },
      { idx: 2, key: "excel", icon: "excel.png", title: "Build 12-SKU Excel bundle quote & margin model", meta: "HarbourView_12SKU_Quote.xlsx · HK$2,418,600" },
      { idx: 3, key: "ppt", icon: "powerpoint.png", title: "Generate 8-slide HarbourView seasonal proposal deck", meta: "HarbourView_Seasonal_Proposal.pptx · Zava brand theme" },
      { idx: 4, key: "comms", icon: "outlook.png", title: "Match Kat Larsson & Babak Shammas calendars + draft invite", meta: "30-min sign-off slot held · 16:00 HKT" },
      { idx: 5, key: "comms", icon: "teams.png", title: "Stage summary post in Sales and Revenue Operations", meta: state.coworkApproved ? "Approved & Posted" : "Paused at Human Approval Gate" }
    ];

    const leftPane = `
      <div class="pane-scroll">
        <div class="chat-thread">
          ${
            s === 0
              ? `<h2 class="editorial-greeting">${tr(
                  "Delegate a multi-step deliverable to Cowork.",
                  "將跨應用的多步驟交付任務委派給 Cowork。",
                  "将跨应用的多步骤交付任务委派给 Cowork。"
                )}</h2>`
              : `
                <div class="user-turn-bubble">
                  Prepare the HarbourView 12-SKU quote &amp; sign-off package using
                  <span class="inline-chip"><img src="assets/icons/fabric.png" alt="" />zava_hk_inventory_pricing</span>
                  and
                  <span class="inline-chip"><img src="assets/icons/word.png" alt="" />HarbourView_Order_Checklist.docx</span>:
                  build the Excel bundle quote, create an 8-slide customer proposal deck, schedule a 30-min review with Kat Larsson &amp; Babak Shammas, and stage a Teams summary.
                </div>

                <div class="cowork-plan-card">
                  <div style="display:flex;align-items:center;justify-content:space-between;">
                    <div class="assistant-author">
                      <img src="assets/icons/copilot-ribbon.png" alt="" />
                      <span>Cowork Cloud Execution Plan (${Math.min(s, 5)}/5 steps)</span>
                    </div>
                    <span style="font-size:11.5px;color:#0f766e;font-weight:600;">Model Council: GPT + Claude</span>
                  </div>

                  <div class="cowork-step-list">
                    ${steps
                      .map((st) => {
                        let statusClass = "running";
                        let statusText = "Queued";
                        if (s > st.idx || (st.idx < 5 && s >= st.idx) || (st.idx === 5 && state.coworkApproved)) {
                          statusClass = "done";
                          statusText = "Completed ✔";
                        } else if (st.idx === 5 && s >= 5 && !state.coworkApproved) {
                          statusClass = "awaiting";
                          statusText = "Needs Approval";
                        } else if (s === st.idx) {
                          statusClass = "running";
                          statusText = "Running...";
                        }
                        return `
                          <div class="cowork-step ${state.coworkPreview === st.key ? "active-preview" : ""}" data-cowork-preview="${st.key}">
                            <div class="cowork-step-left">
                              <img src="assets/icons/${st.icon}" alt="" />
                              <div>
                                <div style="font-size:13px;font-weight:600;color:#1b1a19;">${st.title}</div>
                                <div style="font-size:11.5px;color:#64748b;">${st.meta}</div>
                              </div>
                            </div>
                            <span class="step-status-pill ${statusClass}">${statusText}</span>
                          </div>
                        `;
                      })
                      .join("")}
                  </div>

                  ${
                    s >= 5
                      ? `
                        <div class="approval-gate-card ${state.coworkApproved ? "approved" : ""}" id="cowork-approval-card">
                          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
                            <div>
                              <div style="font-size:13px;font-weight:700;color:#1b1a19;">
                                ${
                                  state.coworkApproved
                                    ? "✔ Approved & Dispatched — Outlook Invite & Teams Post Live"
                                    : "🛡 Human-in-the-Loop Gate: Ready to Send Invite & Teams Post?"
                                }
                              </div>
                              <div style="font-size:12px;color:#475569;margin-top:3px;">
                                ${
                                  state.coworkApproved
                                    ? "Files saved to SharePoint (Sales & Revenue Ops) with Internal \\ Commercial encryption."
                                    : "Cowork created the Excel workbook & 8-slide PPTX in your sandbox, and paused before messaging colleagues."
                                }
                              </div>
                            </div>
                            ${
                              state.coworkApproved
                                ? `<button class="btn-outline-sm" data-stage-tab="code">Turn Quote into Web App in Code →</button>`
                                : `<button class="btn-primary-sm" id="btn-cowork-approve">Approve &amp; Send</button>`
                            }
                          </div>
                        </div>
                      `
                      : ""
                  }
                </div>
              `
          }
        </div>

        <div class="composer-dock">
          <div class="composer-card ${state.composerFocused ? "focused" : ""}">
            <div class="composer-input-display ${state.composerText ? "" : "placeholder"}">${
              state.composerText ||
              tr(
                "Steer Cowork mid-run or click any step above to inspect generated files...",
                "隨時微調任務方向，或點擊上方任一步驟預覽產生的 Excel / PPT / 邀請函...",
                "随时调整任务方向，或点击上方任一步骤预览生成的 Excel / PPT / 邀请函..."
              )
            }</div>
            <div class="composer-toolbar">
              <div class="composer-left-tools">
                <button class="plus-btn">+</button>
                <div class="chat-cowork-toggle">
                  <button class="cc-pill-btn" data-stage-tab="chat">Chat</button>
                  <button class="cc-pill-btn active" data-stage-tab="cowork">Cowork</button>
                </div>
              </div>
              <div class="composer-right-tools">
                <span class="model-selector-pill">Auto Medium ⌄</span>
                <button class="send-circle-btn" id="btn-cowork-run">↑</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    if (s === 0) {
      return `<div class="copilot-body single-pane">${leftPane}</div>`;
    }

    const rightPane = `
      <div class="right-artifact-pane">
        <div class="artifact-topbar">
          <div class="artifact-tab-title">
            <span>Cowork Sandbox Deliverables (Click tabs):</span>
          </div>
          <div class="artifact-actions">
            <button class="btn-outline-sm ${state.coworkPreview === "fabric" ? "active" : ""}" data-cowork-preview="fabric">Fabric IQ</button>
            <button class="btn-outline-sm ${state.coworkPreview === "excel" ? "active" : ""}" data-cowork-preview="excel">Excel Quote</button>
            <button class="btn-outline-sm ${state.coworkPreview === "ppt" ? "active" : ""}" data-cowork-preview="ppt">8-Slide PPT</button>
            <button class="btn-outline-sm ${state.coworkPreview === "comms" ? "active" : ""}" data-cowork-preview="comms">Invite &amp; Teams</button>
          </div>
        </div>
        <div class="artifact-scroll">${renderCoworkArtifactPreview()}</div>
      </div>
    `;

    return `<div class="copilot-body split-pane">${leftPane}${rightPane}</div>`;
  }

  /* ================= MODE 3: COPILOT CODE (BUILD) ================= */
  function renderCodeMode() {
    const calc = computeCalcMetrics();
    const isV2 = state.codeVersion >= 2;

    const leftPane = `
      <div class="pane-scroll" style="padding:18px 18px 14px;">
        <div class="chat-thread">
          <div class="user-turn-bubble" style="max-width:94%;font-size:13px;">
            Turn <span class="inline-chip"><img src="assets/icons/excel.png" alt="" />HarbourView_12SKU_Quote.xlsx</span> into an interactive <strong>Promo Bundle &amp; Margin Calculator</strong> web app for our HK sales reps so nobody breaks spreadsheet formulas.
          </div>

          <div class="assistant-turn" style="padding:12px 14px;">
            <div class="assistant-author">
              <img src="assets/icons/copilot-ribbon.png" alt="" />
              <span>Copilot Code · v1 Built</span>
            </div>
            <div class="assistant-prose" style="font-size:12.8px;">
              <p style="margin:0;">Built interactive 12-SKU calculator bound to <code>HarbourView_12SKU_Quote.xlsx</code> with live Rebate Tier &amp; Split-Delivery controls.</p>
            </div>
          </div>

          ${
            isV2
              ? `
                <div class="user-turn-bubble" style="max-width:94%;font-size:13px;">
                  Highlight any SKU below our <strong>18.0% floor margin</strong> in red, add a 1-click <strong>Auto-Fix Floor Margin</strong> button, and add a Quote Summary export.
                </div>
                <div class="assistant-turn" style="padding:12px 14px;">
                  <div class="assistant-author">
                    <img src="assets/icons/copilot-ribbon.png" alt="" />
                    <span>Copilot Code · v2 Guardrail Live</span>
                  </div>
                  <div class="assistant-prose" style="font-size:12.8px;">
                    <p style="margin:0;">Added real-time <strong>&lt;18.0% red row highlighting</strong>, <strong>Auto-Fix Floor Margin</strong> solver, and 1-click summary export. Ready to publish to <strong>Sales and Revenue Operations</strong>.</p>
                  </div>
                </div>
              `
              : `
                <button class="btn-primary-sm" id="btn-code-v2" style="align-self:flex-start;">
                  ✨ Run Follow-Up Prompt: Add 18% Floor-Margin Red Guardrail &amp; Auto-Fix
                </button>
              `
          }
        </div>

        <div class="composer-dock">
          <div class="composer-card ${state.composerFocused ? "focused" : ""}" style="padding:10px 12px;">
            <div class="composer-input-display ${state.composerText ? "" : "placeholder"}" style="font-size:13px;min-height:22px;margin-bottom:6px;">${
              state.composerText ||
              tr(
                "Ask a follow-up or request UI / formula changes...",
                "輸入自然語言以新增功能或修改毛利規則...",
                "输入自然语言以新增功能或修改毛利规则..."
              )
            }</div>
            <div class="composer-toolbar">
              <span style="font-size:11.5px;color:#64748b;">☁ Cloud Sandbox · Managed Runtime</span>
              <button class="send-circle-btn" id="btn-code-send" style="width:28px;height:28px;font-size:13px;">↑</button>
            </div>
          </div>
        </div>
      </div>
    `;

    const rightPane = `
      <div class="right-artifact-pane" style="position:relative;">
        <div class="artifact-topbar">
          <div class="artifact-tab-title">
            <img src="assets/icons/power-platform.png" alt="" />
            <span>Zava Promo Bundle &amp; Margin Calculator (${isV2 ? "v2 · Floor Guardrail" : "v1"})</span>
          </div>
          <div class="artifact-actions">
            ${
              isV2 && calc.belowFloorCount > 0
                ? `<button class="btn-outline-sm" id="btn-autofix-floor" style="border-color:#dc2626;color:#b91c1c;font-weight:700;">⚡ Auto-Fix ${calc.belowFloorCount} Below-Floor SKUs</button>`
                : ""
            }
            ${
              isV2
                ? `<button class="btn-outline-sm" id="btn-export-quote">${state.codeExportToast ? "✔ Copied Quote Summary" : "⇩ Export Summary"}</button>`
                : ""
            }
            <button class="btn-primary-sm" id="btn-open-publish">${state.publishedLive ? "✔ Published to Team" : "Publish"}</button>
          </div>
        </div>

        <div class="artifact-scroll">
          <div class="code-app-shell">
            <div class="kpi-strip">
              <div class="kpi-card">
                <div class="kpi-label">Net Order Value</div>
                <div class="kpi-val">${fmtHKD(calc.netRev)}</div>
                <div class="kpi-sub">12 SKUs · 3,410 total units</div>
              </div>
              <div class="kpi-card ${calc.blendedMargin >= 20 ? "kpi-ok" : ""}">
                <div class="kpi-label">Blended Margin</div>
                <div class="kpi-val">${calc.blendedMargin.toFixed(1)}%</div>
                <div class="kpi-sub">Target &ge; 20.0% Key Account</div>
              </div>
              <div class="kpi-card">
                <div class="kpi-label">Seasonal Rebate Tier</div>
                <div class="kpi-val">${state.rebatePct.toFixed(1)}%</div>
                <div class="kpi-sub">${state.rebatePct >= 2 ? "Gold Tier (Finance Sign-off)" : "Standard Tier"}</div>
              </div>
              <div class="kpi-card ${isV2 && calc.belowFloorCount > 0 ? "kpi-danger" : "kpi-ok"}">
                <div class="kpi-label">18.0% SKU Floor Check</div>
                <div class="kpi-val">${
                  isV2
                    ? calc.belowFloorCount > 0
                      ? `${calc.belowFloorCount} Alerts`
                      : "0 Alerts ✔"
                    : "Unchecked"
                }</div>
                <div class="kpi-sub">${
                  isV2
                    ? calc.belowFloorCount > 0
                      ? "Red rows breach 18% floor"
                      : "All 12 SKUs >= 18.0% floor"
                    : "Prompt v2 to add floor check"
                }</div>
              </div>
            </div>

            <div class="calc-controls-bar">
              <label>
                <strong>Rebate Tier:</strong>
                <select id="sel-rebate-tier">
                  <option value="0" ${state.rebatePct === 0 ? "selected" : ""}>Standard (0.0%)</option>
                  <option value="1.5" ${state.rebatePct === 1.5 ? "selected" : ""}>Silver (1.5%)</option>
                  <option value="2" ${state.rebatePct === 2.0 ? "selected" : ""}>Gold Promo (2.0%)</option>
                  <option value="3.5" ${state.rebatePct === 3.5 ? "selected" : ""}>Platinum (3.5%)</option>
                </select>
              </label>

              <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;">
                <input type="checkbox" id="chk-split-delivery" ${state.splitDelivery ? "checked" : ""} />
                <span><strong>Split Delivery</strong> for ZV-HM-204 (+HK$6/u Thu dock dispatch)</span>
              </label>

              <span style="color:#475569;font-size:11.5px;">Adjust Promo Discount % below to test live floor-margin guardrails</span>
            </div>

            <table class="mini-table">
              <thead>
                <tr>
                  <th>SKU</th>
                  <th>Item</th>
                  <th>Qty</th>
                  <th>List HKD</th>
                  <th>Promo Disc %</th>
                  <th>Net Line</th>
                  <th>SKU Margin</th>
                </tr>
              </thead>
              <tbody>
                ${calc.rows
                  .map(
                    (r, i) => `
                  <tr class="${isV2 && r.belowFloor ? "row-floor-warn" : ""}">
                    <td><code>${r.code}</code></td>
                    <td>
                      <div>${r.name}</div>
                      <div style="font-size:10.5px;color:#64748b;">${r.note}</div>
                    </td>
                    <td><input type="number" min="50" max="2000" step="10" value="${r.qty}" data-sku-qty="${i}" style="width:68px;padding:3px 6px;" /></td>
                    <td>HK$${r.unitPrice}</td>
                    <td>
                      <input type="range" min="0" max="10" step="0.5" value="${r.discountPct}" data-sku-disc="${i}" style="width:78px;vertical-align:middle;" />
                      <span>${r.discountPct.toFixed(1)}%</span>
                    </td>
                    <td>${fmtHKD(r.rev)}</td>
                    <td>
                      <span class="margin-pill ${isV2 && r.belowFloor ? "low" : "ok"}">
                        ${r.marginPct.toFixed(1)}% ${isV2 && r.belowFloor ? "⚠ <18%" : ""}
                      </span>
                    </td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>

        ${
          state.publishModalOpen
            ? `
              <div class="publish-modal-backdrop" id="publish-modal-backdrop">
                <div class="publish-modal">
                  <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
                    <img src="assets/icons/entra.png" alt="" style="width:26px;height:26px;" />
                    <div>
                      <div style="font-size:15px;font-weight:700;">Publish to Copilot Managed Runtime</div>
                      <div style="font-size:11.5px;color:#64748b;">Zero server setup · Entra ID &amp; Purview policies inherited</div>
                    </div>
                  </div>
                  <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:12px;font-size:12.5px;margin-bottom:14px;line-height:1.55;">
                    <div><strong>Share Group:</strong> Sales and Revenue Operations (12 HK reps)</div>
                    <div><strong>Data Binding:</strong> Read-only OBO token to <code>zava_hk_inventory_pricing</code></div>
                    <div><strong>Sensitivity Label:</strong> <code>Internal \\ Commercial</code> (Blocks external link sharing)</div>
                  </div>
                  <div style="display:flex;justify-content:flex-end;gap:8px;">
                    <button class="btn-outline-sm" id="btn-cancel-publish">Close</button>
                    <button class="btn-primary-sm" id="btn-confirm-publish">Confirm &amp; Share Live URL</button>
                  </div>
                </div>
              </div>
            `
            : ""
        }
      </div>
    `;

    return `<div class="copilot-body code-split">${leftPane}${rightPane}</div>`;
  }

  /* ================= MODE 4: COPILOT AUTOPILOT (AUTOMATE) ================= */
  function renderAutopilotMode() {
    const pendingCount =
      (state.apRebateSent ? 0 : 1) +
      (state.apCalendarConfirmed ? 0 : 1) +
      (state.apQuoteRefreshed ? 0 : 1);

    return `
      <div class="copilot-body single-pane">
        <div class="pane-scroll">
          <div class="autopilot-center">
            <div class="autopilot-hero">
              <div class="nova-avatar"><img src="assets/icons/copilot-ribbon.png" alt="Nova" style="width:30px;height:30px;" /></div>
              <div class="autopilot-identity-pill">
                <img src="assets/icons/entra.png" alt="" style="width:13px;height:13px;" />
                <span>Nova · Daniella's Autopilot (<code>${D.NOVA_UPN}</code> · Agent 365 Governed)</span>
              </div>
              <h2 class="editorial-greeting" style="margin:10px 0 6px;">
                ${tr(
                  "Morning Daniella, let's keep HarbourView moving.",
                  "早安 Daniella，HarbourView 訂單跟進已為你準備就緒。",
                  "早安 Daniella，HarbourView 订单跟进已为你准备就绪。"
                )}
              </h2>
              <p style="margin:0;font-size:13px;color:#5a5956;">
                Zero prompts typed today · Triaged 29 overnight emails &amp; Teams pings · ${pendingCount} decisions awaiting your 1-click approval
              </p>
            </div>

            <div style="display:flex;align-items:center;justify-content:space-between;">
              <strong style="font-size:13.5px;">Needs your input (${pendingCount} pending)</strong>
              ${
                pendingCount > 0
                  ? `<button class="btn-primary-sm" id="btn-ap-approve-all">✓ Approve All ${pendingCount} Ready Actions</button>`
                  : `<span style="font-size:12.5px;color:#15803d;font-weight:700;">✔ All morning follow-ups dispatched — 2:00 PM Buyer Brief Ready!</span>`
              }
            </div>

            <div class="needs-input-grid">
              <div class="autopilot-action-card ${state.apRebateSent ? "resolved" : ""}">
                <div>
                  <div style="display:flex;align-items:center;gap:7px;font-size:12px;font-weight:700;color:#475569;margin-bottom:6px;">
                    <img src="assets/icons/teams.png" alt="" style="width:16px;height:16px;" />
                    <span>FINANCE REBATE FOLLOW-UP</span>
                  </div>
                  <div style="font-size:13.5px;font-weight:700;margin-bottom:5px;">Nudge Babak Shammas (3h to cutoff)</div>
                  <div style="font-size:12px;color:#475569;line-height:1.45;">
                    2.0% Gold rebate still unsigned. Nova attached the v2 floor-margin proof (<strong>22.1% blended, 0 SKUs &lt; 18%</strong>) to a polite Teams ping.
                  </div>
                </div>
                <button class="${state.apRebateSent ? "btn-success-sm" : "btn-primary-sm"}" id="btn-ap-rebate">
                  ${state.apRebateSent ? "✔ Teams Nudge Sent to Babak" : "Send Teams Nudge"}
                </button>
              </div>

              <div class="autopilot-action-card ${state.apCalendarConfirmed ? "resolved" : ""}">
                <div>
                  <div style="display:flex;align-items:center;gap:7px;font-size:12px;font-weight:700;color:#475569;margin-bottom:6px;">
                    <img src="assets/icons/outlook.png" alt="" style="width:16px;height:16px;" />
                    <span>CALENDAR CLASH RESOLVED</span>
                  </div>
                  <div style="font-size:13.5px;font-weight:700;margin-bottom:5px;">Move Internal Sign-Off to 11:30 AM</div>
                  <div style="font-size:12px;color:#475569;line-height:1.45;">
                    Kat Larsson's Kwai Tsing container inspection clashed with 11:00 AM. Nova verified all 3 calendars and held <strong>11:30–12:00 HKT</strong>.
                  </div>
                </div>
                <button class="${state.apCalendarConfirmed ? "btn-success-sm" : "btn-primary-sm"}" id="btn-ap-calendar">
                  ${state.apCalendarConfirmed ? "✔ Rescheduled to 11:30 AM" : "Confirm 11:30 AM Slot"}
                </button>
              </div>

              <div class="autopilot-action-card ${state.apQuoteRefreshed ? "resolved" : ""}">
                <div>
                  <div style="display:flex;align-items:center;gap:7px;font-size:12px;font-weight:700;color:#475569;margin-bottom:6px;">
                    <img src="assets/icons/excel.png" alt="" style="width:16px;height:16px;" />
                    <span>06:42 AM CONTAINER ARRIVAL</span>
                  </div>
                  <div style="font-size:13.5px;font-weight:700;margin-bottom:5px;">100% Full Dispatch Now Possible</div>
                  <div style="font-size:12px;color:#475569;line-height:1.45;">
                    Kat emailed at 06:42 AM: 200 units of <code>ZV-HM-204</code> cleared customs 2 days early! Nova updated the Excel quote &amp; 2:00 PM buyer pre-call brief.
                  </div>
                </div>
                <button class="${state.apQuoteRefreshed ? "btn-success-sm" : "btn-primary-sm"}" id="btn-ap-refresh">
                  ${state.apQuoteRefreshed ? "✔ Refreshed Quote & Brief Approved" : "Approve Refreshed Package"}
                </button>
              </div>
            </div>

            <div class="activity-feed-card">
              <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
                <strong style="font-size:13px;">What's happening · Autonomous Background Log (Agent 365 Audited)</strong>
                <span style="font-size:11.5px;color:#64748b;">Persistent Memory Active</span>
              </div>
              <div class="activity-row">
                <span><img src="assets/icons/word.png" alt="" style="width:14px;vertical-align:middle;margin-right:6px;" />Updated <strong>2:00 PM HarbourView Buyer Pre-Call Brief</strong> removing split-delivery caveat after early container clearance</span>
                <span style="color:#64748b;font-size:11.5px;">06:44 AM</span>
              </div>
              <div class="activity-row">
                <span><img src="assets/icons/teams.png" alt="" style="width:14px;vertical-align:middle;margin-right:6px;" />Monitored <code>Sales and Revenue Operations</code> approval thread &amp; attached v2 floor-margin verification for Finance</span>
                <span style="color:#64748b;font-size:11.5px;">07:30 AM</span>
              </div>
              <div class="activity-row">
                <span><img src="assets/icons/outlook.png" alt="" style="width:14px;vertical-align:middle;margin-right:6px;" />Triaged 29 overnight emails — auto-filed 8 routine carrier manifests; surfaced 3 high-priority HarbourView actions</span>
                <span style="color:#64748b;font-size:11.5px;">08:00 AM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* ================= MODE 5: 4-MODE MATRIX, VIDEO THEATER & ARCHITECTURE ================= */
  function renderMatrixAndVideoHub() {
    const L = tObj();
    const chapters = [
      { id: "master", title: tr("Full End-to-End Storyline (All 4 Modes)", "端到端完整串聯演示（四種模式全流程）", "端到端完整串联演示（四种模式全流程）"), dur: "Full HD 1080p", file: `videos/copilot-productive-agent-${state.videoAudioLang}.mp4`, fallback: "videos/copilot-productive-agent-en.mp4" },
      { id: "act1", title: "Mode 1 · Copilot Chat (Assist — Context & Checklist)", dur: "Chapter 01", file: "videos/act1-chat.mp4", fallback: "videos/act1-chat.mp4" },
      { id: "act2", title: "Mode 2 · Copilot Cowork (Delegate — 5-App Package)", dur: "Chapter 02", file: "videos/act2-cowork.mp4", fallback: "videos/act2-cowork.mp4" },
      { id: "act3", title: "Mode 3 · Copilot Code (Build — Margin Calculator App)", dur: "Chapter 03", file: "videos/act3-code.mp4", fallback: "videos/act3-code.mp4" },
      { id: "act4", title: "Mode 4 · Copilot Autopilot (Automate — 24/7 Teammate)", dur: "Chapter 04", file: "videos/act4-autopilot.mp4", fallback: "videos/act4-autopilot.mp4" }
    ];

    const curChap = chapters.find((c) => c.id === state.videoChapter) || chapters[0];

    const audioSelectorHtml = D.IS_Enterprise || state.lang === "en"
      ? `
        <div class="lang-switch">
          <button class="lang-btn ${state.videoAudioLang === "en" ? "active" : ""}" data-video-audio="en">🔊 English VO</button>
          <button class="lang-btn ${state.videoAudioLang === "zh-hk" ? "active" : ""}" data-video-audio="zh-hk">🔊 Cantonese VO</button>
          <button class="lang-btn ${state.videoAudioLang === "zh-cn" ? "active" : ""}" data-video-audio="zh-cn">🔊 Mandarin VO</button>
        </div>`
      : `
        <div class="lang-switch">
          <button class="lang-btn ${state.videoAudioLang === "zh-cn" ? "active" : ""}" data-video-audio="zh-cn">🔊 普通话旁白</button>
          <button class="lang-btn ${state.videoAudioLang === "zh-hk" ? "active" : ""}" data-video-audio="zh-hk">🔊 粵語旁白</button>
          <button class="lang-btn ${state.videoAudioLang === "en" ? "active" : ""}" data-video-audio="en">🔊 English VO</button>
        </div>`;

    const enterpriseAdoptionSection = D.IS_Enterprise
      ? `
        <section class="hub-section-card">
          <p class="hub-eyebrow">ENTERPRISE ADOPTION FRAMEWORK · 4-STAGE × 15-SERVICE COPILOT ADOPTION OFFERING</p>
          <h3 class="hub-title">Mapping the 4 Copilot Modes to Enterprise Customer Transformation Journey</h3>
          <div class="arch-layers-grid">
            <div class="arch-mode-card">
              <div style="color:#38bdf8;font-size:11.5px;font-weight:700;">STAGE 1 · 0→1 LAUNCH (啟航)</div>
              <div style="font-size:15px;font-weight:700;margin:4px 0 8px;">Readiness, Purview &amp; Chat Foundation</div>
              <div style="font-size:12.5px;color:#cbd5e1;line-height:1.5;">Aligns to <strong>Mode 1 (Copilot Chat)</strong>: Tenant &amp; Purview sensitivity governance assessment, executive briefing, and frontline prompt workshops.</div>
            </div>
            <div class="arch-mode-card">
              <div style="color:#5eead4;font-size:11.5px;font-weight:700;">STAGE 2 · PILOT ACTIVATION (試點激活)</div>
              <div style="font-size:15px;font-weight:700;margin:4px 0 8px;">Multi-App Cowork Business Champions</div>
              <div style="font-size:12.5px;color:#cbd5e1;line-height:1.5;">Aligns to <strong>Mode 2 (Cowork)</strong>: High-ROI BU scenario selection (Sales, Finance, Supply Chain), Fabric IQ data grounding, and KPI baseline measurement.</div>
            </div>
            <div class="arch-mode-card">
              <div style="color:#c4b5fd;font-size:11.5px;font-weight:700;">STAGE 3 · SCALE EXPANSION (規模擴展)</div>
              <div style="font-size:15px;font-weight:700;margin:4px 0 8px;">Citizen App Building with Copilot Code</div>
              <div style="font-size:12.5px;color:#cbd5e1;line-height:1.5;">Aligns to <strong>Mode 3 (Code)</strong>: Replace fragile departmental Excel macros with Entra-governed Managed Runtime micro-apps &amp; reusable prompt/template libraries.</div>
            </div>
            <div class="arch-mode-card">
              <div style="color:#fcd34d;font-size:11.5px;font-weight:700;">STAGE 4 · ENTERPRISE AUTOPILOT (規模化轉型)</div>
              <div style="font-size:15px;font-weight:700;margin:4px 0 8px;">Agent 365 CoE &amp; USL+UBB FinOps</div>
              <div style="font-size:12.5px;color:#cbd5e1;line-height:1.5;">Aligns to <strong>Mode 4 (Autopilot)</strong>: Microsoft 365 E7 + Agent 365 identity lifecycle, DLP/Audit for autonomous agents, and hybrid USL + UBB consumption governance.</div>
            </div>
          </div>
        </section>
      `
      : "";

    return `
      <div class="architecture-hub-view">
        <section class="hub-section-card">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
            <div>
              <p class="hub-eyebrow">${L.videoEyebrow}</p>
              <h2 class="hub-title">${L.videoTitle}</h2>
            </div>
            ${audioSelectorHtml}
          </div>

          <div class="video-theater-grid">
            <div class="video-player-frame">
              <video id="hub-video-player" controls preload="metadata" src="${curChap.file}"></video>
            </div>
            <div class="chapter-playlist">
              ${chapters
                .map(
                  (c) => `
                <button class="chapter-btn ${state.videoChapter === c.id ? "active" : ""}" data-video-chap="${c.id}">
                  <div style="font-size:11px;color:#5eead4;font-weight:700;">${c.dur}</div>
                  <div style="font-size:13.5px;font-weight:700;margin-top:2px;">${c.title}</div>
                </button>`
                )
                .join("")}
              <div style="padding:10px 12px;border-radius:10px;background:rgba(15,23,42,0.55);border:1px solid rgba(148,163,184,0.2);font-size:12px;color:#94a3b8;line-height:1.5;">
                💡 Tip: Switch to tabs <strong>1–4</strong> in the top bar anytime to click through the live interactive Copilot shell yourself!
              </div>
            </div>
          </div>
        </section>

        <section class="hub-section-card">
          <p class="hub-eyebrow">${L.matrixEyebrow}</p>
          <h3 class="hub-title">${L.matrixTitle}</h3>
          <div class="table-scroll-wrap">
            <table class="matrix-table">
            <thead>
              <tr>
                <th>Dimension</th>
                <th>1 · Copilot Chat (Assist)</th>
                <th>2 · Copilot Cowork (Delegate)</th>
                <th>3 · Copilot Code (Build)</th>
                <th>4 · Autopilot (Automate)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Trigger &amp; Interaction</strong></td>
                <td>Synchronous turn-by-turn Q&amp;A + side-by-side Copilot Pages / Word co-editing</td>
                <td>Goal-driven multi-step prompt; executes asynchronously across M365 apps</td>
                <td>Conversational vibe-coding split-pane; builds live web apps &amp; workflows</td>
                <td>Always-on event-driven (24/7 inbox, calendar &amp; Teams monitoring — zero prompt)</td>
              </tr>
              <tr>
                <td><strong>Execution Runtime</strong></td>
                <td>In-context M365 Graph + Work IQ grounding</td>
                <td>Isolated cloud sandbox orchestrating Excel, PPT, Word, Outlook, Teams &amp; Fabric IQ</td>
                <td>Copilot Managed Runtime (sandboxed React/Python web app + Entra OBO connectors)</td>
                <td>Dedicated cloud agent workspace with own <strong>Entra Agent ID (Agent 365)</strong> &amp; persistent memory</td>
              </tr>
              <tr>
                <td><strong>Frontline Sweet Spot</strong></td>
                <td>Catch up on 14 emails + 45m meeting &amp; draft a checklist in 30 seconds</td>
                <td>Assemble a 12-SKU Excel quote + 8-slide customer deck + sign-off invite in one go</td>
                <td>Turn fragile v5 Excel calculators into team-shared margin guardrail apps without IT tickets</td>
                <td>Overnight inbox triage, Finance sign-off nudges, clash resolution &amp; pre-call brief updates</td>
              </tr>
              <tr>
                <td><strong>Human-in-the-Loop</strong></td>
                <td>User reviews &amp; edits inline before sharing</td>
                <td>Mandatory Approval Card before sending external emails or Teams posts</td>
                <td>Creator previews &amp; tests guardrails before clicking <code>Publish</code> to Entra group</td>
                <td><code>Needs your input</code> queue holds outbound nudges &amp; revised quotes for 1-click sign-off</td>
              </tr>
              <tr>
                <td><strong>Commercial Model</strong></td>
                <td>Included in <strong>M365 Copilot USL</strong> (Per-Seat)</td>
                <td><strong>USL Baseline + UBB</strong> elastic cloud execution metering</td>
                <td><strong>USL + UBB</strong> Managed Runtime compute metering</td>
                <td><strong>M365 E7 / Agent 365 + UBB</strong> autonomous run capacity</td>
              </tr>
            </tbody>
          </table>
          </div>
        </section>

        ${enterpriseAdoptionSection}

        <section class="hub-section-card">
          <p class="hub-eyebrow">${L.archEyebrow}</p>
          <h3 class="hub-title">${L.archTitle}</h3>
          <div class="sso-grid">
            <a class="sso-link-card" href="https://m365.cloud.microsoft/?domain_hint=${D.TENANT_DOMAIN}" target="_blank" rel="noopener noreferrer">
              <img src="assets/icons/copilot-ribbon.png" alt="" />
              <div>
                <div style="font-size:13px;font-weight:700;">Microsoft 365 Copilot</div>
                <div style="font-size:11px;color:#94a3b8;">m365.cloud.microsoft · Unified Shell</div>
              </div>
            </a>
            <a class="sso-link-card" href="https://entra.microsoft.com/" target="_blank" rel="noopener noreferrer">
              <img src="assets/icons/entra.png" alt="" />
              <div>
                <div style="font-size:13px;font-weight:700;">Microsoft Entra &amp; Agent 365</div>
                <div style="font-size:11px;color:#94a3b8;">50 E7 Seats · Agent ID Governance</div>
              </div>
            </a>
            <a class="sso-link-card" href="https://app.fabric.microsoft.com/" target="_blank" rel="noopener noreferrer">
              <img src="assets/icons/fabric.png" alt="" />
              <div>
                <div style="font-size:13px;font-weight:700;">Microsoft Fabric IQ</div>
                <div style="font-size:11px;color:#94a3b8;">zava_hk_inventory_pricing Ontology</div>
              </div>
            </a>
            <a class="sso-link-card" href="https://purview.microsoft.com/" target="_blank" rel="noopener noreferrer">
              <img src="assets/icons/purview.png" alt="" />
              <div>
                <div style="font-size:13px;font-weight:700;">Microsoft Purview</div>
                <div style="font-size:11px;color:#94a3b8;">DLP &amp; Audit for Agents</div>
              </div>
            </a>
          </div>
        </section>
      </div>
    `;
  }

  /* ================= RENDER COPILOT TOP BAR & FULL SHELL ================= */
  function renderCopilotMainHeader() {
    const modeBadge =
      state.tab === "code"
        ? `<span class="work-iq-badge">Work IQ</span><span class="frontier-badge">FRONTIER · CODE</span>`
        : state.tab === "autopilot"
        ? `<span class="work-iq-badge">Autopilot · Agent 365</span><span class="frontier-badge">EXTENDED PREVIEW</span>`
        : state.tab === "cowork"
        ? `<span class="work-iq-badge">Work IQ + Fabric IQ</span><span class="model-selector-pill">Auto Medium · Model Council ⌄</span>`
        : `<span class="work-iq-badge">Work IQ</span><span class="model-selector-pill">Auto ⌄</span>`;

    return `
      <div class="copilot-header">
        <div class="header-left-pills">${modeBadge}</div>
        <div class="header-right-trust">
          <span class="tenant-chip">
            <img src="assets/icons/entra.png" alt="" />
            <span>Zava HK · ${D.TENANT_DOMAIN}</span>
          </span>
          <span class="purview-chip">
            <img src="assets/icons/shield-check.png" alt="" />
            <span>Purview: Internal \\ Commercial</span>
          </span>
        </div>
      </div>
    `;
  }

  function render() {
    const root = document.getElementById("app-root");
    if (!root) return;

    const topbarHtml = renderStageTopbar();

    if (state.tab === "matrix" && !IS_CINEMA) {
      root.innerHTML = `${topbarHtml}${renderMatrixAndVideoHub()}`;
      bindEvents();
      return;
    }

    let bodyContent = "";
    if (state.tab === "chat") bodyContent = renderChatMode();
    else if (state.tab === "cowork") bodyContent = renderCoworkMode();
    else if (state.tab === "code") bodyContent = renderCodeMode();
    else bodyContent = renderAutopilotMode();

    root.innerHTML = `
      ${topbarHtml}
      <div class="m365-shell-wrap">
        <div class="m365-shell">
          ${renderCopilotSidebar()}
          <main class="copilot-main">
            ${renderCopilotMainHeader()}
            ${bodyContent}
            <footer class="copilot-approved-footer">
              <span>Enterprise Data Protection · Zero training on tenant data · Entra OBO RBAC enforced</span>
              <span>Approved by <strong>Microsoft</strong> · Microsoft 365 Copilot Unified Agent</span>
            </footer>
          </main>
        </div>
      </div>
    `;

    bindEvents();
  }

  /* ================= INTERACTIVE EVENT BINDINGS ================= */
  function bindEvents() {
    document.querySelectorAll("[data-stage-tab]").forEach((el) => {
      el.addEventListener("click", () => {
        const nextTab = el.getAttribute("data-stage-tab");
        state.tab = nextTab;
        if (nextTab === "chat" && state.chatStage === 0) state.chatStage = 2;
        if (nextTab === "cowork" && state.coworkStage === 0) state.coworkStage = 5;
        render();
      });
    });

    document.querySelectorAll("[data-surface]").forEach((el) => {
      el.addEventListener("click", () => {
        const s = el.getAttribute("data-surface");
        state.tab = s === "code" ? "code" : s === "autopilot" ? "autopilot" : "chat";
        if (state.tab === "chat" && state.chatStage === 0) state.chatStage = 2;
        render();
      });
    });

    document.querySelectorAll("[data-lang]").forEach((el) => {
      el.addEventListener("click", () => {
        const l = el.getAttribute("data-lang");
        if (D.I18N[l]) {
          state.lang = l;
          state.checklist = JSON.parse(JSON.stringify(D.I18N[l].checklistItems));
          render();
        }
      });
    });

    document.querySelectorAll("[data-check-idx]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        const idx = Number(el.getAttribute("data-check-idx"));
        if (state.checklist[idx]) {
          state.checklist[idx].done = !state.checklist[idx].done;
          render();
        }
      });
    });

    const btnChatRun = document.getElementById("btn-chat-run");
    if (btnChatRun) {
      btnChatRun.addEventListener("click", () => {
        state.chatStage = 2;
        state.composerText = "";
        render();
      });
    }

    document.querySelectorAll("[data-cowork-preview]").forEach((el) => {
      el.addEventListener("click", () => {
        state.coworkPreview = el.getAttribute("data-cowork-preview");
        render();
      });
    });

    const btnCoworkApprove = document.getElementById("btn-cowork-approve");
    if (btnCoworkApprove) {
      btnCoworkApprove.addEventListener("click", () => {
        state.coworkApproved = true;
        state.coworkPreview = "comms";
        render();
      });
    }

    const btnCodeV2 = document.getElementById("btn-code-v2");
    if (btnCodeV2) {
      btnCodeV2.addEventListener("click", () => {
        state.codeVersion = 2;
        render();
      });
    }

    const selRebate = document.getElementById("sel-rebate-tier");
    if (selRebate) {
      selRebate.addEventListener("change", (e) => {
        state.rebatePct = Number(e.target.value);
        render();
      });
    }

    const chkSplit = document.getElementById("chk-split-delivery");
    if (chkSplit) {
      chkSplit.addEventListener("change", (e) => {
        state.splitDelivery = e.target.checked;
        render();
      });
    }

    document.querySelectorAll("[data-sku-qty]").forEach((el) => {
      el.addEventListener("change", (e) => {
        const idx = Number(el.getAttribute("data-sku-qty"));
        state.skus[idx].qty = Math.max(10, Number(e.target.value) || 100);
        render();
      });
    });

    document.querySelectorAll("[data-sku-disc]").forEach((el) => {
      el.addEventListener("input", (e) => {
        const idx = Number(el.getAttribute("data-sku-disc"));
        state.skus[idx].discountPct = Number(e.target.value);
        render();
      });
    });

    const btnAutoFix = document.getElementById("btn-autofix-floor");
    if (btnAutoFix) {
      btnAutoFix.addEventListener("click", autoFixFloorMargins);
    }

    const btnExport = document.getElementById("btn-export-quote");
    if (btnExport) {
      btnExport.addEventListener("click", () => {
        state.codeExportToast = true;
        render();
      });
    }

    const btnOpenPub = document.getElementById("btn-open-publish");
    if (btnOpenPub) {
      btnOpenPub.addEventListener("click", () => {
        state.publishModalOpen = true;
        render();
      });
    }

    const btnCancelPub = document.getElementById("btn-cancel-publish");
    if (btnCancelPub) {
      btnCancelPub.addEventListener("click", () => {
        state.publishModalOpen = false;
        render();
      });
    }

    const btnConfirmPub = document.getElementById("btn-confirm-publish");
    if (btnConfirmPub) {
      btnConfirmPub.addEventListener("click", () => {
        state.publishModalOpen = false;
        state.publishedLive = true;
        render();
      });
    }

    const btnApRebate = document.getElementById("btn-ap-rebate");
    if (btnApRebate) {
      btnApRebate.addEventListener("click", () => {
        state.apRebateSent = true;
        render();
      });
    }

    const btnApCal = document.getElementById("btn-ap-calendar");
    if (btnApCal) {
      btnApCal.addEventListener("click", () => {
        state.apCalendarConfirmed = true;
        render();
      });
    }

    const btnApRef = document.getElementById("btn-ap-refresh");
    if (btnApRef) {
      btnApRef.addEventListener("click", () => {
        state.apQuoteRefreshed = true;
        render();
      });
    }

    const btnApAll = document.getElementById("btn-ap-approve-all");
    if (btnApAll) {
      btnApAll.addEventListener("click", () => {
        state.apRebateSent = true;
        state.apCalendarConfirmed = true;
        state.apQuoteRefreshed = true;
        render();
      });
    }

    document.querySelectorAll("[data-video-chap]").forEach((el) => {
      el.addEventListener("click", () => {
        state.videoChapter = el.getAttribute("data-video-chap");
        render();
        const v = document.getElementById("hub-video-player");
        if (v) v.play().catch(() => {});
      });
    });

    document.querySelectorAll("[data-video-audio]").forEach((el) => {
      el.addEventListener("click", () => {
        state.videoAudioLang = el.getAttribute("data-video-audio");
        state.videoChapter = "master";
        render();
      });
    });
  }

  /* ================= CINEMA OVERLAYS & PLAYWRIGHT RECORDING CONTROLLER ================= */
  function ensureCinemaLayers() {
    if (!document.getElementById("chapter-card-overlay")) {
      const ov = document.createElement("div");
      ov.id = "chapter-card-overlay";
      ov.className = "chapter-card-overlay";
      document.body.appendChild(ov);
    }
    if (!document.getElementById("cinema-cursor")) {
      const cur = document.createElement("div");
      cur.id = "cinema-cursor";
      cur.className = "cinema-cursor";
      cur.innerHTML = `<svg viewBox="0 0 28 28" width="26" height="26"><path d="M5 3L23 13.5L14.5 15.8L10.5 24L5 3Z" fill="#111827" stroke="#ffffff" stroke-width="2" stroke-linejoin="round"/></svg>`;
      document.body.appendChild(cur);
    }
    if (!document.getElementById("cinema-subtitle-bar")) {
      const sb = document.createElement("div");
      sb.id = "cinema-subtitle-bar";
      sb.className = "cinema-subtitle-bar";
      sb.innerHTML = `<div class="cinema-sub-zh" id="cinema-sub-zh"></div><div class="cinema-sub-en" id="cinema-sub-en"></div>`;
      document.body.appendChild(sb);
    }
  }

  window.CopilotCinema = {
    setSubtitle(zhText, enText) {
      ensureCinemaLayers();
      const z = document.getElementById("cinema-sub-zh");
      const e = document.getElementById("cinema-sub-en");
      if (z) z.textContent = zhText || "";
      if (e) e.textContent = enText || "";
    },
    setState(patch) {
      Object.assign(state, patch);
      render();
    },
    getState() {
      return JSON.parse(JSON.stringify(state));
    },
    autoFixFloor() {
      autoFixFloorMargins();
    },
    showChapterCard(cardKey) {
      ensureCinemaLayers();
      const c = D.CHAPTER_CARDS[cardKey];
      const ov = document.getElementById("chapter-card-overlay");
      if (!c || !ov) return;
      ov.innerHTML = `
        <div class="chapter-card-kicker">
          <img src="assets/icons/copilot-ribbon.png" alt="" style="width:22px;height:22px;" />
          <span>${c.kicker}</span>
        </div>
        <h1 class="chapter-card-title">${c.title}</h1>
        <p class="chapter-card-sub">${c.sub}</p>
        <div class="chapter-card-pills">
          ${c.pills
            .map(
              (p) =>
                `<span class="chapter-pill"><img src="assets/icons/${p.icon}" alt="" /><span>${p.text}</span></span>`
            )
            .join("")}
        </div>
      `;
      ov.classList.add("visible");
    },
    hideChapterCard() {
      const ov = document.getElementById("chapter-card-overlay");
      if (ov) ov.classList.remove("visible");
    },
    async moveCursorTo(selector, doClick = false) {
      ensureCinemaLayers();
      const cur = document.getElementById("cinema-cursor");
      const target = document.querySelector(selector);
      if (!cur || !target) return;
      const rect = target.getBoundingClientRect();
      const x = Math.round(rect.left + Math.min(rect.width * 0.52, 90));
      const y = Math.round(rect.top + rect.height * 0.52);
      cur.classList.add("active");
      cur.style.transform = `translate(${x}px, ${y}px)`;
      await new Promise((r) => setTimeout(r, 560));
      if (doClick) {
        cur.classList.add("clicking");
        await new Promise((r) => setTimeout(r, 320));
        cur.classList.remove("clicking");
      }
    },
    hideCursor() {
      const cur = document.getElementById("cinema-cursor");
      if (cur) cur.classList.remove("active");
    },
    async typeComposer(text, totalMs = 1800) {
      state.composerFocused = true;
      state.composerText = "";
      render();
      const steps = 18;
      const stepWait = Math.max(30, Math.floor(totalMs / steps));
      for (let i = 1; i <= steps; i++) {
        const len = Math.round((text.length * i) / steps);
        state.composerText = text.slice(0, len);
        const disp = document.querySelector(".composer-input-display");
        if (disp) {
          disp.classList.remove("placeholder");
          disp.textContent = state.composerText;
        }
        await new Promise((r) => setTimeout(r, stepWait));
      }
    }
  };

  ensureCinemaLayers();
  render();
})();

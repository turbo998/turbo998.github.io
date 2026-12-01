/* Microsoft Copilot Unified Productive Agent Workbench Engine
   Interactive Stage Console + Deterministic ?cinema=1 1080p Recording Controller */

(function () {
  const D = window.WORKBENCH_DATA;
  const params = new URLSearchParams(window.location.search);
  const IS_CINEMA = params.get("cinema") === "1";
  const docLang = document.documentElement && document.documentElement.dataset ? document.documentElement.dataset.defaultLang : "";
  const rawLang = String(params.get("lang") || docLang || window.WORKBENCH_DEFAULT_LANG || window.DEFAULT_LANG || (D.IS_PARTNER ? "en" : "zh-cn")).trim().toLowerCase();
  const INITIAL_LANG = rawLang === "zh" || rawLang === "zh-hans" ? "zh-cn" : (rawLang === "zh-tw" || rawLang === "zh-hant" ? "zh-hk" : rawLang);
  const VALID_TABS = ["brief", "chat", "cowork", "code", "autopilot", "matrix"];
  const rawMode = params.get("mode");
  const INITIAL_TAB = VALID_TABS.includes(rawMode) ? rawMode : (IS_CINEMA ? "chat" : "brief");

  if (IS_CINEMA) {
    document.body.classList.add("cinema-mode");
  }

  const state = {
    lang: D.I18N[INITIAL_LANG] ? INITIAL_LANG : "en",
    tab: INITIAL_TAB, // brief | chat | cowork | code | autopilot | matrix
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
    videoAudioLang: D.IS_PARTNER ? "en" : (INITIAL_LANG === "en" ? "en" : (INITIAL_LANG === "zh-hk" ? "zh-hk" : "zh-cn"))
  };

  function tObj() {
    return D.I18N[state.lang] || D.I18N.en;
  }

  function briefObj() {
    return (D.SCENARIO_BRIEF && (D.SCENARIO_BRIEF[state.lang] || D.SCENARIO_BRIEF.en)) || null;
  }

  function escHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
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
    const tabsHtml = ["brief", "chat", "cowork", "code", "autopilot", "matrix"]
      .map((id) => {
        const meta = L.tabs[id];
        if (!meta) return "";
        return `<button class="stage-tab ${state.tab === id ? "active" : ""}" data-stage-tab="${id}">
          <span>${escHtml(meta.label)}</span>
          <span class="mode-verb">${escHtml(meta.verb)}</span>
        </button>`;
      })
      .join("");

    const langButtons = D.IS_PARTNER
      ? [
          { id: "en", text: "EN" },
          { id: "zh-hk", text: "繁體 (HK)" },
          { id: "zh-cn", text: "简体" }
        ]
      : [
          { id: "zh-cn", text: "简体" },
          { id: "zh-hk", text: "繁體" },
          { id: "en", text: "EN" }
        ];

    const hubHref = state.lang === "en" ? "../../../diamond.html" : "../../../zh-diamond.html";
    const backLinkHtml = !D.IS_PARTNER
      ? `<a class="stage-backlink" href="${hubHref}">${escHtml(L.backToHub)}</a>`
      : "";

    const curMeta = L.tabs[state.tab] || L.tabs.chat;
    const curCue = L.cues[state.tab] || L.cues.chat;
    const quickBriefBtn =
      state.tab !== "brief"
        ? `<button class="cue-brief-btn" data-stage-tab="brief">📋 ${tr("Scenario & Workflow", "業務場景與工作流", "业务场景与工作流")}</button>`
        : "";

    return `
      <header class="stage-topbar">
        <div class="stage-brand">
          ${backLinkHtml}
          <img src="assets/icons/copilot-ribbon.png" alt="Microsoft Copilot" />
          <div>
            <h1 class="stage-brand-title" style="margin:0;">${escHtml(L.brandTitle)}</h1>
            <div class="stage-brand-sub">${escHtml(L.brandSub)}</div>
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
        <div><strong>${escHtml(curMeta.verb)}:</strong> ${escHtml(curCue)}</div>
        <div class="cue-right-group">
          ${quickBriefBtn}
          <span class="presenter-cue-badge">${escHtml(L.cueBadge)}</span>
        </div>
      </div>
    `;
  }

  /* ================= MODE 0: PRE-DEMO SCENARIO BRIEFING & WORKFLOW DIAGRAM ================= */
  function renderRoleWorkflowSvg(B) {
    const S = B.svg;
    const colX = [208, 502, 796, 1090];
    const colW = 272;
    const centerXs = colX.map((x) => x + colW / 2);
    const modeColors = [
      { stroke: "#38bdf8", fill: "#0c2544", badgeBg: "#0369a1", text: "#7dd3fc" },
      { stroke: "#2dd4bf", fill: "#0b2a37", badgeBg: "#0f766e", text: "#5eead4" },
      { stroke: "#c084fc", fill: "#211844", badgeBg: "#6d28d9", text: "#d8b4fe" },
      { stroke: "#fbbf24", fill: "#2b2113", badgeBg: "#b45309", text: "#fde68a" }
    ];
    const roleIcons = ["outlook.png", "teams.png", "power-platform.png", "outlook.png"];
    const dataIcons = ["m365.png", "fabric.png", "power-platform.png", "copilot-studio.png"];

    const govPills = [
      tr("Entra User OBO + Purview Label", "Entra 用戶 OBO + 敏感度標籤", "Entra 用户 OBO + 敏感度标签"),
      tr("Mandatory Outbound HITL Gate", "外發強制人工審批閘口", "外发强制人工审批闸口"),
      tr("Managed Runtime · 12 HK Reps RBAC", "受管運行時 · 12 位銷售權限", "受管运行时 · 12 位销售权限"),
      tr("Entra Agent ID + Hybrid USL/UBB", "獨立 Agent ID + USL/UBB 計量", "独立 Agent ID + USL/UBB 计量")
    ];

    const roleCardsSvg = S.roleNodes
      .map((r, i) => {
        const x = colX[i];
        return `
          <g transform="translate(${x}, 64)">
            <rect width="${colW}" height="96" rx="11" fill="#10203d" stroke="rgba(148,163,184,0.34)" stroke-width="1.2" />
            <image href="assets/icons/${roleIcons[i]}" x="12" y="12" width="20" height="20" />
            <text x="38" y="27" fill="#f8fafc" font-size="12.5" font-weight="800">${escHtml(r.title)}</text>
            <text x="14" y="54" fill="#cbd5e1" font-size="11.5" font-weight="600">${escHtml(r.line1)}</text>
            <text x="14" y="76" fill="#93c5fd" font-size="11" font-weight="700">${escHtml(r.line2)}</text>
          </g>
        `;
      })
      .join("");

    const modeCardsSvg = S.modeNodes
      .map((m, i) => {
        const x = colX[i];
        const c = modeColors[i];
        return `
          <g class="svg-stage-node" data-stage-tab="${m.tab}" transform="translate(${x}, 189)">
            <rect width="${colW}" height="158" rx="13" fill="${c.fill}" stroke="${c.stroke}" stroke-width="1.8" />
            <rect x="12" y="11" width="${colW - 24}" height="22" rx="6" fill="${c.badgeBg}" opacity="0.9" />
            <text x="20" y="26" fill="#ffffff" font-size="10.2" font-weight="800" letter-spacing="0.4">${escHtml(m.kicker)}</text>
            <text x="14" y="54" fill="#ffffff" font-size="13.4" font-weight="800">${escHtml(m.title)}</text>
            <text x="14" y="79" fill="#e2e8f0" font-size="11.4">${escHtml(m.line1)}</text>
            <text x="14" y="99" fill="#cbd5e1" font-size="11.2">${escHtml(m.line2)}</text>
            <rect x="12" y="116" width="${colW - 24}" height="28" rx="7" fill="rgba(8,18,37,0.78)" stroke="${c.stroke}" stroke-opacity="0.55" stroke-width="1" />
            <text x="22" y="134" fill="${c.text}" font-size="11" font-weight="700">🛡 ${escHtml(m.gate)}</text>
          </g>
        `;
      })
      .join("");

    const dataCardsSvg = S.dataNodes
      .map((d, i) => {
        const x = colX[i];
        return `
          <g transform="translate(${x}, 377)">
            <rect width="${colW}" height="92" rx="11" fill="#0d1d38" stroke="rgba(94,234,212,0.3)" stroke-width="1.2" />
            <image href="assets/icons/${dataIcons[i]}" x="12" y="14" width="20" height="20" />
            <text x="38" y="29" fill="#5eead4" font-size="12.2" font-weight="800">${escHtml(d.title)}</text>
            <text x="14" y="58" fill="#cbd5e1" font-size="11.3" font-weight="600">${escHtml(d.sub)}</text>
          </g>
        `;
      })
      .join("");

    const verticalConnectorsSvg = centerXs
      .map(
        (cx) => `
        <line x1="${cx}" y1="160" x2="${cx}" y2="187" stroke="#60a5fa" stroke-width="1.7" stroke-dasharray="3 3" marker-end="url(#wf-arrow-blue)" />
        <line x1="${cx}" y1="347" x2="${cx}" y2="375" stroke="#2dd4bf" stroke-width="1.7" stroke-dasharray="3 3" marker-end="url(#wf-arrow-teal)" />
        <line x1="${cx}" y1="469" x2="${cx}" y2="494" stroke="#a78bfa" stroke-width="1.5" stroke-dasharray="3 3" />
      `
      )
      .join("");

    const horizontalArrowsSvg = [0, 1, 2]
      .map((i) => {
        const x1 = colX[i] + colW + 2;
        const x2 = colX[i + 1] - 4;
        return `<line x1="${x1}" y1="268" x2="${x2}" y2="268" stroke="#93c5fd" stroke-width="2.4" marker-end="url(#wf-arrow-blue)" />`;
      })
      .join("");

    const govSubPillsSvg = colX
      .map(
        (x, i) => `
        <g transform="translate(${x + 10}, 538)">
          <rect width="${colW - 20}" height="26" rx="6" fill="rgba(15,23,42,0.82)" stroke="rgba(167,139,250,0.38)" stroke-width="1" />
          <text x="${(colW - 20) / 2}" y="17" text-anchor="middle" fill="#e9d5ff" font-size="10.8" font-weight="700">${escHtml(govPills[i])}</text>
        </g>
      `
      )
      .join("");

    return `
      <div class="workflow-svg-wrap">
        <svg viewBox="0 0 1380 592" role="img" aria-label="${escHtml(B.diagramTitle)}">
          <defs>
            <marker id="wf-arrow-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#60a5fa" />
            </marker>
            <marker id="wf-arrow-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#2dd4bf" />
            </marker>
          </defs>

          <!-- Background Canvas -->
          <rect x="2" y="2" width="1376" height="588" rx="14" fill="#071022" stroke="rgba(148,163,184,0.22)" />

          <!-- Top Title Strip -->
          <rect x="16" y="12" width="1348" height="34" rx="8" fill="#0e2040" stroke="rgba(96,165,250,0.32)" />
          <image href="assets/icons/copilot-ribbon.png" x="28" y="19" width="20" height="20" />
          <text x="56" y="34" fill="#f8fafc" font-size="11.8" font-weight="800" letter-spacing="0.4">${escHtml(S.headerTitle)}</text>
          <text x="1350" y="34" text-anchor="end" fill="#5eead4" font-size="11" font-weight="800">${escHtml(S.headerRight)}</text>

          <!-- Swimlane Backgrounds -->
          <rect x="16" y="56" width="1348" height="112" rx="11" fill="rgba(15,29,56,0.52)" stroke="rgba(148,163,184,0.16)" />
          <rect x="16" y="180" width="1348" height="176" rx="11" fill="rgba(17,36,68,0.68)" stroke="rgba(96,165,250,0.25)" />
          <rect x="16" y="368" width="1348" height="110" rx="11" fill="rgba(13,29,54,0.56)" stroke="rgba(45,212,191,0.2)" />
          <rect x="16" y="490" width="1348" height="88" rx="11" fill="rgba(26,20,56,0.58)" stroke="rgba(167,139,250,0.28)" />

          <!-- Left Swimlane Headers -->
          <g transform="translate(26, 72)">
            <text x="0" y="20" fill="#93c5fd" font-size="11.5" font-weight="800">${escHtml(S.lanes[0].title)}</text>
            <text x="0" y="42" fill="#94a3b8" font-size="10.8">${escHtml(S.lanes[0].sub)}</text>
          </g>
          <g transform="translate(26, 214)">
            <image href="assets/icons/copilot-ribbon.png" x="0" y="0" width="22" height="22" />
            <text x="0" y="40" fill="#5eead4" font-size="11.8" font-weight="800">${escHtml(S.lanes[1].title)}</text>
            <text x="0" y="60" fill="#cbd5e1" font-size="10.8">${escHtml(S.lanes[1].sub)}</text>
          </g>
          <g transform="translate(26, 386)">
            <image href="assets/icons/fabric.png" x="0" y="0" width="20" height="20" />
            <text x="0" y="36" fill="#5eead4" font-size="11.5" font-weight="800">${escHtml(S.lanes[2].title)}</text>
            <text x="0" y="55" fill="#94a3b8" font-size="10.8">${escHtml(S.lanes[2].sub)}</text>
          </g>
          <g transform="translate(26, 502)">
            <image href="assets/icons/purview.png" x="0" y="0" width="20" height="20" />
            <text x="0" y="35" fill="#d8b4fe" font-size="11.5" font-weight="800">${escHtml(S.lanes[3].title)}</text>
            <text x="0" y="53" fill="#cbd5e1" font-size="10.6">${escHtml(S.lanes[3].sub)}</text>
          </g>

          <!-- Connectors -->
          ${verticalConnectorsSvg}
          ${horizontalArrowsSvg}

          <!-- Swimlane 1, 2, 3 Nodes -->
          ${roleCardsSvg}
          ${modeCardsSvg}
          ${dataCardsSvg}

          <!-- Swimlane 4 Governance Banner -->
          <rect x="208" y="498" width="1154" height="72" rx="10" fill="rgba(18,16,44,0.82)" stroke="rgba(167,139,250,0.4)" />
          <image href="assets/icons/m365.png" x="222" y="508" width="18" height="18" />
          <image href="assets/icons/entra.png" x="244" y="508" width="18" height="18" />
          <image href="assets/icons/purview.png" x="266" y="508" width="18" height="18" />
          <text x="292" y="522" fill="#f8fafc" font-size="10.8" font-weight="700">${escHtml(S.govBanner)}</text>
          ${govSubPillsSvg}
        </svg>
      </div>
    `;
  }

  function renderScenarioBriefing() {
    const B = briefObj();
    const L = tObj();
    if (!B) return "";

    const inlineLangSwitchHtml = `
      <div class="lang-switch" aria-label="Briefing Language">
        <button class="lang-btn ${state.lang === "zh-cn" ? "active" : ""}" data-lang="zh-cn">简体中文</button>
        <button class="lang-btn ${state.lang === "zh-hk" ? "active" : ""}" data-lang="zh-hk">繁體中文 (HK)</button>
        <button class="lang-btn ${state.lang === "en" ? "active" : ""}" data-lang="en">English</button>
      </div>
    `;

    const kpisHtml = B.kpis
      .map(
        (k) => `
        <div class="brief-kpi-box">
          <div class="brief-kpi-label">${escHtml(k.label)}</div>
          <div class="brief-kpi-val">${escHtml(k.val)}</div>
          <div class="brief-kpi-sub">${escHtml(k.sub)}</div>
        </div>
      `
      )
      .join("");

    const rolesHtml = B.roles
      .map(
        (r) => `
        <article class="brief-role-card">
          <div>
            <div class="brief-role-top">
              <div class="brief-role-ident">
                <div class="brief-role-avatar ${escHtml(r.accent)}">${escHtml(r.code)}</div>
                <div>
                  <span class="brief-role-badge">${escHtml(r.badge)}</span>
                  <div class="brief-role-name">${escHtml(r.name)}</div>
                  <div class="brief-role-org">${escHtml(r.org)}</div>
                </div>
              </div>
              <div class="brief-role-icons">
                ${r.icons.map((ic) => `<img src="assets/icons/${ic}" alt="" />`).join("")}
              </div>
            </div>
            <p class="brief-role-duty" style="margin:10px 0 0;">${escHtml(r.duty)}</p>
          </div>
          <div class="brief-role-stage">↳ ${escHtml(r.stages)}</div>
        </article>
      `
      )
      .join("");

    const scenariosHtml = B.scenarios
      .map(
        (s, idx) => `
        <article class="brief-scenario-card ${escHtml(s.accent)} ${idx === 4 ? "span-full" : ""}">
          <div>
            <div class="brief-scen-head">
              <div class="brief-scen-pills">
                <span class="brief-scen-num">${escHtml(s.num)}</span>
                <span class="brief-scen-mode">${escHtml(s.mode)}</span>
                <span class="brief-scen-verb">${escHtml(s.verb)}</span>
              </div>
              <div class="brief-role-icons">
                ${s.icons.map((ic) => `<img src="assets/icons/${ic}" alt="" />`).join("")}
              </div>
            </div>
            <h3 class="brief-scen-title">${escHtml(s.title)}</h3>
            <div class="brief-scen-rows">
              <div class="brief-scen-row">
                <strong>${escHtml(B.labels.roles)}</strong>
                <span>${escHtml(s.roles)}</span>
              </div>
              <div class="brief-scen-row">
                <strong>${escHtml(B.labels.pain)}</strong>
                <span>${escHtml(s.pain)}</span>
              </div>
              <div class="brief-scen-row">
                <strong>${escHtml(B.labels.flow)}</strong>
                <span>${escHtml(s.flow)}</span>
              </div>
              <div class="brief-scen-row">
                <strong>${escHtml(B.labels.hitl)}</strong>
                <span>${escHtml(s.hitl)}</span>
              </div>
            </div>
          </div>
          <div class="brief-scen-foot">
            <span class="brief-scen-outcome">✦ ${escHtml(B.labels.outcome)}: ${escHtml(s.outcome)}</span>
            <button class="brief-scen-launch" data-stage-tab="${escHtml(s.tab)}">${escHtml(s.cta)}</button>
          </div>
        </article>
      `
      )
      .join("");

    return `
      <main class="scenario-briefing-view">
        <!-- 1. Executive Storyline, KPIs & Before/After -->
        <section class="brief-section-card brief-hero-card">
          <div class="brief-top-row">
            <p class="brief-eyebrow">${escHtml(B.eyebrow)}</p>
            ${inlineLangSwitchHtml}
          </div>
          <h2 class="brief-hero-title">${escHtml(B.title)}</h2>
          <p class="brief-lead">${escHtml(B.lead)}</p>

          <div class="brief-cta-bar">
            <div class="brief-cta-main">
              <button class="brief-cta-primary" id="btn-start-guided-demo" data-stage-tab="chat">${escHtml(B.ctaStart)}</button>
              <button class="brief-cta-secondary" data-stage-tab="matrix">${escHtml(B.ctaVideo)}</button>
            </div>
            <div class="brief-quick-jumps">
              <span>${escHtml(B.quickJumpLabel)}</span>
              <button class="brief-jump-pill" data-stage-tab="chat">${escHtml(L.tabs.chat.label)}</button>
              <button class="brief-jump-pill" data-stage-tab="cowork">${escHtml(L.tabs.cowork.label)}</button>
              <button class="brief-jump-pill" data-stage-tab="code">${escHtml(L.tabs.code.label)}</button>
              <button class="brief-jump-pill" data-stage-tab="autopilot">${escHtml(L.tabs.autopilot.label)}</button>
            </div>
          </div>

          <div class="brief-kpi-grid">${kpisHtml}</div>

          <div class="brief-contrast-grid">
            <div class="brief-contrast-box before">
              <div class="brief-contrast-tag">✕ ${escHtml(B.beforeCard.tag)}</div>
              <ul class="brief-contrast-list">
                ${B.beforeCard.items.map((it) => `<li>${escHtml(it)}</li>`).join("")}
              </ul>
            </div>
            <div class="brief-contrast-box after">
              <div class="brief-contrast-tag">✓ ${escHtml(B.afterCard.tag)}</div>
              <ul class="brief-contrast-list">
                ${B.afterCard.items.map((it) => `<li>${escHtml(it)}</li>`).join("")}
              </ul>
            </div>
          </div>
        </section>

        <!-- 2. End-to-End Role & 4-Mode Workflow Schematic Diagram -->
        <section class="brief-section-card">
          <p class="brief-eyebrow">${escHtml(B.diagramEyebrow)}</p>
          <h2 class="brief-section-title">${escHtml(B.diagramTitle)}</h2>
          <p class="brief-sub">${escHtml(B.diagramSub)}</p>
          ${renderRoleWorkflowSvg(B)}
        </section>

        <!-- 3. 6 Participating Roles & Digital Teammate -->
        <section class="brief-section-card">
          <p class="brief-eyebrow">${escHtml(B.rolesEyebrow)}</p>
          <h2 class="brief-section-title">${escHtml(B.rolesTitle)}</h2>
          <p class="brief-sub">${escHtml(B.rolesSub)}</p>
          <div class="brief-roles-grid">${rolesHtml}</div>
        </section>

        <!-- 4. All 5 Demo Scenarios Playbook -->
        <section class="brief-section-card">
          <p class="brief-eyebrow">${escHtml(B.scenariosEyebrow)}</p>
          <h2 class="brief-section-title">${escHtml(B.scenariosTitle)}</h2>
          <p class="brief-sub">${escHtml(B.scenariosSub)}</p>
          <div class="brief-scenarios-grid">${scenariosHtml}</div>
        </section>
      </main>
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
        <div class="table-scroll-wrap">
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

            <div class="table-scroll-wrap">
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
      { id: "act1", title: tr("Mode 1 · Copilot Chat (Assist — Context & Checklist)", "模式 1 · Copilot Chat（輔助 — 跨源整合與核對單）", "模式 1 · Copilot Chat（辅助 — 跨源整合与核对单）"), dur: "Chapter 01", file: "videos/act1-chat.mp4", fallback: "videos/act1-chat.mp4" },
      { id: "act2", title: tr("Mode 2 · Copilot Cowork (Delegate — 5-App Package)", "模式 2 · Copilot Cowork（委派 — 跨五應用交付包）", "模式 2 · Copilot Cowork（委派 — 跨五应用交付包）"), dur: "Chapter 02", file: "videos/act2-cowork.mp4", fallback: "videos/act2-cowork.mp4" },
      { id: "act3", title: tr("Mode 3 · Copilot Code (Build — Margin Calculator App)", "模式 3 · Copilot Code（構建 — 毛利紅線微應用）", "模式 3 · Copilot Code（构建 — 毛利红线微应用）"), dur: "Chapter 03", file: "videos/act3-code.mp4", fallback: "videos/act3-code.mp4" },
      { id: "act4", title: tr("Mode 4 · Copilot Autopilot (Automate — 24/7 Teammate)", "模式 4 · Copilot Autopilot（自動推進 — 7×24 數碼隊友）", "模式 4 · Copilot Autopilot（自动推进 — 7×24 数字同事）"), dur: "Chapter 04", file: "videos/act4-autopilot.mp4", fallback: "videos/act4-autopilot.mp4" }
    ];

    const curChap = chapters.find((c) => c.id === state.videoChapter) || chapters[0];

    const audioSelectorHtml = state.lang === "en"
      ? `
        <div class="lang-switch">
          <button class="lang-btn ${state.videoAudioLang === "en" ? "active" : ""}" data-video-audio="en">🔊 English VO</button>
          <button class="lang-btn ${state.videoAudioLang === "zh-hk" ? "active" : ""}" data-video-audio="zh-hk">🔊 Cantonese VO</button>
          <button class="lang-btn ${state.videoAudioLang === "zh-cn" ? "active" : ""}" data-video-audio="zh-cn">🔊 Mandarin VO</button>
        </div>`
      : state.lang === "zh-hk"
      ? `
        <div class="lang-switch">
          <button class="lang-btn ${state.videoAudioLang === "zh-hk" ? "active" : ""}" data-video-audio="zh-hk">🔊 粵語旁白</button>
          <button class="lang-btn ${state.videoAudioLang === "zh-cn" ? "active" : ""}" data-video-audio="zh-cn">🔊 普通話旁白</button>
          <button class="lang-btn ${state.videoAudioLang === "en" ? "active" : ""}" data-video-audio="en">🔊 English VO</button>
        </div>`
      : `
        <div class="lang-switch">
          <button class="lang-btn ${state.videoAudioLang === "zh-cn" ? "active" : ""}" data-video-audio="zh-cn">🔊 普通话旁白</button>
          <button class="lang-btn ${state.videoAudioLang === "zh-hk" ? "active" : ""}" data-video-audio="zh-hk">🔊 粤语旁白</button>
          <button class="lang-btn ${state.videoAudioLang === "en" ? "active" : ""}" data-video-audio="en">🔊 English VO</button>
        </div>`;

    const partnerEyebrow =
      document.documentElement.getAttribute("data-partner-eyebrow") ||
      "ENTERPRISE ADOPTION FRAMEWORK · 4-STAGE × 15-SERVICE COPILOT ADOPTION OFFERING";
    const partnerHeading =
      document.documentElement.getAttribute("data-partner-heading") ||
      "Mapping the 4 Copilot Modes to the Customer Transformation Journey";

    const enterpriseAdoptionSection = D.IS_PARTNER
      ? `
        <section class="hub-section-card">
          <p class="hub-eyebrow">${escHtml(partnerEyebrow)}</p>
          <h3 class="hub-title">${escHtml(partnerHeading)}</h3>
          <div class="arch-layers-grid">
            <div class="arch-mode-card">
              <div style="color:#38bdf8;font-size:11.5px;font-weight:700;">${tr("STAGE 1 · 0→1 LAUNCH", "階段 1 · 0→1 啟航", "阶段 1 · 0→1 启航")}</div>
              <div style="font-size:15px;font-weight:700;margin:4px 0 8px;">Readiness, Purview &amp; Chat Foundation</div>
              <div style="font-size:12.5px;color:#cbd5e1;line-height:1.5;">Aligns to <strong>Mode 1 (Copilot Chat)</strong>: Tenant &amp; Purview sensitivity governance assessment, executive briefing, and frontline prompt workshops.</div>
            </div>
            <div class="arch-mode-card">
              <div style="color:#5eead4;font-size:11.5px;font-weight:700;">${tr("STAGE 2 · PILOT ACTIVATION", "階段 2 · 試點激活", "阶段 2 · 试点激活")}</div>
              <div style="font-size:15px;font-weight:700;margin:4px 0 8px;">Multi-App Cowork Business Champions</div>
              <div style="font-size:12.5px;color:#cbd5e1;line-height:1.5;">Aligns to <strong>Mode 2 (Cowork)</strong>: High-ROI BU scenario selection (Sales, Finance, Supply Chain), Fabric IQ data grounding, and KPI baseline measurement.</div>
            </div>
            <div class="arch-mode-card">
              <div style="color:#c4b5fd;font-size:11.5px;font-weight:700;">${tr("STAGE 3 · SCALE EXPANSION", "階段 3 · 規模擴展", "阶段 3 · 规模扩展")}</div>
              <div style="font-size:15px;font-weight:700;margin:4px 0 8px;">Citizen App Building with Copilot Code</div>
              <div style="font-size:12.5px;color:#cbd5e1;line-height:1.5;">Aligns to <strong>Mode 3 (Code)</strong>: Replace fragile departmental Excel macros with Entra-governed Managed Runtime micro-apps &amp; reusable prompt/template libraries.</div>
            </div>
            <div class="arch-mode-card">
              <div style="color:#fcd34d;font-size:11.5px;font-weight:700;">${tr("STAGE 4 · ENTERPRISE AUTOPILOT", "階段 4 · 規模化轉型", "阶段 4 · 规模化转型")}</div>
              <div style="font-size:15px;font-weight:700;margin:4px 0 8px;">Agent 365 CoE &amp; USL+UBB FinOps</div>
              <div style="font-size:12.5px;color:#cbd5e1;line-height:1.5;">Aligns to <strong>Mode 4 (Autopilot)</strong>: Microsoft 365 E7 + Agent 365 identity lifecycle, DLP/Audit for autonomous agents, and hybrid USL + UBB consumption governance.</div>
            </div>
          </div>
        </section>
      `
      : "";

    return `
      <main class="architecture-hub-view">
        <section class="hub-section-card">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
            <div>
              <p class="hub-eyebrow">${escHtml(L.videoEyebrow)}</p>
              <h2 class="hub-title">${escHtml(L.videoTitle)}</h2>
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
                  <div style="font-size:11px;color:#5eead4;font-weight:700;">${escHtml(c.dur)}</div>
                  <div style="font-size:13.5px;font-weight:700;margin-top:2px;">${escHtml(c.title)}</div>
                </button>`
                )
                .join("")}
              <div style="padding:10px 12px;border-radius:10px;background:rgba(15,23,42,0.55);border:1px solid rgba(148,163,184,0.2);font-size:12px;color:#94a3b8;line-height:1.5;">
                ${tr(
                  "💡 Tip: Open Tab 0 for the full business scenario & workflow diagram, or switch to Tabs 1–4 to operate the live Copilot shell!",
                  "💡 提示：點擊頂部「0 · 業務場景與工作流」可查看完整角色泳道圖，或切換至「1–4」親手操作實機界面！",
                  "💡 提示：点击顶部“0 · 业务场景与工作流”可查看完整角色泳道图，或切换至“1–4”亲手操作实机界面！"
                )}
              </div>
            </div>
          </div>
        </section>

        <section class="hub-section-card">
          <p class="hub-eyebrow">${escHtml(L.matrixEyebrow)}</p>
          <h2 class="hub-title">${escHtml(L.matrixTitle)}</h2>
          <div class="table-scroll-wrap">
            <table class="matrix-table">
              <thead>
                <tr>
                  <th>${tr("Dimension", "評估維度", "评估维度")}</th>
                  <th>${tr("1 · Copilot Chat (Assist)", "1 · Copilot Chat（輔助）", "1 · Copilot Chat（辅助）")}</th>
                  <th>${tr("2 · Copilot Cowork (Delegate)", "2 · Copilot Cowork（委派）", "2 · Copilot Cowork（委派）")}</th>
                  <th>${tr("3 · Copilot Code (Build)", "3 · Copilot Code（構建）", "3 · Copilot Code（构建）")}</th>
                  <th>${tr("4 · Autopilot (Automate)", "4 · Autopilot（自動推進）", "4 · Autopilot（自动推进）")}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>${tr("Trigger & Interaction", "觸發與交互方式", "触发与交互方式")}</strong></td>
                  <td>${tr("Synchronous turn-by-turn Q&A + side-by-side Copilot Pages / Word co-editing", "同步多輪對話問答 + 右側並列開啟 Word / Pages 協同編輯", "同步多轮对话问答 + 右侧并列打开 Word / Pages 协同编辑")}</td>
                  <td>${tr("Goal-driven multi-step prompt; executes asynchronously across M365 apps", "目標驅動單一指令；在雲端異步跨多個 M365 應用串聯執行", "目标驱动单一指令；在云端异步跨多个 M365 应用串联执行")}</td>
                  <td>${tr("Conversational vibe-coding split-pane; builds live web apps & workflows", "對話式分屏零代碼開發；即時生成與迭代可交互 Web 應用", "对话式分屏零代码开发；实时生成与迭代可交互 Web 应用")}</td>
                  <td>${tr("Always-on event-driven (24/7 inbox, calendar & Teams monitoring — zero prompt)", "7×24 全天候事件驅動（自動監聽電郵、日曆與 Teams，零提示詞觸發）", "7×24 全天候事件驱动（自动监听邮件、日历与 Teams，零提示词触发）")}</td>
                </tr>
                <tr>
                  <td><strong>${tr("Execution Runtime", "執行與運行環境", "执行与运行环境")}</strong></td>
                  <td>${tr("In-context M365 Graph + Work IQ grounding", "當前應用上下文 M365 Graph + Work IQ 語義檢索", "当前应用上下文 M365 Graph + Work IQ 语义检索")}</td>
                  <td>${tr("Isolated cloud sandbox orchestrating Excel, PPT, Word, Outlook, Teams & Fabric IQ", "隔離雲端沙箱統一編排 Excel、PPT、Word、Outlook、Teams 與 Fabric IQ", "隔离云端沙箱统一编排 Excel、PPT、Word、Outlook、Teams 与 Fabric IQ")}</td>
                  <td>${tr("Copilot Managed Runtime (sandboxed React/Python web app + Entra OBO connectors)", "Copilot 受管運行時（沙箱化 React/Python 應用 + Entra OBO 連接器）", "Copilot 受管运行时（沙箱化 React/Python 应用 + Entra OBO 连接器）")}</td>
                  <td>${tr("Dedicated cloud agent workspace with own Entra Agent ID (Agent 365) & persistent memory", "專屬雲端工作區，具備獨立 Entra Agent ID（Agent 365）與長效記憶", "专属云端工作区，具备独立 Entra Agent ID（Agent 365）与持久化记忆")}</td>
                </tr>
                <tr>
                  <td><strong>${tr("Frontline Sweet Spot", "一線業務最佳場景", "一线业务最佳场景")}</strong></td>
                  <td>${tr("Catch up on 14 emails + 45m meeting & draft a checklist in 30 seconds", "30 秒追平 14 封電郵與 45 分鐘錄音，生成訂單缺口核對清單", "30 秒追平 14 封邮件与 45 分钟录音，生成订单缺口核对清单")}</td>
                  <td>${tr("Assemble a 12-SKU Excel quote + 8-slide customer deck + sign-off invite in one go", "一次委派完成 12-SKU 報價表 + 8 頁提案 PPT + 跨部門評審邀約", "一次委派完成 12-SKU 报价表 + 8 页提案 PPT + 跨部门评审邀约")}</td>
                  <td>${tr("Turn fragile v5 Excel calculators into team-shared margin guardrail apps without IT tickets", "免排 IT 工單，把易錯 Excel 表升級為團隊共用毛利紅線計算器", "免提 IT 工单，把易错 Excel 表升级为团队共享毛利红线计算器")}</td>
                  <td>${tr("Overnight inbox triage, Finance sign-off nudges, clash resolution & pre-call brief updates", "夜間電郵分流、財務返利催簽、驗櫃撞期改期與清關後報價刷新", "夜间邮件分流、财务返利催签、验柜冲突改期与清关后报价刷新")}</td>
                </tr>
                <tr>
                  <td><strong>${tr("Human-in-the-Loop", "人工把關機制 (HITL)", "人工把关机制 (HITL)")}</strong></td>
                  <td>${tr("User reviews & edits inline before sharing", "專員在並列畫布即時審閱勾選後方分享", "专员在并列画布实时审阅勾选后方分享")}</td>
                  <td>${tr("Mandatory Approval Card before sending external emails or Teams posts", "強制審批卡片攔截外發邀請與頻道帖文，批准後方發送", "强制审批卡片拦截外发邀请与频道帖文，批准后方发送")}</td>
                  <td>${tr("Creator previews & tests guardrails before clicking Publish to Entra group", "構建者先實測紅線預警，再一鍵受控發佈至指定 Entra 群組", "构建者先实测红线预警，再一键受控发布至指定 Entra 群组")}</td>
                  <td>${tr("Needs your input queue holds outbound nudges & revised quotes for 1-click sign-off", "Needs your input 待辦佇列統一呈報催簽與刷新包，一鍵核准", "Needs your input 待办队列统一呈报催签与刷新包，一键核准")}</td>
                </tr>
                <tr>
                  <td><strong>${tr("Commercial Model", "授權與商務模式", "授权与商务模式")}</strong></td>
                  <td>${tr("Included in M365 Copilot USL (Per-Seat)", "包含於 M365 Copilot USL 按坐席授權", "包含在 M365 Copilot USL 按坐席授权内")}</td>
                  <td>${tr("USL Baseline + UBB elastic cloud execution metering", "USL 基礎坐席 + UBB 雲端異步執行彈性計量", "USL 基础坐席 + UBB 云端异步执行弹性计量")}</td>
                  <td>${tr("USL + UBB Managed Runtime compute metering", "USL 基礎坐席 + UBB 受管運行時算力計量", "USL 基础坐席 + UBB 受管运行时算力计量")}</td>
                  <td>${tr("M365 E7 / Agent 365 + UBB autonomous run capacity", "M365 E7 / Agent 365 身份授權 + UBB 自主運行容量", "M365 E7 / Agent 365 身份授权 + UBB 自主运行容量")}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        ${enterpriseAdoptionSection}

        <section class="hub-section-card">
          <p class="hub-eyebrow">${escHtml(L.archEyebrow)}</p>
          <h2 class="hub-title">${escHtml(L.archTitle)}</h2>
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
      </main>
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

    if (state.tab === "brief" && !IS_CINEMA) {
      root.innerHTML = `${topbarHtml}${renderScenarioBriefing()}`;
      bindEvents();
      return;
    }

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
        const changed = state.tab !== nextTab;
        state.tab = nextTab;
        if (nextTab === "chat" && state.chatStage === 0) state.chatStage = 2;
        if (nextTab === "cowork" && state.coworkStage === 0) state.coworkStage = 5;
        render();
        if (changed && !IS_CINEMA) {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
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

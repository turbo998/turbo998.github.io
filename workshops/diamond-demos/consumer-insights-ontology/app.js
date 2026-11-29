/* ============================================================================
 * NutriPulse × Azure Databricks Genie Ontology Interactive Engine
 * Zero external dependencies · Strict CSP compatible ('self')
 * ============================================================================ */
(function () {
  "use strict";

  const DATA = window.GENIE_ONTOLOGY_DATA;
  if (!DATA) return;

  const IS_EN = (document.documentElement.lang || "").toLowerCase().startsWith("en");
  const LANG = IS_EN ? "en" : "zh";

  const UI_STRINGS = {
    zh: {
      ontOn: "✓ Genie Ontology 已启用（Modeled + Learned）",
      ontOff: "✕ 已关闭 Ontology（原始 SQL + 孤立 RAG 对照）",
      replay: "▶ 重放毫秒级推理链路",
      stepPrefix: "步骤",
      nodeSelectHint: "点击图谱中任意节点查看其 Unity Catalog 元数据、OntoRank 得分与 ACL 权限",
      sqlTab: "① 结构化检索 · UC Metric View SQL",
      docTab: "② 非结构化检索 · Genie Search 文档",
      rankTab: "③ Modeled vs. Learned & OntoRank 评分",
      redactedTitle: "🔒 受限文档已由源端 ACL 自动裁剪（零泄露）",
      redactedBody: "当前角色不具备 <code>ACL:QA_Restricted</code> 权限。Genie Search 在查询阶段自动继承 SharePoint / Unity Catalog 权限，拒绝返回文档原文与向量切片。",
      fbPrompt: "您的反馈会实时回流至 OntoRank 权威排序引擎：",
      fbUp: "👍 回答准确（提升 OntoRank）",
      fbDown: "👎 标记待核查（通知 Steward）",
      fbUpLog: "已回流正向信号 → OntoRank 权威分提升至 ",
      fbDownLog: "已标记待复核 → 已推送至 Ontology Manager 健康监控队列",
      recTitle: "🎯 基于融合证据的可执行建议（Actionable Next Steps）",
      withoutErrTitle: "原始 Text-to-SQL + 孤立 RAG 暴露的典型失真：",
      tokensLbl: "消耗 Token",
      latencyLbl: "端到端延迟",
      customRouteNote: "已通过 Genie Ontology 语义路由匹配至最相关认证域与双路检索方案：",
      snippetVerified: "✅ 已认证（Steward Verified）",
      snippetCandidate: "🟡 待审核（AI 自动学习候选）",
      snippetDeprecated: "⛔ 已弃用",
      btnApprove: "✓ 批准并入 Ontology",
      btnDeprecate: "⛔ 标记弃用",
      liveSaved: "已保存本次会话的 Live Endpoint 配置（仅存于当前页面内存，刷新即清除）。",
      liveCleared: "已切换回零登录内置仿真引擎。"
    },
    en: {
      ontOn: "✓ Genie Ontology ON (Modeled + Learned)",
      ontOff: "✕ Ontology OFF (Naive SQL + Siloed RAG)",
      replay: "▶ Replay Millisecond Trace",
      stepPrefix: "Step",
      nodeSelectHint: "Click any node in the Ontology Graph to inspect Unity Catalog metadata, OntoRank score & ACL",
      sqlTab: "① Structured · UC Metric View SQL",
      docTab: "② Unstructured · Genie Search Docs",
      rankTab: "③ Modeled vs. Learned & OntoRank",
      redactedTitle: "🔒 Restricted Document Automatically Filtered by Source ACL",
      redactedBody: "Your active persona lacks <code>ACL:QA_Restricted</code>. Genie Search enforces SharePoint / Unity Catalog permissions at query time—zero passage leakage.",
      fbPrompt: "User feedback continuously improves OntoRank ranking:",
      fbUp: "👍 Helpful (+OntoRank)",
      fbDown: "👎 Flag for Steward",
      fbUpLog: "Positive signal recorded → OntoRank boosted to ",
      fbDownLog: "Flagged for Steward review in Ontology Manager health queue",
      recTitle: "🎯 Grounded Actionable Recommendations",
      withoutErrTitle: "Failure Modes Without Genie Ontology:",
      tokensLbl: "Tokens",
      latencyLbl: "Latency",
      customRouteNote: "Routed via Genie Ontology semantic intent matcher to certified domain & dual-retrieval pipeline:",
      snippetVerified: "✅ Steward Verified",
      snippetCandidate: "🟡 Auto-Learned Candidate",
      snippetDeprecated: "⛔ Deprecated",
      btnApprove: "✓ Certify into Ontology",
      btnDeprecate: "⛔ Deprecate",
      liveSaved: "Live Endpoint configuration saved in session memory only (never persisted to disk).",
      liveCleared: "Switched back to zero-login built-in Ontology simulator."
    }
  };
  const T = UI_STRINGS[LANG];

  const state = {
    scenarioId: DATA.SCENARIOS[0].id,
    roleId: "insights_director",
    ontologyEnabled: true,
    activeStep: 4,
    activeEvidenceTab: "sql",
    selectedNodeId: "mv_kpi",
    highlightedDocId: null,
    activeOmTab: "metrics",
    customPrompt: "",
    feedbackDelta: {},
    feedbackMsg: {},
    snippetStatuses: {},
    liveConfig: { endpoint: "", apiKey: "", model: "" },
    traceTimer: null
  };

  DATA.ONTOLOGY_MANAGER.snippets.forEach(function (s) {
    state.snippetStatuses[s.id] = s.status;
  });

  function $(id) { return document.getElementById(id); }
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getScenario() {
    return DATA.SCENARIOS.find(function (s) { return s.id === state.scenarioId; }) || DATA.SCENARIOS[0];
  }
  function getRole() {
    return DATA.ROLES[state.roleId] || DATA.ROLES.insights_director;
  }

  function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem("nutripulse_theme"); } catch (e) {}
    if (saved === "dark" || saved === "light") {
      document.documentElement.setAttribute("data-theme", saved);
    }
    var btn = $("btnThemeToggle");
    if (btn) {
      btn.addEventListener("click", function () {
        var cur = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
        var next = cur === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        try { localStorage.setItem("nutripulse_theme", next); } catch (e) {}
      });
    }
  }

  function renderScenarioPills() {
    var host = $("scenarioPills");
    if (!host) return;
    host.innerHTML = DATA.SCENARIOS.map(function (sc) {
      var active = sc.id === state.scenarioId ? " active" : "";
      return (
        '<button type="button" class="scenario-pill' + active + '" data-sc="' + sc.id + '">' +
        '<span class="pill-cat">' + escapeHtml(sc.category[LANG]) + '</span>' +
        escapeHtml(sc[LANG].shortTitle) +
        "</button>"
      );
    }).join("");

    host.querySelectorAll(".scenario-pill").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.scenarioId = btn.getAttribute("data-sc");
        state.customPrompt = "";
        state.highlightedDocId = null;
        var inp = $("customQueryInput");
        if (inp) inp.value = getScenario()[LANG].prompt;
        renderAll();
        playTraceAnimation();
      });
    });
  }

  function renderControls() {
    var ontBtn = $("btnToggleOntology");
    if (ontBtn) {
      ontBtn.textContent = state.ontologyEnabled ? T.ontOn : T.ontOff;
      ontBtn.classList.toggle("off", !state.ontologyEnabled);
    }
    var roleSel = $("roleSelect");
    if (roleSel && roleSel.value !== state.roleId) {
      roleSel.value = state.roleId;
    }
  }

  function renderAnswerPanel() {
    var sc = getScenario();
    var role = getRole();
    var copy = sc[LANG];
    var host = $("answerPanelBody");
    if (!host) return;

    var customBanner = state.customPrompt
      ? '<div class="role-banner"><span><strong>🔍 ' + escapeHtml(T.customRouteNote) + '</strong> “' + escapeHtml(state.customPrompt) + '”</span></div>'
      : "";

    var roleBanner =
      '<div class="role-banner">' +
      '<span>👤 <strong>' + escapeHtml(role[LANG].name) + '</strong> · ' + escapeHtml(role[LANG].scopeNote) + '</span>' +
      '<span class="tag tag-azure">' + escapeHtml(role[LANG].badge) + '</span>' +
      "</div>";

    if (!state.ontologyEnabled) {
      var wo = copy.withoutOntology;
      host.innerHTML =
        customBanner +
        roleBanner +
        '<div class="answer-summary warning-mode">' +
        '<div style="font-weight:800;color:var(--red);margin-bottom:8px;">' + escapeHtml(wo.headline) + "</div>" +
        "<div>" + wo.answer + "</div>" +
        "</div>" +
        '<div class="kpi-mini-grid">' +
        '<div class="kpi-mini-card tone-red"><div class="k-lbl">' + escapeHtml(T.tokensLbl) + '</div><div class="k-val mono">' + wo.tokens.toLocaleString() + '</div><div class="k-del">2.3× vs Genie Ontology</div></div>' +
        '<div class="kpi-mini-card tone-amber"><div class="k-lbl">' + escapeHtml(T.latencyLbl) + '</div><div class="k-val mono">' + (wo.latencyMs / 1000).toFixed(1) + ' s</div><div class="k-del">Table-hopping retry loop</div></div>' +
        "</div>" +
        '<div class="rec-box" style="border-color:rgba(220,38,38,0.35);">' +
        '<h4 style="color:var(--red);">' + escapeHtml(T.withoutErrTitle) + "</h4>" +
        "<ul>" + wo.errors.map(function (e) { return "<li>" + e + "</li>"; }).join("") + "</ul>" +
        "</div>";
      return;
    }

    var aclBlock = "";
    if (copy.aclExtraByRole && copy.aclExtraByRole[state.roleId]) {
      var isUnlocked = state.roleId === "insights_director";
      aclBlock = '<div class="acl-callout ' + (isUnlocked ? "unlocked" : "blocked") + '">' + copy.aclExtraByRole[state.roleId] + "</div>";
    }

    var kpiHtml = '<div class="kpi-mini-grid">' + copy.kpis.map(function (k) {
      return (
        '<div class="kpi-mini-card tone-' + k.tone + '">' +
        '<div class="k-lbl">' + escapeHtml(k.label) + "</div>" +
        '<div class="k-val mono">' + escapeHtml(k.value) + "</div>" +
        '<div class="k-del">' + escapeHtml(k.delta) + "</div>" +
        "</div>"
      );
    }).join("") + "</div>";

    var visibleDocs = sc.unstructuredDocs.filter(function (d) {
      return role.allowedAcls.indexOf(d.acl) !== -1;
    });
    var blockedDocCount = sc.unstructuredDocs.length - visibleDocs.length;

    var citeHtml =
      '<div class="cite-bar">' +
      '<button type="button" class="cite-chip" data-jump-tab="sql">📊 SQL · ' + escapeHtml(sc.sql.metricView.split(".").pop()) + "</button>" +
      visibleDocs.map(function (d) {
        return '<button type="button" class="cite-chip" data-jump-doc="' + d.id + '">📄 ' + escapeHtml(d.id) + " (" + d.score.toFixed(2) + ")</button>";
      }).join("") +
      (blockedDocCount > 0 ? '<span class="tag tag-amber">🛡️ ACL Filtered: ' + blockedDocCount + " doc</span>" : "") +
      '<button type="button" class="cite-chip" data-jump-tab="rank">🧭 OntoRank · ' + (Math.min(0.99, sc.ontologyMetrics.ontoRankTop + (state.feedbackDelta[sc.id] || 0))).toFixed(2) + "</button>" +
      "</div>";

    var recsHtml =
      '<div class="rec-box">' +
      "<h4>" + escapeHtml(T.recTitle) + "</h4>" +
      "<ul>" + copy.recommendations.map(function (r) { return "<li>" + r + "</li>"; }).join("") + "</ul>" +
      "</div>";

    var curRank = Math.min(0.99, sc.ontologyMetrics.ontoRankTop + (state.feedbackDelta[sc.id] || 0));
    var fbStatus = state.feedbackMsg[sc.id]
      ? '<span class="tag tag-green">' + escapeHtml(state.feedbackMsg[sc.id]) + "</span>"
      : '<span>' + escapeHtml(T.tokensLbl) + ': <strong class="mono">' + sc.ontologyMetrics.tokens.toLocaleString() + '</strong> · ' + escapeHtml(T.latencyLbl) + ': <strong class="mono">' + sc.ontologyMetrics.latencyMs + ' ms</strong></span>';

    var fbHtml =
      '<div class="feedback-bar">' +
      "<div>" + escapeHtml(T.fbPrompt) + "</div>" +
      '<div class="fb-btns">' +
      '<button type="button" class="fb-btn" id="btnFbUp">' + escapeHtml(T.fbUp) + "</button>" +
      '<button type="button" class="fb-btn" id="btnFbDown">' + escapeHtml(T.fbDown) + "</button>" +
      "</div>" +
      '<div style="width:100%;margin-top:4px;">' + fbStatus + "</div>" +
      "</div>";

    host.innerHTML =
      customBanner +
      roleBanner +
      '<div class="answer-summary">' + copy.execSummary + "</div>" +
      aclBlock +
      citeHtml +
      kpiHtml +
      recsHtml +
      fbHtml;

    host.querySelectorAll("[data-jump-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.activeEvidenceTab = btn.getAttribute("data-jump-tab");
        renderEvidenceSection();
        var el = $("evidenceAnchor");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    });

    host.querySelectorAll("[data-jump-doc]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.activeEvidenceTab = "docs";
        state.highlightedDocId = btn.getAttribute("data-jump-doc");
        renderEvidenceSection();
        var el = $("evidenceAnchor");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    });

    var upBtn = $("btnFbUp");
    if (upBtn) {
      upBtn.addEventListener("click", function () {
        var nextDelta = Math.min(0.02, (state.feedbackDelta[sc.id] || 0) + 0.01);
        state.feedbackDelta[sc.id] = nextDelta;
        var nextScore = Math.min(0.99, sc.ontologyMetrics.ontoRankTop + nextDelta).toFixed(2);
        state.feedbackMsg[sc.id] = T.fbUpLog + nextScore;
        renderAnswerPanel();
        renderEvidenceSection();
      });
    }
    var downBtn = $("btnFbDown");
    if (downBtn) {
      downBtn.addEventListener("click", function () {
        state.feedbackMsg[sc.id] = T.fbDownLog;
        renderAnswerPanel();
      });
    }
  }

  function renderTraceAndGraph() {
    var sc = getScenario();
    var role = getRole();
    var stepsHost = $("traceSteps");
    var detailHost = $("traceDetailBox");
    if (stepsHost) {
      stepsHost.innerHTML = sc.steps.map(function (st) {
        var cls = "trace-step-card";
        if (st.id < state.activeStep) cls += " done";
        if (st.id === state.activeStep) cls += " active";
        return (
          '<div class="' + cls + '" data-step="' + st.id + '">' +
          '<div class="st-ms mono">' + escapeHtml(st.ms) + "</div>" +
          '<div class="st-t">' + escapeHtml(st[LANG].title) + "</div>" +
          "</div>"
        );
      }).join("");

      stepsHost.querySelectorAll(".trace-step-card").forEach(function (card) {
        card.addEventListener("click", function () {
          state.activeStep = Number(card.getAttribute("data-step"));
          renderTraceAndGraph();
        });
      });
    }

    if (detailHost) {
      if (!state.ontologyEnabled) {
        detailHost.innerHTML = LANG === "zh"
          ? '<strong style="color:var(--red);">⚠️ Ontology 已旁路：</strong>Agent 跳过 Unity Catalog Metric Views、UC Pages 与 Genie Search，直接凭表名猜测查询了已弃用的 <code>tmp_ec_sales_q3_old_v2</code>，无非结构化检索链路。'
          : '<strong style="color:var(--red);">⚠️ Ontology Bypassed:</strong> Agent skipped UC Metric Views, UC Pages, and Genie Search, guessing deprecated table <code>tmp_ec_sales_q3_old_v2</code> with zero unstructured document grounding.';
      } else {
        var curStep = sc.steps.find(function (s) { return s.id === state.activeStep; }) || sc.steps[sc.steps.length - 1];
        detailHost.innerHTML = "<strong>" + escapeHtml(curStep[LANG].title) + " (" + escapeHtml(curStep.ms) + ")</strong><br/>" + curStep[LANG].detail;
      }
    }

    renderOntologySvgGraph(sc, role);
    renderNodeInspector();
  }

  function renderOntologySvgGraph(sc, role) {
    var svg = $("ontologyGraphSvg");
    if (!svg) return;

    var nodeMap = {};
    DATA.GRAPH_NODES.forEach(function (n) { nodeMap[n.id] = n; });

    var qaAllowed = role.allowedAcls.indexOf("ACL:QA_Restricted") !== -1;

    function isNodeActive(n) {
      if (!state.ontologyEnabled) {
        return n.id === "ent_sku" || n.id === "deprecated_tbl" || n.id === "mcp_out";
      }
      if (sc.activeNodes.indexOf(n.id) === -1) return false;
      if (n.id === "doc_qa" && !qaAllowed) return false;
      if (state.activeStep === 1) return n.kind === "domain" || n.kind === "entity";
      if (state.activeStep === 2) return n.kind !== "mcp";
      return true;
    }

    var strokeColors = {
      domain: "#38bdf8",
      entity: "#0ea5e9",
      metric_view: "#10b981",
      uc_page: "#2dd4bf",
      snippet: "#f59e0b",
      deprecated: "#ef4444",
      unstructured: "#a855f7",
      unstructured_acl: "#ec4899",
      mcp: "#ff3621"
    };

    var edgesSvg = DATA.GRAPH_EDGES.map(function (e) {
      var a = nodeMap[e.from];
      var b = nodeMap[e.to];
      if (!a || !b) return "";

      var active = isNodeActive(a) && isNodeActive(b);
      var stroke = "#334155";
      var dash = "";
      var width = 1.6;
      var opacity = 0.28;

      if (!state.ontologyEnabled) {
        if (e.to === "deprecated_tbl") {
          stroke = "#ef4444";
          width = 3;
          opacity = 0.95;
          dash = 'stroke-dasharray="6 4"';
        }
      } else {
        if (e.kind === "blocked") {
          stroke = "#ef4444";
          dash = 'stroke-dasharray="4 4"';
          opacity = 0.55;
        } else if ((e.kind === "expand_acl" || e.kind === "join_acl") && !qaAllowed) {
          stroke = "#f59e0b";
          dash = 'stroke-dasharray="3 4"';
          opacity = 0.55;
        } else if (active) {
          stroke = e.kind === "structured" ? "#10b981" : (e.kind === "expand" || e.kind === "expand_acl" ? "#a855f7" : "#38bdf8");
          if (e.kind === "join" || e.kind === "join_acl") stroke = "#ff5a47";
          width = 2.6;
          opacity = 0.92;
        }
      }

      var mx = (a.x + b.x) / 2;
      var d = "M " + a.x + " " + a.y + " C " + mx + " " + a.y + ", " + mx + " " + b.y + ", " + b.x + " " + b.y;
      return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + width + '" opacity="' + opacity + '" ' + dash + " />";
    }).join("");

    var nodesSvg = DATA.GRAPH_NODES.map(function (n) {
      var active = isNodeActive(n);
      var selected = n.id === state.selectedNodeId;
      var border = strokeColors[n.kind] || "#38bdf8";
      var fill = "#111c33";
      var op = active ? 1 : 0.34;
      var subText = n[LANG].sub;

      if (n.id === "deprecated_tbl") {
        fill = state.ontologyEnabled ? "#26121b" : "#450a0a";
        op = state.ontologyEnabled ? 0.65 : 1;
      }
      if (n.id === "doc_qa" && !qaAllowed && state.ontologyEnabled) {
        fill = "#2a1f0f";
        border = "#f59e0b";
        op = 0.85;
        subText = LANG === "zh" ? "🛡️ ACL 已裁剪 (无权限)" : "🛡️ ACL Filtered";
      }

      var w = 186;
      var h = 56;
      var rx = n.x - w / 2;
      var ry = n.y - h / 2;

      return (
        '<g class="ont-node" data-node-id="' + n.id + '" opacity="' + op + '">' +
        '<rect x="' + rx + '" y="' + ry + '" width="' + w + '" height="' + h + '" rx="10" fill="' + fill + '" stroke="' + border + '" stroke-width="' + (selected ? 3 : 1.7) + '" />' +
        '<circle cx="' + (rx + 14) + '" cy="' + (ry + 20) + '" r="4.5" fill="' + border + '" />' +
        '<text x="' + (rx + 25) + '" y="' + (ry + 24) + '" fill="#f8fafc" font-size="11.5" font-weight="700" font-family="Segoe UI, PingFang SC, sans-serif">' + escapeHtml(n[LANG].label) + "</text>" +
        '<text x="' + (rx + 14) + '" y="' + (ry + 42) + '" fill="#94a3b8" font-size="10" font-family="Segoe UI, PingFang SC, sans-serif">' + escapeHtml(subText) + "</text>" +
        "</g>"
      );
    }).join("");

    // Column headers inside SVG
    var colHeaders = LANG === "zh"
      ? [
          { x: 112, t: "① UC Domains" },
          { x: 315, t: "② Ontology Entities" },
          { x: 562, t: "③ Modeled + Learned" },
          { x: 825, t: "④ Genie Search & MCP" }
        ]
      : [
          { x: 112, t: "① UC Domains" },
          { x: 315, t: "② Ontology Entities" },
          { x: 562, t: "③ Modeled + Learned" },
          { x: 825, t: "④ Genie Search & MCP" }
        ];

    var headerSvg = colHeaders.map(function (c) {
      return '<text x="' + c.x + '" y="22" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="800" font-family="Segoe UI, sans-serif">' + escapeHtml(c.t) + "</text>";
    }).join("");

    svg.innerHTML = headerSvg + edgesSvg + nodesSvg;

    svg.querySelectorAll(".ont-node").forEach(function (g) {
      g.addEventListener("click", function () {
        state.selectedNodeId = g.getAttribute("data-node-id");
        renderTraceAndGraph();
      });
    });
  }

  function renderNodeInspector() {
    var host = $("nodeInspector");
    if (!host) return;
    var node = DATA.GRAPH_NODES.find(function (n) { return n.id === state.selectedNodeId; }) || DATA.GRAPH_NODES[0];
    host.innerHTML =
      '<div class="ni-head">' +
      '<strong>🔎 ' + escapeHtml(node[LANG].label) + ' <span style="color:#94a3b8;font-weight:500;">(' + escapeHtml(node.meta.assetType) + ")</span></strong>" +
      '<span class="tag ' + (node.kind === "deprecated" ? "tag-red" : "tag-green") + '">' + escapeHtml(node.meta.status) + " · OntoRank " + node.meta.ontoRank.toFixed(2) + "</span>" +
      "</div>" +
      "<div>" + escapeHtml(node[LANG].desc) + "</div>" +
      '<div class="ni-meta">' +
      "<span>Owner: " + escapeHtml(node.meta.owner) + "</span>" +
      "<span>ACL: " + escapeHtml(node.meta.acl) + "</span>" +
      '<span style="color:#94a3b8;">' + escapeHtml(T.nodeSelectHint) + "</span>" +
      "</div>";
  }

  function renderEvidenceSection() {
    var sc = getScenario();
    var role = getRole();
    var tabHost = $("evidenceTabsBar");
    var bodyHost = $("evidenceTabBody");
    if (!tabHost || !bodyHost) return;

    var tabs = [
      { id: "sql", label: T.sqlTab },
      { id: "docs", label: T.docTab },
      { id: "rank", label: T.rankTab }
    ];
    tabHost.innerHTML = tabs.map(function (tb) {
      return '<button type="button" class="tab-btn' + (state.activeEvidenceTab === tb.id ? " active" : "") + '" data-ev-tab="' + tb.id + '">' + escapeHtml(tb.label) + "</button>";
    }).join("");
    tabHost.querySelectorAll(".tab-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        state.activeEvidenceTab = b.getAttribute("data-ev-tab");
        renderEvidenceSection();
      });
    });

    if (state.activeEvidenceTab === "sql") {
      var barsHtml = '<div class="bar-list">' + sc.sql.chartBars.map(function (b) {
        var widthPct = Math.min(100, Math.max(8, b.value * (b.scale || 1)));
        return (
          '<div class="bar-row">' +
          "<span>" + escapeHtml(b.label[LANG]) + "</span>" +
          '<div class="bar-track"><div class="bar-fill" style="width:' + widthPct + '%;background:' + b.color + ';"></div></div>' +
          '<strong class="mono">' + escapeHtml(b.display) + "</strong>" +
          "</div>"
        );
      }).join("") + "</div>";

      bodyHost.innerHTML =
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">' +
        '<span class="tag tag-green">✓ Certified Metric View: ' + escapeHtml(sc.sql.metricView) + "</span>" +
        sc.sql.appliedSnippets.map(function (s) {
          return '<span class="tag tag-amber">💡 ' + escapeHtml(s) + "</span>";
        }).join("") +
        "</div>" +
        '<pre class="code-block">' + escapeHtml(sc.sql.query) + "</pre>" +
        '<div class="data-table-wrap"><table class="data-table"><thead><tr>' +
        sc.sql.columns[LANG].map(function (c) { return "<th>" + escapeHtml(c) + "</th>"; }).join("") +
        "</tr></thead><tbody>" +
        sc.sql.rows.map(function (r) {
          return "<tr>" + r.map(function (v) { return "<td>" + escapeHtml(v) + "</td>"; }).join("") + "</tr>";
        }).join("") +
        "</tbody></table></div>" +
        barsHtml;
      return;
    }

    if (state.activeEvidenceTab === "docs") {
      bodyHost.innerHTML = '<div class="doc-grid">' + sc.unstructuredDocs.map(function (d) {
        var allowed = role.allowedAcls.indexOf(d.acl) !== -1;
        var hl = state.highlightedDocId === d.id ? " highlight" : "";
        if (!allowed) {
          return (
            '<div class="doc-card redacted">' +
            '<div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
            '<span class="tag tag-amber">' + escapeHtml(d.id) + " · " + escapeHtml(d.acl) + "</span>" +
            '<span class="tag tag-red">ACL Blocked</span>' +
            "</div>" +
            "<h4>" + escapeHtml(T.redactedTitle) + "</h4>" +
            '<div style="font-size:12.5px;color:var(--ink-secondary);">' + T.redactedBody + "</div>" +
            "</div>"
          );
        }
        return (
          '<div class="doc-card' + hl + '">' +
          '<div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
          '<span class="tag tag-purple">' + escapeHtml(d.id) + " · Score " + d.score.toFixed(2) + "</span>" +
          '<span class="tag tag-green">✓ ' + escapeHtml(d.acl) + "</span>" +
          "</div>" +
          "<h4>" + escapeHtml(d.title[LANG]) + "</h4>" +
          '<div style="font-size:11.5px;color:var(--ink-muted);">' + escapeHtml(d.source) + " · <strong>" + escapeHtml(d.ontoBoost) + "</strong></div>" +
          '<div class="doc-excerpt">' + escapeHtml(d.excerpt[LANG]) + "</div>" +
          "</div>"
        );
      }).join("") + "</div>";
      return;
    }

    // OntoRank breakdown tab
    var delta = state.feedbackDelta[sc.id] || 0;
    bodyHost.innerHTML =
      '<div class="bar-list">' +
      sc.ontoRankBreakdown.map(function (item) {
        var eff = item.score < 0.2 ? item.score : Math.min(0.99, item.score + delta);
        var color = eff < 0.2 ? "#dc2626" : (item.type.indexOf("Modeled") !== -1 ? "#059669" : "#7c3aed");
        return (
          '<div class="bar-row" style="grid-template-columns:210px minmax(0,1fr) 72px;">' +
          '<div><strong>' + escapeHtml(item.asset) + '</strong><div style="font-size:11px;color:var(--ink-muted);">' + escapeHtml(item.type) + "</div></div>" +
          '<div><div class="bar-track"><div class="bar-fill" style="width:' + Math.round(eff * 100) + '%;background:' + color + ';"></div></div><div style="font-size:11.5px;color:var(--ink-secondary);margin-top:3px;">' + escapeHtml(item.reason[LANG]) + "</div></div>" +
          '<strong class="mono" style="text-align:right;">' + eff.toFixed(2) + "</strong>" +
          "</div>"
        );
      }).join("") +
      "</div>";
  }

  function renderOntologyManager() {
    var tabBar = $("omTabsBar");
    var body = $("omTabBody");
    if (!tabBar || !body) return;

    var tabs = LANG === "zh"
      ? [
          { id: "metrics", label: "UC Metric Views (GA · YAML)" },
          { id: "pages", label: "UC Pages 权威百科 (GA)" },
          { id: "snippets", label: "Learned Ontology Snippets" },
          { id: "gov", label: "Certification & Deprecation" }
        ]
      : [
          { id: "metrics", label: "UC Metric Views (GA · YAML)" },
          { id: "pages", label: "UC Pages Wiki (GA)" },
          { id: "snippets", label: "Learned Ontology Snippets" },
          { id: "gov", label: "Certification & Deprecation" }
        ];

    tabBar.innerHTML = tabs.map(function (t) {
      return '<button type="button" class="tab-btn' + (state.activeOmTab === t.id ? " active" : "") + '" data-om-tab="' + t.id + '">' + escapeHtml(t.label) + "</button>";
    }).join("");

    tabBar.querySelectorAll(".tab-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.activeOmTab = btn.getAttribute("data-om-tab");
        renderOntologyManager();
      });
    });

    if (state.activeOmTab === "metrics") {
      body.innerHTML = '<div class="om-grid">' + DATA.ONTOLOGY_MANAGER.metricViews.map(function (mv) {
        return (
          '<div class="om-card">' +
          '<div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;">' +
          '<span class="tag tag-green">' + escapeHtml(mv.status) + "</span>" +
          '<span class="tag tag-azure">' + escapeHtml(mv.materialized) + "</span>" +
          "</div>" +
          '<h4 class="mono">' + escapeHtml(mv.name) + "</h4>" +
          '<div style="font-size:12px;color:var(--ink-muted);">Domain: ' + escapeHtml(mv.domain) + " · Owner: " + escapeHtml(mv.owner) + "</div>" +
          '<pre class="code-block" style="margin-bottom:0;">' + escapeHtml(mv.yaml) + "</pre>" +
          "</div>"
        );
      }).join("") + "</div>";
      return;
    }

    if (state.activeOmTab === "pages") {
      body.innerHTML = '<div class="om-grid">' + DATA.ONTOLOGY_MANAGER.ucPages.map(function (p) {
        return (
          '<div class="om-card">' +
          '<div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:6px;">' +
          '<span class="tag tag-azure">' + escapeHtml(p.id) + " · " + escapeHtml(p.domain) + "</span>" +
          '<span class="tag tag-green">✓ ' + escapeHtml(p.status) + "</span>" +
          "</div>" +
          "<h4>" + escapeHtml(p.title[LANG]) + "</h4>" +
          '<p style="margin:6px 0 0;font-size:13px;color:var(--ink-secondary);">' + escapeHtml(p.summary[LANG]) + "</p>" +
          "</div>"
        );
      }).join("") + "</div>";
      return;
    }

    if (state.activeOmTab === "snippets") {
      body.innerHTML = '<div class="om-grid">' + DATA.ONTOLOGY_MANAGER.snippets.map(function (sn) {
        var st = state.snippetStatuses[sn.id] || sn.status;
        var badge = st === "verified"
          ? '<span class="tag tag-green">' + escapeHtml(T.snippetVerified) + "</span>"
          : (st === "deprecated" ? '<span class="tag tag-red">' + escapeHtml(T.snippetDeprecated) + "</span>" : '<span class="tag tag-amber">' + escapeHtml(T.snippetCandidate) + "</span>");

        return (
          '<div class="om-card">' +
          '<div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;">' +
          '<span class="tag tag-purple mono">' + escapeHtml(sn.id) + "</span>" +
          badge +
          "</div>" +
          '<div style="font-size:11.5px;color:var(--ink-muted);margin-bottom:6px;">' + escapeHtml(sn.origin) + "</div>" +
          '<p style="margin:0 0 10px;font-size:13.2px;color:var(--ink);">' + escapeHtml(sn[LANG]) + "</p>" +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button type="button" class="btn btn-surface btn-sm" data-sn-approve="' + sn.id + '">' + escapeHtml(T.btnApprove) + "</button>" +
          '<button type="button" class="btn btn-surface btn-sm" data-sn-deprecate="' + sn.id + '">' + escapeHtml(T.btnDeprecate) + "</button>" +
          "</div>" +
          "</div>"
        );
      }).join("") + "</div>";

      body.querySelectorAll("[data-sn-approve]").forEach(function (b) {
        b.addEventListener("click", function () {
          state.snippetStatuses[b.getAttribute("data-sn-approve")] = "verified";
          renderOntologyManager();
        });
      });
      body.querySelectorAll("[data-sn-deprecate]").forEach(function (b) {
        b.addEventListener("click", function () {
          state.snippetStatuses[b.getAttribute("data-sn-deprecate")] = "deprecated";
          renderOntologyManager();
        });
      });
      return;
    }

    // Governance table
    body.innerHTML =
      '<div class="data-table-wrap"><table class="data-table"><thead><tr>' +
      (LANG === "zh"
        ? "<th>资产名称</th><th>类型</th><th>治理状态</th><th>OntoRank</th><th>治理说明</th>"
        : "<th>Asset Name</th><th>Type</th><th>Governance Status</th><th>OntoRank</th><th>Notes</th>") +
      "</tr></thead><tbody>" +
      DATA.ONTOLOGY_MANAGER.assetsGovernance.map(function (a) {
        var cls = a.status === "certified" ? "tag-green" : (a.status === "restricted" ? "tag-purple" : "tag-red");
        return (
          "<tr>" +
          '<td class="mono"><strong>' + escapeHtml(a.name) + "</strong></td>" +
          "<td>" + escapeHtml(a.kind) + "</td>" +
          '<td><span class="tag ' + cls + '">' + escapeHtml(a.status.toUpperCase()) + "</span></td>" +
          '<td class="mono"><strong>' + escapeHtml(a.ontoRank) + "</strong></td>" +
          "<td>" + escapeHtml(a.note[LANG]) + "</td>" +
          "</tr>"
        );
      }).join("") +
      "</tbody></table></div>";
  }

  function playTraceAnimation() {
    if (state.traceTimer) clearInterval(state.traceTimer);
    if (!state.ontologyEnabled) {
      state.activeStep = 4;
      renderTraceAndGraph();
      return;
    }
    state.activeStep = 1;
    renderTraceAndGraph();
    state.traceTimer = setInterval(function () {
      if (state.activeStep >= 4) {
        clearInterval(state.traceTimer);
        state.traceTimer = null;
        return;
      }
      state.activeStep += 1;
      renderTraceAndGraph();
    }, 520);
  }

  function routeCustomQuery(raw) {
    var q = (raw || "").trim();
    if (!q) return;
    var low = q.toLowerCase();
    var targetId = "s1_repurchase";
    if (/维浪|电解质|便利店|cvs|小红书|青柠|vitawave|lime|hydration|pack|ethnography/.test(low)) {
      targetId = "s2_hydration";
    } else if (/溶解|客诉|批次|acl|权限|qa|充氮|solubility|batch|lot|complaint|ticket/.test(low)) {
      targetId = "s3_quality_acl";
    } else if (/双十一|大促|roi|直播|破价|map|经销|promo|double-11|livestream|distributor|sales/.test(low)) {
      targetId = "s4_promo_roi";
    }
    state.scenarioId = targetId;
    state.customPrompt = q;
    state.highlightedDocId = null;
    renderAll();
    playTraceAnimation();
  }

  function initInteractiveBindings() {
    var roleSel = $("roleSelect");
    if (roleSel) {
      roleSel.addEventListener("change", function () {
        state.roleId = roleSel.value;
        renderAll();
      });
    }

    var ontBtn = $("btnToggleOntology");
    if (ontBtn) {
      ontBtn.addEventListener("click", function () {
        state.ontologyEnabled = !state.ontologyEnabled;
        renderAll();
        if (state.ontologyEnabled) playTraceAnimation();
      });
    }

    var replayBtn = $("btnReplayTrace");
    if (replayBtn) {
      replayBtn.addEventListener("click", playTraceAnimation);
    }

    var askBtn = $("btnAskCustom");
    var inp = $("customQueryInput");
    if (inp) inp.value = getScenario()[LANG].prompt;
    if (askBtn && inp) {
      askBtn.addEventListener("click", function () { routeCustomQuery(inp.value); });
      inp.addEventListener("keydown", function (e) {
        if (e.key === "Enter") routeCustomQuery(inp.value);
      });
    }

    // Video track switcher & chapter jump buttons
    var videoEl = $("demoWalkthroughVideo");
    var videoSrcEl = $("demoWalkthroughSource");
    var videoTrackEl = $("demoWalkthroughTrack");
    var videoChaptersBar = $("videoChaptersBar");
    var dlMp4 = $("videoDownloadMp4");
    var dlSrt = $("videoDownloadSrt");

    var VIDEO_TRACKS = {
      dbx_ui: {
        mp4: "./videos/databricks-ui-walkthrough-zh.mp4",
        vtt: "./videos/databricks-ui-walkthrough-zh.vtt",
        srt: "./videos/databricks-ui-walkthrough-zh.srt",
        chapters: LANG === "zh" ? [
          [0, "00:00 Unity Catalog 认证与弃用表隔离"],
          [36, "00:36 Metric View YAML 与非结构化 Volume"],
          [74, "01:14 SQL Editor 口径对比与源端 ACL 审计"],
          [104, "01:44 Genie 场景一：3段复购下滑归因"],
          [142, "02:22 Genie 场景二：维浪华南爆发与 O2O 缺货"],
          [174, "02:54 Genie 场景三：批次客诉与 ACL 零泄露"],
          [211, "03:31 Genie 场景四：双十一净 ROI 与破 MAP"],
          [244, "04:04 AI/BI 同源看板与总结"]
        ] : [
          [0, "00:00 Unity Catalog Certified vs Deprecated"],
          [36, "00:36 Metric View YAML & UC Volume"],
          [74, "01:14 SQL Editor OS-104 & Source ACL Audit"],
          [104, "01:44 Genie S1: Repurchase Root-Cause"],
          [142, "02:22 Genie S2: South China OMO & Stockout"],
          [174, "02:54 Genie S3: Batch Quality & ACL Zero-Leak"],
          [211, "03:31 Genie S4: Double-11 Net ROI & MAP"],
          [244, "04:04 AI/BI Dashboard Executive Summary"]
        ]
      },
      workbench: {
        mp4: "./videos/genie-ontology-walkthrough-zh.mp4",
        vtt: "./videos/genie-ontology-walkthrough-zh.vtt",
        srt: "./videos/genie-ontology-walkthrough-zh.srt",
        chapters: LANG === "zh" ? [
          [0, "00:00 开场与核心价值"],
          [34, "00:34 场景一：复购下滑单次融合归因"],
          [70, "01:10 关闭 Ontology 对照（弃用表陷阱）"],
          [100, "01:40 场景二/三：全渠道 VOC 与源端 ACL 零泄露"],
          [138, "02:18 场景四与 Ontology Manager 自学习治理"],
          [172, "02:52 Azure Databricks 企业级生产参考架构"],
          [200, "03:20 25 分钟架构师 Q&A 手册与 4 周 PoC"]
        ] : [
          [0, "00:00 Overview & Turing Value"],
          [34, "00:34 S1: Repurchase Root-Cause"],
          [70, "01:10 Ontology OFF Comparison"],
          [100, "01:40 S2/S3: VOC & Live ACL Zero-Leakage"],
          [138, "02:18 S4 ROI & Ontology Manager Governance"],
          [172, "02:52 Production Reference Architecture"],
          [200, "03:20 25-Min Q&A Playbook & 4-Wk PoC"]
        ]
      }
    };

    function bindVideoChapters() {
      document.querySelectorAll("[data-video-sec]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (!videoEl) return;
          var sec = Number(btn.getAttribute("data-video-sec")) || 0;
          videoEl.currentTime = sec;
          videoEl.play().catch(function () {});
        });
      });
    }
    bindVideoChapters();

    document.querySelectorAll("[data-video-track]").forEach(function (tabBtn) {
      tabBtn.addEventListener("click", function () {
        var key = tabBtn.getAttribute("data-video-track");
        var cfg = VIDEO_TRACKS[key];
        if (!cfg || !videoEl) return;
        document.querySelectorAll("[data-video-track]").forEach(function (b) {
          b.classList.toggle("active", b === tabBtn);
        });
        if (videoSrcEl) videoSrcEl.setAttribute("src", cfg.mp4);
        if (videoTrackEl) videoTrackEl.setAttribute("src", cfg.vtt);
        if (dlMp4) dlMp4.setAttribute("href", cfg.mp4);
        if (dlSrt) dlSrt.setAttribute("href", cfg.srt);
        if (videoChaptersBar) {
          videoChaptersBar.innerHTML = cfg.chapters.map(function (c) {
            return '<button type="button" class="video-ch-btn" data-video-sec="' + c[0] + '">' + escapeHtml(c[1]) + "</button>";
          }).join("");
          bindVideoChapters();
        }
        videoEl.pause();
        videoEl.load();
      });
    });

    // Optional Live Endpoint Modal
    var modal = $("liveEndpointModal");
    var openModalBtn = $("btnOpenLiveModal");
    var closeModalBtn = $("btnCloseLiveModal");
    var saveLiveBtn = $("btnSaveLiveModal");
    var clearLiveBtn = $("btnClearLiveModal");
    var liveStatus = $("liveModalStatus");

    if (openModalBtn && modal) {
      openModalBtn.addEventListener("click", function () { modal.classList.add("open"); });
    }
    if (closeModalBtn && modal) {
      closeModalBtn.addEventListener("click", function () { modal.classList.remove("open"); });
    }
    if (modal) {
      modal.addEventListener("click", function (e) {
        if (e.target === modal) modal.classList.remove("open");
      });
    }
    if (saveLiveBtn) {
      saveLiveBtn.addEventListener("click", function () {
        state.liveConfig.endpoint = ($("liveEndpointUrl") || {}).value || "";
        state.liveConfig.model = ($("liveModelName") || {}).value || "";
        state.liveConfig.apiKey = ($("liveApiKey") || {}).value || "";
        if (liveStatus) liveStatus.textContent = T.liveSaved;
      });
    }
    if (clearLiveBtn) {
      clearLiveBtn.addEventListener("click", function () {
        state.liveConfig = { endpoint: "", apiKey: "", model: "" };
        if ($("liveEndpointUrl")) $("liveEndpointUrl").value = "";
        if ($("liveModelName")) $("liveModelName").value = "";
        if ($("liveApiKey")) $("liveApiKey").value = "";
        if (liveStatus) liveStatus.textContent = T.liveCleared;
      });
    }
  }

  function renderAll() {
    renderScenarioPills();
    renderControls();
    renderAnswerPanel();
    renderTraceAndGraph();
    renderEvidenceSection();
    renderOntologyManager();
  }

  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    initInteractiveBindings();
    renderAll();
  });
})();

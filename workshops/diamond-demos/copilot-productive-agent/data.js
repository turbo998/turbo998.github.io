/* Data & Localization Model for Microsoft Copilot Productive Agent Workbench
   Supports: en (English UI), zh-hk (Traditional Chinese HK), zh-cn (Simplified Chinese)
   Editions: "partner_local" (Enterprise HK Workshop local package) | "public" (Sanitized Diamond Demo Hub) */

window.WORKBENCH_DATA = (function () {
  const docEl = typeof document !== "undefined" ? document.documentElement : null;
  const EDITION = (docEl && docEl.dataset && docEl.dataset.edition) || window.WORKBENCH_EDITION || "public";
  const IS_CINEMA = typeof window !== "undefined" && new URLSearchParams(window.location.search).get("cinema") === "1";
  const IS_PARTNER = EDITION === "partner_local" || EDITION === "partner_local";

  // Use sanitized enterprise domain in public edition and inside recorded ?cinema=1 video frames
  const TENANT_DOMAIN = IS_PARTNER && EDITION === "partner_local" && !IS_CINEMA ? "zava-enterprise.com" : "zava-enterprise.com";
  const USER_UPN = IS_PARTNER && EDITION === "partner_local" && !IS_CINEMA
    ? "daniella.booker@zava-enterprise.com"
    : "daniella.booker@zava-enterprise.com";
  const NOVA_UPN = IS_PARTNER && EDITION === "partner_local" && !IS_CINEMA
    ? "nova.daniellab@zava-enterprise.com"
    : "nova.daniellab@zava-enterprise.com";

  const SKU_DEFAULT = [
    { code: "ZV-HM-204", name: "Nordic Ceramic Aroma Diffuser Pro", cat: "Home Living", qty: 500, onHand: 320, unitPrice: 680, unitCost: 528, discountPct: 4.5, note: "180u arriving Kwai Tsing Thu" },
    { code: "ZV-KT-118", name: "Double-Wall Espresso Thermal Carafe", cat: "Kitchen & Dining", qty: 420, onHand: 610, unitPrice: 540, unitCost: 424, discountPct: 4.0, note: "+3.2% cold-chain surcharge" },
    { code: "ZV-TR-309", name: "Ultralight Cabin Organizer Set (4pc)", cat: "Travel Gear", qty: 650, onHand: 900, unitPrice: 460, unitCost: 332, discountPct: 2.0, note: "Full ATP stock ready" },
    { code: "ZV-LP-412", name: "Ambient Cordless Brass Table Lamp", cat: "Lighting", qty: 380, onHand: 440, unitPrice: 890, unitCost: 658, discountPct: 2.5, note: "Full ATP stock ready" },
    { code: "ZV-BD-105", name: "Organic Mulberry Silk Pillowcase Duo", cat: "Bedding", qty: 520, onHand: 780, unitPrice: 620, unitCost: 452, discountPct: 2.0, note: "Promo hero bundle SKU" },
    { code: "ZV-BN-880", name: "Seasonal Core Restock Assortment (7 SKUs)", cat: "Core Restock", qty: 940, onHand: 1350, unitPrice: 910, unitCost: 676, discountPct: 1.5, note: "7 standard replenishment SKUs" }
  ];

  const I18N = {
    en: {
      brandTitle: EDITION === "partner_local"
        ? "Zava Commercial Ops · Microsoft Copilot Unified Productive Agent"
        : "Zava Commercial Ops · Microsoft Copilot Unified Productive Agent",
      brandSub: EDITION === "partner_local"
        ? `Frontline Scenario (Daniella Booker · Key Account Specialist) · Verified Diamond Tenant (${TENANT_DOMAIN})`
        : `Frontline Scenario (Daniella Booker · Key Account Specialist) · Diamond Reference Architecture (${TENANT_DOMAIN})`,
      backToHub: "← Diamond Demo Center",
      tabs: {
        brief: { label: "0 · Scenario & Workflow", verb: "Pre-Demo Brief" },
        chat: { label: "1 · Copilot Chat", verb: "Assist" },
        cowork: { label: "2 · Copilot Cowork", verb: "Delegate" },
        code: { label: "3 · Copilot Code", verb: "Build" },
        autopilot: { label: "4 · Autopilot", verb: "Automate" },
        matrix: { label: "5 · 4-Mode Matrix & Video", verb: "Architecture" }
      },
      cues: {
        brief: "Start Here Before the Live Demo: Review Zava's HK$2.42M urgent restock storyline, the 6 participating roles, the end-to-end 4-mode workflow diagram, and all 5 demo scenarios.",
        chat: "Frontline Pain: 14 unread buyer emails + 45-min warehouse call + scattered rebate PDFs. Chat synthesizes context in seconds and opens a side-by-side Checklist.",
        cowork: "When Chat isn't enough: Delegate a 5-step multi-app deliverable (Fabric IQ → Excel → PowerPoint → Outlook → Teams) with a Human-in-the-Loop approval gate.",
        code: "Stop emailing broken v5 spreadsheets: Turn the quote workbook into a reusable floor-margin calculator web app in plain English—zero IT backlog.",
        autopilot: "Beyond reactive prompts: Nova (Daniella's Autopilot with its own Entra Agent ID) triages overnight mail, nudges Finance, and refreshes the 2 PM brief.",
        matrix: "Compare Assist / Delegate / Build / Automate side-by-side, watch the 1080p multi-audio showcase video, or launch the Diamond tenant portals."
      },
      cueBadge: "Purview: Internal \\ Commercial · Entra OBO",
      checklistItems: [
        { id: "c1", text: "Propose Split Delivery for ZV-HM-204 (320u immediate + 180u Friday vessel arrival)", done: true },
        { id: "c2", text: "Apply updated +3.2% Kwai Tsing handling surcharge on ZV-KT-118 cost base", done: true },
        { id: "c3", text: "Cap Tier-2 seasonal bundle rebate at 2.0% and verify >= 18.0% SKU floor margin", done: true },
        { id: "c4", text: "Obtain Finance rebate sign-off (Babak Shammas) & Warehouse slot lock (Kat Larsson) before 2:00 PM", done: false }
      ],
      matrixTitle: "Frontline Operating Model: When to Use Chat, Cowork, Code, or Autopilot",
      matrixEyebrow: "PRODUCTIVE AGENT 4-MODE SELECTION MATRIX · USL + UBB GOVERNANCE",
      videoEyebrow: "1080P FULL-HD WALKTHROUGH · MULTI-AUDIO & BILINGUAL SUBTITLES",
      videoTitle: "End-to-End Frontline Storyline: HarbourView HK$2.42M Seasonal Restock",
      archEyebrow: "ENTERPRISE IQ + AGENT 365 CONTROL PLANE",
      archTitle: "Unified Work IQ + Fabric IQ Grounding with Microsoft 365 E7 & Entra Agent ID"
    },
    "zh-hk": {
      brandTitle: EDITION === "partner_local"
        ? "Zava 商業運營 · Microsoft Copilot 全能生產力智能體工作台"
        : "Zava 商業營運 · Microsoft Copilot 一體化生產力智能體演示",
      brandSub: EDITION === "partner_local"
        ? `業務部門一線員工視角（Daniella Booker · 大客戶商務專員）· 已驗證 Diamond 租戶 (${TENANT_DOMAIN})`
        : `業務部門一線員工視角（Daniella Booker · 大客戶商務專員）· Diamond 企業參考架構 (${TENANT_DOMAIN})`,
      backToHub: "← 返回 Diamond 演示中心",
      tabs: {
        brief: { label: "0 · 業務場景與工作流", verb: "演示導讀" },
        chat: { label: "1 · Copilot Chat", verb: "輔助 Assist" },
        cowork: { label: "2 · Copilot Cowork", verb: "委派 Delegate" },
        code: { label: "3 · Copilot Code", verb: "構建 Build" },
        autopilot: { label: "4 · Autopilot", verb: "自動推進 Automate" },
        matrix: { label: "5 · 四模式選型與演示影片", verb: "架構總覽" }
      },
      cues: {
        brief: "演示前必讀導覽：先掌握 Zava 香港 HK$242 萬連鎖百貨補貨急單背景、6 個參與角色分工、端到端工作流示意圖與全部 5 幕演示場景，再開始實機體驗。",
        chat: "一線痛點：14 封客戶追單電郵 + 45 分鐘倉庫會議錄音 + 散落返利政策。Chat 秒級整合 Work IQ 並打開並列核對清單。",
        cowork: "超越單輪問答：一句話委派跨 5 個應用的報價與提案包（Fabric IQ → Excel → PPT → Outlook → Teams），外發前停在人工審批卡。",
        code: "告別改壞公式的 Excel v5：用自然語言把報價邏輯變成團隊共用的「促銷毛利紅線計算器」Web 應用，零代碼即時發佈。",
        autopilot: "從人找事到事找人：專屬雲端隊友 Nova（獨立 Entra Agent ID）7×24 分流電郵、催辦財務返利簽批，並自動更新下午簡報。",
        matrix: "一屏對比 Assist / Delegate / Build / Automate 適用邊界、USL+UBB 商務模式、1080p 粵/普/英演示影片及 Diamond 租戶入口。"
      },
      cueBadge: "Purview 標籤：內部 \\ 商務機密 · Entra 權限繼承",
      checklistItems: [
        { id: "c1", text: "針對緊缺款 ZV-HM-204 提出分批交貨（現貨 320 件即發 + 180 件週五到港補發）", done: true },
        { id: "c2", text: "在 ZV-KT-118 到岸成本中計入最新 +3.2% 葵青冷鏈附加費", done: true },
        { id: "c3", text: "套用 Tier-2 季度組合 2.0% 返利上限，並逐項核驗單品毛利率 >= 18.0% 紅線", done: true },
        { id: "c4", text: "明午 14:00 截單前完成財務（Babak Shammas）與倉配（Kat Larsson）聯合簽批", done: false }
      ],
      matrixTitle: "一線業務選型指南：何時使用 Chat、Cowork、Code 與 Autopilot？",
      matrixEyebrow: "PRODUCTIVE AGENT 四大模式選型矩陣 · USL + UBB 混合授權",
      videoEyebrow: "1080P 高清實錄 · 英語 / 粵語 / 普通話音軌與繁英雙語字幕",
      videoTitle: "業務一線全流程串聯：HarbourView HK$2.42M 季度補貨與促銷組合急單",
      archEyebrow: "ENTERPRISE IQ + AGENT 365 安全治理底座",
      archTitle: "Work IQ × Fabric IQ 雙引擎語義底座與 Microsoft 365 E7 智能體身份治理"
    },
    "zh-cn": {
      brandTitle: "Zava 商业运营 · Microsoft Copilot 一体化生产力智能体工作台",
      brandSub: `业务部门一线员工视角（Daniella Booker · 大客户商务专员）· Diamond 企业级参考架构 (${TENANT_DOMAIN})`,
      backToHub: "← 返回 Diamond 演示中心",
      tabs: {
        brief: { label: "0 · 业务场景与工作流", verb: "演示导读" },
        chat: { label: "1 · Copilot Chat", verb: "辅助 Assist" },
        cowork: { label: "2 · Copilot Cowork", verb: "委派 Delegate" },
        code: { label: "3 · Copilot Code", verb: "构建 Build" },
        autopilot: { label: "4 · Autopilot", verb: "自动推进 Automate" },
        matrix: { label: "5 · 四模式选型与演示视频", verb: "架构与视频" }
      },
      cues: {
        brief: "演示前必读导览：先了解 Zava 香港 HK$242 万连锁百货补货急单背景、6 个参与角色分工、端到端工作流示意图与全部 5 幕演示场景，再进入实机交互。",
        chat: "一线痛点：14 封买手追单邮件 + 45 分钟仓库会议纪要 + 返利制度文档。Chat 秒级拉通 Work IQ 并生成并列 Word 核对清单。",
        cowork: "超越对话问答：一句话委派跨 5 个应用的报价与提案交付包（Fabric IQ → Excel → PPT → Outlook → Teams），外发前执行人工审批。",
        code: "告别满天飞的报价表 v5：用自然语言将 Excel 测算逻辑生成为团队共享的“促销毛利红线计算器”Web 应用，零代码托管发布。",
        autopilot: "7×24 全天候数字同事：拥有独立 Entra Agent ID 的 Nova 夜间自动分流邮件、催办财务返利审批，并刷新下午客户会前简报。",
        matrix: "完整对比 Assist / Delegate / Build / Automate 四大模式边界、USL+UBB 计费架构、1080p 分章演示视频与 Diamond 租户验证。"
      },
      cueBadge: "Purview 标签：内部 \\ 商务机密 · Entra OBO 透传",
      checklistItems: [
        { id: "c1", text: "针对紧缺款 ZV-HM-204 制定分批交货方案（现货 320 件先发 + 180 件周五到港补发）", done: true },
        { id: "c2", text: "将葵青港区最新 +3.2% 温控附加费计入 ZV-KT-118 到岸成本", done: true },
        { id: "c3", text: "锁定 Tier-2 季度组合 2.0% 返利上限，确保全线单品毛利率不低于 18.0% 红线", done: true },
        { id: "c4", text: "明日 14:00 截单前完成财务（Babak Shammas）与仓配（Kat Larsson）会签", done: false }
      ],
      matrixTitle: "一线业务选型矩阵：何时使用 Chat、Cowork、Code 与 Autopilot？",
      matrixEyebrow: "PRODUCTIVE AGENT 四大模式决策矩阵 · USL + UBB 治理模型",
      videoEyebrow: "1080P 全高清实录 · 双语字幕与分章回放",
      videoTitle: "一线员工端到端实战：HarbourView HK$2.42M 季度补货与促销组合急单",
      archEyebrow: "ENTERPRISE IQ + AGENT 365 统一治理平面",
      archTitle: "Work IQ × Fabric IQ 语义底座与 Microsoft 365 E7 智能体安全治理"
    }
  };

  const CHAPTER_CARDS = {
    intro: {
      kicker: "MICROSOFT COPILOT · UNIFIED PRODUCTIVE AGENT",
      title: "One Frontline Employee. Four Operating Modes.",
      sub: "How Daniella Booker turns an urgent HK$2.42M 12-SKU key-account restock request into an approved quote, a reusable team calculator, and 24/7 proactive follow-up.",
      pills: [
        { icon: "copilot-ribbon.png", text: "1 · Chat (Assist)" },
        { icon: "excel.png", text: "2 · Cowork (Delegate)" },
        { icon: "power-platform.png", text: "3 · Code (Build)" },
        { icon: "entra.png", text: "4 · Autopilot (Automate)" }
      ]
    },
    chat: {
      kicker: "MODE 1 OF 4 · COPILOT CHAT (ASSIST)",
      title: "Instant Context Across Emails, Calls & Policies",
      sub: "Synthesize 14 unread Outlook emails, Friday's 45-minute warehouse Teams call, and SharePoint rebate rules into a Purview-governed Order Gap Checklist.",
      pills: [
        { icon: "outlook.png", text: "14 Buyer Emails" },
        { icon: "teams.png", text: "Warehouse Call Transcript" },
        { icon: "sharepoint.png", text: "FY27 Rebate Policy" },
        { icon: "word.png", text: "Live Checklist Canvas" }
      ]
    },
    cowork: {
      kicker: "MODE 2 OF 4 · COPILOT COWORK (DELEGATE)",
      title: "Goal-Driven Multi-App Execution with Human Approval",
      sub: "Delegate the entire quote package: query Fabric IQ stock & cost, build the 12-SKU Excel quote, generate an 8-slide PowerPoint proposal, and stage sign-off invites.",
      pills: [
        { icon: "fabric.png", text: "Fabric IQ Live Stock" },
        { icon: "excel.png", text: "12-SKU Quote Workbook" },
        { icon: "powerpoint.png", text: "8-Slide Customer Deck" },
        { icon: "teams.png", text: "Human-in-the-Loop Gate" }
      ]
    },
    code: {
      kicker: "MODE 3 OF 4 · COPILOT CODE (BUILD)",
      title: "Zero-Code Interactive Margin Calculator for the Team",
      sub: "Turn fragile spreadsheet logic into a live web app with 18% floor-margin guardrails and publish to 12 sales reps on Copilot Managed Runtime.",
      pills: [
        { icon: "excel.png", text: "Workbook → Web App" },
        { icon: "shield-check.png", text: "18% Floor-Margin Guardrail" },
        { icon: "entra.png", text: "Entra ID Access Inherited" }
      ]
    },
    autopilot: {
      kicker: "MODE 4 OF 4 · COPILOT AUTOPILOT (AUTOMATE)",
      title: "24/7 Proactive Follow-Up & Pre-Call Refresh",
      sub: "With its own Entra Agent ID and persistent memory, Nova triages overnight messages, nudges Finance on rebates, and updates the quote when stock arrives early.",
      pills: [
        { icon: "entra.png", text: "Agent 365 Identity" },
        { icon: "teams.png", text: "Finance Rebate Nudge" },
        { icon: "outlook.png", text: "06:42 AM Restock Sync" }
      ]
    },
    outro: {
      kicker: "MICROSOFT 365 COPILOT · ENTERPRISE IQ + AGENT 365",
      title: "Assist · Delegate · Build · Automate — Governed in One Flow",
      sub: "Work IQ + Fabric IQ semantic grounding · Multi-model Council · USL + UBB elastic capacity · End-to-end Microsoft Purview & Entra ID protection.",
      pills: [
        { icon: "m365.png", text: "Microsoft 365 E7" },
        { icon: "fabric.png", text: "Work IQ + Fabric IQ" },
        { icon: "purview.png", text: "Purview Sensitivity Inherited" },
        { icon: "entra.png", text: "Agent 365 Governance" }
      ]
    }
  };

  const SCENARIO_BRIEF = {
    en: {
      eyebrow: "PRE-DEMO CUSTOMER BRIEFING · BUSINESS CONTEXT, ROLES & WORKFLOW ARCHITECTURE",
      title: "One Urgent HK$2.42M Key-Account Order Across Four Copilot Modes",
      lead: "Before launching the live Microsoft 365 Copilot workbench, review this 2-minute customer briefing to understand Zava Hong Kong's urgent key-account restock challenge, the 6 participating roles, the end-to-end role workflow diagram, and all 5 live demo scenarios.",
      ctaStart: "▶ Start Guided Demo · Mode 1: Copilot Chat →",
      ctaVideo: "🎬 Watch 1080p Walkthrough Video",
      quickJumpLabel: "Jump directly to any demo stage:",
      kpis: [
        {
          label: "CUSTOMER & ORDER SCOPE",
          val: "HK$2,418,600",
          sub: "HarbourView Lifestyle · 6 HK Flagship Stores · 12 SKUs (3,410 units)"
        },
        {
          label: "SLA & SUPPLY EXCEPTIONS",
          val: "Tomorrow 14:00 HKT",
          sub: "ZV-HM-204 short 180u (320 ATP / 500 req) · ZV-KT-118 +3.2% cold-chain fee"
        },
        {
          label: "PRICING & MARGIN GUARDRAIL",
          val: ">= 18.0% SKU Floor",
          sub: ">= 20.0% blended target · 2.0% Tier-2 Gold Rebate (>HK$2.0M needs Finance sign-off)"
        },
        {
          label: "CYCLE-TIME & SECURITY SHIFT",
          val: "3.5 hrs → 12 mins",
          sub: "M365 E7 · Work IQ + Fabric IQ · Purview Internal \\ Commercial · Entra Agent ID"
        }
      ],
      beforeCard: {
        tag: "BEFORE · FRAGMENTED MANUAL EXECUTION (~3.5 HRS + MARGIN RISK)",
        items: [
          "Manually cross-reading 14 unread buyer emails, a 45-min warehouse Teams recording, and SharePoint PDF rebate rules.",
          "Copying last month's Excel v5 workbook, missing Monday's +3.2% cold-chain surcharge and silently breaching the 18.0% SKU floor margin.",
          "Chasing Warehouse and Finance sign-offs manually across Outlook calendars and Teams chats while missing overnight customs updates."
        ]
      },
      afterCard: {
        tag: "WITH COPILOT · ONE UNIFIED PRODUCTIVE AGENT (~12 MINS + 24/7 FOLLOW-UP)",
        items: [
          "Mode 1 (Chat · Assist) & Mode 2 (Cowork · Delegate): Ground M365 + Fabric IQ in seconds and assemble the Excel quote, 8-slide deck, and review invite behind a human approval gate.",
          "Mode 3 (Code · Build): Turn fragile spreadsheet logic into a governed floor-margin web app published to 12 HK sales reps with zero IT backlog.",
          "Mode 4 (Autopilot · Automate): Digital worker Nova (with dedicated Entra Agent ID) triages overnight mail, nudges Finance, resolves calendar clashes, and refreshes the quote."
        ]
      },
      rolesEyebrow: "PARTICIPATING PERSONAS · FRONTLINE BUSINESS-UNIT & AGENT ROSTER",
      rolesTitle: "Who Does What: 5 Business Stakeholders + 1 Agent 365 Digital Colleague",
      rolesSub: "Designed from a frontline commercial specialist's perspective rather than abstract C-suite dashboards, showing realistic cross-department handoffs and human-in-the-loop accountability.",
      roles: [
        {
          code: "MC",
          accent: "sky",
          badge: "External Customer Trigger",
          name: "May Chow",
          org: "Buyer · HarbourView Lifestyle (6 HK Flagship Stores)",
          icons: ["outlook.png"],
          duty: "Sends 14 urgent restock & promo bundle emails requesting a binding 12-SKU quote (HK$2.42M) before tomorrow's 2:00 PM HKT buyer call.",
          stages: "Triggers Mode 1 (Chat) · Receives final package after Mode 4"
        },
        {
          code: "DB",
          accent: "teal",
          badge: "Primary Demo Operator (You)",
          name: "Daniella Booker",
          org: "Key Account Specialist · Sales & Revenue Ops (M365 E7)",
          icons: ["copilot-ribbon.png", "word.png", "excel.png", "power-platform.png"],
          duty: "Orchestrates the entire response across Chat, Cowork, Code, and Autopilot—reviewing every Human-in-the-Loop approval gate before outbound dispatch.",
          stages: "Operates Modes 1, 2, 3 & approves Mode 4 queue"
        },
        {
          code: "KL",
          accent: "indigo",
          badge: "Supply Chain & Logistics",
          name: "Kat Larsson",
          org: "Warehouse Lead · Factory Ops & Distribution (Kwai Tsing Hub)",
          icons: ["teams.png", "fabric.png", "outlook.png"],
          duty: "Flags ZV-HM-204 stock gap (320 ATP vs 500 req) and ZV-KT-118 +3.2% cold-chain fee in Friday's call; emails 06:42 AM early customs clearance.",
          stages: "Grounded in Mode 1 & 2 · Rescheduled & synced in Mode 4"
        },
        {
          code: "BS",
          accent: "amber",
          badge: "Pricing & Margin Approver",
          name: "Babak Shammas",
          org: "Finance Controller · Finance & Procurement",
          icons: ["sharepoint.png", "excel.png", "teams.png"],
          duty: "Governs the FY27 Tier-2 Gold 2.0% seasonal rebate (>HK$2.0M) and enforces the mandatory >= 18.0% per-SKU floor margin guardrail.",
          stages: "Invited in Mode 2 · Nudged with 22.1% proof in Mode 4"
        },
        {
          code: "DP",
          accent: "purple",
          badge: "Commercial Team Lead",
          name: "David Power",
          org: "Director · Sales & Revenue Operations (12 HK Reps)",
          icons: ["teams.png", "power-platform.png", "entra.png"],
          duty: "Reviews the staged Teams channel sign-off summary in Mode 2 and adopts Daniella's governed Promo Margin Calculator web app for all 12 HK reps.",
          stages: "Aligned in Mode 2 · Team empowered in Mode 3"
        },
        {
          code: "NV",
          accent: "emerald",
          badge: "Agent 365 Digital Teammate",
          name: "Nova (Daniella's Autopilot)",
          org: `Autonomous Cloud Worker · ${NOVA_UPN}`,
          icons: ["entra.png", "copilot-ribbon.png", "purview.png"],
          duty: "Runs 24/7 with its own Entra Agent ID and persistent memory: triages 29 overnight messages, drafts Babak's nudge, fixes Kat's 11:00 AM clash, and refreshes the quote.",
          stages: "Executes Mode 4 (Autopilot) under 1-click HITL"
        }
      ],
      diagramEyebrow: "END-TO-END ROLE & SYSTEM WORKFLOW DIAGRAM · CLICK ANY STAGE NODE TO LAUNCH",
      diagramTitle: "Role Swimlane & 4-Mode Control / Data Plane Schematic",
      diagramSub: "Trace how an urgent external buyer request flows across frontline collaborators, the four Microsoft Copilot operating modes, Enterprise IQ semantic grounding, and Zero-Trust governance.",
      svg: {
        headerTitle: "ZAVA HONG KONG COMMERCIAL WORKFLOW · HARBOURVIEW HK$2.42M 12-SKU SEASONAL RESTOCK & PROMO QUOTE",
        headerRight: "CLICK ANY STAGE BOX (01-04) TO OPEN LIVE WORKBENCH",
        lanes: [
          { title: "1. BUSINESS ROLES", sub: "Buyer, Ops, Finance & Team" },
          { title: "2. DANIELLA × COPILOT", sub: "4 Operating Modes + HITL Gates" },
          { title: "3. ENTERPRISE IQ PLANE", sub: "Work IQ · Fabric IQ · Runtimes" },
          { title: "4. ZERO-TRUST & FINOPS", sub: "Entra ID · Purview · USL + UBB" }
        ],
        roleNodes: [
          { title: "May Chow (HarbourView Buyer)", line1: "14 restock emails · HK$2.42M", line2: "Cutoff: Tomorrow 14:00 HKT" },
          { title: "Kat Larsson & Babak Shammas", line1: "Warehouse ATP + Finance 2% Rebate", line2: "16:00 HKT Sign-Off Review" },
          { title: "David Power & 12 HK Sales Reps", line1: "Sales & Revenue Operations Group", line2: "Reuse Margin Guardrail Web App" },
          { title: "Kat (06:42 Mail) & Babak (Teams)", line1: "200u ZV-HM-204 Early Customs Clear", line2: "11:30 Reschedule & Rebate Nudge" }
        ],
        modeNodes: [
          {
            tab: "chat",
            kicker: "STAGE 01 · COPILOT CHAT (ASSIST)",
            title: "Cross-App Synthesis & Checklist",
            line1: "2.4s synthesis of mails, call & policy",
            line2: "Side-by-side Word Gap Checklist",
            gate: "HITL: Inline Review & Co-Edit"
          },
          {
            tab: "cowork",
            kicker: "STAGE 02 · COPILOT COWORK (DELEGATE)",
            title: "5-Step Multi-App Quote Package",
            line1: "Fabric IQ → 12-SKU .xlsx → 8-Slide .pptx",
            line2: "Matches calendars & stages Teams post",
            gate: "HITL Gate: Approve & Send"
          },
          {
            tab: "code",
            kicker: "STAGE 03 · COPILOT CODE (BUILD)",
            title: "Promo Margin Calculator Web App",
            line1: "Workbook → React/Python App (v1 → v2)",
            line2: "<18.0% Red Alert + Auto-Fix Solver",
            gate: "HITL Gate: Publish to 12 HK Reps"
          },
          {
            tab: "autopilot",
            kicker: "STAGE 04 · AUTOPILOT NOVA (AUTOMATE)",
            title: "24/7 Proactive Deal Follow-Up",
            line1: "Triages 29 mails · Nudges Finance",
            line2: "11:30 Clash Fix + 06:42 Full-ATP Sync",
            gate: "HITL Queue: 3× 1-Click Approvals"
          }
        ],
        dataNodes: [
          { title: "Work IQ (M365 Graph OBO)", sub: "14 Emails · 45m Call (31:18) · Rebate Doc" },
          { title: "Fabric IQ + Multi-App Sandbox", sub: "zava_hk_inventory_pricing (380ms RLS)" },
          { title: "Copilot Managed Runtime", sub: "Sandboxed Web App · Read-Only OBO" },
          { title: "Agent 365 Cloud Workspace", sub: "Persistent Memory · Event Triggers" }
        ],
        govBanner: "UNIFIED GOVERNANCE & FINOPS PLANE · Microsoft 365 E7 · User OBO + Entra Agent ID (nova.daniellab) · Purview Internal \\ Commercial Inline DLP · Hybrid USL + UBB Metering"
      },
      scenariosEyebrow: "COMPLETE DEMO SCENARIO GUIDE · ALL 5 INTERACTIVE WORKBENCH STAGES",
      scenariosTitle: "What Every Demo Scenario Covers & How to Experience It",
      scenariosSub: "Each stage builds directly on the artifacts produced in the previous step—demonstrating why modern enterprise work requires all four modes plus unified governance.",
      labels: {
        roles: "Roles Involved",
        pain: "Business Trigger & Pain",
        flow: "What Happens in the Demo",
        hitl: "Governance & HITL Gate",
        outcome: "Quantified Value"
      },
      scenarios: [
        {
          tab: "chat",
          num: "SCENARIO 01",
          mode: "Copilot Chat",
          verb: "Assist",
          accent: "sky",
          icons: ["outlook.png", "teams.png", "sharepoint.png", "word.png"],
          title: "Synthesize Fragmented Buyer Context & Open Order Gap Checklist",
          roles: "May Chow (Buyer) → Daniella Booker, citing Kat Larsson & Finance Policy",
          pain: "14 unread HarbourView emails, Friday's 45-min warehouse Teams call, and FY27 rebate rules sit in silos hours before quote cutoff.",
          flow: "Work IQ grounds all 3 M365 sources in 2.4s, flags the 180-unit ZV-HM-204 stock gap and +3.2% ZV-KT-118 cold-chain fee, and opens HarbourView_Order_Checklist.docx side-by-side.",
          hitl: "Inherits Purview Internal \\ Commercial sensitivity label automatically; specialist toggles action items inline.",
          outcome: "60 mins manual triage → 30 secs unified readiness checklist.",
          cta: "Launch Scenario 1 · Chat →"
        },
        {
          tab: "cowork",
          num: "SCENARIO 02",
          mode: "Copilot Cowork",
          verb: "Delegate",
          accent: "teal",
          icons: ["fabric.png", "excel.png", "powerpoint.png", "outlook.png", "teams.png"],
          title: "Delegate the 5-Step Multi-App Quote, Proposal Deck & Sign-Off Invite",
          roles: "Daniella Booker → Cowork Cloud Sandbox → Kat Larsson, Babak Shammas & David Power",
          pain: "Pulling live stock/costs, building an XLOOKUP Excel quote, designing an 8-slide customer deck, and matching calendars takes ~2 hours across 5 apps.",
          flow: "One prompt executes 5 async steps: queries Fabric IQ zava_hk_inventory_pricing (380ms) → builds HarbourView_12SKU_Quote.xlsx → generates 8-slide PPTX → holds 16:00 HKT review slot → drafts Teams post.",
          hitl: "Mandatory Human-in-the-Loop Approval Gate pauses external/internal communications until Daniella clicks Approve & Send.",
          outcome: "5-app deliverable package assembled in 1 cloud run with zero CSV exports.",
          cta: "Launch Scenario 2 · Cowork →"
        },
        {
          tab: "code",
          num: "SCENARIO 03",
          mode: "Copilot Code",
          verb: "Build",
          accent: "purple",
          icons: ["excel.png", "power-platform.png", "shield-check.png", "entra.png"],
          title: "Convert Fragile Excel Quote into a Team Margin-Guardrail Web App",
          roles: "Daniella Booker (Citizen Builder) → David Power & 12 HK Key-Account Sales Reps",
          pain: "Emailing Quote_v5_FINAL.xlsx causes broken formulas and ad-hoc discounts that breach the mandatory 18.0% SKU floor margin.",
          flow: "Converts the quote workbook into a live web app (v1), then prompts v2 to highlight <18.0% rows in red, run the 1-click Auto-Fix Floor Margin solver (22.1% blended, 0 alerts), and publish.",
          hitl: "Published to Entra group Sales and Revenue Operations on Copilot Managed Runtime with read-only OBO token and external sharing blocked.",
          outcome: "Zero IT backlog; 100% floor-margin compliance across 12 HK sales reps.",
          cta: "Launch Scenario 3 · Code →"
        },
        {
          tab: "autopilot",
          num: "SCENARIO 04",
          mode: "Copilot Autopilot",
          verb: "Automate",
          accent: "amber",
          icons: ["entra.png", "teams.png", "outlook.png", "excel.png"],
          title: "24/7 Event-Driven Deal Follow-Up & Early Customs Quote Refresh by Nova",
          roles: "Nova (Agent 365 Digital Worker) → Daniella Booker, Babak Shammas & Kat Larsson",
          pain: "Unsigned overnight Finance rebates, morning warehouse inspection clashes, and 06:42 AM container arrival emails risk derailing the 2:00 PM buyer call.",
          flow: "With zero prompts typed, Nova triages 29 overnight messages, drafts Babak's rebate nudge with 22.1% margin proof, moves the clashing 11:00 AM review to 11:30 AM, and updates the quote to 100% full dispatch.",
          hitl: "Dedicated Entra Agent ID audited via Agent 365; all 3 outbound actions wait in Needs your input for 1-click human approval.",
          outcome: "Zero missed overnight signals; 2:00 PM buyer brief ready before 08:30 AM.",
          cta: "Launch Scenario 4 · Autopilot →"
        },
        {
          tab: "matrix",
          num: "SCENARIO 05",
          mode: "4-Mode Matrix & 1080p Video",
          verb: "Architecture",
          accent: "emerald",
          icons: ["m365.png", "fabric.png", "purview.png", "entra.png"],
          title: "Decision Matrix, Multi-Audio 1080p Walkthrough & Enterprise IQ Control Plane",
          roles: "AI Solution Architects, CISO / IT Governance Leaders & Commercial BU Heads",
          pain: "Decision-makers need clear selection criteria across Assist / Delegate / Build / Automate, hybrid USL + UBB licensing clarity, and verifiable security posture.",
          flow: "Compares all 4 modes side-by-side, plays the recorded 1080p Full-HD showcase with English / Cantonese / Mandarin narrations, and links directly to M365 Copilot, Entra Agent 365, Fabric IQ, and Purview.",
          hitl: "Maps Microsoft 365 E7 + Agent 365 identity lifecycle, Purview inline DLP, and hybrid USL + UBB capacity governance.",
          outcome: "Actionable blueprint for customer pilot scoping & enterprise scale-out.",
          cta: "Open Matrix & 1080p Video →"
        }
      ]
    },

    "zh-hk": {
      eyebrow: "演示前客戶導讀 · 業務急單背景、參與角色與端到端工作流示意圖",
      title: "一張 HK$242 萬大客戶補貨急單，完整串聯 Copilot 四大工作模式",
      lead: "在進入 Microsoft 365 Copilot 實機工作台之前，建議先用 2 分鐘瀏覽本頁導讀：快速了解 Zava 香港大客戶急單挑戰、6 個跨部門與智能體角色分工、端到端工作流示意圖，以及全部 5 幕演示場景的核心看點。",
      ctaStart: "▶ 開始逐步演示 · 模式 1：Copilot Chat →",
      ctaVideo: "🎬 觀看 1080p 粵/普/英演示影片",
      quickJumpLabel: "或直接跳轉至任一演示場景：",
      kpis: [
        {
          label: "大客戶與急單規模",
          val: "HK$2,418,600",
          sub: "HarbourView Lifestyle · 香港 6 間旗艦店 · 12 款季末補貨與促銷組合（共 3,410 件）"
        },
        {
          label: "報價截單與供應鏈異動",
          val: "明日 14:00 HKT",
          sub: "ZV-HM-204 現貨缺口 180 件（現貨 320 / 需求 500）· ZV-KT-118 新增 +3.2% 冷鏈附加費"
        },
        {
          label: "毛利紅線與返利規範",
          val: "單品 >= 18.0% 紅線",
          sub: "整單綜合毛利目標 >= 20.0% · 滿 HK$200 萬享 2.0% 金級返利（須財務簽批）"
        },
        {
          label: "作業耗時與治理升級",
          val: "3.5 小時 → 12 分鐘",
          sub: "M365 E7 · Work IQ + Fabric IQ · Purview 內部\\商務機密繼承 · Entra Agent ID"
        }
      ],
      beforeCard: {
        tag: "導入前 · 跨應用人手割裂作業（耗時約 3.5 小時 + 破底價風險）",
        items: [
          "逐封翻查 14 封買手追單電郵、重聽 45 分鐘葵青倉配 Teams 錄音，再去 SharePoint 翻找 PDF 返利制度。",
          "複製上月 Excel 報價表 v5 改數字，漏計週一生效的 +3.2% 冷鏈附加費，導致部分促銷單品跌破 18.0% 毛利紅線。",
          "在 Outlook 與 Teams 之間反覆人手對期、催簽財務與倉庫審批，且容易漏看清晨貨櫃提前清關電郵。"
        ]
      },
      afterCard: {
        tag: "導入後 · 一體化生產力智能體協同（約 12 分鐘完成 + 7×24 主動跟進）",
        items: [
          "模式 1（Chat 輔助）+ 模式 2（Cowork 委派）：秒級拉通 M365 與 Fabric IQ 實時庫存成本，自動產出 Excel 報價單、8 頁提案 PPT 與審批會議草稿，外發前嚴守人工審批閘口。",
          "模式 3（Code 構建）：用自然語言把脆弱 Excel 公式升級為受控 Web 微應用，內置 18% 紅線預警與一鍵修正，零 IT 排期發佈予 12 位香港銷售代表。",
          "模式 4（Autopilot 自動推進）：具備獨立 Entra Agent ID 的數碼隊友 Nova 通宵分流電郵、催辦財務簽批、協調改期並自動刷新全額現貨簡報。"
        ]
      },
      rolesEyebrow: "參與角色一覽 · 一線業務部門協作與數碼員工分工",
      rolesTitle: "誰在參與這張訂單：5 位跨部門業務角色 + 1 位 Agent 365 數碼隊友",
      rolesSub: "全程聚焦真實業務部門一線專員視角（而非抽象高管看板），清晰呈現外部客戶觸發、跨部門核價簽批與人機協同邊界。",
      roles: [
        {
          code: "MC",
          accent: "sky",
          badge: "外部客戶觸發方",
          name: "May Chow",
          org: "採購買手 · HarbourView Lifestyle（香港 6 間旗艦百貨）",
          icons: ["outlook.png"],
          duty: "連發 14 封季末補貨與促銷組合電郵，要求在明日下午 2:00 HKT 電話會議前提交具約束力的 12-SKU 正式報價（HK$2.42M）。",
          stages: "觸發模式 1（Chat）· 於模式 4 完成後接收最終提案"
        },
        {
          code: "DB",
          accent: "teal",
          badge: "核心演示主角（一線專員）",
          name: "Daniella Booker",
          org: "大客戶商務專員 · 銷售與營收營運部（M365 E7）",
          icons: ["copilot-ribbon.png", "word.png", "excel.png", "power-platform.png"],
          duty: "以單一專員身份串聯使用 Chat、Cowork、Code 與 Autopilot，並在所有對外承諾與跨部門發送前把關人工審批閘口（HITL）。",
          stages: "主導模式 1、2、3 實操 · 一鍵拍板模式 4 待辦"
        },
        {
          code: "KL",
          accent: "indigo",
          badge: "倉儲與物流協同",
          name: "Kat Larsson",
          org: "倉配主管 · 生產與物流營運部（葵青貨櫃樞紐）",
          icons: ["teams.png", "fabric.png", "outlook.png"],
          duty: "於週五會議指出 ZV-HM-204 現貨僅 320 件（缺 180 件週四到港）及 ZV-KT-118 新增 +3.2% 冷鏈費；翌晨 06:42 發信通知貨櫃提前清關。",
          stages: "模式 1/2 提供庫存依據 · 模式 4 自動協調改期與清關同步"
        },
        {
          code: "BS",
          accent: "amber",
          badge: "財務返利與毛利審批",
          name: "Babak Shammas",
          org: "財務總監 · 財務與採購部",
          icons: ["sharepoint.png", "excel.png", "teams.png"],
          duty: "負責審批訂單滿 HK$200 萬的 Tier-2 金級 2.0% 季度返利，並嚴格把關單品毛利率不得低於 18.0% 紅線。",
          stages: "模式 2 受邀聯合評審 · 模式 4 接收附帶 22.1% 毛利證明的催簽提醒"
        },
        {
          code: "DP",
          accent: "purple",
          badge: "銷售團隊主管",
          name: "David Power",
          org: "部門主管 · 銷售與營收營運部（管理 12 位香港銷售代表）",
          icons: ["teams.png", "power-platform.png", "entra.png"],
          duty: "在 Teams 頻道審閱報價簽批摘要，並將 Daniella 用 Copilot Code 構建的「促銷毛利紅線計算器」推廣予全組 12 位香港同事復用。",
          stages: "模式 2 頻道對齊 · 模式 3 團隊規模化賦能"
        },
        {
          code: "NV",
          accent: "emerald",
          badge: "Agent 365 數碼員工",
          name: "Nova（Daniella 專屬 Autopilot）",
          org: `7×24 雲端自主智能體 · ${NOVA_UPN}`,
          icons: ["entra.png", "copilot-ribbon.png", "purview.png"],
          duty: "擁有獨立 Entra Agent ID 與長效記憶：通宵分流 29 封訊息、草擬財務催簽、化解 11:00 驗櫃撞期至 11:30，並按清關電郵自動刷新全額報價。",
          stages: "負責模式 4（Autopilot）全天候推進與待批呈報"
        }
      ],
      diagramEyebrow: "端到端角色協同與四模式工作流示意圖 · 點擊圖中任一階段方塊即可進入實機演示",
      diagramTitle: "跨部門角色泳道 × Copilot 四大模式 × 企業安全治理全景圖",
      diagramSub: "清晰展示外部買手急單如何流經一線商務專員、四種 Copilot 運作模式、Enterprise IQ 語義底座及零信任安全與計費平面。",
      svg: {
        headerTitle: "ZAVA 香港大客戶商務工作流 · HARBOURVIEW HK$242 萬（12-SKU）季末補貨與促銷組合報價全流程",
        headerRight: "點擊階段 01–04 任一方塊可直接啟動該模式",
        lanes: [
          { title: "1. 業務角色協同層", sub: "外部買手 · 倉配 · 財務 · 銷售團隊" },
          { title: "2. 一線專員 × 四模式", sub: "Daniella 主導 + 人工審批閘口" },
          { title: "3. ENTERPRISE IQ 底座", sub: "Work IQ · Fabric IQ · 雲端沙箱" },
          { title: "4. 零信任治理與計費", sub: "Entra ID · Purview · USL + UBB" }
        ],
        roleNodes: [
          { title: "May Chow（HarbourView 買手）", line1: "14 封補貨追單電郵 · HK$242 萬", line2: "截單時限：明日 14:00 HKT" },
          { title: "Kat（葵青倉配）& Babak（財務）", line1: "現貨缺口核實 + 2.0% 金級返利會簽", line2: "自動匹配今日 16:00 聯合評審" },
          { title: "David Power 與 12 位香港銷售", line1: "Sales & Revenue Ops 安全群組", line2: "共用 Web 版毛利紅線計算器" },
          { title: "Kat（06:42 電郵）& Babak（Teams）", line1: "200 件 ZV-HM-204 提前清關到庫", line2: "11:30 改期確認 + 財務催簽核准" }
        ],
        modeNodes: [
          {
            tab: "chat",
            kicker: "階段 01 · COPILOT CHAT（輔助 ASSIST）",
            title: "跨應用語境整合與缺口核對單",
            line1: "2.4 秒整合電郵、45m 錄音與返利政策",
            line2: "右側並列開啟 Word 訂單缺口核對單",
            gate: "人工把關：並列審閱與即時勾選"
          },
          {
            tab: "cowork",
            kicker: "階段 02 · COPILOT COWORK（委派 DELEGATE）",
            title: "跨五應用報價與提案包異步交付",
            line1: "查 Fabric IQ → 12-SKU Excel → 8 頁 PPT",
            line2: "自動對期草擬 Outlook 邀請與 Teams 帖文",
            gate: "審批閘口：點擊「批准並發送」方外發"
          },
          {
            tab: "code",
            kicker: "階段 03 · COPILOT CODE（構建 BUILD）",
            title: "零代碼構建促銷毛利紅線 Web 應用",
            line1: "Excel 報價表一鍵轉化互動應用 (v1→v2)",
            line2: "<18.0% 紅字預警 + 一鍵自動修正底價",
            gate: "發佈閘口：Entra 群組受控發佈 (12 人)"
          },
          {
            tab: "autopilot",
            kicker: "階段 04 · AUTOPILOT NOVA（自動推進）",
            title: "7×24 事件驅動跟單與清關自動刷新",
            line1: "零提示詞分流 29 封訊息 · 草擬財務催簽",
            line2: "化解 11:00 撞期 + 06:42 刷新全額報價",
            gate: "待辦佇列：Needs your input 一鍵拍板"
          }
        ],
        dataNodes: [
          { title: "Work IQ（M365 Graph OBO）", sub: "14 封電郵 · 45m 會議逐字稿 · 返利規範" },
          { title: "Fabric IQ + 多應用雲端沙箱", sub: "zava_hk_inventory_pricing（380ms RLS）" },
          { title: "Copilot 受管運行時（Managed）", sub: "React/Python 沙箱應用 · 唯讀 OBO 權杖" },
          { title: "Agent 365 專屬雲端工作區", sub: "長效記憶底座 · 郵件/日曆事件觸發" }
        ],
        govBanner: "統一安全治理與混合商務底座 · Microsoft 365 E7 · 用戶 OBO + 獨立 Entra Agent ID (nova.daniellab) · Purview 內部\\商務機密自動繼承與內聯 DLP · USL 坐席 + UBB 彈性計量"
      },
      scenariosEyebrow: "全演示場景逐幕詳解 · 覆蓋工作台全部 5 個交互階段",
      scenariosTitle: "5 大演示場景全覽：業務痛點、角色互動、治理閘口與量化價值",
      scenariosSub: "每一幕的產出物均直接成為下一幕的輸入，向客戶直觀證明為何企業需要完整的「輔助 → 委派 → 構建 → 自動推進」四模式閉環。",
      labels: {
        roles: "參與角色",
        pain: "業務觸發與痛點",
        flow: "實機演示動作與數據流",
        hitl: "安全治理與人工審批（HITL）",
        outcome: "量化業務成效"
      },
      scenarios: [
        {
          tab: "chat",
          num: "演示場景 01",
          mode: "Copilot Chat",
          verb: "輔助 Assist",
          accent: "sky",
          icons: ["outlook.png", "teams.png", "sharepoint.png", "word.png"],
          title: "秒級整合買手電郵、倉庫錄音與返利政策，生成並列核對清單",
          roles: "May Chow（買手觸發）→ Daniella Booker，關聯 Kat Larsson 與財務政策",
          pain: "截單前夕面對 14 封未讀追單電郵、週五 45 分鐘倉庫會議錄音及 SharePoint 返利文件，人手梳理極易遺漏關鍵風險。",
          flow: "輸入單一提示詞，Work IQ 於 2.4 秒內跨源檢索，精準標出 ZV-HM-204 缺貨 180 件與 ZV-KT-118 新增 +3.2% 冷鏈費，並在右側開啟 HarbourView_Order_Checklist.docx。",
          hitl: "自動繼承 Purview「內部 \\ 商務機密」敏感度標籤；專員可直接在右側畫布勾選核對項。",
          outcome: "60 分鐘跨系統爬梳縮短至 30 秒，零遺漏識別庫存與成本異動。",
          cta: "進入場景 1 · Copilot Chat →"
        },
        {
          tab: "cowork",
          num: "演示場景 02",
          mode: "Copilot Cowork",
          verb: "委派 Delegate",
          accent: "teal",
          icons: ["fabric.png", "excel.png", "powerpoint.png", "outlook.png", "teams.png"],
          title: "一句話委派跨 5 應用交付包：實時查數、報價單、8 頁提案 PPT 與約會簽批",
          roles: "Daniella Booker → Cowork 雲端沙箱 → Kat Larsson、Babak Shammas、David Power",
          pain: "跨系統拉取實時庫存成本、編製 12-SKU Excel 報價模型、排版 8 頁客戶提案 PPT 並核對三人日曆，傳統人手需切換 5 個軟件耗時近 2 小時。",
          flow: "雲端異步執行 5 步計劃：380ms 查詢 Fabric IQ 語義庫 → 生成 HarbourView_12SKU_Quote.xlsx → 生成 8 頁品牌提案 PPT → 鎖定 16:00 HKT 評審時段 → 草擬 Teams 頻道摘要。",
          hitl: "強制人工審批閘口（Approval Gate）：所有日曆邀請與 Teams 帖文均暫停於草稿狀態，須 Daniella 點擊「Approve & Send」方會發出。",
          outcome: "零手動匯出 CSV，一次雲端委派完成整套報價與跨部門對齊。",
          cta: "進入場景 2 · Copilot Cowork →"
        },
        {
          tab: "code",
          num: "演示場景 03",
          mode: "Copilot Code",
          verb: "構建 Build",
          accent: "purple",
          icons: ["excel.png", "power-platform.png", "shield-check.png", "entra.png"],
          title: "將脆弱 Excel 報價表轉化為團隊共用的「促銷毛利紅線計算器」Web 應用",
          roles: "Daniella Booker（業務構建者）→ David Power 及 12 位香港大客戶銷售代表",
          pain: "團隊互傳 Excel_v5_最終版極易改壞公式，銷售臨時加碼折扣往往跌破 18.0% 單品毛利紅線，而排期 IT 開發小工具動輒數週。",
          flow: "先將 Excel 轉為互動式計算器 v1，再追加自然語言指令升級至 v2：自動將 <18.0% 單品標紅預警、提供一鍵「Auto-Fix Floor Margin」智能調價（綜合毛利達 22.1%、0 違規）並一鍵匯出摘要。",
          hitl: "託管於 Copilot Managed Runtime，發佈時綁定 Entra 群組（12 位銷售）、唯讀 OBO 數據權杖及禁止外部連結分享。",
          outcome: "零代碼、零伺服器維運，讓一線業務自建合規防呆工具。",
          cta: "進入場景 3 · Copilot Code →"
        },
        {
          tab: "autopilot",
          num: "演示場景 04",
          mode: "Copilot Autopilot",
          verb: "自動推進 Automate",
          accent: "amber",
          icons: ["entra.png", "teams.png", "outlook.png", "excel.png"],
          title: "專屬數碼隊友 Nova 7×24 夜間分流、催簽返利、化解撞期並按提前清關刷新報價",
          roles: "Nova（Agent 365 數碼員工）→ Daniella Booker、Babak Shammas、Kat Larsson",
          pain: "財務返利遲遲未簽、上午倉庫突發驗櫃撞期、清晨 06:42 貨櫃提前清關電郵，若靠人手晨早逐一救火極易耽誤下午 2 點客戶會議。",
          flow: "無需輸入任何提示詞，Nova 主動分流 29 封隔夜訊息：附上 22.1% 毛利證明草擬 Babak 催簽訊息、將撞期的 11:00 評審改至 11:30，並根據 200 件 ZV-HM-204 提前清關自動取消分批交貨條款、刷新全額報價與會前簡報。",
          hitl: "具備獨立 Entra Agent ID 並受 Agent 365 全程審計；3 項外發動作均停留在「Needs your input」佇列待專員一鍵核准。",
          outcome: "從「人找事」進化為「事找人」，早上 8:30 前已完成下午談判全部準備。",
          cta: "進入場景 4 · Autopilot →"
        },
        {
          tab: "matrix",
          num: "演示場景 05",
          mode: "四模式選型矩陣與實錄影片",
          verb: "架構總覽",
          accent: "emerald",
          icons: ["m365.png", "fabric.png", "purview.png", "entra.png"],
          title: "四大模式決策矩陣、1080p 粵/普/英配音實錄與 Enterprise IQ 控制面",
          roles: "企業架構師、IT / 資安主管（CIO / CISO）及業務部門負責人",
          pain: "客戶決策層常困惑於 Chat、Cowork、Code、Autopilot 的適用邊界、USL + UBB 混合授權計費邏輯，以及如何安全管控自主智能體。",
          flow: "一表橫向對比觸發方式、運行環境、適用痛點、HITL 機制與授權模型，內建 1080p 英語/粵語/普通話三語配音演示影片，並提供 M365 Copilot、Entra Agent 365、Fabric IQ 與 Purview 入口。",
          hitl: "完整呈現 Microsoft 365 E7 + Agent 365 身份治理、Purview 內聯 DLP 與混合容量治理藍圖。",
          outcome: "協助客戶當場明確試點場景選型與分階段落地路線圖。",
          cta: "打開選型矩陣與 1080p 影片 →"
        }
      ]
    },

    "zh-cn": {
      eyebrow: "演示前客户导读 · 业务急单背景、参与角色与端到端工作流示意图",
      title: "一张 HK$242 万大客户补货急单，完整串联 Copilot 四大工作模式",
      lead: "在进入 Microsoft 365 Copilot 实机工作台之前，建议先用 2 分钟浏览本页导读：快速了解 Zava 香港大客户急单挑战、6 个跨部门与智能体角色分工、端到端工作流示意图，以及全部 5 幕演示场景的核心看点。",
      ctaStart: "▶ 开始逐步演示 · 模式 1：Copilot Chat →",
      ctaVideo: "🎬 观看 1080p 普/粤/英演示视频",
      quickJumpLabel: "或直接跳转至任一演示场景：",
      kpis: [
        {
          label: "大客户与急单规模",
          val: "HK$2,418,600",
          sub: "HarbourView Lifestyle · 香港 6 家旗舰店 · 12 款季末补货与促销组合（共 3,410 件）"
        },
        {
          label: "报价截单与供应链异动",
          val: "明日 14:00 HKT",
          sub: "ZV-HM-204 现货缺口 180 件（现货 320 / 需求 500）· ZV-KT-118 新增 +3.2% 冷链附加费"
        },
        {
          label: "毛利红线与返利规范",
          val: "单品 >= 18.0% 红线",
          sub: "整单综合毛利目标 >= 20.0% · 满 HK$200 万享 2.0% 金级返利（须财务签批）"
        },
        {
          label: "作业耗时与治理升级",
          val: "3.5 小时 → 12 分钟",
          sub: "M365 E7 · Work IQ + Fabric IQ · Purview 内部\\商务机密继承 · Entra Agent ID"
        }
      ],
      beforeCard: {
        tag: "引入前 · 跨应用人工割裂作业（耗时约 3.5 小时 + 破底价风险）",
        items: [
          "逐封翻查 14 封买手追单邮件、回听 45 分钟葵青仓配 Teams 录音，再去 SharePoint 翻找 PDF 返利制度。",
          "复制上月 Excel 报价表 v5 改数字，漏算周一生效的 +3.2% 冷链附加费，导致部分促销单品跌破 18.0% 毛利红线。",
          "在 Outlook 与 Teams 之间反复人工对期、催签财务与仓库审批，且极易漏看清晨货柜提前清关邮件。"
        ]
      },
      afterCard: {
        tag: "引入后 · 一体化生产力智能体协同（约 12 分钟完成 + 7×24 主动跟进）",
        items: [
          "模式 1（Chat 辅助）+ 模式 2（Cowork 委派）：秒级拉通 M365 与 Fabric IQ 实时库存成本，自动产出 Excel 报价单、8 页提案 PPT 与审批会议草稿，外发前严守人工审批闸口。",
          "模式 3（Code 构建）：用自然语言把脆弱 Excel 公式升级为受控 Web 微应用，内置 18% 红线预警与一键调价，零 IT 排期发布给 12 位香港销售代表。",
          "模式 4（Autopilot 自动推进）：具备独立 Entra Agent ID 的数字同事 Nova 通宵分流邮件、催办财务签批、协调改期并自动刷新全额现货简报。"
        ]
      },
      rolesEyebrow: "参与角色一览 · 一线业务部门协作与数字员工分工",
      rolesTitle: "谁在参与这张订单：5 位跨部门业务角色 + 1 位 Agent 365 数字同事",
      rolesSub: "全程聚焦真实业务部门一线专员视角（而非抽象高管看板），清晰呈现外部客户触发、跨部门核价会签与人机协同边界。",
      roles: [
        {
          code: "MC",
          accent: "sky",
          badge: "外部客户触发方",
          name: "May Chow",
          org: "采购买手 · HarbourView Lifestyle（香港 6 家旗舰百货）",
          icons: ["outlook.png"],
          duty: "连发 14 封季末补货与促销组合邮件，要求在明日下午 2:00 HKT 电话会前提交具约束力的 12-SKU 正式报价（HK$2.42M）。",
          stages: "触发模式 1（Chat）· 在模式 4 完成后接收最终提案"
        },
        {
          code: "DB",
          accent: "teal",
          badge: "核心演示主角（一线专员）",
          name: "Daniella Booker",
          org: "大客户商务专员 · 销售与营收运营部（M365 E7）",
          icons: ["copilot-ribbon.png", "word.png", "excel.png", "power-platform.png"],
          duty: "以单一专员身份串联使用 Chat、Cowork、Code 与 Autopilot，并在所有对外承诺与跨部门发送前把关人工审批闸口（HITL）。",
          stages: "主导模式 1、2、3 实操 · 一键拍板模式 4 待办"
        },
        {
          code: "KL",
          accent: "indigo",
          badge: "仓储与物流协同",
          name: "Kat Larsson",
          org: "仓配主管 · 生产与物流运营部（葵青港区枢纽）",
          icons: ["teams.png", "fabric.png", "outlook.png"],
          duty: "在周五会议指出 ZV-HM-204 现货仅 320 件（缺 180 件周四到港）及 ZV-KT-118 新增 +3.2% 冷链费；次晨 06:42 发信通知货柜提前清关。",
          stages: "模式 1/2 提供库存依据 · 模式 4 自动协调改期与清关同步"
        },
        {
          code: "BS",
          accent: "amber",
          badge: "财务返利与毛利审批",
          name: "Babak Shammas",
          org: "财务总监 · 财务与采购部",
          icons: ["sharepoint.png", "excel.png", "teams.png"],
          duty: "负责审批订单满 HK$200 万的 Tier-2 金级 2.0% 季度返利，并严格把关单品毛利率不得低于 18.0% 红线。",
          stages: "模式 2 受邀联合评审 · 模式 4 接收附带 22.1% 毛利证明的催签提醒"
        },
        {
          code: "DP",
          accent: "purple",
          badge: "销售团队主管",
          name: "David Power",
          org: "部门主管 · 销售与营收运营部（管理 12 位香港销售代表）",
          icons: ["teams.png", "power-platform.png", "entra.png"],
          duty: "在 Teams 频道审阅报价会签摘要，并将 Daniella 用 Copilot Code 构建的“促销毛利红线计算器”推广给全组 12 位香港同事复用。",
          stages: "模式 2 频道对齐 · 模式 3 团队规模化赋能"
        },
        {
          code: "NV",
          accent: "emerald",
          badge: "Agent 365 数字员工",
          name: "Nova（Daniella 专属 Autopilot）",
          org: `7×24 云端自主智能体 · ${NOVA_UPN}`,
          icons: ["entra.png", "copilot-ribbon.png", "purview.png"],
          duty: "拥有独立 Entra Agent ID 与持久化记忆：通宵分流 29 封消息、草拟财务催签、化解 11:00 验柜冲突至 11:30，并按清关邮件自动刷新全额报价。",
          stages: "负责模式 4（Autopilot）全天候推进与待批呈报"
        }
      ],
      diagramEyebrow: "端到端角色协同与四模式工作流示意图 · 点击图中任一阶段方块即可进入实机演示",
      diagramTitle: "跨部门角色泳道 × Copilot 四大模式 × 企业安全治理全景图",
      diagramSub: "直观展示外部买手急单如何流经一线商务专员、四种 Copilot 运作模式、Enterprise IQ 语义底座及零信任安全与计费平面。",
      svg: {
        headerTitle: "ZAVA 香港大客户商务工作流 · HARBOURVIEW HK$242 万（12-SKU）季末补货与促销组合报价全流程",
        headerRight: "点击阶段 01–04 任一方块可直接启动该模式",
        lanes: [
          { title: "1. 业务角色协同层", sub: "外部买手 · 仓配 · 财务 · 销售团队" },
          { title: "2. 一线专员 × 四模式", sub: "Daniella 主导 + 人工审批闸口" },
          { title: "3. ENTERPRISE IQ 底座", sub: "Work IQ · Fabric IQ · 云端沙箱" },
          { title: "4. 零信任治理与计费", sub: "Entra ID · Purview · USL + UBB" }
        ],
        roleNodes: [
          { title: "May Chow（HarbourView 买手）", line1: "14 封补货追单邮件 · HK$242 万", line2: "截单时限：明日 14:00 HKT" },
          { title: "Kat（葵青仓配）& Babak（财务）", line1: "现货缺口核实 + 2.0% 金级返利会签", line2: "自动匹配今日 16:00 联合评审" },
          { title: "David Power 与 12 位香港销售", line1: "Sales & Revenue Ops 安全群组", line2: "共享 Web 版毛利红线计算器" },
          { title: "Kat（06:42 邮件）& Babak（Teams）", line1: "200 件 ZV-HM-204 提前清关入库", line2: "11:30 改期确认 + 财务催签核准" }
        ],
        modeNodes: [
          {
            tab: "chat",
            kicker: "阶段 01 · COPILOT CHAT（辅助 ASSIST）",
            title: "跨应用语境整合与缺口核对单",
            line1: "2.4 秒整合邮件、45m 录音与返利政策",
            line2: "右侧并列打开 Word 订单缺口核对单",
            gate: "人工把关：并列审阅与实时勾选"
          },
          {
            tab: "cowork",
            kicker: "阶段 02 · COPILOT COWORK（委派 DELEGATE）",
            title: "跨五应用报价与提案包异步交付",
            line1: "查 Fabric IQ → 12-SKU Excel → 8 页 PPT",
            line2: "自动对期草拟 Outlook 邀请与 Teams 帖文",
            gate: "审批闸口：点击“批准并发送”方外发"
          },
          {
            tab: "code",
            kicker: "阶段 03 · COPILOT CODE（构建 BUILD）",
            title: "零代码构建促销毛利红线 Web 应用",
            line1: "Excel 报价表一键转化交互应用 (v1→v2)",
            line2: "<18.0% 红字预警 + 一键自动修正底价",
            gate: "发布闸口：Entra 群组受控发布 (12 人)"
          },
          {
            tab: "autopilot",
            kicker: "阶段 04 · AUTOPILOT NOVA（自动推进）",
            title: "7×24 事件驱动跟单与清关自动刷新",
            line1: "零提示词分流 29 封消息 · 草拟财务催签",
            line2: "化解 11:00 冲突 + 06:42 刷新全额报价",
            gate: "待办队列：Needs your input 一键拍板"
          }
        ],
        dataNodes: [
          { title: "Work IQ（M365 Graph OBO）", sub: "14 封邮件 · 45m 会议纪要 · 返利制度" },
          { title: "Fabric IQ + 多应用云端沙箱", sub: "zava_hk_inventory_pricing（380ms RLS）" },
          { title: "Copilot 受管运行时（Managed）", sub: "React/Python 沙箱应用 · 只读 OBO 令牌" },
          { title: "Agent 365 专属云端工作区", sub: "持久化记忆底座 · 邮件/日历事件触发" }
        ],
        govBanner: "统一安全治理与混合商务底座 · Microsoft 365 E7 · 用户 OBO + 独立 Entra Agent ID (nova.daniellab) · Purview 内部\\商务机密自动继承与内联 DLP · USL 坐席 + UBB 弹性计量"
      },
      scenariosEyebrow: "全演示场景逐幕详解 · 覆盖工作台全部 5 个交互阶段",
      scenariosTitle: "5 大演示场景全览：业务痛点、角色互动、治理闸口与量化价值",
      scenariosSub: "每一幕的产出物都直接成为下一幕的输入，向客户直观证明为何企业需要完整的“辅助 → 委派 → 构建 → 自动推进”四模式闭环。",
      labels: {
        roles: "参与角色",
        pain: "业务触发与痛点",
        flow: "实机演示动作与数据流",
        hitl: "安全治理与人工审批（HITL）",
        outcome: "量化业务成效"
      },
      scenarios: [
        {
          tab: "chat",
          num: "演示场景 01",
          mode: "Copilot Chat",
          verb: "辅助 Assist",
          accent: "sky",
          icons: ["outlook.png", "teams.png", "sharepoint.png", "word.png"],
          title: "秒级整合买手邮件、仓库录音与返利制度，生成并列核对清单",
          roles: "May Chow（买手触发）→ Daniella Booker，关联 Kat Larsson 与财务制度",
          pain: "截单前夕面对 14 封未读追单邮件、周五 45 分钟仓库会议录音及 SharePoint 返利文档，人工梳理极易遗漏关键风险。",
          flow: "输入单一提示词，Work IQ 在 2.4 秒内跨源检索，精准标出 ZV-HM-204 缺货 180 件与 ZV-KT-118 新增 +3.2% 冷链费，并在右侧打开 HarbourView_Order_Checklist.docx。",
          hitl: "自动继承 Purview“内部 \\ 商务机密”敏感度标签；专员可直接在右侧画布勾选核对项。",
          outcome: "60 分钟跨系统梳理缩短至 30 秒，零遗漏识别库存与成本异动。",
          cta: "进入场景 1 · Copilot Chat →"
        },
        {
          tab: "cowork",
          num: "演示场景 02",
          mode: "Copilot Cowork",
          verb: "委派 Delegate",
          accent: "teal",
          icons: ["fabric.png", "excel.png", "powerpoint.png", "outlook.png", "teams.png"],
          title: "一句话委派跨 5 应用交付包：实时查数、报价单、8 页提案 PPT 与约会会签",
          roles: "Daniella Booker → Cowork 云端沙箱 → Kat Larsson、Babak Shammas、David Power",
          pain: "跨系统拉取实时库存成本、编制 12-SKU Excel 报价模型、排版 8 页客户提案 PPT 并核对三人日历，传统人工需切换 5 个软件耗时近 2 小时。",
          flow: "云端异步执行 5 步计划：380ms 查询 Fabric IQ 语义库 → 生成 HarbourView_12SKU_Quote.xlsx → 生成 8 页品牌提案 PPT → 锁定 16:00 HKT 评审时段 → 草拟 Teams 频道摘要。",
          hitl: "强制人工审批闸口（Approval Gate）：所有日历邀请与 Teams 帖文均暂停在草稿状态，须 Daniella 点击“Approve & Send”才会发出。",
          outcome: "零手动导出 CSV，一次云端委派完成整套报价与跨部门对齐。",
          cta: "进入场景 2 · Copilot Cowork →"
        },
        {
          tab: "code",
          num: "演示场景 03",
          mode: "Copilot Code",
          verb: "构建 Build",
          accent: "purple",
          icons: ["excel.png", "power-platform.png", "shield-check.png", "entra.png"],
          title: "将脆弱 Excel 报价表转化为团队共享的“促销毛利红线计算器”Web 应用",
          roles: "Daniella Booker（业务构建者）→ David Power 及 12 位香港大客户销售代表",
          pain: "团队互传 Excel_v5_最终版极易改坏公式，销售临时追加折扣往往跌破 18.0% 单品毛利红线，而排期 IT 开发小工具动辄数周。",
          flow: "先将 Excel 转为交互式计算器 v1，再追加自然语言指令升级至 v2：自动将 <18.0% 单品标红预警、提供一键“Auto-Fix Floor Margin”智能调价（综合毛利达 22.1%、0 违规）并一键导出摘要。",
          hitl: "托管于 Copilot Managed Runtime，发布时绑定 Entra 群组（12 位销售）、只读 OBO 数据令牌及禁止外部链接分享。",
          outcome: "零代码、零服务器运维，让一线业务自建合规防呆工具。",
          cta: "进入场景 3 · Copilot Code →"
        },
        {
          tab: "autopilot",
          num: "演示场景 04",
          mode: "Copilot Autopilot",
          verb: "自动推进 Automate",
          accent: "amber",
          icons: ["entra.png", "teams.png", "outlook.png", "excel.png"],
          title: "专属数字同事 Nova 7×24 夜间分流、催签返利、化解冲突并按提前清关刷新报价",
          roles: "Nova（Agent 365 数字员工）→ Daniella Booker、Babak Shammas、Kat Larsson",
          pain: "财务返利迟迟未签、上午仓库突发验柜冲突、清晨 06:42 货柜提前清关邮件，若靠人工早起逐一救火极易耽误下午 2 点客户会议。",
          flow: "无需输入任何提示词，Nova 主动分流 29 封隔夜消息：附上 22.1% 毛利证明草拟 Babak 催签消息、将冲突的 11:00 评审改至 11:30，并根据 200 件 ZV-HM-204 提前清关自动取消分批交货条款、刷新全额报价与会前简报。",
          hitl: "具备独立 Entra Agent ID 并受 Agent 365 全程审计；3 项外发动作均停留在“Needs your input”队列待专员一键核准。",
          outcome: "从“人找事”进化为“事找人”，早上 8:30 前已完成下午谈判全部准备。",
          cta: "进入场景 4 · Autopilot →"
        },
        {
          tab: "matrix",
          num: "演示场景 05",
          mode: "四模式选型矩阵与实录视频",
          verb: "架构与视频",
          accent: "emerald",
          icons: ["m365.png", "fabric.png", "purview.png", "entra.png"],
          title: "四大模式决策矩阵、1080p 普/粤/英配音实录与 Enterprise IQ 控制面",
          roles: "企业架构师、IT / 安全负责人（CIO / CISO）及业务部门主管",
          pain: "客户决策层常困惑于 Chat、Cowork、Code、Autopilot 的适用边界、USL + UBB 混合授权计费逻辑，以及如何安全管控自主智能体。",
          flow: "一表横向对比触发方式、运行环境、适用痛点、HITL 机制与授权模型，内置 1080p 英语/粤语/普通话三语配音演示视频，并提供 M365 Copilot、Entra Agent 365、Fabric IQ 与 Purview 入口。",
          hitl: "完整呈现 Microsoft 365 E7 + Agent 365 身份治理、Purview 内联 DLP 与混合容量治理蓝图。",
          outcome: "协助客户当场明确试点场景选型与分阶段落地路线图。",
          cta: "打开选型矩阵与 1080p 视频 →"
        }
      ]
    }
  };

  return {
    EDITION,
    IS_PARTNER,
    TENANT_DOMAIN,
    USER_UPN,
    NOVA_UPN,
    SKU_DEFAULT,
    I18N,
    SCENARIO_BRIEF,
    CHAPTER_CARDS
  };
})();

/* Data & Localization Model for Microsoft Copilot Productive Agent Workbench
   Supports: en (English UI), zh-hk (Traditional Chinese HK), zh-cn (Simplified Chinese)
   Editions: "partner_local" (Enterprise HK Workshop local package) | "public" (Sanitized Diamond Demo Hub) */

window.WORKBENCH_DATA = (function () {
  const docEl = typeof document !== "undefined" ? document.documentElement : null;
  const EDITION = (docEl && docEl.dataset && docEl.dataset.edition) || window.WORKBENCH_EDITION || "public";
  const IS_CINEMA = typeof window !== "undefined" && new URLSearchParams(window.location.search).get("cinema") === "1";
  const IS_Enterprise = EDITION === "partner_local";

  // Use sanitized enterprise domain in public edition and inside recorded ?cinema=1 video frames
  const TENANT_DOMAIN = IS_Enterprise && !IS_CINEMA ? "zava-enterprise.com" : "zava-enterprise.com";
  const USER_UPN = IS_Enterprise && !IS_CINEMA
    ? "daniella.booker@zava-enterprise.com"
    : "daniella.booker@zava-enterprise.com";
  const NOVA_UPN = IS_Enterprise && !IS_CINEMA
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
      brandTitle: IS_Enterprise
        ? "Zava Commercial Ops · Microsoft Copilot Unified Productive Agent"
        : "Zava Commercial Ops · Microsoft Copilot Unified Productive Agent",
      brandSub: IS_Enterprise
        ? `Frontline Scenario (Daniella Booker · Key Account Specialist) · Verified Diamond Tenant (${TENANT_DOMAIN})`
        : `Frontline Scenario (Daniella Booker · Key Account Specialist) · Diamond Reference Architecture (${TENANT_DOMAIN})`,
      backToHub: "← Diamond Demo Center",
      tabs: {
        chat: { label: "1 · Copilot Chat", verb: "Assist" },
        cowork: { label: "2 · Copilot Cowork", verb: "Delegate" },
        code: { label: "3 · Copilot Code", verb: "Build" },
        autopilot: { label: "4 · Autopilot", verb: "Automate" },
        matrix: { label: "5 · 4-Mode Matrix & Video", verb: "Architecture" }
      },
      cues: {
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
      brandTitle: IS_Enterprise
        ? "Zava 商業運營 · Microsoft Copilot 全能生產力智能體工作台"
        : "Zava 商業營運 · Microsoft Copilot 一體化生產力智能體演示",
      brandSub: IS_Enterprise
        ? `業務部門一線員工視角（Daniella Booker · 大客戶商務專員）· 已驗證 Diamond 租戶 (${TENANT_DOMAIN})`
        : `業務部門一線員工視角（Daniella Booker · 大客戶商務專員）· Diamond 企業參考架構 (${TENANT_DOMAIN})`,
      backToHub: "← 返回 Diamond 演示中心",
      tabs: {
        chat: { label: "1 · Copilot Chat", verb: "輔助 Assist" },
        cowork: { label: "2 · Copilot Cowork", verb: "委派 Delegate" },
        code: { label: "3 · Copilot Code", verb: "構建 Build" },
        autopilot: { label: "4 · Autopilot", verb: "自動推進 Automate" },
        matrix: { label: "5 · 四模式選型與演示影片", verb: "架構總覽" }
      },
      cues: {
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
        chat: { label: "1 · Copilot Chat", verb: "辅助 Assist" },
        cowork: { label: "2 · Copilot Cowork", verb: "委派 Delegate" },
        code: { label: "3 · Copilot Code", verb: "构建 Build" },
        autopilot: { label: "4 · Autopilot", verb: "自动推进 Automate" },
        matrix: { label: "5 · 四模式选型与演示视频", verb: "架构与视频" }
      },
      cues: {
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

  return {
    EDITION,
    IS_Enterprise,
    TENANT_DOMAIN,
    USER_UPN,
    NOVA_UPN,
    SKU_DEFAULT,
    I18N,
    CHAPTER_CARDS
  };
})();

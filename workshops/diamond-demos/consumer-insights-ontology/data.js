/* ============================================================================
 * NutriPulse Nutrition Group (De-identified CPG/Nutrition Showcase)
 * Azure Databricks Genie Ontology — Consumer Insights & Sales Analysis Model
 * Bilingual (zh-CN / en) Domain Data, Scenarios, Ontology Graph & Governance
 * ============================================================================ */
window.GENIE_ONTOLOGY_DATA = (function () {
  "use strict";

  const ROLES = {
    insights_director: {
      id: "insights_director",
      zh: {
        name: "消费者洞察总监（Brand Insights Director）",
        badge: "ACL: Consumer_Insights + QA_Restricted + Commercial",
        scopeNote: "拥有消费者洞察域全量视图、受限研发/QA 实验室备忘录与渠道毛利视图权限"
      },
      en: {
        name: "Brand Insights Director",
        badge: "ACL: Consumer_Insights + QA_Restricted + Commercial",
        scopeNote: "Full access to Consumer Insights domain, QA_Restricted lab memos, and commercial margin views"
      },
      allowedAcls: ["Domain:Consumer_Insights", "Domain:Commercial_Sales", "ACL:QA_Restricted", "Public_VOC"]
    },
    regional_sales: {
      id: "regional_sales",
      zh: {
        name: "大区销售经理（Regional Sales Manager）",
        badge: "ACL: Commercial_Sales + Public_VOC（无 QA 受限文档权限）",
        scopeNote: "可查看认证销售指标与公开 VOC 摘要；受限 QA 实验室备忘录与敏感成本列自动裁剪"
      },
      en: {
        name: "Regional Sales Manager",
        badge: "ACL: Commercial_Sales + Public_VOC (No QA_Restricted)",
        scopeNote: "Can access certified sales metrics and public VOC summaries; QA_Restricted lab memos are automatically filtered by Genie Search ACL"
      },
      allowedAcls: ["Domain:Commercial_Sales", "Public_VOC"]
    }
  };

  // Canonical Ontology Graph Nodes (Coordinates tuned for 960 x 470 SVG viewBox)
  const GRAPH_NODES = [
    {
      id: "dom_ci",
      kind: "domain",
      layer: "modeled",
      x: 112,
      y: 72,
      zh: { label: "Consumer_Insights", sub: "UC Domain · GA", desc: "消费者洞察认证业务域：统一管理婴配与功能饮品的消费复购指标、VOC 分类树与调研文档权限边界。" },
      en: { label: "Consumer_Insights", sub: "UC Domain · GA", desc: "Certified Consumer Insights domain grouping repurchase KPIs, VOC pain-point taxonomies, and ACL-governed research corpora." },
      meta: { assetType: "Unity Catalog Domain (GA)", status: "Certified", owner: "Lin Wei · Consumer Insights Lead", acl: "Domain:Consumer_Insights", ontoRank: 0.96 }
    },
    {
      id: "dom_sales",
      kind: "domain",
      layer: "modeled",
      x: 112,
      y: 396,
      zh: { label: "Commercial_Sales", sub: "UC Domain · GA", desc: "商业销售分析业务域：管理全渠道 Sell-out、大促补贴净增量 ROI 与价盘红线（MAP）规则。" },
      en: { label: "Commercial_Sales", sub: "UC Domain · GA", desc: "Commercial Sales domain governing omnichannel sell-out, promo net incremental ROI, and MAP price-floor policies." },
      meta: { assetType: "Unity Catalog Domain (GA)", status: "Certified", owner: "Chen Hao · Commercial Finance", acl: "Domain:Commercial_Sales", ontoRank: 0.95 }
    },
    {
      id: "ent_sku",
      kind: "entity",
      layer: "modeled",
      x: 315,
      y: 138,
      zh: { label: "Product / SKU Family", sub: "Ontology Entity", desc: "将业务口语“悦护臻享3段 / 维浪零糖青柠”自动解析并展开至底层主数据 SKU 编码族（4~6 个规格 SKU），消除多表命名差异。" },
      en: { label: "Product / SKU Family", sub: "Ontology Entity", desc: "Maps colloquial brand/stage names ('NutriCare Pro S3', 'VitaWave Zero Lime') to canonical master SKU families across structured and unstructured sources." },
      meta: { assetType: "Ontology Canonical Entity", status: "Certified", owner: "MDM Steward", acl: "Domain:Commercial_Sales", ontoRank: 0.98 }
    },
    {
      id: "ent_segment",
      kind: "entity",
      layer: "modeled",
      x: 315,
      y: 256,
      zh: { label: "Consumer & NeedState", sub: "Ontology Entity", desc: "关联核心人群画像（华东90后宝妈、华南Z世代运动通勤人群）与需求痛点分类（肠胃舒适/防结块/冰镇解渴），作为跨模态 Join 桥接键。" },
      en: { label: "Consumer & NeedState", sub: "Ontology Entity", desc: "Links shopper cohorts (East China Gen-90s parents, South China Gen-Z commuters) to standardized NeedState/PainPoint taxonomies for cross-modal joins." },
      meta: { assetType: "Ontology Canonical Entity", status: "Certified", owner: "Lin Wei · Consumer Insights Lead", acl: "Domain:Consumer_Insights", ontoRank: 0.97 }
    },
    {
      id: "ent_channel",
      kind: "entity",
      layer: "modeled",
      x: 315,
      y: 374,
      zh: { label: "Channel & Batch", sub: "Ontology Entity", desc: "统一电商（天猫/京东）、达人直播、华南便利店 CVS、O2O 即时零售与仓库批次（B2608-HZ/SH）维度口径。" },
      en: { label: "Channel & Batch", sub: "Ontology Entity", desc: "Unifies E-Commerce (Tmall/JD), Live-Streaming, South China CVS, O2O Instant Retail, and Warehouse Lot dimensions." },
      meta: { assetType: "Ontology Canonical Entity", status: "Certified", owner: "Omnichannel Ops", acl: "Domain:Commercial_Sales", ontoRank: 0.95 }
    },
    {
      id: "mv_kpi",
      kind: "metric_view",
      layer: "modeled",
      x: 562,
      y: 88,
      zh: { label: "UC Metric Views (GA)", sub: "mv_consumer_sellout_kpi 等", desc: "Unity Catalog Metric Views（Apache OSS / OSI 兼容）：将 90 天净复购率、CVS 单店动销、批次退货敞口与大促净增量 ROI 固化为唯一认证指标，支持物化聚合改写与原生 JOIN。" },
      en: { label: "UC Metric Views (GA)", sub: "mv_consumer_sellout_kpi etc.", desc: "OSI-compliant Unity Catalog Metric Views certifying 90d Net Repurchase, CVS Velocity, Batch Return Exposure, and Promo Net Incremental ROI with materialized rewrite & native JOINs." },
      meta: { assetType: "Unity Catalog Metric View (GA)", status: "Certified", owner: "BI Semantic Architecture", acl: "Domain:Commercial_Sales", ontoRank: 0.99 }
    },
    {
      id: "uc_page",
      kind: "uc_page",
      layer: "modeled",
      x: 562,
      y: 204,
      zh: { label: "UC Pages (Wiki · GA)", sub: "痛点分类法 & MAP 红线", desc: "面向人类与 Agent 的权威业务百科：定义“活跃复购母婴用户”、VOC 痛点同义词树与渠道 MAP 最低价盘红线。" },
      en: { label: "UC Pages (Wiki · GA)", sub: "VOC Taxonomy & MAP Rules", desc: "Authoritative business wiki defining 'Active Repurchase Consumer', VOC pain-point synonym trees, and trade promo MAP guardrails." },
      meta: { assetType: "Unity Catalog Page (GA)", status: "Certified", owner: "Lin Wei & Chen Hao", acl: "Public_VOC", ontoRank: 0.94 }
    },
    {
      id: "snippet_learned",
      kind: "snippet",
      layer: "learned",
      x: 562,
      y: 320,
      zh: { label: "Ontology Snippets", sub: "自动学习口径 (OS-104 等)", desc: "Learned Knowledge：系统从高频 Notebook、Dashboard、SQL 查询与 Power BI 血缘中自动抽取并持续学习的规则（如：复购剔除 ¥1 试饮装、周口径周一至周日、专家归属）。" },
      en: { label: "Ontology Snippets", sub: "Learned Rules (OS-104 etc.)", desc: "Learned Knowledge automatically extracted from workspace notebooks, dashboards, SQL activity, and Power BI lineage (e.g., exclude ¥1 trial sachets, Mon–Sun weeks, domain experts)." },
      meta: { assetType: "Learned Ontology Snippet", status: "Verified by Steward", owner: "Auto-Learned + Lin Wei", acl: "Public_VOC", ontoRank: 0.92 }
    },
    {
      id: "deprecated_tbl",
      kind: "deprecated",
      layer: "deprecated",
      x: 562,
      y: 422,
      zh: { label: "tmp_ec_sales_q3_old_v2", sub: "⛔ Deprecated 历史临时表", desc: "已标记弃用的手工导出表（含未去重刷单与 1 元试饮装）。Genie Ontology 在 OntoRank 阶段强制降权拦截，避免 Agent 误查。" },
      en: { label: "tmp_ec_sales_q3_old_v2", sub: "⛔ Deprecated Legacy Table", desc: "Steward-deprecated manual export containing uncleaned trial orders. Automatically suppressed by Genie Ontology OntoRank at query time." },
      meta: { assetType: "Deprecated Table", status: "Deprecated (Blocked)", owner: "Legacy BI", acl: "Domain:Commercial_Sales", ontoRank: 0.04 }
    },
    {
      id: "doc_voc",
      kind: "unstructured",
      layer: "learned",
      x: 825,
      y: 132,
      zh: { label: "VOC / 调研 / 社媒文档", sub: "Genie Search · Public_VOC", desc: "经 Search Connectors 接入的宝妈深访纪要、Z世代民族志、小红书/抖音舆情月报与经销商复盘文档，支持语义+关键词混合检索与实时同步。" },
      en: { label: "VOC / Research / Social Docs", sub: "Genie Search · Public_VOC", desc: "SharePoint & UC Volumes unstructured corpus (focus groups, ethnography PDFs, social listening, KA distributor notes) indexed via Genie Search Connectors." },
      meta: { assetType: "Genie Search Corpus (GA)", status: "Synced · ACL Enforced", owner: "Consumer Insights SharePoint", acl: "Public_VOC", ontoRank: 0.93 }
    },
    {
      id: "doc_qa",
      kind: "unstructured_acl",
      layer: "learned",
      x: 825,
      y: 264,
      zh: { label: "QA 实验室 / 研发受限文档", sub: "🔒 ACL: QA_Restricted", desc: "含批次充氮封口湿度检测与竞品配方内参的受限文档。Genie Search 查询时实时校验源端 ACL，无权限角色零泄露。" },
      en: { label: "QA Lab & R&D Restricted Briefs", sub: "🔒 ACL: QA_Restricted", desc: "Restricted QA solubility lab memos and R&D formulation benchmarks. Source ACL enforced at query time—zero leakage to unauthorized personas." },
      meta: { assetType: "ACL-Protected Search Index", status: "Restricted (QA_Restricted)", owner: "Quality Assurance & R&D", acl: "ACL:QA_Restricted", ontoRank: 0.95 }
    },
    {
      id: "mcp_out",
      kind: "mcp",
      layer: "output",
      x: 825,
      y: 392,
      zh: { label: "Genie One / MCP 输出", sub: "单次融合回答 + 引用溯源", desc: "在共享实体节点完成定量与定性证据 Join，经 Genie One UI 或 Genie One MCP（开放协议）输出至业务工作台、Copilot 或外部 Agent。" },
      en: { label: "Genie One / MCP Output", sub: "Unified Cited Response", desc: "Cross-modal entity join combining quantitative KPIs and qualitative citations, exposed via Genie One UI or open Genie One MCP to any agent." },
      meta: { assetType: "Genie One MCP Endpoint", status: "Active", owner: "Platform AI Gateway", acl: "Caller Identity Passthrough", ontoRank: 0.99 }
    }
  ];

  const GRAPH_EDGES = [
    { from: "dom_ci", to: "ent_sku", kind: "governs" },
    { from: "dom_ci", to: "ent_segment", kind: "governs" },
    { from: "dom_sales", to: "ent_channel", kind: "governs" },
    { from: "ent_sku", to: "mv_kpi", kind: "structured" },
    { from: "ent_channel", to: "mv_kpi", kind: "structured" },
    { from: "ent_segment", to: "uc_page", kind: "taxonomy" },
    { from: "ent_sku", to: "snippet_learned", kind: "learned" },
    { from: "ent_channel", to: "snippet_learned", kind: "learned" },
    { from: "ent_sku", to: "deprecated_tbl", kind: "blocked" },
    { from: "uc_page", to: "doc_voc", kind: "expand" },
    { from: "snippet_learned", to: "doc_voc", kind: "expand" },
    { from: "uc_page", to: "doc_qa", kind: "expand_acl" },
    { from: "mv_kpi", to: "mcp_out", kind: "join" },
    { from: "doc_voc", to: "mcp_out", kind: "join" },
    { from: "doc_qa", to: "mcp_out", kind: "join_acl" }
  ];

  const SCENARIOS = [
    {
      id: "s1_repurchase",
      category: { zh: "消费者洞察 · 主场景", en: "Consumer Insights · Primary" },
      tagColor: "crimson",
      zh: {
        shortTitle: "S1 · 婴配 3 段复购流失归因",
        title: "华东电商 悦护臻享 3 段复购率下滑：定量核查 × VOC 深访融合归因",
        prompt: "Q3 华东电商渠道 悦护臻享 3 段复购率下滑了多少？消费者到底在吐槽什么，和竞品相比核心差距在哪？",
        execSummary: "2026 Q3 华东电商渠道（天猫+京东）<strong>悦护臻享（NutriCare Pro）3 段</strong>的认证 90 天净复购率同比下滑 <strong>-6.4 个百分点（58.2% → 51.8%）</strong>，导致净销额同比减少 <strong>¥1,420 万</strong>。结合华东宝妈深访、社媒 VOC 月报与研发竞品简报，流失并非由渠道断货或价格战导致，而是集中指向两大消费者痛点：<strong>① 夏季包装改版后“内置勺挂扣受潮结块”吐槽占比 38%</strong>；<strong>② 相比头部竞品主打“零蔗糖+双效 HMO/OPO 亲和吸收”，3 段口感偏甜顾虑占比 29%</strong>。",
        kpis: [
          { label: "90 天认证净复购率", value: "51.8%", delta: "-6.4pp YoY (vs 58.2%)", tone: "red" },
          { label: "华东电商净销额缺口", value: "-¥1,420万", delta: "剔除 ¥1 试饮装后口径", tone: "amber" },
          { label: "TOP1 负向 VOC 驱动", value: "38%", delta: "夏季改版罐盖/挂勺受潮结块", tone: "crimson" },
          { label: "TOP2 竞品心智差距", value: "29%", delta: "甜度/蔗糖感知 vs 竞品 HMO 叙事", tone: "purple" }
        ],
        recommendations: [
          "<strong>包装快速止血（2 周内）</strong>：在华东电商详情页与会员企微推送“梅雨季防潮密封提示卡”，同时供应链切回硅胶双圈气密盖批次。",
          "<strong>心智纠偏（Q4 大促前）</strong>：由品牌洞察团队联合内容团队在小红书上线“天然乳糖非额外添加蔗糖 + 真实营养吸收实测”科普，对冲竞品话术。",
          "<strong>定向召回</strong>：基于 <code>dim_consumer_cohort</code> 圈选过去 90 天买过 2 段未转 3 段的 42,600 名华东活跃宝妈，定向发放 3 段小听尝鲜防潮礼盒。"
        ],
        withoutOntology: {
          headline: "⚠️ 未启用 Genie Ontology（原始 Text-to-SQL + 孤立 RAG 对比）",
          answer: "根据表 <code>tmp_ec_sales_q3_old_v2</code> 计算，Q3 华东 悦护臻享 3 段复购率为 <strong>64.9%（同比 +1.2pp）</strong>，未出现明显下滑，建议继续加大站内投放。",
          errors: [
            "错误 1（选错弃用表）：未识别 <code>tmp_ec_sales_q3_old_v2</code> 已弃用，包含了未去重的 1 元试饮装与大促刷单记录，把 <strong>-6.4pp 下滑误判为 +1.2pp 上涨</strong>。",
            "错误 2（口径缺失）：不知道组织隐性规则“90 天复购需剔除 ¥1 试饮装（OS-104）”，导致核心经营指标完全失真。",
            "错误 3（非结构化断层）：SQL Agent 看不到 SharePoint 里的宝妈深访纪要与小红书 VOC 报告，无法解释消费者“受潮结块 / 甜度顾虑”的真实原因。",
            "错误 4（Token 与延迟飙升）：模型在 14 张候选销售表之间盲目探索循环，消耗 <strong>4,820 tokens（2.3×）</strong>、耗时 <strong>7.4 秒</strong>。"
          ],
          tokens: 4820,
          latencyMs: 7400
        }
      },
      en: {
        shortTitle: "S1 · Stage-3 Formula Repurchase Drop",
        title: "East China E-Commerce NutriCare Pro Stage-3 Repurchase Drop: Metric View × VOC Synthesis",
        prompt: "How much did NutriCare Pro Stage-3 repurchase rate drop in East China e-commerce in Q3? What are consumers actually complaining about, and where is our gap vs competitors?",
        execSummary: "In Q3 2026, East China e-commerce (Tmall + JD) certified 90-day net repurchase rate for <strong>NutriCare Pro Stage-3</strong> declined <strong>-6.4pp YoY (58.2% → 51.8%)</strong>, creating a <strong>¥14.2M net sell-out gap</strong>. Cross-modal synthesis with East China parent focus groups, social listening VOC reports, and R&D competitive briefs shows the drop is driven by two consumer experience barriers rather than out-of-stocks: <strong>(1) 38% of negative verbatims cite clumping/moisture around the redesigned summer scoop-holder lid</strong>, and <strong>(2) 29% express perceived sweetness/sucrose concern versus competitors' clean-label HMO+OPO messaging</strong>.",
        kpis: [
          { label: "Certified 90d Net Repurchase", value: "51.8%", delta: "-6.4pp YoY (vs 58.2%)", tone: "red" },
          { label: "East China E-Com Net Gap", value: "-¥14.2M", delta: "Excl. ¥1 trial sachets (OS-104)", tone: "amber" },
          { label: "#1 Negative VOC Driver", value: "38%", delta: "Lid seal moisture & clumping", tone: "crimson" },
          { label: "#2 Competitor Narrative Gap", value: "29%", delta: "Sweetness concern vs HMO/OPO", tone: "purple" }
        ],
        recommendations: [
          "<strong>Packaging Fix (2 weeks)</strong>: Deploy humidity-seal care card on Tmall/JD PDPs & WeCom CRM while reverting East China warehouse supply to dual-gasket lids.",
          "<strong>Messaging Re-anchoring</strong>: Launch evidence-backed Xiaohongshu content clarifying 'natural lactose, zero added sucrose' to counter competitor framing.",
          "<strong>Targeted Win-back</strong>: Segment 42,600 East China Stage-2 buyers who did not convert to Stage-3 within 90 days for a mini-tin sealed trial offer."
        ],
        withoutOntology: {
          headline: "⚠️ Without Genie Ontology (Naive Text-to-SQL + Siloed RAG Baseline)",
          answer: "Based on table <code>tmp_ec_sales_q3_old_v2</code>, East China NutriCare Pro Stage-3 repurchase rate is <strong>64.9% (+1.2pp YoY)</strong>, showing healthy growth. Recommend increasing ad spend.",
          errors: [
            "Error 1 (Deprecated Table): Selected steward-deprecated <code>tmp_ec_sales_q3_old_v2</code> containing uncleaned ¥1 trial sachets, flipping a <strong>-6.4pp drop into a false +1.2pp gain</strong>.",
            "Error 2 (Missing Business Rule): Missed learned rule OS-104 ('Exclude ¥1 trial packs from 90d repurchase').",
            "Error 3 (Unstructured Blindspot): Pure SQL agent missed SharePoint focus-group PDFs & social VOC reports, leaving packaging clumping & sweetness barriers invisible.",
            "Error 4 (Token & Latency Bloat): Looped across 14 raw tables burning <strong>4,820 tokens (2.3×)</strong> over <strong>7.4s</strong>."
          ],
          tokens: 4820,
          latencyMs: 7400
        }
      },
      ontologyMetrics: { tokens: 2040, latencyMs: 1420, ontoRankTop: 0.97, confidence: 96 },
      activeNodes: ["dom_ci", "ent_sku", "ent_segment", "ent_channel", "mv_kpi", "uc_page", "snippet_learned", "doc_voc", "doc_qa", "mcp_out"],
      blockedNodes: ["deprecated_tbl"],
      steps: [
        {
          id: 1,
          ms: "0–85ms",
          zh: { title: "1. 问题接入与意图拆解（Genie One / MCP）", detail: "识别复合意图：[定量指标: 复购率下滑/销额] + [定性归因: 消费者吐槽/竞品差距]；锁定作用域：华东电商 × Q3 × 悦护臻享 3 段。" },
          en: { title: "1. Intake & Compound Intent Parsing (Genie One / MCP)", detail: "Decomposes into [Quantitative: Repurchase Drop & Net Sell-out] + [Qualitative: VOC Complaints & Competitor Gap] scoped to East China E-Com × Q3 × NutriCare Pro Stage-3." }
        },
        {
          id: 2,
          ms: "85–310ms",
          zh: { title: "2. Ontology 实体定位、OntoRank 权威排序与 ACL 裁剪", detail: "解析“悦护臻享3段”→ SKU 族 4 个编码；OntoRank 选中认证指标视图 <code>mv_consumer_sellout_kpi</code>（0.99）与学习片段 <code>OS-104</code>（剔除 1 元试饮装，0.94），<strong>拦截弃用表 <code>tmp_ec_sales_q3_old_v2</code>（0.04）</strong>；读取 UC Page 痛点分类树扩展检索同义词。" },
          en: { title: "2. Ontology Grounding, OntoRank & ACL Pruning", detail: "Resolves 'NutriCare Pro Stage-3' to 4 canonical SKU codes; OntoRank promotes certified <code>mv_consumer_sellout_kpi</code> (0.99) & learned snippet <code>OS-104</code> (exclude ¥1 trial packs, 0.94), <strong>suppressing deprecated <code>tmp_ec_sales_q3_old_v2</code> (0.04)</strong>; expands pain-point taxonomy from UC Page." }
        },
        {
          id: 3,
          ms: "310–980ms",
          zh: { title: "3. 结构化 SQL ∥ 非结构化 Genie Search 双路并行检索", detail: "<strong>左路（结构化）</strong>：编译受控 Metric View SQL（自动命中物化聚合表），120ms 返回精确复购率与销额；<strong>右路（非结构化）</strong>：携带实体元数据过滤与痛点同义词，通过 Genie Search 并行召回 3 份经 ACL 校验的 VOC/深访/竞品文档片段。" },
          en: { title: "3. Parallel Dual-Path Retrieval (Governed SQL ∥ Genie Search)", detail: "<strong>Structured Lane</strong>: Executes governed Metric View SQL (materialized rewrite hit in 120ms); <strong>Unstructured Lane</strong>: Queries Genie Search with entity filters & taxonomy synonyms across ACL-verified focus groups, VOC & R&D briefs." }
        },
        {
          id: 4,
          ms: "980–1,420ms",
          zh: { title: "4. 基于共享实体图谱跨模态 Join 与可核验合成", detail: "在共享节点 <code>sku_family=NC_PRO_S3 × region=EAST_CN × quarter=2026Q3</code> 完成数值与消费者原声对齐，注入行内可点击引用与权威专家（Lin Wei）标签，输出单次融合答复。" },
          en: { title: "4. Cross-Modal Entity Join & Cited Synthesis", detail: "Joins quantitative deltas with qualitative consumer quotes on <code>sku_family=NC_PRO_S3 × region=EAST_CN × quarter=2026Q3</code>, attaching clickable lineage citations & domain expert attribution." }
        }
      ],
      sql: {
        metricView: "nutripulse_prod.consumer_insights.mv_consumer_sellout_kpi",
        appliedSnippets: [
          "OS-104: 90d_repurchase_rate 强制排除 order_type = 'TRIAL_1RMB'（自动学习自 BI 高频查询，Steward 已认证）",
          "UC-Page-01: 华东大区映射为 ('SH','ZJ','JS','AH')，电商渠道限定 ('TMALL_FLAGSHIP','JD_POP','JD_SELF')"
        ],
        query: `SELECT
  sku_family_name,
  fiscal_quarter,
  MEASURE(net_sellout_gmv_cny)        AS net_sellout_cny,
  MEASURE(repurchase_90d_net_rate)    AS repurchase_90d_pct,
  MEASURE(repurchase_90d_yoy_pp)      AS yoy_change_pp,
  MEASURE(active_repurchase_buyers)   AS active_buyers
FROM nutripulse_prod.consumer_insights.mv_consumer_sellout_kpi
WHERE sku_family_id = 'NC_PRO_S3'       -- Resolved via Ontology Entity (4 SKUs)
  AND region_group  = 'EAST_CHINA'      -- Governed via UC Page Taxonomy
  AND channel_group = 'ECOMMERCE'
  AND exclude_trial_1rmb = TRUE         -- Injected from Ontology Snippet OS-104
  AND fiscal_quarter IN ('2025Q3', '2026Q3')
GROUP BY ALL
ORDER BY fiscal_quarter DESC;`,
        columns: {
          zh: ["产品族 (Ontology Entity)", "季度", "认证净销额", "90天净复购率", "同比变动", "活跃复购宝妈数"],
          en: ["SKU Family (Entity)", "Quarter", "Certified Net GMV", "90d Net Repurchase", "YoY Delta", "Active Buyers"]
        },
        rows: [
          ["NutriCare Pro Stage-3 (4 SKUs)", "2026Q3", "¥8,140万", "51.8%", "-6.4 pp", "118,420"],
          ["NutriCare Pro Stage-3 (4 SKUs)", "2025Q3", "¥9,560万", "58.2%", "Baseline", "134,910"]
        ],
        chartBars: [
          { label: { zh: "2025 Q3 复购率", en: "2025 Q3 Repurchase" }, value: 58.2, display: "58.2%", color: "#0284c7" },
          { label: { zh: "2026 Q3 复购率", en: "2026 Q3 Repurchase" }, value: 51.8, display: "51.8% (-6.4pp)", color: "#dc2626" },
          { label: { zh: "类目基准复购率", en: "Category Benchmark" }, value: 56.5, display: "56.5%", color: "#0d9488" }
        ]
      },
      unstructuredDocs: [
        {
          id: "DOC-VOC-2609",
          title: { zh: "2026 Q3 华东母婴宝妈深访纪要（上海/杭州 n=48）.pdf", en: "Q3 2026 East China Parent Focus Group Transcripts (n=48).pdf" },
          source: "SharePoint · Consumer Insights Library (Search Connector)",
          acl: "Public_VOC",
          score: 0.96,
          ontoBoost: "+0.14 (Ontology Taxonomy: Packaging_UX & Digestive_Comfort)",
          excerpt: {
            zh: "“换了新款内置挂勺盖子之后，上海夏天回南天开罐不到两周，勺子挂口附近就会出现结块发潮，宝宝换 3 段本来就挑嘴，看到结块就不敢喂了，最后转买了竞品 A 的分装独立盖款。” —— 受访者 #19（杭州 28 个月宝妈，原 1–2 段忠实复购用户）",
            en: "\"After the summer lid redesign with the inner scoop clip, powder clumps near the rim within two weeks in Shanghai humidity. Once I saw clumps I hesitated to feed my toddler and switched to Competitor A's sealed canister.\" — Respondent #19 (Hangzhou, loyal Stage 1–2 buyer)"
          }
        },
        {
          id: "DOC-SOC-26Q3",
          title: { zh: "Q3 小红书/抖音婴配 3 段 VOC 舆情聚合月报（18,420 条评论）.docx", en: "Q3 Xiaohongshu & Douyin Stage-3 VOC Social Listening Report (18,420 posts).docx" },
          source: "UC Volumes · /Volumes/nutripulse_prod/voc_docs/social_q3/",
          acl: "Public_VOC",
          score: 0.93,
          ontoBoost: "+0.11 (Entity Alias Match: 悦护3段 / 臻享三段)",
          excerpt: {
            zh: "华东 IP 负向帖子同比激增 +74%：高频聚类 Top1 为「包装密封/结块/挂勺掉粉」（占比 38.2%）；Top2 为「3 段喝起来偏甜、担心含蔗糖导致挑食」（占比 29.1%，竞品同期集中投放“全乳糖零蔗糖+双效 HMO”科普笔记）。",
            en: "East China negative sentiment surged +74% YoY: Top cluster #1 'lid moisture / clumping' (38.2%); #2 'perceived sweetness / sucrose fear' (29.1%) coinciding with competitor's heavy 'Zero Sucrose + Dual HMO' social seeding."
          }
        },
        {
          id: "DOC-RD-COMP",
          title: { zh: "研发与消费者洞察部：3 段配方与竞品宣称对标内参（v2.4）.pdf", en: "R&D & Insights Brief: Stage-3 Formulation vs Competitor Claims (v2.4).pdf" },
          source: "SharePoint · R&D Restricted Vault (ACL Enforced)",
          acl: "ACL:QA_Restricted",
          score: 0.91,
          ontoBoost: "+0.09 (Expert Authorship: Dr. Zhou · R&D Lead)",
          excerpt: {
            zh: "悦护臻享 3 段实际 0 添加白砂糖/蔗糖，甜感来自天然乳糖与低聚半乳糖（GOS）；但罐体正面未显著标示“0 蔗糖”，在小红书家长对比测评中处于信息劣势。建议 Q4 包装与详情页首屏强化“0 蔗糖 + 专利 OPO/HMO”证据标签。",
            en: "NutriCare Pro Stage-3 contains zero added sucrose (mild sweetness comes solely from natural lactose & GOS), yet front-of-pack lacks a prominent '0% Added Sucrose' callout, creating perception disadvantage vs competitors."
          }
        }
      ],
      ontoRankBreakdown: [
        { asset: "mv_consumer_sellout_kpi", type: "Modeled · UC Metric View", score: 0.99, reason: { zh: "Steward Certified + 840 次/月 BI/Genie 引用", en: "Steward Certified + 840 monthly citations" } },
        { asset: "OS-104 (剔除 ¥1 试饮装)", type: "Learned · Ontology Snippet", score: 0.94, reason: { zh: "从 26 个 Notebook/SQL 自动提炼 + 专家确认", en: "Learned from 26 notebooks/SQL + expert verified" } },
        { asset: "UC Page: VOC 痛点分类树", type: "Modeled · UC Page Wiki", score: 0.94, reason: { zh: "扩展 12 个消费者口语同义词到非结构化检索", en: "Expands 12 consumer colloquial terms into search" } },
        { asset: "DOC-VOC-2609 (华东深访)", type: "Learned · Genie Search", score: 0.96, reason: { zh: "实体精准匹配 + Q3 最新时效 + ACL 通过", en: "Exact entity match + Q3 recency + ACL pass" } },
        { asset: "tmp_ec_sales_q3_old_v2", type: "⛔ Deprecated Table", score: 0.04, reason: { zh: "已标记 Deprecated，强制屏蔽防口径污染", en: "Marked Deprecated — suppressed at query time" } }
      ]
    },
    {
      id: "s2_hydration",
      category: { zh: "消费者洞察 · 新品 OMO", en: "Consumer Insights · Launch OMO" },
      tagColor: "ocean",
      zh: {
        shortTitle: "S2 · 功能饮品 OMO 场景错位诊断",
        title: "维浪零糖青柠：华南 CVS 爆卖 vs 小红书转化偏低背后的消费心智错位",
        prompt: "维浪 零糖青柠电解质水在华南便利店动销很好，但小红书声量转化率偏低，背后消费者洞察是什么？建议怎么调整营销与规格？",
        execSummary: "2026 Q3 <strong>维浪（VitaWave）零糖青柠 500ml</strong> 在华南便利店（CVS）表现极为强劲，单店日均动销高于类目均值 <strong>+41.8%</strong>、冰柜复购率达 <strong>34.6%</strong>；但电商受小红书引流的新客转化率仅 <strong>2.1%（低于类目均值 -1.4pp）</strong>。融合 Z 世代补水民族志调研、社媒投放复盘与感官测评纪要后发现核心根因是<strong>“消费场景与包装规格双重错位”</strong>：线下消费者将其视为<strong>“运动/暴汗通勤的 500ml 冰镇急救补水”</strong>，而小红书 68% 的达人内容却在推<strong>“办公室下午茶轻养颜”</strong>，且电商主推 <strong>15 瓶整箱（¥79）</strong> 令未尝过口味的新客决策门槛过高。",
        kpis: [
          { label: "华南 CVS 单店日均动销", value: "+41.8%", delta: "vs 类目均值 · 冰柜复购 34.6%", tone: "green" },
          { label: "小红书引流电商转化率", value: "2.1%", delta: "-1.4pp vs 类目基准 (3.5%)", tone: "red" },
          { label: "种草内容场景错位占比", value: "68%", delta: "误投“办公养颜”偏离即时补水", tone: "amber" },
          { label: "整箱尝鲜弃购核心阻力", value: "¥79 / 15瓶", delta: "71% 新客希望先买 6 瓶混搭装", tone: "purple" }
        ],
        recommendations: [
          "<strong>规格破冰</strong>：电商与 O2O 立即上架 <strong>6 瓶多口味尝鲜箱（¥29.9，青柠+白桃+西柚）</strong>，将新客首次决策成本降低 62%。",
          "<strong>内容回正</strong>：小红书/抖音 KOC 内容切换为“羽毛球/夜跑/湿热通勤 10 分钟快速冰镇补充电解质”实景种草，并挂接美团闪购/饿了么 LBs 冰镇即达券。",
          "<strong>线上线下闭环</strong>：在华南 1,800 家高频 CVS 冰柜扫码领券，引导高复购线下人群转入小程序整箱囤货。"
        ],
        withoutOntology: {
          headline: "⚠️ 未启用 Genie Ontology（无跨模态实体关联）",
          answer: "华南便利店销售额环比增长 38%，电商转化率 2.1% 偏低，建议降低小红书投放预算并将货品价格下调 15%。",
          errors: [
            "错误 1（盲目降价伤毛利）：仅凭转化率低就建议降价 15%，未发现消费者真正抗拒的是 <strong>15 瓶整箱门槛</strong>与<strong>内容场景错位</strong>，而非单瓶定价。",
            "错误 2（实体断链）：无法将线下 POS 的 <code>SKU_VW_LIME_500</code> 与电商的 <code>SKU_VW_LIME_15PK</code> 及调研文档中的“零糖青柠”自动关联为同一产品族。",
            "错误 3（漏掉 O2O 洞察）：未读取 Z 世代民族志 PDF 中对“冰镇即时补水”的高频诉求。"
          ],
          tokens: 4210,
          latencyMs: 6300
        }
      },
      en: {
        shortTitle: "S2 · Beverage OMO Conversion Gap",
        title: "VitaWave Zero Lime: Strong South China CVS Velocity vs Low Social-to-E-Com Conversion",
        prompt: "VitaWave Zero Lime electrolyte drink sells fast in South China convenience stores, yet Xiaohongshu-to-e-commerce conversion is low. What is the consumer insight and how should we adjust marketing & pack size?",
        execSummary: "In Q3 2026, <strong>VitaWave Zero Lime 500ml</strong> outperformed category average velocity by <strong>+41.8%</strong> across South China CVS with <strong>34.6% repeat buy</strong>, yet Xiaohongshu-driven e-commerce new-buyer conversion sits at only <strong>2.1% (-1.4pp vs benchmark)</strong>. Combining Gen-Z Hydration Ethnography, campaign post-mortems, and sensory panel notes exposes a <strong>dual mismatch in occasion & pack size</strong>: offline shoppers buy it chilled for <strong>post-workout/humid commute rescue</strong>, while <strong>68% of social seeding pitched 'office beauty tea'</strong>, and the <strong>15-bottle bulk case (¥79)</strong> creates a steep first-trial barrier.",
        kpis: [
          { label: "South China CVS Velocity", value: "+41.8%", delta: "vs category · 34.6% repeat", tone: "green" },
          { label: "Social → E-Com Conversion", value: "2.1%", delta: "-1.4pp vs 3.5% benchmark", tone: "red" },
          { label: "Off-Occasion Seeding Share", value: "68%", delta: "Pitched as 'office beauty' vs hydration", tone: "amber" },
          { label: "Trial Pack Friction", value: "¥79 / 15pk", delta: "71% prefer 6-bottle variety starter", tone: "purple" }
        ],
        recommendations: [
          "<strong>Starter Pack Launch</strong>: Introduce a <strong>6-bottle mixed starter pack (¥29.9)</strong> on Tmall/O2O, cutting first-trial price friction by 62%.",
          "<strong>Occasion Realignment</strong>: Pivot KOC briefs to 'badminton / evening run / humid commute chilled electrolyte rescue' linked to O2O 30-min chilled delivery coupons.",
          "<strong>CVS-to-DTC Bridge</strong>: Place QR scan-to-stock-up incentives on top 1,800 South China CVS coolers to migrate proven repeat drinkers to online cases."
        ],
        withoutOntology: {
          headline: "⚠️ Without Genie Ontology (No Cross-Modal Entity Resolution)",
          answer: "South China CVS sales grew 38% QoQ while e-commerce conversion is 2.1%. Recommend cutting Xiaohongshu spend and discounting unit price by 15%.",
          errors: [
            "Error 1 (Margin-Destroying Advice): Blamed unit price instead of uncovering the <strong>15-pack trial barrier</strong> and <strong>occasion mismatch</strong> in ethnography reports.",
            "Error 2 (Broken SKU Lineage): Failed to unify single-bottle CVS SKU (<code>SKU_VW_LIME_500</code>), 15-pack E-Com SKU (<code>SKU_VW_LIME_15PK</code>), and social mentions under one Ontology Product Family.",
            "Error 3 (Missed Qualitative Context): Overlooked chilled impulse hydration need-state."
          ],
          tokens: 4210,
          latencyMs: 6300
        }
      },
      ontologyMetrics: { tokens: 1890, latencyMs: 1280, ontoRankTop: 0.96, confidence: 95 },
      activeNodes: ["dom_ci", "dom_sales", "ent_sku", "ent_segment", "ent_channel", "mv_kpi", "uc_page", "snippet_learned", "doc_voc", "mcp_out"],
      blockedNodes: ["deprecated_tbl"],
      steps: [
        {
          id: 1,
          ms: "0–75ms",
          zh: { title: "1. 问题接入（Genie One UI）", detail: "识别跨渠道对比问题：华南 CVS 线下动销 × 小红书种草转化 × 营销与规格建议。" },
          en: { title: "1. Intake (Genie One UI)", detail: "Identifies cross-channel diagnosis: South China CVS sell-out × Xiaohongshu conversion × pack/marketing actions." }
        },
        {
          id: 2,
          ms: "75–280ms",
          zh: { title: "2. Ontology 产品族与 NeedState 语义映射", detail: "将单瓶 SKU（500ml）与电商 15 瓶整箱 SKU 绑定到同一实体 <code>VW_ZERO_LIME</code>；通过 UC Page 关联 <code>ConsumerNeedState</code>（即时解渴/运动补水/办公轻饮）。" },
          en: { title: "2. Product Family & NeedState Entity Resolution", detail: "Links single 500ml CVS SKU and 15-pack E-Com SKU under entity <code>VW_ZERO_LIME</code>; pulls <code>ConsumerNeedState</code> taxonomy from UC Page." }
        },
        {
          id: 3,
          ms: "280–890ms",
          zh: { title: "3. 双路并行检索（Metric View SQL ∥ 民族志与投放复盘）", detail: "左路查 <code>mv_channel_velocity_conversion</code> 得出 CVS +41.8% vs 电商 2.1%；右路通过 Genie Search 召回 Z 世代补水民族志 PDF 与小红书复盘文档。" },
          en: { title: "3. Parallel Retrieval (Metric View SQL ∥ Ethnography & Campaign Docs)", detail: "Structured SQL computes CVS +41.8% vs E-Com 2.1%; Genie Search pulls Gen-Z Hydration Ethnography & Xiaohongshu Post-Mortem." }
        },
        {
          id: 4,
          ms: "890–1,280ms",
          zh: { title: "4. 跨模态合成：从现象数据直达规格与内容动作", detail: "在 <code>SKU_Family × PackSize × NeedState</code> 节点对齐定量与定性证据，输出 6 瓶尝鲜箱与场景纠偏方案。" },
          en: { title: "4. Cross-Modal Synthesis to Pack & Media Actions", detail: "Aligns quantitative velocity gap with qualitative barriers on <code>SKU_Family × PackSize × NeedState</code>." }
        }
      ],
      sql: {
        metricView: "nutripulse_prod.consumer_insights.mv_channel_velocity_conversion",
        appliedSnippets: [
          "OS-208: CVS 动销口径统一为 PSD（单店日均瓶数），排除开业不足 30 天门店",
          "UC-Page-04: 维浪零糖青柠 SKU 族包含单瓶 500ml（CVS）与 15 瓶整箱（EC）"
        ],
        query: `SELECT
  channel_type,
  pack_format,
  MEASURE(psd_velocity_vs_cat_pct)  AS velocity_index_pct,
  MEASURE(new_buyer_cvr_pct)        AS new_buyer_cvr_pct,
  MEASURE(repeat_30d_rate_pct)      AS repeat_30d_pct
FROM nutripulse_prod.consumer_insights.mv_channel_velocity_conversion
WHERE sku_family_id = 'VW_ZERO_LIME'
  AND region_group  = 'SOUTH_CHINA'
  AND fiscal_quarter = '2026Q3'
GROUP BY ALL;`,
        columns: {
          zh: ["渠道类型", "主力规格", "动销 vs 类目", "新客转化率", "30天复购率"],
          en: ["Channel Type", "Lead Pack", "Velocity vs Cat", "New Buyer CVR", "30d Repeat"]
        },
        rows: [
          ["South China CVS (7-11/FM/Lawson)", "500ml 单瓶冰镇", "+41.8%", "N/A (货架即拿)", "34.6%"],
          ["E-Commerce (小红书种草引流)", "15 瓶整箱 (¥79)", "-12.0%", "2.1% (-1.4pp)", "19.8%"]
        ],
        chartBars: [
          { label: { zh: "华南 CVS 复购率", en: "South China CVS Repeat" }, value: 34.6, display: "34.6%", color: "#059669" },
          { label: { zh: "类目电商基准转化", en: "E-Com Benchmark CVR" }, value: 3.5, display: "3.5% (×10 scale)", color: "#0284c7", scale: 10 },
          { label: { zh: "维浪小红书引流转化", en: "VitaWave Social CVR" }, value: 2.1, display: "2.1% (-1.4pp)", color: "#dc2626", scale: 10 }
        ]
      },
      unstructuredDocs: [
        {
          id: "DOC-ETH-GZ",
          title: { zh: "2026 华南 Z 世代夏日补水民族志调研报告（广州/深圳）.pdf", en: "2026 South China Gen-Z Hydration Ethnography (Guangzhou/Shenzhen).pdf" },
          source: "SharePoint · Consumer Insights Library",
          acl: "Public_VOC",
          score: 0.95,
          ontoBoost: "+0.13 (NeedState Taxonomy Match: Post_Workout & Chilled_Impulse)",
          excerpt: {
            zh: "受访者在便利店选购维浪青柠的 82% 场景发生在「下班湿热通勤、打完羽毛球/健身房出来、吃重口味夜宵后」，核心心智是“冰镇清爽、电解质快速回血”。对于线上购买，71% 首次尝鲜者表示“一次买 15 瓶太占出租屋空间、怕踩雷，更愿意 30 元以内买 6 瓶混合装”。",
            en: "82% of CVS purchases occur during humid commutes, post-badminton/gym workouts, or spicy late-night meals ('chilled fast electrolyte rescue'). Online, 71% of first-time buyers reject 15-bottle bulk cases due to storage and taste risk, preferring a ¥30 6-pack sampler."
          }
        },
        {
          id: "DOC-MKT-XHS",
          title: { zh: "维浪零糖青柠 Q3 小红书 KOC 种草投放复盘.pptx", en: "VitaWave Zero Lime Q3 Xiaohongshu KOC Campaign Post-Mortem.pptx" },
          source: "UC Volumes · /Volumes/nutripulse_prod/marketing_reviews/",
          acl: "Public_VOC",
          score: 0.92,
          ontoBoost: "+0.10 (Campaign Lineage Link)",
          excerpt: {
            zh: "本轮 68% 预算投向“精致办公桌轻养颜饮品”标签，互动率尚可（4.8%），但评论区高频提问“有线下单瓶吗？一箱 15 瓶喝不完”；仅 18% 预算投向运动补水标签，该部分点击进店转化率达 4.3%，是办公标签的 2.6 倍。",
            en: "68% of seeding budget targeted 'aesthetic office beauty drink'—comments repeatedly asked for single bottles instead of 15-packs. The 18% sports-hydration creative cohort converted at 4.3% (2.6× higher)."
          }
        }
      ],
      ontoRankBreakdown: [
        { asset: "mv_channel_velocity_conversion", type: "Modeled · UC Metric View", score: 0.98, reason: { zh: "跨渠道统一指标视图，支持原生 JOIN", en: "Certified cross-channel Metric View with native JOIN" } },
        { asset: "UC Page: ConsumerNeedState", type: "Modeled · UC Page Wiki", score: 0.95, reason: { zh: "桥接线下冰柜场景与线上种草标签", en: "Bridges offline cooler occasions with online seeding tags" } },
        { asset: "OS-208 (CVS PSD 过滤规则)", type: "Learned · Ontology Snippet", score: 0.91, reason: { zh: "自动剔除新开未满 30 天门店噪声", en: "Automatically excludes stores open <30 days" } },
        { asset: "DOC-ETH-GZ (华南民族志)", type: "Learned · Genie Search", score: 0.95, reason: { zh: "命中 6 瓶尝鲜规格与冰镇补水痛点", en: "Direct match on 6-pack friction & chilled occasion" } }
      ]
    },
    {
      id: "s3_quality_acl",
      category: { zh: "消费者洞察 × 权限治理（ACL）", en: "Consumer Insights × ACL Governance" },
      tagColor: "purple",
      zh: {
        shortTitle: "S3 · 溶解度客诉与角色 ACL 权限隔离",
        title: "近 60 天冲调溶解度客诉与批次销售敞口（实时演示源端 ACL 继承）",
        prompt: "过去 60 天 悦护臻享 是否有集中出现的冲调溶解度或肠胃适配客诉？对应的批次销售影响有多大？",
        execSummary: "过去 60 天，<strong>悦护臻享</strong>确实出现小范围集中客诉：结构化批次模型 <code>mv_quality_sales_impact</code> 锁定华东仓 2 个梅雨季入库批次（<strong><code>B2608-HZ</code>、<code>B2608-SH</code></strong>），客诉退货率升至 <strong>1.84%（基线 0.42%，4.4×）</strong>，涉及在售与待发库存销售敞口 <strong>¥680 万</strong>。非结构化客服工单聚类显示消费者主要反馈“45℃ 温水冲调挂壁/轻微结团”。",
        aclExtraByRole: {
          insights_director: "<strong>🔒 [QA_Restricted 受限洞察已解锁 · 仅授权角色可见]</strong>：根据 QA 实验室排查备忘录（<code>DOC-QA-882</code>），该两批次系 8 月中旬灌装线 3 号充氮阀湿度波动导致罐内残氧偏高，<strong>无任何微生物或食品安全风险</strong>；已于 8 月 28 日完成阀门校准，后续 <code>B2609+</code> 批次溶解度回归 99.6%。",
          regional_sales: "<strong>🛡️ [源端 ACL 治理生效]</strong>：系统检测到您当前身份为「大区销售经理」，已根据 Unity Catalog 与 SharePoint 源端权限自动隐去 1 份 <code>ACL: QA_Restricted</code> 内部实验室排查备忘录。如需查看工艺根因细节，请联系质量合规域负责人（Dr. Zhou）授权。"
        },
        kpis: [
          { label: "异常批次退货率", value: "1.84%", delta: "4.4× 基线 (0.42%)", tone: "red" },
          { label: "锁定受影响批次", value: "2 个批次", delta: "B2608-HZ / B2608-SH", tone: "amber" },
          { label: "销售与库存敞口", value: "¥680万", delta: "已触发主动拦截预警", tone: "crimson" },
          { label: "源端文档 ACL 保护", value: "100% 强制", delta: "随登录角色动态裁剪", tone: "purple" }
        ],
        recommendations: [
          "<strong>批次精准拦截</strong>：仅针对 <code>B2608-HZ</code>、<code>B2608-SH</code> 剩余未发库存在 WMS 发起主动质检复核，避免扩大化停发影响正常批次。",
          "<strong>客服话术赋能</strong>：向一线客服推送标准温水冲调摇匀指南与无忧换新通道，优先安抚华东会员群情绪。",
          "<strong>权限最小化审计</strong>：所有涉及受限 QA 文档的检索均在 Unity Catalog 审计日志落盘，确保大区销售与外部伙伴零越权接触。"
        ],
        withoutOntology: {
          headline: "⚠️ 未启用 Genie Ontology & 源端 ACL 继承",
          answer: "近 60 天客诉较多，可能与全线产品溶解度有关，且通用 RAG 索引未同步源端 ACL，导致普通销售人员也能直接检索并导出内部 QA 实验室未脱敏备忘录。",
          errors: [
            "错误 1（严重安全越权）：传统向量库未继承 SharePoint/UC 文档级 ACL，普通销售角色直接看到了 <code>QA_Restricted</code> 内部工艺备忘录，触发数据合规红线。",
            "错误 2（无法下钻批次）：缺少 <code>Batch → Warehouse → Ticket</code> Ontology 关系，把 2 个局部梅雨批次误判为全线产品危机。"
          ],
          tokens: 3960,
          latencyMs: 5800
        }
      },
      en: {
        shortTitle: "S3 · Solubility VOC & Role ACL Isolation",
        title: "60-Day Solubility Complaints & Lot Sales Exposure (Live Source ACL Demo)",
        prompt: "Over the past 60 days, have there been concentrated solubility or digestion complaints for NutriCare Pro? What is the batch-level sales exposure?",
        execSummary: "Over the last 60 days, <strong>NutriCare Pro</strong> saw a localized complaint spike: governed batch view <code>mv_quality_sales_impact</code> isolates 2 humid-season East China warehouse lots (<strong><code>B2608-HZ</code>, <code>B2608-SH</code></strong>) where return rate jumped to <strong>1.84% (4.4× the 0.42% baseline)</strong>, representing <strong>¥6.8M sales exposure</strong>. Customer service ticket clustering confirms complaints focus on slight clumping/wall-sticking at 45°C mixing.",
        aclExtraByRole: {
          insights_director: "<strong>🔒 [QA_Restricted Memo Unlocked · Authorized Persona]</strong>: Per QA Lab Investigation Memo (<code>DOC-QA-882</code>), both lots experienced transient humidity drift on Packing Line #3's nitrogen-flush valve in mid-August—<strong>zero microbiological or food-safety hazard</strong>. Valve recalibrated Aug 28; subsequent <code>B2609+</code> lots restored 99.6% solubility.",
          regional_sales: "<strong>🛡️ [Source ACL Enforcement Active]</strong>: Your active persona ('Regional Sales Manager') does not hold <code>ACL: QA_Restricted</code>. Genie Search automatically filtered 1 restricted QA lab memo while preserving authorized sales & public VOC evidence. Request access from QA Owner (Dr. Zhou) if needed."
        },
        kpis: [
          { label: "Impacted Lot Return Rate", value: "1.84%", delta: "4.4× vs 0.42% baseline", tone: "red" },
          { label: "Isolated Warehouse Lots", value: "2 Lots", delta: "B2608-HZ / B2608-SH", tone: "amber" },
          { label: "Sales & Inventory Exposure", value: "¥6.8M", delta: "Scoped to 2 East China lots", tone: "crimson" },
          { label: "Source ACL Enforcement", value: "100% Live", delta: "Dynamic per-role pruning", tone: "purple" }
        ],
        recommendations: [
          "<strong>Surgical Lot Hold</strong>: Flag only remaining stock of <code>B2608-HZ</code> and <code>B2608-SH</code> in WMS rather than halting healthy lots.",
          "<strong>Proactive Care Playbook</strong>: Equip CS teams with 45°C swirling guidance & hassle-free exchange for impacted batch codes.",
          "<strong>Least-Privilege Audit</strong>: Every restricted doc access attempt is recorded in Unity Catalog audit tables with caller identity."
        ],
        withoutOntology: {
          headline: "⚠️ Without Genie Ontology & Source ACL Inheritance",
          answer: "Complaints increased across the product line; moreover, flat vector DB indexing ignored SharePoint ACLs, leaking internal QA lab memos to unauthorized sales roles.",
          errors: [
            "Error 1 (ACL Leakage): Standard vector RAG lacks query-time source permission enforcement, exposing <code>QA_Restricted</code> lab notes to Regional Sales.",
            "Error 2 (No Lot-Level Graph Join): Without <code>Batch → Ticket → Sell-out</code> relationships, escalated a 2-lot anomaly into a brand-wide false alarm."
          ],
          tokens: 3960,
          latencyMs: 5800
        }
      },
      ontologyMetrics: { tokens: 1760, latencyMs: 1190, ontoRankTop: 0.97, confidence: 97 },
      activeNodes: ["dom_ci", "ent_sku", "ent_channel", "mv_kpi", "uc_page", "doc_voc", "doc_qa", "mcp_out"],
      blockedNodes: ["deprecated_tbl"],
      steps: [
        {
          id: 1,
          ms: "0–70ms",
          zh: { title: "1. 携带调用方身份令牌接入（Caller Identity Passthrough）", detail: "接收自然语言提问，同时透传当前用户角色与 Unity Catalog / SharePoint 权限组。" },
          en: { title: "1. Intake with Caller Identity Passthrough", detail: "Captures natural language prompt alongside caller identity & Unity Catalog / SharePoint ACL groups." }
        },
        {
          id: 2,
          ms: "70–290ms",
          zh: { title: "2. Ontology 批次关系穿透 + 查询时 ACL 实时裁剪", detail: "沿 <code>SKU → Batch → Warehouse</code> 关系图定位批次指标视图；Genie Search 同步校验文档 ACL——<strong>若角色无 <code>QA_Restricted</code> 权限，则在召回前直接过滤受限备忘录</strong>。" },
          en: { title: "2. Batch Relationship Traversal + Query-Time ACL Pruning", detail: "Traverses <code>SKU → Batch → Warehouse</code> graph; Genie Search enforces source ACLs before retrieval—<strong>pruning <code>QA_Restricted</code> docs for unauthorized personas</strong>." }
        },
        {
          id: 3,
          ms: "290–840ms",
          zh: { title: "3. 并行检索（批次销售与退货 SQL ∥ 客服工单 + 授权 QA 备忘录）", detail: "结构化 SQL 精准锁定 <code>B2608-HZ / B2608-SH</code> 与 ¥680万 敞口；非结构化检索按权限返回对应文档证据。" },
          en: { title: "3. Parallel Retrieval (Batch SQL ∥ CS Tickets + Authorized QA Memo)", detail: "Structured SQL isolates <code>B2608-HZ / B2608-SH</code> (¥6.8M exposure); unstructured search returns role-filtered evidence." }
        },
        {
          id: 4,
          ms: "840–1,190ms",
          zh: { title: "4. 权限感知融合输出与审计留痕", detail: "在 <code>batch_id</code> 实体对齐定量与定性结论，向授权总监输出工艺结论，向销售经理安全输出脱敏行动建议并提示权限边界。" },
          en: { title: "4. Permission-Aware Synthesis & Audit Trail", detail: "Joins evidence on <code>batch_id</code>; delivers full QA root cause to Director while safely enforcing permission boundaries for Regional Sales." }
        }
      ],
      sql: {
        metricView: "nutripulse_prod.consumer_insights.mv_quality_sales_impact",
        appliedSnippets: [
          "OS-312: 溶解度/肠胃客诉归因需按 batch_code 关联 WMS 仓网与近 60 天退换单",
          "UC-Page-07: 批次异常红线定义为 return_rate > 1.2% 且 complaint_cnt >= 30"
        ],
        query: `SELECT
  batch_code,
  warehouse_hub,
  MEASURE(sellout_exposure_cny)     AS exposure_cny,
  MEASURE(solubility_ticket_cnt)    AS ticket_cnt,
  MEASURE(batch_return_rate_pct)    AS return_rate_pct
FROM nutripulse_prod.consumer_insights.mv_quality_sales_impact
WHERE sku_family_id = 'NC_PRO_ALL'
  AND event_date >= CURRENT_DATE - INTERVAL 60 DAYS
GROUP BY ALL
HAVING MEASURE(batch_return_rate_pct) > 1.2
ORDER BY return_rate_pct DESC;`,
        columns: {
          zh: ["异常批次号", "所属大仓", "销售与库存敞口", "溶解度相关工单", "批次退货率 (基线 0.42%)"],
          en: ["Batch Code", "Warehouse Hub", "Sales Exposure", "Solubility Tickets", "Return Rate (Base 0.42%)"]
        },
        rows: [
          ["B2608-HZ", "华东杭州仓 (East-HZ)", "¥390万", "112 件", "1.96%"],
          ["B2608-SH", "华东上海仓 (East-SH)", "¥290万", "84 件", "1.69%"]
        ],
        chartBars: [
          { label: { zh: "B2608-HZ 退货率", en: "B2608-HZ Return Rate" }, value: 1.96, display: "1.96% (4.7×)", color: "#dc2626", scale: 35 },
          { label: { zh: "B2608-SH 退货率", en: "B2608-SH Return Rate" }, value: 1.69, display: "1.69% (4.0×)", color: "#ea580c", scale: 35 },
          { label: { zh: "全线正常基线", en: "Normal Baseline" }, value: 0.42, display: "0.42%", color: "#059669", scale: 35 }
        ]
      },
      unstructuredDocs: [
        {
          id: "DOC-CS-60D",
          title: { zh: "近 60 天 400 热线与企微客服工单聚类周报.docx", en: "60-Day Hotline & WeCom Customer Service Ticket Cluster Digest.docx" },
          source: "UC Volumes · /Volumes/nutripulse_prod/voc_docs/cs_clusters/",
          acl: "Public_VOC",
          score: 0.94,
          ontoBoost: "+0.12 (Batch Entity Extraction)",
          excerpt: {
            zh: "近 60 天“冲调挂壁/难溶”标签共 196 条，87% 可追溯罐底喷码为 B2608-HZ 与 B2608-SH，消费者主要反馈 45℃ 水温下摇匀后奶瓶壁有细微颗粒感；“肠胃不适”类投诉未超过历史季节均值。",
            en: "196 'wall-sticking / slow dissolve' tickets logged in 60 days—87% trace to can bottom codes B2608-HZ and B2608-SH. Digestion-related complaints remain within normal seasonal variance."
          }
        },
        {
          id: "DOC-QA-882",
          title: { zh: "【受限】QA 实验室：B2608 批次冲调溶解度与充氮阀排查备忘录.pdf", en: "[RESTRICTED] QA Lab Memo: B2608 Solubility & Nitrogen-Valve Root Cause.pdf" },
          source: "SharePoint · Quality Assurance Restricted Vault",
          acl: "ACL:QA_Restricted",
          score: 0.97,
          ontoBoost: "+0.15 (Exact Batch Match + QA Expert Verified)",
          excerpt: {
            zh: "抽检留样确认：B2608-HZ/SH 灌装期间 3 号充氮阀受高湿影响导致残氧率升至 2.4%（标准 ≤1.5%），引起表面速溶卵磷脂轻微吸潮，溶解时间延长约 8 秒；微生物及理化指标 100% 合格，零食品安全风险。8 月 28 日已更换阀门并复检通过。",
            en: "Retained sample testing confirms Line #3 nitrogen valve humidity drift raised residual oxygen to 2.4% (spec ≤1.5%), extending dissolve time by ~8s with 100% microbiological & safety compliance. Valve replaced & validated Aug 28."
          }
        }
      ],
      ontoRankBreakdown: [
        { asset: "mv_quality_sales_impact", type: "Modeled · UC Metric View", score: 0.98, reason: { zh: "批次级认证视图，含退货率红线口径", en: "Certified batch-grain Metric View with threshold logic" } },
        { asset: "DOC-QA-882 (QA 实验室备忘录)", type: "🔒 ACL-Checked Doc", score: 0.97, reason: { zh: "高权威但强绑定 ACL:QA_Restricted，按角色裁剪", en: "High authority, strictly gated by ACL:QA_Restricted" } },
        { asset: "DOC-CS-60D (客服聚类摘要)", type: "Learned · Genie Search", score: 0.94, reason: { zh: "公开域 VOC 摘要，全员可见", en: "Public_VOC summary accessible across personas" } },
        { asset: "OS-312 (批次关联规则)", type: "Learned · Ontology Snippet", score: 0.92, reason: { zh: "自动补全 60 天时间窗与仓网映射", en: "Auto-injects 60-day window & warehouse mapping" } }
      ]
    },
    {
      id: "s4_promo_roi",
      category: { zh: "销售分析洞察 · 促销 ROI", en: "Sales Analysis Insights · Promo ROI" },
      tagColor: "amber",
      zh: {
        shortTitle: "S4 · 双十一大促净 ROI 与渠道破价洞察",
        title: "双十一预售大促补贴净增量 ROI 诊断：高 GMV 虚胖与渠道价盘冲突归因",
        prompt: "双十一预售期 维浪 与 悦护臻享 的大促补贴 ROI 哪个渠道最健康？有没有高 GMV 但真实净贡献下滑的异常渠道？",
        execSummary: "基于商业销售域认证指标视图 <code>mv_commercial_promo_roi</code>，双十一预售期健康度最高的是 <strong>O2O 即时零售（美团闪购/京东到家）</strong>，净增量 ROI 达 <strong>4.65x</strong>、价盘兑现率 <strong>91.2%</strong>。而 <strong>达人直播渠道</strong>出现典型“高 GMV、低净贡献”异常：账面 GMV 同比大涨 <strong>+68%</strong>，但扣除赠品折价、平台券补贴与高达 <strong>21.4% 的凑单退货率</strong>后，真实净增量 ROI 仅 <strong>1.42x（低于财务红线 2.20x）</strong>。结合 KA 经销商 Q3 复盘纪要与 UC Page 价盘规则，达人直播间多重满减叠加导致实际到手价击穿 <strong>MAP 最低控价红线 -14%</strong>，已引发江浙核心线下经销商暂停补货抵制。",
        kpis: [
          { label: "最健康渠道 · O2O 净 ROI", value: "4.65x", delta: "价盘兑现率 91.2% · 退单 4.1%", tone: "green" },
          { label: "异常渠道 · 达人直播净 ROI", value: "1.42x", delta: "账面 GMV +68% 但低于 2.2x 红线", tone: "red" },
          { label: "直播间凑单退货率", value: "21.4%", delta: "吞噬 ¥490万 真实净贡献", tone: "amber" },
          { label: "价盘击穿 MAP 红线幅度", value: "-14.0%", delta: "引发江浙 11 家 KA 经销预警", tone: "crimson" }
        ],
        recommendations: [
          "<strong>直播专供隔离（立刻执行）</strong>：在直播间将主力正装切换为“直播定制礼盒组（含周边/小听装）”，停止正装叠券直降，24 小时内恢复 MAP 控价红线。",
          "<strong>预算再分配</strong>：将预售二阶段 30% 达人坑位补贴转投至 O2O 即时零售（4.65x）与品牌自播会员专场（3.38x），预计净贡献回升 <strong>+¥310 万</strong>。",
          "<strong>经销安抚闭环</strong>：依据 UC Page 价盘护栏规则，向江浙受损 KA 经销商同步控价整改通知与定向陈列资源补偿。"
        ],
        withoutOntology: {
          headline: "⚠️ 未启用 Genie Ontology（口径漂移 + 缺失渠道文档）",
          answer: "双十一预售期达人直播 GMV 同比增长 +68%，账面 ROI 为 3.95x，表现最佳，建议追加直播间补贴预算。",
          errors: [
            "错误 1（混淆账面 ROI 与净增量 ROI）：直接用 <code>gross_gmv / ad_spend</code> 计算出虚假的 3.95x，漏扣了赠品成本、平台券补贴、自然流量蚕食与 21.4% 凑单退单。",
            "错误 2（盲视渠道冲突）：完全不知道 KA 经销商纪要中江浙大区已经因破价 -14% 暂停补货，追加补贴将直接引爆线下渠道崩盘。"
          ],
          tokens: 4540,
          latencyMs: 6900
        }
      },
      en: {
        shortTitle: "S4 · Double-11 Promo Net ROI & MAP Risk",
        title: "Double-11 Presale Promo ROI: High-GMV Mirage vs O2O Health & Channel Price Conflict",
        prompt: "During Double-11 presale, which channel achieved the healthiest promo ROI for VitaWave and NutriCare Pro? Are there any high-GMV channels whose true net contribution declined?",
        execSummary: "Per certified <code>mv_commercial_promo_roi</code>, <strong>O2O Instant Retail</strong> leads with <strong>4.65x Net Incremental ROI</strong> and <strong>91.2% price realization</strong>. Conversely, <strong>KOL Live-Streaming</strong> shows a severe 'high-GMV, eroding-margin' anomaly: gross GMV surged <strong>+68% YoY</strong>, yet after free-gift costs, platform voucher subsidies, and a <strong>21.4% bundle-cancel/return rate</strong>, true Net Incremental ROI drops to <strong>1.42x (below the 2.20x finance floor)</strong>. Combining KA distributor review notes and UC Page <code>trade_promo_guardrails</code> reveals stacked live-stream coupons breached <strong>MAP price floor by -14%</strong>, triggering restocking pushback from 11 Jiangsu/Zhejiang distributors.",
        kpis: [
          { label: "Healthiest · O2O Net ROI", value: "4.65x", delta: "91.2% price realization · 4.1% cancel", tone: "green" },
          { label: "Anomaly · Live-Stream Net ROI", value: "1.42x", delta: "GMV +68% but below 2.2x hurdle", tone: "red" },
          { label: "Live-Stream Cancel/Return", value: "21.4%", delta: "-¥4.9M net margin erosion", tone: "amber" },
          { label: "MAP Price Floor Breach", value: "-14.0%", delta: "11 East China KA pushbacks", tone: "crimson" }
        ],
        recommendations: [
          "<strong>SKU Ring-Fencing</strong>: Shift KOL live-streams to exclusive gift bundles rather than coupon-stacked core SKUs to restore MAP within 24h.",
          "<strong>Budget Reallocation</strong>: Reallocate 30% of Phase-2 KOL subsidy into O2O Instant Retail (4.65x) and Brand-Owned Livestream (3.38x) for est. <strong>+¥3.1M net profit lift</strong>.",
          "<strong>Distributor Alignment</strong>: Issue MAP remediation brief & display rebates to impacted Jiangsu/Zhejiang KA accounts."
        ],
        withoutOntology: {
          headline: "⚠️ Without Genie Ontology (Gross Metric Mirage & Blind to Channel Notes)",
          answer: "KOL Live-Streaming grew GMV by +68% with 3.95x gross ROI—top performing channel. Recommend expanding live-stream subsidies.",
          errors: [
            "Error 1 (Gross vs Net ROI Drift): Computed naive <code>gross_gmv / ad_spend = 3.95x</code>, ignoring subsidies, gift COGS, cannibalization, and 21.4% returns.",
            "Error 2 (Channel Blindspot): Missed KA distributor escalation over the -14% MAP breach, recommending actions that would destabilize offline trade."
          ],
          tokens: 4540,
          latencyMs: 6900
        }
      },
      ontologyMetrics: { tokens: 1920, latencyMs: 1340, ontoRankTop: 0.98, confidence: 97 },
      activeNodes: ["dom_sales", "ent_sku", "ent_channel", "mv_kpi", "uc_page", "snippet_learned", "doc_voc", "mcp_out"],
      blockedNodes: ["deprecated_tbl"],
      steps: [
        {
          id: 1,
          ms: "0–80ms",
          zh: { title: "1. 问题接入与财务口径消歧", detail: "捕捉关键词“大促补贴 ROI / 真实净贡献”，自动路由至 <code>Commercial_Sales</code> 认证域。" },
          en: { title: "1. Intake & Finance Metric Disambiguation", detail: "Routes 'promo ROI / true net contribution' into certified <code>Commercial_Sales</code> UC Domain." }
        },
        {
          id: 2,
          ms: "80–300ms",
          zh: { title: "2. OntoRank 强制绑定净增量 ROI + MAP 红线 Wiki", detail: "选中认证 <code>mv_commercial_promo_roi</code>（自动扣减赠品、券补与退单），同时从 UC Page 注入 <code>trade_promo_guardrails</code>（MAP 控价红线与 2.2x ROI 门槛）。" },
          en: { title: "2. OntoRank Binds Net Incremental ROI + MAP Wiki", detail: "Selects certified <code>mv_commercial_promo_roi</code> (deducting gifts, subsidies & returns) and injects UC Page <code>trade_promo_guardrails</code> (MAP floor & 2.2x hurdle)." }
        },
        {
          id: 3,
          ms: "300–920ms",
          zh: { title: "3. 并行检索（全渠道净 ROI 指标 SQL ∥ KA 经销复盘与控价周报）", detail: "左路计算 4 大渠道净增量 ROI 与退单率；右路通过 Genie Search 召回江浙 KA 经销商会议纪要与价盘监测周报。" },
          en: { title: "3. Parallel Retrieval (Omnichannel ROI SQL ∥ KA Notes & Price Brief)", detail: "SQL evaluates 4 channels; Genie Search retrieves Jiangsu/Zhejiang KA meeting minutes and MAP price monitoring weekly brief." }
        },
        {
          id: 4,
          ms: "920–1,340ms",
          zh: { title: "4. 跨模态合成：定量纠偏 + 渠道风控执行建议", detail: "在 <code>Channel × PromoCampaign</code> 节点对齐财务异常与经销商原声，输出预算重配与直播专供隔离方案。" },
          en: { title: "4. Cross-Modal Synthesis: Finance Correction + Trade Guardrails", detail: "Aligns financial ROI anomaly with distributor verbatims on <code>Channel × PromoCampaign</code>." }
        }
      ],
      sql: {
        metricView: "nutripulse_prod.commercial_sales.mv_commercial_promo_roi",
        appliedSnippets: [
          "OS-401: 商业财务认证 ROI 必须使用 net_incremental_roi（扣除赠品 COGS、满减补贴与 15 天退单），禁止使用 gross_gmv / media_spend",
          "UC-Page-09: 大促健康门槛 Net Incremental ROI >= 2.20x，MAP 最低控价允许波动 <= -5%"
        ],
        query: `SELECT
  channel_name,
  MEASURE(gross_gmv_yoy_pct)        AS gross_gmv_yoy,
  MEASURE(cancel_return_rate_pct)   AS return_rate_pct,
  MEASURE(price_realization_pct)    AS price_realization,
  MEASURE(net_incremental_roi)      AS net_inc_roi
FROM nutripulse_prod.commercial_sales.mv_commercial_promo_roi
WHERE campaign_id = 'D11_PRESALE_2026'
  AND brand_group IN ('NUTRICARE_PRO', 'VITAWAVE')
GROUP BY ALL
ORDER BY net_inc_roi DESC;`,
        columns: {
          zh: ["渠道名称", "账面 GMV 同比", "退单/取消率", "价盘兑现率", "认证净增量 ROI (红线 2.2x)"],
          en: ["Channel", "Gross GMV YoY", "Cancel/Return", "Price Realization", "Certified Net ROI (Floor 2.2x)"]
        },
        rows: [
          ["O2O 即时零售 (闪购/到家)", "+34.2%", "4.1%", "91.2%", "4.65x ✅"],
          ["品牌官方自播 (会员专场)", "+22.5%", "7.8%", "88.5%", "3.38x ✅"],
          ["平台货架电商 (天猫/京东)", "+11.4%", "9.2%", "86.0%", "2.74x ✅"],
          ["达人直播间 (KOL 叠券)", "+68.0%", "21.4%", "74.3% (-14% MAP)", "1.42x ⚠️"]
        ],
        chartBars: [
          { label: { zh: "O2O 即时零售", en: "O2O Instant Retail" }, value: 4.65, display: "4.65x", color: "#059669", scale: 18 },
          { label: { zh: "品牌自播", en: "Brand Livestream" }, value: 3.38, display: "3.38x", color: "#0284c7", scale: 18 },
          { label: { zh: "平台货架电商", en: "E-Com Shelf" }, value: 2.74, display: "2.74x", color: "#6366f1", scale: 18 },
          { label: { zh: "达人直播 (异常)", en: "KOL Live (Anomaly)" }, value: 1.42, display: "1.42x (<2.2x)", color: "#dc2626", scale: 18 }
        ]
      },
      unstructuredDocs: [
        {
          id: "DOC-KA-JZ",
          title: { zh: "华东江浙 KA 经销商 Q3/双十一前沟通纪要.docx", en: "East China KA Distributor Pre-Double-11 Review Minutes.docx" },
          source: "SharePoint · Commercial Trade Governance",
          acl: "Domain:Commercial_Sales",
          score: 0.96,
          ontoBoost: "+0.14 (Entity Match: MAP Price Breach + KOL Channel)",
          excerpt: {
            zh: "江浙 11 家核心母婴连锁与商超经销商明确反馈：某头部达人预售直播间通过“平台券+店铺满减+赠正装小听”折算单罐到手价低于线下 MAP 红线 14%，已出现门店顾客现场比价退单，如二阶段不隔离直播专供规格，将暂停 11 月常规补货。",
            en: "11 key Jiangsu/Zhejiang maternal & grocery distributors escalated that top KOL presale coupon stacking drove net unit price 14% below offline MAP floor, causing in-store showrooming cancellations and threatened Nov restock pauses."
          }
        },
        {
          id: "DOC-MAP-WIKI",
          title: { zh: "Unity Catalog Page · trade_promo_guardrails (商业控价与净 ROI 规范)", en: "Unity Catalog Page · trade_promo_guardrails (MAP & Net ROI Policy)" },
          source: "Unity Catalog Pages (Modeled Knowledge · Certified)",
          acl: "Domain:Commercial_Sales",
          score: 0.95,
          ontoBoost: "+0.12 (Certified Governance Rule)",
          excerpt: {
            zh: "规则条款 §3.2：任何公域直播间大促补贴均不得使主力正装 SKU 净到手价低于全国指导价（MAP）5% 以上；所有大促复盘必须采用商业财务部认证的 Net Incremental ROI（≥2.20x 为健康线）。",
            en: "Policy §3.2: Public live-stream subsidies must not drop core SKU net checkout price more than 5% below national MAP; all promo evaluations must use Finance-certified Net Incremental ROI (healthy hurdle ≥2.20x)."
          }
        }
      ],
      ontoRankBreakdown: [
        { asset: "mv_commercial_promo_roi", type: "Modeled · UC Metric View", score: 0.99, reason: { zh: "财务认证净增量 ROI，阻止误用账面 GMV/花费", en: "Finance-certified Net ROI preventing gross ROI mirage" } },
        { asset: "UC Page: trade_promo_guardrails", type: "Modeled · UC Page Wiki", score: 0.95, reason: { zh: "自动注入 2.2x 红线与 -5% MAP 控价边界", en: "Injects 2.2x ROI floor & -5% MAP price guardrail" } },
        { asset: "OS-401 (净贡献扣减口径)", type: "Learned · Ontology Snippet", score: 0.94, reason: { zh: "自动识别退单率与赠品 COGS 扣减项", en: "Auto-applies return & gift COGS deductions" } },
        { asset: "DOC-KA-JZ (江浙经销纪要)", type: "Learned · Genie Search", score: 0.96, reason: { zh: "揭示 -14% 破价引发的真实渠道反噬", en: "Surfaces real offline distributor pushback from -14% MAP breach" } }
      ]
    }
  ];

  // Ontology Manager Interactive Catalog (Act 3)
  const ONTOLOGY_MANAGER = {
    metricViews: [
      {
        name: "mv_consumer_sellout_kpi",
        domain: "Consumer_Insights",
        status: "Certified · GA",
        materialized: "Auto-Incremental (Lakeflow)",
        owner: "Lin Wei",
        yaml: `version: 0.1
source: nutripulse_prod.gold.fct_omnichannel_orders
joins:
  - name: sku
    source: nutripulse_prod.gold.dim_sku_hierarchy
    on: source.sku_id = sku.sku_id
dimensions:
  - name: sku_family_id
    expr: sku.sku_family_id
  - name: region_group
    expr: source.region_group
  - name: channel_group
    expr: source.channel_group
measures:
  - name: net_sellout_gmv_cny
    expr: SUM(CASE WHEN is_cancelled = FALSE THEN net_paid_cny ELSE 0 END)
  - name: repurchase_90d_net_rate
    expr: >
      COUNT(DISTINCT CASE WHEN order_type <> 'TRIAL_1RMB' AND is_repurchase_90d THEN buyer_oid END)
      / NULLIF(COUNT(DISTINCT CASE WHEN order_type <> 'TRIAL_1RMB' THEN buyer_oid END), 0)`
      },
      {
        name: "mv_commercial_promo_roi",
        domain: "Commercial_Sales",
        status: "Certified · GA",
        materialized: "Aggregate Rewrite Enabled",
        owner: "Chen Hao",
        yaml: `version: 0.1
source: nutripulse_prod.gold.fct_promo_settlement
measures:
  - name: net_incremental_roi
    expr: >
      (SUM(incremental_net_gmv) - SUM(gift_cogs_cny) - SUM(return_deduction_cny))
      / NULLIF(SUM(promo_subsidy_cny + media_spend_cny), 0)
  - name: price_realization_pct
    expr: SUM(net_paid_cny) / NULLIF(SUM(list_price_qty_cny), 0) * 100`
      },
      {
        name: "mv_quality_sales_impact",
        domain: "Consumer_Insights",
        status: "Certified · GA",
        materialized: "Native Query-Time JOIN",
        owner: "Dr. Zhou (QA)",
        yaml: `version: 0.1
source: nutripulse_prod.gold.fct_batch_lot_movement
joins:
  - name: cs
    source: nutripulse_prod.gold.fct_cs_tickets_tagged
    on: source.batch_code = cs.batch_code
measures:
  - name: batch_return_rate_pct
    expr: SUM(returned_units) / NULLIF(SUM(shipped_units), 0) * 100
  - name: sellout_exposure_cny
    expr: SUM(on_hand_and_transit_cny)`
      }
    ],
    ucPages: [
      {
        id: "UC-Page-01",
        title: { zh: "活跃复购消费者与 VOC 痛点分类树", en: "Active Repurchase Consumer & VOC Pain-Point Taxonomy" },
        domain: "Consumer_Insights",
        status: "Certified",
        summary: {
          zh: "定义婴幼儿配方 90 天自然复购窗口，并维护 4 大一级痛点（包装体验/冲调溶解/口感甜度/肠胃舒适）及 38 个消费者口语同义词映射，供 Genie Search 自动扩展检索。",
          en: "Defines 90-day organic repurchase window for formula and maintains 4 L1 pain-point buckets (Packaging UX, Solubility, Sweetness Perception, Digestive Comfort) with 38 colloquial aliases for Genie Search query expansion."
        }
      },
      {
        id: "UC-Page-04",
        title: { zh: "功能饮品 ConsumerNeedState 与规格族映射", en: "Functional Hydration NeedState & Pack Family Taxonomy" },
        domain: "Consumer_Insights",
        status: "Certified",
        summary: {
          zh: "统一 500ml 单瓶、6 瓶尝鲜箱、15 瓶电商整箱的 SKU 族血缘，并将消费场景归类为「运动补水 / 湿热通勤 / 佐餐解腻 / 办公轻饮」。",
          en: "Unifies 500ml single, 6-pack starter, and 15-pack e-commerce SKUs while categorizing consumption occasions (Sports Rescue, Humid Commute, Meal Pairing, Office Light Drink)."
        }
      },
      {
        id: "UC-Page-09",
        title: { zh: "trade_promo_guardrails · 大促净 ROI 与 MAP 控价红线", en: "trade_promo_guardrails · Net Promo ROI & MAP Price Floor" },
        domain: "Commercial_Sales",
        status: "Certified",
        summary: {
          zh: "明确商业大促净增量 ROI ≥ 2.20x 健康红线与主力正装 MAP 控价浮动 ≤ -5% 规则，防止高 GMV 破价损伤线下经销体系。",
          en: "Sets Net Incremental ROI ≥ 2.20x hurdle and ≤ -5% MAP price floor guardrail to prevent coupon stacking from cannibalizing offline distributors."
        }
      }
    ],
    snippets: [
      {
        id: "OS-104",
        origin: "Learned from 26 SQL Queries & Power BI Lineage",
        status: "verified",
        zh: "“悦护臻享 90 天复购率必须剔除 order_type = 'TRIAL_1RMB' 的 1 元试饮装订单，且认证源表为 mv_consumer_sellout_kpi。”",
        en: "\"NutriCare Pro 90-day repurchase must exclude order_type = 'TRIAL_1RMB' trial sachets and source from certified mv_consumer_sellout_kpi.\""
      },
      {
        id: "OS-208",
        origin: "Learned from South China CVS Weekly Dashboards",
        status: "verified",
        zh: "“华南 CVS 动销默认使用 PSD（单店日均销售瓶数），统计时自动剔除开业不足 30 天的新店。”",
        en: "\"South China CVS velocity defaults to PSD (bottles per store per day), excluding stores open <30 days.\""
      },
      {
        id: "OS-401",
        origin: "Learned from Commercial Finance Notebooks (Chen Hao)",
        status: "verified",
        zh: "“双十一大促复盘 ROI 必须采用 net_incremental_roi（扣除赠品 COGS、满减补贴与 15 天退单）；Chen Hao 是商业销售域权威专家。”",
        en: "\"Double-11 promo ROI must use net_incremental_roi (net of gift COGS, voucher subsidies & 15-day returns); Chen Hao is the authoritative owner.\""
      },
      {
        id: "OS-519",
        origin: "Auto-Suggested Candidate (Pending Steward Review)",
        status: "candidate",
        zh: "“消费者小红书评论中的‘挂壁/奶疙瘩/不好晃开’均归入 Packaging_Solubility 痛点簇，关联近 60 天批次退货指标。”",
        en: "\"Social comments mentioning 'wall-sticking / powder lumps / hard to shake' map to Packaging_Solubility cluster linked to 60-day batch return metrics.\""
      }
    ],
    assetsGovernance: [
      { name: "mv_consumer_sellout_kpi", kind: "UC Metric View", status: "certified", ontoRank: "0.99", note: { zh: "消费洞察唯一认证复购与销额底座", en: "Canonical certified repurchase & sell-out view" } },
      { name: "mv_commercial_promo_roi", kind: "UC Metric View", status: "certified", ontoRank: "0.99", note: { zh: "财务认证大促净增量 ROI 视图", en: "Finance-certified net incremental promo ROI" } },
      { name: "SharePoint: Consumer Insights VOC", kind: "Search Connector (GA)", status: "certified", ontoRank: "0.95", note: { zh: "实时同步 + 源端 ACL 自动继承", en: "Synced + automatic source ACL enforcement" } },
      { name: "SharePoint: QA Restricted Vault", kind: "Search Connector (ACL)", status: "restricted", ontoRank: "0.95", note: { zh: "仅 QA_Restricted 授权角色可见", en: "Restricted to QA_Restricted persona" } },
      { name: "tmp_ec_sales_q3_old_v2", kind: "Legacy Delta Table", status: "deprecated", ontoRank: "0.04", note: { zh: "含未清洗试饮装，已弃用并强制拦截", en: "Uncleaned trial packs; deprecated & blocked" } }
    ]
  };

  return { ROLES, GRAPH_NODES, GRAPH_EDGES, SCENARIOS, ONTOLOGY_MANAGER };
})();

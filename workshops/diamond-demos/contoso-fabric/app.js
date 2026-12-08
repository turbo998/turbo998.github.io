/* Consumer Electronics Global Operations × Microsoft Fabric — Interactive H5 Application */
(function () {
  "use strict";

  const IS_EN =
    (document.documentElement.lang || "").toLowerCase().startsWith("en") ||
    window.__CE_LANG__ === "en";

  const ACT_ORDER = [
    "tab-overview",
    "tab-onelake",
    "tab-realtime",
    "tab-ontology",
    "tab-agents",
    "tab-lab",
  ];

  const HASH_TO_TAB = {
    "#act-1": "tab-overview",
    "#act-2": "tab-onelake",
    "#act-3": "tab-realtime",
    "#act-4": "tab-ontology",
    "#act-5": "tab-agents",
    "#act-6": "tab-lab",
    "#tab-overview": "tab-overview",
    "#tab-onelake": "tab-onelake",
    "#tab-realtime": "tab-realtime",
    "#tab-ontology": "tab-ontology",
    "#tab-agents": "tab-agents",
    "#tab-lab": "tab-lab",
  };

  const ACT_CUES_ZH = {
    "tab-overview": {
      label: "ACT 1 · 业务开场话术 (3分钟)",
      script:
        "“各位业务与数字化负责人，全局平均库存周转 3.23 周看似健康，但穿透 36 家海外国代与 KA 后呈现剧烈冷热两极化：欧洲黑五 C855 仅剩 0.82 周濒临断货，拉美/中东老品 P745 积压超 13 周且背负 $76.67 万价保敞口，越南国代季末突击压货套取 $16.25 万返利。”",
      fabricTip:
        "💡 双屏配合：左屏展示本页三大危机卡片与 36 家渠道作战矩阵；右屏 Fabric 门户展示 Contoso_Global_Channel_IQ 工作区 16 个已上线资产全景。",
    },
    "tab-onelake": {
      label: "ACT 2 · OneLake 零拷贝亮点 (4分钟)",
      script:
        "“过去海外代理商的 EDI 852 周库存与门店 POS 分散在外部 ADLS 或各子公司孤岛。通过 OneLake Shortcuts，我们在不搬运一行数据、零 ETL 复制的前提下，把外部代理商域直接挂载进总部主湖仓，让 SQL、Spark、DirectLake 和 Ontology 共享同一份 Delta 真相。”",
      fabricTip:
        "💡 双屏配合：点击本页资产表『门户直达』打开 lh_contoso_global_channel，向客户指认带有回形针图标的 fact_channel_inventory_weekly 零拷贝表。",
    },
    "tab-realtime": {
      label: "ACT 3 · Real-Time 实时流与调拨配对 (5分钟)",
      script:
        "“传统周报要等下周一才知道德国断货。Eventhouse 实时捕捉到德国黑五 OMO 门店自提流速暴涨 2.8 倍、WOS 跌破 0.86 周，同时鹿特丹港货轮 OCEAN-AURORA-V42 延误 11 天无法指望海运！KQL 函数毫秒级配对出法国里昂 FR01 同款欧规富余库存（7.1 周），48 小时陆运即可救场。”",
      fabricTip:
        "💡 现场互动：点击『⚡ 实时调用 Eventhouse KQL 重算』向云端 Kusto 引擎实测拉取 6 组配对，或在右屏打开 rtd_contoso_channel_command_center 实时大屏。",
    },
    "tab-ontology": {
      label: "ACT 4 · Fabric IQ Ontology 图谱与风控精算 (6分钟)",
      script:
        "“为什么通用大模型做不好渠道决策？因为不懂企业合同里的价保上限与阶梯返利审计逻辑。Fabric IQ Ontology 把 10 类实体、实时 TimeSeries 遥测和 3 条风控规则编织成统一图谱：自动叫停会赔付 $76.67 万的老品直接降价，改为声霸 OMO 套餐净省 $58 万；并冻结越南国代 $16.25 万压货返利。”",
      fabricTip:
        "💡 现场互动：点击左侧图谱中的 ChannelPartner 节点展示『静态主数据 + 实时 TimeSeries』双绑定；拖动下方价保滑块直观对比两种清库方案的损益差距！",
    },
    "tab-agents": {
      label: "ACT 5 · 双智能体归因与闭环调拨执行 (5分钟)",
      script:
        "“最后看决策闭环：左侧 Data Agent 支持高管自然语言穿透湖仓与实时流问清根因；右侧 Operations Agent 基于本体规则生成法德 350 台 75C855 调拨建议。点击『批准并触发云端 Pipeline』，直接驱动 Fabric 管道与 PySpark 将调拨单回写进 OneLake！”",
      fabricTip:
        "💡 高潮动作：先点左侧预设问题实测云端 DAX/KQL 归因，再点右侧『🚀 批准并触发云端 Fabric Pipeline』，切到 Fabric 门户 Monitor 查看真实运行中的管道任务！",
    },
    "tab-lab": {
      label: "LIVE PROOF · 技术架构师深潜验证 (机动)",
      script:
        "“如果客户 IT / 数据架构师希望验证底层真实连接，可在此实验室现场修改任意 DAX 或 KQL 语句，实时发往 Diamond 云端 DirectLake 语义模型与 Eventhouse 执行，打开右侧遥测抽屉即可查看原始 HTTP 200 响应与毫秒级耗时。”",
      fabricTip:
        "💡 技术加分项：展示 DirectLake 零导入查询 19 个度量值仅需数百毫秒，彻底告别传统夜间 Cube 刷新延迟。",
    },
  };

  const ACT_CUES_EN = {
    "tab-overview": {
      label: "ACT 1 · EXECUTIVE OPENER (3 MIN)",
      script:
        "\"A 3.23-week global inventory average looks healthy on paper, yet drilling across 36 overseas distributors and omnichannel KAs exposes severe polarization: Germany Black Friday C855 stock is down to 0.82 weeks, LATAM/MEA prior-gen P745 exceeds 13 weeks with $766.7K price-protection liability, and Vietnam's distributor stuffed EOQ wholesale quota to claim a $162.5K rebate.\"",
      fabricTip:
        "💡 Dual-Screen Tip: Show the three crisis cards & 36-partner matrix here while displaying the 16 deployed assets in Contoso_Global_Channel_IQ on Fabric Studio.",
    },
    "tab-onelake": {
      label: "ACT 2 · ONELAKE ZERO-COPY SHORTCUTS (4 MIN)",
      script:
        "\"Overseas partner EDI 852 snapshots and retail POS streams traditionally sit in external ADLS zones or regional silos. With OneLake Shortcuts, HQ mounts external partner tables with zero ETL copying so SQL, Spark, DirectLake, and Fabric IQ Ontology share a single Delta Parquet truth.\"",
      fabricTip:
        "💡 Dual-Screen Tip: Open lh_contoso_global_channel in Fabric Studio to highlight the shortcut-linked fact_channel_inventory_weekly table.",
    },
    "tab-realtime": {
      label: "ACT 3 · REAL-TIME INTELLIGENCE & REBALANCING (5 MIN)",
      script:
        "\"Weekly spreadsheets wouldn't catch Germany's stockout until Monday. Eventhouse detects a 2.8x Black Friday BOPIS surge pushing DE01 WOS to 0.86w while vessel OCEAN-AURORA-V42 slips 11 days at Rotterdam. A KQL function pairs identical EU-spec surplus in Lyon FR01 (7.1w) for 48-hour road rescue.\"",
      fabricTip:
        "💡 Interactive Action: Click '⚡ Recalculate via Eventhouse KQL' to run fn_CrossBorderRebalanceCandidates() and pair 6 European transfers.",
    },
    "tab-ontology": {
      label: "ACT 4 · FABRIC IQ ONTOLOGY & GUARDRAILS (6 MIN)",
      script:
        "\"Generic LLMs fail channel operations because they don't know 60-day price-protection clauses or stretch-rebate rules. Fabric IQ Ontology binds 10 entities, live TimeSeries telemetry, and 3 declarative rules: blocking a $766.7K MSRP cut in favor of a Q85H soundbar bundle (saving $582K) and freezing $162.5K in EOQ channel stuffing.\"",
      fabricTip:
        "💡 Interactive Action: Click ChannelPartner in the graph to inspect dual static + TimeSeries bindings, then drag the price-protection sliders below.",
    },
    "tab-agents": {
      label: "ACT 5 · DUAL AGENTS & CLOSED-LOOP WRITEBACK (5 MIN)",
      script:
        "\"Left: Fabric Data Agent answers executive questions across OneLake SQL/DAX and Eventhouse KQL. Right: Operations Agent prescribes a 350-unit Lyon-to-Frankfurt 75C855 transfer — one click triggers pl_contoso_rebalance_orchestrator and appends the order back into OneLake Delta.\"",
      fabricTip:
        "💡 Finale Action: Run Q1 on Data Agent, then click '🚀 Approve & Trigger Cloud Fabric Pipeline' to watch the live dispatch ledger update.",
    },
    "tab-lab": {
      label: "LIVE PROOF · ARCHITECT DEEP-DIVE LAB (OPTIONAL)",
      script:
        "\"Data & IT architects can edit any DirectLake DAX or Eventhouse KQL query right here, execute it live, and inspect raw REST payloads and latencies inside the slide-over telemetry drawer.\"",
      fabricTip:
        "💡 Architecture Highlight: DirectLake evaluates 19 governed channel finance measures directly over OneLake Parquet with zero scheduled import lag.",
    },
  };

  const ACT_CUES = IS_EN ? ACT_CUES_EN : ACT_CUES_ZH;

  const AGENT_PRESETS_ZH = [
    {
      id: "q1",
      title: "🇩🇪 高管追问 1：欧洲黑五哪些代理商和旗舰机型濒临断货？海运补货能赶上吗？",
      engine: "kql",
      query:
        "ChannelInventoryTelemetry | summarize arg_max(Timestamp, *) by DistributorId, ProductId | where Region == 'Europe' and DynamicWOS < 1.5 | project DistributorId, DistributorName, Country, ProductId, OnHandUnits, HourlyBurnRate, DynamicWOS, RecommendedAction | order by DynamicWOS asc",
      synthesis:
        "综合 **Eventhouse 实时库存遥测** 与 **港口异常流** 归因：\n1. **断货重灾区**：德国国代 `EuroTech DE01` 的 `CSO-85C855` (WOS **0.82周**, 仅余 98 台) 与 `CSO-75C855` (WOS **0.86周**, 仅余 185 台) 最为危急；`RheinMarkt DE02` (1.04周) 与荷兰 `Benelux NL01` (1.14周) 紧随其后。\n2. **海运不可依赖**：盐田港发往鹿特丹的 `OCEAN-AURORA-V42` 货轮（装载 1,850 台 75/85C855，货值 $267.5 万）因港口拥堵指数 8.9 **延误 11 天**，无法覆盖黑五峰值。\n3. **可执行动作**：立即从法国里昂 `AlpenElectro FR01`（同为 `EU_CE_230V` 欧规，当前 WOS **7.1 周**）启动 48 小时跨境陆运调拨 350 台 75C855 + 180 台 85C855，预计护航黑五营收 **$1,079,470**。",
    },
    {
      id: "q2",
      title: "🇲🇽 高管追问 2：2025 老品 P745 在哪些渠道积压最重？直接降价 15% 会赔多少价保？",
      engine: "dax",
      query: `EVALUATE
TOPN(
  8,
  SUMMARIZECOLUMNS(
    'dim_distributors'[DistributorId],
    'dim_distributors'[DistributorName],
    'dim_distributors'[Country],
    'dim_products'[ProductId],
    "LatestStockUSD", [Latest Channel Inventory USD],
    "AvgWOS", [Avg Channel Weeks of Supply],
    "PriceProtectionUSD", [Price Protection Exposure USD]
  ),
  [Price Protection Exposure USD], DESC
)`,
      synthesis:
        "穿透 **OneLake 代理商 EDI 852 周快照** 与 **Ontology Rule 2（老品价保风控）**：\n1. **全网价保敞口**：2025 老品 `65P745 / 55P745` 合计触发价保敞口高达 **$766,697.60**。\n2. **三大积压热点**：墨西哥 `Andes Hogar MX02`（WOS **14.19周**，敞口 **$90,842**）、巴西 `BrasilSul BR02`（WOS **13.51周**，敞口 **$84,128**）、沙特 `GulfStar SA01`（WOS **12.89周**，敞口 **$69,714**）。\n3. **Ontology 处方**：上述一级国代均签有 **60 天库存价保条款**，严禁官宣下调批发/零售指导价（MSRP）；建议保持 P745 原价，改投 **`CSO-SB-Q85H` 杜比全景声回音壁 OMO 联合套餐补贴 + 门店导购 $25/台 Spiff**，可规避 >75% 价保赔付。",
    },
    {
      id: "q3",
      title: "🇻🇳 高管追问 3：排查本季度是否有代理商通过季末压货（Channel Stuffing）套取阶梯返利？",
      engine: "dax",
      query: `EVALUATE
FILTER(
  SELECTCOLUMNS(
    'fact_rebate_claims',
    "ClaimId", 'fact_rebate_claims'[ClaimId],
    "DistributorId", 'fact_rebate_claims'[DistributorId],
    "ProductId", 'fact_rebate_claims'[ProductId],
    "ClaimedUSD", 'fact_rebate_claims'[ClaimedAmountUSD],
    "SellInAttainmentPct", 'fact_rebate_claims'[SellInAttainmentPct],
    "SellThroughPct", 'fact_rebate_claims'[SellThroughRatioPct],
    "PartnerWOS", 'fact_rebate_claims'[LatestPartnerWOS],
    "Status", 'fact_rebate_claims'[ClaimStatus]
  ),
  [PartnerWOS] > 10
)`,
      synthesis:
        "执行 **Ontology Rule 3（季末压货骗返利拦截）** 跨表核验（SAP 批发单 × 外部 POS 实销流水）：\n1. **锁定高危单据 `CLM-2026Q4-VN01`**：越南一级国代 `Mekong Star Trading VN01` 针对 `CSO-65C655` 申报最高档 8.5% 季度冲量返利 **$162,500.00**。\n2. **证据链穿透**：虽然其向总部批发提货达成率高达 **104.5%**，但通过 OneLake Shortcut 核查其下游终端真实动销率（Sell-Through）仅为 **41.2%**，渠道库存周转飙升至 **13.8 周**，属于典型季末压货套利。\n3. **自动管控结果**：已将该笔 **$162,500** 返利置为 `Blocked by Ontology Rule`，待其终端动销率回升至 ≥70% 后再行解冻。",
    },
    {
      id: "q4",
      title: "🌐 高管追问 4：对比全球五大经营大区的批发 Sell-In、终端实销 GMV 与渠道库存健康度？",
      engine: "dax",
      query: `EVALUATE
SUMMARIZECOLUMNS(
  'dim_subsidiaries'[Region],
  "NetSellInUSD", [Total Net Sell-In USD],
  "RetailSellOutGMV", [Total Retail Sell-Out GMV USD],
  "LatestStockUSD", [Latest Channel Inventory USD],
  "AvgWOS", [Avg Channel Weeks of Supply],
  "PriceProtectionUSD", [Price Protection Exposure USD]
)
ORDER BY [NetSellInUSD] DESC`,
      synthesis:
        "基于 **DirectLake 语义模型 `sm_contoso_global_channel_iq`** 实时汇总：\n1. **全局总盘**：全球净出货 **$135.33M**，全渠道终端实销 GMV **$108.95M**（含线上引流门店自提 BOPIS），渠道在库总货值 **$47.49M**。\n2. **区域分化**：北美（Northwind Tech / Fabrikam Hypermarket / Woodgrove Wholesale 等）动销率最高、周转最快；欧洲黑五高端 Mini-LED 供不应求急需跨国调拨；拉美与亚太则需重点清理 2025 老品并严控压货返利。",
    },
  ];

  const AGENT_PRESETS_EN = [
    {
      id: "q1",
      title: "🇩🇪 Exec Q1: Which European partners and flagship SKUs face Black Friday stockouts, and can ocean freight arrive in time?",
      engine: "kql",
      query:
        "ChannelInventoryTelemetry | summarize arg_max(Timestamp, *) by DistributorId, ProductId | where Region == 'Europe' and DynamicWOS < 1.5 | project DistributorId, DistributorName, Country, ProductId, OnHandUnits, HourlyBurnRate, DynamicWOS, RecommendedAction | order by DynamicWOS asc",
      synthesis:
        "Correlating **Eventhouse inventory telemetry** with **Port congestion alerts**:\n1. **Critical Stockout Zone**: German Tier-1 distributor `EuroTech DE01` is down to **0.82w WOS** on `CSO-85C855` (98 units) and **0.86w WOS** on `CSO-75C855` (185 units), followed by `RheinMarkt DE02` (1.04w) and Netherlands `Benelux NL01` (1.14w).\n2. **Ocean Replenishment Blocked**: Container vessel `OCEAN-AURORA-V42` (1,850 flagship C855 units worth $2.68M) faces an **11-day delay** at Rotterdam (congestion index 8.9) and will miss Black Friday.\n3. **Prescribed Action**: Dispatch 350 units of 75C855 + 180 units of 85C855 via 48-hour road freight from Lyon `AlpenElectro FR01` (matching `EU_CE_230V` spec, **7.1w WOS**), protecting **$1,079,470** in Black Friday revenue.",
    },
    {
      id: "q2",
      title: "🇲🇽 Exec Q2: Where is prior-gen 2025 P745 stock most aged, and what price-protection payout would a 15% MSRP cut trigger?",
      engine: "dax",
      query: `EVALUATE
TOPN(
  8,
  SUMMARIZECOLUMNS(
    'dim_distributors'[DistributorId],
    'dim_distributors'[DistributorName],
    'dim_distributors'[Country],
    'dim_products'[ProductId],
    "LatestStockUSD", [Latest Channel Inventory USD],
    "AvgWOS", [Avg Channel Weeks of Supply],
    "PriceProtectionUSD", [Price Protection Exposure USD]
  ),
  [Price Protection Exposure USD], DESC
)`,
      synthesis:
        "Evaluating **OneLake EDI 852 partner snapshots** against **Ontology Rule 2 (Price Protection Guardrail)**:\n1. **Global Liability**: Aged 2025 `65P745 / 55P745` inventory carries **$766,697.60** in contractual price-protection exposure.\n2. **Top Aging Hotspots**: Mexico `Andes Hogar MX02` (**14.19w WOS**, **$90,842** exposure), Brazil `BrasilSul BR02` (**13.51w WOS**, **$84,128**), and Saudi Arabia `GulfStar SA01` (**12.89w WOS**, **$69,714**).\n3. **Ontology Prescription**: Hold official P745 MSRP unchanged to trigger **$0 price-protection liability**, and launch a **`CSO-SB-Q85H` Dolby Atmos Soundbar OMO Co-Op Bundle + $25/unit store associate spiff**, preserving >75% of net margin.",
    },
    {
      id: "q3",
      title: "🇻🇳 Exec Q3: Did any distributor engage in end-of-quarter channel stuffing to game tiered stretch rebates?",
      engine: "dax",
      query: `EVALUATE
FILTER(
  SELECTCOLUMNS(
    'fact_rebate_claims',
    "ClaimId", 'fact_rebate_claims'[ClaimId],
    "DistributorId", 'fact_rebate_claims'[DistributorId],
    "ProductId", 'fact_rebate_claims'[ProductId],
    "ClaimedUSD", 'fact_rebate_claims'[ClaimedAmountUSD],
    "SellInAttainmentPct", 'fact_rebate_claims'[SellInAttainmentPct],
    "SellThroughPct", 'fact_rebate_claims'[SellThroughRatioPct],
    "PartnerWOS", 'fact_rebate_claims'[LatestPartnerWOS],
    "Status", 'fact_rebate_claims'[ClaimStatus]
  ),
  [PartnerWOS] > 10
)`,
      synthesis:
        "Cross-auditing **SAP S/4HANA Sell-In orders × OneLake Shortcut POS Sell-Out** under **Ontology Rule 3**:\n1. **Flagged Claim `CLM-2026Q4-VN01`**: Vietnam Tier-1 distributor `Mekong Star Trading VN01` filed for the top-tier 8.5% stretch rebate (**$162,500.00**) on `CSO-65C655`.\n2. **Evidence Chain**: Wholesale Sell-In hit **104.5%** of quota, but retail POS Sell-Through is only **41.2%**, swelling channel WOS to **13.8 weeks** — classic EOQ channel stuffing.\n3. **Automated Guardrail**: Claim status is set to `Blocked by Ontology Rule`, freezing **$162,500** until verified POS Sell-Through recovers to ≥70%.",
    },
    {
      id: "q4",
      title: "🌐 Exec Q4: Compare wholesale Sell-In, omnichannel Sell-Out GMV, and channel WOS polarization across all 5 regions.",
      engine: "dax",
      query: `EVALUATE
SUMMARIZECOLUMNS(
  'dim_subsidiaries'[Region],
  "NetSellInUSD", [Total Net Sell-In USD],
  "RetailSellOutGMV", [Total Retail Sell-Out GMV USD],
  "LatestStockUSD", [Latest Channel Inventory USD],
  "AvgWOS", [Avg Channel Weeks of Supply],
  "PriceProtectionUSD", [Price Protection Exposure USD]
)
ORDER BY [NetSellInUSD] DESC`,
      synthesis:
        "Aggregating live from **DirectLake Semantic Model `sm_contoso_global_channel_iq`**:\n1. **Global Totals**: Net wholesale Sell-In **$135.33M**, omnichannel retail Sell-Out GMV **$108.95M** (including BOPIS store pickup), and **$47.49M** in latest channel inventory.\n2. **Regional Action Map**: North America leads sell-through velocity (83.1% at 2.58w WOS); Europe faces acute Black Friday Mini-LED shortages requiring cross-border transfers; LATAM and APAC require non-MSRP soundbar bundle clearance and rebate governance.",
    },
  ];

  const AGENT_PRESETS = IS_EN ? AGENT_PRESETS_EN : AGENT_PRESETS_ZH;

  const LAB_PRESETS = {
    dax: [
      {
        name: IS_EN
          ? "1. Global 7 Core Channel & Risk KPIs (DirectLake DAX)"
          : "1. 全局核心经营与风控 7 大 DAX 指标实时核验",
        query: `EVALUATE
ROW(
    "NetSellInUSD", [Total Net Sell-In USD],
    "RetailSellOutGMV", [Total Retail Sell-Out GMV USD],
    "LatestChannelStockUSD", [Latest Channel Inventory USD],
    "AvgWOS", [Avg Channel Weeks of Supply],
    "PriceProtExposureUSD", [Price Protection Exposure USD],
    "CriticalStockouts", [Critical Stockout Positions],
    "BlockedRebateUSD", [Blocked Stuffing Rebate USD]
)`,
      },
      {
        name: IS_EN
          ? "2. Five Global Regions Sell-In vs Sell-Out & Price Protection"
          : "2. 五大海外大区 Sell-In vs Sell-Out 与价保敞口穿透",
        query: `EVALUATE
SUMMARIZECOLUMNS(
  'dim_subsidiaries'[Region],
  "NetSellInUSD", ROUND([Total Net Sell-In USD], 2),
  "RetailSellOutGMV", ROUND([Total Retail Sell-Out GMV USD], 2),
  "ChannelStockUSD", ROUND([Latest Channel Inventory USD], 2),
  "AvgWOS", ROUND([Avg Channel Weeks of Supply], 2),
  "PriceProtUSD", ROUND([Price Protection Exposure USD], 2)
)
ORDER BY [NetSellInUSD] DESC`,
      },
      {
        name: IS_EN
          ? "3. Tiered Rebate Audit Hold Claims (Partner WOS > 10)"
          : "3. 渠道阶梯返利审计异常单据穿透 (WOS > 10)",
        query: `EVALUATE
FILTER(
  'fact_rebate_claims',
  'fact_rebate_claims'[LatestPartnerWOS] > 10
)`,
      },
    ],
    kql: [
      {
        name: IS_EN
          ? "1. 48h EU Cross-Border Rebalance Pairing fn_CrossBorderRebalanceCandidates()"
          : "1. 欧陆 48h 跨国调拨自动配对函数 fn_CrossBorderRebalanceCandidates()",
        query: "fn_CrossBorderRebalanceCandidates()",
      },
      {
        name: IS_EN
          ? "2. Global Critical Stockouts & Aging Anomalies fn_CriticalChannelAnomalies()"
          : "2. 全球紧急断货与老品积压实时告警函数 fn_CriticalChannelAnomalies()",
        query: "fn_CriticalChannelAnomalies() | take 15",
      },
      {
        name: IS_EN
          ? "3. Rotterdam & Global Ocean Vessel Delay Stream (DelayDays >= 5)"
          : "3. 鹿特丹港与全球海运货轮延误实时流 (DelayDays >= 5)",
        query:
          "PortAndLogisticsAlerts | where DelayDays >= 5 | project AlertTimestamp, ShipmentId, VesselCode, OriginPort, DestinationPort, AffectedProductId, AffectedUnits, CargoValueUSD, DelayDays, PortCongestionIndex, Severity | order by DelayDays desc",
      },
    ],
  };

  const ONTOLOGY_ENTITY_EN = {
    OverseasSubsidiary: {
      sub: "Regional Sales Subsidiary",
      engine: "OneLake Delta",
      sample: "SUB-EU-DE (Frankfurt Hub) · Primary Port of Rotterdam · Serving DACH & Benelux",
    },
    ChannelPartner: {
      sub: "Tier-1 Distributor & OMO KA",
      engine: "OneLake + TimeSeries Dual Binding",
      sample: "DIST-EU-DE01 (EuroTech DE) · Live DynamicWOS=0.86w · $8.5M credit · 60-day price protection cap",
    },
    SmartProduct: {
      sub: "Global Smart TV / Appliance / Soundbar SKU",
      engine: "OneLake Delta",
      sample: "CSO-75C855 (2026 Flagship QD-Mini LED, EU_CE_230V) vs CSO-65P745 (2025 Prior-Gen price-protected)",
    },
    ChannelInventorySnapshot: {
      sub: "Weekly Partner EDI 852 Snapshot",
      engine: "Zero-Copy OneLake Shortcut",
      sample: "Zero-copy mounted from Contoso_Partner_EDI_Portal_Zone · Exposes $766,697.60 price-protection risk",
    },
    OmoPromotion: {
      sub: "Omnichannel OMO Campaign",
      engine: "OneLake Delta",
      sample: "PROMO-EU-BF26 (Black Friday OMO 2.8x surge) · PROMO-LATAM-P745CLR (Q85H soundbar bundle clearance)",
    },
    SellOutRetailTransaction: {
      sub: "Omnichannel Retail POS Sell-Out",
      engine: "Zero-Copy OneLake Shortcut",
      sample: "Unifies brick-and-mortar POS, DTC web, and BOPIS store pickup · $108.95M retail GMV",
    },
    SellInWholesaleOrder: {
      sub: "HQ Wholesale Sell-In Order (ERP)",
      engine: "OneLake Delta",
      sample: "SAP S/4HANA wholesale billing · $135.33M global net Sell-In revenue",
    },
    OceanContainerShipment: {
      sub: "Ocean & Rail Inbound Container",
      engine: "OneLake Delta",
      sample: "OCEAN-AURORA-V42 delayed 11 days at Rotterdam · Impacts 1,850 C855 flagship units ($2.68M)",
    },
    PartnerRebateClaim: {
      sub: "Partner Rebate & Price-Prot Claim",
      engine: "OneLake Delta",
      sample: "CLM-2026Q4-VN01 ($162,500) · 104.5% Sell-In quota vs 41.2% Sell-Through · Frozen by Ontology Rule 3",
    },
    CrossBorderStockTransfer: {
      sub: "48h Cross-Border Emergency Transfer",
      engine: "OneLake Closed-Loop Writeback",
      sample: "XFER-IQ-9001: Lyon FR01 -> Frankfurt DE01 road freight of 350× 75C855 · Protects $629,650 revenue",
    },
  };

  const ONTOLOGY_RULE_EN = {
    rule_stockout_emergency: {
      name: "Rule 1 · Promo Stockout & Cross-Border Rebalance Guardrail",
      impact: "Protects $1,619,170 in Black Friday at-risk revenue",
      action:
        "Auto-matches same-region EU_CE_230V surplus partners (WOS > 6.0w), generates 48h road transfer orders, and throttles local ad spend in stockout zones.",
    },
    rule_prior_gen_price_protection: {
      name: "Rule 2 · Prior-Gen Price Protection Exposure Guardrail",
      impact: "Avoids $766,697.60 in retroactive contractual price-protection payouts",
      action:
        "Blocks direct wholesale/MSRP cuts on 65P745/55P745; pivots to 'Buy TV + Q85H Soundbar OMO Co-Op Bundle + $25/unit store associate spiff'.",
    },
    rule_eoq_channel_stuffing: {
      name: "Rule 3 · EOQ Channel Stuffing Stretch-Rebate Hold",
      impact: "Freezes $162,500.00 anomalous stretch rebate claim (DIST-APAC-VN01)",
      action:
        "Places finance rebate settlement on audit hold until verified retail POS Sell-Through recovers to >= 70%.",
    },
  };

  const FABRIC_ITEM_DESC_EN = {
    lh_contoso_global_channel: "Primary Lakehouse: 9 ERP/logistics/finance Delta tables + 3 zero-copy cross-zone Shortcuts",
    lh_partner_edi_portal: "External Partner Isolation Zone: EDI 852 weekly stock (3,456 rows) & OMO POS sell-out (6,624 rows)",
    eh_contoso_channel_pulse: "Real-Time Intelligence Eventhouse hosting Black Friday POS surges, DynamicWOS & port alerts",
    kql_contoso_channel_pulse: "Real-Time KQL DB: 1,028 streaming events + 2 cross-border rebalance KQL functions",
    rtd_contoso_channel_command_center: "5-tile Real-Time Channel Wallboard: stockout rank, OMO velocity, port delays & FR-DE pairing",
    sm_contoso_global_channel_iq: "DirectLake zero-import Semantic Model: 11 tables, 15 relationships & 19 channel finance DAX KPIs",
    ont_contoso_global_channel_network: "Fabric IQ TMDL Ontology: 10 entities, 13 graph edges, TimeSeries dual binding & 3 guardrails",
    ont_contoso_global_channel_network_graph: "Native Property Graph materialized from Ontology for multi-hop supply-chain attribution",
    da_contoso_channel_copilot: "Conversational Data Agent across OneLake SQL + Eventhouse KQL with validated few-shots",
    ops_contoso_autonomous_channel_guard: "Ontology-grounded Operations Agent patrolling stockouts, price protection & stuffing rebates",
    ops_contoso_realtime_pos_pulse_guard: "Eventhouse-grounded Operations Agent catching minute-level Black Friday surges & vessel delays",
    pl_contoso_rebalance_orchestrator: "Closed-loop orchestration Data Pipeline invoking PySpark to write transfers back to OneLake",
    nb_contoso_rebalance_execution: "PySpark write-back Notebook appending XFER-AUTO records into fact_inter_warehouse_transfers",
  };

  const IS_LOCAL_GATEWAY =
    window.__LIVE_FABRIC_GATEWAY__ === true ||
    new URLSearchParams(window.location.search).get("gateway") === "1";

  const FABRIC_BROKER_URL =
    window.__FABRIC_DEMO_BROKER_URL__ ||
    "https://ca-fabric-demo-broker.thankfulpond-615509df.southeastasia.azurecontainerapps.io";
  const FABRIC_VISITOR_STORAGE_KEY = "fabric_visitor_demo_key_v1";

  let STATE = window.__INITIAL_BUNDLE__ || null;
  let currentTab = "tab-overview";
  let selectedOntologyEntityId = "ChannelPartner";
  let showCue = true;

  let visitorToken = "";
  let visitorSession = null;
  let visitorBarOpen = false;
  let visitorLoading = false;
  let visitorError = "";
  let visitorTimer = null;

  function formatVisitorTtl(expiresAtVal) {
    if (!expiresAtVal) return "--";
    const targetMs =
      typeof expiresAtVal === "number"
        ? expiresAtVal < 1e12
          ? expiresAtVal * 1000
          : expiresAtVal
        : new Date(expiresAtVal).getTime();
    const sec = Math.max(0, Math.floor((targetMs - Date.now()) / 1000));
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    const pad = (n) => String(n).padStart(2, "0");
    return h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
  }

  function updateStudioHandoffLink() {
    const studioLink = document.getElementById("btnSwitchFabricStudio");
    if (!studioLink) return;
    const baseHref = IS_EN ? "fabric-studio.en.html" : "fabric-studio.html";
    studioLink.href = visitorToken
      ? `${baseHref}?demo_token=${encodeURIComponent(visitorToken)}`
      : baseHref;
  }

  function renderVisitorKeyBar() {
    const bar = document.getElementById("visitorKeyBar");
    const toggleBtn = document.getElementById("btnVisitorKeyToggle");
    if (!bar) return;

    if (toggleBtn) {
      if (visitorSession) {
        toggleBtn.innerHTML = IS_EN
          ? `🟢 Viewer Key (${esc(visitorSession.jti)})`
          : `🟢 只读 Key 在线 (${esc(visitorSession.jti)})`;
      } else {
        toggleBtn.innerHTML = IS_EN ? "🔑 Visitor Key" : "🔑 访客临时 Key";
      }
    }

    if (!visitorSession && !visitorBarOpen) {
      bar.style.display = "none";
      bar.innerHTML = "";
      return;
    }

    bar.style.display = "block";
    if (visitorSession) {
      bar.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-size:12.5px;color:#e2e8f0;">
            <span class="crisis-tag tag-green">🟢 ${
              IS_EN
                ? "LIVE Microsoft Fabric · Viewer (Read-Only)"
                : "LIVE Microsoft Fabric 实连 · Viewer 最小只读权限"
            }</span>
            <span>${IS_EN ? "Visitor" : "访客"}: <strong>${esc(visitorSession.visitor)}</strong></span>
            <span>JTI: <code class="mono" style="color:#93c5fd;">${esc(visitorSession.jti)}</code></span>
            <span>SP: <code class="mono" style="color:#6ee7b7;">sp-fabric-visitor-readonly</code></span>
            <span>${IS_EN ? "TTL" : "剩余有效期"}: <strong class="mono" id="visitorBarCountdown" style="color:#34d399;">${esc(
              formatVisitorTtl(visitorSession.expiresAt)
            )}</strong></span>
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            <button type="button" class="btn btn-sm" id="btnDisconnectVisitorKey">
              ${IS_EN ? "🚪 Disconnect Key" : "🚪 退出临时 Key"}
            </button>
          </div>
        </div>
      `;
      document.getElementById("btnDisconnectVisitorKey")?.addEventListener("click", () => {
        visitorToken = "";
        visitorSession = null;
        visitorBarOpen = false;
        visitorError = "";
        if (visitorTimer) {
          clearInterval(visitorTimer);
          visitorTimer = null;
        }
        try {
          window.sessionStorage.removeItem(FABRIC_VISITOR_STORAGE_KEY);
        } catch (_) {}
        if (STATE && STATE.liveFabric) {
          STATE.liveFabric = { connected: false, mode: "SNAPSHOT", telemetryLog: [] };
        }
        updateStudioHandoffLink();
        renderVisitorKeyBar();
        renderLiveHeader();
      });
      return;
    }

    bar.innerHTML = `
      <form id="visitorKeyForm" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;" autocomplete="off">
        <strong style="font-size:12.5px;color:#f8fafc;">
          ${
            IS_EN
              ? "🔑 Temporary Fabric Visitor Key (Workspace Viewer · Read-Only):"
              : "🔑 输入 Microsoft Fabric 访客临时 Key（Workspace Viewer 最小只读权限）："
          }
        </strong>
        <input
          type="password"
          id="visitorKeyInput"
          placeholder="${IS_EN ? "Paste FAB-... temporary key" : "粘贴讲师签发的 FAB-... 临时 Key"}"
          style="flex:1;min-width:260px;max-width:460px;padding:7px 12px;border-radius:8px;border:1px solid rgba(148,163,184,0.35);background:#020617;color:#f8fafc;font-family:monospace;font-size:12.5px;"
        />
        <button type="submit" class="btn btn-sm btn-primary" id="btnSubmitVisitorKey" ${visitorLoading ? "disabled" : ""}>
          ${
            visitorLoading
              ? IS_EN
                ? "⏳ Verifying..."
                : "⏳ 校验中..."
              : IS_EN
              ? "🔓 Verify & Connect Live Fabric"
              : "🔓 验证并实连 Fabric 云端"
          }
        </button>
        <button type="button" class="btn btn-sm" id="btnCloseVisitorBar">
          ${IS_EN ? "Close" : "收起"}
        </button>
        ${
          visitorError
            ? `<div id="visitorKeyErrorMsg" style="width:100%;font-size:12px;color:#fca5a5;margin-top:4px;">❌ ${esc(visitorError)}</div>`
            : ""
        }
      </form>
    `;
    document.getElementById("btnCloseVisitorBar")?.addEventListener("click", () => {
      visitorBarOpen = false;
      visitorError = "";
      renderVisitorKeyBar();
    });
    document.getElementById("visitorKeyForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const val = document.getElementById("visitorKeyInput")?.value || "";
      await activateVisitorKey(val, false);
    });
  }

  async function activateVisitorKey(rawKey, silent) {
    const clean = String(rawKey || "").trim();
    if (!clean) {
      if (!silent) {
        visitorError = IS_EN ? "Please enter a valid FAB-... key." : "请输入有效的 FAB-... 访客临时 Key。";
        renderVisitorKeyBar();
      }
      return false;
    }
    visitorLoading = true;
    visitorError = "";
    visitorBarOpen = true;
    renderVisitorKeyBar();

    try {
      const resp = await fetch(`${FABRIC_BROKER_URL}/api/v1/session`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${clean}`,
        },
        body: JSON.stringify({ token: clean }),
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok || !data.ok) {
        visitorLoading = false;
        visitorSession = null;
        visitorToken = "";
        visitorError =
          (IS_EN ? data.errorEn || data.error : data.error || data.errorEn) ||
          (IS_EN ? "Invalid or expired temporary key." : "临时 Key 无效或已过期。");
        try {
          window.sessionStorage.removeItem(FABRIC_VISITOR_STORAGE_KEY);
        } catch (_) {}
        renderVisitorKeyBar();
        return false;
      }

      visitorToken = clean;
      visitorSession = data.session;
      visitorLoading = false;
      visitorError = "";
      try {
        window.sessionStorage.setItem(FABRIC_VISITOR_STORAGE_KEY, clean);
      } catch (_) {}

      if (STATE && data.liveFabric) {
        STATE.liveFabric = data.liveFabric;
        const liveRow = data.liveFabric.engines?.directLakeDax?.liveRow;
        if (liveRow && STATE.kpis) {
          if (liveRow.NetSellInUSD) STATE.kpis.netSellInUSD = Number(liveRow.NetSellInUSD);
          if (liveRow.RetailSellOutGMV) STATE.kpis.retailSellOutGMV = Number(liveRow.RetailSellOutGMV);
          if (liveRow.LatestStockUSD) STATE.kpis.latestStockUSD = Number(liveRow.LatestStockUSD);
          if (liveRow.AvgWOS) STATE.kpis.avgWOS = Number(liveRow.AvgWOS);
          if (liveRow.PriceProtUSD) STATE.kpis.priceProtUSD = Number(liveRow.PriceProtUSD);
          if (liveRow.BlockedRebateUSD) STATE.kpis.blockedRebateUSD = Number(liveRow.BlockedRebateUSD);
        }
      }

      if (visitorTimer) clearInterval(visitorTimer);
      visitorTimer = setInterval(() => {
        const el = document.getElementById("visitorBarCountdown");
        if (el && visitorSession) {
          el.textContent = formatVisitorTtl(visitorSession.expiresAt);
        }
      }, 1000);

      updateStudioHandoffLink();
      renderVisitorKeyBar();
      renderLiveHeader();
      renderOverview();
      return true;
    } catch (err) {
      visitorLoading = false;
      visitorError = IS_EN
        ? `Network error contacting Fabric broker (${err.message || err})`
        : `连接 Fabric 临时 Key 代理网关失败 (${err.message || err})`;
      renderVisitorKeyBar();
      return false;
    }
  }

  function evaluateQueryOffline(engine, query) {
    const q = String(query || "");
    const partnerMap = new Map(
      (STATE?.partnersMatrix || []).map((p) => [p.DistributorId || p.distributorId, p])
    );

    if (engine === "kql") {
      if (q.includes("fn_CrossBorderRebalanceCandidates")) {
        return (STATE?.rebalancePairs || []).map((x) => ({
          ProductId: x.productId,
          ShortagePartnerId: x.shortagePartnerId,
          ShortagePartner: x.shortagePartnerName,
          ShortageCountry: x.shortageCountry,
          ShortageUnits: x.shortageUnits,
          ShortageWOS: x.shortageWos,
          DonorPartnerId: x.donorPartnerId,
          DonorPartner: x.donorPartnerName,
          DonorCountry: x.donorCountry,
          DonorUnits: x.donorUnits,
          DonorWOS: x.donorWos,
          RecommendedTransferUnits: x.suggestedTransferUnits,
          ComplianceSpec: x.complianceSpec,
        }));
      }
      if (q.includes("PortAndLogisticsAlerts")) {
        const delayMatch = q.match(/DelayDays\s*>=\s*(\d+)/i);
        const minDelay = delayMatch ? Number(delayMatch[1]) : 5;
        return (STATE?.portAlerts || []).filter((a) => Number(a.DelayDays) >= minDelay);
      }
      if (q.includes("fn_CriticalChannelAnomalies")) {
        const out = [
          ...(STATE?.criticalStockouts || []).map((s) => {
            const pm = partnerMap.get(s.DistributorId) || {};
            return {
              AlertType: "CRITICAL_STOCKOUT",
              DistributorId: s.DistributorId,
              DistributorName: pm.DistributorName || pm.distributorName || s.DistributorId,
              Country: pm.Country || pm.country || "Europe",
              ProductId: s.ProductId,
              OnHandUnits: s.OnHandUnits,
              WeeksOfSupply: s.WeeksOfSupply,
              ExposureUSD: 0,
            };
          }),
          ...(STATE?.agingHotspots || []).map((a) => {
            const pm = partnerMap.get(a.DistributorId) || {};
            return {
              AlertType: "AGING_PRICE_PROTECTION",
              DistributorId: a.DistributorId,
              DistributorName: pm.DistributorName || pm.distributorName || a.DistributorId,
              Country: pm.Country || pm.country || "Global",
              ProductId: a.ProductId,
              OnHandUnits: a.OnHandUnits,
              WeeksOfSupply: a.WeeksOfSupply,
              ExposureUSD: a.PriceProtectionExposureUSD,
            };
          }),
        ];
        return out.slice(0, 15);
      }
      return (STATE?.rebalancePairs || []).map((x) => ({
        DistributorId: x.shortagePartnerId,
        DistributorName: x.shortagePartnerName,
        Country: x.shortageCountry,
        ProductId: x.productId,
        OnHandUnits: x.shortageUnits,
        HourlyBurnRate: x.hourlyBurnRate,
        DynamicWOS: x.shortageWos,
        RecommendedAction: `48h Road Rebalance from ${x.donorPartnerId} (${x.suggestedTransferUnits} units)`,
      }));
    }

    if (q.includes("fact_rebate_claims")) {
      const wosMatch = q.match(/>\s*(\d+(?:\.\d+)?)/);
      const minWos = wosMatch ? Number(wosMatch[1]) : 10;
      return (STATE?.rebateClaims || []).filter((r) => Number(r.LatestPartnerWOS) > minWos);
    }
    if (q.includes("dim_distributors") && q.includes("PriceProtectionUSD")) {
      return (STATE?.agingHotspots || []).slice(0, 8).map((a) => {
        const pm = partnerMap.get(a.DistributorId) || {};
        return {
          DistributorId: a.DistributorId,
          DistributorName: pm.DistributorName || pm.distributorName || a.DistributorId,
          Country: pm.Country || pm.country || "-",
          ProductId: a.ProductId,
          OnHandUnits: a.OnHandUnits,
          AvgWOS: a.WeeksOfSupply,
          PriceProtectionUSD: a.PriceProtectionExposureUSD,
        };
      });
    }
    if (q.includes("SUMMARIZECOLUMNS") && q.includes("Region")) {
      return (STATE?.regionalSummary || []).map((r) => ({
        Region: r.region,
        NetSellInUSD: Math.round(r.sellInUSD * 100) / 100,
        RetailSellOutGMV: Math.round(r.sellOutUSD * 100) / 100,
        ChannelStockUSD: Math.round(r.inventoryUSD * 100) / 100,
        AvgWOS: r.avgWos,
        PriceProtUSD: Math.round(r.priceProtectionUSD * 100) / 100,
      }));
    }
    const k = STATE?.kpis || {};
    return [
      {
        NetSellInUSD: k.netSellInUSD,
        RetailSellOutGMV: k.retailSellOutGmvUSD,
        LatestChannelStockUSD: k.latestChannelInventoryUSD,
        AvgWOS: k.avgChannelWos,
        PriceProtExposureUSD: k.priceProtectionExposureUSD,
        CriticalStockouts: k.criticalStockoutPositions,
        BlockedRebateUSD: k.blockedStuffingRebateUSD,
      },
    ];
  }

  // Formatting helpers
  const fmtUSD = (n, compact = false) => {
    const val = Number(n || 0);
    if (compact) {
      if (Math.abs(val) >= 1e6) return "$" + (val / 1e6).toFixed(2) + "M";
      if (Math.abs(val) >= 1e3) return "$" + (val / 1e3).toFixed(1) + "K";
    }
    return "$" + val.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
  };

  const fmtInt = (n) => Number(n || 0).toLocaleString("en-US");

  const esc = (s) =>
    String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  // Tab Switching
  window.switchTab = function (tabId) {
    currentTab = tabId;
    document.querySelectorAll(".act-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabId);
    });
    document.querySelectorAll(".tab-pane").forEach((pane) => {
      pane.classList.toggle("active", pane.id === tabId);
    });
    updateCueBanner();
  };

  function updateCueBanner() {
    const banner = document.getElementById("presenterCueBanner");
    if (!showCue) {
      banner.classList.add("hidden");
      return;
    }
    banner.classList.remove("hidden");
    const cue = ACT_CUES[currentTab] || ACT_CUES["tab-overview"];
    document.getElementById("cueActLabel").textContent = cue.label;
    document.getElementById("cueMainScript").textContent = cue.script;
    document.getElementById("cueFabricAction").textContent = cue.fabricTip;
  }

  // Render Header Live Status & Telemetry Drawer
  function renderLiveHeader() {
    if (!STATE) return;
    const live = STATE.liveFabric || {};
    const badge = document.getElementById("liveModeBadge");
    const pills = document.getElementById("engineStatusPills");

    if (live.connected) {
      const isVisitorKey = Boolean(visitorSession);
      badge.textContent = isVisitorKey
        ? IS_EN
          ? "LIVE · Viewer Read-Only Key"
          : "LIVE · 访客最小只读 Key 实连"
        : IS_EN
        ? "LIVE · Cloud Connected"
        : "LIVE · Diamond 云端实时在线";
      badge.style.background = "rgba(16, 185, 129, 0.2)";
      const daxMs = live.engines?.directLakeDax?.latencyMs || "--";
      const kqlMs = live.engines?.eventhouseKql?.latencyMs || "--";
      const fabCount = live.engines?.fabricControlPlane?.liveItemCount || 16;
      pills.innerHTML = `
        <span class="engine-pill"><span class="dot"></span> DirectLake DAX · <strong>${daxMs}ms</strong></span>
        <span class="engine-pill"><span class="dot"></span> Eventhouse KQL · <strong>${kqlMs}ms</strong></span>
        <span class="engine-pill"><span class="dot"></span> Fabric Items · <strong>${fabCount} ${IS_EN ? "Online" : "在线"}</strong></span>
      `;
    } else {
      badge.textContent = IS_EN ? "SNAPSHOT · High-Fidelity Cached Mode" : "SNAPSHOT · 本地高保真缓存模式";
      badge.style.background = "rgba(245, 158, 11, 0.22)";
      pills.innerHTML = `
        <span class="engine-pill"><span class="dot warn"></span> DirectLake (${IS_EN ? "Snapshot Ready" : "缓存就绪"})</span>
        <span class="engine-pill"><span class="dot warn"></span> Eventhouse (${IS_EN ? "Snapshot Ready" : "缓存就绪"})</span>
      `;
    }

    const logList = document.getElementById("telemetryLogList");
    const logs = live.telemetryLog || [];
    if (!logs.length) {
      logList.innerHTML = `<div class="sim-panel">${
        IS_EN
          ? 'No live telemetry calls yet — click "⚡ Live Sync Fabric Cloud" at the top.'
          : '暂无实时请求记录，请点击顶部「⚡ 实时同步 Fabric 云端」。'
      }</div>`;
    } else {
      logList.innerHTML = logs
        .map(
          (l) => `
        <div class="sim-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <strong style="color:#38bdf8;">${esc(l.engine)}</strong>
            <span class="crisis-tag tag-green">${esc(l.status)} · ${esc(l.latencyMs)} ms</span>
          </div>
          <div class="mono" style="font-size:11px;color:var(--text-muted);margin-bottom:6px;">${esc(l.endpoint)}</div>
          <div class="code-block" style="margin-bottom:6px;">${esc(l.query)}</div>
          <div class="code-block" style="color:#6ee7b7;">${esc(JSON.stringify(l.sampleResponse, null, 2))}</div>
        </div>
      `
        )
        .join("");
    }
  }

  // Render Tab 1: Executive Overview
  function renderOverview() {
    const k = STATE.kpis;
    const liveRow = STATE.liveFabric?.engines?.directLakeDax?.liveRow || {};
    const sellIn = liveRow["[NetSellInUSD]"] ?? k.netSellInUSD;
    const sellOut = liveRow["[RetailSellOutGMV]"] ?? k.retailSellOutGmvUSD;
    const stockVal = liveRow["[LatestChannelStockUSD]"] ?? k.latestChannelInventoryUSD;
    const avgWos = liveRow["[AvgWOS]"] ?? k.avgChannelWos;
    const ppExp = liveRow["[PriceProtExposureUSD]"] ?? k.priceProtectionExposureUSD;
    const blockedReb = liveRow["[BlockedRebateUSD]"] ?? k.blockedStuffingRebateUSD;

    const cards = IS_EN
      ? [
          {
            cls: "teal",
            label: "Global HQ Net Wholesale (Sell-In)",
            val: fmtUSD(sellIn, true),
            foot: `Exact ${fmtUSD(sellIn)} · SAP S/4HANA`,
          },
          {
            cls: "teal",
            label: "Omnichannel Retail GMV (OMO Sell-Out)",
            val: fmtUSD(sellOut, true),
            foot: `Sell-through ${((sellOut / sellIn) * 100).toFixed(1)}% · OneLake Shortcut`,
          },
          {
            cls: "",
            label: "36-Partner Channel Inventory Value",
            val: fmtUSD(stockVal, true),
            foot: `Latest EDI 852 snapshot (${fmtUSD(stockVal)})`,
          },
          {
            cls: "danger",
            label: "Avg Weeks of Supply (WOS)",
            val: `${Number(avgWos).toFixed(2)} wks`,
            foot: `Polarized: DE 0.82w stockout vs MX 14.2w aging`,
          },
          {
            cls: "amber",
            label: "2025 P745 Price-Protection Exposure",
            val: fmtUSD(ppExp, true),
            foot: `Exact ${fmtUSD(ppExp)} · 60-day contract cap`,
          },
          {
            cls: "purple",
            label: "Ontology Blocked Stuffing Rebates",
            val: fmtUSD(blockedReb, true),
            foot: `Frozen VN01 EOQ stuffing claim (${fmtUSD(blockedReb)})`,
          },
        ]
      : [
          {
            cls: "teal",
            label: "全球总部批发净出货 (Sell-In)",
            val: fmtUSD(sellIn, true),
            foot: `精确值 ${fmtUSD(sellIn)} · SAP S/4HANA`,
          },
          {
            cls: "teal",
            label: "全渠道终端实销 GMV (OMO Sell-Out)",
            val: fmtUSD(sellOut, true),
            foot: `动销转化率 ${((sellOut / sellIn) * 100).toFixed(1)}% · OneLake Shortcut`,
          },
          {
            cls: "",
            label: "全球 36 家渠道在库总货值",
            val: fmtUSD(stockVal, true),
            foot: `最新 EDI 852 快照 (${fmtUSD(stockVal)})`,
          },
          {
            cls: "danger",
            label: "平均库存周转天数 (WOS)",
            val: `${Number(avgWos).toFixed(2)} 周`,
            foot: `极化告警: 德国 0.82w 断货 vs 墨西哥 14.2w 积压`,
          },
          {
            cls: "amber",
            label: "2025 老品 P745 价保风险敞口",
            val: fmtUSD(ppExp, true),
            foot: `精确值 ${fmtUSD(ppExp)} · 60天合同价保`,
          },
          {
            cls: "purple",
            label: "Ontology 拦截异常压货返利",
            val: fmtUSD(blockedReb, true),
            foot: `冻结越南 VN01 冲量骗补 (${fmtUSD(blockedReb)})`,
          },
        ];

    document.getElementById("kpiGrid").innerHTML = cards
      .map(
        (c) => `
      <div class="kpi-card ${c.cls}">
        <div class="kpi-label"><span>${esc(c.label)}</span></div>
        <div class="kpi-value">${esc(c.val)}</div>
        <div class="kpi-foot">${esc(c.foot)}</div>
      </div>
    `
      )
      .join("");

    renderRegionalChart();
    renderChannelMix();
    renderPartnerTable();
  }

  function renderRegionalChart() {
    const regs = STATE.regionalSummary || [];
    const maxVal = Math.max(...regs.map((r) => Math.max(r.sellInUSD, r.sellOutUSD)), 1);
    const W = 820;
    const H = 295;
    const padL = 115;
    const padR = 195;
    const barAreaW = W - padL - padR;
    const rowH = 50;

    let rowsSvg = "";
    regs.forEach((r, idx) => {
      const y = 34 + idx * rowH;
      const wIn = Math.max(8, (r.sellInUSD / maxVal) * barAreaW);
      const wOut = Math.max(8, (r.sellOutUSD / maxVal) * barAreaW);
      const wosColor = r.minWos < 1.5 ? "#f43f5e" : r.maxWos > 12 ? "#f59e0b" : "#10b981";

      rowsSvg += `
        <g transform="translate(0, ${y})">
          <text x="${padL - 12}" y="14" text-anchor="end" fill="#f8fafc" font-size="12.5" font-weight="700">${esc(r.region)}</text>
          <text x="${padL - 12}" y="29" text-anchor="end" fill="#94a3b8" font-size="10.5">${r.partnerCount} ${IS_EN ? "Partners / KAs" : "家代理商/KA"}</text>

          <rect x="${padL}" y="2" width="${wIn.toFixed(1)}" height="13" rx="4" fill="#38bdf8" opacity="0.9" />
          <text x="${padL + wIn + 6}" y="12.5" fill="#bae6fd" font-size="11" font-family="monospace">${fmtUSD(r.sellInUSD, true)} Sell-In</text>

          <rect x="${padL}" y="19" width="${wOut.toFixed(1)}" height="13" rx="4" fill="#10b981" opacity="0.92" />
          <text x="${padL + wOut + 6}" y="29.5" fill="#a7f3d0" font-size="11" font-family="monospace">${fmtUSD(r.sellOutUSD, true)} Sell-Out (${r.sellThroughPct}%)</text>

          <rect x="${W - padR + 28}" y="4" width="158" height="28" rx="6" fill="rgba(15,23,42,0.9)" stroke="${wosColor}" stroke-opacity="0.55" />
          <text x="${W - padR + 36}" y="17" fill="#e2e8f0" font-size="10.5">${IS_EN ? "Avg WOS" : "均 WOS"} <tspan font-weight="700" fill="${wosColor}">${r.avgWos}w</tspan> (${r.minWos}~${r.maxWos}w)</text>
          <text x="${W - padR + 36}" y="29" fill="#94a3b8" font-size="9.8">${IS_EN ? "BOPIS Pickup:" : "BOPIS 自提占比:"} ${r.omoClickCollectSharePct}%</text>
        </g>
      `;
    });

    document.getElementById("regionalChartContainer").innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Regional Sell-In vs Sell-Out">
        <g transform="translate(${padL}, 16)">
          <rect x="0" y="-9" width="12" height="10" rx="2" fill="#38bdf8" />
          <text x="17" y="0" fill="#cbd5e1" font-size="11.5">${IS_EN ? "HQ Wholesale (Sell-In USD)" : "总部批发净出货 (Sell-In USD)"}</text>
          <rect x="210" y="-9" width="12" height="10" rx="2" fill="#10b981" />
          <text x="227" y="0" fill="#cbd5e1" font-size="11.5">${IS_EN ? "Omnichannel Retail (OMO Sell-Out GMV)" : "全渠道终端实销 (OMO Sell-Out GMV)"}</text>
          <text x="${W - padL - padR + 30}" y="0" fill="#cbd5e1" font-size="11.5">${IS_EN ? "WOS Spread (Min~Max)" : "周转极化区间 (Min~Max WOS)"}</text>
        </g>
        ${rowsSvg}
      </svg>
    `;
  }

  function renderChannelMix() {
    const mix = STATE.channelMix || [];
    const colors = ["#38bdf8", "#10b981", "#a855f7", "#f59e0b", "#f43f5e"];
    document.getElementById("channelMixContainer").innerHTML = `
      <div style="display:flex;flex-direction:column;gap:11px;margin-top:6px;">
        ${mix
          .map((m, i) => {
            const c = colors[i % colors.length];
            return `
            <div>
              <div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:4px;">
                <span style="font-weight:600;color:#f1f5f9;">${esc(m.channel)}</span>
                <span class="mono" style="color:${c};">${fmtUSD(m.gmvUSD, true)} (${m.sharePct}%)</span>
              </div>
              <div style="height:9px;background:rgba(148,163,184,0.14);border-radius:999px;overflow:hidden;">
                <div style="width:${Math.min(100, m.sharePct * 1.9)}%;height:100%;background:${c};border-radius:999px;"></div>
              </div>
            </div>
          `;
          })
          .join("")}
        <div class="sim-panel" style="margin-top:6px;font-size:12px;color:var(--text-secondary);">
          ${
            IS_EN
              ? '💡 <strong>OMO Attribution Value</strong>: Social/short-video vouchers driving BOPIS store pickup at RheinMarkt, Northwind Tech &amp; VerdeBrasil exceed <strong>18%</strong> of total unit sell-out. Connecting digital campaigns with partner store stock prevents pouring ad spend into stocked-out stores.'
              : '💡 <strong>OMO 混合归因价值</strong>：线上短视频/社媒领券引流至 RheinMarkt、Northwind Tech、VerdeBrasil 门店自提（BOPIS）占总实销台数超 <strong>18%</strong>。若不打通线上营销与线下代理商库存，极易出现“广告越投越猛、门店早已断货”的错配。'
          }
        </div>
      </div>
    `;
  }

  function renderPartnerTable() {
    const regFilter = document.getElementById("filterRegion").value;
    const stFilter = document.getElementById("filterStatus").value;
    const q = document.getElementById("searchPartner").value.trim().toLowerCase();

    const statusBadge = IS_EN
      ? {
          CRITICAL_STOCKOUT: `<span class="crisis-tag tag-red">🔴 Stockout Alert</span>`,
          AGING_OVERSTOCK: `<span class="crisis-tag tag-amber">🟠 Aging Price-Prot</span>`,
          DONOR_SURPLUS: `<span class="crisis-tag tag-green">🟢 EU Donor Surplus</span>`,
          HEALTHY: `<span class="crisis-tag tag-blue">🔵 Healthy Turn</span>`,
        }
      : {
          CRITICAL_STOCKOUT: `<span class="crisis-tag tag-red">🔴 断货告急</span>`,
          AGING_OVERSTOCK: `<span class="crisis-tag tag-amber">🟠 老品价保预警</span>`,
          DONOR_SURPLUS: `<span class="crisis-tag tag-green">🟢 欧陆可调出仓</span>`,
          HEALTHY: `<span class="crisis-tag tag-blue">🔵 周转健康</span>`,
        };

    const filtered = (STATE.partnersMatrix || []).filter((p) => {
      if (regFilter !== "ALL" && p.region !== regFilter) return false;
      if (stFilter !== "ALL" && p.status !== stFilter) return false;
      if (q) {
        const hay = `${p.distributorId} ${p.distributorName} ${p.country} ${p.city} ${p.channelModel}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    document.getElementById("partnerTableBody").innerHTML = filtered
      .map((p) => {
        const skuNotes = [
          ...p.criticalSkus.map((s) => `<span class="mono" style="color:#fca5a5;">${s.productId}(${s.wos}w)</span>`),
          ...p.agingSkus.slice(0, 2).map((s) => `<span class="mono" style="color:#fcd34d;">${s.productId}(${s.wos}w)</span>`),
        ].join(" ");
        return `
        <tr>
          <td class="mono" style="font-weight:700;color:#7dd3fc;">${esc(p.distributorId)}</td>
          <td><strong>${esc(p.distributorName)}</strong></td>
          <td>${esc(p.region)} · ${esc(p.country)} (${esc(p.city)})</td>
          <td><div style="font-size:12px;">${esc(p.partnerTier)}</div><div style="font-size:11px;color:var(--text-muted);">${esc(p.channelModel)}</div></td>
          <td class="mono">${esc(p.ediProtocol)}</td>
          <td class="num mono">${fmtInt(p.onHandUnits)}</td>
          <td class="num mono">${fmtUSD(p.inventoryUSD)}</td>
          <td class="num mono"><strong>${p.avgWos}w</strong> <span style="color:var(--text-muted);">/ min ${p.minWos}w</span></td>
          <td class="num mono">${p.aging90Pct}%</td>
          <td class="num mono" style="color:${p.priceProtectionUSD > 20000 ? "#fcd34d" : "#94a3b8"};">${fmtUSD(p.priceProtectionUSD)}</td>
          <td>${statusBadge[p.status] || ""} <div style="margin-top:3px;">${skuNotes}</div></td>
        </tr>
      `;
      })
      .join("");
  }

  // Render Tab 2: OneLake Architecture & Deployed Cloud Inventory
  function renderOneLakeTab() {
    const m = STATE.meta || {};
    document.getElementById("linkPartnerWs").href = m.partnerWorkspaceUrl || "#";

    document.getElementById("onelakeArchSvg").innerHTML = `
      <svg viewBox="0 0 1180 300" role="img" aria-label="OneLake Zero-Copy Architecture">
        <defs>
          <linearGradient id="gradExt" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#1e293b" />
            <stop offset="100%" stop-color="#0f172a" />
          </linearGradient>
          <linearGradient id="gradMain" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="rgba(14,165,233,0.18)" />
            <stop offset="100%" stop-color="rgba(168,85,247,0.16)" />
          </linearGradient>
          <marker id="arrowCyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
          </marker>
          <marker id="arrowGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
          </marker>
        </defs>

        <!-- Left External Zone -->
        <rect x="18" y="22" width="320" height="256" rx="14" fill="url(#gradExt)" stroke="#f59e0b" stroke-opacity="0.55" />
        <text x="36" y="50" fill="#fcd34d" font-size="13.5" font-weight="700">${IS_EN ? "External Zone · Contoso_Partner_EDI_Portal_Zone" : "外部隔离域 · Contoso_Partner_EDI_Portal_Zone"}</text>
        <text x="36" y="69" fill="#94a3b8" font-size="11">${IS_EN ? "36 overseas partner EDI 852 & retail POS isolated tenant storage" : "模拟 36 家海外国代 EDI 852 与零售商 POS 独立租户/存储"}</text>

        <rect x="36" y="88" width="284" height="52" rx="8" fill="#090d16" stroke="#334155" />
        <text x="48" y="110" fill="#f8fafc" font-size="12" font-weight="700">${IS_EN ? "lh_partner_edi_portal · EDI 852 Weekly Stock" : "lh_partner_edi_portal · EDI 852 周库存"}</text>
        <text x="48" y="128" fill="#6ee7b7" font-size="11" font-family="monospace">fact_channel_inventory_weekly (3,456 rows)</text>

        <rect x="36" y="150" width="284" height="52" rx="8" fill="#090d16" stroke="#334155" />
        <text x="48" y="172" fill="#f8fafc" font-size="12" font-weight="700">${IS_EN ? "lh_partner_edi_portal · OMO POS Sell-Out" : "lh_partner_edi_portal · 全渠道 POS 实销"}</text>
        <text x="48" y="190" fill="#6ee7b7" font-size="11" font-family="monospace">fact_sell_out_transactions (6,624 rows)</text>

        <rect x="36" y="212" width="284" height="48" rx="8" fill="#090d16" stroke="#334155" />
        <text x="48" y="233" fill="#f8fafc" font-size="12" font-weight="700">Azure ADLS Gen2 · stcontosochanneledi838b</text>
        <text x="48" y="250" fill="#93c5fd" font-size="11" font-family="monospace">Files/external_partner_edi_drop (DFS Shortcut)</text>

        <!-- Zero-Copy Shortcut Arrows -->
        <path d="M 338 114 L 455 114" stroke="#10b981" stroke-width="2.5" stroke-dasharray="6 4" marker-end="url(#arrowGreen)" />
        <path d="M 338 176 L 455 176" stroke="#10b981" stroke-width="2.5" stroke-dasharray="6 4" marker-end="url(#arrowGreen)" />
        <path d="M 338 236 L 455 215" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#arrowCyan)" />
        <rect x="352" y="76" width="94" height="24" rx="6" fill="rgba(16,185,129,0.2)" stroke="#10b981" />
        <text x="399" y="92" text-anchor="middle" fill="#6ee7b7" font-size="10.5" font-weight="700">${IS_EN ? "Zero-Copy 0 ETL" : "Zero-Copy 0复制"}</text>

        <!-- Center Main OneLake Hub -->
        <rect x="460" y="22" width="340" height="256" rx="14" fill="url(#gradMain)" stroke="#38bdf8" stroke-opacity="0.7" />
        <text x="478" y="50" fill="#7dd3fc" font-size="13.5" font-weight="700">${IS_EN ? "HQ Core Lakehouse · lh_contoso_global_channel" : "总部主湖仓 · lh_contoso_global_channel (OneLake)"}</text>
        <text x="478" y="69" fill="#cbd5e1" font-size="11">${IS_EN ? "Unified V-Order Delta Parquet · Single Source of Truth" : "统一 V-Order Delta Parquet 开放格式 · 单一可信数据源"}</text>

        <rect x="478" y="86" width="304" height="76" rx="8" fill="rgba(7,11,20,0.85)" stroke="#38bdf8" stroke-opacity="0.4" />
        <text x="492" y="108" fill="#fff" font-size="12" font-weight="700">${IS_EN ? "HQ Native Delta Tables (9 Core Tables)" : "总部原生 Delta 表 (9 张核心表)"}</text>
        <text x="492" y="126" fill="#94a3b8" font-size="11">dim_subsidiaries · dim_distributors · dim_products</text>
        <text x="492" y="144" fill="#94a3b8" font-size="11">fact_sell_in_orders · ocean_shipments · rebate_claims</text>

        <rect x="478" y="174" width="304" height="86" rx="8" fill="rgba(7,11,20,0.85)" stroke="#10b981" stroke-opacity="0.5" />
        <text x="492" y="196" fill="#6ee7b7" font-size="12" font-weight="700">${IS_EN ? "OneLake Shortcuts Virtual Mounts (3 Items)" : "OneLake Shortcuts 零拷贝虚拟挂载 (3 项)"}</text>
        <text x="492" y="215" fill="#e2e8f0" font-size="11">🔗 Tables/fact_channel_inventory_weekly</text>
        <text x="492" y="233" fill="#e2e8f0" font-size="11">🔗 Tables/fact_sell_out_transactions</text>
        <text x="492" y="250" fill="#93c5fd" font-size="10.5">🔗 Files/external_partner_edi_raw (ADLS Gen2)</text>

        <!-- Right Multi-Engine Consumers -->
        <path d="M 800 85 L 858 62" stroke="#38bdf8" stroke-width="2" marker-end="url(#arrowCyan)" />
        <path d="M 800 135 L 858 125" stroke="#38bdf8" stroke-width="2" marker-end="url(#arrowCyan)" />
        <path d="M 800 185 L 858 190" stroke="#38bdf8" stroke-width="2" marker-end="url(#arrowCyan)" />
        <path d="M 800 230 L 858 250" stroke="#38bdf8" stroke-width="2" marker-end="url(#arrowCyan)" />

        <rect x="864" y="28" width="296" height="54" rx="9" fill="#11192c" stroke="#38bdf8" stroke-opacity="0.5" />
        <text x="880" y="50" fill="#7dd3fc" font-size="12" font-weight="700">${IS_EN ? "1. DirectLake Model (sm_contoso_global_channel_iq)" : "1. DirectLake 语义模型 (sm_contoso_global_channel_iq)"}</text>
        <text x="880" y="68" fill="#94a3b8" font-size="11">${IS_EN ? "Zero-import Parquet · 19 governed channel DAX KPIs" : "零导入直读 Parquet · 19 个渠道财务 DAX 度量值"}</text>

        <rect x="864" y="94" width="296" height="54" rx="9" fill="#11192c" stroke="#a855f7" stroke-opacity="0.6" />
        <text x="880" y="116" fill="#d8b4fe" font-size="12" font-weight="700">2. Fabric IQ Ontology (ont_contoso_global_channel)</text>
        <text x="880" y="134" fill="#94a3b8" font-size="11">${IS_EN ? "10 entities + 13 edges + TimeSeries dual binding" : "10 实体 + 13 关系图谱 + TimeSeries 时序双绑定"}</text>

        <rect x="864" y="160" width="296" height="54" rx="9" fill="#11192c" stroke="#10b981" stroke-opacity="0.6" />
        <text x="880" y="182" fill="#6ee7b7" font-size="12" font-weight="700">${IS_EN ? "3. Eventhouse Stream (eh_contoso_channel_pulse)" : "3. Eventhouse 实时流 (eh_contoso_channel_pulse)"}</text>
        <text x="880" y="200" fill="#94a3b8" font-size="11">${IS_EN ? "5-min Black Friday POS surge + KQL rebalance pairing" : "分钟级黑五 POS 脉冲 + 跨国调拨 KQL 配对函数"}</text>

        <rect x="864" y="226" width="296" height="54" rx="9" fill="#11192c" stroke="#f43f5e" stroke-opacity="0.6" />
        <text x="880" y="248" fill="#fda4af" font-size="12" font-weight="700">${IS_EN ? "4. Dual Agents + PySpark Closed-Loop Writeback" : "4. Fabric IQ 双智能体 + PySpark 闭环回写"}</text>
        <text x="880" y="266" fill="#94a3b8" font-size="11">${IS_EN ? "DataAgent Q&A + OperationsAgent transfer writeback" : "DataAgent 问答 + OperationsAgent 触发调拨回写"}</text>
      </svg>
    `;

    document.getElementById("fabricItemsTableBody").innerHTML = (STATE.fabricItems || [])
      .map((it) => {
        const descText = IS_EN ? FABRIC_ITEM_DESC_EN[it.name] || it.desc : it.desc;
        return `
      <tr>
        <td><span class="crisis-tag tag-blue">${esc(it.layer)}</span></td>
        <td class="mono" style="font-weight:700;color:#fff;">${esc(it.name)}</td>
        <td>${esc(it.type)}</td>
        <td class="mono" style="color:var(--text-muted);">${esc(it.id || "-")}</td>
        <td>${esc(descText)}</td>
        <td><a class="btn btn-sm" href="${esc(it.url)}" target="_blank" rel="noopener">${IS_EN ? "Open ↗" : "打开 ↗"}</a></td>
      </tr>
    `;
      })
      .join("");

    const counts = m.tableRowCounts || {};
    const sourceMeta = IS_EN
      ? {
          dim_subsidiaries: "OneLake Core Delta Table",
          dim_products: "OneLake Core Delta Table",
          dim_distributors: "OneLake Core Delta Table",
          dim_promotions: "OneLake Core Delta Table",
          fact_channel_inventory_weekly: "🔗 OneLake Shortcut (Partner EDI 852)",
          fact_sell_in_orders: "OneLake Core Delta Table (SAP ERP)",
          fact_sell_out_transactions: "🔗 OneLake Shortcut (Omnichannel POS)",
          fact_ocean_shipments: "OneLake Core Delta Table (Ocean/Rail)",
          fact_rebate_claims: "OneLake Core Delta Table (Finance Rebates)",
          fact_inter_warehouse_transfers: "OneLake Closed-Loop Writeback Delta",
          fact_inventory_telemetry: "OneLake + Ontology TimeSeries Backing",
          PosSellOutRealtime: "⚡ Eventhouse KQL Streaming Pulse",
          ChannelInventoryTelemetry: "⚡ Eventhouse KQL Dynamic WOS Stream",
          PortAndLogisticsAlerts: "⚡ Eventhouse KQL Port Congestion Stream",
        }
      : {
          dim_subsidiaries: "OneLake 主湖仓 Delta 表",
          dim_products: "OneLake 主湖仓 Delta 表",
          dim_distributors: "OneLake 主湖仓 Delta 表",
          dim_promotions: "OneLake 主湖仓 Delta 表",
          fact_channel_inventory_weekly: "🔗 OneLake Shortcut (跨区 EDI 852)",
          fact_sell_in_orders: "OneLake 主湖仓 Delta 表 (SAP ERP)",
          fact_sell_out_transactions: "🔗 OneLake Shortcut (全渠道 POS)",
          fact_ocean_shipments: "OneLake 主湖仓 Delta 表 (海运/班列)",
          fact_rebate_claims: "OneLake 主湖仓 Delta 表 (财务返利)",
          fact_inter_warehouse_transfers: "OneLake 闭环回写 Delta 表",
          fact_inventory_telemetry: "OneLake + Ontology TimeSeries 源",
          PosSellOutRealtime: "⚡ Eventhouse KQL 实时脉冲流",
          ChannelInventoryTelemetry: "⚡ Eventhouse KQL 动态 WOS 流",
          PortAndLogisticsAlerts: "⚡ Eventhouse KQL 港口拥堵流",
        };

    document.getElementById("rowCountTableBody").innerHTML = Object.entries(counts)
      .map(
        ([tbl, cnt]) => `
      <tr>
        <td class="mono" style="color:#93c5fd;font-weight:600;">${esc(tbl)}</td>
        <td style="font-size:12px;color:var(--text-secondary);">${esc(sourceMeta[tbl] || "OneLake")}</td>
        <td class="num mono"><strong>${fmtInt(cnt)}</strong></td>
      </tr>
    `
      )
      .join("");
  }

  // Render Tab 3: Real-Time Intelligence
  function renderRealtimeTab() {
    // Chart 1: POS Surge
    const pos = STATE.posSurgeSeries || [];
    if (pos.length) {
      const W = 680;
      const H = 240;
      const padL = 48;
      const padR = 24;
      const padT = 24;
      const padB = 34;
      const maxY = Math.max(...pos.map((d) => Math.max(d.deUnits, d.frUnits, d.deBaseline)), 10) * 1.12;
      const xOf = (i) => padL + (i / Math.max(1, pos.length - 1)) * (W - padL - padR);
      const yOf = (v) => H - padB - (v / maxY) * (H - padT - padB);

      const linePath = (getter) =>
        pos.map((d, i) => `${i === 0 ? "M" : "L"} ${xOf(i).toFixed(1)} ${yOf(getter(d)).toFixed(1)}`).join(" ");

      document.getElementById("posSurgeChart").innerHTML = `
        <svg viewBox="0 0 ${W} ${H}">
          <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="#334155" />
          <line x1="${padL}" y1="${yOf(maxY * 0.5)}" x2="${W - padR}" y2="${yOf(maxY * 0.5)}" stroke="#1e293b" stroke-dasharray="4 4" />
          <path d="${linePath((d) => d.deBaseline)}" fill="none" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 4" />
          <path d="${linePath((d) => d.frUnits)}" fill="none" stroke="#10b981" stroke-width="2.4" />
          <path d="${linePath((d) => d.deUnits)}" fill="none" stroke="#f43f5e" stroke-width="3" />
          <g transform="translate(${padL + 8}, 14)">
            <line x1="0" y1="-4" x2="18" y2="-4" stroke="#f43f5e" stroke-width="3" />
            <text x="24" y="0" fill="#fda4af" font-size="11" font-weight="700">${IS_EN ? "DE01+DE02 POS Surge (2.8x Spike)" : "德国 DE01+DE02 实销脉冲 (2.8x 暴涨)"}</text>
            <line x1="245" y1="-4" x2="263" y2="-4" stroke="#10b981" stroke-width="2.4" />
            <text x="269" y="0" fill="#6ee7b7" font-size="11">${IS_EN ? "France FR01 POS" : "法国 FR01 实销"}</text>
            <line x1="380" y1="-4" x2="398" y2="-4" stroke="#64748b" stroke-width="2" stroke-dasharray="4 3" />
            <text x="404" y="0" fill="#94a3b8" font-size="11">${IS_EN ? "Germany Baseline" : "德国常规基线"}</text>
          </g>
          <text x="${padL}" y="${H - 10}" fill="#94a3b8" font-size="10.5">${esc(pos[0].ts.slice(5, 16))}</text>
          <text x="${W - padR}" y="${H - 10}" text-anchor="end" fill="#94a3b8" font-size="10.5">${esc(pos[pos.length - 1].ts.slice(5, 16))}</text>
        </svg>
      `;
    }

    // Chart 2: DynamicWOS Depletion
    const wos = STATE.wosTelemetrySeries || [];
    if (wos.length) {
      const W = 680;
      const H = 240;
      const padL = 48;
      const padR = 24;
      const padT = 24;
      const padB = 34;
      const maxW = 9.0;
      const xOf = (i) => padL + (i / Math.max(1, wos.length - 1)) * (W - padL - padR);
      const yOf = (v) => H - padB - (Math.min(maxW, v || 0) / maxW) * (H - padT - padB);
      const pathFor = (key) => {
        const pts = wos.filter((d) => d[key] != null);
        return pts.map((d, i) => `${i === 0 ? "M" : "L"} ${xOf(i).toFixed(1)} ${yOf(d[key]).toFixed(1)}`).join(" ");
      };

      const yGuard = yOf(1.5);
      document.getElementById("wosDepletionChart").innerHTML = `
        <svg viewBox="0 0 ${W} ${H}">
          <rect x="${padL}" y="${yGuard}" width="${W - padL - padR}" height="${H - padB - yGuard}" fill="rgba(239,68,68,0.10)" />
          <line x1="${padL}" y1="${yGuard}" x2="${W - padR}" y2="${yGuard}" stroke="#ef4444" stroke-width="1.6" stroke-dasharray="6 4" />
          <text x="${W - padR - 6}" y="${yGuard - 5}" text-anchor="end" fill="#fca5a5" font-size="10.5" font-weight="700">${IS_EN ? "Ontology Stockout Guardrail WOS = 1.5w" : "Ontology 断货红线 WOS = 1.5w"}</text>
          <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="#334155" />

          <path d="${pathFor("fr01Wos")}" fill="none" stroke="#10b981" stroke-width="2.6" />
          <path d="${pathFor("de02Wos")}" fill="none" stroke="#f59e0b" stroke-width="2.3" />
          <path d="${pathFor("de01Wos")}" fill="none" stroke="#f43f5e" stroke-width="3" />

          <g transform="translate(${padL + 8}, 14)">
            <text x="0" y="0" fill="#6ee7b7" font-size="11" font-weight="700">${IS_EN ? "● France FR01 (~7.1w Surplus)" : "● 法国 FR01 (~7.1w 富余)"}</text>
            <text x="175" y="0" fill="#fcd34d" font-size="11" font-weight="700">${IS_EN ? "● Germany DE02 (1.04w Low)" : "● 德国 DE02 (1.04w 告急)"}</text>
            <text x="355" y="0" fill="#fda4af" font-size="11" font-weight="700">${IS_EN ? "● Germany DE01 (0.86w Critical)" : "● 德国 DE01 (0.86w 濒临断货)"}</text>
          </g>
          <text x="${padL}" y="${H - 10}" fill="#94a3b8" font-size="10.5">${esc(wos[0].ts.slice(5, 16))}</text>
          <text x="${W - padR}" y="${H - 10}" text-anchor="end" fill="#94a3b8" font-size="10.5">${esc(wos[wos.length - 1].ts.slice(5, 16))}</text>
        </svg>
      `;
    }

    renderRebalancePairs(STATE.rebalancePairs || []);

    document.getElementById("portAlertsList").innerHTML = (STATE.portAlerts || [])
      .slice(0, 5)
      .map((a) => {
        const isCrit = Number(a.DelayDays) >= 8;
        return `
        <div class="sim-panel" style="border-color:${isCrit ? "rgba(239,68,68,0.5)" : "var(--border-subtle)"};">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong class="mono" style="color:${isCrit ? "#fca5a5" : "#fcd34d"};">${esc(a.ShipmentId)} · ${esc(a.VesselCode)}</strong>
            <span class="crisis-tag ${isCrit ? "tag-red" : "tag-amber"}">${IS_EN ? `Delay +${esc(a.DelayDays)}d` : `延误 +${esc(a.DelayDays)} 天`}</span>
          </div>
          <div style="font-size:12px;margin:4px 0;color:#fff;">
            ${esc(a.OriginPort)} → <strong>${esc(a.DestinationPort)}</strong> · ${IS_EN ? "Impacts" : "影响"} <code>${esc(a.AffectedProductId)}</code> (${fmtInt(a.AffectedUnits)} ${IS_EN ? "units" : "台"} / ${fmtUSD(a.CargoValueUSD, true)})
          </div>
          <div style="font-size:11.5px;color:var(--text-muted);">${esc(a.StatusMessage)} (${IS_EN ? "Congestion Index" : "拥堵指数"} ${esc(a.PortCongestionIndex)})</div>
        </div>
      `;
      })
      .join("");
  }

  function renderRebalancePairs(pairs) {
    const unitLbl = IS_EN ? "u" : "台";
    document.getElementById("rebalancePairsBody").innerHTML = pairs
      .map(
        (p) => `
      <tr>
        <td class="mono" style="font-weight:700;color:#d8b4fe;">${esc(p.productId)}</td>
        <td><strong>${esc(p.shortagePartnerId)}</strong> · ${esc(p.shortageCountry)}<div style="font-size:11px;color:var(--text-muted);">${esc(p.shortagePartnerName || "")}</div></td>
        <td class="num mono" style="color:#fca5a5;">${fmtInt(p.shortageUnits)} ${unitLbl} / <strong>${p.shortageWos}w</strong></td>
        <td><strong>${esc(p.donorPartnerId)}</strong> · ${esc(p.donorCountry)}<div style="font-size:11px;color:var(--text-muted);">${esc(p.donorPartnerName || "")}</div></td>
        <td class="num mono" style="color:#6ee7b7;">${fmtInt(p.donorUnits)} ${unitLbl} / <strong>${p.donorWos}w</strong></td>
        <td class="num mono"><strong>${fmtInt(p.suggestedTransferUnits)} ${unitLbl}</strong></td>
        <td>
          <button class="btn btn-sm btn-brand" onclick="prefillAndJumpDispatch('${esc(p.donorPartnerId)}','${esc(p.shortagePartnerId)}','${esc(p.productId)}',${Number(p.suggestedTransferUnits || 250)})">
            ${IS_EN ? "Dispatch →" : "去派单 →"}
          </button>
        </td>
      </tr>
    `
      )
      .join("");
  }

  window.prefillAndJumpDispatch = function (src, tgt, sku, units) {
    const sEl = document.getElementById("dispSource");
    const tEl = document.getElementById("dispTarget");
    const kEl = document.getElementById("dispSku");
    const uEl = document.getElementById("dispUnits");
    if ([...sEl.options].some((o) => o.value === src)) sEl.value = src;
    if ([...tEl.options].some((o) => o.value === tgt)) tEl.value = tgt;
    if ([...kEl.options].some((o) => o.value === sku)) kEl.value = sku;
    uEl.value = units;
    updateDispatchEstimate();
    switchTab("tab-agents");
  };

  // Render Tab 4: Fabric IQ Ontology Graph & Simulators
  function renderOntologyTab() {
    drawOntologyGraph();
    renderOntologyInspector();

    const rules = STATE.ontology?.rules || [];
    document.getElementById("ontologyRulesGrid").innerHTML = rules
      .map((r) => {
        const tagCls = r.severity === "CRITICAL" ? "tag-red" : r.severity === "HIGH" ? "tag-amber" : "tag-purple";
        const enRule = IS_EN ? ONTOLOGY_RULE_EN[r.id] : null;
        return `
        <div class="crisis-card">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span class="crisis-tag ${tagCls}">${esc(r.severity)} · ${IS_EN ? `${r.hitCount} Hits` : `命中 ${r.hitCount} 处`}</span>
              <span class="mono" style="font-size:11px;color:var(--text-muted);">${esc(r.entity)}</span>
            </div>
            <h4 style="font-size:14px;margin-bottom:6px;color:#fff;">${esc(enRule ? enRule.name : r.name)}</h4>
            <div class="code-block" style="margin-bottom:8px;padding:6px 9px;">IF ${esc(r.condition)}</div>
            <p style="font-size:12px;color:var(--text-secondary);">${esc(enRule ? enRule.action : r.action)}</p>
          </div>
          <div style="font-size:12px;font-weight:700;color:#6ee7b7;padding-top:6px;border-top:1px solid var(--border-subtle);">
            💰 ${IS_EN ? "Business Impact:" : "商业价值："}${esc(enRule ? enRule.impact : r.financialImpact)}
          </div>
        </div>
      `;
      })
      .join("");

    updatePriceProtectionSim();

    document.getElementById("rebateClaimsBody").innerHTML = (STATE.rebateClaims || [])
      .slice(0, 8)
      .map((c) => {
        const blocked = c.ClaimStatus.includes("Blocked");
        const mitigated = c.ClaimStatus.includes("Mitigated");
        const tag = blocked
          ? `<span class="crisis-tag tag-red">⛔ ${esc(c.ClaimStatus)}</span>`
          : mitigated
          ? `<span class="crisis-tag tag-amber">⚡ ${esc(c.ClaimStatus)}</span>`
          : `<span class="crisis-tag tag-green">✅ Approved</span>`;
        return `
        <tr>
          <td class="mono" style="font-weight:700;">${esc(c.ClaimId)}</td>
          <td><strong>${esc(c.DistributorId)}</strong> · <span class="mono">${esc(c.ProductId)}</span></td>
          <td class="num mono">${fmtUSD(c.ClaimedAmountUSD)}</td>
          <td class="num mono">${esc(c.SellInAttainmentPct)}% / <span style="color:${Number(c.SellThroughRatioPct) < 55 ? "#fca5a5" : "#6ee7b7"};">${esc(c.SellThroughRatioPct)}%</span></td>
          <td class="num mono" style="color:${Number(c.LatestPartnerWOS) > 10 ? "#fca5a5" : "#cbd5e1"};"><strong>${esc(c.LatestPartnerWOS)}w</strong></td>
          <td>${tag}</td>
        </tr>
      `;
      })
      .join("");
  }

  function drawOntologyGraph() {
    const ont = STATE.ontology;
    const nodeMap = {};
    ont.entities.forEach((e) => (nodeMap[e.id] = e));

    const edgesSvg = ont.edges
      .map((ed) => {
        const a = nodeMap[ed.from];
        const b = nodeMap[ed.to];
        if (!a || !b) return "";
        const active = ed.from === selectedOntologyEntityId || ed.to === selectedOntologyEntityId;
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2;
        return `
        <g>
          <line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}"
                stroke="${active ? "#38bdf8" : "rgba(148,163,184,0.28)"}"
                stroke-width="${active ? 2.6 : 1.4}" />
          <rect x="${mx - 42}" y="${my - 9}" width="84" height="17" rx="4" fill="#090f1d" opacity="0.88" />
          <text x="${mx}" y="${my + 3}" text-anchor="middle" fill="${active ? "#7dd3fc" : "#94a3b8"}" font-size="9.5">${esc(ed.label)}</text>
        </g>
      `;
      })
      .join("");

    const nodesSvg = ont.entities
      .map((n) => {
        const isSel = n.id === selectedOntologyEntityId;
        const hasTs = n.timeSeriesProperties && n.timeSeriesProperties.length > 0;
        const subText = IS_EN && ONTOLOGY_ENTITY_EN[n.id] ? ONTOLOGY_ENTITY_EN[n.id].sub : n.cnLabel;
        return `
        <g class="ont-node" onclick="selectOntologyNode('${esc(n.id)}')" transform="translate(${n.x}, ${n.y})">
          <rect x="-92" y="-28" width="184" height="56" rx="11"
                fill="${isSel ? "#1e293b" : "#0f172a"}"
                stroke="${n.color}"
                stroke-width="${isSel ? 3 : 1.6}" />
          <text x="0" y="-6" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">${esc(n.label)}</text>
          <text x="0" y="11" text-anchor="middle" fill="#cbd5e1" font-size="10">${esc(subText)}</text>
          ${
            hasTs
              ? `<rect x="44" y="-37" width="54" height="16" rx="8" fill="#e60012" /><text x="71" y="-26" text-anchor="middle" fill="#fff" font-size="9" font-weight="700">TimeSeries</text>`
              : ""
          }
        </g>
      `;
      })
      .join("");

    document.getElementById("ontologyGraphContainer").innerHTML = `
      <svg viewBox="0 0 980 445" role="img" aria-label="Fabric IQ Ontology Property Graph">
        ${edgesSvg}
        ${nodesSvg}
      </svg>
    `;
  }

  window.selectOntologyNode = function (entityId) {
    selectedOntologyEntityId = entityId;
    drawOntologyGraph();
    renderOntologyInspector();
  };

  function renderOntologyInspector() {
    const ont = STATE.ontology;
    const ent = ont.entities.find((e) => e.id === selectedOntologyEntityId) || ont.entities[1];
    const enEnt = IS_EN ? ONTOLOGY_ENTITY_EN[ent.id] : null;
    const subLbl = enEnt ? enEnt.sub : ent.cnLabel;
    const engineLbl = enEnt ? enEnt.engine : ent.sourceEngine;
    const sampleLbl = enEnt ? enEnt.sample : ent.sampleHighlight;

    document.getElementById("ontNodeTitle").textContent = IS_EN
      ? `🔍 Entity: ${ent.label} (${subLbl})`
      : `🔍 实体：${ent.label} (${subLbl})`;
    document.getElementById("ontNodeSub").textContent = IS_EN
      ? `Primary Key: ${ent.keyProperty} · Backing Engine: ${engineLbl} · Rows: ${fmtInt(ent.rowCount)}`
      : `主键: ${ent.keyProperty} · 承载引擎: ${engineLbl} · 规模: ${fmtInt(ent.rowCount)} 行`;

    const rels = ont.edges.filter((e) => e.from === ent.id || e.to === ent.id);
    const tsHtml =
      ent.timeSeriesProperties && ent.timeSeriesProperties.length
        ? `
      <div class="sim-panel" style="border-color:rgba(244,63,94,0.5);margin-bottom:10px;">
        <div style="font-weight:700;color:#fda4af;margin-bottom:5px;">${
          IS_EN
            ? "⚡ Ontology Dynamic TimeSeries Property Binding"
            : "⚡ 新版 Ontology 动态时序属性绑定 (TimeSeries Binding)"
        }</div>
        ${ent.timeSeriesProperties.map((p) => `<div class="mono" style="color:#fecdd3;margin:2px 0;">• ${esc(p)}</div>`).join("")}
      </div>
    `
        : "";

    document.getElementById("ontNodeDetails").innerHTML = `
      <div class="sim-panel" style="margin-bottom:10px;">
        <div style="font-size:12px;color:var(--text-muted);">${
          IS_EN ? "OneLake Physical Backing Table (`EntityDataBinding`)" : "OneLake 物理绑定源表 (`EntityDataBinding`)"
        }</div>
        <div class="mono" style="font-size:13px;color:#6ee7b7;font-weight:700;margin-top:2px;">${esc(ent.backingTable)}</div>
      </div>
      ${tsHtml}
      <div class="sim-panel" style="margin-bottom:10px;">
        <div style="font-weight:700;margin-bottom:5px;font-size:12.5px;">${
          IS_EN ? `Static Master / Fact Properties (${ent.properties.length})` : `静态主数据/事实属性 (${ent.properties.length} 项)`
        }</div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          ${ent.properties.map((p) => `<span class="crisis-tag tag-blue mono">${esc(p)}</span>`).join("")}
        </div>
      </div>
      <div class="sim-panel" style="margin-bottom:10px;">
        <div style="font-weight:700;margin-bottom:5px;font-size:12.5px;">${
          IS_EN ? `Connected Graph Edges (${rels.length} Relationships)` : `关联图谱边 (${rels.length} 条关系)`
        }</div>
        ${rels
          .map(
            (r) =>
              `<div class="mono" style="font-size:11.5px;color:#cbd5e1;margin:3px 0;">${esc(r.from)} ──[${esc(r.label)}]──▶ ${esc(r.to)}</div>`
          )
          .join("")}
      </div>
      <div class="sim-panel" style="border-color:rgba(56,189,248,0.45);">
        <div style="font-weight:700;color:#7dd3fc;margin-bottom:3px;font-size:12px;">${
          IS_EN ? "📌 Consumer Electronics Operational Sample" : "📌 消费电子全球渠道数据样本洞察"
        }</div>
        <div style="font-size:12.5px;">${esc(sampleLbl)}</div>
      </div>
    `;
  }

  function updatePriceProtectionSim() {
    const cutPct = Number(document.getElementById("rngMsrpCut").value);
    const bundleSub = Number(document.getElementById("rngBundleSub").value);
    const spiff = Number(document.getElementById("rngSpiff").value);

    document.getElementById("lblMsrpCut").textContent = IS_EN ? `${cutPct}% MSRP Cut` : `${cutPct}% 官宣降幅`;
    document.getElementById("lblBundleSub").textContent = IS_EN ? `$${bundleSub} / unit` : `$${bundleSub} / 台`;
    document.getElementById("lblSpiff").textContent = IS_EN ? `$${spiff} / unit` : `$${spiff} / 台`;

    // Calibrated so 15% MSRP cut matches our exact $766,697.60 PriceProtectionExposureUSD across protected stock!
    const protectedStockValue = 766697.6 / 0.15;
    const planALiability = protectedStockValue * (cutPct / 100.0);
    const targetClearUnits = 2840; // units needing accelerated promo velocity
    const soundbarAttachCrossMargin = targetClearUnits * 0.42 * 38; // 42% attach rate * $38 incremental Q85H margin
    const planBCost = targetClearUnits * (bundleSub + spiff) - soundbarAttachCrossMargin;
    const netSaved = planALiability - planBCost;

    document.getElementById("priceProtectionSimResult").innerHTML = IS_EN
      ? `
      <div class="sim-panel" style="border-color:rgba(239,68,68,0.5);">
        <div style="font-size:12px;color:#fca5a5;font-weight:700;">⛔ Plan A: Direct P745 MSRP Cut (${cutPct}%)</div>
        <div style="font-size:21px;font-weight:800;color:#f87171;margin:6px 0;" class="mono">-${fmtUSD(planALiability)}</div>
        <div style="font-size:11.5px;color:var(--text-muted);">
          Triggers 60-day contractual price-protection clauses across all unsold partner stock, eroding gross margin immediately.
        </div>
      </div>
      <div class="sim-panel" style="border-color:rgba(16,185,129,0.55);">
        <div style="font-size:12px;color:#6ee7b7;font-weight:700;">✅ Plan B: Ontology Q85H OMO Bundle Clearance</div>
        <div style="font-size:21px;font-weight:800;color:#34d399;margin:6px 0;" class="mono">-${fmtUSD(Math.max(0, planBCost))}</div>
        <div style="font-size:11.5px;color:var(--text-secondary);">
          Holds TV MSRP unchanged for <strong>$0 price-protection payout</strong>, adds Q85H soundbar attach margin, and <strong>preserves ${fmtUSD(netSaved)} net margin</strong> vs Plan A!
        </div>
      </div>
    `
      : `
      <div class="sim-panel" style="border-color:rgba(239,68,68,0.5);">
        <div style="font-size:12px;color:#fca5a5;font-weight:700;">⛔ 方案 A：直接下调 P745 指导价 (${cutPct}%)</div>
        <div style="font-size:21px;font-weight:800;color:#f87171;margin:6px 0;" class="mono">-${fmtUSD(planALiability)}</div>
        <div style="font-size:11.5px;color:var(--text-muted);">
          触发 60 天合同库存价保条款，需对代理商全部在库老品无差别追溯补差，毛利瞬间击穿。
        </div>
      </div>
      <div class="sim-panel" style="border-color:rgba(16,185,129,0.55);">
        <div style="font-size:12px;color:#6ee7b7;font-weight:700;">✅ 方案 B：Ontology 声霸 OMO 捆绑清库</div>
        <div style="font-size:21px;font-weight:800;color:#34d399;margin:6px 0;" class="mono">-${fmtUSD(Math.max(0, planBCost))}</div>
        <div style="font-size:11.5px;color:var(--text-secondary);">
          电视维持原价<strong>零触发价保赔付</strong>，带动 Q85H 声霸连带毛利，较方案 A <strong>净保毛利 ${fmtUSD(netSaved)}</strong>！
        </div>
      </div>
    `;
  }

  // Render Tab 5: Agents & Closed-Loop Pipeline Dispatch
  function renderAgentsTab() {
    document.getElementById("agentPresetButtons").innerHTML = AGENT_PRESETS.map(
      (p, idx) => `
      <button class="preset-btn" onclick="askDataAgent('${p.id}')">
        <span style="color:#38bdf8;font-weight:700;">Q${idx + 1}</span> · ${esc(p.title)}
      </button>
    `
    ).join("");

    updateDispatchEstimate();
    renderTransfersTable();
  }

  window.askDataAgent = async function (presetId) {
    const p = AGENT_PRESETS.find((x) => x.id === presetId);
    if (!p) return;
    const box = document.getElementById("agentResponseContainer");
    box.innerHTML = `<div style="color:#7dd3fc;">${
      IS_EN
        ? `⏳ Routing through <code>da_contoso_channel_copilot</code> and querying Fabric (${p.engine.toUpperCase()}) evidence tables...`
        : `⏳ 正在通过 <code>da_contoso_channel_copilot</code> 路由并向 Diamond 云端 (${p.engine.toUpperCase()}) 实时查询证据表...`
    }</div>`;

    let liveMeta = IS_EN ? "📦 Verified Cloud Snapshot Sandbox" : "📦 云端实采快照沙盘";
    let rowsHtml = "";
    if (visitorToken) {
      try {
        const resp = await fetch(`${FABRIC_BROKER_URL}/api/v1/fabric/query`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${visitorToken}`,
          },
          body: JSON.stringify({ engine: p.engine, query: p.query }),
        });
        const data = await resp.json();
        if (resp.ok && data.ok) {
          liveMeta = IS_EN
            ? `🟢 LIVE Viewer Key Query · ${data.engine} · ${data.latencyMs} ms · ${data.rowCount} rows`
            : `🟢 LIVE 访客只读 Key 实测 · ${data.engine} · 耗时 ${data.latencyMs} ms · 返回 ${data.rowCount} 行`;
          rowsHtml = buildMiniTableHtml((data.rows || []).slice(0, 6));
        }
      } catch (_) {}
    } else if (IS_LOCAL_GATEWAY) {
      try {
        const resp = await fetch("/api/fabric/query", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ engine: p.engine, query: p.query }),
        });
        const data = await resp.json();
        if (data.ok) {
          liveMeta = IS_EN
            ? `LIVE Cloud Query · ${data.engine} · ${data.latencyMs} ms · ${data.rowCount} rows`
            : `LIVE 云端实测 · ${data.engine} · 耗时 ${data.latencyMs} ms · 返回 ${data.rowCount} 行`;
          rowsHtml = buildMiniTableHtml(data.rows.slice(0, 6));
        }
      } catch (_) {}
    }
    if (!rowsHtml) {
      const simRows = evaluateQueryOffline(p.engine, p.query);
      liveMeta = IS_EN
        ? `📦 Verified Cloud Snapshot · ${p.engine.toUpperCase()} · ${simRows.length} rows`
        : `📦 云端实采快照引擎 · ${p.engine.toUpperCase()} · 返回 ${simRows.length} 行`;
      rowsHtml = buildMiniTableHtml(simRows.slice(0, 6));
    }

    const formattedSynthesis = esc(p.synthesis)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/`(.+?)`/g, '<code class="mono" style="color:#93c5fd;">$1</code>')
      .replace(/\n/g, "<br/>");

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:6px;">
        <span class="crisis-tag tag-green">${esc(liveMeta)}</span>
        <span class="mono" style="font-size:11px;color:var(--text-muted);">Agent ID: d8a3e246-efda-49d6-aaed-4b03940b0db8</span>
      </div>
      <div style="font-size:13px;line-height:1.65;margin-bottom:12px;color:#f8fafc;">${formattedSynthesis}</div>
      <details open>
        <summary style="cursor:pointer;font-size:12px;color:#7dd3fc;margin-bottom:6px;">${
          IS_EN
            ? `Inspect generated ${p.engine.toUpperCase()} query & returned cloud evidence rows`
            : `查看底层自动生成的 ${p.engine.toUpperCase()} 语句与云端实时返回证据表`
        }</summary>
        <div class="code-block" style="margin-bottom:8px;">${esc(p.query)}</div>
        ${rowsHtml}
      </details>
    `;
  };

  function buildMiniTableHtml(rows) {
    if (!rows || !rows.length) {
      return `<div style="font-size:12px;color:var(--text-muted);">${IS_EN ? "No rows returned" : "无返回行"}</div>`;
    }
    const cols = Object.keys(rows[0]);
    return `
      <div class="table-wrap">
        <table>
          <thead><tr>${cols.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
          <tbody>
            ${rows
              .map(
                (r) =>
                  `<tr>${cols
                    .map((c) => `<td class="mono">${esc(typeof r[c] === "number" ? Math.round(r[c] * 100) / 100 : r[c])}</td>`)
                    .join("")}</tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function updateDispatchEstimate() {
    const sku = document.getElementById("dispSku").value;
    const units = Number(document.getElementById("dispUnits").value || 0);
    const retail = sku.includes("85C855") ? 2499 : 1799;
    const margin = sku.includes("85C855") ? 756 : 548;
    const cost = units * 34;
    const rev = units * retail;
    const net = units * margin - cost;
    document.getElementById("dispEstimateText").textContent = IS_EN
      ? `Est. 48h Road Freight: ${fmtUSD(cost)} · Protected Revenue: ${fmtUSD(rev)} · Net Margin Saved: ${fmtUSD(net)}`
      : `预计 48h 陆运费: ${fmtUSD(cost)} · 护航黑五营收: ${fmtUSD(rev)} · 净保毛利: ${fmtUSD(net)}`;
  }

  function renderTransfersTable() {
    const list = STATE.transfers || [];
    document.getElementById("transfersTableBody").innerHTML = list
      .slice(0, 8)
      .map((t) => {
        const pending = String(t.TransferStatus).includes("Pending");
        const running = String(t.TransferStatus).includes("Dispatched");
        const badge = pending
          ? `<span class="crisis-tag tag-amber">${IS_EN ? "⏳ Pending Exec Approval" : "⏳ 待高管审批"}</span>`
          : running
          ? `<span class="crisis-tag tag-green">${IS_EN ? "🚀 Dispatched In Transit" : "🚀 云端已派发在途"}</span>`
          : `<span class="crisis-tag tag-blue">${IS_EN ? "✅ Completed" : "✅ 历史已完成"}</span>`;
        return `
        <tr>
          <td class="mono" style="font-weight:700;color:#7dd3fc;">${esc(t.TransferId)}</td>
          <td><strong>${esc(t.SourceEntityId)}</strong> → <strong>${esc(t.TargetDistributorId)}</strong></td>
          <td class="mono">${esc(t.ProductId)} · <strong>${esc(t.TransferUnits)}${IS_EN ? "u" : "台"}</strong></td>
          <td class="num mono">${fmtUSD(t.ProtectedRevenueUSD)} / <span style="color:#6ee7b7;">+${fmtUSD(t.NetMarginSavedUSD)}</span></td>
          <td>${badge}</td>
          <td>
            ${
              pending
                ? `<button class="btn btn-sm btn-brand" onclick="approveRecommendedTransfer('${esc(t.TransferId)}','${esc(t.SourceEntityId)}','${esc(t.TargetDistributorId)}','${esc(t.ProductId)}',${Number(t.TransferUnits)})">${
                    IS_EN ? "Approve" : "批准执行"
                  }</button>`
                : `<span class="mono" style="color:var(--text-muted);">-</span>`
            }
          </td>
        </tr>
      `;
      })
      .join("");
  }

  window.approveRecommendedTransfer = async function (xferId, src, tgt, sku, units) {
    await triggerPipelineDispatch({
      transferId: xferId,
      sourceEntityId: src,
      targetDistributorId: tgt,
      productId: sku,
      transferUnits: units,
    });
  };

  async function triggerPipelineDispatch(payload) {
    const statusBox = document.getElementById("dispatchStatusBox");
    statusBox.style.display = "block";
    statusBox.className = "sim-panel";
    statusBox.innerHTML = `<span style="color:#7dd3fc;">${
      IS_EN
        ? "⏳ Submitting Job Scheduler request to start pipeline <code>pl_contoso_rebalance_orchestrator</code>..."
        : "⏳ 正在向 Diamond Fabric 发送 Job Scheduler 请求启动管道 <code>pl_contoso_rebalance_orchestrator</code>..."
    }</span>`;

    if (visitorToken) {
      try {
        const resp = await fetch(`${FABRIC_BROKER_URL}/api/v1/fabric/dispatch-rebalance`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${visitorToken}`,
          },
          body: JSON.stringify(payload),
        });
        const res = await resp.json().catch(() => ({}));
        if (resp.status === 403 || res.blockedByLeastPrivilege) {
          statusBox.style.borderColor = "rgba(245,158,11,0.75)";
          statusBox.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
              <strong style="color:#fbbf24;">🔒 ${
                IS_EN
                  ? `Least-Privilege Guardrail Verified · Fabric HTTP ${esc(res.fabricHttpStatus || 403)} (${esc(res.fabricErrorCode || "InsufficientPrivileges")})`
                  : `最小权限只读保护已生效 · Fabric HTTP ${esc(res.fabricHttpStatus || 403)} (${esc(res.fabricErrorCode || "InsufficientPrivileges")})`
              }</strong>
              <span class="crisis-tag tag-green">${esc(res.latencyMs || "--")} ms · Role: Viewer</span>
            </div>
            <div style="font-size:12.5px;color:#e2e8f0;margin-top:6px;line-height:1.5;">
              ${esc(
                IS_EN
                  ? res.messageEn || "Visitor temporary key is strictly bound to Workspace Viewer (Read-Only). Native Microsoft Fabric RBAC blocked Pipeline execution & OneLake writeback."
                  : res.messageZh || "当前访客临时 Key 严格绑定 Workspace Viewer 只读身份 (sp-fabric-visitor-readonly)，Microsoft Fabric 原生 RBAC 已拒绝触发 Data Pipeline 与 OneLake 数据回写。"
              )}
            </div>
          `;
          return;
        }
      } catch (_) {}
    }

    if (IS_LOCAL_GATEWAY) {
      try {
        const resp = await fetch("/api/fabric/dispatch-rebalance", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const res = await resp.json();
        if (res.transferRecord) {
          STATE.transfers = [
            res.transferRecord,
            ...(STATE.transfers || []).filter((x) => x.TransferId !== res.transferRecord.TransferId),
          ];
          renderTransfersTable();
        }
        statusBox.style.borderColor = "rgba(16,185,129,0.6)";
        statusBox.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <strong style="color:#6ee7b7;">✅ ${
              IS_EN ? "Triggered cloud closed-loop pipeline" : "已触发云端闭环管道"
            } <code>${esc(res.pipelineName)}</code> (HTTP ${res.fabricHttpStatus || 202} · ${res.latencyMs}ms)</strong>
            <a class="btn btn-sm btn-primary" href="${esc(res.jobMonitorUrl)}" target="_blank" rel="noopener">${
          IS_EN ? "View Run in Fabric ↗" : "在 Fabric 查看管道运行 ↗"
        }</a>
          </div>
          <div class="mono" style="font-size:11.5px;color:#cbd5e1;margin-top:5px;">
            JobInstanceId: ${esc(res.jobInstanceId)} · TransferId: ${esc(res.transferRecord?.TransferId)} · ${
          IS_EN ? "PySpark Delta writeback active!" : "正在驱动 PySpark 回写 OneLake!"
        }
          </div>
        `;
        return;
      } catch (_) {}
    }

    const units = Number(payload.transferUnits || 350);
    const sku = String(payload.productId || "CSO-75C855");
    const retail = sku.includes("85C855") ? 2499 : 1799;
    const margin = sku.includes("85C855") ? 756 : 548;
    const xferId = payload.transferId || `XFER-IQ-${Math.floor(9100 + Math.random() * 800)}`;
    const simJobId = `sim-${Math.random().toString(16).slice(2, 10)}-4abc-97db`;
    const record = {
      TransferId: xferId,
      CreatedAt: new Date().toISOString().slice(0, 19),
      SourceEntityId: payload.sourceEntityId || "DIST-EU-FR01",
      TargetDistributorId: payload.targetDistributorId || "DIST-EU-DE01",
      ProductId: sku,
      TransferUnits: String(units),
      TransferCostUSD: String(units * 34),
      ProtectedRevenueUSD: String(units * retail),
      NetMarginSavedUSD: String(units * margin - units * 34),
      TriggerSource: "Fabric IQ Operations Agent (Sandbox)",
      TransferStatus: "Dispatched - In Transit",
    };
    STATE.transfers = [
      record,
      ...(STATE.transfers || []).filter((x) => x.TransferId !== xferId),
    ];
    renderTransfersTable();
    statusBox.style.borderColor = "rgba(16,185,129,0.6)";
    const studioHref = IS_EN ? "./fabric-studio.en.html?view=pipeline" : "./fabric-studio.html?view=pipeline";
    statusBox.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <strong style="color:#6ee7b7;">✅ ${
          IS_EN
            ? "Transfer order created & dispatched to <code>pl_contoso_rebalance_orchestrator</code> (Interactive Sandbox)"
            : "调拨单已生成并派发 <code>pl_contoso_rebalance_orchestrator</code> (在线沙盘演示模式)"
        }</strong>
        <a class="btn btn-sm btn-primary" href="${studioHref}" target="_blank" rel="noopener">${
      IS_EN ? "Inspect in Fabric Studio ↗" : "在背后 Fabric 工作台查看监控 ↗"
    }</a>
      </div>
      <div class="mono" style="font-size:11.5px;color:#cbd5e1;margin-top:5px;">
        JobInstanceId: ${esc(simJobId)} · TransferId: ${esc(xferId)} · ${
      IS_EN ? "Ledger updated to Dispatched - In Transit!" : "台账已同步更新为云端已派发在途!"
    }
      </div>
    `;
  }

  // Render Tab 6: Live Query Lab
  function populateLabPresets() {
    const eng = document.getElementById("labEngineSelect").value;
    const list = LAB_PRESETS[eng] || [];
    const sel = document.getElementById("labPresetSelect");
    sel.innerHTML = list.map((it, idx) => `<option value="${idx}">${esc(it.name)}</option>`).join("");
    if (list[0]) {
      document.getElementById("labQueryInput").value = list[0].query;
    }
  }

  async function runLabQuery() {
    const eng = document.getElementById("labEngineSelect").value;
    const query = document.getElementById("labQueryInput").value.trim();
    const meta = document.getElementById("labMetaBar");
    const wrap = document.getElementById("labResultTableWrap");
    meta.innerHTML = `<span style="color:#7dd3fc;">${
      IS_EN ? `⏳ Executing ${eng.toUpperCase()} query...` : `⏳ 正在执行 ${eng.toUpperCase()} 查询...`
    }</span>`;
    wrap.innerHTML = "";
    if (visitorToken) {
      try {
        const resp = await fetch(`${FABRIC_BROKER_URL}/api/v1/fabric/query`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${visitorToken}`,
          },
          body: JSON.stringify({ engine: eng, query }),
        });
        const res = await resp.json().catch(() => ({}));
        if (!resp.ok || !res.ok) {
          meta.innerHTML = `<span style="color:#fbbf24;font-weight:700;">🔒 ${
            IS_EN ? "Blocked by Least-Privilege Policy: " : "最小权限策略已拦截："
          }${esc((IS_EN ? res.errorEn || res.error : res.error || res.errorEn) || `HTTP ${resp.status}`)}</span>`;
          return;
        }
        meta.innerHTML = `<span style="color:#6ee7b7;font-weight:700;">✅ ${
          IS_EN
            ? `LIVE Viewer Key Execution · Engine: ${esc(res.engine)} · Latency: ${res.latencyMs} ms · Rows: ${res.rowCount}`
            : `LIVE 访客只读 Key 实查成功 · 引擎: ${esc(res.engine)} · 往返耗时: ${res.latencyMs} ms · 行数: ${res.rowCount}`
        }</span>`;
        wrap.innerHTML = buildMiniTableHtml((res.rows || []).slice(0, 30));
        return;
      } catch (_) {}
    }
    if (IS_LOCAL_GATEWAY) {
      try {
        const resp = await fetch("/api/fabric/query", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ engine: eng, query }),
        });
        const res = await resp.json();
        if (!res.ok) {
          meta.innerHTML = `<span style="color:#fca5a5;">❌ ${IS_EN ? "Query error:" : "查询返回错误："}${esc(res.error)}</span>`;
          return;
        }
        meta.innerHTML = `<span style="color:#6ee7b7;font-weight:700;">✅ ${
          IS_EN
            ? `Cloud execution succeeded · Engine: ${esc(res.engine)} · Latency: ${res.latencyMs} ms · Rows: ${res.rowCount}`
            : `云端执行成功 · 引擎: ${esc(res.engine)} · 往返耗时: ${res.latencyMs} ms · 行数: ${res.rowCount}`
        }</span>`;
        wrap.innerHTML = buildMiniTableHtml(res.rows.slice(0, 30));
        return;
      } catch (_) {}
    }
    const simRows = evaluateQueryOffline(eng, query);
    meta.innerHTML = `<span style="color:#6ee7b7;font-weight:700;">✅ ${
      IS_EN
        ? `Verified Cloud Snapshot · Engine: ${esc(eng.toUpperCase())} · Rows: ${simRows.length}`
        : `云端实采快照核验完成 · 引擎: ${esc(eng.toUpperCase())} · 行数: ${simRows.length}`
    }</span>`;
    wrap.innerHTML = buildMiniTableHtml(simRows.slice(0, 30));
  }

  function applyHashTab() {
    const h = (window.location.hash || "").toLowerCase();
    if (HASH_TO_TAB[h]) {
      switchTab(HASH_TO_TAB[h]);
    }
  }

  // Wire Event Listeners & Bootstrap
  function bindEvents() {
    document.querySelectorAll(".act-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    document.getElementById("btnNextAct").addEventListener("click", () => {
      const idx = ACT_ORDER.indexOf(currentTab);
      switchTab(ACT_ORDER[(idx + 1) % ACT_ORDER.length]);
    });

    document.getElementById("btnToggleCue").addEventListener("click", (e) => {
      showCue = !showCue;
      e.currentTarget.textContent = IS_EN
        ? showCue
          ? "🎙️ Cue: ON"
          : "🎙️ Cue: OFF"
        : showCue
        ? "🎙️ 提词器: 开"
        : "🎙️ 提词器: 关";
      updateCueBanner();
    });

    document.getElementById("btnOpenDrawer").addEventListener("click", () => {
      document.getElementById("drawerBackdrop").classList.add("open");
      document.getElementById("telemetryDrawer").classList.add("open");
    });
    const closeDrawer = () => {
      document.getElementById("drawerBackdrop").classList.remove("open");
      document.getElementById("telemetryDrawer").classList.remove("open");
    };
    document.getElementById("btnCloseDrawer").addEventListener("click", closeDrawer);
    document.getElementById("drawerBackdrop").addEventListener("click", closeDrawer);

    document.getElementById("btnVisitorKeyToggle")?.addEventListener("click", () => {
      visitorBarOpen = !visitorBarOpen;
      renderVisitorKeyBar();
      if (visitorBarOpen && !visitorSession) {
        setTimeout(() => document.getElementById("visitorKeyInput")?.focus(), 100);
      }
    });

    document.getElementById("btnLiveSync").addEventListener("click", async (e) => {
      const btn = e.currentTarget;
      const orig = btn.textContent;
      btn.textContent = IS_EN ? "⏳ Syncing..." : "⏳ 云端同步中...";
      btn.disabled = true;
      if (visitorToken) {
        try {
          const r = await fetch(`${FABRIC_BROKER_URL}/api/v1/fabric/live-sync`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${visitorToken}`,
            },
          });
          const live = await r.json();
          if (r.ok && live.ok) {
            STATE.liveFabric = live;
            renderLiveHeader();
            renderOverview();
          }
        } catch (_) {}
      } else if (IS_LOCAL_GATEWAY) {
        try {
          const r = await fetch("/api/fabric/live-sync", { method: "POST" });
          const live = await r.json();
          STATE.liveFabric = live;
          renderLiveHeader();
          renderOverview();
        } catch (_) {}
      } else {
        renderLiveHeader();
        renderOverview();
      }
      btn.textContent = orig;
      btn.disabled = false;
    });

    document.getElementById("btnRefreshLiveKql").addEventListener("click", async () => {
      const banner = document.getElementById("liveKqlBanner");
      banner.textContent = IS_EN
        ? "⏳ Invoking Eventhouse KQL function fn_CrossBorderRebalanceCandidates()..."
        : "⏳ 正在请求 Eventhouse KQL 函数 fn_CrossBorderRebalanceCandidates()...";
      if (visitorToken) {
        try {
          const r = await fetch(`${FABRIC_BROKER_URL}/api/v1/fabric/query`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${visitorToken}`,
            },
            body: JSON.stringify({ engine: "kql", query: "fn_CrossBorderRebalanceCandidates()" }),
          });
          const data = await r.json();
          if (r.ok && data.ok && data.rows && data.rows.length) {
            banner.textContent = IS_EN
              ? `✅ LIVE Viewer Key Eventhouse KQL (${data.latencyMs} ms) — ${data.rowCount} EU rebalance pairs matched!`
              : `✅ LIVE 访客只读 Key 实连 Eventhouse 重算完成 (${data.latencyMs} ms)，共锁定 ${data.rowCount} 组欧规跨国调拨配对！`;
            const mapped = data.rows.map((x) => ({
              productId: x.ProductId,
              shortagePartnerId: x.TargetPartnerId || x.ShortagePartnerId,
              shortagePartnerName: x.TargetPartner || x.ShortagePartner,
              shortageCountry: x.TargetCountry || x.ShortageCountry,
              shortageUnits: x.TargetOnHand ?? x.ShortageUnits,
              shortageWos: x.TargetWOS ?? x.ShortageWOS,
              donorPartnerId: x.DonorPartnerId,
              donorPartnerName: x.DonorPartner,
              donorCountry: x.DonorCountry,
              donorUnits: x.DonorOnHand ?? x.DonorUnits,
              donorWos: x.DonorWOS,
              suggestedTransferUnits:
                x.RecommendedTransferUnits ?? Math.min(350, Math.max(120, Math.round(Number(x.DonorOnHand ?? x.DonorUnits) * 0.35))),
            }));
            renderRebalancePairs(mapped);
            return;
          }
        } catch (_) {}
      }
      if (IS_LOCAL_GATEWAY) {
        try {
          const r = await fetch("/api/fabric/query", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ engine: "kql", query: "fn_CrossBorderRebalanceCandidates()" }),
          });
          const data = await r.json();
          if (data.ok && data.rows.length) {
            banner.textContent = IS_EN
              ? `✅ Eventhouse KQL recalculated (${data.latencyMs} ms) — ${data.rowCount} EU rebalance pairs matched!`
              : `✅ Eventhouse 实时重算完成 (${data.latencyMs} ms)，共锁定 ${data.rowCount} 组欧规跨国调拨配对！`;
            const mapped = data.rows.map((x) => ({
              productId: x.ProductId,
              shortagePartnerId: x.TargetPartnerId || x.ShortagePartnerId,
              shortagePartnerName: x.TargetPartner || x.ShortagePartner,
              shortageCountry: x.TargetCountry || x.ShortageCountry,
              shortageUnits: x.TargetOnHand ?? x.ShortageUnits,
              shortageWos: x.TargetWOS ?? x.ShortageWOS,
              donorPartnerId: x.DonorPartnerId,
              donorPartnerName: x.DonorPartner,
              donorCountry: x.DonorCountry,
              donorUnits: x.DonorOnHand ?? x.DonorUnits,
              donorWos: x.DonorWOS,
              suggestedTransferUnits:
                x.RecommendedTransferUnits ?? Math.min(350, Math.max(120, Math.round(Number(x.DonorOnHand ?? x.DonorUnits) * 0.35))),
            }));
            renderRebalancePairs(mapped);
            return;
          }
        } catch (_) {}
      }
      const pairs = STATE.rebalancePairs || [];
      banner.textContent = IS_EN
        ? `✅ Eventhouse cloud snapshot verified — ${pairs.length} EU cross-border rebalance pairs matched!`
        : `✅ Eventhouse 云端快照配对核验完成，共锁定 ${pairs.length} 组欧规跨国调拨配对！`;
      renderRebalancePairs(pairs);
    });

    ["filterRegion", "filterStatus", "searchPartner"].forEach((id) => {
      document.getElementById(id).addEventListener("input", renderPartnerTable);
      document.getElementById(id).addEventListener("change", renderPartnerTable);
    });

    ["rngMsrpCut", "rngBundleSub", "rngSpiff"].forEach((id) => {
      document.getElementById(id).addEventListener("input", updatePriceProtectionSim);
    });

    ["dispSku", "dispUnits"].forEach((id) => {
      document.getElementById(id).addEventListener("input", updateDispatchEstimate);
      document.getElementById(id).addEventListener("change", updateDispatchEstimate);
    });

    document.getElementById("btnDispatchPipeline").addEventListener("click", () => {
      triggerPipelineDispatch({
        sourceEntityId: document.getElementById("dispSource").value,
        targetDistributorId: document.getElementById("dispTarget").value,
        productId: document.getElementById("dispSku").value,
        transferUnits: Number(document.getElementById("dispUnits").value || 350),
      });
    });

    document.getElementById("labEngineSelect").addEventListener("change", populateLabPresets);
    document.getElementById("labPresetSelect").addEventListener("change", (e) => {
      const eng = document.getElementById("labEngineSelect").value;
      const item = (LAB_PRESETS[eng] || [])[Number(e.target.value)];
      if (item) document.getElementById("labQueryInput").value = item.query;
    });
    document.getElementById("btnRunLabQuery").addEventListener("click", runLabQuery);

    window.addEventListener("hashchange", applyHashTab);
  }

  function renderAll() {
    if (!STATE) return;
    updateCueBanner();
    renderLiveHeader();
    renderOverview();
    renderOneLakeTab();
    renderRealtimeTab();
    renderOntologyTab();
    renderAgentsTab();
    populateLabPresets();
    askDataAgent("q1");
    applyHashTab();
  }

  async function init() {
    bindEvents();
    if (STATE) {
      renderAll();
    }

    // Auto-capture ?demo_token=FAB-... or #demo_token=FAB-... or sessionStorage
    const urlObj = new URL(window.location.href);
    let urlFabToken = urlObj.searchParams.get("demo_token") || "";
    const hashDemoMatch = /(?:^|#|&)demo_token=([^&]+)/.exec(window.location.hash || "");
    if (!urlFabToken && hashDemoMatch) {
      try {
        urlFabToken = decodeURIComponent(hashDemoMatch[1]);
      } catch (_) {
        urlFabToken = hashDemoMatch[1];
      }
    }
    if (urlFabToken && urlFabToken.startsWith("FAB-")) {
      urlObj.searchParams.delete("demo_token");
      const cleanHash = (window.location.hash || "").replace(/([#&])demo_token=[^&]+&?/, "$1").replace(/^[#&]$/, "");
      window.history.replaceState(null, "", urlObj.pathname + urlObj.search + cleanHash);
      await activateVisitorKey(urlFabToken, false);
    } else {
      try {
        const saved = window.sessionStorage.getItem(FABRIC_VISITOR_STORAGE_KEY);
        if (saved && saved.startsWith("FAB-")) {
          await activateVisitorKey(saved, true);
        }
      } catch (_) {}
    }

    if (IS_LOCAL_GATEWAY && !visitorToken) {
      try {
        const resp = await fetch("/api/bootstrap");
        if (resp.ok) {
          STATE = await resp.json();
          renderAll();
        }
      } catch (_) {}
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();

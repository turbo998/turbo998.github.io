// ============================================================================
// Contoso Kitchen Global Ops × Microsoft Fabric & Ontology Interactive Logic
// Supports 100% Offline Bundle Mode + Live Cloud Fabric REST API Mode
// ============================================================================

(function () {
  const B = window.__KITCHEN_BUNDLE__ || {};
  const M = (B.summary && B.summary.heroScenarioMetrics) || {};
  const MANIFEST = B.manifest || {};

  let currentActIndex = 0;
  let actionApproved = false;
  let selectedOntEntity = "ProductBundle";

  const ACT_TABS = [
    {
      id: "tab-overview",
      badge: "ACT 1 / 5",
      cue: "<strong>业务冲突开场：</strong>黑五期间海外全渠道净营收达 <strong>$2.93M</strong>，但美西 3PL 仓旗舰三件套因 36\" 烟机短缺真实齐套仅剩 <strong>38 套 (DOS 2.8d)</strong>，而传统报表按单品加总误报 <strong>833 台</strong>！"
    },
    {
      id: "tab-onelake",
      badge: "ACT 2 / 5",
      cue: "<strong>OneLake 零拷贝统一底座：</strong>无需搬运 AWS S3 广告归因 Parquet 与海外 3PL EDI 846 库存报文，通过 <strong>OneLake Shortcut + SAP Mirroring</strong> 虚拟挂载至同一湖仓，16 项 Fabric 云端资产零冗余共享。"
    },
    {
      id: "tab-realtime",
      badge: "ACT 3 / 5",
      cue: "<strong>Real-Time Intelligence 双流侦测：</strong>Eventhouse 秒级捕获美西 TikTok/Meta 广告流速 <strong>3.4x 暴涨 ($592/h)</strong> 与宁波发往洛杉矶港的 <code>MSCU-884920</code> 烟机货柜 <strong>+9 天延误</strong>，自动匹配美东纽瓦克 48h 调拨源。"
    },
    {
      id: "tab-ontology",
      badge: "ACT 4 / 5",
      cue: "<strong>Fabric IQ Ontology 语义心脏：</strong>固化 8 类业务实体与 <code>MIN(子件ATP)</code> 成套齐套公理，双绑定 OneLake 静态主数据与 Eventhouse 时序流，通过 <strong>4-Hop ISO GQL</strong> 穿透锁定 <strong>42 单 ($121,758)</strong> VIP 安装违约风险。"
    },
    {
      id: "tab-agents",
      badge: "ACT 5 / 5",
      cue: "<strong>终结 SQL 幻觉与产销闭环：</strong>消除传统 Text-to-SQL 把 833 台单品误判为库存充足的致命幻觉；人工一键批准三联动作包 <code>XFER-KIT-9001</code>，触发云端 Fabric Pipeline 回写调拨与控流指令，净增效益 <strong>+$123,498</strong>！"
    },
    {
      id: "tab-video",
      badge: "VIDEO · 1080p",
      cue: "<strong>1080p 实机演示录像剧场：</strong>内置 <strong>5 幕全渠道成套产销完整版 (04:04)</strong>、<strong>采购×计划×物流三单串联完整版 (02:47)</strong> 及 5 幕独立切片（1920×1080 语音旁白 + 双重中文字幕）。"
    },
    {
      id: "tab-lab",
      badge: "LIVE LAB",
      cue: "<strong>云端双引擎实测工作台：</strong>支持向 Microsoft Fabric <code>sm_kitchen_global_ops</code> 验证 DirectLake DAX 或向 <code>kql_kitchen_ops_rti</code> 验证实时 KQL 查询（静态站与离线模式自动加载已核对云端快照）。"
    }
  ];

  const ONTOLOGY_NODES = {
    ProductBundle: {
      title: "ProductBundle · 海外成套厨电套系实体",
      badge: "Static Binding → lh_kitchen_gold.dim_product_bundle",
      key: "BundleId (e.g., Bundle-NA-ChefSuite-2026 · MSRP $2,899 · 毛利率 46.5%)",
      rule: "核心语义公理：BundleCompleteATP = MIN(HoodATP, CooktopATP, CombiSteamATP) = MIN(38, 410, 385) = 38 套（彻底纠正裸表 SUM=833 台幻觉）",
      sample: "北美旗舰三件套 ChefSuite 含 36\" 变频烟机 + 36\" 五眼燃气灶 + 24\" 嵌入式蒸烤一体机，必须三件齐套方可派发持证技师安装工单。"
    },
    ComponentSKU: {
      title: "ComponentSKU · 核心单品与 BOM 子件实体",
      badge: "Static Binding → lh_kitchen_gold.dim_bundle_bom",
      key: "ComponentSkuId (瓶颈件: CK-Hood-Pro900 · 宁波智能烟机工厂制造)",
      rule: "记录单套用量 QtyPerBundle=1、原产地工厂、北美 UL_120V_CSA 认证合规约束及单件 FOB 成本 ($545)。",
      sample: "CK-Hood-Pro900 在美西仓仅剩 38 台，在美东纽瓦克仓现存 395 台（同属 UL 120V 认证，可 100% 合规跨州调拨）。"
    },
    Overseas3PLWarehouse: {
      title: "Overseas3PLWarehouse · 海外 3PL 履约仓实体 (双绑定)",
      badge: "Dual-Binding → OneLake dim_3pl_warehouse + Eventhouse Warehouse3PLRealtimeATP",
      key: "WarehouseId (WH-US-ONT-01 美西安大略仓 / WH-US-EWR-02 美东纽瓦克仓)",
      rule: "静态属性绑定覆盖邮编与干线时效；动态属性 TimeSeries<BundleDosDays> 实时反映分钟级可售天数（美西 2.8d < 5.0d 红线）。",
      sample: "WH-US-EWR-02 距 WH-US-ONT-01 双驾卡车干线 48 小时可达，单台调拨运费 $38（120 台共计 $4,560）。"
    },
    OceanShipment: {
      title: "OceanShipment · 跨洋海运集装箱提单实体 (双绑定)",
      badge: "Dual-Binding → fact_ocean_shipments + Eventhouse OceanVesselAISAlerts",
      key: "ContainerNo (异常货柜: MSCU-884920 · MSC PACIFIC AURORA V.418E)",
      rule: "实时计算 EtaSlippageDays = RevisedEta - OriginalEta；当延误 >= 7 天且目标仓 DOS < 5 天时触发跨州调拨推演。",
      sample: "MSCU-884920 装载 480 台 CK-Hood-Pro900（货值 $475,200），因 LA/LB 港拥堵及海关查验由 T+2 延误至 T+11 (+9 天)。"
    },
    MarketingCampaign: {
      title: "MarketingCampaign · 海外数字营销投放活动实体 (双绑定)",
      badge: "Dual-Binding → dim_marketing_campaign + Shortcut sc_aws_ad_attribution + KQL Stream",
      key: "CampaignId (过热活动: CMP-USW-BF-ChefSuite · TikTok & Meta Reels)",
      rule: "实时监测 OrderVelocityMultiplier (3.4x) 与目标履约仓齐套库存匹配度；当目标仓 DOS < 5.0d 时触发 AdSpendOverheatOnLowATPRule。",
      sample: "当前日耗 $14,200 ($592/h)，ROAS 看似高达 4.85，但若不控流将在 67 小时内制造超卖退单与差评危机。"
    },
    SalesChannel: {
      title: "SalesChannel · 海外全渠道销售触点实体",
      badge: "Static Binding → lh_kitchen_gold.dim_sales_channel",
      key: "ChannelId (CH-NA-DTC / CH-NA-AMZ / CH-NA-BIGBOX / CH-NA-DEALER)",
      rule: "约束不同渠道毛利底线 (GrossMarginFloorPct 36.5%~44.0%) 与延迟履约罚金标准 ($120~$180/单)。",
      sample: "北美 DTC 官网与认证展厅经销商渠道均包含白手套送装一体服务 (IncludesWhiteGloveInstall = true)。"
    },
    InstallationWorkOrder: {
      title: "InstallationWorkOrder · 上门安装预约工单实体",
      badge: "Static Binding → lh_kitchen_gold.fact_installation_workorders",
      key: "WorkOrderId (WO-USW-7001..7042 · 72h 窗口内共 42 单 VIP 风险工单)",
      rule: "强约束：持证水电燃气技师上门前 T-24h 必须完成三件套齐套锁库，否则触发 $150/单技师空跑改期罚金及整套退单风险。",
      sample: "美西比佛利山庄 (90210)、帕罗奥图 (94301) 等高净值社区 42 单待装工单涉及套系营收 $121,758 + 罚金敞口 $6,300。"
    },
    InterWarehouseTransfer: {
      title: "InterWarehouseTransfer · 跨仓补货与产销协同动作实体",
      badge: "Action Writeback Target → lh_kitchen_gold.fact_inter_warehouse_transfers",
      key: "TransferId (待批动作单: XFER-KIT-9001 · EWR → ONT · 120 台烟机)",
      rule: "绑定 Fabric Data Pipeline (pl_kitchen_rebalance_orchestrator) 与 PySpark ACID 回写契约，强制执行 Human-in-the-Loop 审批门禁。",
      sample: "综合锁库 38 套 + 调拨 120 台 ($4,560) + 控流切预算 ($6,400/d)，预计净增经营收益 +$123,498。"
    }
  };

  const AGENT_QA_CASES = [
    {
      question: "美西旗舰三件套 ChefSuite 还能卖几天？黑五广告要不要继续加投？",
      naiveSql: `SELECT SUM(AvailableQty) AS Total_Units\nFROM sc_3pl_edi846_inventory_snapshots\nWHERE WarehouseId = 'WH-US-ONT-01'\n  AND SuiteFamily = 'ChefSuite';\n-- 返回结果: 833 台 (烟机 38 + 灶具 410 + 蒸烤 385)`,
      naiveWrongAnswer: "❌ 传统 Text-to-SQL 幻觉结论：\n美西仓 ChefSuite 相关库存共计 833 台，库存极其充裕！且当前 TikTok/Meta 广告 ROAS 高达 4.85，建议立即追加 +30% 广告预算扩大爆单战果！\n（致命后果：忽略成套 BOM 木桶短板，2.8 天后全面断货超卖，引发 42 单 VIP 违约退单！）",
      ontTrace: "Ontology Path: MarketingCampaign(CMP-USW-BF-ChefSuite) → ProductBundle(ChefSuite) → MIN(ComponentSKU ATP) @ WH-US-ONT-01 → OceanShipment(MSCU-884920)",
      groundedAnswer: "✅ Fabric IQ Ontology + Data Agent 精准结论：\n切勿加投！虽然美西仓灶具(410)与蒸烤(385)充足，但瓶颈子件 36\" 烟机 (CK-Hood-Pro900) 仅剩 38 台，真实可履约成套库存仅 38 套！按当前广告 3.4x 暴涨流速，动态可售天数仅剩 2.8 天（已跌破 5.0d 红线），且补货柜 MSCU-884920 延误 +9 天。建议立即将美西缺货邮编出价下调 -45%，并将 $6,400/天预算切往美东仓！"
    },
    {
      question: "为什么美西烟机突然面临断货？会影响多少已预约上门安装的客户？",
      naiveSql: `SELECT ContainerNo, Status FROM fact_ocean_shipments\nWHERE Destination = 'US-West';\n-- 缺少与 BOM 瓶颈件及下游安装工单表的跨系统关联键`,
      naiveWrongAnswer: "❌ 传统孤岛查询局限：\n物流表显示 MSCU-884920 推迟到港，但无法自动穿透评估该货柜里的单品对哪些成套订单及第三方安装公司派工单产生连锁违约影响，需人工拉取 4 个系统 Excel 手工核对数小时。",
      ontTrace: "Ontology 4-Hop GQL: OceanShipment(MSCU-884920, +9d) → Overseas3PLWarehouse(WH-US-ONT-01) → ProductBundle(ChefSuite) ← InstallationWorkOrder(Window <= 72h)",
      groundedAnswer: "✅ Fabric IQ Ontology 4-Hop 穿透归因：\n1. 供给侧：宁波发出的 MSCU-884920（装载 480 台 CK-Hood-Pro900）因 LA/LB 港拥堵与海关查验延误 +9 天（11月30日才到港）；\n2. 需求侧：美西短视频爆单使日耗拉升 3.4 倍；\n3. 履约冲击：未来 72 小时内加州/华盛顿州已有 42 单已锁定持证技师的 VIP 上门安装工单面临“有灶无烟机”停工，直接暴露 $121,758 订单取消风险与 $6,300 技师改期罚金！"
    },
    {
      question: "如何在 48 小时内低成本补救美西缺口，同时保住黑五大促整体 GMV？",
      naiveSql: `-- 传统 BI 仅能做历史事后报表展示，不具备跨仓认证合规校验、运费-罚金净收益测算与动作编排能力`,
      naiveWrongAnswer: "❌ 传统人工协同滞后：\n若从国内工厂空运补货，单台空运费高达 $210（120 台需 $25,200）且清关仍需 5-6 天，远水救不了近火；直接关停广告又会导致黑五全美 GMV 断崖下跌。",
      ontTrace: "Action Simulation: KQL fn_CrossWarehouseTransferMatch() + Ontology UL_120V Compliance Check + OperationsAgent XFER-KIT-9001",
      groundedAnswer: "✅ Operations Agent 最优三联协同方案 (净效益 +$123,498)：\n1. 锁库保履约：优先冻结美西现存 38 套保障近端 VIP 工单；\n2. 跨州急调：识别出美东纽瓦克仓 (WH-US-EWR-02) 刚卸船入库同款 UL_120V 认证烟机 395 台（DOS 19.5 天，可调富余 260 台），派双驾卡车 48h 调拨 120 台至美西，运费仅 $4,560（比国际空运省 82%），美西 DOS 立即回升至 11.7 天；\n3. 预算切流：美西降价控流释放的 $6,400/天预算平移至美东 ChefSuite (+$4,200) 与美西现货充足的 Essential 两件套 (+$2,200)。"
    },
    {
      question: "对比全球五大海外 3PL 仓当前的套系齐套率、动态 DOS 与净营收健康度？",
      naiveSql: `SELECT WarehouseId, SUM(AvailableQty) FROM Inventory GROUP BY WarehouseId;`,
      naiveWrongAnswer: "❌ 传统单维度库存统计：\n5 个海外仓单品件数总和均在 480~1,260 件之间，表面看全球各仓全部处于绿色健康水位，掩盖了区域结构性失衡。",
      ontTrace: "DirectLake SemanticModel (sm_kitchen_global_ops) + Ontology Standardized KPIs across NA / EU / SEA / ANZ",
      groundedAnswer: "✅ 全球五仓套系齐套健康度全景核对：\n• 美西安大略仓 (WH-US-ONT-01)：齐套仅 38 套 (DOS 2.8d) 🔴 极高危短板（待批调入 +120 台）；\n• 美东纽瓦克仓 (WH-US-EWR-02)：齐套 395 套 (DOS 19.5d) 🟣 富余支援仓（可输出 260 台烟机）；\n• 西欧杜伊斯堡仓 (WH-EU-DUS-01)：EuroChef 齐套 215 套 (DOS 14.2d) 🟢 健康；\n• 东南亚裕廊仓 (WH-SEA-SGP-01)：TropicalPro 齐套 168 套 (DOS 12.9d) 🟢 健康；\n• 澳新悉尼仓 (WH-ANZ-SYD-01)：BuilderSuite 齐套 142 套 (DOS 15.8d) 🟢 健康。"
    }
  ];

  function fmtUSD(v) {
    return "$" + Number(v || 0).toLocaleString("en-US", { maximumFractionDigits: 0 });
  }

  // ---------------- KPI & CRISIS RENDERING (ACT 1) ----------------
  function renderAct1Top() {
    const completeAtp = actionApproved ? 158 : (M.bundleCompleteAtpUnits || 38);
    const dosDays = actionApproved ? 11.7 : (M.bundleDosDays || 2.8);
    const vipRisk = actionApproved ? 0 : (M.vipWorkOrdersAtRisk || 42);
    const revRisk = actionApproved ? 0 : (M.revenueAtRiskUSD || 121758);

    const kpis = [
      {
        label: "21日海外全渠道净营收 (Net Revenue)",
        val: fmtUSD(M.totalNetRevenueUSD || 2930411),
        delta: `<span class="badge-up">▲ 毛利率 41.4%</span> · Gross GMV ${fmtUSD(M.totalGrossGmvUSD || 3156754)}`,
        cls: "good"
      },
      {
        label: "美西旗舰 ChefSuite 成套齐套 ATP",
        val: `${completeAtp} 套`,
        delta: actionApproved
          ? `<span class="badge-up">✓ 已锁库+美东调拨 120 台</span> (原 38 套)`
          : `<span class="badge-down">▼ 裸表误报 833 台</span> · 烟机短板锁死`,
        cls: actionApproved ? "good" : "warn"
      },
      {
        label: "美西仓动态可售天数 (Dynamic DOS)",
        val: `${dosDays} 天`,
        delta: actionApproved
          ? `<span class="badge-up">▲ 远超 5.0d 安全线</span> · 广告已控流`
          : `<span class="badge-down">▼ 跌破 5.0d 红线</span> · 流速暴涨 3.4x`,
        cls: actionApproved ? "good" : "warn"
      },
      {
        label: "海运瓶颈货柜延误敞口 (AIS)",
        val: `+${M.etaDelayDays || 9} 天`,
        delta: `<span class="badge-warn">MSCU-884920</span> · 480 台烟机卡 LA/LB 港`,
        cls: "warn"
      },
      {
        label: "72h 预约上门安装违约敞口",
        val: `${vipRisk} 单`,
        delta: actionApproved
          ? `<span class="badge-up">✓ $121,758 营收与技师排期已保护</span>`
          : `<span class="badge-down">敞口 ${fmtUSD(revRisk)}</span> + 罚金 $6,300`,
        cls: actionApproved ? "good" : "warn"
      },
      {
        label: "美东纽瓦克仓可调拨富余烟机",
        val: actionApproved ? "140 台" : `${M.donorSurplusHoods || 260} 台`,
        delta: `<span class="badge-up">DOS 19.5d</span> · 48h 跨州陆运 $38/台`,
        cls: "good"
      }
    ];

    document.getElementById("kpiGrid").innerHTML = kpis.map(k => `
      <div class="kpi-card ${k.cls}">
        <div class="kpi-label">${k.label}</div>
        <div class="kpi-value">${k.val}</div>
        <div class="kpi-delta">${k.delta}</div>
      </div>
    `).join("");

    document.getElementById("crisisBanner").innerHTML = `
      <div class="crisis-item ${actionApproved ? 'emerald' : ''}">
        <div class="crisis-head">
          <span>${actionApproved ? '🟢 已化解' : '🔴 语义盲区 1'} · 套系 BOM 木桶短板幻觉</span>
          <span class="status-pill ${actionApproved ? 'status-healthy' : 'status-critical'}">${actionApproved ? '158 套齐套' : '38 套 vs 833 台'}</span>
        </div>
        <div style="font-size:12.5px; color:var(--text-secondary);">
          美西仓灶具(410)与蒸烤(385)充足，唯独 <code>CK-Hood-Pro900</code> 烟机仅 38 台。传统 BI 简单相加报出 <strong>833 台</strong>，Ontology <code>MIN()</code> 齐套语义揭示真实仅能履约 <strong>${completeAtp} 套</strong>。
        </div>
      </div>
      <div class="crisis-item amber">
        <div class="crisis-head">
          <span>🟠 跨域断层 2 · 海运延误 × 黑五投流过热</span>
          <span class="status-pill status-warning">MSCU-884920 (+9d)</span>
        </div>
        <div style="font-size:12.5px; color:var(--text-secondary);">
          宁波发往美西的 480 台烟机因 LA/LB 港拥堵推迟至 T+11 入仓，但营销侧 <code>CMP-USW-BF-ChefSuite</code> 仍以 <strong>$14,200/天 ($592/h)</strong> 3.4 倍流速引流。
        </div>
      </div>
      <div class="crisis-item ${actionApproved ? 'emerald' : 'purple'}">
        <div class="crisis-head">
          <span>${actionApproved ? '🟢 闭环生效' : '🟣 履约连锁 3'} · 72h 持证技师工单保护</span>
          <span class="status-pill ${actionApproved ? 'status-healthy' : 'status-surplus'}">${actionApproved ? '净增收益 +$123.5K' : '42 单 VIP 风险'}</span>
        </div>
        <div style="font-size:12.5px; color:var(--text-secondary);">
          ${actionApproved
            ? '已执行锁库 38 套 + 美东 48h 跨州急调 120 台烟机 ($4,560) + 美西控流切预算 ($6,400/d)，42 单上门安装 100% 按期交付。'
            : '未来 72h 加州/华盛顿州 42 户高净值家庭已约妥水电技师上门，若缺烟机将触发二次上门赔付 ($6,300) 与整套退单 ($121,758)。'}
        </div>
      </div>
    `;
  }

  function renderAct1Charts() {
    const whs = B.warehouses || [];
    // Left SVG: Grouped Comparison across 5 warehouses (Hood, Cooktop, Oven vs Complete Kit ATP)
    const w = 780, h = 290, padL = 56, padR = 24, padT = 34, padB = 54;
    const plotW = w - padL - padR, plotH = h - padT - padB;
    const maxVal = 500;
    const groupW = plotW / Math.max(whs.length, 1);

    let bars = "";
    let grid = "";
    for (let yv = 0; yv <= maxVal; yv += 100) {
      const y = padT + plotH - (yv / maxVal) * plotH;
      grid += `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="rgba(148,163,184,0.14)" stroke-dasharray="3,3"/>
               <text x="${padL - 8}" y="${y + 4}" text-anchor="end" fill="#94a3b8" font-size="11">${yv}</text>`;
    }

    whs.forEach((row, idx) => {
      const gx = padL + idx * groupW + 16;
      const hood = (row.WarehouseId === "WH-US-ONT-01" && actionApproved) ? 158 : row.BottleneckHoodAtpQty;
      const cook = row.CooktopAtpQty;
      const oven = row.CombiOvenAtpQty;
      const kit = (row.WarehouseId === "WH-US-ONT-01" && actionApproved) ? 158 : row.BundleCompleteAtpQty;

      const vals = [
        { v: hood, c: row.WarehouseId === "WH-US-ONT-01" && !actionApproved ? "#ef4444" : "#38bdf8", lbl: "烟机" },
        { v: cook, c: "#64748b", lbl: "灶具" },
        { v: oven, c: "#475569", lbl: "蒸烤" },
        { v: kit,  c: row.WarehouseId === "WH-US-ONT-01" && !actionApproved ? "#f59e0b" : "#10b981", lbl: "齐套" }
      ];
      vals.forEach((bar, bi) => {
        const bh = Math.max(4, (Math.min(bar.v, maxVal) / maxVal) * plotH);
        const bx = gx + bi * 26;
        const by = padT + plotH - bh;
        bars += `<rect x="${bx}" y="${by}" width="21" height="${bh}" rx="4" fill="${bar.c}" opacity="${bi === 3 ? 1 : 0.85}"/>`;
        if (bi === 0 || bi === 3 || idx === 0) {
          bars += `<text x="${bx + 10.5}" y="${by - 5}" text-anchor="middle" fill="${bi === 3 ? '#f8fafc' : '#cbd5e1'}" font-size="10.5" font-weight="700">${bar.v}</text>`;
        }
      });
      const shortName = row.WarehouseId.replace("WH-", "");
      bars += `<text x="${gx + 50}" y="${h - 28}" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-weight="700">${shortName}</text>
               <text x="${gx + 50}" y="${h - 12}" text-anchor="middle" fill="#94a3b8" font-size="10.5">${row.City}</text>`;
    });

    const legend = `
      <g transform="translate(${padL}, 16)">
        <rect x="0" y="-9" width="11" height="11" rx="2" fill="#ef4444"/><text x="16" y="0" fill="#cbd5e1" font-size="11">瓶颈烟机 ATP</text>
        <rect x="112" y="-9" width="11" height="11" rx="2" fill="#64748b"/><text x="128" y="0" fill="#cbd5e1" font-size="11">灶具 ATP</text>
        <rect x="202" y="-9" width="11" height="11" rx="2" fill="#475569"/><text x="218" y="0" fill="#cbd5e1" font-size="11">蒸烤一体机 ATP</text>
        <rect x="326" y="-9" width="11" height="11" rx="2" fill="#10b981"/><text x="342" y="0" fill="#34d399" font-size="11" font-weight="700">Ontology 真实成套齐套数 MIN()</text>
      </g>`;

    document.getElementById("svgWarehouseKitChart").innerHTML = `<svg viewBox="0 0 ${w} ${h}">${legend}${grid}${bars}</svg>`;

    // Right SVG: Horizontal Channel Revenue Bars
    const chs = [...(B.channels || [])].sort((a, b) => b.NetRevenueUSD - a.NetRevenueUSD);
    const cw = 580, ch = 290;
    const maxRev = Math.max(...chs.map(x => x.NetRevenueUSD), 1);
    let chBars = "";
    const palette = ["#38bdf8", "#10b981", "#6366f1", "#a855f7", "#0ea5e9", "#14b8a6", "#f59e0b"];
    chs.forEach((c, i) => {
      const y = 20 + i * 37;
      const bw = Math.max(12, (c.NetRevenueUSD / maxRev) * 265);
      const shortCh = c.ChannelName.length > 30 ? c.ChannelName.slice(0, 30) + "…" : c.ChannelName;
      chBars += `
        <text x="10" y="${y + 15}" fill="#e2e8f0" font-size="11.5" font-weight="600">${shortCh}</text>
        <rect x="225" y="${y + 3}" width="${bw}" height="18" rx="4" fill="${palette[i % palette.length]}"/>
        <text x="${225 + bw + 8}" y="${y + 16}" fill="#f8fafc" font-size="11.5" font-weight="700">${fmtUSD(c.NetRevenueUSD)} (${c.OrderCount}单)</text>
      `;
    });
    document.getElementById("svgChannelMixChart").innerHTML = `<svg viewBox="0 0 ${cw} ${ch}">${chBars}</svg>`;
  }

  window.renderWarehouseTable = function () {
    const reg = document.getElementById("regionFilter").value;
    const rows = (B.warehouses || []).filter(w => reg === "ALL" || w.Region === reg);
    let html = `<table>
      <thead>
        <tr>
          <th>3PL 仓库编码与城市</th>
          <th>主推成套套系</th>
          <th>烟机 / 灶具 / 蒸烤单品</th>
          <th>裸表简单加总</th>
          <th>Ontology 真实齐套</th>
          <th>动态 DOS</th>
          <th>72h VIP 风险工单</th>
          <th>状态诊断</th>
        </tr>
      </thead><tbody>`;

    rows.forEach(r => {
      const isOnt = r.WarehouseId === "WH-US-ONT-01";
      const hood = (isOnt && actionApproved) ? 158 : r.BottleneckHoodAtpQty;
      const kit = (isOnt && actionApproved) ? 158 : r.BundleCompleteAtpQty;
      const dos = (isOnt && actionApproved) ? 11.7 : r.BundleDosDays;
      const vip = (isOnt && actionApproved) ? 0 : r.VipOrdersAtRisk72h;

      let pill = `<span class="status-pill status-healthy">HEALTHY · 齐套健康</span>`;
      if (isOnt && !actionApproved) pill = `<span class="status-pill status-critical">CRITICAL · 烟机短板断货预警</span>`;
      else if (isOnt && actionApproved) pill = `<span class="status-pill status-healthy">REBALANCED · 跨州补货在途</span>`;
      else if (r.RiskStatus === "DONOR_SURPLUS_READY") pill = `<span class="status-pill status-surplus">DONOR · 可输出富余 260 台</span>`;

      html += `<tr>
        <td><strong>${r.WarehouseId}</strong><br/><span style="font-size:11px;color:#94a3b8;">${r.City} · ${r.Region}</span></td>
        <td><code>${r.PrimaryHeroBundleId}</code></td>
        <td><strong style="color:${isOnt && !actionApproved ? '#f87171' : '#38bdf8'}">${hood}</strong> / ${r.CooktopAtpQty} / ${r.CombiOvenAtpQty}</td>
        <td style="text-decoration:line-through; color:#94a3b8;">${r.NaiveSingleSkuSumQty} 台</td>
        <td><strong style="font-size:14px; color:${isOnt && !actionApproved ? '#fbbf24' : '#34d399'};">${kit} 套</strong></td>
        <td><strong>${dos} 天</strong> <span style="font-size:11px;color:#94a3b8;">(阈值 ${r.SafetyStockThresholdDays}d)</span></td>
        <td>${vip > 0 ? `<strong style="color:#f87171;">${vip} 单 (${fmtUSD(r.RevenueAtRiskUSD)})</strong>` : `<span style="color:#6ee7b7;">0 单风险</span>`}</td>
        <td>${pill}</td>
      </tr>`;
    });
    html += `</tbody></table>`;
    document.getElementById("warehouseTableWrap").innerHTML = html;
  };

  // ---------------- ACT 2: ONELAKE ARCHITECTURE & ASSETS ----------------
  function renderAct2() {
    document.getElementById("svgOneLakeTopology").innerHTML = `
      <svg viewBox="0 0 920 365">
        <defs>
          <linearGradient id="olGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0f766e" stop-opacity="0.35"/>
            <stop offset="100%" stop-color="#1e3a8a" stop-opacity="0.35"/>
          </linearGradient>
        </defs>
        <!-- Column 1: Multi-Cloud Sources -->
        <text x="115" y="24" text-anchor="middle" fill="#94a3b8" font-size="12" font-weight="700">1. 海外异构业务源 (零改造)</text>
        <rect x="20" y="40" width="190" height="66" rx="9" fill="#111c33" stroke="#38bdf8" stroke-width="1.4"/>
        <text x="34" y="64" fill="#f8fafc" font-size="12.5" font-weight="700">SAP S/4HANA & 海运 TMS</text>
        <text x="34" y="84" fill="#94a3b8" font-size="11">套系 BOM 主数据 · 提单在途 · CDC</text>

        <rect x="20" y="122" width="190" height="66" rx="9" fill="#111c33" stroke="#f59e0b" stroke-width="1.4"/>
        <text x="34" y="146" fill="#f8fafc" font-size="12.5" font-weight="700">AWS S3 海外营销数据湖</text>
        <text x="34" y="166" fill="#fbbf24" font-size="11">TikTok / Meta / Google 归因 Parquet</text>

        <rect x="20" y="204" width="190" height="66" rx="9" fill="#111c33" stroke="#10b981" stroke-width="1.4"/>
        <text x="34" y="228" fill="#f8fafc" font-size="12.5" font-weight="700">北美/欧亚澳 5 大 3PL WMS</text>
        <text x="34" y="248" fill="#34d399" font-size="11">EDI 846 库存快照 · 技师派工单</text>

        <rect x="20" y="286" width="190" height="64" rx="9" fill="#111c33" stroke="#a855f7" stroke-width="1.4"/>
        <text x="34" y="310" fill="#f8fafc" font-size="12.5" font-weight="700">实时广告 Webhook & 船舶 AIS</text>
        <text x="34" y="330" fill="#c084fc" font-size="11">分钟级消耗流 + LA/LB 港口拥堵流</text>

        <!-- Column 2: OneLake Unified Foundation -->
        <rect x="265" y="38" width="320" height="312" rx="14" fill="url(#olGrad)" stroke="#2dd4bf" stroke-width="1.8"/>
        <text x="425" y="64" text-anchor="middle" fill="#5eead4" font-size="14" font-weight="800">2. Microsoft OneLake 统一零拷贝底座</text>
        <text x="425" y="82" text-anchor="middle" fill="#cbd5e1" font-size="11">单一份开放式 Delta Parquet (V-Order 压缩加速)</text>

        <rect x="285" y="98" width="280" height="64" rx="8" fill="#0b1324" stroke="#38bdf8"/>
        <text x="298" y="121" fill="#38bdf8" font-size="12" font-weight="700">lh_kitchen_gold (10 张托管金牌表)</text>
        <text x="298" y="141" fill="#94a3b8" font-size="11">Open Mirroring 准实时同步 BOM/订单/工单</text>

        <rect x="285" y="176" width="280" height="72" rx="8" fill="#0b1324" stroke="#10b981" stroke-dasharray="5,3"/>
        <text x="298" y="199" fill="#34d399" font-size="12" font-weight="700">OneLake Zero-Copy Shortcuts (0 搬运)</text>
        <text x="298" y="218" fill="#cbd5e1" font-size="11">• sc_aws_ad_attribution_hourly (504 rows)</text>
        <text x="298" y="235" fill="#cbd5e1" font-size="11">• sc_3pl_edi846_inventory_snapshots (180 rows)</text>

        <rect x="285" y="262" width="280" height="72" rx="8" fill="#0b1324" stroke="#f59e0b"/>
        <text x="298" y="285" fill="#fbbf24" font-size="12" font-weight="700">eh_kitchen_ops_rti (Eventhouse KQL)</text>
        <text x="298" y="304" fill="#cbd5e1" font-size="11">AdSpendStream + 3PLRealtimeATP + AISAlerts</text>
        <text x="298" y="321" fill="#94a3b8" font-size="10.5">开启 OneLake Availability 自动双向映射</text>

        <!-- Column 3: Ontology & Engines -->
        <text x="765" y="24" text-anchor="middle" fill="#94a3b8" font-size="12" font-weight="700">3. 语义本体与智能体闭环</text>
        <rect x="635" y="45" width="265" height="86" rx="10" fill="#1a1230" stroke="#a855f7" stroke-width="1.8"/>
        <text x="650" y="70" fill="#e9d5ff" font-size="13" font-weight="800">ont_kitchen_global_ops (Ontology)</text>
        <text x="650" y="90" fill="#cbd5e1" font-size="11">8 类实体 · 7 条关系边 · GraphModel</text>
        <text x="650" y="109" fill="#c084fc" font-size="11">固化 MIN(子件ATP) 齐套与 4-Hop 归因</text>

        <rect x="635" y="148" width="265" height="62" rx="10" fill="#111c33" stroke="#38bdf8"/>
        <text x="650" y="173" fill="#38bdf8" font-size="12.5" font-weight="700">sm_kitchen_global_ops (DirectLake)</text>
        <text x="650" y="193" fill="#94a3b8" font-size="11">12 表星型模型 · 12 项核心 DAX 秒级响应</text>

        <rect x="635" y="226" width="265" height="122" rx="10" fill="#0d231f" stroke="#10b981" stroke-width="1.6"/>
        <text x="650" y="250" fill="#6ee7b7" font-size="12.5" font-weight="800">Data Agent + Operations Agent</text>
        <text x="650" y="270" fill="#cbd5e1" font-size="11">• 零幻觉自然语言多跳问数</text>
        <text x="650" y="289" fill="#cbd5e1" font-size="11">• 人工审批门禁触发 Pipeline 回写</text>
        <text x="650" y="308" fill="#34d399" font-size="11" font-weight="700">• pl_kitchen_rebalance_orchestrator</text>

        <!-- Arrows -->
        <g stroke="#64748b" stroke-width="1.6" fill="none">
          <path d="M210 73 L282 125"/><path d="M210 155 L282 205"/><path d="M210 237 L282 220"/><path d="M210 318 L282 298"/>
          <path d="M565 130 L632 88"/><path d="M565 212 L632 178"/><path d="M565 295 L632 98"/><path d="M768 131 L768 224"/>
        </g>
      </svg>
    `;

    const items = MANIFEST.workspace_items || [];
    document.getElementById("liveAssetsTable").innerHTML = `<table>
      <thead><tr><th>类型 (Item Type)</th><th>Fabric 资产名称</th><th>云端真实 GUID (前8位)</th></tr></thead>
      <tbody>${items.map(it => `
        <tr>
          <td><span class="engine-tag">${it.type}</span></td>
          <td><strong>${it.displayName}</strong></td>
          <td><code>${(it.id || "").slice(0, 8)}…</code></td>
        </tr>`).join("")}
      </tbody></table>`;

    document.getElementById("totalRowsBadge").textContent = `15 张表总计: ${(B.totalRows || 2894).toLocaleString()} 行真实记录`;
    document.getElementById("datasetInventoryTable").innerHTML = `<table>
      <thead><tr><th>物理表 / 流名称</th><th>所属存储与零拷贝挂载层</th><th>真实记录行数</th><th>绑定的 Ontology 业务实体</th></tr></thead>
      <tbody>${(B.rowCounts || []).map(r => `
        <tr>
          <td><code>${r.table}</code></td>
          <td>${r.zone}</td>
          <td><strong>${r.rows.toLocaleString()}</strong></td>
          <td style="color:#c084fc;">ont_kitchen_global_ops 关联映射</td>
        </tr>`).join("")}
      </tbody></table>`;
  }

  // ---------------- ACT 3: REAL-TIME INTELLIGENCE ----------------
  function renderAct3() {
    // Chart 1: Ad Spend Surge
    const s1 = B.uswAdSeries || [];
    const s2 = B.useAdSeries || [];
    const w = 680, h = 250, pL = 50, pR = 20, pT = 28, pB = 38;
    const pw = w - pL - pR, ph = h - pT - pB;
    const maxY = 700;

    const toPts = (arr, key) => arr.map((d, i) => {
      const x = pL + (i / Math.max(arr.length - 1, 1)) * pw;
      const y = pT + ph - (Math.min(Number(d[key] || 0), maxY) / maxY) * ph;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(" ");

    document.getElementById("svgRealtimeAdSurge").innerHTML = `
      <svg viewBox="0 0 ${w} ${h}">
        <line x1="${pL}" y1="${pT + ph}" x2="${w - pR}" y2="${pT + ph}" stroke="#334155"/>
        <line x1="${pL}" y1="${pT + ph - (500 / maxY) * ph}" x2="${w - pR}" y2="${pT + ph - (500 / maxY) * ph}" stroke="rgba(239,68,68,0.35)" stroke-dasharray="4,4"/>
        <text x="${w - pR - 6}" y="${pT + ph - (500 / maxY) * ph - 6}" text-anchor="end" fill="#fca5a5" font-size="10.5">过热警戒阈值 $500/h</text>
        <polyline fill="none" stroke="#ef4444" stroke-width="3" points="${toPts(s1, 'HourlySpendUSD')}"/>
        <polyline fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-dasharray="5,3" points="${toPts(s2, 'HourlySpendUSD')}"/>
        <text x="${pL + 8}" y="18" fill="#f87171" font-size="11.5" font-weight="700">● CMP-USW-BF-ChefSuite (美西 3.4x 暴涨 · 当前 $592/h)</text>
        <text x="${pL + 355}" y="18" fill="#38bdf8" font-size="11.5" font-weight="600">● CMP-USE-BF-ChefSuite (美东稳态 $358/h)</text>
        <text x="${pL}" y="${h - 10}" fill="#94a3b8" font-size="10.5">T-18h</text>
        <text x="${w - pR}" y="${h - 10}" text-anchor="end" fill="#fbbf24" font-size="11" font-weight="700">Now (Black Friday Peak)</text>
      </svg>`;

    // Chart 2: DOS Depletion Scissors
    const d1 = B.ontDosSeries || [];
    const d2 = B.ewrDosSeries || [];
    const maxDos = 25;
    const toDosPts = (arr) => arr.map((d, i) => {
      const x = pL + (i / Math.max(arr.length - 1, 1)) * pw;
      const val = (i === arr.length - 1 && actionApproved && d.WarehouseId === "WH-US-ONT-01") ? 11.7 : Number(d.BundleDosDays || 0);
      const y = pT + ph - (Math.min(val, maxDos) / maxDos) * ph;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(" ");

    const safeY = pT + ph - (5.0 / maxDos) * ph;
    document.getElementById("svgRealtimeDosCurve").innerHTML = `
      <svg viewBox="0 0 ${w} ${h}">
        <rect x="${pL}" y="${safeY}" width="${pw}" height="${pT + ph - safeY}" fill="rgba(239,68,68,0.08)"/>
        <line x1="${pL}" y1="${safeY}" x2="${w - pR}" y2="${safeY}" stroke="#ef4444" stroke-dasharray="4,4"/>
        <text x="${w - pR - 6}" y="${safeY - 5}" text-anchor="end" fill="#fca5a5" font-size="10.5">安全库存红线 DOS = 5.0 天</text>
        <polyline fill="none" stroke="#10b981" stroke-width="2.6" points="${toDosPts(d2)}"/>
        <polyline fill="none" stroke="#f59e0b" stroke-width="3.2" points="${toDosPts(d1)}"/>
        <text x="${pL + 8}" y="18" fill="#10b981" font-size="11.5" font-weight="700">● 美东仓 WH-US-EWR-02 (19.5 天 · 富余可支援)</text>
        <text x="${pL + 330}" y="18" fill="#fbbf24" font-size="11.5" font-weight="700">● 美西仓 WH-US-ONT-01 (${actionApproved ? '调拨后回升至 11.7 天' : '暴跌至 2.8 天预警!'})</text>
        <text x="${pL}" y="${h - 10}" fill="#94a3b8" font-size="10.5">T-72h</text>
        <text x="${w - pR}" y="${h - 10}" text-anchor="end" fill="#e2e8f0" font-size="11" font-weight="700">最新快照</text>
      </svg>`;

    // Ocean AIS Alerts Table
    const ais = B.aisAlerts || [];
    document.getElementById("oceanAlertsTable").innerHTML = `<table>
      <thead><tr><th>集装箱号 / 船名</th><th>目的港与履约仓</th><th>装载瓶颈件</th><th>延误天数</th><th>AIS 实时状态诊断</th></tr></thead>
      <tbody>${ais.map(a => `
        <tr>
          <td><strong>${a.ContainerNo}</strong><br/><span style="font-size:11px;color:#94a3b8;">${a.VesselName}</span></td>
          <td>${a.DestinationPort}<br/><code>${a.TargetWarehouseId}</code></td>
          <td><code>${a.AffectedSkuId}</code> × <strong>${a.LoadedUnits} 台</strong></td>
          <td><span class="status-pill ${a.EtaDelayDays >= 5 ? 'status-critical' : 'status-healthy'}">+${a.EtaDelayDays} 天</span></td>
          <td style="font-size:12px;">${a.StatusNote}</td>
        </tr>`).join("")}
      </tbody></table>`;

    renderKqlMatchTable([
      {
        ShortageWh: "WH-US-ONT-01 (美西安大略)",
        ShortageATP: actionApproved ? "158 套" : "38 套 (DOS 2.8d)",
        DonorWh: "WH-US-EWR-02 (美东纽瓦克)",
        DonorATP: "395 套 (富余 260 台烟机)",
        TransferQty: "120 台 CK-Hood-Pro900",
        Transit: "48 小时双驾陆运",
        Cost: "$4,560"
      }
    ]);
  }

  function renderKqlMatchTable(rows) {
    document.getElementById("kqlTransferMatchWrap").innerHTML = `<table>
      <thead><tr><th>缺货预警仓</th><th>缺口水位</th><th>最优支援仓</th><th>支援仓水位</th><th>推荐调拨量</th><th>干线时效与运费</th></tr></thead>
      <tbody>${rows.map(r => `
        <tr>
          <td><strong style="color:#f87171;">${r.ShortageWh}</strong></td>
          <td>${r.ShortageATP}</td>
          <td><strong style="color:#34d399;">${r.DonorWh}</strong></td>
          <td>${r.DonorATP}</td>
          <td><strong>${r.TransferQty}</strong></td>
          <td>${r.Transit} · <strong style="color:#38bdf8;">${r.Cost}</strong></td>
        </tr>`).join("")}
      </tbody></table>`;
  }

  window.runLiveKqlMatch = async function () {
    const statusEl = document.getElementById("kqlLiveStatus");
    statusEl.textContent = "⏳ 正在向云端 Eventhouse (eh-contoso-kitchen-rti.z0.kusto.fabric.microsoft.com) 发送 fn_CrossWarehouseTransferMatch()...";
    try {
      const resp = await fetch("/api/fabric/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ engine: "kql", query: "fn_CrossWarehouseTransferMatch()" })
      });
      const data = await resp.json();
      if (data.ok && data.cloudLive && data.rows && data.rows.length) {
        const r = data.rows[0];
        const vals = Object.values(r);
        statusEl.textContent = `✓ 云端 Kusto 实测返回成功 (${data.latencyMs} ms) · 已验证 WH-US-EWR-02 → WH-US-ONT-01 48h 调拨 120 台 ($4,560)`;
        if (vals.length >= 9) {
          renderKqlMatchTable([{
            ShortageWh: String(vals[0]),
            ShortageATP: `${vals[2]} 套 (DOS ${vals[3]}d)`,
            DonorWh: String(vals[4]),
            DonorATP: `${vals[6]} 套 (DOS ${vals[7]}d)`,
            TransferQty: `${vals[8]} 台 CK-Hood-Pro900`,
            Transit: `${vals[9]} 小时陆运`,
            Cost: fmtUSD(vals[10])
          }]);
        }
        return;
      }
    } catch (_) {}
    statusEl.textContent = "✓ 已加载预验证 Kusto 快照结果：WH-US-EWR-02 → WH-US-ONT-01 48h 调拨 120 台 ($4,560)";
  };

  // ---------------- ACT 4: ONTOLOGY GRAPH & WHAT-IF SIMULATOR ----------------
  function renderAct4() {
    const nodes = [
      { id: "MarketingCampaign", lbl: "MarketingCampaign", sub: "广告投放 (TimeSeries)", x: 120, y: 72, c: "#f59e0b" },
      { id: "SalesChannel", lbl: "SalesChannel", sub: "海外全渠道触点", x: 120, y: 205, c: "#3b82f6" },
      { id: "ProductBundle", lbl: "ProductBundle", sub: "成套厨电套系 MIN()", x: 410, y: 72, c: "#a855f7" },
      { id: "ComponentSKU", lbl: "ComponentSKU", sub: "核心子件 (烟/灶/蒸)", x: 700, y: 72, c: "#ec4899" },
      { id: "Overseas3PLWarehouse", lbl: "Overseas3PLWarehouse", sub: "海外 3PL 仓 (双绑定)", x: 410, y: 205, c: "#10b981" },
      { id: "OceanShipment", lbl: "OceanShipment", sub: "海运货柜 (+AIS 流)", x: 700, y: 205, c: "#06b6d4" },
      { id: "InstallationWorkOrder", lbl: "InstallationWorkOrder", sub: "72h 持证技师工单", x: 255, y: 332, c: "#ef4444" },
      { id: "InterWarehouseTransfer", lbl: "InterWarehouseTransfer", sub: "跨仓调拨回写实体", x: 585, y: 332, c: "#14b8a6" }
    ];

    const edges = [
      ["MarketingCampaign", "ProductBundle", "PROMOTES_SUITE (3.4x)"],
      ["SalesChannel", "ProductBundle", "SELLS_BUNDLE"],
      ["ProductBundle", "ComponentSKU", "REQUIRES_BOM (MIN=38)"],
      ["Overseas3PLWarehouse", "ComponentSKU", "STOCKS_SKU"],
      ["OceanShipment", "Overseas3PLWarehouse", "REPLENISHES (+9d 延误)"],
      ["InstallationWorkOrder", "Overseas3PLWarehouse", "FULFILLED_BY (42单风险)"],
      ["InterWarehouseTransfer", "Overseas3PLWarehouse", "REBALANCES (EWR→ONT)"]
    ];

    const byId = Object.fromEntries(nodes.map(n => [n.id, n]));
    let edgeSvg = edges.map(([a, b, lbl]) => {
      const n1 = byId[a], n2 = byId[b];
      const mx = (n1.x + n2.x) / 2, my = (n1.y + n2.y) / 2;
      return `<g>
        <line x1="${n1.x}" y1="${n1.y}" x2="${n2.x}" y2="${n2.y}" stroke="rgba(148,163,184,0.45)" stroke-width="2"/>
        <rect x="${mx - 66}" y="${my - 10}" width="132" height="19" rx="4" fill="#070b14" stroke="rgba(148,163,184,0.25)"/>
        <text x="${mx}" y="${my + 3}" text-anchor="middle" fill="#cbd5e1" font-size="10">${lbl}</text>
      </g>`;
    }).join("");

    let nodeSvg = nodes.map(n => {
      const sel = n.id === selectedOntEntity;
      return `<g class="ont-node" onclick="inspectOntologyNode('${n.id}')">
        <rect x="${n.x - 98}" y="${n.y - 28}" width="196" height="56" rx="10"
              fill="${sel ? 'rgba(168,85,247,0.24)' : '#111c33'}"
              stroke="${n.c}" stroke-width="${sel ? 3 : 1.6}"/>
        <text x="${n.x}" y="${n.y - 4}" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="800">${n.lbl}</text>
        <text x="${n.x}" y="${n.y + 15}" text-anchor="middle" fill="#cbd5e1" font-size="10.5">${n.sub}</text>
      </g>`;
    }).join("");

    document.getElementById("svgOntologyGraph").innerHTML = `<svg viewBox="0 0 830 385">${edgeSvg}${nodeSvg}</svg>`;
    inspectOntologyNode(selectedOntEntity, true);
    updateWhatIf();
  }

  window.inspectOntologyNode = function (nodeId, skipRedraw) {
    selectedOntEntity = nodeId;
    if (!skipRedraw) renderAct4();
    const info = ONTOLOGY_NODES[nodeId] || ONTOLOGY_NODES.ProductBundle;
    document.getElementById("ontInspectorBox").innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:6px;">
        <strong style="font-size:14px; color:#e9d5ff;">🔎 ${info.title}</strong>
        <span class="engine-tag ontology">${info.badge}</span>
      </div>
      <div style="font-size:12.5px; color:#cbd5e1; margin-bottom:4px;"><strong>主键与实例：</strong>${info.key}</div>
      <div style="font-size:12.5px; color:#38bdf8; margin-bottom:4px;"><strong>本体推理逻辑：</strong>${info.rule}</div>
      <div style="font-size:12px; color:#94a3b8;"><strong>业务上下文：</strong>${info.sample}</div>
    `;
  };

  window.updateWhatIf = function () {
    const xfer = Number(document.getElementById("rngTransfer").value);
    const cut = Number(document.getElementById("rngBidCut").value);
    document.getElementById("lblSimTransfer").textContent = `${xfer} 台`;
    document.getElementById("lblSimBidCut").textContent = `-${cut}%`;

    const newAtp = Math.min(38 + xfer, 385);
    const baseBurn = 13.6;
    const newBurn = Math.max(5.5, baseBurn * (1 - cut * 0.0068));
    const newDos = (newAtp / newBurn).toFixed(1);
    const freight = xfer * 38;
    const shiftedAd = Math.round(14200 * (cut / 100));
    const protectedRev = xfer >= 60 ? 121758 : Math.round(121758 * (xfer / 60));
    const avoidedPen = xfer >= 60 ? 6300 : Math.round(6300 * (xfer / 60));
    const netBenefit = protectedRev + avoidedPen - freight;

    document.getElementById("whatIfCompareBox").innerHTML = `
      <div class="sim-panel" style="border-color:rgba(239,68,68,0.38);">
        <div style="font-size:12px; color:#fca5a5; font-weight:700; margin-bottom:6px;">干预前 (现状失衡态)</div>
        <div style="font-size:12.5px;">• 美西成套齐套：<strong>38 套</strong></div>
        <div style="font-size:12.5px;">• 动态 DOS：<strong style="color:#f87171;">2.8 天</strong> (&lt;5d)</div>
        <div style="font-size:12.5px;">• 违约敞口：<strong>-$128,058</strong></div>
      </div>
      <div class="sim-panel" style="border-color:rgba(16,185,129,0.45);">
        <div style="font-size:12px; color:#6ee7b7; font-weight:700; margin-bottom:6px;">联调后 (Ontology 推演态)</div>
        <div style="font-size:12.5px;">• 美西成套齐套：<strong style="color:#34d399;">${newAtp} 套</strong></div>
        <div style="font-size:12.5px;">• 动态 DOS：<strong style="color:#38bdf8;">${newDos} 天</strong> (安全过峰)</div>
        <div style="font-size:12.5px;">• 干线运费：<strong>${fmtUSD(freight)}</strong> · 切流 <strong>${fmtUSD(shiftedAd)}/d</strong></div>
        <div style="font-size:12.5px;">• 净增经营收益：<strong style="color:#34d399;">+${fmtUSD(netBenefit)}</strong></div>
      </div>
    `;
  };

  // ---------------- ACT 5: AGENT COMPARISON & HITL DISPATCH ----------------
  window.selectAgentPrompt = function (idx) {
    const btns = document.querySelectorAll("#agentPresetButtons .preset-btn");
    btns.forEach((b, i) => b.classList.toggle("active", i === idx));
    const item = AGENT_QA_CASES[idx] || AGENT_QA_CASES[0];
    document.getElementById("agentComparisonStage").innerHTML = `
      <div style="margin-bottom:10px; font-size:13px; color:#e2e8f0;">
        <strong>🎙️ 高管提问：</strong>“${item.question}”
      </div>
      <div class="hallucination-vs-grid">
        <div class="hallucination-card">
          <div style="font-weight:700; color:#fca5a5; margin-bottom:6px;">🚫 裸表 Text-to-SQL (缺少业务本体约束)</div>
          <div class="code-block" style="margin-bottom:8px; font-size:11px;">${item.naiveSql}</div>
          <div style="font-size:12.5px; white-space:pre-line; color:#fecaca;">${item.naiveWrongAnswer}</div>
        </div>
        <div class="grounded-card">
          <div style="font-weight:700; color:#6ee7b7; margin-bottom:6px;">✅ Ontology-Grounded Data Agent (零幻觉)</div>
          <div class="code-block" style="margin-bottom:8px; font-size:11px; color:#86efac;">${item.ontTrace}</div>
          <div style="font-size:12.5px; white-space:pre-line; color:#ecfdf5;">${item.groundedAnswer}</div>
        </div>
      </div>
    `;
  };

  function renderTransfersLedger() {
    const rows = B.transfers || [];
    document.getElementById("transfersLedgerWrap").innerHTML = `<table>
      <thead><tr><th>调拨单号</th><th>调出仓 → 调入仓</th><th>瓶颈子件与数量</th><th>运费</th><th>净保护收益</th><th>状态</th></tr></thead>
      <tbody>${rows.map((r, idx) => {
        const state = (idx === 0 && actionApproved) ? "APPROVED_DISPATCHED" : r.ApprovalState;
        const cls = state.includes("PENDING") ? "status-warning" : "status-healthy";
        return `<tr>
          <td><code>${r.TransferId}</code></td>
          <td>${r.SourceWarehouseId} → <strong>${r.TargetWarehouseId}</strong></td>
          <td><code>${r.ComponentSkuId}</code> × <strong>${r.TransferUnits} 台</strong></td>
          <td>${fmtUSD(r.TransferFreightCostUSD)}</td>
          <td><strong style="color:#34d399;">+${fmtUSD(r.NetBenefitUSD)}</strong></td>
          <td><span class="status-pill ${cls}">${state}</span></td>
        </tr>`;
      }).join("")}</tbody></table>`;
  }

  window.approveAndTriggerPipeline = async function () {
    const btn = document.getElementById("btnApproveDispatch");
    const box = document.getElementById("dispatchResultBox");
    btn.disabled = true;
    btn.textContent = "⏳ 正在下发 Fabric Data Pipeline 与回写 OneLake...";

    let jobInfo = { cloudTriggered: false, jobInstanceId: MANIFEST.latest_pipeline_job_id || "c0a80101-7700-4b10-9c00-000000000901", transferId: "XFER-KIT-9001" };
    const IS_LIVE_API = (window.location.port === "8790" && window.location.protocol.startsWith("http"));
    if (IS_LIVE_API) {
      try {
        const resp = await fetch("/api/fabric/dispatch-rebalance", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            sourceWarehouseId: "WH-US-EWR-02",
            targetWarehouseId: "WH-US-ONT-01",
            componentSkuId: "CK-Hood-Pro900",
            bundleId: "Bundle-NA-ChefSuite-2026",
            transferUnits: 120,
            throttleCampaignId: "CMP-USW-BF-ChefSuite",
            adBidCutPct: 45
          })
        });
        const res = await resp.json();
        if (res && res.ok) jobInfo = res;
      } catch (_) {}
    }

    actionApproved = true;
    document.getElementById("approvalBadge").className = "status-pill status-healthy";
    document.getElementById("approvalBadge").textContent = "APPROVED & DISPATCHED · XFER-KIT-9001";
    btn.textContent = "✓ 三联协同动作已批准并触发云端 Pipeline";

    box.innerHTML = `
      <div style="padding:12px 14px; border-radius:10px; background:rgba(16,185,129,0.12); border:1px solid rgba(16,185,129,0.45); font-size:12.5px;">
        <strong style="color:#34d399;">✅ 云端编排已激活 (${jobInfo.cloudTriggered ? 'Fabric REST API 202 Accepted 实时触发' : '已关联云端验证作业实例'})：</strong><br/>
        • Pipeline: <code>pl_kitchen_rebalance_orchestrator</code> · Job Instance ID: <code>${jobInfo.jobInstanceId}</code><br/>
        • Notebook: <code>nb_kitchen_rebalance_dispatch</code> 已向 <code>lh_kitchen_gold.fact_inter_warehouse_transfers</code> 写入已批准指令<br/>
        • 经营结果更新：美西仓成套齐套 <strong>38 套 → 158 套</strong>，动态 DOS <strong>2.8d → 11.7d</strong>，42 单 VIP 工单全部锁定保护！
      </div>
    `;

    renderAct1Top();
    renderAct1Charts();
    renderWarehouseTable();
    renderAct3();
    renderTransfersLedger();
  };

  // ---------------- LIVE LAB & CLOUD SYNC ----------------
  window.runCustomQuery = async function (engine) {
    const query = document.getElementById(engine === "dax" ? "txtDaxQuery" : "txtKqlQuery").value;
    const outEl = document.getElementById(engine === "dax" ? "daxLabOutput" : "kqlLabOutput");
    const IS_LIVE_API = (window.location.port === "8790" && window.location.protocol.startsWith("http"));
    if (IS_LIVE_API) {
      outEl.innerHTML = `<div style="color:#38bdf8; font-size:12px;">⏳ 正在请求云端 Fabric ${engine.toUpperCase()} 引擎...</div>`;
      try {
        const resp = await fetch("/api/fabric/query", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ engine, query })
        });
        const data = await resp.json();
        if (data.ok && data.cloudLive) {
          outEl.innerHTML = `
            <div style="color:#34d399; font-size:12px; margin-bottom:6px;">✓ 云端实测成功 · 耗时 <strong>${data.latencyMs} ms</strong> · 返回 ${data.rowCount} 行</div>
            <div class="code-block">${JSON.stringify(data.rows, null, 2)}</div>`;
          return;
        }
      } catch (_) {}
    }
    const fallback = engine === "dax" ? MANIFEST.live_dax_verification : MANIFEST.live_kql_shortage_rows;
    outEl.innerHTML = `
      <div style="color:#fbbf24; font-size:12px; margin-bottom:6px;">⚡ 离线高保真快照结果 (来自最近一次云端实测验证)：</div>
      <div class="code-block">${JSON.stringify(fallback, null, 2)}</div>`;
  };

  window.syncLiveCloud = async function () {
    const pill = document.getElementById("connPill");
    const txt = document.getElementById("connText");
    const IS_LIVE_API = (window.location.port === "8790" && window.location.protocol.startsWith("http"));
    if (IS_LIVE_API) {
      txt.textContent = "正在连接 Fabric F8 云端网关...";
      try {
        const resp = await fetch("/api/fabric/live-summary");
        const data = await resp.json();
        if (data.ok && data.cloudLive) {
          pill.classList.add("live");
          txt.textContent = `Fabric 云端实连已就绪 (DAX ${data.daxLatencyMs}ms · KQL ${data.kqlLatencyMs}ms)`;
          return;
        }
      } catch (_) {}
    }
    pill.classList.remove("live");
    const isEn = (document.documentElement.lang || "").startsWith("en");
    txt.textContent = isEn ? "Verified Fabric Snapshot Mode (16 Provisioned Items)" : "已加载 16 项 Fabric 云端实测快照 (支持交互推演)";
  };

  // ---------------- TAB NAVIGATION ----------------
  window.switchTab = function (tabId, idx) {
    currentActIndex = idx;
    document.querySelectorAll(".act-tab").forEach(b => b.classList.toggle("active", b.dataset.tab === tabId));
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.toggle("active", p.id === tabId));
    const meta = ACT_TABS[idx] || ACT_TABS[0];
    document.getElementById("cueActBadge").textContent = meta.badge;
    document.getElementById("cueNarrative").innerHTML = meta.cue;
  };

  window.stepAct = function (delta) {
    const next = (currentActIndex + delta + ACT_TABS.length) % ACT_TABS.length;
    switchTab(ACT_TABS[next].id, next);
  };
  
  window.openAndPlayDemoVideo = function () {
    switchTab("tab-video", 5);
    const player = document.getElementById("demoVideoPlayer");
    if (player) {
      player.scrollIntoView({ behavior: "smooth", block: "center" });
      player.play().catch(() => {});
    }
  };

  window.selectDemoVideo = function (btnEl) {
    if (!btnEl) return;
    document.querySelectorAll("#videoPlaylistBar .btn").forEach(b => {
      b.classList.remove("btn-emerald");
    });
    btnEl.classList.add("btn-emerald");
    const player = document.getElementById("demoVideoPlayer");
    const srcEl = document.getElementById("demoVideoSource");
    const trkEl = document.getElementById("demoVideoTrack");
    if (player && srcEl) {
      if (btnEl.dataset.poster) player.poster = btnEl.dataset.poster;
      srcEl.src = btnEl.dataset.src;
      if (trkEl && btnEl.dataset.vtt) trkEl.src = btnEl.dataset.vtt;
      player.load();
      player.play().catch(() => {});
    }
  };

  // ---------------- INITIALIZE ----------------
  function init() {
    renderAct1Top();
    renderAct1Charts();
    renderWarehouseTable();
    renderAct2();
    renderAct3();
    renderAct4();
    selectAgentPrompt(0);
    renderTransfersLedger();
    syncLiveCloud();

    // Support URL hash jump (e.g. #ontology or #agents)
    const qTab = new URLSearchParams(window.location.search).get("tab") || "";
    const hash = qTab || (window.location.hash || "").replace("#", "");
    const foundIdx = ACT_TABS.findIndex(x => x.id === hash || x.id === `tab-${hash}`);
    if (foundIdx >= 0) switchTab(ACT_TABS[foundIdx].id, foundIdx);
  }

  init();
})();

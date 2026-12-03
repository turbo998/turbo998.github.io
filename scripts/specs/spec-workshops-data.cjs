'use strict';
const { stage: s, entry } = require('./policy.cjs');

const DATA_SPECS = {
  'workshops/data-lab/index': entry(
    'data-infra',
    'Enterprise Lakehouse & AI Platform Workbench · Microsoft Fabric vs Databricks, Snowflake, BigQuery & AWS',
    '企业数据湖仓与 AI 平台选型工作台 · Microsoft Fabric 与 Databricks、Snowflake、GCP、AWS 五方对比',
    [
      s('STORAGE & FORMAT', '开放表格式与零拷贝底座', 'OneLake Delta / Iceberg Interop', 'OneLake 开放表格式与跨引擎互操作', 'Compares shared Delta Parquet, UniForm/XTable metadata translation & cross-cloud egress taxes', '对比开放湖仓单份存储多引擎共享、Delta/Iceberg 元数据互译与跨云数据出网成本', 'federates governance', '统一目录与权限治理'),
      s('CATALOG & SECURITY', '元数据目录与行级安全', 'OneLake Security, Purview & Unity Catalog', '目录镜像同步、行列级权限与血缘审计', 'Evaluates fine-grained RLS/CLS consistency across SQL, Spark, BI & AI retrieval planes', '核验跨 Spark 批流加工、数据仓库、BI 报表与智能体检索的统一行列级权限继承边界', 'powers AI/ontology', '绑定语义本体与智能体'),
      s('SEMANTIC & AGENT', '业务语义层与数据智能体', 'Fabric IQ Ontology vs AI/BI Genie vs Cortex', '业务实体本体建模对比自然语言 SQL 与智能体', 'Tests multi-table join accuracy, business metric lock & write-back operational triggers', '对比语义模型/本体驱动的业务指标一致性、多表归因准确率及向下游系统回写执行能力', 'models TCO', '测算容量与按量成本'),
      s('FINOPS & COEXIST', '容量池化计费与共生模式', 'Pooled F-SKU CU vs DBU / Credits & Zero-Copy', '容量池化对比按计算计费及双平台零拷贝架构', 'Quantifies Fabric-native vs Databricks+Fabric Mirroring+Direct Lake hybrid TCO', '定量推演全栈原生模式与“Databricks 重加工 + Fabric 镜像零拷贝 BI/M365 消费”共生总成本')
    ],
    [
      ['Coexistence Beats Rip-and-Replace Migration', '零拷贝共生往往优于高风险推倒重迁', 'Mirrored Azure Databricks Catalogs + Power BI Direct Lake eliminate duplicate ETL and BI compute.', '通过目录镜像与 Direct Lake 直读共享 Delta 表，无需搬运数据即可打通重度算法加工与商业智能消费。'],
      ['Semantic Layer Governs Text-to-SQL Accuracy', '统一业务语义层是消除智能体口径幻觉的关键', 'Raw table schemas fail on enterprise KPIs; bind agents to Fabric IQ Ontology or curated Genie spaces.', '直接对裸物理表生成 SQL 极易算错毛利与库存口径，必须前置语义指标定义与实体关系约束。'],
      ['Include BI & Egress in 3-Year Lakehouse TCO', '三年平台 TCO 须计入报表消费与跨区流量费', 'Comparing raw Spark compute alone misses downstream BI import refreshes and M365 integration costs.', '仅对比批处理单价会遗漏下游高频看板刷新算力消耗与跨平台数据同步链路维护成本。']
    ]
  ),
  'workshops/data-lab/demos/diamond-hub': entry(
    'data-infra',
    'Diamond Enterprise PoC Suite · Shared Entra SSO, Microsoft Fabric, Azure Databricks & M365 Integration',
    'Diamond 企业级架构演示总台 · 统一 Entra 身份、Fabric、Databricks 与 M365 协同架构',
    [
      s('IDENTITY & TENANT', '统一身份与演示租户层', 'Entra ID OBO / B2B & Row-Level Personas', 'Entra 身份透传、B2B 直连与多角色数据隔离', 'Single tenant hosting HQ executive, regional director & cold-chain ops personas with live RLS', '单套企业级环境支持总部高管、大区负责人与一线运营多角色切换及行级数据脱敏核验', 'routes scenarios', '分发三大行业沙盘'),
      s('SCENARIO 01 · FABRIC', '场景一 · 全栈原生湖仓', 'Consumer Electronics Channel IQ ($135M Sell-In)', '消费电子全球渠道控制塔（OneLake + Eventhouse + IQ）', 'SAP/POS/shipping ingestion, 48h stockout KQL alert, 10-entity Ontology & Operations Agent', '融合进销存与海运遥测、实时断货预警、十实体业务本体推演与双智能体自动调拨回写', 'coexists with', '衔接双平台零拷贝场景'),
      s('SCENARIO 02 · HYBRID', '场景二 · 双平台零拷贝共生', 'Zava Cold-Chain (Databricks × Fabric)', 'Zava 生鲜冷链（Unity Catalog 镜像 + Direct Lake）', 'Databricks Medallion 24,024→24,000 quality gate + Genie root cause + 0-DBU Power BI Direct Lake', 'Databricks 完成冷链清洗与异常追因，经目录镜像直供 Fabric 零计算开销秒级消费', 'extends to AI ops', '拓展至脱敏智能运营'),
      s('SCENARIO 03 · AI OPS', '场景三 · 隐私脱敏与智能体护栏', 'Aether Travel Retail (Genie + Agent Bricks)', '寰宇国际旅购（源端零明文网关 + 促销配额护栏）', 'Edge GTR_OID_* tokenization, NOR margin waterfall, Genie NL2SQL & ¥1.38M promo guardrail', '源端网关完成旅客敏感信息不可逆令牌化，支撑航线净营收分析与促销预算硬护栏审批')
    ],
    [
      ['Architecture-Matched Workload Placement', '按客户既有技术栈选择原生或共生演示路径', 'Demonstrate Fabric-native for M365-centric accounts and zero-copy mirroring for Databricks accounts.', '面向轻中度分析与办公协同客户展示原生一体架构，面向重度 Spark 存量客户展示零拷贝共生架构。'],
      ['End-to-End Read-Reason-Act Loop', '打通“实时感知—归因推演—受控回写”全链路', 'Moves beyond passive dashboards into ontology-grounded simulation and human-approved write-back.', '超越静态历史报表，完整呈现异常实时检测、跨实体毛利影响测算与带护栏的业务动作下发。'],
      ['Production-Grade Identity & PII Hygiene', '在演示阶段即落实生产级身份透传与脱敏规范', 'Uses Entra OBO, dynamic data masking, and gateway tokenization rather than hardcoded admin keys.', '全程展示按用户身份收敛的数据可见范围与跨境/隐私令牌化方案，直接回应安全架构师质询。']
    ]
  ),
  'workshops/diamond-demos/contoso-fabric/index': entry(
    'data-infra',
    'Consumer Electronics Global Operations × Microsoft Fabric · OneLake, Eventhouse KQL, Fabric IQ Ontology & Dual Agents',
    '消费电子全球全渠道经营控制塔 · OneLake 零拷贝、Eventhouse 实时预警、Fabric IQ 本体与双智能体协同',
    [
      s('INGEST & ONELAKE', '全渠道接入与零拷贝存储', 'SAP Sell-In + 36 Partner POS + AIS Telemetry', '全球进销存（$135.33M）与海运流汇聚 OneLake', 'Zero-copy shortcuts unify distributor ERP, OMO retail Sell-Out ($108.95M) & vessel ETA streams', '通过零拷贝快捷方式打通 36 家海外渠道进销存与集装箱船期流，消除多区数据孤岛', 'streams KQL alerts', '触发实时流式预警'),
      s('REAL-TIME IQ', '实时流计算与断货侦测', 'Eventhouse KQL & Activator (48h Rescue)', 'Eventhouse 毫秒级库存消耗监控与黑五断货预警', 'Detects North America Black Friday velocity spike & port delay 48h before shelf stockout', '实时比对门店动销斜率与到港延误，提前 48 小时锁定北美大屏机型黑五断货敞口', 'grounds ontology', '映射业务语义本体'),
      s('FABRIC IQ ONTOLOGY', '十实体业务语义本体', '10-Entity Graph & Rebate/Margin Rules', '渠道伙伴—机型—仓库—返利十实体关系图谱', 'Unifies sell-through KPIs, channel tier rebates & transfer freight cost into one semantic model', '将渠道等级返利、跨仓调拨运费与保价条款固化为统一业务本体，杜绝多部门指标打架', 'orchestrates agents', '驱动双智能体推演回写'),
      s('DUAL AGENTS & BI', '智能体归因与受控调拨回写', 'Data Agent + Operations Agent ($582K Saved)', '数据归因问答、调拨方案寻优与 Teams 审批回写', 'Simulates inter-warehouse reallocation saving $582K gross margin with human-in-the-loop sign-off', '自动比选跨仓紧急调拨与空运补货净毛利收益（挽回 $582K），经业务负责人确认后回写执行')
    ],
    [
      ['Unify Sell-In ERP With Real-Time Sell-Out Velocity', '打通账面出货与终端真实动销的时间差盲区', 'Combining distributor ERP shortcuts with Eventhouse POS/AIS streams exposes hidden stockout risk.', '将静态渠道分销账面库存与终端实时流速、海运延误联动，化解“账面有货、门店断货”困局。'],
      ['Ontology Prevents Hallucinated Rebate Math', '业务本体锁死复杂渠道返利与净毛利计算口径', 'Agents query governed semantic relationships instead of guessing multi-table ERP join keys.', '智能体基于受控实体图谱与度量公式推理，确保毛利测算准确计入阶梯返利与调拨物流损耗。'],
      ['Closed-Loop Action With Explicit Approval Gate', '分析结论直连可审计的业务审批与系统回写', 'Operations Agent drafts executable transfer orders in Teams while preserving human authorization.', '从异常告警直接生成带损益测算的调拨工单草案，兼顾分钟级响应速度与财务授权合规。']
    ]
  ),
  'workshops/data-lab/demos/contoso-fabric/playbook': entry(
    'data-infra',
    'Consumer Electronics × Microsoft Fabric Dual-Screen SA Playbook · Presenter Script, Checkpoints & Q&A',
    '消费电子全球运营 × Microsoft Fabric 双屏演示手册 · 角色切换节奏、架构核验检查点与客户质询应答',
    [
      s('SCREEN A · BUSINESS', '左屏 · 业务高管叙事流', 'HQ Executive → NA Regional GM Journey', '全球经营总览到北美黑五断货救援的业务视角', 'Anchors on $135.33M Sell-In, OMO Sell-Out gap & $582K Black Friday margin rescue story', '从全球渠道库存健康度切入，聚焦北美大促断货风险与跨仓调拨挽回毛利的业务闭环', 'synchronizes with', '双屏同步映射底层机制'),
      s('SCREEN B · PLATFORM', '右屏 · 平台架构核验流', 'OneLake · Eventhouse · Ontology · Direct Lake', '逐幕对照底层存储、KQL 流处理与语义本体实现', 'Shows live Delta tables, KQL query latency, 10-entity graph lineage & RLS persona switching', '实时展示底层零拷贝表结构、流式规则触发、本体关系血缘及不同角色的行级权限过滤效果', 'addresses CTO Q&A', '回应技术负责人深潜'),
      s('OBJECTION MATRIX', '核心技术质询应答策略', 'SAP Integration, Latency, Governance & CU Cost', '异构 ERP 接入、实时性边界、权限与容量测算应答', 'Covers SAP BW/HANA mirroring, Direct Lake fallback guards & pooled F-SKU capacity sizing', '提供针对源系统同步延迟、超大表回退防护、指标口径防幻觉与容量单元定容的标准解答', 'converts to PoC', '收敛为两周验证计划'),
      s('POC SCOPING', '客户落地边界与 PoC 蓝图', '2-Week MVP Data Scope & Success Criteria', '最小可行数据集圈定、安全边界与验收指标', 'Defines 3-source shortcut MVP, 5-entity ontology slice & measurable alert-to-action SLA', '明确三类核心数据源接入、五核心实体最小本体建模与可量化的预警响应验收口径')
    ],
    [
      ['Pair Every Business KPI With Its Platform Primitive', '每一个业务数字变化同步印证底层平台机制', 'Dual-screen delivery proves to both CDOs and architects that agent outputs are grounded in live data.', '左屏讲清业务损益价值，右屏同步亮出零拷贝表、流计算与权限规则，消除“演示即静态假页面”疑虑。'],
      ['Pre-Empt Direct Lake & Governance Questions', '主动阐明性能回退水位与行级安全继承边界', 'Address framing limits, V-Order optimization, and Entra OBO RLS before skeptical engineers ask.', '主动说明文件合并调优、超大表护栏与统一身份透传机制，建立架构师级专业信任度。'],
      ['Land a Bounded 2-Week Customer Pilot', '将全栈演示收敛为低侵入两周概念验证方案', 'Use zero-copy shortcuts on one region/category first so customers validate value without ETL rewrites.', '依托零拷贝快捷方式在不改造客户现有数仓的前提下，快速跑通单区域单品类端到端闭环。']
    ]
  ),
  'workshops/diamond-demos/databricks-fabric/index': entry(
    'data-infra',
    'Zava Omnichannel Cold-Chain Console · Azure Databricks Medallion + Genie × Fabric Zero-Copy Direct Lake',
    'Zava 全渠道生鲜冷链工作台 · Azure Databricks 清洗追因与 Microsoft Fabric 零拷贝协同',
    [
      s('DATABRICKS ETL', '重度数据工程与质量门禁', 'Unity Catalog Medallion (24,024→24,000)', '冷链温控与订单流三层清洗及坏数拦截门禁', 'Quarantines 24 sensor/schema anomalies in Silver→Gold pipeline with dynamic PII masking', '在青铜至黄金层加工中自动隔离 24 条传感器异常脏数据，并基于目录实施动态脱敏', 'drills root cause', '驱动自然语言根因下钻'),
      s('AI/BI GENIE', '自然语言根因归因分析', 'East China Margin Drop → Kunshan #2 (17.3h)', '华东生鲜毛利下滑秒级定位至昆山 2 号仓冷链延误', 'Correlates spoilage write-offs with 17.3-hour reefer dock delay via governed Unity Catalog SQL', '关联网点报损率与冷链车在途温控日志，精准锁定昆山仓月台拥堵超时导致的变质损耗', 'mirrors zero-copy', '零拷贝镜像至 OneLake'),
      s('CATALOG MIRRORING', '跨平台元数据零拷贝镜像', 'Mirrored Azure Databricks Catalog in OneLake', 'Unity Catalog 元数据秒级同步免数据搬运', 'Exposes Gold Delta Parquet tables in Fabric without duplicate storage or Spark export jobs', '在不复制底层文件且不消耗额外导出算力的前提下，将黄金表实时映射至 OneLake', 'serves M365 & BI', '直供零 DBU 报表与协同'),
      s('DIRECT LAKE & M365', '零 DBU 秒级看板与业务协同', '0-DBU Power BI Direct Lake & Teams Loop', '免启动 SQL 仓库的秒级高管看板与生鲜补货联动', 'Serves sub-second executive BI on Fabric F-SKU while preserving Databricks for ML/Spark', '报表刷新零 DBU 计算唤醒开销，实现数据科学家留驻 Databricks、业务团队无缝消费 M365')
    ],
    [
      ['Zero Data Duplication Between Databricks & Fabric', '两套平台共享同一份底层开放 Delta 存储', 'Catalog Mirroring syncs metadata pointers only—eliminating fragile copy pipelines and drift.', '仅同步表目录元数据指针而不复制底层数据文件，彻底消除跨平台定时同步延迟与口径不一致。'],
      ['0-DBU Executive BI Consumption via Direct Lake', '高频管理层看板访问无需唤醒昂贵计算集群', 'Power BI reads Delta Parquet directly from OneLake without spinning up SQL Warehouses.', '高管与门店店长高频筛选钻取直接内存列式读取，避免为轻量报表查询常驻重型计算节点。'],
      ['Clear Division of Responsibilities', '清晰界定重度算法加工与全域办公消费职责边界', 'Keep Spark streaming, MLflow, and Genie in Databricks; land Direct Lake BI and M365 in Fabric.', '尊重客户既有数仓投资，让复杂流批工程与全员商业智能在各自最擅长的平面协同运行。']
    ]
  ),
  'workshops/data-lab/demos/databricks-fabric/battlecard': entry(
    'data-infra',
    'Azure Databricks vs Microsoft Fabric Selection Matrix · 10 Architectural Dimensions & Coexistence Patterns',
    'Azure Databricks 与 Microsoft Fabric 十维架构选型矩阵 · 能力边界、成本口径与协同范式',
    [
      s('WORKLOAD & PERSONA', '核心负载与团队画像评估', 'Code-First Data/ML Eng vs SaaS Analytics/BI', '重代码数据/算法团队对比全栈分析与业务消费团队', 'Evaluates Spark/Python/MLflow depth against unified SaaS onboarding, Eventhouse & M365 reach', '评估客户团队是以深度自定义分布式代码为主，还是追求开箱即用的流批一体与办公协同', 'compares 10 axes', '展开十维技术对标'),
      s('10-AXIS MATRIX', '十维架构能力客观对标', 'Storage · Catalog · Streaming · AI · Governance', '存储开放性、目录权限、实时流、智能体与安全细则', 'Side-by-side trade-offs on Unity Catalog vs OneLake/Purview, Structured Streaming vs Eventhouse', '逐项对比开放表互操作、行列级权限跨引擎传递、复杂流状态管理与语义本体成熟度', 'checks FinOps', '校核计费模式差异'),
      s('BILLING MECHANICS', '计费模型与突发治理对比', 'Pay-per-DBU + Azure Infra vs Pooled Fabric CU', '按作业 DBU 加底层云资源对比统一容量池（CU）平滑削峰', 'Analyzes burst smoothing, idle auto-termination, reserved discounts & BI refresh economics', '拆解作业型弹性计费与容量池突发平滑机制在不同并发波峰与报表消费密度下的真实成本', 'selects topology', '匹配三类标准参考架构'),
      s('3 REFERENCE PATTERNS', '三类企业落地参考架构', 'Fabric-First · Databricks-First · Zero-Copy Hybrid', '原生全栈、Databricks 主底座与零拷贝双剑合璧', 'Provides explicit decision rules and anti-patterns (no dual-ETL, no JDBC import bottlenecks)', '给出清晰的适用场景判定准则与架构禁区清单（严禁双写同步、规避传统导入拉取瓶颈）')
    ],
    [
      ['Frame Selection Around Team DNA & Downstream Reach', '围绕研发团队基因与下游消费半径做客观选型', 'Avoid religious platform debates; match engine strengths to engineering skillsets and consumers.', '摒弃非此即彼的对立话术，依据客户数据工程深度与业务部门自助分析覆盖面客观定界。'],
      ['Guard Against Permission Translation Gaps', '重点核查跨平台镜像时的细粒度权限映射边界', 'Verify how Unity Catalog row/column masks map to OneLake/Direct Lake SSO access policies.', '双平台共存架构设计必须前置验证行列级脱敏策略在镜像链路中的权限继承与兜底方式。'],
      ['Eliminate JDBC/Import Taxes Between Platforms', '用开放表直读取代跨平台 JDBC 抽数刷新', 'Never pull millions of rows over JDBC into Power BI Import when Direct Lake mirroring applies.', '具备目录镜像条件时切勿走传统连接器定时全量抽数，大幅降低计算账单与数据滞后。']
    ]
  ),
  'workshops/diamond-demos/travel-retail-ops/index': entry(
    'data-infra',
    'Aether Global Travel & Retail × Azure Databricks · Zero-PII Edge Tokenization, Genie NL2SQL & Agent Bricks',
    '寰宇国际旅行零售运营工作台 · 源端零明文脱敏网关、Genie 净营收归因与 Agent Bricks 促销护栏',
    [
      s('PRIVACY GATEWAY', '跨境源端零明文隐私网关', 'Edge HMAC Tokenization (GTR_OID_*)', '护照与实名标识在源端网关不可逆令牌化后再入湖', 'Strips raw passport/PII prior to cloud ingestion while preserving cross-port repeat-buyer joins', '个人身份明文不出源端合规域，仅以一致性哈希令牌入湖，兼顾跨境隐私合规与复购归因', 'loads lakehouse', '汇入旅行零售湖仓'),
      s('NOR LAKEHOUSE', '免税航线净营收（NOR）湖仓', 'travel_retail_ops (93.3% Quota / 66.53% Margin)', '八大奢旅免税套包去化率、返佣退税与净毛利瀑布账本', 'Reconciles gross duty-free GMV into Net Operating Revenue across rebates, FX & port fees', '打通离岛/口岸免税毛销额、供应商返利、退税损耗与汇率折算，实时呈现真实净利率水位', 'queries via Genie', '驱动自然语言追因与质检'),
      s('GENIE + QA CRITIC', '自然语言追因与服务质检', 'Databricks AI/BI Genie + Agent Bricks Critic', '口岸客单与高退货航线秒级归因及贵宾导购质检', 'Audits VIP concierge transcripts for duty-free allowance compliance and margin leakage causes', '支持业务负责人自然语言下钻异常口岸损耗，并利用智能体自动核查导购免税额度告知合规率', 'enforces guardrail', '执行促销预算硬护栏'),
      s('PROMO GUARDRAIL', '配额促收推演与预算硬护栏', '¥1.38M Incremental NOR & Margin Floor Gate', '剩余免税配额精准促收模拟与最低净利率熔断门禁', 'Blocks coupon campaigns violating brand floor margins; embeds cleanly via Entra B2B SSO', '自动拦截击穿品牌底线毛利率的补贴方案，支持普通浏览器免隐身 B2B 单点登录嵌入访问')
    ],
    [
      ['Tokenize Cross-Border PII Before Cloud Landing', '跨境旅购架构必须在入湖前完成确定性去标识化', 'Keyed HMAC tokenization at regional gateways satisfies strict passport privacy laws cleanly.', '在区域口岸边缘网关先行剥离证件明文，避免中央数据湖承担高昂的跨境个人敏感信息合规风险。'],
      ['Govern Decisions on Net Operating Revenue, Not GMV', '旅行零售经营决策必须锚定扣除返佣后的净营收', 'Duty-free rebates and port concessions distort gross sales; Genie spaces must lock NOR formulas.', '免税渠道高返佣与口岸扣点会使毛销售额严重失真，智能体语义空间必须固化净毛利瀑布公式。'],
      ['Deterministic Floor-Margin Gate Around Promo Agents', '营销促收智能体必须外挂确定性毛利红线校验', 'Never allow generative agents to issue VIP discounts without a hard programmatic margin check.', '优惠券与配额促收建议在触达客户前，必须经过确定性财务规则引擎校验单品底线净利率。']
    ]
  ),
  'workshops/diamond-demos/contoso-fabric/fabric-studio': entry(
    'data-infra',
    'Contoso Global Channel IQ · Offline Desensitized Microsoft Fabric Platform Studio',
    'Contoso 全球渠道智能 · 脱敏离线版 Microsoft Fabric 平台架构工作台',
    [
      s('ONELAKE SHORTCUTS', '脱敏多源零拷贝底座', 'Synthetic ERP, POS & Logistics Delta Tables', '全量脱敏渠道进销存与物流模拟表结构', 'Reproduces enterprise medallion schemas offline without live tenant credentials', '离线完整复现企业级多源零拷贝表结构与分区组织，无需联网租户凭据即可演示', 'processes KQL', '驱动实时流监控视图'),
      s('EVENTHOUSE KQL', '实时库存流速与预警引擎', 'Simulated Streaming Velocity & Stockout Rules', '高并发门店动销流速与安全库存水位规则演示', 'Inspects KQL window aggregations and Activator threshold alert payloads interactively', '直观拆解滑动时间窗动销速率计算与断货预警事件触发机制', 'maps ontology', '关联语义实体图谱'),
      s('SEMANTIC ONTOLOGY', '通用零售渠道语义模型', 'Partner-SKU-Warehouse-Rebate Entity Graph', '脱敏通用版十实体关系与净毛利计算契约', 'Demonstrates reusable channel ontology adaptable across consumer electronics & CPG', '展示可跨消费电子与快消行业复用的标准渠道实体关系及返利核算模型', 'executes write-back', '闭环智能体审批调拨'),
      s('AGENT WORKFLOW', '双智能体推演与回写沙盘', 'Root-Cause Attribution & Transfer Order Draft', '归因问答、跨仓调拨损益对比与审批单生成', 'Walks through end-to-end read-reason-approve flow in air-gapped customer workshops', '支持在内网隔离或离线客户工作坊中稳定演示从数据追因到业务调拨审批的完整闭环')
    ],
    [
      ['Customer-Safe Desensitized Reference Twin', '零敏感品牌数据的通用可交付参考副本', 'Replaces customer-specific names with Contoso fixtures for external partner enablement.', '采用标准脱敏企业命名与合成业务数据，便于合作伙伴技术对齐与离线客户内网研讨。'],
      ['Identical Control/Data Plane Topology', '完整保留生产级湖仓与智能体分层拓扑', 'Preserves exact OneLake → Eventhouse → Ontology → Agent architectural boundaries.', '与在线真实租户保持一致的四层数据流与控制面边界，确保架构评审结论可直接迁移。'],
      ['Air-Gapped Workshop Reliability', '消除现场网络抖动与跨租户登录阻塞风险', 'Runs deterministically without external cloud dependencies during live executive briefings.', '摆脱现场网络受限与多因素认证超时干扰，作为在线租户演示的高可靠离线备份底座。']
    ]
  ),
  'workshops/diamond-demos/contoso-fabric/playbook': entry(
    'data-infra',
    'Contoso × Microsoft Fabric Offline SA Playbook · Dual-Persona Walkthrough & PoC Scoping Guide',
    'Contoso × Microsoft Fabric 脱敏通用版演示手册 · 双视角讲解路径与客户 PoC 定界指南',
    [
      s('BUSINESS ARC', '业务决策者沟通主线', 'Omnichannel Visibility → 48h Rescue → ROI', '从渠道账实割裂痛点到分钟级调拨止损闭环', 'Frames executive value around inventory turnover, stockout avoidance & rebate accuracy', '聚焦库存周转天数、大促断货损失规避与渠道返利透明化三大高管关切指标', 'flips to platform', '切换至技术平台验证'),
      s('ARCHITECT PROOF', '技术负责人核验清单', 'Zero-Copy Shortcuts, KQL & Direct Lake Mechanics', '免搬运接入、流式检测与列式直读底层验证', 'Demonstrates how Fabric eliminates glue-ETL sprawl across batch, real-time & BI', '逐层验证如何消除批处理、实时流计算与商业智能之间的冗余胶水同步任务', 'resolves security', '解答权限与治理疑问'),
      s('GOVERNANCE Q&A', '安全权限与容量定容问答', 'RLS Inheritance, Ontology Guardrails & CU Sizing', '行级权限穿透、指标防幻觉与容量单元估算口径', 'Provides concrete sizing heuristics from pilot F64 capacity to multi-region rollout', '给出从概念验证容量起步到多区域推广的分阶段定容测算方法与治理边界说明', 'lands pilot', '输出标准化落地方案'),
      s('PILOT BLUEPRINT', '两周客户共创实施路径', 'Source Mapping, KPI Lock & Acceptance Metrics', '客户源表映射、核心指标锁定与联合验收标准', 'Structured template for turning workshop consensus into a scoped customer pilot', '提供标准化工作坊需求采集与最小可行验证范围模板，加速架构共识转化为实施项目')
    ],
    [
      ['Reusable Across Retail, CPG & Manufacturing', '一套渠道本体方法论适配多行业分销网络', 'Channel sell-in/sell-out + rebate + transit ETA patterns generalize across B2B2C industries.', '进销存对账、在途船期联动与阶梯返利核算模型可直接迁移至家电、快消与工业品分销场景。'],
      ['Bridge Business Pain Directly to Technical Boundaries', '确保业务痛点与平台技术选型一一闭环对应', 'Every architectural layer justifies its existence via a concrete operational bottleneck.', '拒绝堆砌组件名词，每一层平台能力均紧扣具体的数据滞后、口径冲突或运维割裂痛点。'],
      ['Actionable Post-Workshop Handoff', '演示结束即可直接衔接客户数据盘点与定容', 'Equips partner engineers with concrete source-table and SKU-sizing checklists.', '为合作伙伴工程师提供现成的数据源盘点清单与容量评估工具，缩短售前转交付周期。']
    ]
  ),
  'workshops/diamond-demos/consumer-insights-ontology/index': entry(
    'data-infra',
    'NutriPulse Consumer Insights & Sales Workbench · Azure Databricks Genie Ontology, Metric Views & OntoRank',
    'NutriPulse 消费者洞察与销售分析工作台 · Azure Databricks Genie Ontology、度量视图与 OntoRank 权威排序',
    [
      s('MODELED KNOWLEDGE', '受控建模知识层', 'Unity Catalog Domains, Metric Views & Pages', '统一目录业务域、认证度量视图与语义文档页', 'Binds structured sales KPIs, certified joins & governed table lineage in Unity Catalog', '在 Unity Catalog 中统一固化销售指标公式、认证关联键与表级血缘语义边界', 'fuses with', '融合习得知识'),
      s('LEARNED KNOWLEDGE', '动态习得知识层', 'Ontology Snippets, Genie Search & BI Lineage', '高频问答知识片段、非结构化检索与外部 BI 血缘', 'Captures analyst feedback snippets, qualitative consumer research docs & dashboard lineage', '沉淀业务分析师纠偏片段、消费者定性调研文档与外部报表血缘上下文', 'ranked by OntoRank', '经权威度排序裁决'),
      s('ONTORANK & ACL', '权威度排序与权限继承', 'Authority Scoring + Source Row/File ACL Gate', '认证知识优先裁决与源表/非结构化文档双重权限校验', 'Resolves conflicting metric definitions deterministically while enforcing caller ACLs', '当多源口径冲突时优先采信认证建模定义，并严格按调用者身份过滤底层行列与文档切片', 'grounds single turn', '单轮联合生成结论'),
      s('UNIFIED SANDBOX', '结构化与非结构化联合问答', 'Governed SQL + Grounded Document Synthesis', '精准销售额归因与消费者洞察原声一轮对齐输出', 'Answers quantitative GMV shifts alongside qualitative shopper sentiment in one cited turn', '在同一轮问答中联合输出可审计的交易 SQL 明细与带出处引用的消费者调研洞察')
    ],
    [
      ['Fuse Structured Metrics With Unstructured Voice-of-Customer', '在同一受控语义层打通交易指标与定性消费者原声', 'Genie Ontology joins Metric Views with Genie Search without brittle custom RAG glue.', '无需自行拼装割裂的双套检索管线，即可同时回答“掉了多少销量”与“消费者为什么流失”。'],
      ['OntoRank Resolves Competing Business Definitions', '以显式权威度评分消解多部门同词异义冲突', 'Certified Unity Catalog Metric Views outrank ad-hoc analyst snippets on core financial KPIs.', '确保官方认证度量视图在核心财务与渠道指标上始终优先于零散历史问答片段。'],
      ['Zero Privilege Escalation Across Hybrid Retrieval', '混合检索全链路严格继承源端表与文档访问控制', 'Every SQL query and document chunk executes strictly under the end-user identity ACL.', '结构化查询与非结构化片段召回均受调用者行级与文件级权限约束，杜绝越权信息泄露。']
    ]
  ),
  'workshops/diamond-demos/consumer-insights-ontology/playbook': entry(
    'data-infra',
    'Azure Databricks Genie Ontology · 25-Min Solution Architect Q&A, GA Matrix & 4-Week PoC Playbook',
    'Azure Databricks Genie Ontology · 25 分钟架构师应答指南、GA 能力矩阵与四周 PoC 实施手册',
    [
      s('25-MIN RUN OF SHOW', '二十五分钟标准演示节奏', 'Why Ontology → Live Sandbox → Ontology Manager', '从裸表幻觉痛点对比到双层知识治理实机走查', 'Structures executive & data-team pacing across structured SQL + unstructured VoC turns', '规划面向业务与数据负责人的分幕演示脚本，直观对比无本体与受控本体的归因差异', 'prepares deep Q&A', '衔接十二项深度质询'),
      s('12 ARCHITECT Q&AS', '十二大高频架构质询应答', 'OntoRank, ACLs, Fabric Interop & Token Cost', '权限穿透、口径裁决、跨平台互操作与推理成本边界', 'Provides evidence-backed answers on Unity Catalog governance, latency & hybrid coexistence', '针对行级权限继承、非结构化索引更新延迟及与现有 BI 共存提供标准工程解答', 'verifies GA readiness', '核对生产可用度矩阵'),
      s('GA / PREVIEW MATRIX', '功能生产就绪度边界表', 'Metric Views & Genie Search GA vs Preview Scope', '逐项拆解已正式商用能力与预览特性的投产建议', 'Separates GA production primitives from preview features requiring explicit pilot guardrails', '清晰区分可直接上生产的核心目录能力与建议在受控试点阶段评估的预览特性', 'scopes 4-week pilot', '收敛四周落地路径'),
      s('4-WEEK POC PLAN', '四周受控概念验证蓝图', '1 Domain · 5 Metric Views · 50 VoC Docs MVP', '单业务域五核心指标与五十份调研报告最小闭环', 'Defines week-by-week milestones, accuracy acceptance gates & customer sign-off criteria', '明确每周交付里程碑、复杂跨模态问答准确率红线与转生产评估准则')
    ],
    [
      ['Anchor Executive Buy-In With Side-by-Side Failure Contrast', '用同题正反对比直观建立业务语义本体投资共识', 'Showing raw NL2SQL join mistakes first makes governed Metric Views immediately compelling.', '先展示裸表自然语言查询常见的口径漂移，再切入认证度量视图，令治理价值一目了然。'],
      ['Be Transparent on GA vs Public Preview Boundaries', '在售前架构评审中主动透明化各组件正式商用状态', 'Enterprise architects trust playbooks that explicitly flag preview limits and fallback paths.', '如实呈现各项子能力的正式发布节奏与替代兜底方案，规避交付期预期偏差。'],
      ['Scope Pilots to High-Signal Cross-Modal Decisions', '首期概念验证聚焦高价值的“销量异动+客诉归因”闭环', 'Pick 5 executive KPIs and one curated research corpus to prove value inside four weeks.', '精选五个高频经营指标配对一批高质量市场调研文档，四周内即可交付可量化的业务洞察效果。']
    ]
  ),
  'workshops/diamond-demos/contoso-kitchen/index': entry(
    'data-infra',
    'Contoso Kitchen Suite Operations Command Center · 5-Act Bundled Fulfillment, Fabric IQ & 1080p Video Theater',
    'Contoso Kitchen 全球厨电产销协同指挥舱 · 五幕成套齐套履约、Fabric IQ 本体与 1080p 实录影院',
    [
      s('KIT ATP & ONELAKE', '成套木桶效应与零拷贝底座', 'MIN(38,410,385)=38 Kits + S3/3PL Shortcuts', '烟灶蒸烤严格齐套校验与跨域零拷贝入湖', 'Exposes 38-set hood bottleneck hiding behind 833 loose units via zero-copy S3 & EDI 846 shortcuts', '识破 833 件单品加总假象锁定 38 套烟机短板，并通过零拷贝快捷方式挂载跨境电商与三方仓数据', 'streams RTI collision', '触发秒级双流碰撞'),
      s('EVENTHOUSE KQL', '实时流式剪刀差侦测', 'MSCU-884920 +9d Delay × 3.4x Ad Surge', 'Eventhouse 捕获海运延误与黑五投流暴涨碰撞', 'Correlates AIS container slip (+9 days) with 3.4x Black Friday ROAS velocity in sub-second KQL', '毫秒级关联集装箱船期延误九天与大促广告流速激增三点四倍的断货剪刀差敞口', 'grounds 5-hop GQL', '锚定五跳业务本体'),
      s('FABRIC IQ ONTOLOGY', '双源绑定五跳业务本体', 'TMDL Dual-Binding & Kit Availability Axiom', '静态湖仓主数据与实时流指标双绑定防幻觉', 'Prevents naive LLM SUM(on_hand) hallucinations by enforcing BOM kit MIN() & margin rules in GQL', '将成套齐套木桶公式与渠道履约规则固化于业务本体，彻底拦截大模型单品求和幻觉', 'triggers dual agents', '驱动双智能体闭环'),
      s('DUAL AGENTS & VIDEO', '双智能体回写与实录影院', '120-Unit Transfer + 45% Bid Brake (+$123.5K)', '跨仓调拨、广告自动降价与六段高清配音录像', 'Executes EWR→ONT transfer, throttles ad bids 45%, locks 42 VIP kits & embeds 6 narrated 1080p videos', '联动美东跨仓调拨 120 台、投流降价 45% 与 42 单高净值锁库（净护毛利 +$123.5K），内置六段高清实录')
    ],
    [
      ['Govern Multi-SKU Suites by Bottleneck MIN(), Never Loose SUM()', '多件套制造与零售必须以成套齐套数而非单品总和决策', 'One missing range hood blocks an entire $4,280 kitchen suite shipment despite abundant cooktops.', '烟灶蒸烤任一核心件缺货即导致整套高客单订单停摆，语义层必须内置木桶齐套公理。'],
      ['Dual-Bind Batch Lakehouse Master Data With Real-Time KQL Streams', '在同一语义模型内融合静态主数据与秒级流式状态', 'Fabric IQ connects SAP BOM/margin tables directly to live Eventhouse container ETA and ad streams.', '无需等待隔夜批处理即可让智能体同时读取主数据毛利结构与当前海运延误及广告流速。'],
      ['Pair Supply Reallocation With Immediate Demand Shaping', '供应链紧急调拨须同步联动前端营销流速刹车', 'Throttling ad spend on stockout-prone kits avoids burning customer acquisition budget on backorders.', '在跨仓补货在途窗口期内同步下调爆款广告出价，避免高昂获客预算空耗于缺货违约订单。']
    ]
  ),
  'workshops/diamond-demos/contoso-kitchen/supply-chain-triad': entry(
    'data-infra',
    'Contoso Kitchen Procurement × Planning × Logistics Triad · 6-Hop Fabric IQ Ontology S&OP Workbench (54.6x ROI)',
    'Contoso Kitchen 采购 × 计划 × 物流三单串联沙盘 · 六跳 Fabric IQ 本体推演与跨部门协同工作台（54.6x ROI）',
    [
      s('BU 01 · PROCUREMENT', '采购单元 · 断供感知与寻源', 'PO-45009182 +9d Slip → 600-Unit Dual-Source', '电机一供延误九天触发华南二供紧急分单补齐', 'Detects 1,080-unit BLDC motor deficit & routes 600 units via AVL secondary supplier (+$3,900, 36h)', '捕获定子热处理异常导致的 1,080 台电机缺口，依双源认证公理分单华南二供 36 小时空陆到厂', 'synchronizes APS', '联动主计划齐套重排'),
      s('BU 02 · MASTER PLAN', '计划单元 · 齐套锁批与插单', 'Freeze $186K Unmatched WIP + EU 72h Slot Swap', '冻结非齐套灶烤半成品积压并借用欧线窗口插单', 'Halts 300 unmatched cooktop/oven orders (saving 14h) & compresses 600 NA hoods T+11d → T+3d', '一键暂停无电机配套的灶烤工单（规避 $186K 半成品占压），在守住欧线安全库存红线下提前八天完工', 'triggers dual logistics', '衔接远近双轨物流'),
      s('BU 03 · LOGISTICS', '物流单元 · 远近双轨抢运', '48h EWR→ONT 120 Units + ZIM 12d Fast Vessel', '近端美东陆运救急衔接远端宁波港美西快船接力', 'Bridges T+0..T+16.7d via 120-unit interstate transfer ($4,560) while 600 fast-vessel hoods arrive T+15d', '近端 48 小时跨州调拨将成套库存拉升至 16.7 天，无缝衔接远端 12 天快船抵港（增量 $5,400）', 'commits 3-BU writeback', '三单联签事务回写'),
      s('6-HOP GQL & SIGN-OFF', '六跳本体推演与三方会签', '$13,860 Total Cost → +$756,600 Margin (54.6x)', '采购/计划/物流在线联签并回写 SAP/APS/TMS', 'Replaces siloed T+5d spreadsheet meetings with 6-hop ISO GQL simulation & ACID pipeline writeback', '以六跳图查询取代五天拉群扯皮，总增量成本 $13,860 净保护毛利 +$756,600，实现零天断货')
    ],
    [
      ['Chain Procurement, APS & Logistics Over One Shared Graph', '在统一业务本体图谱上贯通采购订单、排产工单与海运订舱', '6-hop traversal links PO delay → BOM kit → APS line slot → port gate-in → ocean vessel → DC DOS.', '六跳关系推演将上游来料延误毫秒级传导至产线齐套、港区截关与海外仓安全库存水位。'],
      ['Eliminate Orphaned WIP Before Expediting Freight', '先止住产线非齐套盲目投料，再精准配置快船运力', 'Freezing unmatched companion SKUs saves $186K working capital and frees line hours for bottleneck kits.', '缺核心电机时继续生产配套灶烤只会制造半成品积压，本体约束优先释放产线工时攻坚短板件。'],
      ['Dual-Horizon Bridging Achieves Zero-Day Stockout Economically', '近端跨仓调拨与远端海运提速接力替代高昂全量空运', '120 domestic units buy 16.7 days of runway so 600 ocean-expedited units land at 1/6th air-freight cost.', '用小批量本土调拨买出两周时间窗口，让大批量补货得以走美西快船而非天价跨洋包机。']
    ]
  ),
  'workshops/diamond-demos/contoso-kitchen/fabric-studio': entry(
    'data-infra',
    'Contoso Kitchen Microsoft Fabric Platform Studio · 16 Workspace Artifacts, KQL, GraphModel & TMDL Explorer',
    'Contoso Kitchen Microsoft Fabric 平台底座浏览台 · 16 项工作区构件、KQL、本体图模型与 TMDL 核验',
    [
      s('ONELAKE LAKEHOUSE', '开放湖仓与跨域快捷方式', 'Delta Tables + AWS S3 & 3PL EDI Shortcuts', '采购/排产/库存核心 Delta 表与外部零拷贝挂载', 'Inspects schema, row counts & V-Order Parquet layout across SAP MM/PP, APS & S3 ad attribution', '浏览采购订单、排产工单、成套 BOM 与外部云存储零拷贝映射表的真实字段与行级样本', 'feeds RTI KQL', '汇入实时流计算库'),
      s('EVENTHOUSE & KQL', '实时事件屋与流式查询', 'eh_CrossBorder_Logistics_RTI & KQL Workbench', '集装箱 AIS 船期流与广告流速毫秒级联合查询', 'Runs live KQL queries detecting container ETA drift, port congestion & Black Friday burn spikes', '在浏览器内交互运行 KQL 语句，核验海运延误告警、口岸拥堵指数与终端库存消耗速率', 'binds ontology', '绑定图谱与语义模型'),
      s('GRAPH & TMDL', '业务本体图谱与语义模型', 'Fabric IQ GraphModel + Direct Lake TMDL', '六跳供应链实体关系定义与认证 DAX 度量公式', 'Exposes ISO GQL node/edge schemas, kit MIN() DAX measures & dual batch/stream binding code', '完整检视供应商—采购单—工单—提单实体边定义及 Direct Lake + Eventhouse 双绑定 TMDL 源码', 'drives pipelines', '触发智能体回写管线'),
      s('PYSPARK WRITEBACK', '数据智能体与事务回写管线', 'Data/Ops Agents + ACID Delta Writeback', '三单会签指令落库与下游 ERP/APS/TMS 编排', 'Traces human-approved Operations Agent payloads into PySpark ACID audit logs and webhook triggers', '追踪三业务单元联合审批后的智能体回写事务日志、幂等锁校验与下游业务系统接口负载')
    ],
    [
      ['16 Production-Shaped Artifacts Under One Pooled F64 Capacity', '单套池化 F64 容量统一承载十六项流批与本体构件', 'Lakehouse, Eventhouse, GraphModel, SemanticModel, and Agents share OneLake without connector sprawl.', '湖仓、实时流、图本体、语义模型与智能体共享同一存储与安全边界，告别多套异构中间件拼装。'],
      ['Inspectable TMDL & GQL Code Builds Engineering Trust', '直接公开底层 TMDL 与 GQL 代码消除黑盒顾虑', 'Data architects can audit exact join keys, MIN() kit formulas, and PySpark writeback idempotency.', '客户数据架构师可逐行审查齐套计算公式与回写幂等逻辑，直观验证方案工程可落地性。'],
      ['Lineage View Connects Raw Signals to Executive ROI', '全链路血缘视图清晰串联源端表与管理层经营指标', '5-column lineage traces S3/SAP sources through Silver/Gold, RTI, and Ontology to 3-BU actions.', '五栏血缘图谱直观呈现从异构源系统到实时流、业务本体及跨部门协同动作的完整依赖关系。']
    ]
  ),
  'workshops/diamond-demos/contoso-kitchen/playbook': entry(
    'data-infra',
    'Contoso Kitchen Dual-Scenario SA Playbook · Overseas Fulfillment (5-Act) & 3-BU Supply-Chain Triad (4-Act)',
    'Contoso Kitchen 解决方案架构师双场景演示手册 · 海外五幕履约与采购×计划×物流四幕串联逐字稿',
    [
      s('SCENARIO B · 3-BU TRIAD', '主推场景 B · 三单元串联', '15-Min Procurement × Planning × Logistics Flow', '面向供应链副总裁与采购/计划/物流总监联合评审', 'Walks PO-45009182 +9d motor slip → $186K WIP freeze → 120 transfer + ZIM fast ship → +$756.6K ROI', '十五分钟完整演绎电机断供分单、非齐套工单冻结插单、远近双轨抢运与三单联签净护 $756.6K 毛利', 'pairs with Scenario A', '互补联动海外营销场景'),
      s('SCENARIO A · OMNICHANNEL', '互补场景 A · 海外产销协同', '12-Min 5-Act Kit ATP, RTI & Video Walkthrough', '面向海外事业部总经理、CDO 与跨境电商团队', 'Contrasts 833 loose units vs 38 true kits, S3 shortcuts, KQL alerts, dual agents & 1080p replays', '十二分钟聚焦成套库存真相、零拷贝挂载、海运与投流双流碰撞及双智能体净增收 +$123.5K', 'equips objection Q&A', '配套高频技术应答卡'),
      s('ARCHITECT Q&A CARDS', '客户高频架构质询应答卡', 'SAP/APS Mirroring, LLM Hallucination & Sizing', '异构工业系统打通、防幻觉机制与容量定容口径', 'Answers how Open Mirroring ingests SAP/APS/WMS and why GraphModel beats raw Text-to-SQL', '详解答复传统烟囱式 ETL 替代路径、六跳本体消除单品求和幻觉原理及生产权限隔离方案', 'scopes pilot rollout', '输出四周落地路线图'),
      s('PILOT & ACCEPTANCE', '最小可行试点与验收标准', '1 Suite BOM · 3 BU Orders · End-to-End SLA', '单核心套系与三张核心业务单据最小闭环验证', 'Defines concrete data checklist across PO, WorkOrder, and Shipment tables for rapid PoC delivery', '给出覆盖采购单、排产单与海运提单的最小字段盘点清单，支撑客户快速验证跨部门协同收益')
    ],
    [
      ['Tailor the Entry Track to Executive Personas in the Room', '按参会高管角色灵活切入海外动销或供应链铁三角剧本', 'Lead with Scenario B for Supply Chain/PMC/Logistics leaders; lead with Scenario A for Overseas GM/CMO.', '面对供应链与生产计划团队主讲三单串联沙盘，面对海外业务与电商团队主讲五幕成套履约指挥舱。'],
      ['Quantify Both Revenue Protected and Working Capital Saved', '同时算清前端不断货保毛利与后端防呆省库存两笔账', 'Combining +$756.6K protected margin with $186K avoided unmatched WIP resonates with CFOs and COOs.', '既展示守住黑五大促订单的毛利贡献，又量化冻结非齐套排产释放的在制品资金占用。'],
      ['Bridge Interactive Simulation With Recorded Platform Proof', '将实时参数推演沙盘与高清平台实机录像无缝结合', 'Live sliders answer what-if questions on the spot while 11 narrated 1080p clips prove platform fidelity.', '现场用交互滑块回应客户极端假设追问，配合 11 段高清配音字幕录像直观印证平台原生体验。']
    ]
  )
};

DATA_SPECS['workshops/data-lab/live-demo'] = DATA_SPECS['workshops/data-lab/index'];
DATA_SPECS['workshops/data-lab/demos/contoso-fabric/index'] = DATA_SPECS['workshops/diamond-demos/contoso-fabric/index'];
DATA_SPECS['workshops/data-lab/demos/contoso-fabric/fabric-studio'] = DATA_SPECS['workshops/diamond-demos/contoso-fabric/fabric-studio'];
DATA_SPECS['workshops/data-lab/demos/databricks-fabric/index'] = DATA_SPECS['workshops/diamond-demos/databricks-fabric/index'];

module.exports = { DATA_SPECS };

# 外链质量审计与外联 MCP（`Ryze-AI-Adgent/claude-backlink-skills`）、连锁门店 Google 商家资料巡检 MCP（`Ryze-AI-Adgent/google-business-profile-mcp`）、Google Search Console 流量与索引诊断 MCP（`Ryze-AI-Adgent/google-search-console-mcp`）及跨平台订单转化追踪门禁技能包（`Ryze-AI-Adgent/conversion-tracking-skills`）应用场景、集成架构与同类方案选型比较 FAQ

> **文档定位**：面向企业 AI 解决方案架构师（AI Solution Architect）、全球搜索增长与本地化零售技术负责人（Organic Growth & Local Retail Tech Lead）、独立站结账工程负责人（Checkout & Attribution Engineering Lead）的**六段式架构选型与落地指南**（对标 `ib-vs-ethernet-roce-selection-faq.md` 通俗透彻文风）。  
> **追踪批次**：2026-12-13 Night Round 42（累计第 1167 轮 `R1167`）  
> **数据溯源口径**：GitHub API 实测值标记为 `provenance: measured`（由于本组仓库来自 GitHub Search API 近 14 天高增速新仓，`stars_today` 统一显式标记为 `not_measured`）；40 人自然搜索增长、连锁门店运营与电商结账数据团队的 FinOps TCO 测算标记为 `provenance: synthetic`（`independently_reproduced=false`）。

![2026-12-13 Night Round 42 R1167 Visual Summary](../../../assets/github-ai-radar-2026-12-13-r42-r1167-backlinkskills-gbpmcp-gscmcp-convtracking.svg)

---

## ① 📌 核心结论速览（选型一句话结论）

> **选型一句话结论**：当企业的自然搜索增长（SEO）、线下连锁门店本地化运营（Local SEO）与独立站研发团队面临 **高价商业外链工具导出的几万条外链不知哪条真正带来 GA4 转化与 GSC 点击、全国上百家线下门店的 Google Business Profile (`GBP`) 营业时间/地址被第三方篡改或差评漏回、Google Search Console (`GSC`) 核心词排名下滑与未收录页面排查繁琐、以及每次前端结账页（Checkout）发版后偶发出现 Google Ads / Meta Ads / GA4 漏单或同一个 `order_id` 重复记账** 四大痛点时，采用 **`Ryze-AI-Adgent/claude-backlink-skills`（`MIT` 协议，联动 GSC 点击与 GA4 引荐流量识别有毒外链、断链与高优外联目标的技能包与 MCP）+ `Ryze-AI-Adgent/google-business-profile-mcp`（`MIT` 协议，逐店比对商家确认基准值与线上 GBP 详情并聚合门店评论的 Local SEO MCP）+ `Ryze-AI-Adgent/google-search-console-mcp`（`MIT` 协议，支持离线 CSV 与在线 MCP 审查搜索词吞噬、CTR 下滑与索引覆盖率的 GSC MCP）+ `Ryze-AI-Adgent/conversion-tracking-skills`（`MIT` 协议，以 Shopify 订单号为基准交叉核对 Google Ads、Meta Ads 与 GA4 转化计数并作为结账页发版门禁的技能包）** 构建自托管全域搜索与转化验证底座（Path C），可将 40 人团队月度总拥有成本（TCO）从商业多门店管理 SaaS（Yext/BrightLocal）、高阶 SEO 席位与外部埋点审计咨询方案（Path A）的 **`$9,500.00/月`** 降至 **`$290.00/月`**（净省 **`$9,210.00/月`**，降幅 **`-96.95%`**，年化净省 **`$110,520.00/年`**）。

| 核心评估维度 | 方案 A：商业多门店 SaaS（Yext/BrightLocal）+ 商业 SEO 企业席位 + 外部埋点咨询 | 方案 B：云厂商托管 BigQuery Search Console Bulk Export + 自建 BI 报表 | 方案 C（推荐）：开源外链、门店 GBP、GSC 与结账转化对账 MCP 矩阵（`backlink-skills` + `gbp-mcp` + `gsc-mcp` + `conversion-tracking`） |
| :--- | :--- | :--- | :--- |
| **外链质量甄别与真实引荐流量关联** | 仅看第三方估算权重（DR/DA），无法直接联动自家 GSC 点击与 GA4 引荐转化 | 需手动把外链 CSV、GSC 表与 GA4 表导入数仓做域名清洗关联 | **`claude-backlink-skills`（`MIT`，4 大技能关联外链导出、GSC 点击与 GA4 真实引荐，精准识别毒外链与断链）** |
| **多门店 Google Business Profile 巡检** | Yext / Uberall 按门店数量每年收取数万美元订阅费 | 人工逐店登录后台核对营业时间、电话与新差评 | **`google-business-profile-mcp`（`MIT`，自动比对店主确认的黄金基准表与线上 GBP 状态，列出每家店待修复项）** |
| **Search Console 流量下滑与未索引诊断** | 网页端最多导出 1,000 行，排查关键词内部竞争（Cannibalization）极慢 | BigQuery 每日批量导出需编写复杂 SQL 且无现成诊断工作流 | **`google-search-console-mcp`（`MIT`，离线 CSV + 在线 MCP 双模，自动诊断查询掉量、CTR 异常与索引阻塞）** |
| **结账页（Checkout）跨平台订单号级对账** | 发版后靠投手肉眼发现 ROAS 异常，往往已漏报或双倍上报数天 | 仅监控前端 GTM 容器是否加载，无法按 `order_id` 核对三端落库数 | **`conversion-tracking-skills`（`MIT`，按 `order_id` 逐笔对账 Shopify、GA4、Google Ads 与 Meta Ads，严卡结账发版门禁）** |
| **40 人团队月度总成本（TCO）** | **`$9,500.00/月`**（SaaS 订阅 `$5,300.00` + 人工 `42.0h [$4,200.00]`） | **`$2,380.00/月`**（云账单 `$1,620.00` + 运维 `7.6h [$760.00]`） | **`$290.00/月`**（自建底座 `$58.00` + 运维 `2.32h [$232.00]`，**净省 `96.95%`**） |

---

## ② 🎯 客户与架构师灵魂拷问 Q&A（直击业务痛点与选型边界）

### Q1：这四个项目如何与前几轮（Round 22 与 Round 35）形成完整的企业增长与归因闭环？它们各自解决了什么别人没解决的细节问题？
- **通俗解读（它们到底是什么？解决什么核心痛点？）**：
  1. **`Ryze-AI-Adgent/claude-backlink-skills`（不再盲目迷信第三方虚拟权重，用真实 GSC 点击与 GA4 引荐流量给外链做体检）**：做海外品牌独立站和 B2B 官网时，团队常从 Ahrefs/Semrush 导出几万条外链（Backlinks），却不知道哪些外链是真正带来高意向访客的黄金外链、哪些是必须提交拒绝（Disavow）的垃圾农场链接、哪些高价值外链突然 `404` 断掉了。该仓库提供 4 个专项技能与 Backlink MCP，把**外链导出表、Google Search Console 搜索点击与 GA4 实际引荐会话（Referrals）**串在一起分析，按真实业务价值排列外联（Outreach）优先级。
  2. **`Ryze-AI-Adgent/google-business-profile-mcp`（连锁餐饮、零售、诊所与出海线下门店的“大众点评/Google Maps 资料防篡改哨兵”）**：如果你管理 50 家海外线下门店或经销商网点，Google Maps 上的 Google Business Profile (`GBP`) 极易因为用户“建议修改”或节假日未更新而出现营业时间错误、电话失联、主类目偏离，直接导致本地搜索（Local Pack）排名暴跌。该 MCP 将**店主确认的标准门店台账（Owner-Confirmed Values）**与保存/在线拉取的 GBP 资料及客户评价逐店比对，直接列出每家门店需要修正的字段与高优待回差评。
  3. **`Ryze-AI-Adgent/google-search-console-mcp`（搜索自然流量掉量、关键词内耗与索引卡壳的秒级听诊器）**：网站改版或发新文章后自然流量跌了，到底是排名没掉但标题太差导致 CTR 跌了？还是两个页面抢同一个词（Keyword Cannibalization）？抑或是新页面卡在“已发现 - 当前未编入索引”？`google-search-console-mcp` 支持直接喂入包含内置样例的离线 CSV 或连接实时 MCP，系统化完成流量、查询词与索引状态审查。
  4. **`Ryze-AI-Adgent/conversion-tracking-skills`（把住独立站收银台改造的最后一道关：按真实订单号 `order_id` 抓出漏单与重复上报）**：前端工程师每次升级 Shopify Checkout Extensibility、更换支付插件或调整 Cookie 弹窗后，最容易把 Google Ads、Meta Ads 或 GA4 的购买转化追踪搞坏——要么漏发 `transaction_id` 导致智能出价模型以为没成交而停止放量，要么用户刷新感谢页（Thank-You Page）导致同一笔订单上报两次！该技能包直接拿 **Shopify 真实订单导出与 GA4、Google Ads、Meta Ads 导出对账**，精准揪出缺失订单号（Missing Orders）与重复交易号（Duplicate Transactions），并作为结账页代码变更的上线门禁（Release Gate）。
- **选型边界（何时选商业重型 SaaS vs 自建该开源方案？）**：
  - **直接选商业企业级套件（Path A/B：Yext 企业版 + BigQuery Search Export）更省心**：当跨国零售集团拥有 5,000+ 门店且需要实时自动同步至 Apple Maps、Bing Places、Yelp 等 80 个第三方黄页目录（选 Yext），或拥有数千万 URL 的大型内容门户需要将每日十亿级 GSC 曝光行落入 BigQuery 长期归档时。
  - **自建该开源方案（Path C）更灵活划算**：当品牌独立站、B2B SaaS 与几十至数百家门店的连锁品牌需要**低成本开展周度外链排毒、门店 GBP 基准核对、GSC 掉量诊断，并在每次收银台改版后按 `order_id` 完成跨 Google/Meta/GA4 的零误差转化对账**时，全套 `MIT` 协议方案可节省 **`96.95%`** 的成本。

### Q2：如何把这四个工具嵌入企业的“增长运营 + 电商研发发布流水线”五层架构？
- **五层企业级集成参考架构**：
  1. **业务与研发协同层（L1 Growth, Retail & Checkout Ops Plane）**：SEO 增长负责人、连锁门店运营经理与电商结账研发工程师在 Claude Code / Claude Desktop 中协同使用。
  2. **结账变更发布门禁与只读权限层（L2 Release Gate & Read-Only Guard）**：
     - **结账埋点变更门禁（Checkout Tracking Gate）**：凡涉及结算页、支付回调或 GTM 容器的 PR，在灰度放量 24 小时后必须通过 `conversion-tracking-skills` 的 `order_id` 一致性核验（缺失率与重复率 `< 0.5%`）方可全量发布。
     - **门店 GBP 修改人工确认门禁**：`google-business-profile-mcp` 仅对比差异并生成门店字段修正清单，防止自动覆写特殊节假日临时营业时间。
  3. **全域搜索与转化 MCP 编排层（L3 SEO & Conversion Skill Orchestrator）**：并行运行 `claude-backlink-skills`、`google-business-profile-mcp`、`google-search-console-mcp` 与 `conversion-tracking-skills`（全面支持离线 CSV 与在线 MCP 双路径）。
  4. **跨源数据关联与主键对账层（L4 Cross-Source Reconciliation Plane）**：執行三大核心关联——① 外链引荐域名 ⇄ GSC 点击 ⇄ GA4 引荐会话；② 门店主数据表 ⇄ 线上 GBP 字段；③ Shopify `order_id` ⇄ GA4 `transaction_id` ⇄ Google Ads / Meta Ads 转化计数。
  5. **可观测性与 FinOps 台账层（L5 Telemetry & FinOps Plane）**：持续监控各渠道订单对账偏差率、核心落地页索引覆盖率与各门店 NAP（名称、地址、电话）一致率。

### Q3：这套开源组合的核心机制优缺点与避坑指南是什么？
- **核心优势**：
  - **以“主键级硬证据（`order_id`、店长确认表、GSC/GA4 实测点击）”取代模糊估算**：四款工具全都遵循同一个工程哲学——不听信单一平台自吹自擂，必须拿跨源真实数据做差集比对。
  - **100% `MIT` 协议且自带开箱即用的脱敏 CSV 样例**：无需漫长的生产权限审批即可在本地复现全部诊断流。
- **劣势与架构师避坑指南**：
  - **提交 Google Disavow（拒绝外链）文件的审慎性**：`claude-backlink-skills` 标记出的可疑/低质外链，必须由资深 SEO 架构师结合自然排名趋势二次复核后再生成 Disavow 清单，切勿无脑批量拒绝正常行业目录外链导致自然权重意外波动。
  - **退款与取消订单的时间差剔除**：在使用 `conversion-tracking-skills` 比对 Shopify 订单与 GA4/广告平台转化时，需注意广告像素是在结账成功瞬间（Checkout Completed）触发，而 Shopify 事后取消或全额退款的订单若在导出时被过滤，会被误判为“广告平台多报”；务必使用包含原始创建状态的完整订单流水表进行 `order_id` 对齐。

---

## ③ 🧭 直观可视化图解（选型决策树 + 企业五层集成架构 + 结账发版与门店对账时序图）

### 3.1 外链审计、连锁门店 GBP、GSC 诊断与转化对账选型决策树

```mermaid
flowchart TD
    A["企业自然搜索增长、线下门店与电商转化追踪诉求"] --> B{"当前最紧迫的业务与技术痛点？"}
    B -- "几万条外链难辨真假，需联动 GSC 点击与 GA4 引荐排优先级" --> C["选用 Ryze-AI-Adgent/claude-backlink-skills (MIT)<br/>断链恢复 + 毒外链识别 + 高价值外联目标排序"]
    B -- "多门店 Google Maps 营业时间/地址易被篡改，差评难统一巡检" --> D["选用 Ryze-AI-Adgent/google-business-profile-mcp (MIT)<br/>店长确认基准值 vs 线上 GBP 逐店比对 + 评论诊断"]
    B -- "网站自然搜索流量下滑，需排查查询词内耗与未编入索引原因" --> E["选用 Ryze-AI-Adgent/google-search-console-mcp (MIT)<br/>离线 CSV / 在线 MCP 双模诊断查询词、CTR 与索引覆盖率"]
    B -- "结账页改版怕搞丢转化或重复上报，需按订单号跨 Google/Meta/GA4 对账" --> F["选用 Ryze-AI-Adgent/conversion-tracking-skills (MIT)<br/>Shopify 与 GA4 订单号级对账 + Google/Meta 转化门禁"]
    B -- "5,000+ 门店全球 80 个黄页实时同步" --> G["选用商业多门店目录 SaaS (Yext 企业版)"]
```

### 3.2 企业端到端五层集成参考架构图

```mermaid
flowchart TB
    subgraph L1["L1: 搜索增长、门店运营与结账工程交互层 (Growth, Retail & Checkout Ops)"]
        U1["SEO 与外链增长专家"]
        U2["多门店零售运营总监"]
        U3["电商结账与埋点研发工程师"]
    end

    subgraph L2["L2: 结账发版门禁与人工复核层 (Checkout Gate & HITL Guard)"]
        CGATE["结账页变更发布门禁 (Checkout Release Gate)<br/>订单漏报/重报率 >0.5% 自动阻断全量放量"]
        HGATE["Disavow 拒链与门店 GBP 变更人工确认门禁"]
    end

    subgraph L3["L3: 搜索与转化追踪技能及 MCP 编排层 (Skill & MCP Orchestrator)"]
        BL["claude-backlink-skills (MIT)<br/>外链缺口 + 毒链识别 + 断链巡检"]
        GBP["google-business-profile-mcp (MIT)<br/>多门店资料基准比对 + 评论分析"]
        GSC["google-search-console-mcp (MIT)<br/>搜索词 + 索引覆盖率 + CTR 诊断"]
        CONV["conversion-tracking-skills (MIT)<br/>Google Ads + Meta + GA4 订单对账"]
    end

    subgraph L4["L4: 跨源主键级数据对账底座 (Cross-Source Primary-Key Reconciliation)"]
        R1["域名级关联：外链 ⇄ GSC Clicks ⇄ GA4 Referrals"]
        R2["门店级关联：Owner 黄金台账 ⇄ 线上 GBP 属性"]
        R3["订单号级关联：Shopify order_id ⇄ GA4 transaction_id ⇄ 广告转化"]
    end

    subgraph L5["L5: 可观测性与 FinOps 台账层 (Observability & FinOps Plane)"]
        OBS["重复交易告警 + 核心 URL 索引率 SLA + 多门店 NAP 一致率看板"]
    end

    U1 --> BL & GSC --> R1 --> HGATE
    U2 --> GBP --> R2 --> HGATE
    U3 --> CONV --> R3 --> CGATE
    HGATE & CGATE --> OBS
```

### 3.3 电商结账页改版后跨平台订单号（`order_id`）转化追踪门禁核验时序图

```mermaid
sequenceDiagram
    autonumber
    participant Dev as 结账与埋点工程师
    participant Agent as Claude Code 埋点审计 Agent
    participant Conv as conversion-tracking-skills
    participant GSC as google-search-console-mcp & backlink-skills
    participantGBP as google-business-profile-mcp

    Dev->>Agent: 结账页 (Checkout) v2.4 灰度上线 24h，触发发版前转化追踪与门店/搜索健康度联检
    Agent->>Conv: 传入灰度期 Shopify 订单导出、GA4 交易导出及 Google Ads / Meta Ads 转化报表
    Conv->>Conv: 按 order_id 逐笔比对：检出 PayPal 回调分支漏传 14 笔 GA4 transaction_id，感谢页刷新导致 6 笔重复计数
    par 同步核查自然搜索索引与线下门店资料
        Agent->>GSC: 核查新版着陆页索引状态与核心高权重外链连通性 (确保无 404 断链)
        Agent->>participantGBP: 比对 30 家线下体验店 GBP 营业时间与店长确认台账
    end
    Agent-->>Dev: 触发结账门禁拦截！输出 PayPal 回调补发与 event_id 幂等去重修复代码 + 2家门店营业时间偏差清单
```

---

## ④ 📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `Ryze-AI-Adgent/claude-backlink-skills` | `Ryze-AI-Adgent/google-business-profile-mcp` | `Ryze-AI-Adgent/google-search-console-mcp` | `Ryze-AI-Adgent/conversion-tracking-skills` | 商业多门店与埋点审计 SaaS（Yext / ObservePoint） | 云厂商托管数仓（BigQuery Search Export + Looker） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **GitHub Stars / 增速** | `★ 94` (`9★/d`, `stars_today: not_measured`) | `★ 92` (`8★/d`, `stars_today: not_measured`) | `★ 91` (`8★/d`, `stars_today: not_measured`) | `★ 90` (`8★/d`, `stars_today: not_measured`) | 商业闭源按门店/扫描页数计费 | 云厂商按存储与查询计费 |
| **开源协议** | **`MIT`** | **`MIT`** | **`MIT`** | **`MIT`** | 专有商业年度合同 | 专有云服务条款 |
| **核心技术栈** | Python + Backlink MCP + 4 Skills | Python + GBP MCP + Local SEO Skills | Python + GSC MCP + CSV Skills | Python + Cross-Platform Order Recon | 托管云端 SaaS 平台 | BigQuery + Scheduled SQL |
| **核心解决问题** | 结合 GSC 点击与 GA4 引荐审计外链缺口、毒外链、断链与外联优先级 | 对比店长确认值与线上 Google 商家资料及评价，定位各门店待修项 | 审查 Search Console 流量、查询词、CTR 下滑与索引覆盖状态 | 对齐 Shopify 与 GA4/Google/Meta 订单转化，揪出漏单/重单并卡控结账变更 | 跨平台门店名录同步与网页标签扫描 | 海量搜索曝光日志长期存储 |
| **落地速度与离线能力** | **极快（支持外链导出 CSV 与在线 MCP）** | **极快（保存的门店 JSON/CSV 即可比对）** | **极快（内置样例 CSV，1 分钟跑通）** | **极快（直接读取 Shopify 与 GA4 导出）** | 慢（需商务采购与集成部署） | 中（需配置 GCP 项目与同步管道） |
| **运维复杂度** | 极低 | 极低 | 极低 | 极低 | 免运维（高昂年费） | 中（需维护 ETL 与 SQL 视图） |

---

## ⑤ 🧪 应用落地定量收益 / FinOps TCO 对比与 7-Card 报告映射

### 5.1 40 人自然搜索增长、连锁门店运营与电商结账数据团队闭式 FinOps TCO 模型（`provenance: synthetic`, `independently_reproduced=false`）
- **团队基线假设**：40 人跨 SEO 增长、线下连锁门店数字运营与独立站结账数据工程团队，综合工程与运营人力费率 **`$100.00/h`**。
- **Path A（商业多门店管理 SaaS + 商业网页埋点审计工具 + 高阶 SEO 代理服务方案）**：
  - 商业多门店列表管理（Yext/BrightLocal）、自动埋点扫描（ObservePoint）与外部 SEO 审计订阅：**`$5,300.00/月`**
  - 手工用 VLOOKUP 比对 Shopify 与 GA4 漏单、逐家门店核查营业时间及筛选数万条外链表格耗时：`42.0h/月 × $100.00/h =` **`$4,200.00/月`**
  - **Path A 月度总成本**：`$5,300.00 + $4,200.00 =` **`$9,500.00/月`**（年化 **`$114,000.00/年`**）
- **Path B（云厂商托管 BigQuery Search Console Bulk Export + 自建对账数仓方案）**：
  - BigQuery 存储/查询消耗与多源数据同步连接器账单：**`$1,620.00/月`**
  - 对账 SQL 维护与门店 API 同步脚本排障工时：`7.6h/月 × $100.00/h =` **`$760.00/月`**
  - **Path B 月度总成本**：`$1,620.00 + $760.00 =` **`$2,380.00/月`**（年化 **`$28,560.00/年`**，较 Path A 净省 **`$7,120.00/月`**，降幅 **`-74.95%`**）
- **Path C（自托管 `claude-backlink-skills` + `google-business-profile-mcp` + `google-search-console-mcp` + `conversion-tracking-skills` 开源底座）**：
  - 轻量定时巡检容器与内部基准台账存储开销：**`$58.00/月`**
  - 门店黄金基准表更新与结账门禁规则月度维护工时：`2.32h/月 × $100.00/h =` **`$232.00/月`**
  - **Path C 月度总成本**：`$58.00 + $232.00 =` **`$290.00/月`**（年化 **`$3,480.00/年`**）
  - **Path C 较 Path A 净省**：`$9,500.00 - $290.00 =` **`$9,210.00/月`**（降幅 **`-96.95%`**，年化净省 **`$110,520.00/年`**）

```chart
{
  "data": {
    "values": [
      { "Architecture": "Path A: Commercial Local/Tag/SEO SaaS", "CostCategory": "SaaS & Agency Subscriptions", "MonthlyUSD": 5300 },
      { "Architecture": "Path A: Commercial Local/Tag/SEO SaaS", "CostCategory": "Engineering & Ops Audit Labor ($100/h)", "MonthlyUSD": 4200 },
      { "Architecture": "Path B: Managed Cloud BigQuery + Custom BI", "CostCategory": "SaaS & Agency Subscriptions", "MonthlyUSD": 1620 },
      { "Architecture": "Path B: Managed Cloud BigQuery + Custom BI", "CostCategory": "Engineering & Ops Audit Labor ($100/h)", "MonthlyUSD": 760 },
      { "Architecture": "Path C: Open-Source GSC/GBP/Backlink/Conv Stack", "CostCategory": "SaaS & Agency Subscriptions", "MonthlyUSD": 58 },
      { "Architecture": "Path C: Open-Source GSC/GBP/Backlink/Conv Stack", "CostCategory": "Engineering & Ops Audit Labor ($100/h)", "MonthlyUSD": 232 }
    ]
  },
  "semantic_types": {
    "Architecture": "Category",
    "CostCategory": "Category",
    "MonthlyUSD": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "Path C Cuts 40-Person SEO, Local GBP & Conversion Tracking TCO by 96.95% ($9,500 to $290/mo)",
    "subtitle": "Monthly cost breakdown in USD (synthetic model, independently_reproduced=false)",
    "encodings": {
      "x": "Architecture",
      "y": "MonthlyUSD",
      "color": "CostCategory"
    }
  }
}
```

### 5.2 7-Card 4:5 视觉评测报告映射（对齐 `workshops/github-trending-radar/cards.html`）
- **Card 1（Overview & Workbench）**：展示 `R1167` 四件套如何补齐企业外链、连锁门店 GBP、Search Console 与结账页订单号级转化对账。
- **Card 2（Single-Case Deep Dive）**：拆解 `conversion-tracking-skills` 如何通过比对 Shopify 与 GA4 导出，在结账页灰度阶段抓出第三方支付回调漏传 `transaction_id` 的缺陷。
- **Card 3（Evaluation Matrix）**：汇总断链挽回率、多门店 GBP 字段漂移检出率、GSC 索引异常定位精度与重复订单拦截率。
- **Card 4（Under the Hood）**：展示 `google-business-profile-mcp` 店长基准比对 JSON 契约与 `conversion-tracking-skills` 的订单主键对账逻辑。
- **Card 5（Robustness Check）**：测试跨币种/含税运费口径差异下的转化金额容差稳定性及离线 CSV 路径兼容性。
- **Card 6（Latency）**：对比人工跨表 VLOOKUP 核对上万笔订单与外链（`240 min`）vs 技能包自动对账输出修复清单（`< 20 s`）。
- **Card 7（My Take）**：总结 `✅ 强烈推荐场景` 与 `⛔ 不适用场景`，附全栈 100% `MIT` 开源许可证核验。

---

## ⑥ 🛠️ 企业引入与架构评审 Checklist（可直接复制用于架构评审会）

- [ ] **结账页（Checkout）上线前后的订单号幂等对账门禁（`conversion-tracking-skills`）**：在修改电商结算流、支付网关回调或 GTM 容器后，是否强制运行 `Ryze-AI-Adgent/conversion-tracking-skills` 比对 Shopify 订单 ID 与 GA4 `transaction_id`，确保无漏报及感谢页刷新重报？
- [ ] **连锁门店 GBP“店长确认黄金表”版本化管理（`google-business-profile-mcp`）**：是否已将各门店经店长确认的营业时间、电话、地址与主类目纳入 Git 版本库，每周通过 `google-business-profile-mcp` 自动巡检第三方恶意修改？
- [ ] **高权重断链（404 Lost Links）優先重定向挽回（`claude-backlink-skills`）**：在运行外链审计时，是否优先筛选出既有外部高权威外链指向、又在 GSC/GA4 中有历史引荐流量的失效页面，第一时间配置 `301` 重定向？
- [ ] **GSC 核心转化词索引与 CTR 异常双周巡检（`google-search-console-mcp`）**：是否已结合 `google-search-console-mcp` 建立“排名稳定但 CTR 骤降（优化 Title/Meta）”与“同一查询词多 URL 交替曝光（合并内耗页面）”的标准 SOP？

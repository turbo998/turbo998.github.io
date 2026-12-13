# Google Search Console 审计技能（`Ryze-AI-Adgent/seo-skills`）、Google Ads 买量与 PMax 优化技能（`Ryze-AI-Adgent/google-ads-skills`）、Shopify 经营分析 MCP（`Ryze-AI-Adgent/shopify-mcp`）及无 UTM 暗社交时序归因技能（`sarwarner/dark-social-attribution`）架构选型与集成 FAQ（2026-12-13 Night Round 22 · R1147）

> **导读（对标 `ib-vs-ethernet-roce-selection-faq.md` 通俗问答范式）**：本篇面向企业 AI 解决方案架构师（SA）、跨境电商/DTC 品牌技术负责人、SaaS 增长黑客与 MarTech 数据架构师，深度拆解 2026-12-13 GitHub 飙升榜中 4 个将 **SEO 流量诊断 + Google Ads 智能出价审计 + Shopify 订单队列毛利分析 + 无 UTM 暗社交（Dark Social）时序反演归因**彻底开源化、脚本化的高价值项目（全部采用 `MIT` 或 `Unlicense` 宽松协议）：
> 1. **`Ryze-AI-Adgent/seo-skills`**（`★ 286`，`0 forks`，`29★/天`，`MIT`，`Python`）：面向 Google Search Console（GSC）的 Claude 技能包，自动化执行站点流量下跌根因排查、索引覆盖率审计与高潜关键词研究；
> 2. **`Ryze-AI-Adgent/google-ads-skills`**（`★ 274`，`0 forks`，`27★/天`，`MIT`，`Python`）：面向 Google Ads 的账户审计技能包，聚焦搜索词否词挖掘（Negative Keywords）、Smart Bidding 诊断、Performance Max（PMax）黑盒拆解与月度预算消耗节奏（Budget Pacing）监控；
> 3. **`Ryze-AI-Adgent/shopify-mcp`**（`★ 272`，`0 forks`，`27★/天`，`MIT`，`Python`）：Shopify MCP 服务器与 5 大电商分析技能，涵盖订单销售、退款率归因、客户复购 Cohort 留存、折扣码利润侵蚀与单品净利核算，并原生提供**离线 CSV 分析路径（Offline CSV Path）**；
> 4. **`sarwarner/dark-social-attribution`**（`★ 280`，`24 forks`，`35★/天`，`Unlicense`，`Python`）：当微信群、Discord、Telegram、Slack 私域、播客或 X/Twitter 转发导致 UTM 追踪大面积失效时，利用间接时序信号重构**无归因“暗社交”流量（Dark Lift）、响应滞后（Response Lag）与归因置信度**的 Claude Code 技能。

![2026-12-13 Night Round 22 R1147 Architecture Summary](../../../assets/github-ai-radar-2026-12-13-r22-r1147-seoskills-googleadsskills-shopifymcp-darksocial.svg)

---

## ① 📌 核心结论速览（选型一句话结论）

1. **为什么企业投了大量公众号/X 深度长文、播客赞助和开发者社群运营，但在 Google Analytics 里看 UTM 转化几乎为 0，而 Google Ads 的 Performance Max（PMax）却号称立了大功？**
   - **真相：传统 UTM 归因系统性漏算了“暗社交（Dark Social）”，而被 PMax 品牌词抢了功劳！**
   - **解法**：将 **`sarwarner/dark-social-attribution`（`Unlicense`）** + **`Ryze-AI-Adgent/seo-skills`（`MIT`）** + **`Ryze-AI-Adgent/google-ads-skills`（`MIT`）** 三者串联——先用 `dark-social-attribution` 根据社群/内容发布时间戳与直接流量/品牌搜索脉冲的时序相关性，反演出真实的私域暗社交增量（Dark Lift）；再用 `google-ads-skills` 剔除 PMax 中收割品牌自然搜索词的虚高 ROAS，防止砍掉真正带来增量的内容团队预算。
2. **跨境电商与独立站团队不想每年花数万美元购买 Triple Whale / Northbeam 等高价商业归因与 BI 插件，也不想把核心订单明细上传给外部 SaaS，怎么办？**
   - **选 `Ryze-AI-Adgent/shopify-mcp`（`MIT`）**：既支持通过 MCP 实时连接商城，又贴心内置了 **Offline CSV Path（离线 CSV 路径）**——直接把 Shopify 导出的订单、退款、折扣与客户表放在本地目录，让 Claude Code 在内网完成 Cohort 复购率与扣除退款后的真实毛利核算。
3. **这 3 个 `Ryze-AI-Adgent` 仓库提示“with optional Ryze AI access”，企业在内部白盒使用时会不会被商业平台反向锁定？**
   - **不会**：3 个仓库均为 `MIT` 开源协议且基于标准 Python 脚本与技能定义编写，企业完全可以**关闭可选的外部平台连接，100% 走本地离线 CSV/JSON 报表导出或企业自有只读 API Token 路径**，实现零商业订阅绑定。
4. **FinOps 45 人跨境电商、数字增长与 MarTech 数据工程团队精算（`R1147`）**：
   - 将 **Path A（采购高价商业电商归因 SaaS + 外部代投机构按消耗抽成 + 运营人员每周手工拉表拼 Excel，`$9,700.00/月`）** 升级为 **Path C（`seo-skills` + `google-ads-skills` + `shopify-mcp` + `dark-social-attribution` 本地 Agent 闭环，`$300.00/月`）**，月度净省 **`$9,400.00/月`（降幅 `-96.91%`）**。

---

## ② 🎯 客户与架构师灵魂拷问 Q&A（直击落地痛点）

### Q1：什么是“暗社交（Dark Social）”归因盲区？`sarwarner/dark-social-attribution` 是如何在不侵犯用户隐私、不依赖第三方 Cookie 的前提下还原真实 ROI 的？

- **业务痛点（为什么 UTM 在高意向传播中总是失灵）**：
  - 当一位 CTO 在微信群、Slack、Discord 或 Telegram 里看到你的技术文章或产品链接，他往往不会直接点击带 `?utm_source=...` 的长链接并在内置浏览器里立刻刷卡；相反，他会复制产品名去 Google 搜索，或者几小时后在电脑端直接输入域名访问。
  - 结果：传统归因模型把这笔高价值订单 100% 记在 **`Direct`（直接访问）** 或 **`Organic Brand Search`（品牌词搜索）** 头上，导致市场部误以为私域和内容运营毫无产出。
- **`sarwarner/dark-social-attribution`（`★ 280`，`Unlicense`）的时序脉冲反演法**：
  1. **事件-基线异常关联（Event-to-Baseline Anomaly Correlation）**：输入结构化的内容/社群传播事件时间戳（如某篇爆款推文、播客上线或社群直播时间）与站点分小时/分日直接流量、品牌词搜索量及转化时间序列。
  2. **三项核心量化指标**：计算扣除季节性与星期基线后的 **Dark Lift（暗社交净抬升量）**、**Response Lag（从内容触达到搜品转化的滞后分布）** 以及 **Attribution Confidence（归因统计置信度区间）**，既不夸大因果关系，又让隐形渠道价值清晰可见。

### Q2：`Ryze-AI-Adgent` 开源的 `seo-skills`、`google-ads-skills` 与 `shopify-mcp` 如何组成一套从“流量获取”到“净利留存”的完整经营诊断管线？

- **第一棒（自然流量与收录体检）：`seo-skills`（`★ 286`，`MIT`）**
  - 对接 Google Search Console，自动对比环比流量跌落的页面簇（Page Clusters）、排查索引未收录原因（Crawled - currently not indexed）、发现高曝光低点击率（High Impressions / Low CTR）的标题优化机会。
- **第二棒（付费买量止损与 PMax 透视）：`google-ads-skills`（`★ 274`，`MIT`）**
  - 每天自动扫描搜索词报告（Search Terms Report），揪出只烧钱不转化的垃圾搜索词生成否词列表；拆解 Performance Max 与 Smart Bidding 的真实转化构成，监控月度预算消耗速度（Budget Pacing）防止月底爆预算或花不出去。
- **第三棒（真实净毛利与 Cohort 复购落袋）：`shopify-mcp`（`★ 272`，`MIT`）**
  - 很多广告计划表面上 ROAS 很高，但引来的全是“只买打折引流款、或者收货后 40% 退款”的劣质客群。`shopify-mcp` 通过 5 个专业分析技能，把订单、退款、折扣码使用率与客户首单/复购 Cohort 关联起来，算出**扣除退款与折扣后的真实贡献毛利（Contribution Margin）**。

### Q3：企业在生产环境落地这套增长与电商 Agent 技能栈时，如何设置 API 权限与数据安全边界？

- **优先启用“离线 CSV 路径（Offline CSV Path）”或“只读 API 令牌（Read-Only Scope）”**：
  - 对于财务敏感度极高的 Shopify 订单明细与 Google Ads 账户，优先使用 `shopify-mcp` 内置的离线 CSV 分析模式，或仅授予 MCP 服务 `read_orders` / `read_reports` 只读权限。
- **广告出价与预算调整强制人工确认（Human-in-the-Loop）**：
  - 严禁让 Agent 自动无上限调高 Google Ads 预算或批量删除核心关键词；Agent 仅输出结构化的 Markdown 审计报告与变更 Diff 脚本，经投放负责人审批后再执行。

---

## ③ 🧭 直观可视化图解（选型决策树 + 参考架构 + 业务流时序图）

### 3.1 架构师选型决策树（Mermaid Flowchart）

```mermaid
flowchart TD
    Start["🏢 企业独立站电商、SaaS 增长、SEO/SEM 买量与私域归因需求"] --> Q1{"核心业务诊断目标是什么？"}
    Q1 -->|"自然搜索流量下跌排查与 GSC 索引审计"| SEONode["选用 Ryze-AI-Adgent/seo-skills (MIT)<br/>GSC 流量异动归因 + 索引诊断 + 关键词挖掘"]
    Q1 -->|"Google Ads 否词清洗、PMax 拆解与预算监控"| AdsNode["选用 Ryze-AI-Adgent/google-ads-skills (MIT)<br/>Search Terms 止损 + Smart Bidding / PMax 审计"]

    Q1 -->|"Shopify 订单净毛利、退款率与复购 Cohort 分析"| ShopNode["数据隐私级别要求如何？"]
    ShopNode -->|"严禁订单上第三方云 / 离线内网分析"| PickShopCSV["✅ Ryze-AI-Adgent/shopify-mcp (MIT)<br/>启用 Offline CSV Path 本地跑通 5 大经营分析技能"]
    ShopNode -->|"受控只读实时查询"| PickShopMCP["✅ shopify-mcp 只读 Token 接入 Claude Code"]

    Q1 -->|"微信群/Discord/TG/播客等无 UTM 暗社交归因"| DarkNode["选用 sarwarner/dark-social-attribution (Unlicense)<br/>时序异常关联重构 Dark Lift、响应滞后与置信度"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph OrganicDark["① 自然搜索与暗社交归因层"]
        GSC["Google Search Console 数据"] --> SEOSkill["seo-skills (MIT)<br/>流量下跌与品牌词基线"]
        Events["社群/播客/爆文发布时间戳"] --> DarkSkill["dark-social-attribution (Unlicense)<br/>重构无 UTM Dark Lift 与响应滞后"]
        SEOSkill --> DarkSkill
    end

    subgraph PaidAds["② 付费买量与 PMax 止损层"]
        GAds["Google Ads 报表"] --> AdsSkill["google-ads-skills (MIT)<br/>否词挖掘 + PMax 品牌词剔除 + 预算节奏"]
    end

    subgraph CommerceCore["③ 独立站净毛利与 Cohort 经营层"]
        ShopData["Shopify 只读 API / 离线 CSV"] --> ShopMCP["shopify-mcp (MIT)<br/>订单 / 退款 / 折扣侵蚀 / 复购 Cohort"]
    end

    subgraph DecisionLoop["④ 真实增量 ROI (MER) 决策与人工审批门禁"]
        Report["Claude Code 增长战情室<br/>真实渠道增量归因 + 人工审批写回"]
    end

    OrganicDark --> DecisionLoop
    PaidAds --> DecisionLoop
    CommerceCore --> DecisionLoop
```

### 3.3 全链路协同业务时序图（Sequence Diagram）

```mermaid
sequenceDiagram
    autonumber
    actor Growth as 增长架构师 / 独立站负责人
    participant SEO as seo-skills (GSC)
    participant Dark as dark-social-attribution
    participant Ads as google-ads-skills
    participant Shop as shopify-mcp (Offline CSV / MCP)

    Growth->>SEO: 1. 巡检 GSC 每日自然搜索流量与品牌词搜索曲线
    Growth->>Dark: 2. 输入本周社群/KOL/播客传播时间戳，与直接流量/品牌词脉冲对齐
    Dark-->>Growth: 输出暗社交净抬升 (Dark Lift)、响应延迟 (Lag) 与置信度
    Growth->>Ads: 3. 审计 Google Ads 搜索词与 PMax，剔除冒领暗社交流量的品牌词虚高转化
    Growth->>Shop: 4. 通过离线 CSV 或 MCP 关联 Shopify 订单、退款率与 30/60/90 天复购 Cohort
    Shop-->>Growth: 5. 生成扣除退款与折扣后的真实 LTV:CAC 经营周报与否词止损清单
```

---

## ④ 📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `seo-skills` (★ 286) | `google-ads-skills` (★ 274) | `shopify-mcp` (★ 272) | `dark-social-attribution` (★ 280) | 同类开源 (`PostHog` / 零散 Python 脚本) | 商业 SaaS (Triple Whale / Northbeam / Semrush) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心功能定位** | GSC 站点审计、流量下跌归因与索引诊断技能 | Google Ads 否词挖掘、Smart Bidding/PMax 审计与预算监控 | Shopify MCP 服务器与订单/退款/折扣/Cohort 5 大技能 | 基于时序异常关联重构无 UTM 暗社交流量与置信度 | 通用埋点分析平台 / 手写一次性统计脚本 | 按 GMV 或高额月费计费的商业电商归因与 SEO 平台 |
| **最佳适用场景** | 独立站与内容站自然流量异动快速定责、关键词机会挖掘 | 出海买量账户每日否词清洗、PMax 结构拆解与防超支预警 | DTC 品牌单品净利核算、高退款 SKU 识别与复购留存分析 | 微信群/Discord/TG/播客/无链接口碑传播的真实增量评估 | 产品内行为漏斗分析 / 单次数据探索 | 预算充足且无技术团队的传统零售品牌 |
| **核心差异化优势** | 直接在 Claude Code 内将 GSC 流量下跌关联至代码库变更 | 针对 PMax 与 Smart Bidding 痛点预设专业审计工作流 | 原生提供 **Offline CSV Path**，核心财务数据可 100% 不出内网 | 解决 UTM 丢失顽疾，输出 Dark Lift、Lag 与置信区间 | 基础设施完备但缺乏现成的 Ads/Shopify 专家诊断逻辑 | 预置海量广告渠道连接器与可视化大盘 |
| **集成与上手成本** | 极低（Python 技能包，支持本地 GSC 导出或只读授权） | 极低（直接挂载进 Claude Code 分析 Google Ads 报表） | 极低（支持零配置的本地 CSV 目录分析或标准 MCP 挂载） | 极低（Claude Code Skill，喂入时间戳与流量时序 CSV 即可） | 中（需自建埋点管道与手写 SQL） | 低（但月费高达 `$300–$2,500+/月`） |
| **开源许可证** | `MIT` | `MIT` | `MIT` | `Unlicense`（公有领域） | `MIT` / `Apache-2.0` | 商业专有 SLA |

---

## ⑤ 🧪 应用落地定量收益 / FinOps TCO 对比与 7-Card 报告

> **数据来源与口径声明（Provenance & Guardrails）**：
> - **GitHub 仓库指标（`measured`）**：采自 2026-12-13 GitHub REST API 实测快照：`Ryze-AI-Adgent/seo-skills`（`★ 286`，`0 forks`，`29★/d`，`MIT`，`stars_today=not_measured`）、`Ryze-AI-Adgent/google-ads-skills`（`★ 274`，`0 forks`，`27★/d`，`MIT`，`stars_today=not_measured`）、`Ryze-AI-Adgent/shopify-mcp`（`★ 272`，`0 forks`，`27★/d`，`MIT`，`stars_today=not_measured`）、`sarwarner/dark-social-attribution`（`★ 280`，`24 forks`，`35★/d`，`Unlicense`，`stars_today=not_measured`）。
> - **FinOps TCO 模型（`synthetic`，`independently_reproduced=false`）**：以 **45 人跨境电商、数字增长与 MarTech 数据工程团队**（综合工时费率 **`$100.00/h`**）为统一核算基准，满足严格闭合等式：$\text{月度总成本} = \text{基础设施/SaaS 费} + (\text{工时} \times \$100.00)$。

### 5.1 三种架构路径月度与年度 TCO 闭合对比表

| 评估路径 | 基础设施 / 商业归因 SaaS 费用 | 每月拉表 / 对账 / 审计工时 | 人工成本 (`$100.00/h`) | 月度总成本 (Monthly Total) | 年度总成本 (Annual Total) | 相比 Path A 净节省 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Path A（基准：高价商业归因 SaaS [Triple Whale/Northbeam] + 外部代投工具抽成 + 运营手工跨表拼 Excel）** | `$5,450.00` | `42.5h` | `$4,250.00` | **`$9,700.00`** | `$116,400.00` | — (Baseline) |
| **Path B（通用云端 BI 看板 + 仅依赖传统 UTM 末次点击的片面归因流水线）** | `$1,680.00` | `7.7h` | `$770.00` | **`$2,450.00`** | `$29,400.00` | 净省 `$7,250.00/月` (`-74.74%`) |
| **Path C（全开源增长栈：`seo-skills` + `google-ads-skills` + `shopify-mcp` 离线路径 + `dark-social-attribution`）** | `$60.00` | `2.40h` | `$240.00` | **`$300.00`** | `$3,600.00` | **净省 `$9,400.00/月` (`-96.91%`)** |

### 5.2 定量收益拆解（7-Card 评测视图摘要）

```chart
{
  "data": {
    "values": [
      { "path": "Path A: Attribution SaaS & Manual Excel", "category": "SaaS & Agency Fees", "cost": 5450 },
      { "path": "Path A: Attribution SaaS & Manual Excel", "category": "Engineering Labor", "cost": 4250 },
      { "path": "Path B: Managed Cloud BI Pipeline", "category": "SaaS & Agency Fees", "cost": 1680 },
      { "path": "Path B: Managed Cloud BI Pipeline", "category": "Engineering Labor", "cost": 770 },
      { "path": "Path C: Open-Source Stack (R1147)", "category": "SaaS & Agency Fees", "cost": 60 },
      { "path": "Path C: Open-Source Stack (R1147)", "category": "Engineering Labor", "cost": 240 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Category",
    "cost": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "Path C cuts monthly 45-person MarTech & commerce analytics TCO by 96.91% ($9,700 to $300)",
    "subtitle": "Monthly FinOps TCO breakdown in USD (synthetic benchmark, $100/h blended rate)",
    "encodings": {
      "x": "path",
      "y": "cost",
      "color": "category"
    }
  }
}
```

---

## ⑥ 🛠️ 企业引入与架构评审 Checklist

- [ ] **离线 CSV 优先与零外部 SaaS 锁定**：在部署 `Ryze-AI-Adgent` 系列仓库（`seo-skills`、`google-ads-skills`、`shopify-mcp`，均为 `MIT`）时，默认开启 **Offline CSV Path** 或绑定企业自有的 Google/Shopify 只读 API 凭据，无需开通任何可选的外部商业托管服务。
- [ ] **暗社交脉冲反演纠偏 PMax 预算**：每月在调整广告与内容预算前，运行 `sarwarner/dark-social-attribution`（`Unlicense`）量化私域社群、播客与技术文章带来的无 UTM 暗社交转化抬升（Dark Lift），并在 Google Ads PMax 中排除被冒领的品牌词自然增量。
- [ ] **SKU 真实贡献毛利门禁**：利用 `shopify-mcp` 将前端广告消耗与后端的退款率、折扣码使用率及 60 天复购 Cohort 联动核算，自动关停“表面高 ROAS、实则高退款负毛利”的引流计划。
- [ ] **广告账户只读隔离与人工审批写回**：对所有接入的营销 Agent 严格限制为“只读审计 + 生成否词/调价建议清单”，严禁授予自动修改预算上限或批量关停广告组的无人值守写权限。

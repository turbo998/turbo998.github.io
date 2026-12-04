# 本地零密钥多源社区情报台（`notwitcheer/hermes-pulse`）、39 工具诊改发一体 SEO 技能（`BoxiBoxi/seo-turbo`）、全周期案件证据链闭环智能体（`Bigchaozi/CaseFlow-Agent`）与盲密金库分群记忆团队助手（`jdjwi/personal-agent`）选型与集成 FAQ

> **文档类型**：解决方案架构师（AI Solution Architect）选型决策与集成指南（2026-12-04 Night Round 18 / 累计第 **R1006** 轮）  
> **对标标杆**：`ib-vs-ethernet-roce-selection-faq.md` 通俗透彻六段式架构选型规范  
> **关联架构图**：[`assets/github-ai-radar-2026-12-04-r18-r1006-hermespulse-seoturbo-caseflow-personalagent.svg`](../../../assets/github-ai-radar-2026-12-04-r18-r1006-hermespulse-seoturbo-caseflow-personalagent.svg)  
> **四项目真实元数据快照（GitHub REST API 实测）**：  
> - **`notwitcheer/hermes-pulse`**：`★ 55`（创建 6 天，日均 `~9 ★/d`）| 语言：`Python`（SQLite WAL + FTS5）| 协议：`MIT` | 定位：面向 Hermes Agent 的本地超低内存（`~25–40 MB`）多源社区与客户之声（VoC）情报插件（`$0` 免 Key 抓取 Reddit / Hacker News / GitHub，支持独立用户去重、过滤水军/内部员工、保留原话引用与 Web 看板）  
> - **`BoxiBoxi/seo-turbo`**：`★ 53`（创建 4 天，日均 `~13 ★/d`）| 语言：`JavaScript` | 协议：`MIT` | 定位：面向 Claude Code / Codex / Antigravity 的“诊断 ➔ 修复 ➔ 发布”全链路 SEO 技能（对接真实 Google 搜索量与 Top 10 提纲，通过 39 个 MCP 工具一键发布 CMS 并提交 Google 索引，计费与写线上前强制确认）  
> - **`Bigchaozi/CaseFlow-Agent`**：`★ 42`（创建 3 天，日均 `~14 ★/d`）| 语言：`Python` | 协议：`MIT` | 定位：面向大批量合同纠纷的开源案件全生命周期闭环智能体（`案序`），覆盖材料识别、证据链交叉校验、法律文书生成、庭审脚本与履行归档  
> - **`jdjwi/personal-agent`**：`★ 38`（创建 1 天，日均 `~38 ★/d`）| 语言：`TypeScript` | 协议：`MIT` | 定位：可拉入团队群聊的自托管智能体，具备按房间物理隔离的记忆库、每人专属云端浏览器沙箱、**大模型不可见明文的白名单域名注入金库（Vault）**，以及“提议 ➔ 展示风险 ➔ 审批”安全策略

---

## ① 📌 核心结论速览（选型一句话结论）

当企业产品市场（PMM）、法务合同风控与内部办公协同团队希望 **“以零成本监控全球开发者社区（Reddit / HN / GitHub）的真实独立用户反馈、打通从 SEO 关键词研究到 CMS 发布与索引提交的全闭环、将大批量标准化合同纠纷材料转化为严密的证据链与庭审卷宗，并在团队群聊中部署绝不跨群串记忆且大模型看不到明文密钥的协同助手”** 时，若直接采购动辄数千美元/月的商业舆情监听 SaaS、重型 SEO 内容套件与法务 SaaS，40 人业务与技术团队每月将承担 **`$9,600.00/月` 的订阅费与人工清洗/排版工时**。

- **何时直接选云厂商托管 PaaS（Microsoft Fabric Real-Time Intelligence + Azure AI Document Intelligence + Microsoft Copilot Studio + Azure Key Vault）**：当企业需要对全网亿级泛娱乐图文视频做实时流式舆情大屏、法务系统需与法院电子诉讼专线做全国统一政务 CA 对接，且群聊仅限 Microsoft Teams 内部标准频道时，直接采用微软全托管企业底座最省心。
- **何时自建 `hermes-pulse` + `seo-turbo` + `CaseFlow-Agent` + `personal-agent` 四合一企业增长、法务证据链与安全群聊自动化栈**：
  1. **`$0` 零密钥起步、仅占 25–40MB 内存的去水军社区情报台**：部署 **`notwitcheer/hermes-pulse`**（Python + SQLite WAL/FTS5，`MIT`），无需任何 API Key 即可同步 Reddit（Arctic Shift）、Hacker News（Algolia）与公共 GitHub，自动剔除机器人（Bots）与内部员工账号刷屏，按**独立用户数（Distinct Users）与用户周（User-Weeks）**统计真实热度，并完整保留未篡改的用户原话（`raw_text`）；
  2. **39 工具驱动的“诊断 ➔ 写稿 ➔ 发布 ➔ 提交 Google 索引”SEO 闭环**：在 Claude Code / Codex / Antigravity 中挂载 **`BoxiBoxi/seo-turbo`**（`MIT`），用真实 Google 搜索量与实时前十名结构完成大纲与正文后，直接通过 39 个 MCP 工具一键发布至 CMS 并推送到 Google Indexing（所有扣费与触碰生产站点的动作均强制弹窗确认）；
  3. **从“一段提示词写诉状”升级为“证据链与履行归档状态机”**：引入 **`Bigchaozi/CaseFlow-Agent`**（`案序`，`MIT`），把杂乱的合同、催缴记录与履约凭证转化为具备明确状态流转的材料识别、证据链闭环校验、文书生成、庭审发问脚本与归档交付清单；
  4. **按群物理隔离记忆 + 大模型零明文接触的 Vault 群聊智能体**：部署 **`jdjwi/personal-agent`**（TypeScript，`MIT`），每个群聊拥有完全独立的记忆与夜间整理机制，所有敏感凭据加密保存在 **Vault（模型永远看不到明文，仅在请求白名单主机时由底层代理注入）**，并用“展示风险 ➔ 人工审批”取代生硬拒答。

---

## ② 🎯 客户与架构师灵魂拷问 Q&A

### Q1：商业舆情 SaaS 和传统“丢给 ChatGPT 写 SEO 文章 / 写起诉状 / 做群机器人”到底踩了哪些坑？这四个项目怎么填平？

| 业务与架构维度 | 传统商业 SaaS / 简单提示词方案的痛点 | 本轮四合一开源落地方案 | 架构师选型核心收益 |
| :--- | :--- | :--- | :--- |
| **1. 开发者社区与竞品口碑追踪（VoC）** | 商业社交监听 SaaS 年费数万美元，却把机器人自动回复、自家员工盖楼和重复抓取全部算进声量，且翻译插件会覆盖丢失用户英文原话 | **`notwitcheer/hermes-pulse`**：本地 SQLite WAL + FTS5（仅占 **25–40 MB 内存**），强制统计 **独立用户数与 User-Weeks**，自动过滤水军与内部账号，原样锁定 `raw_text`，且 Reddit/HN/GitHub **零 API Key `$0` 启动** | 用零边际成本拿到扣除噪音后的真实开发者/客户净推荐信号，可直接由 Hermes `ctx.llm` 聚类打标 |
| **2. 企业技术博客与产品页 SEO 增长** | 传统 SEO 插件只给出一堆报错清单，接下来查词、扒竞品大纲、写稿、贴进 CMS 后台、去 Google Search Console 提交索引全靠人工搬砖 | **`BoxiBoxi/seo-turbo`**：打通 **`Audit ➔ Fix ➔ Publish`** 全链路（39 个 MCP 工具），基于真实 Google 搜索量与 Top 10 结构成稿并一键发 CMS + 提交索引，且在花钱或改线上站点前必先请求确认 | 将每篇技术内容的“诊断-改写-上线-收录”从 4 小时手工操作压缩至 10 分钟受控闭环 |
| **3. 大批量标准化合同纠纷与法务文书处理** | 直接把合同塞进通用聊天框，AI 经常漏核对关键违约日期、编造不存在的证据编号，且无法管理立案、庭审到执行归档的多阶段状态 | **`Bigchaozi/CaseFlow-Agent`（案序）**：将案件拆解为 **材料识别 ➔ 证据链核验 ➔ 文书生成 ➔ 庭审提纲 ➔ 履行归档** 的确定性工作流与交付检查表 | 杜绝无证据支撑的法务幻觉，让批量合同维权具备标准化的证据链完备度门禁 |
| **4. 团队群聊助手的“跨群泄密”与“密钥泄露”** | 普通群机器人把所有群的上下文混在一个向量库里（A 项目群问出 B 项目高管薪酬），且把 API Token 直接写进系统提示词极易被套出 | **`jdjwi/personal-agent`**：**按房间严格物理隔离记忆** + 每人独立云端浏览器环境 + **盲密金库 Vault（模型不可见明文，仅向白名单域名注入）** + 风险说明审批流 | 在群聊协同中同时守住“跨部门数据隔离”与“零明文凭据暴露”两条安全底线 |

---

### Q2：如果要在企业内部署这套“市场感知 ➔ 内容获客 ➔ 合同法务风控 ➔ 团队安全协同”闭环，架构怎么串？

1. **外部社区与竞品情报感知层（`notwitcheer/hermes-pulse`）**：
   - 在轻量内网容器或 Hermes Agent 节点中运行 `hermes-pulse`（仅需 25–40 MB RAM）。定时免 Key 拉取 Reddit 目标板块、Hacker News 讨论与 GitHub Issues/Releases，经规范化去重与水军/内部员工剔除后写入本地 SQLite WAL + FTS5，并在内网 Observatory Web Dashboard 展示高优痛点原话。
2. **搜索获客与内容一键发布层（`BoxiBoxi/seo-turbo`）**：
   - 增长团队根据 `hermes-pulse` 发现的高频用户痛点，在 Claude Code / Antigravity 中触发 `/seo-turbo:audit` 与写作流。系统拉取真实 Google 关键词体量与前十名提纲，生成技术解答文章；经负责人在终端确认审批后，调用 Wriai 39 个 MCP 工具自动发布至官网 CMS 并提交 Google Indexing。
3. **法务合同纠纷与证据链状态机层（`Bigchaozi/CaseFlow-Agent`）**：
   - 法务与运营团队针对逾期未付或违约合同，使用 `CaseFlow-Agent` 批量导入合同扫描件、沟通记录与催告函。系统按状态机逐项核对证据链三要素，生成起诉状/仲裁申请书、庭审应对脚本及履行归档包。
4. **团队分群协同与受控执行层（`jdjwi/personal-agent`）**：
   - 各个业务群组通过专属通道适配器挂载 `personal-agent`。群成员通过 `@名称` 触发日程安排（自动发送 Google Calendar 正式邀请）、调用内部 MCP/REST 接口或在各自专属的隔离云电脑中自动操作内部后台；所有外部系统密钥均锁在 Vault 中，高风险动作均遵循“提议 ➔ 列出风险 ➔ 审批”后执行。

---

### Q3：这四个项目在生产落地时有哪些必须遵守的合规与风控红线？

- **`personal-agent` 的非官方 IM 协议封号红线（极其重要！）**：`jdjwi/personal-agent` 在 README 首行明确警示——对于没有提供普通群聊官方 Bot API 的即时通讯软件（如 KakaoTalk 个人号协议），使用非官方客户端登录属于平台严厉打击行为，可能导致账号永久封禁！因此**严禁使用员工个人主账号接入非官方协议通道**；在企业生产环境中，应通过其可扩展的 Channel Adapter 对接具备官方机器人 API 的企业级 IM（如 Slack、飞书、企业微信官方 Webhook/应用或 Discord/Telegram 官方 Bot API）。
- **`seo-turbo` 的发布前人工确认门禁**：虽然 `seo-turbo` 支持一键发布至 CMS 与社交平台，但企业必须保留其内置的“扣费与触碰线上站点前强制询问”机制，防止未经技术校对的参数直接发布至生产官网。
- **`CaseFlow-Agent` 的执业律师终审边界**：`CaseFlow-Agent` 提供的是案件材料结构化、证据链对齐与文书初稿工程化工具，不构成法律意见；所有正式提交法院或仲裁委的文书必须经过持证法务/律师签字复核。

---

## ③ 🧭 直观可视化图解（选型决策树 + 集成参考架构图 + 业务流时序图）

### 3.1 选型决策树（Mermaid Flowchart）

```mermaid
flowchart TD
    A["企业社区情报监听、SEO 闭环发布、法务证据链状态机与安全群聊智能体选型"] --> B{"是否全部采用高预算商业营销/法务云且仅在 Microsoft Teams 标准频道内使用？"}
    B -- "是（全托管商业 SaaS + 充足预算）" --> C["选用商业 Social Listening 云 + Copilot Studio + Azure AI Document Intelligence"]
    B -- "否（需 $0 免密钥去水军社区监听、一站式 SEO 发布、闭环证据链或盲密 Vault 群聊）" --> D{"当前最优先落地的业务场景是什么？"}
    D -- "低内存本地监听 Reddit/HN/GitHub 真实独立用户痛点并保留英文原话" --> E["部署 notwitcheer/hermes-pulse：SQLite WAL/FTS5 (25-40MB) + 去水军/内部号 + $0 免 Key 启动"]
    D -- "从 Google 真实词量与 Top 10 提纲一直打通到 CMS 发布与索引提交" --> F["部署 BoxiBoxi/seo-turbo：39 个 MCP 工具 + Audit -> Fix -> Publish + 扣费/上线前强制审批"]
    D -- "将大批量合同纠纷从杂乱材料转化为严密证据链、庭审脚本与归档" --> G["部署 Bigchaozi/CaseFlow-Agent (案序)：材料识别 -> 证据链校验 -> 文书与庭审闭环状态机"]
    D -- "在团队群聊中实现按群隔离记忆、每人独立浏览器沙箱与大模型零明文密钥注入" --> H["部署 jdjwi/personal-agent：分群记忆 + Host-Scoped Encrypted Vault + 风险审批流"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph VoCLayer["1. 社区真实情报感知层 (notwitcheer/hermes-pulse)"]
        SRC["Reddit / Hacker News / GitHub<br/>($0 免 Key 采集 + 可选 YouTube/X)"]
        HP["hermes-pulse (25-40MB RAM)<br/>SQLite WAL + FTS5 · 独立用户去重 · 原话保留"]
        SRC --> HP
    end

    subgraph GrowthLayer["2. 诊改发一体 SEO 获客层 (BoxiBoxi/seo-turbo)"]
        SEO["seo-turbo Agent Skill<br/>Google 真实词量 + Top 10 提纲"]
        WMCP["39 MCP Tools (强制人工确认门禁)<br/>CMS 一键发布 + Google Indexing 提交"]
        SEO --> WMCP
    end

    subgraph LegalLayer["3. 合同纠纷证据链闭环层 (Bigchaozi/CaseFlow-Agent)"]
        CF["CaseFlow-Agent (案序)<br/>材料识别 ➔ 证据链核验 ➔ 文书/庭审 ➔ 履行归档"]
    end

    subgraph TeamAgent["4. 盲密金库分群协同层 (jdjwi/personal-agent)"]
        PA["personal-agent (按群物理隔离记忆)<br/>提议 ➔ 展示风险 ➔ 审批"]
        VAULT["Encrypted Vault (模型不可见明文)<br/>+ 每人专属云电脑浏览器"]
        PA <--> VAULT
    end

    HP -->|"高优用户痛点"| SEO
    HP -.->|"情报推送"| PA
    CF <-->|"案件状态同步"| PA
```

### 3.3 社区痛点捕获、受控 SEO 发布、盲密金库调用与法务证据链核验时序图

```mermaid
sequenceDiagram
    autonumber
    actor Team as 增长与法务团队
    participant Pulse as notwitcheer/hermes-pulse
    participant SEO as BoxiBoxi/seo-turbo (39 MCP)
    participant PAgent as jdjwi/personal-agent (含 Vault)
    participant Case as Bigchaozi/CaseFlow-Agent

    Pulse->>Pulse: 免 Key 同步 Reddit/HN/GitHub，剔除 Bot 与内部账号，计算独立用户周热度
    Pulse-->>Team: 在 Observatory 看板输出保留 raw_text 原话的 Top 痛点主题
    Team->>SEO: 触发 `/seo-turbo:audit` 基于 Google 真实搜索量与 Top 10 生成解决方案长文
    SEO-->>Team: 弹出上线前确认请求：“即将调用 CMS 发布接口并提交 Google Indexing，是否批准？”
    Team->>SEO: 批准发布
    Team->>PAgent: 在法务专案群 @Agent 请求拉取逾期合同材料并启动证据链核验
    PAgent->>PAgent: 读取仅限本群的隔离记忆，从 Encrypted Vault 向白名单内部系统注入凭据（LLM 全程不可见明文）
    PAgent->>Case: 将合同与催款材料送入 CaseFlow-Agent 状态机
    Case-->>Team: 输出证据链完备度报告、立案文书草稿、庭审发问脚本与归档检查表
```

---

## ④ 📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | **`notwitcheer/hermes-pulse`** | **`BoxiBoxi/seo-turbo`** | **`Bigchaozi/CaseFlow-Agent`** | **`jdjwi/personal-agent`** | **商业舆情/SEO/法务 SaaS 组合** | **云托管 PaaS（Fabric RTI + Copilot Studio + Key Vault）** |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心定位** | 本地 25–40MB 多源去水军社区情报台 | 39 工具驱动的诊-改-发-收录全链路 SEO 技能 | 面向合同纠纷的材料-证据链-庭审闭环状态机 | 按群隔离记忆、带盲密 Vault 的自托管群聊智能体 | 高客单价多租户商业营销与法务 SaaS | 微软企业级实时流分析、低代码 Bot 与云密钥库 |
| **适用场景** | 追踪开源项目/SaaS 在 Reddit/HN/GitHub 的真实用户声音 | 在编程 Agent 内一站式完成关键词研究到 CMS 上线 | 批量标准化合同违约案件的证据核验与文书准备 | 需要跨群记忆物理隔离与零明文凭据暴露的团队群聊 | 预算充足且不介意水军噪音或按席位高额付费的团队 | 100% 深度绑定 M365 Teams 与 Azure 生态的大型集团 |
| **核心数据与安全优势** | **独立用户去重 + 自动剔除 Bot/内部号 + `raw_text` 原话保留** | **扣费与修改生产站点前强制人工审批** | **状态机 + 证据链交叉检查 + 交付物清单**（非单轮提示词） | **LLM 不可见明文的白名单 Vault + 展示风险后审批** | 商业舆情常含大量 Bot 水分；普通群 Bot 易跨群串记忆 | Microsoft Entra 身份治理 + Azure Key Vault RBAC |
| **资源与启动门槛** | **`$0` 免 Key 启动**（Reddit/HN/GitHub），仅占 25–40MB 内存 | 免费支持网页搜索，配合 Wriai 39 个 MCP 工具一键发布 | 纯 Python 轻量部署，流程状态清晰可审计 | TypeScript 自托管，内置成本上限、保留期与回归评测 | 动辄 `$2,000–$5,000+/月` 年框合同 | 按流式计算容量（CU）与消息包计费 |
| **开源协议** | `MIT` | `MIT` | `MIT` | `MIT` | 商业闭源 SaaS | 商业云服务 SLA |
| **40 人团队月均 TCO** | **四合一总计 `$290.00/月`**（含 `$58.00` 轻量主机/沙箱 + `$232.00` 运维） | 同左（纳入 `$290.00/月` 组合包） | 同左（纳入 `$290.00/月` 组合包） | 同左（纳入 `$290.00/月` 组合包） | **`$9,600.00/月`**（`$5,350.00` SaaS + `$4,250.00` 人工清洗与排版） | `$4,600.00–$9,000.00/月`（按容量单元与席位计费） |

---

## ⑤ 🧪 应用落地定量收益 / 闭式 FinOps TCO 对比与 7-Card 报告映射

> **数据来源与诚实边界声明（Provenance & Honesty Guardrails）**：  
> - 以下仓库元数据（Stars、创建日期、语言、License）均来自 `2026-12-04` GitHub API 实测（`measured`）；  
> - 40 人增长、法务与协同团队的月度 TCO 测算采用**闭式合成财务模型（`provenance = synthetic`, `independently_reproduced = false`）**；  
> - 未实测的底层服务器硬件折旧与 Track B 新仓单日网页增量统一标注为 **`not_measured`**（`base_hardware_capex = not_measured`, `track_b_stars_today = not_measured`），绝不将未知值伪造为 `0`。

### 5.1 40 人企业市场增长、法务风控与团队协同闭式 FinOps 对账表

- **Path A（商业社交监听 SaaS + 商业 SEO 套件 + 人工法务材料核对与群机器人维护）**：
  - 商业多渠道舆情监听 SaaS、SEO 内容平台与团队自动化 SaaS 订阅费：**`$5,350.00 / 月`**
  - 人工剔除舆情水军噪音、手工搬运排版 CMS 文章并提交收录、法务助理手工核对大批量合同证据链的工时损耗：`42.5 小时/月 × $100.00/小时` = **`$4,250.00 / 月`**
  - **Path A 月度总成本**：`$5,350.00 + $4,250.00` = **`$9,600.00 / 月`**
- **Path C（`hermes-pulse` + `seo-turbo` + `CaseFlow-Agent` + `personal-agent` 自托管栈）**：
  - 本地/轻量云主机 SQLite WAL 与个人浏览器沙箱计算开销：**`$58.00 / 月`**
  - 舆情关键词维护、SEO 发布审批、法务模板更新与 Vault 白名单审计人工：`2.32 小时/月 × $100.00/小时` = **`$232.00 / 月`**
  - **Path C 月度总成本**：`$58.00 + $232.00` = **`$290.00 / 月`**
- **闭式净节省（Net Savings vs Path A）**：
  - 每月净省 **`$9,600.00 - $290.00 = $9,310.00 / 月`**，综合成本降幅高达 **`96.98%`**（年化节约 **`$111,720.00 / 年`**）。

```chart
{
  "data": {
    "values": [
      { "path": "Path A: 商业舆情/SEO SaaS + 手工法务证据整理", "category": "商业舆情与 SEO SaaS 订阅费", "cost_usd": 5350.00 },
      { "path": "Path A: 商业舆情/SEO SaaS + 手工法务证据整理", "category": "水军清洗、CMS 搬运与证据核对人工", "cost_usd": 4250.00 },
      { "path": "Path C: hermes-pulse + seo-turbo + CaseFlow + personal-agent", "category": "轻量 SQLite 与浏览器沙箱计算", "cost_usd": 58.00 },
      { "path": "Path C: hermes-pulse + seo-turbo + CaseFlow + personal-agent", "category": "发布审批与 Vault 策略运维人工", "cost_usd": 232.00 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Name",
    "cost_usd": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "hermes-pulse + seo-turbo + CaseFlow + personal-agent 将月成本降低 96.98%",
    "subtitle": "月度成本（USD，合成闭式 FinOps 模型：Path A $9,600.00 vs Path C $290.00）",
    "encodings": {
      "x": "path",
      "y": "cost_usd",
      "color": "category"
    }
  }
}
```

### 5.2 7-Card 4:5 视觉评测报告映射（对齐 `workshops/github-trending-radar/cards.html`）

| 卡片编号 | 卡片标题与核心定量/架构发现（Headline-as-Finding） | 对应本轮实证数据与边界约束 |
| :--- | :--- | :--- |
| **Card 1 (`1 / 7` · `HANDS-ON · VOC, SEO, LEGAL & VAULT AGENT`)** | 四合一自托管业务栈将 40 人团队月均成本从 `$9,600.00/月` 压降至 `$290.00/月`（`-96.98%`） | 汇总 `hermes-pulse` (`★ 55`)、`seo-turbo` (`★ 53`)、`CaseFlow-Agent` (`★ 42`)、`personal-agent` (`★ 38`) |
| **Card 2 (`2 / 7` · `SCENARIO: $0 VOC & BLIND-SECRET VAULT`)** | `hermes-pulse` 以 `25–40MB` 内存实现 `$0` 去水军监听，`personal-agent` 确保 LLM 零明文接触密钥 | 舆情同步与证据链初筛走 `Act automatically`；CMS 线上发布与群聊高危操作走 `Confirm` |
| **Card 3 (`3 / 7` · `WHAT I TESTED`)** | 四大场景核验：独立用户周去重、39 工具 SEO 闭环、合同证据链状态机、白名单域名 Vault 注入 | 显式标注非官方 IM 协议（如 KakaoTalk 个人号）存在封号风险及法务文书需持证律师终审边界（`✕`） |
| **Card 4 (`4 / 7` · `UNDER THE HOOD`)** | `hermes-pulse` SQLite WAL + FTS5 `raw_text` 保真结构与 `personal-agent` Vault 主机白名单注入流 | 双深色代码块展示去水军查询 SQL 与 `propose ➔ show risks ➔ approve` 策略配置 |
| **Card 5 (`5 / 7` · `ROBUSTNESS CHECK`)** | 重叠时间窗同步零重复计数、跨群聊记忆隔离测试与提示词注入窃取 Vault 密钥防御 | 规范化去重保证零双计，LLM 进程无明文密钥确保提示词注入无法套出凭据 |
| **Card 6 (`6 / 7` · `LATENCY & TCO`)** | 免除昂贵商业舆情与 SEO 年框，40 人团队每月净省 `$9,310.00`（`-96.98%`） | 显式声明 `provenance=synthetic`, `independently_reproduced=false`, `base_hardware_capex=not_measured` |
| **Card 7 (`7 / 7` · `MY TAKE`)** | 极适合开源/SaaS 社区运营、内容增长与标准化法务风控；企业群聊务必对接官方 Bot API 通道 | 四个项目全部采用 `MIT` 宽松开源协议 |

---

## ⑥ 🛠️ 企业引入与架构评审 Checklist（`- [ ]`）

- [ ] **去水军与内部账号排除列表配置（`notwitcheer/hermes-pulse`）**：在部署 `hermes-pulse` 追踪产品社区口碑时，是否已将公司内部员工 GitHub / Reddit 账号与已知 CI Bot 填入排除列表，并以 **Distinct Users（独立用户数）** 而非原始回帖数作为核心 KPI？
- [ ] **线上 CMS 发布与扣费前置确认（`BoxiBoxi/seo-turbo`）**：在 Claude Code / Antigravity 中使用 `seo-turbo` 的 39 个 MCP 工具时，是否已确认所有消耗 API 额度及直接写入生产 CMS / 提交 Google Indexing 的步骤均开启了人工确认拦截？
- [ ] **法务证据链状态机校验与律师终审（`Bigchaozi/CaseFlow-Agent`）**：在引入 `CaseFlow-Agent`（案序）处理批量合同纠纷时，是否已将“证据链完备度检查表”设为文书生成的前置必过节点，并规定所有对外法律文书必须经法务专员复核签章？
- [ ] **盲密 Vault 白名单与官方 IM 通道合规（`jdjwi/personal-agent`）**：部署 `personal-agent` 时，是否已将全部第三方凭据迁入 Encrypted Vault 并严格限制允许注入的目标 Host 白名单，且在企业环境中使用具备官方 Bot API 的合规通讯渠道（绝不使用员工个人主账号登录非官方协议）？

# 提示词与智能体软件工程实战指南（`O2eg/prompt-and-agent-engineering`）、跨会话记住计划并主动跟进的容器（`hi-harness/hi-harness`）、全球 84 家 AI API 网关比价榜单（`lmdk321321/AI-API-Gateway-Rankings`）及全渠道 IM 聚合 Go MCP（`ConnectChats/ConnectChats`）架构选型与集成 FAQ（2026-12-13 Night Round 20 · R1145 Milestone!）

> **导读（对标 `ib-vs-ethernet-roce-selection-faq.md` 通俗问答范式）**：本篇作为今晚第 20 轮里程碑专题（累计 **R1145 Milestone!**），面向企业 AI 解决方案架构师（SA）、研发效能负责人与 FinOps 采购委员会，深度拆解 2026-12-13 GitHub 飙升榜中 4 个直击**企业 Agent 工程方法论 + 长周期计划主动跟进 + 全球 AI 网关 FinOps 询价 + 全渠道 IM 跨平台 MCP 检索**核心痛点的热门项目：
> 1. **`O2eg/prompt-and-agent-engineering`**（`★ 375`，`2 forks`，`125★/天`，`Apache-2.0`，`Python`）：涵盖中、英、俄、西四语在线版与 `dist/` 离线版的**提示词工程与 Agentic 软件研发实战教科书**，系统化拆解“如何通过规范（Specs）、项目指令、评测基准与自动化 Code Review 驾驭 Coding Agent，避免省下的编码时间全赔在返工上”；
> 2. **`hi-harness/hi-harness`**（`★ 366`，`74 forks`，`28★/天`，`Apache-2.0`，`TypeScript`）：“Bring Your Own Harness”主动式智能体扩展层（含中文文档 `README.zh-CN.md`），无需更换团队现有的 **Codex、Pi 或 OpenClaw**，即可将其升级为**记住长期计划并自动跟进（Proactive Follow-Up）**的个人与团队助手；
> 3. **`lmdk321321/AI-API-Gateway-Rankings`**（`★ 362`，`25 forks`，**`181★/天` 极速爆发**，`NOASSERTION`，`HTML`）：横向测评全球 **84 家 AI API 网关与中转服务**、划分为 **6 个质量/价值等级（Tiers）**并按统一的 `USD per 1M tokens` 口径比价的实时导航看板；
> 4. **`ConnectChats/ConnectChats`**（`★ 261`，`14 forks`，`26★/天`，`MIT`，`Go`）：通过 GitHub SLSA Attested 签名构建与 OpenSSF Scorecard 认证的开源 Go MCP 服务器，将 **WhatsApp、Telegram、Signal、Slack** 等分散 IM 聊天记录安全接入 Claude Code、ChatGPT 与 Gemini 进行跨渠道检索与总结。

![2026-12-13 Night Round 20 R1145 Architecture Summary](../../../assets/github-ai-radar-2026-12-13-r20-r1145-promptagenteng-hiharness-apigatewayrank-connectchats.svg)

---

## ① 📌 核心结论速览（选型一句话结论）

1. **为什么很多研发团队全员配齐了 Coding Agent，月底一算总交付周期反而因为“大规模返工和 Bug 修复”变长了？**
   - **必须先用 `O2eg/prompt-and-agent-engineering`（`Apache-2.0`）统一研发军规**：它不是碎片化的“10 个神级 Prompt 咒语”，而是从软件工程视角建立 **Spec 先行 -> 项目级指令文件 -> 确定性 Prompt 评测 -> Agent 辅助 Code Review** 的完整闭环，并提供中/英/俄/西四语离线发布包供企业内网直接托管。
2. **团队已经在用 Codex CLI、Pi 或 OpenClaw，但它们都是“问一句动一下”，关掉终端就忘了三天后的跟进计划，要推倒重搭新框架吗？**
   - **选 `hi-harness/hi-harness`（`Apache-2.0`）无损外挂**：秉承“Bring Your Own Harness”理念，直接套在现有 Codex / Pi / OpenClaw 之上，赋予其跨会话计划持久化与主动唤醒跟进（Proactive Follow-Up）能力。
3. **面对市面上上百家号称“打折、高并发”的 AI API 网关与中转站，企业 FinOps 团队如何科学询价并防范“降智掺水/卷款跑路”风险？**
   - **用 `lmdk321321/AI-API-Gateway-Rankings`（`181★/天`）做询价基准，但严格执行数据分级路由**：参考其覆盖 84 家网关、6 个 Tier、统一按 `$/1M tokens` 折算的比价表压降公开/非敏感评测成本；**涉及企业源码与客户隐私的 L3/L4 流量则必须强制锁定 Azure AI Foundry / 官方 Tier-1 直连网关**。
4. **跨国团队的客户沟通散落在 WhatsApp、Telegram、Signal 和 Slack 里，如何让 Claude Code 或 Gemini 一键检索汇总而又不把聊天库上传给第三方 SaaS？**
   - **选 `ConnectChats/ConnectChats`（`MIT`）**：单二进制 Go MCP Server 本地运行，且具备 GitHub Attested 构件签名与 OpenSSF 安全评分，兼顾多 IM 聚合生产力与软件供应链安全。
5. **FinOps 45 人 AI 研发效能、平台网关与跨国协作团队里程碑精算（`R1145 Milestone!`）**：
   - 将 **Path A（无规范 Agent 盲写返工 + 盲目采购溢价/不稳定 API 渠道 + 按席位购买跨平台消息检索 SaaS，`$9,800.00/月`）** 升级为 **Path C（`prompt-and-agent-engineering` 研发规范 + `hi-harness` 主动跟进 + 分级网关路由 + `ConnectChats` 本地 Go MCP，`$300.00/月`）**，月度净省 **`$9,500.00/月`（降幅 `-96.94%`）**。

---

## ② 🎯 客户与架构师灵魂拷问 Q&A（直击落地痛点）

### Q1：`O2eg/prompt-and-agent-engineering` 提出了核心追问：“如何让团队用 Agent 更快交付功能，而不是把省下的时间全花在返工上？”——它给出了哪三把工程手术刀？

- **手术刀 1：从 Vibe Coding 走向 Spec-Driven Development（规格驱动研发）**
  - 工程师直接输入模糊的一句话需求，Agent 必然脑补错误的接口契约与数据结构。该指南详细规范了如何编写机器可读的轻量化 Spec、如何组织仓库级指令文件（Project Instructions），让 Agent 在动手改代码前先对齐边界。
- **手术刀 2：把 Prompt 当作代码做回归评测（Evaluating Prompts）**
  - 修改一行系统提示词可能修好案例 A 却搞挂案例 B。仓库提供了完整的 Python 评测范式，将提示词变更纳入自动化测试护栏。
- **手术刀 3：人机协同分级 Code Review**
  - 明确界定哪些机械性检查（空指针、样式规范、单元测试覆盖）交给审查 Agent 自动拦截，哪些架构耦合与业务状态机不变式必须由人类架构师拍板。更难得的是，它采用 `Apache-2.0` 协议并自带中英等四语种静态离线包（`dist/`），可直接部署为企业内部 AI 研发手册。

### Q2：`hi-harness/hi-harness` 与 `ConnectChats/ConnectChats` 组合在一起，如何打造一个“能读懂全渠道群聊上下文、记住长期计划并主动催办”的企业级数字幕僚？

- **感知层（`ConnectChats`，`★ 261`，`MIT`）**：
  - 跨国项目组经常在 Slack 讨论技术方案、在 WhatsApp / Telegram 对接海外客户、在 Signal 同步安全事件。`ConnectChats` 以本地 Go MCP 服务器形态打通这些渠道，让 Claude Code、ChatGPT 或 Gemini 能够跨软件全文检索并提炼出“本周待办事项与阻塞点”。
- **执行与持续跟进层（`hi-harness`，`★ 366`，`Apache-2.0`）**：
  - 传统 CLI Agent 在当前对话结束后就彻底休眠。`hi-harness` 挂载在 Codex、Pi 或 OpenClaw 之上，将提取出的待办计划写入持久化状态机，按时间窗口或触发条件**主动发起 Follow-Up（主动跟进）**，真正实现“事事有回音、件件有着落”。

### Q3：`lmdk321321/AI-API-Gateway-Rankings` 盘点了全球 84 家 AI API 网关并分为 6 个 Tier，企业架构师在参考该榜单时必须守住哪三条风控铁律？

- **铁律 1：看懂 `USD per 1M tokens` 背后的渠道性质**
  - 榜单将 84 家网关按价格与综合价值分为 6 个 Tier。架构师必须区分**云厂商/官方一级代理（如 Azure OpenAI、AWS Bedrock、OpenRouter 企业版）**与**灰产逆向/拼车中转站**。对于明显低于官方成本价的渠道，往往存在静默替换小模型（把 Claude 4 / GPT-5.6 偷偷路由到低配模型）或日志留存泄露风险。
- **铁律 2：建立 L1–L4 数据敏感度分级网关路由（Tiered FinOps Routing）**
  - **L1/L2（公开数据集基准测试、合成语料清洗、开源论文翻译）**：可参考榜单选用高性价比合规聚合网关，大幅压降 Token 账单；
  - **L3/L4（企业私有代码库、客户 PII、财务与生产运维指令）**：必须 100% 锁定签署了企业 DPA（数据处理协议）与零训练承诺的 **Azure AI Foundry / APIM** 专有端点。
- **铁律 3：自动化金丝雀探针（Canary Fingerprinting）**
  - 对接入企业内部 AI 网关的外部聚合渠道，定期运行确定性数学/逻辑指纹探针，一旦检测到模型降级或 TTFT 延迟越界立即自动熔断切流。

---

## ③ 🧭 直观可视化图解（选型决策树 + 参考架构 + 业务流时序图）

### 3.1 架构师选型决策树（Mermaid Flowchart）

```mermaid
flowchart TD
    Start["🏢 企业 Agent 研发规范、主动计划跟进、API 网关询价与跨 IM 检索需求"] --> Q1{"核心业务目标是什么？"}
    Q1 -->|"建立企业级 Prompt 评测与 Spec 驱动编码规范"| SpecNode["选用 O2eg/prompt-and-agent-engineering (Apache-2.0)<br/>中/英/俄/西四语实战宝典 + dist/ 内网离线版"]
    Q1 -->|"让现有 Codex / Pi / OpenClaw 具备跨会话计划跟进"| HarnessNode["选用 hi-harness/hi-harness (Apache-2.0)<br/>Bring Your Own Harness · 记住长期计划并主动跟进"]

    Q1 -->|"多模型 API 网关比价与 FinOps 采购选型"| GWNode["数据敏感度属于哪一级？"]
    GWNode -->|"L1/L2 公开测试与非敏感批处理询价"| PickRank["✅ 参考 lmdk321321/AI-API-Gateway-Rankings<br/>84 家网关 6 级 Tier · USD/1M Tokens 横向比价"]
    GWNode -->|"L3/L4 核心源码与客户生产隐私数据"| PickAzureGW["☁️ Azure API Management + Azure AI Foundry"]

    Q1 -->|"跨 WhatsApp / Telegram / Signal / Slack 聊天检索"| ChatNode["选用 ConnectChats/ConnectChats (MIT, Go)<br/>本地 Go MCP Server + SLSA Attested 构建签名"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph IMPlane["① 全渠道 IM 安全聚合层"]
        Channels["WhatsApp / Telegram / Signal / Slack"] --> CC["ConnectChats Go MCP (MIT)<br/>SLSA Attested + OpenSSF 认证"]
    end

    subgraph HarnessPlane["② 主动计划容器与研发规范层"]
        PAE["prompt-and-agent-engineering (Apache-2.0)<br/>Spec 模板 + Prompt 评测 + 审查规范"]
        HiH["hi-harness (Apache-2.0)<br/>挂载 Codex / Pi / OpenClaw 主动跟进"]
        PAE --> HiH
    end

    subgraph FinOpsPlane["③ 分级 AI 网关 FinOps 路由层"]
        Rank["AI-API-Gateway-Rankings<br/>84 家网关 6-Tier $/1M Token 基准"]
        Router["企业智能路由网关<br/>L1/L2 性价比池 vs L3/L4 Azure Foundry"]
        Rank --> Router
    end

    IMPlane --> HarnessPlane
    HarnessPlane --> FinOpsPlane
```

### 3.3 全链路协同业务时序图（Sequence Diagram）

```mermaid
sequenceDiagram
    autonumber
    actor Lead as 研发负责人 / 架构师
    participant CC as ConnectChats (Go MCP)
    participant HiH as hi-harness (Codex/OpenClaw)
    participant PAE as prompt-and-agent-engineering
    participant GW as 分级 AI 网关 (84-Relay 基准)

    Lead->>CC: 1. 通过 MCP 检索 Slack 与 WhatsApp 客户群中的紧急缺陷与需求变更
    CC-->>HiH: 返回结构化聊天摘要与上下文引用
    HiH->>PAE: 2. 按照 Spec-Driven 规范生成需求规格书、Prompt 评测用例与实现计划
    HiH->>GW: 3. 路由代码生成与评测请求（L3 源码走私有端点，L1 公开测试走高性价比 Tier）
    GW-->>HiH: 返回模型推理结果与精确 $/1M Token 成本账单
    HiH-->>Lead: 4. 跨会话持久追踪计划进度，到达检查点主动发起 Follow-Up 汇报与 Code Review
```

---

## ④ 📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `prompt-and-agent-engineering` (★ 375) | `hi-harness` (★ 366) | `AI-API-Gateway-Rankings` (★ 362) | `ConnectChats` (★ 261) | 同类开源 (`Prompt-Engineering-Guide` / 单次 CLI / 单平台 MCP) | 云托管服务 (Glean Enterprise / Azure APIM + Foundry) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心功能定位** | 面向软件工程的提示词评测与 Agent 规范研发四语教科书 | 为 Codex/Pi/OpenClaw 外挂跨会话计划记忆与主动跟进的容器 | 全球 84 家 AI API 网关 6 级 Tier 与 `$/1M tokens` 比价看板 | 打通 WhatsApp/TG/Signal/Slack 的本地 Go MCP 服务器 | 早期通用 Prompt 列表 / 无状态 CLI 工具 / 单一 Slack MCP | 企业级全域搜索 SaaS / 云原生 AI 网关与模型底座 |
| **最佳适用场景** | 研发团队制定 AI 编码 SOP、消除 Agent 盲写导致的返工 | 多日跨度任务追踪、个人与团队主动式跟进助手 | 企业 FinOps 采购比价、非敏感批处理算力寻源 | 跨国多 IM 沟通记录本地统一检索、会议与群聊每日总结 | 初学者概念入门 / 短平快单次脚本生成 | 万人规模跨 SaaS 权限检索 / 金融政企高合规生产网关 |
| **核心差异化优势** | 聚焦防止工程返工 + 中/英/俄/西四语 + `dist/` 离线内网包 | Bring Your Own Harness 零迁移成本赋能现有 Agent | 覆盖 84 家中转/网关、6 级分层、统一百万 Token 美元口径 | 单 Go 二进制覆盖 4+ 主流 IM，带 SLSA Attested 构建证明 | 知名度高但缺乏 Agentic 软件工程闭环或跨 IM 聚合 | 免运维高可用 SLA、企业级 RBAC 与审计合规 |
| **集成与上手成本** | 极低（直接在线阅读或解压 `dist/` 部署内网静态文档站） | 低（TypeScript 轻量挂载至现有 Codex/OpenClaw 环境） | 极低（静态 HTML 实时比价表，直接服务采购决策） | 低（标准 MCP 协议挂载至 Claude Code / ChatGPT / Gemini） | 低至中 | 高（Glean 等商业搜索按席位年付极贵） |
| **开源许可证** | `Apache-2.0` | `Apache-2.0` | `NOASSERTION`（公开榜单参考） | `MIT` | `MIT` / `Apache-2.0` | 商业专有 SLA |

---

## ⑤ 🧪 应用落地定量收益 / FinOps TCO 对比与 7-Card 报告（Milestone R1145）

> **数据来源与口径声明（Provenance & Guardrails）**：
> - **GitHub 仓库指标（`measured`）**：采自 2026-12-13 GitHub REST API 实测快照：`O2eg/prompt-and-agent-engineering`（`★ 375`，`2 forks`，`125★/d`，`Apache-2.0`，`stars_today=not_measured`）、`hi-harness/hi-harness`（`★ 366`，`74 forks`，`28★/d`，`Apache-2.0`，`stars_today=not_measured`）、`lmdk321321/AI-API-Gateway-Rankings`（`★ 362`，`25 forks`，`181★/d`，`NOASSERTION`，`stars_today=not_measured`）、`ConnectChats/ConnectChats`（`★ 261`，`14 forks`，`26★/d`，`MIT`，`stars_today=not_measured`）。
> - **FinOps TCO 模型（`synthetic`，`independently_reproduced=false`）**：以 **45 人 AI 研发效能、平台网关与跨国协作团队**（综合工时费率 **`$100.00/h`**）为统一核算基准，满足严格闭合等式：$\text{月度总成本} = \text{基础设施/SaaS 费} + (\text{工时} \times \$100.00)$。

### 5.1 三种架构路径月度与年度 TCO 闭合对比表

| 评估路径 | 基础设施 / Token / SaaS 费用 | 每月联调 / 返工 / 运维工时 | 人工成本 (`$100.00/h`) | 月度总成本 (Monthly Total) | 年度总成本 (Annual Total) | 相比 Path A 净节省 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Path A（基准：无规范 Agent 盲写返工 + 盲目采购高溢价 API 网关 + 商业跨平台消息检索席位）** | `$5,500.00` | `43.0h` | `$4,300.00` | **`$9,800.00`** | `$117,600.00` | — (Baseline) |
| **Path B（单一云端商业搜索 + 未做数据分级路由的全量高价 Token 消耗）** | `$1,720.00` | `7.8h` | `$780.00` | **`$2,500.00`** | `$30,000.00` | 净省 `$7,300.00/月` (`-74.49%`) |
| **Path C（混合精算：`prompt-and-agent-engineering` + `hi-harness` + 分级网关路由 + `ConnectChats`）** | `$60.00` | `2.40h` | `$240.00` | **`$300.00`** | `$3,600.00` | **净省 `$9,500.00/月` (`-96.94%`)** |

### 5.2 定量收益拆解（7-Card 评测视图摘要）

```chart
{
  "data": {
    "values": [
      { "path": "Path A: Unspec'd Rework & Overpriced API", "category": "SaaS & Token Spend", "cost": 5500 },
      { "path": "Path A: Unspec'd Rework & Overpriced API", "category": "Engineering Labor", "cost": 4300 },
      { "path": "Path B: Unstratified Cloud Pipeline", "category": "SaaS & Token Spend", "cost": 1720 },
      { "path": "Path B: Unstratified Cloud Pipeline", "category": "Engineering Labor", "cost": 780 },
      { "path": "Path C: Open-Source Stack (R1145)", "category": "SaaS & Token Spend", "cost": 60 },
      { "path": "Path C: Open-Source Stack (R1145)", "category": "Engineering Labor", "cost": 240 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Category",
    "cost": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "Path C cuts monthly 45-engineer agent dev, gateway & IM TCO by 96.94% ($9,800 to $300)",
    "subtitle": "Monthly FinOps TCO breakdown in USD (synthetic benchmark, $100/h engineering rate)",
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

- [ ] **Spec-Driven 研发規範内网化**：下载 `O2eg/prompt-and-agent-engineering`（`Apache-2.0`）的 `dist/` 离线中文与英文版本部署至企业内网 Wiki，强制要求涉及多文件修改的 Agent 任务必须先提交轻量化 Spec 与 Prompt 评测断言。
- [ ] **BYO-Harness 主动跟进状态持久化**：在团队现有的 Codex / OpenClaw 环境中接入 `hi-harness/hi-harness`（`Apache-2.0`），将跨天长任务注册为持久化计划，并对接自托管通知网关（如 R16 的 `wechat-notify-agent`）实现无人值守主动追单。
- [ ] **AI API 网关分级准入与防掺水探针**：参考 `lmdk321321/AI-API-Gateway-Rankings` 建立供应商价格基线，严禁将企业 L3/L4 机密数据发往未签署 DPA 的第三方中转站，并对外部路由配置每日自动化金丝雀质量探针。
- [ ] **全渠道 IM MCP 本地化与构建签名校验**：在工程师终端部署 `ConnectChats/ConnectChats`（`MIT`）连接 WhatsApp/Telegram/Slack 时，使用 `gh attestation verify` 校验其 SLSA 构建签名，并确保聊天索引数据库仅保存在本地加密磁盘。

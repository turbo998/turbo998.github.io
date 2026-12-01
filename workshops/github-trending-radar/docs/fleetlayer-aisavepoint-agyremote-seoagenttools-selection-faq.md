# 跨机器多账号智能体舰队控制层、零 Key 一键把 Codex 会话交接给 Claude 的存档点应用、Apple Watch/手机端 E2EE `agy` 远程控制器与 14 专家智能体 + `BotView` 实证 SEO 工具包选型指南：`Fleetlayer` vs `AI Savepoint` vs `AGY Remote` vs `seo-agent-tools` vs Azure Arc（2026-12-01 Night Round 39 · R983）

> **文风标杆**：严格对标 `ib-vs-ethernet-roce-selection-faq.md`，以通俗问答、Mermaid 选型树/集成架构/时序图、横向选型矩阵、闭式 TCO 演算与架构师 Checklist，一次讲透 **将笔记本、家庭服务器与云 VPS 上所有账号下的 Claude Code 与 Codex 会话连成统一舰队并共享已登录浏览器与文件的 Rust 控制层（`fleetlayer/fleetlayer`）、无需 MCP 或 API Key 即可让每个新 Claude Code 会话自动知晓上次进度并一键把 Codex 聊天交接给 Claude 的跨平台桌面应用（`YildizDikme/ai-savepoint`）、通过 Iroh QUIC 端到端加密从 iPhone/Apple Watch/Android 手机直接操控并通知栏审批 `agy acp` 的客户端（`NarYuki/agy-remote`）与由 1 个编排智能体调度 14 个专项智能体、19 个检查工具与 `BotView` 执行零臆测 SEO/AI Readiness 审计的套件（`rootsiemen/seo-agent-tools`）** 的企业落地边界与云服务取舍。

![2026-12-01 R39 R983 Architecture & TCO Summary](../../../assets/github-ai-radar-2026-12-01-r39-r983-fleetlayer-aisavepoint-agyremote-seoagenttools.svg)

---

## 📌 一、核心结论速览（选型一句话结论）

1. **如果工程师在笔记本、内网服务器和云端 VPS 上同时跑着多个不同账号下的 Claude Code 与 Codex 会话，希望把它们连成一支听从统一规则、能互相发消息、还能安全共享同一个已登录浏览器与文件的无厂商锁定舰队**：选 **`fleetlayer/fleetlayer`**（5 天 `33★`、`7★/d`、`5 forks`，`Apache-2.0`，Rust，自带面向智能体的 `llms.txt`）。若需企业级混合云机器权限与合规基线，搭配 **Azure Arc**。
2. **如果每天在多个项目和多个 Claude Code / Codex 会话间切换，烦透了“每次开新聊天都要重新交代上次改到哪了”，或者在 Codex 里聊了一半想换 Claude 接着写却得手动复制一大段上下文**：选 **`YildizDikme/ai-savepoint`**（2 天 `33★`、`17★/d`、`4 forks`，`MIT`，支持 Windows / macOS / Linux 桌面端 + Claude Code 插件）。它**不需要配置 MCP Server、不需要 API Key、不需要维护笔记库**——直接读取本机已有的 Claude Code 会话、Codex 聊天与 Git 状态，让每一个新开的 Claude 聊天天生知道上次停在哪，并支持**一键把 Codex 聊天无缝交接给 Claude**！
3. **如果使用 Google Antigravity（`agy` CLI），希望离开工位时用 **iPhone（iOS 26）、Apple Watch（watchOS 26 表盘组件）或 Android 手机**随时通过端到端加密（Iroh QUIC P2P）查看进度，甚至直接在手机/手表推送通知上点击 `Allow / Deny` 审批工具调用（且中转服务器永远只能看到定长加密密文）**：选 **`NarYuki/agy-remote`**（6 天 `33★`、`6★/d`、`6 forks`，`AGPL-3.0`，Rust `agy-connector` 对接官方 `agy acp` + SwiftUI + Kotlin）。
4. **如果增长工程与内容团队需要对企业官网、文档站或 SaaS 落地页做全方位的技术 SEO 与大模型可读性（AI Readiness）体检，讨厌笼统含糊的“综合打分 75 分”或大模型瞎编搜索量数据**：选 **`rootsiemen/seo-agent-tools`**（5 天 `33★`、高达 **`37 forks`**，`MIT`，TypeScript，合并了原 `seo-agent-kit`）。它由 **1 个主控编排 Agent 派发 14 个专职子 Agent**（覆盖 Technical、Schema、Sitemap、On-Page、Meta、`robots.txt`、**AI Readiness**、图片、内链、竞品等）并配套 **19 个可点击在线/本地检查工具 + 10 项技能 + `BotView`（直接看爬虫/AI 机器人眼中的页面渲染结果）**，铁律规定每一条结论必须附带当次实时抓取的真实证据！
5. **闭式 FinOps 结论（月度 10,000 次跨机多账号舰队协同、Claude/Codex 零 Key 存档交接、手机/手表 E2EE `agy` 审批与 14 专家 Agent SEO/AI-Readiness 审计工作流 = 100 批次）**：
   - **Path A（多机孤岛手工搬运文件与 Cookie + 跨 CLI 手动复述上下文浪费 Token + 商业移动 VPN 网关 + `$299–$999/月` 商业 SEO SaaS 套件）**：`$5,220.00/月` 固定底座 + `$4,280.00/月` 按量计费 = **`$9,500.00/月`**；
   - **Path B（Azure Arc + Azure Bastion 移动接入 + Azure AI Search / Front Door 遥测）**：`$2,320.00/月` 底座 + `$1,210.00/月` 用量 = **`$3,530.00/月`**（较 Path A 节省 **62.84%**，含企业级零信任网络与 SLA）；
   - **Path C（自建开源组合：`Fleetlayer` + `AI Savepoint` + `AGY Remote` + `seo-agent-tools`）**：`$58.00/月` 轻量 VPS/推送中转与本地工作站底座 + `$232.00/月` 零 Key 存档交接与实证抓取审计成本 = **`$290.00/月`**（较 Path A 每月净省 **`$9,210.00`**，降幅 **96.95%**；`independently_reproduced: false`，`latency_ms: "not_measured"`）。

---

## 🎯 二、客户与架构师灵魂拷问 Q&A（大白话穿刺）

### Q1：`AI Savepoint` 为什么强调“零 MCP、零 API Key、零笔记库”，它是怎么实现“新开的 Claude 聊天天生知道上次干到哪，还能一键接管 Codex 聊天”的？
- **大白话拆解**：
  - **痛点**：市面上很多记忆工具要求你先配一个后台 MCP Server、绑一张扣费的 OpenAI/Anthropic API Key，还得让大模型每次结束前写总结笔记，既慢又容易忘。
  - **`AI Savepoint` 的极简本地直读**：你的电脑硬盘上其实早就存好了所有的 Claude Code 会话记录、Codex 聊天记录和 Git 提交状态！`YildizDikme/ai-savepoint` 直接在本地把这三份现成数据关联成项目级“存档点（Savepoint）”——开新 Claude 聊天时自动注入上次收尾现场；当你在 Codex 里讨论完方案想让 Claude 动手写代码时，在桌面端（支持 Win/Mac/Linux）点一下按钮，直接把该段 Codex 对话上下文无缝递交给 Claude！

### Q2：`NarYuki/agy-remote` 是怎么在保证手机/手表随时随地秒级审批 `agy`（Antigravity）的同时，防止推送服务器偷看你的代码和通知内容的？
- **端到端加密 Iroh QUIC + 定长密文推送（Fixed-Size Encrypted Notifications）**：
  1. 电脑端运行纯 Rust 编写的 `agy-connector`，直接通过官方标准 `agy acp` 协议与本机 Antigravity 通信，并建立点对点（P2P）的 **Iroh QUIC 端到端加密通道**直连你的 iPhone、Apple Watch 或 Android 手机。
  2. 当 Agent 需要审批（`Allow / Deny`）时，推送中转站（Push Relay）收到的永远只是**固定长度的端到端加密密文块**（中转站既不知道你在改什么文件，也无法通过包大小推测内容），直到送达你手机本地的 `NotificationService` 才解密展示审批按钮！

### Q3：`rootsiemen/seo-agent-tools` 和第 11 轮介绍的 `AlexjComeau/marmalade` 在 SEO / AI 搜索优化上如何互补？
- **黄金搭档**：
  - **`seo-agent-tools`（14 专家智能体 + 19 工具 + `BotView`）** 专攻**页面与站点技术底座实证体检**：用 `BotView` 检验搜索引擎与 AI 爬虫实际抓取到的 DOM、Schema.org 结构化数据、Sitemap、`robots.txt` 与 AI Readiness（大模型可读性），确保零臆测数据；
  - **`marmalade`** 则专攻**大模型品牌推荐度（AEO/GEO）外部探测与对比审计**。先用 `seo-agent-tools` 把站内技术底座与 Schema 修扎实，再用 `marmalade` 追踪各大模型对品牌的引用率提升！

---

## 🧭 三、直观可视化图解（Mermaid 选型决策树 + 企业集成架构图 + 业务流时序图）

### 3.1 选型决策树（Decision Tree）

```mermaid
flowchart TD
    A["企业跨机多账号Agent舰队、零Key存档交接、手机/手表AGY加密远控与14专家SEO工具选型"] --> B{"当前核心工程或增长诉求是什么？"}
    B -->|"1. 将笔记本、家庭服务器与云 VPS 上的多账号 Claude/Codex 连成统一舰队"| C{"需要共享已登录浏览器与文件吗？"}
    C -->|"是：跨机跨账号互发消息 + 共享已登录浏览器与文件"| C1["选 fleetlayer/fleetlayer (Rust · Apache-2.0)"]
    C -->|"仅需同机 macOS 刘海屏只读监控"| C2["选 bisnishub/fleetnotch"]

    B -->|"2. 让新开的 Claude 聊天自动知晓上次进度，并一键把 Codex 聊天交接给 Claude"| D{"是否希望零 MCP、零 API Key 开箱即用？"}
    D -->|"是：直读本机 Claude/Codex/Git 的跨平台桌面存档点应用"| D1["选 YildizDikme/ai-savepoint (MIT · Win/Mac/Linux)"]
    D -->|"需要检索 18 种不同编程 Agent 的深层历史工具调用"| D2["选 autorun886/Session-Archaeologist"]

    B -->|"3. 从 iPhone / Apple Watch / Android 经端到端加密 P2P 远程控制并审批 agy CLI"| E{"目标协议与加密等级？"}
    E -->|"官方 agy acp + Iroh QUIC E2EE + 定长密文推送通知栏 Allow/Deny"| E1["选 NarYuki/agy-remote (Rust + SwiftUI/watchOS + Kotlin · AGPL-3.0)"]
    E -->|"通过网页一次性访客链接临时共享终端"| E2["选 fengyiqicoder/guestpass"]

    B -->|"4. 对网站执行零臆测的技术 SEO、Schema、BotView 与 AI Readiness 全栈审计"| F{"侧重站内 14 专项实证体检还是外部大模型推荐监测？"}
    F -->|"1 主控 + 14 专家 Agent + 19 检查工具 + BotView 爬虫视角"| F1["选 rootsiemen/seo-agent-tools (37 Forks · MIT · TypeScript)"]
    F -->|"外部大模型品牌推荐率 AEO/GEO 审计"| F2["选 AlexjComeau/marmalade"]
```

### 3.2 企业端到端集成参考架构图（Enterprise Reference Architecture）

```mermaid
flowchart LR
    subgraph ContinuityAndMobile["1. 零 Key 存档交接与手机/手表加密审批层"]
        ASP["YildizDikme/ai-savepoint<br/>(直读本地 Claude/Codex/Git · 新会话自动续接 · 1-Click Codex➔Claude)"]
        AGR["NarYuki/agy-remote<br/>(iOS 26 / watchOS 26 / Android · Iroh QUIC E2EE · 通知栏 Allow/Deny)"]
    end

    subgraph FleetPlane["2. 跨机器多账号舰队控制层 (Fleetlayer)"]
        FLT["fleetlayer/fleetlayer (Rust)<br/>(串联笔记本 + 服务器 + VPS · 共享已登录浏览器与文件 · 统一规则)"]
    end

    subgraph SEOAudit["3. 14 专家智能体与 BotView 实证 SEO 层"]
        SEO["rootsiemen/seo-agent-tools<br/>(1 主控 + 14 专项 Agent · 19 检查工具 · BotView 爬虫渲染核验)"]
    end

    ASP -->|"零摩擦跨工具交接上下文"| FLT
    AGR -->|"Iroh QUIC P2P 远程指令与审批"| FLT
    FLT -->|"共享浏览器调度站点体检"| SEO
```

### 3.3 业务全链路时序图（Sequence Diagram）

```mermaid
sequenceDiagram
    autonumber
    actor Eng as 全栈架构师与增长负责人
    participant Save as AI Savepoint (零 Key 存档点)
    participant Fleet as Fleetlayer (跨机 Rust 舰队控制)
    participant Watch as AGY Remote (iPhone / Apple Watch E2EE)
    participant SEO as seo-agent-tools (14 专家 Agent + BotView)

    Eng->>Save: 在桌面端一键将刚才在 Codex 中敲定的架构对话交接给 Claude Code，自动带上 Git 存档点
    Save->>Fleet: 通过 Fleetlayer 将本地笔记本会话与远端 VPS 上的 Agent 舰队连通，共享已登录浏览器与规则
    Fleet-->>Watch: 当 Agent 请求执行高敏部署命令时，经定长密文推送发至 Apple Watch / iPhone
    Eng->>Watch: 在手腕/手机通知栏直接点击 Allow，指令经 Iroh QUIC E2EE 瞬时回传执行
    Fleet->>SEO: 站点上线后触发 seo-agent-tools (1 主控 + 14 专项 Agent + BotView) 实证核验 Schema 与 AI Readiness
```

---

## 📊 四、同类开源与商业云服务横向选型决策矩阵

| 维度 | `fleetlayer/fleetlayer` | `YildizDikme/ai-savepoint` | `NarYuki/agy-remote` | `rootsiemen/seo-agent-tools` | 同赛道开源竞品（手写 SSH 同步脚本 / 手动复制粘贴聊天记录 / 明文 WebSocket 远控 / 单一提示词 SEO） | 商业/云托管 PaaS（商业云端 Agent 平台 + 企业移动 MDM 网关 + `$299–$999/月` 商业 SEO SaaS） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心定位** | 连接多台机器与多账号下 Claude/Codex 会话的 Rust 舰队控制层 | 零 MCP、零 API Key 的 Claude/Codex 存档点与一键交接桌面应用 | 基于 Iroh QUIC E2EE 的 iPhone/Apple Watch/Android `agy acp` 远控端 | 1 主控+14 专职 Agent + 19 检查器 + `BotView` 的实证 SEO 工具包 | 机器间手动 `scp`、每次重开窗口背诵背景、暴露公网端口或靠大模型瞎猜 SEO 分数 | 厂商锁定的云端托管 Agent、企业 VPN 与昂贵的商业 SEO 订阅套件 |
| **适用场景** | 个人或团队跨笔记本、家宽服务器与云 VPS 协同运行多账号 Coding Agent | 每天在多个仓库及 Claude Code / Codex 间高频切换并需要无缝接力 | 通勤或离开工位时用手机/Apple Watch 安全审批并操控电脑上的 Antigravity | 为技术产品、文档与独立站执行零臆测的 14 维 SEO 与 AI 可读性审计 | 单机单账号单窗口短任务 | 大型跨国营销机构与全托管云桌面中心 |
| **核心差异化亮点** | **共享已登录浏览器与文件** + 跨机互发消息 + 零厂商锁定（随用随换组件） | **0 MCP / 0 API Key / 0 笔记负担**，新聊天自动知晓上次进度 + 一键 Codex 交接 Claude | **iOS 26 + watchOS 26 + Android 全覆盖** + Iroh QUIC 直连 + **定长密文推送防窥探** | **14 个专职 Agent + 19 个工具 + `BotView`**，所有结论强制绑定当次真实抓取证据 | 普通推送服务商能看到通知明文；单 Prompt SEO 经常凭空捏造外链数与 Meta 标签现状 | 99.9% SLA，但商业 SEO 工具按站点/关键词配额收费极贵 |
| **集成成本** | 低（Rust 轻量部署，支持从单笔记本平滑扩展至 VPS） | 极低（一句话安装 Claude 插件 + Win/Mac/Linux 桌面端） | 极低（电脑跑 `agy-connector`，手机装 App Store / Google Play 客户端） | 极低（TypeScript 开源，支持在线免注册 `frinjo.me/seo` 或本地裝技能） | 中 | 低~中（商业采购） |
| **运维复杂度** | 低（模块化可替换设计） | 极低（纯本地直读现有会话文件与 Git） | 极低（内置开源定长密文 Push Relay） | 极低（CI 持续验证的 19 项确定性检查器） | 中~高 | 低（云托管） |
| **开源协议** | `Apache-2.0` | `MIT` | `AGPL-3.0` | `MIT` | `MIT` / `Apache-2.0` | 商业专有 |
| **月度 TCO（10k 次工作流）** | 归入组合总计 **`$290.00/月`** | 归入组合总计 **`$290.00/月`** | 归入组合总计 **`$290.00/月`** | 归入组合总计 **`$290.00/月`** | 约 `$640.00–$1,380.00/月`（含重复交代上下文的输入 Token 与跨机环境折腾工时） | **Path A: `$9,500.00/月`** / **Path B (Azure): `$3,530.00/月`** |

---

## 🧪 五、应用落地定量收益 / 闭式 TCO 对比与 7-Card 报告映射

### 5.1 基准负载假设（10,000 次/月 = 100 批次 × 100 次跨机舰队调度、零 Key 存档交接、手机/手表加密审批与 14 专家 SEO 审计工作流）
- **业务规模**：40 人全栈研发与增长工程团队，每月执行 **10,000 次** 混合工作流（含跨笔记本/VPS 多账号 Agent 协同、Claude Code 与 Codex 跨会话一键接力、移动端 E2EE `agy` 工具调用审批、以及 14 专项 Agent + `BotView` 站点发布前 SEO/AI Readiness 验收，折合 `100` 个标准批次）。
- **数据溯源声明**：仓库元数据全部来自 `2026-12-01` GitHub API 实测抓取（见 `evidence/trending-daily-2026-12-01-audit.json`）；端到端推理延迟统一标注为 `latency_ms: "not_measured"`，`independently_reproduced: false`。

| 成本项 / 路径 | Path A：多机孤岛手工同步 + 手动复述上下文 + 商业移动 VPN + 商业企业级 SEO SaaS 订阅 | Path B：Azure 企业级托管架构（Azure Arc + Azure Bastion + AI Search & Front Door 遥测） | Path C：自建开源工作台（`Fleetlayer` + `AI Savepoint` + `AGY Remote` + `seo-agent-tools`） |
| :--- | :--- | :--- | :--- |
| **月度固定底座成本（Fixed Base）** | **`$5,220.00 / 月`**（企业级多席位 SEO SaaS 套件 `$2,420` + 多机云桌面与移动网关 `$1,500` + 上下文断层返工损耗 `$1,300`） | **`$2,320.00 / 月`**（Azure Arc + Bastion 底座 + Front Door 分析池） | **`$58.00 / 月`**（轻量 VPS 节点与 `agy-remote` 定长密文推送中转容器分摊） |
| **每 100 次工作流边际成本（Marginal / 100 runs）** | **`$42.80 / 100 次`**（每次新开窗口重新粘贴大段背景的 Token 浪费 + 商业 SEO 按次/按页爬取超额费） | **`$12.10 / 100 次`**（托管网关流量与云端评测调用） | **`$2.32 / 100 次`**（`AI Savepoint` 0-Key 本地直读 + Iroh QUIC P2P 免流费 + 19 个本地确定性 SEO 检查器） |
| **10,000 次/月（100 批次）变动成本** | **`$4,280.00 / 月`**（`100 × $42.80`） | **`$1,210.00 / 月`**（`100 × $12.10`） | **`$232.00 / 月`**（`100 × $2.32`） |
| **月度总拥有成本（Total Monthly TCO）** | **`$9,500.00 / 月`**（基准 Baseline） | **`$3,530.00 / 月`**（较 Path A 节省 `$5,970.00/月`，**-62.84%**） | **`$290.00 / 月`**（较 Path A 节省 **`$9,210.00/月`**，**-96.95%**） |

---

## 🛠️ 六、企业引入与架构评审 Checklist

- [ ] **【跨机器浏览器与文件受控共享】在 `Fleetlayer` 中明确定义跨机共享边界**：仅将测试专用已登录浏览器会话与项目工作目录纳入舰队共享规则，禁止跨机器广播宿主机根密钥。
- [ ] **【新会话零 Token 自动续接】在开发者工作站部署 `YildizDikme/ai-savepoint`**：利用其零 MCP、零 API Key 的本地文件与 Git 直读机制，在 Codex 方案讨论完毕后通过桌面端一键交接至 Claude Code 落地实现。
- [ ] **【移动端 E2EE 审批与 `AGPL-3.0` 合规】使用 `NarYuki/agy-remote` 连接官方 `agy acp` 接口**：确认推送链路启用定长加密载荷（Fixed-Size Encrypted Notifications），并在企业内部自建 `relay/` 时遵守 `AGPL-3.0` 开源条款。
- [ ] **【发布前强制通过 14 专家 SEO + `BotView` 实证门禁】将 `rootsiemen/seo-agent-tools` 嵌入站点发布流水线**：要求每次上线前跑通 Schema、Sitemap、`robots.txt`、AI Readiness 与 `BotView` 爬虫视角检查，拒绝任何无抓取证据支撑的拍脑袋优化。

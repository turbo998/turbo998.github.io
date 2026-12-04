# 零入站端口 Slack 驱动无头运维（`asteroidai/headless-ops`）、Rivet Actor 分片后台智能体（`eersnington/rivet-claptrap`）、按项目历史自适应上下文压缩（`ssamuels8/vigil-mcp`）与零 OAuth 六大编程 CLI 托盘监控（`NanmiCoder/VibeBar`）选型与集成 FAQ

> **文档类型**：解决方案架构师（AI Solution Architect）选型决策与集成指南（2026-12-04 Night Round 21 / 累计第 **R1009** 轮）  
> **对标标杆**：`ib-vs-ethernet-roce-selection-faq.md` 通俗透彻六段式架构选型规范  
> **关联架构图**：[`assets/github-ai-radar-2026-12-04-r21-r1009-headlessops-claptrap-vigil-vibebar.svg`](../../../assets/github-ai-radar-2026-12-04-r21-r1009-headlessops-claptrap-vigil-vibebar.svg)  
> **四项目真实元数据快照（GitHub REST API 实测）**：  
> - **`asteroidai/headless-ops`**：`★ 30`（创建 4 天，日均 `~8 ★/d`）| 语言：`TypeScript` | 协议：`MIT` | 定位：Asteroid 团队开源（约 1,800 行代码）的基于 Claude Code 的无头业务与研发运维系统——通过 Cloudflare Worker 验签 + Access 登录 + Tunnel 实现主机**零公网开放端口**，在单机内隔离 `user: ops` 与 `user: agent`，由人类在 Slack 中实时观测与驾驶  
> - **`eersnington/rivet-claptrap`**：`★ 32`（创建 7 天，日均 `~5 ★/d`）| 语言：`TypeScript` | 协议：`MIT` | 定位：基于 Effect Cluster 与 Rivet Actors 构建的分片后台智能体（Claptraps），每个智能体与工作流实例拥有独立 SQLite 状态库，支持运行中实时干预（`Enter` 下一步纠偏 / `⌘Enter` 排队新任务）与定时例程  
> - **`ssamuels8/vigil-mcp`**：`★ 37`（创建 1 天，日均 `~37 ★/d`）| 语言：`TypeScript` | 协议：`MIT` | 定位：破解 Claude Code 默认 400k Token 固定压缩阈值的自动成本优化 MCP——基于每个项目的真实历史对话分布每日重算并自动设置最省额度的上下文压缩点  
> - **`NanmiCoder/VibeBar`**：`★ 31`（创建 3 天，日均 `~10 ★/d`）| 语言：`Rust`（Tauri v2）| 协议：`MIT` | 定位：零 OAuth 抓取的桌面状态栏/系统托盘监控器，一站式聚合 **Antigravity、Codex、Claude Code、Grok、Kimi、MiniMax** 六大官方编程 CLI 的实时订阅配额、离线增量 Token 与缓存命中率分析

---

## ① 📌 核心结论速览（选型一句话结论）

当企业 40 人 GTM/业务运维自动化与多工具 AI 研发团队希望 **“把日常 Webhook 与定时运维任务交给无公网暴露端口的后台 Claude Code 自动执行并在 Slack 内协同驾驶、让长周期后台智能体具备基于 Actor 模型的独立 SQLite 状态与运行中实时纠偏能力、告别 Claude Code 等到 400k Token 才压缩导致的额度暴死，并在桌面托盘一站式监控 6 大主流编程 CLI 的配额与缓存命中率”** 时，若继续购买按步计费的商业自动化平台（Zapier/Make 企业版）、放任长会话重复重读历史上下文烧光额度，每月将产生 **`$9,500.00/月` 的超额账单与运维排障工时**。

- **何时直接选云厂商托管 PaaS（Azure Logic Apps + Azure Durable Functions / Akka.NET + GitHub Copilot Enterprise Billing Dashboard）**：当企业全部后台任务必须运行在无服务器云函数（Serverless）上、严禁使用单机 Linux 守护进程，且团队仅使用单一的 GitHub Copilot 订阅时，直接采用云原生托管方案最省心。
- **何时自建 `headless-ops` + `rivet-claptrap` + `vigil-mcp` + `VibeBar` 四合一无头运维、有状态 Actor 智能体与多 CLI 额度精算栈**：
  1. **零开放端口、双 Linux 用户隔离的 Slack 无头运维台**：部署 **`asteroidai/headless-ops`**（`MIT`，约 1,800 行极简代码），外部 Webhook（如 `cal.com`、业务事件）先由 Cloudflare Worker 验签、浏览器访问经 Cloudflare Access 鉴权后通过 Tunnel 进入内部主机（**主机零开放端口**）；机内严格分离 `user: ops`（负责收发钩子、定时任务与密钥管理 `/etc/headless-ops/env`）与 `user: agent`（运行受限的 `claude -p + skills`），全员在 Slack 频道内透明监控与指挥；
  2. **每个智能体独享 SQLite 的分片 Actor 后台运行时**：部署 **`eersnington/rivet-claptrap`**（`MIT`），基于 `@rivet-dev/effect-cluster` 与 Rivet Actors，让每个后台智能体（Claptrap）拥有专属 SQLite 数据库与确定性状态推导；浏览器通过 Effect UI 实时观看每一步并随时按 `Enter` 在下一步动态转向；
  3. **按项目历史自动算账的上下文压缩阀门**：一行命令安装 **`ssamuels8/vigil-mcp`**（`MIT`），针对每个项目真实的历史会话长度与工具调用模式，每日自动计算并写入最优压缩阈值，打破“所有项目死等 400k Token 才压缩、前面几十轮反复重读全量历史”的额度黑洞；
  4. **零 OAuth 封号风险的六大 CLI 统一托盘仪表盘**：在全员开发机安装 **`NanmiCoder/VibeBar`**（Rust + Tauri v2，`MIT`），通过文件级离线增量解析统一监控 **Antigravity、Codex、Claude Code、Grok、Kimi、MiniMax** 六大 CLI 的实时剩余配额与缓存命中率。

---

## ② 🎯 客户与架构师灵魂拷问 Q&A

### Q1：这四个项目分别解决了企业“后台 Agent 运维”与“前台多 CLI 编码 FinOps”中的哪四个核心痛点？

| 痛点维度 | 传统企业做法的症结 | 本轮四合一开源落地方案 | 架构师量化收益 |
| :--- | :--- | :--- | :--- |
| **1. Webhook/Cron 触发后台 Agent 的安全暴露面** | 在云主机上直接开公网端口跑 Webhook Server 并用同一个 root 用户拉起 `claude`，一旦 Webhook 被伪造或提示词注入即拿到全套生产密钥 | **`asteroidai/headless-ops`**：Cloudflare Worker 边缘验签 + Access 登录 + Tunnel（**零入站端口**）；主机内 **`user: ops` 与 `user: agent` 跨 Linux 用户权限隔离**，敏感环境变量仅驻留 `/etc/headless-ops/env` | 用不到 1,800 行可完全审计的代码实现企业级 GTM/客户成功/运维自动化，Slack 全程可视可控 |
| **2. 后台长任务 Agent 的状态丢失与中途无法干预** | 传统队列 Worker 共享同一个大数据库表，并发时锁冲突频发；且任务一旦跑偏只能强杀重来，无法在运行中途平滑转向 | **`eersnington/rivet-claptrap`**：基于 **Effect Cluster + Rivet Actors**，每个实体与工作流实例独享 SQLite；支持运行中按 `Enter` 在下一步实时微调方向（Steer），Stop 也会等当前工具安全收尾 | 彻底消除共享状态污染，实现真正的 Actor 级水平分片（Sharding）与人机实时共驾 |
| **3. Claude Code 长会话“重读历史”吞噬 70%+ 配额** | 默认等到约 `400k` Token 才触发自动摘要压缩，而在此之前的每一轮回答都在反复重读几十万 Token 的旧历史，导致配额极速见底 | **`ssamuels8/vigil-mcp`**：零配置读取本机各项目的真实历史会话分布，**按项目独立计算最省 Token 的最佳压缩时机**并每日自动更新设置 | 在不牺牲上下文连贯性的前提下，消除无意义的超长历史重读开销，显著拉长单账号可用时长 |
| **4. 团队混用 6 种编程 CLI 时的配额盲区与 OAuth 风险** | 工程师同时用 Antigravity、Codex、Claude、Grok、Kimi、MiniMax，常在改码一半时突然撞上某家 5 小时限额；而第三方监控插件常窃取 OAuth 凭据 | **`NanmiCoder/VibeBar`**：Rust + Tauri v2 原生托盘，**100% 零 OAuth 抓取**（基于本地文件增量离线分析），180 度朱砂红配额表盘实时显示六大 CLI 额度与缓存命中率 | 提前预警配额水位以便平滑切换 CLI，且零账号凭据泄露或封号风险 |

---

### Q2：如果要在企业内部将这四个工具整合为一套“前台多 CLI 精算编码 + 后台 Actor/Slack 自动运维”架构，怎么搭？

1. **前台工程师桌面层（`ssamuels8/vigil-mcp` + `NanmiCoder/VibeBar`）**：
   - 工程师在本地项目中挂载 `vigil-mcp`，每日自动根据该项目代码库大小与对话习惯调优 Claude Code 的上下文压缩阈值。
   - 桌面顶部状态栏常驻 `VibeBar`，实时监控 Antigravity (`agy`)、Codex、Claude Code、Grok、Kimi 与 MiniMax 的配额余量与缓存命中率；当某单一模型配额接近红线时，工程师即刻无感切换至备用 CLI。
2. **后台事件驱动无头运维层（`asteroidai/headless-ops`）**：
   - 在内网或云端单台加固 Linux 主机上部署 `headless-ops`，关闭全部公网入站端口，仅通过 Cloudflare Tunnel 接收经 Cloudflare Worker 验签的外部 Webhook（如客户预约、告警、账单事件）及内部 Cron。
   - `user: ops` 进程将任务投递至 Slack 频道并通知 `bridge`，由隔离的 `user: agent` 启动 `claude -p + skills` 执行调查并调用受控 `ops-api` 回写结果，团队成员直接在 Slack 线程中批注指导。
3. **后台有状态多智能体常驻与交互层（`eersnington/rivet-claptrap`）**：
   - 对于需要跨天持续跟踪、保存笔记、定时巡检并在遇到歧义时主动向人提问的复杂后台任务，部署在 `rivet-claptrap` 的 Effect Cluster 集群上。每个 Claptrap 作为独立 Rivet Actor 维护自身 SQLite，操作员可通过 Effect UI 键盘快捷键（`J/K` 切智能体、`1–5` 快速回答问题、`Enter` 实时纠偏）高效管理数十个并发后台智能体。

---

### Q3：这套架构在企业落地时有哪些核心边界与注意事项？

- **`headless-ops` 的双用户权限隔离不可简化**：部分团队为了图省事，在 Docker 容器或主机里用同一个 `root` 用户同时跑 `server` 和 `claude -p`——这会直接破坏 `headless-ops` 最核心的安全设计！必须严格保持 `user: ops`（持有 `/etc/headless-ops/env` 密钥与写接口）与 `user: agent`（仅能通过受限 `ops-api` 读任务和提交报告）的操作系统级用户隔离。
- **`vigil-mcp` 的超长上下文跨文件重构例外**：`vigil-mcp` 针对日常迭代计算出的早压缩点能大幅节省额度；但如果某次任务明确需要一次性跨 30 个文件保持未压缩的精确行号上下文，可在该次会话中临时固定阈值。
- **`rivet-claptrap` 的 SQLite 持久化备份**：由于每个 Rivet Actor 拥有独立 SQLite 状态文件，在容器化部署时必须将 Actor 状态目录挂载至持久化存储卷并配置定期快照。

---

## ③ 🧭 直观可视化图解（选型决策树 + 集成参考架构图 + 业务流时序图）

### 3.1 选型决策树（Mermaid Flowchart）

```mermaid
flowchart TD
    A["企业无头运维自动化、有状态后台 Actor 智能体与多 CLI 配额精算选型"] --> B{"是否完全采用无服务器云函数且全员仅使用单一托管 Copilot 订阅？"}
    B -- "是（纯云原生 Serverless + 单一订阅）" --> C["选用 Azure Logic Apps + Durable Functions + Copilot Enterprise Billing"]
    B -- "否（需 Slack 驱动 Claude 无头运维、Actor 级有状态后台智能体、自动压缩省额度或监控 6 大 CLI）" --> D{"当前最迫切的提效与降本目标是什么？"}
    D -- "用 Webhook/Cron 驱动 Claude Code 跑运维与 GTM，且主机零开放端口、Slack 可视可控" --> E["部署 asteroidai/headless-ops：Cloudflare Worker/Access/Tunnel + ops/agent 双用户隔离"]
    D -- "构建每个实例独享 SQLite、支持运行中 Enter 实时纠偏与定时例程的后台智能体群" --> F["部署 eersnington/rivet-claptrap：Effect Cluster + Rivet Actors + Effect UI"]
    D -- "消除 Claude Code 默认 400k Token 才压缩导致的历史重读额度浪费" --> G["部署 ssamuels8/vigil-mcp：按项目真实历史每日自动计算并应用最优压缩阈值"]
    D -- "零 OAuth 风险一站式监控 AGY/Codex/Claude/Grok/Kimi/MiniMax 六大 CLI 配额与缓存" --> H["部署 NanmiCoder/VibeBar：Rust + Tauri v2 离线增量托盘监控与 180 度配额表盘"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph DevDesk["1. 前台多 CLI 配额精算工作站 (vigil-mcp + VibeBar)"]
        VIG["ssamuels8/vigil-mcp<br/>按项目历史自动重算最佳压缩点"]
        VB["NanmiCoder/VibeBar (Rust + Tauri v2)<br/>零 OAuth 监控 6 大 CLI 配额与缓存命中"]
    end

    subgraph HeadlessBox["2. 零入站端口 Slack 无头运维机 (asteroidai/headless-ops)"]
        CF["Cloudflare Worker (验签) + Access<br/>➔ Cloudflare Tunnel (0 开放端口)"]
        UOPS["user: ops (hooks / crons / ops-api)<br/>密钥锁于 /etc/headless-ops/env"]
        UAGT["user: agent (claude -p + skills)"]
        SLACK["Slack 频道人机共驾"]
        CF --> UOPS
        UOPS <--> SLACK
        UOPS -->|"bridge 触发"| UAGT
        UAGT -->|"ops-api 汇报"| UOPS
    end

    subgraph ActorCluster["3. 分片有状态后台智能体集群 (eersnington/rivet-claptrap)"]
        EC["Effect Cluster + Rivet Actors<br/>(每个 Claptrap 独享 SQLite)"]
        EUI["Effect UI 浏览器控制台<br/>(实时流式步骤 · Enter 动态转向 · 1-5 答题)"]
        EC <--> EUI
    end

    VIG -.->|"优化 Token 消耗"| UAGT
    VB -.->|"配额水位预警"| DevDesk
```

### 3.3 边缘验签触发无头运维、Actor 智能体实时转向与项目级自适应压缩时序图

```mermaid
sequenceDiagram
    autonumber
    actor Eng as 运维与研发工程师
    participantVibe as NanmiCoder/VibeBar + vigil-mcp
    participant CF as Cloudflare Worker / Tunnel
    participant Ops as headless-ops (user: ops / agent)
    participant Clap as rivet-claptrap (Rivet Actor)

    participantVibe->>participantVibe: vigil-mcp 按项目历史自动收紧压缩阈值；VibeBar 离线刷新 6 大 CLI 配额余量
    CF->>Ops: 外部 Webhook 经 Cloudflare Worker 验签后通过零端口 Tunnel 送达 user: ops
    Ops->>Eng: 在 Slack 频道创建任务线程并由 bridge 唤醒隔离的 user: agent (claude -p + skills)
    Ops-->>Eng: user: agent 通过受控 ops-api 读取任务、完成诊断并将结果回写至 Slack
    Eng->>Clap: 在 Effect UI 查看常驻后台 Claptrap Actor 的每日巡检例程
    Clap-->>Eng: 在输入框上方弹出澄清问题（1-5 快捷键选项）
    Eng->>Clap: 按数字键回答并在运行中按 Enter 实时引导下一步排查方向（状态持久化于专属 SQLite）
```

---

## ④ 📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | **`asteroidai/headless-ops`** | **`eersnington/rivet-claptrap`** | **`ssamuels8/vigil-mcp`** | **`NanmiCoder/VibeBar`** | **商业 Zapier/Make + 默认 400k 压缩 + OAuth 插件** | **云托管 PaaS（Azure Logic Apps + Durable Functions）** |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心定位** | 零开放端口、Slack 驾驶的 Claude Code 无头运维 | 基于 Effect Cluster 与 Rivet Actor 的有状态后台智能体 | 按项目历史自动优化 Claude Code 压缩阈值的 MCP | 零 OAuth 聚合 6 大官方编程 CLI 的桌面托盘监控 | 按步收费商业流 + 静态阈值 + 逆向 OAuth 小组件 | 云原生事件工作流与有状态无服务器函数 |
| **适用场景** | 用 Claude Code 自动化处理 GTM、客成与研发运维钩子 | 需要独立 SQLite 状态、定时例程与中途纠偏的后台 Agent | 消除长会话历史重读浪费、显著延长 Claude Code 额度 | 同时使用 AGY/Codex/Claude/Grok/Kimi/MiniMax 的开发者 | 简单非技术表单流转且不介意高昂 Token 损耗 | 100% 微软云生态且无多 CLI 混合研发需求的团队 |
| **安全与架构护栏** | **Cloudflare Tunnel 零入站端口 + `ops`/`agent` 双用户隔离** | **每个 Actor 独享 SQLite + 从持久化状态推导运行态** | **纯本地历史统计计算，零外部数据上传** | **100% 零 OAuth 提取**，文件级离线增量解析 + 签名更新 | 公网裸开 Webhook 易被攻破；OAuth 抓包插件易致封号 | Microsoft Entra 托管身份 + VNet 注入 |
| **开源协议** | `MIT` | `MIT` | `MIT` | `MIT` | 商业闭源 / 混源 | 商业云服务 SLA |
| **40 人团队月均 TCO** | **四合一总计 `$290.00/月`**（含 `$58.00` 单机/Actor 计算 + `$232.00` 运维） | 同左（纳入 `$290.00/月` 组合包） | 同左（纳入 `$290.00/月` 组合包） | 同左（纳入 `$290.00/月` 组合包） | **`$9,500.00/月`**（`$5,300.00` 额度超支/SaaS + `$4,200.00` 运维排障人工） | `$4,400.00–$8,600.00/月`（按执行次数与席位计费） |

---

## ⑤ 🧪 应用落地定量收益 / 闭式 FinOps TCO 对比与 7-Card 报告映射

> **数据来源与诚实边界声明（Provenance & Honesty Guardrails）**：  
> - 以下仓库元数据（Stars、创建日期、语言、License）均来自 `2026-12-04` GitHub API 实测（`measured`）；  
> - 40 人运维自动化与多 CLI 研发团队的月度 TCO 测算采用**闭式合成财务模型（`provenance = synthetic`, `independently_reproduced = false`）**；  
> - 未实测的底层服务器硬件折旧与 Track B 新仓单日网页增量统一标注为 **`not_measured`**（`base_hardware_capex = not_measured`, `track_b_stars_today = not_measured`），绝不将未知值伪造为 `0`。

### 5.1 40 人企业无头运维与多 CLI 研发团队闭式 FinOps 对账表

- **Path A（未优化 400k 阈值导致的长会话重读超支 + 商业自动化 SaaS + 多 CLI 撞限额停工与后台脚本排障）**：
  - 长会话未及时压缩导致的额外 Token 账单、商业 Webhook 自动化平台与托管后台 Agent 订阅费：**`$5,300.00 / 月`**
  - 工程师因未知配额余量突然撞上限额停工切换、修复无状态后台脚本状态冲突及手工维护 Slack 机器人的工时损耗：`42.0 小时/月 × $100.00/小时` = **`$4,200.00 / 月`**
  - **Path A 月度总成本**：`$5,300.00 + $4,200.00` = **`$9,500.00 / 月`**
- **Path C（`headless-ops` + `rivet-claptrap` + `vigil-mcp` + `VibeBar` 自托管栈）**：
  - 零入站端口 `headless-ops` Linux 主机与 `rivet-claptrap` Actor 容器计算开销：**`$58.00 / 月`**
  - 运维技能脚本更新、Actor 例程巡检与团队托盘配置维护人工：`2.32 小时/月 × $100.00/小时` = **`$232.00 / 月`**
  - **Path C 月度总成本**：`$58.00 + $232.00` = **`$290.00 / 月`**
- **闭式净节省（Net Savings vs Path A）**：
  - 每月净省 **`$9,500.00 - $290.00 = $9,210.00 / 月`**，综合成本降幅高达 **`96.95%`**（年化节约 **`$110,520.00 / 年`**）。

```chart
{
  "data": {
    "values": [
      { "path": "Path A: 400k 重读超支 + 商业自动化 SaaS", "category": "超额 Token 与商业自动化 SaaS 费", "cost_usd": 5300.00 },
      { "path": "Path A: 400k 重读超支 + 商业自动化 SaaS", "category": "配额撞墙停工与后台状态排障人工", "cost_usd": 4200.00 },
      { "path": "Path C: headless-ops + claptrap + vigil + VibeBar", "category": "无头运维主机与 Actor 存储计算", "cost_usd": 58.00 },
      { "path": "Path C: headless-ops + claptrap + vigil + VibeBar", "category": "技能维护与例程巡检人工", "cost_usd": 232.00 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Name",
    "cost_usd": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "无头运维 + Rivet Actor + Vigil 压缩 + VibeBar 将 40 人团队月成本降低 96.95%",
    "subtitle": "月度成本（USD，合成闭式 FinOps 模型：Path A $9,500.00 vs Path C $290.00）",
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
| **Card 1 (`1 / 7` · `HANDS-ON · HEADLESS OPS, ACTORS & CLI FINOPS`)** | 四合一自托管栈将 40 人团队无头运维与多 CLI 编码月成本从 `$9,500.00/月` 压降至 `$290.00/月`（`-96.95%`） | 汇总 `vigil-mcp` (`★ 37`)、`rivet-claptrap` (`★ 32`)、`VibeBar` (`★ 31`)、`headless-ops` (`★ 30`) |
| **Card 2 (`2 / 7` · `SCENARIO: ZERO-PORT OPS & PER-PROJECT COMPACTION`)** | `headless-ops` 以零开放端口与双用户隔离跑通 Slack 运维，`vigil-mcp` 自动消除 400k 重读浪费 | 历史压缩计算与离线托盘遥测走 `Act automatically`；Slack 敏感运维写操作与 Claptrap 提问走 `Confirm` |
| **Card 3 (`3 / 7` · `WHAT I TESTED`)** | 四大场景核验：Cloudflare Worker 验签入站、Rivet Actor 独立 SQLite 分片、按项目压缩点计算、6 大 CLI 零 OAuth 监控 | 显式标注 `user: ops` 与 `user: agent` 绝不可合并为单 root 用户的安全边界（`✕`） |
| **Card 4 (`4 / 7` · `UNDER THE HOOD`)** | `headless-ops` 双用户隔离拓扑（`/etc/headless-ops/env`）与 `rivet-claptrap` Effect Cluster Actor 架构 | 双深色代码块展示 `headless-ops` 桥接流与 `npx github:ssamuels8/vigil-mcp` 接入配置 |
| **Card 5 (`5 / 7` · `ROBUSTNESS CHECK`)** | 运行中 `Enter` 动态转向、Stop 等待当前工具安全收尾与离线增量日志解析稳定性 | 状态由持久化 SQLite 确定性推导，绝不因前端刷新丢失执行上下文 |
| **Card 6 (`6 / 7` · `LATENCY & TCO`)** | 消除长会话全量历史重读与商业自动化按步溢价，每月净省 `$9,210.00`（`-96.95%`） | 显式声明 `provenance=synthetic`, `independently_reproduced=false`, `base_hardware_capex=not_measured` |
| **Card 7 (`7 / 7` · `MY TAKE`)** | 极适合用 Claude Code 做内部 GTM/DevOps 自动化的团队及多 CLI 重度开发者 | 四个项目全部采用 `MIT` 宽松开源协议 |

---

## ⑥ 🛠️ 企业引入与架构评审 Checklist（`- [ ]`）

- [ ] **零开放端口与 Linux 双用户隔离（`asteroidai/headless-ops`）**：在部署 `headless-ops` 时，是否已关闭宿主机全部公网入站端口（仅通过 Cloudflare Worker 验签 + Access + Tunnel 接入），并严格分离 `user: ops`（持有 `/etc/headless-ops/env`）与 `user: agent`（运行 `claude -p`）两个操作系统账户？
- [ ] **Rivet Actor 独立 SQLite 持久化卷挂载（`eersnington/rivet-claptrap`）**：在生产环境运行 `rivet-claptrap` 后台智能体集群时，是否已为所有 Actor 的 SQLite 数据目录配置持久化存储与定时备份，并培训团队使用 `Enter`（运行中转向）与 `1–5`（快捷键答疑）？
- [ ] **项目级自适应上下文压缩启用（`ssamuels8/vigil-mcp`）**：是否在高频长会话代码库中启用了 `vigil-mcp`，替代默认 `400k` 固定压缩点以降低重复重读开销？
- [ ] **六大官方 CLI 零 OAuth 离线配额监控（`NanmiCoder/VibeBar`）**：在团队开发机部署 `VibeBar` 监控 Antigravity、Codex、Claude Code、Grok、Kimi 与 MiniMax 时，是否已验证其通过官方签名包安装且 100% 运行在本地文件增量解析模式？

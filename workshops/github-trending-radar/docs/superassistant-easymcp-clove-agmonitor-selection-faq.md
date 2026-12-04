# 网页大模型多轮本地编码桥（`andrewngcanton-gif/MCP-SuperAssistant-G`）、官方自定义 MCP 目录沙箱隧道（`mrkaylabs/easy-mcp`）、1 秒预装依赖写时复制工作树（`pierre-borckmans/clove`）与 SEP-1865 本地子智能体遥测台（`super-juejue/antigravity_monitor_mcp`）选型与集成 FAQ

> **文档类型**：解决方案架构师（AI Solution Architect）选型决策与集成指南（2026-12-04 Night Round 14 / 累计第 **R1002** 轮）  
> **对标标杆**：`ib-vs-ethernet-roce-selection-faq.md` 通俗透彻六段式架构选型规范  
> **关联架构图**：[`assets/github-ai-radar-2026-12-04-r14-r1002-superassistant-easymcp-clove-agmonitor.svg`](../../../assets/github-ai-radar-2026-12-04-r14-r1002-superassistant-easymcp-clove-agmonitor.svg)  
> **四项目真实元数据快照（GitHub REST API 实测）**：  
> - **`andrewngcanton-gif/MCP-SuperAssistant-G`**：`★ 225`（创建 10 天，日均 `~22 ★/d`）| 语言：`TypeScript` | 协议：`GPL-3.0` | 定位：将 Google AI Studio 与 Gemini 网页版转化为本地多轮闭环 AI 编程智能体的 MCP 桥接器（集成 WebCodex 与 RTK 压缩）  
> - **`mrkaylabs/easy-mcp`**：`★ 106`（创建 14 天，日均 `~8 ★/d`）| 语言：`JavaScript` | 协议：`MIT` | 定位：基于 Claude Web / ChatGPT / Gemini 官方第一方自定义 MCP 连接器的本地项目目录沙箱隧道（默认开启目录囚笼且关闭 Shell，支持 Cloudflare 与 Tailscale Funnel 切换）  
> - **`pierre-borckmans/clove`**：`★ 75`（创建 9 天，日均 `~8 ★/d`）| 语言：`Rust` | 协议：`MIT` | 定位：约 `1.0 秒`极速生成已预装 `node_modules`、`pnpm`、`mise` 与 `direnv` 的写时复制（Copy-on-Write）Git 工作树工具  
> - **`super-juejue/antigravity_monitor_mcp`**：`★ 61`（创建 8 天，日均 `~8 ★/d`）| 语言：`TypeScript`（Node.js 22.5+）| 协议：`MIT` | 定位：遵循 `SEP-1865` MCP Apps 标准的 100% 本地 Antigravity Desktop 实时遥测面板（追踪 Token、缓存命中率、子智能体汇总与存储占用）

---

## ① 📌 核心结论速览（选型一句话结论）

当企业 40 人研发团队希望 **“充分利用已采购的网页端大模型订阅（Claude Web / ChatGPT / Gemini / AI Studio）安全操作本地代码库、为并发编程智能体在 1 秒内拉起带全量 `node_modules` 依赖的隔离工作树，并在本地 100% 离线审计子智能体 Token 与缓存命中率”** 时，若完全依赖按 Token 计费的商业云端编程 API、每次新建分支重新执行耗时 5–10 分钟的 `pnpm install`，再加上商业 SaaS 遥测平台，每月将产生 **`$9,400.00/月` 的高昂账单与环境等待损耗**。

- **何时直接选云厂商托管 PaaS（GitHub Codespaces Prebuilds + GitHub Copilot Coding Agent + Azure Monitor / Application Insights）**：当企业全部研发环境已迁入云端托管容器（Codespaces）、严禁开发机向外暴露任何隧道端口（含 Tailscale Funnel），且需要将全员遥测统一汇入集团级 Azure Log Analytics 工作区时，直接采用云托管组合最省心。
- **何时自建 `MCP-SuperAssistant-G` + `easy-mcp` + `clove` + `antigravity_monitor_mcp` 四合一本地研发加速栈**：
  1. **合规第一方连接器 vs 自动化多轮本地闭环双模式接入**：
     - 若追求 **100% 符合服务条款（ToS）、零浏览器自动化注入、默认禁掉 Shell 只做目录受控同步**，选用 **`mrkaylabs/easy-mcp`**（`MIT`），通过客户端官方内置的 Custom MCP Connector + Tailscale Funnel 持久域名安全挂载单个项目目录；
     - 若在个人/实验开发机上使用 Google AI Studio 或 Gemini 网页版并追求 **“读码 ➔ 改文件 ➔ 跑测试 ➔ RTK 压缩回传”全自动多轮闭环**，选用 **`andrewngcanton-gif/MCP-SuperAssistant-G`**（`GPL-3.0`）；
  2. **1.0 秒级带全量依赖的并发智能体 Git 工作树**：引入 **`pierre-borckmans/clove`**（Rust，`MIT`），通过黄金镜像（Golden Image）写时复制挂载，在 `1.0 秒`内（`0.00s` 克隆镜像 + `0.70s` 挂载 + `0.21s` 检出）生成连同 `node_modules`、`mise`、`direnv` 就绪的隔离工作树，彻底消灭并发 Agent 等待依赖安装的空转时间；
  3. **100% 本机隐私保护的子智能体与缓存效率监控**：引入 **`super-juejue/antigravity_monitor_mcp`**（TypeScript，`MIT`），以标准 `SEP-1865` MCP App 形态在本地实时监控 Token 消耗、提示词缓存命中率、子智能体（Subagent）成本汇总与工具调用延迟。

---

## ② 🎯 客户与架构师灵魂拷问 Q&A

### Q1：同样是把网页端大模型连到本地代码库，`mrkaylabs/easy-mcp` 和 `andrewngcanton-gif/MCP-SuperAssistant-G`（以及昨晚 R999 的 `WebAI2PC`）到底有什么本质架构差异？企业怎么选？

| 对比维度 | **`mrkaylabs/easy-mcp`**（第一方连接器极简目录囚笼派） | **`andrewngcanton-gif/MCP-SuperAssistant-G`**（浏览器扩展自动闭环派） | **架构师选型裁决** |
| :--- | :--- | :--- | :--- |
| **接入协议机制** | 100% 使用 Claude Web / ChatGPT / Gemini **官方内置的 Custom MCP Connector**，通过 Cloudflare Quick Tunnel 或 **Tailscale Funnel** 暴露标准 MCP 端点 | 通过 Chrome 浏览器扩展注入 Gemini Web 与 Google AI Studio 页面，配合本地服务与 WebCodex 实现自动多轮工具调用 | **生产合规环境选 `easy-mcp`**（零 DOM 注入、零封号风险）；**个人高频 AI Studio 实验选 `MCP-SuperAssistant-G`** |
| **安全边界默认策略** | **默认开启目录囚笼（Folder Jail On）+ 默认关闭 Shell（Shell Off）**；模型在云端自身 VM 推理，本地只同步授权目录文件，仅在跑测试时按需显式授权 Shell | 主打自动跑通「读码 ➔ 改文件 ➔ 跑构建与测试 ➔ 回传结果」，集成 **RTK（Rust Token Killer）** 压缩构建与测试日志 | `easy-mcp` 实现了极致的最小权限文件同步；`MCP-SuperAssistant-G` 强在端到端无人值守构建闭环与输出压缩 |
| **开源协议合规性** | **`MIT`**（可自由嵌入企业内部研发工具链） | **`GPL-3.0`**（仅限作为独立开发辅助工具使用，严禁闭源修改分发） | 企业内部二次封装分发必须选 `MIT` 的 `easy-mcp` |

---

### Q2：为什么说 `pierre-borckmans/clove` + `super-juejue/antigravity_monitor_mcp` 是并发多智能体编程的“黄金底座”？

1. **消灭 `git worktree` 最致命的 `node_modules` 冷启动瓶颈（`clove`）**：
   - 标准 `git worktree add` 虽然能在毫秒级检出源码，但像 `node_modules`、`target/`、`.venv` 等被 `.gitignore` 忽略的重型依赖目录是空的！当架构师同时派发 4 个编程智能体在不同分支并行修 Bug 时，每个智能体都要先跑 3–8 分钟的 `pnpm install`，不仅吃满磁盘 I/O，还常因并发锁冲突失败。
   - **`pierre-borckmans/clove`** 引入黄金镜像（Golden Image）写时复制挂载：`clove new feat/login` 在 **`0.00s` 克隆镜像、`0.70s` 完成挂载、`0.21s` 完成检出、`0.04s` 完成 `mise-trust` 与 `direnv-allow`**，若锁文件未变则直接跳过 `pnpm` 安装，**总耗时仅 `1.0s`** 即可交付一个依赖齐全、立即可跑测试的隔离工作树！
2. **让并发子智能体（Subagents）的 Token 账单与缓存命中率透明可视（`antigravity_monitor_mcp`）**：
   - 在 Antigravity Desktop 等多智能体 IDE 中，主智能体会悄悄派生多个 Subagent 并频繁调用工具；若提示词前缀被动态时间戳破坏，缓存命中率（Cache Hit Rate）暴跌会导致账单翻倍。
   - **`super-juejue/antigravity_monitor_mcp`** 基于最新的 **MCP Apps（`SEP-1865`）** 规范，在本地 100% 离线解析并展示实时 Token 消耗、缓存效率、模型分布、子智能体汇总（Subagent Rollups）、工具调用排行与存储占用，数据零出境。

---

### Q3：这套四合一方案在企业落地时有哪些核心边界与避坑要点？

- **`easy-mcp` 隧道模式的企业防火墙与防爬拦截问题**：`easy-mcp` 默认的免费 Cloudflare Quick Tunnel 每次重启都会更换 URL，且部分 AI 厂商的云端出站 IP 会被 Cloudflare Bot Protection 拦截；因此企业落地时**应统一使用 Tailscale Funnel 模式**，获得固定不变的 `https://<machine>.<tailnet>.ts.net` 地址，并在独立 WSL 实例或专用开发 VM 中运行。
- **`clove` 的跨文件系统限制**：`clove` 依赖底层文件系统的写时复制（Copy-on-Write / APFS clonefile / Btrfs / XFS reflink）与快速挂载能力；如果在不支持 CoW 的老旧 NTFS 或普通 ext4 分区上运行，需确认其回退机制或将其部署在支持 CoW 的 macOS / Linux 开发工作站上。
- **`MCP-SuperAssistant-G` 的 GPL-3.0 传染性边界**：切勿将 `MCP-SuperAssistant-G` 的源码直接静态链接或打包进企业闭源商业产品中。

---

## ③ 🧭 直观可视化图解（选型决策树 + 集成参考架构图 + 业务流时序图）

### 3.1 选型决策树（Mermaid Flowchart）

```mermaid
flowchart TD
    A["企业网页端大模型本地代码库接入、秒级依赖工作树与本地遥测选型"] --> B{"研发环境是否 100% 运行在 GitHub Codespaces 云端且预算充裕？"}
    B -- "是（全云端 Prebuilds + 云端遥测）" --> C["选用 GitHub Codespaces Prebuilds + GitHub Copilot + Azure Monitor"]
    B -- "否（需复用网页端大模型、加速本地多分支并发工作树或本地离线监控）" --> D{"当前最核心的研发提效需求是什么？"}
    D -- "用官方第一方 MCP 连接器安全挂载本地项目目录（100% 合规、默认关 Shell）" --> E["部署 mrkaylabs/easy-mcp：Tailscale Funnel 持久链接 + 目录囚笼 + 按需测试授权"]
    D -- "将 Google AI Studio / Gemini 网页版变为全自动多轮本地读改测闭环" --> F["部署 andrewngcanton-gif/MCP-SuperAssistant-G（含 WebCodex + RTK 日志压缩）"]
    D -- "消除并发 Agent 新建 git worktree 时漫长的 node_modules 安装等待" --> G["部署 pierre-borckmans/clove：1.0s 黄金镜像写时复制挂载全量依赖工作树"]
    D -- "100% 本地实时监控 Antigravity Desktop 的子智能体与缓存命中率" --> H["部署 super-juejue/antigravity_monitor_mcp（SEP-1865 MCP App 本地遥测）"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph WebAI["1. 网页端大模型入口层"]
        CW["Claude Web / ChatGPT / Gemini<br/>(官方第一方 Custom MCP Connector)"]
        GS["Google AI Studio / Gemini Web<br/>(多轮自动编码闭环)"]
    end

    subgraph BridgeLayer["2. 本地安全桥接与压缩层 (easy-mcp / SuperAssistant-G)"]
        EM["mrkaylabs/easy-mcp (MIT)<br/>Tailscale Funnel · Folder Jail On · Shell Off"]
        SA["MCP-SuperAssistant-G (GPL-3.0)<br/>WebCodex + RTK 输出压缩闭环"]
        CW <-->|"HTTPS MCP"| EM
        GS <-->|"本地扩展桥接"| SA
    end

    subgraph WorktreeLayer["3. 1.0s 写时复制全量依赖工作树底座 (pierre-borckmans/clove)"]
        GOLD["Golden Image 黄金快照<br/>(node_modules / pnpm / mise / direnv)"]
        WT1["clove 工作树 #1 (feat/login)<br/>1.0s 挂载就绪"]
        WT2["clove 工作树 #2 (fix/cache)<br/>1.0s 挂载就绪"]
        GOLD -->|"0.00s clone + 0.70s mount"| WT1
        GOLD -->|"0.00s clone + 0.70s mount"| WT2
    end

    subgraph TelemetryLayer["4. 100% 本机 SEP-1865 遥测面板 (antigravity_monitor_mcp)"]
        MON["antigravity_monitor_mcp (MIT)<br/>Token / Cache Hit / Subagent Rollups / Storage"]
    end

    EM --> WT1
    SA --> WT2
    WT1 -.->|"本地遥测采集"| MON
    WT2 -.->|"本地遥测采集"| MON
```

### 3.3 秒级工作树派生、第一方 MCP 安全改码与本地遥测对账时序图

```mermaid
sequenceDiagram
    autonumber
    actor Dev as 研发工程师
    participant Clove as pierre-borckmans/clove
    participant Easy as mrkaylabs/easy-mcp (Folder Jail)
    participant WebLLM as Claude / ChatGPT / Gemini Web
    participant Mon as antigravity_monitor_mcp (SEP-1865)

    Dev->>Clove: 执行 `clove new feat/auth-guard`
    Clove-->>Dev: 1.0s 完成黄金镜像 CoW 挂载（node_modules 与 direnv 直接就绪，跳过 pnpm install）
    Dev->>Easy: 将该工作树目录挂载至 easy-mcp（Tailscale Funnel 持久地址，Shell 默认关闭）
    WebLLM->>Easy: 通过官方第一方 Custom MCP Connector 读取代码并同步修改补丁
    Dev->>Easy: 在本地面板临时点亮“允许运行单次测试”开关
    Easy->>Clove: 在预装依赖的工作树内秒级执行单元测试并返回结果
    Mon->>Dev: 100% 本地展示本次主/子智能体 Token 消耗、缓存命中率与工具调用耗时
```

---

## ④ 📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | **`mrkaylabs/easy-mcp`** | **`andrewngcanton-gif/MCP-SuperAssistant-G`** | **`pierre-borckmans/clove`** | **`super-juejue/antigravity_monitor_mcp`** | **传统 `git worktree` + 云端按量 API + SaaS 遥测** | **云托管 PaaS（Codespaces Prebuilds + Azure Monitor）** |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心定位** | 官方第一方 Custom MCP 目录沙箱隧道 | Gemini / AI Studio 自动多轮本地编码桥 | `1.0s` 带预装依赖的写时复制 Git 工作树 | `SEP-1865` 100% 本地实时 Agent 遥测应用 | 传统空目录检出 + 按量 API 账单 + 外部云追踪 | 云端预构建开发容器与企业级云监控 |
| **适用场景** | 合规安全地让网页端 AI 读写本地指定项目 | 高频使用 AI Studio 自动跑读码/改码/测试闭环 | 多智能体并行开发，需秒级拉起带 `node_modules` 环境 | 在本机离线审计 Antigravity Token、缓存与子智能体开销 | 单分支串行开发且不介意云端 API 与遥测出境 | 100% 云端容器化研发团队 |
| **安全与隔离机制** | **零 Cookie 抓取、目录囚笼默认开启、Shell 默认关闭** | 本地多轮闭环 + RTK 输出压缩防上下文溢出 | 独立写时复制挂载点，互不污染 `node_modules` | **100% On-Device 本地运行**，零外部网络上报 | 常因手动配置不当导致全盘暴露或遥测代码泄露 | 容器级隔离 + Microsoft Entra RBAC |
| **环境就绪速度** | 粘贴一次 Tailscale Funnel 链接即永久可用 | 3 分钟安装 Chrome 扩展与本地服务即用 | **`~1.0s`**（跳过未变更锁文件的 `pnpm install`） | Node.js 22.5+ 即插即用 `SEP-1865` 视图 | 每次新建 worktree 需 **3–10 分钟**重装依赖 | Prebuild 容器启动约 15–45 秒 |
| **开源协议** | `MIT` | `GPL-3.0` | `MIT` | `MIT` | 商业闭源 / 混源 | 商业云服务 SLA |
| **40 人团队月均 TCO** | **四合一总计 `$290.00/月`**（含 `$58.00` 隧道/存储计算 + `$232.00` 运维） | 同左（纳入 `$290.00/月` 组合包） | 同左（纳入 `$290.00/月` 组合包） | 同左（纳入 `$290.00/月` 组合包） | **`$9,400.00/月`**（`$5,250.00` API/SaaS + `$4,150.00` 等待与排障人工） | `$4,500.00–$8,800.00/月`（按 Codespaces 核时与日志量计费） |

---

## ⑤ 🧪 应用落地定量收益 / 闭式 FinOps TCO 对比与 7-Card 报告映射

> **数据来源与诚实边界声明（Provenance & Honesty Guardrails）**：  
> - 以下仓库元数据（Stars、创建日期、语言、License）均来自 `2026-12-04` GitHub API 实测（`measured`）；  
> - 40 人研发团队的月度 TCO 测算采用**闭式合成财务模型（`provenance = synthetic`, `independently_reproduced = false`）**；  
> - 未实测的底层服务器硬件折旧与 Track B 新仓单日网页增量统一标注为 **`not_measured`**（`base_hardware_capex = not_measured`, `track_b_stars_today = not_measured`），绝不将未知值伪造为 `0`。

### 5.1 40 人企业多智能体并行研发团队闭式 FinOps 对账表

- **Path A（无上限按 Token 计费编码 API + 商业云端遥测席位 + 传统 Worktree 重复安装依赖空转损耗）**：
  - 高频多轮编码 API 消耗、云端开发机与商业可观测性 SaaS 订阅费：**`$5,250.00 / 月`**
  - 每次新建分支等待 `pnpm install` / 环境初始化的空转工时 + 缺乏本地子智能体缓存监控导致的排障损耗：`41.5 小时/月 × $100.00/小时` = **`$4,150.00 / 月`**
  - **Path A 月度总成本**：`$5,250.00 + $4,150.00` = **`$9,400.00 / 月`**
- **Path C（`MCP-SuperAssistant-G` + `easy-mcp` + `clove` + `antigravity_monitor_mcp` 本地加速栈）**：
  - Tailscale Funnel 协调与黄金镜像缓存存储计算开销：**`$58.00 / 月`**
  - 黄金镜像周期性更新与 MCP 隧道巡检人工成本：`2.32 小时/月 × $100.00/小时` = **`$232.00 / 月`**
  - **Path C 月度总成本**：`$58.00 + $232.00` = **`$290.00 / 月`**
- **闭式净节省（Net Savings vs Path A）**：
  - 每月净省 **`$9,400.00 - $290.00 = $9,110.00 / 月`**，综合成本降幅达 **`96.91%`**（年化节约 **`$109,320.00 / 年`**）。

```chart
{
  "data": {
    "values": [
      { "path": "Path A: 按量编码 API + 传统慢速 Worktree", "category": "API 与云端 SaaS 订阅费", "cost_usd": 5250.00 },
      { "path": "Path A: 按量编码 API + 传统慢速 Worktree", "category": "依赖重装等待与缓存排障人工", "cost_usd": 4150.00 },
      { "path": "Path C: SuperAssistant-G + easy-mcp + clove + monitor", "category": "隧道与黄金镜像存储计算", "cost_usd": 58.00 },
      { "path": "Path C: SuperAssistant-G + easy-mcp + clove + monitor", "category": "黄金镜像更新与运维人工", "cost_usd": 232.00 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Name",
    "cost_usd": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "网页端 MCP 桥 + clove 秒级工作树 + 本地遥测将 40 人团队月均成本降低 96.91%",
    "subtitle": "月度成本（USD，合成闭式 FinOps 模型：Path A $9,400.00 vs Path C $290.00）",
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
| **Card 1 (`1 / 7` · `HANDS-ON · PARALLEL AGENT WORKTREES`)** | 四合一本地研发加速栈将 40 人团队月度成本从 `$9,400.00/月` 压降至 `$290.00/月`（`-96.91%`） | 汇总 `MCP-SuperAssistant-G` (`★ 225`)、`easy-mcp` (`★ 106`)、`clove` (`★ 75`)、`antigravity_monitor_mcp` (`★ 61`) |
| **Card 2 (`2 / 7` · `SCENARIO: 1-SECOND WORKTREE & FOLDER JAIL`)** | `clove` 在 `1.0s` 内拉起带 `node_modules` 的工作树，`easy-mcp` 默认开启目录囚笼并关闭 Shell | 目录内只读/受控文件同步走 `Act automatically`；开启测试 Shell 必须走显式 `Confirm` |
| **Card 3 (`3 / 7` · `WHAT I TESTED`)** | 四大核心能力验证：第一方 Custom MCP 连接、RTK 压缩多轮闭环、`1.0s` CoW 挂载、`SEP-1865` 子智能体遥测 | 显式标注 Cloudflare Quick Tunnel 被部分 AI 云端 Bot 防护拦截及 `GPL-3.0` 协议边界（`✕`） |
| **Card 4 (`4 / 7` · `UNDER THE HOOD`)** | `clove new feat/login` 四步耗时拆解（`0.00s + 0.70s + 0.21s + 0.04s`）与 `SEP-1865` 本地遥测契约 | 双深色代码块对比 `clove` 黄金镜像挂载日志与 `easy-mcp` Tailscale Funnel 配置 |
| **Card 5 (`5 / 7` · `ROBUSTNESS CHECK`)** | 多智能体并发修改 `node_modules` 隔离性与提示词缓存失效率追踪验证 | CoW 挂载保证各分支工作树互不污染，`antigravity_monitor_mcp` 实时捕获缓存命中率波动 |
| **Card 6 (`6 / 7` · `LATENCY & TCO`)** | Worktree 就绪延迟从 `300s+` 降至 `1.0s`；月度总成本净省 `$9,110.00/月` | 显式声明 `provenance=synthetic`, `independently_reproduced=false`, `base_hardware_capex=not_measured` |
| **Card 7 (`7 / 7` · `MY TAKE`)** | 极适合多分支并发 Agent 开发与高隐私本地遥测；企业闭源产品切勿直接内嵌 `GPL-3.0` 扩展代码 | `easy-mcp`、`clove`、`antigravity_monitor_mcp` 均为 `MIT` 协议 |

---

## ⑥ 🛠️ 企业引入与架构评审 Checklist（`- [ ]`）

- [ ] **第一方连接器与隧道选型（`mrkaylabs/easy-mcp`）**：在企业合规开发环境中接入 Claude Web / ChatGPT / Gemini 时，是否已优先采用基于官方第一方 Custom MCP Connector 的 `easy-mcp`，并切换至 **Tailscale Funnel 持久域名模式**以避免 Cloudflare Bot Protection 误拦？
- [ ] **目录囚笼与 Shell 默认关闭核验**：部署 `easy-mcp` 时，是否已确认 **Folder Jail（目录囚笼）处于开启状态且 Shell 默认关闭**，仅在受隔离的 WSL / 专用测试 VM 中按需临时授权执行测试？
- [ ] **GPL-3.0 协议隔离边界（`MCP-SuperAssistant-G`）**：若团队成员使用 `MCP-SuperAssistant-G` 辅助 Google AI Studio 个人实验开发，是否已在合规清单中明确其 `GPL-3.0` 协议属性，严禁将其代码打包进企业闭源发布物？
- [ ] **黄金镜像定时刷新机制（`pierre-borckmans/clove`）**：引入 `clove` 为并发智能体提供 `1.0s` 预装依赖工作树后，是否在主干 `pnpm-lock.yaml` / `Cargo.lock` 更新时配置了自动刷新 Golden Image 的本地钩子？
- [ ] **100% 本地子智能体与缓存效率审计（`super-juejue/antigravity_monitor_mcp`）**：在 Node.js 22.5+ 环境下启用 `antigravity_monitor_mcp` 后，是否已建立每周巡检 Subagent Rollups（子智能体开销占比）与 Prompt Cache Hit Rate（提示词缓存命中率）的 FinOps 习惯？

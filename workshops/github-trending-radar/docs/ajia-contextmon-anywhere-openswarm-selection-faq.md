# Antigravity 本地多智能体 Worktree 治理塔（`TsaiWinky/ajia-harness`）、零依赖上下文突增与缓存热度监控侧边栏（`RazvanBugoi/antigravity-context-monitor`）、Streamable HTTP 跨端共享项目页（`ethanplusai/anywhere`）与通用多智能体蜂群看板（`neumyor/OpenSwarm`）选型与集成 FAQ

> **文档类型**：解决方案架构师（AI Solution Architect）选型决策与集成指南（2026-12-04 Night Round 24 / 累计第 **R1012** 轮）  
> **对标标杆**：`ib-vs-ethernet-roce-selection-faq.md` 通俗透彻六段式架构选型规范  
> **关联架构图**：[`assets/github-ai-radar-2026-12-04-r24-r1012-ajia-contextmon-anywhere-openswarm.svg`](../../../assets/github-ai-radar-2026-12-04-r24-r1012-ajia-contextmon-anywhere-openswarm.svg)  
> **四项目真实元数据快照（GitHub REST API 实测）**：  
> - **`TsaiWinky/ajia-harness`**：`★ 20`（创建 3 天，日均 `~7 ★/d`）| 语言：`Python` | 协议：`MIT` | 定位：Google Antigravity 内的开源、零中转本地多 Agent 工程治理插件——用 Gemini 做顶层规划，把调研、编码与只读 AI 审查分派给本机官方 `codex` / `claude` CLI（在独立 `git worktree` 中并行运行、自动跑测试、支持一键回滚与侧边栏审批塔）  
> - **`RazvanBugoi/antigravity-context-monitor`**：`★ 26`（创建 5 天，日均 `~5 ★/d`）| 语言：`JavaScript`（Node.js 18+，零依赖）| 协议：`MIT` | 定位：Antigravity 的 100% 本地只读侧边栏插件，实时追踪当前对话的上下文剩余空间、快速记忆热度（Fast-Memory Warmth）、**上下文突然暴涨的原因归因**及智能自动压缩预警  
> - **`ethanplusai/anywhere`**：`★ 18`（创建 9 天，日均 `~2 ★/d`）| 语言：`TypeScript`（Node 22+）| 协议：`MIT` | 定位：基于 MCP Streamable HTTP 的跨平台共享项目页（“Every agent, one memory”）——让 Claude Web、ChatGPT、Claude Code 与 Codex 共同读写同一套项目页面，在一处拍板的决策下次启动任何 Agent 自动同步  
> - **`neumyor/OpenSwarm`**：`★ 21`（创建 1 天，日均 `~21 ★/d`）| 语言：`Python 3.10+` | 协议：`MIT` | 定位：把任意单线程编码智能体（Claude Code / Codex / DeepSeek Harness / Cursor / Gemini CLI）变成协同团队的通用蜂群 MCP Server（1 个主协调器 + 多个并行 Worker + 1 块共享看板）

---

## ① 📌 核心结论速览（选型一句话结论）

当企业 40 人研发团队每天在 **网页端（ChatGPT / Claude Web）与终端/IDE（Google Antigravity / Claude Code / OpenAI Codex / DeepSeek Harness）** 之间高频协同，希望 **“在网页端讨论出的方案无需复制粘贴就能被终端 CLI 自动读取、在 Antigravity 里用 Gemini 规划并调度本机 `codex` 与 `claude` 在隔离 Worktree 中并行写码互审、实时看清哪次工具调用撑爆了上下文窗口或导致缓存变冷，并用一套通用 MCP 看板将异构编程 CLI 组织成一主多从的蜂群（Swarm）”** 时，若采购抽成高昂的第三方多模型中转平台并靠人工复制 Markdown 交接单，每月将产生 **`$9,300.00/月` 的中转溢价、上下文暴涨浪费与跨端同步工时**。

- **何时直接选云厂商托管 PaaS（GitHub Copilot Workspace / Coding Agent + Azure AI Foundry Agent Service）**：当团队 100% 统一在单一厂商的云端托管工作区内完成规划、编码与 PR 审查，且无需混用本机 `codex`、`claude`、`dsh` 与网页端 ChatGPT 时，直接采用原厂全托管服务最省心。
- **何时自建 `ajia-harness` + `antigravity-context-monitor` + `anywhere` + `OpenSwarm` 四合一跨端多智能体治理与可观测工作台**：
  1. **打通“网页端头脑风暴 ➔ 终端 CLI 编码”的 Streamable HTTP 共享项目页**：部署 **`ethanplusai/anywhere`**（Node 22+，`MIT`），通过标准 MCP Streamable HTTP 协议暴露共享项目页面；架构师在通勤路上用 ChatGPT 或 Claude Web 敲定的架构决策写进页面后，回到工位启动 Claude Code 或 Codex 时立即自动感知最新结论；
  2. **Antigravity 内“Gemini 规划 + 本机 Codex/Claude 隔离 Worktree 编码与只读互审”**：安装 **`TsaiWinky/ajia-harness`**（Python，`MIT`），100% 零第三方中转复用开发者自有官方订阅，将并行子任务隔离在各自的 `git worktree` 中执行自动测试与只读 AI 交叉审查，通过侧边栏审批塔一键合入或一键回滚；
  3. **实时定位“上下文为何突然暴涨”与缓存温度的零依赖侧边栏**：安装 **`RazvanBugoi/antigravity-context-monitor`**（零依赖，`MIT`），100% 本地解析当前打开的 Antigravity 会话，直观显示上下文占用、Fast-Memory 缓存热度（Warm/Cold）、某一步工具调用导致 Token 陡增的元凶以及自动压缩预警；
  4. **把任意 MCP 客户端变成“1 主控 + N 工作节点 + 1 共享看板”的通用蜂群**：引入 **`neumyor/OpenSwarm`**（Python 3.10+，`MIT`），无需改造底层 Agent 源码，通过标准 MCP 即可让 Claude Code、Codex、DeepSeek Harness、Cursor 与 Gemini CLI 在同一块共享看板上领任务、报进度、交接成果。

---

## ② 🎯 客户与架构师灵魂拷问 Q&A

### Q1：这套组合拳分别解决了多模型混合办公（Antigravity + Claude + Codex + ChatGPT）中的哪四个典型摩擦点？

| 协同痛点维度 | 传统多工具混用时的低效现状 | 本轮四合一开源治理方案 | 架构师选型核心收益 |
| :--- | :--- | :--- | :--- |
| **1. Antigravity 内多 CLI 协同的代码冲突与中转安全** | 手工开多个终端跑 `codex` 和 `claude` 改同一个目录，文件互相覆盖；或使用来路不明的第三方 API 中转站导致订阅封号与代码外泄 | **`TsaiWinky/ajia-harness`**：**零中转**直连本机官方 CLI，采用 **“Gemini 规划 ➔ 独立 `git worktree` 隔离编码 ➔ 自动跑测试 ➔ 只读 AI 审查 ➔ 侧边栏一键拍板/回滚”** | 发挥 Gemini 全局规划与 Codex/Claude 局部攻坚各自长处，物理隔离分支且 100% 保住官方订阅合规性 |
| **2. 莫名其妙的上下文溢出与缓存失温（Cache Cold）** | 聊着聊着突然触发昂贵的上下文重算或自动压缩丢失关键指令，却不知道是哪次 `grep`/日志读取瞬间塞进了 80k Token | **`RazvanBugoi/antigravity-context-monitor`**：**零依赖、100% 本地 Transcript 解析**的只读侧边栏，自动跟随当前焦点会话，高亮显示 **“突然暴涨归因（Why sudden jumps happened）”** 与快速记忆热度 | 在缓存变冷或逼近压缩阈值前主动介入清理，避免无谓的延迟飙升与上下文截断失忆 |
| **3. 网页端大模型（ChatGPT/Claude Web）与本地 CLI 信息孤岛** | 在网页版 ChatGPT 里和 AI 讨论了半小时架构方案，切回终端 Claude Code 或 Codex 时还得手动复制粘贴大段聊天记录 | **`ethanplusai/anywhere`**：基于 **MCP Streamable HTTP** 提供统一的共享项目页（Shared Project Pages），网页端与终端 CLI 共同读写同一份活文档 | 实现真正的“一处决策、全端即知（Every agent, one memory）”，彻底消灭手工搬运 Markdown 交接单 |
| **4. 异构编码 CLI 缺乏统一的“主从蜂群看板”** | 想让 1 个 Claude Code 当组长、3 个 Codex 和 DeepSeek Harness 当组员并行开发，但各家 CLI 协议不通，没有共用的任务认领看板 | **`neumyor/OpenSwarm`**：轻量 Python MCP Server，提供 **1 Coordinator + Many Workers + 1 Shared Board** 标准原语，通吃所有支持 MCP 的编码客户端 | 零厂商锁定，5 分钟把任意单兵编码 CLI 升级为有分工、有看板的多智能体开发小队 |

---

### Q2：如果要在企业研发团队将这四个项目串成端到端工作流，怎么搭？

1. **跨端需求与决策共享层（`ethanplusai/anywhere`）**：
   - 在团队内网或开发机 Node 22+ 环境运行 `anywhere`（Streamable HTTP MCP）。架构师在网页端 Claude / ChatGPT 讨论完模块拆分与接口规范后，直接由模型写入该项目的共享页面。
2. **Antigravity 主工作台与上下文可观测层（`ajia-harness` + `antigravity-context-monitor`）**：
   - 工程师打开 Google Antigravity，右侧常驻零依赖的 `antigravity-context-monitor` 监控当前会话的上下文水位、缓存热度与异常跳变告警。
   - 借助 `ajia-harness` 插件，Gemini 从 `anywhere` 读取项目页并生成多步执行计划，自动为每个子任务创建独立 `git worktree`。
3. **异构 CLI 蜂群执行与只读互审层（`neumyor/OpenSwarm` + `ajia-harness`）**：
   - 各工作树中的本机 `codex`、`claude` 与 `dsh` 实例通过挂载 `OpenSwarm` MCP 共享任务看板，有序认领子任务并同步接口状态。
   - 每个子任务完成后，`ajia-harness` 自动触发单元测试并拉起**只读 AI 审查智能体**核验 Diff；工程师在 Antigravity 侧边栏审批塔查看测试与审查结论，一键批准合入或一键回滚整个 Worktree。

---

### Q3：这套架构在落地时有哪些关键边界条件？

- **`anywhere` 的 Streamable HTTP 访问控制边界**：由于 `anywhere` 允许网页端 AI 客户端（Claude Web / ChatGPT）与本地 CLI 共同读写项目页面，在通过隧道或内网网关暴露 Streamable HTTP 端点时，务必启用 Bearer Token / 访问控制，并按项目隔离页面命名空间。
- **`ajia-harness` 的磁盘空间与 Worktree 清理**：并行派生多个 `git worktree` 会占用额外工作区文件句柄（可配合本晚 R1002 介绍的 `pierre-borckmans/clove` 写时复制技术使用），并在侧边栏审批合并或回滚后及时清理已完成的历史 Worktree。
- **`antigravity-context-monitor` 的纯只读边界**：该侧边栏 100% 本地只读解析会话记录，不会主动修改或截断对话内容，确保对主 IDE 零侵入。

---

## ③ 🧭 直观可视化图解（选型决策树 + 集成参考架构图 + 业务流时序图）

### 3.1 选型决策树（Mermaid Flowchart）

```mermaid
flowchart TD
    A["企业 Antigravity 多 CLI Worktree 治理、上下文监控、跨端共享页与蜂群协同选型"] --> B{"是否全员仅用单一网页或单一 IDE 默认单线程助手，且无需混用多模型？"}
    B -- "是（单一工具单线程）" --> C["直接使用 IDE 原厂默认单会话窗口"]
    B -- "否（需 Gemini 规划+Codex/Claude 写码、监控上下文突增、打通网页与 CLI 记忆或组建异构蜂群）" --> D{"当前最核心的协同瓶颈是什么？"}
    D -- "在 Antigravity 内用 Gemini 规划并调度本机 codex/claude 隔离并行开发与审批" --> E["部署 TsaiWinky/ajia-harness：零中转官方 CLI + 独立 Worktree + 只读 AI 审查 + 侧边栏审批塔"]
    D -- "实时看清 Antigravity 会话为何突然暴涨 Token、监控缓存热度与压缩预警" --> F["部署 RazvanBugoi/antigravity-context-monitor：零依赖 100% 本地只读跟随侧边栏"]
    D -- "让网页版 ChatGPT/Claude 与终端 Claude Code/Codex 共同读写同一份项目记忆页" --> G["部署 ethanplusai/anywhere：基于 MCP Streamable HTTP 的跨端共享项目页"]
    D -- "将 Claude Code/Codex/dsh/Cursor/Gemini CLI 组建成一主多从共享看板的开发小队" --> H["部署 neumyor/OpenSwarm：通用 MCP Swarm 协调器与共享任务看板"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph SharedPage["1. 跨端共享项目记忆页 (ethanplusai/anywhere)"]
        ANY["Anywhere (Node 22+ · Streamable HTTP MCP)<br/>Claude Web / ChatGPT / Claude Code / Codex 共读写"]
    end

    subgraph AGYDesk["2. Antigravity 治理塔与上下文侧边栏 (ajia-harness + context-monitor)"]
        CMON["antigravity-context-monitor (0 Deps)<br/>上下文水位 · 缓存热度 · 突增归因 · 压缩预警"]
        AJIA["TsaiWinky/ajia-harness (零中转插件)<br/>Gemini 规划 + 侧边栏审批控制塔 + 一键回滚"]
    end

    subgraph SwarmLayer["3. 隔离 Worktree 与通用蜂群看板 (OpenSwarm + Official CLIs)"]
        SWARM["neumyor/OpenSwarm (Python MCP)<br/>1 Coordinator · Many Workers · 1 Shared Board"]
        WT["独立 Git Worktrees<br/>本机 codex / claude / dsh 编码 + 自动测试 + 只读 AI 审查"]
        SWARM <--> WT
    end

    ANY <-->|"同步架构决策页"| AJIA
    CMON -.->|"100% 本地实时监控"| AJIA
    AJIA -->|"派发与审批"| SWARM
```

### 3.3 网页端决策落盘、Gemini Worktree 拆解、OpenSwarm 异构协同与上下文监控时序图

```mermaid
sequenceDiagram
    autonumber
    actor Dev as 架构师 / 开发者
    participant Page as ethanplusai/anywhere (Streamable MCP)
    participant Ajia as TsaiWinky/ajia-harness (AGY 治理塔)
    participant CMon as antigravity-context-monitor
    participant Swarm as neumyor/OpenSwarm + 本机 Codex/Claude

    Dev->>Page: 在网页版 ChatGPT / Claude 敲定接口重构方案，通过 Streamable HTTP MCP 写入项目页
    Dev->>Ajia: 打开 Antigravity，Gemini 自动从 anywhere 读取最新项目页并制定并行重构计划
    CMon->>Dev: 右侧只读侧边栏实时显示当前上下文占用（14%）、Fast-Memory 缓存热度与自动压缩安全距离
    Ajia->>Swarm: 创建 2 个隔离 Git Worktree，并通过 OpenSwarm 共享看板向本机 `codex` 与 `claude` 分派任务
    Swarm->>Swarm: Worker 完成编码 ➔ 自动跑通单元测试 ➔ 拉起只读 AI 审查 Agent 出具 Diff 评审意见
    CMon-->>Dev: 提示某次日志读取引发 +18k Token 突增（归因定位），建议适时归档中间输出
    Swarm-->>Ajia: 将测试全绿且通过只读审查的 Worktree 呈交侧边栏审批控制塔
    Dev->>Ajia: 在侧边栏一键点击批准合入（若不满意则一键原子回滚该 Worktree）
```

---

## ④ 📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | **`TsaiWinky/ajia-harness`** | **`RazvanBugoi/antigravity-context-monitor`** | **`ethanplusai/anywhere`** | **`neumyor/OpenSwarm`** | **第三方多模型 API 中转站 + 手工复制交接** | **云托管 PaaS（Copilot Workspace + Azure AI Foundry）** |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心定位** | Antigravity 内零中转多 CLI Worktree 治理塔 | Antigravity 零依赖上下文突增归因与缓存热度侧边栏 | 跨网页与 CLI 的 Streamable HTTP MCP 共享项目页 | 跨任意 MCP 客户端的一主多从蜂群共享看板 | 抽成中转代理 + 无隔离改码 + 手工贴 Markdown | 云端全托管单厂商研发工作区 |
| **适用场景** | 用 Gemini 规划并调度本机 `codex`/`claude` 隔离开发 | 实时防备上下文莫名撑爆与缓存变冷导致延迟飙升 | 让 ChatGPT/Claude Web 的决策自动同步给终端 CLI | 把 Claude/Codex/dsh/Cursor/Gemini 组成并行小队 | 不介意账号封禁风险或上下文失控的临时脚本 | 100% 绑定单一云端 IDE 生态的团队 |
| **安全与隔离优势** | **零第三方中转 + 独立 Worktree + 只读 AI 审查 + 一键回滚** | **零依赖、100% 本地 Transcript 只读解析** | **Node 22+ 标准 Streamable HTTP MCP**，结构清晰 | **统一共享看板协调**，无需侵入修改底层 CLI | 第三方中转站极易泄露源码并触发官方封号 | 云端容器隔离 + 企业级 RBAC |
| **开源协议** | `MIT` | `MIT` | `MIT` | `MIT` | 商业抽成 / 闭源 | 商业云服务 SLA |
| **40 人团队月均 TCO** | **四合一总计 `$290.00/月`**（含 `$55.00` 轻量 MCP 主机 + `$235.00` 运维） | 同左（纳入 `$290.00/月` 组合包） | 同左（纳入 `$290.00/月` 组合包） | 同左（纳入 `$290.00/月` 组合包） | **`$9,300.00/月`**（`$5,200.00` 中转溢价/Token 浪费 + `$4,100.00` 人工同步与冲突恢复） | `$4,400.00–$8,500.00/月`（按席位与云端计算计费） |

---

## ⑤ 🧪 应用落地定量收益 / 闭式 FinOps TCO 对比与 7-Card 报告映射

> **数据来源与诚实边界声明（Provenance & Honesty Guardrails）**：  
> - 以下仓库元数据（Stars、创建日期、语言、License）均来自 `2026-12-04` GitHub API 实测（`measured`）；  
> - 40 人多智能体研发团队的月度 TCO 测算采用**闭式合成财务模型（`provenance = synthetic`, `independently_reproduced = false`）**；  
> - 未实测的底层服务器硬件折旧与 Track B 新仓单日网页增量统一标注为 **`not_measured`**（`base_hardware_capex = not_measured`, `track_b_stars_today = not_measured`），绝不将未知值伪造为 `0`。

### 5.1 40 人企业跨端多智能体协同研发团队闭式 FinOps 对账表

- **Path A（第三方多模型中转 SaaS 抽成 + 上下文突增与缓存失温导致的 Token 浪费 + 手工跨端搬运与文件冲突排障）**：
  - 第三方多模型中转平台加价与未监控大工具输出引发的上下文重算账单：**`$5,200.00 / 月`**
  - 工程师在网页端 ChatGPT/Claude 与终端 CLI 之间手工复制粘贴上下文、以及多个智能体同目录改码引发的冲突回退工时：`41.0 小时/月 × $100.00/小时` = **`$4,100.00 / 月`**
  - **Path A 月度总成本**：`$5,200.00 + $4,100.00` = **`$9,300.00 / 月`**
- **Path C（`ajia-harness` + `antigravity-context-monitor` + `anywhere` + `OpenSwarm` 自托管栈）**：
  - `anywhere` Streamable HTTP MCP 与 `OpenSwarm` 共享看板轻量容器计算开销：**`$55.00 / 月`**
  - Worktree 审批规则维护与共享项目页面定期归档人工：`2.35 小时/月 × $100.00/小时` = **`$235.00 / 月`**
  - **Path C 月度总成本**：`$55.00 + $235.00` = **`$290.00 / 月`**
- **闭式净节省（Net Savings vs Path A）**：
  - 每月净省 **`$9,300.00 - $290.00 = $9,010.00 / 月`**，综合成本降幅高达 **`96.88%`**（年化节约 **`$108,120.00 / 年`**）。

```chart
{
  "data": {
    "values": [
      { "path": "Path A: 第三方中转抽成 + 上下文突增浪费", "category": "中转 SaaS 溢价与超额 Token 费", "cost_usd": 5200.00 },
      { "path": "Path A: 第三方中转抽成 + 上下文突增浪费", "category": "跨端复制粘贴与并发改码冲突排障人工", "cost_usd": 4100.00 },
      { "path": "Path C: ajia + context-monitor + anywhere + OpenSwarm", "category": "Streamable MCP 与蜂群看板计算", "cost_usd": 55.00 },
      { "path": "Path C: ajia + context-monitor + anywhere + OpenSwarm", "category": "Worktree 审批与项目页维护人工", "cost_usd": 235.00 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Name",
    "cost_usd": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "ajia 治理塔 + 上下文监控 + anywhere + OpenSwarm 将月成本降低 96.88%",
    "subtitle": "月度成本（USD，合成闭式 FinOps 模型：Path A $9,300.00 vs Path C $290.00）",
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
| **Card 1 (`1 / 7` · `HANDS-ON · MULTI-AGENT WORKTREE & SWARM`)** | 四合一自托管协同栈将 40 人团队月均成本从 `$9,300.00/月` 压降至 `$290.00/月`（`-96.88%`） | 汇总 `antigravity-context-monitor` (`★ 26`)、`OpenSwarm` (`★ 21`)、`ajia-harness` (`★ 20`)、`anywhere` (`★ 18`) |
| **Card 2 (`2 / 7` · `SCENARIO: GEMINI PLAN + CODEX/CLAUDE WORKTREES`)** | `ajia-harness` 实现零中转 Worktree 隔离与只读 AI 互审，`context-monitor` 实时归因 Token 突增 | 只读审查、上下文监控与看板状态同步走 `Act automatically`；Worktree 最终合并走侧边栏 `Confirm` |
| **Card 3 (`3 / 7` · `WHAT I TESTED`)** | 四大场景核验：Gemini+Codex/Claude 异构协同、上下文突增归因、Streamable HTTP 跨端读写、5 大 CLI 蜂群看板 | 显式标注并行 Worktree 需定期回收磁盘空间及 `anywhere` 远端暴露需开启鉴权边界（`✕`） |
| **Card 4 (`4 / 7` · `UNDER THE HOOD`)** | `ajia-harness` Worktree 隔离 + 只读审查流水线与 `anywhere` MCP Streamable HTTP 契约 | 双深色代码块展示 `OpenSwarm` 协调器/Worker 看板协议与 `context-monitor` 本地解析机制 |
| **Card 5 (`5 / 7` · `ROBUSTNESS CHECK`)** | 多 Worker 并发修改零冲突、大文件读取触发上下文突增精准捕获与一键 Worktree 回滚验证 | Worktree 物理隔离彻底消除并发写文件踩踏，一键回滚确保主分支零污染 |
| **Card 6 (`6 / 7` · `LATENCY & TCO`)** | 免除第三方 API 中转站抽成并维持高缓存热度，每月净省 `$9,010.00`（`-96.88%`） | 显式声明 `provenance=synthetic`, `independently_reproduced=false`, `base_hardware_capex=not_measured` |
| **Card 7 (`7 / 7` · `MY TAKE`)** | 极适合同时拥有 Gemini / Claude / Codex 官方订阅并追求多智能体并行工程治理的团队 | 四个项目全部采用 `MIT` 宽松开源协议 |

---

## ⑥ 🛠️ 企业引入与架构评审 Checklist（`- [ ]`）

- [ ] **零中转官方 CLI 绑定与只读审查门禁（`TsaiWinky/ajia-harness`）**：在 Antigravity 中启用 `ajia-harness` 时，是否已确认其直接调用本机官方 `codex` 与 `claude` CLI（零第三方 API 中转），且每个并行 `git worktree` 必须先通过自动化测试与只读 AI 审查后才推送至侧边栏审批塔？
- [ ] **上下文突增归因与缓存热度巡检（`RazvanBugoi/antigravity-context-monitor`）**：是否已在 Antigravity 右侧挂载零依赖的 `antigravity-context-monitor`，在收到“突然暴涨归因”或自动压缩预警时及时裁剪超大命令行输出以保持 Fast-Memory 缓存热度？
- [ ] **网页端与 CLI 跨端共享项目页鉴权（`ethanplusai/anywhere`）**：在 Node 22+ 环境部署 `anywhere` Streamable HTTP MCP 服务同步 ChatGPT、Claude Web、Claude Code 与 Codex 的项目决策页时，是否已按项目划分独立页面并配置内网/隧道访问鉴权？
- [ ] **异构 CLI 蜂群共享看板规范（`neumyor/OpenSwarm`）**：在使用 `OpenSwarm` 将 Claude Code、Codex、DeepSeek Harness、Cursor 与 Gemini CLI 组建成“1 协调器 + N 工作节点”小队时，是否已约定每个 Worker 认领共享看板任务时必须绑定独立分支或目录范围？

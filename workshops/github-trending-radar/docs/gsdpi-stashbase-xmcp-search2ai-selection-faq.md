# 规范驱动防腐化本地编码智能体（`open-gsd/gsd-pi`）、带行内 `Keep/Undo` 审阅的本地文件 AI 工作区（`liliu-z/stashbase`）、文件路由式 TypeScript MCP 服务端框架（`basementstudio/xmcp`）及多源故障转移联网搜索与正文提取网关（`fatwang2/search2ai`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 `2026-12-09` 🏆 Night Round 17 / 累计第 1,125 轮 `R1125` 里程碑）
> **覆盖项目**：[`open-gsd/gsd-pi`](https://github.com/open-gsd/gsd-pi)（总星 **`★ 1,412`**、`167 forks`、`MIT`、TypeScript：`GSD v1.23.0` 规范驱动自治软件交付智能体，通过“每个子任务启动全新干净上下文 + Git Worktree 自动隔离 + 真实浏览器/测试命令自动验收”彻底根治长对话上下文腐化 [Context Rot]，并提供 `gsd --web` 浏览器实时任务树、Diff 与成本预算监控大盘）· [`liliu-z/stashbase`](https://github.com/liliu-z/stashbase)（总星 **`★ 1,470`**、`113 forks`、`Apache-2.0`、TypeScript：面向文档与知识工作者的本地文件优先 AI 工作区，直接读写本机 Markdown、DOCX、XLSX、PPTX、PDF 与 CSV，支持无缝切换 **Claude Code、OpenAI Codex、Google Antigravity 与内置通用引擎**，并对 Agent 改写的内容提供行内高亮与逐段 **`Keep / Undo`（保留/撤回）** 审批）· [`basementstudio/xmcp`](https://github.com/basementstudio/xmcp)（总星 **`★ 1,360`**、`90 forks`、`MIT`、TypeScript：采用文件系统约定式路由 [`src/tools/`、`src/prompts/`、`src/resources/`] 的 TypeScript MCP 开发框架 `npx create-xmcp-app`，内置热重载、OAuth/API Key 鉴权中间件、MCP Apps 交互组件，并可直接嵌入现有 **Next.js 或 Express** 后端）· [`fatwang2/search2ai`](https://github.com/fatwang2/search2ai)（总星 **`★ 1,292`**、`202 forks`、`MIT`、TypeScript：自托管 AI 联网搜索与网页正文提取统一网关，通过一套 REST API 和内置 MCP Server 统一封装 **Tavily、Serper、Exa、Firecrawl、Jina、Browserless**，支持**有序供应商故障转移链、多 Key 负载均衡池与 `includeContent=true` 一步连搜带抓**）
> **核心场景**：企业在推进规范驱动研发、知识文档协同、企业内部 API 转 MCP 以及智能体联网搜索时，常遭遇四大工程瓶颈：**① 编码 Agent 在一个长会话里连跑两小时后出现严重的“上下文腐化（Context Rot）”，忘了最初的架构规范开始乱改代码；② 业务与架构人员让 CLI Agent 修改本地 Markdown/Word 方案时，Agent 直接覆盖原文件，缺乏像 Word 修订模式那样逐段点击 `Keep / Undo` 的可视化审阅台；③ 研发团队想把现有 Next.js / Express 内部系统暴露为受 OAuth 保护的 MCP Server，手写协议样板代码极其繁琐；④ 智能体绑死单一搜索 API（如只调 Tavily 或 Jina），一旦遇到配额耗尽或反爬限流整条研究链路直接报错中断**。本文以 [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md) 为标杆，提供四层企业参考架构、横向选型矩阵与 45 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要解决编码智能体长会话“越改越乱（Context Rot）”，强制每个任务在全新上下文与独立 Git Worktree 中按规范执行并由 `gsd --web` 可视化管控** ➔ 选 **[`open-gsd/gsd-pi`](https://github.com/open-gsd/gsd-pi)（`★ 1,412`，`167 forks`，`MIT`）**。
   - **通俗原理**：`GSD v1.23.0` 将大需求拆成 Milestone ➔ Slice ➔ Task，每个 Task 启动一个全新的 200k 上下文窗口，只注入该任务所需的架构规范与前置摘要，跑完真实测试和浏览器校验后再合并分支。
2. **需要在本机普通文件夹（Markdown/DOCX/XLSX/PPTX/PDF）上调用 Claude Code / Codex / Antigravity 协同写方案，并逐段点击 `Keep / Undo` 审批修改** ➔ 选 **[`liliu-z/stashbase`](https://github.com/liliu-z/stashbase)（`★ 1,470`，`113 forks`，`Apache-2.0`）**。
   - **通俗原理**：`Stashbase` 不把文档锁进专有云数据库，而是直接打开你电脑上的文件夹，当 Agent 修改 Markdown 时像审阅 PR 一样高亮每一处改动，点 `Keep` 才生效、点 `Undo` 秒撤回，还支持定时自动跑日报/竞品简报任务。
3. **需要像写 Next.js 页面路由一样按文件目录（`src/tools/`）极速开发带 OAuth 鉴权的企业级 TypeScript MCP Server，或嵌入现有 Next.js / Express 应用** ➔ 选 **[`basementstudio/xmcp`](https://github.com/basementstudio/xmcp)（`★ 1,360`，`90 forks`，`MIT`）**。
   - **通俗原理**：`xmcp` 提供 `npx create-xmcp-app` 与现有项目插件模式，你在 `src/tools/` 下新建一个 `.ts` 文件就自动注册为一个强类型 MCP 工具，自带热重载与 OAuth 中间件。
4. **需要为企业所有智能体提供“Tavily 挂了自动切 Serper/Exa、Jina 挂了自动切 Firecrawl/Browserless”的高可用联网搜索与网页正文提取网关** ➔ 选 **[`fatwang2/search2ai`](https://github.com/fatwang2/search2ai)（`★ 1,292`，`202 forks`，`MIT`）**。
   - **通俗原理**：`Search2AI` 是一个自托管搜索与抓取路由器（自带 `/mcp` 端点），支持配置有序 Fallback 链、多 API Key 轮询池以及 `includeContent=true` 一步返回搜索结果+清洗后的网页正文。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套全宽松开源四件套（Path C）vs 云厂商托管 PaaS（GitHub Codespaces + Azure AI Search / Bing Grounding + Azure Functions MCP，Path B）vs 长会话盲目编码 + 无审阅覆写文档 + 手搓 MCP 样板 + 单一搜索 API（Path A）怎么选？

- **四层企业规范驱动研发、文档行内审阅、文件路由 MCP 框架与高可用搜索网关参考架构（Path C）**：
  1. **本地文档多引擎协同与行内 `Keep/Undo` 审阅层 ➔ `liliu-z/stashbase`**：架构师与产品经理在本机文件夹上使用 Claude/Codex/Antigravity 编写 PRD 与架构规范，通过行内 Diff 逐段确认。
  2. **每任务隔离上下文与 Worktree 自治编码交付层 ➔ `open-gsd/gsd-pi`**：读取确认后的规范，按 Milestone/Slice/Task 启动全新上下文窗口与独立 Git Worktree 自动化实现并执行测试验收，通过 `gsd --web` 监控进度与预算。
  3. **企业内部业务 API 文件路由式 MCP 封装层 ➔ `basementstudio/xmcp`**：将企业现有 Next.js / Express 内部系统按目录约定快速封装为带 OAuth 保护的标准 MCP 工具集。
  4. **多供应商故障转移联网搜索与正文提取层 ➔ `fatwang2/search2ai`**：为研发与研究智能体提供带多 Key 池与有序 Fallback 链的统一联网检索与网页抓取 MCP 服务。
- **何时优先选云厂商托管 PaaS（Path B）？**
  - 当团队全部使用云端托管 IDE 且仅需单一云厂商内置联网搜索服务时，优先选 **GitHub Codespaces + Azure AI Search + Azure Functions MCP**（45 人团队月均 TCO 约 `$2,500.00/月`）。
- **何时选本轮全宽松协议开源四件套（Path C）？**
  - 当企业需要**根治长会话上下文腐化、对本地文档修改实施行内 `Keep/Undo` 审阅、零样板代码将 Next.js/Express 升级为 MCP Server，并构建永不掉线的多源搜索网关**时，Path C 可将 45 人团队月度总成本从传统方案（Path A）的 `$9,800.00/月` 压降至 **`$300.00/月`**（净省 **`$9,500.00/月`**，降幅 **`96.94%`**）。

### Q2：如何在企业现有研发与知识管理流中端到端集成这四个项目？

1. **第一步：桌面端部署 `stashbase` 与 `gsd-pi`**：
   - 非代码角色与架构师用 `stashbase` 管理本地文档库并审阅 AI 修改；工程师安装 `@gsd-build/gsd-pi`（开启 `gsd --web`）执行规范驱动的多切片自治研发。
2. **第二步：后端服务接入 `xmcp` 并统一挂载 `search2ai` 网关**：
   - 在现有 Next.js / Express 工程中集成 `xmcp` 暴露内部工具，同时用 Docker 或 Cloudflare Workers 部署 `search2ai`，将 `/mcp` 端点统一配置到 `stashbase` 与 `gsd-pi` 中。

### Q3：企业生产落地这四个项目有哪些关键工程红线？

- **架构师避坑红线**：
  1. **在 `open-gsd/gsd-pi` 中务必配置 `budget_ceiling` 与自动卡点**：防止在无人值守 `/gsd:auto` 模式下因某个外部依赖故障导致无限重试消耗 Token。
  2. **在 `fatwang2/search2ai` 中开启 `API_TOKEN` 鉴权并限制单次 `fetchConcurrency`**：防止内网并发 Agent 同时触发高并发网页抓取打满出口带宽。
  3. **在 `basementstudio/xmcp` 生产端点强制启用 OAuth / API-Key 中间件**：严禁将未鉴权的内部业务写操作工具直接暴露在 HTTP 传输层。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 17 (R1125 Milestone) gsd-pi + stashbase + xmcp + search2ai Architecture](../../../assets/github-ai-radar-2026-12-09-r17-r1125-gsdpi-stashbase-xmcp-search2ai.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业规范驱动编码、文档行内审阅、TS MCP框架与高可用搜索网关选型"] --> B{"当前研发交付、文档协作或MCP基础设施最突出的痛点是什么？"}
    B -- "全云端开发且仅需单一云厂商托管搜索与无服务器函数" --> C["选用云厂商托管 PaaS<br/>(GitHub Codespaces + Azure AI Search + Azure Functions)"]
    B -- "编码Agent长会话严重腐化(Context Rot)，需每任务全新上下文+Worktree隔离+Web大盘" --> D["选用 open-gsd/gsd-pi<br/>(MIT · ★1,412 · v1.23.0 规范驱动自治编码 + gsd --web)"]
    B -- "在本地MD/Office文件夹用Claude/Codex/Antigravity写文档，需行内Keep/Undo逐段审批" --> E["选用 liliu-z/stashbase<br/>(Apache-2.0 · ★1,470 · 本地文件AI工作区 + 行内Keep/Undo审阅)"]
    B -- "需按src/tools文件路由极速开发带OAuth的TS MCP，或直接嵌入Next.js/Express" --> F["选用 basementstudio/xmcp<br/>(MIT · ★1,360 · 文件路由式TypeScript MCP框架)"]
    B -- "单一搜索/抓取API经常限流报错，需Tavily/Serper/Exa/Jina/Firecrawl有序故障转移网关" --> G["选用 fatwang2/search2ai<br/>(MIT · ★1,292 · 自托管多源故障转移搜索与正文提取MCP网关)"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph DocWorkspace["1. 本地文档与行内审阅层"]
        STB["liliu-z/stashbase (Apache-2.0 · ★1.4k)<br/>本地MD/Office工作区 · 行内Keep/Undo审批"]
    end

    subgraph SpecCoding["2. 规范驱动自治编码层"]
        STB --> GSD["open-gsd/gsd-pi (MIT · ★1.4k)<br/>每任务全新上下文 · Git Worktree · gsd --web"]
    end

    subgraph MCPFramework["3. 企业内部API转MCP层"]
        GSD --> XMCP["basementstudio/xmcp (MIT · ★1.3k)<br/>src/tools文件路由 · OAuth中间件 · 嵌入Next/Express"]
    end

    subgraph SearchGateway["4. 多源容灾搜索与抓取层"]
        GSD --> S2A["fatwang2/search2ai (MIT · ★1.2k)<br/>Tavily/Serper/Exa/Jina/Firecrawl故障转移链"]
    end
```

### 3.3 端到端文档行内审阅、GSD 规范拆解交付、xmcp 内部工具调用与 Search2AI 容灾检索时序图

```mermaid
sequenceDiagram
    participant User as 架构师 / 工程师
    participant Stb as liliu-z/stashbase (Inline Review)
    participant Gsd as open-gsd/gsd-pi (Spec Agent)
    participant Xmcp as basementstudio/xmcp (Internal MCP)
    participant S2a as fatwang2/search2ai (Search Gateway)

    User->>Stb: 1. 在本地文件夹协同起草架构规范，通过行内 Keep / Undo 逐段批准修改
    Stb->>Gsd: 2. 触发 GSD v1.23.0 将规范拆解为 Milestone/Slice/Task，每任务开启全新上下文与 Worktree
    Gsd->>Xmcp: 3. 调用嵌入在企业 Next.js/Express 中的 xmcp OAuth 受控工具读取内部接口契约
    Gsd->>S2a: 4. 通过 search2ai MCP 检索外部 SDK 文档（主源限流时自动毫秒级切换备用源并抓取正文）
    Gsd-->>User: 5. 自动跑通测试与浏览器验收后合并分支，并在 gsd --web 大盘展示完整耗时与成本
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `open-gsd/gsd-pi` (`★ 1,412`) | `liliu-z/stashbase` (`★ 1,470`) | `basementstudio/xmcp` (`★ 1,360`) | `fatwang2/search2ai` (`★ 1,292`) | 云厂商托管 PaaS（Codespaces + Azure AI Search） | 长会话盲写 + 无审阅覆写 + 单一搜索（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 每任务隔离上下文与 Worktree 的规范驱动编码智能体 | 支持行内 `Keep/Undo` 审阅的多引擎本地文件工作区 | 基于文件系统路由、可嵌入 Next/Express 的 TS MCP 框架 | 支持有序故障转移链的自托管搜索与网页提取网关 | 云端托管开发容器、企业搜索与无服务器函数 | 单一长会话硬聊 + 直接覆写本地文件 + 绑死单一搜索 API |
| **核心量化指标** | **`★ 1,412`；`v1.23.0` + `gsd --web` + 20+ 模型提供商** | **`★ 1,470`；支持 Claude/Codex/Antigravity + 行内 Diff** | **`★ 1,360`；`src/tools` 自动路由 + 内置 OAuth 中间件** | **`★ 1,292`；6+ 搜索/抓取源自动容灾 + 内置 `/mcp`** | 99.9% SLA、云端弹性容器、托管 RBAC | 长会话后半程严重幻觉返工、搜索配额耗尽导致任务中断 |
| **适用场景** | 中大型特性的多切片规范驱动自治开发与自动测试验收 | 架构文档、PRD、研究报告的本地多引擎起草与精细审阅 | 将企业现有 TypeScript / Next.js / Express 服务暴露为 MCP | 为企业 Agent 集群提供高可用、带缓存的联网搜索与抓正文 | 纯单云架构下的标准云端开发与企业内网检索 | 缺乏上下文隔离与人工逐段审阅机制的粗放式使用 |
| **开源协议** | `MIT` | `Apache-2.0` | `MIT` | `MIT` | 商业云服务（按核时 / 搜索单元 / 调用次数计费） | 商业 SaaS / 高昂返工成本 |
| **月度 TCO（45 人团队）** | **四件套合建仅 `$300.00/月`**（`$60.00` 本地/VPC 节点 + `2.40h` 维护） | 同左（`Apache-2.0` 纯本地文件零席位费） | 同左（`MIT` 直接合入现有 Node/Next 服务） | 同左（`MIT` 多 Key 池复用避免高价套餐超支） | **`$2,500.00/月`**（`$1,720.00` 云消费 + `7.8h` 运维） | **`$9,800.00/月`**（`$5,500.00` Token/搜索浪费 + `43.0h` 返工排障） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：本轮四个全宽松开源项目的元数据全部实测自 GitHub REST API：`open-gsd/gsd-pi`（`★ 1,412`、`167 forks`、`MIT`）、`liliu-z/stashbase`（`★ 1,470`、`113 forks`、`Apache-2.0`）、`basementstudio/xmcp`（`★ 1,360`、`90 forks`、`MIT`）、`fatwang2/search2ai`（`★ 1,292`、`202 forks`、`MIT`）；非今日日榜 HTML 仓库的 `stars_today` 严格标注为 **`not_measured`**。
> - **上游公开报告指标（`anonymized_reported`, `independently_reproduced=false`）**：`open-gsd/gsd-pi` 的 `v1.23.0` Web 界面与子任务上下文隔离机制、`liliu-z/stashbase` 的行内 `Keep/Undo` 审阅与多引擎切换、`basementstudio/xmcp` 的文件路由与 Next.js/Express 适配器、`fatwang2/search2ai` 的多源故障转移链均引自各项目官方公开 README。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **45 人企业规范驱动研发、知识工程与 MCP 平台团队**（全载工程时薪 `$100.00/h`）月度 TCO 对比由闭合参数方程计算得出，并由 `tests/radar-integration.cjs` 自动校验：

| 方案路径 | 月度搜索 API 超支与长会话腐化 Token 浪费 | 月度因上下文腐化返工、手写 MCP 样板与搜索断流排障工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：长会话腐化 + 无审阅覆写 + 手写 MCP + 单一搜索源** | `$5,500.00` | `43.0h` | `$4,300.00` | **`$9,800.00`** | `$117,600.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管 PaaS (`Codespaces + Azure AI Search`)** | `$1,720.00` | `7.8h` | `$780.00` | **`$2,500.00`** | `$30,000.00` | `-$7,300.00/月` (`-74.49%`) |
| **Path C：开源四件套 (`gsd-pi` + `stashbase` + `xmcp` + `search2ai`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,500.00/月` (`-96.94%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【`gsd-pi` 预算上限与 Worktree 隔离验证】** 在启用 `open-gsd/gsd-pi` 的 `/gsd:auto` 自治模式前，是否已在项目配置中设定 `budget_ceiling` 与测试验收命令，确保每个 Slice 在独立 Git Worktree 中完成驗證后再合入主干？
- [ ] **【`stashbase` 关键文档行内 `Keep/Undo` 审批规范】** 团队使用 `liliu-z/stashbase` 修改架构决策记录（ADR）或客户方案时，是否要求通过行内 `Keep / Undo` 逐段审阅而非全篇盲目覆盖？
- [ ] **【`xmcp` 生产端点 OAuth / API-Key 鉴权强制开启】** 将 `basementstudio/xmcp` 嵌入企业 Next.js 或 Express 服务时，是否已为所有 `src/tools/` 挂载认证中间件？
- [ ] **【`search2ai` 多供应商 Fallback 链与令牌保护】** 部署 `fatwang2/search2ai` 时，是否已配置至少两个搜索源（如 `tavily,serper`）与两个抓取源（如 `jina,firecrawl`）的故障转移链，并启用 `API_TOKEN` 访问控制？

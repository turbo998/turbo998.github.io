# Google 官方 TypeScript 智能体开发套件（`google/adk-js`）、可视化画布与 TS SDK 双向实时同步平台（`inkeep/agents`）、YAML 角色契约与自动修 Bug 循环编排器（`nrslib/takt`）及支持在 Markdown/Diff/运行中网页/Excalidraw 图形上打点批注的自适应评审器（`tomasz-tomczyk/crit`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 `2026-12-07` Night Round 32 / 累计第 1,096 轮 `R1096`）
> **覆盖项目**：[`google/adk-js`](https://github.com/google/adk-js)（总星 **`★ 1,518`**、`278 forks`、`Apache-2.0`、TypeScript：Google 官方开源的代码优先 TypeScript 智能体开发套件 [`npm: @google/adk`]，同时支持 **Node.js 与浏览器端 [ESM/CommonJS/Web bundles]**、**Zod v3 与 v4 编译期类型推导**、Sequential/Parallel/Loop/Routed 多智能体编排与 **A2A 协议**，自带 `adk create / run / web / deploy cloud_run` CLI）· [`inkeep/agents`](https://github.com/inkeep/agents)（总星 **`★ 1,507`**、`185 forks`、TypeScript：打通**无代码拖拽画布 [No-Code Visual Builder] 与代码优先 TypeScript SDK [`@inkeep/agents-sdk`] 双向完全同步 [Full 2-way sync]** 的多智能体平台，内置 MCP 凭据管理、动态对话 UI 组件库、MCP/A2A/Vercel SDK API 触发器与 OpenTelemetry 追踪 UI）· [`nrslib/takt`](https://github.com/nrslib/takt)（总星 **`★ 1,503`**、`122 forks`、`MIT`、TypeScript：**TAKT Agent Koordination Topology**，通过 YAML 定义 `plan -> implement -> review -> fix` 闭环、分步骤专属人设/策略/输出契约、人工介入检查点与独立 Git Worktree，兼容 Claude Code/SDK、Codex SDK、OpenCode SDK 与 Pi SDK）· [`tomasz-tomczyk/crit`](https://github.com/tomasz-tomczyk/crit)（总星 **`★ 1,389`**、`146 forks`、`MIT`、Go：单二进制本地浏览器自适应评审工具 [`brew install crit`]，针对智能体 5 类不同产出提供专属点选批注界面——**`crit plan.md` [Markdown 逐行批注]、`crit` [语法高亮 Git Diff]、`crit http://localhost:3000` [反向代理运行中 Web 应用并叠加点击批注层]、`crit landing.html` [静态页点选] 与 `crit arch.excalidraw` [直接把批注钉在 Excalidraw 架构图组件图形上！]**）
> **核心场景**：企业在构建浏览器与 Node.js 同构 TypeScript 智能体、弥合业务/产品团队（喜欢拖拽画布）与研发团队（坚持 TypeScript + Git CI/CD）之间的鸿沟、消除编码智能体 `implement -> review -> fix` 循环的人工盯屏、以及对智能体生成的方案/架构图/运行中网页做精准视觉批注时，常遭遇四大痛点：**① 业务人员在无代码平台搭好的客服/运营 Agent 无法导出为可测试的 TypeScript 代码，而工程师改了代码后又无法同步回可视化画布；② 让编码智能体修一个 UI 或架构图问题，人类必须在聊天框里费尽口舌描述“把架构图右上角那个 Redis 框改成 SQS”，无法直接点在 Excalidraw 图形或 `localhost:3000` 页面元素上留批注；③ 多步骤编码任务缺乏按步骤严格隔离的人设、权限与输出契约，导致上下文污染；④ 全栈 TS 团队需要官方原生的 Google ADK 支持 Zod v3/v4 与 A2A 协议**。本文以 [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md) 为标杆，给出四层企业集成架构、横向选型矩阵与 40 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要在 Node.js 或浏览器端用完整类型安全（Zod v3/v4）构建支持 Sequential/Parallel/Loop/Routed 编排与 A2A 远程委托的 Google 官方智能体** ➔ 选 **[`google/adk-js`](https://github.com/google/adk-js)（`★ 1,518`，`278 forks`，`Apache-2.0`）**。
   - **通俗原理**：Google ADK 官方 TypeScript 版（`@google/adk`）。与 Python ADK 和 Java ADK（R1094）形成完整的 Google 官方三剑客，内置 Google Search/Maps/Vertex AI Search/MCP 工具，一行 `adk web` 开启本地调试台、一行 `adk deploy cloud_run` 发布上线。
2. **需要让非技术业务人员在拖拽画布（No-Code Visual Builder）上调整客服/运营 Agent，同时让工程师在 TypeScript SDK（`@inkeep/agents-sdk`）中写代码并保持 100% 双向实时同步** ➔ 选 **[`inkeep/agents`](https://github.com/inkeep/agents)（`★ 1,507`，`185 forks`，TypeScript）**。
   - **通俗原理**：彻底终结“无代码原型推倒重写”的浪费。画布上的改动实时反映为 TS 代码，TS 代码里的 `agent()` / `subAgent()` 修改也实时渲染回画布，并原生支持通过 MCP、A2A 与 Vercel SDK API 触发。
3. **需要把编码智能体的 `plan -> implement -> review -> fix` 循环声明为带分步角色（Persona）、策略、输出契约与人工检查点的 YAML 拓扑** ➔ 选 **[`nrslib/takt`](https://github.com/nrslib/takt)（`★ 1,503`，`122 forks`，`MIT`）**。
   - **通俗原理**：告别手把手哄编码智能体。`TAKT` 为每个阶段限定最小上下文与输出契约，在独立 Git Worktree 中自动跑完编码-审查-修复循环。
4. **需要用一个本地 Go 单二进制工具，直接在浏览器里对智能体生成的 `plan.md`、Git Diff、正在运行的 `http://localhost:3000` 网页以及 `arch.excalidraw` 架构图元素点击打点留批注** ➔ 选 **[`tomasz-tomczyk/crit`](https://github.com/tomasz-tomczyk/crit)（`★ 1,389`，`146 forks`，`MIT`）**。
   - **通俗原理**：对智能体来说万物皆文本，但对人类架构师来说审方案、审代码、审网页和审架构图需要完全不同的交互。`crit` 自适应渲染 5 种视图，你在某行 Markdown、某个网页按钮或某个 Excalidraw 框上点一下写句评语（如 *"Just use SQS - we're in AWS"*），智能体立刻精准收到该位置的修改指令。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源四件套（Path C）vs 云厂商托管 PaaS（云端低代码工作台 + 托管 Cloud Run，Path B）vs 无代码与代码割裂重写 + 手工盯循环 + 纯文字低效反馈（Path A）怎么选？

- **四层开源业务/研发双向同步构建、Google 官方 TS/A2A 运行时、TAKT YAML 拓扑自动化与 Crit 五模态精准视觉批注架构（Path C）**：
  1. **业务与工程双向同步（2-Way Sync）构建层 ➔ `inkeep/agents`**：支持产品经理用可视化画布、工程师用 `@inkeep/agents-sdk` 共同演进同一套智能体。
  2. **Node.js 与浏览器端代码优先多智能体运行时层 ➔ `google/adk-js`**：基于 `@google/adk`（Zod v3/v4 + A2A 协议）执行复杂串并行/循环工作流。
  3. **YAML 阶段契约与 `plan -> implement -> review -> fix` 自循环编排层 ➔ `nrslib/takt`**：在隔离 Git Worktree 中按分步契约调度 Claude Code、Codex、OpenCode 与 Pi。
  4. **五模态（Markdown / Diff / Live Web / HTML / Excalidraw）自适应浏览器批注层 ➔ `tomasz-tomczyk/crit`**：在 `TAKT` 的人工检查点（Human Checkpoint）弹出对应材质的精准点选评审界面。
- **何时优先选云厂商托管 PaaS（Path B）？**
  - 当团队全部由非开发人员组成、仅需纯图形化配置简单问答机器人且无需导出 TypeScript 代码入 Git 时，可选用云端低代码平台（40 人团队月均 TCO 约 `$2,400.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当企业希望**消除业务无代码原型到工程 TS SDK 的重写鸿沟、使用官方 `@google/adk`、用 `TAKT` 自动跑通编码修复循环、并用 `crit` 直接在 Excalidraw 架构图和 `localhost:3000` 网页上点选批注**时，Path C 可将 40 人团队月度总成本从传统方案（Path A）的 `$9,600.00/月` 降至 **`$290.00/月`**（净省 **`$9,310.00/月`**，降幅 **`96.98%`**）。

### Q2：如何在企业产品与研发协同流程中集成这四个项目？

1. **第一步：使用 `inkeep/agents` 与 `google/adk-js` 统一前后端与跨职能智能体定义**：
   - 业务与支持团队在 `Inkeep` 可视化画布编排子智能体与 MCP 工具，工程团队同步拉取 `@inkeep/agents-sdk` 与 `@google/adk` 代码纳入 Git CI/CD，并通过 A2A 协议互调。
2. **第二步：编写 `nrslib/takt` YAML 拓扑自动化研发闭环**：
   - 将日常功能开发定义为 `plan -> implement -> review -> fix` 四阶段 YAML，每个阶段绑定专属 Persona 与输出契约，在独立 Git Worktree 中运行。
3. **第三步：在人工评审卡点调用 `tomasz-tomczyk/crit` 执行五模态精准批注**：
   - 审方案跑 `crit plan.md`、审架构图跑 `crit arch.excalidraw`、审前端跑 `crit http://localhost:3000`、审代码跑 `crit`，点击具体元素留评语直接回传给编码智能体完成下一轮 `fix`。

### Q3：企业生产落地这四个项目有哪些红线与避坑指南？

- **架构师避坑红线**：
  1. **在 `google/adk-js` 工具定义中强制使用 Zod v3/v4 Schema 进行编译期与运行期双重校验**：`@google/adk` 原生支持 Zod v3 与 v4；切勿使用无类型的松散 JSON 对象定义工具入参，务必通过 Zod Schema 锁死字段类型与必填约束。
  2. **在 `nrslib/takt` 的 `review -> fix` 循环中必须设置最大重试次数与显式的人工检查点（Human Checkpoints）**：防止当单元测试或审查契约因外部依赖故障持续失败时，编码智能体在无限循环中空耗额度。
  3. **用 `crit arch.excalidraw` 与 `crit http://localhost:3000` 替代模糊的自然语言位置描述**：评审智能体生成的 `.excalidraw` 架构图或本地 Web 页面时，强制通过 `crit` 将批注锚定到具体的图元 ID 或 DOM 元素上，将智能体返工轮次从 3–4 轮压缩至 1 轮。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 32 (R1096) Google ADK JS + Inkeep Agents + TAKT + Crit Architecture](../../../assets/github-ai-radar-2026-12-07-r32-r1096-adkjs-inkeepagents-takt-crit.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业Google TS ADK、无代码/代码双向同步、YAML修复循环与五模态视觉评审选型"] --> B{"当前团队最核心的协同与工程痛点是什么？"}
    B -- "纯非技术团队简单FAQ问答，无需TypeScript SDK或Git工作流" --> C["选用云厂商托管 PaaS<br/>(云端低代码工作台 + 托管 Cloud Run)"]
    B -- "在Node.js与浏览器端用Zod v3/v4与A2A协议构建Google官方TypeScript智能体" --> D["选用 google/adk-js<br/>(Apache-2.0 · ★1,518 · @google/adk · 浏览器/服务端同构 + adk web)"]
    B -- "让业务人员拖拽画布与工程师TypeScript SDK实现100%双向实时同步" --> E["选用 inkeep/agents<br/>(★1,507 · No-Code Visual Builder <-> @inkeep/agents-sdk + OTel)"]
    B -- "用YAML定义plan->implement->review->fix循环、分步契约与隔离Worktree" --> F["选用 nrslib/takt<br/>(MIT · ★1,503 · TAKT Topology · 支持CC/Codex/OpenCode/Pi SDK)"]
    B -- "在浏览器中直接点击plan.md、Git Diff、localhost:3000或Excalidraw图形留批注" --> G["选用 tomasz-tomczyk/crit<br/>(MIT · ★1,389 · Go单二进制 · 5类产出自适应点选评审界面)"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph Builder["1. 业务/研发双向同步构建层"]
        INKP["inkeep/agents (★1.5k)<br/>无代码画布 &lt;-&gt; @inkeep/agents-sdk 双向同步 · OTel 追踪"]
    end

    subgraph Runtime["2. Google 官方 TS/A2A 运行层"]
        INKP --> ADKJS["google/adk-js (Apache-2.0 · ★1.5k)<br/>@google/adk · Node/Browser · Zod v3/v4 · A2A 协议"]
    end

    subgraph Topology["3. TAKT YAML 循环编排层"]
        ADKJS --> TAKT["nrslib/takt (MIT · ★1.5k)<br/>plan➔implement➔review➔fix · 分步人设/契约 · 独立 Worktree"]
    end

    subgraph ReviewUI["4. Crit 五模态精准点选评审层"]
        TAKT --> CRIT["tomasz-tomczyk/crit (MIT · ★1.3k)<br/>crit plan.md / diff / localhost:3000 / landing.html / .excalidraw"]
    end
```

### 3.3 端到端 `Inkeep` 双向建模、`ADK-JS` 实现、`TAKT` 自动化循环与 `Crit` 五模态精准批注时序图

```mermaid
sequenceDiagram
    participant PM as 产品/架构师 (Visual Builder & Crit Browser UI)
    participant Inkp as inkeep/agents (2-Way Visual <-> TS Sync)
    participant Takt as nrslib/takt (YAML Topology Orchestrator)
    participant Adk as google/adk-js (@google/adk Runtime)
    participant Crit as tomasz-tomczyk/crit (5-Surface Review UI)

    PM->>Inkp: 1. 在可视化画布设计多智能体拓扑，实时双向同步生成 @inkeep/agents-sdk TypeScript 代码
    Inkp->>Takt: 2. 触发 TAKT YAML 工作流，在独立 Git Worktree 中启动 plan -> implement 阶段
    Takt->>Adk: 3. 编码智能体基于 @google/adk (Zod v3/v4 + A2A) 生成架构图 (arch.excalidraw)、方案与 Web 应用
    Takt->>Crit: 4. 进入人工检查点，Crit 渲染 plan.md、Excalidraw 图元与 localhost:3000 实时网页代理
    PM->>Crit: 5. 直接点击 Excalidraw 上的 Redis 框与网页按钮留下行内批注，回传 TAKT 自动完成 fix 循环
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `google/adk-js` (`★ 1,518`) | `inkeep/agents` (`★ 1,507`) | `nrslib/takt` (`★ 1,503`) | `tomasz-tomczyk/crit` (`★ 1,389`) | 云厂商托管 PaaS（云低代码台 + 托管容器） | 原型推倒重写 + 手工盯循环 + 文字反馈（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | Google 官方 Node.js 与浏览器同构 TypeScript 智能体开发套件 | 无代码拖拽画布与 TypeScript SDK 双向实时同步的多智能体平台 | 基于 YAML 分步契约与隔离 Worktree 的 `plan->fix` 循环编排 CLI | 针对 Markdown/Diff/运行中网页/HTML/Excalidraw 的五模态点选评审器 | 单向图形化低代码平台与托管容器服务 | 业务原型无法转代码、人工盯终端跑修复循环、用大段文字描述 UI/图元位置 |
| **核心量化指标** | **`★ 1,518`；支持 `ESM/CJS/Web` + `Zod v3/v4` + `A2A`** | **`★ 1,507`；Visual Builder `<->` TS SDK `100%` 双向同步** | **`★ 1,503`；`4` 阶段自愈循环 + 适配 `5+` 大编码 SDK** | **`★ 1,389`；支持 `5` 类智能体产出（含 `.excalidraw` 与实时端口代理）** | 99.9% SLA、免本地构建 | 无代码原型推倒重来浪费数周、口头描述架构图/网页修改反复返工 |
| **适用场景** | 构建跨浏览器与 Node.js、深度集成 Google 工具与 A2A 的 TS 智能体 | 需要产品/客服/运营与研发工程师共同维护同一套生产智能体的团队 | 将重复性的规划、编码、审查与修复固化为無人值守 YAML 流水线 | 架构师与开发者在浏览器中对方案、代码 Diff、实时网页与 Excalidraw 图点选批注 | 纯非技术团队简单内部问答机器人 | 受困于跨职能协作割裂与智能体产物评审低效的传统团队 |
| **开源协议** | `Apache-2.0` | 开源核心（Source-Available/OS） | `MIT` | `MIT` | 商业云服务 | 闭源商业 SaaS |
| **月度 TCO（40 人团队）** | **四件套合建仅 `$290.00/月`**（`$58.00` 容器资源 + `2.32h` 维护） | 同左（双向同步彻底省去原型重写工时） | 同左（YAML 自动循环解放工程师盯屏时间） | 同左（单 Go 二进制本地零成本运行） | **`$2,400.00/月`**（`$1,640.00` 云消费 + `7.6h` 运维） | **`$9,600.00/月`**（`$5,350.00` SaaS + `42.5h` 重写/返工） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：本轮四个仓库的 Star、Fork、语言与许可证元数据均通过 GitHub REST API 实时核验（`google/adk-js` `★ 1,518`、`inkeep/agents` `★ 1,507`、`nrslib/takt` `★ 1,503`、`tomasz-tomczyk/crit` `★ 1,389`）；`stars_today` 严格标注为 **`not_measured`**。
> - **上游公开报告指标（`anonymized_reported`, `independently_reproduced=false`）**：`google/adk-js` 的 Node.js/Browser 同构支持、Zod v3/v4 类型推导与 A2A 协议，`inkeep/agents` 的 No-Code Visual Builder 与 `@inkeep/agents-sdk` 双向同步，`nrslib/takt` 的 YAML 分步契约与 Worktree 循环，以及 `tomasz-tomczyk/crit` 的 5 类自适应评审视图（Markdown、Git Diff、`localhost` 代理、静态 HTML、Excalidraw）均引自各项目官方 README 原文。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **40 人企业 TypeScript 智能体研发、跨职能双向建模与多模态产物评审团队**（全载工程时薪 `$100.00/h`）月度 TCO 对比由闭合参数方程计算得出，并由 `tests/radar-integration.cjs` 自动校验：

| 方案路径 | 月度商业低代码智能体平台与协作评审 SaaS 费用 | 月度无代码原型推倒重写、人工盯修复循环与文字反馈返工工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：割裂无代码原型 + 人工盯修复循环 + 纯文字低效反馈** | `$5,350.00` | `42.5h` | `$4,250.00` | **`$9,600.00`** | `$115,200.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管 PaaS (`云端低代码工作台 + 托管 Cloud Run`)** | `$1,640.00` | `7.6h` | `$760.00` | **`$2,400.00`** | `$28,800.00` | `-$7,200.00/月` (`-75.00%`) |
| **Path C：开源四件套 (`adk-js` + `inkeep/agents` + `takt` + `crit`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,310.00/月` (`-96.98%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【`google/adk-js` Zod v3/v4 强类型工具 Schema 与 A2A 互操作】** 在 Node.js 或浏览器端使用 `@google/adk` 构建多智能体时，是否已为所有自定义工具配置 Zod v3/v4 Schema 并通过 `adk web` 验证 A2A 远程委托？
- [ ] **【`inkeep/agents` 画布与 `@inkeep/agents-sdk` 双向同步纳入 Git】** 跨产品与工程团队协作开发智能体时，是否已将 `Inkeep` 双向同步生成的 TypeScript 代码纳入 Git 版本控制与 OpenTelemetry 追踪？
- [ ] **【`nrslib/takt` 分步输出契约与最大循环熔断】** 在使用 `TAKT` YAML 编排 `plan -> implement -> review -> fix` 时，是否已为每个阶段配置独立的 Persona/输出契约并设定最大重试熔断次数？
- [ ] **【`tomasz-tomczyk/crit` 五模态精准点选批注替代模糊文字描述】** 在评审智能体产出的 `plan.md`、Git Diff、`localhost:3000` 网页与 `.excalidraw` 架构图时，是否已统一通过 `crit` 直接在目标行/元素/图元上打点留批注？

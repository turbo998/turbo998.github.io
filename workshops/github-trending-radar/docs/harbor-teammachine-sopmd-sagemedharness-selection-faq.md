# 跨编程智能体共享记忆与护栏（`gethrbr/harbor`）、跨机器编码智能体舰队与提交溯源守护进程（`onejs/team-machine`）、多步智能体标准作业程序契约规范（`hooosberg/SOP.md`）及医疗健康智能体开放组件底座（`uni-medical/Sage-Med-Harness`）应用场景、集成架构与同类方案选型比较 FAQ

> **文档定位**：面向企业 AI 解决方案架构师（AI Solution Architect）、受监管行业（医疗/金融）合规研发总监（Regulated Industry DevSecOps Director）及平台工程架构师的**六段式架构选型与落地指南**（对标 `ib-vs-ethernet-roce-selection-faq.md` 通俗透彻文风）。  
> **追踪批次**：2026-12-13 Night Round 43（累计第 1168 轮 `R1168`）  
> **数据溯源口径**：GitHub API 实测值标记为 `provenance: measured`（由于本组仓库来自 GitHub Search API 近 14 天高增速新仓，`stars_today` 统一显式标记为 `not_measured`）；40 人医疗健康 AI 与多智能体平台工程团队的 FinOps TCO 测算标记为 `provenance: synthetic`（`independently_reproduced=false`）。

![2026-12-13 Night Round 43 R1168 Visual Summary](../../../assets/github-ai-radar-2026-12-13-r43-r1168-harbor-teammachine-sopmd-sagemedharness.svg)

---

## ① 📌 核心结论速览（选型一句话结论）

> **选型一句话结论**：当企业研发与医疗垂直行业 AI 团队面临 **在 Claude Code 里刚纠正过的仓库规范（如“只准用 vitest，严禁 jest”）切到 Codex 又重犯一遍、在多台开发机上并行跑数十个 Agent 会话后过一周看 `git log` 根本查不出某行诡异代码是哪个 Agent 会话为什么写出来的、跨天多步骤运维/发布流程缺乏显式 `human_signoff` 门禁且外部接口限流时 Agent 盲目死循环重试、以及构建医疗健康 AI 智能体缺乏经过学术验证的标准化能力目录与任务反馈进化闭环** 四大痛点时，采用 **`gethrbr/harbor`（`MIT` 协议，让本机所有编程 Agent 共享同一份持久记忆与护栏的统一桌面端，纠正一次全员生效）+ `onejs/team-machine`（`MIT` 协议，跨 Mac/Linux 多机统一调度编码 Agent 舰队、支持手机端回答问题并内置 `tm git why commit <sha>` 逆向追查提交背后完整会话的 Rust 守护进程）+ `hooosberg/SOP.md`（`MIT` 协议，将静态标准作业流程、`human_signoff` 人工签批点与带时间衰减的限流冷却路由解耦的 RFC 2119 纯文本契约规范与校验器）+ `uni-medical/Sage-Med-Harness`（`CC0-1.0`/`MIT` 协议，配套 `arXiv:2612.02356` 的医疗智能体开放组件目录、构建器与任务反馈进化工作台）** 构建自托管工程治理底座（Path C），可将 40 人团队月度总拥有成本（TCO）从商业云端 Agent 舰队 SaaS 与合规返工方案（Path A）的 **`$9,600.00/月`** 降至 **`$290.00/月`**（净省 **`$9,310.00/月`**，降幅 **`-96.98%`**，年化净省 **`$111,720.00/年`**）。

| 核心评估维度 | 方案 A：商业云端 Agent 舰队 SaaS + 手工同步多份 `.cursorrules`/`CLAUDE.md` | 方案 B：云厂商托管工作流引擎（Step Functions）+ 自建 Git 审计脚本 | 方案 C（推荐）：开源跨智能体共享记忆、多机提交溯源、SOP 契约与医疗 Harness 矩阵（`harbor` + `team-machine` + `SOP.md` + `Sage-Med-Harness`） |
| :--- | :--- | :--- | :--- |
| **多编程 Agent 间记忆与护栏同步** | 在 Claude Code 里踩过的坑，切到 Codex 又踩一次，需人工手动改多个配置文件 | 静态 Markdown 规则无法在对话纠偏后自动跨工具实时生效 | **`gethrbr/harbor`（`MIT`，统一承载多编程 Agent 并共享同一套活体记忆，纠正 Claude 一次，Codex 下次自动遵守）** |
| **跨机器 Agent 舰队调度与 Git 提交溯源** | 看 Git Blame 只看到作者名字，完全找不到当时 Agent 的 Prompt 与上下文 | 需侵入式改造 CI 并手工在 Commit Message 里塞长链接 | **`onejs/team-machine`（`MIT`，Rust 多机舰队守护进程 + 负载均衡 Worktree + 一行 `tm git why commit <sha>` 定位原始会话）** |
| **跨天多步骤 SOP 编排与接口限流退避** | 无状态 Agent 遇到外部 429 限流疯狂死循环重试，或把临时状态写脏静态文档 | 重量级 Airflow/Temporal 集群，对敏捷 Agent 任务过于笨重 | **`hooosberg/SOP.md`（`MIT`，RFC 2119 三件套纯文本契约 + `human_signoff` 门禁 + 有界时间衰减路由 + 零依赖校验器）** |
| **医疗健康垂直领域 AI Agent 构建** | 每次从零拼凑医疗问答 Prompt，缺乏临床工具发现与反馈闭环 | 昂贵的闭源医疗大模型一体机 | **`uni-medical/Sage-Med-Harness`（`CC0-1.0`/`MIT`，`sagemed-cli` 开放医疗组件目录 + 任务反馈自我进化工作台）** |
| **40 人团队月度总成本（TCO）** | **`$9,600.00/月`**（SaaS 订阅 `$5,350.00` + 人工 `42.5h [$4,250.00]`） | **`$2,400.00/月`**（云账单 `$1,640.00` + 运维 `7.6h [$760.00]`） | **`$290.00/月`**（自建底座 `$58.00` + 运维 `2.32h [$232.00]`，**净省 `96.98%`**） |

---

## ② 🎯 客户与架构师灵魂拷问 Q&A（直击业务痛点与选型边界）

### Q1：为什么企业已经有 `MCP`、`SKILL.md` 和 `AGENTS.md` 了，还需要引入 `harbor`、`team-machine`、`SOP.md` 和 `Sage-Med-Harness`？
- **通俗解读（它们到底补上了哪块关键拼图？）**：
  1. **`gethrbr/harbor`（解决“左脑 Claude 刚学会规矩，右脑 Codex 又犯浑”的跨 Agent 统一记忆舱）**：很多项目习惯用 Codex 写后端接口（比如给 `shop-api` 加限流），接着切到 Claude Code 补单元测试。痛点是：你明明刚跟 Claude 强调过“本项目一律用 `vitest`，绝不准装 `jest`”，结果下一次开 Codex 聊天它又去 `npm i jest`。`harbor` 把本机所有编程 Agent 装进同一个应用并赋予**唯一共享记忆（One Shared Memory）**——你只需在任意一个 Agent 里纠正一次，其他所有 Agent 在下一轮对话中自动继承这条红线。
  2. **`onejs/team-machine`（跨多台机器跑 Agent 舰队，并用 `tm git why commit <sha>` 一秒破案“这行代码当初是谁让 AI 这么写的”）**：当团队在多台 Mac/Linux 服务器上日夜不停跑几十个编码 Agent 时，最大的噩梦是代码合入两周后线上出 Bug，查 `git log` 只能看到一行冷冰冰的 Commit Message，根本不知道当时 Agent 是基于什么上下文、试错了哪几种方案才写出这行代码的。`team-machine` 用轻量 Rust 守护进程把单机或多机包装成负载均衡的 Agent 舰队（自动分配 Worktree、把 Agent 提问推送到 iOS 手机端），并提供杀手级命令 **`tm git why commit <sha>`**——直接反查出产生该 Commit 的那场完整 Agent 会话记录！
  3. **`hooosberg/SOP.md`（填补 `MCP`、`SKILL.md` 与 `AGENTS.md` 之间“跨天多步骤标准作业程序”空白的 RFC 2119 规范）**：`MCP` 管工具接口，`SKILL.md` 管单步原子技能，`AGENTS.md` 管单仓代码规范；但企业真正跑“发版审批、财务对账、合规巡检、多渠道发布”这种跨会话、跨项目的长流程时，往往栽在三个地方：① 不可逆高危动作缺少显式人工签字停靠点（`human_signoff`）；② 外部 API 触发限流（Rate Limit）或临时封禁时，无状态 Agent 要么头铁死循环重试烧光配额，要么直接改坏静态流程文档。`SOP.md`（带 Zenodo DOI 认证与 GitHub Marketplace Action 校验器）将其解耦为三份 Git 原生纯文本制品与**有界时间衰减路由（Bounded Time-Decaying Routing）**，仅靠零依赖 Python 标准库 CLI (`sop-md`) 即可在 CI 中强校验。
  4. **`uni-medical/Sage-Med-Harness`（医疗健康 AI 智能体的开放组件库与反馈进化底座）**：医疗场景对专业能力发现与循证反馈要求极高。该项目（配套论文 `arXiv:2612.02356`）通过 `sagemed-cli` 与 `sagemed-harness` 提供 `CC0-1.0` 公共领域授权的医疗能力目录与 `MIT` 协议工作台，支持按临床任务检索组件、组装医疗智能体并通过真实任务反馈持续迭代。
- **选型边界（何时选云托管重型平台 vs 自建该开源方案？）**：
  - **直接选云厂商托管编排服务（Path B：Azure Durable Functions / AWS Step Functions）更省心**：当企业编排的是每秒数万并发的微服务状态机，且完全不涉及交互式 CLI 编程智能体或 Git 代码库协同的时候。
  - **自建该开源方案（Path C）更灵活划算**：当工程与医疗研发团队需要让本机多品牌编程 Agent 共享纠偏记忆、需要跨多台开发机调度 Agent 并保留每个 Git Commit 的会话溯源链、需要用 Git 原生纯文本规范管控跨天 SOP 与人工签批点、或构建医疗辅助研究 Agent 时，Path C 可节省 **`96.98%`** 的成本。

### Q2：如何把这四个组件组合成受监管行业（如医疗科技/金融科技）的五层智能体研发架构？
- **五层企业级集成参考架构**：
  1. **人机协同与移动交互层（L1 Workbench & Mobile Plane）**：工程师在 `gethrbr/harbor` 桌面端或 `onejs/team-machine`（Web / Mac / Linux / iOS 手机端）发起并监控跨机任务；医疗 AI 研究员在 `Sage-Med-Harness` 工作台组装临床能力。
  2. **SOP 契约校验与人工签批门禁层（L2 SOP Contract & Signoff Gate）**：所有跨阶段流程必须编写符合 RFC 2119 规范的 `SOP.md`，在 GitHub Actions 中通过 `sop-md` Validator 校验，并在高危步骤强制卡控 `human_signoff` 及启用时间衰减冷却路由（避免对限流端点盲目重试）。
  3. **跨智能体共享记忆与多机舰队调度层（L3 Shared Memory & Fleet Plane）**：`harbor` 在 Claude Code 与 Codex 之间实时同步仓库护栏与纠偏记忆；`team-machine` 根据各物理节点负载自动在隔离 Worktree 中放置会话。
  4. **领域组件目录与提交溯源审计层（L4 Catalog & Commit Provenance Plane）**：调用 `sagemed-cli` 装配医疗组件；每次代码提交由 `team-machine` 自动绑定会话指纹，支持合规审计员随时运行 `tm git why commit <sha>` 调阅完整决策上下文。
  5. **可观测性与反馈进化层（L5 Telemetry & Evolution Plane）**：汇总任务执行反馈驱动 `Sage-Med-Harness` 组件择优进化，并记录 `SOP.md` 冷却路由拦截的无效重试次数。

### Q3：这套开源组合的核心机制优缺点与避坑指南是什么？
- **核心优势**：
  - **Git 原生可审计性拉满**：无论是 `team-machine` 的 `tm git why commit <sha>` 还是 `SOP.md` 的三分离纯文本契约，都让 AI Agent 的每一次操作在合规审计面前完全透明。
  - **极佳的协议开放度**：`harbor`、`team-machine`、`SOP.md` 均为 `MIT` 协议，而 `Sage-Med-Harness` 的目录与 CLI 甚至采用了最宽松的 `CC0-1.0` 加上 `MIT` 工作台。
- **劣势与架构师避坑指南**：
  - **`team-machine` 的早期快速迭代特性**：正如其 README 坦诚指出的（`"rough around the edges and still changing quickly"`），在企业多机生产部署时，建议固定 `tm` 二进制版本号，并在内网 WireGuard / Tailscale 专网内运行其守护进程通信。
  - **医疗智能体的临床合规红线（`Sage-Med-Harness`）**：`Sage-Med-Harness` 用于医疗 AI 研发、文献辅助与临床工作流原型验证；任何涉及真实患者电子病历（PHI）或临床诊断辅助的产出，必须部署在符合 HIPAA / 本地医疗数据合规的隔离环境中，并强制结合 `SOP.md` 的 `human_signoff` 由执业医师最终签字。

---

## ③ 🧭 直观可视化图解（选型决策树 + 企业五层集成架构 + 提交溯源与 SOP 签批时序图）

### 3.1 共享护栏、多机舰队溯源、SOP 契约与医疗组件底座选型决策树

```mermaid
flowchart TD
    A["企业多智能体协同治理与受监管行业研发诉求"] --> B{"当前最突出的工程与合规痛点？"}
    B -- "Claude Code 与 Codex 记忆割裂，纠正过的规则换个工具又重犯" --> C["选用 gethrbr/harbor (MIT)<br/>单应用统管多编程 Agent + 共享唯一持久记忆与护栏"]
    B -- "多台机器并行跑 Agent，需手机答疑且需追查每个 Commit 的原始会话" --> D["选用 onejs/team-machine (MIT)<br/>Rust 舰队守护进程 + iOS 收件箱 + tm git why commit <sha>"]
    B -- "跨天多步流程缺人工签批停靠点，且外部限流时 Agent 盲目死循环重试" --> E["选用 hooosberg/SOP.md (MIT)<br/>RFC 2119 纯文本契约 + human_signoff + 时间衰减冷却路由"]
    B -- "构建医疗健康 AI Agent 缺乏标准组件目录与任务反馈进化机制" --> F["选用 uni-medical/Sage-Med-Harness (CC0-1.0 / MIT)<br/>sagemed-cli 医疗能力目录 + 反馈进化工作台 (arXiv:2612.02356)"]
    B -- "纯后端无状态高并发微服务编排" --> G["选用云托管状态机 (AWS Step Functions / Azure Durable)"]
```

### 3.2 企业端到端五层集成参考架构图

```mermaid
flowchart TB
    subgraph L1["L1: 研发、运维与医疗科研工作台层 (Workbench & Mobile Plane)"]
        HARBOR["gethrbr/harbor 桌面台 (MIT)<br/>Codex ⇄ Claude Code 统一对话与规则面板"]
        TMAPP["onejs/team-machine 多端 (MIT)<br/>Terminal / Web / Mac / Linux / iOS 提问收件箱"]
        SAGEUI["Sage-Med-Harness 工作台 (MIT)<br/>医疗 Agent 组装与任务反馈评估"]
    end

    subgraph L2["L2: SOP 契约校验与人工签批门禁层 (SOP Contract & Signoff Gate)"]
        SOP["hooosberg/SOP.md 引擎 (MIT)<br/>RFC 2119 契约 + human_signoff 停靠点 + 时间衰减冷却路由"]
        CIGATE["GitHub Actions sop-md Validator & Sanitizer"]
    end

    subgraph L3["L3: 跨智能体共享记忆与多机舰队调度层 (Shared Memory & Fleet Plane)"]
        MEM["Harbor 统一共享记忆库<br/>一次纠偏（如强制 vitest）全 Agent 同步生效"]
        DAEMON["Team Machine Rust 守护进程<br/>跨机器负载均衡放置 + 自动隔离 Worktree"]
    end

    subgraph L4["L4: 垂直组件目录与 Git 提交溯源审计层 (Catalog & Provenance Plane)"]
        GITWHY["tm git why commit <sha><br/>从任意代码提交一键反查原始 Agent 会话上下文"]
        MEDCAT["sagemed-cli 医疗能力目录 (CC0-1.0)"]
    end

    subgraph L5["L5: 可观测性与闭环进化台账层 (Observability & Evolution Plane)"]
        OBS["限流退避节省 Token 统计 + 代码提交会话溯源覆盖率 (100%) + 临床任务反馈分"]
    end

    HARBOR & TMAPP & SAGEUI --> SOP --> CIGATE
    CIGATE --> MEM & DAEMON
    DAEMON --> GITWHY --> OBS
    MEM & MEDCAT --> OBS
```

### 3.3 跨 Agent 接力开发、SOP 人工签批与 `tm git why commit` 合规溯源时序图

```mermaid
sequenceDiagram
    autonumber
    participant Lead as 医疗 AI 架构师 (Mac + iOS 手机端)
    participant Harbor as gethrbr/harbor (共享记忆)
    participant TM as onejs/team-machine (Rust 舰队守护进程)
    participant SOP as hooosberg/SOP.md (契约与冷却路由)
    participant Sage as uni-medical/Sage-Med-Harness

    Lead->>Harbor: 在 Codex 会话中开发医疗文献核验接口，并在 Claude Code 中纠正“测试一律用 vitest”
    Harbor-->>Harbor: 将规则写入共享记忆，后续所有 Codex / Claude 会话自动加载该护栏
    Lead->>TM: 将多步合规验证任务派发至 Linux 服务器舰队，按 SOP.md 契约执行
    TM->>Sage: 调用 sagemed-cli 拉取医疗命名实体与禁忌症核查组件
    SOP-->>TM: 检测到外部文献 API 返回 429，触发有界时间衰减路由（自动冷却切换备用源，不污染静态 SOP）
    SOP->>Lead: 到达发布前 human_signoff 节点，通过 Team Machine iOS App 推送签批请求
    Lead-->>TM: 手机端确认放行，自动合入代码并打上会话标签
    Note over Lead,TM: 两周后合规审计：运行 tm git why commit <sha> 秒级调出完整对话与签批记录
```

---

## ④ 📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `gethrbr/harbor` | `onejs/team-machine` | `hooosberg/SOP.md` | `uni-medical/Sage-Med-Harness` | 商业云端 Agent 平台（Devin Fleet / LangGraph Cloud） | 云厂商托管编排服务（Step Functions / Logic Apps） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **GitHub Stars / 增速** | `★ 86` (`7★/d`, `stars_today: not_measured`) | `★ 86` (`12★/d`, `stars_today: not_measured`) | `★ 84` (`9★/d`, `stars_today: not_measured`) | `★ 82` (`7★/d`, `stars_today: not_measured`) | 商业闭源按席位/节点计费 | 云厂商按状态转换次数计费 |
| **开源协议** | **`MIT`** | **`MIT`** | **`MIT`** | **`CC0-1.0` (CLI/目录) + `MIT` (工作台)** | 专有商业合同 | 专有云服务条款 |
| **核心技术栈** | TypeScript + 跨 Agent 共享记忆 | Rust Daemon + Web/Mac/Linux/iOS | Python 3.9+ 标准库 (0依赖) + RFC 2119 | Node.js 24.9+ (`sagemed-cli`) | 托管云容器与私有面板 | JSON/YAML 云端状态机 |
| **核心解决问题** | 让本机 Codex、Claude Code 等共享同一份记忆与项目护栏 | 跨多台机器运行 Agent 舰队、手机答疑与 `tm git why commit` 提交溯源 | 多步跨天 Agent 流程的纯文本契约、`human_signoff` 与时间衰减限流路由 | 医疗 AI Agent 能力发现、组装与基于任务反馈的闭环进化 | 云端全托管编码与通用图编排 | 传统微服务异步状态流转 |
| **审计溯源与无锁定性** | **极高（本地统一规则与技能）** | **极高（任意 Git Commit 反查原始会话）** | **极高（纯文本 Git 原生 + Zenodo DOI）** | **极高（`CC0-1.0` 无版权保留目录）** | 低（会话与代码历史锁在厂商后台） | 中（绑定云厂商特定 DSL） |
| **运维复杂度** | 极低（桌面应用即装即用） | 低（单行脚本安装 `tm` 守护进程） | 极低（零第三方依赖 Python CLI） | 低（`npm i sagemed-cli`） | 免运维（高昂团队席位费） | 中（需配置云端 IAM 与触发器） |

---

## ⑤ 🧪 应用落地定量收益 / FinOps TCO 对比与 7-Card 报告映射

### 5.1 40 人医疗健康 AI 与多智能体平台工程团队闭式 FinOps TCO 模型（`provenance: synthetic`, `independently_reproduced=false`）
- **团队基线假设**：40 人跨医疗 AI 研发、合规审计与平台工程团队，综合工程人力费率 **`$100.00/h`**。
- **Path A（商业云端 Agent 舰队 SaaS + 跨工具规则不一致返工 + 外部限流死循环重试 Token 损耗方案）**：
  - 商业多机 Agent 舰队订阅费、死循环重试无效 Token 账单及医疗组件外部采购费：**`$5,350.00/月`**
  - 修复 Codex/Claude 规则冲突导致的测试失败（如误装 `jest`）、合规审计时人工翻找代码修改原因及手写医疗评测基线耗时：`42.5h/月 × $100.00/h =` **`$4,250.00/月`**
  - **Path A 月度总成本**：`$5,350.00 + $4,250.00 =` **`$9,600.00/月`**（年化 **`$115,200.00/年`**）
- **Path B（云厂商托管工作流 PaaS + 自建 Git 审计数据库方案）**：
  - 托管工作流引擎与云端日志数据库月度消耗：**`$1,640.00/月`**
  - 状态机 DSL 维护与多机 Git Hook 同步排障工时：`7.6h/月 × $100.00/h =` **`$760.00/月`**
  - **Path B 月度总成本**：`$1,640.00 + $760.00 =` **`$2,400.00/月`**（年化 **`$28,800.00/年`**，较 Path A 净省 **`$7,200.00/月`**，降幅 **`-75.00%`**）
- **Path C（自托管 `harbor` + `team-machine` + `SOP.md` + `Sage-Med-Harness` 开源底座）**：
  - 内网轻量 `team-machine` 协调中继与 CI 校验开销：**`$58.00/月`**
  - `SOP.md` 契约模板维护与医疗组件库月度更新工时：`2.32h/月 × $100.00/h =` **`$232.00/月`**
  - **Path C 月度总成本**：`$58.00 + $232.00 =` **`$290.00/月`**（年化 **`$3,480.00/年`**）
  - **Path C 较 Path A 净省**：`$9,600.00 - $290.00 =` **`$9,310.00/月`**（降幅 **`-96.98%`**，年化净省 **`$111,720.00/年`**）

```chart
{
  "data": {
    "values": [
      { "Architecture": "Path A: Commercial Fleet SaaS + Rule Drift", "CostCategory": "SaaS & Retry Token Spend", "MonthlyUSD": 5350 },
      { "Architecture": "Path A: Commercial Fleet SaaS + Rule Drift", "CostCategory": "Engineering & Audit Labor ($100/h)", "MonthlyUSD": 4250 },
      { "Architecture": "Path B: Managed Workflow PaaS + Custom DB", "CostCategory": "SaaS & Retry Token Spend", "MonthlyUSD": 1640 },
      { "Architecture": "Path B: Managed Workflow PaaS + Custom DB", "CostCategory": "Engineering & Audit Labor ($100/h)", "MonthlyUSD": 760 },
      { "Architecture": "Path C: Harbor + TeamMachine + SOP.md + SageMed", "CostCategory": "SaaS & Retry Token Spend", "MonthlyUSD": 58 },
      { "Architecture": "Path C: Harbor + TeamMachine + SOP.md + SageMed", "CostCategory": "Engineering & Audit Labor ($100/h)", "MonthlyUSD": 232 }
    ]
  },
  "semantic_types": {
    "Architecture": "Category",
    "CostCategory": "Category",
    "MonthlyUSD": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "Path C Cuts 40-Person Regulated AI & Multi-Agent Fleet TCO by 96.98% ($9,600 to $290/mo)",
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
- **Card 1（Overview & Workbench）**：展示 `R1168` 四件套如何实现跨 Agent 共享记忆、多机提交溯源、RFC 2119 SOP 契约与医疗组件进化。
- **Card 2（Single-Case Deep Dive）**：演示在 `gethrbr/harbor` 中由 Codex 添加结账限流、再由 Claude Code 自动遵循共享规则（`Use vitest, never jest`）跑通 20 项测试，并通过 `tm git why commit <sha>` 锁定会话溯源。
- **Card 3（Evaluation Matrix）**：汇总跨 Agent 规则继承率、Git 提交会话溯源覆盖率、`SOP.md` 限流冷却拦截率与医疗组件任务反馈提升度。
- **Card 4（Under the Hood）**：解析 `hooosberg/SOP.md` 的三分离纯文本制品架构与有界时间衰减路由公式。
- **Card 5（Robustness Check）**：测试外部接口连续返回 `429/503` 时 `SOP.md` 状态文件与静态规程文件的零污染隔离性。
- **Card 6（Latency）**：对比合规审计人工翻查 PR/聊天记录定位某次提交意图（`45 min`）vs `tm git why commit <sha>`（`< 0.5 s`）。
- **Card 7（My Take）**：总结 `✅ 强烈推荐场景` 与 `⛔ 不适用场景`，附 `MIT` + `CC0-1.0` 开源许可证核验。

---

## ⑥ 🛠️ 企业引入与架构评审 Checklist（可直接复制用于架构评审会）

- [ ] **跨编程 Agent 核心工程红线统一收口（`harbor`）**：是否已将各仓库的测试框架选型（如强制 `vitest`）、包管理器与安全禁止项统一配置进 `gethrbr/harbor` 共享记忆，避免工程师在切换 Claude Code 与 Codex 时发生规则漂移？
- [ ] **AI 生成代码强制开启 Git 提交会话溯源（`team-machine`）**：在核心业务仓库中是否已运行 `tm setup git`，确保每一个由 Agent 参与生成的 Commit 均可随时通过 `tm git why commit <sha>` 调阅完整对话上下文？
- [ ] **高危运维与发布流程接入 `SOP.md` Validator 与 `human_signoff`**：在跨会话、跨项目的生产发布或财务/合规操作中，是否已在 GitHub Actions 中启用 `sop-md-validator-sanitizer` 强制检查不可逆动作前的 `human_signoff` 门禁？
- [ ] **外部 API 限流状态与静态 SOP 文档物理分离（`SOP.md`）**：是否已利用 `hooosberg/SOP.md` 的有界时间衰减路由机制单独记录外部端点冷却状态（Cooldown），严禁无状态 Agent 直接修改静态流程 Markdown 文件？
- [ ] **医疗 AI 组件的 PHI 脱敏与医师终审门禁（`Sage-Med-Harness`）**：在使用 `uni-medical/Sage-Med-Harness` 构建临床研究或医疗辅助智能体时，是否已确保任务反馈日志经过严格 PHI 脱敏，且任何临床建议输出均绑定执业医师 `human_signoff`？

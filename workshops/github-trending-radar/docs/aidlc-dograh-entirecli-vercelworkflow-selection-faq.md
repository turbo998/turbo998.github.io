# AWS 跨 7 大马具 AI-DLC 交付规则核心（`awslabs/aidlc-workflows`）、Vapi/Retell 开源自托管语音平台替代（`dograh-hq/dograh`）、Git 提交级会话轨迹与 Trails 审查 CLI（`entireio/cli`）及 Vercel 零等待算力持久化工作流 SDK（`vercel/workflow`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 `2026-12-09` Night Round 13 / 累计第 1,121 轮 `R1121`）
> **覆盖项目**：[`awslabs/aidlc-workflows`](https://github.com/awslabs/aidlc-workflows)（总星 **`★ 6,480`**、`1,170 forks`、`MIT-0`、TypeScript：AWS 官方开源的 **AI-DLC [AI-Driven Development Life Cycle]** 自适应工作流引导规则引擎 `v2.11.5`，采用“一个核心、多端马具”设计，原生运行于 **Claude Code、Kiro CLI、Kiro IDE、Codex CLI、Cursor、opencode 与 GitHub Copilot** 7 大工具）· [`dograh-hq/dograh`](https://github.com/dograh-hq/dograh)（总星 **`★ 6,362`**、`1,662 forks`、`BSD-2-Clause`、Python：Vapi 与 Retell 的 100% 开源可自托管生产级语音 AI 平台替代方案，内置可视化语音工作流画布、自动化仿真压测回路与任意自带 LLM/TTS/STT 插件对接）· [`entireio/cli`](https://github.com/entireio/cli)（总星 **`★ 5,398`**、`515 forks`、`MIT`、Go：将 Claude Code、Codex、Cursor、Copilot CLI、OpenCode、Antigravity、Factory AI Droid、Pi 等 8+ 编码智能体的完整会话自动挂载到 Git Commit 上的命令行与血缘引擎，提供带自动评测打分的 **`Trails` 抬头显示器 [HUD]** 与跨会话持久大脑 `entire-brain`）· [`vercel/workflow`](https://github.com/vercel/workflow)（总星 **`★ 2,560`**、`419 forks`、`Apache-2.0`、TypeScript：Vercel 官方开源的 TypeScript/JavaScript 持久化工作流 SDK，支持步骤持久化、失败自动重试、内建可观测性以及**等待外部审批/回调时零计算资源消耗挂起 [Suspend without using compute]**）
> **核心场景**：企业在规模化落地 AI 软件交付生命周期（SDLC）与实时语音客服时，常面临四大痛点：**① 团队内同时使用 Claude Code、Copilot、Cursor、Kiro 等多种工具，各自维护一套工程规范文件极易不一致；② 代码合入 Git 后，产生该 Commit 的智能体对话上下文与推理过程随之湮灭，审查者只能干看几千行裸 Diff；③ 商业语音智能体平台（Vapi / Retell）除底层模型费外还要收取昂贵的按分钟平台抽成，且语音流逻辑无法私有化部署；④ 全栈 TypeScript 智能体在等待异步回调或人工确认时若保持常驻容器/函数运行，会产生高昂的空转计算账单**。本文以 [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md) 为标杆，提供四层企业集成架构、横向选型矩阵与 40 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要用同一套免署名限制（`MIT-0`）的官方自适应软件工程规范，同时约束 Claude Code、GitHub Copilot、Cursor、Codex 与 Kiro 等 7 大编码智能体** ➔ 选 **[`awslabs/aidlc-workflows`](https://github.com/awslabs/aidlc-workflows)（`★ 6,480`，`1,170 forks`，`MIT-0`）**。
   - **通俗原理**：AWS Labs 提炼出的 `AI-DLC v2.11.5` 把需求拆解、架构设计、实现与验证固化成马具中立（Harness-Neutral）的自适应状态机，一行脚本安装即可让团队里所有不同品牌的编码 Agent 遵守同一套工程纪律。
2. **需要把生成每一笔 Git Commit 背后的完整智能体会话历史沉淀为持久记忆（`entire-brain`），并用带自动评分的 `Trails` 抬头显示器替代枯燥的裸 Diff 审查** ➔ 选 **[`entireio/cli`](https://github.com/entireio/cli)（`★ 5,398`，`515 forks`，`MIT`）**。
   - **通俗原理**：`Entire CLI` 直接挂钩你的 Git 工作流——每次 `git commit` 或 `push` 时，它自动把 Claude Code / Codex / Copilot 的会话检查点与代码提交绑定，评审者打开 `Trails` 就能一眼看到“Agent 为什么要这么改、自动评测打了多少分”。
3. **需要自建生产级实时语音客服/外呼智能体（替代昂贵的 Vapi 与 Retell），要求具备可视化语音流画布、内置自动化呼叫测试与 BYOK 任意 STT/LLM/TTS 组合** ➔ 选 **[`dograh-hq/dograh`](https://github.com/dograh-hq/dograh)（`★ 6,362`，`1,662 forks`，`BSD-2-Clause`）**。
   - **通俗原理**：商业语音平台每分钟额外抽成 `$0.05–$0.10+`，话务量一大账单惊人。`Dograh` 100% 开源（`BSD-2-Clause`），让你在自有服务器上拖拽编排复杂语音对话流、跑仿真测试并直连底层语音模型，零中间商差价。
4. **需要在 Next.js / TypeScript 应用中用一行 `withWorkflow({})` 让智能体长耗时函数具备断点续跑、自动重试与“等待期间零算力消耗挂起”能力** ➔ 选 **[`vercel/workflow`](https://github.com/vercel/workflow)（`★ 2,560`，`419 forks`，`Apache-2.0`）**。
   - **通俗原理**：无需额外部署重型外部工作流集群，直接 `npm install workflow` 即可让普通 TS 函数变成持久化状态机，在等待用户回复或外部 Webhook 时完全释放 CPU/内存。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套全宽松开源四件套（Path C）vs 云厂商托管 PaaS（Azure Communication Services + Durable Functions + GitHub Enterprise，Path B）vs 按分钟语音 SaaS（Vapi/Retell）+ 散乱规则 + 空转容器（Path A）怎么选？

- **四层企业跨马具 AI-DLC 规范、Git 会话血缘、零空转 TS 编排与自托管语音参考架构（Path C）**：
  1. **7 大编码智能体统一生命周期引导层 ➔ `awslabs/aidlc-workflows`**：在全员开发环境注入 AWS `AI-DLC v2.11.5` 规则核心，统一需求到验证的交付标准。
  2. **Git Commit 级智能体会话检查点与 Trails 评审层 ➔ `entireio/cli`**：自动捕获 8+ 款编码工具的会话轨迹并关联至 Commit，构建可检索的 `entire-brain` 工程记忆。
  3. **零等待算力 TypeScript 持久化编排层 ➔ `vercel/workflow`**：承载前端与全栈智能体异步任务，在等待外部审批或长耗时工具返回时以 `$0` 计算成本休眠。
  4. **自托管可视化实时语音智能体层 ➔ `dograh-hq/dograh`**：私有化运行客服与外呼语音工作流，直连自建或底层 STT/LLM/TTS 接口。
- **何时优先选云厂商托管 PaaS（Path B）？**
  - 当企业需要全球 PSTN 运营商级电话中继落地网与全托管 C#/.NET Durable Functions 时，优先选 **Azure Communication Services + Azure Durable Functions**（40 人团队月均 TCO 约 `$2,400.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当企业希望**免除 Vapi/Retell 高昂按分钟平台税、在 7 大编码智能体间统一 AI-DLC 工程规范、将智能体对话历史永久绑定至 Git Commit，并消除 TypeScript 异步工作流空转账单**时，Path C 可将 40 人团队月度总成本从传统方案（Path A）的 `$9,600.00/月` 压降至 **`$290.00/月`**（净省 **`$9,310.00/月`**，降幅 **`96.98%`**）。

### Q2：如何在企业研发与语音业务中端到端集成这四个项目？

1. **第一步：在研发团队安装 `aidlc-workflows` 与 `entireio/cli`**：
   - 执行 `aidlc-workflows` 安装脚本覆盖 Claude Code、Copilot、Cursor 与 Kiro；配置 `entireio/cli` Git Hook 自动捕获每次提交背后的智能体会话并生成 `Trails` 评审视图。
2. **第二步：用 `vercel/workflow` 编写业务后端编排，用 `dograh` 承载实时语音交互**：
   - 在 Next.js/Node 服务中集成 `withWorkflow({})` 处理长周期异步业务流；部署 `dograh-hq/dograh` 构建可视化语音客服工作流并通过 Webhook 触发后端持久化任务。

### Q3：企业生产落地这四个项目有哪些安全合规红线与避坑指南？

- **架构师避坑红线**：
  1. **在 `entireio/cli` 捕获编码智能体会话上传前启用敏感凭据脱敏与私有镜像策略**：智能体终端会话中可能包含开发者临时打印的环境变量或内网地址；企业应启用 `Entire` 的安全隐私过滤策略或自建 Git 兼容镜像节点。
  2. **确保 `vercel/workflow` 的每个持久化步骤（Step）满足幂等性（Idempotency）**：因为 `Workflow SDK` 会在网络抖动时自动重试失败步骤，涉及扣款、发信或写库的步骤必须传入唯一幂等键（Idempotency Key）。
  3. **在 `dograh-hq/dograh` 生产部署前跑通内置的自动化语音压测回路**：上线新语音提示词或切换 TTS 音色前，必须使用 `Dograh` 的内置仿真测试器验证打断（Barge-in）延迟与意图流转准确率。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 13 (R1121) aidlc-workflows + dograh + entireio/cli + vercel/workflow Architecture](../../../assets/github-ai-radar-2026-12-09-r13-r1121-aidlc-dograh-entirecli-vercelworkflow.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业跨马具AI-DLC规范、自托管语音Agent、Git会话血缘与持久化TS工作流选型"] --> B{"当前研发效能与语音业务团队最核心的痛点是什么？"}
    B -- "需全球PSTN电话号码租用与全托管C#/.NET云函数" --> C["选用云厂商托管 PaaS<br/>(Azure Communication Services + Durable Functions)"]
    B -- "团队混用Claude/Copilot/Cursor/Kiro等7大工具，急需统一的自适应软件交付规范" --> D["选用 awslabs/aidlc-workflows<br/>(MIT-0 · ★6,480 · AWS官方AI-DLC v2.11.5 一核多马具引导规则)"]
    B -- "Vapi/Retell按分钟平台抽成太贵且数据出域，需自托管可视化语音工作流与仿真压测" --> E["选用 dograh-hq/dograh<br/>(BSD-2-Clause · ★6,362 · 100%开源Vapi/Retell替代 + 任意LLM/TTS/STT)"]
    B -- "代码合入后Agent对话上下文丢失，审几千行裸Diff痛苦，需Commit级检查点与Trails HUD" --> F["选用 entireio/cli<br/>(MIT · ★5,398 · 8+智能体Git会话捕获 + Trails抬头显示器 + entire-brain)"]
    B -- "TypeScript智能体等回调/审批时常驻进程烧钱，需等待期间零算力挂起的持久化SDK" --> G["选用 vercel/workflow<br/>(Apache-2.0 · ★2,560 · Vercel官方Workflow SDK · 零算力挂起与自动重试)"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph AIDLC["1. 跨 7 大马具 AI-DLC 规范层"]
        DLC["awslabs/aidlc-workflows (MIT-0 · ★6.4k)<br/>Claude/Copilot/Cursor/Kiro/Codex 统一交付规则"]
    end

    subgraph GitTrails["2. Git 提交级会话血缘与 Trails 层"]
        DLC --> ENT["entireio/cli (MIT · ★5.3k)<br/>Commit 绑定会话检查点 · Trails HUD 评分 · entire-brain"]
    end

    subgraph DurableTS["3. 零等待算力 TS 持久化工作流层"]
        ENT --> VWF["vercel/workflow (Apache-2.0 · ★2.5k)<br/>withWorkflow({}) · 零计算成本挂起 · 步骤重试"]
    end

    subgraph VoiceAI["4. 自托管可视化语音智能体层"]
        VWF --> DOG["dograh-hq/dograh (BSD-2-Clause · ★6.3k)<br/>可视化语音流画布 · 自动化仿真测试 · BYO STT/LLM/TTS"]
    end
```

### 3.3 端到端 AI-DLC 规范开发、Entire Trails 代码审查、Dograh 语音触达与 Vercel 持久化挂起时序图

```mermaid
sequenceDiagram
    participant Eng as 研发工程师 / 客户
    participant Dlc as awslabs/aidlc-workflows (AI-DLC v2.11.5)
    participant Ent as entireio/cli (Git Trails & Memory)
    participant Dog as dograh-hq/dograh (Self-Hosted Voice AI)
    participant Vwf as vercel/workflow (Durable TS SDK)

    Eng->>Dlc: 1. 在 Claude Code / Copilot 中按 AWS AI-DLC 自适应流程完成语音工单功能开发
    Dlc->>Ent: 2. git push 时 Entire CLI 自动捕获完整 Agent 会话检查点并生成 Trails HUD 评测分
    Eng->>Dog: 3. 客户拨入自托管 Dograh 语音智能体（零平台分钟抽成），触发售后退款申请
    Dog->>Vwf: 4. 调用 Vercel Workflow SDK 持久化函数，在等待主管审批期间零算力成本挂起（Suspend）
    Vwf-->>Dog: 5. 主管批准后毫秒级恢复上下文并由 Dograh 语音回拨客户播报处理结果
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `awslabs/aidlc-workflows` (`★ 6,480`) | `dograh-hq/dograh` (`★ 6,362`) | `entireio/cli` (`★ 5,398`) | `vercel/workflow` (`★ 2,560`) | 云厂商托管 PaaS（ACS + Durable Functions + GHE） | 商业按分钟语音 SaaS + 裸 Diff 审查（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | AWS 官方跨 7 大编码工具的 AI-DLC 自适应工作流规则 | Vapi/Retell 的 100% 开源可自托管语音智能体平台 | 将 8+ 编码 Agent 会话绑定至 Git Commit 的 Trails CLI | Vercel 官方支持零算力挂起的 TypeScript 持久化工作流 SDK | 云端托管电话网、Serverless 状态函数与代码托管 | 按分钟高额抽成的语音 SaaS + 丢失上下文的裸 Diff + 空转进程 |
| **核心量化指标** | **`★ 6,480`；`v2.11.5` 原生兼容 7 大主流 IDE/CLI 马具** | **`★ 6,362`；`1,662 forks` + 可视化画布 + 内置语音压测** | **`★ 5,398`；兼容 8+ 工具 + `Trails` HUD + `entire-brain`** | **`★ 2,560`；一行 `withWorkflow` + 等待期零计算消耗** | 99.9% SLA、全球 PSTN 落地、企业级 IAM | 语音平台抽成占大头、跨工具规则维护混乱、人工审 Diff 慢 |
| **适用场景** | 多编码工具并存团队统一软件工程交付生命周期门禁 | 企业私有化部署高并发语音客服、外呼与交互式语音应答 | 为 AI 编写的每一笔 Git 提交保留可追溯推理过程与评分 | Next.js / TypeScript 智能体长周期异步任务与人工审批挂起 | 重度依赖运营商 PSTN 线路与 .NET 技术栈的企业 | 通话量小但愿付高溢价、尚未建立 AI 代码溯源机制的团队 |
| **开源协议** | `MIT-0`（无署名要求极度宽松） | `BSD-2-Clause` | `MIT` | `Apache-2.0` | 商业云服务（按通话分钟 / 状态转换次数计费） | 闭源商业 SaaS |
| **月度 TCO（40 人团队）** | **四件套合建仅 `$290.00/月`**（`$58.00` 本地/VPC 节点 + `2.32h` 维护） | 同左（`BSD-2-Clause` 彻底省去每分钟平台溢价） | 同左（`MIT` 大幅缩短大体积 PR 审查工时） | 同左（`Apache-2.0` 挂起期间 `$0` 算力消耗） | **`$2,400.00/月`**（`$1,640.00` 云消费 + `7.6h` 运维） | **`$9,600.00/月`**（`$5,350.00` 分钟费/空转 + `42.5h` 审查返工） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：本轮四个全宽松开源项目的元数据全部实测自 GitHub REST API：`awslabs/aidlc-workflows`（`★ 6,480`、`1,170 forks`、`MIT-0`）、`dograh-hq/dograh`（`★ 6,362`、`1,662 forks`、`BSD-2-Clause`）、`entireio/cli`（`★ 5,398`、`515 forks`、`MIT`）、`vercel/workflow`（`★ 2,560`、`419 forks`、`Apache-2.0`）；非今日日榜 HTML 仓库的 `stars_today` 严格标注为 **`not_measured`**。
> - **上游公开报告指标（`anonymized_reported`, `independently_reproduced=false`）**：`awslabs/aidlc-workflows` 的 `v2.11.5` 7 大马具兼容列表、`entireio/cli` 的 8+ 智能体会话捕获与 `Trails` 机制、`vercel/workflow` 的零算力挂起特性均引自各项目官方公开 README。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **40 人企业语音 AI、研发效能治理与全栈 Serverless 团队**（全载工程时薪 `$100.00/h`）月度 TCO 对比由闭合参数方程计算得出，并由 `tests/radar-integration.cjs` 自动校验：

| 方案路径 | 月度商业按分钟语音平台抽成与空转容器算力费 | 月度多工具规则同步、裸 Diff 溯源排障与运维工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：商业语音 SaaS (Vapi/Retell) + 丢失会话裸 Diff + 空转算力** | `$5,350.00` | `42.5h` | `$4,250.00` | **`$9,600.00`** | `$115,200.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管 PaaS (`ACS + Durable Functions + GHE`)** | `$1,640.00` | `7.6h` | `$760.00` | **`$2,400.00`** | `$28,800.00` | `-$7,200.00/月` (`-75.00%`) |
| **Path C：开源四件套 (`aidlc` + `dograh` + `entireio/cli` + `vercel/workflow`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,310.00/月` (`-96.98%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【`aidlc-workflows` 跨 7 大编码工具版本统一锁定】** 在团队推广 `awslabs/aidlc-workflows`（`v2.11.5`）时，是否已将生成的规则文件纳入仓库版本控制，确保 Claude Code、Copilot、Cursor 与 Kiro 执行一致的验证门禁？
- [ ] **【`entireio/cli` 会话检查点敏感信息脱敏】** 启用 `entireio/cli` 将智能体会话绑定至 Git Commit 前，是否已配置环境变量与密钥自动掩码规则？
- [ ] **【`dograh` 语音工作流上线前仿真压测】** 在使用 `dograh-hq/dograh` 替换商业语音平台时，是否已通过其内置测试回路验证了高并发呼叫与打断场景下的端到端延迟？
- [ ] **【`vercel/workflow` 步骤级幂等键校验】** 在 `vercel/workflow` 中编写外部 API 调用步骤时，是否已强制传入幂等键以防自动重试造成重复扣费或重复通知？

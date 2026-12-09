# 跨端本地多智能体工作台（`EKKOLearnAI/ekko-studio`）、高并发持久化任务与 Agent 编排引擎（`hatchet-dev/hatchet`）、`/ccg:go` 三模协同工作流（`fengshao1227/ccg-workflow`）及可评测工作流技能马具（`rpamis/comet`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 `2026-12-09` Night Round 15 / 累计第 1,123 轮 `R1123`）
> **覆盖项目**：[`EKKOLearnAI/ekko-studio`](https://github.com/EKKOLearnAI/ekko-studio)（总星 **`★ 11,901`**、`1,483 forks`、TypeScript：1.19 万星本地优先多智能体工作区，支持在本机同时运行 Ekko Agent、Hermes Agent、Claude Code 与 Codex，为每个 Bot 分配独立工作目录、拉入群聊或在带人工审批门禁的可视化画布中串联步骤，并支持从手机 App [iOS / Android APK] 随时随地查看与审批进度）· [`hatchet-dev/hatchet`](https://github.com/hatchet-dev/hatchet)（总星 **`★ 8,409`**、`554 forks`、`MIT`、Go：面向大规模后台任务、AI 智能体与持久化工作流 `Durable Workflows` 的开源编排引擎，一行 `hatchet server start` 即可在本地或集群拉起服务，提供并发限流、公平调度與故障自动恢复）· [`fengshao1227/ccg-workflow`](https://github.com/fengshao1227/ccg-workflow)（总星 **`★ 6,002`**、`458 forks`、`MIT`、TypeScript：6,000 星多模型协作工作流引擎 `v3.7.0`，通过单一 `/ccg:go` 命令自动分析用户意图、选择执行策略并编排 **Claude + Codex + Gemini** 异构三模型优势互补，支持模块化按需安装 `ccg-` 技能）· [`rpamis/comet`](https://github.com/rpamis/comet)（总星 **`★ 3,338`**、`319 forks`、`MIT`、JavaScript：将业务构想转化为**带评测门禁的工作流 [`Evaluated Workflows`]** 的轻量级智能体技能马具）
> **核心场景**：企业在构建全天候多模型协同研发与后台异步工作流时，常遭遇四大痛点：**① 开发者在工位电脑上用 Hermes / Claude Code 跑长任务，离开工位后无法在手机端查看进度或点击终审批准门禁；② 生产环境成百上千个异步智能体任务并发执行时，传统简单队列缺乏步骤级持久化、租户级公平限流与死信重放；③ 单一大模型各有短板（例如有的擅长架构规划、有的擅长前端 UI、有的擅长后端修 Bug），人工在 Claude、Codex 和 Gemini 之间来回复制代码效率极低；④ 团队编写的自动化工作流技能缺乏内置评测闭环，上线后效果退化却无人察觉**。本文以 [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md) 为标杆，提供四层企业集成架构、横向选型矩阵与 40 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要在本机统一运行 Hermes、Claude Code、Codex 与 Ekko Agent，用可视化画布配置“Claude 写完交 Codex 互审 + 最终人工审批门禁”，并能在手机 App 上随时跟进** ➔ 选 **[`EKKOLearnAI/ekko-studio`](https://github.com/EKKOLearnAI/ekko-studio)（`★ 11,901`，`1,483 forks`）**。
   - **通俗原理**：`Ekko Studio` 提供了桌面端、Web 与手机端（Android / iOS）三端一致的控制面——发送任务前可选定 Agent、独立工作区和权限模式，还能在可视化工作流里把 Claude 和 Codex 串起来，在最终合入前设一道手机可点的审批门禁。
2. **需要为高并发 Python / TypeScript / Go 智能体后台任务提供企业级持久化队列、租户公平调度与步骤级故障重试** ➔ 选 **[`hatchet-dev/hatchet`](https://github.com/hatchet-dev/hatchet)（`★ 8,409`，`554 forks`，`MIT`）**。
   - **通俗原理**：当智能体从“单人玩具”变成“每秒处理几百个并发事件的后台服务”时，普通 Celery/BullMQ 很容易被打穿。`Hatchet` 用 Go 编写的高吞吐核心专治大规模 AI 任务编排，一行 `hatchet server start` 即可自托管运行。
3. **需要用一个 `/ccg:go` 命令自动把复杂工程任务按优势分派给 Claude + Codex + Gemini 三大模型协同完成** ➔ 选 **[`fengshao1227/ccg-workflow`](https://github.com/fengshao1227/ccg-workflow)（`★ 6,002`，`458 forks`，`MIT`）**。
   - **通俗原理**：ไม่ต้อง再纠结“这个需求该问 Claude 还是 Codex”——`CCG v3.7.0` 自动分析意图并匹配最优协作策略，让三大模型各司其职、交叉核验，且支持按需挑选安装独立 `ccg-` 技能。
4. **需要把零散的提示词想法转化为“自带评测验收标准（Evaluated Workflows）”的可复用智能体技能** ➔ 选 **[`rpamis/comet`](https://github.com/rpamis/comet)（`★ 3,338`，`319 forks`，`MIT`）**。
   - **通俗原理**：`Comet` 在技能定义层强制绑定评测断言，确保每一个自动化工作流在交付结果前都经过确定性质量检验。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源四件套（Path C）vs 云厂商托管 PaaS（AWS Step Functions / Azure Logic Apps + 托管 Agent 池，Path B）vs 商业云队列 SaaS + 单模型锁定 + 手工搬运代码（Path A）怎么选？

- **四层企业跨端可视工作台、三模自动协同、技能评测门禁与高并发持久化底座参考架构（Path C）**：
  1. **桌面/Web/手机跨端多智能体工作台层 ➔ `EKKOLearnAI/ekko-studio`**：统一承载 Hermes、Claude Code、Codex 本地会话与可视化审批流，支持移动端远程监控与拍板。
  2. **`/ccg:go` 异构三模型自动分派与互审层 ➔ `fengshao1227/ccg-workflow`**：自动分析任务意图并编排 Claude + Codex + Gemini 协同执行，消除单一模型盲区。
  3. **可评测工作流技能转化与验收层 ➔ `rpamis/comet`**：将高频研发与运营动作沉淀为带自动评测门禁的标准化技能。
  4. **大规模后台任务与持久化编排引擎层 ➔ `hatchet-dev/hatchet`**：在底层接管所有异步长耗时 Agent 任务的重试、限流与持久化状态恢复。
- **何时优先选云厂商托管 PaaS（Path B）？**
  - 当企业全栈业务已构建在无服务器 AWS Step Functions 或 Azure Logic Apps 之上、无需本地多 CLI 工具协同时，优先选 Path B（40 人团队月均 TCO 约 `$2,380.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当企业希望**在本地/私有云用 `MIT` 协议自建高吞吐持久化任务引擎（`Hatchet`）、通过 `/ccg:go` 一键发挥 Claude+Codex+Gemini 三模合力，并通过 `Ekko Studio` 实现桌面与手机无缝协同审批**时，Path C 可将 40 人团队月度总成本从传统方案（Path A）的 `$9,500.00/月` 压降至 **`$290.00/月`**（净省 **`$9,210.00/月`**，降幅 **`96.95%`**）。

### Q2：如何在企业研发平台中端到端集成这四个项目？

1. **第一步：启动 `hatchet` 作为部门级异步 Agent 任务控制面**：
   - 在内网 Docker 节点运行 `hatchet server start`，接入团队 Python/TypeScript 智能体后台作业。
2. **第二步：在开发机配置 `ccg-workflow`（`v3.7.0`）与 `comet` 技能**：
   - 运行 `npx ccg-workflow` 向导按需勾选 `ccg-` 技能并绑定企业内部合规模型网关；用 `comet` 为核心工作流加上自动化评测门禁。
3. **第三步：用 `ekko-studio` 打通桌面可视化编排与手机端移动审批**：
   - 在 `Ekko Studio` 中连接本机 Hermes、Claude Code 与 Codex，配置关键节点在 Final Review 前挂起并推送至工程师手机端确认。

### Q3：企业生产落地这四个项目有哪些安全合规红线与避坑指南？

- **架构师避坑红线**：
  1. **在 `ccg-workflow` 与 `comet` 中严禁使用未备案的第三方中转 API 网关处理企业核心源码**：开源仓库 README 中常包含第三方商业 API 中转赞助商链接；企业生产落地时，**必须将 Claude、Codex、Gemini 的 API Endpoint 显式指向企业官方签约为零数据留存（Zero Data Retention）的直连通道或内网 AI 网关**。
  2. **严格加固 `EKKOLearnAI/ekko-studio` 手机端远程访问通道与许可证审查（`NOASSERTION`）**：通过手机端访问本机 `Ekko Studio` 工作区时，必须通过企业 Tailscale/WireGuard 零信任内网穿透并启用强认证；同时注意其仓库目前为 `NOASSERTION` 许可状态，仅限内部工作台使用。
  3. **在 `hatchet` 中为大模型调用步骤配置并发速率上限（Rate Limiting）**：防止队列积压恢复时瞬间打满上游模型 TPM 配额。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 15 (R1123) ekko-studio + hatchet + ccg-workflow + comet Architecture](../../../assets/github-ai-radar-2026-12-09-r15-r1123-ekkostudio-hatchet-ccgworkflow-comet.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业跨端多Agent工作台、持久化任务引擎、三模协同与可评测技能选型"] --> B{"当前多智能体工程与自动化团队最核心的痛点是什么？"}
    B -- "纯公有云Serverless状态机且不涉及本地编码CLI协同" --> C["选用云厂商托管 PaaS<br/>(AWS Step Functions / Azure Logic Apps)"]
    B -- "需在本机同跑Hermes/Claude/Codex，用可视化工作流设审批门禁并在手机端随时跟进" --> D["选用 EKKOLearnAI/ekko-studio<br/>(★11,901 · 本地多Agent工作区 + 可视化审批画布 + 桌面/Web/手机同步)"]
    B -- "高并发后台Agent任务需持久化队列、失败自动重试與租户级公平并发控制" --> E["选用 hatchet-dev/hatchet<br/>(MIT · ★8,409 · Go高吞吐持久化任务与智能体编排引擎 · hatchet server start)"]
    B -- "单模型有盲区，需/ccg:go一键自动分析意图并编排Claude+Codex+Gemini三模协作" --> F["选用 fengshao1227/ccg-workflow<br/>(MIT · ★6,002 · v3.7.0 异构三模型自动策略路由与模块化ccg-技能)"]
    B -- "自定义工作流缺乏质量验收标准，需将想法转化为自带评测闭环的Evaluated Workflows" --> G["选用 rpamis/comet<br/>(MIT · ★3,338 · 面向可评测工作流的轻量级智能体技能马具)"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph Studio["1. 桌面/Web/手机跨端工作台层"]
        EKK["EKKOLearnAI/ekko-studio (★11.9k · 1.4k forks)<br/>Hermes/Claude/Codex 独立工作区 · 可视化审批门禁"]
    end

    subgraph TriModel["2. /ccg:go 异构三模型协同层"]
        EKK --> CCG["fengshao1227/ccg-workflow (MIT · ★6.0k)<br/>意图分析 · Claude + Codex + Gemini 分工互审"]
    end

    subgraph EvalSkill["3. 可评测工作流技能马具层"]
        CCG --> COM["rpamis/comet (MIT · ★3.3k)<br/>Evaluated Workflows · 技能质量门禁"]
    end

    subgraph Durable["4. 高并发持久化任务编排层"]
        COM --> HAT["hatchet-dev/hatchet (MIT · ★8.4k)<br/>持久化工作流队列 · 并发限流 · 故障恢复"]
    end
```

### 3.3 端到端跨端派单、`/ccg:go` 三模协同、Comet 评测验收与 Hatchet 持久化执行时序图

```mermaid
sequenceDiagram
    participant Eng as 架构师 / 工程师 (Desktop & Phone)
    participant Ekk as EKKOLearnAI/ekko-studio (Visual Workspace)
    participant Ccg as fengshao1227/ccg-workflow (/ccg:go Tri-Model)
    participant Com as rpamis/comet (Evaluated Skill Harness)
    participant Hat as hatchet-dev/hatchet (Durable Engine)

    Eng->>Ekk: 1. 在 Ekko Studio 选定独立工作区与权限模式，发起跨模块研发工作流
    Ekk->>Ccg: 2. 触发 /ccg:go 自动分析意图，指派 Claude 设计架构、Gemini 写前端、Codex 写后端测试
    Ccg->>Com: 3. 通过 Comet 可评测技能马具运行自动化质量校验门禁
    Com->>Hat: 4. 将长耗时集成测试与构建任务提交至 Hatchet 持久化队列并发执行
    Hat-->>Ekk: 5. 全部步骤通过后在 Final Review 审批门禁挂起，推送至工程师手机端一键批准
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `EKKOLearnAI/ekko-studio` (`★ 11,901`) | `hatchet-dev/hatchet` (`★ 8,409`) | `fengshao1227/ccg-workflow` (`★ 6,002`) | `rpamis/comet` (`★ 3,338`) | 云厂商托管 PaaS（Step Functions / Logic Apps） | 商业队列 SaaS + 单模型锁定 + 手工传话（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 支持 Hermes/Claude/Codex 与手机同步的本地多 Agent 工作台 | 高并发后台任务、AI 智能体与持久化工作流编排引擎 | `/ccg:go` 自动编排 Claude+Codex+Gemini 的协作引擎 | 将想法转化为可评测工作流（Evaluated Workflows）的技能马具 | 云端全托管无服务器状态机与连接器平台 | 按步骤计费的商业云队列 + 单一模型盲区 + 人工复制代码互审 |
| **核心量化指标** | **`★ 11,901`；`1,483 forks` + 可视化审批画布 + 手机端同步** | **`★ 8,409`；Go 核心 + Python/TS/Go SDK + 一键 Docker 自建** | **`★ 6,002`；`v3.7.0` 模块化 `ccg-` 技能 + 三模型自动路由** | **`★ 3,338`；内置工作流评测闭环，消除无验收盲跑** | 99.9% SLA、免自建队列数据库、云原生 IAM | 高频状态转换账单贵、人工在三模型间搬运上下文极耗工时 |
| **适用场景** | 多智能体分工作区并行开发、群聊协同与移动端离席审批 | 生产级高并发异步 Agent 任务调度、限流、重试与恢复 | 复杂全栈需求自动拆解给 Claude、Codex、Gemini 优势互补 | 团队沉淀高可靠、带自动验收评分的标准智能体工作流技能 | 纯云端事件驱动微服务与轻量级 API 串联 | 仅用单一模型硬扛所有任务、缺乏持久化重试机制的传统团队 |
| **开源协议** | `NOASSERTION`（免费本地桌面/Web/手机端） | `MIT` | `MIT` | `MIT` | 商业云服务（按每百万次状态转换计费） | 闭源商业 SaaS |
| **月度 TCO（40 人团队）** | **四件套合建仅 `$290.00/月`**（`$58.00` 本地/VPC 节点 + `2.32h` 维护） | 同左（`MIT` 自托管免除昂贵按步计费云队列账单） | 同左（`MIT` 自动三模互审大幅减少 Bug 返工） | 同左（`MIT` 零成本固化团队可评测技能） | **`$2,380.00/月`**（`$1,620.00` 云消费 + `7.6h` 运维） | **`$9,500.00/月`**（`$5,300.00` 队列/模型费 + `42.0h` 人工搬运排障） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：本轮四个开源项目的元数据全部实测自 GitHub REST API：`EKKOLearnAI/ekko-studio`（`★ 11,901`、`1,483 forks`）、`hatchet-dev/hatchet`（`★ 8,409`、`554 forks`、`MIT`）、`fengshao1227/ccg-workflow`（`★ 6,002`、`458 forks`、`MIT`）、`rpamis/comet`（`★ 3,338`、`319 forks`、`MIT`）；非今日日榜 HTML 仓库的 `stars_today` 严格标注为 **`not_measured`**。
> - **上游公开报告指标（`anonymized_reported`, `independently_reproduced=false`）**：`EKKOLearnAI/ekko-studio` 的桌面/Web/手机三端同步与 Hermes/Claude/Codex 编排能力、`fengshao1227/ccg-workflow` 的 `v3.7.0` 模块化 `ccg-` 技能体系均引自各项目官方公开 README。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **40 人企业多智能体平台与工作流自动化团队**（全载工程时薪 `$100.00/h`）月度 TCO 对比由闭合参数方程计算得出，并由 `tests/radar-integration.cjs` 自动校验：

| 方案路径 | 月度商业云队列 SaaS 与单模型溢价费用 | 月度跨模型手工搬运上下文、后台任务失败恢复与运维工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：商业云队列 SaaS + 单模型盲区返工 + 人工跨模型复制** | `$5,300.00` | `42.0h` | `$4,200.00` | **`$9,500.00`** | `$114,000.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管 PaaS (`Step Functions + Logic Apps`)** | `$1,620.00` | `7.6h` | `$760.00` | **`$2,380.00`** | `$28,560.00` | `-$7,120.00/月` (`-74.95%`) |
| **Path C：开源四件套 (`ekko-studio` + `hatchet` + `ccg-workflow` + `comet`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,210.00/月` (`-96.95%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【`ccg-workflow` 与 `comet` 强制绑定企业合规 AI 网关】** 在部署 `fengshao1227/ccg-workflow` 与 `rpamis/comet` 时，是否已忽略 README 中的第三方赞助中转站链接，强制将 Claude、Codex、Gemini 端点指向企业官方零数据留存网关？
- [ ] **【`ekko-studio` 移动端访问零信任加固与工作区权限模式】** 开启 `EKKOLearnAI/ekko-studio` 手机端远程跟进时，是否已通过企业 VPN/Tailscale 加密传输，并为每个会话显式配置最小权限模式（Permission Mode）？
- [ ] **【`hatchet` 队列并发上限与死信告警配置】** 在自托管 `hatchet-dev/hatchet` 处理异步 Agent 作业时，是否已按模型供应商配额设置 Worker 并发上限与失败告警？
- [ ] **【`MIT` 核心组件与 `NOASSERTION` 桌面端许可证分级备案】** 是否已将 `hatchet`、`ccg-workflow`、`comet`（均为 `MIT`）与 `ekko-studio`（内部工作台使用）登记入企业开源治理清册？

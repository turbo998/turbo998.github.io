# 双工具零凭据暴露代码化集成层（`UsefulSoftwareCo/executor`）、自愈型智能体可观测与自动派单修复平台（`latitude-dev/latitude-llm`）、Docker 官方声明式 YAML 与 OCI 镜像智能体运行时（`docker/docker-agent`）及 JetBrains 官方 Kotlin/JVM 企业级多平台智能体框架（`JetBrains/koog`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 `2026-12-07` Night Round 17 / 累计第 1,081 轮 `R1081`）
> **覆盖项目**：[`UsefulSoftwareCo/executor`](https://github.com/UsefulSoftwareCo/executor)（总星 **`★ 4,809`**、`451 forks`、`MIT`、TypeScript：将任意 OpenAPI、远程 MCP、GraphQL 与自定义 TS 应用收口为**单一 MCP 端点且智能体永远接触不到底层 API Key / OAuth 凭据**的代码化集成层，仅向模型暴露 **`skills` 与 `execute` 两个工具**，支持基于风险的按需审批与版本回滚）· [`latitude-dev/latitude-llm`](https://github.com/latitude-dev/latitude-llm)（总星 **`★ 4,767`**、`407 forks`、`MIT`、TypeScript：开源**自愈型 AI 智能体可观测平台**，打通 **Observe [OpenTelemetry 采集] ➔ Understand [自动将失败轨迹聚类为带趋势的 `Signals`] ➔ Fix [`Agent Dispatch` 自动携上下文与错误样本唤醒 Claude Code / Cursor 提交修复 PR] ➔ Verify [在回归数据集 `regression datasets` 上重放真实失败轨迹]** 完整闭环）· [`docker/docker-agent`](https://github.com/docker/docker-agent)（总星 **`★ 4,738`**、`597 forks`、`Apache-2.0`、Go：Docker Engineering 官方出品并预装于 **Docker Desktop `4.63+`** 的声明式 `agent.yaml` 多智能体编排与运行时，内置 `docker:*` 容器化 MCP 工具集、BM25+向量混合检索重排 RAG、本地 `Docker Model Runner` 支持，并可将智能体**像容器镜像一样推送/拉取至任意 OCI Registry**）· [`JetBrains/koog`](https://github.com/JetBrains/koog)（总星 **`★ 4,684`**、`524 forks`、`Apache-2.0`、Kotlin 2.2+：JetBrains 官方孵化的 **Kotlin Multiplatform [JVM / JS / WasmJS / Android / iOS] 与 Java** 企业级智能体框架 [`ai.koog:koog-agents`]，原生集成 **Spring Boot 与 Ktor**，支持断点状态持久化恢复、智能历史压缩、**会话中途无缝切换底层 LLM 并自动适配历史格式**，同时兼容 **MCP 与 ACP [Agent Client Protocol]**）
> **核心场景**：企业在推进传统 Java/Kotlin 核心业务系统智能化、跨数十个 SaaS/OpenAPI 的工具编排、标准化容器交付与线上故障自愈时，常面临四大工程瓶颈：**① 挂载几十个 OpenAPI/MCP Server 会让工具 Schema 瞬间塞满上下文，且把明文 OAuth Token 暴露给智能体极易泄密；② 线上智能体每天产生海量 OpenTelemetry Trace，靠人工翻日志找失败规律再手动改 Prompt/代码效率极低；③ 团队写好的智能体配置散落在各自脚本里，无法像 Docker 镜像一样通过企业私有Harbor/ACR 仓库做版本化分发；④ 企业存量后端 80% 是 Spring Boot / JVM 架构，强行引入纯 Python 智能体框架导致双栈运维割裂**。本文以 [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md) 为标杆，给出四层企业集成架构、横向选型矩阵与 40 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要让智能体一次调用跨数十个 OpenAPI / MCP / GraphQL 服务，同时只占 2 个工具槽位（`skills` + `execute`）且绝对不向大模型暴露任何 API Key 或 OAuth 凭据** ➔ 选 **[`UsefulSoftwareCo/executor`](https://github.com/UsefulSoftwareCo/executor)（`★ 4,809`，`451 forks`，`MIT`）**。
   - **通俗原理**：“完全可由代码驱动的开源版 Zapier/Retool”。你在 `Executor` 里绑定一次账号，智能体只用 `skills` 搜索所需能力、用 `execute` 编写一段简短 TypeScript 脚本跨多个 App 串联执行；凭据由 `Executor` 在沙箱 App 内部自动注入，遇到高危参数自动弹出浏览器/MCP 审批。
2. **需要让线上智能体实现“自动捕获失败 Trace ➔ 聚类为故障信号（Signals）➔ 自动派单给 Claude Code / Cursor 写修复 PR ➔ 重放真实失败轨迹回归验证”的自愈闭环** ➔ 选 **[`latitude-dev/latitude-llm`](https://github.com/latitude-dev/latitude-llm)（`★ 4,767`，`407 forks`，`MIT`）**。
   - **通俗原理**：不止于看监控大盘。`Latitude` 把报错或异常行为自动归并为 `Signals`，通过 **Agent Dispatch** 把完整上下文、真实失败样本和深链直接派发给你的编码智能体生成最小修复 PR，并自动在 `regression datasets` 上重放核验。
3. **需要用声明式 `agent.yaml` 定义多智能体与混合 RAG，并像推拉容器镜像一样通过企业 OCI Registry（Harbor / ACR / Docker Hub）跨环境分发运行** ➔ 选 **[`docker/docker-agent`](https://github.com/docker/docker-agent)（`★ 4,738`，`597 forks`，`Apache-2.0`）**。
   - **通俗原理**：Docker 官方 CLI 插件（Docker Desktop `4.63+` 开箱自带 `docker agent`）。支持直接引用 `docker:duckduckgo` 等容器化 MCP，内置 BM25 + Embedding + Rerank 混合 RAG，支持打包推送至任意 OCI 镜像仓库。
4. **需要在企业现有 Spring Boot / Ktor / JVM 后端及 Android / iOS / Wasm 跨端应用中，用原生类型安全的 Kotlin/Java 构建支持断点恢复、历史压缩与中途无损换模的智能体** ➔ 选 **[`JetBrains/koog`](https://github.com/JetBrains/koog)（`★ 4,684`，`524 forks`，`Apache-2.0`）**。
   - **通俗原理**：JetBrains 官方打造的 JVM 与 Kotlin Multiplatform 智能体底座。不仅提供图工作流（Graph workflows）、MCP + ACP 双协议支持和 OpenTelemetry 导出，还能在长会话中途从 OpenAI 切到 Anthropic/DeepSeek 而自动重写适配历史消息格式。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源四件套（Path C）vs 云厂商托管 PaaS（云端集成连接器 + 云端托管 APM，Path B）vs 商业 iPaaS 自动化平台 + 商业 APM SaaS + 人工排障（Path A）怎么选？

- **四层开源 JVM/Docker 原生智能体、双工具零凭据暴露集成层与自愈型可观测架构（Path C）**：
  1. **JVM 微服务与 OCI 容器化智能体承载层 ➔ `JetBrains/koog` + `docker/docker-agent`**：核心 Spring Boot/Ktor 业务内嵌 `koog`（支持断点恢复与中途换模）；标准化运维与通用子智能体通过 `docker-agent` 以 `agent.yaml` 打包进企业 OCI 仓库。
  2. **双工具（`skills` + `execute`）零凭据暴露代码化集成层 ➔ `UsefulSoftwareCo/executor`**：将企业所有内部 OpenAPI、GraphQL 与第三方 MCP 统一收口至单个 `Executor` 端点，智能体写短代码编排且零密钥泄露。
  3. **Observe-Understand-Fix-Verify 自愈型可观测层 ➔ `latitude-dev/latitude-llm`**：通过 OpenTelemetry 接收 `koog` 与 `docker-agent` 的运行轨迹，聚类故障 `Signals` 并通过 `Agent Dispatch` 驱动编码智能体自动提 PR 修复。
- **何时优先选云厂商托管 PaaS（Path B）？**
  - 当企业已有现成的 Azure Logic Apps / Power Automate 连接器且仅需基础云端监控大盘时，可选用云厂商托管方案（40 人团队月均 TCO 约 `$2,400.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当企业希望**在 Spring Boot/JVM 中原生开发智能体、用 OCI 镜像仓库标准化分发 `agent.yaml`、用 `Executor` 消灭多工具 Schema 膨胀与凭据暴露、并用 `Latitude` 实现故障自动派单自愈**时，Path C 可将 40 人团队月度总成本从商业方案（Path A）的 `$9,500.00/月` 降至 **`$290.00/月`**（净省 **`$9,210.00/月`**，降幅 **`96.95%`**）。

### Q2：如何在企业研发与生产环境中快速落地这四个项目？

1. **第一步：在 Spring Boot / JVM 服务中引入 `ai.koog:koog-agents` 并开启 OpenTelemetry 导出**：
   - 使用 `JetBrains/koog` 构建类型安全的图工作流智能体，启用内置智能历史压缩与 Checkpoint 状态持久化，并将 OTel Exporters 指向自托管的 `latitude-dev/latitude-llm`。
2. **第二步：部署 `UsefulSoftwareCo/executor` 收口全企业 OpenAPI / MCP 工具与 OAuth 凭据**：
   - 将各业务系统的 API Key 与 OAuth 账号一次性录入 `Executor`，让 `koog` 和 `docker-agent` 仅挂载 `Executor` 的单端点（`skills` + `execute`），对删除/转账等操作配置 `risky` 动态审批。
3. **第三步：配置 `latitude-llm` 的 `Agent Dispatch` 与 `docker/docker-agent` OCI 流水线**：
   - 当 `Latitude` 检测到线上智能体新增故障 `Signal` 时，自动通过 Webhook / MCP 触发 `Claude Code` 或 `Cursor` 拉取样本 Trace 生成修复 PR，并在真实失败回归集上验证通过后由 `docker agent` 重新推送到企业 OCI 镜像仓库。

### Q3：企业生产落地这四个项目有哪些红线与避坑指南？

- **架构师避坑红线**：
  1. **严禁把第三方 SaaS 的 API Key 直接塞进智能体 Prompt 或环境变量，一律下沉至 `UsefulSoftwareCo/executor` App 内部注入**：`Executor` 的核心安全设计是“Agent 永远看不见凭据（without ever seeing a credential）”；同时必须为写操作配置分级审批（`always` 或 `only when the input looks risky`）。
  2. **在 `latitude-dev/latitude-llm` 自动派单修复（Agent Dispatch）合入主干前，强制执行 `regression datasets` 历史失败轨迹重放**：任何由编码智能体自动生成的 Prompt 或工具修复 PR，必须在 `Latitude` 中针对触发该 `Signal` 的真实历史失败 Trace 完成 `Verify` 重放且零回归后方可合并。
  3. **使用 `JetBrains/koog` 跨目标平台编译时严格对齐 JDK 与 Kotlin 编译器版本**：根据 `koog` 官方规范，JVM 目标需 **JDK 17+ 与 Kotlin `2.3.10+`**，而 `JS`、`WasmJS` 与 `iOS` 目标需显式配置 **Kotlin `2.4+`**，切勿在多模块 Gradle 工程中混用过旧的 Kotlin 版本。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 17 (R1081) Executor + Latitude + Docker Agent + JetBrains Koog Architecture](../../../assets/github-ai-radar-2026-12-07-r17-r1081-executor-latitude-dockeragent-koog.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业双工具零泄密集成、自愈型Agent可观测、OCI镜像Agent与Kotlin/JVM框架选型"] --> B{"当前团队最核心的技术栈与业务痛点是什么？"}
    B -- "纯低代码图形化拼接，无代码化工具编排或自动修复PR诉求" --> C["选用云厂商托管 PaaS<br/>(云端集成连接器 + 云端托管 APM)"]
    B -- "把OpenAPI/MCP/GraphQL收口为skills+execute双工具且绝不向LLM暴露凭据" --> D["选用 UsefulSoftwareCo/executor<br/>(MIT · ★4,809 · 代码化Zapier/Retool + 零凭据暴露 + 风险审批)"]
    B -- "自动把失败Trace聚类为Signals并派单给Claude Code/Cursor写PR回归自愈" --> E["选用 latitude-dev/latitude-llm<br/>(MIT · ★4,767 · Observe->Signals->Agent Dispatch->Regression Verify)"]
    B -- "用声明式agent.yaml编排多Agent与混合RAG并推送至OCI镜像仓库分发" --> F["选用 docker/docker-agent<br/>(Apache-2.0 · ★4,738 · Docker Desktop 4.63+内置 + OCI Registry分发)"]
    B -- "在Spring Boot/Ktor/JVM及Android/iOS/Wasm中用原生Kotlin构建企业Agent" --> G["选用 JetBrains/koog<br/>(Apache-2.0 · ★4,684 · JetBrains官方 · 断点恢复 + 历史压缩 + 中途换模)"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph Runtime["1. JVM 与 OCI 容器化智能体层"]
        KOOG["JetBrains/koog (Apache-2.0 · ★4.6k)<br/>Kotlin/JVM/Spring Boot · 断点恢复 · 中途无损换模"]
        DOCK["docker/docker-agent (Apache-2.0 · ★4.7k)<br/>声明式 agent.yaml · 混合 RAG · OCI 镜像分发"]
    end

    subgraph Integration["2. 双工具零凭据暴露集成层"]
        KOOG --> EXEC["UsefulSoftwareCo/executor (MIT · ★4.8k)<br/>仅暴露 skills + execute · 内部注入凭据 · 风险审批"]
        DOCK --> EXEC
    end

    subgraph SelfHealing["3. 自愈型可观测与自动修复层"]
        KOOG --> LAT["latitude-dev/latitude-llm (MIT · ★4.7k)<br/>OTel 采集 ➔ Signals 聚类 ➔ Agent Dispatch 提 PR ➔ 轨迹重放"]
        DOCK --> LAT
    end
```

### 3.3 端到端双工具安全调用、OTel 故障信号聚类、Agent Dispatch 自动提 PR 与真实轨迹重放时序图

```mermaid
sequenceDiagram
    participant App as 企业业务系统 (JetBrains/koog 或 docker-agent)
    participant Exec as UsefulSoftwareCo/executor (skills + execute MCP)
    participant Lat as latitude-dev/latitude-llm (Self-Healing Observability)
    participant Coder as 编码智能体 (Claude Code / Cursor via Agent Dispatch)

    App->>Exec: 1. 通过 skills 检索并由 execute 运行短 TS 脚本跨多个 OpenAPI/MCP 办事（LLM 不接触凭据）
    App->>Lat: 2. 经 OpenTelemetry 实时上报多轮会话、工具调用与异常堆栈
    Lat->>Lat: 3. 自动将线上失败轨迹聚类为高优故障 Signal 并提取代表性失败样本
    Lat->>Coder: 4. Agent Dispatch 携带完整上下文、样本 Trace 与深链唤醒 Claude Code 生成最小修复 PR
    Coder->>Lat: 5. 在 regression datasets 上重放真实失败轨迹验证通过，更新 OCI 镜像或 Maven 服务
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `UsefulSoftwareCo/executor` (`★ 4,809`) | `latitude-dev/latitude-llm` (`★ 4,767`) | `docker/docker-agent` (`★ 4,738`) | `JetBrains/koog` (`★ 4,684`) | 云厂商托管 PaaS（云连接器 + 云端 APM） | 商业 iPaaS + 商业 APM SaaS + 人工排障（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 仅暴露 `skills`+`execute` 双工具且零凭据泄露的代码化集成中枢 | 具备 `Signals` 聚类与 `Agent Dispatch` 自动修 Bug 的自愈可观测平台 | Docker 官方声明式 `agent.yaml`、混合 RAG 与 OCI 镜像分发运行时 | JetBrains 官方 Kotlin/Java 跨端企业级智能体框架（Spring Boot/Ktor） | 云端图形化连接器与基础遥测大盘 | 按任务计费商业 iPaaS + 按量商业 APM + 人工翻日志排障 |
| **核心量化指标** | **`★ 4,809`；仅 `2` 个工具槽位贯通全量 OpenAPI/MCP/GraphQL** | **`★ 4,767`；`Observe ➔ Understand ➔ Fix ➔ Verify` 四步闭环** | **`★ 4,738`（`597 forks`）；Docker `4.63+` 内置 + OCI Registry** | **`★ 4,684`（`524 forks`）；5 大编译目标 + MCP/ACP 双协议** | 99.9% SLA、免自建连接器网关 | 百个工具撑爆上下文、监控只报警不修代码、按席位/任务收费高 |
| **适用场景** | 跨多 SaaS/内部 API 复杂编排、严防 OAuth/API Key 暴露给大模型 | 生产环境智能体故障自动聚类、自动派单给 Claude Code/Cursor 修复 | 用容器标准流程打包、版本化管理并在混合云运行 YAML 多智能体 | 在 Spring Boot/JVM 后端及 Android/iOS 客户端原生构建高可靠 Agent | 简单单步云端 Webhook 触发场景 | 依赖人工值班排查每次 Prompt/工具退化的传统运维团队 |
| **开源协议** | `MIT` | `MIT` | `Apache-2.0` | `Apache-2.0` | 商业云服务 | 闭源商业 SaaS |
| **月度 TCO（40 人团队）** | **四件套合建仅 `$290.00/月`**（`$58.00` 自托管容器 + `2.32h` 维护） | 同左（自动派单修复大幅砍掉人工排障工时） | 同左（复用现有 Docker Desktop 与私有 OCI 仓库） | 同左（原生 JVM 运行免除异构语言桥接开销） | **`$2,400.00/月`**（`$1,630.00` 云消费 + `7.7h` 运维） | **`$9,500.00/月`**（`$5,300.00` iPaaS/APM + `42.0h` 排障） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：本轮四个仓库的 Star、Fork、语言与许可证元数据均通过 GitHub REST API 实时核验（`UsefulSoftwareCo/executor` `★ 4,809`、`latitude-dev/latitude-llm` `★ 4,767`、`docker/docker-agent` `★ 4,738`、`JetBrains/koog` `★ 4,684`）；`stars_today` 严格标注为 **`not_measured`**。
> - **上游公开报告指标（`anonymized_reported`, `independently_reproduced=false`）**：`UsefulSoftwareCo/executor` 的 `skills` + `execute` 双工具架构与零凭据暴露机制、`latitude-dev/latitude-llm` 的 `Observe -> Understand -> Fix (Agent Dispatch) -> Verify` 自愈流程、`docker/docker-agent` 的 Docker Desktop `4.63+` 预装与 OCI 镜像分发、以及 `JetBrains/koog` 的 Kotlin Multiplatform 与 MCP/ACP 支持均引自各项目官方 README 原文。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **40 人企业 JVM/Docker 工程、SaaS 集成与智能体可观测团队**（全载工程时薪 `$100.00/h`）月度 TCO 对比由闭合参数方程计算得出，并由 `tests/radar-integration.cjs` 自动校验：

| 方案路径 | 月度商业 iPaaS 自动化与商业 APM 可观测订阅费 | 月度手工翻查失败 Trace、多工具 Schema 膨胀排障与跨栈重写工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：商业 iPaaS 平台 + 商业 APM SaaS + 人工翻日志排障** | `$5,300.00` | `42.0h` | `$4,200.00` | **`$9,500.00`** | `$114,000.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管 PaaS (`云连接器 + 云端托管 Application Insights`)** | `$1,630.00` | `7.7h` | `$770.00` | **`$2,400.00`** | `$28,800.00` | `-$7,100.00/月` (`-74.74%`) |
| **Path C：开源四件套 (`executor` + `latitude-llm` + `docker-agent` + `koog`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,210.00/月` (`-96.95%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【`executor` 凭据零暴露与高危动作审批门禁】** 在接入企业内部 OpenAPI、GraphQL 与第三方 SaaS 时，是否已通过 `UsefulSoftwareCo/executor` 收口为 `skills` + `execute` 双工具，确保智能体不接触明文密钥且对高危写操作启用审批？
- [ ] **【`latitude-llm` 故障 `Signals` 自动派单与回归集重放】** 是否已将生产智能体的 OTel Trace 接入 `latitude-dev/latitude-llm`，并在 `Agent Dispatch` 生成修复 PR 后强制跑通 `regression datasets` 历史失败轨迹重放？
- [ ] **【`docker-agent` 声明式 `agent.yaml` 与企业私有 OCI 仓库晋级】** 是否已使用 `docker/docker-agent` 将通用多智能体与混合 RAG 配置纳入 Git 版本控制，并通过企业私有 OCI Registry 执行测试到生产的镜像晋级？
- [ ] **【`JetBrains/koog` Checkpoint 持久化与 JDK 17+ / Kotlin 版本基线】** 在 Spring Boot / Ktor 服务中集成 `JetBrains/koog` 时，是否已启用智能历史压缩与 Checkpoint 状态恢复，并核验了 JDK `17+` 与 Kotlin `2.3.10+`（跨端 `2.4+`）基线？

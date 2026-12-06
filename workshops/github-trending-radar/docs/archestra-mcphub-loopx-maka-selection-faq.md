# 致命三要素防护企业 AI 网关（`archestra-ai/archestra`）、语义路由与代码模式 MCP 控制面（`samanhappy/mcphub`）、7×24 长周期可验证智能体控制面（`loopx-project/loopx`）及 Apache 孵化全留痕 Rust 智能体工作区（`apache/maka`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 2026-12-06 Night Round 4 / 累计第 1,024 轮 `R1024`）
> **覆盖项目**：[`archestra-ai/archestra`](https://github.com/archestra-ai/archestra)（总星 **`★ 4,475`**、`1,233 forks`、`AGPL-3.0 / Enterprise`、TypeScript：原生内置 SSO/RBAC、沙箱代码执行、**Lethal-Trifecta［致命三要素］安全护栏**、OpenTelemetry 全链路追踪与 Prometheus 指标的企业级 AI 平台与 LLM/MCP 网关，支持单令牌纳管 Claude Code/Codex/Cursor 并跨 Anthropic/OpenAI/Azure/Bedrock/DeepSeek 实施预算硬限额，同时提供 Slack/MS Teams/Email 业务助手入口）· [`samanhappy/mcphub`](https://github.com/samanhappy/mcphub)（总星 **`★ 2,823`**、`406 forks`、`Apache-2.0`、TypeScript：开源自托管 MCP 网关与控制面 `@samanhappy/mcphub`，首创基于向量语义检索的 **Smart Routing** 与在沙箱内编写短 JS 脚本批量搜调工具、仅返回精简结果的 **Code Mode**，彻底消除多轮工具往返与上下文膨胀，支持按用户隔离凭据与可见性）· [`loopx-project/loopx`](https://github.com/loopx-project/loopx)（总星 **`★ 6,815`**、`650 forks`、`Apache-2.0`、Python/TypeScript：跨 Codex、Claude Code 与 DeepSeek Harness 的 **LoopX 2.0** 7×24 常驻智能体控制面，通过本地优先 SQLite 状态机持久化长周期目标、进度决策与可核验交付证据，实现跨会话无缝续跑）· [`apache/maka`](https://github.com/apache/maka)（总星 **`★ 6,027`**、`589 forks`、`Apache-2.0`、Rust：Apache 软件基金会孵化项目 **Apache Maka (Incubating `v0.2.2`)**，由后台常驻 **Rust Runtime Host** 统一接管模型调用、沙箱、权限、原生桌面操控 `Computer Use` 与 SQLite 状态库，为每一次运行、人工审批与工具回执生成不可篡改的合规审计记录）
> **核心场景**：企业在将 AI 智能体推向全员办公与 7×24 无人值守生产环境时，面临四大合规与治理痛点：**① 缺乏统一的 LLM 与 MCP 入口网关，且智能体同时具备“读取内部机密数据 + 处理外部不可信输入 + 调用外发工具”时极易触发提示词注入数据外泄（Lethal Trifecta）；② 企业接入数十个 MCP Server 后，全量工具定义与多轮 JSON 往返耗尽 Token 预算；③ 7×24 长周期任务跨会话后目标漂移、缺乏可验证里程碑；④ 金融/政务等强监管行业要求每一次工具调用与人工审批都具备完整本地落盘收据（Tool Receipt）**。本文给出四层治理集成架构、横向选型矩阵与 40 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要一个既能给业务人员提供 Slack/Teams/邮件内部助手，又能给研发团队提供单 Token 统一 LLM/MCP 代理、成本限额与“致命三要素（Lethal-Trifecta）”安全护栏的企业级平台** ➔ 选 **[`archestra-ai/archestra`](https://github.com/archestra-ai/archestra)（`★ 4,475`，`1,233 forks`，`AGPL-3.0 / Enterprise`）**。
   - **通俗原理**：把企业所有员工和编码 Agent 指向同一个 URL，即可统一走 SSO/RBAC 鉴权、跨云模型路由（Azure/Bedrock/Anthropic/OpenAI/DeepSeek）、OpenTelemetry 追踪与预算封顶，并自动阻断“私密数据 + 外部不可信内容 + 外发通道”同时激活的数据外泄链路。
2. **需要将企业内部分散的几十个本地/远程 MCP Server 收口到统一网关，并用“向量语义检索 + Code Mode 沙箱合并调用”大幅削减多轮工具调用 Token** ➔ 选 **[`samanhappy/mcphub`](https://github.com/samanhappy/mcphub)（`★ 2,823`，`406 forks`，`Apache-2.0`）**。
   - **通俗原理**：传统 MCP 会把上百个工具的 Schema 一股脑塞给大模型，调 5 次工具就要来回传 5 轮大 JSON。`MCPHub` 的 **Smart Routing** 先用向量检索按需找工具，再开启 **Code Mode** 让模型写几行 JavaScript 在沙箱里一次性串联调用多个 MCP 工具，只把最终浓缩结果返回给主模型。
3. **需要让跨 Codex、Claude Code、DeepSeek Harness 的常驻智能体围绕一个长期目标 7×24 小时跨会话推进，且每一步都有可验证结果** ➔ 选 **[`loopx-project/loopx`](https://github.com/loopx-project/loopx)（`★ 6,815`，`650 forks`，`Apache-2.0`）**。
   - **通俗原理**：`LoopX 2.0` 是完全独立于具体底层马具的 7×24 常驻控制面。它把总目标、阶段进展、历史决策和验证产物持久化到本地 SQLite 状态库，哪怕终端重启或切换底层 Agent 运行时，也能严格沿着目标闭环往下跑。
4. **需要 Apache 基金会标准的纯 Rust 高性能后台宿主（Runtime Host），将每一次模型调用、权限审批与工具执行回执（Tool Receipt）完整留痕归档** ➔ 选 **[`apache/maka`](https://github.com/apache/maka)（`★ 6,027`，`589 forks`，`Apache-2.0`）**。
   - **通俗原理**：**Apache Maka (Incubating)** 采用前后端分离架构：前端是极速终端与桌面工作台，后端 `~/.maka/application/host` 是纯 Rust 编写的权限与状态宿主，天然支持原生 Computer Use 与 SQLite 全量审批回执留痕。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源企业网关、MCP 控制面与全留痕工作区四件套（Path C）vs 云厂商托管网关（Azure API Management AI Gateway + Azure AI Foundry + Entra ID，Path B）vs 商业闭源 AI 网关与可观测 SaaS（Path A）怎么选？

- **四层开源受控 AI 网关与 7×24 可审计运行架构（Path C）**：
  1. **统一入口、预算控制与致命三要素防护层 ➔ `archestra-ai/archestra`**：承载全员 Slack/Teams 助手与开发者 `Claude/Codex/Cursor` 单令牌代理，实施 SSO/RBAC、Lethal-Trifecta 护栏与 OpenTelemetry/Prometheus 监控。
  2. **MCP 语义发现与 Code Mode 降本控制面 ➔ `samanhappy/mcphub`**：统一纳管企业内部所有 MCP Server，按用户角色隔离凭据，并通过 Smart Routing + Code Mode 将多步工具调用折叠为单次沙箱 JS 执行。
  3. **7×24 跨马具长周期目标控制面 ➔ `loopx-project/loopx`**：管理跨昼夜长任务的 SQLite 状态快照、决策链与阶段性验证门禁。
  4. **Apache 标准 Rust 运行时宿主与合规回执层 ➔ `apache/maka`**：在终端与桌面侧通过 Rust Runtime Host 强制执行每次工具调用的权限校验与不可篡改 Tool Receipt 落盘。
- **何时选云厂商托管网关（Path B）？**
  - 若企业已全面采用 Azure API Management（APIM）治理传统微服务 API，希望在同一控制面直接配置 Azure OpenAI 令牌限流（Token Rate Limiting）、语义缓存与 Entra ID 鉴权，首选 **Azure APIM AI Gateway + Azure AI Foundry**（40 人团队月均 TCO 约 `$2,400.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当企业需要**深度治理数十个自建 MCP Server（利用 `MCPHub` Code Mode 省去多轮工具往返 Token）、防御 Lethal-Trifecta 数据外泄、并保留 100% 本地 SQLite 工具执行回执与 7×24 跨马具续跑能力**时，Path C 可将 40 人团队月度总成本从商业网关与可观测 SaaS（Path A）的 `$9,500.00/月` 降至 **`$290.00/月`**（净省 **`$9,210.00/月`**，降幅 **`96.95%`**）。

### Q2：如何将这四个项目嵌入企业现有的安全治理与长周期任务架构？

1. **第一步：部署 `Archestra` 与 `MCPHub` 构建企业统一 LLM + MCP 双重网关**：
   - 将开发者 IDE（Claude Code / Cursor / Codex）与 Slack/Teams 机器人统一指向 `Archestra` 代理端点，启用SSO 与部门级月度成本硬上限；后端将企业内部数据库、工单与文档 MCP Server 注册进 `MCPHub`，开启向量 Smart Routing 与 Code Mode。
2. **第二步：用 `LoopX 2.0` 编排跨会话 7×24 自动化目标**：
   - 针对夜间回归测试、大规模代码迁移或持续情报采集任务，通过 `LoopX 2.0` 定义长周期 Goal 与 Verifiable Checkpoints，由 SQLite 状态库保障中断后自动恢复。
3. **第三步：在工程师终端标准化部署 `Apache Maka (Incubating)`**：
   - 研发与运维人员通过 `just run` 启动 `Apache Maka` 工作区，连接本地 Rust Runtime Host（`~/.maka/application/host`），确保涉及生产变更的每一次工具执行与人工审批均生成带时间戳的 SQLite 审计回执。

### Q3：企业生产落地这四个项目有哪些红线与避坑指南？

- **架构师避坑红线**：
  1. **严格区分 `AGPL-3.0` 与 `Apache-2.0` 的商用边界**：`samanhappy/mcphub`、`loopx-project/loopx` 与 `apache/maka` 均为标准 **`Apache-2.0`** 宽松协议，可自由修改与商业集成；而 `archestra-ai/archestra` 开源版采用 **`AGPL-3.0`**（提供商业 Enterprise 授权），企业内部自托管使用不受影响，但切勿直接修改其源码并作为对外商业 SaaS 服务出售而不开源修改部分。
  2. **`MCPHub` Code Mode 必须限制沙箱执行超时与内存配额**：开启 `MCPHub` 的 Code Mode 后，大模型会生成短 JavaScript 代码在沙箱内循环调用多个 MCP 工具；生产环境必须配置严格的 JS 沙箱超时（如 `<= 10s`）与单次最大工具调用次数上限，防止模型写出死循环脚本打爆下游 API。
  3. **定期归档与异地备份 `Apache Maka` 与 `LoopX` 的本地 SQLite 状态库**：由于 `Apache Maka`（`~/.maka/application/host`）与 `LoopX` 均采用 Local-First SQLite 存储关键审批回执与长周期进度，企业应通过 LiteFS / Litestream 将 SQLite 变更实时复制到受控对象存储，满足合规留存要求。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 4 (R1024) Archestra + MCPHub + LoopX + Apache Maka Architecture](../../../assets/github-ai-radar-2026-12-06-r4-r1024-archestra-mcphub-loopx-maka.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业 AI 安全网关、MCP 语义路由控制面、7x24 常驻编排与合规工作区选型"] --> B{"当前企业 AI 平台治理的首要任务是什么？"}
    B -- "已在用 Azure APIM 治理微服务，只需云端托管 OpenAI 限流与缓存" --> C["选用云厂商托管网关<br/>(Azure API Management AI Gateway + Azure AI Foundry)"]
    B -- "需要 SSO/RBAC、成本上限、OTel 追踪与 Lethal-Trifecta 防泄密护栏" --> D["选用 archestra-ai/archestra<br/>(AGPL-3.0/Ent · ★4,475 · 统一 LLM/MCP 代理 + Slack/Teams 助手)"]
    B -- "几十个 MCP Server 撑爆上下文，需向量按需发现与 Code Mode 合并调用" --> E["选用 samanhappy/mcphub<br/>(Apache-2.0 · ★2,823 · Smart Routing 向量发现 + JS 沙箱 Code Mode)"]
    B -- "跨会话 7x24 长周期任务易丢失目标，需 SQLite 状态与结果核验控制面" --> F["选用 loopx-project/loopx<br/>(Apache-2.0 · ★6,815 · LoopX 2.0 跨马具 7x24 可验证目标控制面)"]
    B -- "强监管环境要求纯 Rust 宿主统一接管权限并留存每次工具审批回执" --> G["选用 apache/maka<br/>(Apache-2.0 · ★6,027 · Apache Maka 孵化项目 · Rust Runtime Host 全留痕)"]
```

### 3.2 企业端到端安全网关、Code Mode MCP 路由与全留痕执行参考架构图

```mermaid
flowchart LR
    subgraph Gateway["1. 企业统一 AI 与安全护栏网关层"]
        AR["archestra-ai/archestra (★4.4k)<br/>SSO/RBAC · Lethal-Trifecta 护栏 · OTel/Prometheus · 成本上限"]
    end

    subgraph MCPPlane["2. MCP 语义路由与 Code Mode 层"]
        AR --> MH["samanhappy/mcphub (Apache-2.0 · ★2.8k)<br/>Smart Routing 向量检索 · Code Mode JS 沙箱合并调用"]
    end

    subgraph Control247["3. 7x24 长周期可验证控制面层"]
        MH --> LX["loopx-project/loopx (Apache-2.0 · ★6.8k)<br/>LoopX 2.0 · 跨 Codex/Claude/DSH 目标与证据持久化"]
    end

    subgraph Host["4. Apache 全留痕 Rust 运行时宿主层"]
        LX --> MK["apache/maka (Apache-2.0 · ★6.0k)<br/>Rust Runtime Host · 权限沙箱 · SQLite 工具回执 (Tool Receipts)"]
    end
```

### 3.3 致命三要素拦截、MCPHub Code Mode 合并调用与 Maka 审计留痕时序图

```mermaid
sequenceDiagram
    participant User as 企业员工 / 7x24 常驻任务
    participant Maka as apache/maka (Rust Runtime Host)
    participant LoopX as loopx-project/loopx (LoopX 2.0)
    participant Arch as archestra-ai/archestra (Secure Gateway)
    participant Hub as samanhappy/mcphub (Smart Routing + Code Mode)

    User->>LoopX: 1. 下达跨会话长周期业务目标 (持久化至本地 SQLite)
    LoopX->>Maka: 2. 唤醒本地智能体工作区，由 Rust Runtime Host 校验执行权限
    Maka->>Arch: 3. 携带统一企业 Token 请求大模型与工具调用
    Arch->>Arch: 4. 校验 SSO/RBAC、部门成本配额与 Lethal-Trifecta 防外泄护栏
    Arch->>Hub: 5. 触发 Smart Routing 向量检索相关 MCP 工具并开启 Code Mode
    Hub-->>Arch: 6. 在 JS 沙箱内一次性串联调用多路 MCP，仅返回精简聚合结果
    Arch-->>Maka: 7. 输出 OTel 追踪日志并返回响应；Maka 落盘不可篡改 Tool Receipt
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `archestra-ai/archestra` (`★ 4,475`) | `samanhappy/mcphub` (`★ 2,823`) | `loopx-project/loopx` (`★ 6,815`) | `apache/maka` (`★ 6,027`) | 云厂商托管网关（Azure APIM AI Gateway + Foundry） | 商业闭源网关 + 全量 MCP 直连（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 内置 Lethal-Trifecta 护栏与 OTel 的企业 AI 平台与网关 | 支持向量发现与 Code Mode 的自托管 MCP 网关控制面 | 跨马具 7×24 常驻智能体目标与可验证结果控制面 | Apache 孵化纯 Rust 宿主全留痕终端/桌面智能体工作区 | 云原生 API 与大模型令牌限流、缓存及身份治理网关 | 按请求量计费商业网关 + 客户端直接挂载几十个 MCP |
| **核心技术亮点** | **SSO/RBAC + 致命三要素防泄密护栏 + 单令牌跨 IDE 代理** | **Smart Routing 向量搜工具 + Code Mode 沙箱 JS 降 Token** | **本地优先 SQLite 状态机，跨 Codex/Claude/DSH 续跑** | **后台 Rust Runtime Host 强制记录每次审批与工具回执** | 免运维 SLA、与 Azure API 生态及 Entra ID 原生融合 | 全量 MCP Schema 撑爆上下文，多轮往返延迟高、无工具回执 |
| **适用场景** | 企业统一收敛员工聊天助手与开发者 IDE 模型/MCP 流量 | 聚合数十个内部 MCP Server、按角色控权并削减工具 Token | 7×24 无人值守研发巡检、长周期复杂项目分阶段可验证推进 | 金融/政企强合规审计场景下的本地终端与 Computer Use 工作区 | 全面基于 Azure 云构建微服务的企业级 AI 网关 | 早期小规模 PoC 原型验证 |
| **开源协议** | `AGPL-3.0`（含商业 Enterprise 版） | `Apache-2.0` | `Apache-2.0` | `Apache-2.0`（ASF 孵化） | 商业云服务 | 闭源商业 SaaS |
| **月度 TCO（40 人团队）** | **四件套合建仅 `$290.00/月`**（`$58.00` 容器/存储 + `2.32h` 维护） | 同左（Code Mode 显著降低多步工具调用 Token 消耗） | 同左（本地 SQLite 零数据库许可费） | 同左（纯 Rust 编译宿主极低内存占用） | **`$2,400.00/月`**（`$1,620.00` 云网关/日志 + `7.8h` 运维） | **`$9,500.00/月`**（`$5,250.00` 商业订阅/Token 膨胀 + `42.5h` 审计排障） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：`archestra-ai/archestra`（`★ 4,475`、`1,233 forks`）、`samanhappy/mcphub`（`★ 2,823`、`406 forks`、`Apache-2.0`）、`loopx-project/loopx`（`★ 6,815`、`650 forks`、`Apache-2.0`）与 `apache/maka`（`★ 6,027`、`589 forks`、`Apache-2.0`）元数据与 README 架构特性均通过 GitHub REST API 实测核验；由于四者来自 GitHub Search API 生态池，其 `stars_today` 严格标注为 **`not_measured`**。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **40 人企业 AI 平台治理、MCP 运维与合规审计团队**（全载工程时薪 `$100.00/h`）月度 TCO 由闭合方程计算并由 `tests/radar-integration.cjs` 自动核验：

| 方案路径 | 月度网关订阅、日志存储与全量 MCP Token 损耗 | 月度凭据轮换、长任务中断重跑与合规取证工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：商业 AI 网关 SaaS + 客户端全量直连 MCP + 人工合规审计** | `$5,250.00` | `42.5h` | `$4,250.00` | **`$9,500.00`** | `$114,000.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管网关 (`Azure APIM AI Gateway + Foundry`)** | `$1,620.00` | `7.8h` | `$780.00` | **`$2,400.00`** | `$28,800.00` | `-$7,100.00/月` (`-74.74%`) |
| **Path C：开源治理四件套 (`archestra` + `mcphub` + `loopx` + `apache/maka`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,210.00/月` (`-96.95%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【Lethal-Trifecta 护栏策略启用】** 在 `archestra-ai/archestra` 网关中，是否已开启 Lethal-Trifecta 检测规则，阻止同一个智能体会话在读取外部不可信网页/邮件后立即调用具有外发权限（如发邮件/Webhook/公网请求）的 MCP 工具？
- [ ] **【`MCPHub` Smart Routing 与 Code Mode 沙箱配额】** 在 `samanhappy/mcphub` 中连接超过 15 个 MCP Server 时，是否已开启向量 Smart Routing 与 Code Mode，并为 JS 沙箱设置了单次执行超时与调用次数上限？
- [ ] **【`LoopX` 阶段性可验证门禁（Verifiable Checkpoints）】** 在 `loopx-project/loopx` 中配置 7×24 常驻任务时，是否为每个阶段绑定了确定性脚本校验而非仅靠大模型自评？
- [ ] **【`Apache Maka` 审计回执异地同步】** 是否将 `apache/maka` 后台 Rust Runtime Host（`~/.maka/application/host`）生成的 SQLite 审批与工具回执库纳入企业每日增量备份？
- [ ] **【`AGPL-3.0` 与 `Apache-2.0` 边界隔离】** 若企业需对网关层进行闭源商业分发，是否采用 `Apache-2.0` 协议的 `samanhappy/mcphub` + `loopx` + `apache/maka`，并将 `archestra` 作为独立内部基础设施服务部署？

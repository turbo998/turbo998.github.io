# 带本地脱敏网关的 50 智能体渗透测试平台（`ASCIT31/Dark-Moon`）、NVIDIA 智能体评测与强化学习环境库（`NVIDIA-NeMo/Gym`）、批流一体加 GraphRAG 数据集成平台（`datavane/tis`）及跨客户端企业 MCP 与 AI 治理中枢（`obot-platform/obot`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 `2026-12-09` Night Round 11 / 累计第 1,119 轮 `R1119`）
> **覆盖项目**：[`ASCIT31/Dark-Moon`](https://github.com/ASCIT31/Dark-Moon)（总星 **`★ 1,477`**、`285 forks`、`AGPL-3.0`、Python：由 **50 个专业渗透子智能体** 协同的开源自主安全评估平台，内置本地 **Privacy Gateway 隐私脱敏网关** [将真实内网 IP、域名与凭据在本地替换为占位符 Token 后再交由模型推理]，每条漏洞均附带精确复现命令、原始终端输出与可核查的攻击路径假设图 `Possible Attack Path`）· [`NVIDIA-NeMo/Gym`](https://github.com/NVIDIA-NeMo/Gym)（总星 **`★ 1,403`**、`518 forks`、`Apache-2.0`、Python：NVIDIA 官方开源的智能体评测、提示词优化与强化学习后训练环境库，支持在评测、SFT 离线采样与 RL 在线训练之间**共享同一套智能体、工具与验证器 `Verifiers`**，已支撑 NVIDIA Nemotron、西门子 EDA `Fuse AI Agent` 与 Salesforce CRM 推理模型 `Koa` 生产落地）· [`datavane/tis`](https://github.com/datavane/tis)（总星 **`★ 1,455`**、`308 forks`、`Apache-2.0`、Java：在生产级 **DataX / Flink-CDC 批流一体引擎** 之上融合 **Pipeline AI Agent（一句话创建数据同步管道）** 与 **Ontology 知识图谱 + Neo4j 四路并行 GraphRAG ChatBI（`v5.1.0`）** 的新一代 AI 原生数据集成平台）· [`obot-platform/obot`](https://github.com/obot-platform/obot)（总星 **`★ 1,263`**、`265 forks`、`MIT`、Go：由端侧审计探针 **`Obot Sentry`** 与中心控制面 **`Obot Server`** 构成的企业级 AI 与 MCP 治理平台，无需强制全员统一客户端即可集中管控 MCP/LLM 网关代理、托管 MCP 与 Claude Environments 隔离会话、基于 Git 的 MCP/Skills 注册表以及跨终端关联审计日志）
> **核心场景**：企业在迈向深水区 AI 工程化时，常面临四大核心挑战：**① 用云端大模型做内网自动化渗透测试时，不敢把真实内网拓扑 IP 与敏感凭据发给外部 API；② 团队给智能体改一句提示词或换一个工具后不知道整体准确率是升是降，且评测环境与后训练（SFT/RL）验证器完全割裂；③ 数据工程师每天耗费大量精力手工配置 Flink-CDC/DataX 同步任务，业务人员查数仍需排队等写 SQL；④ 员工在各自电脑上私自安装五花八门的桌面智能体与第三方 MCP 插件（Shadow AI），安全团队既看不见调用日志也管不住凭据分发**。本文以 [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md) 为标杆，提供四层企业集成架构、横向选型矩阵与 45 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要在不改变研发人员现有桌面 AI 工具习惯的前提下，集中纳管全公司的 MCP 网关、基于 Git 的技能目录、密钥权限与端到端关联审计日志** ➔ 选 **[`obot-platform/obot`](https://github.com/obot-platform/obot)（`★ 1,263`，`265 forks`，`MIT`）**。
   - **通俗原理**：强迫所有员工只用同一种 IDE 或聊天框是不现实的。`Obot` 通过端侧 `Obot Sentry` + 服务端 `Obot Server` 双端协同，把所有桌面 Agent 访问的 MCP Server 和大模型统一收口到受控网关，并提供基于 Git 审批的 MCP/Skills 内部应用商店。
2. **需要用一句话自然语言自动编排 DataX / Flink-CDC 批流一体数据管道，并基于 Neo4j 业务本体图谱实现零歧义的 GraphRAG ChatBI** ➔ 选 **[`datavane/tis`](https://github.com/datavane/tis)（`★ 1,455`，`308 forks`，`Apache-2.0`）**。
   - **通俗原理**：`TIS v5.1.0` 一手抓数据搬运（Pipeline AI Agent 自动选插件、生参数、配 Flink-CDC 实时同步），一手抓数据消费（用 Ontology 本体层定义业务词典与聚合口径，配合 Neo4j 四路并行 GraphRAG 让业务员直接用大白话查数）。
3. **需要用同一套可复现的任务环境与确定性验证器（Verifiers），同时驱动智能体的日常基准评测、提示词/工具调优以及离线 SFT / 在线 RL 后训练** ➔ 选 **[`NVIDIA-NeMo/Gym`](https://github.com/NVIDIA-NeMo/Gym)（`★ 1,403`，`518 forks`，`Apache-2.0`）**。
   - **通俗原理**：过去做评测是一套脚本，做强化学习（RL）又是另一套代码。`NeMo Gym` 把任务数据集、工具和评分验证器打包成标准 Environment（兼容 Harbor、Verifiers、OpenEnv），西门子 EDA 和 Salesforce 正是用它把行业专属智能体的准确率推上新台阶。
4. **需要针对企业自有基础设施开展 50 智能体协同渗透测试，且强制要求“本地隐私网关先将真实 IP/主机名/密码脱敏为占位符后再送大模型推理”** ➔ 选 **[`ASCIT31/Dark-Moon`](https://github.com/ASCIT31/Dark-Moon)（`★ 1,477`，`285 forks`，`AGPL-3.0`）**。
   - **通俗原理**：`DarkMoon` 的最大亮点是内置了 **Local Privacy Gateway**——模型在云端只看到 `<HOST_1>`、`<CRED_A>` 这样的占位符，在本地执行命令时才由网关自动还原，既借用了前沿大模型的推理能力，又保住了内网敏感资产不外泄。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源四件套（Path C）vs 云厂商托管 PaaS（Azure Data Factory + Microsoft Purview + Azure AI Foundry Evals，Path B）vs 外部渗透外包 + 商业 ETL/BI 席位 + 散乱评测脚本（Path A）怎么选？

- **四层企业全域 MCP 治理、AI 原生批流数仓、智能体 RL 评测工坊与脱敏红队参考架构（Path C）**：
  1. **企业全域 MCP/Skills 目录与端云审计层 ➔ `obot-platform/obot`**：通过 `Obot Server` + `Obot Sentry` 统一收敛全员智能体的模型路由、MCP 权限与关联审计日志。
  2. **AI 原生批流数据集成与本体 ChatBI 层 ➔ `datavane/tis`**：利用 Pipeline AI Agent 自动化构建 Flink-CDC/DataX 管道，并通过 Neo4j GraphRAG 支撑业务自助问答。
  3. **智能体持续评测与 SFT/RL 后训练闭环层 ➔ `NVIDIA-NeMo/Gym`**：基于统一验证器对内部 Agent 的每次提示词更新进行定量打分，并收集高分轨迹（Rollouts）用于领域模型微调。
  4. **隐私网关保护下的 50 智能体渗透验真层 ➔ `ASCIT31/Dark-Moon`**：在上线前通过 GitHub/GitLab/Jenkins 触发带隐私脱敏网关的自主渗透评估，输出带原始命令回执的攻击路径图。
- **何时优先选云厂商托管 PaaS（Path B）？**
  - 当企业全栈数据湖已托管在 Azure Fabric / Data Factory，且仅需标准化的云端模型安全评测时，优先选 **Azure Data Factory + Microsoft Purview + Azure AI Foundry**（45 人团队月均 TCO 约 `$2,450.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当企业需要**治理多客户端 Shadow MCP、基于开源 Flink-CDC/DataX 构建图谱增强 ChatBI、复用 NVIDIA 生产级 RL/Eval 环境库训练专属模型，并在本地脱敏前提下开展自动化渗透测试**时，Path C 可将 45 人团队月度总成本从传统方案（Path A）的 `$9,700.00/月` 压降至 **`$300.00/月`**（净省 **`$9,400.00/月`**，降幅 **`96.91%`**）。

### Q2：如何在企业平台中端到端集成这四个项目？

1. **第一步：部署 `obot-platform/obot` 建立企业级 MCP 与技能准入大门**：
   - 将企业内部验证通过的 MCP Server（含 `TIS` 数据查询 MCP）注册进 `Obot` 的 Git 目录，在员工终端部署 `Obot Sentry` 实现零死角审计。
2. **第二步：用 `datavane/tis` 打通实时数据底座，用 `NVIDIA-NeMo/Gym` 持续迭代智能体准确率**：
   - 数据团队通过 `TIS` 一句话生成 Flink-CDC 实时入湖管道与 Ontology 词典；AI 团队将业务问答与工具调用封装为 `NeMo Gym` 环境，量化评测每一次 Prompt/工具迭代。
3. **第三步：在 CI/CD 部署流水线挂载 `Dark-Moon` 隐私渗透门禁**：
   - 开启 `DarkMoon` 的本地 Privacy Gateway，对测试环境 Web/API 服务执行自动化渗透，将验证通过的攻击路径推送至 Grafana/Splunk 安全看板。

### Q3：企业生产落地这四个项目有哪些安全合规红线与避坑指南？

- **架构师避坑红线**：
  1. **注意 `ASCIT31/Dark-Moon` 的许可证变更（`edfe9cb` 之后由 `GPL-3.0` 变更为 `AGPL-3.0`）与“智能体自报验证”边界**：正如 `DarkMoon` 官方 README 明确说明：① 自 `2026-10-27`（commit `edfe9cb`）起社区版协议已切换为 `AGPL-3.0`；② 社区版的漏洞利用成功判定属于智能体断言（`exploitation is agent-asserted`，而 Pro 版的独立验证闭环暂未开源）——因此安全工程师在签发修复工单前，应核对随附的原始命令输出与 `Possible Attack Path` 图谱。
  2. **在 `datavane/tis` 的 ChatBI 中严格固化 Ontology 聚合口径**：自然语言查数最怕“不同部门对毛利率/活跃用户的定义不同”；上线 ChatBI 前必须由数据管家在 `TIS` Ontology 层锁死标准 Glossary 词典与聚合函数。
  3. **通过 `obot-platform/obot` 隔离托管高危 MCP Server**：对需要访问内网数据库或云凭据的 MCP Server，应使用 `Obot Server` 的托管隔离执行环境（Isolated Execution）而非在员工本机明文配置密钥。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 11 (R1119) Dark-Moon + NeMo Gym + datavane/tis + obot Architecture](../../../assets/github-ai-radar-2026-12-09-r11-r1119-darkmoon-nemogym-tis-obot.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业脱敏渗透Agent、智能体评测/RL、AI批流数仓与全域MCP治理选型"] --> B{"当前安全、数据与AI平台团队最核心的工程痛点是什么？"}
    B -- "全栈已深度绑定公有云托管ETL与云端合规中心" --> C["选用云厂商托管 PaaS<br/>(Azure Data Factory + Purview + Foundry Evals)"]
    B -- "需50专职Agent开展自动化渗透测试，且必须先在本地将真实IP/凭据脱敏再调LLM" --> D["选用 ASCIT31/Dark-Moon<br/>(AGPL-3.0 · ★1,477 · 50专职Agent + 本地Privacy Gateway + 攻击路径图)"]
    B -- "改提示词/工具不知好坏，需一套验证器同时跑智能体基准评测、SFT采样与在线RL" --> E["选用 NVIDIA-NeMo/Gym<br/>(Apache-2.0 · ★1,403 · NVIDIA官方评测与RL环境库 · 支撑Nemotron/Siemens/Koa)"]
    B -- "手工配DataX/Flink-CDC繁琐，且业务需基于Ontology+Neo4j GraphRAG的自然语言ChatBI" --> F["选用 datavane/tis<br/>(Apache-2.0 · ★1,455 · TIS v5.1.0 一句话建批流管道 + 四路GraphRAG ChatBI)"]
    B -- "员工私装各类桌面Agent与MCP插件，需跨客户端统一网关、Git目录与端侧Sentry审计" --> G["选用 obot-platform/obot<br/>(MIT · ★1,263 · Obot Server + Obot Sentry 企业级MCP/AI治理中枢)"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph Gov["1. 跨客户端 MCP 与 AI 治理层"]
        OBT["obot-platform/obot (MIT · ★1.2k)<br/>Obot Server 网关 · Obot Sentry 端侧审计 · Git 目录"]
    end

    subgraph Data["2. AI 原生批流集成与 ChatBI 层"]
        OBT --> TIS["datavane/tis (Apache-2.0 · ★1.4k)<br/>DataX/Flink-CDC 管道 Agent · Ontology + Neo4j ChatBI"]
    end

    subgraph EvalRL["3. 智能体评测与 SFT/RL 优化层"]
        TIS --> GYM["NVIDIA-NeMo/Gym (Apache-2.0 · ★1.4k)<br/>共享 Verifiers · 基准打分与在线 RL Rollouts"]
    end

    subgraph Pentest["4. 本地脱敏 50-Agent 渗透验真层"]
        GYM --> DKM["ASCIT31/Dark-Moon (AGPL-3.0 · ★1.4k)<br/>Privacy Gateway IP/凭据脱敏 · 攻击路径图"]
    end
```

### 3.3 端到端一句话建数仓、NeMo Gym 评测调优、Obot 治理发布与 DarkMoon 脱敏渗透时序图

```mermaid
sequenceDiagram
    participant Team as 数据 / AI / 安全架构师
    participant Tis as datavane/tis (Pipeline & ChatBI)
    participant Gym as NVIDIA-NeMo/Gym (Eval & RL Gym)
    participant Obt as obot-platform/obot (MCP Governance)
    participant Dkm as ASCIT31/Dark-Moon (Privacy Pentest)

    Team->>Tis: 1. 用自然语言创建 Flink-CDC 实时同步管道，并在 Ontology/Neo4j 中固化业务指标口径
    Team->>Gym: 2. 在 NeMo Gym 环境中对业务智能体执行批量评测与 RL 轨迹优化，验证得分显著提升
    Gym->>Obt: 3. 将验收通过的智能体与 MCP 服务上架至 Obot Git 目录，由 Obot Sentry 实施端到端权限审计
    Team->>Dkm: 4. 触发 DarkMoon 50 智能体渗透测试；本地 Privacy Gateway 自动将真实 IP 与密码替换为占位符
    Dkm-->>Team: 5. 输出带精确复现命令与 Possible Attack Path 图谱的安全评估报告
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `ASCIT31/Dark-Moon` (`★ 1,477`) | `NVIDIA-NeMo/Gym` (`★ 1,403`) | `datavane/tis` (`★ 1,455`) | `obot-platform/obot` (`★ 1,263`) | 云厂商托管 PaaS（Azure Data Factory + Purview + Foundry） | 外部渗透外包 + 商业 ETL/BI + 散乱脚本（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 带本地隐私脱敏网关的 50 专职智能体渗透测试平台 | NVIDIA 官方智能体评测、提示词优化与 SFT/RL 环境库 | 融合 DataX/Flink-CDC 与 GraphRAG ChatBI 的数据集成平台 | 含 Obot Sentry 与 Obot Server 的企业级 MCP/AI 治理平台 | 云端全托管数据工厂、数据治理目录与模型评测台 | 昂贵按次渗透外包 + 按席位商业 BI + 无管控 Shadow MCP |
| **核心量化指标** | **`★ 1,477`；50 专职 Agent + 本地 IP/凭据 Token 化网关** | **`★ 1,403`；`518 forks` + 兼容 Harbor/Verifiers/OpenEnv** | **`★ 1,455`；`v5.1.0` 批流一体 + Neo4j 四路并行 GraphRAG** | **`★ 1,263`；跨客户端统一网关 + Git 注册表 + 关联审计** | 99.9% SLA、免基础设施运维、企业合规大盘 | 单次外部渗透数万美元、评测与训练代码割裂、MCP 私装失控 |
| **适用场景** | 企业内网 Web/API/云配置持续自动化渗透与隐私保护测试 | 行业专属智能体定量评测、提示词迭代与强化学习后训练 | 一句话构建实时数据同步管道、零 SQL 业务图谱问答 | 多工具并存企业的 MCP 权限收口、密钥隔离与合规审计 | 全栈公有云托管数仓与标准化模型调用场景 | 依赖手工配同步任务、拍脑袋改提示词与人工安全众测的团队 |
| **开源协议** | `AGPL-3.0`（`edfe9cb` 后） | `Apache-2.0` | `Apache-2.0` | `MIT` | 商业云服务（按管道运行 / 评测 Token 计费） | 商业外包 / 闭源 SaaS |
| **月度 TCO（45 人团队）** | **四件套合建仅 `$300.00/月`**（`$60.00` 本地/VPC 节点 + `2.40h` 维护） | 同左（`Apache-2.0` 复用 NVIDIA 旗舰训练配方） | 同左（`Apache-2.0` 一体化承载批流同步与 ChatBI） | 同左（`MIT` 零席位费收口全员 MCP 治理） | **`$2,450.00/月`**（`$1,680.00` 云消费 + `7.7h` 运维） | **`$9,700.00/月`**（`$5,450.00` 外包/SaaS + `42.5h` 手工配置审计） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：本轮四个开源项目的元数据全部实测自 GitHub REST API：`ASCIT31/Dark-Moon`（`★ 1,477`、`285 forks`、`AGPL-3.0`）、`datavane/tis`（`★ 1,455`、`308 forks`、`Apache-2.0`）、`NVIDIA-NeMo/Gym`（`★ 1,403`、`518 forks`、`Apache-2.0`）、`obot-platform/obot`（`★ 1,263`、`265 forks`、`MIT`）；非今日日榜 HTML 仓库的 `stars_today` 严格标注为 **`not_measured`**。
> - **上游公开报告指标（`anonymized_reported`, `independently_reproduced=false`）**：`NVIDIA-NeMo/Gym` README 中披露的西门子 EDA Fuse AI Agent 验证分从 `0.15` 提升及 Salesforce CRM 推理模型 `Koa` 案例、`ASCIT31/Dark-Moon` 的 50 专职智能体与本地 Privacy Gateway 机制均引自各项目官方公开文档。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **45 人企业安全运营、数据工程、智能体后训练与治理团队**（全载工程时薪 `$100.00/h`）月度 TCO 对比由闭合参数方程计算得出，并由 `tests/radar-integration.cjs` 自动校验：

| 方案路径 | 月度外部渗透测试服务、商业 ETL/BI 与评测 SaaS 费 | 月度手工配置数据管道、拼凑评测/RL 脚本与排查私装 MCP 工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：外部渗透外包 + 商业 ETL/BI 席位 + 散乱 RL 脚本 + Shadow MCP** | `$5,450.00` | `42.5h` | `$4,250.00` | **`$9,700.00`** | `$116,400.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管 PaaS (`Data Factory + Purview + Foundry Evals`)** | `$1,680.00` | `7.7h` | `$770.00` | **`$2,450.00`** | `$29,400.00` | `-$7,250.00/月` (`-74.74%`) |
| **Path C：开源四件套 (`Dark-Moon` + `NeMo Gym` + `datavane/tis` + `obot`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,400.00/月` (`-96.91%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【`Dark-Moon` 本地 Privacy Gateway 脱敏与授权范围核验】** 运行 `ASCIT31/Dark-Moon` 50 智能体渗透测试前，是否已开启本地 Privacy Gateway 将真实 IP/主机名/密码脱敏为占位符，并人工复核社区版的 `agent-asserted` 漏洞输出与 `AGPL-3.0` 内部合规边界？
- [ ] **【`NeMo Gym` 验证器（Verifiers）在评测与训练间的一致性复用】** 在使用 `NVIDIA-NeMo/Gym` 优化企业智能体时，是否已将线上业务验收规则编写为确定性 Verifier，统一复用于每次 Prompt 变更评测与 SFT/RL 数据采样？
- [ ] **【`datavane/tis` Ontology 业务词典与 Flink-CDC 权限分离】** 在 `TIS v5.1.0` 中启用自然语言管道创建与 GraphRAG ChatBI 时，是否已由数据架构师审定 Neo4j 本体词典并对 ChatBI 查询实施只读库隔离？
- [ ] **【`obot` 端侧 `Obot Sentry` 与 Git 注册表准入】** 是否已在企业研发终端部署 `obot-platform/obot` 的 `Obot Sentry`，强制所有桌面 Agent 仅能连接经 Git 目录审批的受控 MCP Server？

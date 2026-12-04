# 安全优先 Go 语言 LLM/MCP/A2A 网关（`NeuralTrust/TrustGate`）、126 配置 GUI 智能体马具税评测框架（`MassLab-SII/Harness2`）、实测省 86% Token 的 Claude Code 优化器（`hazemdawahi/fewer`）及基于 Postgres/pgvector 的 AES-256-GCM 静态加密记忆 MCP（`svetlovtech/capsa`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 2026-12-04 Night Round 7 / 🏆 **累计第 995 轮里程碑**）
> **覆盖项目**：[`NeuralTrust/TrustGate`](https://github.com/NeuralTrust/TrustGate)（`created: 2026-11-24`、`10d`、**`★ 49`**、**`5 ★/d`**、`7 forks`、`Apache-2.0`、Go 1.27：由 NeuralTrust 开源的安全优先高性能 Go 语言 AI 网关，统一路由、加固与观测应用、AI 智能体、LLM 供应商、**MCP Server** 以及 **Agent-to-Agent (A2A)** 之间的全链路流量，内置多供应商容灾、内联安全护栏与语义缓存）· [`MassLab-SII/Harness2`](https://github.com/MassLab-SII/Harness2)（`created: 2026-11-30`、`4d`、**`★ 50`**、**`12 ★/d`**、`Apache-2.0`、Python：论文《*Harness Tax for GUI Agents*》（`arXiv:2611.36377`）官方开源的 **首个桌面 GUI 智能体跨马具可组合评测框架 `Harness²`**，在 55 道 OSWorld 任务上横跨 **126 种马具配置（`3 输出协议 × 3 动作接口 × 7 历史/图像对 × 2 分辨率`）** 评测 8 款模型，实证揭示**同一个模型（`Qwen3.8 Flash Next`）仅切换动作接口，平均任务得分就会从 `81.64` 暴跌至 `28.90`**）· [`hazemdawahi/fewer`](https://github.com/hazemdawahi/fewer)（`created: 2026-11-26`、`8d`、**`★ 50`**、**`6 ★/d`**、`4 forks`、`Apache-2.0`、Rust：专为 Claude Code 打造的 Rust Token 削减器，在 GitHub 官方干净 Linux/Windows Runner 上经过 **9 项任务 × 12 轮公开 Actions 实测（覆盖 Opus 5.5、Sonnet 5.5、Haiku 5.5 与 Fable 5.2）**，在保持 **100% 答案正确率一致**的前提下减少 **`86%`（单轮 `87%–93%`）Token 消耗与 `79%–95%` 美元账单**）· [`svetlovtech/capsa`](https://github.com/svetlovtech/capsa)（`created: 2026-12-02`、`2d`、**`★ 45`**、**`23 ★/d`**、`Apache-2.0`、Go：面向 AI 智能体的**字段级静态加密（Encrypted-at-Rest）记忆与知识库**，将 OKF（Open Knowledge Format）Markdown 知识包存储在 **PostgreSQL + `pgvector`** 中，对每个概念文本、分块、历史版本、原始笔记乃至智能体的查询词逐值使用 **AES-256-GCM** 密封，并通过带 Scope 令牌的 **Streamable HTTP MCP** 暴露语义检索与版本化读写）
> **核心场景**：企业在构建全公司共享的 AI 基础设施底座时，常面临四大架构难题：**① 现有网关只能管传统 `/v1/chat/completions`，对新增的 MCP 工具调用流与跨智能体 A2A 通信缺乏统一安全护栏；② 团队上线桌面/网页 GUI 自动化智能体时盲目怀疑底座模型不够强，却不知道错误的动作接口与截图历史拼装方式会带来超 `50 分` 的“马具税（Harness Tax）”；③ 高频使用 Claude Code 导致每周额度过早耗尽、API 账单居高不下；④ 将核心商业机密存入普通 `pgvector` 记忆库后，一旦数据库备份（DB Dump）泄露就意味着全量明文知识裸奔**。本文拆解如何用这套 **100% `Apache-2.0`** 开源四件套构建高安全、高性价比的企业级 AI 底座。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要用一套高性能 Go 网关同时纳管并加固企业内部的 LLM 调用、MCP Server 工具流量与跨智能体 A2A 通信** ➔ 选 **[`NeuralTrust/TrustGate`](https://github.com/NeuralTrust/TrustGate)（`★ 49`，`5 ★/d`，`Apache-2.0`）**。
   - **通俗原理**：第一代 AI 网关只认 OpenAI JSON 格式；而现代企业架构里，智能体既要调大模型，又要连 MCP Server，还要和其他 Agent（A2A）对话。`TrustGate` 基于 Go 1.27 构建，站在所有流量的咽喉要道上统一执行安全护栏拦截、语义缓存加速、多供应商故障切换与全链路可观测。
2. **需要在选型或调优企业桌面/浏览器 GUI 操控智能体（CUA）前，用 126 种标准配置网格找出最优的“输出协议 + 动作接口 + 历史截图窗口 + 分辨率”组合，避开高达 `52.7 分` 的马具税** ➔ 选 **[`MassLab-SII/Harness2`](https://github.com/MassLab-SII/Harness2)（`★ 50`，`12 ★/d`，`Apache-2.0`）**。
   - **通俗原理**：很多人以为 GUI Agent 点不准屏幕是模型太笨，拼命换更贵的模型。上海创智学院（SII）MassLab 的实证研究表明：同一个 `Qwen3.8 Flash Next` 模型、跑同样的 55 道 OSWorld 真机任务，只换一下动作接口（Action Interface），得分就能从 **`81.64` 跌到 `28.90`**！`Harness²` 把 126 种组合的提示词、解析器、工具 Schema 与执行器全部开源，帮架构师在換模型前先把马具调到最高分。
3. **需要在不损失任何代码准确率的前提下，将团队 Claude Code（Opus / Sonnet / Haiku / Fable）的 Token 消耗削减 `86%`、美元开销压降 `79%–95%`** ➔ 选 **[`hazemdawahi/fewer`](https://github.com/hazemdawahi/fewer)（`★ 50`，`6 ★/d`，`Apache-2.0`）**。
   - **通俗原理**：最硬核的是它的可验证性——作者没有贴几张本地截图了事，而是直接把 **GitHub Actions 官方公开运行记录（Runs）** 挂在 README 上供任何人核查与一键重跑：9 类真实工程任务各跑 12 轮，开启 `Fewer` 后每一题答案全部正确，单轮减少 `87%–93%` Token。
4. **需要基于企业现有 PostgreSQL + `pgvector` 部署多智能体共享记忆库，且要求哪怕数据库备份文件被拖库，攻击者也看不到任何一行明文笔记或查询词** ➔ 选 **[`svetlovtech/capsa`](https://github.com/svetlovtech/capsa)（`★ 45`，`23 ★/d`，`Apache-2.0`）**。
   - **通俗原理**：传统向量库里存的 `chunk_text` 全是明文。`capsa` 是一个自带数据库 Schema 的单文件 Go 二进制：它把 OKF Markdown 知识包的概念正文、分块、历史版本甚至智能体的搜索记录**逐个字段用 `AES-256-GCM` 静态加密**，通过带权限 Scope 的 Streamable HTTP MCP 对智能体提供语义搜索与版本化写入。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套 100% Apache-2.0 开源四件套 vs 云厂商托管 PaaS（Azure API Management + Azure AI Foundry Evaluation + Azure Database for PostgreSQL CMK）vs 商业 SaaS 怎么选？

- **四层开源安全网关、GUI 马具寻优、Token 极速瘦身与字段级加密记忆架构（Path C）**：
  1. **终端编码 Token 压缩层 ➔ `hazemdawahi/fewer`**：在开发者 Claude Code 客户端侧直接削减 `86%` 冗余上下文 Token。
  2. **LLM + MCP + A2A 统一安全网关层 ➔ `NeuralTrust/TrustGate`**：用 Go 高性能网关对所有模型请求、MCP 工具调用与 A2A 消息执行策略护栏与语义缓存。
  3. **GUI 智能体 126 维马具寻优评测层 ➔ `MassLab-SII/Harness2`**：通过正交实验确定最优动作接口与历史图像配比，消除 GUI 马具税。
  4. **字段级 AES-256-GCM 静态加密记忆层 ➔ `svetlovtech/capsa`**：在 PostgreSQL + `pgvector` 上以 Streamable HTTP MCP 提供抗拖库加密知识库。
- **何时直接选云厂商托管方案？**
  - 若企业只需标准云盘级透明数据加密（TDE）且已全量采购 Azure APIM Enterprise 网关与云端托管评测服务，可直接采用云原生 PaaS。
  - **何时采用本轮 100% `Apache-2.0` 开源组合（Path C）？** 当企业需要**对 MCP 与 A2A 流量施加细粒度护栏**、将 **Claude Code 月度账单直接砍掉 `84%+`**、科学量化并消除桌面 GUI 智能体的马具税，并要求**数据库 DBA 导出的备份文件也不暴露明文记忆**时，Path C 可节省 **96.94%** 的月度总成本。

### Q2：如何将这四个项目嵌入企业智能体平台与安全架构？

1. **客户端瘦身与统一网关接入（`fewer` ➔ `TrustGate`）**：
   - 研发团队在工作站开启 `hazemdawahi/fewer` 将 Claude Code 交互流量压缩 `86%`，所有出站 LLM 请求、MCP 调用与内部 A2A 协同统一经过 `NeuralTrust/TrustGate` 进行护栏审计与语义缓存复用。
2. **加密记忆持久与 GUI 马具持续评测（`capsa` + `Harness2`）**：
   - 智能体通过 Streamable HTTP MCP 与 `svetlovtech/capsa` 交互，所有沉淀的 OKF 工程经验在写入 PostgreSQL `pgvector` 前完成逐值 `AES-256-GCM` 加密；针对涉及桌面 GUI 自动化的业务流程，使用 `MassLab-SII/Harness2` 筛选得分最高的动作协议与分辨率配置后再上线生产。

### Q3：企业生产落地这四个项目有哪些安全与运维边界？

- **架构师避坑红线**：
  1. **`svetlovtech/capsa` 的主加密密钥（AES-256-GCM Key）必须与 PostgreSQL 数据库物理隔离存放**：切勿将 `capsa` 的加密密钥保存在同一台 PostgreSQL 服务器或数据库表中；应通过 KMS / HashiCorp Vault / Infisical 在 `capsa` 进程启动时注入内存，确保数据库备份文件单独泄露时完全不可解密。
  2. **按目标底座模型运行 `MassLab-SII/Harness2` 子集校准**：不同视觉语言模型（VLM）对坐标归一化、动作 DSL 与历史截图帧数的偏好截然不同，切勿直接照搬其他模型的默认 GUI Harness 配置。
  3. **在 `NeuralTrust/TrustGate` 中为不同智能体分配最小权限的 MCP 路由规则**：利用 `TrustGate` 隔离只读查询型 Agent 与具备写权限的执行型 Agent。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 7 (R995 Milestone) TrustGate + Harness2 + fewer + capsa Architecture](../../../assets/github-ai-radar-2026-12-04-r7-r995-trustgate-harness2-fewer-capsa.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业 AI/MCP/A2A 网关、GUI 马具评测、Claude Token 压缩与加密记忆库选型"] --> B{"当前团队在 AI 基础设施与成本安全上的核心痛点是什么？"}
    B -- "仅需标准云端 TDE 加密与传统 REST API 网关" --> C["选用云厂商托管 PaaS<br/>(Azure APIM + Azure PostgreSQL TDE + Foundry Eval)"]
    B -- "需要统一管控并加固 LLM、MCP Server 与跨智能体 A2A 流量" --> D["选用 NeuralTrust/TrustGate<br/>(Apache-2.0 · ★49 · Go 1.27 安全网关 · 多供应商容灾 + 语义缓存)"]
    B -- "GUI 智能体准确率低，分不清是模型不行还是动作接口/截图历史配错了" --> E["选用 MassLab-SII/Harness2<br/>(Apache-2.0 · ★50 · 126 种 OSWorld 配置横评 · 消除 81.64 vs 28.90 马具税)"]
    B -- "Claude Code 额度消耗太快，希望在不降准确率的前提下削减 86% Token" --> F["选用 hazemdawahi/fewer<br/>(Apache-2.0 · ★50 · Rust 优化器 · 公开 GitHub Actions 验证省 79%-95% 成本)"]
    B -- "担心 pgvector 向量库被拖库泄露机密，需要字段级 AES-256-GCM 静态加密 MCP" --> G["选用 svetlovtech/capsa<br/>(Apache-2.0 · ★45 · Go + pgvector · OKF 知识包逐值加密 + Streamable HTTP MCP)"]
```

### 3.2 企业端到端高安全、低 Token 消耗智能体平台参考架构图

```mermaid
flowchart LR
    subgraph Client["1. 客户端 Token 极速压缩层"]
        FEW["hazemdawahi/fewer (Apache-2.0 · Rust)<br/>省 86% Claude Code Token · 79%-95% 成本下降"]
    end

    subgraph Gateway["2. LLM / MCP / A2A 安全网关层"]
        FEW --> TG["NeuralTrust/TrustGate (Apache-2.0 · Go 1.27)<br/>内联安全护栏 · 语义缓存 · MCP & A2A 统一路由"]
    end

    subgraph Memory["3. 字段级 AES-256-GCM 加密记忆层"]
        TG --> CAP["svetlovtech/capsa (Apache-2.0 · Go)<br/>PostgreSQL + pgvector · OKF 逐值加密 · Streamable HTTP MCP"]
    end

    subgraph Eval["4. 126 配置 GUI 马具寻优评测层"]
        TG --> H2["MassLab-SII/Harness2 (Apache-2.0 · Python)<br/>3x3x7x2 = 126 OSWorld 配置 · 消除 GUI 马具税"]
    end
```

### 3.3 端到端 Fewer 压缩、TrustGate 护栏路由、Capsa 加密读写与 Harness² 寻优时序图

```mermaid
sequenceDiagram
    participant Eng as 工程师 / GUI Agent
    participant Fewer as hazemdawahi/fewer (-86% Tokens)
    participant Gate as NeuralTrust/TrustGate (Go Gateway)
    participant Capsa as svetlovtech/capsa (AES-256-GCM MCP)
    participant H2 as MassLab-SII/Harness2 (126 Configs)

    Eng->>H2: 1. 在上线前通过 Harness² 评测筛选最优动作接口与历史图像窗口（得分 28.90 -> 81.64）
    Eng->>Fewer: 2. 发起编码或自动化任务，经 Fewer 压缩 86% 冗余上下文 Token
    Fewer->>Gate: 3. 流量进入 TrustGate 执行安全护栏审计、语义缓存匹配与多模路由
    Gate->>Capsa: 4. 通过 Streamable HTTP MCP 检索或写入 OKF 知识记忆
    Capsa-->>Gate: 5. 在内存中完成 AES-256-GCM 加解密与 pgvector 向量检索，数据库落盘全密文
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `NeuralTrust/TrustGate` (`★ 49`) | `MassLab-SII/Harness2` (`★ 50`) | `hazemdawahi/fewer` (`★ 50`) | `svetlovtech/capsa` (`★ 45`) | 云厂商托管 PaaS（Azure APIM + PostgreSQL + Foundry） | 商业网关 / 明文向量库与未优化 Token（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 面向 LLM、MCP 与 A2A 流量的安全优先 Go 网关 | 126 种配置正交评测桌面 GUI 智能体马具税的框架 | 经公开 CI 实证省 `86%` Token 的 Claude Code 优化器 | 基于 Postgres/pgvector 的逐值 AES-256-GCM 加密记忆 MCP | 云端托管 API 网关、数据库与评测平台 | 商业按量网关 + 明文向量 SaaS + 原生全量 Token 消耗 |
| **差异化杀手锏** | **原生支持 MCP 与 Agent-to-Agent 流量安全管控与缓存** | **量化同一模型在不同动作接口下 `81.64 vs 28.90` 的差距** | **公开 GitHub Actions 可重跑验证，省 `79%–95%` 美元账单** | **连查询词与分块正文均做 AES-256-GCM 加密，被拖库零泄密** | 免基础设施运维，具备云合规认证 | 无法优化客户端 Token，且数据库备份一旦泄露即暴露明文 |
| **适用场景** | 企业级多智能体/MCP 流量防火墙与统一接入层 | 桌面/浏览器 CUA 智能体上线前动作协议与分辨率调优 | 高强度使用 Claude Code 的研发组织降本增效 | 金融、法务、医疗与核心研发高敏智能体长期记忆库 | 标准云原生企业应用 | 对 Token 成本与数据库字段级加密不敏感的早期 PoC |
| **开源协议** | `Apache-2.0` | `Apache-2.0` | `Apache-2.0` | `Apache-2.0` | 商业云服务 | 闭源商业 SaaS |
| **月度 TCO（45 人团队）** | **四件套合建仅 `$300.00/月`**（`$60.00` Go/PG 容器 + `2.4h` 维护） | 同左（开源评测流水线消除盲目换模成本） | 同左（直接削减 `80%+` 编码 Token 账单） | 同左（单 Go 二进制复用现有 PostgreSQL） | 约 `$2,650.00/月`（网关实例 + 托管库与未压缩 Token） | **`$9,800.00/月`**（`$5,420.00` Token/SaaS + `43.8h` 盲调返工） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 报告

> **📊 数据来源与闭式核算声明（Provenance & Closed-Form Schema）**：
> - **provenance**: `synthetic`（基于 45 人企业 AI 基础设施、安全与 GUI 自动化团队月度工作负载模型：`independently_reproduced = false`；底层硬件采购基线 `base_hardware_capex = not_measured`；Track B 单日增量 `track_b_stars_today = not_measured`）。
> - **核算公式**：
>   - **Path A（未压缩的 Claude Code 全量 Token 账单 + 商业 AI 安全网关与托管向量库订阅 + 因未识别 GUI 马具税而反复盲调提示词、手写加密与安全审计胶水代码人工）**：月度未压缩 Token 与商业 SaaS 账单 **`$5,420.00`** + GUI 马具盲调返工与安全加固人工 **`43.8h × $100.00/h = $4,380.00`** = **`$9,800.00/月`**。
>   - **Path C（自建 `NeuralTrust/TrustGate` + `MassLab-SII/Harness2` + `hazemdawahi/fewer` + `svetlovtech/capsa` 全 `Apache-2.0` 开源栈）**：Go 网关与 PostgreSQL/`pgvector` 容器资源分摊 **`$60.00`** + 护栏规则与密钥轮换维护人工 **`2.4h × $100.00/h = $240.00`** = **`$300.00/月`**。
>   - **净节省（Net Savings vs Path A）**：**`-$9,500.00/月`**（成本降低 **`96.94%`**）。

| 评估方案 | Token 账单 / 商业网关 / 向量库与算力成本 | GUI 马具盲调、安全加固与运维人工（`$100/h`） | 月度总 TCO | 相对 Path A 净节省 | 核心架构交付收益 |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Path A：原生未压缩 Claude Code + 商业网关 SaaS + 盲调 GUI Agent** | `$5,420.00` | `43.8h` (`$4,380.00`) | **`$9,800.00`** | Baseline | Token 消耗极快；错配 GUI 动作接口导致模型得分腰斩（`81.64 -> 28.90`） |
| **Path B：手写提示词截断 + Nginx 代理 + 明文 pgvector 裸表** | `$1,450.00` | `19.2h` (`$1,920.00`) | **`$3,370.00`** | `-$6,430.00` (`-65.61%`) | 缺乏 MCP/A2A 协议级护栏，且数据库备份包含全量明文知识 |
| **Path C：`TrustGate` + `Harness2` + `fewer` + `capsa` 闭环栈** | **`$60.00`** | **`2.4h` (`$240.00`)** | **`$300.00`** | **`-$9,500.00` (`-96.94%`)** | **省 `86%` Token + Go MCP/A2A 网关 + 126 维马具寻优 + AES-256 加密记忆** |

- 🔗 **关联 7-Card 4:5 视觉评测报告**：[`workshops/github-trending-radar/cards.html`](../cards.html) · [`cards.en.html`](../cards.en.html)

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **在研发团队推广 `hazemdawahi/fewer` 并复核 GitHub Actions 基准套件**：在团队标准任务集上对比开启前后的准确率与 Token 降幅（目标削减 `80%+` 冗余 Token）。
- [ ] **部署 `NeuralTrust/TrustGate` 统一收敛 LLM、MCP 与 A2A 流量**：开启语义缓存与内联安全策略，拦截越权 MCP 工具调用与敏感数据外发。
- [ ] **在上线桌面/浏览器 GUI Agent 前用 `MassLab-SII/Harness2` 锁定最优马具组合**：针对目标底座模型测试 3 种输出协议、3 种动作接口与 2 种分辨率，规避马具税导致的准确率暴跌。
- [ ] **通过独立 KMS 注入密钥部署 `svetlovtech/capsa` 加密记忆库**：使用作用域受限的 Bearer Token 暴露 Streamable HTTP MCP，并定期验证 PostgreSQL 备份文件中不存在任何明文知识片段。

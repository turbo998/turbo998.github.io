# 支持本地与云端无损瞬移（Teleport）的 7 马具云沙箱（`davidondrej/cloudroom`）、防命令包装与参数重排的编码 CLI 执行前安全护网（`kenryu42/cc-safety-net`）、内置 22+ 格式分区的开源引证 RAG 平台（`agentset-ai/agentset`）及 SWE-bench Pro 实测省 `32.57%` Token 的 OceanBase 上下文治理服务（`oceanbase/powercontext`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 `2026-12-07` Night Round 29 / 累计第 1,093 轮 `R1093`）
> **覆盖项目**：[`davidondrej/cloudroom`](https://github.com/davidondrej/cloudroom)（总星 **`★ 2,202`**、`358 forks`、`Apache-2.0`、TypeScript + Rust `core/`：在独立沙箱与专属 Git 分支中运行 **7 款主流编码马具 [Claude Code、Codex、Pi、OpenCode 等，覆盖 4 种原生协议]** 的跨端平台，首创 **Teleport [会话瞬移]** 功能，可将正在笔记本上运行的智能体会话冻结、连同完整对话/模型/推理强度无损迁移至云端继续运行 [反之亦然]）· [`kenryu42/cc-safety-net`](https://github.com/kenryu42/cc-safety-net)（总星 **`★ 2,193`**、`104 forks`、`MIT`、TypeScript：面向编码 CLI 的**执行前命令解析护网 [Pre-execution command guard]**，在工具调用执行前深度解析命令语义以拦截破坏性 Git/文件系统命令及读取 SSH 私钥/`.env` 行为，**即便套壳包装或打乱参数顺序也无法绕过**，且配置文件损坏时自动回退至安全默认状态）· [`agentset-ai/agentset`](https://github.com/agentset-ai/agentset)（总星 **`★ 2,138`**、`190 forks`、`MIT`、TypeScript：集 `22+` 文件格式摄取、多租户分区 [Partitions]、内置引证、深度研究、评测基准与 **MCP Server** 于一体的生产级开源 RAG 平台）· [`oceanbase/powercontext`](https://github.com/oceanbase/powercontext)（总星 **`★ 2,061`**、`695 forks`、`Apache-2.0`、Python：OceanBase 开源的智能体与马具上下文管理服务，支持跨智能体交接 [Handoffs]、**Scope 隔离与按 Scope 定义记忆规则**、可人工审查的 **Dream 记忆修订 [Review Dream Revisions]**，在 24 个 SWE-bench Pro 任务上实测将总 Token 从 **`26.41M` 降至 `17.81M` [净省 `32.57%`，单算解题过程省 `40.30%`，单题最高省 `63.49%`，模型总成本降低 `15.42%`]**）
> **核心场景**：企业在推进长周期编码任务跨本地/云端接力、拦截 `git push --force` / `rm -rf` / 偷读 `~/.ssh` 等危险命令、构建多租户分区引证 RAG、以及系统性压缩 SWE 编码智能体绕路 Token 时，常遭遇四大痛点：**① 笔记本合盖休眠后本地跑了一半的 Claude Code / Codex 任务直接中断，而官方 Claude Web 只能跑 Claude、Codex Cloud 只能跑 Codex；② 简单的黑名单正则很容易被智能体用 `sh -c` 包装或调换 `-rf` 参数位置绕过，导致误删代码或泄露 `.env`；③ 编码智能体在复杂仓库中反复走弯路，大量 Token 消耗在无效文件探索上，且自动总结的记忆缺乏按 Scope 隔离的规则与人工审查（Dream Revisions）；④ 多部门共用知识库缺乏原生分区（Partitions）与内置评测**。本文以 [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md) 为标杆，给出四层企业集成架构、横向选型矩阵与 40 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要让 Claude Code、Codex、Pi、OpenCode 等 7 款编码马具在独立云沙箱与专属 Git 分支中运行，并能随时通过 `Teleport` 在开发机与云端之间无损瞬移正在运行的会话** ➔ 选 **[`davidondrej/cloudroom`](https://github.com/davidondrej/cloudroom)（`★ 2,202`，`358 forks`，`Apache-2.0`）**。
   - **通俗原理**：`Cloudroom` 将马具自身的 Agent 循环/登录态与底层 Rust `core/` 服务（负责沙箱、进程、队列、历史记录与故障恢复）解耦。下班合盖前点一下 **Teleport**，本地跑了一半的会话立刻冻结并带着原样的上下文、模型与推理强度（Effort）无缝切到云端继续跑。
2. **需要在编码智能体执行任何 Shell 工具调用前，深度解析命令真实意图以拦截破坏性 Git/文件系统操作与读取 SSH 私钥/`.env`，且免疫命令套壳与参数乱序绕过** ➔ 选 **[`kenryu42/cc-safety-net`](https://github.com/kenryu42/cc-safety-net)（`★ 2,193`，`104 forks`，`MIT`）**。
   - **通俗原理**：`CC Safety Net` 不是简单的字符串匹配，而是直接解析命令语法树，不管模型把命令包在子 Shell 里还是把 flag 颠倒顺序都能精准识别拦截；当配置文件写坏时自动回退至安全默认（Fail-safe），与 `cloudroom` 的进程沙箱形成“执行前语义拦截 + 执行中沙箱隔离”双保险。
3. **需要一套经 SWE-bench Pro 实测省下 `32.57%` 总 Token（解题阶段省 `40.30%`）、支持按 Scope 隔离记忆规则、跨智能体交接（Handoffs）与可审查 Dream 记忆修订的开源上下文服务** ➔ 选 **[`oceanbase/powercontext`](https://github.com/oceanbase/powercontext)（`★ 2,061`，`695 forks`，`Apache-2.0`）**。
   - **通俗原理**：OceanBase 出品的企业级上下文中枢。不仅让智能体少走弯路（24 题同解 16 题，总 Token 从 `26.41M` 压至 `17.81M`），还提供严格的 **Scope 隔离**与 **Review Dream Revisions（人工审查离线整理出的记忆修订版）**，防止错误经验污染团队知识库。
4. **需要快速交付支持 `22+` 文件格式解析、多租户 Partition 隔离、精确引证、深度研究（Deep Research）、内置基准评测与 MCP Server 的生产级 RAG 平台** ➔ 选 **[`agentset-ai/agentset`](https://github.com/agentset-ai/agentset)（`★ 2,138`，`190 forks`，`MIT`）**。
   - **通俗原理**：把文档摄取、向量索引、分区多租户、评测打分、Playground 与 MCP Server 打包为一套开箱即用的 TypeScript 全栈平台。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源四件套（Path C）vs 云厂商托管 PaaS（单一厂商云编码助手 + 托管云 RAG，Path B）vs 多套绑定式云订阅 + 无控绕路烧 Token + 误删恢复返工（Path A）怎么选？

- **四层开源 7 马具本地/云端瞬移沙箱、执行前命令语义护网、OceanBase 省 32.6% Token 上下文治理与 22+ 格式分区 RAG 架构（Path C）**：
  1. **跨 7 马具本地与云端会话无损瞬移（Teleport）沙箱层 ➔ `davidondrej/cloudroom`**：由 Rust `core/` 提供隔离沙箱与独立 Git 分支，支持 Mac/Windows/Linux 本地与云端随时接力。
  2. **工具调用执行前命令语法树安全拦截层 ➔ `kenryu42/cc-safety-net`**：在沙箱内部工具调用执行前，深度解析并阻断破坏性 Git/FS 命令及 SSH/`.env` 敏感文件读取。
  3. **Scope 隔离、Dream 审查与跨马具省 Token 上下文层 ➔ `oceanbase/powercontext`**：为智能体提供跨会话交接（Handoffs）与精准代码行定位，实测削减 `32.57%` 总 Token（`40.30%` 解题 Token）。
  4. **22+ 格式多租户分区引证 RAG 与 MCP 知识层 ➔ `agentset-ai/agentset`**：按业务部门/租户 Partition 隔离企业文档，通过内置 MCP Server 向编码与研究智能体输出带引证答案。
- **何时优先选云厂商托管 PaaS（Path B）？**
  - 当团队只用单一厂商的网页版编码工具且不需要在本地与自建云沙箱之间瞬移会话时，可选用云托管方案（40 人团队月均 TCO 约 `$2,400.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当企业希望**在自建云沙箱与本地开发机间无缝 Teleport 7 款编码马具、用 `cc-safety-net` 堵死命令绕过删库/窃密漏洞、用 `PowerContext` 砍掉 `32.57%` 编码 Token 消耗、并用 `Agentset` 构建多分区引证 RAG** 时，Path C 可将 40 人团队月度总成本从传统方案（Path A）的 `$9,500.00/月` 降至 **`$290.00/月`**（净省 **`$9,210.00/月`**，降幅 **`96.95%`**）。

### Q2：如何在企业研发体系中端到端集成这四个项目？

1. **第一步：自托管部署 `davidondrej/cloudroom` Rust Core 并在各沙箱镜像内预装 `kenryu42/cc-safety-net`**：
   - 将 `Claude Code`、`Codex`、`Pi`、`OpenCode` 接入 `Cloudroom`，开启每会话独立 Git 分支与 `Teleport`；在所有马具的命令执行钩子前挂载 `cc-safety-net` 保护 `.env`、SSH 密钥与 Git 历史。
2. **第二步：部署 `oceanbase/powercontext` 并按项目/团队配置 Scope 隔离与记忆规则**：
   - 将智能体工作记录与历史对话接入 `PowerContext`，启用跨智能体 Handoffs 与定期的 **Dream Revisions 人工审查工作流**。
3. **第三步：部署 `agentset-ai/agentset`  ingestion 流水线并暴露内置 MCP Server**：
   - 导入企业 `22+` 种格式的架构规范与需求文档，按部门划分 Partition，并通过 `Agentset` 内置 MCP Server 挂载进 `Cloudroom` 中的各个编码马具。

### Q3：企业生产落地这四个项目有哪些红线与避坑指南？

- **架构师避坑红线**：
  1. **牢记 `kenryu42/cc-safety-net` 是“执行前命令解析器（Pre-execution guard）”而非“操作系统级进程/网络沙箱（Not a sandbox）”**：正如 `cc-safety-net` 官方 README 明确界定，*“It is not a sandbox: it does not contain processes, set filesystem permissions, or watch network egress”*；因此在生产环境中必须将 `cc-safety-net`（防误删与防偷读 `.env`/SSH Key 的第一道语义闸门）与 `davidondrej/cloudroom`（或 `kubernetes-sigs/agent-sandbox`）的容器/进程隔离沙箱组合使用。
  2. **在 `oceanbase/powercontext` 中善用 `Scope isolation` 与 `Review Dream Revisions` 审批机制**：不要把所有项目的记忆混在同一个全局池里；必须为不同安全等级的代码库配置独立的 `Scope` 与专属记忆规则，并对后台 `Dream` 归纳出的长期记忆修订版执行人工 Review 后再合入主干。
  3. **在 `agentset-ai/agentset` 多部门共用场景下强制启用 `Partitions` 隔离**：不同业务线的文档索引必须写入独立 Partition，防止编码智能体在跨项目检索时发生上下文串租。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 29 (R1093) Cloudroom + CC Safety Net + Agentset + OceanBase PowerContext Architecture](../../../assets/github-ai-radar-2026-12-07-r29-r1093-cloudroom-ccsafetynet-agentset-powercontext.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业7马具本地/云端瞬移、执行前安全护网、多租户引证RAG与省32.6%上下文服务选型"] --> B{"当前团队最核心的工程与治理痛点是什么？"}
    B -- "仅用单一网页版编码Agent且无跨马具瞬移或本地护网需求" --> C["选用云厂商托管 PaaS<br/>(单一厂商云编码助手 + 云端托管 RAG)"]
    B -- "在隔离云沙箱运行CC/Codex/Pi/OpenCode等7马具，并支持Mac<->云端无损Teleport" --> D["选用 davidondrej/cloudroom<br/>(Apache-2.0 · ★2,202 · Rust core/ + BB gui/ · 7马具4协议会话瞬移)"]
    B -- "在工具执行前深度解析命令语义，阻断破坏性Git/FS操作与偷读SSH/.env" --> E["选用 kenryu42/cc-safety-net<br/>(MIT · ★2,193 · 防套壳与参数重排绕过 + 坏配置自动安全回退)"]
    B -- "支持22+文件格式、多租户Partitions、精确引证、深度研究与内置评测/MCP的RAG" --> F["选用 agentset-ai/agentset<br/>(MIT · ★2,138 · 生产级引证 RAG + Deep Research + 内置 MCP Server)"]
    B -- "在SWE-bench Pro实测省32.57%总Token，支持Scope隔离、Handoffs与Dream审查" --> G["选用 oceanbase/powercontext<br/>(Apache-2.0 · ★2,061 · OceanBase出品 · 解题省40.30% Token + Dream审批)"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph CloudSandbox["1. 7 马具本地/云端瞬移沙箱层"]
        CROOM["davidondrej/cloudroom (Apache-2.0 · ★2.2k)<br/>Rust core/ · 7 马具独立沙箱与 Git 分支 · Mac &lt;-&gt; Cloud Teleport"]
    end

    subgraph PreGuard["2. 执行前命令语义安全护网层"]
        CROOM --> CCSN["kenryu42/cc-safety-net (MIT · ★2.1k)<br/>拦截破坏性 Git/FS 命令与 SSH/.env 读取 · 防套壳与乱序"]
    end

    subgraph ContextSvc["3. OceanBase 省 Token 上下文层"]
        CCSN --> PCTX["oceanbase/powercontext (Apache-2.0 · ★2.0k)<br/>SWE-bench 省 32.57% Token · Scope 隔离 · Dream 修订审查"]
    end

    subgraph CitedRAG["4. 22+ 格式分区引证 RAG 层"]
        PCTX --> ASET["agentset-ai/agentset (MIT · ★2.1k)<br/>22+ 格式摄取 · 多租户 Partitions · 内置评测与 MCP Server"]
    end
```

### 3.3 端到端 `PowerContext` 精准召回、`Agentset` 分区 RAG、`cc-safety-net` 执行前拦截与 `Cloudroom` 云端瞬移时序图

```mermaid
sequenceDiagram
    participant Eng as 研发工程师 (Mac / Windows / Linux 桌面端)
    participant Crm as davidondrej/cloudroom (Rust Core & Teleport)
    participant Pctx as oceanbase/powercontext (-32.57% Tokens & Scope Rules)
    participant Aset as agentset-ai/agentset (22+ Format Partitioned RAG MCP)
    participant Safe as kenryu42/cc-safety-net (Pre-Execution Command Guard)

    Eng->>Crm: 1. 在本地启动 Claude Code / Codex 会话，自动关联专属 Git 分支
    Crm->>Pctx: 2. 按当前项目 Scope 调取跨智能体 Handoff 记忆与精准代码行线索（减少 32.57% 绕路 Token）
    Crm->>Aset: 3. 通过 Agentset MCP 在当前部门 Partition 内检索 22+ 格式设计文档与精确引证
    Crm->>Safe: 4. 编码智能体发起 Shell 命令，cc-safety-net 预解析 AST 拦截潜在的 .env 读取或破坏性 Git 参数
    Eng->>Crm: 5. 工程师下班合盖前点击 Teleport，Cloudroom 冻结本地会话并在云端沙箱无损恢复继续执行
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `davidondrej/cloudroom` (`★ 2,202`) | `kenryu42/cc-safety-net` (`★ 2,193`) | `agentset-ai/agentset` (`★ 2,138`) | `oceanbase/powercontext` (`★ 2,061`) | 云厂商托管 PaaS（单一云 Agent + 云 RAG） | 绑定式多云订阅 + 无控烧 Token + 误删返工（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 支持 7 款编码马具在本地与云端沙箱间无损 `Teleport` 的 Rust 运行时 | 防套壳与参数乱序绕过的编码 CLI 执行前命令与密钥护网 | 支持 22+ 格式、多租户分区、内置评测与 MCP 的开源引证 RAG 平台 | OceanBase 出品支持 Scope 隔离、Dream 审查与 Handoffs 的上下文服务 | 仅支持单一马具的官方网页版与托管知识库 | 本地休眠即断连、黑名单正则被轻易绕过、SWE 绕路多烧 40% Token |
| **核心量化指标** | **`★ 2,202`；适配 `7` 大编码马具 × `4` 原生协议 + `Teleport`** | **`★ 2,193`；语法级解析防绕过 + 坏配置自动 `Fail-safe` 回退** | **`★ 2,138`；支持 `22+` 文件格式 + `Partitions` + 内置评测/MCP** | **`★ 2,061`（`695 forks`）；SWE-bench 净省 `32.57%` 总 Token（解题省 `40.30%`）** | 99.9% SLA、免自建云端沙箱节点 | 重复购买多套云端编码席位、误执行 `git reset/rm` 丢代码、上下文冗余高 |
| **适用场景** | 需在笔记本与自建云沙箱间无缝接力 Claude Code、Codex、Pi、OpenCode | 为所有本地与沙箱编码 CLI 加装防误删与防 `.env`/SSH 私钥读取闸门 | 多部门/多客户隔离的企业级深度研究（Deep Research）与引证知识库 | 研发团队跨 Agent 交接、减少代码搜索绕路 Token、按 Scope 审计记忆 | 仅使用单一模型厂商工具的轻量团队 | 受困于长任务断连、高昂 SWE Token 账单与危险命令事故的团队 |
| **开源协议** | `Apache-2.0` | `MIT` | `MIT` | `Apache-2.0` | 商业云服务 | 闭源商业 SaaS |
| **月度 TCO（40 人团队）** | **四件套合建仅 `$290.00/月`**（`$58.00` 自托管沙箱/服务容器 + `2.32h` 维护） | 同左（纯本地/沙箱内轻量级解析器零云费） | 同左（`MIT` 开源自托管免按查询次数抽成） | 同左（直接削减 `15.42%–32.57%` 大模型调用成本） | **`$2,400.00/月`**（`$1,630.00` 云订阅 + `7.7h` 运维） | **`$9,500.00/月`**（`$5,300.00` 冗余 Token/SaaS + `42.0h` 恢复） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：本轮四个仓库的 Star、Fork、语言与许可证元数据均通过 GitHub REST API 实时核验（`davidondrej/cloudroom` `★ 2,202`、`kenryu42/cc-safety-net` `★ 2,193`、`agentset-ai/agentset` `★ 2,138`、`oceanbase/powercontext` `★ 2,061`）；`stars_today` 严格标注为 **`not_measured`**。
> - **上游公开报告指标（`anonymized_reported`, `independently_reproduced=false`）**：`oceanbase/powercontext` 在 24 个 SWE-bench Pro 任务上同解 16 题并将总 Token 从 `26.41M` 降至 `17.81M`（净省 `32.57%`、仅算解题省 `40.30%`、单题最高省 `63.49%`、预估模型成本降低 `15.42%`）、`davidondrej/cloudroom` 的 7 马具 4 协议与 `Teleport`、`kenryu42/cc-safety-net` 的防包装/乱序解析与安全回退、以及 `agentset-ai/agentset` 的 22+ 格式与 Partitions 均引自各项目官方 README 原文。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **40 人企业云端/本地接力研发、CLI 安全防护与上下文治理团队**（全载工程时薪 `$100.00/h`）月度 TCO 对比由闭合参数方程计算得出，并由 `tests/radar-integration.cjs` 自动校验：

| 方案路径 | 月度未压缩 SWE 绕路 Token 与商业 RAG 订阅费 | 月度笔记本休眠断连重跑、危险命令事故恢复与文档检索工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：多套绑定云订阅 + 无控绕路烧 Token + 危险命令返工** | `$5,300.00` | `42.0h` | `$4,200.00` | **`$9,500.00`** | `$114,000.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管 PaaS (`单一厂商云 Agent + 托管云 RAG`)** | `$1,630.00` | `7.7h` | `$770.00` | **`$2,400.00`** | `$28,800.00` | `-$7,100.00/月` (`-74.74%`) |
| **Path C：开源四件套 (`cloudroom` + `cc-safety-net` + `agentset` + `powercontext`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,210.00/月` (`-96.95%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【`cloudroom` 独立沙箱 + `cc-safety-net` 执行前命令解析双层联防】** 在部署 `davidondrej/cloudroom` 承载 7 款编码马具并开启 `Teleport` 时，是否已在沙箱内部同步挂载 `kenryu42/cc-safety-net` 拦截破坏性 Git/FS 命令及 `.env`/SSH 密钥访问？
- [ ] **【`oceanbase/powercontext` 按项目配置 Scope 隔离与 Dream 修订人工审查】** 接入 `PowerContext` 削减编码绕路 Token（实测 `-32.57%`）时，是否已按业务边界划分 `Scope` 规则并对后台 `Dream` 记忆修订版启用人工 Review？
- [ ] **【`agentset` 多租户 `Partitions` 隔离与内置基准评测】** 使用 `agentset-ai/agentset` 摄取 `22+` 格式企业文档并通过 MCP 暴露给智能体时，是否已按部门配置独立 `Partition` 并跑通内置 RAG 评测基准？
- [ ] **【`cc-safety-net` 配置文件 Fail-Safe 校验】** 在团队分发自定义 `cc-safety-net` 策略时，是否已验证语法错误自动回退至安全默认（Safe defaults）的行为？

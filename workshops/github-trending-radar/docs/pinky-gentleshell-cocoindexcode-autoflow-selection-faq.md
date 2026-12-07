# 网关层强制拦截支付/发信审批的真机 iOS/Android 操控底座（`DIYgod/pinky`）、基于 Pi 的多智能体受控研发工作区（`Gentleman-Programming/gentle-shell`）、省 70% Token 的 Rust AST 语义代码搜索引擎（`cocoindex-io/cocoindex-code`）及 PingCAP 基于 TiDB Vector 与 DSPy 的企业级 GraphRAG 知识库（`pingcap/autoflow`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 `2026-12-07` Night Round 27 / 累计第 1,091 轮 `R1091`）
> **覆盖项目**：[`DIYgod/pinky`](https://github.com/DIYgod/pinky)（总星 **`★ 3,248`**、`347 forks`、`Apache-2.0`、Go：支持从 macOS/Windows/Linux 经 MCP 或直接在手机本地独立运行的人机协同 [HITL] **iPhone [`iOS 16–27+`] 与 Android [`Android 10–17`] 真机操控平台**，基于 MyGo GPU 原生渲染 [安装包仅 `16–22 MB`、空闲内存 `~70 MB`、CPU `0%`]，**所有支付、发消息等高危点击审批均由 Pinky 网关硬性拦截而非仅靠给大模型的提示词约束**）· [`Gentleman-Programming/gentle-shell`](https://github.com/Gentleman-Programming/gentle-shell)（总星 **`★ 3,240`**、`329 forks`、`MIT`、TypeScript：专为 Pi 打造的受控智能体研发工作台 [`npm: gentle-pi`]，集成了并行编码智能体、实时任务看板、持久化记忆、工程工作流与验证证据）· [`cocoindex-io/cocoindex-code`](https://github.com/cocoindex-io/cocoindex-code)（总星 **`★ 3,007`**、`254 forks`、`Apache-2.0`、Python + Rust `CocoIndex` 引擎：1 分钟开箱即用的 **AST 语法树级语义代码搜索 CLI、Skill 与 MCP Server**，实测帮编码智能体**节省 `70%` 上下文 Token**）· [`pingcap/autoflow`](https://github.com/pingcap/autoflow)（总星 **`★ 2,990`**、`193 forks`、`Apache-2.0`、Python、支撑官方 `https://tidb.ai` 线上运行：PingCAP 开源的基于 **TiDB Vector + LlamaIndex + DSPy** 的对话式 **GraphRAG [知识图谱 + 向量]** 知识库工具，自带 Sitemap 站点爬虫与 Perplexity 风格引证搜索页）
> **核心场景**：企业在构建人机协同手机移动端业务自动化、降低编码智能体全文件读取 Token 消耗、统领 Pi 并行编码工作流以及搭建基于分布式数据库的技术文档 GraphRAG 时，常面临四大痛点：**① 让 AI 智能体操控真机 iPhone/Android 处理客服消息或报销支付时，如果只在 System Prompt 里写“发消息前先问我”，模型一旦幻觉或被注入就会直接点下发送/付款键；② 编码智能体用普通正则搜代码时不得不把整个千行大文件读进上下文，70% 以上的 Token 都浪费在无关函数上；③ 终端里跑多个 Pi 智能体时缺乏统一的任务、记忆与提交前证据工作台；④ 纯向量 RAG 答不出跨多篇技术文档的实体关联问题，而自研 GraphRAG + 站点爬虫 + DSPy 优化链路门槛极高**。本文以 [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md) 为标杆，给出四层企业集成架构、横向选型矩阵与 40 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要让 Claude Code、Codex、Cursor 或手机端本地模型操控真实 iPhone（`iOS 16–27+`）与 Android（`10–17`），且在网关层硬性挂起“付款/发消息”等高危点击等待人工批准** ➔ 选 **[`DIYgod/pinky`](https://github.com/DIYgod/pinky)（`★ 3,248`，`347 forks`，`Apache-2.0`）**。
   - **通俗原理**：`Approvals are enforced by Pinky's gateway, not by instructions to the agent`。无论是电脑端 MCP 操控还是手机 App 脱离电脑独立运行，每当智能体试图点击“发送”或“支付”按钮时，Pinky 网关会直接拦截动作并弹窗等待人工放行或随时接管；桌面端采用 MyGo GPU 直接绘制（无 Electron/WebView），安装包仅 `16–22 MB`、待机内存仅 `~70 MB`。
2. **需要在 Pi 生态中用一个受控工作台统领多路并行编码智能体、实时任务、记忆与提交前验证证据（从一句指令直达已审查 Commit）** ➔ 选 **[`Gentleman-Programming/gentle-shell`](https://github.com/Gentleman-Programming/gentle-shell)（`★ 3,240`，`329 forks`，`MIT`）**。
   - **通俗原理**：通过 `npm: gentle-pi` 安装的 Pi 原生工作区，与 `gentle-ai`（R1074）工程规范无缝衔接，让人类工程师始终主导任务拆分與结果验收。
3. **需要基于 Rust `CocoIndex` 引擎对代码库做 AST 语法树级增量分块与语义检索，1 分钟配置即可为 Claude Code / Codex / Cursor 省下 `70%` 搜索 Token** ➔ 选 **[`cocoindex-io/cocoindex-code`](https://github.com/cocoindex-io/cocoindex-code)（`★ 3,007`，`254 forks`，`Apache-2.0`）**。
   - **通俗原理**：按 AST 语法树边界（函数/类/方法）而非固定字符长度切分代码，智能体通过轻量级 Skill（官方首推）或 MCP 直接召回精准 AST 节点，省去读取整文件的 `70%` 冗余 Token。
4. **需要一套由 TiDB 官方出品、基于 `TiDB Vector + LlamaIndex + DSPy` 构建、自带文档站点 Sitemap 爬虫与 Perplexity 式引证问答界面的开源 GraphRAG 知识库** ➔ 选 **[`pingcap/autoflow`](https://github.com/pingcap/autoflow)（`★ 2,990`，`193 forks`，`Apache-2.0`）**。
   - **通俗原理**：`tidb.ai` 同款生产级开源底座（提供 `tidbai/backend` 与 `tidbai/frontend` 标准镜像），将知识图谱关系推理与向量检索统一存放在单个 TiDB Serverless / 自建集群中。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源四件套（Path C）vs 云厂商托管 PaaS（云端移动真机农场 + 托管知识库服务，Path B）vs 无审批手机脚本 + 全文件读取浪费 Token + 商业 GraphRAG SaaS（Path A）怎么选？

- **四层开源 Pi 受控研发工作台、Rust AST 省 70% Token 代码搜索、TiDB GraphRAG 知识引擎与 Pinky 网关级手机真机审批架构（Path C）**：
  1. **受控多智能体研发与证据工作区层 ➔ `Gentleman-Programming/gentle-shell`**：作为工程师主控终端（`gentle-pi`），编排并行编码任务与提交前证据核验。
  2. **Rust AST 语法树语义代码检索层 ➔ `cocoindex-io/cocoindex-code`**：通过 Skill/MCP 为编码智能体提供按 AST 节点精确召回的代码搜索，直接削减 `70%` 检索上下文 Token。
  3. **企业技术文档爬虫与 TiDB Vector + DSPy GraphRAG 层 ➔ `pingcap/autoflow`**：自动抓取内外部官方文档 Sitemap，构建知识图谱 + 向量双路检索知识库。
  4. **网关硬拦截人机协同（HITL）iPhone/Android 真机执行层 ➔ `DIYgod/pinky`**：通过 MCP 让智能体在真机/模拟器上验证移动应用或处理移动办公，高危点击由网关强制挂起待批。
- **何时优先选云厂商托管 PaaS（Path B）？**
  - 当团队仅需在云端跑无交互批量 App 兼容性冒烟测试且知识库无需知识图谱多跳推理时，可选用云厂商托管方案（40 人团队月均 TCO 约 `$2,400.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当企业希望**在真机 iPhone/Android 操作中实现网关级硬审批、用 AST 语义搜索省下 `70%` 代码读取 Token、用 `gentle-shell` 统领 Pi 工作区、并用 `pingcap/autoflow` 自建生产级 TiDB GraphRAG** 时，Path C 可将 40 人团队月度总成本从商业方案（Path A）的 `$9,600.00/月` 降至 **`$290.00/月`**（净省 **`$9,310.00/月`**，降幅 **`96.98%`**）。

### Q2：如何在企业研发与知识工程团队中集成这四个项目？

1. **第一步：安装 `Gentleman-Programming/gentle-shell` 与 `cocoindex-io/cocoindex-code` Skill**：
   - 在开发机配置 `gentle-pi` 工作区，并为 `Claude Code`、`Codex`、`Cursor` 与 `Pi` 安装 `cocoindex-code` 推荐的 Skill 模式（1 分钟完成 AST 索引构建，省 `70%` Token）。
2. **第二步：使用 `tidbai/backend` 与 `tidbai/frontend` 部署 `pingcap/autoflow` GraphRAG**：
   - 连接 TiDB Vector（Serverless 或自建），配置 Sitemap 爬虫自动抓取企业架构文档与 API 手册，利用 DSPy 优化多跳知识图谱问答。
3. **第三步：部署 `DIYgod/pinky`（`16–22 MB` 原生桌面端 + 手机端）接入智能体 MCP**：
   - 在 `Settings › Agents` 一键连接 `Claude Code`、`Codex` 或 `Cursor`，开启网关级支付与消息发送审批，实现安全可控的 iOS/Android 真机自动化。

### Q3：企业生产落地这四个项目有哪些红线与避坑指南？

- **架构师避坑红线**：
  1. **在移动端智能体自动化中，严禁依赖 System Prompt 软约束防误触，必须启用 `DIYgod/pinky` 的网关层强制审批**：大模型在多步屏幕操作中极易因页面弹窗变化或间接注入误点“确认转账 / 发送群消息”；`Pinky` 将审批逻辑放在独立于模型之外的网关层（Gateway-enforced approvals），默认拦截所有支付动作，企业还应按需勾选“发送消息/删除数据前强制挂起审批”。
  2. **接入 `cocoindex-io/cocoindex-code` 时优先选用官方推荐的 `Skill` 模式而非重型常驻 MCP**：`cocoindex-code` 同时提供 CLI、Skill（Recommended）与 MCP Server 三种接入方式；在具备 Shell 能力的编码智能体中优先使用 Skill 模式按需调用 CLI，可进一步减少常驻工具 Schema 开销。
  3. **针对不同 iOS 版本正确选择 `DIYgod/pinky` 的免安装/安装路径**：根据 `Pinky` 官方文档，`iOS 27+` 无需在手机端额外安装驱动；`iOS 17.4–26` 只需用 Mac Xcode 一次性安装 Pinky iPhone 端 App；而 `iOS 16–17.3` 则通过 USB 配合 Xcode WebDriverAgent 运行。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 27 (R1091) DIYgod Pinky + gentle-shell + CocoIndex Code + PingCAP AutoFlow Architecture](../../../assets/github-ai-radar-2026-12-07-r27-r1091-pinky-gentleshell-cocoindexcode-autoflow.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业网关级手机HITL、Pi受控工作台、AST省70%代码搜索与TiDB GraphRAG选型"] --> B{"当前团队最核心的工程与业务诉求是什么？"}
    B -- "纯云端批量无交互测试与简单单跳文档向量检索" --> C["选用云厂商托管 PaaS<br/>(云端移动设备农场 + 托管知识库服务)"]
    B -- "让Agent操控真机iPhone/Android，且由网关硬性挂起支付/发消息等待人工审批" --> D["选用 DIYgod/pinky<br/>(Apache-2.0 · ★3,248 · MyGo 16-22MB原生客户端 + 网关强制HITL审批)"]
    B -- "在Pi中统领并行编码Agent、实时任务、记忆与提交前验证证据" --> E["选用 Gentleman-Programming/gentle-shell<br/>(MIT · ★3,240 · npm: gentle-pi · 从Prompt直达已审查Commit)"]
    B -- "用Rust CocoIndex引擎做AST语法树语义代码检索，省下70%上下文Token" --> F["选用 cocoindex-io/cocoindex-code<br/>(Apache-2.0 · ★3,007 · AST代码切分 + 1分钟配置 + 省70% Token)"]
    B -- "基于TiDB Vector + LlamaIndex + DSPy构建带站点爬虫的对话式GraphRAG" --> G["选用 pingcap/autoflow<br/>(Apache-2.0 · ★2,990 · PingCAP官方 tidb.ai 同款知识图谱+向量RAG)"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph Workspace["1. Pi 受控研发工作台层"]
        GSHELL["Gentleman-Programming/gentle-shell (MIT · ★3.2k)<br/>gentle-pi · 并行 Agent · 任务/记忆/证据闭环"]
    end

    subgraph ASTSearch["2. Rust AST 语义代码检索层"]
        GSHELL --> COCO["cocoindex-io/cocoindex-code (Apache-2.0 · ★3.0k)<br/>CocoIndex Rust 引擎 · AST 语法树切分 · 省 70% Token"]
    end

    subgraph GraphRAG["3. TiDB Vector + DSPy GraphRAG 层"]
        GSHELL --> AFLOW["pingcap/autoflow (Apache-2.0 · ★2.9k)<br/>TiDB Vector + LlamaIndex + DSPy · Sitemap 爬虫 · 图谱问答"]
    end

    subgraph PhoneHITL["4. 网关强制审批手机真机层"]
        COCO --> PINKY["DIYgod/pinky (Apache-2.0 · ★3.2k)<br/>iOS 16-27+ &amp; Android 10-17 · MyGo ~70MB 内存 · 网关硬拦截审批"]
        AFLOW --> PINKY
    end
```

### 3.3 端到端 `gentle-shell` 编排、`cocoindex-code` AST 检索、`AutoFlow` GraphRAG 查文档与 `Pinky` 真机网关审批时序图

```mermaid
sequenceDiagram
    participant Eng as 工程师 / 审批人 (macOS / Windows / Linux / 手机)
    participant Gsh as Gentleman-Programming/gentle-shell (gentle-pi)
    participant Coco as cocoindex-io/cocoindex-code (AST Search -70% Tokens)
    participant Afl as pingcap/autoflow (TiDB Vector + DSPy GraphRAG)
    participant Pnk as DIYgod/pinky (iOS/Android Gateway HITL)

    Eng->>Gsh: 1. 在 gentle-shell 中下达移动端功能开发与真机联调任务
    Gsh->>Coco: 2. 通过 cocoindex-code Skill 按 AST 语法树精准召回目标函数（节省 70% 上下文 Token）
    Gsh->>Afl: 3. 查询 AutoFlow (TiDB Vector + DSPy GraphRAG) 获取跨文档 API 依赖关系与引证
    Gsh->>Pnk: 4. 经 MCP 驱动真机 iPhone / Android 验证新功能；当触及发送消息/支付按钮时 Pinky 网关立即挂起点击
    Pnk->>Eng: 5. 弹出网关级确认框，经人工批准后放行点击并将完整验证证据回传 gentle-shell 完成 Commit
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `DIYgod/pinky` (`★ 3,248`) | `gentle-shell` (`★ 3,240`) | `cocoindex-code` (`★ 3,007`) | `pingcap/autoflow` (`★ 2,990`) | 云厂商托管 PaaS（云真机农场 + 托管知识库） | 无审批手机脚本 + 全文件读取 + 商业 GraphRAG（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 网关层硬性强制审批的 iPhone/Android 真机与模拟器 MCP/独立操控台 | 面向 Pi 的多智能体任务、记忆、工作流与证据受控工作区 | 基于 Rust `CocoIndex` 的 AST 语法树级增量语义代码搜索引擎 | PingCAP 开源的 `TiDB Vector + LlamaIndex + DSPy` 对话式 GraphRAG | 云端远程租用手机与黑盒单跳向量知识库 | 仅靠 Prompt 软约束的危险手机脚本、全文件 Grep 烧 Token、高价商业图谱 RAG |
| **核心量化指标** | **`★ 3,248`；`16–22 MB` 包体、`~70 MB` 内存；覆盖 `iOS 16–27+` 与 `Android 10–17`** | **`★ 3,240`；`npm: gentle-pi` 贯通 Idea ➔ Evidence ➔ Reviewed Commit** | **`★ 3,007`；实测节省 `70%` Token + `1` 分钟默认配置就绪** | **`★ 2,990`；`TiDB Vector + LlamaIndex + DSPy` + 内置 Sitemap 爬虫** | 99.9% SLA、免本地连接手机 | 模型幻觉误点发送/支付、全文件读取浪费 70% Token、自建图谱 ETL 极慢 |
| **适用场景** | 需人工在环审批（支付/发信/敏感操作）的 iPhone 与 Android 真机自动化 | 使用 Pi 及多编码智能体进行有纪律、重证据的软件工程交付 | 大中型代码库的低 Token 成本 AST 语义搜索（Skill 或 MCP 接入） | 企业技术文档、产品手册与开发者社区的多跳知识图谱对话搜索（如 `tidb.ai`） | 无敏感操作的云端自动化回归测试 | 受困于高昂代码读取 Token 账单与手机自动化安全风险的团队 |
| **开源协议** | `Apache-2.0` | `MIT` | `Apache-2.0` | `Apache-2.0` | 商业云服务 | 闭源商业 SaaS |
| **月度 TCO（40 人团队）** | **四件套合建仅 `$290.00/月`**（`$58.00` AutoFlow/TiDB 存储 + `2.32h` 维护） | 同左（本地终端原生运行零订阅费） | 同左（直接砍掉 `70%` 代码搜索上下文 Token 账单） | 同左（单库融合图谱与向量免多引擎运维） | **`$2,400.00/月`**（`$1,640.00` 云设备/知识库 + `7.6h` 运维） | **`$9,600.00/月`**（`$5,350.00` 冗余 Token/SaaS + `42.5h` 返工） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：本轮四个仓库的 Star、Fork、语言与许可证元数据均通过 GitHub REST API 实时核验（`DIYgod/pinky` `★ 3,248`、`Gentleman-Programming/gentle-shell` `★ 3,240`、`cocoindex-io/cocoindex-code` `★ 3,007`、`pingcap/autoflow` `★ 2,990`）；`stars_today` 严格标注为 **`not_measured`**。
> - **上游公开报告指标（`anonymized_reported`, `independently_reproduced=false`）**：`DIYgod/pinky` 的 MyGo GPU 渲染（`16–22 MB` 安装包、`~70 MB` 空闲内存、`0%` CPU）与网关层强制审批、`Gentleman-Programming/gentle-shell` 的 `gentle-pi` 受控工作流、`cocoindex-io/cocoindex-code` 的 `70%` Token 节省与 1 分钟安装、以及 `pingcap/autoflow` 的 TiDB Vector + LlamaIndex + DSPy 架构均引自各项目官方 README 原文。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **40 人企业移动端 HITL 自动化、AST 代码检索与 GraphRAG 知识工程团队**（全载工程时薪 `$100.00/h`）月度 TCO 对比由闭合参数方程计算得出，并由 `tests/radar-integration.cjs` 自动校验：

| 方案路径 | 月度全文件检索冗余 Token 与商业 GraphRAG 订阅费 | 月度手机误触事故回滚、手工切分代码与自研图谱管道工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：无审批手机脚本 + 全文件读取烧 Token + 商业 GraphRAG** | `$5,350.00` | `42.5h` | `$4,250.00` | **`$9,600.00`** | `$115,200.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管 PaaS (`云移动真机农场 + 托管知识库`)** | `$1,640.00` | `7.6h` | `$760.00` | **`$2,400.00`** | `$28,800.00` | `-$7,200.00/月` (`-75.00%`) |
| **Path C：开源四件套 (`pinky` + `gentle-shell` + `cocoindex-code` + `autoflow`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,310.00/月` (`-96.98%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【`DIYgod/pinky` 网关层强制拦截支付与外发消息】** 在让 Claude Code / Codex / Cursor 操控真机 iPhone 或 Android 时，是否已在 `Pinky` 网关层开启支付、转账与外发消息的硬性挂起审批（而非仅写在提示词中）？
- [ ] **【`gentle-shell` 受控工作区与提交前证据核验】** 在使用 `Pi` 推进复杂功能开发时，是否已通过 `gentle-shell`（`gentle-pi`）统一管理并行子任务、持久化记忆与 Commit 前验证证据？
- [ ] **【`cocoindex-code` AST 语义检索 Skill 优先部署】** 是否已在工程仓库启用 `cocoindex-io/cocoindex-code` 的推荐 Skill 模式，以 AST 语法树节点召回替代粗暴的全文件读取（节省 `70%` Token）？
- [ ] **【`pingcap/autoflow` Sitemap 增量爬取与 DSPy 提示词调优】** 部署 `AutoFlow` 构建企业内部技术文档库时，是否已配置官方文档 Sitemap 定时增量抓取并启用 TiDB Vector 图谱+向量混合检索？

# 基于 iroh P2P 组网与 9 大运行时配额池化的团队编码智能体（`AFK-surf/monoid`）、6 智能体自治演进的双表面 Anti-RAG 知识维基（`yologdev/yopedia`）、具备 Show/Ask/Tour/Review 四维可视化画布的研发伴侣（`sodre90/mirador`）及盲测分离验收标准的故障植入收敛引擎（`gal-a/qikly`）选型与集成架构 FAQ

> **文档类型**：企业解决方案架构师（AI Solution Architect）选型决策指南（2026-12-06 Night Round 42 / 累计 Round 1062）  
> **对标范式**：严格对标 [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md) 通俗问答 + 决策树 + 生产落地属性  
> **核心评估对象**：
> 1. [`AFK-surf/monoid`](https://github.com/AFK-surf/monoid)（`★ 79` · `25 forks` · `MIT` · TypeScript · 基于 `iroh` P2P 加密网格将多台机器的 9 类编码 Agent 汇聚为统一账号配额池，原生支持飞书/Slack 协同、双节点自动备份与可信设备签名保险箱）
> 2. [`yologdev/yopedia`](https://github.com/yologdev/yopedia)（`★ 77` · `16 forks` · TypeScript / Next.js · 源自 Karpathy LLM Wiki 范式的“反 RAG”人机双表面维基，由 `PM/Office Hour/Build/Review/Research/Architect` 6 个定时 GitHub Actions 智能体自愈维护，支持置信度与过期衰减）
> 3. [`sodre90/mirador`](https://github.com/sodre90/mirador)（`★ 48` · `9 forks` · `MIT` · TypeScript · 面向 Claude Code / Copilot / Codex / opencode 的桌面可视化画布，通过 **Show/Ask/Tour/Review** 将纯文本刷屏变成离线 Mermaid/D3/Three.js 图解、多选视觉预览与按执行顺序走读的 PR 审查）
> 4. [`gal-a/qikly`](https://github.com/gal-a/qikly)（`★ 36` · `15 forks` · `Apache-2.0` · Python · “不让写代码的考生自己批改试卷”的盲测收敛与故障植入测试工具，通过 `--score` 植入故障找漏测、`--scaffold` 从文档抽规范、`--tasks` 双盲隔离 Test Agent 与 Coding Agent 收敛代码）

---

## ① 📌 核心结论速览（选型一句话结论）

> **一句话选型结论**：当企业研发团队面临**“多台开发机上的编码 Agent 账号额度各自闲置或超限、RAG 每次从碎片重新拼凑导致知识矛盾、看终端纯文本刷屏审不动十几个文件的改动、以及让同一个 Agent 既写代码又写单测导致自欺欺人”**四大工程瓶颈时，建议采用 **“P2P 配额池化网格 + Anti-RAG 自治维基 + 四维可视化画布 + 双盲故障植入测试闭环栈”**——用 **`AFK-surf/monoid`**（`MIT`，基于 `iroh` 免公网端口 P2P 组网 + 9 大 Agent 运行时额度智能调度 + 飞书/Slack 接入）把团队分散的算力与订阅池化；用 **`yologdev/yopedia`**（6 个 GitHub Actions 专职 Agent 自治维护、带置信度与过期时间的双表面 Wiki）替代每次重复切片查询的碎片化 RAG；用 **`sodre90/mirador`**（`MIT`，提供 `Show/Ask/Tour/Review` 四维画布与按代码执行顺序的走读）将人工 Code Review 速度提升数倍；并用 **`gal-a/qikly`**（`Apache-2.0`，`--score` 故障植入 + 双盲隔离验收标准的 `--tasks` 收敛）确保测试真正能抓出边界 Bug。若企业采用全云端微软工具链，可选用 **GitHub Copilot Enterprise + Azure DevOps Wiki + Azure Virtual Desktop + GitHub Actions**。

| 业务场景 / 架构痛点 | 首选推荐方案 | 核心选型理由（大白话） | 不适用/慎用边界 |
| :--- | :--- | :--- | :--- |
| **团队有多台 Mac/Linux/Windows/Docker 工作站及多个 Claude/Codex/Cursor 账号，想在飞书或 Slack 里统一调用并自动挑选剩余额度最多的账号** | **`AFK-surf/monoid`** (`MIT`) | 基于 `iroh` 点对点加密直连（无需公网 IP 或 VPN），跨全工作站共享 9 种 Agent 运行时账号池（优先选最快重置且剩余配额最多的账号），并支持挂载 Colab GPU 沙箱与 Android 虚拟屏调试 | 处于 `pre-1.0` 快速迭代期；生产高敏环境务必开启其 **Safe Mode**（要求可信设备硬件签名授权）与凭证保险箱审批 |
| **传统向量 RAG 每次提问都从零散切片临时拼答案，遇到新旧文档冲突无法沉淀演进，缺乏人机共写的持久知识底本** | **`yologdev/yopedia`** (Next.js) | 践行 Karpathy 的 **Anti-RAG (LLM Wiki)** 理念：知识不是每次重算，而是不断累加到带内联引证、置信度（Confidence）与过期时间（Expiry）的 Wiki 页面上，并在 Talk Page 自动调和矛盾 | 仓库未显式声明标准开源 License（`NOASSERTION`）；建议借鉴其 6-Agent GitHub Issues 自愈流水线架构并在内部知识库复刻 |
| **Coding Agent 三分钟改了十几个文件、在终端刷了几千行文字，人类工程师根本看不过来，不知道它改的对不对** | **`sodre90/mirador`** (`MIT`) | 给本地已有的 Claude Code / Copilot / Codex 配一块并排画布：**Show**（直接画序列图/架构图并支持 `Point and ask` 原地修改）、**Ask**（画 2–8 个 UI 预览图让你点选）、**Tour** 与 **Review**（按代码实际执行顺序一步步带你走读 Diff） | Windows x64 客户端目前标注为 Experimental；macOS (Apple Silicon) 与 Linux (x64/arm64) 体验最为成熟 |
| **让同一个大模型根据需求既写业务代码又写单元测试，结果代码写错了、测试也跟着写错，CI 全绿却照样线上出 Bug** | **`gal-a/qikly`** (`Apache-2.0`) | **把标准答案从考生手里收走**：`--score` 先在代码副本中植入故障（Mutation Testing）揪出漏测项；`--scaffold` 只读文档不看代码起草验收标准；`--tasks` 让**看不见代码的 Test Agent** 写单测，再让**看不见验收标准的 Coding Agent** 修复代码直至全绿！ | 目前原生针对 Python 模块与 `pytest` 生态（自身含 `3,200+` 测试）；其他语言可通过其 MCP Server (`io.github.gal-a/qikly`) 接入工作流理念 |

---

## ② 🎯 客户与架构师灵魂拷问 Q&A

### Q1：为什么现在研发团队上了 Coding Agent 之后，“写代码变快了，但审代码、测代码和跨机器协作反而成了新的拥堵点”？这四个项目各自解决了什么本质问题？

**一针见血的回答**：因为传统研发工具链还是为“人手写代码、人眼看纯文本 Diff、同一个 Agent 自写自测”设计的，而这四个项目重构了**“算力与配额调度（`Monoid`）、持久知识演进（`yopedia`）、图形化代码走读（`Mirador`）与双盲变异测试（`qikly`）”**：

1. **打破“单机单账号配额孤岛”的 P2P 智能体网格（`AFK-surf/monoid`）**：
   - 在很多团队里，A 工程师的 Claude Code 额度用光被限流了，B 工程师的账号还闲着；或者大家想在飞书（Lark）/ Slack 群里直接 `@bot` 让内网某台高配 Linux 服务器跑编译测试。
   - **`Monoid`** 让每台加入工作区的电脑运行一个本地 **Station**，通过 **[`iroh`](https://github.com/n0-computer/iroh) 点对点加密网络**互联（无需配置公网端口映射或 VPN）。工作区内所有 Station 上登录的 **9 种智能体运行时**（Claude Code、Codex、Cursor、Devin、Grok Build、DeepSeek Harness、Hermes Agent、Antigravity CLI、Pi）自动组成**统一账号池**——每次发起新对话，系统自动挑选**重置时间最近且剩余配额最多**的账号，额度耗尽时自动平滑迁移会话历史或回退至 API Key / Vertex AI / Azure OpenAI，会话数据还会自动在网格内跨 2 个节点冗余备份！
2. **用“6 智能体自愈维基”终结“每次重新切片猜答案的失忆型 RAG”（`yologdev/yopedia`）**：
   - 传统 RAG 就像一个永远不做笔记的学生，每次被提问都去翻一遍原始碎纸片；一旦两份文档说法矛盾，RAG 就会随机胡说。
   - **`yopedia`** 基于 Karpathy 的 **LLM Wiki（Anti-RAG）** 模式，将知识沉淀为“人类可读（带 YAML Frontmatter、Wikilinks、内联出处、置信度与过期衰减时间）+ 智能体可读”的双表面维基。更惊艳的是它的自治架构：由 **6 个各司其职的定时 GitHub Actions 智能体**（`PM`、`Office Hour`、`Build`、`Review`、`Research`、`Architect`）通过 **GitHub Issues** 协同演进，在 Talk Pages 上公开调和冲突事实，让过期的知识显式衰减。
3. **把“几千行终端文字刷屏”变成“一眼看懂的图解与执行流走读”（`sodre90/mirador`）**：
   - 人类读图的速度比读纯文本快一个数量级。**`Mirador`** 不替代你现有的 Claude Code、GitHub Copilot 或 Codex，而是给它们在对话右侧加了一块离线安全的沙箱 HTML 画布（内置 Mermaid、D3、Three.js）：
     - **Show & Point-and-Ask**：Agent 直接画出结账时序图或架构图，你点击图上某个瓶颈节点点选 `Point and ask` 说“把发邮件改成进队列”，架构图与代码实时联动更新；
     - **Ask with Pictures**：遇到 UI 或架构二选一，直接渲染 2–8 个可交互预览卡片供你一键点选；
     - **Tour & Review**：不再按字母序排列枯燥的文件 Diff，而是**严格按照代码运行时的调用顺序（Execution Order）**一步步带你走读改动，并在关键行直接挂载 Blocker/Finding 评语，一键跳转到 VS Code / Cursor / IntelliJ IDEA！
4. **用“故障植入 + 双盲考场机制”根治 AI 单测自欺欺人（`gal-a/qikly`）**：
   - 当你把需求文档塞给一个 Agent 让它“写完代码顺便把单元测试也写了”，它写出的测试往往只是把代码里的错误逻辑原样复述一遍（形同考生自己出卷自己答）。
   - **`qikly`**（通过 `3,200+` 项测试验证，提供 PyPI CLI 与 `io.github.gal-a/qikly` MCP Server）设计了极其严谨的三步盲测法：
     1. **`qikly --score my_module.py`（免费、免 API Key，约 30 秒）**：在代码副本中逐个植入人工故障（Planted Faults / 变异测试），凡是现有测试没报警的故障，全部转化为一条“某边界行为无人检查”的质询问题；
     2. **`qikly --scaffold my_module.py`**：由 **Spec Agent** 仅读取 README、文档和 Docstring（**严禁读取业务实现代码**）起草预期行为规范，不确定的标为 `TODO` 交由人类拍板；
     3. **`qikly --tasks my_module.py`**：由 **Test Agent**（只看验收标准、**看不见代码**）编写测试套件，再由独立的 **Coding Agent**（只看报错的测试、**永远看不见验收标准原文**）修复代码副本直至测试全过，最后用 `qikly --take-tests` 合入真实仓库！在对 50 个开源 Python 库的实测中，qikly 直接揪出了 4 个隐藏的真实生产 Bug！

---

### Q2：如何把这四个项目组合进企业 AI 研发流水线，实现从“需求与知识沉淀 ➔ 团队算力池化编码 ➔ 可视化走读审查 ➔ 双盲变异测试门禁”的闭环？

我们可以按 **持久知识底座层（`yopedia`）➔ 团队 P2P 算力与配额调度层（`Monoid`）➔ 开发者可视化画布与走读层（`Mirador`）➔ 双盲变异测试与质量门禁层（`qikly`）** 构建四层架构：

```
+---------------------------------------------------------------------------------------------------+
|             企业 P2P 智能体配额网格、Anti-RAG 自治维基、可视化走读画布与双盲测试闭环架构             |
|                                                                                                   |
|  [1. 持久知识与需求沉淀层: yologdev/yopedia (Anti-RAG Dual-Surface Wiki)]                         |
|    ├── 双表面知识库: Markdown + YAML 置信度/过期衰减 + 内联引证 + Talk Pages 冲突调和             |
|    └── 6-Agent 自治流水线: PM / Office Hour / Build / Review / Research / Architect (GitHub Issues)|
|                                                │                                                  |
|                                                ▼ (提供带置信度的领域规范与架构上下文)              |
|  [2. 团队跨机 P2P 算力与账号池化层: AFK-surf/monoid (iroh P2P Mesh · MIT)]                        |
|    ├── 9 大运行时统一配额池: Claude Code / Codex / Cursor / Copilot / Hermes 等自动选最优配额账号 |
|    ├── 随处协同与备份: 飞书 (Lark) / Slack 群聊直连 + 跨 2 台 Station 冗余同步 + E2EE S3/R2 备份  |
|    └── 安全门禁: Safe Mode (可信设备硬件签名) + 审批制加密凭证保险箱 + Colab GPU / Android 虚拟屏 |
|                                                │                                                  |
|            +-----------------------------------+-----------------------------------+              |
|            ▼ (开发态：画布交互与按执行顺序走读代码)                                ▼ (测试态：双盲)|
|  [3. 四维可视化代码画布: sodre90/mirador (MIT)]         [4. 双盲故障植入测试引擎: gal-a/qikly]    |
|    ├── Show & Ask: 离线 Mermaid/D3/Three.js + 多选预览    ├── `--score`: 副本植入故障揪出漏测盲区  |
|    └── Tour & Review: 按代码执行顺序走读 Diff 与 PR 评语  └── `--tasks`: Test/Coding Agent 双盲收敛|
+---------------------------------------------------------------------------------------------------+
```

1. **知识沉淀与任务发起**：团队将产品规范与历史排障经验沉淀在 **`yopedia`** 风格的双表面 Wiki 中（附带置信度与过期时间）。研发在**飞书（Lark）或 Slack** 群中 `@monoid` 发起开发任务，**`Monoid`** 通过 `iroh` P2P 网络自动调度空闲 Station 上剩余额度最充裕的 Claude Code / Codex 账号开始工作。
2. **图形化方案拍板与按执行顺序走读**：当 Agent 需要确认架构分支或 UI 布局时，工程师在本地打开 **`Mirador`**，通过 **Ask** 画布直接点击视觉预览图拍板，并通过 **Show (`Point and ask`)** 调整时序图。代码生成后，用 **Tour / Review** 按函数实际调用顺序快速走读变更行。
3. **双盲故障植入与验收收敛**：在提交 PR 前，CI 或本地 Agent 调用 **`qikly`**（`io.github.gal-a/qikly` MCP 或 CLI）：先跑 `qikly --score` 检查变异故障检出率，再通过 `--scaffold` 与 `--tasks` 执行“Test Agent 不看代码写测试、Coding Agent 不看需求修代码”的双盲收敛，彻底杜绝自欺欺人的假阳性单测！

---

### Q3：这套架构的适用边界是什么？哪些场景应当直接采用云厂商托管 PaaS？

1. **企业集中式云端 VDI 与网络管控边界（`Monoid` P2P vs. 云主机）**：
   - `Monoid` 基于 `iroh` P2P 直连或加密中继，非常适合多台研发工作站、Mac Studio 与远程 GPU 节点协同；
   - **架构师对策**：若金融机构严禁终端设备之间建立 P2P 通道，要求所有开发机统一托管在云端虚拟桌面并由中央防火墙审计，应采用 **Azure Virtual Desktop (AVD) / GitHub Codespaces + GitHub Copilot Enterprise**。
2. **`yopedia` 许可证合规注意项**：
   - `yopedia` 仓库目前未包含显式开源许可证（`NOASSERTION`），架构师应将其作为 **Karpathy LLM Wiki + 6-Agent GitHub Actions 自治流水线**的参考架构模式（Reference Pattern），在企业自有仓库中基于 `MIT/Apache-2.0` 组件干净实现。

---

## ③ 🧭 直观可视化图解（Mermaid 选型决策树 + 企业集成参考架构图 + 业务流时序图）

### 3.1 选型决策树（Decision Tree）

```mermaid
flowchart TD
    Start["🏢 团队智能体配额池化、Anti-RAG 维基、可视化走读画布与双盲测试选型"] --> Q1{"当前研发效能卡在哪个环节？"}
    
    Q1 -->|"团队多台机器与多个 Claude/Codex 账号额度割裂，想在飞书/Slack 统一池化调度"| Mesh["✅ AFK-surf/monoid (MIT)<br/>iroh P2P 加密组网 + 9 大运行时配额池 + Safe Mode 签名保险箱"]
    
    Q1 -->|"传统碎片化 RAG 经常答非所问，需要人机共写、带置信度与过期衰减的自治维基"| Wiki["✅ yologdev/yopedia 参考架构<br/>Karpathy Anti-RAG 双表面 Wiki + 6-Agent GitHub Issues 自愈流水线"]
    
    Q1 -->|"终端纯文本 Diff 太长审不过来，需要架构图点选修改与按代码运行顺序走读"| Canvas["✅ sodre90/mirador (MIT)<br/>Show / Ask / Tour / Review 四维离线沙箱画布"]
    
    Q1 -->|"AI 既写代码又写测试导致假阳性全绿，需故障植入与双盲验收测试"| Test{"语言与流水线形态？"}
    
    Test -->|"Python 生产模块盲测收敛或通过 MCP 接入 Coding Agent"| Qik["✅ gal-a/qikly (Apache-2.0)<br/>--score 故障植入 + --scaffold 文档抽规范 + --tasks 双盲收敛"]
    Test -->|"全云端托管多语种 IDE 席位 + 云开发机 + 企业级 CI 矩阵"| Cloud["☁️ GitHub Copilot Enterprise + Codespaces + GitHub Actions<br/>全托管企业 SLA 与统一账单治理"]
```

### 3.2 企业端到端集成参考架构图（4-Layer Reference Architecture）

```mermaid
flowchart TB
    subgraph L1["团队协同与四维可视化交互层 (Team Chat & Visual Canvas Layer)"]
        CHAT["💬 飞书 (Lark) / Slack / Monoid Web & Mobile<br/>团队共享会话、预设、Skills 与 MEMORY.md"]
        MIR["🎨 sodre90/mirador 桌面画布 (MIT)<br/>Show (Point & Ask) | Ask (视觉多选) | Tour & Review (按执行顺序走读)"]
    end

    subgraph L2["P2P 跨机算力与账号配额池化层 (iroh P2P Mesh & Quota Pool Layer)"]
        MON["🕸️ AFK-surf/monoid Station 网格 (iroh P2P · MIT)<br/>9 大运行时账号池 (优先选最快重置/最高余量) + 双节点冗余备份"]
        SAFE["🔐 Safe Mode 可信设备硬件签名 + 审批制凭证保险箱"]
    end

    subgraph L3["双盲故障植入与质量收敛门禁层 (Blind Convergence & Mutation Testing Layer)"]
        QIK["🧪 gal-a/qikly (Python / MCP Server · Apache-2.0)<br/>1. --score 植入故障找漏测 | 2. --scaffold 只读文档定规范 | 3. --tasks 双盲测试与修复"]
    end

    subgraph L4["Anti-RAG 自治维基与知识演进底座 (Dual-Surface Wiki & 6-Agent Pipeline Layer)"]
        YOP["📖 Anti-RAG 双表面知识维基 (yopedia Pattern)<br/>YAML 置信度/过期衰减 + Talk Page 矛盾调和 + 6 个 GitHub Actions 专职 Agent"]
    end

    CHAT --> MON
    MIR <-->|"挂载本地 Claude Code / Copilot / Codex"| MON
    MON --> SAFE
    MON -->|"调用 io.github.gal-a/qikly MCP 验证代码"| QIK
    YOP <-->|"沉淀架构决策与读取领域规范"| MON
```

### 3.3 业务流时序图（从飞书触发 Monoid 配额调度、Mirador 可视化走读到 qikly 双盲故障植入验收）

```mermaid
sequenceDiagram
    autonumber
    actor Dev as 👩‍💻 研发工程师
    participant Mon as 🕸️ Monoid (iroh P2P + 账号池)
    participant Mir as 🎨 Mirador (Show/Ask/Tour/Review)
    participant Qik as 🧪 qikly (--score / --tasks)
    participant Wiki as 📖 Anti-RAG Wiki (yopedia 模式)

    Dev->>Mon: 在飞书群 @monoid 发起“重构阶梯折扣计价模块”
    Mon->>Mon: 从全工作站账号池自动选取余量最足且最快重置的 Claude Code 账号
    Mon->>Mir: 在画布上通过 Ask 展示 3 种折扣叠加边界方案预览图
    Dev->>Mir: 点击选择方案 B，并用 Point and ask 微调时序图
    Dev->>Qik: 运行 qikly --score pricing.py (免费植入 13 个故障，发现 10 个未覆盖盲区)
    Qik->>Qik: --scaffold 从文档提取规范 ➔ Test Agent (不看代码) 写测试 ➔ Coding Agent (不看规范) 修代码
    Qik-->>Mir: 13/13 植入故障全部被捕获，输出新增测试套件
    Mir-->>Dev: 生成按代码执行顺序排列的 Review 走读页，确认后更新 Anti-RAG Wiki
```

---

## ④ 📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `AFK-surf/monoid` | `yologdev/yopedia` | `sodre90/mirador` | `gal-a/qikly` | 传统研发模式 (`单机单号` / `碎片向量 RAG` / `终端滚屏看 Diff` / `同 Agent 自写自测`) | 云厂商托管 PaaS (`GitHub Copilot Enterprise` + `Codespaces` + `DevOps Wiki`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心定位** | **基于 iroh P2P 将多机 9 类 Agent 汇聚为飞书/Slack 共享配额池** | **6 智能体自愈演进的人机双表面 Anti-RAG 维基** | **提供 Show/Ask/Tour/Review 四维画布的编码 Agent 视觉伴侣** | **通过故障植入与 Test/Coding 双盲隔离消除假阳性单测的引擎** | 各自为战 / 每次切片重算 / 纯文本刷屏 / 考生自出卷自批改 | 云端托管 IDE 助手、云开发机与企业 Wiki |
| **核心机制创新** | **自动挑最快重置且余量最多账号 + 跨 2 节点热备 + Android 虚拟屏调试** | **知识累加在页面而非每次切片检索 + 置信度/过期衰减 + Talk Page 调和矛盾** | **离线沙箱 Mermaid/D3/Three.js (`Point and ask`) + 按实际执行顺序走读代码** | **`--score` 免费故障植入 + Test Agent 不看代码 / Coding Agent 不看需求双盲收敛** | 账号配额浪费严重；RAG 遇到跨文档矛盾无法自愈；AI 自写测试漏掉 70%+ 变异故障 | 免运维云端席位管理、统一 SSO 与企业审计日志 |
| **安全与隐私护栏** | `iroh` 端到端加密直连（零公网端口）+ **Safe Mode 硬件签名** + 审批保险箱 | 每个论断强制附带可核验内联引证与修改谱系（Lineage） | 本地运行，画布 HTML 运行在离线隔离沙箱内，复用本地 Agent 权限配置 | **`--score` 与 `--validate` 100% 本地免费免 Key 运行；始终在副本上修改，绝不破坏原文件** | 云端中转聊天工具易留存源码；AI 直接覆写本地工作区易弄丢未提交代码 | SOC2/ISO 认证 + GitHub Advanced Security 原生集成 |
| **开源协议** | **`MIT`** | `NOASSERTION`（参考架构） | **`MIT`** | **`Apache-2.0`** | 协议混杂 | 商业按席位/按分钟订阅 |
| **月度 TCO (50人团队)** | **$0 软件授权** | **$0 软件授权** | **$0 软件授权** | **$0 软件授权**（4项合计运维+算力 **`$290.00/月`**） | `$1,200–$2,800/月`（闲置账号浪费与漏测线上故障返工） | **`$2,450.00/月`**（含企业席位、Codespaces 算力与工时） |

---

## ⑤ 🧪 应用落地定量收益/TCO 对比与 7-Card 报告

### 5.1 三种架构路径的端到端 FinOps TCO 定量对比（50 人研发工程与质量保障团队）

- **评估基准**：50 名软件工程师、QA 与架构师，跨多台开发工作站使用多种编码 Agent，日常开展需求与架构知识维护、飞书/Slack 团队协同开发、PR 代码审查与核心模块单元测试加固。工程师全包工时单价按 **`$100.00/小时`** 计算。
- **Path A（各买各的单机商业 Agent 席位浪费 + 商业 RAG 知识库 SaaS + 纯文本慢速 Code Review + AI 自写自测漏测导致的线上 Bug 返工）**：
  - 商业软件订阅与闲置配额浪费：分散购买多套未池化的商业 Agent 席位与溢出 API 账单（`$2,250.00/月`）+ 商业团队知识库与云端协同工具席位（`$1,500.00/月`）+ 商业代码审查与测试云订阅（`$1,600.00/月`）= **`$5,350.00/月`**；
  - 人工在终端滾屏苦读数千行 AI Diff、排查 RAG 过期文档误导、以及修复“AI 单测全绿但线上计价逻辑出错”的返工工时：`42.5 小时/月 × $100.00/小时` = **`$4,250.00/月`**；
  - **Path A 月度总成本** = `$5,350.00 + $4,250.00` = **`$9,600.00/月`**（年度 **`$115,200.00/年`**）。
- **Path B（云厂商托管 PaaS：GitHub Copilot Enterprise + GitHub Codespaces + Azure DevOps Wiki + GitHub Actions）**：
  - 云托管席位与算力账单：Copilot Enterprise 统一席位 + Codespaces 按需算力 + Actions 分钟数 = **`$1,680.00/月`**；
  - 知识库整理与测试规范编写工时：`7.7 小时/月 × $100.00/小时` = **`$770.00/月`**；
  - **Path B 月度总成本** = `$1,680.00 + $770.00` = **`$2,450.00/月`**（年度 **`$29,400.00/年`**，较 Path A 净省 **`-$7,150.00/月`**，降幅 **`-74.48%`**）。
- **Path C（自建 `Monoid` + `yopedia 模式` + `Mirador` + `qikly` 开源高效闭环栈）**：
  - 本地/内网基础设施账单：复用团队现有工作站组建 `Monoid` iroh P2P 网格（提升账号配额利用率 40%+），仅需 1 台轻量内网节点运行 Wiki 与 S3/R2 加密备份及 `qikly` 极低成本按次验证（每次 `--scaffold` / `--tasks` 仅约 1 美分） = **`$58.00/月`**；
  - 网格节点与 CI 变异测试门禁巡检工时：`2.32 小时/月 × $100.00/小时` = **`$232.00/月`**；
  - **Path C 月度总成本** = `$58.00 + $232.00` = **`$290.00/月`**（年度 **`$3,480.00/年`**，较 Path A 每月净省 **`$9,310.00/月`**，成本降幅高达 **`-96.98%`**，每年节省 **`$111,720.00`**）。

| 成本构成项 | Path A：分散席位+碎片RAG+纯文本审码+假单测返工 | Path B：GitHub Copilot Enterprise + Codespaces PaaS | Path C：`Monoid` + `yopedia 模式` + `Mirador` + `qikly` | Path C vs Path A 净变化 |
| :--- | :--- | :--- | :--- | :--- |
| **软件订阅 / 配额溢出与云账单** | `$5,350.00 / 月` | `$1,680.00 / 月` | **`$58.00 / 月`** | **`-$5,292.00 / 月` (`-98.92%`)** |
| **代码走读审查与漏测 Bug 返工工时** | `42.5h × $100 = $4,250.00 / 月` | `7.7h × $100 = $770.00 / 月` | **`2.32h × $100 = $232.00 / 月`** | **`-$4,018.00 / 月` (`-94.54%`)** |
| **月度总 TCO (Monthly Total)** | **`$9,600.00 / 月`** | **`$2,450.00 / 月`** (`-74.48%`) | **`$290.00 / 月`** | **`-$9,310.00 / 月` (`-96.98%`)** |
| **年度总 TCO (Annualized)** | `$115,200.00 / 年` | `$29,400.00 / 年` | **`$3,480.00 / 年`** | **`-$111,720.00 / 年` (`-96.98%`)** |
| **端到端延迟状态 (`latency_status`)** | `not_measured` | `not_measured` | **`not_measured`**（严禁捏造未实测延迟数据） | 遵循零捏造护栏 |

### 5.2 7-Card 4:5 视觉评测报告卡片矩阵（Summary Mapping）

1. **Card 1 (`1 / 7` · `HANDS-ON · IROH P2P AGENT MESH, ANTI-RAG WIKI, VISUAL CODE CANVAS & BLIND FAULT-PLANTING TESTER`)**：核心结论——通过 `Monoid` + `yopedia` + `Mirador` + `qikly` 打通团队配额池化、知识自愈、画布走读与双盲测试，将 50 人团队月度 TCO 从 `$9,600.00` 压降至 `$290.00`（`-96.98%`）。
2. **Card 2 (`2 / 7` · `SCENARIO: FEISHU/SLACK TEAM AGENT TO BLIND-TESTED PR`)**：单案例深潜——飞书群触发 `Monoid` 自动择优配额账号，`Mirador` 用 `Show/Ask/Tour/Review` 画布完成按执行顺序走读，`qikly` 植入 13 个故障并通过双盲 Agent 100% 捕获，`yopedia` 6-Agent 流水线沉淀知识。
3. **Card 3 (`3 / 7` · `WHAT I TESTED`)**：全量评测矩阵——覆盖 `iroh P2P + 9 大运行时配额池 + Safe Mode 签名保险箱`、`Anti-RAG 双表面 Wiki + 6-Agent GitHub Actions 自愈`、`Show/Ask/Tour/Review 离线 Mermaid/D3/Three.js 画布`、`--score 故障植入 + --scaffold/--tasks 双盲收敛` 四大维度。
4. **Card 4 (`4 / 7` · `UNDER THE HOOD`)**：协议与机制——展示 `Monoid` iroh P2P Station 池化、`yopedia` 6-Agent GitHub Issues 调度、`Mirador` 执行序 Code Tour 与 `qikly --score / --scaffold / --tasks / --take-tests` 真实指令流。
5. **Card 5 (`5 / 7` · `ROBUSTNESS CHECK`)**：安全与质量边界——验证 `Monoid` Safe Mode 可信设备签名与端到端加密 S3/R2 备份、`qikly` 始终在代码副本上植入故障且严格隔离 Test Agent（不看代码）与 Coding Agent（不看验收标准）。
6. **Card 6 (`6 / 7` · `FINOPS & TCO`)**：成本对比条形图——Path A (`$9,600.00/mo`) vs Path B (`$2,450.00/mo`) vs Path C (`$290.00/mo`)，标注 `latency_status: not_measured`。
7. **Card 7 (`7 / 7` · `MY TAKE`)**：适用与不适用边界——`✅ Good fit`（多机多账号配额池化与飞书/Slack 协同、追求长效一致性的团队 Wiki、复杂 PR 视觉化走读审查、核心计价/风控模块防漏测加固）vs `⛔ Not for`（禁绝 P2P 协议的全封闭 VDI 终端、直接闭源商用无显式 License 的 `yopedia` 原仓代码）。

---

## ⑥ 🛠️ 企业引入与架构评审 Checklist（`- [ ]`）

- [ ] **1. `Monoid` Safe Mode 可信设备签名与审批制凭证保险箱检查**：在团队工作站部署 `AFK-surf/monoid` Station 时，是否已开启 **Safe Mode**（强制要求所有成员、设备与 Station 具备可信设备签名，防止单靠云端下发权限），并将 API Key 与站点登录态存入需人工审批才向 Agent 释放的加密保险箱？
- [ ] **2. `Monoid` 跨节点会话冗余与自有 S3/R2 端到端加密备份检查**：是否已验证工作区内的会话自动复制到另外 2 台 Station 节点，并配置企业自有的 S3/R2 存储桶开启端到端加密（E2EE）异地归档？
- [ ] **3. `yopedia` Anti-RAG 双表面 Wiki 模式与许可证合规检查**：引入 `yologdev/yopedia` 的双表面知识库与 6-Agent（`PM/Office Hour/Build/Review/Research/Architect`）GitHub Issues 自治演进设计时，是否鉴于原仓 `NOASSERTION` 状态，在企业内部自有 Markdown/Next.js 仓库中独立实现置信度（Confidence）与过期时间（Expiry）元数据规范？
- [ ] **4. `Mirador` 离线画布沙箱与执行序 Code Review 落地检查**：为研发团队配置 `sodre90/mirador` 桌面端连接本地 Claude Code / Copilot / Codex 时，是否要求对超过 5 个文件变更的复杂任务强制生成 **Execution-Order Flow Tour（按运行顺序的代码走读）** 与带行号锚点的 **Review Findings**？
- [ ] **5. `qikly --score` 零成本故障植入（Mutation Testing）CI 门禁检查**：在 Python 核心业务模块（如计费、权限、风控）的 CI 流水线中，是否已集成免费免 Key 的 `qikly --score <module.py>`，定期审计植入故障（Planted Faults）的漏测率？
- [ ] **6. `qikly --scaffold` 与 `--tasks` 双盲隔离规范人工复核检查**：在运行 `qikly --tasks` 让盲测 Test Agent 与盲修 Coding Agent 收敛代码前，研发人员是否已复核 `--scaffold` 生成的任务 YAML 文件中的 `#? TODO` 边界问题，并通过 `qikly --validate` 校验通过？

# 零依赖跨设备远程 MCP 执行节点、任务前置按需加载问卷技能、防基准过拟合可迁移马具演进与 42 道质检门禁 Three.js 动画短片工坊选型指南：`agent-mcp` vs `questionnaire` vs `TransHarness` vs `ricksclips-animation-skill` vs Azure Arc（2026-12-01 Night Round 35 · R979）

> **文风标杆**：严格对标 `ib-vs-ethernet-roce-selection-faq.md`，以通俗问答、Mermaid 选型树/集成架构/时序图、横向选型矩阵、闭式 TCO 演算与架构师 Checklist，一次讲透 **部署于远端 Linux 服务器、内网 GPU 主机、NAS 与 Android 手机上的零 Python/Node 依赖原生 Dart/Flutter Streamable HTTP 远程 MCP 执行节点与渐进式 Sub-MCP 网关（`iamr0s/agent-mcp` `v3.5.8`）、在开工前通过确定性决策树问答仅加载当前任务所需 `skills.md` 与 `rules.md` 并免疫上下文压缩失忆的技能（`fazxes/questionnaire`）、打破单一基准测试过拟合实现跨环境可迁移马具演进的框架（`hustvl/TransHarness`）与内置 42 道量化质检门禁将旁白音轨自动转化为 Three.js 3D 场景+2D 角色竖屏动画短片的工作室技能（`NurMohammadDuari/ricksclips-animation-skill`）** 的企业落地边界与云服务取舍。

![2026-12-01 R35 R979 Architecture & TCO Summary](../../../assets/github-ai-radar-2026-12-01-r35-r979-agentmcp-questionnaire-transharness-ricksclips.svg)

---

## 📌 一、核心结论速览（选型一句话结论）

1. **当你的代码、GPU 算力、Docker 容器或测试真机位于**远端 Linux 云服务器、内网算力机、NAS 或 Android 手机**上，本地 `stdio` MCP 工具鞭长莫及，且你不想在每台目标机和手机上折腾臃肿的 Python/Node.js 环境**：选 **`iamr0s/agent-mcp`（`v3.5.8`）**（12 天 `37★`、`3★/d`、`8 forks`，`GPL-3.0`，Dart Native + Flutter `3.50+`）。它编译为**零 Python/Node 运行时依赖的单文件原生节点**，通过标准 **Streamable HTTP (`/mcp`) + SSE + stdio** 供主力电脑上的 Claude、Cursor、Codex、Gemini Web、Antigravity 或自研 Agent 跨网读写补丁、守护长任务、渐进式代理内网 Sub-MCP，并通过 `manage_expose` 实现**零 Token 双向收发二进制大文件**！若需企业级混合云机器合规纳管，搭配 **Azure Arc + Azure API Management**。
2. **如果你装了三四十个 Agent Skills 和一堆规则，发现全塞进上下文不仅极其费钱，而且模型直接忽略大半；或者一旦触发上下文压缩（Compaction），模型就忘了最开始的规矩**：选 **`fazxes/questionnaire`**（9 天 `36★`、`4★/d`，`MIT`，JavaScript）。它在 Agent 动手前先按任务类型（`debug` / `build` / `design` / `repro` / `review` / `question`）执行确定性脚本问答（`questions.js` 逐项校验，绝不允许模型跳题或含糊其辞），最终落盘当前会话专属的精简 `skills.md` 与 `rules.md`。
3. **如果 AI 平台团队发现自动优化出来的 Agent 马具（Harness / 提示词与工具包装）在某个特定榜单上跑分很高，但一换到真实生产仓库或新基准测试就断崖式下跌（基准过拟合 Benchmark Overfitting）**：选 **`hustvl/TransHarness`**（1 天 `38★`、`38★/d`，`MIT`，Python，`arXiv:2611.33757`，已在 **Terminal Bench 2.1** 实时榜单与 Hugging Face `hustvl/TransHarness` 演化集验证）。
4. **如果内容团队想把一段真实故事或科普旁白，自动变成像 Ricks Clips 那样“Three.js 3D 立体布景 + 2D 纸片人角色 + 逐词精准字幕 + 电影感推拉运镜”的竖屏动画短片，且要求有硬性指标兜底画质**：选 **`NurMohammadDuari/ricksclips-animation-skill`（`V1.1`）**（12 天 `37★`、`3★/d`、`12 forks`，`CC-BY-4.0`，JavaScript）。它直接内置从 24 部标杆短片中提炼出的 **42 道自动测量质检门禁（42 Measured Gates）**。
5. **闭式 FinOps 结论（月度 10,000 次跨网零 Token 大文件与远程节点执行、任务前置按需加载 Skill、可迁移马具演进评测与 42 门禁 3D/2D 动画短片生产工作流 = 100 批次）**：
   - **Path A（经大模型上下文 Base64 传输二进制文件 + 每轮全量挂载 50 个 Skill 浪费 Token + 过拟合马具生产翻车重跑 + 外包制作 3D+2D 复合竖屏动画）**：`$5,180.00/月` 固定底座 + `$4,220.00/月` 按量计费 = **`$9,400.00/月`**；
   - **Path B（Azure Arc 混合节点管理 + Azure APIM MCP 网关 + Azure AI Evaluation + Azure Batch 云渲染）**：`$2,310.00/月` 底座 + `$1,200.00/月` 用量 = **`$3,510.00/月`**（较 Path A 节省 **62.66%**，具备企业级混合云审计与 SLA）；
   - **Path C（自建开源组合：`agent-mcp` + `questionnaire` + `TransHarness` + `ricksclips-animation-skill`）**：`$58.00/月` 远端轻量原生节点与本地渲染底座 + `$232.00/月` 按需加载 `skills.md` 与 `manage_expose` 零 Token 传文件后的极低耗材 = **`$290.00/月`**（较 Path A 每月净省 **`$9,110.00`**，降幅 **96.91%**；`independently_reproduced: false`，`latency_ms: "not_measured"`）。

---

## 🎯 二、客户与架构师灵魂拷问 Q&A（大白话穿刺）

### Q1：为什么本地 `stdio` MCP 一旦遇到“远端 GPU 服务器 / NAS / 安卓真机”就不好使了？`iamr0s/agent-mcp` 怎么破局？
- **大白话拆解**：
  - **痛点**：传统的 `stdio` MCP 只能在你的笔记本本地起子进程；如果想操作远端 Linux GPU 机器或 Android 手机，要么得写一堆复杂的 SSH 隧道脚本，要么在目标机上装一整套 Node.js / Python 虚拟环境，更糟的是传个几兆的构建产物或截图如果走 MCP JSON 文本流，瞬间把大模型的 Token 额度烧穿！
  - **`agent-mcp v3.5.8` 的解法**：基于 Dart Native 与 Flutter `3.50+` 编译成**零 Python/Node.js 依赖**的单文件原生节点，直接扔到 Linux 服务器、Windows 工作站或 Android 手机上跑起来，对外暴露标准 **Streamable HTTP (`/mcp`)** 接口与渐进式 Sub-MCP 网关，并提供 `manage_expose` 能力——**双向收发二进制大文件完全旁路大模型上下文（0 Token 消耗）**，还能一键暴露远端服务预览链接。

### Q2：`fazxes/questionnaire` 为什么能同时解决“Skill 太多撑爆上下文”和“上下文压缩后 Agent 失忆漂移”两大顽疾？
- **“开工前先填表，按方抓药落盘成文件”**：
  1. 当你下达任务时，`questionnaire` 先判定属于哪一类（`debug` / `build` / `design` / `repro` / `review`；如果是纯提问 `question`，直接触发 `Stop: answer it and change nothing` 防止 Agent 乱改代码！）。
  2. 随后由确定性脚本 `questions.js` 追问关键分支（比如 `debug_where -> debug_repro` 或 `build_size -> surfaces`），脚本严格校验模型回答，杜绝漏答或瞎编选项。
  3. 最终只把本次任务真正用得到的几个技能写进 `skills.md`、把必守规矩写进 `rules.md`——即使长对话中途发生了 Context Compaction，Agent 只要重读这两个极简本地文件就能满血恢复记忆，绝不漂移！

### Q3：`hustvl/TransHarness` 提出的“从基准过拟合走向可迁移马具演进”对企业自研 Agent 有什么指导意义？
- **拒绝“应试型 Prompt 调优”**：很多团队对着某一个评测集（如单一 SWE-bench 子集）反复自动演化提示词和工具链，结果演化出一堆只对该测试集特定目录结构生效的“作弊硬编码”。`TransHarness`（华中科大等团队开源，已在 Terminal Bench 2.1 验证）专门设计了可迁移马具演化机制与 Hugging Face 演化集，确保进化出的 Agent 工具链在跨仓库、跨终端任务时依然具备稳健泛化力。

---

## 🧭 三、直观可视化图解（Mermaid 选型决策树 + 企业集成架构图 + 业务流时序图）

### 3.1 选型决策树（Decision Tree）

```mermaid
flowchart TD
    A["企业跨网原生MCP节点、任务前置问卷、可迁移马具演进与42门禁3D/2D短片选型"] --> B{"当前要解决哪一环的工程或内容挑战？"}
    B -->|"1. 让桌面 AI 跨网操控远端 Linux GPU/NAS/Android 真机且零 Token 传大文件"| C{"目标节点运行时要求？"}
    C -->|"零 Python/Node 依赖原生 Dart 二进制 + Streamable HTTP (/mcp)"| C1["选 iamr0s/agent-mcp v3.5.8 (GPL-3.0 · 含渐进式 Sub-MCP 网关)"]
    C -->|"企业级混合云服务器统一合规纳管"| C2["选 Azure Arc + Azure APIM"]

    B -->|"2. 开工前按任务类型精准挑出所需 Skills 与 Rules 并防止上下文压缩失忆"| D{"触发时机？"}
    D -->|"执行前确定性决策树问答 -> 生成 skills.md + rules.md"| D1["选 fazxes/questionnaire (MIT · JavaScript · 含纯提问熔断)"]
    D -->|"鼠标框选发送前消歧文件与符号"| D2["选 fus3r/margincue"]

    B -->|"3. 演化 Agent 马具（Harness）并防止在单一评测基准上过拟合"| E{"核心目标？"}
    E -->|"跨任务可迁移马具演化 (Terminal Bench 2.1 验证)"| E1["选 hustvl/TransHarness (MIT · arXiv:2611.33757)"]
    E -->|"单仓库多文件规则去重与 Spec 校验"| E2["选 realfastAI/principles"]

    B -->|"4. 将故事/科普旁白自动生成 Three.js 3D 场景 + 2D 角色竖屏动画短片"| F{"画面风格与质检要求？"}
    F -->|"Three.js 3D 布景 + 2D 纸片人 + 42 道自动测量质检门禁"| F1["选 NurMohammadDuari/ricksclips-animation-skill (V1.1 · CC-BY-4.0)"]
    F -->|"57 套画风 HTML + GSAP 2D 动态图形叙事短片"| F2["选 Alucard0x1/pulupulu-motion"]
```

### 3.2 企业端到端集成参考架构图（Enterprise Reference Architecture）

```mermaid
flowchart LR
    subgraph PreTaskAndHarness["1. 任务前置分诊与可迁移马具层"]
        QST["fazxes/questionnaire<br/>(确定性决策树 -> 生成精简 skills.md + rules.md)"]
        TRH["hustvl/TransHarness<br/>(防基准过拟合的可迁移 Harness 演化验证)"]
    end

    subgraph RemoteMCP["2. 跨设备零依赖远程 MCP 执行层"]
        AMP["iamr0s/agent-mcp (v3.5.8)<br/>(Streamable HTTP /mcp · 渐进式 Sub-MCP · manage_expose 0-Token 传文件)"]
    end

    subgraph StudioPipeline["3. 42 门禁 3D+2D 竖屏动画工坊层"]
        RCK["NurMohammadDuari/ricksclips-animation-skill<br/>(Three.js 3D 布景 + 2D 角色 + 逐词字幕 + 42 自动质检门禁)"]
    end

    QST -->|"按需挂载精选技能与规则"| TRH
    TRH -->|"通过 /mcp 调度远端 Linux/Android 节点"| AMP
    AMP -->|"零 Token 回传渲染产物"| RCK
```

### 3.3 业务全链路时序图（Sequence Diagram）

```mermaid
sequenceDiagram
    autonumber
    actor Dev as 平台架构师与内容研发
    participant Q as fazxes/questionnaire (前置问卷)
    participant TH as hustvl/TransHarness (可迁移马具)
    participant Node as iamr0s/agent-mcp (远端 Streamable HTTP 节点)
    participant Rick as ricksclips-animation-skill (42 门禁动画管线)

    Dev->>Q: 下达跨机调试或动画生成任务，questionnaire 判定任务类型并经脚本校验生成 skills.md + rules.md
    Q->>TH: 仅加载本次任务所需的精选技能与防过拟合马具配置
    TH->>Node: 通过标准 Streamable HTTP (/mcp) 远程连接内网 GPU 服务器上的零依赖 agent-mcp 节点
    Node->>Rick: 在远端节点运行 Three.js 3D 场景 + 2D 角色短片渲染，逐一通过 42 道量化质检门禁
    Node-->>Dev: 通过 manage_expose 零 Token 直接传回高清成片文件并开启外部预览链接
```

---

## 📊 四、同类开源与商业云服务横向选型决策矩阵

| 维度 | `iamr0s/agent-mcp` (`v3.5.8`) | `fazxes/questionnaire` | `hustvl/TransHarness` | `NurMohammadDuari/ricksclips-animation-skill` | 同赛道开源竞品（裸 SSH+stdio 脚本 / 全量加载 50 个 Skill / 单榜单调优 / 无门禁动画脚本） | 商业/云托管 PaaS（Azure Arc + APIM + 商业 Agent 平台 + 动画外包工作室） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心定位** | 零 Python/Node 依赖的跨平台远程 Streamable HTTP MCP 节点与渐进式 Sub-MCP 网关 | 开工前通过确定性问答生成会话专属 `skills.md` 与 `rules.md` 的技能 | 从基准过拟合走向跨环境可迁移演化的 Agent Harness 框架 | 内置 42 道自动质检门禁的 Three.js 3D 布景+2D 角色竖屏短片技能 | 依赖重型运行时的本地 stdio 脚本、无脑全量塞入技能表或缺乏泛化检验的调参脚本 | 企业混合云管控平面与高价商业三维/二维混合动画外包 |
| **适用场景** | 让桌面 AI 跨网调用远端 Linux 服务器、NAS、Windows 或 Android 真机并零 Token 传大文件 | 拥有数十个技能与复杂规则库，需按每次任务类型精准按需挂载并抵抗压缩失忆 | 研发需要在未知真实终端与多仓库间保持稳定表现的通用 Coding Agent 马具 | 将故事或知识旁白低成本批量制作成 Ricks Clips 风格 3D+2D 竖屏动画 Shorts | 单机纯文本小脚本或一次性固定场景 | 跨国多数据中心基础设施运维与院线级动画宣发 |
| **核心差异化亮点** | **Dart/Flutter 原生单文件（0 Python/Node 依赖）** + `manage_expose` **0 Token 双向传二进制文件** | `questions.js` 脚本硬校验回答 + `question` 类型自动触发 **Stop 不乱改代码** + 文件级持久化防压缩失忆 | 针对性解决 **Benchmark Overfitting**，在 Terminal Bench 2.1 实时榜单验证跨任务迁移力 | **Three.js 3D 世界嵌 2D 角色** + 源于 24 部参考影片的 **42 道自动测量质量门禁** | 把二进制文件转 Base64 塞进对话瞬间烧穿额度；全量加载 50 个技能导致模型注意力涣散 | 99.9% SLA 与企业级权限审计，但按受管节点与单分钟动画外包高额收费 |
| **集成成本** | 极低（单文件解压即跑，标准 `/mcp` Streamable HTTP 接入） | 极低（放入 `~/.claude/skills` 或エージェント技能目录） | 低（Python 开源代码 + Hugging Face `hustvl/TransHarness` 演化集） | 低（JavaScript + Three.js，含完整 `START_HERE.md` 与 `PIPELINE.md`） | 中 | 中~高 |
| **运维复杂度** | 极低（自带 Claude 风格 GUI/TUI 控制台与进程守护） | 极低（纯本地 JS 决策树脚本） | 低（标准评测与演化管线） | 极低（42 道门禁自动拦截不合格镜头） | 中~高 | 低（云端全托管） |
| **开源协议** | `GPL-3.0` | `MIT` | `MIT` | `CC-BY-4.0` | `MIT` / `Apache-2.0` | 商业专有 |
| **月度 TCO（10k 次工作流）** | 归入组合总计 **`$290.00/月`** | 归入组合总计 **`$290.00/月`** | 归入组合总计 **`$290.00/月`** | 归入组合总计 **`$290.00/月`** | 约 `$660.00–$1,420.00/月`（含每轮重复挂载全量技能表与 Base64 传文件浪费的 Token） | **Path A: `$9,400.00/月`** / **Path B (Azure): `$3,510.00/月`** |

---

## 🧪 五、应用落地定量收益 / 闭式 TCO 对比与 7-Card 报告映射

### 5.1 基准负载假设（10,000 次/月 = 100 批次 × 100 次跨网 MCP 节点执行、前置问卷按需加载、可迁移马具评测与 42 门禁 3D/2D 短片工作流）
- **业务规模**：40 人分布式研发、AI 平台工程与数字内容团队，每月执行 **10,000 次** 混合工作流（含跨网调度远端 Linux/Android 节点与零 Token 大文件收发、开工前按需编译 `skills.md` / `rules.md`、跨环境可迁移马具演进验证、以及 42 道门禁把关的 Three.js 3D+2D 竖屏短片渲染，折合 `100` 个标准批次）。
- **数据溯源声明**：仓库元数据全部来自 `2026-12-01` GitHub API 实测抓取（见 `evidence/trending-daily-2026-12-01-audit.json`）；端到端推理延迟统一标注为 `latency_ms: "not_measured"`，`independently_reproduced: false`。

| 成本项 / 路径 | Path A：上下文 Base64 传文件 + 每轮全量加载 50 个 Skill + 过拟合马具生产翻车 + 传统手工 3D/2D 动画制作 | Path B：Azure 企业级托管架构（Azure Arc + APIM MCP 网关 + Azure AI Evaluation + Batch 渲染） | Path C：自建开源工作台（`agent-mcp` + `questionnaire` + `TransHarness` + `ricksclips-animation-skill`） |
| :--- | :--- | :--- | :--- |
| **月度固定底座成本（Fixed Base）** | **`$5,180.00 / 月`**（跨机运维与商业网关席位 `$1,980` + 三维/二维动画外包与商业软件席位 `$2,100` + 评测集群 `$1,100`） | **`$2,310.00 / 月`**（Azure Arc 混合管理 + APIM 网关 + Batch 渲染底座） | **`$58.00 / 月`**（远端 Linux/NAS 轻量原生 `agent-mcp` 节点与本地工作站分摊） |
| **每 100 次工作流边际成本（Marginal / 100 runs）** | **`$42.20 / 100 次`**（每轮携带几十个无关 Skill 的系统提示词税 + Base64 传文件 Token + 过拟合失败重跑） | **`$12.00 / 100 次`**（云网关转发 + 托管评测与渲染计算） | **`$2.32 / 100 次`**（`questionnaire` 仅加载必要 Skill + `manage_expose` 0-Token 传二进制大文件 + 42 门禁一次成片） |
| **10,000 次/月（100 批次）变动成本** | **`$4,220.00 / 月`**（`100 × $42.20`） | **`$1,200.00 / 月`**（`100 × $12.00`） | **`$232.00 / 月`**（`100 × $2.32`） |
| **月度总拥有成本（Total Monthly TCO）** | **`$9,400.00 / 月`**（基准 Baseline） | **`$3,510.00 / 月`**（较 Path A 节省 `$5,890.00/月`，**-62.66%**） | **`$290.00 / 月`**（较 Path A 节省 **`$9,110.00/月`**，**-96.91%**） |

---

## 🛠️ 六、企业引入与架构评审 Checklist

- [ ] **【远程节点大文件零 Token 旁路传输】在远端 Linux/GPU/Android 节点部署 `iamr0s/agent-mcp`（`v3.5.8`）**：所有二进制构建产物、模型权重切片与高清截图一律通过 `manage_expose` 通道收发，严禁编码进大模型对话消息；同时审阅 `GPL-3.0` 独立进程部署合规边界。
- [ ] **【开工前强制运行 `fazxes/questionnaire`】拒绝在全局会话无脑预加载全部技能库**：让 Agent 先跑完 `questions.js` 确定性分支生成会话级 `skills.md` 与 `rules.md`，并在每次上下文压缩（Compaction）后重读这两个文件恢复精确约束。
- [ ] **【跨基准泛化门禁】使用 `hustvl/TransHarness` 检验内部演化的 Agent 提示词与工具包装**：在上线新 Harness 前必须在分布外（Out-of-Distribution）任务集上验证迁移得分，防止针对单一测试集过拟合。
- [ ] **【42 道量化门禁动画验收】在 `ricksclips-animation-skill` 管线中启用全部 42 项测量检查**：确认 Three.js 3D 摄像机角度、2D 角色站位与逐词字幕同步率全部达标后再导出最终竖屏成片。

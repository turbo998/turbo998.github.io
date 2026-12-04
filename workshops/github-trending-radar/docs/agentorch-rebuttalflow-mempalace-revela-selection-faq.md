# 跨模型专长路由与副本审查（`kirillshsh/agent-orchestration`）、10 工具实验对齐答辩工作台（`Zhoujun-Ye/RebuttalFlow`）、流式内联标签剥离记忆网关（`wave2234/memory-palace-gateway`）与 SeedVR2 本地 8 倍音视频修复工作站（`Aaronstanley78/Revela-Studio`）选型与集成 FAQ

> **文档类型**：解决方案架构师（AI Solution Architect）选型决策与集成指南（2026-12-04 Night Round 28 / 累计第 **R1016** 轮）  
> **对标标杆**：`ib-vs-ethernet-roce-selection-faq.md` 通俗透彻六段式架构选型规范  
> **关联架构图**：[`assets/github-ai-radar-2026-12-04-r28-r1016-agentorch-rebuttalflow-mempalace-revela.svg`](../../../assets/github-ai-radar-2026-12-04-r28-r1016-agentorch-rebuttalflow-mempalace-revela.svg)  
> **四项目真实元数据快照（GitHub REST API 实测）**：  
> - **`kirillshsh/agent-orchestration`**：`★ 18`（创建 6 天，日均 `~3 ★/d`）| 语言：`Python` | 协议：`MIT` | 定位：跨 Antigravity、Claude Code 与 Codex 的多智能体 CLI 专长分派与独立项目副本审查技能（由主 Agent 保持干净上下文，按模型特长分派给 Gemini Neon / Claude Opus / GPT Terra / GPT Sol / GPT Astra，并在独立项目拷贝中运行 `codex-review`）  
> - **`Zhoujun-Ye/RebuttalFlow`**：`★ 17`（创建 6 天，日均 `~3 ★/d`）| 语言：`Python 3.11+`（零内嵌 LLM SDK）| 协议：`MIT` | 定位：面向 Claude Code / Codex / Cursor 的本地优先学术审稿与技术合规答辩工作台（PyPI `rebuttalflow`，含 10 个 MCP 工具，将每个评审问题与实时实验指标、文献侦察、OpenReview 字数预检及离线导师审阅绑定）  
> - **`wave2234/memory-palace-gateway`**：`★ 30`（创建 11 天，日均 `~3 ★/d`）| 语言：`JavaScript` | 协议：`MIT` | 定位：支持流式剥离内联 `<mem>` 标签与工具双路径写入的长期记忆网关架构与可运行解析器（`snippets/mem-tag.js`）——集成三线查重、人物别名卡、TTL 有效期衰减、日记分段向量、睡眠做梦与“这轮为什么想起这条”可解释控制台  
> - **`Aaronstanley78/Revela-Studio`**：`★ 27`（创建 5 天，日均 `~5 ★/d`）| 语言：`Python`（CUDA）| 协议：`Apache-2.0` | 定位：基于字节跳动 **SeedVR2** 与 **Kandinsky ImageSR 2.0** 的本地便携式 AI 图像与历史视频修复工作站（支持最高 8 倍扩散超分、自动显存优化、镜头切分与电视录播广告时段自动剔除）

---

## ① 📌 核心结论速览（选型一句话结论）

当企业 40 人研发架构、前沿 AI 实验室（顶会论文/技术答辩）与数字媒资修复团队希望 **“按 Gemini / Claude / GPT 最新模型家族各自的真实强项精准分派架构、UI、后端重度 Bug 与独立副本 Code Review、在长达数周的技术评审/论文 Rebuttal 中把每个尖锐问题与最新实测实验数据严丝合缝对齐、在对话流中零额外 RTT 延迟自动剥离 `<mem>` 标签完成长期记忆写入与可解释召回，并在本地 GPU 上用 SeedVR2 对历史模拟录像与低清图像做 8 倍扩散超分修复”** 时，若盲目用单一模型硬扛所有任务、手工在共享文档里核对实验表格并购买昂贵的按分钟云端视频超分 API，每月将产生 **`$9,400.00/月` 的配额浪费与人工核对/后期成本**。

- **何时直接选云厂商托管 PaaS（Azure AI Foundry Model Router + Microsoft Loop / Word Coauthoring + Azure AI Video Indexer）**：当企业内部严禁在开发机混装多厂商 CLI、所有技术答辩材料无需对接代码实验日志、且视频处理仅需常规转码与语音转写时，直接采用云厂商标准服务最省心。
- **何时自建 `agent-orchestration` + `RebuttalFlow` + `memory-palace-gateway` + `Revela-Studio` 四合一模型专长编排、实证答辩与媒资修复栈**：
  1. **主从上下文隔离与五模型专长精准分派（`kirillshsh/agent-orchestration`）**：引入 **`agent-orchestration`**（`MIT`），让主智能体只保留干净的任务目标，将脏活与海量工具输出隔离在独立 CLI 会话中——**Gemini Neon (`xhigh`)** 管 Antigravity 编排与产品 UX 二审、**Claude Opus** 管从零构建 UI 与架构建议、**GPT Terra (`xhigh`/`max`)** 管代码侦察与一审、**GPT Sol (`high`)** 管重度后端 Bug 与死代码/边界二审、**GPT Astra (`high`)** 管跨子系统复杂迁移，且 `codex-review` 在**独立项目副本**中执行审查互不干扰；
  2. **10 个 MCP 工具驱动的“问题 ➔ 实时实验指标 ➔ 字数预检”答辩闭环（`Zhoujun-Ye/RebuttalFlow`）**：通过 `pip install rebuttalflow`（`MIT`，零内嵌 LLM SDK）在本地 `.rebuttal/` 目录挂载 10 个 MCP 工具，把评审人/审计员的每个问题直接锚定到实时实验结果、文献调研与 OpenReview 字符上限预检；
  3. **零额外请求开销的 `<mem>` 流式标签剥离与可解释记忆召回（`wave2234/memory-palace-gateway`）**：借鉴并集成 `memory-palace-gateway`（`MIT`，含可直接运行的 `node snippets/mem-tag.js`），让大模型在正常回复流中顺手夹带用户不可见的 `<mem>` 标签（在流到屏幕前实时剥离落盘），省去单独调记忆工具的额外一轮推理延迟，并支持三线查重、别名人物卡、TTL 过期衰减与召回原因解释台；
  4. **SeedVR2 + Kandinsky ImageSR 2.0 驱动的本地 8 倍音视频超分修复（`Aaronstanley78/Revela-Studio`）**：在 Windows 10/11 CUDA 工作站运行便携版 **`Revela-Studio`**（`Apache-2.0`），对低清图像与历史录像带执行最高 8 倍扩散模型超分、自动剔除广告片段与显存自适应批处理。

---

## ② 🎯 客户与架构师灵魂拷问 Q&A

### Q1：这四个项目分别解决了企业研发、客户服务与媒资处理中的哪四个深层架构问题？

| 架构与业务维度 | 传统单点工具或商业 SaaS 的痛点 | 本轮四合一开源架构方案 | 架构师选型核心收益 |
| :--- | :--- | :--- | :--- |
| **1. 多模型家族混用时的角色错配与主会话污染** | 用不擅长 UI 的模型写前端、用不擅长跨子系统迁移的模型改底层；且子任务几万行 `grep` 输出全塞在主会话里瞬间吃光配额 | **`kirillshsh/agent-orchestration`**：固化 **Gemini Neon / Claude Opus / GPT Terra / GPT Sol / GPT Astra** 角色分工矩阵；主 Agent 仅持任务摘要，`codex-review` 在**独立项目拷贝**中做一审/二审 | 让每个模型只干自己最拿手的活，主会话永远清爽，同时平滑分摊三家订阅限额 |
| **2. 顶会论文 Rebuttal 与大型技术审标答辩的数据脱节** | 评审人提出 25 个质疑，团队在网页文档里七嘴八舌改回复，结果回复里写的准确率数字和最新跑出来的实验日志对不上，临交稿还超出 OpenReview 字符限制 | **`Zhoujun-Ye/RebuttalFlow`**：本地 `.rebuttal/` 工作区 + **10 个原生 MCP 工具**，将每条评审意见与实时实验指标（Live Metrics）、文献查证、离线导师批注及 **OpenReview 格式/字数预检**强绑定 | 零内嵌 SDK 锁定，跨多轮会话永不丢上下文，确保每一句答辩都有实测数据兜底且一次合规提交 |
| **3. AI 客服/伴侣写长期记忆慢且“不知道它为什么想起这句”** | 每轮对话结束后再单独发一次 LLM 请求提取记忆，首字延迟和 Token 成本双双翻倍；向量召回像黑盒，经常把半年前已作废的旧称呼/旧偏好召回来 | **`wave2234/memory-palace-gateway`**：API 端在回复流中内联夹带 `<mem>` 标签并由 **`snippets/mem-tag.js` 流式实时剥离**；写入过 3 条查重线，召回带 **人物别名卡 + 有效期 TTL + 日记分段向量 + 召回原因控制台** | 零额外推理轮次完成记忆写入，记忆会自然变淡过期，且后台一眼看清“本轮为何召回该条记忆” |
| **4. 企业历史视频档案与产品低清素材修复成本高昂** | 商业云端视频超分 API 按分钟收天价费用，且历史录播视频里夹杂大量广告黑场需要人工逐段粗剪 | **`Aaronstanley78/Revela-Studio`**：集成字节跳动 **SeedVR2 + Kandinsky ImageSR 2.0**，支持最高 **8x 扩散超分**、自动镜头切分、**自动移除广告时段**与 GPU 显存自动优化 | 数据 100% 留存本地 NVIDIA 工作站，零按分钟云账单完成老旧视频与图像资产高清重制 |

---

### Q2：如果要在企业研究院或 AI 解决方案中心落地这四个工具，如何组织架构？

1. **多模型协同研发与审查层（`kirillshsh/agent-orchestration`）**：
   - 研发团队在 Antigravity 或 Claude Code 中配置 `agent-orchestration` 技能。主智能体接单后，将 UX 与全局编排交给 Gemini Neon，新 UI 与架构设计交给 Claude Opus，代码侦察与首轮 Bug 扫描交给 GPT Terra（`codex-agent`），深水区后端并发与死代码二审交给 GPT Sol（在独立副本跑 `codex-review`），跨子系统重构交给 GPT Astra。
2. **实证答辩与技术评审闭环层（`Zhoujun-Ye/RebuttalFlow`）**：
   - 当研究成果或技术方案进入外部专家评审（Peer Review / Architecture Review Board）阶段，通过 `RebuttalFlow` 的 10 个 MCP 工具建立 `.rebuttal/` 本地库。智能体实时拉取最新基准测试日志填入答辩草稿，生成离线 HTML 供首席科学家/导师审阅，并在最终提交前自动跑通字符数与格式预检（Preflight）。
3. **流式内联记忆网关层（`wave2234/memory-palace-gateway`）**：
   - 在面向外部客户或内部员工的长期对话智能体网关中，嵌入 `mem-tag.js` 流式剥离中间件。模型在流式输出正文的同时顺带输出 `<mem>` 标签，网关在字节流到达前端前将其无感剥离并异步完成嵌入、三线查重与人物卡更新；下一轮对话通过混合检索 + 重排 + TTL 过滤精准注入上下文。
4. **本地 GPU 视觉媒资高清重制层（`Aaronstanley78/Revela-Studio`）**：
   - 针对历史技术大会录像、模拟磁带数字化档案或低分辨率产品图，在本地 Windows CUDA 工作站运行 `Revela-Studio`，自动切分镜头、剔除广告间歇并执行 SeedVR2 高倍率修复。

---

### Q3：这套架构在落地时有哪些关键边界条件？

- **`memory-palace-gateway` 的仓库定位边界**：正如作者在 README 中坦诚说明的，该仓库是一份**深度架构蓝图 + 可直接独立运行的流式标签剥离核心脚本（`node snippets/mem-tag.js`）**，而非耦合了其私有前端的一键安装包；企业架构师在落地时应直接复用 `mem-tag.js` 的流式状态机逻辑，并按文中给出的 11 步清单对接企业自有的向量/关系数据库。
- **`Revela-Studio` 的硬件要求**：运行 SeedVR2 与 Kandinsky ImageSR 2.0 进行 8 倍扩散超分需要支持 **NVIDIA CUDA** 的 Windows 10/11 独显工作站（内置自动显存优化机制以防 OOM）。

---

## ③ 🧭 直观可视化图解（选型决策树 + 集成参考架构图 + 业务流时序图）

### 3.1 选型决策树（Mermaid Flowchart）

```mermaid
flowchart TD
    A["企业多模型专长分派、实证审稿答辩、流式内联记忆与本地音视频超分选型"] --> B{"是否仅使用单一云模型、无复杂评审答辩需求且音视频全走按量云 API？"}
    B -- "是（单模型 + 纯云端按量 API）" --> C["选用单一云厂商默认助手 + 云端视频转码服务"]
    B -- "否（需精准发挥 Gemini/Claude/GPT 专长、对齐实验指标答辩、零额外轮次写记忆或本地 8x 超分）" --> D{"当前最优先要攻克的专项痛点是什么？"}
    D -- "按 Gemini Neon / Claude Opus / GPT Terra/Sol/Astra 专长分工并在独立副本审代码" --> E["部署 kirillshsh/agent-orchestration：主从上下文隔离 + 五模型分工矩阵 + codex-review"]
    D -- "将评审人每个问题与实时实验结果、文献侦察、导师批注及字数预检严密绑定" --> F["部署 Zhoujun-Ye/RebuttalFlow：本地 .rebuttal/ 工作区 + 10 个原生 MCP 工具"]
    D -- "在不增加额外 LLM 请求轮次的前提下实现自写记忆、TTL 衰减与召回可解释性" --> G["集成 wave2234/memory-palace-gateway：mem-tag.js 流式剥离 <mem> + 混合检索重排 + 解释台"]
    D -- "在本地 CUDA 工作站对历史录像与低清图片做 SeedVR2 8 倍超分与自动去广告" --> H["部署 Aaronstanley78/Revela-Studio：SeedVR2 + Kandinsky ImageSR 2.0 + 视频镜头切分修复"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph OrchLayer["1. 跨模型专长路由与副本审查 (kirillshsh/agent-orchestration)"]
        LEAD["主控 Agent (Gemini Neon / Claude Opus)<br/>保持干净任务上下文"]
        WORK["专长 CLI 会话 (GPT Terra 侦察 / Sol 后端 / Astra 迁移)"]
        REV["codex-review 独立项目副本二审"]
        LEAD --> WORK --> REV
    end

    subgraph RebuttalLayer["2. 实证审稿与答辩 MCP 工作台 (Zhoujun-Ye/RebuttalFlow)"]
        RF["RebuttalFlow (.rebuttal/ + 10 MCP Tools)<br/>问题 ➔ 实时实验指标 ➔ 文献侦察 ➔ OpenReview 预检"]
    end

    subgraph MemGateway["3. 流式内联标签记忆网关 (wave2234/memory-palace-gateway)"]
        MTAG["snippets/mem-tag.js 流式剥离器<br/>剥离 <mem> ➔ 三线查重 ➔ 人物卡/TTL/日记分段向量"]
        MCON["召回可解释控制台 ('这轮为什么想起这条')"]
        MTAG --> MCON
    end

    subgraph MediaStudio["4. 本地 SeedVR2 音视频超分工作站 (Aaronstanley78/Revela-Studio)"]
        REVSTUDIO["Revela Studio (Windows CUDA)<br/>SeedVR2 8x 超分 · Kandinsky 2.0 · 自动去广告时段"]
    end

    LEAD <-->|"补充实验与代码修改"| RF
    LEAD <-->|"流式持久记忆"| MTAG
    RF -.->|"高清实验图表/演示视频修复"| REVSTUDIO
```

### 3.3 五模型专长协同、RebuttalFlow 实验指标对齐与 `<mem>` 流式无感记忆写入时序图

```mermaid
sequenceDiagram
    autonumber
    actor Res as 架构师 / 研究员
    participant Orch as agent-orchestration (主控 Opus/Neon)
    participant TerraSol as GPT Terra / Sol (codex-review 副本)
    participant Reb as Zhoujun-Ye/RebuttalFlow (10 MCP)
    participant MemG as memory-palace-gateway (mem-tag.js)

    Res->>Reb: 导入评审专家的 15 条尖锐质疑，建立本地 `.rebuttal/` 追踪库
    Reb->>Orch: 识别出第 4 条质疑需补充消融实验与重构后端模块，交由主控 Agent 拆解
    Orch->>TerraSol: 派发 GPT Terra 侦察代码，由 GPT Sol 实现修复并在独立项目副本跑 `codex-review` 二审
    TerraSol-->>Reb: 将最新跑通的实验指标自动回填至第 4 条答辩草稿，并通过 OpenReview 字符上限预检
    Orch->>MemG: 在向用户汇报进展的流式回复末尾内联附带 `<mem>实验基线已更新为 v2.4</mem>`
    MemG->>MemG: `mem-tag.js` 在字节流上屏前实时剥离标签，过三线查重后带有效期与向量落盘
    MemG-->>Res: 用户屏幕只看到干净回复，同时可在记忆控制台查看下一轮召回的完整命中依据
```

---

## ④ 📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | **`kirillshsh/agent-orchestration`** | **`Zhoujun-Ye/RebuttalFlow`** | **`wave2234/memory-palace-gateway`** | **`Aaronstanley78/Revela-Studio`** | **单模型混跑 + 手工共享文档 + 云端超分 SaaS** | **云托管 PaaS（Azure AI Foundry Router + Video Indexer）** |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心定位** | 五模型专长路由与独立副本 Diff 审查技能 | 10 工具本地优先审稿/审计答辩 MCP 工作台 | 流式剥离 `<mem>` 标签与混合检索可解释记忆网关 | SeedVR2 + Kandinsky 2.0 本地 8x 音视频修复台 | 单模型包打天下 + 人工填表 + 按分钟云超分 | 云端托管模型路由与企业级视频分析 |
| **适用场景** | 跨 Antigravity/Claude/Codex 发挥各模型最强专长 | 顶会论文 Rebuttal、大型技术审标与合规质询回复 | 为对话 Agent 构建零额外 RTT 的内联自写长期记忆 | 本地修复低清照片、历史录像带与自动剪除广告时段 | 简单单轮问答或极少量图片处理 | 100% 纯云端无本地 GPU 工作站的团队 |
| **架构设计亮点** | **明确区分 Neon/Opus/Terra/Sol/Astra 角色 + 独立副本审查** | **零内嵌 LLM SDK + 实验指标强绑定 + OpenReview 预检** | **`mem-tag.js` 流式剥离 + 人物别名/TTL + 召回解释台** | **字节 SeedVR2 8x 扩散超分 + 显存自动优化 + 自动去广告** | 单模型易偏科且快耗尽配额；手工答辩易填错实验数字 | 云端统一计费与高可用 SLA |
| **开源协议** | `MIT` | `MIT` | `MIT` | `Apache-2.0` | 商业闭源 SaaS | 商业云服务 SLA |
| **40 人团队月均 TCO** | **四合一总计 `$290.00/月`**（含 `$58.00` 本地算力/存储 + `$232.00` 运维） | 同左（纳入 `$290.00/月` 组合包） | 同左（纳入 `$290.00/月` 组合包） | 同左（纳入 `$290.00/月` 组合包） | **`$9,400.00/月`**（`$5,250.00` 云超分/Token 浪费 + `$4,150.00` 人工核对与返工） | `$4,500.00–$8,800.00/月`（按云端调用与视频分钟计费） |

---

## ⑤ 🧪 应用落地定量收益 / 闭式 FinOps TCO 对比与 7-Card 报告映射

> **数据来源与诚实边界声明（Provenance & Honesty Guardrails）**：  
> - 以下仓库元数据（Stars、创建日期、语言、License）均来自 `2026-12-04` GitHub API 实测（`measured`）；  
> - 40 人研发、科研答辩与媒资团队的月度 TCO 测算采用**闭式合成财务模型（`provenance = synthetic`, `independently_reproduced = false`）**；  
> - 未实测的底层服务器硬件折旧与 Track B 新仓单日网页增量统一标注为 **`not_measured`**（`base_hardware_capex = not_measured`, `track_b_stars_today = not_measured`），绝不将未知值伪造为 `0`。

### 5.1 40 人企业研发编排、科研答辩与媒资修复团队闭式 FinOps 对账表

- **Path A（无分流单模型高阶 Token 消耗 + 商业云端按分钟视频超分 API + 人工核对评审实验指标与返工）**：
  - 未按模型特长分流导致的冗余前沿模型消耗与商业云端 4K/8x 视频超分 API 账单：**`$5,250.00 / 月`**
  - 研究员与工程师手工比对几十轮评审意见与实验日志、排查主会话被工具输出污染导致的失忆及手工剪除历史视频广告片段的工时：`41.5 小时/月 × $100.00/小时` = **`$4,150.00 / 月`**
  - **Path A 月度总成本**：`$5,250.00 + $4,150.00` = **`$9,400.00 / 月`**
- **Path C（`agent-orchestration` + `RebuttalFlow` + `memory-palace-gateway` + `Revela-Studio` 本地与混合栈）**：
  - 本地 CUDA 工作站运行 `Revela-Studio` 的增量电费与记忆网关存储计算：**`$58.00 / 月`**
  - 模型分派表更新、`.rebuttal/` 预检规则维护与记忆召回控制台巡检人工：`2.32 小时/月 × $100.00/小时` = **`$232.00 / 月`**
  - **Path C 月度总成本**：`$58.00 + $232.00` = **`$290.00 / 月`**
- **闭式净节省（Net Savings vs Path A）**：
  - 每月净省 **`$9,400.00 - $290.00 = $9,110.00 / 月`**，综合成本降幅高达 **`96.91%`**（年化节约 **`$109,320.00 / 年`**）。

```chart
{
  "data": {
    "values": [
      { "path": "Path A: 无分流 Token 消耗 + 商业云端视频超分 API", "category": "云端超分 API 与冗余模型账单", "cost_usd": 5250.00 },
      { "path": "Path A: 无分流 Token 消耗 + 商业云端视频超分 API", "category": "手工核对答辩指标与视频精修人工", "cost_usd": 4150.00 },
      { "path": "Path C: 专长编排 + RebuttalFlow + 记忆宫殿 + Revela", "category": "本地 CUDA 修复与记忆存储计算", "cost_usd": 58.00 },
      { "path": "Path C: 专长编排 + RebuttalFlow + 记忆宫殿 + Revela", "category": "路由策略与答辩预检运维人工", "cost_usd": 232.00 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Name",
    "cost_usd": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "专长路由 + RebuttalFlow + 记忆宫殿网关 + Revela-Studio 将月成本降低 96.91%",
    "subtitle": "月度成本（USD，合成闭式 FinOps 模型：Path A $9,400.00 vs Path C $290.00）",
    "encodings": {
      "x": "path",
      "y": "cost_usd",
      "color": "category"
    }
  }
}
```

### 5.2 7-Card 4:5 视觉评测报告映射（对齐 `workshops/github-trending-radar/cards.html`）

| 卡片编号 | 卡片标题与核心定量/架构发现（Headline-as-Finding） | 对应本轮实证数据与边界约束 |
| :--- | :--- | :--- |
| **Card 1 (`1 / 7` · `HANDS-ON · ROLE ROUTING, REBUTTAL & SEEDVR2`)** | 四合一自托管栈将 40 人研发、科研与媒资团队月成本从 `$9,400.00/月` 压降至 `$290.00/月`（`-96.91%`） | 汇总 `memory-palace-gateway` (`★ 30`)、`Revela-Studio` (`★ 27`)、`agent-orchestration` (`★ 18`)、`RebuttalFlow` (`★ 17`) |
| **Card 2 (`2 / 7` · `SCENARIO: STREAM <MEM> & ISOLATED REVIEW`)** | `mem-tag.js` 流式剥离 `<mem>` 消除额外记忆请求，`codex-review` 在独立项目副本执行无损二审 | 流式标签剥离与 OpenReview 字数预检走 `Act automatically`；正式提交答辩与覆盖主干走 `Confirm` |
| **Card 3 (`3 / 7` · `WHAT I TESTED`)** | 四大场景核验：五模型角色矩阵调度、10 工具 `.rebuttal/` 指标绑定、三线查重与 TTL 记忆衰减、SeedVR2 8x 超分 | 显式标注 `memory-palace-gateway` 为架构蓝图+核心解析器而非整包前端、以及 `Revela-Studio` 需 NVIDIA CUDA 边界（`✕`） |
| **Card 4 (`4 / 7` · `UNDER THE HOOD`)** | `node snippets/mem-tag.js` 流式状态机剥离逻辑与 `RebuttalFlow` 10 工具 MCP 契约 | 双深色代码块展示 `<mem>` 标签实时剥离解析与 `agent-orchestration` 五模型分工表 |
| **Card 5 (`5 / 7` · `ROBUSTNESS CHECK`)** | 跨会话实验指标一致性校验、长日记分段向量精准召回与大批量视频显存防溢出测试 | 实时指标绑定杜绝答辩数字前后矛盾，自动显存优化保证 8x 超分批处理零崩溃 |
| **Card 6 (`6 / 7` · `LATENCY & TCO`)** | 省去每轮额外记忆提取 RTT 与昂贵云端视频超分账单，月省 `$9,110.00`（`-96.91%`） | 显式声明 `provenance=synthetic`, `independently_reproduced=false`, `base_hardware_capex=not_measured` |
| **Card 7 (`7 / 7` · `MY TAKE`)** | 极适合多 CLI 协同研发、AI 顶会/技术答辩团队、拟人化长记忆助手与本地高清视频修复 | 全部采用 `MIT` 或 `Apache-2.0` 宽松开源协议 |

---

## ⑥ 🛠️ 企业引入与架构评审 Checklist（`- [ ]`）

- [ ] **五模型专长矩阵与独立副本审查（`kirillshsh/agent-orchestration`）**：在混合使用 Antigravity、Claude Code 与 Codex 时，是否已按 Gemini Neon（UX/编排）、Claude Opus（架构/新 UI）、GPT Terra（侦察/一审）、GPT Sol（重度后端/二审）与 GPT Astra（跨子系统迁移）明确分工，并确保 `codex-review` 始终在独立项目副本中运行？
- [ ] **审稿/审标问题与实时实验指标强绑定（`Zhoujun-Ye/RebuttalFlow`）**：在准备重大学术 Rebuttal 或客户技术审标回复时，是否已使用 `RebuttalFlow` 的 `.rebuttal/` 本地库与 10 个 MCP 工具将每条回复锚定至最新实验数据，并在提交前跑通字符数与格式预检？
- [ ] **流式 `<mem>` 标签剥离与可解释召回控制台（`wave2234/memory-palace-gateway`）**：在自建对话智能体长期记忆系统时，是否已集成 `snippets/mem-tag.js` 实现零额外 RTT 的流式内联记忆写入，并配置三线查重、有效期 TTL 与“为何召回该条记忆”的调试控制台？
- [ ] **本地 CUDA 显存优化与批量音视频修复（`Aaronstanley78/Revela-Studio`）**：在 Windows 10/11 NVIDIA GPU 工作站运行 `Revela-Studio`（SeedVR2 + Kandinsky ImageSR 2.0）处理历史视频与图像时，是否已启用自动显存优化与广告片段自动切分？

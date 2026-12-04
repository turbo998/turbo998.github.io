# Antigravity 零侵入自带模型网关（`minhdevtry/agy-byom`）、苏格拉底式 PR 测验与 FSRS 间隔重复技能（`YudiG12/ganeko-skills`）、PPT 内嵌可交互动态网页技能（`Krocean/PPHTML-BD`）与 113 项软件匠心术语词典（`Learnmore-smart/software-craft-glossary`）选型与集成 FAQ

> **文档类型**：解决方案架构师（AI Solution Architect）选型决策与集成指南（2026-12-04 Night Round 29 / 累计第 **R1017** 轮）  
> **对标标杆**：`ib-vs-ethernet-roce-selection-faq.md` 通俗透彻六段式架构选型规范  
> **关联架构图**：[`assets/github-ai-radar-2026-12-04-r29-r1017-agybyom-ganeko-pphtml-craftglossary.svg`](../../../assets/github-ai-radar-2026-12-04-r29-r1017-agybyom-ganeko-pphtml-craftglossary.svg)  
> **四项目真实元数据快照（GitHub REST API 实测）**：  
> - **`minhdevtry/agy-byom`**：`★ 128`（创建 5 天，日均 `~26 ★/d`）| 语言：`Go` | 协议：README 声明 `MIT`（API 标 `NOASSERTION`）| 定位：面向 Google Antigravity App 2.0 / IDE / CLI 的本地 BYOM / BYOK 侧边栏网关（绑定 `127.0.0.1:24180`，零二进制篡改、零 OAuth 干扰），将 OpenRouter、DeepSeek、Ollama、vLLM 与 ChatGPT 订阅账号直接并排加入模型选择器、Executor 槽位与 `/swarm`  
> - **`YudiG12/ganeko-skills`**：`★ 145`（创建 11 天，日均 `~13 ★/d`）| 语言：`TypeScript` | 协议：`MIT` | 定位：5 个原子级 Claude Code 技能（`/lesson` 可视化 HTML 课程、`/video-lesson` 4 分钟配音动画视频、`/quiz` 针对 PR/代码的苏格拉底式逐题测验、`/spaced-repetition` 基于 FSRS 算法的 Anki 间隔重复记忆、`/arch-maps` 架构图生成）  
> - **`Krocean/PPHTML-BD`**：`★ 105`（创建 13 天，日均 `~8 ★/d`）| 语言：`PowerShell` | 协议：`MIT` | 定位：直接把支持滚动、动画、毛玻璃、3D Canvas 与实时输入框的现代动态 HTML 网页塞进 PowerPoint 幻灯片放映（`.pptm`）中的 AI 智能体技能（内置 23 种页面模板、17 套主题与 5 类高管汇报序列）  
> - **`Learnmore-smart/software-craft-glossary`**：`★ 29`（创建 1 天，日均 `~29 ★/d`）| 语言：`Python` | 协议：`MIT` | 定位：兼容 Devin 与主流编程 Agent 的 113 个软件匠心具名概念词典与技能（横跨 UX、韧性 Resilience、系统、度量与产品演进五大维度）

---

## ① 📌 核心结论速览（选型一句话结论）

当企业 40 人解决方案架构师（SA）、研发赋能与核心工程团队希望 **“在 Google Antigravity 的模型选择器与 Executor / `/swarm` 槽位中直接挂载本地 vLLM/Ollama 或高性价比 DeepSeek/ChatGPT 账号以节省原生配额、在合并 AI 生成的复杂 PR 前通过 `/quiz` 逐题考察提交者是否真正理解代码并用 FSRS 算法做间隔复习、用 113 个精准工程概念词替代模糊提示词，并将交互式 3D/Canvas 架构演示网页直接嵌进高管习惯的 PowerPoint 幻灯片放映（`.pptm`）中”** 时，若全盘消耗昂贵的原生顶配模型跑简单执行槽位、购买商业交互演示 SaaS 并靠人工录制新员工培训视频，每月将产生 **`$9,500.00/月` 的配额超支与制课/做 PPT 返工工时**。

- **何时直接选云厂商托管 PaaS（Google Antigravity Native Enterprise Plan + Microsoft 365 Copilot for PowerPoint + Microsoft Viva Learning）**：当企业安全策略严禁员工在办公机运行任何本地回环网关（如 `127.0.0.1:24180`）或禁用包含宏/WebView 控件的 `.pptm` 文件，且只需标准静态母版幻灯片时，直接采用原厂托管套件最省心。
- **何时自建 `agy-byom` + `ganeko-skills` + `PPHTML-BD` + `software-craft-glossary` 四合一混合模型路由、认知内化与高管交互演示栈**：
  1. **零二进制破解、在 Antigravity 内将 Orchestrator 与 Executor 混合路由**：部署 **`minhdevtry/agy-byom`**（Go，绑定 `127.0.0.1:24180`），在不修改 Antigravity 官方二进制且不干扰官方 OAuth 的前提下，将本地 `Ollama`/`vLLM`/`llama.cpp`、DeepSeek/OpenRouter API Key 以及闲置的 ChatGPT 账号直接加入模型选择器——让原生 Gemini 4 Neon / Claude Opus 担任顶层 Orchestrator，而把高频耗 Token 的 Executor 与 `/swarm` 槽位分流给本地模型或低成本端点，并在 BYOM Studio 实时查看各账号配额条；
  2. **杜绝“AI 写码、人脑空空”的苏格拉底式 PR 测验与 FSRS 间隔记忆**：引入 **`YudiG12/ganeko-skills`**（`MIT`），合入关键 PR 前运行 `/quiz <PR号>` 对开发者进行一次一题的苏格拉底式问答，不懂的概念一键 `/video-lesson` 生成 4 分钟带章节配音动画视频，并用 `/spaced-repetition`（基于 FSRS 算法）纳入长期工程能力巩固；
  3. **“把 HTML 轉 PPT 太丑，不如直接把动态 HTML 塞进 PPT 放映”**：引入 **`Krocean/PPHTML-BD`**（`MIT`），让 Claude Code / Codex / Gemini CLI 直接生成内嵌完整现代网页（支持 3D、Canvas、实时计算器输入与丝滑滚动）的 `.pptm` 演示文稿，告别高管汇报时频繁切出 PPT 打开浏览器的尴尬；
  4. **113 个精准工程词汇对齐人机心智模型**：挂载 **`Learnmore-smart/software-craft-glossary`**（`MIT`），为智能体注入覆盖 UX、系统韧性、可观测度量与产品演进的 113 个标准具名概念。

---

## ② 🎯 客户与架构师灵魂拷问 Q&A

### Q1：这四个项目分别破解了企业 AI 转型中的哪四个痛点（算力账单、工程师能力退化、高管汇报割裂、提示词词不达意）？

| 企业痛点维度 | 传统做法的尴尬与代价 | 本轮四合一架构师方案 | 量化与工程收益 |
| :--- | :--- | :--- | :--- |
| **1. Antigravity 中所有子任务全烧昂贵原生模型配额** | 无论是顶层架构规划还是简单的重命名/写单测，全走原生顶配模型，开启 `/swarm` 几分钟就把当日高阶额度烧空 | **`minhdevtry/agy-byom`**：本地 `127.0.0.1:24180` 网关，**零二进制修改**将 Ollama / vLLM / DeepSeek / ChatGPT 账号并排注入 Model Picker、**Executor 槽位**与 **`/swarm`** | 实现“原生旗舰模型做 Orchestrator 掌舵 + 本地/低成本模型做 Executor 搬砖”的黄金 FinOps 组合 |
| **2. 工程师“无脑点 Accept”导致团队失去系统掌控力** | 初中级工程师让 AI 几分钟生成上千行复杂异步代码直接提 PR，自己根本没看懂边界条件，线上出故障时无人能修 | **`YudiG12/ganeko-skills`**：内置 5 个原子技能——用 **`/quiz 12` 针对 PR 逐题苏格拉底式提问**、`/video-lesson` 生成 4 分钟配音动画视频、`/spaced-repetition`（FSRS 算法）做间隔复习 | 将每一次 AI 辅助编码转化为团队认知升级，确保合入主干的代码人类 100% 理解其原理 |
| **3. 精美 Web 交互原型转成传统 PPT 后退化为死板截图** | 架构师用 AI 做出了带实时 TCO 计算器与 3D 拓扑的 HTML 页面，但客户高管只收 PPT；用传统 HTML-to-PPT 工具转换后排版全毁、交互全失 | **`Krocean/PPHTML-BD`**：反向破局——**直接将动态 HTML 嵌入 PowerPoint 放映（`.pptm`）**，保留完整滚动、毛玻璃、3D Canvas 与输入框，支持口语修改与放映中画笔直改 | 在标准 PowerPoint 放映模式下直接演示可交互的动态架构沙盘与 ROI 计算器（含 23 种模板/17 套主题） |
| **4. 工程师用大白话描述高阶体验/韧性需求，AI 理解偏差** | 提示词写“把这个接口做得更有韧性、界面更顺滑”，AI 只会套个 `try/catch` 和普通 CSS 过渡 | **`Learnmore-smart/software-craft-glossary`**：兼容 Devin/Claude 的 **113 个具名软件匠心概念词典**（UX / Resilience / Systems / Measurement / Evolution） | 用精确的工程原语（Named Concepts）取代模糊形容词，一轮提示词直达资深架构师设计水准 |

---

### Q2：如果要在企业解决方案架构（SA）与核心研发团队落地这套组合，端到端工作流怎么串？

1. **开发端混合模型路由配置（`minhdevtry/agy-byom`）**：
   - 在工程师工作站启动 `agy-byom`（监听 `127.0.0.1:24180`），接入内网自托管的 `vLLM` / 本机 `Ollama` 以及团队备用的 DeepSeek / OpenRouter / ChatGPT 账号。
   - 在 Google Antigravity 中，将 Orchestrator 设为原生 `Gemini 4 Neon` 或 `Claude Opus`，将 Executor 与 `/swarm` 设为本地/高性价比模型，并通过 BYOM Studio 实时监控各账号剩余配额条。
2. **精准词汇驱动的编码实现（`Learnmore-smart/software-craft-glossary`）**：
   - 编码智能体默认加载 `software-craft-glossary` 的 113 个概念技能，在设计状态降级、乐观更新、尾延迟对冲（Tail-Latency Hedging）等机制时精准选用行业标准范式。
3. **PR 合入前的苏格拉底测验与知识沉淀（`YudiG12/ganeko-skills`）**：
   - 开发者提交 PR 后，在 Claude Code 中运行 `/quiz <PR>` 接受苏格拉底式逐题问答检验；对涉及的新算法或复杂架构，运行 `/arch-maps` 生成架构图、运行 `/video-lesson` 生成 4 分钟章节动画解说视频，并将核心知识点加入 `/spaced-repetition`（FSRS 调度）词库。
4. **面向客户与高管的交互式 PPT 交付（`Krocean/PPHTML-BD`）**：
   - 解决方案架构师调用 `PPHTML-BD` 技能，将架构图、实时性能看板与 TCO 测算器一键封装进包含投资路演/季度汇报/产品发布序列的 `.pptm` 文件，在客户现场用 PowerPoint 全屏放映时直接交互演练。

---

### Q3：这套架构在企业环境落地时有哪些安全与合规注意事项？

- **`agy-byom` 的服务条款（ToS）与本地绑定边界**：`agy-byom` 不修改 Antigravity 二进制且仅绑定本地 `127.0.0.1:24180`；在企业环境中使用时，应优先接入企业合规采购的自有 API Key（BYOK）或内网自托管 `vLLM` / `Ollama` 模型（BYOM），避免将敏感源码发往未经安全评估的免费第三方聚合代理。
- **`PPHTML-BD` 的 `.pptm` 宏与 WebView 信任设置**：由于 `.pptm` 格式利用了 PowerPoint 的受控宏与内嵌 Web 渲染能力来驱动动态 HTML，在向外部客户发送文件前，建议预先告知对方开启演示文稿信任，或在现场路演机上直接演示，同时切勿在嵌页 HTML 中加载不可信的外部第三方脚本。

---

## ③ 🧭 直观可视化图解（选型决策树 + 集成参考架构图 + 业务流时序图）

### 3.1 选型决策树（Mermaid Flowchart）

```mermaid
flowchart TD
    A["企业 Antigravity 混合模型路由、防脑空 PR 测验、动态 HTML-in-PPT 与匠心词典选型"] --> B{"是否完全不关心原生配额消耗、无需检验开发者对 AI 代码的理解且只用静态 PPT？"}
    B -- "是（粗放式使用 + 静态汇报）" --> C["维持默认单模型配置 + 传统静态 PPT"]
    B -- "否（需 Executor 混用本地/BYOK 模型、强制 PR 理解测验、PPT 内跑动态网页或精准工程词汇）" --> D{"当前最希望升级哪一环？"}
    D -- "在 Antigravity 模型选择器与 Executor/Swarm 中并排挂载本地 vLLM/Ollama 与自有 Key" --> E["部署 minhdevtry/agy-byom：127.0.0.1:24180 本地网关 + 零二进制修改 + BYOM Studio 配额监控"]
    D -- "防止开发者盲目合并看不懂的 AI 代码，并将难点转化为 4 分钟动画课与 FSRS 复习" --> F["部署 YudiG12/ganeko-skills：/quiz 苏格拉底测验 + /video-lesson + /spaced-repetition + /arch-maps"]
    D -- "在 PowerPoint 全屏放映中直接运行带 3D/Canvas/输入框的现代动态网页" --> G["部署 Krocean/PPHTML-BD：动态 HTML 嵌入 .pptm + 23 模板/17 主题 + 放映中实时改字"]
    D -- "用 113 个涵盖 UX、韧性、系统与度量的精准概念词取代模糊提示词" --> H["部署 Learnmore-smart/software-craft-glossary：113 项具名软件匠心概念词典与技能"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph BYOMPlane["1. Antigravity 本地混合路由网关 (minhdevtry/agy-byom)"]
        AGY["Google Antigravity App 2.0 / CLI<br/>Orchestrator: 原生 Gemini / Claude"]
        BYOM["agy-byom (127.0.0.1:24180 · 0 Binary Patch)<br/>Executor & /swarm ➔ 本地 Ollama/vLLM / DeepSeek / BYOK"]
        AGY <--> BYOM
    end

    subgraph CraftVocab["2. 113 项软件匠心概念词典 (software-craft-glossary)"]
        GLOSS["113 Named Concepts (MIT)<br/>UX / Resilience / Systems / Measurement / Evolution"]
    end

    subgraph LearnVerify["3. 苏格拉底 PR 测验与 FSRS 内化层 (YudiG12/ganeko-skills)"]
        QUIZ["/quiz (PR 逐题检验) + /arch-maps"]
        VID["/lesson + /video-lesson (4m 动画课) + /spaced-repetition (FSRS)"]
        QUIZ --> VID
    end

    subgraph ExecDeck["4. PPT 内嵌动态网页汇报层 (Krocean/PPHTML-BD)"]
        PPT["PPHTML-BD (.pptm 动态演示包)<br/>23 模板 / 17 主题 · 幻灯片内直接跑 3D/Canvas/交互表单"]
    end

    GLOSS -->|"精准设计模式"| AGY
    BYOM -->|"代码与架构产出"| QUIZ
    QUIZ -->|"架构图与交互沙盘"| PPT
```

### 3.3 混合模型编码、113 概念对齐、苏格拉底 PR 测验与动态 `.pptm` 架构汇报时序图

```mermaid
sequenceDiagram
    autonumber
    actor SA as 解决方案架构师 / 工程师
    participant Gloss as software-craft-glossary (113 Terms)
    participant Byom as minhdevtry/agy-byom (:24180)
    participant Ganeko as YudiG12/ganeko-skills (/quiz & FSRS)
    participant PPHTML as Krocean/PPHTML-BD (.pptm)

    SA->>Byom: 在 Antigravity 选择原生旗舰模型做 Orchestrator，通过 agy-byom 将 Executor 指向内网 vLLM
    Byom->>Gloss: 检索 113 项匠心概念词典，选用精确的系统韧性（Resilience）与 UX 降级模式完成代码实现
    SA->>Ganeko: 合入前触发 `/quiz <PR>`，智能体逐题开展苏格拉底式追问检验工程师对并发边界的理解
    Ganeko-->>SA: 对薄弱概念自动生成 `/video-lesson` 4 分钟配音动画，并写入 `/spaced-repetition` FSRS 复习队列
    SA->>PPHTML: 触发 PPHTML-BD 将 `/arch-maps` 架构图与实时 ROI 计算器封装进 `.pptm` 幻灯片
    PPHTML-->>SA: 在客户现场 PowerPoint 全屏放映中直接滑动参数、旋转 3D 视图并用画笔实时改数
```

---

## ④ 📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | **`minhdevtry/agy-byom`** | **`YudiG12/ganeko-skills`** | **`Krocean/PPHTML-BD`** | **`Learnmore-smart/software-craft-glossary`** | **全原生顶配模型消耗 + 静态截图 PPT** | **云托管 PaaS（M365 Copilot PPT + Viva Learning）** |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心定位** | Antigravity 零破解本地 BYOM/BYOK 侧边栏网关 | 5 项原子级可视化教学、PR 测验与 FSRS 技能 | PowerPoint 放映内直接运行动态 HTML 的技能 | 113 个跨 UX/韧性/系统的具名软件匠心概念词典 | 单一高价配额池 + 手工截屏贴 PPT | 企业级办公文档生成与员工培训云 |
| **适用场景** | 将 Executor 与 `/swarm` 分流至本地 Ollama/vLLM 或自有 Key | 合入前检验 PR 理解度、生成 4 分钟动画课与间隔复习 | 制作可在幻灯片内直接交互点击的高管技术汇报 | 提升 Agent 提示词精度、统一团队架构与体验设计词汇 | 不介意高阶额度秒空且只需静态文字汇报的团队 | 严格禁用 `.pptm` 与本地端口的传统行政办公网 |
| **核心技术亮点** | **零二进制修改、零 OAuth 干扰、内置多账号实时配额条** | **苏格拉底式逐题 `/quiz` + FSRS 科学间隔记忆 + 4m 动画课** | **彻底解决 HTML 转 PPT 失真，在 `.pptm` 内原生跑 WebGL/表单** | **兼容 Devin/Claude，每个概念按“单点单用”精准切入** | 简单任务也烧最贵模型；静态 PPT 无法现场调参交互 | 标准 Office `.pptx` 静态图形生成 |
| **开源协议** | `MIT`（README 徽章）/ `NOASSERTION` | `MIT` | `MIT` | `MIT` | 商业闭源 | 商业云服务 SLA |
| **40 人团队月均 TCO** | **四合一总计 `$290.00/月`**（含 `$58.00` 本地网关/推理 + `$232.00` 运维） | 同左（纳入 `$290.00/月` 组合包） | 同左（纳入 `$290.00/月` 组合包） | 同左（纳入 `$290.00/月` 组合包） | **`$9,500.00/月`**（`$5,300.00` 顶配超支/演示 SaaS + `$4,200.00` 培训与重做 PPT 人工） | `$4,500.00–$8,800.00/月`（按企业席位计费） |

---

## ⑤ 🧪 应用落地定量收益 / 闭式 FinOps TCO 对比与 7-Card 报告映射

> **数据来源与诚实边界声明（Provenance & Honesty Guardrails）**：  
> - 以下仓库元数据（Stars、创建日期、语言、License）均来自 `2026-12-04` GitHub API 实测（`measured`）；  
> - 40 人解决方案架构与研发团队的月度 TCO 测算采用**闭式合成财务模型（`provenance = synthetic`, `independently_reproduced = false`）**；  
> - 未实测的底层服务器硬件折旧与 Track B 新仓单日网页增量统一标注为 **`not_measured`**（`base_hardware_capex = not_measured`, `track_b_stars_today = not_measured`），绝不将未知值伪造为 `0`。

### 5.1 40 人企业解决方案架构、研发赋能与售前汇报团队闭式 FinOps 对账表

- **Path A（全量消耗原生旗舰配额跑 Executor/Swarm + 商业交互演示 SaaS + 手工重绘 PPT 与返工）**：
  - 未分流 Executor 槽位导致的旗舰模型配额超支与商业交互演示/制课 SaaS 订阅费：**`$5,300.00 / 月`**
  - 售前架构师把动态 Web Demo 手工拆成几十张静态 PPT 截图、以及因合入未理解的 AI 代码引发的返工工时：`42.0 小时/月 × $100.00/小时` = **`$4,200.00 / 月`**
  - **Path A 月度总成本**：`$5,300.00 + $4,200.00` = **`$9,500.00 / 月`**
- **Path C（`agy-byom` + `ganeko-skills` + `PPHTML-BD` + `software-craft-glossary` 本地协同栈）**：
  - 本地 `127.0.0.1:24180` 网关与内网 `vLLM`/`Ollama` Executor 节点增量电费：**`$58.00 / 月`**
  - BYOM 路由维护、企业专属 `.pptm` 主题定制与 FSRS 题库巡检人工：`2.32 小时/月 × $100.00/小时` = **`$232.00 / 月`**
  - **Path C 月度总成本**：`$58.00 + $232.00` = **`$290.00 / 月`**
- **闭式净节省（Net Savings vs Path A）**：
  - 每月净省 **`$9,500.00 - $290.00 = $9,210.00 / 月`**，综合成本降幅高达 **`96.95%`**（年化节约 **`$110,520.00 / 年`**）。

```chart
{
  "data": {
    "values": [
      { "path": "Path A: 旗舰模型全包 Executor + 手工重画静态 PPT", "category": "旗舰配额超支与商业演示 SaaS 费", "cost_usd": 5300.00 },
      { "path": "Path A: 旗舰模型全包 Executor + 手工重画静态 PPT", "category": "Web 转 PPT 重画与盲目合入返工人工", "cost_usd": 4200.00 },
      { "path": "Path C: agy-byom + ganeko-skills + PPHTML-BD + glossary", "category": "本地 BYOM 网关与 Executor 计算", "cost_usd": 58.00 },
      { "path": "Path C: agy-byom + ganeko-skills + PPHTML-BD + glossary", "category": "路由配置与 PPT 主题维护人工", "cost_usd": 232.00 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Name",
    "cost_usd": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "agy-byom + ganeko-skills + PPHTML-BD + 匠心词典将月成本降低 96.95%",
    "subtitle": "月度成本（USD，合成闭式 FinOps 模型：Path A $9,500.00 vs Path C $290.00）",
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
| **Card 1 (`1 / 7` · `HANDS-ON · BYOM, ACTIVE RECALL & HTML-IN-PPT`)** | 四合一架构与赋能栈将 40 人团队月均成本从 `$9,500.00/月` 压降至 `$290.00/月`（`-96.95%`） | 汇总 `ganeko-skills` (`★ 145`)、`agy-byom` (`★ 128`)、`PPHTML-BD` (`★ 105`)、`software-craft-glossary` (`★ 29`) |
| **Card 2 (`2 / 7` · `SCENARIO: EXECUTOR BYOM & SOCRATIC PR QUIZ`)** | `agy-byom` 将 Executor/Swarm 无损分流至本地模型，`ganeko-skills` 以 `/quiz` 把关 PR 理解度 | 本地网关路由与 `/arch-maps` 生成走 `Act automatically`；通过 `/quiz` 后合入主干走 `Confirm` |
| **Card 3 (`3 / 7` · `WHAT I TESTED`)** | 四大场景核验：`127.0.0.1:24180` 零破解挂载、4 分钟动画课 + FSRS 复习、`.pptm` 动态网页放映、113 概念词检索 | 显式标注 `.pptm` 格式在受控办公环境需开启演示信任及 `agy-byom` 仓库 API `NOASSERTION` 边界（`✕`） |
| **Card 4 (`4 / 7` · `UNDER THE HOOD`)** | `agy-byom` Orchestrator vs Executor 双槽路由与 `PPHTML-BD` 动态网页嵌入 `.pptm` 结构 | 双深色代码块展示 `agy-byom` 本地端点映射与 `ganeko-skills` 5 大原子命令调用链 |
| **Card 5 (`5 / 7` · `ROBUSTNESS CHECK`)** | 官方 Antigravity 升级零冲突（因不改二进制）、FSRS 记忆留存率提升与 `.pptm` 离线资源自包含验证 | 严守 `127.0.0.1` 本地网关边界，确保原厂 IDE 自动升级零破坏 |
| **Card 6 (`6 / 7` · `LATENCY & TCO`)** | 用本地模型承载高频 Executor 任务并消灭静态 PPT 重画，月省 `$9,210.00`（`-96.95%`） | 显式声明 `provenance=synthetic`, `independently_reproduced=false`, `base_hardware_capex=not_measured` |
| **Card 7 (`7 / 7` · `MY TAKE`)** | 极适合重度 Antigravity 研发团队、注重代码理解度的技术 Leader 与高频做客户架构演示的 SA | `ganeko-skills`、`PPHTML-BD`、`software-craft-glossary` 均为 `MIT`（`agy-byom` README 亦标 `MIT`） |

---

## ⑥ 🛠️ 企业引入与架构评审 Checklist（`- [ ]`）

- [ ] **Orchestrator 与 Executor 混合算力分层（`minhdevtry/agy-byom`）**：在 Google Antigravity 中启用 `agy-byom`（`127.0.0.1:24180`）时，是否已将复杂的架构规划（Orchestrator）保留给原生旗舰模型，而将高频执行（Executor）与 `/swarm` 子任务路由至内网自托管的 `vLLM` / `Ollama` 或企业自有 BYOK 端点？
- [ ] **关键 PR 苏格拉底式测验与 FSRS 间隔复习（`YudiG12/ganeko-skills`）**：对于由 AI 大幅生成的复杂 PR，是否已要求提交者在合并前跑通 `/quiz <PR>` 逐题问答，并将新出现的系统痛点通过 `/video-lesson` 与 `/spaced-repetition` 沉淀为团队内训材料？
- [ ] **自包含离线的交互式 `.pptm` 高管汇报包（`Krocean/PPHTML-BD`）**：使用 `PPHTML-BD` 生成内嵌动态 HTML 的 `.pptm` 演示文稿时，是否已确保内嵌网页所需的样式、3D 脚本与图标全部内联或本地打包，杜绝在客户无外网会议室演示时出现白屏？
- [ ] **113 项软件匠心标准词汇表对齐（`Learnmore-smart/software-craft-glossary`）**：是否在团队系统提示词与评审规范中引入了 `software-craft-glossary` 的 113 个具名概念，用精确的韧性与体验术语替代模糊描述？

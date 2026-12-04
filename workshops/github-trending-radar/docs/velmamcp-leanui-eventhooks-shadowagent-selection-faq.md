# 语音深伪检测与 PII 脱敏 MCP（`modulate-ai/velma-mcp`）、Lean 4 形式化验证工业级 UI 与 54 工具 MCP 平台（`wieslawsoltes/LeanUI`）、零依赖七事件洋葱中间件钩子层（`846652073ab-eng/agent-event-hooks`）及生产零副作用影子智能体对比门禁（`vladduucckk/shadow-agent`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 2026-12-04 Night Round 8 / 累计第 996 轮）
> **覆盖项目**：[`modulate-ai/velma-mcp`](https://github.com/modulate-ai/velma-mcp)（`created: 2026-11-21`、`13d`、**`★ 56`**、`MIT`、Python：语音安全领军企业 Modulate 官方开源的 **Velma 语音 AI 12 工具本地 `stdio` MCP Server**，配套 [`modulate-ai/velma-skills`](https://github.com/modulate-ai/velma-skills)（`★ 54`），让 Claude Desktop、Claude Code、Cursor 与 Windsurf 一键检测录音中的 **AI 克隆深伪人声（Deepfake Voice）或合成音乐**、自动执行 **PII 敏感隐私消音脱敏**、多语种转写以及情绪/口音/声音事件分析）· [`wieslawsoltes/LeanUI`](https://github.com/wieslawsoltes/LeanUI)（`created: 2026-11-29`、`5d`、**`★ 57`**、**`11 ★/d`**、`10 forks`、`MIT`、TypeScript & Lean 4.14 WASM/Native：结合 **Lean 4.14 形式化证明编译器、5 目标代码生成引擎、54 工具 MCP & ACP v2 智能体平台与 2D/3D 可视化停靠 IDE** 的大型应用与工业控制（HMI/SCADA）前端框架，提供 **208 种强类型节点**（`63` 个 Tier 0 原子原语 + `145` 个 `O(1)` 组合节点））· [`846652073ab-eng/agent-event-hooks`](https://github.com/846652073ab-eng/agent-event-hooks)（`created: 2026-12-02`、`2d`、**`★ 58`**、**`29 ★/d`**、`30 forks`、`MIT`、JavaScript / Node >= 20：源自嘉兴大学的零依赖 **Agent 运行时洋葱中间件钩子层（`v0.5.2`）**，提供 `before` / `after` / `observe` 三种切面形状、**7 个生命周期事件 × 6 类动作矩阵**、声明式 YAML 规则、执行边界硬闸以及准确率 **`F1 = 0.933` 的拒答折叠模块（`fold.js`）**，无需改动宿主智能体一行源码）· [`vladduucckk/shadow-agent`](https://github.com/vladduucckk/shadow-agent)（`created: 2026-12-01`、`3d`、**`★ 38`**、**`13 ★/d`**、`MIT`、Python：面向智能体版本升级（新 Prompt、新 Skill、新模型或新温度参数）的**影子模式（Shadow-Mode）行为漂移比对门禁**，在同一真实任务上下文中让生产主智能体（Primary）正常执行，同时让候选新预设（Shadow）以**零副作用干跑（Dry-Run）**方式并行推理，自动输出工具选择、风险等级、成本与升级（Escalate）决策差异图谱）
> **核心场景**：企业在将智能体推向高合规客服语音、工业控制面板与持续交付流水线时，常遇到四大架构难题：**① 金融与政务热线遭遇 AI 克隆语音诈骗，且通话录音含大量客户身份证/卡号 PII 难以直接喂给大模型分析；② 工业控制与复杂数据大屏（Views/Shaders/HMI）由 AI 裸写前端代码极易出现状态死锁，缺乏形式化验证与结构化节点约束；③ 想给现有智能体加一层上下文清洗、延迟触发或拒答折叠，却不想侵入式魔改宿主源码；④ 升级智能体 Prompt 或切换模型时只跑了几道静态合成题就全量上线，结果在真实生产工单上触发高危越权操作**。本文拆解如何用这套 **100% `MIT`** 开源四件套构建高可靠智能体运行时与灰度验证体系。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要在智能客服质检、金融语音核身与合规归档流水线中，通过 12 个标准 MCP 工具完成 AI 深伪人声检测（Deepfake Detection）、PII 自动消音脱敏与情绪事件分析** ➔ 选 **[`modulate-ai/velma-mcp`](https://github.com/modulate-ai/velma-mcp) + [`velma-skills`](https://github.com/modulate-ai/velma-skills)（`★ 56 + ★ 54`，`MIT`）**。
   - **通俗原理**：把 Modulate 的专业语音安全能力封装成即插即用的本地 `stdio` MCP Server（通过 `uv` 零配置拉起）：智能体在处理客户语音工单前，先调 Velma MCP 验真是否为 AI 合成诈骗语音、自动抹除录音中的个人敏感信息（PII），再提取转写文本与情绪标签。
2. **需要构建面向工业控制系统（ICS/HMI）、复杂数据视图与着色器的零缺陷前端，并让智能体通过 54 个 MCP 工具与 ACP v2 协议操作经 Lean 4.14 形式化验证的 208 类强类型节点** ➔ 选 **[`wieslawsoltes/LeanUI`](https://github.com/wieslawsoltes/LeanUI)（`★ 57`，`11 ★/d`，`MIT`）**。
   - **通俗原理**：让大模型直接手写几千行工业控制面板 React/WebGL 代码极其脆弱。`LeanUI` 将应用拆解为 208 种经过 **Lean 4.14（WASM + Native）** 形式化验证的强类型节点（63 个原子节点 + 145 个 `O(1)` 组合节点），内置 5 目标代码生成器与 54 工具 MCP 接口，让智能体在数学证明正确的轨道上拼装复杂 2D/3D 界面。
3. **需要在不修改现有智能体宿主源码的前提下，通过零依赖 YAML 与洋葱模型中间件（`before` / `after` / `observe`）挂载 7 大生命周期钩子与 `F1 = 0.933` 的拒答折叠器** ➔ 选 **[`846652073ab-eng/agent-event-hooks`](https://github.com/846652073ab-eng/agent-event-hooks)（`★ 58`，`29 ★/d`，`MIT`）**。
   - **通俗原理**：就像给智能体穿上一层可编程的“外骨骼皮肤”。无论是改写模型看到的系统上下文、在工具执行前后加硬闸门、设置延迟触发器，还是用内置 `fold.js`（`F1 = 0.933`）折叠历史对话中冗余的模型拒答废话以防污染后续推理，全部通过 7 事件 × 6 动作矩阵在外部非侵入式完成。
4. **需要在将新版本智能体预设（Prompt / Skill / 模型）推向生产前，用真实业务流量做“主实例实跑 + 影子实例零副作用干跑（Dry-Run）”的行为漂移比对** ➔ 选 **[`vladduucckk/shadow-agent`](https://github.com/vladduucckk/shadow-agent)（`★ 38`，`13 ★/d`，`MIT`）**。
   - **通俗原理**：传统 Golden Eval 只能测“几道静态考题过没过”，测不出新 Agent 在真实复杂工作区里会不会突然多删一个文件或乱调高危工具。`shadow-agent` 让线上 Primary 正常干活，同时让候选 Shadow 在同一上下文做零副作用 Dry-Run，自动生成工具调用、风险、成本与交接决策的 Drift 报告，并可作为 CI 门禁阻断危险发布。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套 100% MIT 开源四件套 vs 云厂商托管 PaaS（Azure AI Speech PII + Power Apps + Azure App Configuration Feature Flags）vs 商业 SaaS 怎么选？

- **四层开源语音防伪脱敏、形式化验证 UI、洋葱生命周期钩子与影子灰度比对架构（Path C）**：
  1. **多模态语音防伪与 PII 脱敏接入层 ➔ `modulate-ai/velma-mcp`**：通过 12 个 MCP 工具拦截 AI 深伪语音并在进入主存前脱敏 PII。
  2. **非侵入式运行时洋葱钩子与拒答折叠层 ➔ `846652073ab-eng/agent-event-hooks`**：在 7 个生命周期节点执行 YAML 边界硬闸与 `fold.js`（`F1 = 0.933`）上下文净化。
  3. **Lean 4 形式化验证 208 节点应用构建层 ➔ `wieslawsoltes/LeanUI`**：通过 54 个 MCP 工具与 ACP v2 协议驱动 5 目标代码生成。
  4. **生产流量零副作用影子比对发布层 ➔ `vladduucckk/shadow-agent`**：在推广新预设前量化 Primary vs Shadow 的工具、风险与成本漂移。
- **何时直接选云厂商托管方案？**
  - 若企业只需普通呼叫中心批量语音转写（Azure AI Speech Batch Transcription）与标准企业表单低代码开发（Power Apps），直接用云托管服务即可。
  - **何时采用本轮 100% `MIT` 开源组合（Path C）？** 当企业需要**识别针对客服/高管的 AI 深伪克隆语音**、构建**经过 Lean 4 数学证明的工业级 2D/3D 停靠控制台**、非侵入式挂载智能体生命周期钩子，并在**真实工单流量上零副作用验证新 Agent 预设的安全性**时，Path C 可节省 **96.88%** 的月度总成本。

### Q2：如何将这四个项目串联进企业智能体研发与生产发布闭环？

1. **语音安全接入与运行时洋葱中间件守护（`velma-mcp` + `agent-event-hooks`）**：
   - 外部语音工单首先经 `modulate-ai/velma-mcp` 完成深伪验真与 PII 消音；随后请求进入挂载了 `846652073ab-eng/agent-event-hooks` 的智能体运行时，通过 `before`/`after` 钩子执行 YAML 边界校验并自动折叠冗余拒答。
2. **形式化 UI 交付与影子模式灰度晋级（`LeanUI` + `shadow-agent`）**：
   - 前端与工业控制视图通过 `wieslawsoltes/LeanUI` 的 54 个 MCP 工具编排并经 Lean 4.14 校验后编译输出；每当团队更新智能体 Prompt、Skill 或切换底座模型时，先由 `vladduucckk/shadow-agent` 在真实任务流上并行跑 Shadow Dry-Run，确认风险漂移为零后才正式切流。

### Q3：企业生产落地这四个项目有哪些合规与工程边界？

- **架构师避坑红线**：
  1. **`velma-mcp` API 密钥隔离与高敏录音本地预处理**：使用 `modulate-ai/velma-mcp` 时通过环境变量安全注入 `VELMA_API_KEY`，并对检测到深伪风险的通话录音自动触发人工二次复核工单。
  2. **锁死 `agent-event-hooks` 的版本 Tag（如 `#v0.5.2`）并开启 YAML 规则静态校验**：在生产运行时引入生命周期钩子时，务必锁定 Git Tag 版本，并将高危工具拦截设为不可绕过的硬闸（Hard Gate）。
  3. **确保 `vladduucckk/shadow-agent` 的 Shadow 实例严格处于只读/Mock 工具沙箱**：在运行 Primary vs Shadow 并行比对时，必须确保 Shadow 预设的所有外部写工具（如发邮件、扣款、删库）均绑定在 Dry-Run 拦截器上，杜绝产生双倍副作用。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 8 (R996) velma-mcp + LeanUI + agent-event-hooks + shadow-agent Architecture](../../../assets/github-ai-radar-2026-12-04-r8-r996-velmamcp-leanui-eventhooks-shadowagent.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业语音深伪/PII MCP、形式化验证 UI、生命周期钩子与影子灰度选型"] --> B{"当前团队在多模态安全、高可靠 UI 与 Agent 发布上的核心痛点是什么？"}
    B -- "仅需基础云端语音转写与简单企业内部表单" --> C["选用云厂商托管 PaaS<br/>(Azure AI Speech + Power Apps + App Configuration)"]
    B -- "客服与金融语音需防范 AI 深伪人声诈骗并自动消音脱敏 PII" --> D["选用 modulate-ai/velma-mcp + velma-skills<br/>(MIT · ★56+★54 · 12 工具语音深伪检测 + PII 脱敏 + 情绪分析 MCP)"]
    B -- "工业控制与复杂 2D/3D 视图需要数学证明级可靠性与 MCP 编排" --> E["选用 wieslawsoltes/LeanUI<br/>(MIT · ★57 · Lean 4.14 验证 208 类强类型节点 + 54 工具 MCP/ACP v2)"]
    B -- "想给现有 Agent 加装上下文清洗、拒答折叠与硬门禁但不改宿主源码" --> F["选用 846652073ab-eng/agent-event-hooks<br/>(MIT · ★58 · 0 依赖 7 事件洋葱中间件 + YAML 规则 + 0.933 F1 拒答折叠)"]
    B -- "升级 Agent 提示词或模型怕线上闯祸，需在真实任务上做零副作用比对" --> G["选用 vladduucckk/shadow-agent<br/>(MIT · ★38 · Primary 实跑 + Shadow Dry-Run 行为与风险漂移门禁)"]
```

### 3.2 企业端到端受控多模态智能体与影子灰度发布参考架构图

```mermaid
flowchart LR
    subgraph Voice["1. 语音深伪检测与 PII 脱敏层"]
        VEL["modulate-ai/velma-mcp (MIT · 12 Tools)<br/>AI 深伪人声/音乐识别 · PII 脱敏 · 情绪与事件分析"]
    end

    subgraph Hooks["2. 零依赖七事件洋葱钩子层"]
        VEL --> AHOOK["846652073ab-eng/agent-event-hooks (MIT · v0.5.2)<br/>before / after / observe · YAML 硬闸 · fold.js (F1=0.933)"]
    end

    subgraph Shadow["3. 生产零副作用影子比对门禁层"]
        AHOOK --> SHAD["vladduucckk/shadow-agent (MIT · Python)<br/>Primary 实跑 vs Shadow Dry-Run · 工具/风险/成本漂移图谱"]
    end

    subgraph UI["4. Lean 4 形式化验证应用与工业 UI 层"]
        SHAD --> LEAN["wieslawsoltes/LeanUI (MIT · Lean 4.14 + TS)<br/>208 强类型节点 · 54 工具 MCP & ACP v2 · 5 目标 CodeGen"]
    end
```

### 3.3 端到端语音防伪脱敏、洋葱钩子拦截、Shadow 干跑比对与 LeanUI 形式化编译时序图

```mermaid
sequenceDiagram
    participant Ops as 架构师 / SRE
    participant Velma as modulate-ai/velma-mcp (12 Tools)
    participant Hook as agent-event-hooks (7 Lifecycle Events)
    participant Shad as vladduucckk/shadow-agent (Drift Gate)
    participant Lean as wieslawsoltes/LeanUI (Lean 4.14 + 54 MCP)

    Ops->>Velma: 1. 传入客户语音录音，执行 Deepfake 验真与 PII 敏感信息脱敏
    Velma->>Hook: 2. 脱敏工单进入 Agent 运行时，触发 before/after YAML 硬闸与拒答折叠
    Hook->>Shad: 3. 线上 Primary 处理工单，同时候选 v2 预设在 Shadow 模式零副作用干跑
    Shad-->>Ops: 4. 输出工具调用、风险与成本 Drift 报告，确认零越权漂移后放行晋级
    Ops->>Lean: 5. 通过 54 个 MCP 工具组装 208 类节点并经 Lean 4.14 形式化验证生成 5 端代码
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `modulate-ai/velma-mcp` (`★ 56`) | `wieslawsoltes/LeanUI` (`★ 57`) | `846652073ab-eng/agent-event-hooks` (`★ 58`) | `vladduucckk/shadow-agent` (`★ 38`) | 云厂商托管 PaaS（Azure Speech + Power Apps） | 商业语音鉴伪 / 工业 HMI 与盲目全量上线（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 集成深伪检测、PII 脱敏与情绪分析的 12 工具语音 MCP | Lean 4.14 形式化验证 208 节点 UI 框架与 54 工具 MCP | 零依赖 7 生命周期事件洋葱中间件与拒答折叠层 | Primary 实跑 + Shadow 干跑的智能体行为漂移门禁 | 云端通用语音转写与低代码表单平台 | 独立采购高价鉴伪/HMI 软件 + 无影子对比直接切流上线 |
| **差异化杀手锏** | **一站式覆盖 AI 深伪语音识别、PII 抹除与多维声学事件** | **Lean 4 数学证明编译器 + 54 工具 MCP/ACP v2 + 5 端生成** | **不改宿主源码，YAML 定义 7 事件钩子 + `0.933 F1` 拒答折叠** | **在真实任务流上零副作用对比新旧预设的工具与风险差异** | 云端托管免运维 | 静态评测漏检率高，盲目全量切流易引发生产事故 |
| **适用场景** | 金融/客服语音防诈核身、合规录音脱敏质检 | 工业控制（ICS/HMI）、大型数据视图与着色器可视化工作台 | 跨智能体非侵入式安全加固、上下文整形与拒答降噪 | 智能体 Prompt/Skill/底座模型升级前的金丝雀与影子验收 | 标准办公自动化与基础语音转文字 | 传统人工抽检与高风险手动发版团队 |
| **开源协议** | `MIT` | `MIT` | `MIT` | `MIT` | 商业云服务 | 闭源商业软件 |
| **月度 TCO（40 人团队）** | **四件套合建仅 `$290.00/月`**（`$58.00` API/CI 资源 + `2.32h` 维护） | 同左（静态编译与 GitHub Pages 零服务器开销） | 同左（Node >= 20 零外部依赖轻量包） | 同左（内嵌于 CI 与旁路评测流水线） | 约 `$2,520.00/月`（语音 API + 低代码按人头席位） | **`$9,300.00/月`**（`$5,120.00` 商业软件 + `41.8h` 线上回滚与返工） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 报告

> **📊 数据来源与闭式核算声明（Provenance & Closed-Form Schema）**：
> - **provenance**: `synthetic`（基于 40 人企业多模态语音安全、工业控制前端与智能体发布工程团队月度工作负载模型：`independently_reproduced = false`；底层办公硬件采购基线 `base_hardware_capex = not_measured`；Track B 单日增量 `track_b_stars_today = not_measured`）。
> - **核算公式**：
>   - **Path A（采购商业语音鉴伪与工业 HMI 软件席位 + 侵入式魔改智能体宿主源码维护钩子 + 未做影子流量比对直接升级 Agent 预设引发的生产回滚与排障人工）**：月度商业软件与 API 订阅 **`$5,120.00`** + 生产事故回滚、宿主源码冲突合并与 UI 排错人工 **`41.8h × $100.00/h = $4,180.00`** = **`$9,300.00/月`**。
>   - **Path C（自建 `modulate-ai/velma-mcp` + `wieslawsoltes/LeanUI` + `846652073ab-eng/agent-event-hooks` + `vladduucckk/shadow-agent` 全 `MIT` 开源栈）**：按需 API 与 CI 运行器分摊 **`$58.00`** + YAML 钩子与影子门禁日常维护人工 **`2.32h × $100.00/h = $232.00`** = **`$290.00/月`**。
>   - **净节省（Net Savings vs Path A）**：**`-$9,010.00/月`**（成本降低 **`96.88%`**）。

| 评估方案 | 语音安全 / 工业 UI 软件与算力成本 | 生产回滚、侵入式改码与 UI 排错人工（`$100/h`） | 月度总 TCO | 相对 Path A 净节省 | 核心架构交付收益 |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Path A：商业语音/HMI 席位 + 魔改宿主源码 + 无影子比对直接上线** | `$5,120.00` | `41.8h` (`$4,180.00`) | **`$9,300.00`** | Baseline | 宿主升级即冲突；仅靠静态考题放行新预设导致线上越权回滚 |
| **Path B：自拼 Whisper + 正则脱敏 + 手写 React 大屏 + 人工抽查日志** | `$1,290.00` | `18.0h` (`$1,800.00`) | **`$3,090.00`** | `-$6,210.00` (`-66.77%`) | 正则漏脱敏且无法识别 AI 深伪克隆音；手写大屏缺乏形式化验证 |
| **Path C：`velma-mcp` + `LeanUI` + `event-hooks` + `shadow-agent` 栈** | **`$58.00`** | **`2.32h` (`$232.00`)** | **`$290.00`** | **`-$9,010.00` (`-96.88%`)** | **12 工具语音鉴伪脱敏 + Lean 4 验证 UI + 7 事件洋葱钩子 + 影子门禁** |

- 🔗 **关联 7-Card 4:5 视觉评测报告**：[`workshops/github-trending-radar/cards.html`](../cards.html) · [`cards.en.html`](../cards.en.html)

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **在语音客服与外呼入口挂载 `modulate-ai/velma-mcp`（或 `velma-skills`）**：对高风险业务录音强制执行 Deepfake 人声检测与 PII 自动消音后再送入下游 RAG 与工单库。
- [ ] **使用 `846652073ab-eng/agent-event-hooks` 替代侵入式宿主源码修改**：通过声明式 YAML 配置 7 生命周期事件硬闸，并启用 `fold.js`（`F1 = 0.933`）折叠历史拒答噪音。
- [ ] **将 `vladduucckk/shadow-agent` 设为智能体预设/模型升级的必经 CI 门禁**：每次修改系统提示词、Skill 或切换模型时，强制在真实任务语料上对比 Primary 与 Shadow 的工具调用与风险漂移。
- [ ] **在工业控制与高可靠可视化大屏项目中采用 `wieslawsoltes/LeanUI`**：利用其 208 类强类型节点、Lean 4.14 形式化验证编译器与 54 工具 MCP 构建零状态死锁的多端界面。

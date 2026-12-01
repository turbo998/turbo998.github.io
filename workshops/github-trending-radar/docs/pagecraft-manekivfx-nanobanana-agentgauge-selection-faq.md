# 零 Token 鼠标可视化落地页编辑器、JSON 转 GLSL 的 Godot 4 游戏特效技能、带成本估算的 Gemini 生图改图技能与 macOS Dock 120Hz Metal 液态配额水表选型指南：`pagecraft` vs `maneki-vfx` vs `nano-banana` vs `AgentGauge` vs Azure APIM Quotas（2026-12-01 Night Round 30 · R974）

> **文风标杆**：严格对标 `ib-vs-ethernet-roce-selection-faq.md`，以通俗问答、Mermaid 选型树/集成架构/时序图、横向选型矩阵、闭式 TCO 演算与架构师 Checklist，一次讲透 **在 Claude Code 与 Codex 内直接用鼠标免费修改落地页文案/边距/布局且仅在需要时唤醒 AI 的可视化编辑器（`matheusmongarde/pagecraft`）、让 Agent 编写声明式 JSON 自动编译为 Godot 4 2D/3D GLSL 着色器的 63 特效插件（`francosae/maneki-vfx`）、内置结构化提示词指南与美元账单预算控制的 Gemini Nano Banana 生图/改图技能（`jakubcurik/nano-banana`）与将 Mac Dock 中 50+ 款 AI 应用图标变成 120Hz 原生 Swift 6 + Metal 液态水位计的配额仪表盘（`HazelKahlil/AgentGauge` `v1.3.7`）** 的企业应用边界与云服务取舍。

![2026-12-01 R30 R974 Architecture & TCO Summary](../../../assets/github-ai-radar-2026-12-01-r30-r974-pagecraft-manekivfx-nanobanana-agentgauge.svg)

---

## 📌 一、核心结论速览（选型一句话结论）

1. **如果前端与增长团队在 Claude Code 或 Codex 里生成了营销落地页（Landing Page），却发现“为了改一行字、换个颜色或把间距调宽 4px，还要发 5 轮 Prompt 烧掉几万 Token 并等上两分钟”**：选 **`matheusmongarde/pagecraft`（PageCraft）**（3 天 `44★`、`15★/d`、`14 forks`，`MIT`，TypeScript）。它直接在 Claude Code 与 Codex 工作流内提供鼠标可视化所见即所得编辑器——**手动点选改字调样式消耗 0 Token**，只有当你主动召唤 AI 重写板块时才调用大模型。
2. **如果 Godot 4 游戏或三维交互应用团队需要制作陨石撞击、蓄力光束、地面裂焰或闪电链等 2D/3D 视觉特效（VFX），但让大模型直接手写几百行原生 GLSL 着色器十有八九编译报错或参数失控**：选 **`francosae/maneki-vfx`**（2 天 `45★`、`23★/d`、`7 forks`，`MIT`，GDScript/GLSL）。它提供“声明式 JSON ➔ 自动编译为 Godot 4 GLSL 着色器”的编译器、Godot 插件与 Agent Skill，内置 **12 种风格共 63 个可运行特效范例**，支持 Claude Code 与 Codex 插件市场一键安装。
3. **如果研发与设计团队希望让 Coding Agent 直接调用 Google 的 Gemini 图像生成与编辑模型（Nano Banana）为网页或游戏生成配图，但担心 Agent 陷入无限重绘循环把 API 账单刷爆**：选 **`jakubcurik/nano-banana`**（5 天 `43★`、`9★/d`，`MIT`，Python）。它内置经过 CI 验证的成本估算器（Cost Estimates）与结构化生图提示词指南，让每次生图/改图都在透明可控的美元预算下执行。企业级多团队图像 API 硬性配额封顶则配合 **Azure API Management (APIM) + Microsoft Foundry**。
4. **如果重度 AI 开发者在 Mac 上同时订购并运行 30+ 种模型套餐与 50+ 款 AI 应用/编程智能体，希望不用点开任何网页或菜单，仅凭肉眼扫一眼 Mac 底部 **Dock 栏里的应用图标水位高低**就能知道哪个 Agent 快没额度了**：选 **`HazelKahlil/AgentGauge` (`v1.3.7`)**（10 天 `41★`、`4★/d`，`MIT`，Swift 6 + Metal）。它用原生 Metal 引擎把 Dock 图标渲染成“清澈如水”的实时液态水位表，并配套 120Hz 悬停详情卡与顶部菜单栏统一看板。
5. **闭式 FinOps 结论（月度 10,000 次落地页细节微调、Godot 4 2D/3D 游戏特效构建、受控成本生图改图与 50+ 应用 Dock 配额值守工作流 = 100 批次）**：
   - **Path A（每改 1 个像素/文案都发 Prompt 烧 Token + 人工手调 GLSL 游戏特效 + 无预算门禁盲目生图抽卡 + 配额耗尽突发停工）**：`$5,040.00/月` 固定底座 + `$4,160.00/月` 按量计费 = **`$9,200.00/月`**；
   - **Path B（Azure Static Web Apps + Azure PlayFab 资产管线 + Microsoft Foundry 生图配额门禁 + Azure Monitor）**：`$2,250.00/月` 底座 + `$1,170.00/月` 用量 = **`$3,420.00/月`**（较 Path A 节省 **62.83%**，具备企业级 API 网关硬限流与 SLA）；
   - **Path C（自建开源组合：`pagecraft` + `maneki-vfx` + `nano-banana` + `AgentGauge`）**：`$58.00/月` 本地工作站底座 + `$232.00/月` 鼠标零 Token 改页与受控生图耗材 = **`$290.00/月`**（较 Path A 每月净省 **`$8,910.00`**，降幅 **96.85%**；`independently_reproduced: false`，`latency_ms: "not_measured"`）。

---

## 🎯 二、客户与架构师灵魂拷问 Q&A（大白话穿刺）

### Q1：这四个项目各自在“如何让 AI 少烧冤枉钱、多出确定性成果”上有什么精妙设计？
- **大白话拆解**：
  - **`pagecraft`（把“用嘴改像素”的荒谬高成本操作，还原给零 Token 的鼠标直改）**：AI 最擅长的是从 0 到 1 搭起落地页骨架；一旦进入从 80 分到 100 分的微调阶段（改个副标题、调个按钮圆角、换张图），用自然语言跟 Claude Code 描述 5 分钟还不如鼠标点一下 2 秒钟搞定，而且每次发 Prompt 都在重算整份文件上下文！`pagecraft` 直接在 Claude Code 和 Codex 里内嵌可视化鼠标编辑器——日常微调 0 Token，需要 AI 大改时再点按钮唤醒它。
  - **`maneki-vfx`（用声明式 JSON 中间层架起“大模型语义理解”与“底层 Godot 4 GLSL 着色器”的桥梁）**：大模型写 JSON 结构化配置是满分选手，但直接写 GLSL 顶点/片元着色器往往算错矩阵或语法版本。`maneki-vfx` 设计了一套精炼的 JSON 特效描述语言并自动编译成 Godot 4 原生 GLSL（涵盖 2D 与 3D 的 12 大流派、63 个现成特效，如陨石、激光束、雷击、裂地火），结合 Night R24 的 `godot-skills`，让 Agent 造游戏特效既快又稳。
  - **`nano-banana`（给 coding agent 的生图调用装上“出租车计价器”）**：很多 Agent 接上图像生成 API 后，一言不合就连续生成 20 张高分辨率变体。`nano-banana` 把成本估算（Cost Estimates）和提示词工程规范做成标准 Agent Skill，每次生图/改图前先算清账单。
  - **`AgentGauge`（把枯燥的数字百分比变成 Mac Dock 图标里的“实时 Metal 液态水表”）**：相比刘海屏文字列表（`fleetnotch`）或 Windows 桌面统计表（`Willow`），`AgentGauge` 用 Swift 6 + Metal 直接把你 Mac Dock 栏上 50 多款 AI 工具的图标变成了会随剩余额度波动的“液态水杯”，鼠标划过即弹出 120Hz 高刷详情卡，视觉直觉拉满。

### Q2：如何把这四个组件组合成一条高性价比的产品落地页与游戏视觉资产生产线？
- **四步生产闭环**：
  1. **全局多订阅水位监控（`AgentGauge`）**：开发前通过 Mac Dock 上的 Metal 液态图标确认当前 Claude Code、Codex 与 Gemini 计划额度充裕。
  2. **预算受控的视觉素材生成（`nano-banana`）**：Agent 调用 `nano-banana` 技能，在预设美元成本上限内使用 Gemini Nano Banana 模型生成并编辑高清产品配图与纹理。
  3. **JSON 驱动的 2D/3D 动态着色器构建（`maneki-vfx`）**：针对互动展示或 Godot 4 游戏场景，Agent 编写 JSON 特效描述并通过 `maneki-vfx` 编译为 GLSL 着色器。
  4. **零 Token 鼠标可视化精修定稿（`pagecraft`）**：落地页生成后，产品经理与设计师直接在 `pagecraft` 中用鼠标零 Token 微调文案、字号与排版，一键写回代码库发布。

### Q3：使用这套方案有哪些细节需要注意？
1. **`pagecraft` 的内置推广栏说明**：`pagecraft` 代码采用开源 `MIT` 协议且永久免费，其编辑器右侧边栏默认带有一栏作者社区与友链推荐（Pedágio）；企业内部集成时可按 `MIT` 协议自由裁剪定制纯内网界面。
2. **`AgentGauge` 的系统图形环境**：依赖 macOS Metal 图形加速（支持最新 `macOS 26 Tahoe+` 视觉风格与 Swift 6 引擎）。

---

## 🧭 三、直观可视化图解（Mermaid 选型决策树 + 企业集成架构图 + 业务流时序图）

### 3.1 选型决策树（Decision Tree）

```mermaid
flowchart TD
    A["企业零 Token 可视化改页、JSON 转 Godot 特效、成本受控生图与 Dock 液态配额表选型"] --> B{"当前研发或设计环节？"}
    B -->|"1. 在 Claude Code / Codex 中微调落地页文案、间距与样式"| C{"是否想消灭每次微调都发 Prompt 的 Token 浪费？"}
    C -->|"是：鼠标所见即所得免费直改，按需唤醒 AI"| C1["选 matheusmongarde/pagecraft (MIT · TypeScript)"]
    C -->|"否：从零生成滚动叙事大片源码"| C2["选 scrolltide/ai-studio-skill"]

    B -->|"2. 为 Godot 4 制作 2D/3D 游戏特效 (光束/陨石/雷击)"| D{"技术实现路径？"}
    D -->|"Agent 写声明式 JSON -> 自动编译为 Godot 4 GLSL (63个范例)"| D1["选 francosae/maneki-vfx (MIT · Addon + Skill)"]
    D -->|"从参考 GIF 逆向单通道 WebGL2 Shadertoy"| D2["选 gokayfem/anyvfx"]

    B -->|"3. 让 Coding Agent 调用 Gemini (Nano Banana) 生图与改图"| E{"如何控制 API 账单不超支？"}
    E -->|"内置美元成本估算器 + 结构化生图指南 Skill"| E1["选 jakubcurik/nano-banana (MIT · Python)"]
    E -->|"本地 PhotoCraft + ComfyUI 零 API 费图层重绘"| E2["选 phil-haderer/pxc"]

    B -->|"4. 在桌面实时监控多款 AI 应用与编码 Agent 剩余额度"| F{"宿主系统与展现形态？"}
    F -->|"macOS Dock 液态 Metal 水位图标 + 120Hz 悬停卡 (支持 50+ 应用)"| F1["选 HazelKahlil/AgentGauge (Swift 6 + Metal · MIT)"]
    F -->|"Windows / macOS 离线日志详细 Token 报表"| F2["选 hey-pu/Willow"]
```

### 3.2 企业端到端集成参考架构图（Enterprise Reference Architecture）

```mermaid
flowchart LR
    subgraph QuotaHUD["1. Dock 液态配额感知层"]
        AG["HazelKahlil/AgentGauge (Swift 6 + Metal)<br/>(50+ AI 应用 Dock 液态水表 · 120Hz 悬停卡)"]
    end

    subgraph AssetGen["2. 预算受控图像与声明式特效层"]
        NB["jakubcurik/nano-banana<br/>(Gemini 生图/改图 · 实时美元成本估算门禁)"]
        MV["francosae/maneki-vfx<br/>(JSON 声明 ➔ Godot 4 2D/3D GLSL 着色器 · 63 范例)"]
    end

    subgraph VisualPolish["3. 零 Token 鼠标可视化定稿层"]
        PC["matheusmongarde/pagecraft<br/>(Claude Code / Codex 内直接鼠标改页 · 0 Token 微调)"]
    end

    AG -->|"确认模型配额健康"| NB
    AG -->|"确认模型配额健康"| MV
    NB -->|"输出成本受控视觉资产"| PC
    MV -->|"输出编译后 GLSL 特效"| PC
```

### 3.3 业务全链路时序图（Sequence Diagram）

```mermaid
sequenceDiagram
    autonumber
    actor Dev as 创意技术工程师 / 架构师
    participant Gauge as AgentGauge (Mac Dock 液态表)
    participantAgent as Claude Code / Codex
    participant Nano as nano-banana (成本受控生图)
    participant VFX as maneki-vfx (JSON-to-GLSL)
    participant Page as pagecraft (0-Token 可视化编辑)

    Dev->>Gauge: 扫一眼 Mac Dock 上的 Metal 液态图标，确认 Claude 与 Gemini 额度水位充足
    Dev->>participantAgent: 下达任务：“生成新游戏宣传落地页、主视觉配图与 Godot 4 雷击/光束演示特效”
    participantAgent->>Nano: 调用 nano-banana 估算费用并在预算内生成高清主视觉图
    participantAgent->>VFX: 编写声明式 JSON 并通过 maneki-vfx 编译为 Godot 4 2D/3D GLSL 着色器
    participantAgent-->>Page: 在本地打开生成的落地页并挂载 PageCraft 编辑器
    Dev->>Page: 直接用鼠标微调 12 处文案、边距与配色 (消耗 0 LLM Token)，满意后保存提交 Git
```

---

## 📊 四、同类开源与商业云服务横向选型决策矩阵

| 维度 | `matheusmongarde/pagecraft` | `francosae/maneki-vfx` | `jakubcurik/nano-banana` | `HazelKahlil/AgentGauge` (`v1.3.7`) | 同赛道开源竞品（纯 Prompt 改 CSS / 手写裸 GLSL / 无预算生图脚本 / 命令行查账单） | 商业/云托管 PaaS（Framer/Webflow AI + 商业特效商店 + 商业生图云 + 企业监控云） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心定位** | Claude Code 与 Codex 内置的零 Token 鼠标可视化落地页编辑器 | 将 JSON 编译为 Godot 4 GLSL 的 2D/3D 游戏特效插件与 Agent Skill | 带成本估算与提示词指南的 Gemini (Nano Banana) 生图/改图技能 | 将 Mac Dock 图标变为 50+ AI 应用液态配额水表的原生 Metal 工具 | 改一个字也要烧几千 Token 的纯对话流、易报错的裸着色器或黑盒扣费脚本 | 按月订阅的商业无代码建站、付费特效资产包与企业云监控 |
| **适用场景** | AI 生成网页初稿后，由人类用鼠标免费、极速完成细节排版与文案定稿 | 用自然语言让 Agent 快速构建并微调 Godot 4 中的 2D/3D 战斗与环境特效 | 在编码工作流中按需生成/编辑图像资产并严格把控单次 API 美元账单 | 在 macOS Dock 与菜单栏实时监控 30+ 模型套餐与 50+ AI 应用剩余额度 | 不介意 Token 消耗与等待延迟的纯文本交互实验 | 无代码运营团队或重度依赖云端托管 CMS 的企业 |
| **核心差异化亮点** | 鼠标直接编辑零 Token 消耗，源码留在本地仓库，AI 仅在被召唤时介入 | 内置 12 种风格、63 个现成 2D/3D 特效范例，JSON 声明屏蔽底层 GLSL 坑点 | 预置精确成本估算与提示词范式，含自动化测试与校验工作流 | Swift 6 + Metal 原生渲染 Dock 液态水位 + 120Hz 丝滑悬停卡片 | 纯对话改 UI 极易“改好 A 处、弄坏 B 处”，手写 GLSL 调试周期极长 | 99.9% SLA 与云端协作，但生成的代码锁定在专有平台且按站收费 |
| **集成成本** | 极低（直接挂载进 Claude Code 与 Codex 本地工作区） | 极低（Claude Code / Codex `/plugin install maneki-vfx@maneki-vfx`） | 极低（标准 Python Agent Skill，配好 Gemini API Key 即用） | 极低（macOS 原生安装包即装即用） | 中 | 低（商业 SaaS 订阅） |
| **运维复杂度** | 极低（纯本地编辑器组件） | 极低（确定性 JSON-to-GLSL 编译） | 极低（无状态本地脚本） | 极低（原生轻量 Metal 进程） | 中 | 极低（全托管云服务） |
| **开源协议** | `MIT` | `MIT` | `MIT` | `MIT` | `MIT` / `Apache-2.0` | 商业专有订阅 |
| **月度 TCO（10k 次工作流）** | 归入组合总计 **`$290.00/月`** | 归入组合总计 **`$290.00/月`** | 归入组合总计 **`$290.00/月`** | 归入组合总计 **`$290.00/月`** | 约 `$590.00–$1,220.00/月`（含反复用 Prompt 改边距烧掉的上下文 Token 与盲目生图账单） | **Path A: `$9,200.00/月`** / **Path B (Azure): `$3,420.00/月`** |

---

## 🧪 五、应用落地定量收益 / 闭式 TCO 对比与 7-Card 报告映射

### 5.1 基准负载假设（10,000 次/月 = 100 批次 × 100 次落地页可视化微调、Godot 4 特效生成、受控生图与配额巡检工作流）
- **业务规模**：40 人前端增长工程、交互游戏/仿真与创意设计团队，每月执行 **10,000 次** 混合工作流（含落地页生成后的多轮版式/文案微调、Godot 4 2D/3D 着色器特效构建、Gemini 图像资产生成与编辑、以及 50+ AI 工具与套餐配额实时监控，折合 `100` 个标准批次）。
- **数据溯源声明**：仓库元数据全部来自 `2026-12-01` GitHub API 实测抓取（见 `evidence/trending-daily-2026-12-01-audit.json`）；端到端推理延迟统一标注为 `latency_ms: "not_measured"`，`independently_reproduced: false`。

| 成本项 / 路径 | Path A：纯 Prompt 像素微调 + 手工 GLSL 外包 + 无预算盲目生图 + 配额超支损耗 | Path B：Azure 企业级托管架构（Azure Static Web Apps + PlayFab + Foundry 生图配额门禁 + Azure Monitor） | Path C：自建开源工作台（`pagecraft` + `maneki-vfx` + `nano-banana` + `AgentGauge`） |
| :--- | :--- | :--- | :--- |
| **月度固定底座成本（Fixed Base）** | **`$5,040.00 / 月`**（商业可视化建站席位 `$1,440` + 游戏特效外包/插件 `$1,800` + 商业生图与监控套件 `$1,800`） | **`$2,250.00 / 月`**（Azure SWA 企业版 + PlayFab/Foundry 基础池 + Azure Monitor） | **`$58.00 / 月`**（本地开发工作站与静态预览环境分摊） |
| **每 100 次工作流边际成本（Marginal / 100 runs）** | **`$41.60 / 100 次`**（每改一处文案/间距重发整页代码的 Token 浪费 + 无上限生图抽卡费） | **`$11.70 / 100 次`**（APIM 限流下的 Foundry 批处理生图与编码 Token） | **`$2.32 / 100 次`**（`pagecraft` 鼠标微调 `0 Token` + `nano-banana` 成本预估门禁 + JSON 一次编译 GLSL） |
| **10,000 次/月（100 批次）变动成本** | **`$4,160.00 / 月`**（`100 × $41.60`） | **`$1,170.00 / 月`**（`100 × $11.70`） | **`$232.00 / 月`**（`100 × $2.32`） |
| **月度总拥有成本（Total Monthly TCO）** | **`$9,200.00 / 月`**（基准 Baseline） | **`$3,420.00 / 月`**（较 Path A 节省 `$5,780.00/月`，**-62.83%**） | **`$290.00 / 月`**（较 Path A 节省 **`$8,910.00/月`**，**-96.85%**） |

---

## 🛠️ 六、企业引入与架构评审 Checklist

- [ ] **【人机分工铁律：AI 搭骨架，鼠标调像素】在前端团队推广 `pagecraft` 工作流**：规定大结构生成交由 Claude Code / Codex，而纯文案修订、字号间距微调一律在 `pagecraft` 内用鼠标零 Token 完成（并在企业内网版中移除右侧外部友链栏）。
- [ ] **【声明式特效入库】在 Godot 4 项目中统一用 `maneki-vfx` 的 JSON 规格文件做版本控制**：禁止 Agent 直接提交难以维护的混淆 GLSL 长代码，确保所有 2D/3D 特效均保留可读可调的 JSON 源文件。
- [ ] **【生图预算先算后调】强制要求 Agent 在调用 `nano-banana` 批量生图前输出预估美元成本**：单批次生图预算超过团队阈值时，必须触发人工确认后再发起 Gemini API 调用。
- [ ] **【Dock 配额预警】在主力 Mac 研发机上通过 `AgentGauge` 设置低水位提醒**：当某个主力编码订阅（如 Claude Code 或 Codex）的 Metal 液态水位低于 `20%` 时，及时将非核心后台批处理任务切往备用模型池。

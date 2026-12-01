# DeepSeek Super-Agent 桌面分派工作台、19 技能出海印尼财税合规套件、GIF 转单通道 WebGL2 着色器技能与 170 项 `llms.txt` 开发者选型目录指南：`nengyong-bot` vs `founder-id` vs `anyvfx` vs `ai-coders-library` vs Copilot Studio & Dynamics 365（2026-12-01 Night Round 18 · R962）

> **文风标杆**：严格对标 `ib-vs-ethernet-roce-selection-faq.md`，以通俗问答、Mermaid 选型树/集成架构/时序图、横向选型矩阵、闭式 TCO 演算与架构师 Checklist，一次讲透 **基于 DeepSeek Super-Agent 架构的桌面主从 Bot 派工工作台（`zhukunpenglinyutong/nengyong-bot`）、19 个面向印尼市场准入与每周 CFO 现金流诊断的 Claude 技能包（`julisman/founder-id`）、将参考特效 GIF 逆向重建为单通道零纹理 WebGL2 Shadertoy 着色器并报告逐帧误差的技能（`gokayfem/anyvfx`）与面向 AI 编码助手的 170+ 工具结构化 `llms.txt` 选型目录（`caglarsu/ai-coders-library`）** 的企业应用边界与云服务取舍。

![2026-12-01 R18 R962 Architecture & TCO Summary](../../../assets/github-ai-radar-2026-12-01-r18-r962-nengyongbot-founderid-anyvfx-aicoderslib.svg)

---

## 📌 一、核心结论速览（选型一句话结论）

1. **如果业务与研发人员希望在个人电脑桌面上拥有一个“1 个总管主 Bot 接单拆活 + 侧边栏多个专职子 Bot 各管一摊 + 顶部灵动岛展示后台长任务与定时任务”的本地工作台**：选 **`zhukunpenglinyutong/nengyong-bot`**（7 天 `68★`、`10★/d`、`13 forks`，`MIT`，TypeScript，基于 DeepSeek Super-Agent 架构）。若需企业级跨部门多智能体权限编排、连接器治理与 SLA 保障，选 **Microsoft Copilot Studio**。
2. **如果跨境消费品、零售、餐饮或 SaaS 团队计划出海印尼（Indonesia），需要在开店前模拟 100 名印尼本土消费者测定价、核查准入牌照（OSS/NIB、KBLI、BPOM、Halal 清真认证）与税种（PPh Final UMKM、PPN、PBJT），并在开业后每周自动在 `founder/reports/` 生成大白话损益表（P&L）、4 周现金流预测与成本漏损排查**：选 **`julisman/founder-id`**（11 天 `66★`、`6★/d`，`MIT`，Python/19 Claude Skills）。正式财务记账与多国税务申报则对接 **Microsoft Dynamics 365 Business Central**。
3. **如果前端与视觉工程团队想把参考 GIF 动画中的粒子光束、冲击波环或水花特效变成网页背景，但嫌视频文件太大、手写 GLSL 着色器又太难**：选 **`gokayfem/anyvfx`**（5 天 `65★`、`13★/d`，`MIT`，Python + `SKILL.md`）。Agent 自动测量参考 GIF 帧、追踪场景地标、提取逐帧关键参数表，重建为**零纹理、零缓冲区、仅单个 `mainImage` 函数**的 WebGL2 Shadertoy 片元着色器，并诚实输出全帧定量误差报告。
4. **如果研发团队面对每天涌现的几百个 Skills / MCP / Coding Agent 不知道该装哪个，希望让自己的 Claude Code 或 Codex 直接读取一份去水分的机器可读目录并反问开发者工作习惯后给出定制安装清单**：选 **`caglarsu/ai-coders-library`**（6 天 `65★`、`11★/d`、`8 forks`，`MIT`，内置 170+ 条目的 `llms.txt`，明确标注适用场景、安装路径、付费墙限制、许可证与停更预警）。
5. **闭式 FinOps 结论（月度 10,000 次桌面多 Bot 自动派工、出海本土化财税/现金流推演、WebGL2 着色器逆向重建与工具链选型咨询工作流 = 100 批次）**：
   - **Path A（商业多 Bot 桌面订阅 + 跨境财税与市场调研咨询 SaaS + 外部技术美术 Shader 定制 + 商业开发者工具目录席位）**：`$4,980.00/月` 固定底座 + `$4,020.00/月` 按量计费 = **`$9,000.00/月`**；
   - **Path B（Microsoft Copilot Studio + Dynamics 365 Business Central + Azure Container Apps GPU 评测 + GitHub Enterprise 目录治理）**：`$2,210.00/月` 底座 + `$1,150.00/月` 用量 = **`$3,360.00/月`**（较 Path A 节省 **62.67%**，满足跨国企业法定财税审计与组织级工具准入控制）；
   - **Path C（自建开源组合：`nengyong-bot` + `founder-id` + `anyvfx` + `ai-coders-library`）**：`$60.00/月` 本地工作站与静态索引底座 + `$230.00/月` BYOK 模型推理耗材 = **`$290.00/月`**（较 Path A 每月净省 **`$8,710.00`**，降幅 **96.78%**；`independently_reproduced: false`，`latency_ms: "not_measured"`）。

---

## 🎯 二、客户与架构师灵魂拷问 Q&A（大白话穿刺）

### Q1：这四个项目分别解决了企业 AI 落地中的什么“最后一公里”难题？
- **大白话拆解**：
  - **`nengyong-bot`（把“全能大乱炖对话框”拆成“主 Bot 派活 + 专职子 Bot 后台执行”）**：普通聊天软件里让一个 Agent 既写代码、又盯定时报表、又查资料，上下文很快就串味了。`nengyong-bot` 借鉴 DeepSeek Super-Agent 与 Grok 多任务交互体验，在侧边栏按职能分组管理专职子 Bot（一 Bot 一职责），主 Bot 只负责接单和分发，耗时任务直接挂到窗口顶部的“状态灵动岛（Dynamic Island）”后台静默跑，跑完再汇报。
  - **`founder-id`（出海东南亚/印尼市场的“本土化商业沙盘与每周虚拟 CFO”）**：通用商业分析 Prompt 根本算不准印尼盾（Rupiah）的 UMKM 0.5% 终局所得税（PPh Final）、BPJS 社保、THR 宗教节日津贴、BPOM 美妆食药监和 Halal 清真认证周期。`founder-id` 把这全套印尼本土法规和 QRIS 电子钱包费率硬编码进 **Build（开业前 100 名印尼买家面板模拟与准入核查）** 与 **Run（开业后每周一现金流预测、产品毛利结构与忙闲时排班）** 共 19 个 Claude 技能中，且每周报告自动落盘 `founder/reports/` 形成连续趋势账本。
  - **`anyvfx`（把几兆重的特效视频压缩成几 KB 的纯数学 WebGL2 片元着色器，还带误差验算）**：官网或大屏想要炫酷的能量光束、水波或粒子特效，放 MP4/GIF 会拖慢首屏加载且在 4K 屏发糊。`anyvfx` 提供了一套 `tools/` 帧测量工具与 `SKILL.md`：Agent 先从参考 GIF 测量静态背景地标和逐帧运动关键表，直接写出**不依赖任何外部贴图或 Framebuffer** 的单通道 WebGL2 GLSL 代码，并且每轮迭代都会计算与原 GIF 的全帧像素误差，做到诚实可验收。
  - **`ai-coders-library`（用一句 `llms.txt` 提示词让 AI 帮你从 170+ 工具里挑出最合脚的装备）**：与其自己花三天翻完几十篇“Awesome Claude Skills”软文，不如把 `ai-coders-library` 的 `llms.txt` 喂给你的 Claude Code：它会先问清楚你的技术栈、预算和本地硬件，然后从 170 个经过人工核验安装路径、明确标注免费/付费边界与许可证的工具里，为你量身开出 3–5 个最值得装的组件清单。

### Q2：如果一家出海品牌或技术工作室要把这四个组件串起来用，端到端工作流是什么？
- **四步协同流水线**：
  1. **工具链自助选型与审计（`ai-coders-library`）**：工程团队启动新项目时，先让本地 Coding Agent 读取 `ai-coders-library/main/llms.txt`，筛选出符合 `MIT`/`Apache-2.0` 开源合规要求的技能组合。
  2. **区域市场沙盘推演与周度 CFO 监控（`founder-id`）**：针对东南亚/印尼业务线，运行 `founder-id` 的 Build 技能包完成 KBLI/BPOM/Halal 准入与定价测算，并在每周一自动生成 `founder/reports/` 现金流与排班诊断。
  3. **品牌官网超轻量 WebGL2 视觉特效构建（`anyvfx`）**：将品牌视觉参考动效交给 Agent 执行 `anyvfx` 技能，编译成零外部纹理依赖的单通道 WebGL2 着色器嵌入出海落地页。
  4. **桌面多专职 Bot 日常自动化值守（`nengyong-bot`）**：在运营与研发桌面上通过 `nengyong-bot` 将“周报生成 Bot”、“竞品巡检 Bot”与“前端重构 Bot”分组托管，由主 Bot 统一调度并在顶部状态岛实时监控后台进度。

### Q3：使用这套方案有哪些必须注意的工程与合规边界？
1. **`founder-id` 财税测算与法定税务师签字的边界**：`founder-id` 提供了极佳的印尼本土税率（PPh Final UMKM、PPN、PBJT）与 OSS/NIB 牌照预检框架，但印尼地方税务局（Pajak）政策与行业 KBLI 编码存在动态调整；正式报税与申请 BPOM/Halal 证书时，必须以当地持牌税务顾问与官方 OSS 系统核定为准，搭配 **Dynamics 365 Business Central** 归档法定凭证。
2. **`anyvfx` 的单通道（Single-Pass）表现力边界**：如作者在 README 中坦诚说明，单通道无缓冲区的 `mainImage` 着色器在数学上无法 100% 像素级复刻复杂的多通道流体模拟，因此项目专门内置了逐帧误差报告，供人类设计师在“极致轻量（几 KB 代码）”与“写实复杂度”之间做透明取舍。
3. **`ai-coders-library` 的非安全背书声明**：目录收录仅代表社区实用度高，不代表已完成代码级安全审计；企业在安装任何可执行代码的第三方 Agent Skill 前，仍需配合 `ratchet` / `declaude` / `SlopSquatShield` 进行静态门禁扫描。

---

## 🧭 三、直观可视化图解（Mermaid 选型决策树 + 企业集成架构图 + 业务流时序图）

### 3.1 选型决策树（Decision Tree）

```mermaid
flowchart TD
    A["企业桌面多 Bot 派工、出海印尼 CFO 技能、WebGL2 着色器重建与工具目录选型"] --> B{"当前核心业务诉求？"}
    B -->|"1. 桌面主从多 Bot 分工与后台长任务管理"| C{"部署范围与治理要求？"}
    C -->|"个人/小团队本地桌面：主Bot派活 + 专职子Bot + 顶部任务岛"| C1["选 zhukunpenglinyutong/nengyong-bot (MIT)"]
    C -->|"跨部门企业级全托管多 Agent 编排与 DLP"| C2["选 Microsoft Copilot Studio"]

    B -->|"2. 出海印尼/东南亚商业沙盘与每周 CFO 现金流运营"| D{"处于哪个业务阶段？"}
    D -->|"开店前 100买家模拟/OSS牌照预检 + 开业后每周 P&L/现金流报告"| D1["选 julisman/founder-id (19 Claude Skills · MIT)"]
    D -->|"跨国集团正式 ERP 总账与多币种法定合并报表"| D2["选 Microsoft Dynamics 365 Business Central"]

    B -->|"3. 将参考特效 GIF 转为超轻量网页实时渲染"| E{"技术路线选择？"}
    E -->|"Agent 帧测量 + 地标追踪 -> 单通道零纹理 WebGL2 Shadertoy"| E1["选 gokayfem/anyvfx (含逐帧误差量化报告)"]
    E -->|"预渲染静音 MP4 动效组件"| E2["选 OrenFang/orencut (33 Remotion 组件)"]

    B -->|"4. 为研发团队挑选适配的 AI 编码技能与工具"| F{"选型方式？"}
    F -->|"让 Agent 读取 llms.txt 170+ 条目并按团队栈交互式推荐"| F1["选 caglarsu/ai-coders-library (含许可证与停更标注)"]
    F -->|"企业内部私有认证插件市场"| F2["选 GitHub Enterprise / 内部私有 Skill Registry"]
```

### 3.2 企业端到端集成参考架构图（Enterprise Reference Architecture）

```mermaid
flowchart LR
    subgraph Discovery["1. 工具链智能选型层"]
        LIB["caglarsu/ai-coders-library<br/>(170+ 索引 · llms.txt · 许可证与付费墙标注)"]
    end

    subgraph DesktopHub["2. 桌面主从多 Bot 调度中枢"]
        MAIN["nengyong-bot 主协调 Bot<br/>(任务拆解 · 顶部后台状态岛 · 定时调度)"]
        SUB1["专职子 Bot A：出海市场与 CFO<br/>(挂载 founder-id 19 技能)"]
        SUB2["专职子 Bot B：前端与技术美术<br/>(挂载 anyvfx 着色器技能)"]
    end

    subgraph DomainDeliverables["3. 业务与工程交付物落盘层"]
        REP["founder/reports/ 连续账本<br/>(印尼盾 P&L · 4周现金流 · OSS/BPOM/Halal 清单)"]
        GLSL["WebGL2 单通道 mainImage 着色器<br/>(零纹理 · 零缓冲 · 附全帧误差报告)"]
    end

    LIB -->|"推荐最佳开源技能组合"| MAIN
    MAIN -->|"分发经营分析任务"| SUB1
    MAIN -->|"分发视觉重建任务"| SUB2
    SUB1 --> REP
    SUB2 --> GLSL
```

### 3.3 业务全链路时序图（Sequence Diagram）

```mermaid
sequenceDiagram
    autonumber
    actor Founder as 出海业务负责人 / 架构师
    participant ACL as ai-coders-library (llms.txt)
    participant NB as nengyong-bot (主从桌面工作台)
    participant FID as founder-id (19 印尼商业技能)
    participant VFX as anyvfx (GIF-to-Shader 技能)

    Founder->>ACL: 让本地 Agent 读取 llms.txt 并根据“出海印尼 + 轻量官网”需求推荐工具栈
    ACL-->>Founder: 推荐挂载 founder-id 与 anyvfx 并核验 MIT 许可证
    Founder->>NB: 在 nengyong-bot 向主 Bot 下达：“测算雅加达新店首月现金流并把参考光束 GIF 转成官网 Shader”
    NB->>FID: 派发给【CFO 专职子 Bot】运行 100 名印尼买家面板模拟、PPh/PPN 税负与 4 周现金流预测
    FID-->>NB: 将结构化周报写入 founder/reports/ 并提示 BPOM/Halal 办理周期
    NB->>VFX: 后台状态岛并行派发给【前端专职子 Bot】运行 tools/ 帧地标测量与 GLSL 合成
    VFX-->>Founder: 输出零纹理单通道 WebGL2 着色器与逐帧误差对比报告
```

---

## 📊 四、同类开源与商业云服务横向选型决策矩阵

| 维度 | `zhukunpenglinyutong/nengyong-bot` | `julisman/founder-id` | `gokayfem/anyvfx` | `caglarsu/ai-coders-library` | 同赛道开源竞品（单窗口 Chat UI / 通用商业 Prompt / 手写 GLSL / 传统 Awesome 列表） | 商业/云托管 PaaS（Copilot Studio + Dynamics 365 + 外包技术美术 + Gartner/商业选型库） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心定位** | 主 Bot 接单拆活、侧栏专职子 Bot 执行与顶部后台任务岛的桌面端 | 涵盖印尼开店前验证（Build）与开业后每周 CFO 运营（Run）的 19 技能包 | 将参考特效 GIF 自动测量并重建为单通道 WebGL2 着色器的 Agent 技能 | 包含 170+ 实用 AI 编码工具与 `llms.txt` 交互式诊断入口的精选目录 | 上下文混杂的单会话客户端、脱离本土法规的空泛模板或纯人工编码 | 企业级全托管智能体平台、跨国 ERP 与高价商业咨询 |
| **适用场景** | 个人与敏捷团队在本地同时托管日常问答、后台长耗时任务与定时巡检 | 出海印尼零售/餐饮/美妆/电商品牌的本土税费、准入证照与每周现金流体检 | 将几 MB 的循环视觉特效压缩为几 KB 的零纹理 WebGL2 网页背景代码 | 新人入职或新项目启动时由 AI 自动问答匹配最合适的开源 Skill/MCP 组合 | 简单一次性问答或无本土化财务合规诉求的实验 | 大型跨国集团正式财务并表、全员办公治理与主机级 3D 渲染 |
| **核心差异化亮点** | 一 Bot 一职责清晰隔离 + 顶部动态任务岛可视化后台进度与定时作业 | 内置印尼盾（IDR）、PPh/PPN、OSS/NIB/BPOM/Halal、UMK/BPJS/THR 与 QRIS 规则 | `tools/` 帧地标测量 + 逐帧关键表 + 诚实输出与原 GIF 的全帧定量误差 | 每个条目均写明适用边界、安装命令、付费限制、许可证与项目停更状态 | 缺乏印尼本土财税规则沉淀、帧级误差度量或机器可读 `llms.txt` 索引 | 99.9% SLA、官方税务申报接口与商业法律背书 |
| **集成成本** | 低（桌面安装包开箱即用，侧边栏直接配置专职子 Bot） | 极低（纯 `MIT` 技能包，零注册、零外部 API Key 绑定，报告落盘本地） | 低（挂载 `SKILL.md` 与 `tools/`，粘贴输出代码即可在 Shadertoy/WebGL2 运行） | 极低（一行提示词读取 `llms.txt` 即可完成交互式诊断） | 中~高（需自行搜集印尼税法、手工描点调参 GLSL 或逐个试错仓库） | 中（企业级 ERP 实施与云租户配置） |
| **运维复杂度** | 极低（纯本机运行，状态本地持久化） | 极低（纯本地 Markdown/报告文件流转） | 极低（编译产物为单函数纯文本 GLSL，零外部纹理/视频 CDN 运维） | 极低（纯静态目录与按需拉取） | 中 | 极低（全托管云服务） |
| **开源协议** | `MIT` | `MIT` | `MIT` | `MIT` | `MIT` / `CC0-1.0` | 商业专有订阅 / 咨询按时计费 |
| **月度 TCO（10k 次工作流）** | 归入组合总计 **`$290.00/月`** | 归入组合总计 **`$290.00/月`** | 归入组合总计 **`$290.00/月`** | 归入组合总计 **`$290.00/月`** | 约 `$490.00–$980.00/月`（含外部咨询与技术美术返工耗时） | **Path A: `$9,000.00/月`** / **Path B (Azure): `$3,360.00/月`** |

---

## 🧪 五、应用落地定量收益 / 闭式 TCO 对比与 7-Card 报告映射

### 5.1 基准负载假设（10,000 次/月 = 100 批次 × 100 次多 Bot 协同、出海 CFO 诊断与前端着色器工作流）
- **业务规模**：35 人出海业务拓展、产品运营与全栈研发团队，每月执行 **10,000 次** 混合工作流（含桌面多专职 Bot 后台任务分派、印尼市场定价/税费/现金流周报推演、参考动效 GIF 转单通道 WebGL2 着色器、以及研发工具链合规选型，折合 `100` 个标准批次）。
- **数据溯源声明**：仓库元数据全部来自 `2026-12-01` GitHub API 实测抓取（见 `evidence/trending-daily-2026-12-01-audit.json`）；端到端推理延迟统一标注为 `latency_ms: "not_measured"`，`independently_reproduced: false`。

| 成本项 / 路径 | Path A：纯商业 SaaS 与外包咨询（多 Bot 商业席位 + 区域财税咨询 SaaS + 外部 Shader 定制 + 商业选型库） | Path B：Azure 企业级托管架构（Copilot Studio + Dynamics 365 Business Central + ACA GPU + GitHub Catalog） | Path C：自建开源工作台（`nengyong-bot` + `founder-id` + `anyvfx` + `ai-coders-library`） |
| :--- | :--- | :--- | :--- |
| **月度固定底座成本（Fixed Base）** | **`$4,980.00 / 月`**（商业协作席位 `$1,380` + 跨境财税咨询订阅 `$1,600` + 视觉特效外包保底 `$1,200` + 工具库席位 `$800`） | **`$2,210.00 / 月`**（Copilot Studio 租户包 + Dynamics 365 BC 基础席位 + ACA 评测底座） | **`$60.00 / 月`**（本地桌面宿主环境与内部静态镜像同步底座） |
| **每 100 次工作流边际成本（Marginal / 100 runs）** | **`$40.20 / 100 次`**（按量商业 Agent 消息包 + 财税报告生成费 + 按次视觉渲染点） | **`$11.50 / 100 次`**（Copilot Studio 消息包 + Azure OpenAI 批处理 Token） | **`$2.30 / 100 次`**（BYOK 推理 Token + 零 CDN 带宽的单通道 WebGL2 GLSL） |
| **10,000 次/月（100 批次）变动成本** | **`$4,020.00 / 月`**（`100 × $40.20`） | **`$1,150.00 / 月`**（`100 × $11.50`） | **`$230.00 / 月`**（`100 × $2.30`） |
| **月度总拥有成本（Total Monthly TCO）** | **`$9,000.00 / 月`**（基准 Baseline） | **`$3,360.00 / 月`**（较 Path A 节省 `$5,640.00/月`，**-62.67%**） | **`$290.00 / 月`**（较 Path A 节省 **`$8,710.00/月`**，**-96.78%**） |

---

## 🛠️ 六、企业引入与架构评审 Checklist

- [ ] **【职责隔离与后台限流】在 `nengyong-bot` 中为后台长任务与定时任务设置并发上限**：确保侧边栏各专职子 Bot 的工具权限按职责最小化分配，避免后台定时任务在无人值守时无限循环消耗 Token。
- [ ] **【跨境财税双轨复核】将 `founder-id` 生成的 `founder/reports/` 周报与持牌税务师/ERP 对账**：利用 `founder-id` 快速跑通印尼盾现金流预测、成本漏损排查与 OSS/BPOM/Halal 准入清单，同时在正式税务申报前与最新印尼地方税法核对。
- [ ] **【着色器误差门限与移动端帧率验收】核查 `anyvfx` 输出的全帧误差报告并在中低端移动 GPU 上实测 FPS**：确认生成的单通道 `mainImage` WebGL2 片元着色器在视觉误差可接受范围内，且不会因过高光线步进（Raymarching）循环次数导致手机浏览器发热掉帧。
- [ ] **【第三方工具引入安全扫描】对通过 `ai-coders-library` 选出的开源 Skill/MCP 执行权限与许可证复核**：遵循仓库作者提示，在根据 `llms.txt` 推荐安装任何具备代码执行能力的工具前，使用 `ratchet` 或 `declaude` 检查其请求的本地权限与许可证兼容性。

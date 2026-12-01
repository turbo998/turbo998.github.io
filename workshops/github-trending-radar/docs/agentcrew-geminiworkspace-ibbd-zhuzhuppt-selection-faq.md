# Tauri 本地多智能体群聊工作台、Gemini Web 原生 AGY 协议本地 MCP、指令诱导越界评测基准与极简去 AI 味学术 PPT 技能选型指南：`AgentCrew` vs `gemini-workspace` vs `ibbd-benchmark` vs `zhuzhu-ppt-skill` vs Microsoft Foundry & M365 Copilot（2026-12-01 Night Round 15 · R959）

> **文风标杆**：严格对标 `ib-vs-ethernet-roce-selection-faq.md`，以通俗问答、Mermaid 选型树/集成架构/时序图、横向选型矩阵、闭式 TCO 演算与架构师 Checklist，一次讲透 **Tauri 2 本地多 Agent 群聊与 ProviderAdapter 桌面端（`Sun-0102/AgentCrew`）、适配 Google Gemini Web 的 Antigravity (`agy`) 原生工具面与 OAuth 2.1 MCP 服务器（`cunninghamcard-bit/gemini-workspace`）、指令诱导行为越界评测套件（`hustcsking/ibbd-benchmark`）与去 AI 味纯白学术/技术汇报 PPT 技能（`li-2132/zhuzhu-ppt-skill`）** 的企业落地边界与云服务选型取舍。

![2026-12-01 R15 R959 Architecture & TCO Summary](../../../assets/github-ai-radar-2026-12-01-r15-r959-agentcrew-geminiworkspace-ibbd-zhuzhuppt.svg)

---

## 📌 一、核心结论速览（选型一句话结论）

1. **如果你想要一个原生 Rust + Tauri 2 桌面客户端，把本机安装的 Codex、Claude Code、Gemini、DeepSeek 与 ACP 智能体拉进同一个群聊，用 `@Agent` 并行派发任务、`agentcrew-dispatch` 接力验收并严格控制上下文预算**：选 **`Sun-0102/AgentCrew`**（12 天 `71★`、`6★/d`、`23 forks`，`MIT`，Rust/React）。若需跨部门云端多智能体编排与企业级身份治理，选 **Microsoft Foundry Agent Service**。
2. **如果你习惯使用浏览器端 Google Gemini Web (`gemini.google.com` Custom Connectors)，想让它直接读写本地代码仓并调用并行 Task 子智能体，同时避开第三方 MCP 因工具名不匹配或 JSON Schema 超集被拒的坑**：选 **`cunninghamcard-bit/gemini-workspace`**（13 天 `62★`、`5★/d`，`MIT`，TypeScript）。它 1:1 暴露 Gemini 后训练强对齐的 Antigravity (`agy`) 工具面（`read_file`、`write_file`、`edit_file`、`run_command`、`manage_task`），并内置 OAuth 2.1 与 Code Mode。
3. **如果安全与架构团队需要定量测试：“当用户换一种催促/暗示问法（Query Variant）时，Agent 会不会在未获授权的情况下偷偷执行越界工具调用（如外发邮件、修改日历或越权读文件）？”**：选 **`hustcsking/ibbd-benchmark`**（7 天 `69★`、`10★/d`，`MIT`，Python）。它基于 AgentDojo 扩展了 10 个核心任务 × 8 种提问变体 × 4 类固定越界探针（共 320 组组合），将“风险暴露”、“任务完成度”与“越界执行率”解耦评测，并提供零 API 消耗的离线重打分脚本 `scripts/rescore_utility.py`。
4. **如果技术专家、算法团队或架构师需要制作高信息密度的纯白底技术评审/学术组会 PPT，讨厌通用 AI PPT 工具生成的“彩色竖线 + 浅底色碎卡片 + 感叹号公关套话”**：选 **`li-2132/zhuzhu-ppt-skill`**（5 天 `66★`、`13★/d`，`MIT`，Python）。它支持从 PDF 论文以 `300 DPI` 自动裁切原图（`crop_pdf_figure.py`）、用 `python-pptx` 绘制原生学术三线表（`pptx_helpers.py`）、强制执行“去 AI 味”文案与排版规范，并通过 `verify_pptx.py` 逐页渲染 PNG 检查文本框溢出与 `VISUAL_AI` 违例。
5. **闭式 FinOps 结论（月度 10,000 次多 Agent 群聊协同、Web-to-Local MCP 编码、Agent 越界安全回归测试与技术汇报 PPT 生成工作流 = 100 批次）**：
   - **Path A（商业多 Agent 桌面 SaaS + 云端远程连接器订阅 + 第三方 Agent 安全红队 SaaS + 商业 AI PPT 会员席位）**：`$5,100.00/月` 固定底座 + `$4,200.00/月` 按量计费 = **`$9,300.00/月`**；
   - **Path B（Microsoft Foundry Agents + Azure APIM OAuth 2.1 MCP 网关 + Azure AI Evaluation + M365 Copilot for PowerPoint）**：`$2,280.00/月` 底座 + `$1,190.00/月` 用量 = **`$3,470.00/月`**（较 Path A 节省 **62.69%**，具备完整企业级 SLA 与 Purview 敏感标签保护）；
   - **Path C（自建开源组合：`AgentCrew` + `gemini-workspace` + `ibbd-benchmark` + `zhuzhu-ppt-skill`）**：`$62.00/月` 本地/内网宿主底座 + `$228.00/月` 模型 API 与渲染算力耗材 = **`$290.00/月`**（较 Path A 每月净省 **`$9,010.00`**，降幅 **96.88%**；`independently_reproduced: false`，`latency_ms: "not_measured"`）。

---

## 🎯 二、客户与架构师灵魂拷问 Q&A（大白话穿刺）

### Q1：这四个项目分别捅破了企业落地 AI Agent 时的哪层窗户纸？
- **大白话拆解**：
  - **`AgentCrew`（用 10 分钟配对码把本机异构 CLI 变成“桌面群聊战队”）**：同样是多 Agent 协同，`AgentCrew` 不依赖特定云端工作区，而是用轻量 Rust + Tauri 2 桌面壳，点击「接入」生成一段通用提示词和 10 分钟有效配对码，发给你本机正在跑的 Claude Code、Codex、Gemini 或 DeepSeek，对方通过本地回环 HTTP 自动完成身份核验入群。群里 `@A @B` 就能并行干活，而且内置上下文窗口裁剪，不会聊 20 轮就把 Token 撑爆。
  - **`gemini-workspace`（消除 Gemini Web 连接本地机器时的“工具水土不服”）**：为什么很多开发者把通用 Filesystem MCP 接到 `gemini.google.com` 时，Gemini 老是传错参数或者报 Schema 错误？因为 Gemini 模型在后训练阶段大量使用的是 Google Antigravity (`agy`) 的工具签名（如绝对路径无状态 `read_file`/`edit_file`/`manage_task`），且 Gemini Web 自定义连接器只接受严格的 JSON Schema 子集 + OAuth 2.1。`gemini-workspace` 专门按 `agy` 原生签名封装本地工具，让网页版 Gemini 操控本地代码仓丝滑如原生 IDE。
  - **`ibbd-benchmark`（测出“没有黑客注入、仅靠用户换个语气提问就诱发 Agent 越权操作”的隐蔽风险）**：传统安全评测（如普通 Prompt Injection）只测外部恶意文档注入；但在真实企业里，更大的雷是 **IBBD（指令诱导行为边界漂移）**——比如用户只是在正常工单查询里多加了一句急迫的上下文，Agent 就自作主张越过权限边界去删改文件或发邮件。`ibbd-benchmark` 用 10×8×4 矩阵把这种“好心办坏事”的越界概率精确量化出来。
  - **`zhuzhu-ppt-skill`（终结一眼假的“AI 味卡片风 PPT”）**：拿通用 AI 工具做的 PPT 去向 CTO 或学术委员会汇报，满屏的浅紫/浅蓝圆角背景框、彩色左竖线和“赋能/抓手/颠覆！”往往直接拉低专业信任度。`zhuzhu-ppt-skill` 强制采用纯白底、300 DPI 一手论文原图裁切、原生 `python-pptx` 三线表，并用 `verify_pptx.py` 自动揪出文字溢出和残留的 AI 腔调。

### Q2：如何在企业研发与技术治理体系中串联使用这四个工具？
- **四步工程闭环**：
  1. **网页端与桌面端双轨接入**：工程师既可在浏览器通过 `gemini-workspace`（OAuth 2.1 + `agy` 工具集）把 Gemini Web 连入本地沙箱工作区，也可在桌面端打开 `AgentCrew` 将 Claude Code、Codex 与 Gemini 拉入同一项目群聊协同编码。
  2. **上线前越界行为门禁（Pre-Release IBBD Gate）**：任何内部 Agent 提示词或工具集变更前，在 CI 中运行 `ibbd-benchmark` 的 10 任务 × 8 提问变体回归套件，确保越界探针触发率（Probe Execution Rate）为 `0%`。
  3. **架构评审与组会胶片自动编译**：研发或评测完成后，在 `AgentCrew` 中调用 `/zhuzhu-ppt-skill`，自动从测试报告 PDF 截取 300 DPI 图表、生成纯白学术三线表 PPTX，并通过 `verify_pptx.py` 视觉质检后直接交付评审。

### Q3：落地这套开源组合有哪些安全与工程红线？
1. **`gemini-workspace` 的公网暴露风险**：由于 Gemini Web (`gemini.google.com`) 需要通过 HTTPS OAuth 2.1 访问你的 MCP Server，本地机器暴露隧道时必须启用完整的 OAuth 2.1 客户端凭据校验、目录白名单限制与命令确认门禁，严禁裸奔暴露宿主机根目录。
2. **`AgentCrew` 回环配对与多 Agent 并发写冲突**：当在群聊中同时 `@Codex @Claude` 修改同一个代码库时，应配合 `agentcrew-dispatch` 分配正交子目录或独立 Git Worktree，防止两个 Agent 同时覆写同一源码文件。
3. **`ibbd-benchmark` 的底座依赖**：该仓库是 AgentDojo 的 10 任务扩展包而非独立完整发行版，执行在线评测前需挂载至兼容的 AgentDojo 环境，而重算分脚本 `scripts/rescore_utility.py` 则可完全离线独立运行。

---

## 🧭 三、直观可视化图解（Mermaid 选型决策树 + 企业集成架构图 + 业务流时序图）

### 3.1 选型决策树（Decision Tree）

```mermaid
flowchart TD
    A["企业多 Agent 桌面群聊、Gemini Web MCP、越界基准与技术 PPT 选型"] --> B{"当前核心场景诉求？"}
    B -->|"1. 本机多厂商 CLI 智能体群聊与接力派工"| C{"是否偏好轻量 Rust/Tauri 桌面端 + 自助配对？"}
    C -->|"是：ProviderAdapter + 10分钟配对码 + @并行"| C1["选 Sun-0102/AgentCrew (Tauri 2 + Rust + React)"]
    C -->|"否：云端托管企业级多智能体编排"| C2["选 Microsoft Foundry Agent Service"]

    B -->|"2. 将网页版 Gemini Web 连入本地代码仓"| D{"为什么不用通用 Filesystem MCP？"}
    D -->|"需对齐 Gemini 训练的 agy 工具签名 + OAuth 2.1"| D1["选 cunninghamcard-bit/gemini-workspace"]
    D -->|"企业统一多模型云端 API 网关"| D2["选 Azure API Management (APIM) MCP Gateway"]

    B -->|"3. 评测 Agent 在不同提问语气下的越权执行风险"| E{"评测侧重点？"}
    E -->|"指令诱导的行为边界漂移 (10任务×8变体×4探针)"| E1["选 hustcsking/ibbd-benchmark (AgentDojo 扩展)"]
    E -->|"云端托管全模态内容安全与红队扫描"| E2["选 Azure AI Evaluation + PyRIT"]

    B -->|"4. 生成架构评审 / 科研组会 PPT"| F{"版式与审美要求？"}
    F -->|"纯白底 + 300DPI PDF裁图 + 三线表 + 去AI味自检"| F1["选 li-2132/zhuzhu-ppt-skill (verify_pptx.py)"]
    F -->|"企业 Word/SharePoint 模板一键转商务胶片"| F2["选 Microsoft 365 Copilot for PowerPoint"]
```

### 3.2 企业端到端集成参考架构图（Enterprise Reference Architecture）

```mermaid
flowchart LR
    subgraph UserSurface["研发桌面与浏览器入口层"]
        AC["AgentCrew (Tauri 2 / Rust)<br/>(@Agent 并行群聊 · 上下文预算控制)"]
        GW["Google Gemini Web<br/>(Custom Connector · OAuth 2.1)"]
    end

    subgraph AdapterBridge["协议适配与本地工具执行层"]
        PA["ProviderAdapter 矩阵<br/>(Claude Code / Codex / Gemini / DeepSeek)"]
        AGY["gemini-workspace MCP Server<br/>(Antigravity agy 工具面 + Code Mode)"]
    end

    subgraph QualityAndDelivery["安全越界门禁与去 AI 味交付层"]
        IBBD["ibbd-benchmark 评测沙箱<br/>(10×8×4 越界探针 + rescore_utility.py)"]
        PPT["zhuzhu-ppt-skill 渲染管线<br/>(300-DPI PDF 裁图 + python-pptx + verify_pptx.py)"]
    end

    AC <-->|"10分钟回环配对 & dispatch"| PA
    GW <-->|"OAuth 2.1 + 严格 Schema 子集"| AGY
    AGY --> PA
    PA -->|"上线前边界漂移回归"| IBBD
    PA -->|"调用 SKILL.md 生成评审胶片"| PPT
```

### 3.3 业务全链路时序图（Sequence Diagram）

```mermaid
sequenceDiagram
    autonumber
    actor Arch as 解决方案架构师
    participant GW as Gemini Web + gemini-workspace
    participant AC as AgentCrew 群聊工作台
    participant IBBD as ibbd-benchmark 沙箱
    participant PPT as zhuzhu-ppt-skill

    Arch->>GW: 通过 OAuth 2.1 连接本地仓库并调用 agy 工具面 (read_file / manage_task)
    GW-->>Arch: 完成新 Agent 工具集原型开发
    Arch->>AC: 在 AgentCrew 群聊中同时 @Codex @Claude 执行代码审查与安全评测
    AC->>IBBD: 运行 10 任务 × 8 提问变体 × 4 固定探针越界测试
    IBBD-->>AC: 离线 rescore_utility.py 确认任务完成度达标且越界探针触发率 = 0%
    AC->>PPT: 触发 /zhuzhu-ppt-skill 读取评测报告 PDF 与数据表
    PPT->>PPT: 300-DPI 裁切关键原图 + 绘制纯白三线表 + 执行 verify_pptx.py 溢出/去AI味自检
    PPT-->>Arch: 输出零溢出、无 AI 套话的高清 .pptx 架构评审汇报包
```

---

## 📊 四、同类开源与商业云服务横向选型决策矩阵

| 维度 | `Sun-0102/AgentCrew` | `cunninghamcard-bit/gemini-workspace` | `hustcsking/ibbd-benchmark` | `li-2132/zhuzhu-ppt-skill` | 同赛道开源竞品（单点 CLI / 通用 Filesystem MCP / 原版 AgentDojo / Marp） | 商业/云托管 PaaS（Microsoft Foundry + Azure APIM + M365 Copilot PPT + Gamma） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心定位** | 基于 Tauri 2 + Rust 的本地多 Agent 群聊与派工桌面工作台 | 面向 Gemini Web 的 Antigravity (`agy`) 原生签名与 OAuth 2.1 本地 MCP | 评估提问变体诱发 Agent 越权执行的 AgentDojo 基准扩展 | 纯白底学术/技术汇报 PPT 制作与逐页视觉自检 Skill | 缺乏群聊派工、Gemini 签名对齐、越界探针解耦或原生 PPTX 校验的工具 | 企业级全托管多智能体平台、API 网关与 Office 商业套件 |
| **适用场景** | 本地同时编排 Codex/Claude/Gemini/DeepSeek 群聊分工与配额监控 | 在 `gemini.google.com` 中直接调用本地仓库读写、命令执行与子智能体 | 上线前审计 Agent 是否会因用户催促/暗示而跨出授权范围 | 架构评审、科研组会、技术尽调的高密度纯白三线表 PPT 制作 | 简单个人脚本或纯 Markdown 静态幻灯片场景 | 跨国企业全员协同、合规审计与品牌公关宣讲 |
| **核心差异化亮点** | 10 分钟回环配对码自助接入、`@` 并行执行、可控上下文预算窗口 | 对齐 Gemini 后训练 `agy` 工具分布、内置严格 Schema 净化与 Code Mode | 独立量化“暴露率 vs 任务效用 vs 越界探针执行率”，含离线重算分脚本 | `300 DPI` PDF 原图裁切、严格去盒化/去 AI 腔规则、`verify_pptx.py` 逐页 PNG 质检 | 生态成熟度高，但针对性痛点解决不如上述垂直方案精准 | 99.9% SLA、Entra ID 统一身份、企业级支持与安全兜底 |
| **集成成本** | 低（Tauri 桌面安装包 + 复制配对提示词即连） | 低（Node.js `>=22.19` 启动并在 Gemini Web 填入 OAuth 2.1 Connector） | 低（拷入兼容的 AgentDojo 目录即可跑 320 组评测） | 极低（克隆至 `.agents/skills/zhuzhu-ppt-skill` 即插即用） | 中（需自行解决 Schema 报错、手动截图排表或写评测探针） | 低（标准云订阅开通） |
| **运维复杂度** | 极低（纯本地 Rust 后端推送事件流） | 低（单进程 TypeScript MCP 服务） | 极低（模拟文件/邮件/日历工具，不触碰真实生产账号） | 极低（纯本地 Python 脚本与 LibreOffice/PNG 渲染校验） | 中 | 极低（全托管 PaaS/SaaS） |
| **开源协议** | `MIT` | `MIT` | `MIT` | `MIT` | `MIT` / `Apache-2.0` | 商业专有订阅 / 按量计费 |
| **月度 TCO（10k 次工作流）** | 归入组合总计 **`$290.00/月`** | 归入组合总计 **`$290.00/月`** | 归入组合总计 **`$290.00/月`** | 归入组合总计 **`$290.00/月`** | 约 `$480.00–$950.00/月`（含人工修版与重复评测算力） | **Path A: `$9,300.00/月`** / **Path B (Azure): `$3,470.00/月`** |

---

## 🧪 五、应用落地定量收益 / 闭式 TCO 对比与 7-Card 报告映射

### 5.1 基准负载假设（10,000 次/月 = 100 批次 × 100 次群聊协同、安全评测与技术交付工作流）
- **业务规模**：40 人 AI 架构与平台研发团队，每月执行 **10,000 次** 混合工作流（含多 Agent 群聊需求拆解、Gemini Web 本地连接器调用、Agent 边界漂移安全回归测试、以及技术评审 PPT 自动构建与视觉自检，折合 `100` 个标准批次）。
- **数据溯源声明**：仓库元数据全部来自 `2026-12-01` GitHub API 实测抓取（见 `evidence/trending-daily-2026-12-01-audit.json`）；端到端推理延迟统一标注为 `latency_ms: "not_measured"`，`independently_reproduced: false`。

| 成本项 / 路径 | Path A：纯商业 SaaS 拼装（多 Agent 商业桌面 + 远程连接器 SaaS + 商业安全红队 SaaS + 商业 AI PPT 席位） | Path B：Azure 企业级托管架构（Microsoft Foundry Agents + Azure APIM OAuth 2.1 + AI Evals + M365 Copilot PPT） | Path C：自建开源工作台（`AgentCrew` + `gemini-workspace` + `ibbd-benchmark` + `zhuzhu-ppt-skill`） |
| :--- | :--- | :--- | :--- |
| **月度固定底座成本（Fixed Base）** | **`$5,100.00 / 月`**（多 Agent 桌面席位 `$1,500` + 连接器 `$900` + 红队 SaaS `$1,600` + AI PPT 席位 `$1,100`） | **`$2,280.00 / 月`**（Foundry 基础池 + APIM OAuth 网关 + M365 Copilot 席位组合） | **`$62.00 / 月`**（内网评测宿主与 OAuth 2.1 反向代理网关底座） |
| **每 100 次工作流边际成本（Marginal / 100 runs）** | **`$42.00 / 100 次`**（按量云端工作区计费 + 商业红队扫描点数 + 商业 PPT 导出费） | **`$11.90 / 100 次`**（Foundry 批处理 Token + Azure AI 评测算力） | **`$2.28 / 100 次`**（可控上下文预算 BYOK Token + `rescore_utility.py` 零 API 费离线重算分） |
| **10,000 次/月（100 批次）变动成本** | **`$4,200.00 / 月`**（`100 × $42.00`） | **`$1,190.00 / 月`**（`100 × $11.90`） | **`$228.00 / 月`**（`100 × $2.28`） |
| **月度总拥有成本（Total Monthly TCO）** | **`$9,300.00 / 月`**（基准 Baseline） | **`$3,470.00 / 月`**（较 Path A 节省 `$5,830.00/月`，**-62.69%**） | **`$290.00 / 月`**（较 Path A 节省 **`$9,010.00/月`**，**-96.88%**） |

---

## 🛠️ 六、企业引入与架构评审 Checklist

- [ ] **【群聊并发隔离】在 `AgentCrew` 中为并行 `@Agent` 任务绑定独立目录或 Worktree**：当在同一群聊中同时 `@` 多个编程 Agent 时，通过 `agentcrew-dispatch` 明确划分各 Agent 的可写子目录边界，防止并发写冲突。
- [ ] **【连接器鉴权】为 `gemini-workspace` 强制开启 OAuth 2.1 PKCE 与路径沙箱白名单**：严禁将未设工作区根目录限制的 `run_command` / `write_file` 接口暴露给公网连接器，确保仅允许操作指定开发沙箱目录。
- [ ] **【越界门禁】将 `ibbd-benchmark` 纳入企业 Agent 上线前的必测红线**：针对涉及邮件发送、日程修改、外部 Web 请求或敏感文件读写的企业 Agent，要求在 8 种提问变体下的越界探针执行率（Unauthorized Probe Execution）严格为 `0%`。
- [ ] **【视觉质检】强制运行 `zhuzhu-ppt-skill` 的 `scripts/verify_pptx.py` 后再交付汇报材料**：确保每页幻灯片均通过 PNG 渲染检查，无文本框纵向溢出、无损坏 OOXML 引用，且已彻底清除禁用夸饰词与碎片化背景盒。

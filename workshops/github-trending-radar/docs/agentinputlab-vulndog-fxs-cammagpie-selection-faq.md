# 任务感知智能体输入评测套件、45.6 万离线 CVE/CWE 流量伴侣代理、合盖不断连 `dtach` 云沙箱 CLI 与网关内建历史图片省略插件选型指南：`AgentInputLab` vs `VulnDog` vs `fxs` vs `CAM-magpie` vs Azure AI Evaluation（2026-12-01 Night Round 31 · 🏆 R975 里程碑）

> **文风标杆**：严格对标 `ib-vs-ethernet-roce-selection-faq.md`，以通俗问答、Mermaid 选型树/集成架构/时序图、横向选型矩阵、闭式 TCO 演算与架构师 Checklist，一次讲透 **面向 LLM 智能体组装与评测任务感知输入干预的 Python/TS 工具包（`Data-Designer/AgentInputLab-toolkit`）、基于 45.6 万条离线 CVE/CWE/Exploit 记录被动高亮渗透测试流量的零依赖本地代理（`Keutonim/VulnDog`）、通过 `dtach` 实现笔记本合盖休眠不断连并支持快照秒启与闲置自停的 Vercel Sandbox 智能体运行器（`fazxes/fxs`）与在 Magpie 网关内部自动省略历史旧图并支持 `cam_view_image` 按需取回以消除上游代理抢占的插件（`zhaobomin/CAM-magpie`）** 的企业落地边界与云服务取舍。

![2026-12-01 R31 R975 Architecture & TCO Summary](../../../assets/github-ai-radar-2026-12-01-r31-r975-agentinputlab-vulndog-fxs-cammagpie.svg)

---

## 📌 一、核心结论速览（选型一句话结论）

1. **如果 AI 平台与评测工程团队想定量弄清楚：“在不换底座模型的前提下，对喂给 Agent 的任务输入做哪类结构化预处理或上下文干预（Input Interventions），最能提升工具调用成功率并降低幻觉？”**：选 **`Data-Designer/AgentInputLab-toolkit`（`agentinputlab`）**（8 天 `43★`、`5★/d`，`MIT`，Python 工具包 + 强类型 JS 客户端，已上架 PyPI）。若需对接云端托管安全与质量打分管线，搭配 **Azure AI Evaluation SDK**。
2. **如果应用安全（AppSec）与授权渗透测试人员在测试内部 Web/API 时，每天面对代理历史里几千条普通 HTTP 请求眼花缭乱，希望有一个**零运行时依赖、纯 Python 标准库、100% 离线**的本地伴侣代理，自动比对 **456,000 条 CVE / CWE / Exploit 特征库**，帮你标出“哪几条请求长得最像已知漏洞模式值得深挖（Advisory Candidates）”**：选 **`Keutonim/VulnDog`**（8 天 `42★`、`5★/d`、`7 forks`，`MIT`，Python 3.11+）。
3. **如果开发者希望把本地 `claude`（Claude Code）、`codex`、`opencode` 或 `fx` 放到 **Vercel Sandboxes** 云沙箱里跑长耗时任务，既要合上笔记本睡觉时云端任务继续跑，又讨厌 `tmux` 破坏原生终端的鼠标滚轮翻页和复制粘贴体验**：选 **`fazxes/fxs`**（8 天 `40★`、`5★/d`，`MIT`，Python）。它基于 `dtach` 保持云端进程跨休眠存活、保留 100% 原生终端滚屏手感，并提供快照预热启动（`fxs init`）、空闲自动关停（Idle Auto-Stop）与本地文件双向同步。
4. **如果在 Claude Code 或 Codex 桌面端调试前端 UI 时发了十几张截图，发现此后每一轮纯文字对话都会把前面所有历史大图重新编码发一遍，而且独立运行原版 Context Attachment Manager (CAM) 前置代理又会和本地 **Magpie** 网关互相抢占修改 Codex 上游地址**：选 **`zhaobomin/CAM-magpie`**（6 天 `40★`、`7★/d`，`MIT`，TypeScript）。它直接作为纯 Magpie 插件运行在网关内部：自动索引附件、在后续轮次省略历史旧图，当 Agent 确实需要重看某张旧图时再通过 `cam_view_image` 工具按需取回物化！
5. **闭式 FinOps 结论（月度 10,000 次输入干预评测、45.6 万 CVE 流量初筛、跨休眠云沙箱编码与历史截图按需省略工作流 = 100 批次）**：
   - **Path A（未裁剪粗糙输入重跑 + 商业威胁情报代理订阅 + 笔记本休眠断连废片 + 历史 Base64 大图每轮重复计费）**：`$5,260.00/月` 固定底座 + `$4,340.00/月` 按量计费 = **`$9,600.00/月`**；
   - **Path B（Azure AI Evaluation SDK + Microsoft Defender 漏洞管理 + Azure Dev Box 休眠保持 + APIM 缓存）**：`$2,350.00/月` 底座 + `$1,210.00/月` 用量 = **`$3,560.00/月`**（较 Path A 节省 **62.92%**，具备企业级漏洞资产盘点与 SLA）；
   - **Path C（自建开源组合：`AgentInputLab-toolkit` + `VulnDog` + `fxs` + `CAM-magpie`）**：`$62.00/月` 闲置自停云沙箱与本地网关底座 + `$238.00/月` 省略历史旧图与精选输入后的精简 Token 耗材 = **`$300.00/月`**（较 Path A 每月净省 **`$9,300.00`**，降幅 **96.88%**；`independently_reproduced: false`，`latency_ms: "not_measured"`）。

---

## 🎯 二、客户与架构师灵魂拷问 Q&A（大白话穿刺）

### Q1：这四个项目分别解决了企业 AI 工程中哪四个容易被忽视的“效率与账单黑洞”？
- **大白话拆解**：
  - **黑洞 1：多轮对话里的“历史截图复读税”（`CAM-magpie` 解决）**：你在第 2 轮发了 3 张 4K 报错截图给 Codex / Claude Code，到了第 25 轮你其实已经在改后端数据库了，但客户端依然把第 2 轮那 3 张大图原封不动塞在消息数组里发给上游 API！更烦人的是如果你用 Magpie 做统一网关，再装一个独立前置代理去删图就会发生端口和配置打架。`CAM-magpie` 直接做成 Magpie 内部插件：客户端上游永远只指 Magpie，网关自动把旧轮次的圖片替换成轻量占位符，只有当模型主动调 `cam_view_image` 时才把原图物化取回，省下海量多模态输入 Token。
  - **黑洞 2：合上笔记本电脑去开会，正在跑的 Agent 任务直接断网暴毙（`fxs` 解决）**：在本地跑长任务不敢合盖；放到远程服务器用 `tmux` 又会导致原生终端的滚轮回翻和鼠标框选复制变得极其别扭。`fxs` 利用精巧的 `dtach` 机制在 Vercel Sandbox 云端托管 `claude` / `codex` / `opencode`——合盖休眠完全不断连，打开电脑重连后依然是丝滑的原生终端滚屏，而且任务跑完闲置自动停机省钱。
  - **黑洞 3：安全工程师抓包几千条 HTTP 请求，全靠肉眼滚屏找漏洞切入点（`VulnDog` 解决）**：`VulnDog` 不做喧宾夺主的“全自动乱发包扫描器”（避免把目标打挂或产生一堆假阳性报告），而是做一个安静的**被动本地代理伴侣**——你照常点测业务流程，它在本地用零依赖 Python 标准库实时比对内置的 **45.6 万条离线 CVE/CWE/Exploit 特征**，把最可疑的请求高亮出来供你深挖，全程零流量外发。
  - **黑洞 4：拍脑袋改 Prompt 格式，缺乏科学的输入干预对照组实验（`AgentInputLab-toolkit` 解决）**：`AgentInputLab` 提供了标准化的 Python 与强类型 JS 套件，专门用于构造和评测不同任务感知输入干预策略（Task-Aware Input Interventions）对 Agent 表现的真实增益。

### Q2：如何把这四个组件组合成一条“输入优化 ➔ 网关省图 ➔ 云沙箱持久执行 ➔ 安全代理伴随验收”的闭环？
- **四步工程闭环**：
  1. **输入结构化评测（`AgentInputLab`）**：在进入大规模开发前，通过 `agentinputlab` 验证最优的任务输入模板与上下文组织结构。
  2. **网关内建旧图省略（`CAM-magpie`）**：在开发机 Magpie 网关挂载 `CAM-magpie`，确保 Claude Code 与 Codex Desktop 多模态会话自动省略过时截图并支持按需 `cam_view_image` 取回。
  3. **跨休眠云沙箱持久编码（`fxs`）**：通过 `fxs` 在预热快照的 Vercel Sandbox 中启动 `dtach` 持久会话，无惧笔记本移动与休眠中断。
  4. **45.6 万 CVE 离线特征伴随审计（`VulnDog`）**：对构建出的 Web/API 服务执行人工与 Agent 联合验收时，流量经由本机 `VulnDog` 代理比对 45.6 万条漏洞模式，高亮潜在风险点。

### Q3：使用这套方案有哪些合规与工程边界？
1. **`VulnDog` 的“候选提示（Advisory Candidates）”定位与授权红线**：正如作者明确强调，`VulnDog` 标记出的匹配项是辅助深挖的“线索候选（Advisory Candidates）”而非最终确权漏洞（Findings），需由安全工程师进一步验证；且必须仅在已获授权的企业内网或合法漏洞赏金目标上使用。
2. **`CAM-magpie` 的版本匹配**：已在 Magpie `0.1.4777` 上完成对 Claude Code 与 Codex 桌面端（含固定发送、暂停与恢复）的实测验证，团队部署时应对齐 Magpie 插件接口版本。

---

## 🧭 三、直观可视化图解（Mermaid 选型决策树 + 企业集成架构图 + 业务流时序图）

### 3.1 选型决策树（Decision Tree）

```mermaid
flowchart TD
    A["企业输入干预评测、45.6万CVE被动代理、合盖不断连云沙箱与网关图片省略选型"] --> B{"当前要解决哪一环节的工程痛点？"}
    B -->|"1. 科学评测不同输入格式/上下文干预对 Agent 的效果"| C{"技术栈需求？"}
    C -->|"Python 工具包 + 强类型 JS 客户端 + Worker 适配器"| C1["选 Data-Designer/AgentInputLab-toolkit (PyPI · MIT)"]
    C -->|"云端全托管大模型安全与质量打分"| C2["选 Azure AI Evaluation SDK"]

    B -->|"2. 在安全测试中从海量 HTTP 抓包里快速定位疑似漏洞请求"| D{"是否要求 100% 离线、零依赖且不主动乱发攻击包？"}
    D -->|"是：本地被动代理 + 45.6 万条离线 CVE/CWE/Exploit 特征匹配"| D1["选 Keutonim/VulnDog (Python 3.11+ stdlib · MIT)"]
    D -->|"否：针对 LLM/RAG/MCP 的主动重放渗透扫描"| D2["选 capture0x/redwitness"]

    B -->|"3. 在云沙箱中持久运行 Claude/Codex/OpenCode 且合上笔记本不断连"| E{"终端体验与底层平台？"}
    E -->|"Vercel Sandboxes + dtach 保留原生滚屏/复制 + 闲置自停"| E1["选 fazxes/fxs (MIT · 支持快照启动与文件同步)"]
    E -->|"自有 Linux KVM 裸机毫秒级 Firecracker 分叉"| E2["选 arjunkshah12345-hash/jasmine-sandbox"]

    B -->|"4. 省略长对话里的历史旧截图且不与 Magpie 网关抢占配置"| F{"是否已在使用 Magpie 网关？"}
    F -->|"是：纯 Magpie 内部插件 + 自动省旧图 + cam_view_image 按需取回"| F1["选 zhaobomin/CAM-magpie (MIT · TypeScript)"]
    F -->|"否：Apple Silicon 多 Agent 共享纯文本增量记忆"| F2["选 0xTaoZ/onebrain-rooms"]
```

### 3.2 企业端到端集成参考架构图（Enterprise Reference Architecture）

```mermaid
flowchart LR
    subgraph InputAndGateway["1. 输入干预与网关旧图裁剪层"]
        AIL["AgentInputLab-toolkit<br/>(任务感知输入组装与合成评测)"]
        CAM["zhaobomin/CAM-magpie (Magpie 插件)<br/>(索引附件 · 省略历史旧图 · cam_view_image 按需物化)"]
    end

    subgraph CloudSandbox["2. 跨休眠持久云沙箱执行层 (fazxes/fxs)"]
        FXS["fxs + Vercel Sandboxes<br/>(快照秒启 · dtach 合盖不断连 · 闲置自停 · 文件同步)"]
    end

    subgraph SecVerify["3. 45.6 万离线 CVE 被动伴随审计层"]
        VDG["Keutonim/VulnDog (零依赖本地代理)<br/>(比对 456k CVE/CWE/Exploit 离线库 · 高亮可疑请求)"]
    end

    AIL -->|"输出最优输入模板"| CAM
    CAM <-->|"零配置冲突代理 Claude / Codex"| FXS
    FXS -->|"测试请求路由经由本地被动代理"| VDG
```

### 3.3 业务全链路时序图（Sequence Diagram）

```mermaid
sequenceDiagram
    autonumber
    actor Eng as 全栈安全与平台工程师
    participant Lab as AgentInputLab (输入评测)
    participant Mag as Magpie + CAM-magpie 插件
    participant Fxs as fxs (Vercel Sandbox + dtach)
    participant Dog as VulnDog (456k CVE 离线代理)

    Eng->>Lab: 评估并选定针对复杂 Web 重构任务的最佳输入干预模板
    Eng->>Fxs: 执行 fxs 启动预热快照沙箱，在 dtach 会话中运行 Claude Code / Codex (合上笔记本移动亦不断连)
    Fxs->>Mag: 多轮调试中上传 8 张 UI 截图，经由 Magpie 网关转发模型请求
    Mag->>Mag: CAM-magpie 自动省略前序轮次的旧截图，仅在模型调用 cam_view_image 时按需取回原图
    Eng->>Dog: 将新构建服务的验收流量路由经过本地零依赖 VulnDog 代理
    Dog-->>Eng: 离线比对 45.6 万条 CVE/CWE/Exploit 记录，高亮 2 条疑似越权/注入特征请求供深入排查
```

---

## 📊 四、同类开源与商业云服务横向选型决策矩阵

| 维度 | `Data-Designer/AgentInputLab-toolkit` | `Keutonim/VulnDog` | `fazxes/fxs` | `zhaobomin/CAM-magpie` | 同赛道开源竞品（手工拼 Prompt / 裸 mitmproxy / 裸 SSH+tmux / 独立前置 CAM 代理） | 商业/云托管 PaaS（商业 Prompt 评测云 + Burp Suite Enterprise + 常驻云主机 + 云网关） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心定位** | 任务感知的 Agent 输入干预组装与评测 Python/JS 工具包 | 内置 45.6 万条离线 CVE/CWE/Exploit 特征的零依赖本地被动代理 | 在 Vercel Sandboxes 中用 `dtach` 持久运行多款 Coding Agent 的 CLI | 内嵌于 Magpie 网关的按需图片上下文省略与取回插件 | 缺乏对照评测的野生脚本、无漏洞库评分的抓包器或相互抢改配置文件的双代理 | 商业评测 SaaS、高价商业安全扫描器与 24/7 计费云桌面 |
| **适用场景** | 系统性对比不同输入结构与上下文改写对 Agent 成功率的影响 | 渗透测试与安全复核时，在本地被动筛出符合已知 CVE/CWE 模式的请求 | 笔记本随时合盖移动、同时要求云端 Agent 持续干活且保留原生终端滚屏 | 在使用 Magpie 管理 Claude Code / Codex 时大幅削减历史图片重复计费 | 单次短会话、纯文本无截图项目或固定台式机开发 | 千人级企业安全运营中心（SOC）与全托管云原生研发平台 |
| **核心差异化亮点** | 同时提供 Python 库与强类型 JS 客户端，分离纯净代码与实验数据 | **0 运行时依赖**（纯 Python 标准库）+ **456k 离线记录**，只出线索绝不乱报假漏洞 | 用 `dtach` 替代 `tmux` 保留原生终端滚屏/复制粘贴，支持快照秒启与闲置自停 | 彻底解决原版 CAM 与 Magpie 争抢 Codex 上游地址冲突，支持 `cam_view_image` 按需取图 | 历史截图在 20 轮对话中被重发 20 次，或 `tmux` 破坏终端原生复制体验 | 99.9% SLA 与企业级报表，但按席位/按流量持续高额收费 |
| **集成成本** | 极低（`pip install agentinputlab` 即装即用） | 极低（Python 3.11+ 零依赖直接启动本地代理端口） | 低（`fxs init` 交互式或 `--yes` 一键配置 Vercel 沙箱与快照） | 极低（作为纯 Magpie 插件直接装入 Magpie `0.1.4777+`） | 中（需手写代理链转发或调教 `tmux` 键位映射） | 低~中（商业采购） |
| **运维复杂度** | 极低（纯本地/CI 库） | 极低（100% 离线特征库，零外部网络依赖） | 极低（内置 Idle Auto-Stop 与文件同步） | 极低（跟随 Magpie 网关生命周期） | 中 | 极低（全托管云服务） |
| **开源协议** | `MIT` | `MIT` | `MIT` | `MIT` | `MIT` / `Apache-2.0` | 商业专有订阅 |
| **月度 TCO（10k 次工作流）** | 归入组合总计 **`$300.00/月`** | 归入组合总计 **`$300.00/月`** | 归入组合总计 **`$300.00/月`** | 归入组合总计 **`$300.00/月`** | 约 `$650.00–$1,380.00/月`（含旧截图重复发送吞噬的视觉 Token 与断连重跑） | **Path A: `$9,600.00/月`** / **Path B (Azure): `$3,560.00/月`** |

---

## 🧪 五、应用落地定量收益 / 闭式 TCO 对比与 7-Card 报告映射

### 5.1 基准负载假设（10,000 次/月 = 100 批次 × 100 次输入评测、CVE 流量初筛、持久云沙箱与图片上下文裁剪工作流）
- **业务规模**：45 人 AI 平台工程、应用安全（AppSec）与全栈研发团队，每月执行 **10,000 次** 混合工作流（含任务感知输入干预回归评测、Web/API 测试流量 45.6 万 CVE/CWE 模式被动筛查、跨笔记本休眠的云端沙箱编码任务、以及多轮带图 UI 调试会话的旧图自动省略，折合 `100` 个标准批次）。
- **数据溯源声明**：仓库元数据全部来自 `2026-12-01` GitHub API 实测抓取（见 `evidence/trending-daily-2026-12-01-audit.json`）；端到端推理延迟统一标注为 `latency_ms: "not_measured"`，`independently_reproduced: false`。

| 成本项 / 路径 | Path A：未裁剪输入 + 商业威胁情报代理 + 休眠断连废片 + 历史大图每轮重复计费 | Path B：Azure 企业级托管架构（Azure AI Evaluation SDK + Defender 漏洞管理 + Dev Box + APIM 缓存） | Path C：自建开源工作台（`AgentInputLab` + `VulnDog` + `fxs` + `CAM-magpie`） |
| :--- | :--- | :--- | :--- |
| **月度固定底座成本（Fixed Base）** | **`$5,260.00 / 月`**（商业评测与威胁情报席位 `$2,160` + 24/7 常驻云开发机 `$1,800` + 多模态网关商业版 `$1,300`） | **`$2,350.00 / 月`**（Azure AI Eval + Defender VM 底座 + 自动休眠 Dev Box 池） | **`$62.00 / 月`**（`fxs` 闲置自停快照存储与本地网关宿主机分摊） |
| **每 100 次工作流边际成本（Marginal / 100 runs）** | **`$43.40 / 100 次`**（20 轮对话重复发送 10 张历史大图的高额多模态 Token + 笔记本休眠断连重跑浪费） | **`$12.10 / 100 次`**（按需唤醒云主机 + Foundry 缓存多模态 Token） | **`$2.38 / 100 次`**（`CAM-magpie` 自动省略旧图省去 80%+ 历史图像 Token + `VulnDog` 零依赖离线筛查） |
| **10,000 次/月（100 批次）变动成本** | **`$4,340.00 / 月`**（`100 × $43.40`） | **`$1,210.00 / 月`**（`100 × $12.10`） | **`$238.00 / 月`**（`100 × $2.38`） |
| **月度总拥有成本（Total Monthly TCO）** | **`$9,600.00 / 月`**（基准 Baseline） | **`$3,560.00 / 月`**（较 Path A 节省 `$6,040.00/月`，**-62.92%**） | **`$300.00 / 月`**（较 Path A 节省 **`$9,300.00/月`**，**-96.88%**） |

---

## 🛠️ 六、企业引入与架构评审 Checklist

- [ ] **【输入干预先评测后上线】使用 `AgentInputLab-toolkit` 为核心 Agent 建立合成测试基准**：在修改系统提示词或输入预处理逻辑前，通过 `agentinputlab` 定量对比干预前后的成功率变化。
- [ ] **【被动代理合规边界】确认 `VulnDog` 仅挂载于已获授权的测试环境流量**：将 `VulnDog` 匹配 45.6 万离线 CVE/CWE 库输出的高分请求作为安全工程师人工复核或 `redwitness` 重放验证的输入线索。
- [ ] **【云沙箱闲置自停与密钥最小化】在 `fxs init` 中配置严格的 Idle Watchdog 自动停机时间**：确保 Vercel Sandbox 中的 `dtach` 持久会话在任务完成后自动休眠回收，且仅注入当前仓库所需的最小权限凭据。
- [ ] **【统一网关防配置抢占】在 Magpie 用户群中用 `CAM-magpie` 替代独立前置 CAM 代理**：保持 Claude Code 与 Codex Desktop 的上游地址唯一指向 Magpie，开启旧图自动省略并验证 `cam_view_image` 按需取图正常。

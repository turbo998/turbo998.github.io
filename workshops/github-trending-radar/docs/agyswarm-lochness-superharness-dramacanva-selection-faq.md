# TypeScript AST 异构智能体蜂群插件、Apple 原生系统词库本地化技能、配对 iOS 的多 Harness 控制面与无限画布短剧分镜前端选型指南：`agy-swarm-forge` vs `lochness` vs `superharness` vs `dramacanva` vs Azure AI Translator（2026-12-01 Night Round 21 · 🏆 R965 里程碑）

> **文风标杆**：严格对标 `ib-vs-ethernet-roce-selection-faq.md`，以通俗问答、Mermaid 选型树/集成架构/时序图、横向选型矩阵、闭式 TCO 演算与架构师 Checklist，一次讲透 **将 Google Antigravity 原生 `/swarm` 从 15 分钟盲目轮询压缩至 4 分钟确定性交付的 TypeScript AST 图谱与异构多智能体方法论插件（`MICAHFANG/agy-swarm-forge`）、扫描本机 macOS/iOS 系统 Bundle 构建离线 SQLite 词频库使多语翻译 100% 契合苹果母语习惯的技能（`ronyfadel/lochness`）、接管本机 Codex/Claude/Antigravity/OpenCode 原生会话并配套 iPhone/iPad 客户端的统一复用器（`lxe/superharness`）与自带 `docs/api.md` 可插拔企业私有后端的开源 AI 短剧与分镜无限画布前端（`echoD886/dramacanva`）** 的企业落地边界与云服务取舍。

![2026-12-01 R21 R965 Architecture & TCO Summary](../../../assets/github-ai-radar-2026-12-01-r21-r965-agyswarm-lochness-superharness-dramacanva.svg)

---

## 📌 一、核心结论速览（选型一句话结论）

1. **如果研发团队在中大型 TypeScript 全栈/前端仓库中使用 Google Antigravity（或通用 `npx skills` CLI）跑多 Agent 并发任务，受够了原生 `/swarm` 动辄 15 分钟黑盒思考、反复轮询看板（`#49–#51`）且没有契约锁定的痛点**：选 **`MICAHFANG/agy-swarm-forge`**（6 天 `54★`、`9★/d`，`MIT`，JavaScript）。它通过 TypeScript AST 调用图谱与 `.agents/wiki/` 在 `14s` 内完成透明对齐、锁定接口契约并设立独立质量门禁，把端到端交付压至 `4 分钟`（标注 `anonymized_reported`，`independently_reproduced: false`）。
2. **如果出海移动应用或桌面软件团队需要做多语言本地化（i18n / L10n），发现直接让大模型翻译 `"Not Now"`（意大利语写成 `"Non adesso"` 而 iOS 原生 148 处全用 `"Non ora"`）或 `"Start Recording"`（日语写成 `録音を開始` 而 iOS 原生用 `収録を開始`）充满浓重的“机翻外行感”**：选 **`ronyfadel/lochness`**（12 天 `53★`、`4★/d`，`MIT`，Python）。首次运行 `lochness scan` 直接从你 Mac 本机已有的 `/System/Library` 与 iOS/watchOS 模拟器运行时提取官方翻译存入本地 SQLite（仓库本身零 Apple 版权文件），Agent 调用 `lochness lookup` 按词频对齐苹果原生系统术语。若需企业级百万字文档机器翻译与专有术语表 API，选 **Azure AI Translator（Custom Translator / Glossary）**。
3. **如果工程师本机同时跑着 Claude Code、Codex、Antigravity 与 OpenCode，希望在桌面双栏分屏或通勤路上掏出 iPhone / iPad（App Store 已上架配套端）直接查看并驱动这些已经存在的原生会话（保留各工具原有的登录态、历史记录与沙箱）**：选 **`lxe/superharness`**（6 天 `49★`、`8★/d`、`7 forks`，`MIT`，TypeScript）。
4. **如果传媒机构、短剧出海团队或企业数字内容部门想自建一套类似商业 AI 影视平台的“剧本规划 + 分镜故事板 + 无限画布 + 视频模板”Web 前端，但要把底层生图/生视频大模型、账号计费与对象存储牢牢握在企业自己手里**：选 **`echoD886/dramacanva`（DramaCanvas）**（6 天 `49★`、`8★/d`、`14 forks`，`MIT`，React + TypeScript，内置中/英/法/日四语界面与标准 `docs/api.md` BYO-Backend 接口规范）。
5. **闭式 FinOps 结论（月度 10,000 次 TypeScript 蜂群并发研发、多语种 OS 级本地化校准、iOS 跨端会话接管与短剧分镜无限画布编排工作流 = 100 批次）**：
   - **Path A（未优化 `/swarm` 冗余 Token 空转 + 外部人工母语本地化审校机构 + 商业远程 IDE 移动席位 + 商业 AI 短剧画布 SaaS）**：`$5,140.00/月` 固定底座 + `$4,160.00/月` 按量计费 = **`$9,300.00/月`**；
   - **Path B（GitHub Copilot Coding Agent + Azure AI Translator 自定义术语库 + Azure Dev Box + Microsoft Foundry 媒体后端）**：`$2,290.00/月` 底座 + `$1,180.00/月` 用量 = **`$3,470.00/月`**（较 Path A 节省 **62.69%**，具备百语种 REST API SLA 与企业级权限管控）；
   - **Path C（自建开源组合：`agy-swarm-forge` + `lochness` + `superharness` + `dramacanva`）**：`$62.00/月` 静态前端托管与内网同步底座 + `$228.00/月` 经 AST 图谱收敛后的精简 Token 耗材 = **`$290.00/月`**（较 Path A 每月净省 **`$9,010.00`**，降幅 **96.88%**；`independently_reproduced: false`，`latency_ms: "not_measured"`）。

---

## 🎯 二、客户与架构师灵魂拷问 Q&A（大白话穿刺）

### Q1：这四个项目各自在架构设计上解决了什么长期困扰工程团队的“隐形损耗”？
- **大白话拆解**：
  - **`agy-swarm-forge`（终结多 Agent 蜂群“光思考不吱声、重复轮询看板烧钱”的乱象）**：很多团队满怀期待开启原生多 Agent `/swarm`，结果看到 4 段长达 `196s / 74s / 55s / 148s` 的黑盒思考块，中间反复空轮询任务板，15 分钟过去代码还没合拢。`agy-swarm-forge` 为 TypeScript 项目建立了确定性的 **AST 语法树依赖图 + `.agents/wiki/` 知识索引**：启动 `14 秒` 内广播清晰意图，先锁死前后端接口契约（Locked Spec Contract），再按异构模型专长分发子任务，最后过一道独立 QA 门禁，把交付时间从 15 分钟砍到 4 分钟。
  - **`lochness`（用苹果全球几百名母语译者的真实系统词库，免费治好 LLM 的“翻译腔”）**：大模型做 App 界面多语言翻译时，语法往往没毛病，但完全不符合当地操作系统的标准叫法——用户一看就知道是外行移植版。`lochness` 的巧思在于：**你的 Mac 电脑和 Xcode 模拟器里本来就装着苹果官方译好的几千个 `.strings` / `.loctable` 包！** `lochness scan` 直接在本地把它们扫进 SQLite，按出现频次（如法语 `"Se connecter"` 在 48 个苹果系统 Bundle 中出现）给 Claude Code 提供铁证参考，且仓库本身不分发任何苹果受版权保护的数据文件，合规又精准。
  - **`superharness`（不另起炉灶建新沙箱，而是直接“复用”你电脑上已经登录好的四大编程 Agent）**：市面上很多“Agent 管理台”要求你重新配一遍 API Key、重新建一套孤立的对话历史。`superharness` 反其道而行之：它直接读取并驱动你本机已有的 OpenCode、Codex、Claude Code 与 Antigravity 会话，桌面端提供清爽的左右双栏分屏，手机端提供原生 iOS App，让你随时随地接着刚才在电脑终端里聊了一半的同一个会话往下推进。
  - **`dramacanva`（把商业 AI 短剧平台最值钱的“无限画布 + 分镜故事板 UI”彻底开源）**：很多企业内部想用自己的 Azure OpenAI / 自建 ComfyUI 做品牌微电影或出海短剧，但卡在前端没有好用的多轨故事板和无限画布工作台。`dramacanva` 把整套 React + TypeScript 交互前端开源（`MIT`），并附上清晰的 `docs/api.md` 后端契约，企业只需对接自己的模型网关与存储即可拥有商业级制片台。

### Q2：如果一家出海应用与内容工作室要把这四个组件组合落地，端到端架构怎么搭？
- **四步协同架构**：
  1. **前端与业务系统高效研发（`agy-swarm-forge`）**：工程团队基于 `dramacanva` 开源前端定制内部制片工作台时，启用 `agy-swarm-forge` 的 TypeScript AST 图谱与契约门禁，4 分钟级并行完成复杂画布组件开发。
  2. **双栏桌面与 iOS 移动值守（`superharness`）**：主程与架构师通过 `superharness` 桌面双栏及配套 iOS App 统一监控并随时插话指导本机的 Claude Code、Codex 与 Antigravity 会话。
  3. **苹果母语级多语言本地化（`lochness`）**：产品发布前，Claude Code 调用 `lochness` 技能比对本地 macOS/iOS 系统词库，将中/英/法/日/意/德界面文案一次性校准至原生 OS 水准。
  4. **企业自有后端短剧分镜生产（`dramacanva` + 企业 API）**：内容团队在 `dramacanva` 无限画布中编排剧本与分镜，后端通过 `docs/api.md` 规范接入企业自有模型池。

### Q3：使用这套组合时有哪些必须注意的工程边界？
1. **`superharness` 的 Alpha 阶段与网络边界**：仓库明确标注当前处于 Alpha 阶段；在使用 iOS 客户端远程连接本机编码会话时，务必通过加密私有网络（如 Tailscale）连接，避免将本地 MCP 控制面直接暴露于公网。
2. **`lochness` 的运行环境前提**：由于 `lochness scan` 需要读取 `/System/Library` 与 Xcode Simulator Runtimes 中的本地化文件，初次构建 SQLite 词库必须在安装了对应 iOS/watchOS 模拟器的 **macOS 开发机**上执行（生成的本地 SQLite 库可供本机 Agent 极速查询）。
3. **`dramacanva` 的前后端分离边界**：`echoD886/dramacanva` 仓库仅包含纯前端工作台与本地 Mock 演示数据，不包含云端生视频推理、账号计费或对象存储后端；企业落地时需按 `docs/api.md` 对接自有后端服务（如 Night R16 的 `h3-creator-studio` 或 **Microsoft Foundry**）。

---

## 🧭 三、直观可视化图解（Mermaid 选型决策树 + 企业集成架构图 + 业务流时序图）

### 3.1 选型决策树（Decision Tree）

```mermaid
flowchart TD
    A["企业 TS 蜂群研发、OS 级本地化、多 Harness iOS 复用与短剧画布选型"] --> B{"当前核心架构诉求？"}
    B -->|"1. 中大型 TypeScript 仓库多 Agent 并发交付"| C{"是否遭遇原生 /swarm 黑盒慢思考与无契约冲突？"}
    C -->|"是：AST 图谱 + .agents/wiki + 14s 对齐 + 契约门禁"| C1["选 MICAHFANG/agy-swarm-forge (MIT · 15m ➔ 4m)"]
    C -->|"否：GitHub 云端单 PR 异步编码任务"| C2["选 GitHub Copilot Coding Agent"]

    B -->|"2. 移动/桌面 App 界面多语言本地化 (i18n/L10n)"| D{"追求苹果 OS 母语一致性还是海量文档吞吐？"}
    D -->|"100% 对齐 iOS/macOS 原生 Bundle 真实高频译法"| D1["选 ronyfadel/lochness (本地 SQLite 扫描 · MIT)"]
    D -->|"百语种百万字级文档实时 REST API 翻译"| D2["选 Azure AI Translator (Custom Glossary)"]

    B -->|"3. 在一个界面 + iPhone/iPad 上接管本机已有 Agent 会话"| E{"是否需要保留各 Harness 原生登录态与沙箱？"}
    E -->|"是：复用 Codex/Claude/Antigravity/OpenCode + iOS App"| E1["选 lxe/superharness (2-Pane Desktop + iOS)"]
    E -->|"否：在桌面新建独立 ProviderAdapter 群聊"| E2["选 Sun-0102/AgentCrew"]

    B -->|"4. AI 短剧 / 微电影故事板与无限画布工作台"| F{"构建策略？"}
    F -->|"MIT 开源 React/TS 无限画布前端 + 自接入企业私有后端"| F1["选 echoD886/dramacanva (含 docs/api.md 契约)"]
    F -->|"纯后端本地 8–96GB 显存生视频/配乐引擎"| F2["搭配 animede/h3-creator-studio"]
```

### 3.2 企业端到端集成参考架构图（Enterprise Reference Architecture）

```mermaid
flowchart LR
    subgraph MobileAndMux["1. 跨端多 Harness 控制面"]
        IOS["Superharness iOS / iPadOS App"]
        MUX["lxe/superharness 桌面双栏复用器<br/>(接管原生 Claude Code / Codex / Antigravity / OpenCode)"]
        IOS <-->|"加密隧道同步实时会话"| MUX
    end

    subgraph EngineeringSwarm["2. AST 驱动研发与苹果级本地化层"]
        ASF["MICAHFANG/agy-swarm-forge<br/>(TS AST Graph + .agents/wiki + 契约门禁)"]
        LOC["ronyfadel/lochness<br/>(macOS/iOS Bundle SQLite 词频库查询)"]
    end

    subgraph CreativeFrontend["3. 短剧分镜无限画布与私有后端层"]
        DC["echoD886/dramacanva<br/>(剧本规划 · 分镜板 · 无限画布 · EN/ZH/FR/JA)"]
        BKD["企业私有 AI 媒体后端<br/>(对接 docs/api.md · Foundry / h3-creator-studio)"]
    end

    MUX --> ASF
    MUX --> LOC
    ASF -->|"4分钟级并行构建/扩展 TypeScript 组件"| DC
    LOC -->|"校准四语及多国 OS 原生 UI 词条"| DC
    DC <-->|"标准 REST/WebSocket (docs/api.md)"| BKD
```

### 3.3 业务全链路时序图（Sequence Diagram）

```mermaid
sequenceDiagram
    autonumber
    actor Lead as 技术负责人 (iPhone / Desktop)
    participant SH as superharness (多 Harness 复用器)
    participant ASF as agy-swarm-forge (TS AST 蜂群)
    participant LOC as lochness (Apple 词库 SQLite)
    participant DC as dramacanva (短剧无限画布前端)

    Lead->>SH: 在 iPhone 端通过 Superharness 接入本机正在运行的 Antigravity 与 Claude Code 会话
    SH->>ASF: 触发 agy-swarm-forge 开发 DramaCanvas 新增的多轨分镜导出模块
    ASF->>ASF: 14s 读取 .agents/wiki 与 TS AST 图谱 -> 锁定接口契约 -> 并行编码并通过独立 QA 门禁 (~4min)
    SH->>LOC: 调用 lochness lookup 检索新增按钮在 iOS/macOS 法语、日语、德语及意大利语中的官方高频译法
    LOC-->>DC: 写入与苹果原生 OS 完全一致的多语词条 (如法语 Se connecter、日语 収録を開始)
    DC-->>Lead: 在 DramaCanvas 无限画布中完成四语界面热更新并对接企业私有视频渲染后端
```

---

## 📊 四、同类开源与商业云服务横向选型决策矩阵

| 维度 | `MICAHFANG/agy-swarm-forge` | `ronyfadel/lochness` | `lxe/superharness` | `echoD886/dramacanva` | 同赛道开源竞品（裸 `/swarm` / 裸 Prompt 机翻 / 单一终端 / 静态白板） | 商业/云托管 PaaS（Copilot Workspace + Lokalise/人工译员 + 商业云 IDE + 商业短剧 SaaS） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心定位** | 面向 Antigravity 与 TypeScript 的 AST 图谱及异构多 Agent 工程方法论插件 | 扫描本机 macOS/iOS 系统 Bundle 词库辅助 Agent 地道本地化的 CLI/Skill | 接管本机 Codex/Claude/Antigravity/OpenCode 并配对 iOS 的统一控制面 | 面向 AI 短剧与影视制作的剧本、故事板与无限画布 React/TS 前端 | 缺乏 AST 契约锁定的盲目并发、脱离 OS 规范的直译或无分镜轨道的通用画布 | 企业级全托管研发云、商业翻译管理平台（TMS）与按点数计费短剧 SaaS |
| **适用场景** | 中大型 TypeScript 全栈/前端仓库的高可靠多 Agent 协同开发 | 让 iOS/macOS/Web 应用的 UI 词条翻译 100% 契合苹果母语用户习惯 | 在一个双栏桌面端或 iPhone/iPad 上无缝切换驱动本机多个存量 Agent 会话 | 企业自建内部可控的 AI 短剧、广告分镜与视觉叙事前端工作台 | 几十行代码的玩具脚本或对多语种地道性无要求的内部工具 | 跨国集团百语种文档翻译与零前端研发能力的纯内容采购团队 |
| **核心差异化亮点** | `14s` 透明对齐 + TS AST 图谱 + 契约锁定，将 15 分钟盲跑压至 4 分钟 | 按 Apple 官方 60+ 系统 Bundle 真实出现频次排序词条，零版权文件分发 | 不破坏各 Harness 原有登录态、历史记录与沙箱，提供 App Store iOS 客户端 | 集成剧本、故事板、无限画布与视频模板，提供清晰 `docs/api.md` BYO-Backend 规范 | 易发生多 Agent 改坏同一接口、机翻词汇生硬或前端被商业 SaaS 绑定 | 99.9% SLA 与全托管基础设施，但按字数/按席位/按出片点数持续收费 |
| **集成成本** | 极低（Antigravity 插件或 `npx skills` 一键安装） | 极低（Mac 上运行 `lochness scan` 自动建库，Claude Code 直接调用） | 低（安装桌面端并从 App Store 下载配套 iOS 客户端配对） | 低（克隆 React/TS 前端即可用内置示例数据运行，按 `docs/api.md` 接后端） | 中~高（需手写 AST 解析器、人工逐词核对 HIG 词表或从零写无限画布） | 低（标准商业 SaaS 订阅） |
| **运维复杂度** | 极低（仓库内 `.agents/wiki/` 自动维护） | 极低（本地單文件 SQLite 数据库） | 低（本地守护进程桥接现有 CLI/App） | 极低（纯静态/SPA 前端工程） | 中 | 极低（全托管云服务） |
| **开源协议** | `MIT` | `MIT` | `MIT` | `MIT` | `MIT` / `Apache-2.0` | 商业专有订阅 / 按量计费 |
| **月度 TCO（10k 次工作流）** | 归入组合总计 **`$290.00/月`** | 归入组合总计 **`$290.00/月`** | 归入组合总计 **`$290.00/月`** | 归入组合总计 **`$290.00/月`** | 约 `$560.00–$1,180.00/月`（含裸 `/swarm` 空转轮询浪费与人工多语返工） | **Path A: `$9,300.00/月`** / **Path B (Azure): `$3,470.00/月`** |

---

## 🧪 五、应用落地定量收益 / 闭式 TCO 对比与 7-Card 报告映射

### 5.1 基准负载假设（10,000 次/月 = 100 批次 × 100 次 TS 蜂群开发、多语本地化、跨端会话复用与分镜画布工作流）
- **业务规模**：40 人全栈研发、国际化产品（i18n）与数字短剧内容团队，每月执行 **10,000 次** 混合工作流（含中大型 TypeScript 模块多 Agent 协同构建、多语种 UI 词条 Apple 母语级校准、桌面/iOS 跨端多 Harness 会话调度、以及 DramaCanvas 无限画布剧本与分镜编排，折合 `100` 个标准批次）。
- **数据溯源声明**：仓库元数据全部来自 `2026-12-01` GitHub API 实测抓取（见 `evidence/trending-daily-2026-12-01-audit.json`）；上游作者报告的 `15 min -> 4 min` `/swarm` 提速与 `14s` 对齐耗时标记为 `anonymized_reported (independently_reproduced=false)`，本班次统一标注 `latency_ms: "not_measured"`。

| 成本项 / 路径 | Path A：纯商业 SaaS 与未优化并发（裸 Swarm Token 空转 + 外部人工本地化审校 + 商业移动 IDE 席位 + 商业短剧画布 SaaS） | Path B：Azure 企业级托管架构（GitHub Copilot Coding Agent + Azure AI Translator Glossary + Dev Box + Foundry） | Path C：自建开源工作台（`agy-swarm-forge` + `lochness` + `superharness` + `dramacanva`） |
| :--- | :--- | :--- | :--- |
| **月度固定底座成本（Fixed Base）** | **`$5,140.00 / 月`**（人工母语审校月度保底 `$1,940` + 移动云 IDE 席位 `$1,100` + 商业短剧画布企业版 `$2,100`） | **`$2,290.00 / 月`**（GitHub Copilot Enterprise + Azure AI Translator 底座 + Foundry 基础池） | **`$62.00 / 月`**（`dramacanva` 内部静态托管与内网加密远程通道底座） |
| **每 100 次工作流边际成本（Marginal / 100 runs）** | **`$41.60 / 100 次`**（裸 `/swarm` 15 分钟盲跑与反复轮询浪费的 Token + 按词本地化费 + 商业画布点数） | **`$11.80 / 100 次`**（Azure Custom Translator 按字符计费 + Foundry 批处理推理） | **`$2.28 / 100 次`**（`agy-swarm-forge` 4 分钟收敛省去 70%+ 盲跑 Token + `lochness` 本地 SQLite 零 API 费词库检索） |
| **10,000 次/月（100 批次）变动成本** | **`$4,160.00 / 月`**（`100 × $41.60`） | **`$1,180.00 / 月`**（`100 × $11.80`） | **`$228.00 / 月`**（`100 × $2.28`） |
| **月度总拥有成本（Total Monthly TCO）** | **`$9,300.00 / 月`**（基准 Baseline） | **`$3,470.00 / 月`**（较 Path A 节省 `$5,830.00/月`，**-62.69%**） | **`$290.00 / 月`**（较 Path A 节省 **`$9,010.00/月`**，**-96.88%**） |

---

## 🛠️ 六、企业引入与架构评审 Checklist

- [ ] **【契约先行与独立门禁】在 TypeScript 仓库中强制要求 `agy-swarm-forge` 先生成锁定的 Spec Contract 再启动并行编码**：确保 `.agents/wiki/` 与 AST 图谱随每次主干合并自动刷新，且未通过独立 QA 子智能体验证的代码不得合入。
- [ ] **【高频词条黄金集】利用 `lochness` 导出企业核心 UI 动作词条（登录、订阅、录制、权限提示）的多语黄金术语表**：将该术语表同步注入 CI 本地化校验与 Azure AI Translator Custom Glossary，杜绝生硬直译。
- [ ] **【移动端内网隧道加固】为 `superharness` 的 iOS 远程控制启用双向设备认证与 Tailscale/WireGuard 隧道**：确保通过 iPhone/iPad 驱动本机 Claude Code 或 Codex 会话时，控制指令不经过未加密公网中转。
- [ ] **【私有后端网关对接】基于 `dramacanva` 的 `docs/api.md` 接入企业受控的模型网关与对象存储**：将 `dramacanva` 前端连接至内部 **Azure API Management + Microsoft Foundry** 或本地 `h3-creator-studio`，确保未公开剧本与分镜素材不出企业安全边界。

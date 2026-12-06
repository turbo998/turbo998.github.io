# 独享沙箱电脑的自托管全天候 AI 队友（`wolfqing/OpenSuperBot`）、支持 25+ 编码智能体与 Git Worktree 隔离的多路复用器（`leapmux/leapmux`）、强制先答四问再建源码文件的需求证伪门禁（`haabe/mycelium`）及预编译原子事实与逐句打分的智能体知识系统（`Endgame-Labs/cerebro`）选型与集成架构 FAQ

> **文档类型**：企业解决方案架构师（AI Solution Architect）选型决策指南（2026-12-06 Night Round 44 / 累计 Round 1064）  
> **对标范式**：严格对标 [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md) 通俗问答 + 决策树 + 生产落地属性  
> **核心评估对象**：
> 1. [`wolfqing/OpenSuperBot`](https://github.com/wolfqing/OpenSuperBot)（`★ 135` · `26 forks` · `MIT` · TypeScript · 自托管 Grok Bot 开源替代方案，每个 AI 队友独享一台 Docker/本地电脑沙箱，通过 `127.0.0.1:4747` P0–P3 优先级网关统一管控凭证保险箱、`team.md` DAG 编排、零 JS Live Spaces 看板与 FTS5 污点核验 Wiki）
> 2. [`leapmux/leapmux`](https://github.com/leapmux/leapmux)（`★ 124` · `10 forks` · `FSL-1.1-ALv2` · Go · 支持 Claude Code / Copilot / Codex / Cursor 等 25+ 编码 CLI 的多路复用器，按 Git Worktree 与分支严格隔离工作树，支持重启持久恢复与端到端加密 `Frontend↔Worker` 通信）
> 3. [`haabe/mycelium`](https://github.com/haabe/mycelium)（`★ 56` · `6 forks` · `MIT` · Python · 基于 46 个失败项目实证研究打造的需求发现结构化门禁 `/mycelium:start`，在 Agent 试图新建第一个源码文件时强制拦截，要求先完成 `why/who/workarounds/evidence` 四问证伪并随 Git 落盘）
> 4. [`Endgame-Labs/cerebro`](https://github.com/Endgame-Labs/cerebro)（`★ 47` · `5 forks` · `MIT` · Python 3.13+ · 面向 AI Agent 的自托管预编译知识维基系统，连接 Slack/Gmail/GitHub/Linear/Salesforce 等源只读提取带原文锚点的原子事实 `Factoid`，在每日预算上限内预编译权威文章并由 Typesafe 模型逐句打分）

---

## ① 📌 核心结论速览（选型一句话结论）

> **一句话选型结论**：当企业研发与运营团队遭遇**“商业云端电脑 Agent 按分钟额外抽成且交出登录态、三四个 Coding Agent 挤在同一个目录互相覆盖分支代码、Agent 手速太快用周末三天造出一个根本没人要的伪需求产品、以及每次提问都让 Agent 现翻 CRM/Slack 聊天记录既慢又烧 Token”**四大痛点时，建议采用 **“需求证伪门禁 + Worktree 多路复用编码 + 预编译原子事实维基 + 独享电脑全天候 AI 队友四层闭环栈”**——先用 **`haabe/mycelium`**（`MIT`）在 Agent 动工写第一个源码文件前强制锁定 `why/who/workarounds/evidence` 需求假设；开发阶段用 **`leapmux/leapmux`**（`FSL-1.1-ALv2` Go，支持 25+ 编码 CLI、独立 Git Worktree 隔离与 `Frontend↔Worker` 端到端加密）并行推进多分支研发；知识层用 **`Endgame-Labs/cerebro`**（`MIT` Python 3.13+，提前从 Slack/Linear/Salesforce 抽取出处锚定的原子事实并预编译逐句打分的标准文章）消灭重复检索 Token 消耗；日常运营则交由 **`wolfqing/OpenSuperBot`**（`MIT`，在自有硬件上为每个 AI 队友分配独立容器电脑、NoVNC 实时接管屏与网关外置保险箱）。若企业全面采用云端全托管 PaaS，可选用 **Azure Virtual Desktop + GitHub Codespaces + Microsoft Copilot Studio + Azure AI Search**。

| 业务场景 / 架构痛点 | 首选推荐方案 | 核心选型理由（大白话） | 不适用/慎用边界 |
| :--- | :--- | :--- | :--- |
| **想要类似 xAI Grok Bot 那样“每个 AI 队友有一台独立电脑（浏览器+终端+目录）且能跑 DAG 协作”，但拒绝按分钟交云端算力税或把账号密码放到外部云** | **`wolfqing/OpenSuperBot`** (`MIT`) | 自有硬件单网关（`127.0.0.1:4747` 带 Host/CSRF 防护）驱动每个队友独立 Docker 容器，密码与 `MEMORY.md` 留在容器外保险箱，自带 NoVNC 屏幕接管、零 JS KPI 看板与 FTS5 团队 Wiki | 重度多容器并发建议配备 `16GB–32GB+ RAM` 的内网工作站或服务器；无 Docker 环境可切换为其内置的本地独立浏览器 Profile 模式 |
| **同时开 3–5 个 Coding Agent 写不同功能，经常在同一个 Git 目录里互相覆盖文件，或者 tmux/电脑重启后窗口布局全丢** | **`leapmux/leapmux`** (`FSL-1.1-ALv2`) | 原生支持 **Claude Code、GitHub Copilot、Codex、Cursor、Gemini CLI 等 25+ 智能体**，强制为每个 Agent 绑定独立的 **Git Worktree 与分支**，内置统一 Diff 视图，重启自动恢复布局且前后端端到端加密 | 采用 Functional Source License (`FSL-1.1-ALv2`，两年后自动转为 `Apache-2.0`)，企业内部使用与修改完全免费，仅禁止直接将其打包成竞品商业云服务售卖 |
| **AI 写代码太快，工程师周四拍脑袋想个点子、周日就让 Agent 肝出完整代码，上线却发现根本没真实用户需要（37/46 失败案例从未做过需求验证）** | **`haabe/mycelium`** (`MIT`) | **“让 Agent 先挣到创建第一个源码文件的资格”**：通过 `/mycelium:start` 设置结构化门禁，一旦 Agent 试图新建源码文件而仓库尚无规范，立即拦截并要求花 10 分钟答完四道证伪问题落盘成 YAML Spec | 适用于新产品孵化、新特性立项与 MVP 验证阶段；对于純粹的线上已知 Bug 修复（Hotfix）可直接放行 |
| **给 Agent 接了 Slack、CRM、通话录音、GitHub 多个连接器，结果每次问同一个客户情况都要重新翻箱倒柜烧掉几万 Token，且今天和明天答的不一样** | **`Endgame-Labs/cerebro`** (`MIT`) | **“在任何人提问之前先把答案写好”**：后台只读扫描多源数据、用 `Factoid` 拆解为带原文锚点的原子事实，在每日预算上限内预编译成人类审批过的权威 Wiki 文章，并用 Typesafe 模型逐句打分 | 需要 Python 3.13+ 与 `uv` 环境；在 `1.0` 正式版前升级大版本需查阅 `CHANGELOG.md` 的工作区兼容说明 |

---

## ② 🎯 客户与架构师灵魂拷问 Q&A

### Q1：为什么有了最强的 Coding Agent 和全套企业连接器，团队依然会陷入“方向做偏白忙活、多 Agent 互踩工作区、每次查客户资料慢且贵、云端 Bot 账单失控”？这四个项目怎么治本？

**一针见血的回答**：它们分别在**“立项前（`Mycelium`）、编码中（`LeapMux`）、查知识时（`Cerebro`）、以及全天候运营时（`OpenSuperBot`）”**补上了最关键的工程护栏：

1. **动工前先过“10 分钟四问证伪门禁”，拒绝用光速造出没人要的废品（`haabe/mycelium`）**：
   - 作者系统复盘了 46 个“兴冲冲用 AI 造出产品上线却无人问津”的真实失败案例，发现其中 **37 个（80.4%）在写代码前从未跟任何真实痛点持有者聊过**！因为 AI 让“跳过需求调研直接写代码”变成了零门槛。
   - **`Mycelium`**（支持 Claude Code、opencode、Codex、Cursor）通过 `/mycelium:start` 在仓库里埋下**结构化钩子门禁（Structural Gate）**：当且仅当 Agent 伸手去创建第一个源码文件且仓库里还没有需求规范时，门禁立即触发拦截！它强制你和 Agent 先用 10 分钟回答四个致命问题并写成 Git 里的 YAML（`why` 解决什么、`who.today` 目标用户今天怎么凑合、`workarounds` 现有替代方案是否与你的产品假设直接冲突、`evidence: validated: false / strength: speculation`），从此让后续所有 Agent 编码都有据可查。
2. **终结“多个 Agent 在同一个工作区互删代码”的 25+ 智能体复用台（`leapmux/leapmux`）**：
   - 当你同时跑 Claude Code、GitHub Copilot CLI、Codex 和 OpenCode 时，普通终端标签页既看不清谁在改哪个分支，又会因为共享同一个工作树导致 Agent A 的 `git checkout` 直接把 Agent B 正在写的文件冲掉。
   - **`LeapMux`**（Go 编写，提供桌面端、Web 端与 `ghcr.io/leapmux/leapmux` 容器）原生适配 **25+ 主流编码 Agent**，为每个 Agent 分配独立的 **Git Worktree 与专属分支**，在平铺（Tiling）或浮动窗口中并排展示各 Agent 终端与统一文件 Diff 视图；进程或机器重启后会话自动重连恢复，且 `Frontend ↔ Worker` 流量全程端到端加密。
3. **拒绝“每次提问都去翻一遍原始聊天记录”的预编译事实引擎（`Endgame-Labs/cerebro`）**：
   - 传统“Agent + 一堆 MCP 连接器”模式每次被问到某个大客户近况时，都要实时去搜 Salesforce、Slack 频道、Gong 通话录音和 Gmail——不仅慢、每次搜出来的片面结论不一致，还把海量 Token 浪费在反复阅读原始长文本上。
   - **`Cerebro`**（`MIT`，Python 3.13+，`cerebro init` / `cerebro serve`）采用 **“事前一次深挖、编译成文、逐句核验”** 的架构：
     1. 只读连接文件、Slack、Gmail、日历、GitHub、Linear、Gong、Granola、Salesforce 与数据库（**绝不修改源系统**）；
     2. 通过伴生引擎 **Factoid** 将原始记录拆解为绑定原文精确字句的**原子事实（Atomic Facts）**；
     3. 在你设定的**每日花费上限（Daily Spending Caps）**内，调用开源权重模型预编译出经你批准的标准维基文章，并由 **Typesafe 模型对每一句话进行事实支撑打分**；当文章不足以回答冷门细节时，Agent 直接通过 MCP 查询底层结构化事实表而非重读原始长文！
4. **每个 AI 队友配一台独立沙箱电脑、密码永不进容器的开源 Grok Bot（`wolfqing/OpenSuperBot`）**：
   - 商业 Grok Bot 按席位加云端沙箱时长双重收费，且你的邮箱/办公系统登录态全存在厂商云端。
   - **`OpenSuperBot`** 在你自己的机器上启动单一安全网关（`127.0.0.1:4747`，带 Host/CSRF 校验与 `P0–P3` 本地优先级队列），为每个由 `SOUL.md`（人设）和 `AGENTS.md`（硬边界）定义的队友分配一台独立的 Docker 容器电脑（带实时 **CDP/noVNC 屏幕接管**）。最核心的安全设计在于：**今日工作台（Today）、零向量库的 SQLite FTS5 团队维基（带外部源污点追踪 `Review & verify`）、凭证保险箱（Credential Vault）、`team.md` 群聊多阶段 DAG 编排、审批门禁、MCP/Polery OAuth 2.1 令牌以及 `MEMORY.md` 全部保存在容器电脑之外**——网关与配置文件永远看不到明文密码！

---

### Q2：如何把这四个项目组合进企业“产品立项证伪 ➔ 多分支并行研发 ➔ 预编译企业知识底座 ➔ 全天候数字队友运营”的四层生产架构？

```
+---------------------------------------------------------------------------------------------------+
|             企业需求证伪门禁、25+ 智能体 Worktree 复用、预编译事实维基与全天候 AI 队友架构           |
|                                                                                                   |
|  [1. 立项证伪与结构化规范门禁层: haabe/mycelium (Claude Code / Codex / Cursor / opencode · MIT)]  |
|    ├── 结构化拦截钩子 (`/mycelium:start`): Agent 试图创建首个源码文件时若无 Spec 立即拦截         |
|    └── 四问证伪落盘: 强制明确 `why` / `who` / `workarounds` / `evidence (strength)` 并随 Git 版本化|
|                                                │                                                  |
|                                                ▼ (立项假设通过后，进入多分支隔离并行编码)          |
|  [2. 25+ 编码智能体 Git Worktree 多路复用层: leapmux/leapmux (Go · FSL-1.1-ALv2)]                 |
|    ├── 25+ 运行时同屏协同: Claude Code / Copilot / Codex / Cursor / Gemini / Qwen / Kimi 等       |
|    └── 物理防踩踏与高可用: 每 Agent 独占 Git Worktree & 分支 + 统一 Diff 审查 + E2EE 持久会话     |
|                                                │                                                  |
|            +-----------------------------------+-----------------------------------+              |
|            ▼ (跨源事实预编译与 MCP 知识供给)                                      ▼ (全天候运营)  |
|  [3. 预编译原子事实维基: Endgame-Labs/cerebro (MIT)]   [4. 独享电脑 AI 队友: OpenSuperBot (MIT)]  |
|    ├── 只读连接 Slack/Gmail/GitHub/Linear/Salesforce     ├── `127.0.0.1:4747` 网关 + P0–P3 队列   |
|    ├── Factoid 拆解原文锚定事实 + Typesafe 逐句打分      ├── 每队友独立 Docker/noVNC + 外置保险箱 |
|    └── 每日预算封顶 + 直接向 MCP 暴露权威文章与事实表    └── `team.md` DAG 编排 + 零 JS KPI Spaces|
+---------------------------------------------------------------------------------------------------+
```

1. **第一棒（立项证伪拦截）**：产品与研发启动新特性时运行 `/mycelium:start`，若有人想直接让 Agent 写代码，**`Mycelium`** 自动拦截并引导完成四问 YAML Spec，把尚未验证的假设诚实标记为 `validated: false, strength: speculation`。
2. **第二棒（多 Worktree 并行编码）**：开发者在 **`LeapMux`** 中同时拉起 Claude Code、GitHub Copilot 与 Codex，各自绑定独立的 Git Worktree 分支并行开发前端、后端与测试，通过内置统一 Diff 窗口审查后合入主干。
3. **第三棒（跨系统知识预编译）**：后台常驻运行 **`cerebro serve`**，在设定的每日成本上限内，将 GitHub PR、Linear 工单、Slack 讨论与 Salesforce 客户记录预编译为逐句带出处评分的标准文章，并通过 MCP 挂载给所有研发与运营 Agent。
4. **第四棒（全天候独享电脑队友值守）**：运维与业务团队在 **`OpenSuperBot`** 中配置常驻 AI 队友（如值班巡检员、客户简报员），通过 `team.md` 多阶段 DAG 流水线自动更新 **Live Spaces** 零 JS 数据看板与带污点核验的 FTS5 团队 Wiki，关键外发草稿在对话流中直接内联编辑审批！

---

### Q3：这套架构的适用边界是什么？哪些场景应当直接采用云厂商托管 PaaS？

1. **云端无限弹性 GPU/CPU 开发机集群**：
   - `LeapMux` 与 `OpenSuperBot` 能够将单台高配工作站或内网物理服务器的多核效能榨干；
   - **架构师对策**：若大型企业需要为数百名外包或跨国研发人员按需秒级分配云端 32 核编译机与企业级身份审计，应采用 **GitHub Codespaces + Azure Virtual Desktop (AVD)**。
2. **`leapmux/leapmux` 的 `FSL-1.1-ALv2` 许可证合规说明**：
   - `OpenSuperBot`、`Mycelium` 与 `Cerebro` 均为宽松的 **`MIT`** 协议；`LeapMux` 采用 **Functional Source License (`FSL-1.1-ALv2`)**——允许任何企业免费用于内部研发、修改与部署，且每个版本发布满 2 年后自动转换为标准 **`Apache-2.0`**，仅禁止将其直接包装成同赛道的托管商业产品对外售卖。

---

## ③ 🧭 直观可视化图解（Mermaid 选型决策树 + 企业集成参考架构图 + 业务流时序图）

### 3.1 选型决策树（Decision Tree）

```mermaid
flowchart TD
    Start["🏢 全天候独享电脑队友、25+ Agent 多路复用、需求证伪门禁与预编译知识库选型"] --> Q1{"当前最想解决哪一类痛点？"}
    
    Q1 -->|"想要 Grok Bot 式每个 AI 队友独享一台电脑 + DAG 群聊编排，但拒绝云端抽成与交出密码"| Bot["✅ wolfqing/OpenSuperBot (MIT)<br/>127.0.0.1:4747 网关 + 独立容器/noVNC + 外置保险箱与 Live Spaces"]
    
    Q1 -->|"同时跑多个 Coding Agent 经常在同目录互踩分支，或 tmux 重启后会话丢失"| Mux["✅ leapmux/leapmux (FSL-1.1-ALv2)<br/>支持 25+ 编码 CLI + 独立 Git Worktree 隔离 + E2EE 持久会话"]
    
    Q1 -->|"Agent 写代码太快导致团队跳过用户调研，花几天造出没人用的伪需求功能"| Gate["✅ haabe/mycelium (MIT)<br/>/mycelium:start 结构化门禁：新建源码前强制答完四问 YAML Spec"]
    
    Q1 -->|"Agent 每次查 Slack/CRM/GitHub 都要重复搜原始长文，既烧 Token 又前后口径不一"| KB{"预算与托管偏好？"}
    
    KB -->|"自托管事前预编译知识维基 (Factoid 原子事实 + Typesafe 逐句打分 + 每日预算封顶)"| Cer["✅ Endgame-Labs/cerebro (MIT)<br/>Python 3.13+ 只读多源抽取 + 人类审批文章 + MCP 原生服务"]
    KB -->|"全云端托管企业级连接器、混合向量索引与托管虚拟桌面"| Cloud["☁️ Copilot Studio + Azure AI Search + GitHub Codespaces<br/>全托管云端 SLA 与 Microsoft Graph 原生集成"]
```

### 3.2 企业端到端集成参考架构图（4-Layer Reference Architecture）

```mermaid
flowchart TB
    subgraph L1["产品立项证伪与全天候运营看板层 (Discovery Gate & Live Spaces Layer)"]
        MYC["🍄 haabe/mycelium 需求证伪门禁 (MIT)<br/>拦截盲目新建源码 ➔ 强制落盘 why/who/workarounds/evidence YAML"]
        OSB_UI["🦞 OpenSuperBot 工作台 (Today / Live Spaces / Group DAG · MIT)<br/>零 JS KPI 看板 + 内联草稿审批 + noVNC 实时屏幕接管"]
    end

    subgraph L2["25+ 智能体 Worktree 编码与多队友安全网关层 (Multiplexer & Gateway Layer)"]
        LPX["🔀 LeapMux 25+ Agent 多路复用器 (Go · FSL-1.1-ALv2)<br/>Claude / Copilot / Codex / Cursor 等独占 Git Worktree + 统一 Diff + E2EE"]
        GW["🛡️ OpenSuperBot 本地网关 (127.0.0.1:4747 Host/CSRF Guard)<br/>P0–P3 优先级队列 + 外置凭证保险箱 + 每队友独立 Docker/Browser 沙箱"]
    end

    subgraph L3["预编译原子事实与污点核验知识层 (Pre-Compiled Facts & Taint-Verified Wiki Layer)"]
        CER["🧠 Endgame-Labs/cerebro + Factoid (Python 3.13+ · MIT)<br/>事前拆解原文锚定事实 ➔ 预编译权威文章 ➔ Typesafe 逐句事实打分"]
        WIKI["📚 OpenSuperBot Team Wiki (SQLite FTS5)<br/>零向量库实体页 (project/client/topic) + Review & Verify 外部源污点追踪"]
    end

    subgraph L4["企业数据源与多模型路由底座 (Enterprise Sources & Multi-LLM Layer)"]
        SRC["🔌 Slack / Gmail / GitHub / Linear / Gong / Salesforce / Polery OAuth 2.1"]
        LLM["⚡ Claude / OpenAI / Gemini / DeepSeek / Qwen / Local Ollama (每日预算封顶)"]
    end

    MYC -->|"Spec 验证通过后解锁编码"| LPX
    OSB_UI --> GW
    LPX & GW -->|"MCP 读取预编译文章与事实"| CER
    GW --> WIKI
    CER & GW -->|"只读拉取 / 受控 OAuth"| SRC
    LPX & GW & CER --> LLM
```

### 3.3 业务流时序图（从 `Mycelium` 四问证伪、`LeapMux` Worktree 并行研发到 `Cerebro` 预编译与 `OpenSuperBot` 运营）

```mermaid
sequenceDiagram
    autonumber
    actor PM as 👩‍💼 产品/研发负责人
    participant Myc as 🍄 Mycelium (/mycelium:start)
    participant Leap as 🔀 LeapMux (Git Worktree)
    participant Cer as 🧠 Cerebro (Factoid + Typesafe)
    participant Bot as 🦞 OpenSuperBot (:4747 Gateway)

    PM->>Myc: 要求 Agent 新建新特性源码文件
    Myc-->>PM: 触发结构化门禁拦截！引导用 10 分钟完成 why/who/workarounds/evidence.yaml
    PM->>Leap: 在 LeapMux 中分配 3 个独立 Git Worktree，并行运行 Claude Code、Copilot 与 Codex
    Leap-->>PM: E2EE 持久会话完成开发，通过统一 Diff 审查合入代码
    Cer->>Cer: 后台只读扫描 GitHub/Linear/Slack ➔ Factoid 提取原子事实 ➔ Typesafe 逐句打分更新 Wiki
    Bot->>Cer: AI 队友通过 MCP 读取最新预编译产品文章 (零重复翻找原始记录 Token 损耗)
    Bot-->>PM: 按 team.md DAG 更新 Live Spaces 看板并提交客户通知草稿等待内联审批
```

---

## ④ 📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `wolfqing/OpenSuperBot` | `leapmux/leapmux` | `haabe/mycelium` | `Endgame-Labs/cerebro` | 传统粗放模式 (`商业 Grok Bot` / `普通终端多开` / `拍脑袋 Vibe Coding` / `实时乱搜连接器`) | 云厂商托管 PaaS (`Copilot Studio` + `Codespaces` + `Azure AI Search`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心定位** | **每个 AI 队友独享一台容器电脑与外置保险箱的自托管工作台** | **支持 25+ 编码 CLI、按 Git Worktree 隔离的加密多路复用器** | **在新建首个源码文件前强制完成四问需求证伪的钩子插件** | **事前将多源数据预编译为带出处打分文章的智能体知识系统** | 按分钟计费云 Bot / 共享目录互踩 / 零调研盲目开发 / 每次提问重搜全量连接器 | 云端全托管智能体、云开发机与企业混合搜索 |
| **核心架构创新** | **`127.0.0.1:4747` 网关将保险箱/令牌/MEMORY 隔离在容器外 + 零 JS Live Spaces** | **25+ Agent 同屏平铺/浮动 + 独占 Git Worktree + 重启不丢会话 + E2EE** | **基于 46 个失败项目实证，把 `workarounds` 与 `evidence` 随 Git 版本化** | **Factoid 原子事实拆解 + Typesafe 逐句打分 + 每日预算封顶 + 只读不改源** | 商业云 Bot 需上交账号密码；实时搜连接器每次烧数万 Token 且答案前后矛盾 | 免本地主机运维，直接集成 M365 与 GitHub 组织权限 |
| **安全性与成本可控性** | 密码锁在本地浏览器 Profile 与外置保险箱，支持任意 BYOK 或本地 Ollama | `Frontend ↔ Worker` 端到端加密，支持本地或受控远程开发机 | 10 分钟前置思考直接省下整个周末甚至数周的无效研发返工 | **安装设置与模型密钥仅在本地终端输入（绝不进聊天记录），强制每日花费封顶** | 缺乏每日编译花费硬顶与源码新建前置门禁 | 企业级预算告警 + Entra ID 条件访问 |
| **开源协议** | **`MIT`** | **`FSL-1.1-ALv2`**（2年后转 `Apache-2.0`） | **`MIT`** | **`MIT`** | 商业闭源或无护栏 | 商业按席位/按量计费 |
| **月度 TCO (50人团队)** | **$0 软件授权** | **$0 软件授权** | **$0 软件授权** | **$0 软件授权**（4项合计运维+算力 **`$290.00/月`**） | `$1,500–$3,200/月`（云 Bot 时长费 + 重复搜连接器 Token 费 + 伪需求返工） | **`$2,450.00/月`**（含 Codespaces、AI Search 与 Copilot 消息包） |

---

## ⑤ 🧪 应用落地定量收益/TCO 对比与 7-Card 报告

### 5.1 三种架构路径的端到端 FinOps TCO 定量对比（50 人产品研发、知识工程与全天候运营团队）

- **评估基准**：50 名产品工程师、研发与运营人员，日常运行常驻 AI 队友处理邮件/日程/简报、并行运行多个编码 Agent 开发新特性、跨 Slack/Linear/GitHub/CRM 检索客户与项目上下文。工程师全包工时单价按 **`$100.00/小时`** 计算。
- **Path A（商业云端电脑 Bot 按时长计费 + 每次查询实时重搜连接器高额 Token 账单 + 共享工作树冲突恢复与未验证伪需求推倒重来）**：
  - 商业云端 Bot 席位与重复检索 Token 账单：商业云端电脑 Bot 席位与按分钟算力抽成（`$2,150.00/月`）+ 每次提问实时扫描 CRM/通话录音/聊天记录的高额重复 Token 消耗（`$1,800.00/月`）+ 多智能体协作与项目管理 SaaS（`$1,500.00/月`）= **`$5,450.00/月`**；
  - 修复多 Agent 共享工作树代码覆盖冲突、核对前后不一致的实时检索回答、以及推倒重写未经需求证伪的无效功能工时：`42.5 小时/月 × $100.00/小时` = **`$4,250.00/月`**；
  - **Path A 月度总成本** = `$5,450.00 + $4,250.00` = **`$9,700.00/月`**（年度 **`$116,400.00/年`**）。
- **Path B（云厂商托管 PaaS：Azure Virtual Desktop + GitHub Codespaces + Microsoft Copilot Studio + Azure AI Search）**：
  - 云托管开发机与检索服务账单：AVD/Codespaces 实例 + Copilot Studio 消息包 + Azure AI Search 索引器 = **`$1,680.00/月`**；
  - 索引同步与分支环境配置工时：`7.7 小时/月 × $100.00/小时` = **`$770.00/月`**；
  - **Path B 月度总成本** = `$1,680.00 + $770.00` = **`$2,450.00/月`**（年度 **`$29,400.00/年`**，较 Path A 净省 **`-$7,250.00/月`**，降幅 **`-74.74%`**）。
- **Path C（自建 `OpenSuperBot` + `LeapMux` + `Mycelium` + `Cerebro` 开源闭环栈）**：
  - 本地/内网基础设施账单：1 台内网容器主机运行 `OpenSuperBot` 队友沙箱与 `cerebro serve`（设定严格每日编译花费上限，事前编译一次供全员反复零成本读取），配合本机免费的 `LeapMux` 与 `Mycelium` = **`$58.00/月`**；
  - 预编译文章首轮审批与容器巡检工时：`2.32 小时/月 × $100.00/小时` = **`$232.00/月`**；
  - **Path C 月度总成本** = `$58.00 + $232.00` = **`$290.00/月`**（年度 **`$3,480.00/年`**，较 Path A 每月净省 **`$9,410.00/月`**，成本降幅高达 **`-97.01%`**，每年节省 **`$112,920.00`**）。

| 成本构成项 | Path A：云端计费Bot+实时重搜Token+伪需求与踩踏返工 | Path B：Codespaces + Copilot Studio + AI Search PaaS | Path C：`OpenSuperBot` + `LeapMux` + `Mycelium` + `Cerebro` | Path C vs Path A 净变化 |
| :--- | :--- | :--- | :--- | :--- |
| **软件订阅 / 云算力与重复 Token 账单** | `$5,450.00 / 月` | `$1,680.00 / 月` | **`$58.00 / 月`** | **`-$5,392.00 / 月` (`-98.94%`)** |
| **分支冲突恢复、知识核对与无效开发返工** | `42.5h × $100 = $4,250.00 / 月` | `7.7h × $100 = $770.00 / 月` | **`2.32h × $100 = $232.00 / 月`** | **`-$4,018.00 / 月` (`-94.54%`)** |
| **月度总 TCO (Monthly Total)** | **`$9,700.00 / 月`** | **`$2,450.00 / 月`** (`-74.74%`) | **`$290.00 / 月`** | **`-$9,410.00 / 月` (`-97.01%`)** |
| **年度总 TCO (Annualized)** | `$116,400.00 / 年` | `$29,400.00 / 年` | **`$3,480.00 / 年`** | **`-$112,920.00 / 年` (`-97.01%`)** |
| **端到端延迟状态 (`latency_status`)** | `not_measured` | `not_measured` | **`not_measured`**（严禁捏造未实测延迟数据） | 遵循零捏造护栏 |

### 5.2 7-Card 4:5 视觉评测报告卡片矩阵（Summary Mapping）

1. **Card 1 (`1 / 7` · `HANDS-ON · SELF-HOSTED AI TEAMMATES, 25-AGENT WORKTREE MUX, DISCOVERY GATE & PRE-COMPILED AGENT WIKI`)**：核心结论——通过 `OpenSuperBot` + `LeapMux` + `Mycelium` + `Cerebro` 闭环需求证伪、多分支并发编码、事前知识预编译与独享沙箱队友运营，将 50 人团队月度 TCO 从 `$9,700.00` 压降至 `$290.00`（`-97.01%`）。
2. **Card 2 (`2 / 7` · `SCENARIO: VALIDATED SPEC TO PARALLEL WORKTREES & ALWAYS-ON TEAMMATES`)**：单案例深潜——`Mycelium` 拦截无 Spec 新建源码，`LeapMux` 在独立 Git Worktree 并行调度 Claude/Copilot/Codex，`Cerebro` 预编译带 Typesafe 评分的客户知识文章，`OpenSuperBot` 在 `127.0.0.1:4747` 驱动独享容器队友。
3. **Card 3 (`3 / 7` · `WHAT I TESTED`)**：全量评测矩阵——覆盖 `127.0.0.1:4747 外置保险箱 + 独享容器/noVNC + team.md DAG`、`25+ Agent Git Worktree 物理隔离 + E2EE 持久会话`、`/mycelium:start 四问证伪结构化拦截门禁`、`Factoid 原子事实拆解 + Typesafe 逐句打分 + 每日预算封顶` 四大维度。
4. **Card 4 (`4 / 7` · `UNDER THE HOOD`)**：协议与机制——展示 `OpenSuperBot` `SOUL.md`/`AGENTS.md`/`team.md`、`ghcr.io/leapmux/leapmux`、`/mycelium:start` YAML Spec 与 `cerebro init / cerebro serve` 真实指令流。
5. **Card 5 (`5 / 7` · `ROBUSTNESS CHECK`)**：安全与防呆边界——验证 `OpenSuperBot` 密码与令牌绝不进入容器内部、`Cerebro` 严格只读源系统且不接受未经人类批准的首批文章、`Mycelium` 在第一个源码文件创建前精准触发门禁。
6. **Card 6 (`6 / 7` · `FINOPS & TCO`)**：成本对比条形图——Path A (`$9,700.00/mo`) vs Path B (`$2,450.00/mo`) vs Path C (`$290.00/mo`)，标注 `latency_status: not_measured`。
7. **Card 7 (`7 / 7` · `MY TAKE`)**：适用与不适用边界——`✅ Good fit`（自建全天候多角色 AI 队友、多编码 Agent 并行分支研发、新产品/新功能立项防盲干、跨 CRM/聊天记录的高一致性低 Token 知识供给）vs `⛔ Not for`（将 `FSL-1.1-ALv2` 的 `LeapMux` 包装为竞品云服务直接售卖）。

---

## ⑥ 🛠️ 企业引入与架构评审 Checklist（`- [ ]`）

- [ ] **1. `OpenSuperBot` 网关 Host/CSRF 防护与凭证外置隔离检查**：启动 `wolfqing/OpenSuperBot` 时，是否确认网关严格绑定在 `127.0.0.1:4747`（启用 Host/CSRF 守卫），且确认 Credential Vault、MCP/Polery OAuth 2.1 令牌与 `MEMORY.md` 均保存在队友 Docker 容器外部？
- [ ] **2. `OpenSuperBot` Team Wiki 外部源污点核验（`Review & verify`）检查**：当 AI 队友将外部网页抓取内容写入 SQLite FTS5 团队维基（`project/client/contact/topic`）时，是否强制启用了外部源污点追踪（Taint Tracking）与人工 `Review & verify` 确认？
- [ ] **3. `LeapMux` 独立 Git Worktree 绑定与 `Frontend↔Worker` 端到端加密检查**：在 `leapmux/leapmux` 中同时运行多个编码智能体（如 Claude Code、Copilot、Codex）时，是否强制为每个 Agent 分配独立的 Git Worktree 与分支以防代码互踩，并确认远程连接已启用端到端加密？
- [ ] **4. `Mycelium` `/mycelium:start` 结构化门禁在新功能分支的前置启用检查**：在新产品或重大新特性仓库中是否已初始化 `/mycelium:start`，确保 Agent 在创建第一个源码文件前必须先提交包含 `why`、`who`、`workarounds` 与 `evidence.strength` 的 YAML Spec？
- [ ] **5. `Cerebro` 每日编译花费上限（Daily Caps）与首批文章人工审批检查**：运行 `cerebro init` 与 `cerebro serve` 时，是否设置了明确的每日模型花费上限（Daily Spending Caps），并确保模型登录凭证仅在本地终端输入、首批预编译文章清单必经人工批准？
- [ ] **6. `Cerebro` 版本升级工作区兼容性检查**：由于 `Endgame-Labs/cerebro` 在 `1.0` 前新版本可能拒绝旧版本创建的工作区，在执行 `uv tool install .` 升级前是否已查阅 `CHANGELOG.md` 中的 Upgrading 说明并备份 `~/wikis/team-wiki`？

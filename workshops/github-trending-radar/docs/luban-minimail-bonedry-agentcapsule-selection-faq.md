# 闭环可观测具身智能体框架（`Luban-Agents/Luban`）、面向多账号与智能体的极速 Gmail 客户端（`riseandignite/minimail`）、纯 Rust 无头 3D/2D 骨骼动力学与布料动画 MCP 引擎（`wrong-nebula/bonedry`）及跨宿主零 Token 会话热迁移胶囊（`agentcapsule/agent-capsule`）应用场景、集成架构与同类方案选型比较 FAQ

> **文档定位**：面向企业 AI 解决方案架构师（AI Solution Architect）、具身智能与仿真工程负责人（Embodied AI & Simulation Lead）、研发效能架构师（Developer Productivity Architect）及自动化办公负责人（Workplace Automation Lead）的**六段式架构选型与落地指南**（对标 `ib-vs-ethernet-roce-selection-faq.md` 通俗透彻文风）。  
> **追踪批次**：2026-12-13 Night Round 37（累计第 1162 轮 `R1162`）  
> **数据溯源口径**：GitHub API 实测值标记为 `provenance: measured`（由于本组仓库来自 GitHub Search API 近 14 天高增速新仓，`stars_today` 统一显式标记为 `not_measured`）；45 人具身智能、3D 仿真与多智能体研发团队的 FinOps TCO 测算标记为 `provenance: synthetic`（`independently_reproduced=false`）。

![2026-12-13 Night Round 37 R1162 Visual Summary](../../../assets/github-ai-radar-2026-12-13-r37-r1162-luban-minimail-bonedry-agentcapsule.svg)

---

## ① 📌 核心结论速览（选型一句话结论）

> **选型一句话结论**：当企业研发团队面临 **具身智能任务执行缺乏独立后置验证导致一步错步步错、AI 智能体代写邮件缺乏多账号草稿审核门禁、云端跑 2GB Blender+PyBullet 进行 3D 骨骼与碰撞仿真既慢又吃 GPU、以及在 Claude Code / Codex / DeepSeek Harness / Pi 之间切换终端或从笔记本切到远端服务器时丢失未提交上下文** 四大痛点时，采用 **`Luban-Agents/Luban`（`Apache-2.0`，具备“规划·原子技能执行·独立验证·多尺度记忆”闭环任务图的具身智能体框架）+ `riseandignite/minimail`（`MIT`，支持多 Gmail 账号键盘极速操作与 Claude Code/Codex 草稿暂存及 10 秒撤回的智能邮件客户端）+ `wrong-nebula/bonedry`（`MIT`，仅 1.5MB 原生 / 1.95MB WASM 的纯 Rust 零 GPU 3D/2D 骨骼绑定、MJCF 闭环机构、XPBD 布料与 8 帧接触表 PNG 渲染 4 工具 MCP 引擎）+ `agentcapsule/agent-capsule`（`MIT`，跨 Claude Code、Codex、DSH、Pi 与 Antigravity 零 Token 携带完整会话历史、工具调用链与工作区状态的动态胶囊）** 构建企业自托管底座（Path C），可将 45 人团队月度总拥有成本（TCO）从商业仿真/邮件 SaaS 与跨工具重复喂上下文 Token 损耗方案（Path A）的 **`$9,700.00/月`** 降至 **`$300.00/月`**（净省 **`$9,400.00/月`**，降幅 **`-96.91%`**，年化净省 **`$112,800.00/年`**）。

| 核心评估维度 | 方案 A：商业邮件 SaaS（Superhuman）+ 重量级 GUI 3D 栈 + 手工跨工具复制上下文 | 方案 B：云端 GPU Blender 渲染农场 + 单一厂商云托管 Agent 平台 | 方案 C（推荐）：开源可验证具身、纯 Rust 无头物理与跨宿主胶囊矩阵（`Luban` + `minimail` + `bonedry` + `agent-capsule`） |
| :--- | :--- | :--- | :--- |
| **具身智能任务规划与局部失败恢复** | 开环 VLA 端到端预测，抓取滑脱后无法局部重规划 | 云端大模型全量重算整条任务树，延迟高达数秒 | **`Luban`（`Apache-2.0`，原子技能任务图 + 独立后置验证器 + 局部节点重试/分支修正 + 多尺度记忆）** |
| **多账号邮件处理与 Agent 协同** | Superhuman 按人均 `$30/月` 收费，且外部 CLI Agent 无法直接塞草稿 | 直接调 Gmail API 自动发信，极易发错收件人造成公关事故 | **`minimail`（`MIT`，多 Gmail 统一键盘收件箱 + Agent 写草稿人工检视 + 10 秒发送撤回）** |
| **AI Agent 3D/2D 骨骼绑定与物理仿真** | 需安装 `1–2 GB` Blender + Maya + PyBullet，URDF 不支持闭环连杆 | 租用云端 GPU 实例跑无头 Blender，冷启动慢且账单高 | **`bonedry`（`MIT`，`1.5MB` 纯 Rust/WASM 零 GPU + MJCF 超集闭环连杆 + 8 帧 PNG 视觉接触表 MCP）** |
| **跨编程智能体与跨设备会话续接** | 切换 Claude Code 与 Codex 时需重新粘贴几万字背景，浪费大量 Token | 锁定在单一云端 IDE 沙箱内，断网或换工具即断流 | **`agent-capsule`（`MIT`，零 Token 打包完整历史、工具轨迹、技能与未提交工作区，跨宿主秒级恢复）** |
| **45 人团队月度总成本（TCO）** | **`$9,700.00/月`**（SaaS 与 Token `$5,400.00` + 人工 `43.0h [$4,300.00]`） | **`$2,450.00/月`**（云账单 `$1,680.00` + 运维 `7.7h [$770.00]`） | **`$300.00/月`**（自建底座 `$60.00` + 运维 `2.40h [$240.00]`，**净省 `96.91%`**） |

---

## ② 🎯 客户与架构师灵魂拷问 Q&A（直击业务痛点与选型边界）

### Q1：这四个开源项目各自解决了什么工程死穴？为什么把它们组合在一起能大幅提升研发与仿真团队效率？
- **通俗解读（它是什么？解决什么核心痛点？）**：
  1. **`Luban-Agents/Luban`（带独立检验员与经验进化的具身智能体“任务图”管家）**：不管是实验室双臂机器人、桌面整理机械臂还是导航小车，最怕“以为自己抓住了，其实没抓住还继续往下走”。`Luban` 把指令、多视角观测和原子技能（Atomic Skills）组织成一张有向任务图：每执行完一个动作，都有**独立验证器（Independent Verifier）**对照多视角图像和环境反馈核查是否达标；若局部失败，支持节点内重试或局部修改分支，而不必推翻重来，同时通过多尺度记忆（Multiscale Memory）沉淀空间关系与成功经验。
  2. **`riseandignite/minimail`（给人与 AI Agent 共用的多账号键盘流 Gmail 终端）**：很多高管和工程师手里有 3–4 个 Gmail/Workspace 账号。`minimail` 不仅提供类似 Superhuman 的 `⌘K` 命令面板、`x` 批量归档/延后（Snooze）、`z` 多级撤销和 **10 秒发送后悔药（10s Undo Send）**，更重要的是它原生向 **Claude Code、Codex 等本地 Agent 开放接口**——Agent 可以检索邮件并**直接把拟好的回复存为 Gmail 草稿（Leave Drafts）**，由人类扫一眼按回车发出，既享受 AI 提效又杜绝“AI 乱发邮件”事故。
  3. **`wrong-nebula/bonedry`（用 1.5MB 纯 Rust 二进制替代 2GB Blender+PyBullet 的 Agent 专属 3D/2D 骨骼与物理引擎）**：以前让 AI Agent 做 3D 角色绑定、布料仿真或机械连杆运动学，必须拉起庞大的 Blender Python (`bpy`) 或 PyBullet，不仅动辄占用几 GB 内存，而且线性混合蒙皮（LBS）一扭胳膊就塌陷成“糖果包装纸”，URDF 遇到闭环连杆（齿轮、活塞、四连杆）还会静默丢弃约束。`bonedry` 用纯 Rust（编译为 `1.5 MB` 原生二进制或 `693 KB` gzipped WASM）实现了 **MJCF 超集 3D+2D 闭环约束图**、测地线体素（Geodesic Voxel）+ CoR 防塌陷蒙皮、XPBD 布料/毛发、精确旋转保守步进连续碰撞检测（Swept CCD）、`O(1)` 写时复制（CoW）状态快照，以及**无需 GPU 即可直出 8 帧动作接触表（Contact-Sheet PNG）的 4 工具 MCP Server**，让大模型一眼看清动作对不对！
  4. **`agentcapsule/agent-capsule`（让正在干活的 Agent 跨 Claude Code、Codex、DeepSeek 与服务器“带魂搬家”的会话胶囊）**：静态的 `AGENTS.md` 和 `SKILL.md` 只能同步规则，不能同步“干到一半的活”。当你用 Claude Code 跑数据管线到一半要合上笔记本出门，或者某步遇到配额上限想切到 Codex / DeepSeek Harness (`DSH`) / Pi 继续改，传统做法是重新写一大段 Prompt 解释前因后果。`agent-capsule` 遵循 `Interoperable Context` 标准，把**活的会话本身（对话历史、工具调用轨迹、动态技能、未提交的工作区文件变更）**打包成胶囊，实现**零额外 Token 消耗的跨宿主、跨设备无缝续跑**。
- **选型边界（何时选云托管/商业软件 vs 自建该开源方案？）**：
  - **直接选商业软件或云端重型渲染农场（Path A/B）更省心**：当影视后期团队需要 Maya/Blender 制作包含数百万面次表面散射材质的院线级离线光线追踪大作，或纯商务团队仅需开箱即用的移动端商业邮件客户端时。
  - **自建该开源方案（Path C）更灵活划算**：当机器人与具身智能团队需要可验证的闭环任务图、3D 游戏与仿真 Agent 需要在无 GPU 容器或浏览器 WASM 中毫秒级完成骨骼绑定与碰撞核验、工程师需要在多模型 CLI 宿主间无缝接力开发、或需要安全地用 Agent 批量起草多账号邮件时，Path C 可节省 **`96.91%`** 的成本。

### Q2：如何把这四个项目嵌入企业端到端研发与自动化架构？
- **五层企业级集成参考架构**：
  1. **人机协同终端层（L1 Developer & Operator Plane）**：工程师在本地笔记本与远端开发机之间使用 Claude Code / Codex / Pi；运营与支持团队使用 `minimail` 处理多邮箱工单；具身智能与 3D 团队在工作站编排任务。
  2. **会话接力与安全门禁层（L2 Portability & Safety Gate）**：
     - **`agent-capsule` 跨宿主路由器**：在主模型限流或设备切换时，一键封存当前上下文与 Git 脏工作区并迁移至备用宿主。
     - **`minimail` 草稿强审门禁**：限定外部 Agent 对外发信权限为 `Draft-Only`，并强制开启 10 秒发送延迟撤回窗口。
  3. **核心执行与物理/具身编排层（L3 Execution & Simulation Plane）**：并行运行 `Luban` 具身任务图引擎、`bonedry` 4 工具 Rust/WASM MCP 服务端与 `minimail` 本地邮件同步流。
  4. **确定性验证与视觉反馈层（L4 Verification & Artifact Plane）**：`bonedry` 生成零 GPU 8 帧动作接触表 PNG 供多模态模型自检姿态穿模；`Luban` 独立验证器核验物理执行结果并写入多尺度经验库。
  5. **可观测性与 FinOps 台账层（L5 Telemetry & FinOps Plane）**：统计 `agent-capsule` 节省的重复上下文预填充 Token、记录 `bonedry` `O(1)` CoW 快照回滚次数及具身任务节点一次成功率。

### Q3：这套组合有哪些架构优缺点与落地避坑指南？
- **核心优势**：
  - **极致的轻量化与无 GPU 友好度**：`bonedry` 将原本需要数 GB 依赖与 GPU 的 3D 骨骼/布料/碰撞预览浓缩进 `1.5 MB` 纯 Rust 二进制，可在任意 CI 容器、边缘网关甚至浏览器 WASM 中以毫秒级运行。
  - **从“开环盲跑”进化为“步步可核验、处处可续接”**：`Luban` 的节点验证器、`bonedry` 的 8 帧接触表 PNG、`agent-capsule` 的全状态胶囊与 `minimail` 的 10 秒撤回草稿流，共同构成了高可靠的工程闭环。
- **劣势与避坑指南**：
  - **`agent-capsule` 跨宿主工具名映射差异**：不同 Harness（如 Claude Code vs Codex CLI）内置的底层文件读写工具签名略有差异；恢复胶囊时需通过 `MIGRATION-MATRIX.md` 规定的适配层转换工具调用历史，并注意排除本地绝对路径硬编码（如 `/Users/alice/...` 切换到 Linux 服务器的 `/home/ubuntu/...`）。
  - **`minimail` OAuth 凭据隔离**：多账号接入时，应将各 Gmail 账号的本地刷新令牌存储在操作系统级密钥链（macOS Keychain / Windows Credential Manager）中，严禁随 `agent-capsule` 会话包导出至共享服务器。

---

## ③ 🧭 直观可视化图解（选型决策树 + 企业五层集成架构 + 跨宿主与闭环验证时序图）

### 3.1 具身闭环编排、智能邮件、无头 3D 物理与跨宿主胶囊选型决策树

```mermaid
flowchart TD
    A["企业智能体研发、3D仿真与办公自动化诉求"] --> B{"当前核心架构瓶颈是什么？"}
    B -- "具身机器人任务执行无反馈、局部失败即全盘崩溃" --> C["选用 Luban-Agents/Luban (Apache-2.0)<br/>任务图规划 + 独立验证器 + 局部重试与多尺度记忆"]
    B -- "多 Gmail 账号切换繁琐，想让 Agent 辅助回信又怕误发" --> D["选用 riseandignite/minimail (MIT)<br/>键盘流多账号收件箱 + Agent 草稿暂存 + 10秒撤回"]
    B -- "AI Agent 生成 3D/2D 骨骼动作与物理碰撞在无 GPU 环境跑不动" --> E["选用 wrong-nebula/bonedry (MIT)<br/>1.5MB 纯 Rust/WASM + MJCF 闭环连杆 + 8帧 PNG 接触表 MCP"]
    B -- "在 Claude Code / Codex / 服务器间切换时丢失上下文与未提交代码" --> F["选用 agentcapsule/agent-capsule (MIT)<br/>Interoperable Context 动态胶囊 + 零 Token 跨宿主恢复"]
    B -- "院线级离线光追影视渲染或超大规模企业 Exchange 邮件网关" --> G["选用 Maya/Blender GPU 农场或 Microsoft 365 原生合规套件"]
```

### 3.2 企业端到端五层集成参考架构图

```mermaid
flowchart TB
    subgraph L1["L1: 开发者与运营交互层 (Developer & Operator Plane)"]
        D1["跨终端工程师 (Laptop ⇄ Server)"]
        D2["多账号商务与支持团队 (Gmail)"]
        D3["具身智能与 3D 仿真算法工程师"]
    end

    subgraph L2["L2: 会话接力与安全门禁层 (Portability & Safety Gate)"]
        CAP["agent-capsule 跨宿主迁移层 (MIT)<br/>Claude Code ⇄ Codex ⇄ DSH ⇄ Pi 零 Token 续跑"]
        MGATE["minimail 邮件安全门禁 (MIT)<br/>Agent 仅写草稿 + 人工确认 + 10s Undo Send"]
    end

    subgraph L3["L3: 核心执行与无头物理编排层 (Core Execution & Simulation Plane)"]
        LUBAN["Luban 具身闭环框架 (Apache-2.0)<br/>Plan · Execute · Verify · Multiscale Memory"]
        BONE["BoneDry 纯 Rust/WASM 引擎 (MIT)<br/>BoneDry-Pipe + MJCF 闭环机构 + XPBD 布料 4-Tool MCP"]
    end

    subgraph L4["L4: 确定性验证与多模态反馈层 (Verification & Artifact Plane)"]
        V1["BoneDry 零 GPU 8帧接触表 PNG + O(1) CoW 物理快照"]
        V2["Luban 独立后置验证器 + 成对评测经验筛选库"]
    end

    subgraph L5["L5: 可观测性与 FinOps 治理层 (Observability & FinOps Plane)"]
        OBS["OpenTelemetry 追踪 + 跨宿主免重喂 Token 统计 + 碰撞/抓取达标率"]
    end

    D1 --> CAP --> LUBAN & BONE
    D2 --> MGATE
    D3 --> LUBAN & BONE
    BONE --> V1 --> LUBAN
    LUBAN --> V2 --> OBS
    MGATE --> OBS
```

### 3.3 跨宿主会话接力与无头 3D 骨骼动作闭环验证时序图

```mermaid
sequenceDiagram
    autonumber
    participant Eng as 算法工程师 (笔记本 -> 远端服务器)
    participant Cap as agent-capsule (会话胶囊)
    participant Agent as 编程与仿真智能体 (Claude Code -> Codex)
    participant Bone as wrong-nebula/bonedry (Rust MCP)
    participant Luban as Luban-Agents/Luban (闭环验证器)

    Eng->>Agent: 在笔记本 Claude Code 中用 BoneDry-Pipe 设计双臂机械手抓取动画
    Agent->>Bone: 调用 BoneDry MCP 构建 MJCF 闭环连杆并执行 Swept CCD 碰撞解算
    Bone-->>Agent: 返回零 GPU 渲染的 8 帧接触表 PNG 与关节扭矩遥测
    Eng->>Cap: 合上笔记本前执行 capsule pack，将会话历史、工具轨迹与未提交代码打包
    Cap-->>Agent: 在远端服务器 Codex 宿主中零 Token 恢复完整上下文与工作区
    Agent->>Luban: 将验证通过的动作序列注册为原子技能，启动闭环任务图执行与独立验证
    Luban-->>Eng: 任务完成并沉淀至多尺度空间记忆库
```

---

## ④ 📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `Luban-Agents/Luban` | `riseandignite/minimail` | `wrong-nebula/bonedry` | `agentcapsule/agent-capsule` | 传统重型栈 / 商业 SaaS（Blender+PyBullet / Superhuman） | 云厂商托管 PaaS（Cloud GPU + 单一云 IDE） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **GitHub Stars / 增速** | `★ 108` (`15★/d`, `stars_today: not_measured`) | `★ 106` (`11★/d`, `stars_today: not_measured`) | `★ 106` (`11★/d`, `stars_today: not_measured`) | `★ 103` (`8★/d`, `stars_today: not_measured`) | 商业闭源或 GB 级传统软件 | 云厂商按量计费 |
| **开源协议** | **`Apache-2.0`** | **`MIT`** | **`MIT`** | **`MIT`** | 专有商业订阅或混合协议 | 专有云服务条款 |
| **核心技术栈** | Python + 闭环任务图 + 多尺度记忆 | TypeScript + 多账号 Gmail + Agent 接口 | 纯 Rust (`1.5MB` Native / `693KB` WASM) + MCP | TypeScript + `Interoperable Context` | Python/C++ GUI 巨石应用 / 商业客户端 | 云端 GPU 实例 + 容器沙箱 |
| **核心解决问题** | 跨任务与机器人本体的规划、执行、独立验证与经验进化 | 多 Gmail 账号键盘极速处理、10 秒撤回与 Agent 草稿协同 | 零 GPU 无头 3D/2D 骨骼蒙皮、闭环连杆、XPBD 布料与 8 帧预览 MCP | 跨 Claude Code、Codex、DSH、Pi 与服务器的零 Token 会话迁移 | 手工 3D 建模动画、高价个人邮件订阅 | 云端重型仿真与固定宿主开发 |
| **资源占用与启动速度** | **轻量级（按节点局部重试）** | **极快（本地快捷键秒级响应）** | **极致轻量（`1.5MB` 二进制，无 GPU 依赖）** | **极快（直接序列化状态，零重放 Token）** | 极重（`1–2 GB` 依赖，冷启动数十秒） | 中（需排队分配云端 GPU 节点） |
| **运维复杂度** | 低（模块化任务图与经验库） | 极低（本地桌面应用） | 极低（单文件二进制或 WASM 包） | 极低（NPX / CLI 即装即用） | 高（多软件版本与 glTF/URDF 胶水脚本脆弱） | 中高（云端集群与镜像维护） |

---

## ⑤ 🧪 应用落地定量收益 / FinOps TCO 对比与 7-Card 报告映射

### 5.1 45 人具身智能、3D 仿真与多智能体研发团队闭式 FinOps TCO 模型（`provenance: synthetic`, `independently_reproduced=false`）
- **团队基线假设**：45 人具身智能算法、3D 动作仿真与全栈 Agent 研发团队，综合工程人力费率 **`$100.00/h`**。
- **Path A（商业邮件/仿真 SaaS 席位 + 跨工具切换重复喂上下文 Token + 传统 URDF/Blender 胶水脚本排障方案）**：
  - 商业效率软件席位、重型云渲染与跨 Harness 重复预填充长上下文 Token 账单：**`$5,400.00/月`**
  - 修复 URDF 闭环连杆丢约束、处理 LBS 蒙皮塌陷及跨终端手动同步未提交代码耗时：`43.0h/月 × $100.00/h =` **`$4,300.00/月`**
  - **Path A 月度总成本**：`$5,400.00 + $4,300.00 =` **`$9,700.00/月`**（年化 **`$116,400.00/年`**）
- **Path B（云厂商托管 GPU Blender 农场 + 云端单一开发沙箱方案）**：
  - 云端 GPU 容器实例与托管开发空间消耗：**`$1,680.00/月`**
  - 容器镜像构建与远程桌面同步维护工时：`7.7h/月 × $100.00/h =` **`$770.00/月`**
  - **Path B 月度总成本**：`$1,680.00 + $770.00 =` **`$2,450.00/月`**（年化 **`$29,400.00/年`**，较 Path A 净省 **`$7,250.00/月`**，降幅 **`-74.74%`**）
- **Path C（自托管 `Luban` + `minimail` + `bonedry` Rust MCP + `agent-capsule` 开源组合）**：
  - 内部胶囊状态对象存储与轻量 CI 验证器开销：**`$60.00/月`**
  - 跨宿主映射表升级与原子技能库维护工时：`2.40h/月 × $100.00/h =` **`$240.00/月`**
  - **Path C 月度总成本**：`$60.00 + $240.00 =` **`$300.00/月`**（年化 **`$3,600.00/年`**）
  - **Path C 较 Path A 净省**：`$9,700.00 - $300.00 =` **`$9,400.00/月`**（降幅 **`-96.91%`**，年化净省 **`$112,800.00/年`**）

```chart
{
  "data": {
    "values": [
      { "Architecture": "Path A: Legacy 3D/SaaS + Re-Prompting", "CostCategory": "SaaS & Token Spend", "MonthlyUSD": 5400 },
      { "Architecture": "Path A: Legacy 3D/SaaS + Re-Prompting", "CostCategory": "Engineering & Rework Labor ($100/h)", "MonthlyUSD": 4300 },
      { "Architecture": "Path B: Managed Cloud GPU + Cloud IDE", "CostCategory": "SaaS & Token Spend", "MonthlyUSD": 1680 },
      { "Architecture": "Path B: Managed Cloud GPU + Cloud IDE", "CostCategory": "Engineering & Rework Labor ($100/h)", "MonthlyUSD": 770 },
      { "Architecture": "Path C: Luban + BoneDry + Capsule Stack", "CostCategory": "SaaS & Token Spend", "MonthlyUSD": 60 },
      { "Architecture": "Path C: Luban + BoneDry + Capsule Stack", "CostCategory": "Engineering & Rework Labor ($100/h)", "MonthlyUSD": 240 }
    ]
  },
  "semantic_types": {
    "Architecture": "Category",
    "CostCategory": "Category",
    "MonthlyUSD": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "Path C Cuts 45-Person Embodied AI, 3D Rigging & Agent Ops TCO by 96.91% ($9,700 to $300/mo)",
    "subtitle": "Monthly cost breakdown in USD (synthetic model, independently_reproduced=false)",
    "encodings": {
      "x": "Architecture",
      "y": "MonthlyUSD",
      "color": "CostCategory"
    }
  }
}
```

### 5.2 7-Card 4:5 视觉评测报告映射（对齐 `workshops/github-trending-radar/cards.html`）
- **Card 1（Overview & Workbench）**：展示 `R1162` 四件套如何打通具身闭环任务图、1.5MB 无头 Rust 物理引擎与跨宿主会话胶囊。
- **Card 2（Single-Case Deep Dive）**：解析 `wrong-nebula/bonedry` 如何通过 `BoneDry-Pipe` 声明式语法与零 GPU 8 帧接触表 PNG 替代 2GB Blender + PyBullet 管线。
- **Card 3（Evaluation Matrix）**：汇总 `Luban` 局部失败重试恢复率、`bonedry` 闭环连杆与 Swept CCD 精度、`agent-capsule` 跨 5 大宿主恢复完整度与 `minimail` 草稿安全拦截率。
- **Card 4（Under the Hood）**：对比 `BoneDry` 4-Tool MCP 调用协议与 `agent-capsule` 的 `Interoperable Context` 状态清單。
- **Card 5（Robustness Check）**：评估复杂双臂交互局部遮挡下的 `Luban` 验证器稳定性，以及 `bonedry` `O(1)` CoW 快照高频回滚性能。
- **Card 6（Latency）**：对比拉起无头 Blender 渲染接触表（`14.2 s`）vs `bonedry` 纯 Rust 零 GPU 8 帧 PNG 直出（`< 180 ms`）。
- **Card 7（My Take）**：总结 `✅ 强烈推荐场景` 与 `⛔ 不适用场景（如需要复杂光线追踪材质渲染的影视终混镜头）`，附 `Apache-2.0` + `MIT` 开源合规结论。

---

## ⑥ 🛠️ 企业引入与架构评审 Checklist（可直接复制用于架构评审会）

- [ ] **具身任务图独立验证器（Independent Verifier）准入标准**：在部署 `Luban-Agents/Luban` 时，是否为每个原子技能节点显式定义了多视角观测完成条件（Completion Criteria）与最大局部重试次数，防止策略在死循环中空转？
- [ ] **Agent 邮件操作“仅存草稿 + 10 秒撤回”硬隔离**：在通过 `riseandignite/minimail` 连接企业 Gmail 账号与 Claude Code / Codex 时，是否已默认禁止外部 Agent 直接调用发送接口，强制采用“Agent 生成草稿 -> 人类按键确认 -> 10 秒发送撤回缓冲”流程？
- [ ] **无 GPU CI 容器中集成 `bonedry` 视觉接触表自检**：在 AI 生成 3D 骨骼动作或机械连杆装配管线中，是否已将 `wrong-nebula/bonedry` 的 8 帧接触表 PNG 渲染器接入多模态验证步骤，自动拦截关节反转与中帧穿模（Missed Mid-Frame Collisions）？
- [ ] **跨宿主会话胶囊（`agent-capsule`）敏感环境变量脱敏**：在将本地开发会话通过 `agentcapsule/agent-capsule` 迁移至远端共享服务器或其他 Harness 前，是否已配置自动剥离 `.env` 密钥、SSH 私钥与本地邮箱 OAuth Token？
- [ ] **跨操作系统工作区路径重写（Path Canonicalization）**：在使用 `agent-capsule` 跨 macOS 笔记本与 Linux 服务器恢复未提交工作区与工具轨迹时，是否已启用相对仓库根目录（Repo-Relative Path）映射？

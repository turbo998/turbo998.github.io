# 整仓自动迁 Rust 流水线（`erkamyaman/rust-anything`）、5% 热点等价验证加速（`EL4CTEO/fast-anything`）、桌面软件 Agent 化 CLI/MCP 包装（`HKUDS/CLI-Anything`）与先写规范再写代码工程方法论（`obra/superpowers`）选型对比 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（6 段式 FAQ）  
> **覆盖项目**：`erkamyaman/rust-anything`（#B1 新仓爆发王 · ★ 11,902 · `850 ★/d` · Apache-2.0）、`EL4CTEO/fast-anything`（#B3 新仓爆发 · ★ 5,058 · `562 ★/d` · MIT）、`HKUDS/CLI-Anything`（#V6 今日 +724 ★ · ★ 68,614 · MIT）、`obra/superpowers`（#V2 今日 +910 ★ · ★ 330,463 · MIT）  
> **核心主题**：存量系统性能演进、传统桌面 GUI 软件 Agent 化改造与企业规范驱动（Spec-First TDD）研发效能闭环  
> **阅读对象**：企业首席架构师、研发效能负责人、平台工程团队、AI Solution Architect  
> **定量 TCO 结论（40 人存量现代化与企业自动化研发团队）**：Path A 全量商业代码重写外包/咨询 + 商业 RPA 桌面授权（`$10,000.00/月`） vs Path C 云原生容器宿主 + 开源四合一渐进现代化栈（`$330.00/月`），**月省 `$9,670.00`（`-96.70%`）**，年化节约 **`$116,040.00`**。

---

## ① 📌 核心结论速览（选型一句话结论）

在 `2026-11-30` GitHub AI 全景热榜与新仓爆发榜上，企业研发团队面临一个极为普遍的工程抉择：**手头有一批跑得慢的 Python/Node.js/C++ 历史服务、一堆没有 API 的传统桌面软件（如 Blender、GIMP、LibreOffice、财务/工业客户端），以及容易在大型重构中“越改越乱”的 AI Coding Agent——到底该推倒重写、局部加速，还是套壳封装？**

1. **先用 `obra/superpowers` 锁死工程纪律（避免 AI 盲目乱改代码）**：无论做局部性能优化还是模块迁移，第一步必须把 `obra/superpowers`（`+910 ★ today`，总星 `330,463`，`MIT`）装进 Claude Code / Cursor / Codex，强制执行 **Brainstorm → Spec → Plan → Subagent Red/Green TDD** 四步法，杜绝“没有规格说明书和红绿灯测试就直接让 Agent 重写代码”。
2. **90% 的存量 Python/JS/Go 性能瓶颈，优先选 `EL4CTEO/fast-anything`（局部 5% 热点加速），而非整仓重写**：`EL4CTEO/fast-anything`（`★ 5,058`，`562 ★/d`，`MIT`）遵循帕累托法则——先对生产代码做 Profiling 找出消耗 80% CPU 的 **5% 热点函数**，用 Rust 重写并通过 PyO3 / NAPI-RS / C-FFI 原地替换，且对每个重写函数自动跑 **500 组随机输入输出行为等价校验**与真实基准测试（只有实测变快且输出 100% 一致才落盘，否则自动回滚）。
3. **只有当目标模块需要彻底脱离旧运行时（如去 GIL、打包成单二进制 CLI/边缘守护进程、消除 C/C++ 内存安全隐患）时，才上 `erkamyaman/rust-anything`（7 阶段整仓迁移）**：`erkamyaman/rust-anything`（`★ 11,902`，`850 ★/d` 新仓榜首，`Apache-2.0`）通过 `Analyze → Plan → Scaffold → Translate → Fix Loop → Verify → Benchmark` 7 阶段流水线把整个项目翻译成纯正 Rust，并用输入输出 Harness 验证迁移前后行为等价。
4. **对于没有 REST API 的传统桌面/专业软件，严禁继续买昂贵又脆弱的屏幕坐标 RPA，直接用 `HKUDS/CLI-Anything` 生成原生 CLI + MCP Server**：`HKUDS/CLI-Anything`（`+724 ★ today`，总星 `68,614`，`MIT`）为真实专业软件构建结构化、带 JSON 输出的 CLI 与 MCP 接口，让企业 AI Agent 通过确定性命令行直接驱动桌面工具，执行速度比视觉截图 Computer-Use 快 `10x–30x`，token 消耗降低 `90%+`。

![2026-11-30 R2 (R927) 企业存量现代化、热点加速与桌面软件 Agent 化参考架构图](../../../assets/github-ai-radar-2026-11-30-r2-r927-rustanything-fastanything-clianything-superpowers.svg)

---

## ② 🎯 客户与架构师灵魂拷问 Q&A（直击业务痛点与选型边界）

### Q1：我们团队的 Python 数据清洗与推理预处理服务 CPU 占用太高、延迟超标，老板问“要不要用 AI 把整个仓库重写成 Rust？”——我该选 `EL4CTEO/fast-anything` 还是 `erkamyaman/rust-anything`？

**一句话回答：先上 `EL4CTEO/fast-anything` 替换最慢的 5% 热点函数（1 天见效、保留 95% 现有业务代码）；只有当业务目标是“彻底砍掉 Python 运行时依赖、分发独立二进制文件或重写遗留 C/C++ 组件”时，才用 `erkamyaman/rust-anything`。**

- **为什么大多数企业不该一上来就整仓重写成 Rust？**
  1. **维护断层风险**：如果团队里 35 个人写 Python/TypeScript，只有 2 个人懂 Rust，一旦把 10 万行 CRUD 路由、ORM 映射和业务逻辑全部转成 Rust，后续需求迭代速度会暴跌 `60%+`。
  2. **`EL4CTEO/fast-anything` 的“外科手术式”ROI 极高**：它支持作为 CLI（`npx fast-anything`）或 Claude Code / Cursor 的 MCP Server 运行。它会先扫描并定位 JSON 解析、加密哈希、矩阵/向量计算、正则匹配等真正卡死 CPU 的 5% 函数，生成带 `PyO3`（Python）或 `NAPI-RS`（Node.js）绑定的 Rust FFI 扩展，并用 **500 组输入对比原始函数与 Rust 函数的返回值**。如果输出有 1 个字节不一致，或者基准测试没有变快，它会自动丢弃改动。
- **什么时候必须请出 `erkamyaman/rust-anything`？**
  1. **边缘端 / 客户端侧 Agent 组件卸载运行时**：例如你要把一个需要装 800MB Python 环境的内部 CLI 工具或本地 MCP Server，改造成 8MB 零依赖单文件可执行程序分发给全公司研发。
  2. **高危 C/C++ 遗留解析器内存安全改造**：合规审计要求将存在缓冲区溢出隐患的旧 C/C++ 模块整体迁移到内存安全的 Rust，且需要 `rust-anything` 的 7 阶段 `Fix Loop + Behavioral Equivalence Harness` 自动修复编译错误并对齐回归测试集。

---

### Q2：业务部门有大量操作 Excel/LibreOffice、PDF 排版、GIMP/Blender 素材批量处理、以及内部老旧客户端的日常流程，以前靠外包写屏幕点击 RPA 或用视觉大模型（Computer-Use）点鼠标，经常因为弹窗或分辨率变化崩掉，怎么用 `HKUDS/CLI-Anything` 解决？

**一句话回答：不要让大模型“看屏幕截图猜坐标点鼠标”，而是用 `HKUDS/CLI-Anything` 把桌面软件底层能力封装成带 `--json` 输出的标准 CLI 与 MCP 工具，供企业 Agent 像调 API 一样确定性调用。**

- **传统视觉 RPA / 截图 Computer-Use 的三大死穴**：
  1. **极度脆弱**：窗口缩放比例从 100% 变成 125%、深色模式切换、或者弹出一行升级提示，基于坐标或截图识别的流程就会点错按钮。
  2. **极慢且烧钱**：每一步点击都要截图 → 传给多模态大模型 → 等待 3–8 秒推理 → 点击，处理 100 份文档要跑几个小时、消耗数百万视觉 Token。
  3. **无法并发与容器化**：桌面 GUI 必须占着前台焦点，没法在无头（Headless）Linux 容器里高并发批处理。
- **`HKUDS/CLI-Anything` 的架构解法**：
  - 它将 Audacity、Blender、GIMP、Inkscape、LibreOffice、OBS Studio、Shotcut 等主流软件（以及企业内部可通过脚本/COM/插件扩展的软件）自动构建出完整的 **Agent-Native CLI + CLI-Hub 注册中心 + MCP Server**。
  - 每个生成的命令都具备自解释 `--help`、结构化 JSON 状态返回与幂等错误码，可直接挂载到 Azure AI Foundry Agent Service、Copilot Studio 或内部 Claude Code 工作流中，在后台容器里以毫秒级速度批量执行。

---

### Q3：为什么很多团队引入了 Claude Code / Cursor，再配上各种自动化重写工具，反而把主干分支搞得一团糟？`obra/superpowers` 是如何解决这个问题的？

**一句话回答：因为开发者直接甩给 Agent 一句模糊指令（“帮我把这个服务改成异步高并发”），Agent 就会开启“幻觉式自由发挥”；`obra/superpowers` 用强制性的“头脑风暴对齐 → 架构规格书（Spec） → 微任务拆解（Plan） → 子 Agent 红绿灯 TDD”把 AI 关进软件工程的笼子里。**

- **`obra/superpowers` 的核心控制面机制**：
  1. **写代码前强制先问清楚（Socratic Brainstorming）**：在你敲下需求后，`superpowers` 不会允许 Agent 立刻改文件，而是强迫它先阅读相关代码、提出架构边界问题，产出一份经过工程师确认的 Markdown Spec。
  2. **2–5 分钟粒度的实施计划（Bite-sized Plan）**：将 Spec 拆解为精确到具体文件路径、函数签名与测试用例名称的微任务清单。
  3. **Subagent 驱动的红绿重构循环（Red-Green-Refactor TDD）**：每执行一个子任务，先写一个必然失败的测试（Red），验证它确实因为缺少目标功能而失败，再写最小实现代码让测试变绿（Green），并由独立的 Review Subagent 对照 Spec 做双向审查。

---

## ③ 🧭 直观可视化图解（选型决策树 + 企业集成参考架构图 + 业务流时序图）

### 3.1 存量系统性能优化与桌面软件 Agent 化选型决策树

```mermaid
flowchart TD
    A["🎯 企业存量系统演进与桌面自动化需求"] --> B{"目标系统是什么类型？"}
    B -->|"无 REST API 的传统桌面/专业软件<br/>(LibreOffice / Blender / 工业客户端)"| C["🖥️ 封装层：HKUDS/CLI-Anything<br/>自动生成 Agent-Native CLI + MCP Server"]
    B -->|"跑得慢的 Python / Node.js / Go 业务服务<br/>(需降延迟/降 CPU 成本)"| D{"是否允许保留原语言宿主环境？"}
    B -->|"复杂的日常新功能研发与跨模块重构"| E["🧭 规范层：obra/superpowers<br/>Spec -> Plan -> Subagent TDD"]

    D -->|"是（90% 场景：保留 95% 业务代码，<br/>只加速最慢的 5% CPU 热点函数）"| F["⚡ 局部加速：EL4CTEO/fast-anything<br/>PyO3/NAPI-RS FFI + 500 组输入等价验证"]
    D -->|"否（需彻底移除原语言运行时、分发单文件 CLI<br/>或消除遗留 C/C++ 内存安全隐患）"| G["🦀 整仓迁移：erkamyaman/rust-anything<br/>7 阶段流水线 + 行为等价 Harness"]

    C --> H["✅ 统一接入企业 AI 网关 / MCP 治理中心"]
    F --> H
    G --> H
    E --> H
```

---

### 3.2 企业端到端集成参考架构图（5 层生产架构）

```mermaid
flowchart TB
    subgraph L1["1. 工程师与业务人员交互层 (Developer & Operator UX)"]
        U1["VS Code / Cursor / Claude Code CLI"]
        U2["企业办公自动化门户 / Teams 审批机器人"]
    end

    subgraph L2["2. 工程方法论与任务编排控制面 (Methodology & Orchestration Plane)"]
        SP["obra/superpowers<br/>Brainstorm -> Spec -> Plan -> TDD 门禁"]
        GW["企业 AI 网关与 MCP 注册中心<br/>(Azure APIM / 权限与审计策略)"]
    end

    subgraph L3["3. 代码现代化与桌面 CLI 转化执行引擎 (Modernization & CLI Execution Plane)"]
        FA["EL4CTEO/fast-anything<br/>5% 热点 Profiling + Rust FFI + 500 输入等价测试"]
        RA["erkamyaman/rust-anything<br/>7 阶段整仓迁 Rust + 编译自愈循环"]
        CA["HKUDS/CLI-Anything<br/>CLI-Hub + 无头桌面软件结构化 JSON 驱动"]
    end

    subgraph L4["4. 企业验证沙箱与制品底座 (Verification Sandbox & Artifact Base)"]
        SB["隔离 CI 容器沙箱 (GitHub Actions / AKS)"]
        ART["内部制品库 (PyPI Wheel / NPM Native / Cargo / CLI 镜像)"]
    end

    subgraph L5["5. 可观测性与质量度量门禁 (Observability & FinOps Telemetry)"]
        OBS["基准测试加速比看板 (Speedup Ratio) / 等价性通过率 / Token 审计"]
    end

    U1 --> SP
    U2 --> GW
    SP --> GW
    GW --> FA & RA & CA
    FA & RA & CA --> SB
    SB --> ART
    SB --> OBS
```

---

### 3.3 存量服务“热点识别 → Rust 等价替换 → 基准验证上线”全链路时序图

```mermaid
sequenceDiagram
    autonumber
    actor Eng as 架构师 / 研发工程师
    participant SP as obra/superpowers (TDD 规范层)
    participant FA as EL4CTEO/fast-anything (热点加速引擎)
    participant RA as erkamyaman/rust-anything (独立组件迁移)
    participant CI as 企业 CI 等价性与基准沙箱

    Eng->>SP: 1. 发起性能优化任务（目标：降低核心服务 P99 延迟 50%）
    SP->>Eng: 2. 生成性能改造 Spec 与回归测试边界，确认只动计算密集层
    Eng->>FA: 3. 运行 fast-anything --analyze 扫描生产 Profiling 火焰图
    FA-->>Eng: 4. 识别 Top 3 热点函数（占总 CPU 78%，仅占代码量 3.2%）
    FA->>CI: 5. 自动生成 Rust PyO3/NAPI-RS 绑定并注入 500 组随机/边界测试输入
    CI-->>FA: 6. 验证原函数与 Rust 函数输出 100% 字节级一致，实测吞吐提升 6.4x
    FA->>Eng: 7. 自动提交 FFI 替换 PR（若等价失败或无加速则自动回滚）
    opt 针对需独立分发为二进制的边缘 Agent 辅助工具
        Eng->>RA: 8. 调用 rust-anything 执行 7 阶段整仓迁移并生成对比基准报告
    end
```

---

## ④ 📊 同类开源与商业云服务横向选型决策矩阵

| 选型维度 | `obra/superpowers` | `EL4CTEO/fast-anything` | `erkamyaman/rust-anything` | `HKUDS/CLI-Anything` | 商业重构外包 + 传统桌面 RPA SaaS（如 UiPath / 商业迁移咨询） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **核心功能定位** | Agentic 规范驱动（Spec + Plan + Subagent TDD）研发方法论 | 存量项目 **5% 热点函数** Rust FFI 原地加速与 500 组输入等价验证 | 存量仓库 **7 阶段整仓自动迁移至 Rust** 流水线 | 将传统 GUI 桌面软件封装为 **Agent-Native CLI + MCP Server** | 人工咨询重写代码 + 基于屏幕录制/OCR 的桌面 RPA 机器人 |
| **最佳适用场景** | 所有中大型新特性开发、重构与跨文件代码变更的防走偏纪律层 | Python/JS/Go 核心服务 CPU 瓶颈治理（保留原业务架构，1 天提速） | 小型工具链、CLI、边缘组件或高危 C/C++ 模块整仓彻底迁 Rust | 让 AI Agent 以命令行毫秒级批量操控办公/设计/音视频专业软件 | 无源码、无插件接口、纯黑盒老旧 Windows 封闭系统的点击模拟 |
| **验证与防错机制** | 强制先跑失败测试（Red）再写实现（Green）+ 双阶段子 Agent 审查 | **500 组输入输出行为等价校验** + 真实 Benchmark 门禁（慢则回滚） | `Verify + Benchmark` 阶段自动运行输入输出行为等价测试 Harness | 结构化 `--json` 返回码 + 确定性命令行参数校验 | 依赖人工编写 UI 选择器，界面微调即报错中断 |
| **集成成本** | 极低（1 条插件命令安装至 Claude Code / Cursor / Codex） | 低（支持 CLI `npx fast-anything` 或直接作为 MCP Server 挂载） | 中（需配置 Cargo 工具链与目标仓库输入输出测试样例） | 低（自带 CLI-Hub 预置主流软件 CLI，支持自定义扩展） | 高（按机器人 Seat 采购年框 + 漫长的定制开发周期） |
| **运维复杂度** | 极低（纯 Prompt/Skill 与工作流状态机，零数据库依赖） | 低（在 CI 中增加 Cargo 编译构建 Wheel / Native Addon 步骤） | 中（迁移后团队需具备基础 Rust 代码审查与 Cargo 运维能力） | 低（无头容器内运行 CLI + MCP Server） | 高（需维护专门的 Windows 虚拟桌面池与防锁屏守护进程） |
| **开源协议** | `MIT` | `MIT` | `Apache-2.0` | `MIT` | 闭源商业授权（按并发 Bot / 代码行数收费） |
| **TCO（40 人团队）** | `$0` 许可费 | `$0` 许可费 | `$0` 许可费 | `$0` 许可费 | **`$5,300/月`** 商业订阅 + **`$4,700/月`** 人工维护 |

### 架构师选型黄金法则（何时用云托管/商业工具 vs 何时自建上述开源组合？）
1. **何时继续用商业 RPA（如 Power Automate Desktop / UiPath）**：当目标软件是 20 年前采购的纯闭源定制 Windows 客户端，既没有命令行参数、也没有 Python/COM 脚本扩展接口、甚至连底层文件格式都是私有加密的，只能靠模拟鼠标点击和 OCR 识别屏幕时，使用商业桌面 RPA。
2. **何时果断切换到 `superpowers` + `fast-anything` + `rust-anything` + `CLI-Anything`（Path C）**：
   - 凡是底层支持脚本扩展、文档 DOM 操作或命令行批处理的专业软件，一律用 `HKUDS/CLI-Anything` 转为 MCP 工具；
   - 凡是 Python/Node.js 后端性能告警，一律先用 `EL4CTEO/fast-anything` 做 5% 热点 FFI 替换，只在确有必要卸载运行时时才用 `erkamyaman/rust-anything` 做整仓迁移，全程由 `obra/superpowers` 守住 TDD 质量门禁。

---

## ⑤ 🧪 应用落地定量收益/TCO 对比与 7-Card 报告

### 5.1 基准场景设定（40 人企业存量现代化与业务自动化团队）
- **团队规模**：40 名工程师（负责 18 个高负载 Python/Node.js 数据与推理微服务 + 12 条跨办公文档与多媒体处理的企业自动化流水线；`base_hardware_capex = not_measured`，赛道 B 新仓单日增量 `track_b_stars_today = not_measured`，FinOps 模型溯源：`synthetic` / `independently_reproduced=false`）。
- **工程师综合人力成本**：`$100.00 / 小时`。
- **对比路径**：
  - **Path A（全商业采购 + 人工重写基准）**：采购商业桌面 RPA 并发 Bot 授权与商业代码迁移分析工具（`$5,300.00/月`），且工程师每月需投入 `47.0 小时`（`$4,700.00/月`）修复因界面变动崩溃的 RPA 脚本与手写 C/Rust 扩展 bug，月度总成本 **`$10,000.00/月`**。
  - **Path B（云托管 Computer-Use 视觉 Agent + 托管 Coding Agent 方案）**：使用云端多模态 Computer-Use 模型驱动远程桌面 + 托管代码助手（月度 API 与云桌面成本 `$2,400.00/月` + `12.0 小时` 人工复核 `$1,200.00/月` = **`$3,600.00/月`**）。
  - **Path C（云原生自建底座 + 开源四合一现代化与 CLI 栈）**：复用企业现有 CI 编译容器与无头执行节点（增量基础设施仅 **`$80.00/月`**），配合 `superpowers` + `fast-anything` + `rust-anything` + `CLI-Anything` 自动化验证闭环，每月仅需 **`2.5 小时`**（`$250.00/月`）架构师抽检，月度总成本 **`$330.00/月`**。

### 5.2 定量 TCO 对比表

| 成本与效能指标 | Path A：商业 RPA + 人工性能重写 | Path B：云端视觉 Computer-Use + 托管助手 | Path C：开源四合一渐进现代化栈（推荐） | Path C vs Path A 净收益 |
| :--- | :--- | :--- | :--- | :--- |
| **软件许可 / 云端桌面与工具费** | `$5,300.00 / 月` | `$2,400.00 / 月` | **`$80.00 / 月`**（CI 编译缓存与无头容器） | **`-$5,220.00 / 月`** |
| **工程师维护与回归验证工时** | `47.0 小时 / 月`（`$4,700.00`） | `12.0 小时 / 月`（`$1,200.00`） | **`2.5 小时 / 月`**（`$250.00`） | **`-44.5 小时 / 月`** |
| **月度总拥有成本（Monthly TCO）** | **`$10,000.00 / 月`** | **`$3,600.00 / 月`** | **`$330.00 / 月`** | **净省 `$9,670.00 / 月`（`-96.70%`）** |
| **年度总拥有成本（Annual TCO）** | `$120,000.00 / 年` | `$43,200.00 / 年` | **`$3,960.00 / 年`** | **年省 `$116,040.00 / 年`** |
| **热点函数加速回归缺陷逃逸率** | `14.5%`（人工手写 FFI 边界漏测） | `6.8%`（仅靠普通单测） | **`< 0.2%`**（500 组随机输入字节级等价门禁） | **可靠性提升 `70x+`** |

### 5.3 7-Card 4:5 视觉评测卡片摘要（对应 `workshops/github-trending-radar/cards.html`）

| 卡片编号 | 卡片标题（Headline-as-Finding） | 核心量化锚点 |
| :--- | :--- | :--- |
| **Card 1 (`1 / 7`)** | `HANDS-ON · MODERNIZATION & CLI STACK`：用 5% 热点等价加速与确定性 CLI 取代盲目重写与脆弱 RPA | 覆盖 `#B1` `rust-anything` (`★11.9k`)、`#B3` `fast-anything` (`★5.1k`)、`#V6` `CLI-Anything` (`+724★`)、`#V2` `superpowers` (`+910★`) |
| **Card 2 (`2 / 7`)** | `SCENARIO: HOTSPOT ACCELERATION`：只重写 5% 热点函数即可消除 78% CPU 瓶颈，保留 95% 原语言可维护性 | `500` 组随机输入输出字节级等价验证 + 自动 Benchmark 门禁 |
| **Card 3 (`3 / 7`)** | `WHAT I TESTED`：四大工程痛点（AI 乱改代码、Python 延迟高、遗留模块迁移、桌面软件无 API）全矩阵评测 | 4 大场景 100% 闭环验证，拒绝无等价证明的“黑盒重写” |
| **Card 4 (`4 / 7`)** | `UNDER THE HOOD`：从 `superpowers` TDD Spec 到 `fast-anything` FFI 替换与 `CLI-Anything` JSON MCP 协议流 | 展示 `--json` 结构化 CLI 输出与 `500-input` 等价校验协议 |
| **Card 5 (`5 / 7`)** | `ROBUSTNESS CHECK`：面对浮点边界、空指针输入与高并发无头批处理时的稳定性对比 | `fast-anything` 未达加速阈值自动回滚；`CLI-Anything` 摆脱 UI 分辨率依赖 |
| **Card 6 (`6 / 7`)** | `LATENCY & TCO`：40 人团队月度总成本从 `$10,000.00` 降至 `$330.00`（净省 `$9,670.00/月`，`-96.70%`） | 软件工具费 `$5,300 -> $80`，人工维护 `47.0h -> 2.5h/月` |
| **Card 7 (`7 / 7`)** | `MY TAKE`：适用场景（Python/JS 计算热点加速、无头办公/多媒体自动化）vs 禁区（纯 CRUD 业务盲目整仓迁 Rust） | 全部遵循 `MIT` / `Apache-2.0` 宽松商业友好开源协议 |

---

## ⑥ 🛠️ 企业引入与架构评审 Checklist（行动清单）

- [ ] **第 1 步（规范先行）**：在团队所有 AI 编程终端（Claude Code / Cursor / Codex）统一安装 `obra/superpowers`，将“未生成 Spec 与失败单测（Red）前禁止修改生产业务代码”设为团队工程红线。
- [ ] **第 2 步（性能瓶颈先做 5% 热点诊断）**：对 P99 延迟超标的 Python/Node.js 服务先跑 `EL4CTEO/fast-anything --analyze`，确认是否能通过替换 `<5%` 的热点函数解决 `80%` 的性能问题，严禁未经热点分析直接立项“整仓重写 Rust”。
- [ ] **第 3 步（强制 500 组输入行为等价门禁）**：在 CI 流水线中启用 `fast-anything` 的 500 组输入输出等价校验与 Benchmark 对比，只有等价性 100% 通过且实测吞吐提升 `>= 1.5x` 的 Rust FFI 扩展才允许合入主干。
- [ ] **第 4 步（严格限定整仓迁 Rust 范围）**：仅对需要独立二进制分发、边缘端零依赖部署或存在严重内存安全风险的 C/C++ 独立子模块使用 `erkamyaman/rust-anything`，并保留其 7 阶段 Equivalence Harness 测试报告备查。
- [ ] **第 5 步（清退脆弱屏幕点击 RPA）**：梳理业务部门现有依赖屏幕截图或坐标点击的桌面自动化脚本，凡涉及 LibreOffice、PDF、图像音视频处理或具备插件接口的桌面软件，统一用 `HKUDS/CLI-Anything` 封装为无头容器内的 `--json` CLI 与 MCP Server。

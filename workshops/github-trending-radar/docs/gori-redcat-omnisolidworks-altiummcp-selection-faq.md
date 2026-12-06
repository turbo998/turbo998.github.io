# 【🏆 R1050 里程碑】人机共驱的五协议终端拦截代理与 MCP（`hahwul/gori`）、`1,687` 技能假设驱动与 `verify --report` 证据门禁红队马具（`aels/redcat`）、基于几何回读与静态干涉验证的 SolidWorks 建模装配 Skill（`Haruhi764/OmniSolidWorks-Skill`）与防损坏写入 Altium `.PcbLib`/`.SchLib` 封装库的 Rust MCP（`embedded-society/altium-designer-mcp`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 2026-12-06 Night Round 30 / **🏆 累计第 1,050 轮里程碑 `R1050`**）
> **覆盖项目**：[`hahwul/gori`](https://github.com/hahwul/gori)（总星 **`★ 152`**、`20 forks`、`Apache-2.0`、Crystal：面向人类安全工程师与 AI 智能体共享同一引擎的极速终端拦截代理与渗透测试工具包，支持对 **HTTP/1.1、HTTP/2、WebSocket［`proto:ws`］、gRPC 与 SSE** 流量进行抓包、途中拦截篡改、重放［Repeater］、四模式 Fuzz、签名 Cookie 解码与对比，并通过 **TUI、`gori run` 与 MCP** 协同驱动）· [`aels/redcat`](https://github.com/aels/redcat)（总星 **`★ 160`**、`46 forks`、Python：仅用于授权安全测试的**假设驱动型（Hypothesis-Driven）红队渗透插件**，内置带回退边的攻击状态机［`RECON <-> ENUMERATE <-> VALIDATE -> EXPLOIT -> POST-EXPLOIT -> REPORT`］、强制要求每条结论具备“观测+复现+影响”三要素的 **`verify --report` 机器出口门禁**，以及按需路由加载、零上下文污染的 **`1,687` 项去重精选安全技能库**）· [`Haruhi764/OmniSolidWorks-Skill`](https://github.com/Haruhi764/OmniSolidWorks-Skill)（总星 **`★ 128`**、`21 forks`、`MIT`、Python、`v1.0.0` / `v1.0.1-rc.1`、Windows x64：面向 Codex 的证据驱动型原生 **SolidWorks** 机械建模与装配 Skill，通过本地 COM/API 执行 **建模［Model］➔ 装配［Assemble］➔ 验证［Verify：几何回读、静态干涉检查、BOM、工程图与文件重开核验］** 闭环）· [`embedded-society/altium-designer-mcp`](https://github.com/embedded-society/altium-designer-mcp)（总星 **`★ 103`**、`25 forks`、`GPL-3.0`、Rust：为 Claude Code、Cursor、Antigravity 与 VS Code Copilot 提供 **Altium Designer 二进制 OLE 复合格式 `.PcbLib`［PCB 封装］与 `.SchLib`［原理图符号］** 安全读写与图元放置工具的 Rust MCP Server，让 AI 负责 IPC-7351B 焊盘计算、由 Rust 工具确保生成的库文件绝不损坏）
> **核心场景**：企业在开展授权红队安全评估与 API/gRPC 渗透测试、以及推进工业机械三维 CAD（SolidWorks）与高端电子硬件 EDA（Altium Designer）自动化设计时，常面临四大痛点：**① 传统 GUI 抓包工具（Burp Suite）难以由终端 AI 智能体通过 MCP 与人类并排共享同一个拦截/Fuzz 项目；② 全自动流水线式红队 Agent（Recon➔Scan➔Exploit）一旦单步受阻就盲目跳步或编造虚假漏洞报告；③ 让大模型写 SolidWorks 脚本建出的三维装配体经常存在零件穿模（静态干涉）或保存后无法重新打开；④ Altium Designer 的 `.PcbLib` / `.SchLib` 是未公开的二进制 OLE 复合文档格式，AI 直接生成必损坏，而工程师手画 IPC-7351B 焊盘又极度枯燥耗时**。本文给出四层集成架构、横向选型矩阵与 40 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要让安全工程师在终端 TUI 中与 AI 智能体（通过 MCP / `gori run`）共享同一个项目库，对 HTTP/1.1、HTTP/2、WebSocket、gRPC 与 SSE 流量执行途中拦截改包、重放与四模式 Fuzz** ➔ 选 **[`hahwul/gori`](https://github.com/hahwul/gori)（`★ 152`，`20 forks`，`Apache-2.0`）**。
   - **通俗原理**：用高性能 Crystal 语言编写，把 HTTP/1.1、HTTP/2、gRPC、WebSocket（`proto:ws`）和 SSE 的每一次请求响应都存成可查询、可对比、可重放的 `flow`；人类用键盘 TUI 盯着关键包，AI Agent 通过内置 MCP 自动跑 Repeater 与 Fuzzer。
2. **需要在授权渗透测试中告别“无脑一条龙流水线”，采用带回退边的假设驱动状态机、按需单文件路由的 `1,687` 项精选技能库，并用 `verify --report` 机器门禁强制每个漏洞必须凑齐“观测+复现+影响”证据才能出报告** ➔ 选 **[`aels/redcat`](https://github.com/aels/redcat)（`★ 160`，`46 forks`）**。
   - **通俗原理**：把人类红队专家的思维写成机器状态机——验证失败会沿着反向边退回重新枚举而非硬往下走；从 112 个上游仓库洗出的 `1,687` 个技能平时存放在上下文之外，只有确定性路由器点名某项技能时才按需读入 1 个文件，彻底省下数万 Token。
3. **需要让编码 Agent 通过 Windows 本地 COM/API 驱动真实 SolidWorks 构建参数化零件、多级装配体、爆炸视图与工程图，并强制以“几何回读、静态干涉零穿模、BOM 与文件重开成功”作为交付铁证** ➔ 选 **[`Haruhi764/OmniSolidWorks-Skill`](https://github.com/Haruhi764/OmniSolidWorks-Skill)（`★ 128`，`21 forks`，`MIT`）**。
   - **通俗原理**：严格遵循 `01 MODEL ➔ 02 ASSEMBLE ➔ 03 VERIFY` 三阶闭环，不仅能建特征、加配合（Mates），还会自动做静态干涉检查和关闭后再重开核验，确保交出来的 SolidWorks 模型绝不是“看着像但装不上”的废图。
4. **需要让 Claude Code / Cursor / Copilot 根据芯片手册自动计算 IPC-7351B 焊盘、丝印与禁布区（Courtyard），并通过纯 Rust MCP Server 写出 100% 合法的 Altium Designer 二进制 `.PcbLib` 封装库与 `.SchLib` 符号库** ➔ 选 **[`embedded-society/altium-designer-mcp`](https://github.com/embedded-society/altium-designer-mcp)（`★ 103`，`25 forks`，`GPL-3.0`）**。
   - **通俗原理**：实现完美的职责解耦——“AI 负责工程计算与布局推理，Rust MCP 工具负责底层 OLE 复合二进制文件读写与图元放置”，支持任意异形或新器件封装，彻底告别手画元器件库。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源五协议终端代理 `gori`、`1,687` 技能 `RedCat`、`OmniSolidWorks-Skill` 与 `altium-designer-mcp` 四件套（Path C）vs 云厂商托管方案（Microsoft Defender EASM + 云端商业元件库服务，Path B）vs 商业渗透软件（Burp Enterprise）+ 人工手画 Altium 封装与 SolidWorks 返工（Path A）怎么选？

- **四层开源授权红队验证、五协议流量拦截、机械三维 CAD 验真与硬件 EDA 建库架构（Path C）**：
  1. **假设驱动红队路由与 `verify --report` 证据门禁层 ➔ `aels/redcat`**：通过授权门禁、带回退边的状态机与 `1,687` 项按需路由技能统领安全验证。
  2. **HTTP/1.1/2/WS/gRPC/SSE 五协议终端拦截与 Fuzz MCP 层 ➔ `hahwul/gori`**：为人类专家与 `RedCat` 智能体提供共享的抓包、途中改包、重放与四模式 Fuzz 引擎。
  3. **SolidWorks 参数化零件/多级装配/静态干涉验证层 ➔ `Haruhi764/OmniSolidWorks-Skill`**：在 Windows x64 工作站上通过 COM/API 完成机械结构建模、干涉检查与工程图出图。
  4. **Altium Designer `.PcbLib` / `.SchLib` 二进制元件库自动构建 MCP 层 ➔ `embedded-society/altium-designer-mcp`**：结合 IPC-7351B 计算自动生成零文件损坏的 PCB 封装与原理图符号。
- **何时选云厂商托管方案（Path B）？**
  - 若企业仅需定期扫描外网暴露面资产（Defender EASM）且只采购现成标准公版元件，首选 **Microsoft Defender EASM + 云端标准元件库**（40 人团队月均 TCO 约 `$2,550.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当企业需要**对内部 gRPC/WebSocket/HTTP2 微服务开展人机协同深度渗透测试、让 AI 零损坏自动生成 Altium `.PcbLib`/`.SchLib` 异形器件库，并在 SolidWorks 中完成带静态干涉核验的机械装配**时，Path C 可将 40 人团队月度总成本从商业软件与人工建库/返工（Path A）的 `$9,800.00/月` 降至 **`$300.00/月`**（净省 **`$9,500.00/月`**，降幅 **`96.94%`**）。

### Q2：如何将这四个项目分别落地到“智能硬件机电协同研发”与“授权红队安全验收”两条核心产线？

1. **智能硬件机电一体研发线（`altium-designer-mcp` + `OmniSolidWorks-Skill`）**：
   - 硬件工程师把新采购芯片的 PDF 数据手册喂给 Claude Code / Copilot，Agent 计算 IPC-7351B 焊盘尺寸并通过 `altium-designer-mcp` 直接生成 `.SchLib` 与 `.PcbLib`；结构工程师通过 `OmniSolidWorks-Skill` 让 Codex 驱动本地 SolidWorks 构建外壳与散热件多级装配，自动运行静态干涉检查（Static Interference）并导出无碰撞工程图。
2. **授权红队与 API 安全验收线（`RedCat` + `gori`）**：
   - 安全工程师锁定测试授权范围（Scope Gate）后启动 `RedCat` 状态机，由确定性路由器从 `1,687` 个技能中按需加载单个专项技能；底层通过 `hahwul/gori` 的 MCP 接口拦截并 Fuzz 目标的 HTTP/2、gRPC 与 WebSocket 流量，最终通过 `verify --report` 机器门禁输出证据链完整的安全报告。

### Q3：企业生产落地这四个项目有哪些红线与避坑指南？

- **架构师避坑红线**：
  1. **`RedCat` 与 `gori` 严禁用于未经书面授权的目标，且必须保持“人类主刀（You are still the surgeon）”**：`aels/redcat` 官方文档开篇强调“For authorized security testing only”且“RedCat is a surgical knife, and you are still the surgeon”；企业必须通过其入口 Scope Gate 锁定靶场或授权资产域名/IP，严禁脱离人类安全专家监督对公网发起无差别自动攻击。
  2. **`OmniSolidWorks-Skill` 实机版本兼容性核对**：上游文档坦诚披露 `SolidWorks 2014 x64 SP0 (COM 22.0.0)` 已完成实机测试，`SolidWorks 2026` 补丁已过模拟测试待外部实机复测；企业在自有 SolidWorks 版本投产前应先跑一遍仓库自带的 `ACCEPTANCE_REPORT.md` 验收用例。
  3. **遵守 `GPL-3.0`（`altium-designer-mcp`）与 `MIT` / `Apache-2.0` 的许可证边界**：`hahwul/gori`（`Apache-2.0`）与 `OmniSolidWorks-Skill`（`MIT`）为宽松商业友好协议；`altium-designer-mcp` 采用 `GPL-3.0`，通过标准 MCP 进程间通信（stdio/SSE）调用其生成企业自有的 `.PcbLib`/`.SchLib` 元件库文件完全合规免费。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 30 (R1050 Milestone) gori + RedCat + OmniSolidWorks-Skill + Altium-Designer-MCP Architecture](../../../assets/github-ai-radar-2026-12-06-r30-r1050-gori-redcat-omnisolidworks-altiummcp.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业五协议终端拦截代理、1,687 技能红队马具、SolidWorks 验真建模与 Altium 元件库 MCP 选型 (🏆 R1050)"] --> B{"当前安全攻防演练、机械三维 CAD 或硬件 EDA 的核心痛点是什么？"}
    B -- "仅需外网被动资产扫描与公版标准元件下载" --> C["选用云厂商托管方案<br/>(Microsoft Defender EASM + 云端标准元件库)"]
    B -- "需在终端与 AI Agent (经 MCP) 共享拦截、改包、重放与 Fuzz HTTP/1.1/2/WS/gRPC/SSE 流量" --> D["选用 hahwul/gori<br/>(Apache-2.0 · ★152 · Crystal 极速引擎 · TUI + gori run + MCP 共享项目)"]
    B -- "流水线渗透 Agent 易瞎报，需带回退边假设状态机、1,687 按需路由技能与 verify --report 证据门禁" --> E["选用 aels/redcat<br/>(★160 · 46 Forks · 授权门禁 + 1,687 去重技能按需加载 + 三要素证据账本)"]
    B -- "需通过 COM/API 驱动 SolidWorks 完成参数化零件、多级装配、爆炸图与静态干涉/重开验证" --> F["选用 Haruhi764/OmniSolidWorks-Skill<br/>(MIT · ★128 · Windows x64 · Model -> Assemble -> Verify 证据驱动闭环)"]
    B -- "手画 Altium 封装慢且 AI 直写二进制必损坏，需 Rust MCP 安全读写 .PcbLib/.SchLib" --> G["选用 embedded-society/altium-designer-mcp<br/>(GPL-3.0 · ★103 · 25 Forks · AI 算 IPC-7351B + Rust 安全写入 OLE 复合库文件)"]
```

### 3.2 企业端到端授权红队安全验证与智能硬件机电协同（SolidWorks + Altium）参考架构图

```mermaid
flowchart LR
    subgraph SecurityLane["1. 授权红队假设驱动与五协议代理层"]
        RC["aels/redcat (★160 · 46 Forks)<br/>假设驱动回退状态机 · 1,687 按需路由技能 · verify --report 门禁"]
        GR["hahwul/gori (Apache-2.0 · ★152 · Crystal)<br/>HTTP/1.1/2/WS/gRPC/SSE 拦截代理 · Repeater/Fuzzer · TUI + MCP"]
        RC --> GR
    end

    subgraph HardwareCAD["2. 智能硬件 EDA 封装与 SolidWorks 机械装配验证层"]
        AD["embedded-society/altium-designer-mcp (GPL-3.0 · ★103 · Rust)<br/>IPC-7351B 焊盘计算 · 零损坏写入 Altium .PcbLib & .SchLib"]
        SW["Haruhi764/OmniSolidWorks-Skill (MIT · ★128 · Python COM)<br/>参数化建模 · 多级装配与爆炸图 · 几何回读 + 静态干涉 + 重开核验"]
        AD --> SW
    end
```

### 3.3 机电协同建库装配（Altium + SolidWorks）与授权红队闭环验证（RedCat + gori）时序图

```mermaid
sequenceDiagram
    participant Eng as 硬件/结构工程师 & 安全专家
    participant Altium as altium-designer-mcp (Rust OLE MCP)
    participant Solid as OmniSolidWorks-Skill (COM 建模/干涉核验)
    participant RedCat as aels/redcat (1,687 技能假设状态机)
    participant Gori as hahwul/gori (五协议拦截/Fuzz MCP)

    Eng->>Altium: 1. 硬件轨：传入芯片手册，AI 计算 IPC-7351B 并调用 Rust MCP 生成无损 .PcbLib/.SchLib
    Altium->>Solid: 2. 结构轨：调用 OmniSolidWorks-Skill 构建外壳装配体，执行静态干涉检查与重开核验后导出工程图
    Eng->>RedCat: 3. 安全轨：通过 Scope Gate 锁定授权靶标，按需路由加载 1,687 库中对应单文件技能
    RedCat->>Gori: 4. 驱动 gori MCP 拦截/Fuzz gRPC 与 WebSocket 流量，凑齐观测+复现+影响证据后通过 verify --report
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `hahwul/gori` (`★ 152`) | `aels/redcat` (`★ 160`) | `OmniSolidWorks-Skill` (`★ 128`) | `altium-designer-mcp` (`★ 103`) | 云厂商托管方案（Defender EASM + 云元件库） | 商业代理软件 + 手画 Altium 库 + 手工查干涉（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 支持 HTTP/1.1/2/WS/gRPC/SSE 的终端拦截代理与 MCP 工具包 | 带回退边假设状态机与 `1,687` 技能路由的授权红队插件 | 基于 COM/API 几何回读与静态干涉验证的 SolidWorks 机械 Skill | 安全读写 Altium 二进制 `.PcbLib`/`.SchLib` 的 Rust MCP Server | 云端外部攻击面扫描与公版元件下载服务 | 按席位商业抓包软件 + 人工逐个画焊盘 + 人工修三维穿模 |
| **核心量化亮点** | **`Apache-2.0`；Crystal 编写；TUI + `gori run` + MCP 共享同一引擎** | **`46 forks`；`1,687` 去重技能按需读入；`verify --report` 强制三要素证据** | **`MIT`；`Model ➔ Assemble ➔ Verify`；包含静态干涉、BOM 与重开校验** | **`25 forks`；Rust 解决未公开 OLE 二进制损坏难题；支持任意封装** | 免本地环境配置，适合外网资产盘点 | 手画 IPC-7351B 封装极慢、三维装配漏查干涉导致模具报废、红队脚本漏报多 |
| **适用场景** | 微服务（gRPC/WS/HTTP2）人机协同渗透测试、流量回放与 Fuzz | 授权红队评估、复杂杀伤链假设验证与零幻觉证据报告生成 | 机械零件参数化建模、多级子装配、爆炸图与工程图自动化交付 | 硬件团队用 Claude/Cursor/Copilot 自动创建与维护企业 Altium 元件库 | 互联网资产初步普查与标准件调用 | 传统纯手工 CAD/EDA 制图与单兵手点 Burp |
| **开源协议** | `Apache-2.0` | 源码公开（`NOASSERTION`，仅限授权安全测试） | `MIT` | `GPL-3.0` | 商业云服务 | 闭源商业软件 |
| **月度 TCO（40 人团队）** | **四件套合建仅 `$300.00/月`**（`$60.00` 靶场与 CAD 工作站基础费 + `2.40h` 维护） | 同左（按需加载单文件技能大幅节省大模型上下文 Token） | 同左（`MIT` 开源 Skill 零授权费） | 同左（`GPL-3.0` MCP 进程外调用零授权费） | **`$2,550.00/月`**（`$1,750.00` 云扫描与元件服务 + `8.0h` 运维） | **`$9,800.00/月`**（`$5,450.00` 商业工具许可 + `43.5h` 手画封装与返工） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：`hahwul/gori`（`★ 152`、`20 forks`、`Apache-2.0`）、`aels/redcat`（`★ 160`、`46 forks`）、`Haruhi764/OmniSolidWorks-Skill`（`★ 128`、`21 forks`、`MIT`）与 `embedded-society/altium-designer-mcp`（`★ 103`、`25 forks`、`GPL-3.0`）元数据与 README 特性均通过 GitHub REST API 实测核验；由于四者来自 GitHub Search API 生态池，其 `stars_today` 严格标注为 **`not_measured`**。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **40 人企业安全攻防实验室、机械结构 CAD 与电子硬件 EDA 研发团队**（全载工程时薪 `$100.00/h`）月度 TCO 由闭合方程计算并由 `tests/radar-integration.cjs` 自动核验：

| 方案路径 | 月度商业抓包套件、CAD/EDA 库插件与红队 SaaS 费 | 月度手画 Altium 封装、返工 SolidWorks 装配干涉与复核渗透报告工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：商业渗透软件 + 手画 Altium 封装 + 手工修 SolidWorks 干涉** | `$5,450.00` | `43.5h` | `$4,350.00` | **`$9,800.00`** | `$117,600.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管方案 (`Defender EASM + 云端元件库服务`)** | `$1,750.00` | `8.0h` | `$800.00` | **`$2,550.00`** | `$30,600.00` | `-$7,250.00/月` (`-73.98%`) |
| **Path C：开源四件套 (`gori` + `redcat` + `OmniSolidWorks` + `altium-mcp`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,500.00/月` (`-96.94%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【`RedCat` 书面授权门禁（Scope Gate）与 `verify --report` 铁律】** 使用 `aels/redcat` 开展红队测试时，是否已通过入口门禁严格锁定授权目标范围，并在最终出报告前强制通过 `verify --report` 核验每条漏洞的观测、复现与影响证据？
- [ ] **【`gori` 拦截作用域（Scope Rules）与敏感 Cookie 脱敏】** 在终端与 MCP 中运行 `hahwul/gori` 拦截 HTTP/2、gRPC 与 WebSocket 流量时，是否配置了严格的域名 Scope 过滤规则？
- [ ] **【`OmniSolidWorks-Skill` 静态干涉与重开核验必过门禁】** 使用 `Haruhi764/OmniSolidWorks-Skill` 生成三维零件与装配体后，是否强制检查静态干涉报告（零干涉）与文件关闭重开验证记录？
- [ ] **【`altium-designer-mcp` IPC-7351B 焊盘复核与 `GPL-3.0` 进程隔离】** 通过 `embedded-society/altium-designer-mcp` 生成 `.PcbLib` / `.SchLib` 后，是否由硬件工程师在 Altium Designer 中目视复核 1 号引脚标记与丝印框，并保持通过标准 MCP 独立进程调用？

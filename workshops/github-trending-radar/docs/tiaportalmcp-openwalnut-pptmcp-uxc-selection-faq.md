# 西门子 SIMATIC TIA Portal V21 工业 PLC/HMI MCP（`Czarnak/tia-portal-mcp`）、自带 CEO+项目主管架构且断 SSH 不掉线的多机工作台（`EvanZhang008/open-walnut`）、160 工具实时操控运行中 PowerPoint 的 MCP（`ykuwai/ppt-mcp`）与一统 OpenAPI/MCP/GraphQL/gRPC/JSON-RPC 五大协议的 Rust CLI（`holon-run/uxc`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 2026-12-06 Night Round 28 / 累计第 1,048 轮 `R1048`）
> **覆盖项目**：[`Czarnak/tia-portal-mcp`](https://github.com/Czarnak/tia-portal-mcp)（总星 **`★ 160`**、`40 forks`、`MIT`、C# `.NET 10.0` / `.NET Framework 4.8`、`NuGet/TiaMcpServer`：面向 **西门子 SIMATIC TIA Portal V21（博途 V21）** 的工业自动化 MCP Server，通过官方 **Siemens Openness API** 连接运行中的博途工程，默认启动为安全的 **9 工具 `read-only` 只读模式**，并可在受保护的 **`read-write` / `full` 21 工具模式**下执行 PLC 程序块导入导出、变量表读写、**WinCC Unified HMI 画面/变量/报警配置**、VCI 工作区、交叉引用与编译诊断）· [`EvanZhang008/open-walnut`](https://github.com/EvanZhang008/open-walnut)（总星 **`★ 143`**、`13 forks`、`MIT`、TypeScript、`localhost:3456`：把 Notion 与多台开发机上的 **Claude Code、Codex、Gemini、OpenCode、Goose** 合二为一的自托管组织型工作台，采用 **1 个 CEO Agent + 每个项目专属 Lead Agent** 架构，**远程 SSH 断开后会话无需 `tmux` 依然持续运行**，每个会话独立展示代码 Diff，并内置任务、Markdown 笔记、日历与长期记忆）· [`ykuwai/ppt-mcp`](https://github.com/ykuwai/ppt-mcp)（总星 **`★ 141`**、`18 forks`、`MIT`、Python `3.10+`：通过 Windows **COM** 与 macOS **Apple Events** 直接实时操控**正在运行中的 Microsoft PowerPoint 窗口**的 **160 工具 MCP Server**，支持幻灯片、形状、表格、图表、动画、SmartArt、自由曲线、**2,500+ Google Material Symbols 主题色 SVG 图标检索插入**及 `ppt_activate_presentation` 文件防误改锁）· [`holon-run/uxc`](https://github.com/holon-run/uxc)（总星 **`★ 120`**、`7 forks`、`MIT`、Rust `1.83+`、`uxc.holon.run`：用一个统一的 Rust CLI 发现并调用横跨 **OpenAPI、MCP、GraphQL、gRPC 与 JSON-RPC 五大协议**的远程工具，提供一致的三步渐进式发现语法：`uxc <host> -h` ➔ `uxc <host> <op> -h` ➔ `uxc <host> <op> key=value`）
> **核心场景**：企业在推进工业自动化（OT/PLC/HMI）工程辅助编程、跨笔记本与远端开发机的多智能体项目制管理、高管汇报 PPT 实时动态排版，以及让智能体免写胶水脚本直接调用企业内外部五种异构协议接口时，常面临四大痛点：**① 工业自动化工程师在西门子 TIA Portal 中手工核对成百上千个 PLC 变量表、WinCC Unified 报警与硬件目录耗时极长，且直接让无护栏脚本写主工程风险极高；② 远程 SSH 跑 Claude Code 一旦合上笔记本断网就会中断会话，且缺少跨项目的任务/笔记/Diff 统一组织层；③ 基于 `python-pptx` 的离线生成脚本看不见实时画面且不支持动画、SmartArt 与主题色图标；④ 企业内部混存 OpenAPI、gRPC、GraphQL、JSON-RPC 与 MCP 五类服务，为每个服务手写 MCP Wrapper 维护成本高昂**。本文给出四层集成架构、横向选型矩阵与 40 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要让 AI 智能体通过西门子官方 Openness API 直接检视并受控编写正在运行的 SIMATIC TIA Portal V21（博途 V21）PLC 程序块、变量表、WinCC Unified HMI 报警及执行编译诊断** ➔ 选 **[`Czarnak/tia-portal-mcp`](https://github.com/Czarnak/tia-portal-mcp)（`★ 160`，`40 forks`，`MIT`）**。
   - **通俗原理**：已发布 NuGet 包 `TiaMcpServer`；默认以绝对安全的 `read-only`（9 个工具）启动用于读取 PLC 逻辑、硬件目录与交叉引用；需要自动生成变量或写入 WinCC Unified HMI 时再显式切换至带护栏的 21 工具 `read-write` 模式，并绑定在独立的工程副本（Project Copy）上操作。
2. **需要用一个免装 Node.js 的单行安装自托管 Web 应用（`localhost:3456`）同时替代零散的 Notion 看板与易断连的 SSH 终端，通过“1 个 CEO Agent + 各项目 Lead Agent”统一调度本机与远端开发机上的 Claude Code / Codex / Gemini / OpenCode / Goose** ➔ 选 **[`EvanZhang008/open-walnut`](https://github.com/EvanZhang008/open-walnut)（`★ 143`，`13 forks`，`MIT`）**。
   - **通俗原理**：你只需向总管 CEO Agent 交代目标，CEO 会把活分派给对应项目的 Lead Agent 拉起底层编码会话；哪怕 SSH 断连也不需要 `tmux` 就能后台续跑，且每个会话自带独立 Git Diff、任务单、Markdown 笔记、日历与长期记忆。
3. **需要告别只能离线改 XML 的 `python-pptx`，通过 Windows COM 或 macOS Apple Events 调用 160 个 MCP 工具在正在打开的 PowerPoint 窗口里实时画形状、加动画、插 SmartArt 与 2,500+ 主题色矢量图标** ➔ 选 **[`ykuwai/ppt-mcp`](https://github.com/ykuwai/ppt-mcp)（`★ 141`，`18 forks`，`MIT`）**。
   - **通俗原理**：直接操控桌面运行中的真机 PowerPoint 实例，修改动作瞬间呈现在屏幕上；内置 `ppt_activate_presentation` 将所有 160 个工具死死锁定在指定 `.pptx` 文件上，杜绝误改旁边打开的其他汇报材料。
4. **需要用一个统一的纯 Rust 命令行工具（`uxc`）免写适配器直接发现并调用企业内所有的 OpenAPI、MCP、GraphQL、gRPC 与 JSON-RPC 接口** ➔ 选 **[`holon-run/uxc`](https://github.com/holon-run/uxc)（`★ 120`，`7 forks`，`MIT`）**。
   - **通俗原理**：不管后端是 Swagger/OpenAPI、gRPC 还是 MCP，Agent 只需要跑 `uxc <host> -h` 列出操作、再跑 `uxc <host> <op> -h` 看参数 Schema、最后用 `key=value` 或 `filter:='{...}'` 发起调用，鉴权与输出格式化全部由 `uxc` 统一抹平。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源西门子 TIA Portal MCP、Open Walnut 组织工作台、160 工具真机 PPT MCP 与五协议 `uxc` 四件套（Path C）vs 云厂商托管方案（Azure IoT Operations + M365 Copilot for PowerPoint + Azure API Management，Path B）vs 商业工业插件 + 手写多协议 Wrapper + 人工改 PPT（Path A）怎么选？

- **四层开源跨机组织调度、五协议统一工具网关、工业 OT/PLC 编程与高管真机 PPT 交付架构（Path C）**：
  1. **CEO + 项目 Lead 跨本机/远端 SSH 会话组织层 ➔ `EvanZhang008/open-walnut`**：在单一自托管 Web 台（`localhost:3456`）内统筹任务、笔记、日历、记忆与不断连的 Claude Code/Codex/Gemini 会话。
  2. **OpenAPI / MCP / GraphQL / gRPC / JSON-RPC 五协议统一调用层 ➔ `holon-run/uxc`**：将企业存量异构微服务统一映射为三步渐进式 CLI 入口供智能体按需发现。
  3. **西门子 SIMATIC TIA Portal V21 工业 PLC 与 WinCC Unified HMI 工程层 ➔ `Czarnak/tia-portal-mcp`**：通过 Siemens Openness API 在工程副本上执行只读巡检（9 工具）或受控读写编译（21 工具）。
  4. **160 工具 Windows/macOS 真机 PowerPoint 实时演播交付层 ➔ `ykuwai/ppt-mcp`**：锁定目标演示文稿，实时绘制图表、SmartArt、动画与 Google Material 主题色图标。
- **何时选云厂商托管方案（Path B）？**
  - 若企业仅需将车间遥测数据上云（Azure IoT Operations）并在云端用标准模板生成文字幻灯片（M365 Copilot），首选 **Azure IoT Operations + M365 Copilot + APIM**（40 人团队月均 TCO 约 `$2,400.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当团队需要**直接通过 Siemens Openness API 自动化 TIA Portal V21 PLC/HMI 工程、用一个 Rust CLI 贯通 5 大接口协议、保障远程 SSH 编码会话断网不掉线，并在真机 PowerPoint 中实时调用 160 个精细排版工具**时，Path C 可将 40 人团队月度总成本从手工录入与定制外包（Path A）的 `$9,400.00/月` 降至 **`$290.00/月`**（净省 **`$9,110.00/月`**，降幅 **`96.91%`**）。

### Q2：如何将这四个项目嵌入工业数字化与企业研发交付流水线？

1. **第一步：部署 `Open Walnut` 作为跨项目与跨机器的智能体指挥部**：
   - 工程师一行命令启动 `walnut web`（`:3456`），由 CEO Agent 拆解任务并交由各项目 Lead Agent 在本机或远程开发机（SSH 断线自动保活）上运行 Claude Code / Codex。
2. **第二步：装配 `uxc` 统一打通企业内网 OpenAPI / gRPC / GraphQL / MCP 服务**：
   - 将 `holon-run/uxc`（Rust `1.83+`）及 `uxc.holon.run/skills/` 注入各项目 Lead Agent，使智能体无需手写一次性 Python/Node 包装脚本即可按三步法调用内网 MES/ERP 的 OpenAPI 与 gRPC 接口。
3. **第三步：OT 侧挂载 `tia-portal-mcp` 调校 PLC/HMI，管理侧挂载 `ppt-mcp` 实时产出技术汇报**：
   - 工业自动化团队在隔离工程副本上启用 `Czarnak/tia-portal-mcp` 自动检查 TIA Portal V21 交叉引用、生成 PLC 块与 WinCC Unified 报警表并执行编译检查；项目结项时通过 `ykuwai/ppt-mcp` 的 160 个工具在真机 PowerPoint 窗口内自动绘制架构图、插入主题色 SVG 图标并锁定文件输出终稿。

### Q3：企业生产落地这四个项目有哪些红线与避坑指南？

- **架构师避坑红线**：
  1. **【工业安全铁律】`tia-portal-mcp` 必须绑定在独立的博途工程副本（Project Copy）上，且默认保持 `read-only`（9 工具）模式**：`Czarnak/tia-portal-mcp` 官方文档第一条醒目警告：**“Use a separate project copy for all agentic work in TIA Portal. Bind the agent to the copy and keep the original project for engineering work.”** 严禁让 AI 智能体直接写入连接真实产线 PLC 的主工程文件，所有生成的程序块与 WinCC HMI 变量必须先在副本中通过编译检查（Compile/Check Diagnostics）并经自动化工程师复核后方可合入主工程。
  2. **`ppt-mcp` 操作前必须先调用 `ppt_activate_presentation` 锁定目标文件**：由于 `ykuwai/ppt-mcp` 通过 COM / Apple Events 直接操纵桌面上正在运行的 PowerPoint 进程，若用户同时打开了多份 PPT，必须先用 `ppt_activate_presentation` 加锁，防止智能体把内容写进错误的演示文稿。
  3. **`uxc` 调用生产写接口前必须先跑 `-h` 核对操作 Schema**：利用 `holon-run/uxc` 的渐进式披露特性（`uxc <host> <operation_id> -h`），强制智能体在发起 POST/PUT/gRPC 变更调用前先读取字段类型与必填约束。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 28 (R1048) TIA-Portal-MCP + Open-Walnut + PPT-MCP + UXC Architecture](../../../assets/github-ai-radar-2026-12-06-r28-r1048-tiaportalmcp-openwalnut-pptmcp-uxc.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业西门子博途 V21 MCP、CEO+Lead 组织工作台、160 工具真机 PPT MCP 与五协议 UXC CLI 选型"] --> B{"当前工业 OT、跨机研发或办公自动化的核心痛点是什么？"}
    B -- "仅需云端查看车间传感器遥测与基础模板 PPT" --> C["选用云厂商托管方案<br/>(Azure IoT Operations + M365 Copilot)"]
    B -- "需通过 Siemens Openness API 让 Agent 检视/编写 TIA Portal V21 PLC 块、变量表与 WinCC HMI" --> D["选用 Czarnak/tia-portal-mcp<br/>(MIT · ★160 · 40 Forks · 默认 9 工具只读 / 21 工具受控读写 + 编译诊断)"]
    B -- "需用 CEO+项目 Lead 架构统一管理本机与远端 SSH 上的 Claude/Codex/Gemini (断 SSH 不掉线)" --> E["选用 EvanZhang008/open-walnut<br/>(MIT · ★143 · localhost:3456 · 免 tmux 断连续跑 + 会话独立 Diff + 笔记/记忆)"]
    B -- "python-pptx 无法实时预览且缺动画/SmartArt，需 160 工具通过 COM/Apple Events 操控真机 PPT" --> F["选用 ykuwai/ppt-mcp<br/>(MIT · ★141 · 160 工具实时操控 + ppt_activate_presentation 文件锁 + 2,500+ 图标)"]
    B -- "内网混杂 OpenAPI/MCP/GraphQL/gRPC/JSON-RPC 五种协议，需单一 Rust CLI 三步法统一发现调用" --> G["选用 holon-run/uxc<br/>(MIT · ★120 · Rust 1.83+ · 五协议渐进式 Schema 发现与统一调用 CLI)"]
```

### 3.2 企业端到端 CEO+Lead 跨机指挥、五协议网关、西门子 PLC/HMI 与真机 PPT 交付架构图

```mermaid
flowchart LR
    subgraph OrgHub["1. CEO + 项目 Lead 跨机组织层"]
        OW["EvanZhang008/open-walnut (MIT · ★143 · :3456)<br/>CEO + 项目 Lead · 统管 Claude/Codex/Gemini/OpenCode/Goose · 断 SSH 续跑"]
    end

    subgraph ProtocolCLI["2. 五协议统一发现与调用层"]
        OW --> UXC["holon-run/uxc (MIT · ★120 · Rust 1.83+)<br/>统一发现与调用 OpenAPI / MCP / GraphQL / gRPC / JSON-RPC"]
    end

    subgraph IndustrialOffice["3. 西门子 TIA Portal V21 与真机 PowerPoint 执行层"]
        UXC --> TIA["Czarnak/tia-portal-mcp (MIT · ★160 · C#)<br/>Siemens Openness API · 9 只读 / 21 读写工具 · PLC 块 / WinCC HMI / 编译检查"]
        UXC --> PPT["ykuwai/ppt-mcp (MIT · ★141 · Python)<br/>COM / Apple Events 实时控制 · 160 工具 + 文件锁 + 2,500+ 主题色 SVG 图标"]
    end
```

### 3.3 CEO 任务分派、`uxc` 跨协议取数、`tia-portal-mcp` 工程副本编译与 `ppt-mcp` 实时制片时序图

```mermaid
sequenceDiagram
    participant Eng as 自动化与系统架构师
    participant Walnut as EvanZhang008/open-walnut (CEO + Lead Agents)
    participant UXC as holon-run/uxc (五协议统一 Rust CLI)
    participant TIA as Czarnak/tia-portal-mcp (TIA Portal V21 副本)
    participant PPT as ykuwai/ppt-mcp (160 工具真机 PowerPoint)

    Eng->>Walnut: 1. 在 Open Walnut (:3456) 向 CEO Agent 下达产线 PLC 升级与技术评审材料任务
    Walnut->>UXC: 2. 项目 Lead Agent 通过 uxc <host> <op> 统一拉取 MES 系统的 OpenAPI 与 gRPC 设备参数
    UXC->>TIA: 3. 在 TIA Portal V21 独立工程副本上调用 tia-portal-mcp 更新 PLC 块与 WinCC HMI 变量并执行编译检查
    TIA->>PPT: 4. 调用 ppt_activate_presentation 锁定汇报文件，用 160 工具与主题色图标在真机 PPT 中实时生成评审报告
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `Czarnak/tia-portal-mcp` (`★ 160`) | `EvanZhang008/open-walnut` (`★ 143`) | `ykuwai/ppt-mcp` (`★ 141`) | `holon-run/uxc` (`★ 120`) | 云厂商托管方案（Azure IoT + M365 Copilot + APIM） | 手写 Openness 脚本 + 商业插件 + 手工改 PPT（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 基于 Siemens Openness API 的 TIA Portal V21 工业自动化 MCP | 采用 CEO + 项目 Lead 架构、断 SSH 不掉线的自托管多 Agent 工作台 | 通过 COM / Apple Events 实时操控运行中 PowerPoint 的 160 工具 MCP | 统一发现并调用 OpenAPI/MCP/GraphQL/gRPC/JSON-RPC 的 Rust CLI | 云端工业物联网网关、云办公助手与 API 网关 | 手工录入 PLC 变量表 + 零散协议脚本 + 手工排版 PPT |
| **核心量化亮点** | **`40 forks`；NuGet `TiaMcpServer`；默认 9 只读 / 21 受控读写工具；支持 WinCC Unified** | **`MIT`；免装 Node 单行部署；支持 5 大 CLI；SSH 断连免 `tmux` 续跑** | **`160` 个实时工具；`ppt_activate_presentation` 文件锁；`2,500+` 矢量图标** | **`MIT`；Rust `1.83+`；一套 CLI 语法打通 5 大远程协议与嵌套 JSON 参数** | 免本地网关维护，企业云端统一 IAM | 博途手写变量极易出错、SSH 断网丢进度、`python-pptx` 缺动画/SmartArt |
| **适用场景** | 西门子 S7 PLC 程序块分析、变量表批量生成、WinCC Unified HMI 与编译诊断 | 工程师跨笔记本与多台远端开发机统一管理项目任务、笔记与编码会话 | 在 Windows/macOS 桌面上让 Agent 实时制作带动画、图表与图标的精致 PPT | 让本地 Agent 与自动化脚本免写 Wrapper 直接调用五种异构协议 API | 标准云端数据看板与常规文本办公 | 传统纯人工 PLC 组态与手工画胶片 |
| **开源协议** | `MIT` | `MIT` | `MIT` | `MIT` | 商业云服务 | 闭源商业软件 |
| **月度 TCO（40 人团队）** | **四件套合建仅 `$290.00/月`**（`$58.00` 隔离博途工程机与 Walnut 节点 + `2.32h` 维护） | 同左（`MIT` 开源自托管零席位费） | 同左（`MIT` 开源，直接驱动本地已装 Office） | 同左（`MIT` 单 Rust 二进制免接口适配器开发费） | **`$2,400.00/月`**（`$1,620.00` 云席位与网关 + `7.8h` 运维） | **`$9,400.00/月`**（`$5,250.00` 商业插件与席位 + `41.5h` 手工配 HMI 变量与写胶水代码） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：`Czarnak/tia-portal-mcp`（`★ 160`、`40 forks`、`MIT`）、`EvanZhang008/open-walnut`（`★ 143`、`13 forks`、`MIT`）、`ykuwai/ppt-mcp`（`★ 141`、`18 forks`、`MIT`）与 `holon-run/uxc`（`★ 120`、`7 forks`、`MIT`）元数据与 README 特性均通过 GitHub REST API 实测核验；由于四者来自 GitHub Search API 生态池，其 `stars_today` 严格标注为 **`not_measured`**。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **40 人企业工业自动化（OT/PLC）、跨机全栈研发与技术方案交付团队**（全载工程时薪 `$100.00/h`）月度 TCO 由闭合方程计算并由 `tests/radar-integration.cjs` 自动核验：

| 方案路径 | 月度商业工业插件、办公自动化订阅与工作区 SaaS 费 | 月度手工录入 PLC/HMI 变量、维护五协议胶水脚本、重跑断线 SSH 与改 PPT 工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：商业工业/PPT 插件 + 手工配 PLC/HMI + 手写五协议胶水脚本** | `$5,250.00` | `41.5h` | `$4,150.00` | **`$9,400.00`** | `$112,800.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管方案 (`Azure IoT Operations + M365 Copilot + APIM`)** | `$1,620.00` | `7.8h` | `$780.00` | **`$2,400.00`** | `$28,800.00` | `-$7,000.00/月` (`-74.47%`) |
| **Path C：开源四件套 (`tia-portal-mcp` + `open-walnut` + `ppt-mcp` + `uxc`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,110.00/月` (`-96.91%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【`tia-portal-mcp` 强制独立工程副本（Project Copy）与默认 `read-only` 门禁】** 连接西门子 SIMATIC TIA Portal V21 时，是否严格遵守在独立工程副本上运行 Agent、日常巡检保持默认 9 工具 `read-only` 模式，且所有写入修改必须通过博途内置编译诊断与工程师复核？
- [ ] **【`Open Walnut` 远端 SSH 密钥与 Web 控制台访问控制】** 自托管部署 `EvanZhang008/open-walnut`（`:3456`）连接远端开发机时，是否将 Web 端口限制在本机或内网 VPN 访问？
- [ ] **【`ppt-mcp` `ppt_activate_presentation` 强制文件锁】** 让智能体调用 `ykuwai/ppt-mcp` 的 160 个工具操控真机 PowerPoint 时，是否将 `ppt_activate_presentation` 设为会话第一步必调工具？
- [ ] **【`uxc` 跨五协议调用鉴权凭据隔离】** 使用 `holon-run/uxc` 统一调用 OpenAPI、MCP、GraphQL、gRPC 与 JSON-RPC 接口时，是否按最小权限原则配置各宿主环境的认证 Token？
- [ ] **【100% `MIT` 宽松开源协议】** 本轮四个项目全部采用 **`MIT`** 许可证，企业可放心集成至内部工业工程台与办公交付流水线。

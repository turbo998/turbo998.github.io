# Vercel 编译为原生二进制的 TypeScript 终端 UI 库（`vercel-labs/tui`）、支持 Postgres 崩溃续跑与 30+ 渠道的 Go 静态编码马具（`patriceckhart/zot`）、`<4MB` 终端/ACP 编辑器/CI 三栖 Rust 编码智能体（`localixai/localix-cli`）及编译输出 SVG/DXF/PDF 施工图的户型代码 DSL 与 MCP（`ChanMeng666/archlang`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 2026-12-06 Night Round 24 / 累计第 1,044 轮 `R1044`）
> **覆盖项目**：[`vercel-labs/tui`](https://github.com/vercel-labs/tui)（总星 **`★ 477`**、`22 forks`、`Apache-2.0`、TypeScript、`npm/tui`：Vercel Labs 开源的高性能 TypeScript 终端应用库，要求 `Node.js 24+`，通过 `runApp` 与声明式 `view` 函数自动处理按键、粘贴、鼠标、Unicode 字符宽度与屏幕差分重绘，并可通过 **`scriptc` 直接编译为单个原生可执行文件**）· [`patriceckhart/zot`](https://github.com/patriceckhart/zot)（总星 **`★ 374`**、`55 forks`、`MIT`、Go `1.25.5+`：单静态二进制的轻量级 Go 编码智能体马具，原生内置 **30+ 模型供应商**［含 Anthropic、Codex、Kimi、DeepSeek、Copilot、Azure OpenAI、Vercel AI Gateway 等］、内置 Telegram Bot、支持 `AGENTS.md`/`SKILL.md`/`.zot` 可移植包，以及基于本地日志/SQLite/PostgreSQL 的 **`zot continuous` 崩溃可恢复持久化运行［中断工具绝不静默重复执行］**）· [`localixai/localix-cli`](https://github.com/localixai/localix-cli)（总星 **`★ 371`**、`17 forks`、`MIT`、Rust：体积 **`< 4 MB`** 的单文件 Rust 编码智能体 `llx`，同时打通**交互式终端、ACP 协议编辑器接入与受界 CI 任务执行**）· [`ChanMeng666/archlang`](https://github.com/ChanMeng666/archlang)（总星 **`★ 311`**、`29 forks`、`MIT`、TypeScript、`@chanmeng666/archlang`：“Floor plans as code”户型平面图代码 DSL，让 AI 编写可 Git Diff 的 `.arch` 源码并通过编译器自动执行严格几何校验［`validate --strict --json`］、单房间锁定修改［`impact --lock`］及导出带精确尺寸标注的 **SVG / DXF / PDF / PNG**，同时提供 **Agent Skill 与 HTTP/本地 MCP Server**）
> **核心场景**：企业在开发内部终端 AI 运维面板、在生产服务器运行防断连崩溃恢复的长周期编码任务、将极轻量编码 Agent 塞进 CI 流水线，以及在建筑装潢/不动产数字化场景中让大模型生成零几何错误的 CAD 平面图时，常遭遇四大痛点：**① 传统 Node.js 终端 TUI 分发时需携带庞大运行时且 Unicode/鼠标差分重绘性能差；② 编码 Agent 跑长任务中途断网或进程崩溃后，重跑时可能把半途中断的危险写操作重复执行一遍；③ 动辄上百 MB 的编码 CLI 放进 CI 容器拉取慢且缺乏标准 ACP 编辑器协议；④ 让大模型直接画户型图或写 SVG 经常出现墙体错位、面积算错且无法导入 AutoCAD（`.dxf`）**。本文给出四层集成架构、横向选型矩阵与 40 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要用熟悉的 TypeScript（`Node.js 24+`）快速编写流式 Markdown 对话、延迟山脊图与交互式终端应用，并通过 `scriptc` 一键编译为免 Node 环境分发的单个原生二进制** ➔ 选 **[`vercel-labs/tui`](https://github.com/vercel-labs/tui)（`★ 477`，`22 forks`，`Apache-2.0`）**。
   - **通俗原理**：只需写一个根据状态绘制屏幕的 `view(state)` 函数交给 `runApp`，底层自动搞定键盘、鼠标、粘贴、CJK/Emoji 宽字符对齐和最小化屏幕差分刷新，最后用 `scriptc` + `clang` 编译成原生机器码。
2. **需要一个内置 30+ 模型供应商、自带 Telegram 机器人、支持 `AGENTS.md`/`SKILL.md`/`.zot` 打包，且能通过 PostgreSQL / SQLite 实现崩溃可恢复连续运行（`zot continuous`，中断工具显式上报绝不盲目重试）的 Go 单二进制马具** ➔ 选 **[`patriceckhart/zot`](https://github.com/patriceckhart/zot)（`★ 374`，`55 forks`，`MIT`）**。
   - **通俗原理**：通过 `zot continuous serve --backend postgres` 与 `zot continuous attach`，把审批、方向微调（Steering）、预算和任务全部持久化落库；哪怕机器断电重启，也能精准识别哪个工具调用被中断，绝不会把已经扣款或改了一半的命令偷偷重跑一遍。
3. **需要一个体积不足 `4 MB`、能同时在终端交互（含键盘操控内联滑块/开关）、通过 ACP 协议连入代码编辑器、并在 CI 流水线中执行有界（Bounded）自动化任务的 Rust 二进制** ➔ 选 **[`localixai/localix-cli`](https://github.com/localixai/localix-cli)（`★ 371`，`17 forks`，`MIT`）**。
   - **通俗原理**：不到 `4 MB` 的 `llx` 二进制在 CI 容器里毫秒级拉起，既支持直接复用 ChatGPT 登录态，也支持 OpenRouter、自有 API Key 或本地模型。
4. **需要让大模型通过编写声明式代码（`.arch`）产出带精确尺寸标注、面积核算（如 `31.97 m²`）、严格几何 Lint 校验且能直接导出为 AutoCAD `.dxf` / `.svg` / `.pdf` 的建筑平面户型图** ➔ 选 **[`ChanMeng666/archlang`](https://github.com/ChanMeng666/archlang)（`★ 311`，`29 forks`，`MIT`）**。
   - **通俗原理**：大模型不擅长直接手算像素坐标，但极擅长写代码。`ArchLang` 提供了一套专门描述房间、面积与邻接关系的 DSL 编译器及 MCP Server（`https://mcp.archlang.uk/mcp`）：AI 写 `.arch` 代码 ➔ 编译器跑 `validate --strict --json` 抓出墙体冲突或门窗错误并反馈给 AI 修正 ➔ 改单个房间时用 `impact --lock` 锁住其他房间不移位 ➔ 一键编译出工程级 DXF/PDF/SVG 图纸。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源原生 TS 终端 UI、`zot` 持久化 Go 马具、`<4MB` `localix-cli` 与 `ArchLang` 户型代码编译器四件套（Path C）vs 云厂商托管方案（Autodesk Cloud APIs + GitHub Actions Hosted Runners + Azure OpenAI，Path B）vs 商业 CAD 制图软件 + 重量级无界 CI Agent（Path A）怎么选？

- **四层开源原生 TUI 交互、防重放持久化马具、`<4MB` ACP/CI 执行与 CAD 代码编译架构（Path C）**：
  1. **原生编译 TypeScript 终端交互前端层 ➔ `vercel-labs/tui`**：构建流式对话、延迟监控与交互式终端应用，并通过 `scriptc` 编译为单文件原生可执行程序。
  2. **30+ 渠道与 Postgres 崩溃恢复连续运行编排层 ➔ `patriceckhart/zot`**：通过 `zot continuous serve/attach` 管理长周期任务、预算、审批与 Telegram 远程通知，杜绝中断工具静默重放。
  3. **`< 4 MB` 终端 / ACP 编辑器 / 有界 CI 执行层 ➔ `localixai/localix-cli`**：在编辑器 ACP 通道与 CI 容器内极速执行有界代码检查与修复。
  4. **建筑平面图代码化（Floor Plans as Code）与几何校验 MCP 层 ➔ `ChanMeng666/archlang`**：通过 `@chanmeng666/archlang` 编译器与 MCP Server 将自然语言需求转化为零几何冲突的 SVG/DXF/PDF 图纸。
- **何时选云厂商托管方案（Path B）？**
  - 若企业完全依赖 Autodesk 云端三维 BIM 渲染流水线且无本地 CLI/TUI 定制需求，首选 **Autodesk Cloud APIs + GitHub Hosted Runners + Azure OpenAI**（40 人团队月均 TCO 约 `$2,400.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当团队需要**将 TS 终端工具编译为原生二进制分发、用 PostgreSQL 保障长周期 Agent 崩溃恢复且不重复执行副作用工具、在 CI 中部署 `<4MB` Rust Agent，以及用 `ArchLang` 免费自动生成可导入 CAD 的 `.dxf` 平面图**时，Path C 可将 40 人团队月度总成本从商业 CAD 与返工（Path A）的 `$9,400.00/月` 降至 **`$290.00/月`**（净省 **`$9,110.00/月`**，降幅 **`96.91%`**）。

### Q2：如何将这四个项目嵌入企业研发、CI/CD 与空间设计数字化流水线？

1. **第一步：用 `vercel-labs/tui` 构建内部 AI 终端控制台并编译分发**：
   - 前端/全栈工程师直接用 TypeScript 编写带流式 Markdown 和实时指标图的内部 CLI 面板，通过 `scriptc` 编译为单文件原生二进制下发给全员。
2. **第二步：长任务走 `zot continuous`（Postgres 后端），短平快编辑器/CI 走 `localix-cli`（`<4MB`）**：
   - 跨小时级的重构与巡检任务交给 `zot continuous serve --backend postgres` 并绑定内部 Telegram 告警；日常 IDE 侧边栏（ACP）与 GitHub/GitLab CI 容器内嵌入 `<4MB` 的 `localix-cli`。
3. **第三步：挂载 `ArchLang` Skill 与 MCP 实现“一句话生成合规 CAD 户型图”**：
   - 在编码 Agent 中执行 `npx -y skills add ChanMeng666/archlang --yes` 或挂载 `https://mcp.archlang.uk/mcp`，强制遵循 `spec ➔ write .arch ➔ validate --strict --json ➔ impact --lock ➔ finish & compile DXF/PDF` 五步确定性工作流。

### Q3：企业生产落地这四个项目有哪些红线与避坑指南？

- **架构师避坑红线**：
  1. **`vercel-labs/tui` 当前处于 Pre-1.0 实验阶段，生产项目需锁定 npm 版本号**：官方 README 明确提示 `tui is experimental, and its API will change before 1.0`，企业内部工具引入时必须在 `package.json` 中锁定精确版本并要求 `Node.js 24+`。
  2. **`zot` 多客户端共享 `continuous serve` 与扩展机制需开启认证与白名单**：`patriceckhart/zot` 默认不安装任何第三方扩展（需显式 `zot ext install`），生产环境启用 `--backend postgres` 与 `continuous serve` 时必须限制在内网受控网段并对中断工具（Interrupted Tools）执行人工复核后再恢复。
  3. **`ArchLang` 局部修改房间必须加 `impact --lock` 防止全局拓扑漂移**：修改已有 `.arch` 平面图中的单个房间尺寸时，务必使用 `impact --lock` 锁定其余房间坐标，并在导出 `.dxf` 交付施工前通过 `validate --strict --json` 清零所有几何 Lint 告警。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 24 (R1044) vercel-labs/tui + zot + localix-cli + ArchLang Architecture](../../../assets/github-ai-radar-2026-12-06-r24-r1044-verceltui-zot-localixcli-archlang.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业原生 TS 终端 UI、崩溃可恢复 Go 马具、<4MB Rust ACP/CI 智能体与户型代码 DSL 选型"] --> B{"当前研发工具链、CI 自动化或 CAD 图纸生成的核心痛点是什么？"}
    B -- "重度三维云端 BIM 渲染与全托管云流水线" --> C["选用云厂商托管方案<br/>(Autodesk Cloud APIs + GitHub Hosted Runners)"]
    B -- "想用 TypeScript 写极速终端 UI 并通过 scriptc 编译为单个原生可执行文件" --> D["选用 vercel-labs/tui<br/>(Apache-2.0 · ★477 · Node 24+ · runApp/view 差分重绘 + scriptc 原生编译)"]
    B -- "需单文件 Go 马具直连 30+ 模型、内置 Telegram Bot 且支持 Postgres 崩溃恢复 (中断工具绝不静默重跑)" --> E["选用 patriceckhart/zot<br/>(MIT · ★374 · 55 Forks · Go 1.25.5+ · zot continuous + AGENTS.md/SKILL.md/.zot)"]
    B -- "需 <4MB 单文件 Rust 二进制同时打通终端内联控件、编辑器 ACP 协议与有界 CI 任务" --> F["选用 localixai/localix-cli<br/>(MIT · ★371 · <4MB Rust 二进制 · 终端/ACP/CI 三栖 + 多模型路由)"]
    B -- "大模型直接画图尺寸错乱，需编写 .arch 代码经严格几何校验编译输出 SVG/DXF/PDF 户型图" --> G["选用 ChanMeng666/archlang<br/>(MIT · ★311 · Floor Plans as Code DSL · validate --strict + impact --lock + MCP)"]
```

### 3.2 企业端到端原生 TUI、持久化/CI 双擎马具与 CAD 代码编译参考架构图

```mermaid
flowchart LR
    subgraph NativeTUI["1. 原生编译 TypeScript 终端交互层"]
        VT["vercel-labs/tui (Apache-2.0 · ★477)<br/>Node 24+ · runApp(view) 屏幕差分 · scriptc 编译单文件原生二进制"]
    end

    subgraph AgentHarnesses["2. 崩溃可恢复长任务与 <4MB ACP/CI 双马具层"]
        VT --> ZOT["patriceckhart/zot (MIT · ★374 · Go 1.25.5+)<br/>30+ 渠道 · Telegram Bot · zot continuous (SQLite/Postgres 防静默重放)"]
        VT --> LLX["localixai/localix-cli (MIT · ★371 · <4MB Rust)<br/>终端内联滑块规划器 · 编辑器 ACP 协议 · 有界 CI 执行"]
    end

    subgraph FloorPlanDSL["3. 建筑平面图代码化与几何校验 MCP 层"]
        ZOT --> AL["ChanMeng666/archlang (MIT · ★311)<br/>.arch 源码 · validate --strict --json · impact --lock · 导出 SVG/DXF/PDF"]
        LLX --> AL
    end
```

### 3.3 需求下达、`zot continuous` 持久化执行、`localix-cli` CI 校验与 `ArchLang` DXF 编译时序图

```mermaid
sequenceDiagram
    participant User as 架构师 / 设计师 / CI 流水线
    participant TUI as vercel-labs/tui (scriptc 原生 TUI)
    participant Zot as patriceckhart/zot (Postgres Continuous Serve)
    participant Localix as localixai/localix-cli (<4MB Rust ACP/CI)
    participant Arch as ChanMeng666/archlang (.arch 编译器 + MCP)

    User->>TUI: 1. 在原生编译的 TUI 界面提交空间规划与代码重构任务
    TUI->>Zot: 2. 启动 zot continuous run (--backend postgres) 持久化记录审批、预算与工具状态
    Zot->>Arch: 3. 调用 ArchLang MCP 编写 plan.arch，执行 validate --strict --json 与 impact --lock 修正几何冲突
    Arch->>Localix: 4. 在 CI 中拉起 <4MB 的 localix-cli 完成最终代码与 .arch 严格校验，导出 AutoCAD .dxf 与 PDF 图纸
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `vercel-labs/tui` (`★ 477`) | `patriceckhart/zot` (`★ 374`) | `localixai/localix-cli` (`★ 371`) | `ChanMeng666/archlang` (`★ 311`) | 云厂商托管方案（Autodesk Cloud + Hosted CI） | 商业 CAD 席位 + 无保护长任务重跑（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 可通过 `scriptc` 编译为原生可执行文件的 TypeScript 终端 UI 库 | 支持 30+ 渠道与 Postgres 崩溃恢复的 Go 单二进制编码马具 | `< 4 MB` 覆盖终端、编辑器 ACP 与有界 CI 的 Rust 编码智能体 | 将 `.arch` 代码经严格几何校验编译为 SVG/DXF/PDF 的户型 DSL 与 MCP | 云端 CAD 转换 API 与托管 CI 运行器 | 昂贵商业 CAD 席位 + 臃肿 CLI + 崩溃后盲目重跑 |
| **核心量化亮点** | **`Apache-2.0`；`Node.js 24+`；内置按键/鼠标/宽字符差分与原生编译** | **`55 forks`；Go `1.25.5+`；30+ 渠道；中断工具绝不静默重复执行** | **`< 4 MB` 单 Rust 二进制；终端键盘内联滑块 + ACP + CI 三栖** | **`MIT`；支持 SVG/DXF/PDF/PNG 导出、`validate --strict` 与 `impact --lock`** | 免本地编译器配置，云端弹性扩展 | CAD 许可昂贵、AI 手绘户型尺寸错乱、崩溃重跑产生重复副作用 |
| **适用场景** | 用 TypeScript 快速开发高性能终端 AI 工具并编译为单文件分发 | 需要跨机器附着（`attach`）、Telegram 管控与数据库级防重放的长任务 | 编辑器 ACP 插件后端、容器化 CI 有界自动修复与轻量终端交互 | 室内设计、办公空间规划与地产数字化团队让 AI 自动生成合规 CAD 平面图 | 大型云端三维工程管线 | 传统人工 CAD 绘图与单机无状态脚本 |
| **开源协议** | `Apache-2.0` | `MIT` | `MIT` | `MIT` | 商业云服务 | 闭源商业软件 |
| **月度 TCO（40 人团队）** | **四件套合建仅 `$290.00/月`**（`$58.00` Postgres 状态库与 CI 缓存 + `2.32h` 维护） | 同左（`MIT` 静态二进制零席位费） | 同左（`MIT` `<4MB` 二进制极速缓存） | 同左（`MIT` 开源编译器与免费 Playground/Skill） | **`$2,400.00/月`**（`$1,620.00` 云 API 与算力 + `7.8h` 运维） | **`$9,400.00/月`**（`$5,250.00` 商业 CAD/SaaS + `41.5h` 手工改图与故障重跑） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：`vercel-labs/tui`（`★ 477`、`22 forks`、`Apache-2.0`）、`patriceckhart/zot`（`★ 374`、`55 forks`、`MIT`）、`localixai/localix-cli`（`★ 371`、`17 forks`、`MIT`）与 `ChanMeng666/archlang`（`★ 311`、`29 forks`、`MIT`）元数据与 README 特性均通过 GitHub REST API 实测核验；由于四者来自 GitHub Search API 生态池，其 `stars_today` 严格标注为 **`not_measured`**。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **40 人企业研发工具链、CI 自动化与空间 CAD 数字化团队**（全载工程时薪 `$100.00/h`）月度 TCO 由闭合方程计算并由 `tests/radar-integration.cjs` 自动核验：

| 方案路径 | 月度商业 CAD 制图许可、CI 云时长与多端工具订阅费 | 月度手工重画 CAD 标注、排查崩溃重复副作用与打包工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：商业 CAD 席位 + 无状态长任务崩溃重跑 + 臃肿 CLI** | `$5,250.00` | `41.5h` | `$4,150.00` | **`$9,400.00`** | `$112,800.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管方案 (`Autodesk Cloud API + Hosted CI + Azure OpenAI`)** | `$1,620.00` | `7.8h` | `$780.00` | **`$2,400.00`** | `$28,800.00` | `-$7,000.00/月` (`-74.47%`) |
| **Path C：开源四件套 (`vercel-labs/tui` + `zot` + `localix-cli` + `archlang`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,110.00/月` (`-96.91%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【`vercel-labs/tui` 版本锁定与 `scriptc` 构建链核验】** 使用 `vercel-labs/tui` 开发内部终端应用时，是否已固定 `package.json` 版本号并在 CI 构建机上配置 `Node.js 24+` 与 `clang` 编译链？
- [ ] **【`zot continuous` 中断工具审计与扩展白名单】** 启用 `patriceckhart/zot` 的 `--backend postgres` 连续运行模式时，是否已建立中断工具（Interrupted Tools）人工确认SOP，并禁止加载未经审计的外部 `.zot` 文件？
- [ ] **【`localix-cli` CI 任务有界预算与权限最小化】** 在 CI 流水线中运行 `< 4 MB` 的 `localixai/localix-cli` 时，是否已限制其单次运行最大步数与文件修改目录范围？
- [ ] **【`ArchLang` `validate --strict` 门禁与 `impact --lock` 局部锁】** 让智能体生成或修改 `.arch` 建筑户型图时，是否强制要求通过 `validate --strict --json` 零错误门禁并在单房间修改时使用 `impact --lock`？
- [ ] **【全栈宽松开源协议红利】** 四大项目分别采用 `Apache-2.0`（`vercel-labs/tui`）与 `MIT`（`zot`、`localix-cli`、`archlang`），企业可 100% 免授权费闭源集成与定制分发。

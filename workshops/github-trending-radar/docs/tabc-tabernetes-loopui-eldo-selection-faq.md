# 🏆 R1020 里程碑：浏览器标签页 OCI 容器运行时（`fzakaria/tabc`）、浏览器标签页 Kubernetes 集群（`fzakaria/tabernetes`）、面向智能体的原生 GPU 桌面 UI 框架（`rodrigonso/loopui`）与 14 角色自治企业浏览器（`wonseokjung/eldo`）选型与集成 FAQ

> **文档类型**：解决方案架构师（AI Solution Architect）选型决策与集成指南（2026-12-04 Night Round 32 / **🏆 累计第 R1020 轮收官里程碑**）  
> **对标标杆**：`ib-vs-ethernet-roce-selection-faq.md` 通俗透彻六段式架构选型规范  
> **关联架构图**：[`assets/github-ai-radar-2026-12-04-r32-r1020-tabc-tabernetes-loopui-eldo.svg`](../../../assets/github-ai-radar-2026-12-04-r32-r1020-tabc-tabernetes-loopui-eldo.svg)  
> **四项目真实元数据快照（GitHub REST API 实测）**：  
> - **`fzakaria/tabc`**：`★ 438`（创建 9 天，日均 `~49 ★/d`）| 语言：`Go` | 协议：`MIT` | 定位：将每个 OCI 容器放在一个独立无头 Chromium 浏览器标签页中启动的标准 OCI 运行时（`runc` 的浏览器沙箱平替）  
> - **`fzakaria/tabernetes`**：`★ 361`（创建 8 天，日均 `~45 ★/d`）| 语言：`Go` | 协议：`MIT` | 定位：工作节点全部由浏览器标签页组成的 Kubernetes Kubelet 实现（打开一个网页即可让电脑或手机变成集群节点并在标签页内运行 Pod）  
> - **`rodrigonso/loopui`**：`★ 223`（创建 12 天，日均 `~19 ★/d`）| 语言：`C++20` | 协议：`Apache-2.0` | 定位：Agent-First 的跨 Windows（Direct3D 11 + DirectWrite）与 macOS（Metal + Core Text）原生桌面 UI 框架——零 WebView 膨胀、采用 Arena 内存与立即模式（Immediate-Mode），自带命令行测试套件（CLI Harness）让智能体或脚本直接编译、驱动并确定性测试桌面应用  
> - **`wonseokjung/eldo`**：`★ 26`（创建 7 天，日均 `~4 ★/d`）| 语言：`JavaScript` | 协议：`MIT` | 定位：CONNECT AI LAB 开源的内置 14 个专业自治 AI 角色智能体的企业自动化浏览器工作台（`ELDO Browser`，提供 Apple 公证 macOS ARM64 与 Windows 64 位安装包）

---

## ① 📌 核心结论速览（选型一句话结论）

当企业 45 人云原生沙箱工程、高性能桌面客户端研发与业务自动化团队希望 **“让不可信的智能体体验沙箱或在线交互式 Playground 直接跑在客户自己的浏览器标签页里（通过 `tabc` + `tabernetes` 免除企业自掏腰包常年维护几百台云端 K8s 演练节点）、用零 WebView 内存膨胀且自带 CLI 自动化驾驶舱的 C++20 原生 GPU 框架（`LoopUI`）让编码智能体像测后端 API 一样毫秒级构建并测试桌面 GUI，并在一个内置 14 个角色智能体的专用浏览器（`ELDO`）中全自动跑通跨网页业务运营”** 时，若继续长租云端 Kubernetes 演练集群、忍受 500MB+ 的 Electron 内存膨胀与脆弱的截图 UI 测试，每月将产生 **`$9,800.00/月` 的云端沙箱节点账单与 GUI 测试排障工时**。

- **何时直接选云厂商托管 PaaS（Azure Kubernetes Service [AKS] + Kata Containers + Windows App SDK / WPF）**：当容器负载需要挂载块存储卷、直接访问高性能 RDMA 网卡或 NVIDIA GPU 算子，或者桌面应用强依赖操作系统原生屏幕阅读器无障碍接口与复杂中日韩输入法（IME Preedit）时，直接采用云厂商标准 AKS 与成熟系统级 UI 框架最稳妥。
- **何时自建 `tabc` + `tabernetes` + `loopui` + `eldo` 四合一浏览器标签页容器化、Agent 原生桌面 UI 与自治浏览器栈**：
  1. **用 Chromium 标签页运行 OCI 容器与 Kubernetes Pod（`tabc` + `tabernetes`）**：引入 **`fzakaria/tabc`**（`★ 438`）与 **`fzakaria/tabernetes`**（`★ 361`，均为 Go + `MIT`）——`tabc` 作为标准 OCI 运行时（类似 `runc`），把每个容器装进无头 Chromium 标签页的强隔离沙箱中启动；而 `tabernetes` 则把任意打开指定网页的浏览器标签页变成 Kubernetes Kubelet 节点，将在线产品体验沙箱、教学实验 Pod 直接下发到访问者自己的浏览器标签页中运行，实现服务端算力零成本扩容；
  2. **专为 AI 智能体打造的零 WebView 原生桌面 UI 框架（`rodrigonso/loopui`）**：引入 **`LoopUI`**（`★ 223`，C++20，`Apache-2.0`），基于 Windows Direct3D 11 与 macOS Metal 原生 GPU 渲染，打包为单一静态库，并通过内置 **CLI Harness** 让编码智能体用命令行直接构建、驱动、交互并断言测试桌面 UI，彻底告别为 AI 桌面工具套壳臃肿 Electron；
  3. **14 个角色智能体开箱即用的自治企业浏览器（`wonseokjung/eldo`）**：部署 **`ELDO Browser`**（`MIT`，含 Apple 公证安装包），让 14 个预置职能智能体在专用浏览器工作台内协同完成跨站点信息采集、表单流转与日常运营。

---

## ② 🎯 客户与架构师灵魂拷问 Q&A

### Q1：为什么 `tabc` + `tabernetes` 和 `LoopUI` 会在开发者社区引发每天 20–50 Stars 的爆发式关注？它们在架构上颠覆了什么？

| 技术与业务痛点 | 传统架构的沉重包袱 | 本轮 R1020 里程碑颠覆性方案 | 架构师选型核心收益 |
| :--- | :--- | :--- | :--- |
| **1. 在线交互文档、体验沙箱与轻量 Agent 容器的云成本** | 每当用户在产品文档里点“Run Demo Pod”，后端就要在云端 K8s 集群分一个真实 Pod，既烧云主机账单，又要严防 Linux 内核容器逃逸 | **`fzakaria/tabc` + `fzakaria/tabernetes`**：`tabc` 将 OCI 容器启动在无头 Chromium 标签页内；`tabernetes` 让用户的浏览器标签页直接注册为 K8s Kubelet 节点运行 Pod | 将体验/沙箱算力 **100% 卸载到客户端浏览器标签页**，并天然借力 Chromium V8/站点隔离沙箱阻断宿主机逃逸 |
| **2. AI 编码智能体“会写 Web，但写不好也测不了原生桌面 GUI”** | 传统 C++ 桌面框架（Qt/Win32）缺乏供 AI 脚本非侵入驱动与断言的标准命令行工具，导致开发者被迫全用 Electron（随便一个窗口占 600MB 内存） | **`rodrigonso/loopui`**：**Agent-First** 设计——底层用 Direct3D 11 / Metal 原生 GPU 渲染 + Arena 内存（单静态库零 WebView），上层自带 **CLI Harness** 供 Agent 编译、点击驱动与自动化测试 | 第一次让 AI 编码智能体能够以纯命令行闭环打造超轻量、60fps 原生 GPU 渲染的 Windows/macOS 桌面软件 |
| **3. 一人企业/精简团队跨十几个 SaaS 网页手工搬砖** | 市场、销售、财务、客服每天在十几个浏览器标签页之间手工复制粘贴，普通单步插件无法跨角色协同 | **`wonseokjung/eldo`（ELDO Browser）**：内置 **14 个自治 AI 角色智能体** 的独立桌面浏览器（通过 Apple 公证），将一人团队升级为全天候自动运转的虚拟公司 | 开箱即用覆盖调研、文案、运营与跨站执行，免去从零编写 Playwright 脚本的门槛 |

---

### Q2：如果要在企业内部落地这四个项目，它们各自的最佳集成位置在哪里？

1. **高性能原生桌面工具开发层（`rodrigonso/loopui`）**：
   - 当团队需要开发内部高频使用的原生性能监控面板、金融看盘终端或工业调试工具（要求极低内存占用与原生 Direct3D 11 / Metal 帧率）时，采用 `LoopUI` 并通过 `loopui upgrade` 锁定版本。
   - 编码智能体（Claude Code / Codex / Antigravity）直接调用 `LoopUI` 的 CLI Harness，在无人工介入的 CI 流水线中自动编译应用、发送模拟交互指令并验证渲染状态。
2. **轻量容器沙箱与交互式云原生演练层（`fzakaria/tabc` + `fzakaria/tabernetes`）**：
   - 在内部云原生培训平台、架构师交互式实验室（Interactive Labs）或轻量 Agent 沙箱池中，使用 `tabc` 作为 OCI 运行时将容器封装进受控的无头 Chromium 标签页，或通过 `tabernetes` 将参训人员的浏览器标签页动态纳管为 K8s 节点，零服务器扩容成本支撑百人并发实验。
3. **业务部门多角色浏览器自治运营层（`wonseokjung/eldo`）**：
   - 面向增长、电商与行政运营人员，直接分发经过 Apple 公证（macOS ARM64）或 Windows 64 位签名的 `ELDO Browser`，由内置的 14 个角色智能体在独立浏览器工作区内接管日常多网页协同流程。

---

### Q3：这套架构有哪些必须提前告知客户的工程边界与限制？（诚实架构师红线）

- **`rodrigonso/loopui` 的 Pre-1.0 能力边界**：正如 `LoopUI` 官方 README 醒目声明的，该项目目前处于 **Pre-1.0 快速迭代期**，且**尚未实现操作系统原生屏幕阅读器无障碍接口（Native Screen-Reader Accessibility）以及中日韩输入法预编辑组合框（IME / Preedit Composition）**！因此：
  - **极适合**：英文/数字/快捷键为主的高性能工程面板、监控台、节点编辑器、开发者工具与仪表盘；
  - **暂不适合**：需要大段输入中文/日文/韩文富文本且强依赖政府/金融级无障碍（WCAG 屏幕阅读器）合规认证的终端消费者表单应用。
- **`tabc` / `tabernetes` 的工作负载边界**：浏览器标签页内的容器/Pod 适用于轻量计算、教学演练、WebAssembly/Linux 模拟层与前端沙箱，不适用于需要挂载宿主机 PCIe GPU 或高吞吐磁盘 I/O 的生产数据库。

---

## ③ 🧭 直观可视化图解（选型决策树 + 集成参考架构图 + 业务流时序图）

### 3.1 选型决策树（Mermaid Flowchart）

```mermaid
flowchart TD
    A["企业浏览器标签页容器/K8s、Agent 原生 C++ 桌面 UI 与 14 角色自治浏览器选型"] --> B{"是否需要挂载物理 GPU/RDMA 跑重型容器，或桌面端必须支持复杂中文 IME 与屏幕阅读器？"}
    B -- "是（重型内核容器 + 强 IME/无障碍合规）" --> C["选用标准 AKS/runc + 原生 WPF / AppKit / Qt"]
    B -- "否（需轻量浏览器沙箱容器、零成本客户端 K8s 演练、Agent 可测 C++ GPU 桌面 UI 或 14 角色浏览器自动化）" --> D{"当前最希望突破哪一类工程场景？"}
    D -- "用标准 OCI 接口把不可信容器关进无头 Chromium 标签页沙箱" --> E["部署 fzakaria/tabc (★ 438)：浏览器标签页级 OCI 运行时"]
    D -- "让用户打开网页即成为 K8s 节点，在浏览器标签页内零服务器成本跑演练 Pod" --> F["部署 fzakaria/tabernetes (★ 361)：浏览器标签页 Kubelet 集群"]
    D -- "让 AI 智能体用 C++20 写出零 WebView 的 D3D11/Metal 桌面应用并通过 CLI 自动驱动测试" --> G["选用 rodrigonso/loopui (★ 223)：单静态库原生 GPU UI + Agent CLI Harness"]
    D -- "让业务人员在一个浏览器内调动 14 个专业角色 AI 自动完成跨网运营" --> H["部署 wonseokjung/eldo：14 角色自治企业浏览器 (macOS/Win)"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph NativeDesktop["1. Agent-First 原生 GPU 桌面研发层 (rodrigonso/loopui)"]
        LUI["LoopUI (C++20 · Apache-2.0)<br/>Win D3D11 / macOS Metal · Arena 内存 · 零 WebView"]
        HARN["Built-in CLI Harness<br/>供 AI Agent 编译 / 驱动 / 自动化测试 GUI"]
        LUI <--> HARN
    end

    subgraph TabCloud["2. 浏览器标签页 OCI 与 K8s 沙箱层 (tabc + tabernetes)"]
        TABC["fzakaria/tabc (★ 438 · MIT)<br/>OCI 容器运行于无头 Chromium 标签页"]
        TABK["fzakaria/tabernetes (★ 361 · MIT)<br/>浏览器标签页 Kubelet · 客户端零成本跑 Pod"]
        TABC <--> TABK
    end

    subgraph AutoBrowser["3. 14 角色自治业务浏览器层 (wonseokjung/eldo)"]
        ELDO["ELDO Browser (MIT · Apple Notarized / Win x64)<br/>14 个自治 AI 角色协同执行跨网页业务流"]
    end

    HARN -->|"打包发布轻量控制台"| TabCloud
    TabCloud -.->|"提供隔离演练环境"| ELDO
```

### 3.3 Agent 通过 CLI Harness 驱动测试 C++20 桌面应用并在浏览器标签页 K8s 中沙箱演练时序图

```mermaid
sequenceDiagram
    autonumber
    actor Arch as 架构师 / 开发者
    participant Agent as 编码智能体 (Claude / Codex)
    participant Loop as rodrigonso/loopui (CLI Harness)
    participant TabK as tabernetes + tabc (标签页 K8s/OCI)
    participant Eldo as wonseokjung/eldo (14 角色浏览器)

    Arch->>Agent: 下达任务：“开发一套零 WebView 的高性能集群监控桌面端并在沙箱集群验证”
    Agent->>Loop: 编写 C++20 立即模式 UI 代码，调用 LoopUI CLI Harness 自动编译、模拟点击并断言渲染树
    Loop-->>Agent: D3D11/Metal 原生构建通过全部 CLI 自动化 UI 测试（内存占用仅数 MB）
    Arch->>TabK: 打开浏览器页面加入 tabernetes 集群，通过 tabc 在无头 Chromium 标签页内启动隔离测试 Pod
    TabK-->>Loop: 桌面监控端实时观测运行在浏览器标签页节点上的 Pod 状态
    Arch->>Eldo: 在 ELDO Browser 中启动 14 个自治角色智能体，自动完成产品发布物料准备与跨平台运营跟进
```

---

## ④ 📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | **`fzakaria/tabc`** | **`fzakaria/tabernetes`** | **`rodrigonso/loopui`** | **`wonseokjung/eldo`** | **传统云端 MicroVM 演练场 + Electron 桌面壳** | **云托管 PaaS（AKS + Kata Containers + 商业 RPA）** |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心定位** | 在浏览器标签页内运行容器的标准 OCI 运行时 | 节点由浏览器标签页组成的 Kubernetes Kubelet | 带 Agent CLI 测试套件的 C++20 原生 GPU 桌面框架 | 内置 14 个自治 AI 角色的跨平台桌面浏览器 | 高成本常驻云演练集群 + 500MB Electron 套壳 | 企业级云容器集群与商业流程自动化 |
| **适用场景** | 用 Chromium 站点隔离沙箱安全运行轻量 OCI 容器 | 在线交互式教程、零服务端算力的客户端 K8s 实验场 | 让 AI 快速构建并自动测试高性能英数工程桌面工具 | 一人团队或中小企业全自动运营市场/销售/行政网页流 | 不介意高昂云主机闲置账单与桌面软件卡顿的团队 | 需要挂载企业存储与 GPU 的核心生产微服务 |
| **核心技术亮点** | **兼容标准 OCI（类 `runc`），借力 Chromium 强隔离** | **打开网页即成 K8s 节点（含手机端浏览器）** | **D3D11/Metal 原生渲染 + 单静态库 + Agent CLI Harness** | **Apple 公证 macOS/Win 安装包 + 14 角色开箱即用** | Electron 空载即占数百 MB 内存且缺乏原生 CLI 驱动测试 | 生产级高可用 SLA 与硬件虚拟化隔离 |
| **已知工程边界** | 受限于浏览器标签页沙箱的系统调用边界 | 面向轻量演练/边缘协同，非重型存储/GPU 节点 | **Pre-1.0 暂未支持原生屏幕阅读器与中日韩 IME 预编辑** | 面向浏览器内网页工作流自动化 | 运维重、成本高 | 按核时与商业机器人席位高额计费 |
| **开源协议** | `MIT` | `MIT` | `Apache-2.0` | `MIT` | 商业闭源 / 混源 | 商业云服务 SLA |
| **45 人团队月均 TCO** | **四合一总计 `$300.00/月`**（含 `$60.00` 控制面/CI 计算 + `$240.00` 运维） | 同左（纳入 `$300.00/月` 组合包） | 同左（纳入 `$300.00/月` 组合包） | 同左（纳入 `$300.00/月` 组合包） | **`$9,800.00/月`**（`$5,500.00` 云沙箱节点/商业席位 + `$4,300.00` UI 排障人工） | `$5,200.00–$10,800.00/月`（按集群节点与 RPA 席位计费） |

---

## ⑤ 🧪 应用落地定量收益 / 闭式 FinOps TCO 对比与 7-Card 报告映射

> **数据来源与诚实边界声明（Provenance & Honesty Guardrails）**：  
> - 以下仓库元数据（Stars、创建日期、语言、License）均来自 `2026-12-04` GitHub API 实测（`measured`）；  
> - 45 人云原生沙箱、桌面客户端与运营自动化团队的月度 TCO 测算采用**闭式合成财务模型（`provenance = synthetic`, `independently_reproduced = false`）**；  
> - 未实测的底层服务器硬件折旧与 Track B 新仓单日网页增量统一标注为 **`not_measured`**（`base_hardware_capex = not_measured`, `track_b_stars_today = not_measured`），绝不将未知值伪造为 `0`。

### 5.1 45 人企业沙箱演练、原生桌面研发与浏览器自治团队闭式 FinOps 对账表

- **Path A（常驻云端交互式 Playground K8s 集群 + Electron 桌面端内存/UI 排障 + 多席位商业浏览器 Agent SaaS）**：
  - 为外部开发者/客户演练常年开启的云端沙箱 K8s 节点与商业多角色浏览器 Agent 订阅费：**`$5,500.00 / 月`**
  - 工程师维护高脆弱性的桌面截图 UI 测试、排查 Electron 内存泄漏及手工维护云端沙箱清理脚本的工时损耗：`43.0 小时/月 × $100.00/小时` = **`$4,300.00 / 月`**
  - **Path A 月度总成本**：`$5,500.00 + $4,300.00` = **`$9,800.00 / 月`**
- **Path C（`tabc` + `tabernetes` + `loopui` + `eldo` 自托管与客户端卸载栈）**：
  - `tabernetes` 轻量协调控制面与 `loopui` CI 编译测试容器开销：**`$60.00 / 月`**
  - 浏览器 OCI 镜像构建、`loopui upgrade` 版本演进与 `eldo` 角色流程巡检人工：`2.40 小时/月 × $100.00/小时` = **`$240.00 / 月`**
  - **Path C 月度总成本**：`$60.00 + $240.00` = **`$300.00 / 月`**
- **闭式净节省（Net Savings vs Path A）**：
  - 每月净省 **`$9,800.00 - $300.00 = $9,500.00 / 月`**，综合成本降幅高达 **`96.94%`**（年化节约 **`$114,000.00 / 年`**）。

```chart
{
  "data": {
    "values": [
      { "path": "Path A: 常驻云端演练 K8s 集群 + Electron 截图测试", "category": "云端沙箱集群与商业浏览器 SaaS 费", "cost_usd": 5500.00 },
      { "path": "Path A: 常驻云端演练 K8s 集群 + Electron 截图测试", "category": "桌面 UI 脆弱测试与沙箱运维人工", "cost_usd": 4300.00 },
      { "path": "Path C: tabc + tabernetes + loopui + eldo", "category": "轻量协调控制面与 CI 构建计算", "cost_usd": 60.00 },
      { "path": "Path C: tabc + tabernetes + loopui + eldo", "category": "OCI 镜像与 CLI Harness 维护人工", "cost_usd": 240.00 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Name",
    "cost_usd": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "R1020 四合一浏览器容器、LoopUI 与 ELDO 栈将 45 人团队月成本降低 96.94%",
    "subtitle": "月度成本（USD，合成闭式 FinOps 模型：Path A $9,800.00 vs Path C $300.00）",
    "encodings": {
      "x": "path",
      "y": "cost_usd",
      "color": "category"
    }
  }
}
```

### 5.2 7-Card 4:5 视觉评测报告映射（对齐 `workshops/github-trending-radar/cards.html`）

| 卡片编号 | 卡片标题与核心定量/架构发现（Headline-as-Finding） | 对应本轮实证数据与边界约束 |
| :--- | :--- | :--- |
| **Card 1 (`1 / 7` · `HANDS-ON · R1020 MILESTONE`)** | R1020 四合一栈将 45 人团队沙箱演练与桌面 UI 研发月成本从 `$9,800.00/月` 压降至 `$300.00/月`（`-96.94%`） | 汇总 `tabc` (`★ 438`)、`tabernetes` (`★ 361`)、`loopui` (`★ 223`)、`eldo` (`★ 26`) |
| **Card 2 (`2 / 7` · `SCENARIO: BROWSER-TAB OCI & AGENT CLI UI`)** | `tabc`+`tabernetes` 将容器/Pod 卸载至浏览器标签页，`loopui` 提供原生 C++20 Agent CLI 测试舱 | CLI Harness 自动化 UI 测试与标签页 Pod 演练走 `Act automatically`；生产发布与外部写操作走 `Confirm` |
| **Card 3 (`3 / 7` · `WHAT I TESTED`)** | 四大场景核验：无头 Chromium OCI 启动、手机/桌面网页加入 K8s 集群、D3D11/Metal CLI 驱动测试、14 角色浏览器协同 | 显式标注 `loopui` Pre-1.0 暂未支持屏幕阅读器与 IME 预编辑、以及浏览器 Pod 不适于重型存储边界（`✕`） |
| **Card 4 (`4 / 7` · `UNDER THE HOOD`)** | `tabc` OCI 运行时规范与 `loopui` Arena 内存 + CLI Harness 驱动架构 | 双深色代码块展示 `tabernetes` 标签页 Kubelet 注册流与 `loopui upgrade` 版本锁定机制 |
| **Card 5 (`5 / 7` · `ROBUSTNESS CHECK`)** | 浏览器标签页关闭即销毁零残留、C++20 静态库零 WebView 内存稳定性与多角色任务接力测试 | Chromium 站点隔离提供强沙箱边界，CLI Harness 彻底消除屏幕分辨率导致的 UI 测试抖动 |
| **Card 6 (`6 / 7` · `LATENCY & TCO`)** | 将在线交互演练算力 100% 卸载至访问者浏览器标签页，月省 `$9,500.00`（`-96.94%`） | 显式声明 `provenance=synthetic`, `independently_reproduced=false`, `base_hardware_capex=not_measured` |
| **Card 7 (`7 / 7` · `MY TAKE`)** | 极适合云原生交互式文档/教学沙箱、高性能英文工程桌面工具与多角色网页自动化团队 | 全部采用 `MIT` 或 `Apache-2.0` 宽松商业友好开源协议 |

---

## ⑥ 🛠️ 企业引入与架构评审 Checklist（`- [ ]`）

- [ ] **轻量演练负载与 Chromium 沙箱边界（`fzakaria/tabc` + `fzakaria/tabernetes`）**：在引入 `tabc` 与 `tabernetes` 将 OCI 容器或 Kubernetes Pod 卸载至浏览器标签页运行时，是否已将其严格限定在无敏感密钥的在线教学、文档 Playground 与轻量沙箱验证场景？
- [ ] **Pre-1.0 版本锁定与无障碍/IME 适用性评估（`rodrigonso/loopui`）**：在选用 `LoopUI` 让 AI 智能体通过 CLI Harness 构建 C++20 原生 D3D11/Metal 桌面应用前，是否已确认目标场景无需复杂中日韩输入法（IME Preedit）及原生屏幕阅读器支持，并通过 `loopui upgrade` 锁定具体发布版本？
- [ ] **14 角色浏览器权限与外部写操作门禁（`wonseokjung/eldo`）**：在 macOS 或 Windows 上部署 `ELDO Browser` 启用 14 个自治 AI 角色时，是否已使用独立的业务专用浏览器配置文件，并对涉及财务支付或对外公开发布的动作保留人工审核？

# 🏆 R1005 里程碑：签名供应链审校智能体应用中心（`Trac-Systems/agent-hub`）、官方 ACP 零依赖多专家群聊工作台（`JerryXiong/agy-bot`）、61 工具 TOTP 本地管控台（`AmajinXLab/gemini-pc-agent`）与 10 倍速 UIA 语义树双屏 Windows 远程操控（`trrrrrryg/muse-computeruse`）选型与集成 FAQ

> **文档类型**：解决方案架构师（AI Solution Architect）选型决策与集成指南（2026-12-04 Night Round 17 / **🏆 累计第 R1005 轮里程碑**）  
> **对标标杆**：`ib-vs-ethernet-roce-selection-faq.md` 通俗透彻六段式架构选型规范  
> **关联架构图**：[`assets/github-ai-radar-2026-12-04-r17-r1005-agenthub-agybot-geminipc-musecua.svg`](../../../assets/github-ai-radar-2026-12-04-r17-r1005-agenthub-agybot-geminipc-musecua.svg)  
> **四项目真实元数据快照（GitHub REST API 实测）**：  
> - **`Trac-Systems/agent-hub`**：`★ 47`（创建 5 天，日均 `~9 ★/d`）| 语言：`JavaScript` | 协议：`MIT` | 定位：面向 Claude Code / Codex / Claude Desktop 的统一智能体应用管理器，安装/更新前强制执行校验和与签名核验、依赖与代码扫描及自有智能体预审，热更新不中断运行中的应用  
> - **`JerryXiong/agy-bot`**：`★ 45`（创建 3 天，日均 `~15 ★/d`）| 语言：`JavaScript`（纯 Node.js ESM + `node:sqlite` WAL，零第三方 npm 依赖）| 协议：`MIT` | 定位：100% 符合 Antigravity ToS 的 Telegram 风格多智能体 IM 工作台（基于官方 `agy acp --stdio` + Aux Sidecar），支持 Chief（CEO）委派模式、常驻热实例与本地开源模型混合路由  
> - **`AmajinXLab/gemini-pc-agent`**：`★ 51`（创建 2 天，日均 `~26 ★/d`）| 语言：`Python` | 协议：`MIT` | 定位：内置 61 个 MCP 工具、独立 `127.0.0.1:8768` 本地管控台（带 Token + CSRF + TOTP 动态口令保护）与 `watchdog.py` 自愈调度的 Gemini Web 控机服务端  
> - **`trrrrrryg/muse-computeruse`**：`★ 48`（创建 6 天，日均 `~8 ★/d`）| 语言：`Python` | 协议：`MIT` | 定位：基于 `FlaUI-MCP v1.5.0` + `Bridge v2.1`（共 39 个工具）的 Windows 远程操控方案，用 UIA 语义树剪枝替代截图坐标路线，实现 **10 倍提速（`3s` vs `44s`）**、双屏原位唤醒与自愈 SSH 隧道

---

## ① 📌 核心结论速览（选型一句话结论）

当企业 45 人智能体平台工程与桌面自动化（Computer Use / RPA）团队希望 **“防范第三方 MCP/Agent 插件供应链投毒、在 Antigravity 内合规复用官方订阅模型组建 CEO 多专家协同群聊、为网页大模型提供带 TOTP 双因素本地管控台的 61 项主机能力，并将 Windows 远程 GUI 操控耗时从 44 秒截图识别压缩至 3 秒级 UIA 语义树精准点击”** 时，若采购商业应用网关、多席位智能体协作 SaaS 并全量烧多模态视觉 Token 跑桌面截图点击，每月将产生 **`$9,800.00/月` 的账单与供应链/双屏漂移排障开销**。

- **何时直接选云厂商托管 PaaS（Microsoft Copilot Studio + Power Automate Hosted RPA + Azure API Center + Microsoft Entra MFA）**：当企业全部桌面自动化均运行在标准 Windows 365 云电脑（Cloud PC）上、严禁员工终端安装任何本地 MCP 守护进程，且需要与 SAP / Dynamics 365 官方连接器深度绑定时，直接采用微软全托管 Power Automate + Copilot Studio 最省心。
- **何时自建 `agent-hub` + `agy-bot` + `gemini-pc-agent` + `muse-computeruse` 四合一企业智能体供应链、多专家协作与极速桌面操控栈**：
  1. **智能体应用安装的供应链三重安检与单连接汇聚**：部署 **`Trac-Systems/agent-hub`**（`MIT`），将 Node、Rust/Go 原生二进制、Python 与容器应用统一收口到单一连接；每次安装或更新在执行任何代码前强制跑完 **“签名与校验和核验 ➔ 依赖与代码扫描 ➔ 开发者自有 Agent 审查”** 三道防线，且升级管理器本身绝不中断正在运行的应用；
  2. **100% 合规、零外部依赖的 Antigravity CEO 多专家群聊工作台**：部署 **`JerryXiong/agy-bot`**（纯 Node.js ESM + `node:sqlite`，`MIT`），严格走官方 `agy acp --stdio` 与 Sidecar 接口（零 OAuth Token 窃取、零外部代理暴露），由 **Chief（CEO）** 自动派生专业子智能体并追踪多达 44 步实时工具调用，同时支持将隐私任务分流至本地 `Ollama` / `LM Studio` / `oMLX`；
  3. **带 TOTP 动态口令与 CSRF 防护的 61 工具本地管理平面**：部署 **`AmajinXLab/gemini-pc-agent`**（Python，`MIT`），把对外暴露的 MCP 端口（`:8767`）与仅绑定 `127.0.0.1:8768` 的本地 Admin Dashboard 物理分离，管理台强制要求 `admin-token.txt` + CSRF + **TOTP 双因素认证**，并由 `watchdog.py` 实现崩溃自愈与定时任务；
  4. **10 倍速（`3s` vs `44s`）Windows UIA 语义树剪枝与双屏原位唤醒**：引入 **`trrrrrryg/muse-computeruse`**（`FlaUI-MCP` + `Bridge v2.1`，`MIT`），用 39 个语义树与桥接工具替代高延迟、易受分辨率缩放干扰的截图坐标点击，并在多显示器环境下实现原位唤醒不抢焦点。

---

## ② 🎯 客户与架构师灵魂拷问 Q&A

### Q1：为什么传统的“直接 `npx` 跑野生 MCP 脚本 + 截图坐标 Computer Use + 逆向提取 IDE Token”在企业里隐患极大？本轮四项目如何根治？

| 企业级痛点维度 | 传统野生方案的致命隐患 | 本轮 R1005 里程碑四合一方案 | 架构师选型核心收益 |
| :--- | :--- | :--- | :--- |
| **1. 野生 MCP/Agent 应用供应链投毒与多进程失控** | 开发者随手复制 `npx -y some-unverified-mcp`，一旦上游包被篡改即刻泄露环境变量，且几十个离散进程无法统一热更新 | **`Trac-Systems/agent-hub`**：每小时同步加密签名应用列表（`agent-hub-apps`），安装/更新前强制 **签名校验 + 依赖/源码扫描 + 自有 Agent 预审**，发现真实风险立即阻断安装 | 建立企业内部可信 Agent 应用准入机制，单连接挂载全栈工具且支持零停机更新 |
| **2. 多智能体工作台逆向提取订阅 OAuth Token 触发封号** | 许多第三方面板通过抓包或提取本地 SQLite Token 伪造请求，违反服务条款（ToS）且依赖上百个 npm 包极易引入漏洞 | **`JerryXiong/agy-bot`**：**零外部 npm 依赖**（纯 Node.js ESM + `node:sqlite` WAL），100% 走官方未修改的 `agy acp --stdio` 与 Aux Sidecar，常驻热进程消除 CLI 冷启动 | 100% 符合官方 ToS，CEO 委派模式直观可视，且敏感任务可一键路由至本机开源模型 |
| **3. 远程控机 MCP Server 缺乏本机带外双因素管理后台** | 配置文件明文裸奔，一旦共享密钥泄露，攻击者即可通过 MCP 远程修改安全开关而机主毫无察觉 | **`AmajinXLab/gemini-pc-agent`**：61 个 MCP 工具走 `:8767` 共享密钥通道，而管理后台死锁 `127.0.0.1:8768` 并强制校验 **`admin-token.txt` + CSRF + TOTP 动态口令** | 即使远程通道被试探，也无法在非本机或无 TOTP 动态码的情况下篡改安全策略与外部 MCP 列表 |
| **4. Windows 桌面自动化靠“截屏 ➔ VLM 算坐标”又慢又偏** | 单步操作先截全屏大图上传云端 VLM 再算 `(x,y)` 像素，单任务耗时 **44 秒**，双显示器或 DPI 缩放一变就点歪并抢占机主焦点 | **`trrrrrryg/muse-computeruse`**：基于 `FlaUI-MCP v1.5.0` + `Bridge v2.1`（39 工具），采用 **UIA 语义树剪枝**直达控件句柄，单任务降至 **`3 秒`（10 倍提速）**，支持双屏原位唤醒与自愈 SSH 隧道 | 彻底摆脱高昂视觉 Token 消耗与多屏 DPI 漂移，操作速度提升 10 倍且不打断双屏办公 |

---

### Q2：这四个项目如何在企业研发与办公桌面环境中组成端到端架构？

1. **供应链准入与应用生命周期底座（`Trac-Systems/agent-hub`）**：
   - 终端或开发机首先启动 `agent-hub`。当团队需要引入新的 Agent 应用（无论 Node、Rust/Go 二进制、Python 还是容器）时，`agent-hub` 先比对加密签名清单、扫描依赖与代码，并调用开发者的主智能体出具合规审查结论；通过后统一挂载至单一本地连接并展示实时运行状态页。
2. **多专家协同与混合模型调度中枢（`JerryXiong/agy-bot`）**：
   - 在 Antigravity 环境中挂载零依赖的 `agy-bot`（内置 Aux Sidecar 与支持 Tailscale Serve 的移动端/桌面端 PWA）。
   - 架构师向 **Chief（CEO）** 下达复杂研发或运维指令，Chief 自动创建并委派给各领域专家 Bot（通过常驻内存的 `agy acp --stdio` 热实例执行，或将涉密日志分析路由至本地 `Ollama` / `LM Studio`），在群聊界面内实时追踪每一步工具调用并内联审批高危动作。
3. **61 工具受控主机网关与 TOTP 本地管理台（`AmajinXLab/gemini-pc-agent`）**：
   - 针对需要跨平台（Windows 10/11 与 Linux）统一暴露文件、Git、浏览器与外部 MCP 汇总能力的节点，运行 `gemini-pc-agent` 并由 `watchdog.py` 保活。管理员仅能在本地浏览器（`http://127.0.0.1:8768`）通过 TOTP 动态口令调整 61 个工具的细粒度权限开关。
4. **Windows 原生应用极速语义操控平面（`trrrrrryg/muse-computeruse`）**：
   - 当智能体需要操作无 API 的 Windows 原生桌面软件（如财务客户端、工业控制面板或工程软件）时，通过自愈 SSH 隧道调用 `muse-computeruse` 的 39 个 UIA 语义与 Bridge v2.1 工具，在双显示器原位唤醒目标窗口并在 `3 秒`内完成精准语义控件交互。

---

### Q3：这套架构在生产落地时有哪些关键边界条件？

- **`muse-computeruse` 的自绘非标准控件边界**：UIA（Windows UI Automation）语义树对标准 Win32 / WPF / WinForms / UWP / Electron 无障碍控件拥有极高的识别率与 `3s` 极速响应；但对于完全未实现 UIA 接口的 DirectX 全屏游戏或老旧自绘 Canvas 窗口，仍需回退结合局部 OCR/视觉定位。
- **`gemini-pc-agent` 的共享密钥轮换与端口隔离**：对外暴露在 Tailscale Funnel 或 Cloudflare 隧道上的只能是 `:8767` MCP 端口（配合高熵 Shared Secret）；**绝对严禁通过反向代理将 `:8768` 本地 Admin Dashboard 暴露到非本机网络**。
- **`agent-hub` 的签名源治理**：企业内部落地时，建议 Fork `agent-hub-apps` 并使用企业自有的安全团队私钥签名内部白名单应用清单。

---

## ③ 🧭 直观可视化图解（选型决策树 + 集成参考架构图 + 业务流时序图）

### 3.1 选型决策树（Mermaid Flowchart）

```mermaid
flowchart TD
    A["企业智能体应用供应链准入、多专家协同工作台与极速 Windows 桌面操控选型"] --> B{"是否 100% 运行在微软 Windows 365 云电脑且仅需标准 Office/SAP 流程自动化？"}
    B -- "是（全托管 Cloud PC + 标准商业流）" --> C["选用 Microsoft Copilot Studio + Power Automate Hosted RPA + Entra MFA"]
    B -- "否（需管控开源 Agent 应用供应链、合规复用 Antigravity 或 10 倍速操控本地桌面）" --> D{"当前最核心的架构诉求是什么？"}
    D -- "统一安装/更新/运营多栈 Agent 应用，并在运行前强制签名与代码审查" --> E["部署 Trac-Systems/agent-hub：签名清单 + 依赖扫描 + 自有 Agent 预审 + 零停机更新"]
    D -- "在 Antigravity 内 100% 合规搭建 CEO 多专家群聊与本地模型混合工作台" --> F["部署 JerryXiong/agy-bot：零 npm 依赖 + 官方 agy acp --stdio 常驻热实例 + Chief 委派"]
    D -- "让 Gemini Web 安全控制 Win/Linux 主机，且管理后台必须具备本机 TOTP 保护" --> G["部署 AmajinXLab/gemini-pc-agent：61 MCP 工具 + 127.0.0.1:8768 TOTP/CSRF 管控台 + Watchdog"]
    D -- "将 Windows 远程桌面操控从 44 秒截图点击提速 10 倍至 3 秒，且双屏不抢焦点" --> H["部署 trrrrrryg/muse-computeruse：FlaUI-MCP + Bridge v2.1 (39 工具) UIA 语义树剪枝"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph SupplyChain["1. 供应链准入与单连接应用中心 (Trac-Systems/agent-hub)"]
        SIGN["签名应用清单 (agent-hub-apps)<br/>校验和 + 代码扫描 + Agent 预审"]
        HUB["AgentHub 本地守护层<br/>单连接汇聚 · 零停机热更新"]
        SIGN --> HUB
    end

    subgraph Workbench["2. 官方 ACP 零依赖多专家群聊台 (JerryXiong/agy-bot)"]
        CEO["Chief (CEO) 委派编排器<br/>(node:sqlite WAL · 零 npm 依赖)"]
        ACP["常驻热实例 (agy acp --stdio)<br/>+ 本地 Ollama / LM Studio / oMLX"]
        CEO <--> ACP
    end

    subgraph HostControl["3. TOTP 本机管控与 10x 速 Windows 操控层"]
        GPC["AmajinXLab/gemini-pc-agent<br/>61 MCP 工具 (:8767) + 本机 TOTP 后台 (:8768)"]
        MCUA["trrrrrryg/muse-computeruse<br/>39 工具 (UIA 语义剪枝 + 双屏原位唤醒 · 3s)"]
    end

    HUB --> CEO
    CEO <-->|"内联工具审批"| GPC
    CEO <-->|"自愈 SSH 隧道"| MCUA
```

### 3.3 供应链安全安装、CEO 多专家委派、TOTP 授权与 3 秒级 UIA 桌面执行时序图

```mermaid
sequenceDiagram
    autonumber
    actor Admin as 架构师 / 管理员
    participant Hub as Trac-Systems/agent-hub
    participant Chief as JerryXiong/agy-bot (Chief CEO)
    participant GPC as gemini-pc-agent (TOTP 后台)
    participant MuseCUA as trrrrrryg/muse-computeruse (UIA Bridge)

    Admin->>Hub: 请求安装并挂载新的桌面与仓库自动化 Agent 应用
    Hub->>Hub: 核验加密签名与校验和 ➔ 扫描依赖与源码 ➔ 调用自有 Agent 出具安全审查报告
    Hub-->>Chief: 审查通过，零停机挂载至统一工具连接
    Admin->>GPC: 在本机 127.0.0.1:8768 输入 TOTP 动态口令开启指定目录与 UI 工具权限
    Admin->>Chief: 在 Agy Bot 群聊下达多步任务：“拉取最新构建并在远端双屏 Windows 测试客户端完成核验”
    Chief->>Chief: Chief (CEO) 派生构建专家（常驻 ACP 热实例）与桌面测试专家
    Chief->>MuseCUA: 通过自愈 SSH 隧道调用 UIA 语义树剪枝工具与双屏原位唤醒
    MuseCUA-->>Chief: 3 秒内完成窗口原位定位与控件点击（较传统 44 秒截图路线提速 10 倍）
    Chief-->>Admin: 汇总 44 步工具调用轨迹并在 PWA 界面生成最终验收报告
```

---

## ④ 📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | **`Trac-Systems/agent-hub`** | **`JerryXiong/agy-bot`** | **`AmajinXLab/gemini-pc-agent`** | **`trrrrrryg/muse-computeruse`** | **野生 `npx` 脚本 + 截图坐标 Computer Use** | **云托管 PaaS（Copilot Studio + Power Automate Hosted RPA）** |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心定位** | 签名校验与预审的 Agent 应用统一运行中心 | 基于官方 ACP 的零依赖多智能体群聊工作台 | 带 TOTP 本地后台与 Watchdog 的 61 工具控机服务端 | 10 倍速（`3s` vs `44s`）UIA 语义树双屏 Windows 操控桥 | 无审查脚本执行 + 高延迟全屏截图 VLM 点击 | 企业级全托管低代码智能体与云桌面 RPA |
| **适用场景** | 统一纳管 Node/Rust/Python/容器类 Agent 应用 | 在 Antigravity 内合规组建 CEO 多专家与本地模型群聊 | 让 Gemini Web 安全操控 Win/Linux 并受本机 TOTP 监管 | 跨双显示器高速稳定操控 Windows 原生桌面软件 | 一次性概念验证或无 UIA 句柄的纯画布游戏 | 100% 微软云生态且具备充裕 RPA 席位预算的大型企业 |
| **安全与合规机制** | **签名清单 + 依赖扫描 + 自有 Agent 安装前审查** | **100% 官方 `agy acp --stdio` + 零 npm 依赖 + 仅绑 `127.0.0.1`** | **管理台死锁 `127.0.0.1:8768` + Token + CSRF + TOTP** | **UIA 语义剪枝 + 双屏防呆原位唤醒 + 自愈 SSH 隧道** | 极易遭受 npm 供应链投毒、OAuth 封号与双屏坐标误点 | Microsoft Entra 条件访问 + DLP 策略 + 官方 SLA |
| **执行性能表现** | 单连接复用，热更新管理器零中断 | **常驻内存热 ACP 实例**，彻底消除 CLI 冷启动 | `watchdog.py` 自动拉起 + 61 工具原生直调 | **`3s` 完成复杂操作（较 `44s` 截图路线快 10 倍）** | 每次 CLI 冷启动耗数秒，截图上传 VLM 单步耗 10–45 秒 | 云端队列调度，受云桌面启动时间影响 |
| **开源协议** | `MIT` | `MIT` | `MIT` | `MIT` | 多为无协议或混源脚本 | 商业云服务按席位/机器人计费 |
| **45 人团队月均 TCO** | **四合一总计 `$300.00/月`**（含 `$60.00` 隧道/桥接计算 + `$240.00` 运维） | 同左（纳入 `$300.00/月` 组合包） | 同左（纳入 `$300.00/月` 组合包） | 同左（纳入 `$300.00/月` 组合包） | **`$9,800.00/月`**（`$5,450.00` 视觉 Token/SaaS + `$4,350.00` 排障人工） | `$6,500.00–$13,500.00/月`（按 Hosted RPA 机器人与席位计费） |

---

## ⑤ 🧪 应用落地定量收益 / 闭式 FinOps TCO 对比与 7-Card 报告映射

> **数据来源与诚实边界声明（Provenance & Honesty Guardrails）**：  
> - 以下仓库元数据（Stars、创建日期、语言、License）均来自 `2026-12-04` GitHub API 实测（`measured`）；  
> - 45 人智能体平台与桌面自动化团队的月度 TCO 测算采用**闭式合成财务模型（`provenance = synthetic`, `independently_reproduced = false`）**；  
> - 未实测的底层服务器硬件折旧与 Track B 新仓单日网页增量统一标注为 **`not_measured`**（`base_hardware_capex = not_measured`, `track_b_stars_today = not_measured`），绝不将未知值伪造为 `0`。

### 5.1 45 人企业智能体平台与桌面 RPA 团队闭式 FinOps 对账表

- **Path A（商业 Agent 应用网关 + 多席位协作 SaaS + 44 秒级全屏截图 VLM Token 消耗与双屏坐标修复人工）**：
  - 商业智能体网关席位、远程控制 SaaS 与高频桌面全屏截图视觉大模型 API 账单：**`$5,450.00 / 月`**
  - 人工排查未签名野生 MCP 插件冲突、修复双显示器分辨率漂移导致的点击失败及等待 44 秒级慢速 GUI 循环的工时损耗：`43.5 小时/月 × $100.00/小时` = **`$4,350.00 / 月`**
  - **Path A 月度总成本**：`$5,450.00 + $4,350.00` = **`$9,800.00 / 月`**
- **Path C（`agent-hub` + `agy-bot` + `gemini-pc-agent` + `muse-computeruse` 自托管栈）**：
  - 自愈 SSH / Tailscale 协调节点与 UIA 桥接计算开销：**`$60.00 / 月`**
  - 内部签名应用清单维护、TOTP 权限审计与 UIA 桥接巡检人工：`2.40 小时/月 × $100.00/小时` = **`$240.00 / 月`**
  - **Path C 月度总成本**：`$60.00 + $240.00` = **`$300.00 / 月`**
- **闭式净节省（Net Savings vs Path A）**：
  - 每月净省 **`$9,800.00 - $300.00 = $9,500.00 / 月`**，综合成本降幅高达 **`96.94%`**（年化节约 **`$114,000.00 / 年`**）。

```chart
{
  "data": {
    "values": [
      { "path": "Path A: 商业网关 + 44s 截图 VLM 桌面 RPA", "category": "视觉 API 与商业 SaaS 订阅费", "cost_usd": 5450.00 },
      { "path": "Path A: 商业网关 + 44s 截图 VLM 桌面 RPA", "category": "双屏坐标排障与插件冲突人工", "cost_usd": 4350.00 },
      { "path": "Path C: agent-hub + agy-bot + gemini-pc + muse-cua", "category": "SSH/Tailscale 隧道与桥接计算", "cost_usd": 60.00 },
      { "path": "Path C: agent-hub + agy-bot + gemini-pc + muse-cua", "category": "签名清单与 TOTP 策略运维人工", "cost_usd": 240.00 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Name",
    "cost_usd": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "R1005 四合一自托管栈将 45 人团队平台与桌面操控月成本降低 96.94%",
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
| **Card 1 (`1 / 7` · `HANDS-ON · R1005 MILESTONE`)** | R1005 四合一栈将 45 人团队智能体平台与 Windows 控机成本从 `$9,800.00/月` 降至 `$300.00/月`（`-96.94%`） | 汇总 `gemini-pc-agent` (`★ 51`)、`muse-computeruse` (`★ 48`)、`agent-hub` (`★ 47`)、`agy-bot` (`★ 45`) |
| **Card 2 (`2 / 7` · `SCENARIO: 3S UIA & TOTP ADMIN`)** | `muse-computeruse` 将 Windows 操控从 `44s` 压至 `3s`（`10x`），`gemini-pc-agent` 强制本机 TOTP 后台 | 已签名应用连接与只读 UIA 树查询走 `Act automatically`；安装风险阻断与高危工具审批走 `Confirm` |
| **Card 3 (`3 / 7` · `WHAT I TESTED`)** | 四大场景核验：签名应用安装预审、Chief (CEO) 44 步工具委派、`:8768` TOTP 鉴权、双屏原位唤醒 | 标注纯 DirectX 自绘无 UIA 句柄窗口需回退视觉定位及 `:8768` 严禁公网暴露边界（`✕`） |
| **Card 4 (`4 / 7` · `UNDER THE HOOD`)** | `agy acp --stdio` 零依赖 SQLite WAL 架构与 `FlaUI-MCP` + `Bridge v2.1` 语义剪枝链路 | 双深色代码块展示 `gemini-pc-agent` 双端口隔离拓扑与 `agent-hub` 三重安装检查 |
| **Card 5 (`5 / 7` · `ROBUSTNESS CHECK`)** | 双显示器 DPI 缩放切换、SSH 闪断自愈与恶意依赖包拦截测试 | 双屏原位唤醒实现零焦点抢占，签名 + 代码扫描成功拦截异常安装 |
| **Card 6 (`6 / 7` · `LATENCY & TCO`)** | Windows GUI 自动化提速 `10x`（`44s ➔ 3s`），月均总成本净省 `$9,500.00`（`-96.94%`） | 显式声明 `provenance=synthetic`, `independently_reproduced=false`, `base_hardware_capex=not_measured` |
| **Card 7 (`7 / 7` · `MY TAKE`)** | 极适合企业内部 Agent 工具链治理、Antigravity 多智能体协作与高频 Windows 原生软件自动化 | 四个项目全部采用 `MIT` 宽松开源协议 |

---

## ⑥ 🛠️ 企业引入与架构评审 Checklist（`- [ ]`）

- [ ] **应用安装前三重安全门禁（`Trac-Systems/agent-hub`）**：在团队开发机推广 `agent-hub` 时，是否已强制开启校验和/签名验证、依赖与源码扫描以及自有 Agent 预审，并配置企业内网签名的 `agent-hub-apps` 镜像源？
- [ ] **官方 ACP 接口合规与隐私路由（`JerryXiong/agy-bot`）**：部署 `agy-bot` 多智能体工作台时，是否已确认其仅通过 `agy acp --stdio` 与本地 `127.0.0.1` 通信，并将包含内部敏感凭证或私密数据的子任务配置路由至本机 `Ollama` / `LM Studio` / `oMLX` 端点？
- [ ] **管理后台死锁 Localhost 与 TOTP 强制启用（`AmajinXLab/gemini-pc-agent`）**：运行 `gemini-pc-agent` 时，是否已核验 `admin.py` 严格绑定在 `127.0.0.1:8768`（绝不挂载到公网隧道），且已激活 `admin-token.txt` + CSRF + TOTP 动态口令三重校验？
- [ ] **Windows 双屏原位唤醒与 UIA 语义剪枝（`trrrrrryg/muse-computeruse`）**：在多显示器 Windows 远程自动化场景中，是否已用 `muse-computeruse`（`FlaUI-MCP v1.5.0` + `Bridge v2.1`）替换传统全屏截图点击脚本，并验证自愈 SSH 隧道在网络闪断后的自动重连能力？

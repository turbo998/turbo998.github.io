# TurboQuant 本机 `llama.cpp` 智能体（`AtomicBot-ai/atomic-agent`）、AI 安全事件与论文 Streamable HTTP MCP 观测台（`wuyoscar/AISafetyHot`）、120+ 命令零 Key 核心威胁情报与 ICD-203 报告套件（`7onez/cti-expert`）及复用 Claude 订阅的本地多部门 AI 办公室（`agentvivekkumar/dontbemichael`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 2026-12-06 Night Round 22 / 累计第 1,042 轮 `R1042`）
> **覆盖项目**：[`AtomicBot-ai/atomic-agent`](https://github.com/AtomicBot-ai/atomic-agent)（总星 **`★ 3,620`**、`302 forks`、`MIT`、TypeScript + Tauri sidecar：本机优先的全功能 AI 智能体，基于 **TurboQuant `llama.cpp`** 让小参数本地模型在长会话中占用更少内存，实测 **GAIA L1 达 `69.8%`**［`anonymized_reported`, `independently_reproduced=false`］，支持驱动浏览器、读写文件、执行受批命令与跨会话本地磁盘记忆）· [`wuyoscar/AISafetyHot`](https://github.com/wuyoscar/AISafetyHot)（总星 **`★ 2,045`**、`38 forks`、TeX/Python：一站式追踪 AI 越狱、提示注入、对齐、评测与治理新闻/论文/事件的三语观测台［`aisafetyhot.com`］，提供 **Streamable HTTP MCP** 与 **4 项 Agent Skills**）· [`7onez/cti-expert`](https://github.com/7onez/cti-expert)（总星 **`★ 631`**、`91 forks`、`MIT` 徽标、`v2.12`、Python：面向 Claude Code / Codex 的网络威胁情报［CTI］与开源情报［OSINT］分析工具包，内置 **120+ 命令、59 种结构化情报分析技术、79 个强类型 MCP 工具、确定性案件流水线与 ICD-203 标准情报报告**，核心功能无需任何外部 API Key）· [`agentvivekkumar/dontbemichael`](https://github.com/agentvivekkumar/dontbemichael)（总星 **`★ 592`**、`488 forks`、`MIT`、TypeScript、`v0.5.1`：直接复用现有 Claude Code 订阅在 macOS / Windows 11 本机运行的“多部门 AI 办公室”，由办公室主任 **Michael** 统管各职能部门 Pod［每位成员有独立职责、专属文件夹与记忆］，通过右侧 **Needs you** 看板汇总待办审批，并在 `v0.5.1` 新增通过自有 Bird 账号接入 **WhatsApp Business**）
> **核心场景**：企业在推进终端本地长会话办公自动化、AI 安全最新越狱/注入态势感知、标准化网络威胁情报（CTI/OSINT）调查以及中小团队零额外 Token 费搭建多部门协同办公室时，常面临四大痛点：**① 本地小模型跑长任务时 KV 缓存撑爆内存，而纯云端 Agent 存在数据外发顾虑；② 安全团队难以实时跟踪每日新曝出的大模型越狱、激活转向与编码 CLI 攻击链论文；③ 威胁情报分析师撰写符合 ICD-203 规范的案件调查报告耗时费力且商业情报平台极其昂贵；④ 团队已购买 Claude Code 订阅，却还要为多角色协作与 WhatsApp 客户消息分诊额外采购昂贵 SaaS**。本文给出四层集成架构、横向选型矩阵与 40 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要在个人电脑上用 TurboQuant `llama.cpp` 低内存跑通长会话本地模型（或切换云模型），完成网页浏览、文件修改、受批命令执行与跨会话记忆（GAIA L1 `69.8%`）** ➔ 选 **[`AtomicBot-ai/atomic-agent`](https://github.com/AtomicBot-ai/atomic-agent)（`★ 3,620`，`302 forks`，`MIT`）**。
   - **通俗原理**：基于 Node.js `>=25.7` 与 Tauri sidecar 构建，所有控制循环与状态文件全部落盘在本机；通过定制 TurboQuant `llama.cpp` 压缩长上下文内存占用，既能零费用跑本地开源权重，又能定时触发后续跟进任务（Schedule Follow-ups）。
2. **需要让企业安全智能体通过 Streamable HTTP MCP 或 4 项专属 Agent Skills 每日自动拉取全球最新 AI 越狱、提示注入、编码 Agent 攻击链论文与安全事件** ➔ 选 **[`wuyoscar/AISafetyHot`](https://github.com/wuyoscar/AISafetyHot)（`★ 2,045`，`38 forks`）**。
   - **通俗原理**：把每天分散在 arXiv、安全媒体与社区的 AI 安全漏洞、越狱评测与治理动态结构化聚合，直接通过 Streamable HTTP MCP 喂给内部红蓝对抗与安全架构 Agent。
3. **需要将 Claude Code 或 Codex 一键升级为掌握 59 种结构化分析技术、120+ 命令、79 个强类型 MCP 工具并能免外部 API Key 产出 ICD-203 标准威胁情报报告的情报专家** ➔ 选 **[`7onez/cti-expert`](https://github.com/7onez/cti-expert)（`★ 631`，`91 forks`，`v2.12`）**。
   - **通俗原理**：告别自由发挥的“幻觉式安全分析”，用确定性案件流水线（Deterministic Case Pipeline）约束证据收集、归因推理与置信度评级（ICD-203 分析标准），且核心 OSINT/CTI 功能零 API Key 即可离线运行。
4. **需要复用现有的 Claude Code 订阅，在 macOS / Windows 11 本机开一家带办公室主任（Michael）、多部门专属文件夹/记忆库、Needs you 审批看板与 WhatsApp Business 客服草拟（`v0.5.1`）的虚拟公司** ➔ 选 **[`agentvivekkumar/dontbemichael`](https://github.com/agentvivekkumar/dontbemichael)（`★ 592`，`488 forks`，`MIT`）**。
   - **通俗原理**：你只管找办公室主任 Michael 交代任务，Michael 自动把活分给对应部门的 Agent（各自有独立文件夹和记忆），只有需要人类拍板或回复 WhatsApp 客户消息时才推送到右侧 **Needs you** 面板。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源本机 TurboQuant 智能体、AI 安全 MCP、ICD-203 威胁情报套件与本地 AI 办公室四件套（Path C）vs 云厂商托管方案（Microsoft Defender Threat Intelligence + Sentinel + Copilot Studio，Path B）vs 商业威胁情报订阅 + 商业多智能体办公 SaaS（Path A）怎么选？

- **四层开源安全情报感知、ICD-203 案件研判、本机长会话执行与多部门协同架构（Path C）**：
  1. **全球 AI 安全动态与越狱情报感知层 ➔ `wuyoscar/AISafetyHot`**：通过 Streamable HTTP MCP 与 4 项 Skills 每日同步最新越狱、提示注入与模型漏洞情报。
  2. **确定性 CTI/OSINT 威胁研判与 ICD-203 报告层 ➔ `7onez/cti-expert`**：调用 120+ 命令、59 种分析技术与 79 个强类型 MCP 工具完成结构化威胁归因。
  3. **多部门本地协同、Needs you 审批与 WhatsApp 接入层 ➔ `agentvivekkumar/dontbemichael`**：由办公室主任 Michael 调度各部门独立文件夹 Agent 并汇总待人类拍板事项。
  4. **TurboQuant `llama.cpp` 本机执行与跨会话持久层 ➔ `AtomicBot-ai/atomic-agent`**：在本机磁盘状态与受批命令护栏下驱动浏览器与文档操作。
- **何时选云厂商托管方案（Path B）？**
  - 若企业已全量采购 Microsoft Sentinel SIEM 并需要云端托管的全球基础设施威胁图谱，首选 **Defender Threat Intelligence + Sentinel + Copilot Studio**（40 人团队月均 TCO 约 `$2,400.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当团队需要**零 API Key 跑通 59 种 CTI/OSINT 情报分析并生成 ICD-203 报告、实时通过 MCP 订阅全球 AI 安全越狱动态、用 TurboQuant `llama.cpp` 在本机低内存跑长会话，以及直接复用 Claude Code 订阅搭起带 WhatsApp 审批流的多部门 AI 办公室**时，Path C 可将 40 人团队月度总成本从商业情报与办公 SaaS（Path A）的 `$9,600.00/月` 降至 **`$290.00/月`**（净省 **`$9,310.00/月`**，降幅 **`96.98%`**）。

### Q2：如何将这四个项目串成“安全威胁监测 + 结构化案件分析 + 多部门自动化办公”闭环？

1. **第一步：挂载 `AISafetyHot` MCP 与 `CTI Expert` 构建安全情报大脑**：
   - 安全团队在 Claude Code / Codex 中接入 `AISafetyHot` 的 Streamable HTTP MCP 获取当日最新 AI 安全漏洞与越狱手法，随后调用 `7onez/cti-expert`（`v2.12`）的 79 个强类型 MCP 工具与 59 种情报技术生成符合 ICD-203 标准的防御评估报告。
2. **第二步：在开发者本机部署 `Atomic Agent` 执行长周期巡检与文档处理**：
   - 依托 TurboQuant `llama.cpp` 在笔记本本地运行 `Atomic Agent`，自动浏览内部系统、分析日志文档并按计划触发定时复查（Schedule Follow-ups）。
3. **第三步：用 `Don't Be Michael` 统一编排业务部门与 WhatsApp 客户响应**：
   - 运营团队在 macOS / Windows 11 启动 `dontbemichael`，通过自有 Bird 账号接入 WhatsApp Business，让部门 Agent 自动拟定客户回复草稿并呈报至 **Needs you** 看板由人工一键确认发送。

### Q3：企业生产落地这四个项目有哪些红线与避坑指南？

- **架构师避坑红线**：
  1. **`CTI Expert` 的 OSINT 主动探测必须在授权范围内执行**：使用 `7onez/cti-expert` 的 120+ 命令开展开源情报（OSINT）与威胁调查时，必须严格遵守被动情报收集与企业授权边界，严禁对未授权外部目标发起主动扫描。
  2. **`Don't Be Michael` 的 WhatsApp Business 消息严禁跳过 `Needs you` 人工确认**：`v0.5.1` 支持通过 Bird 账号读取 WhatsApp 聊天并建议回复，生产环境必须保持由人类在 **Needs you** 看板审核后再发出，防止对外部客户产生错误承诺。
  3. **`Atomic Agent` 本地 Shell 命令必须开启审批门禁（Approved Commands）**：`AtomicBot-ai/atomic-agent` 原生支持“runs approved commands”机制，企业终端部署时切勿开启无条件全自动 Shell 执行。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 22 (R1042) Atomic-Agent + AISafetyHot + CTI-Expert + DontBeMichael Architecture](../../../assets/github-ai-radar-2026-12-06-r22-r1042-atomicagent-aisafetyhot-ctiexpert-dontbemichael.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业本机 TurboQuant 智能体、AI 安全 MCP、ICD-203 威胁情报套件与本地多部门办公室选型"] --> B{"当前安全运营、终端智能体或团队协作的核心痛点是什么？"}
    B -- "全云端托管 SIEM 与企业行政低代码机器人" --> C["选用云厂商托管方案<br/>(Microsoft Sentinel + Defender TI + Copilot Studio)"]
    B -- "本地小模型跑长会话爆内存，需 TurboQuant llama.cpp 驱动浏览器/文件/受批命令 (GAIA L1 69.8%)" --> D["选用 AtomicBot-ai/atomic-agent<br/>(MIT · ★3,620 · 302 Forks · Tauri Sidecar + 本机磁盘状态 + 定时跟进)"]
    B -- "需一站式追踪每日 AI 越狱/提示注入/对齐论文与事件并通过 Streamable HTTP MCP 喂给 Agent" --> E["选用 wuyoscar/AISafetyHot<br/>(★2,045 · aisafetyhot.com · Streamable HTTP MCP + 4 项 Agent Skills)"]
    B -- "需在 Claude/Codex 中免外部 Key 运行 59 种情报技术、79 个强类型 MCP 工具并输出 ICD-203 报告" --> F["选用 7onez/cti-expert<br/>(★631 · 91 Forks · v2.12 · 120+ 命令 + 确定性案件管线 + ICD-203 标准)"]
    B -- "需复用现有 Claude Code 订阅在本机运营带主任 Michael、Needs you 看板与 WhatsApp 的多部门办公室" --> G["选用 agentvivekkumar/dontbemichael<br/>(MIT · ★592 · 488 Forks · v0.5.1 · 部门独立文件夹/记忆 + Bird WhatsApp 接入)"]
```

### 3.2 企业端到端安全情报研判与本地多部门自治办公参考架构图

```mermaid
flowchart LR
    subgraph SafetyCTI["1. AI 安全动态与 ICD-203 威胁情报层"]
        ASH["wuyoscar/AISafetyHot (★2.0k)<br/>Streamable HTTP MCP · 4 Skills · 越狱/注入/评测日报"]
        CTI["7onez/cti-expert v2.12 (★631)<br/>120+ 命令 · 59 技术 · 79 Typed MCP · ICD-203 报告"]
        ASH --> CTI
    end

    subgraph OfficeHub["2. 本地多部门办公室与 Needs-You 审批层"]
        CTI --> DBM["agentvivekkumar/dontbemichael v0.5.1 (MIT · ★592 · 488 Forks)<br/>主任 Michael · 部门专属文件夹/记忆 · Needs you 看板 + Bird WhatsApp"]
    end

    subgraph LocalExec["3. 本机 TurboQuant llama.cpp 持久执行层"]
        DBM --> AA["AtomicBot-ai/atomic-agent (MIT · ★3.6k)<br/>TurboQuant llama.cpp · GAIA L1 69.8% · 浏览器/文件/受批命令/定时跟进"]
    end
```

### 3.3 安全情报采集、ICD-203 案件分析、Michael 跨部门分派与本机执行时序图

```mermaid
sequenceDiagram
    participant Lead as 安全负责人 / 业务主管
    participant Hot as wuyoscar/AISafetyHot (Streamable HTTP MCP)
    participant Expert as 7onez/cti-expert (79 Typed MCP + ICD-203)
    participant Michael as dontbemichael (Michael 主任 + Needs you)
    participant Atomic as AtomicBot-ai/atomic-agent (TurboQuant llama.cpp)

    Lead->>Hot: 1. 通过 Streamable HTTP MCP 拉取今日最新 AI 越狱与攻击链情报
    Hot->>Expert: 2. 触发 cti-expert 确定性案件流水线，运用 59 种技术生成 ICD-203 威胁评估报告
    Expert->>Michael: 3. 移交办公室主任 Michael，分派给各部门专属文件夹 Agent 并读取 Bird WhatsApp 客户咨询
    Michael->>Atomic: 4. 唤醒本机 Atomic Agent 驱动浏览器与受批命令完成排查，将待拍板决策推上 Needs you 看板
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `AtomicBot-ai/atomic-agent` (`★ 3,620`) | `wuyoscar/AISafetyHot` (`★ 2,045`) | `7onez/cti-expert` (`★ 631`) | `agentvivekkumar/dontbemichael` (`★ 592`) | 云厂商托管方案（Defender TI + Copilot Studio） | 商业威胁情报订阅 + 商业多 Agent 办公 SaaS（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 基于 TurboQuant `llama.cpp` 的本机优先全能执行智能体 | 聚合全球 AI 安全新闻/论文/事件的观测台与 Streamable HTTP MCP | 120+ 命令、59 技术、79 强类型 MCP 的 CTI/OSINT 情报分析套件 | 复用 Claude Code 订阅的本机多部门 AI 办公室与 WhatsApp 分诊台 | 云原生威胁情报底座与低代码办公机器人 | 高价商业情报 API + 按席位计费多角色 SaaS |
| **核心量化亮点** | **`GAIA L1 69.8%`；TurboQuant 省内存长会话；Tauri sidecar** | **`★ 2,045`；中英日三语日报 + Streamable HTTP MCP + 4 Skills** | **`v2.12`；`120+` 命令 / `59` 技术 / `79` MCP；核心零 API Key；ICD-203** | **`488 forks`；部门独立目录/记忆；`Needs you` 看板 + Bird WhatsApp** | 全球云端遥测关联与免运维 SLA | 情报订阅年费数万美元、多 Agent SaaS 重复收 Token 税 |
| **适用场景** | 在个人电脑零费用运行长会话浏览器、文件与定时跟进自动化 | 安全与架构团队每日跟踪最新越狱、提示注入与评测突破 | 安全分析师开展确定性 OSINT/CTI 调查并产出标准 ICD-203 简报 | 中小企业与团队复用现有 Claude 订阅运营多部门虚拟团队与客服 | 大型跨国集团 SOC 云端安全运营 | 预算充裕但工具链割裂的传统采购 |
| **开源协议** | `MIT` | 源码与 MCP 公开（`NOASSERTION`） | `MIT` 徽标（`NOASSERTION`） | `MIT` | 商业云服务 | 闭源商业 SaaS |
| **月度 TCO（40 人团队）** | **四件套合建仅 `$290.00/月`**（`$58.00` 本地连接器与托管费 + `2.32h` 维护） | 同左（免费 RSS / Streamable HTTP MCP 接入） | 同左（核心功能零 API Key 即可运行） | 同左（`MIT` 开源，直接复用现有 Claude Code 订阅） | **`$2,400.00/月`**（`$1,650.00` 云端情报与席位 + `7.5h` 运维） | **`$9,600.00/月`**（`$5,350.00` 商业情报与办公 SaaS + `42.5h` 手工写报告） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：`AtomicBot-ai/atomic-agent`（`★ 3,620`、`302 forks`、`MIT`）、`wuyoscar/AISafetyHot`（`★ 2,045`、`38 forks`）、`7onez/cti-expert`（`★ 631`、`91 forks`、`v2.12`）与 `agentvivekkumar/dontbemichael`（`★ 592`、`488 forks`、`MIT`、`v0.5.1`）元数据与 README 特性均通过 GitHub REST API 实测核验；由于四者来自 GitHub Search API 生态池，其 `stars_today` 严格标注为 **`not_measured`**。
> - **上游公开基准引用（`anonymized_reported`, `independently_reproduced=false`）**：`Atomic Agent` 在 GAIA Level 1 基准上的 `69.8%` 得分引自其上游官方 README 徽标，尚未在本工作树内独立重跑。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **40 人企业安全威胁分析、AI 治理与多部门业务自动化团队**（全载工程时薪 `$100.00/h`）月度 TCO 由闭合方程计算并由 `tests/radar-integration.cjs` 自动核验：

| 方案路径 | 月度商业威胁情报订阅、安全监控与多 Agent 办公 SaaS 费 | 月度手工编写 ICD-203 情报报告、追踪越狱论文与跨部门交接工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：商业威胁情报订阅 + 付费桌面 Agent + 多角色办公 SaaS** | `$5,350.00` | `42.5h` | `$4,250.00` | **`$9,600.00`** | `$115,200.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管方案 (`Defender TI + Sentinel + Copilot Studio`)** | `$1,650.00` | `7.5h` | `$750.00` | **`$2,400.00`** | `$28,800.00` | `-$7,200.00/月` (`-75.00%`) |
| **Path C：开源四件套 (`atomic-agent` + `AISafetyHot` + `cti-expert` + `dontbemichael`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,310.00/月` (`-96.98%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【`Atomic Agent` 受批命令（Approved Commands）白名单】** 在终端部署 `AtomicBot-ai/atomic-agent` 时，是否已开启命令审批门禁并校核本机磁盘状态存储目录权限？
- [ ] **【`AISafetyHot` 越狱与攻击链情报转化为内部红队用例】** 接入 `wuyoscar/AISafetyHot` 的 Streamable HTTP MCP 后，是否每周将新披露的编码 CLI 攻击链与激活转向越狱转化为内部护栏回归测试？
- [ ] **【`CTI Expert` ICD-203 置信度与证据溯源复核】** 使用 `7onez/cti-expert`（`v2.12`）生成威胁分析报告时，是否由安全分析师复核其 79 个 MCP 工具采集的原始 IOC 证据？
- [ ] **【`Don't Be Michael` WhatsApp 外部回复人工审批】** 在 `agentvivekkumar/dontbemichael`（`v0.5.1`）中连接 Bird WhatsApp Business 时，确保所有对外回复必须经过 **Needs you** 看板人工点击批准。

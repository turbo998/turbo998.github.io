# 全硬件跨平台大模型推理引擎（`Niko1221/Strata`）、Apple Silicon 二级 SSD 缓存连续批处理服务（`jundot/omlx`）、零席位税自托管 WhatsApp AI CRM（`ArnasDon/wacrm`）及自主红队攻防验证智能体（`BitterSecurity/Decepticon`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 2026-12-06 Night Round 2 / 累计第 1,022 轮 `R1022`）
> **覆盖项目**：[`Niko1221/Strata`](https://github.com/Niko1221/Strata)（今日日榜 **`#1`**、**`+1,171 ★ today`**、总星 **`★ 53,072`**、`6,107 forks`、`MIT`、C++：支持 Intel、AMD、NVIDIA 与 Apple 全系消费级硬件的一键跨平台本地推理引擎，提供面向 `6–32 GiB` 显存的 `Strata Compact / Balanced / Ultra` 与面向 `64–128 GiB` 系统内存混跑的 `SQ-64 / SQ-96 / SQ-128` 预调优模型包，覆盖 `Qwen4-35B-A3B`、`Qwen3.8-Flash-Next` 与 `Tencent Hy4-Flash`）· [`jundot/omlx`](https://github.com/jundot/omlx)（今日日榜 **`#4`**、**`+307 ★ today`**、总星 **`★ 24,651`**、`2,374 forks`、`Apache-2.0`、Python：专为 Apple Silicon `M1–M5` 打造的连续批处理与**热内存 + 冷 NVMe SSD 二级分层 KV 缓存**推理服务器，内置原生自定义 Metal 算子使 `GLM-5.2` 融合 DSA 预填充提速 **`~30×`**［在 M3 Ultra 上实测 **`845 tok/s` vs `~29 tok/s`** 通用回退路径］，支持菜单栏常驻管理与 MCP Server 扩展）· [`ArnasDon/wacrm`](https://github.com/ArnasDon/wacrm)（今日日榜 **`#11`**、**`+357 ★ today`**、总星 **`★ 3,459`**、**`7,400 forks`**、`MIT`、TypeScript：基于 **Next.js 16 + Supabase PostgreSQL/`pgvector`** 与官方 WhatsApp Business Cloud API 的零席位费自托管私域 CRM，内置多人共享收件箱、Kanban 销售漏斗、Meta 模板群发、可视化无代码自动化、加密 BYOK 的 **AI Reply Assistant**［支持全文+`pgvector` 混合 RAG 与单会话自动回复上限后平滑转人工］及 `/api/v1` 开放接口）· [`BitterSecurity/Decepticon`](https://github.com/BitterSecurity/Decepticon)（今日日榜 **`#12`**、**`+73 ★ today`**、总星 **`★ 7,550`**、`1,515 forks`、`Apache-2.0`、Python：基于 `LangGraph + Neo4j + PostgreSQL + LiteLLM + 隔离沙箱` 并按需拉起 `BloodHound CE` AD 域攻击路径分析、`Sliver C2` 与 `Ghidra` 逆向模块的企业级自主红队渗透测试智能体）
> **核心场景**：企业在构建私有化边缘 AI 算力池、海外私域客户运营与常态化安全红蓝对抗时，常遇到四大架构难题：**① 办公终端与分支门店存在 Intel/AMD/NVIDIA/Mac 异构硬件碎片化，难以统一分发 35B 级主力大模型；② 研发团队使用本地 Mac Studio 跑 Claude Code 等多智能体时，上下文中间微调即触发全量 KV Cache 重算；③ 商业 WhatsApp CRM（Kommo、Trengo、respond.io、WATI）按坐席与 AI 回复条数双重高额收费且客户数据托管在第三方云；④ 传统人工渗透测试周期长、按次收费昂贵，缺乏持续验证内网 AD 域与二进制漏洞的自动化红队工具**。本文给出四层集成参考架构、横向选型矩阵与 40 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要在企业内部异构 PC 工作站（6–32 GiB 独显或 64–128 GiB 内存配 8 GiB 入门显卡）上一键统一部署 `Qwen4-35B-A3B` 与 `Hy4-Flash` 等本地大模型** ➔ 选 **[`Niko1221/Strata`](https://github.com/Niko1221/Strata)（日榜 `#1`，`+1,171 ★ today`，`★ 53,072`，`MIT`）**。
   - **通俗原理**：传统部署本地模型要自己折腾 CUDA 版本、量化格式和显存溢出。`Strata` 把模型按硬件档位预先封装成 `Compact (11.49 GB)`、`Balanced (22.64 GB)`、`Ultra (28.08 GB)` 以及专门吃大系统内存的 `SQ-64 / SQ-96 / SQ-128` 规格，横跨 Intel、AMD、NVIDIA 和 Apple 硬件一键启动，无需注册账号即可供桌面与编程工具调用。
2. **需要在 Apple Silicon（Mac Studio / Mac mini M3/M4/M5）上为多位工程师或编码智能体提供高吞吐、跨会话持久化 KV Cache 的本地推理服务** ➔ 选 **[`jundot/omlx`](https://github.com/jundot/omlx)（日榜 `#4`，`+307 ★ today`，`★ 24,651`，`Apache-2.0`）**。
   - **通俗原理**：普通本地推理服务一旦在对话中途修改提示词，历史上下文就得从头算一遍。`oMLX` 首创**热统一内存 + 冷 SSD 二级分层 KV 缓存**与连续批处理（Continuous Batching），哪怕中途改上下文也能直接复用 SSD 里的历史 KV 块；配合原生自定义 Metal 内核，在 M3 Ultra 上跑 `GLM-5.2` 融合 DSA 预填充高达 **`845 tok/s`**（比无内核回退路径 `~29 tok/s` 快 **`~30×`**）。
3. **需要搭建一套数据 100% 落在自有 Supabase/PostgreSQL、零坐席费、内置混合 RAG 知识库与人机协同转接的 WhatsApp 销售与客服 CRM** ➔ 选 **[`ArnasDon/wacrm`](https://github.com/ArnasDon/wacrm)（日榜 `#11`，`+357 ★ today`，`★ 3,459`，`7,400 forks`，`MIT`）**。
   - **通俗原理**：直连官方 WhatsApp Business Cloud API，开箱自带多人共享收件箱、Kanban 销售漏斗、无代码触发器与加密自带 Key（OpenAI / Anthropic / 本地端点）的 **AI Reply Assistant**；支持结合企业 FAQ 知识库（PostgreSQL 全文 + `pgvector` 语义检索）自动应答，并在达到单会话自动回复上限后平滑转交人工坐席。
4. **需要在企业隔离靶场中开展常态化自动化红队演练，验证 Active Directory 域控提权路径与二进制漏洞利用链** ➔ 选 **[`BitterSecurity/Decepticon`](https://github.com/BitterSecurity/Decepticon)（日榜 `#12`，`+73 ★ today`，`★ 7,550`，`1,515 forks`，`Apache-2.0`）**。
   - **通俗原理**：绝非只会跑 `nmap` 生成套话报告的玩具脚本。`Decepticon` 通过 Docker Compose 编排 `LangGraph + Neo4j + PostgreSQL + LiteLLM` 核心栈，并按需调度 **BloodHound CE**（AD 域权限图谱）、**Sliver C2** 与 **REA/Ghidra**（逆向分析）三大专业安全载荷，实现闭环自主红队验证。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源端边推理与业务攻防四件套（Path C）vs 云厂商托管 PaaS（Azure AI Foundry + Azure Communication Services + Microsoft Defender Exposure Management，Path B）vs 商业按坐席 SaaS 方案（Path A）怎么选？

- **四层开源端边推理、私域 CRM 与自动化红队架构（Path C）**：
  1. **跨厂商异构终端推理层 ➔ `Niko1221/Strata`**：在 Windows/Linux 办公终端与边缘服务器上通过 `Compact/Balanced/Ultra` 及 `SQ-64/96/128` 规格运行 `Qwen4-35B-A3B` 与 `Hy4-Flash`。
  2. **Apple Silicon 高密连续批处理与二级 KV 缓存层 ➔ `jundot/omlx`**：在 Mac Studio 算力节点上通过自定义 Metal 内核（`845 tok/s` 预填充）与内存+SSD 二级 KV 缓存，同时向研发 Agent 与内部应用暴露高吞吐本地模型服务。
  3. **零席位税私域客户运营与混合 RAG 交互层 ➔ `ArnasDon/wacrm`**：基于 Next.js 16 + Supabase `pgvector` 承载官方 WhatsApp Cloud API 客户会话、Kanban 商机漏斗与受控自动回复（到达阈值自动转人工）。
  4. **图谱驱动自主红队安全演练层 ➔ `BitterSecurity/Decepticon`**：通过 `LiteLLM` 接入本地 `Strata / oMLX` 或云端模型，在受控靶场中联动 `Neo4j`、`BloodHound CE` 与 `Ghidra` 开展上线前持续渗透验证。
- **何时选云厂商托管 PaaS（Path B）？**
  - 若企业不采购本地 GPU/Mac Studio 硬件，且希望在全球多区域享受弹性 SLA、企业级全渠道联络中心与云原生安全态势管理，首选 **Azure AI Foundry + ACS + Defender**（40 人团队月均 TCO 约 `$2,380.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当企业拥有**存量 Windows/Linux PC 与 Apple Silicon 办公设备、海外 WhatsApp 销售团队受困于高昂坐席费、且安全团队需要在内网隔离环境中高频开展零数据外泄的自动化红队演练**时，Path C 可将 40 人团队月度总成本从商业 SaaS 方案（Path A）的 `$9,400.00/月` 降至 **`$290.00/月`**（净省 **`$9,110.00/月`**，降幅 **`96.91%`**）。

### Q2：如何将这四个项目嵌入企业现有的私域营销与研发安全流水线？

1. **第一步：构建企业内部混合本地模型推理池（`Strata` + `oMLX`）**：
   - 在 x86/NVIDIA/AMD 工作站上部署 `Niko1221/Strata`（按显存/内存自动匹配 `Strata Balanced` 或 `SQ-64` 包），在 Apple Silicon 节点上通过官方 `.dmg` 或 `brew install jundot/omlx/omlx --with-custom-kernel` 启动带原生 Metal 算子的 `oMLX` 服务，统一向上游暴露 OpenAI 兼容接口。
2. **第二步：部署自托管 `wacrm` 赋能私域销售与客服闭环**：
   - 使用 Next.js 16 + 自托管 Supabase（PostgreSQL + `pgvector`）部署 `ArnasDon/wacrm`，绑定企业官方 WhatsApp Business Cloud API 账号；导入产品手册与退换货政策构建混合检索知识库，设置 AI 自动回复轮次上限（如 3 轮未解决即自动转入共享收件箱由人工销售接管）。
3. **第三步：在预发布隔离网段运行 `Decepticon` 自动化红队回归**：
   - 每次重大版本发布前，在隔离 Docker 网络中启动 `BitterSecurity/Decepticon`，通过 `LiteLLM` 路由至内部推理池，针对测试环境 API、容器边界与模拟 AD 域执行自动化渗透路径推演，并将发现的可复现漏洞通过 `/api/v1` 推送至研发工单池。

### Q3：企业生产落地这四个项目有哪些红线与避坑指南？

- **架构师避坑红线**：
  1. **`oMLX` 必须启用预编译或完整 Xcode Metal 工具链自定义内核**：`jundot/omlx` 官方文档明确警示，运行 `GLM-5.2`、`MiniMax M3` 与 `Qwen3.5` 时若缺失原生自定义 Metal 内核（例如仅安装 Command Line Tools 而未安装 `MetalToolchain` 或直接使用 `pip install -e .`），系统会静默回退至极慢的通用路径（在 M3 Ultra 上预填充从 **`845 tok/s` 暴跌至 `~29 tok/s`**，慢 `30×` 且内存占用激增）；生产部署务必使用预编译官方 `.dmg` 或执行 `xcodebuild -downloadComponent MetalToolchain` 后再编译。
  2. **`wacrm` 必须严格遵守 Meta 官方模板与单会话自动回复上限**：WhatsApp Business Cloud API 对 24 小时客服窗口外的触达强制要求使用 Meta 预审通过的模板（Broadcast Templates）；同时务必在 `wacrm` 中开启单会话 AI 自动回复上限（Per-Conversation Cap），防止面对恶意套话或复杂客诉时陷入无限自动回复死循环。
  3. **`Decepticon` 严禁在未授权生产网段直接开启主动攻击载荷**：`BitterSecurity/Decepticon` 集成了 `Sliver C2`、`BloodHound CE` 与自动化漏洞利用沙箱，必须仅在获得明确书面授权的隔离靶场或预发布演练 VPC 中运行，并在宿主机防火墙层面封锁对公网非授权目标的出站扫描。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 2 (R1022) Strata + oMLX + wacrm + Decepticon Architecture](../../../assets/github-ai-radar-2026-12-06-r2-r1022-strata-omlx-wacrm-decepticon.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业端边异构推理、Apple Silicon 缓存批处理、私域 CRM 与红队智能体选型"] --> B{"当前业务与基础设施的核心诉求是什么？"}
    B -- "全云端零硬件托管，追求全球弹性 SLA 与 M365/Entra 原生打通" --> C["选用云厂商托管 PaaS<br/>(Azure AI Foundry + ACS + Defender Exposure Management)"]
    B -- "需要在 Intel/AMD/NVIDIA/Mac 异构终端上一键跑 35B 大模型" --> D["选用 Niko1221/Strata<br/>(MIT · 日榜#1 +1,171★ · ★53,072 · Compact/Balanced/Ultra + SQ 内存包)"]
    B -- "Mac Studio 跑编码/业务 Agent 时上下文变更导致 KV Cache 反复重算" --> E["选用 jundot/omlx<br/>(Apache-2.0 · 日榜#4 +307★ · ★24,651 · 内存+SSD二级KV缓存 + 845 tok/s Metal内核)"]
    B -- "商业 WhatsApp CRM 按坐席与消息高额收费，需自托管混合 RAG 客服与漏斗" --> F["选用 ArnasDon/wacrm<br/>(MIT · 日榜#11 +357★ · 7,400 Forks · Next.js 16 + Supabase pgvector 零席位税)"]
    B -- "需要结合知识图谱、AD 域控分析与逆向工程开展自动化红队演练" --> G["选用 BitterSecurity/Decepticon<br/>(Apache-2.0 · 日榜#12 +73★ · ★7,550 · LangGraph + Neo4j + BloodHound/Ghidra)"]
```

### 3.2 企业端到端异构推理底座、WhatsApp 私域 CRM 与红队验证参考架构图

```mermaid
flowchart LR
    subgraph EdgePool["1. 跨平台异构本地推理池"]
        ST["Niko1221/Strata (MIT · +1,171★ today)<br/>Intel/AMD/NVIDIA/Mac · Qwen4-35B & Hy4-Flash"]
        OM["jundot/omlx (Apache-2.0 · +307★ today)<br/>Apple Silicon 连续批处理 · 内存+SSD 二级 KV 缓存 · 845 tok/s"]
    end

    subgraph BizApp["2. 零席位税私域销售与客服层"]
        ST --> WA["ArnasDon/wacrm (MIT · +357★ today · 7.4k Forks)<br/>WhatsApp Cloud API · 共享收件箱 + pgvector RAG + 自动转人工"]
        OM --> WA
    end

    subgraph SecRed["3. 自主红队攻防演练层"]
        ST --> DC["BitterSecurity/Decepticon (Apache-2.0 · +73★ today)<br/>LangGraph + Neo4j · BloodHound CE + Sliver C2 + Ghidra"]
        OM --> DC
    end
```

### 3.3 私域客户混合 RAG 应答、二级 SSD KV 缓存复用与安全验证时序图

```mermaid
sequenceDiagram
    participant Cust as WhatsApp 客户 / 安全工程师
    participant CRM as ArnasDon/wacrm (Next.js 16 + Supabase)
    participant OMLX as jundot/omlx (Hot RAM + Cold SSD KV Cache)
    participant Strata as Niko1221/Strata (SQ-64 / Balanced Runtime)
    participant Red as BitterSecurity/Decepticon (Red Team Sandbox)

    Cust->>CRM: 1. 发送产品询价或售后问题 (Official WhatsApp Business Cloud API)
    CRM->>CRM: 2. 检索 Supabase 全文 + pgvector 知识库，检查单会话自动回复计数 (< Cap)
    CRM->>OMLX: 3. 请求生成回复，命中 oMLX 内存/SSD 二级持久化 KV Cache
    OMLX-->>CRM: 4. 原生 Metal 融合算子 (845 tok/s 预填充) 极速返回精准回复 (超阈值则转人工坐席)
    Cust->>Red: 5. 触发预发布环境自动化红队验证 (decepticon CLI)
    Red->>Strata: 6. 通过 LiteLLM 调用本地 Strata 35B 模型规划渗透路径并驱动 BloodHound/Ghidra
    Red-->>Cust: 7. 在 Neo4j 中记录完整攻击图谱与可复现修复建议
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `Niko1221/Strata` (`★ 53,072`) | `jundot/omlx` (`★ 24,651`) | `ArnasDon/wacrm` (`★ 3,459` / `7.4k Forks`) | `BitterSecurity/Decepticon` (`★ 7,550`) | 云厂商托管 PaaS（Azure AI Foundry + ACS + Defender） | 商业按坐席 CRM SaaS + 外部渗透服务（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 跨 Intel/AMD/NVIDIA/Apple 全硬件一键本地推理引擎 | Apple Silicon 连续批处理与内存+SSD 二级 KV 缓存服务 | 基于 Next.js 16 + Supabase 的自托管 WhatsApp AI CRM | 基于 LangGraph + Neo4j 的自主红队攻防智能体 | 云端全托管大模型推理、全渠道通信与暴露面管理 | 商业 WhatsApp SaaS（Kommo/WATI）+ 按 Token 云 API |
| **核心量化亮点** | **`+1,171 ★ today`；支持 `6 GiB` 显存起跑 `35B` 模型与 `SQ-64/96/128` 混跑** | **`+307 ★ today`；自定义 Metal 算子提速 `~30×`（`845` vs `~29 tok/s`）** | **`+357 ★ today`、`7,400 forks`；零坐席费 + `pgvector` 混合 RAG + `/api/v1`** | **`+73 ★ today`；按需调度 `BloodHound CE`、`Sliver C2` 与 `Ghidra`** | 免本地硬件采购、全球高可用 SLA、企业合规认证 | 按坐席 `$49–$199/月` + AI 附加费，长上下文反复重算贵 |
| **适用场景** | 企业异构办公 PC、边缘服务器本地部署代码/多模态模型 | Mac Studio / MacBook 研发集群共享推理与长上下文编码 | 跨境私域销售漏斗、共享客服收件箱、模板群发与 AI 导购 | 隔离靶场持续渗透测试、AD 域控路径审计与二进制漏洞复现 | 大型跨国企业全云端客户联络中心与云原生安全运营 | 无专职技术团队的小微商户 |
| **开源协议** | `MIT` | `Apache-2.0` | `MIT` | `Apache-2.0` | 商业云服务 | 闭源商业 SaaS |
| **月度 TCO（40 人团队）** | **四件套合建仅 `$290.00/月`**（`$58.00` 数据库与容器托管 + `2.32h` 维护） | 同左（复用现有 Mac / PC 硬件，SSD 缓存大幅降延迟） | 同左（零坐席税，仅付官方 WhatsApp 基础通道费） | 同左（Docker Compose 本地靶场一键按需拉起） | **`$2,380.00/月`**（`$1,600.00` 云资源 + `7.8h` 运维） | **`$9,400.00/月`**（`$5,200.00` 商业订阅/API + `42.0h` 人工排障） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：本轮四大主角全部位列今日 GitHub Trending 主日榜——`Niko1221/Strata`（日榜 `#1`，`+1,171 ★ today`，DOM `53,013★` / API `53,072★`）、`jundot/omlx`（日榜 `#4`，`+307 ★ today`，DOM `24,643★` / API `24,651★`）、`ArnasDon/wacrm`（日榜 `#11`，`+357 ★ today`，DOM `3,455★` / API `3,459★`，`7,400 forks`）、`BitterSecurity/Decepticon`（日榜 `#12`，`+73 ★ today`，DOM `7,540★` / API `7,550★`），均直接封存于 [`evidence/trending-daily-2026-12-06-raw.html`](../evidence/trending-daily-2026-12-06-raw.html)（LF `sha256: 73949daf1ffd8738bcd22422a56ce7bb2b458ad7e4138491f7a5e488ed477084`）；赛道 B 新仓的 `stars_today` 严格标注为 **`not_measured`**。
> - **上游公开报告指标（`anonymized_reported`, `independently_reproduced=false`）**：`Niko1221/Strata` 的模型包体积（`11.49 GB / 22.64 GB / 28.08 GB`）与显存/内存需求表，以及 `jundot/omlx` 在 M3 Ultra 上运行 `GLM-5.2` 融合 DSA 预填充的 **`845 tok/s` vs `~29 tok/s`（`~30×` 提速）** 实测数据均引自上游官方文档。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **40 人企业边缘推理、私域运营与安全团队**（全载工程时薪 `$100.00/h`）月度 TCO 由闭合方程计算并由 `tests/radar-integration.cjs` 自动核验：

| 方案路径 | 月度软件坐席、云推理与工具订阅费 | 月度重复预填充等待、CRM 对接与安全验证工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：商业 WhatsApp CRM 按坐席 SaaS + 云端长上下文 API + 外部渗透工具** | `$5,200.00` | `42.0h` | `$4,200.00` | **`$9,400.00`** | `$112,800.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管 PaaS (`Azure AI Foundry + ACS + Defender`)** | `$1,600.00` | `7.8h` | `$780.00` | **`$2,380.00`** | `$28,560.00` | `-$7,020.00/月` (`-74.68%`) |
| **Path C：开源四件套 (`Strata` + `oMLX` + `wacrm` + `Decepticon`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,110.00/月` (`-96.91%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【异构终端模型包分级下发】** 部署 `Niko1221/Strata` 时，是否根据终端硬件配置精准下发模型包（`12 GiB` 独显下发 `11.49 GB Strata Compact`，`24 GiB` 独显下发 `22.64 GB Strata Balanced`，`64–128 GiB` 大内存工作站下发 `SQ-64 / SQ-96 / SQ-128`）？
- [ ] **【`oMLX` 原生 Metal 算子编译校验】** 在 Apple Silicon 节点部署 `jundot/omlx` 运行 `GLM-5.2`、`MiniMax M3` 或 `Qwen3.5` 时，是否确认使用官方预编译 `.dmg` 或已安装完整 Xcode `MetalToolchain`（避免静默退化到 `~29 tok/s` 的慢速路径）？
- [ ] **【SSD 二级 KV 缓存目录配额】** 是否为 `jundot/omlx` 的冷 SSD KV 缓存层配置了专用高速 NVMe 分区与容量上限淘汰策略，防止长期高并发会话占满系统盘？
- [ ] **【WhatsApp 自动回复上限与人工兜底】** 在 `ArnasDon/wacrm` 中启用 AI Reply Assistant 时，是否配置了单会话自动回复次数上限（Per-Conversation Cap）与敏感词触发人工坐席接管规则？
- [ ] **【红队演练沙箱网络强隔离】** 运行 `BitterSecurity/Decepticon` 及其 `BloodHound CE / Sliver C2 / Ghidra` 模块时，是否严格限制在获得书面授权的预发布隔离靶场 VLAN 内，并禁止向非授权网段发起扫描？

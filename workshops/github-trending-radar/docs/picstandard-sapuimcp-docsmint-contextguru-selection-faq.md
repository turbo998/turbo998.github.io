# 高危工具调用前强制验真溯源与意图契约的开放标准（`pic-standard/pic-standard`）、均值 `22s / $0.0053` 直读 SAP GUI/Fiori 控件增量的 MCP（`DidroAI/sap-ui-mcp`）、内置混合检索与 GraphRAG 的人机共读知识库 MCP（`HiAi-gg/docsmint`）及通过分离易变尾部与温热缓存立省 `15–35%` API 账单的 Go 上下文引擎（`rossoctl/context-guru`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 2026-12-06 Night Round 34 / 累计第 1,054 轮 `R1054`）
> **覆盖项目**：[`pic-standard/pic-standard`](https://github.com/pic-standard/pic-standard)（总星 **`★ 74`**、`48 forks`、`Apache-2.0`、Python、Sigstore+SSH 签名发布、OpenSSF 最佳实践认证、`DOI: 10.5281/zenodo.18725562`：**Provenance & Intent Contracts［PIC 溯源与意图契约］开放标准**，在智能体执行付款、导出敏感数据或删除资源等高危工具调用前增设加密核验门禁，强制声明行动意图、信源出处并用受信密钥校验支撑证据）· [`DidroAI/sap-ui-mcp`](https://github.com/DidroAI/sap-ui-mcp)（总星 **`★ 73`**、`17 forks`、`MIT`、TypeScript、`npm/sap-ui-automation` + Chrome 扩展：面向 **SAP GUI for HTML［Web GUI］、SAP Fiori 与 SAP GUI for Windows** 的 MCP Server、CLI 与 SDK，按 SAP 原生对象模型以**“每个控件一行（含 `ctxtVBAK-AUART` 等原生 ID、标签、值与可编辑态）+ 动作后仅发增量变化”**替代笨重的截图/HTML 猜测，在 104 次 Web GUI 实测中平均仅耗时 **`22 秒`、花费 `$0.0053`、消耗 `208k tokens`**［`anonymized_reported`, `independently_reproduced=false`］）· [`HiAi-gg/docsmint`](https://github.com/HiAi-gg/docsmint)（总星 **`★ 72`**、`6 forks`、`Apache-2.0`、TypeScript、已收录入官方 MCP Registry / Glama / HOL Registry：面向人类与 AI 智能体的开源知识库，基于 Bun 1.4 + TypeScript 6.x + Svelte 5.x 融合**富文本编辑、混合检索、GraphRAG 与 MCP/REST/SDK/CLI**，支持 Docker 自托管）· [`rossoctl/context-guru`](https://github.com/rossoctl/context-guru)（总星 **`★ 78`**、`26 forks`、`Apache-2.0`、Go `1.26`：跨供应商的智能体上下文优化网关，通过默认开启的**“分离系统提示词易变尾部 + 智能温热 Prompt Cache（省 `15–20%`）”**与可选的**“精简工具输出 + MCP/Skill 工具搜索 + 按需压缩（再省 `8–16%`）”**合计削减 **`15–35%` API 账单**［`anonymized_reported`, `independently_reproduced=false`］）
> **核心场景**：企业在让智能体自动化操作 SAP 销售订单（如 `VA01`）等核心前台界面、防范智能体因幻觉或间接提示注入误执行转账/删库、构建带实体关系的 GraphRAG 企业知识库，以及治理编码 Agent 高昂的 Prompt Cache 失效账单时，常面临四大痛点：**① 用传统视觉截图或原始 HTML DOM 让大模型操作 SAP Web GUI / Fiori，不仅找不准字段 ID，单次任务还要烧掉数分钟和大量视觉 Token；② 现有工具护栏只看工具名和参数格式，不验证“为什么调这个工具、证据从哪来、信源有没有经过受信密钥签名”；③ 许多编码 Agent 在系统提示词末尾塞入当前时间戳或动态状态，导致整段前缀 Prompt Cache 每轮全部失效；④ 传统文档库只有纯向量切片检索，缺少跨文档概念关联的 GraphRAG 与标准 MCP 接入**。本文给出四层集成架构、横向选型矩阵与 40 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要在智能体执行付款、敏感数据导出或资源删除前加一道密码学级验证闸门——强制核对“行动意图 + 决策信源 + 经受信密钥签名的支撑证据”** ➔ 选 **[`pic-standard/pic-standard`](https://github.com/pic-standard/pic-standard)（`★ 74`，`48 forks`，`Apache-2.0`）**。
   - **通俗原理**：发布包经 Sigstore + SSH 双重签名并获 OpenSSF 最佳实践徽标；在每次高影响工具调用前拦截提案，用企业自己的策略和受信公钥校验“输入信源 ➔ 证据 ➔ 意图”链条是否真实吻合，彻底阻断间接提示注入诱导的越权操作。
2. **需要让 Claude Code、Codex、Cursor 或 Copilot 直接看懂并操作 SAP GUI for HTML（Web GUI）、SAP Fiori 与 SAP GUI for Windows 界面（平均 `22 秒`、`$0.0053` 跑完一笔业务）** ➔ 选 **[`DidroAI/sap-ui-mcp`](https://github.com/DidroAI/sap-ui-mcp)（`★ 73`，`17 forks`，`MIT`）**。
   - **通俗原理**：不发模糊截图也不发几万行 HTML，而是直接读取 SAP 原生屏幕模型，给每个控件输出精简的一行（如 `ctxtVBAK-AUART field Order Type = "OR" (edit)`），且每次点击或填表后**只回传当前屏幕发生变化的增量行**。
3. **需要在不牺牲准确率的前提下，把 Claude Code 等智能体的 API 账单直接砍掉 `15–35%`（默认通过剥离系统提示词末尾易变内容并保持 Prompt Cache 温热即省 `15–20%`）** ➔ 选 **[`rossoctl/context-guru`](https://github.com/rossoctl/context-guru)（`★ 78`，`26 forks`，`Apache-2.0`）**。
   - **通俗原理**：基于 Go `1.26` 编写，遵循“Carry Less, Pay Less”双引擎设计——默认零损耗开启智能缓存管理（把动态变化的尾部从 System Prompt 剥离，保住前缀缓存命中率），并支持按需开启 MCP/Skill 工具按需搜索（省 `2–5%`）与折叠被取代的旧运行输出（省 `5–10%`）。
4. **需要一套 `Apache-2.0` 开源、可 Docker 自托管、同时服务人类编写与 AI 智能体检索（内置混合搜索 + GraphRAG + 官方 MCP Registry 认证接口）的现代知识库** ➔ 选 **[`HiAi-gg/docsmint`](https://github.com/HiAi-gg/docsmint)（`★ 72`，`6 forks`，`Apache-2.0`）**。
   - **通俗原理**：人类在 Svelte 5 富文本工作台里写操作手册与流程规范，后台自动构建混合检索与概念关联 GraphRAG，并通过 MCP、REST、SDK 或 CLI 同步开放给所有业务 Agent。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源 `PIC Standard` 意图契约门禁、`SAP UI MCP`、`DocsMint` GraphRAG 与 `context-guru` 省费网关四件套（Path C）vs 云厂商托管方案（SAP Build Process Automation + Azure AI Search + Azure API Management，Path B）vs 商业 SAP RPA 机器人 + 视觉/DOM 盲猜 + 无缓存全量 Token 消耗（Path A）怎么选？

- **四层开源缓存加速网关、GraphRAG 业务知识、PIC 密码学意图门禁与 SAP 原生屏幕自动化架构（Path C）**：
  1. **系统提示词缓存温热与上下文瘦身网关层 ➔ `rossoctl/context-guru`**：剥离易变尾部保住 Prompt Cache，并按需检索 MCP/Skill 工具，削减 `15–35%` API 成本。
  2. **业务 SOP 混合检索与 GraphRAG 知识底座层 ➔ `HiAi-gg/docsmint`**：通过 Docker 自托管与官方认证 MCP 向智能体提供标准业务规则与审批依据。
  3. **高危工具执行前溯源与意图契约校验层 ➔ `pic-standard/pic-standard`**：在写入 ERP、付款或删除资源前强制校验受信密钥签名的证据与意图契约。
  4. **SAP Web GUI / Fiori / Windows GUI 原生控件增量交互层 ➔ `DidroAI/sap-ui-mcp`**：以一行一控件 + 增量回传（均值 `22s / $0.0053`）高效驱动 SAP 前台事务（如 `VA01` 创建销售订单）。
- **何时选云厂商托管方案（Path B）？**
  - 若企业已全量采购 SAP Build Process Automation 商业机器人许可且仅执行固定无分支宏录制，首选 **SAP Build + Azure AI Search + APIM**（40 人团队月均 TCO 约 `$2,400.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当团队需要**让智能体以 `$0.0053`/次的高性价比直接操控 SAP GUI/Fiori 屏幕、用 PIC 密码学契约拦截无证据的高危操作、用 `context-guru` 自动省下 `15–35%` 的大模型 Token 账单，并免费自托管带 GraphRAG 的 MCP 知识库**时，Path C 可将 40 人团队月度总成本从商业 RPA 与全量 Token 消耗（Path A）的 `$9,600.00/月` 降至 **`$290.00/月`**（净省 **`$9,310.00/月`**，降幅 **`96.98%`**）。

### Q2：如何将这四个项目串成“SAP 业务自动化 + 密码学防呆审批 + 极致省 Token”全链路？

1. **第一步：所有 Agent 流量先过 `context-guru` 开启无损 Prompt Cache 保温**：
   - 为团队的 Claude Code 与业务 Agent 配置 `rossoctl/context-guru`（提供个人版与企业版安装路径），默认剥离 System Prompt 易变尾部并开启 MCP 工具按需搜索，立省 `15–35%` API 开支。
2. **第二步：从 `DocsMint` GraphRAG 检索业务规范并生成 `PIC` 意图契约**：
   - 智能体通过 `DocsMint MCP` 检索订单审核 SOP 与客户授信证据；在准备向 SAP 写入订单或触发付款前，由 `pic-standard` 核验该动作提案的信源签名与证据契合度。
3. **第三步：通过 `SAP UI MCP` 极速操控 SAP Web GUI / Fiori / Windows GUI**：
   - 验证通过后，智能体调用 `DidroAI/sap-ui-mcp` 读取事务码（如 `VA01`）原生控件列表，精准填写 `ctxtVBAK-AUART` 等可编辑字段并仅接收屏幕增量变更，22 秒内完成单据创建。

### Q3：企业生产落地这四个项目有哪些红线与避坑指南？

- **架构师避坑红线**：
  1. **所有涉及财务付款、主数据修改与敏感导出的 SAP 动作必须前置 `PIC Standard` 受信密钥校验**：严禁让智能体仅凭未签名的外部邮件或网页内容直接调用 `sap-ui-mcp` 提交订单；必须在工具执行前接入 `pic-standard` 门禁，确保每一笔高影响操作都绑定了经企业受信公钥签名的内部审批单据证据。
  2. **`context-guru` 生产部署应坚持“先开默认无损缓存优化（Pay Less），再按需评估内容裁剪（Carry Less）”**：`rossoctl/context-guru` 的核心设计优势在于默认只做不改内容的缓存对齐与温热（即可省 `15–20%`）；对于合规审计要求保留完整原始工具输出的场景，可仅开启默认的 Pay Less 模式而不启用摘要折叠。
  3. **`SAP UI MCP` 生产账号权限最小化**：为 `DidroAI/sap-ui-mcp` 分配的 SAP 登录账号应通过 SAP 角色权限（PFCG）严格限制其仅能访问授权事务码（如 `VA01`/`VA02`/`VA03`）。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 34 (R1054) PIC-Standard + SAP-UI-MCP + DocsMint + Context-Guru Architecture](../../../assets/github-ai-radar-2026-12-06-r34-r1054-picstandard-sapuimcp-docsmint-contextguru.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业 PIC 意图契约门禁、SAP GUI/Fiori MCP、DocsMint GraphRAG 与 Context-Guru 省费网关选型"] --> B{"当前企业 ERP 自动化、高危工具管控或 Token 成本治理的核心痛点是什么？"}
    B -- "固定无分支宏录制与商业云搜索" --> C["选用云厂商托管方案<br/>(SAP Build Process Automation + Azure AI Search)"]
    B -- "智能体调付款/删库/导出前缺乏硬证据核验，需基于受信密钥校验行动意图、信源与证据" --> D["选用 pic-standard/pic-standard<br/>(Apache-2.0 · ★74 · 48 Forks · Sigstore+SSH 签名 + OpenSSF 认证 + 意图证据门禁)"]
    B -- "截图/HTML 操作 SAP 慢且贵，需直读 SAP GUI/Web GUI/Fiori 原生控件模型并仅传增量 (22s / $0.0053)" --> E["选用 DidroAI/sap-ui-mcp<br/>(MIT · ★73 · npm sap-ui-automation + Chrome 扩展 · 104 次实测均值 22s / 208k tokens)"]
    B -- "需一套支持富文本、混合搜索、GraphRAG 且已入驻官方 MCP Registry 的 Apache-2.0 自托管知识库" --> F["选用 HiAi-gg/docsmint<br/>(Apache-2.0 · ★72 · Bun 1.4 + Svelte 5 · Docker 自托管 + MCP/REST/SDK/CLI)"]
    B -- "编码与业务 Agent 每轮系统提示词缓存失效账单太贵，需剥离易变尾部与温热缓存立省 15-35%" --> G["选用 rossoctl/context-guru<br/>(Apache-2.0 · ★78 · 26 Forks · Go 1.26 · 默认无损缓存优化 + 按需压缩)"]
```

### 3.2 企业端到端省 Token 网关、GraphRAG 知识、PIC 密码学门禁与 SAP UI 自动化参考架构图

```mermaid
flowchart LR
    subgraph CostGateway["1. 上下文缓存温热与瘦身层 (-15~35% 成本)"]
        CG["rossoctl/context-guru (Apache-2.0 · ★78 · Go 1.26)<br/>剥离易变尾部保住 Prompt Cache · MCP 工具搜索 · 折叠冗余输出"]
    end

    subgraph KnowledgePIC["2. GraphRAG 知识底座与 PIC 密码学意图门禁层"]
        CG --> DM["HiAi-gg/docsmint (Apache-2.0 · ★72)<br/>混合检索 + GraphRAG + 官方认证 MCP Server"]
        DM --> PIC["pic-standard/pic-standard (Apache-2.0 · ★74 · 48 Forks)<br/>Provenance & Intent Contracts · 受信密钥核验信源/证据/意图"]
    end

    subgraph SAPScreen["3. SAP GUI / Web GUI / Fiori 原生控件执行层"]
        PIC --> SAP["DidroAI/sap-ui-mcp (MIT · ★73)<br/>一行一控件 (ctxtVBAK-AUART) + 屏幕增量回传 · 均值 22s / $0.0053"]
    end
```

### 3.3 `context-guru` 缓存对齐、`DocsMint` 检索、`PIC Standard` 证据验签与 `SAP UI MCP` 录单时序图

```mermaid
sequenceDiagram
    participant User as 业务专员 / 自动化工程师
    participant Guru as rossoctl/context-guru (Go 缓存优化网关)
    participant Mint as HiAi-gg/docsmint (GraphRAG 知识库 MCP)
    participant PIC as pic-standard (溯源与意图契约门禁)
    participant SAP as DidroAI/sap-ui-mcp (SAP GUI/Fiori MCP)

    User->>Guru: 1. 发起 SAP 销售订单创建请求，context-guru 自动剥离易变尾部命中 Prompt Cache (省 15-35%)
    Guru->>Mint: 2. 通过 DocsMint MCP 检索客户授信规则与订单录入 SOP
    Mint->>PIC: 3. 提交高危写操作提案，PIC 校验受信密钥签名证据与行动意图契约完全匹配
    PIC->>SAP: 4. 放行调用 sap-ui-mcp 读取 VA01 原生控件行并仅回传屏幕增量，22 秒内完成录单
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `pic-standard/pic-standard` (`48 forks`) | `DidroAI/sap-ui-mcp` (`★ 73`) | `HiAi-gg/docsmint` (`★ 72`) | `rossoctl/context-guru` (`★ 78`) | 云厂商托管方案（SAP Build + Azure Search） | 商业 RPA + 截图盲猜 + 无缓存全价 Token（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 高影响工具调用前核验意图、信源与签名证据的开放标准与门禁 | 面向 SAP Web GUI、Fiori 与 Windows GUI 的原生控件增量 MCP | 集成富文本、混合搜索、GraphRAG 与 MCP 的开源知识库 | 通过智能缓存温热与上下文瘦身削减 `15–35%` 成本的 Go 网关 | 云端商业 RPA 与云端检索服务 | 昂贵 RPA 机器人席位 + 视觉截图慢速操作 SAP + 缓存频繁失效 |
| **核心量化亮点** | **`48 forks`；`Apache-2.0`；Sigstore+SSH 签名；OpenSSF 认证；Zenodo DOI** | **`MIT`；104 次实测平均 `22 秒`、`$0.0053`、`208k tokens`；仅发增量** | **`Apache-2.0`；收录于官方 MCP Registry / Glama / HOL；内置 GraphRAG** | **`26 forks`；Go `1.26`；默认开启缓存保温省 `15–20%`，总计省 `15–35%`** | 免本地部署，厂商商业支持 | 截图操作 SAP 动辄数分钟且易填错框、无证据门禁易误操作、API 账单失控 |
| **适用场景** | 金融付款、敏感数据导出、生产资源删除与 ERP 写操作的强制合规门禁 | 用 Claude Code/Codex/Cursor 交互式自动化 SAP GUI 与 Fiori 前台事务 | 为团队与 AI 智能体构建支持概念关联检索的私有 Docker 知识库 | 为个人与企业级 Claude Code 等编码/业务 Agent 降低 API 成本与延迟 | 固定流程的云端标准表单自动化 | 传统按坐席购买商业 RPA 与零散手工操作 |
| **开源协议** | `Apache-2.0` | `MIT` | `Apache-2.0` | `Apache-2.0` | 商业云服务 | 闭源商业 SaaS |
| **月度 TCO（40 人团队）** | **四件套合建仅 `$290.00/月`**（`$58.00` DocsMint/网关容器 + `2.32h` 维护） | 同左（`MIT` 开源且单次 SAP 任务仅需 `$0.0053` Token 费） | 同左（`Apache-2.0` Docker 自托管零席位费） | 同左（`Apache-2.0` 网关直接省下 `15–35%` 大模型账单） | **`$2,400.00/月`**（`$1,640.00` 云 RPA 与搜索 + `7.6h` 运维） | **`$9,600.00/月`**（`$5,350.00` 商业 RPA 与冗余 Token + `42.5h` 修定位器与对账） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：`pic-standard/pic-standard`（`★ 74`、`48 forks`、`Apache-2.0`）、`DidroAI/sap-ui-mcp`（`★ 73`、`17 forks`、`MIT`）、`HiAi-gg/docsmint`（`★ 72`、`6 forks`、`Apache-2.0`）与 `rossoctl/context-guru`（`★ 78`、`26 forks`、`Apache-2.0`）元数据与 README 特性均通过 GitHub REST API 实测核验；由于四者来自 GitHub Search API 生态池，其 `stars_today` 严格标注为 **`not_measured`**。
> - **上游公开基准引用（`anonymized_reported`, `independently_reproduced=false`）**：`DidroAI/sap-ui-mcp` 在 104 次匹配 Web GUI 运行中测得的平均 `22 秒`、`$0.0053` 与 `208k tokens` 数据，以及 `rossoctl/context-guru` 披露的 `15–35%` API 成本节省拆解（缓存管理 `15–20%`、按需压缩 `5–10%`、MCP/Skill 搜索 `2–5%`、精简工具输出 `~1%`）均引自各自上游官方 README，尚未在本工作树内独立重测。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **40 人企业 SAP 流程自动化、AI 安全治理与研发效能团队**（全载工程时薪 `$100.00/h`）月度 TCO 由闭合方程计算并由 `tests/radar-integration.cjs` 自动核验：

| 方案路径 | 月度商业 SAP RPA 席位、未优化 Token 账单与商业 Wiki 订阅费 | 月度修复截图/DOM 定位失败、排查缓存未命中与人工复核高危操作工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：商业 SAP RPA + 视觉/DOM 盲猜 + 无缓存全量 Token 账单** | `$5,350.00` | `42.5h` | `$4,250.00` | **`$9,600.00`** | `$115,200.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管方案 (`SAP Build + Azure AI Search + APIM`)** | `$1,640.00` | `7.6h` | `$760.00` | **`$2,400.00`** | `$28,800.00` | `-$7,200.00/月` (`-75.00%`) |
| **Path C：开源四件套 (`pic-standard` + `sap-ui-mcp` + `docsmint` + `context-guru`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,310.00/月` (`-96.98%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【`PIC Standard` 高危工具受信密钥签名与 Sigstore 校验】** 引入 `pic-standard/pic-standard` 时，是否已校验其 Sigstore+SSH 发布签名，并将所有付款、数据导出、删除与 ERP 写入工具强制置于 PIC 证据校验门禁之后？
- [ ] **【`SAP UI MCP` 最小事务码权限与增量屏幕核对】** 使用 `DidroAI/sap-ui-mcp` 操作 SAP Web GUI / Fiori / Windows GUI 时，是否使用专用受限 SAP 角色并在提交保存前核对屏幕控件值？
- [ ] **【`DocsMint` Docker 持久化与 GraphRAG 索引同步】** 自托管部署 `HiAi-gg/docsmint` 时，是否已配置文档库备份并通过 MCP 将最新业务 SOP 同步给前端 Agent？
- [ ] **【`context-guru` 默认缓存保温模式先行】** 在企业级 Claude Code 环境中部署 `rossoctl/context-guru` 时，建议先启用默认的无损缓存管理（剥离易变尾部保住 Prompt Cache），实测缓存命中率提升后再按需开启输出裁剪。
- [ ] **【100% 商业友好宽松开源协议】** 四大项目全部采用 `Apache-2.0`（`pic-standard`、`docsmint`、`context-guru`）或 `MIT`（`sap-ui-mcp`），企业可零法务障碍集成至核心生产架构。

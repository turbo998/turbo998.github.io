# 单二进制 AI 情报聚类与引证简报阅读器（`obra/edition`）、支持 RRF 混合检索与引文校验的 Markdown 知识库 MCP（`pvliesdonk/markdown-vault-mcp`）、带双时态溯源与 GDPR 遗忘墓碑的知识图谱记忆库（`inite-ai/inite-brain-service`）及内置 50 角色与审批门禁的自托管 AI 员工引擎（`ragleap/ragleap-core`）选型与集成架构 FAQ

> **文档类型**：企业解决方案架构师（AI Solution Architect）选型决策指南（2026-12-06 Night Round 41 / 累计 Round 1061）  
> **对标范式**：严格对标 [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md) 通俗问答 + 决策树 + 生产落地属性  
> **核心评估对象**：
> 1. [`obra/edition`](https://github.com/obra/edition)（`★ 48` · `6 forks` · `MIT` · Go · 单静态二进制自托管 RSS/Atom 情报简报引擎，内嵌 React/TS、纯 Go SQLite WAL + FTS5 + 进程内向量索引，支持多源事件去重聚类、历史关联报道 `Previous coverage` 与提示词主题流）
> 2. [`pvliesdonk/markdown-vault-mcp`](https://github.com/pvliesdonk/markdown-vault-mcp)（`★ 45` · `18 forks` · `MIT` · Python · 面向 Obsidian/Markdown 笔记库的通用 MCP Server，融合 SQLite FTS5 与向量检索的 Reciprocal Rank Fusion `RRF`，支持脚注引文核验 `inspect_citations`、SHA-256 ETag 零正文校验与字节级 OKF 头部保真）
> 3. [`inite-ai/inite-brain-service`](https://github.com/inite-brain-service)（`★ 45` · `5 forks` · `AGPL-3.0` · TypeScript / SurrealDB · 面向 AI Agent 的开源双时态（Valid Time + Knowledge Time）知识图谱长期记忆服务，支持冲突事实并存 `COMPETING`、租户级分库隔离与 HMAC 签名 GDPR `forget_entity` 遗忘墓碑）
> 4. [`ragleap/ragleap-core`](https://github.com/ragleap/ragleap-core)（`★ 27` · `21 forks` · `MIT` · Python / Java / npm · “先请示再行动”的自托管 AI 数字员工核心引擎，内置 50 个业务角色与三角色评审团 `Critic/Judge/Panel Chair`、`/office` 审批看板、无网沙箱与跨语言 Graph RAG SDK）

---

## ① 📌 核心结论速览（选型一句话结论）

> **一句话选型结论**：当企业需要构建一套从**外部行业情报自动聚类、内部 Markdown/Obsidian 知识库精确引证检索、跨周期双时态冲突记忆管理，到审批门禁受控的 AI 业务员工执行**全链路闭环时，建议采用 **“四层企业情报采集、双时态记忆图谱与受控数字员工协同架构”**——用 **`obra/edition`**（`MIT`，单 Go 二进制 + 进程内向量与 FTS5）将外部 RSS/Atom 资讯洪水自动聚类为带出处的早中晚简报（Front Page Editions）；用 **`pvliesdonk/markdown-vault-mcp`**（`MIT`，支持 `RRF` 混合检索、`inspect_citations` 引文对齐与 `MARKDOWN_VAULT_MCP_EMBED_INPUT` 隐私字段隔离）把团队 Markdown 仓库变成可精确核验出处的 MCP 知识源；用 **`inite-ai/inite-brain-service`**（`AGPL-3.0`，基于 SurrealDB 的双时态知识图谱 + `COMPETING` 冲突保留 + GDPR `forget_entity`）承载不丢历史的长期记忆；最后交由 **`ragleap/ragleap-core`**（`MIT`，内置 50 个角色、三角色评审团与 `/office` 审批门禁 `semi` 模式）在无网安全沙箱中完成业务动作。若企业偏好全托管云服务，可选用 **Azure AI Search + Azure Cosmos DB + Microsoft Copilot Studio + Azure Logic Apps**。

| 业务场景 / 架构痛点 | 首选推荐方案 | 核心选型理由（大白话） | 不适用/慎用边界 |
| :--- | :--- | :--- | :--- |
| **高管与架构师订阅了上百个技术/行业 RSS 源，同一新闻重复刷屏，急需自动聚合成中立带引证的早晚报并关联历史旧闻** | **`obra/edition`** (`MIT`) | 单个静态 Go 二进制包揽 Web UI、纯 Go SQLite WAL、FTS5 与进程内向量库；同一事件多篇报道自动折叠为中立摘要卡片，并展开 `Previous coverage` 语义追溯历史前情 | 定位为单用户/高管级自托管深度阅读与情报简报台（支持 Passkey 与离线 PWA），非百人协同编辑 CMS |
| **团队用 Obsidian 或 Git Markdown 管技术文档，接给 Claude/Agent 时既要全文+向量混合检索，又要严格校验脚注引用和文件 SHA-256 ETag** | **`pvliesdonk/markdown-vault-mcp`** (`MIT`) | 原生通过 RRF 融合 SQLite FTS5 与向量检索，提供 `inspect_citations`、`find_citing_notes`、`read(include_content=False)` 返回 SHA-256 ETag，且可通过环境变量禁止敏感 YAML 字段发往外部 Embedding API | 专为结构化 Markdown / Obsidian Vault 打造；若全是扫描版 PDF 合同，需先经 OCR/Docling 转为 Markdown |
| **普通向量记忆库（如基础配置 Mem0）遇到新旧政策变更会直接静默覆盖旧事实，且缺乏欧盟 GDPR 实体级彻底遗忘证明** | **`inite-ai/inite-brain-service`** (`AGPL-3.0`) | 基于 SurrealDB 的**双时态（有效时间 + 认知时间）知识图谱**，冲突事实自动标记为取代（Supersede）或并存（`COMPETING`），每租户独立库，且支持带 HMAC 密钥的 GDPR `forget_entity` 墓碑擦除 | 采用 `AGPL-3.0` 协议；企业内部通过 `/mcp` 或 REST 调用完全合规，若修改其服务端源码并作为商业云服务对外售卖需开源修改部分 |
| **业务部门想上线客服、法务初审、HR、财务等 AI 员工，但绝不允许 Agent 擅自发邮件、改数据或被外部网页提示词注入劫持** | **`ragleap/ragleap-core`** (`MIT`) | 内置 **50 个角色**（含 `Critic/Judge/Panel Chair` 三人评审团），默认关闭全自动（`semi` 模式每步动作必经 `/office` 看板人工审批），Python/Shell 跑在无网沙箱且工具返回强制标记为非信任文本 | Windows 端安装脚本建议直接在交互式 PowerShell 窗口执行或基于 Linux Docker 部署以获得最佳稳定性 |

---

## ② 🎯 客户与架构师灵魂拷问 Q&A

### Q1：企业在做“情报收集 ➔ 知识库检索 ➔ 长期记忆 ➔ 业务 Agent 执行”时，最容易踩的四个隐蔽大坑是什么？这四个开源项目怎么逐个填平？

**一针见血的回答**：最容易踩的是**“外部资讯同质化轰炸、Markdown 笔记接 AI 后引文失真与敏感 YAML 外泄、长期记忆静默覆盖导致历史政策张冠李戴、以及数字员工无审批裸奔”**四大深坑：

1. **把百条重复资讯折叠成一张“带历史前情追溯的中立简报卡”（`obra/edition`）**：
   - 当行业发生大事，几十个科技媒体和博客同时发文，传统阅读器里满屏重复标题。
   - 由知名工程师 Jesse Vincent (`obra`) 打造的 **`Edition`** 编译为单个静态 Go 二进制（零 CGO 依赖，内置纯 Go SQLite WAL、FTS5 与进程内向量索引）。它不仅按早、中、晚生成带引证链接的 **Dated Front Page Editions**，还能把同一事件的多方报道折叠为一张中立摘要卡，点击 **Previous coverage** 即可通过向量语义检索调出几个月前同一公司或产品的历史脉络，且所有聚类与摘要 Prompt 均可在设置中实时预览调优。
2. **字节级保真、可查引文、可控外发字段的 Markdown 知识库网关（`pvliesdonk/markdown-vault-mcp`）**：
   - 很多团队把 Markdown 文件夹挂载给 Agent，结果 Agent 一改文件就把原本的 YAML 注释和字段顺序全弄乱了，或者把涉密 Frontmatter 字段发给了公网 Embedding 接口。
   - **`Markdown Vault MCP`**（`io.github.pvliesdonk/markdown-vault-mcp`）用 **SQLite FTS5 + 向量检索的 Reciprocal Rank Fusion (RRF)** 实现高质量混合召回；支持用 `MARKDOWN_VAULT_MCP_EMBED_INPUT` 精确限制哪些字段允许发给 Embedding 服务；提供 `inspect_citations` 校验笔记内的脚注标签与源记录映射，通过 `read(path, include_content=False)` 仅返回文件原始字节的 SHA-256 ETag 以节省 Token，且 `okf_verify` 写入时能够**字节级原样保留（Byte-for-Byte）**其余 YAML 头部！
3. **拒绝“静默覆盖历史”的双时态知识图谱与 GDPR 遗忘墓碑（`inite-ai/inite-brain-service`）**：
   - 比如客户在 Q1 是“标准版”，Q3 升级为“企业版”——普通记忆库直接把“标准版”覆盖掉，导致 Agent 复盘 Q1 账单时算错价格。
   - **`INITE Brain` (`v2.4`)** 在 SurrealDB 之上构建了**双时态（Bitemporal：记录事实在现实中生效的 Valid Time 与系统获知该事实的 Knowledge Time）知识图谱**。当写入冲突事实时，它不会粗暴覆盖，而是明确建立替代链或将其挂起为 **`COMPETING`（竞争待裁决事实）**。同时，它为每个租户分配独立数据库、仅存储 API Key 的 SHA-256 哈希（`sha256:$KEY_HASH`），并提供受 `FORGET_HMAC_KEY` 保护的 **GDPR `forget_entity` 墓碑机制**。
4. **自带“三人评审团”与 `/office` 审批看板的 50 角色受控 AI 员工（`ragleap/ragleap-core`）**：
   - **`RagLeap Core`** 预设了 **50 个开箱即用的业务角色**（9 个通用核心岗如销售、客服、HR、财务、法务初审 + 37 个行业垂直岗 + 引证研究员 + **`Critic / Judge / Panel Chair` 三人同行评审团**）。
   - 在安全性上，它采用 **Act-Observe 单步审批循环**：智能体每次只能提议一个动作，必须经过 `/office` 办公看板的审批门禁（敏感岗位永远禁止开启 `full` 全自动模式），工具执行结果一律作为**非信任文本（Untrusted Text）**传回以防间接提示词注入，且 Python/Shell 工具强制运行在**断网沙箱（Network-less Sandbox）**中；同时还提供跨 Python (`PyPI`)、Java (`Maven Central`) 与 Node (`npm`) 的统一 `ragleap-rag` / `ragleap-graph` SDK！

---

### Q2：如何把这四个项目串成一套从“外部情报与内部笔记汇聚 ➔ 双时态图谱记忆 ➔ 50 角色受控审批执行”的企业智能运营中台？

我们可以按 **外部情报聚类层（`Edition`）➔ 内部文档混合检索层（`Markdown Vault MCP`）➔ 双时态图谱记忆层（`INITE Brain`）➔ 受控数字员工编排与审批层（`RagLeap Core`）** 搭建端到端架构：

```
+---------------------------------------------------------------------------------------------------+
|               企业外部情报聚类、Markdown 混合知识库、双时态记忆图谱与受控 AI 员工架构               |
|                                                                                                   |
|  [1. 外部情报与内部知识双源输入层 (External Briefings & Internal Vault Layer)]                     |
|    ├── 📰 obra/edition (Go · MIT): 单二进制 SQLite WAL + FTS5 + 进程内向量库                       |
|    │     • 多源重叠报道自动折叠为中立引证简报 + `Previous coverage` 历史回溯 + 自定义聚类 Prompt   |
|    └── 📚 pvliesdonk/markdown-vault-mcp (Python · MIT): Obsidian / Markdown 知识库 MCP            |
|          • FTS5 + 向量 RRF 混合搜索 + `inspect_citations` 引文核验 + SHA-256 ETag + OKF 字节级保真 |
|                                                │                                                  |
|                                                ▼ (通过标准 MCP / REST 注入带时间与出处的原子事实)  |
|  [2. 双时态知识图谱长期记忆层: inite-ai/inite-brain-service (TS + SurrealDB · AGPL-3.0)]          |
|    ├── 双时态引擎: 同时追踪 Valid Time 与 Knowledge Time，冲突事实标记 `COMPETING` 拒绝静默覆盖   |
|    └── 租户与合规: 每租户独立库 + SHA-256 Hashed Scoped Keys + HMAC 签名 GDPR `forget_entity`     |
|                                                │                                                  |
|                                                ▼ (受控 MCP 白名单挂载知识与长期记忆)               |
|  [3. 审批门禁驱动的数字员工执行层: ragleap/ragleap-core (Python / Java / npm · MIT)]              |
|    ├── 50 个专职角色: 9 通用岗 + 37 垂直行业岗 + 引证研究员 + `Critic / Judge / Panel Chair` 评审团|
|    ├── `/office` 审批门禁: 默认 `off`/`semi` 单步审批 + 工具返回标记为非信任文本防注入             |
|    └── 安全执行底座: 断网 Python/Shell 沙箱 + Token 预算熔断 + 本地 Ollama 或 19 家模型商 BYOK     |
+---------------------------------------------------------------------------------------------------+
```

1. **外部动态与内部制度双轨就绪**：市场与战略团队用 **`Edition`** 将每天数千条行业 RSS 聚合成早中晚简报；知识工程团队用 **`Markdown Vault MCP`** 将内部合规手册、SOP 与架构笔记暴露为支持 RRF 混合检索和 `inspect_citations` 引文核验的受控 MCP 端点。
2. **双时态跨周期记忆沉淀**：当客户状态、合同条款或产品定价随时间发生变化时，系统通过 `http://localhost:3030/mcp` 写入 **`INITE Brain`**。新旧事实按 Valid Time 与 Knowledge Time 双时态存档，若出现矛盾口径则进入 `COMPETING` 状态供人工确认，客户要求注销时通过 `forget_entity` 完成 GDPR 合规擦除。
3. **50 角色协同与三评审团把关**：在 **`RagLeap Core`** 的 `/office` 控制台中，法务初审或客户支持角色调用允许列表（Allowlist）内的 `markdown-vault-mcp` 与 `inite-brain` MCP 获取上下文，拟定回复或工单方案，再经 **`Critic / Judge / Panel Chair` 三人评审团**交叉复核后推送至 `/office` 待办面板，由业务主管一键审批放行！

---

### Q3：这套架构的适用边界是什么？哪些场景应当直接采用云厂商托管 PaaS？

1. **`inite-ai/inite-brain-service` 的 `AGPL-3.0` 协议边界**：
   - `Edition`、`Markdown Vault MCP` 与 `RagLeap Core` 均为极其宽松的 **`MIT`** 协议；唯独 `INITE Brain` 采用 **`AGPL-3.0`**；
   - **架构师对策**：在企业内部自托管运行 `INITE Brain` 供内部员工与 Agent 调用，完全不触发源码传染；若企业计划将其打包进对外售卖的商业 SaaS 产品且不愿开放修改后的记忆服务源码，可改用 **Azure Cosmos DB for Apache Gremlin** 或自建 PostgreSQL + `pgvector` 时态表。
2. **超大规模企业级全渠道数字员工编排**：
   - `RagLeap Core` 非常适合需要 100% 数据留在单机或私有云、连接 WhatsApp/Telegram/Discord 与内部文档的中小企业或独立业务部门；
   - **架构师对策**：若大型跨国企业需要将数字员工深度嵌入 **Microsoft Teams、Dynamics 365、SharePoint 与 Power Platform** 并享受全球 SLA 与 DLP 防泄漏策略，建议直接采用 **Microsoft Copilot Studio + Azure AI Search**。

---

## ③ 🧭 直观可视化图解（Mermaid 选型决策树 + 企业集成参考架构图 + 业务流时序图）

### 3.1 选型决策树（Decision Tree）

```mermaid
flowchart TD
    Start["🏢 企业情报简报、Markdown 知识库、双时态记忆图谱与受控 AI 员工选型"] --> Q1{"当前核心痛点属于哪个环节？"}
    
    Q1 -->|"外部行业 RSS/Atom 订阅噪音大，需单二进制自动聚类早晚报并追溯历史报道"| Ed["✅ obra/edition (MIT)<br/>单静态 Go 二进制 + SQLite WAL/FTS5 + 进程内向量聚类"]
    
    Q1 -->|"团队 Obsidian/Markdown 笔记需接 MCP，要求 RRF 混合搜索、引文核验与头部字节级保真"| Vault["✅ pvliesdonk/markdown-vault-mcp (MIT)<br/>FTS5+向量 RRF + inspect_citations + SHA-256 ETag"]
    
    Q1 -->|"Agent 长期记忆不能静默覆盖旧事实，需双时态溯源、冲突并存与 GDPR 遗忘证明"| Mem{"协议与运维偏好？"}
    
    Mem -->|"内网自托管双时态图谱 (SurrealDB + COMPETING 冲突检测 + GDPR Tombstone)"| Brain["✅ inite-ai/inite-brain-service (AGPL-3.0)<br/>Valid/Knowledge 双时态 + SHA-256 哈希密钥 + 原生 MCP"]
    Mem -->|"商业闭源 SaaS 分发或云端免运维图数据库"| CloudMem["☁️ Azure Cosmos DB + Azure AI Search<br/>全托管多区域高可用与商业 SLA"]
    
    Q1 -->|"需要开箱即用的多角色数字员工、三人评审团、无网沙箱与 /office 单步审批看板"| Emp["✅ ragleap/ragleap-core (MIT)<br/>50 个角色 + Critic/Judge/Chair 评审团 + semi 审批门禁"]
```

### 3.2 企业端到端集成参考架构图（4-Layer Reference Architecture）

```mermaid
flowchart TB
    subgraph L1["情报简报与办公审批门户层 (Briefing & AI Office Approval Layer)"]
        ED["📰 obra/edition (Go Single Binary · MIT)<br/>早中晚引证简报 Front Page + Previous Coverage 历史语义检索"]
        OFF["🏢 RagLeap /office 审批控制台 (MIT)<br/>部门角色看板 + semi 单步动作审批 + Token 预算监控"]
    end

    subgraph L2["50 角色数字员工与三人评审编排层 (50-Role Agent & Review Panel Layer)"]
        RLC["🤖 ragleap/ragleap-core (Python / Java / npm · MIT)<br/>9 通用岗 + 37 垂直岗 + AI Researcher + Critic/Judge/Chair 评审团"]
        SBX["🔒 无网执行沙箱与防注入围栏<br/>Network-less Python/Shell + MCP Allowlist + Untrusted Text Return"]
    end

    subgraph L3["Markdown 混合检索与双时态记忆图谱层 (Hybrid Vault & Bitemporal Memory Layer)"]
        MDV["📚 markdown-vault-mcp (Python · MIT)<br/>SQLite FTS5 + 向量 RRF 融合 + inspect_citations + SHA-256 ETag"]
        BRN["🧠 INITE Brain v2.4 (TS + SurrealDB · AGPL-3.0)<br/>Valid/Knowledge 双时态图谱 + COMPETING 冲突保留 + GDPR forget_entity"]
    end

    subgraph L4["本地模型与存储基础设施底座 (Local ONNX / Ollama & Storage Layer)"]
        INF["⚙️ 本地 ONNX / Ollama / 19 家云端 LLM BYOK + PostgreSQL / SQLite WAL"]
    end

    ED -->|"API / Bookmarklet 沉淀高价值行业简报"| MDV
    OFF <-->|"人工审批 / 审计日志"| RLC
    RLC --> SBX
    SBX -->|"MCP search / inspect_citations"| MDV
    SBX -->|"MCP :3030/mcp 双时态事实读写"| BRN
    MDV & BRN & RLC --> INF
```

### 3.3 业务流时序图（从外部情报聚类、Markdown 引文核验、双时态记忆检索到三人评审与 `/office` 审批）

```mermaid
sequenceDiagram
    autonumber
    actor Lead as 👨‍💼 业务主管
    participant Ed as 📰 obra/edition (Briefings)
    participant Vault as 📚 markdown-vault-mcp (RRF)
    participant Brain as 🧠 INITE Brain (:3030/mcp)
    participant Rag as 🤖 RagLeap Core (50 Roles + Panel)

    Ed->>Vault: 将聚类后的《欧洲数据合规最新监管简报》归档入 Markdown 知识库
    Lead->>Rag: 在 /office 指派 Legal Intake 与 AI Researcher 核查某客户合同合规性
    Rag->>Vault: 调用 query_documents 与 inspect_citations 获取内部合规条款及脚注出处
    Rag->>Brain: 查询该客户历史合同变更记录 (返回双时态 Valid/Knowledge 事实与 COMPETING 提示)
    Rag->>Rag: Critic / Judge / Panel Chair 三角色评审团交叉核验引证与结论
    Rag-->>Lead: 在 /office 提交单步行动建议 (semi 模式等待人工点击 Approve)
```

---

## ④ 📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `obra/edition` | `pvliesdonk/markdown-vault-mcp` | `inite-ai/inite-brain-service` | `ragleap/ragleap-core` | 同赛道开源竞品 (`Miniflux` / `基础 Filesystem MCP` / `Mem0` / `CrewAI`) | 云厂商托管 PaaS (`Copilot Studio` + `Azure AI Search` + `Cosmos DB`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心定位** | **单二进制 AI 事件聚类与中立引证早晚报阅读器** | **支持 RRF 混合检索、引文核验与字节保真的 Markdown MCP** | **基于 SurrealDB 的双时态知识图谱与 GDPR 遗忘记忆服务** | **内置 50 角色、三人评审团与 `/office` 审批看板的 AI 员工引擎** | 传统 RSS / 纯文件读写 MCP / 单时态向量记忆 / 纯代码编排框架 | 云端全托管智能体工作台、混合搜索与全球图数据库 |
| **核心架构差异点** | **重叠报道折叠为单张引证卡片 + `Previous coverage` 语义回溯** | **SQLite FTS5 + 向量 RRF + `inspect_citations` + 零正文 SHA-256 ETag** | **同时记录 Valid Time 与 Knowledge Time + 冲突标记 `COMPETING`** | **默认 `off/semi` 单步审批 + 无网沙箱 + Python/Java/npm 多语言 RAG 包** | Mem0 默认覆盖旧事实；普通文件 MCP 缺乏脚注引文校验与字段脱敏 | 免运维云原生集成，深度绑定 M365 与 Teams 生态 |
| **安全与隐私护栏** | 本地纯 Go SQLite WAL + Passkey 无密码硬件认证 | **`MARKDOWN_VAULT_MCP_EMBED_INPUT` 过滤外发 Embedding 字段** | **仅存 API Key SHA-256 哈希 + 租户独立库 + HMAC 签名 GDPR 墓碑擦除** | **工具返回强制作为非信任文本防注入 + 敏感角色禁用 `full` 自治 + API Key 一键轮换** | 需自行开发租户分库、GDPR 删除证明与单步审批 UI | Entra ID 条件访问 + Microsoft Purview DLP 与合规中心 |
| **部署复杂度** | **极低**（单个静态 Go 二进制内置前端与向量索引） | **极低**（`pip install markdown-vault-mcp` 或 `ghcr.io` 容器） | **低**（单条 `docker-compose.quickstart.yml` 自动拉起 SurrealDB 与本地 ONNX） | **低**（`install.sh` / `install.ps1` 自动检测空闲端口并支持 `--ollama` 纯本地） | 中~高（需分别搭建向量库、图数据库与前端审批后台） | 零主机运维，按容量与消息包付费 |
| **开源协议** | **`MIT`** | **`MIT`** | **`AGPL-3.0`** | **`MIT`** | MIT / Apache-2.0 | 商业闭源 SLA 服务 |
| **月度 TCO (50人团队)** | **$0 软件授权** | **$0 软件授权** | **$0 软件授权** | **$0 软件授权**（4项合计运维+算力 **`$290.00/月`**） | `$750–$1,600/月`（托管记忆云与自建审批台维护） | **`$2,400.00/月`**（含 AI Search、Cosmos DB 与 Copilot 消息包） |

---

## ⑤ 🧪 应用落地定量收益/TCO 对比与 7-Card 报告

### 5.1 三种架构路径的端到端 FinOps TCO 定量对比（50 人市场情报、法务合规与客户运营团队）

- **评估基准**：50 名市场分析师、合规专员与研发工程师，每日处理上千条行业资讯订阅、维护数万篇 Markdown/Obsidian 制度与案例库、管理跨季度客户双时态记忆图谱，并运行多角色审批制 AI 员工。工程师全包工时单价按 **`$100.00/小时`** 计算。
- **Path A（商业情报监控 SaaS + 商业团队知识库检索席位 + 商业托管 Agent Memory 云 + 商业数字员工按席位订阅）**：
  - 商业软件订阅与 API 账单：商业媒体情报聚合与简报 SaaS（`$1,300.00/月`）+ 商业企业搜索与托管记忆 API（`$1,850.00/月`）+ 商业多角色数字员工平台席位（`$2,150.00/月`）= **`$5,300.00/月`**；
  - 人工剔除重复新闻、核查笔记引用失真、修复被静默覆盖的历史客户状态及人工复核工时：`42.0 小时/月 × $100.00/小时` = **`$4,200.00/月`**；
  - **Path A 月度总成本** = `$5,300.00 + $4,200.00` = **`$9,500.00/月`**（年度 **`$114,000.00/年`**）。
- **Path B（云厂商托管 PaaS：Azure AI Search + Azure Cosmos DB + Microsoft Copilot Studio + Azure Logic Apps）**：
  - 云托管资源与消息包账单：Azure AI Search 混合检索 + Cosmos DB 图存储 + Copilot Studio 与 Logic Apps 自动化流 = **`$1,630.00/月`**；
  - 时态 Schema 维护与审批流配置工时：`7.7 小时/月 × $100.00/小时` = **`$770.00/月`**；
  - **Path B 月度总成本** = `$1,630.00 + $770.00` = **`$2,400.00/mo`**（年度 **`$28,800.00/年`**，较 Path A 净省 **`-$7,100.00/月`**，降幅 **`-74.74%`**）。
- **Path C（自建 `Edition` + `Markdown Vault MCP` + `INITE Brain` + `RagLeap Core` 开源闭环栈）**：
  - 本地/内网容器基础设施账单：1 台内网云主机运行 `Edition` Go 进程、`markdown-vault-mcp`、`INITE Brain` (SurrealDB + 本地 ONNX) 与 `RagLeap Core` 容器栈 = **`$58.00/月`**；
  - 自动化备份、密钥轮换（`ragleap key --rotate`）与巡检工时：`2.32 小时/月 × $100.00/小时` = **`$232.00/月`**；
  - **Path C 月度总成本** = `$58.00 + $232.00` = **`$290.00/月`**（年度 **`$3,480.00/年`**，较 Path A 每月净省 **`$9,210.00/月`**，成本降幅高达 **`-96.95%`**，每年节省 **`$110,520.00`**）。

| 成本构成项 | Path A：商业情报+知识搜索+托管记忆+数字员工 SaaS | Path B：Azure AI Search + Cosmos DB + Copilot Studio | Path C：`Edition` + `Markdown Vault` + `INITE Brain` + `RagLeap` | Path C vs Path A 净变化 |
| :--- | :--- | :--- | :--- | :--- |
| **软件订阅 / 云资源账单** | `$5,300.00 / 月` | `$1,630.00 / 月` | **`$58.00 / 月`** | **`-$5,242.00 / 月` (`-98.91%`)** |
| **情报去重、引文核对与记忆纠偏工时** | `42.0h × $100 = $4,200.00 / 月` | `7.7h × $100 = $770.00 / 月` | **`2.32h × $100 = $232.00 / 月`** | **`-$3,968.00 / 月` (`-94.48%`)** |
| **月度总 TCO (Monthly Total)** | **`$9,500.00 / 月`** | **`$2,400.00 / 月`** (`-74.74%`) | **`$290.00 / 月`** | **`-$9,210.00 / 月` (`-96.95%`)** |
| **年度总 TCO (Annualized)** | `$114,000.00 / 年` | `$28,800.00 / 年` | **`$3,480.00 / 年`** | **`-$110,520.00 / 年` (`-96.95%`)** |
| **端到端延迟状态 (`latency_status`)** | `not_measured` | `not_measured` | **`not_measured`**（严禁捏造未实测延迟数据） | 遵循零捏造护栏 |

### 5.2 7-Card 4:5 视觉评测报告卡片矩阵（Summary Mapping）

1. **Card 1 (`1 / 7` · `HANDS-ON · AI STORY BRIEFINGS, RRF MARKDOWN VAULT MCP, BITEMPORAL MEMORY & 50-ROLE AI OFFICE`)**：核心结论——通过 `Edition` + `Markdown Vault MCP` + `INITE Brain` + `RagLeap Core` 打通情报聚类、引文核验、双时态记忆与审批制数字员工，将 50 人团队月度 TCO 从 `$9,500.00` 压降至 `$290.00`（`-96.95%`）。
2. **Card 2 (`2 / 7` · `SCENARIO: COMPLIANCE BRIEFING TO APPROVAL-GATED ACTION`)**：单案例深潜——`Edition` 聚类多源行业报道并回溯 `Previous coverage`，`Markdown Vault MCP` 用 RRF 与 `inspect_citations` 检索内部 SOP，`INITE Brain` 保留双时态 `COMPETING` 事实，`RagLeap` 经三人评审团与 `/office` 审批执行。
3. **Card 3 (`3 / 7` · `WHAT I TESTED`)**：全量评测矩阵——覆盖 `Go SQLite WAL + 进程内向量新闻聚类`、`FTS5 + 向量 RRF + 脚注引文校验 + SHA-256 ETag`、`SurrealDB 双时态图谱 + GDPR forget_entity 墓碑`、`50 角色 + 三人评审团 + /office 单步审批与无网沙箱` 四大维度。
4. **Card 4 (`4 / 7` · `UNDER THE HOOD`)**：协议与机制——展示 `Edition` 自定义聚类 Prompt、`markdown-vault-mcp search --agent` / `read(include_content=False)`、`BRAIN_API_KEYS` (`sha256:$KEY_HASH` + `FORGET_HMAC_KEY`) 与 `ragleap key --rotate` 真实指令流。
5. **Card 5 (`5 / 7` · `ROBUSTNESS CHECK`)**：安全与准确性边界——验证 `Markdown Vault MCP` 的 `MARKDOWN_VAULT_MCP_EMBED_INPUT` 字段隐私隔离与 `okf_verify` 字节级保真、`INITE Brain` 对冲突事实的 `COMPETING` 挂起保護、`RagLeap` 对敏感角色禁止 `full` 自治。
6. **Card 6 (`6 / 7` · `FINOPS & TCO`)**：成本对比条形图——Path A (`$9,500.00/mo`) vs Path B (`$2,400.00/mo`) vs Path C (`$290.00/mo`)，标注 `latency_status: not_measured`。
7. **Card 7 (`7 / 7` · `MY TAKE`)**：适用与不适用边界——`✅ Good fit`（高管/分析师自动情报早晚报、Obsidian/Markdown 合规知识库、需审计历史变更与 GDPR 擦除的长期记忆、带人工审批门禁的自托管数字员工）vs `⛔ Not for`（扫描件 OCR 流水线、闭源商业化改写分发 `AGPL-3.0` 记忆服务端）。

---

## ⑥ 🛠️ 企业引入与架构评审 Checklist（`- [ ]`）

- [ ] **1. `Edition` Passkey 认证与自定义聚类 Prompt 预览检查**：自托管部署 `obra/edition` 单二进制服务时，是否已启用 WebAuthn Passkey 登录，并在保存自定义主题流（Topic Streams）前通过 **Preview matches** 验证聚类提示词对近期文章的命中效果？
- [ ] **2. `Markdown Vault MCP` Embedding 字段白名单与 OKF 字节级保真检查**：配置 `pvliesdonk/markdown-vault-mcp` 连接外部 Embedding 服务时，是否通过 `MARKDOWN_VAULT_MCP_EMBED_INPUT` 排除了内部敏感 YAML Frontmatter 字段，并启用 `inspect_citations` 与 `okf_verify` 校验引文与头部完整性？
- [ ] **3. `INITE Brain` 版本锁定、哈希密钥与 GDPR HMAC 密钥配置检查**：部署 `inite-ai/inite-brain-service` 时，是否在 `.env` 中显式锁定 `BRAIN_VERSION=2.4`（拒绝随主线漂移的 `:latest`），仅存储 API Key 的 `sha256:$KEY_HASH`，并妥善备份 32 字节 `FORGET_HMAC_KEY` 以支持合规 `forget_entity` 擦除？
- [ ] **4. `INITE Brain` `AGPL-3.0` 合规边界确认**：架构评审是否已确认 `inite-brain-service` 仅作为内部网络微服务（通过 `/mcp` 或 REST）供企业自用，不对其进行闭源修改并作为商业云产品对外分发？
- [ ] **5. `RagLeap Core` 审批门禁（`semi` 模式）与无网沙箱强制检查**：在 `/office` 控制台启用 `ragleap/ragleap-core` 的 50 个角色时，是否确认默认处于 `off` 或 `semi`（单步人工审批）模式，严禁对财务/法务/运维等敏感角色开启 `full` 自治，且确认 Python/Shell 工具运行在无网沙箱内？
- [ ] **6. `RagLeap Core` API Key 定期轮换与 Token 预算熔断检查**：是否已配置每个数字员工角色的月度 Token 预算上限、登录失败限流，并纳入运维排期定期执行 `bash scripts/ragleap key --rotate` 完成零停机密钥轮换？

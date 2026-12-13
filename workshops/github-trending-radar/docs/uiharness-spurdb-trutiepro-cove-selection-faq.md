# 浏览器与原生应用全控 MCP 引擎（`browser-use/ui-harness`）、基于对象存储与 Iceberg 的智能体轨迹数据库（`onehouseinc/SpurDB`）、财务对账循证解释验证器（`akashvjc3/TruTiePro-Public`）及纯 Go 多智能体 Git 工作树桌面与移动端工作台（`murongg/cove`）应用场景、集成架构与同类方案选型比较 FAQ

> **文档定位**：面向企业 AI 解决方案架构师（AI Solution Architect）、可观测性与数据湖仓架构师（Observability & Lakehouse Architect）、财务科技与合规审计负责人（FinTech Reconciliation & Audit Lead）及研发效能总监的**六段式架构选型与落地指南**（对标 `ib-vs-ethernet-roce-selection-faq.md` 通俗透彻文风）。  
> **追踪批次**：2026-12-13 Night Round 39（累计第 1164 轮 `R1164`）  
> **数据溯源口径**：GitHub API 实测值标记为 `provenance: measured`（由于本组仓库来自 GitHub Search API 近 14 天高增速新仓，`stars_today` 统一显式标记为 `not_measured`）；40 人智能体可观测性、桌面自动化与财务对账工程团队的 FinOps TCO 测算标记为 `provenance: synthetic`（`independently_reproduced=false`）。

![2026-12-13 Night Round 39 R1164 Visual Summary](../../../assets/github-ai-radar-2026-12-13-r39-r1164-uiharness-spurdb-trutiepro-cove.svg)

---

## ① 📌 核心结论速览（选型一句话结论）

> **选型一句话结论**：当企业推进 AI Agent 规模化落地时，若苦于**浏览器自动化一遇到原生客户端弹窗或 Apple Passwords / Passkey 生物认证就卡死、商业 LLM 可观测性 SaaS（LangSmith/Datadog）按轨迹 GB 计费贵如天价且数据无法直接进 Apache Iceberg 数据湖、AI 生成的财务对账差异解释存在事实幻觉不敢上审计报告、以及多 Worktree 并行跑编程 Agent 时缺乏轻量无 CGO 桌面与手机同步工作台**，采用 **`browser-use/ui-harness`（`MIT` 协议，`browser-use` 团队用 Go 重写的下一代 MCP 引擎，同时打通已登录 Chrome CDP 与 macOS 原生应用无障碍树及 Passkey 认证）+ `onehouseinc/SpurDB`（`Apache-2.0` 协议，Onehouse 开源的单二进制 Rust 智能体轨迹数据库，单 4-vCPU 节点以 `1 GB/s` 吞吐将 OTLP 轨迹直写对象存储 Apache Iceberg/Parquet 并提供 DuckDB 2.0 Arrow Flight SQL 与 Web UI）+ `akashvjc3/TruTiePro-Public`（`Apache-2.0` 协议，财务对账差异解释逐条证据核验与未证实结论自动拦截引擎）+ `murongg/cove`（`MIT` 协议，`CGO_ENABLED=0` 纯 Go 桌面多 Worktree 并行编码工作台，自带 iOS TestFlight 与 Android APK 实时同步）** 构建自托管工程与审计底座（Path C），可将 40 人团队月度总拥有成本（TCO）从商业可观测性 SaaS、云端浏览器沙箱与财务审计软件方案（Path A）的 **`$9,600.00/月`** 降至 **`$290.00/月`**（净省 **`$9,310.00/月`**，降幅 **`-96.98%`**，年化净省 **`$111,720.00/年`**）。

| 核心评估维度 | 方案 A：商业 Agent 追踪 SaaS（LangSmith/Arize）+ 云浏览器（Browserbase）+ 商业对账 SaaS | 方案 B：云厂商托管 ClickHouse/Elasticsearch + 云端远程桌面 VDI | 方案 C（推荐）：开源全桌面 MCP、Iceberg 轨迹湖、财务循证核验与纯 Go 工作台（`ui-harness` + `SpurDB` + `TruTiePro` + `cove`） |
| :--- | :--- | :--- | :--- |
| **浏览器 + 原生桌面应用与 Passkey 自动化** | 云端无头浏览器无法复用本机登录态，遇到系统级 Passkey / 原生应用即中断 | 云端 VDI 延迟高且无法调用 macOS 原生无障碍树（Accessibility Tree） | **`ui-harness`（`MIT`，Go 语言 MCP，统一操控已登录 Chrome CDP + macOS 原生应用 + 系统级 Passkey 确认）** |
| **海量 Agent OTLP 轨迹存储与湖仓分析** | 商业 APM 按 Span/GB 阶梯收费，多模态 Prompt/Response 轨迹月账单数千美元 | 自建 Elasticsearch 磁盘与内存开销巨大，难以直接供 Spark/Ray 读取 | **`SpurDB`（`Apache-2.0`，Rust 单二进制，4 vCPU 达 `1 GB/s` 直写对象存储 Iceberg/Parquet + DuckDB 2.0 Flight SQL）** |
| **财务对账差异 AI 解释的合规可信度** | 通用大模型直接编写差异原因，常张冠李戴编造凭证号或算错容差 | 纯硬编码 SQL 对账规则，无法输出可读的业务差异根因说明 | **`TruTiePro-Public`（`Apache-2.0`，逐条校验事实声明与交易凭证/容差，证据不足自动扣留拒发）** |
| **多 Git Worktree 并行编码与移动端评审** | Electron 套壳工具内存占用上 GB，离开电脑后无法在手机端审查 Diff | 云端 Codespaces 按核时计费高昂 | **`cove`（`MIT`，`CGO_ENABLED=0` 纯 Go 原生桌面端 + iOS/Android 原生同步评审）** |
| **40 人团队月度总成本（TCO）** | **`$9,600.00/月`**（SaaS 订阅 `$5,350.00` + 人工 `42.5h [$4,250.00]`） | **`$2,400.00/月`**（云账单 `$1,640.00` + 运维 `7.6h [$760.00]`） | **`$290.00/月`**（自建底座 `$58.00` + 运维 `2.32h [$232.00]`，**净省 `96.98%`**） |

---

## ② 🎯 客户与架构师灵魂拷问 Q&A（直击业务痛点与选型边界）

### Q1：这四个项目为什么都是各自细分赛道的“架构级破局者”（如 `browser-use` 官方新作、Onehouse 开源新作）？何时用云托管，何时选这套方案？
- **通俗解读（它们到底是什么？解决什么核心痛点？）**：
  1. **`browser-use/ui-harness`（`browser-use` 团队用 Go 重写的终极接班人：让任何 MCP Agent 同时掌控已登录 Chrome 和整个 Mac 原生应用）**：过去做 Web 自动化最头疼两件事：一是新开的无头浏览器没有企业内网 Cookie 和登录态；二是网页点着点着弹出了系统级 Passkey 通行密钥、Apple Passwords 解锁框，或者需要切到企业微信/飞书/Excel 原生桌面客户端复制数据，纯浏览器驱动瞬间瞎眼。`ui-harness` 作为 `browser-harness` 的正统后继者，用纯 Go 重写并暴露为标准 MCP Server（通吃 Claude Code、Codex CLI、Cursor），一面通过 CDP 直连你正在用的已登录 Chrome，一面通过 macOS 无障碍树（Accessibility Tree）与截图操控任意原生桌面应用，甚至能拉起系统原生弹窗完成 Passkey 确认！
  2. **`onehouseinc/SpurDB`（数据湖独角兽 Onehouse 出品：把 AI Agent 轨迹以 `1 GB/s` 直接写成对象存储上的 Apache Iceberg 开放表）**：AI Agent 每处理一个请求都会产生大量 LLM 输入输出、RAG 检索片段、Embedding 向量和工具调用轨迹。如果把这些全塞进商业 APM 或传统关系型数据库，账单会爆炸；如果只打日志，数据团队又没法用 Spark/Ray 拿来微调模型。`SpurDB` 是一个纯 Rust 单二进制数据库，直接接收标准 OpenTelemetry (`OTLP/HTTP`) 轨迹，**单台 4 vCPU 节点就能跑出 `1 GB/s` 的写入吞吐**，把轨迹实时打包成 Apache Parquet 提交到 S3/ADLS/GCS 对象存储上的 **Apache Iceberg 表**中，同时内置 **DuckDB 2.0 + Arrow Flight SQL** 查询引擎和浏览器端 Trace Explorer UI——既能秒级交互查 SQL，又能让外部 Spark/Ray 训练管线零拷贝直读同一份 Iceberg 表！
  3. **`akashvjc3/TruTiePro-Public`（“没有底层交易凭证支撑的解释一律扣留”的财务对账循证验证引擎）**：在银行、跨境支付与电商财务对账（Financial Reconciliation）中，源系统与目标账本出现金额差异时，财务人员希望 AI 自动写出差异解释报告。但审计红线绝不允许 AI 瞎编理由。`TruTiePro`（配套 Zenodo 开源基准 `FinExplainBench`）在 AI 生成的结构化对账解释后增加了一道铁面无私的**确定性证据验证引擎（Verification Engine）**：逐条核对解释中的每一项事实声明（Factual Claims）、交易流水号与金额容差（Tolerance Checks），**一旦某条解释缺乏底层凭证或完备性校验失败，系统立即扣留（Withhold）该解释并转交人工**。
  4. **`murongg/cove`（零 CGO 纯 Go 编写的多 Worktree 并发编码桌面端 + iOS/Android 随身评审仓）**：当工程师用多个 Git Worktree 并行跑 5 个编码 Agent 时，Electron 桌面端往往吃掉几 GB 内存。`cove` 采用 `CGO_ENABLED=0` 纯 Go 构建跨平台原生桌面端（macOS/Linux/Windows），资源占用极低，且原生配套 iOS TestFlight 与 Android APK，让你在通勤路上也能随时查看每个 Worktree 的 Diff 并下发指令。
- **选型边界（何时选商业 SaaS / 云托管 PaaS vs 自建该开源方案？）**：
  - **直接选商业云托管方案（Path A/B）更省心**：当企业需要跨百人规模的云端 Windows 无头浏览器集群做公开网页爬虫（选 Browserbase / Azure Playwright Workspaces），或完全不想管理哪怕是对象存储 Bucket 的极小型初创团队（直接用 LangSmith 免费档）。
  - **自建该开源方案（Path C）更灵活划算**：当智能体需要跨“已登录浏览器 + 本地原生 Mac 应用 + Passkey”完成复杂企业办公流、每日产生数十 GB 的 OTLP 轨迹需要低成本落入自有 S3/ADLS Iceberg 数据湖供 DuckDB 与 Spark 共享、财务对账报告要求 100% 证据可核验、以及研发团队需要轻量跨端管理多 Worktree 时，Path C 可节省 **`96.98%`** 的成本。

### Q2：如何将这四个项目组合成一套“端到端桌面操作 -> 财务循证对账 -> Iceberg 轨迹入湖”的企业生产架构？
- **五层企业级集成参考架构**：
  1. **多端协同与工作树调度层（L1 Worktree & Mobile Cockpit）**：研发与财务自动化工程师在 `cove` 纯 Go 桌面端（及 iOS/Android 移动端）管理并发 Agent 会话与 Git Worktree。
  2. **系统级认证与循证门禁层（L2 Passkey & Evidence Gate）**：
     - **`ui-harness` 权限与生物认证门禁**：通过 macOS 系统级提示安全解锁 Apple Passwords / Passkey，无需将明文密码写进 Agent 环境变量。
     - **`TruTiePro` 财务证据门禁**：对所有财务对账差异报告执行逐条声明校验，未通过容差与流水核验的解释一律拦截。
  3. **全桌面自动化与业务执行层（L3 Computer-Use & Reconciliation Plane）**：Agent 通过 `ui-harness` MCP 跨已登录网银/ERP 网页（Chrome CDP）与本地财务软件（macOS 原生无障碍树）拉取对账单，并交由对账 Agent 与 `TruTiePro` 分析。
  4. **开放湖仓轨迹存储与查询层（L4 Open Iceberg Trace Lakehouse）**：所有 Agent 的 LLM 调用、MCP 工具动作、Token 消耗与 `TruTiePro` 校验结果通过标准 `OTLP/HTTP` 实时发往 `SpurDB`，以 `1 GB/s` 速率写入对象存储上的 Apache Iceberg (Parquet) 表，并通过内置 DuckDB 2.0 Arrow Flight SQL 与 Web UI 提供秒级排查。
  5. **大数据训练与合规审计层（L5 Spark/Ray & Audit Plane）**：企业现有的 Spark、Ray 或 Fabric/Databricks 管线直接读取 `SpurDB` 生成的 Iceberg 轨迹表进行离线评估与微调，无需任何 ETL 搬运。

### Q3：这套开源组合的核心机制优缺点与避坑指南是什么？
- **核心优势**：
  - **终结“可观测性孤岛”与天价 SaaS 税**：`SpurDB` 让 Agent 轨迹从第一秒起就是对象存储上的标准 Apache Iceberg 开放表，既有嵌入式 DuckDB 2.0 的毫秒级 SQL 体验，又彻底免去了商业 APM 的闭源存储溢价。
  - **浏览器与原生桌面应用的无缝合流**：`browser-use/ui-harness` 解决了纯 CDP 无法处理系统级弹窗与原生应用的断点。
- **劣势与架构师避坑指南**：
  - **`ui-harness` 的 macOS 权限最小化管控**：赋予 `UI Harness Mac Tools.app` 无障碍（Accessibility）与录屏（Screen Recording）权限后，该 MCP 具备操控全桌面的能力；在企业环境中，建议仅在专用自动化 Mac mini 节点或受控开发机上开启，并保持 Passkey 每次由人类指纹/确认放行。
  - **`SpurDB` 对象存储小文件合并（Compaction）**：高频实时提交 Iceberg 快照会产生较多 Parquet 文件，建议在对象存储生命周期或后台 Iceberg 维护任务中定期运行 Snapshot 过期清理与小文件合并。

---

## ③ 🧭 直观可视化图解（选型决策树 + 企业五层集成架构 + 跨端对账与轨迹入湖时序图）

### 3.1 桌面全控 MCP、Iceberg 轨迹库、财务循证核验与纯 Go 工作台选型决策树

```mermaid
flowchart TD
    A["企业智能体全桌面操作、海量轨迹入湖与高合规对账诉求"] --> B{"当前面临的核心架构瓶颈？"}
    B -- "Agent 需复用已登录 Chrome 并跨 macOS 原生应用与 Passkey 操作" --> C["选用 browser-use/ui-harness (MIT)<br/>Go 语言 MCP + 已登录 Chrome CDP + Mac 无障碍树 + Passkey 确认"]
    B -- "Agent OTLP 轨迹量巨大，商业 APM 太贵且需直通 Spark/Ray 数据湖" --> D["选用 onehouseinc/SpurDB (Apache-2.0)<br/>单 4-vCPU 达 1GB/s 直写对象存储 Iceberg/Parquet + DuckDB 2.0 Flight SQL"]
    B -- "财务对账差异 AI 解释怕出现事实幻觉，需逐条校验底层流水证据" --> E["选用 akashvjc3/TruTiePro-Public (Apache-2.0)<br/>源到目标交易核验 + 金额容差检查 + 无证据解释自动扣留"]
    B -- "多 Git Worktree 并行跑编程 Agent，需极轻量桌面端与手机同步评审" --> F["选用 murongg/cove (MIT)<br/>CGO_ENABLED=0 纯 Go 桌面端 + iOS/Android 原生同步"]
    B -- "大规模无状态公开网页并发抓取" --> G["选用云端无头浏览器集群 (Azure Playwright / Browserbase)"]
```

### 3.2 企业端到端五层集成参考架构图

```mermaid
flowchart TB
    subgraph L1["L1: 多工作树桌面与移动端协同层 (Workspace & Mobile Cockpit)"]
        COVE["murongg/cove 纯 Go 工作台 (MIT)<br/>多 Git Worktree 并行评审 + iOS/Android 实时同步"]
        FIN["财务与审计分析师终端"]
    end

    subgraph L2["L2: 系统级认证与财务循证门禁层 (Passkey & Evidence Gate)"]
        PK["macOS 原生 Passkey / Apple Passwords 确认门禁"]
        TRU["TruTiePro 循证拦截门禁 (Apache-2.0)<br/>逐条校验事实声明与金额容差，未证实解释强制扣留"]
    end

    subgraph L3["L3: 浏览器+原生桌面全控与业务执行层 (UI-Harness & Agent Plane)"]
        UIH["browser-use/ui-harness Go MCP (MIT)<br/>已登录 Chrome CDP + macOS 原生应用无障碍树"]
        RAGENT["企业财务对账与研发自动化 Agent"]
    end

    subgraph L4["L4: 开放湖仓智能体轨迹数据库层 (Open Iceberg Trace Lakehouse)"]
        SPUR["onehouseinc/SpurDB 单二进制服务 (Apache-2.0)<br/>OTLP/HTTP 写入器 (1 GB/s) + DuckDB 2.0 Arrow Flight SQL + Web UI"]
        ICE[("对象存储 S3 / ADLS / GCS<br/>Apache Iceberg + Parquet 开放表")]
    end

    subgraph L5["L5: 湖仓一体大数据分析与审计台账层 (Lakehouse Analytics & Audit)"]
        SPARK["Apache Spark / Ray / Databricks / Fabric 零拷贝直读微调与审计"]
    end

    COVE & FIN --> RAGENT
    RAGENT --> PK --> UIH
    RAGENT --> TRU
    UIH & TRU & RAGENT -- "OTLP/HTTP Spans" --> SPUR --> ICE --> SPARK
```

### 3.3 跨浏览器/原生应用自动拉单、财务循证对账与 Iceberg 轨迹入湖时序图

```mermaid
sequenceDiagram
    autonumber
    participant Ops as 财务自动化工程师 (Cove 桌面/手机端)
    participant Agent as 对账智能体 (Claude Code / Codex)
    participant UIH as browser-use/ui-harness (Go MCP)
    participant Tru as akashvjc3/TruTiePro-Public (证据验证器)
    participant Spur as onehouseinc/SpurDB (Iceberg + DuckDB 2.0)

    Ops->>Agent: 在 Cove 中触发月度跨渠道账单与 ERP 总账自动对账任务
    Agent->>UIH: 调用 ui-harness 操控已登录 Chrome (通过系统 Passkey 认证) 与本地财务客户端导出流水
    UIH-->>Agent: 返回源渠道流水与目标总账记录
    Agent->>Tru: 提交初步生成的差异原因解释与底层交易凭证进行循证校验
    Tru-->>Agent: 校验源到目标金额容差与凭证号：放行 48 条合规解释，扣留 2 条证据不全解释转人工
    par 实时轨迹入湖与交互式 SQL 审计
        Agent->>Spur: 通过 OTLP/HTTP 发送完整 LLM 推理、MCP 动作与 TruTiePro 校验 Span
        Spur-->>Spur: 批量写入对象存储 Apache Iceberg (Parquet) 表并每秒刷新目录快照
    end
    Spur-->>Ops: 在 SpurDB Web UI 与 Arrow Flight SQL 中展示完整对账审计链与 Token 成本
```

---

## ④ 📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `browser-use/ui-harness` | `onehouseinc/SpurDB` | `akashvjc3/TruTiePro-Public` | `murongg/cove` | 商业 SaaS 组合（LangSmith + Browserbase + BlackLine） | 云厂商托管 PaaS（Managed ES + Cloud VDI） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **GitHub Stars / 增速** | `★ 100` (`17★/d`, `stars_today: not_measured`) | `★ 95` (`24★/d`, `stars_today: not_measured`) | `★ 100` (`8★/d`, `stars_today: not_measured`) | `★ 95` (`10★/d`, `stars_today: not_measured`) | 商业闭源按量/按席位计费 | 云厂商按实例/存储计费 |
| **开源协议** | **`MIT`** | **`Apache-2.0`** | **`Apache-2.0`** | **`MIT`** | 专有商业合同 | 专有云服务条款 |
| **核心技术栈** | Go + MCP + CDP + macOS Accessibility | Rust + OTLP + Iceberg/Parquet + DuckDB 2.0 | Python + 声明级证据核验引擎 | Pure Go (`CGO=0`) + iOS/Android | 托管多租户云 SaaS | 云端搜索集群 + 虚拟桌面 |
| **核心解决问题** | 让任何 MCP 客户端同时操控已登录 Chrome、macOS 原生应用与 Passkey | 单 4-vCPU 以 `1 GB/s` 将 Agent OTLP 轨迹写成对象存储 Iceberg 表并支持 Flight SQL | 校验财务对账 AI 解释的底层交易凭证与容差，自动扣留无据结论 | 轻量级跨平台桌面与移动端并行管理多 Git Worktree 编程 Agent | 云端追踪看板、云端爬虫与传统企业财务关账 | 企业日志检索与远程桌面 |
| **数据开放性与锁死风险** | **极高（纯本地 Go 二进制 + 标准 MCP）** | **极高（标准 Apache Iceberg/Parquet，Spark/Ray 直读）** | **极高（开源可复现基准 `FinExplainBench`）** | **极高（纯 Go 零 CGO，直接操作本地 Git）** | 低（轨迹锁死在厂商私有库，导出昂贵） | 中（需 ETL 转换才能进入数据湖） |
| **运维复杂度** | 低（`go install` + MCP 配置） | 极低（单个 `spurdb` 二进制含写入/查询/UI） | 低（轻量 Python 验证管线） | 极低（单文件原生安装包） | 免运维（高昂超额账单风险） | 高（集群分片与索引维护繁重） |

---

## ⑤ 🧪 应用落地定量收益 / FinOps TCO 对比与 7-Card 报告映射

### 5.1 40 人智能体可观测性、桌面自动化与财务对账工程团队闭式 FinOps TCO 模型（`provenance: synthetic`, `independently_reproduced=false`）
- **团队基线假设**：40 人跨 AI 平台可观测性、RPA/桌面自动化与财务科技对账工程团队，综合工程人力费率 **`$100.00/h`**。
- **Path A（商业 Agent 可观测性 SaaS 按 GB 计费 + 云浏览器分钟包 + 商业财务对账 SaaS 方案）**：
  - 商业 APM/LLM Trace SaaS 轨迹存储账单、云浏览器并发席位与财务对账模块订阅：**`$5,350.00/月`**
  - 处理云浏览器登录态失效重登、编写 ETL 导出闭源轨迹日志及人工复核 AI 编造的财务差异说明耗时：`42.5h/月 × $100.00/h =` **`$4,250.00/月`**
  - **Path A 月度总成本**：`$5,350.00 + $4,250.00 =` **`$9,600.00/月`**（年化 **`$115,200.00/年`**）
- **Path B（云厂商托管 Elasticsearch/ClickHouse + 云端 VDI 虚拟桌面集群方案）**：
  - 托管日志分析集群与云端 VDI 实例月度消耗：**`$1,640.00/月`**
  - 轨迹表 Schema 映射与 VDI 脚本维护工时：`7.6h/月 × $100.00/h =` **`$760.00/月`**
  - **Path B 月度总成本**：`$1,640.00 + $760.00 =` **`$2,400.00/月`**（年化 **`$28,800.00/年`**，较 Path A 净省 **`$7,200.00/月`**，降幅 **`-75.00%`**）
- **Path C（自托管 `ui-harness` + `SpurDB` 对象存储 Iceberg + `TruTiePro` + `cove` 开源底座）**：
  - 4 vCPU 轻量 `SpurDB` 容器与对象存储（S3/ADLS）Parquet 冷热分层开销：**`$58.00/月`**
  - Iceberg 快照自动清理与对账规则月度巡检工时：`2.32h/月 × $100.00/h =` **`$232.00/月`**
  - **Path C 月度总成本**：`$58.00 + $232.00 =` **`$290.00/月`**（年化 **`$3,480.00/年`**）
  - **Path C 较 Path A 净省**：`$9,600.00 - $290.00 =` **`$9,310.00/月`**（降幅 **`-96.98%`**，年化净省 **`$111,720.00/年`**）

```chart
{
  "data": {
    "values": [
      { "Architecture": "Path A: Commercial Trace/Browser/Audit SaaS", "CostCategory": "SaaS & Ingestion Fees", "MonthlyUSD": 5350 },
      { "Architecture": "Path A: Commercial Trace/Browser/Audit SaaS", "CostCategory": "Engineering & Audit Labor ($100/h)", "MonthlyUSD": 4250 },
      { "Architecture": "Path B: Managed Cloud ES + Cloud VDI", "CostCategory": "SaaS & Ingestion Fees", "MonthlyUSD": 1640 },
      { "Architecture": "Path B: Managed Cloud ES + Cloud VDI", "CostCategory": "Engineering & Audit Labor ($100/h)", "MonthlyUSD": 760 },
      { "Architecture": "Path C: SpurDB + ui-harness + TruTiePro Stack", "CostCategory": "SaaS & Ingestion Fees", "MonthlyUSD": 58 },
      { "Architecture": "Path C: SpurDB + ui-harness + TruTiePro Stack", "CostCategory": "Engineering & Audit Labor ($100/h)", "MonthlyUSD": 232 }
    ]
  },
  "semantic_types": {
    "Architecture": "Category",
    "CostCategory": "Category",
    "MonthlyUSD": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "Path C Cuts 40-Person Agent Trace Lake, UI-Harness & FinOps Audit TCO by 96.98% ($9,600 to $290/mo)",
    "subtitle": "Monthly cost breakdown in USD (synthetic model, independently_reproduced=false)",
    "encodings": {
      "x": "Architecture",
      "y": "MonthlyUSD",
      "color": "CostCategory"
    }
  }
}
```

### 5.2 7-Card 4:5 视觉评测报告映射（对齐 `workshops/github-trending-radar/cards.html`）
- **Card 1（Overview & Workbench）**：展示 `R1164` 四大基础设施如何打通全桌面 MCP 控制、`1 GB/s` Iceberg 轨迹湖与零幻觉财务对账。
- **Card 2（Single-Case Deep Dive）**：解析 `onehouseinc/SpurDB` 单 4-vCPU 节点接收 OTLP 轨迹、直写 Apache Iceberg 并通过 DuckDB 2.0 Arrow Flight SQL 秒级响应查询。
- **Card 3（Evaluation Matrix）**：汇总 `ui-harness` 在 Chrome CDP/原生 Mac 应用/Passkey 上的覆盖率、`SpurDB` 写入吞吐与 `TruTiePro` 虚假声明拦截率。
- **Card 4（Under the Hood）**：展示 `SpurDB` OTLP-to-Iceberg 映射 Schema 与 `TruTiePro` 声明级证据核验流。
- **Card 5（Robustness Check）**：测试高并发 Agent Span 突发写入下的 Parquet 内存缓存命中率与对账金额边界容差精度。
- **Card 6（Latency）**：对比传统日志入湖 ETL 延迟（`15–30 min`）vs `SpurDB` Iceberg 1 秒目录刷新 + DuckDB 2.0 查询（`< 1.2 s`）。
- **Card 7（My Take）**：总结 `✅ 强烈推荐场景` 与 `⛔ 不适用场景（如仅支持 Linux 容器的无头服务器端无法运行 macOS 原生无障碍树分支）`，附 `MIT` + `Apache-2.0` 许可证核验。

---

## ⑥ 🛠️ 企业引入与架构评审 Checklist（可直接复制用于架构评审会）

- [ ] **已登录 Chrome 远程调试与 macOS 权限边界（`ui-harness`）**：在启用 `browser-use/ui-harness` 时，是否仅对专用受控工作浏览器开启 `chrome://inspect/#remote-debugging`，并确保 Apple Passwords / Passkey 解锁保留系统级用户确认提示？
- [ ] **Agent OTLP 轨迹敏感载荷脱敏与 Iceberg 分区策略（`SpurDB`）**：在将全司 Agent 轨迹通过 `OTLP/HTTP` 接入 `onehouseinc/SpurDB` 写入对象存储前，是否已在 Collector 层配置 PII/密钥脱敏，并验证 Spark/Ray 对同一 Iceberg 表的只读快照隔离？
- [ ] **Arrow Flight SQL (ADBC/JDBC) 访问控制**：在向内部 BI 与数据分析师开放 `SpurDB` 的 DuckDB 2.0 Arrow Flight SQL 端点时，是否已置于企业内网网关之后并配置租户级行过滤？
- [ ] **财务对账 AI 解释“无凭证即扣留”强门禁（`TruTiePro`）**：在财务自动化流水线中，是否已强制开启 `akashvjc3/TruTiePro-Public` 的完整性与证据校验，确保任何未通过源到目标金额容差核验的 AI 解释均被自动拦截（Withhold）而不会直接写入审计报告？
- [ ] **多 Worktree 并发隔离与移动端同步加密（`cove`）**：在使用 `murongg/cove` 跨桌面与 iOS/Android 评审多个并行 Git Worktree 时，是否已确保各 Worktree 拥有独立的本地测试数据库端口以避免并发测试互相污染？

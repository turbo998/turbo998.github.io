# 🏆 R1035 里程碑：Entra ID 权限过滤企业搜索服务器（`codelibs/fess`）、免装 Office 的全格式文档处理 MCP（`EvotecIT/OfficeIMO`）、十万级并发 MCP 集成平台（`metorial/metorial-platform`）及按调用者控权且省 Token 的 Text-to-SQL 门禁（`stephenjc0/Schemagate`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 2026-12-06 Night Round 15 / 🏆 **累计第 1,035 轮里程碑 `R1035`**）
> **覆盖项目**：[`codelibs/fess`](https://github.com/codelibs/fess)（总星 **`★ 1,160`**、`182 forks`、`Apache-2.0`、Java `21+` + OpenSearch：开箱即用的自托管企业级搜索服务器，无需 OpenSearch 专业知识即可通过网页后台配置爬虫采集网站、文件共享、数据库与云存储中的 Office/PDF/ZIP 文档，原生支持 **基于角色与权限的结果过滤（RBAC Filtering）** 以及 LDAP/OIDC/SAML/SPNEGO/**Microsoft Entra ID 单点登录**与 20+ 语言分词）· [`EvotecIT/OfficeIMO`](https://github.com/EvotecIT/OfficeIMO)（总星 **`★ 761`**、`88 forks`、`MIT`、C#/.NET：无需安装 Microsoft Office 或依赖脆弱的 Windows COM 组件，即可在 Linux/Windows/macOS 上读写、编辑与转换 **Word、Excel、PowerPoint、PDF、Visio、Project、Access、OpenDocument、Apple iWork、邮件与 Markdown 等数十种格式**，同时提供 NuGet 包、PowerShell 模块 `PSWriteOffice`、CLI 与 **`officeimo mcp serve --stdio` 原生 MCP Server**）· [`metorial/metorial-platform`](https://github.com/metorial/metorial-platform)（总星 **`★ 223`**、`26 forks`、TypeScript/Python：面向企业级 Agentic AI 的开源 MCP 集成平台，专为支撑**数万至数十万并发 MCP 连接**而设计，通过单行 TypeScript/Python SDK 调用将大模型连接至数千个外部 API 与数据源）· [`stephenjc0/Schemagate`](https://github.com/stephenjc0/Schemagate)（总星 **`★ 38`**、`12 forks`、`Apache-2.0`、Python、官方 MCP 注册表认证、`pypi/schemagate`：专为解决 Text-to-SQL“全量表结构撑爆上下文 + 越权暴露敏感表”而生的表结构门禁，仅向大模型发送**与当前问题相关且调用者有权限读取的表结构子集**，在 BIRD 隐藏测试集上斩获 **`74.34 EX`**、在 UniQL Oracle 上取得 **`63.7%` 一次通过率**）
> **核心场景**：企业在构建“权限受控的全域文档搜索 + 结构化数据库问数 + 批量办公文档自动化 + 高并发 MCP 网关”的完整政企 AI 中台时，常遭遇四大拦路虎：**① 自建 Elasticsearch/OpenSearch 门槛极高，且很难把 AD/Entra ID 文档权限同步到搜索结果过滤中；② 在 Linux 容器里让智能体生成或修改 Word/Excel/PPT/Visio 时，传统方案依赖 Windows COM 组件或昂贵的商业文档 SDK（如 Aspose）；③ 数据库有几百张表，每次 Text-to-SQL 都把全库 DDL 塞进提示词不仅极贵，还会把高管薪酬表结构泄露给普通员工；④ 单体 MCP 桥接器无法支撑万人级企业的十万并发连接**。本文给出四层企业集成架构、横向选型矩阵与 45 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要一套零 OpenSearch 运维门槛、自带多源爬虫、原生支持 Microsoft Entra ID / LDAP 单点登录与“按员工角色权限过滤文档搜索结果”的开源企业搜索引擎** ➔ 选 **[`codelibs/fess`](https://github.com/codelibs/fess)（`★ 1,160`，`182 forks`，`Apache-2.0`）**。
   - **通俗原理**：Docker 镜像直接内置 OpenSearch，打开浏览器管理后台点点鼠标就能抓取内网门户、NAS 共享文件夹、数据库与 Office/PDF/ZIP 压缩包；员工用 Entra ID 登录后，搜索与 RAG 召回天然只返回该员工有权限看的文件。
2. **需要让运行在 Linux 容器或本地终端的 AI 智能体（Claude Code / Codex / Cursor）免装 Microsoft Office 直接创建、修改、转换 Word、Excel、PPT、PDF、Visio、Project 等数十种格式文件** ➔ 选 **[`EvotecIT/OfficeIMO`](https://github.com/EvotecIT/OfficeIMO)（`★ 761`，`88 forks`，`MIT`）**。
   - **通俗原理**：彻底告别卡死在服务器上的 Windows Office COM 进程和天价商业文档控件！一条 `officeimo mcp serve --stdio` 命令即可挂载为标准 MCP Server，底层纯 .NET 引擎跨平台通吃 Office 三件套、Visio 架构图、Project 甘特图与 PDF 签章。
3. **需要在 hundreds-of-tables（数百张表）的大型企业数据库中开展 Text-to-SQL，既要砍掉无关表 DDL 节省海量 Token，又要从物理上保证大模型绝看不到调用者无权访问的敏感表** ➔ 选 **[`stephenjc0/Schemagate`](https://github.com/stephenjc0/Schemagate)（`★ 38`，`12 forks`，`Apache-2.0`，BIRD 测试集 `74.34 EX`）**。
   - **通俗原理**：`Schemagate` 是拦在数据库与大模型之间的“表结构安检门”。它先按调用者身份过滤掉无权访问的表，再按问题语义精选出最小相关表子集发给模型，既防越权泄密又大幅提速降本。
4. **需要将企业内部上千个第三方 SaaS 与内部 API 封装为可扩展至十万级并发连接的统一 MCP 集成平台** ➔ 选 **[`metorial/metorial-platform`](https://github.com/metorial/metorial-platform)（`★ 223`，`26 forks`，TypeScript/Python SDK）**。
   - **通俗原理**：专为高并发生产环境设计的 MCP 连接底座，开发者只需一行 TypeScript 或 Python SDK 代码即可接入成百上千个受监控的 MCP 工具源。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源 Entra 权限搜索、全格式 Office MCP、高并发 MCP 平台与 SQL 表结构门禁四件套（Path C）vs 云厂商托管方案（Azure AI Search + Microsoft Graph Connectors + Azure Logic Apps，Path B）vs 商业搜索一体机 + 商业文档 SDK（Aspose）+ 全量 DDL 问数（Path A）怎么选？

- **四层开源政企权限受控知识、数据与办公交付中台架构（Path C）**：
  1. **十万级并发 MCP 连接与集成总线层 ➔ `metorial/metorial-platform`**：统一承载企业内部智能体对搜索、数据库与文档引擎的高并发 MCP 调用。
  2. **Entra ID / LDAP 权限感知非结构化文档检索层 ➔ `codelibs/fess`**：定时爬取内网文件共享、门户与归档包，按调用者角色返回受控文档片段。
  3. **调用者权限感知结构化 Text-to-SQL 门禁层 ➔ `stephenjc0/Schemagate`**：拦截非授权表 Schema，仅将调用者可读且与问题相关的精简 DDL 注入模型（BIRD `74.34 EX`）。
  4. **免装 Office 跨平台全格式文档生成与转换层 ➔ `EvotecIT/OfficeIMO`**：通过 `officeimo mcp serve --stdio` 将检索与问数结论渲染为原生 Word、Excel、PowerPoint、Visio 或 PDF 报告。
- **何时选云厂商托管方案（Path B）？**
  - 若企业所有文档均托管在 SharePoint Online 与 OneDrive 中，希望零运维使用 Microsoft Graph Connectors 将 ACL 权限同步至 Azure AI Search，首选 **Azure AI Search + Graph Connectors**（45 人团队月均 TCO 约 `$2,600.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当企业拥有**大量本地 NAS 文件共享与内网系统、需要在 Linux 容器内零授权费批量生成/转换 Word/Excel/PPT/Visio、并在百表级数据库 Text-to-SQL 中实施表级权限隔离**时，Path C 可将 45 人团队月度总成本从商业搜索与商业文档 SDK 方案（Path A）的 `$9,800.00/月` 降至 **`$300.00/月`**（净省 **`$9,500.00/月`**，降幅 **`96.94%`**）。

### Q2：如何将这四个项目嵌入企业“受控检索 + 权限问数 + 自动生成 Office 经营报告”流水线？

1. **第一步：部署 `Fess`（Docker 含 OpenSearch）并绑定企业 Entra ID / LDAP**：
   - 配置 `Fess` 爬虫定时索引部门 NAS、Wiki 与 PDF/Office 归档库，开启 Role-based Search Filtering，确保智能体代员工检索时严格遵循原文件 ACL。
2. **第二步：在数据仓库前部署 `Schemagate` 实施表级裁剪与权限拦截**：
   - 将企业数仓 Schema 导入 `Schemagate`，绑定员工 RBAC 角色矩阵；当智能体发起 Text-to-SQL 时，`Schemagate` 仅返回该员工有权查看的 3–5 张相关表 DDL。
3. **第三步：通过 `Metorial` 编排并调用 `OfficeIMO MCP` 输出成品报告**：
   - 智能体通过 `Metorial` SDK 汇总 `Fess` 文档证据与 `Schemagate` SQL 结果，调用 `officeimo mcp serve --stdio` 在 Linux 容器内直接生成带图表的 `.docx` 报告、`.xlsx` 明细表与 `.pptx` 简报。

### Q3：企业生产落地这四个项目有哪些红线与避坑指南？

- **架构师避坑红线**：
  1. **`Schemagate` 仅负责 Schema 暴露阶段的权限裁剪，执行阶段仍需数据库只读引擎双重兜底**：虽然 `stephenjc0/Schemagate` 从提示词源头隐藏了无权访问的表，但为防范恶意提示词盲猜表名（Blind SQL Table Guessing），底层数据库连接池仍必须绑定与调用者角色一致的数据库级 `SELECT` 视图权限或 Row-Level Security（RLS）。
  2. **`Fess` 生产部署需为 OpenSearch 分配独立 JVM 堆内存与磁盘配额**：`codelibs/fess` 基于 Java `21+` 与 OpenSearch 运行，在索引百万级 Office/PDF 附件时，应将 Fess Web 进程与 OpenSearch 数据节点的 JVM Heap 分离配置，避免爬虫解析大体积 ZIP/PDF 时触发 OOM。
  3. **`OfficeIMO.Tool` 全局 CLI/MCP 工具需匹配现代 .NET SDK 环境**：使用 `dotnet tool install --global OfficeIMO.Tool` 运行 `officeimo mcp serve --stdio` 时，需确保容器镜像已预装对应 `.NET` 运行时（或直接使用独立编译二进制），并限制 MCP 文件读写工作目录在受控沙箱内。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 15 (R1035 Milestone) Fess + OfficeIMO + Metorial + Schemagate Architecture](../../../assets/github-ai-radar-2026-12-06-r15-r1035-fess-officeimo-metorial-schemagate.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业权限搜索、免 Office 文档 MCP、十万并发 MCP 平台与受控 Text-to-SQL 选型"] --> B{"当前企业数据与文档智能体落地的核心瓶颈是什么？"}
    B -- "全量文档在 SharePoint Online，追求云端全托管 Graph 连接器" --> C["选用云厂商托管方案<br/>(Azure AI Search + Microsoft Graph Connectors)"]
    B -- "需自托管爬取网站/NAS/数据库 Office/PDF，并按 Entra ID/LDAP 角色过滤搜索结果" --> D["选用 codelibs/fess<br/>(Apache-2.0 · ★1,160 · OpenSearch 底座 + RBAC 过滤 + 20+ 语言)"]
    B -- "需在 Linux 容器/Agent 中免装 Office 读写转换 Word/Excel/PPT/PDF/Visio/Project" --> E["选用 EvotecIT/OfficeIMO<br/>(MIT · ★761 · COM-Free .NET/PSWriteOffice + officeimo mcp serve)"]
    B -- "需要支撑数万至数十万并发 MCP 连接的企业级集成平台与单行 SDK" --> F["选用 metorial/metorial-platform<br/>(★223 · 十万级并发 MCP 集成底座 + TS/Python SDK)"]
    B -- "百表级数据库 Text-to-SQL 全量 DDL 烧钱且泄密，需按权限裁剪可见表 Schema" --> G["选用 stephenjc0/Schemagate<br/>(Apache-2.0 · ★38 · BIRD 74.34 EX · 仅暴露有权限且相关的表结构)"]
```

### 3.2 企业端到端权限文档搜索、受控问数与全格式 Office 自动化参考架构图

```mermaid
flowchart LR
    subgraph Bus["1. 高并发 MCP 集成总线层"]
        MT["metorial/metorial-platform (★223)<br/>十万级并发 MCP 连接池 · TypeScript / Python 单行 SDK"]
    end

    subgraph DataSearch["2. 非结构化权限搜索与结构化 Schema 门禁层"]
        MT --> FS["codelibs/fess (Apache-2.0 · ★1.1k)<br/>Java 21 + OpenSearch · 网站/NAS/DB 爬虫 · Entra ID RBAC 过滤"]
        MT --> SG["stephenjc0/Schemagate (Apache-2.0 · ★38)<br/>BIRD 74.34 EX · 按调用者权限与问题语义裁剪表 Schema"]
    end

    subgraph DocGen["3. 免 COM 跨平台全格式文档交付层"]
        FS --> OI["EvotecIT/OfficeIMO (MIT · ★761)<br/>officeimo mcp serve --stdio · Word/Excel/PPT/PDF/Visio/Project"]
        SG --> OI
    end
```

### 3.3 员工身份透传、Fess 权限检索、Schemagate 受控问数与 OfficeIMO 报告生成时序图

```mermaid
sequenceDiagram
    participant User as 企业员工 (Entra ID 登录)
    participant Metorial as metorial/metorial-platform (MCP Bus)
    participant Fess as codelibs/fess (Entra RBAC Search)
    participant Gate as stephenjc0/Schemagate (Access-Controlled Schema)
    participant Office as EvotecIT/OfficeIMO (officeimo mcp serve)

    User->>Metorial: 1. 携带 Entra ID 角色发起“生成本部门 Q4 合同履约与财务复盘报告”
    Metorial->>Fess: 2. 检索内网 NAS 与门户 PDF/Word 合同 (Fess 自动按员工角色过滤无权文档)
    Metorial->>Gate: 3. 请求生成财务统计 SQL；Schemagate 剔除无权表与无关表，仅返回精简授权 DDL
    Gate-->>Metorial: 4. 高精度生成并执行只读 SQL (BIRD 74.34 EX 级检索精度)
    Metorial->>Office: 5. 调用 officeimo mcp serve --stdio 在 Linux 容器内免 COM 生成 Word/Excel/PPT
    Office-->>User: 6. 返回格式规范的原生 .docx / .xlsx / .pptx 与 PDF 归档包
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `codelibs/fess` (`★ 1,160`) | `EvotecIT/OfficeIMO` (`★ 761`) | `metorial/metorial-platform` (`★ 223`) | `stephenjc0/Schemagate` (`★ 38`) | 云厂商托管方案（Azure AI Search + Graph Connectors） | 商业搜索一体机 + Aspose SDK + 全量 DDL（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 基于 OpenSearch 的自托管权限感知企业搜索服务器 | 免装 Office 读写转换数十种办公格式的 .NET/PS/MCP 引擎 | 支撑十万级并发 MCP 连接的企业集成平台 | 按调用者权限与语义裁剪 Text-to-SQL 表结构的门禁 | 云原生托管企业搜索与 M365 图谱连接器 | 昂贵商业搜索软件 + 按核计费商业文档 SDK + 裸拼全库 DDL |
| **核心量化亮点** | **内置多源爬虫 + Entra ID/LDAP SSO + RBAC 结果过滤 + 20+ 语言** | **`MIT` 免费；通吃 Word/Excel/PPT/PDF/Visio/Project + 原生 MCP** | **支撑数万至数十万并发 MCP 连接 + 单行 TS/Python SDK** | **BIRD 测试集 `74.34 EX`、UniQL `63.7%`；防越权表结构泄露** | 免服务器运维、与 M365 SharePoint 原生同步 | Aspose 等商业 SDK 年费数万美元，全库 DDL 耗尽 Token 且泄密 |
| **适用场景** | 内网门户、NAS 共享盘、数据库与多格式附件权限检索 | Linux 容器/CI/Agent 批量生成修改 Office、Visio 与 PDF 文档 | 大规模多租户 Agent 应用集中管理高并发外部工具连接 | 几十至数百张表的企业数仓安全、低成本 Text-to-SQL 问数 | 纯云端 M365 文档搜索 | 预算极高的传统遗留系统 |
| **开源协议** | `Apache-2.0` | `MIT` | `NOASSERTION`（源码开放，自托管免费） | `Apache-2.0` | 商业云服务 | 闭源商业软件 |
| **月度 TCO（45 人团队）** | **四件套合建仅 `$300.00/月`**（`$60.00` OpenSearch/容器 + `2.40h` 维护） | 同左（`MIT` 协议立省每年数万美元商业文档 SDK 授权费） | 同左（自托管免除按调用次数计费的集成税） | 同左（大幅削减每次 SQL 提问的输入 Token） | **`$2,600.00/月`**（`$1,800.00` 云检索/连接器 + `8.0h` 运维） | **`$9,800.00/月`**（`$5,500.00` 商业 SDK/Token + `43.0h` 权限与 COM 排障） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：`codelibs/fess`（`★ 1,160`、`182 forks`、`Apache-2.0`）、`EvotecIT/OfficeIMO`（`★ 761`、`88 forks`、`MIT`）、`metorial/metorial-platform`（`★ 223`、`26 forks`）与 `stephenjc0/Schemagate`（`★ 38`、`12 forks`、`Apache-2.0`）元数据与 README 架构特性均通过 GitHub REST API 实测核验；由于四者来自 GitHub Search API 生态池，其 `stars_today` 严格标注为 **`not_measured`**。
> - **上游公开报告指标（`anonymized_reported`, `independently_reproduced=false`）**：`stephenjc0/Schemagate` 在 **BIRD hidden test set 上的 `74.34 EX`** 与 **UniQL Oracle 上的 `63.7%` 一次通过率**引自上游公开评测徽标与基准目录。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **45 人企业全域搜索、数据工程与文档自动化团队**（全载工程时薪 `$100.00/h`）月度 TCO 由闭合方程计算并由 `tests/radar-integration.cjs` 自动核验：

| 方案路径 | 月度商业文档 SDK、搜索授权与全量 DDL Token 费 | 月度 Windows COM 崩溃排障、ACL 同步与 SQL 越权审计工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：商业文档 SDK (Aspose) + 商业搜索 + 全库 DDL 裸塞** | `$5,500.00` | `43.0h` | `$4,300.00` | **`$9,800.00`** | `$117,600.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管方案 (`Azure AI Search + Graph Connectors`)** | `$1,800.00` | `8.0h` | `$800.00` | **`$2,600.00`** | `$31,200.00` | `-$7,200.00/月` (`-73.47%`) |
| **Path C：开源四件套 (`fess` + `OfficeIMO` + `metorial` + `Schemagate`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,500.00/月` (`-96.94%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【`Fess` Entra ID / LDAP 文档级 RBAC 验证】** 在 `codelibs/fess` 上线前，是否用不同部门员工账号实测验证了搜索结果严格过滤掉了无权访问的共享文件夹与 PDF/Office 文档？
- [ ] **【`Schemagate` 表结构门禁 + 数据库 RLS 双重校验】** 在 Text-to-SQL 链路接入 `stephenjc0/Schemagate` 后，是否同时在底层数据库连接上绑定了只读角色，实现“Prompt 层看不见无权表 + 执行层查不出无权行”的双保险？
- [ ] **【`OfficeIMO` 容器无头运行测试】** 在 Linux Docker 容器中运行 `officeimo mcp serve --stdio` 处理 Word/Excel/PPT/PDF/Visio 时，是否配置了常用中文字体包以确保渲染 PDF 时排版零乱码？
- [ ] **【`Metorial` 连接池限流与超时保护】** 在自托管 `metorial/metorial-platform` 承载高并发 MCP 连接时，是否为下游慢速 API 配置了熔断器与租户级并发配额？
- [ ] **【商业合规核验】** `codelibs/fess`（`Apache-2.0`）、`EvotecIT/OfficeIMO`（`MIT`）与 `stephenjc0/Schemagate`（`Apache-2.0`）均可直接用于商业闭源产品；`metorial-platform` 若需商业再分发请先确认其仓库许可条款。

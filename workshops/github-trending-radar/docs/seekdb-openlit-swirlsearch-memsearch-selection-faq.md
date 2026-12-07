# 🏆 R1090 里程碑：OceanBase 支持 `FORK/MERGE` 沙箱与 `1,523 QPS` 流式写查的智能体状态数据库（`oceanbase/seekdb`）、OpenTelemetry 原生 AI ROI 与 GPU 成本监控平台（`openlit/openlit`）、零数据搬迁联邦式企业 RAG 搜索引擎（`swirlai/swirl-search`）及 Zilliz 跨 8 大马具自动提炼程序性 Skill 与 `Jev` 重排的统一记忆层（`zilliztech/memsearch`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 `2026-12-07` Night Round 26 / **🏆 累计第 1,090 轮里程碑 `R1090 Milestone!`**）
> **覆盖项目**：[`oceanbase/seekdb`](https://github.com/oceanbase/seekdb)（总星 **`★ 3,270`**、`1,357 forks`、`Apache-2.0`、C++：OceanBase 开源的 AI 原生智能体状态存储数据库 [**"Write. Search. Fork. The State Store for AI Agents"**]，兼容 MySQL 协议与完整 ACID，支持内嵌式 [`pip install pyseekdb` / JS / Go] 或独立 Server 部署，单条 SQL 融合**向量 + 全文 + 标量查询**，首创 **Copy-on-Write [COW] `FORK/MERGE` 数据库级分支沙箱**，并凭借异步 Change Stream + 双层 HNSW 架构在流式边写边查基准 [`vdb-streambench`] 上跑出 **`1,523 QPS` 与 `21.7 ms` 并发 P99 延迟 [Milvus 的 `10.7×`、Elasticsearch 的 `3.2×`]**）· [`openlit/openlit`](https://github.com/openlit/openlit)（总星 **`★ 3,140`**、`505 forks`、`Apache-2.0`、TypeScript：打通 70+ 集成 [Claude Code、Codex、Cursor、LangGraph、CrewAI 等] 的 **OpenTelemetry 原生 AI ROI 可观测、评测、护栏、Prompt 管理与 GPU/Token 成本监控平台**）· [`swirlai/swirl-search`](https://github.com/swirlai/swirl-search)（总星 **`★ 3,045`**、`292 forks`、`Apache-2.0`、Python：**零数据搬迁 [Zero-ETL] 联邦式企业 AI 搜索与 RAG 平台**，无需把全公司敏感数据复制进第二个向量数据库，直接以当前用户的原生权限实时联合查询各业务系统、重排并生成带可点击引证的回答）· [`zilliztech/memsearch`](https://github.com/zilliztech/memsearch)（总星 **`★ 3,015`**、`303 forks`、`MIT`、Python：向量数据库巨头 Zilliz 开源的**跨 8 大编码智能体 [`Claude Code`、`Codex`、`Antigravity`、`DeepSeek Harness`、`OpenClaw`、`OpenCode`、`Pi`、`WorkBuddy`] 统一语义与程序性记忆层**，基于 Markdown [`PROJECT.md` / `USER.md`] + 向量存储，支持**将高频重复工作流自动提炼为可安装 Agent Skill [Skills from memory]**，并内置免本地模型下载的 **`Jev` TypeSafe API 重排**）
> **核心场景**：企业在构建高并发流式写入+毫秒后即查的智能体状态底座、打通 100+ 存量系统的权限安全 RAG、跨 8 款编码马具共享长效记忆并监控 AI 投入产出比（ROI）时，面临四大架构痛点：**① 智能体一边高频写状态一边立刻做混合检索，传统向量数据库在实时建索引时 P99 延迟剧烈抖动，且多智能体试错时无法对数据库做零拷贝 `FORK` 与安全 `MERGE`；② 传统企业 RAG 要求把 SharePoint、Jira、CRM 数据全量 ETL 同步到外部向量库，不仅多出一份高风险数据副本，源系统的细粒度文档权限还会彻底失真；③ 工程师上午用 Claude Code、下午用 DeepSeek Harness 或 Codex，记忆互不相通，重复操作无法自动沉淀为程序性 Skill；④ 缺乏一套原生兼容 OpenTelemetry 且同时覆盖编码马具、业务 Agent 与底层 GPU 利用率的 AI ROI 账本**。本文以 [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md) 为标杆，给出四层企业集成架构、横向选型矩阵与 45 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要一个兼容 MySQL、单条 SQL 搞定“向量+全文+标量”混合检索、支持像 Git 一样 `FORK/MERGE` 写时复制沙箱，且在流式边写边查下保持 `1,523 QPS / 21.7ms P99`（Milvus 的 `10.7×`）的智能体状态库** ➔ 选 **[`oceanbase/seekdb`](https://github.com/oceanbase/seekdb)（`★ 3,270`，`1,357 forks`，`Apache-2.0`）**。
   - **通俗原理**：既能 `pip install pyseekdb` 零运维内嵌进 Python/JS/Go 进程，也能跑独立 MySQL 协议服务端。写事务提交不阻塞等索引，由后台 Change Stream 异步更新增量 HNSW（查询同时合并增量与快照 HNSW），让 P99 稳如直线；智能体试探性修改数据前直接 `FORK` 一个 COW 分支，验证成功再 `MERGE`。
2. **需要跨全公司多个业务系统做企业级 AI 搜索与引证问答，但绝不允许把数据搬出原系统、绝不维护第二份向量库副本、且 100% 继承员工在源系统的原生权限** ➔ 选 **[`swirlai/swirl-search`](https://github.com/swirlai/swirl-search)（`★ 3,045`，`292 forks`，`Apache-2.0`）**。
   - **通俗原理**：联邦式实时检索（Federated Search）。用户提问时，`SWIRL` 带着该用户的身份凭据实时并发查询各源系统 API，在内存中完成跨源结果重排与引证生成，2 分钟 Docker 即可启动，彻底免除 ETL 管道与权限同步噩梦。
3. **需要让 Claude Code、Codex、DeepSeek Harness、Antigravity、OpenClaw、OpenCode、Pi、WorkBuddy 八大智能体共享同一份记忆，自动维护 `PROJECT.md/USER.md`、把重复操作提炼成 `Skill` 并用 `Jev` 重排** ➔ 选 **[`zilliztech/memsearch`](https://github.com/zilliztech/memsearch)（`★ 3,015`，`303 forks`，`MIT`）**。
   - **通俗原理**：Zilliz 团队出品的三层记忆体系：语义记忆 + 后台自动整理的 `PROJECT.md/USER.md` + 第三层“程序性记忆（Skills from memory，自动把你常跑的工作流蒸馏为可安装 Skill）”，并支持通过 TypeSafe API 调用 `Jev` 模型重排中英文检索结果。
4. **需要基于 OpenTelemetry 统一追踪编码马具与业务智能体的每一次 LLM/工具调用、执行安全护栏与评测、并实时监控 Token 账单与 GPU 利用率（“Same Agent, Smaller Bill!”）** ➔ 选 **[`openlit/openlit`](https://github.com/openlit/openlit)（`★ 3,140`，`505 forks`，`Apache-2.0`）**。
   - **通俗原理**：对接 70+ 框架与马具的开源 AI ROI 智能层，把每一笔异常花销或失败轨迹直接转化为马具层优化闭环。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源四件套（Path C）vs 云厂商托管 PaaS（云端向量数据库 + 云端企业搜索 + 云监控，Path B）vs 独立部署向量/全文/关系三套集群 + 重型 ETL 权限同步 + 商业 APM（Path A）怎么选？

- **四层开源 `seekdb` 状态分支存储、Zero-ETL 联邦企业搜索、Zilliz 八马具自提炼记忆与 OpenLIT FinOps 可观测架构（Path C）**：
  1. **智能体 ACID 状态存储、混合检索与 COW `FORK/MERGE` 沙箱层 ➔ `oceanbase/seekdb`**：单库替代“MySQL + 向量库 + Elasticsearch”，为智能体提供 `1,523 QPS / 21.7ms P99` 边写边查与分支试错沙箱。
  2. **零数据搬迁（Zero-ETL）源系统原生权限联邦 RAG 层 ➔ `swirlai/swirl-search`**：在不允许复制数据的合规场景下，实时跨企业存量系统检索并生成带引证回答。
  3. **跨 8 大编码马具统一记忆、程序性 Skill 提炼与 `Jev` 重排层 ➔ `zilliztech/memsearch`**：打通 `Claude Code`、`Codex`、`DeepSeek Harness`、`Pi` 等 8 大工具的跨会话记忆与自动技能生成。
  4. **OpenTelemetry 原生 AI ROI、护栏与 GPU/Token 成本治理层 ➔ `openlit/openlit`**：全景监控智能体马具链路、评测得分与硬件/Token 账单。
- **何时优先选云厂商托管 PaaS（Path B）？**
  - 当企业数据全部集中在单一公有云存储桶且无需跨本地异构 SaaS 联邦查询或数据库级 COW `FORK` 时，可选用云托管服务（45 人团队月均 TCO 约 `$2,550.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当企业希望**用 `seekdb` 一库收敛向量/全文/SQL 并获得 `10.7×` 流式写查吞吐与 `FORK` 沙箱、用 `SWIRL` 零 ETL 实时检索存量系统、用 `memsearch` 打通 8 大编码马具记忆、并用 `OpenLIT` 压降账单**时，Path C 可将 45 人团队月度总成本从传统多集群+ETL 方案（Path A）的 `$9,800.00/月` 降至 **`$300.00/月`**（净省 **`$9,500.00/月`**，降幅 **`96.94%`**）。

### Q2：如何在企业生产与研发体系中集成这四个项目？

1. **第一步：部署 `oceanbase/seekdb` 作为智能体统一状态与混合检索底座**：
   - 研发阶段直接 `pip install -U pyseekdb`（或用 JS/Go 内嵌 SDK）快速启动；生产环境以 MySQL 协议 Server 部署，利用双层 HNSW 承载高频流式写查，并在智能体执行探索性写操作前调用 `FORK` 创建隔离数据分支。
2. **第二步：部署 `swirlai/swirl-search` 对接企业内部不允许搬迁的敏感业务系统**：
   - 使用 Docker 2 分钟启动 `SWIRL Community`，配置各业务系统的实时连接器与用户权限透传，实现零 ETL 联邦 RAG。
3. **第三步：在开发端安装 `zilliztech/memsearch` 插件并将全栈遥测接入 `openlit/openlit`**：
   - 在 `Claude Code`、`Codex`、`DeepSeek Harness`、`Pi` 中安装 `memsearch`（开启 `Jev` 重排与后台 `Skills from memory` 提炼），同时将 OTel 端点指向自托管的 `OpenLIT` 监控成本与质量。

### Q3：企业生产落地这四个项目有哪些红线与避坑指南？

- **架构师避坑红线**：
  1. **区分“智能体自身高频读写状态（选 `oceanbase/seekdb`）”与“跨数十个外部 SaaS 零拷贝按权限查询（选 `swirlai/swirl-search`）”**：两者在企业架构中是黄金互补而非替代关系——智能体自身的会话状态、知识切片、待办账本与需要 `FORK/MERGE` 试错的数据存进 `seekdb`；而散落在全公司 ERP/CRM/工单系统且严禁复制出域的外部数据，通过 `SWIRL` 联邦实时查询。
  2. **在 `zilliztech/memsearch` 中开启后台自动维护与程序性技能提炼时，定期检视 `PROJECT.md`、`USER.md` 与生成的 Skill**：`memsearch` 会在后台把高频工作流蒸馏为第三层程序性记忆（Installable Skills），架构师可在 DeepSeek Harness 的只读记忆浏览器（read-only memory browser）中定期核验提炼出的技能质量。
  3. **明确区分 `SWIRL Community`（`Apache-2.0` 免费自托管）与 `SWIRL Enterprise` 的功能边界**：开源社区版已包含完整的零 ETL 联邦检索、用户权限透传、跨源重排与引证生成；若需三阶段重排器（three-pass reranker）、标准答案库（canonical answers）与内置企业 MCP Server，再评估是否升级企业版或自行在外层封装 MCP。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 26 (R1090 Milestone) OceanBase seekdb + OpenLIT + SWIRL Search + Zilliz memsearch Architecture](../../../assets/github-ai-radar-2026-12-07-r26-r1090-seekdb-openlit-swirlsearch-memsearch.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["🏆 R1090里程碑：企业Agent状态数据库、零ETL联邦RAG、8马具记忆与AI ROI可观测选型"] --> B{"当前团队最核心的数据存储与知识治理诉求是什么？"}
    B -- "纯单云静态文档托管，无高频边写边查或跨系统零ETL诉求" --> C["选用云厂商托管 PaaS<br/>(托管云向量数据库 + 云端企业搜索 + 云监控)"]
    B -- "需要1,523 QPS流式边写边查(10.7x Milvus)、单SQL混查与COW FORK/MERGE沙箱" --> D["选用 oceanbase/seekdb<br/>(Apache-2.0 · ★3,270 · OceanBase出品 · MySQL兼容 + 双层HNSW + FORK沙箱)"]
    B -- "用OpenTelemetry统一追踪70+框架/马具并监控评测、护栏、Token与GPU账单" --> E["选用 openlit/openlit<br/>(Apache-2.0 · ★3,140 · Same Agent, Smaller Bill! · OTel原生AI ROI平台)"]
    B -- "在不搬迁数据、不建向量副本的前提下按用户原生权限实时跨系统联邦RAG" --> F["选用 swirlai/swirl-search<br/>(Apache-2.0 · ★3,045 · Zero-ETL联邦搜索 + 原生权限透传 + 引证问答)"]
    B -- "让CC/Codex/DSH/Pi等8大马具共享记忆、用Jev重排并自动把重复操作提炼为Skill" --> G["选用 zilliztech/memsearch<br/>(MIT · ★3,015 · Zilliz出品 · 8平台统一记忆 + Skills from Memory + Jev)"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph SharedMemory["1. Zilliz 8 马具共享记忆层"]
        MEMS["zilliztech/memsearch (MIT · ★3.0k)<br/>覆盖 CC/Codex/DSH/Pi 等 8 平台 · Jev 重排 · 自动提炼 Skill"]
    end

    subgraph StateStore["2. OceanBase 智能体状态与 FORK 库"]
        MEMS --> SEEK["oceanbase/seekdb (Apache-2.0 · ★3.2k)<br/>1,523 QPS (21.7ms P99) · 向量+全文+标量 SQL · COW FORK/MERGE"]
    end

    subgraph FederatedRAG["3. 零 ETL 联邦企业搜索层"]
        MEMS --> SWIRL["swirlai/swirl-search (Apache-2.0 · ★3.0k)<br/>数据不出原系统 · 继承用户原生权限 · 实时跨源重排与引证"]
    end

    subgraph Observability["4. OTel AI ROI 与 GPU 成本层"]
        SEEK --> OLIT["openlit/openlit (Apache-2.0 · ★3.1k)<br/>70+ 集成 OTel 追踪 · 评测与护栏 · Token/GPU ROI 大盘"]
        SWIRL --> OLIT
    end
```

### 3.3 端到端 `memsearch` 跨马具召回、`seekdb` COW 分支沙箱推演、`SWIRL` 零 ETL 联邦查询与 `OpenLIT` ROI 审计时序图

```mermaid
sequenceDiagram
    participant Eng as 架构师 / 智能体 (Claude Code / DeepSeek Harness / Codex)
    participant Mem as zilliztech/memsearch (8-Platform Memory & Jev Rerank)
    participant Seek as oceanbase/seekdb (1,523 QPS & COW FORK Sandbox)
    participant Swirl as swirlai/swirl-search (Zero-ETL Federated RAG)
    participant Olit as openlit/openlit (OTel AI ROI & Cost Guard)

    Eng->>Mem: 1. 唤起会话，memsearch 自动召回跨马具历史记忆、PROJECT.md 与已提炼的程序性 Skill (经 Jev 重排)
    Eng->>Seek: 2. 执行 FORK 创建写时复制数据库沙箱，以 1,523 QPS / 21.7ms P99 执行流式写入与向量+全文+标量 SQL 混查
    Eng->>Swirl: 3. 针对禁止搬迁的外部业务系统，通过 SWIRL 以用户原生权限发起 Zero-ETL 实时联邦检索并获取引证
    Seek->>Seek: 4. 沙箱推演验证通过后执行 MERGE 合入主状态分支
    Eng-->>Olit: 5. 全链路 OTel Spans、评测得分、护栏结果与 GPU/Token 成本实时汇聚至 OpenLIT ROI 看板
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `oceanbase/seekdb` (`★ 3,270`) | `openlit/openlit` (`★ 3,140`) | `swirlai/swirl-search` (`★ 3,045`) | `zilliztech/memsearch` (`★ 3,015`) | 云厂商托管 PaaS（云向量库 + 云搜索 + 云监控） | 多套独立集群 + 重型 ETL + 商业 APM（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | OceanBase 出品支持 `FORK/MERGE` 与流式混合检索的 AI 原生状态库 | 基于 OpenTelemetry 的 AI ROI、评测、护栏与 GPU/成本可观测平台 | 零数据搬迁（Zero-ETL）、继承源权限的联邦式企业 AI 搜索与 RAG | Zilliz 出品跨 8 大编码马具、支持 `Jev` 重排与自动提炼 Skill 的记忆层 | 云端分立托管向量库、全文检索与监控服务 | 同时维护 MySQL+Milvus+ES 三套集群、编写复杂 ETL 同步管道与商业 APM |
| **核心量化指标** | **`★ 3,270`（`1,357 forks`）；`1,523 QPS`（Milvus 的 `10.7×`、`21.7ms` P99）** | **`★ 3,140`；支持 `70+` 框架/马具集成 + OTel 原生 + GPU 监控** | **`★ 3,045`；`0` 数据副本搬迁 + `2` 分钟 Docker 部署 + 原生权限** | **`★ 3,015`；打通 `8` 大马具 + 三层记忆（含程序性 Skill 提炼）** | 99.9% SLA、托管基础设施 | 实时写入下索引锁阻塞 P99 飙升、ETL 数据副本权限失真、三套集群运维重 |
| **适用场景** | 智能体高频流式边写边查、向量+全文+标量融合 SQL、数据库级分支沙箱试错 | 编码马具与生产 Agent 的成本优化、Prompt 治理、护栏拦截与 GPU 监控 | 严禁复制敏感数据出域、需跨多套存量业务系统实时按权限检索的企业 RAG | 混用 Claude Code、Codex、DSH、Pi、OpenClaw 的团队共享记忆与自动技能沉淀 | 静态单云文档库与轻量级应用 | 受困于多库数据一致性同步与高昂商业可观测账单的传统架构 |
| **开源协议** | `Apache-2.0` | `Apache-2.0` | `Apache-2.0` | `MIT` | 商业云服务 | 闭源商业 SaaS |
| **月度 TCO（45 人团队）** | **四件套合建仅 `$300.00/月`**（`$60.00` 容器/存储资源 + `2.40h` 维护） | 同左（Apache-2.0 免费自托管替代高价商业 APM） | 同左（省去整套外部向量集群与 ETL 管道成本） | 同左（Markdown + 本地/轻量向量零席位费） | **`$2,550.00/月`**（`$1,750.00` 云消费 + `8.0h` 运维） | **`$9,800.00/月`**（`$5,500.00` 多集群/APM + `43.0h` ETL 维护） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：本轮四个仓库的 Star、Fork、语言与许可证元数据均通过 GitHub REST API 实时核验（`oceanbase/seekdb` `★ 3,270`、`openlit/openlit` `★ 3,140`、`swirlai/swirl-search` `★ 3,045`、`zilliztech/memsearch` `★ 3,015`）；`stars_today` 严格标注为 **`not_measured`**。
> - **上游公开报告指标（`anonymized_reported`, `independently_reproduced=false`）**：`oceanbase/seekdb` 在 `oceanbase/vdb-streambench` 上的 `1,523 QPS` 流式写查吞吐與 `21.7 ms` 并发 P99 延迟（Milvus 的 `10.7×`、Elasticsearch 的 `3.2×`）及 COW `FORK/MERGE` 沙箱、`openlit/openlit` 的 70+ OTel 集成、`swirlai/swirl-search` 的 Zero-ETL 联邦检索、以及 `zilliztech/memsearch` 的 8 平台支持、`Jev` TypeSafe API 重排与 `Skills from memory` 均引自各项目官方 README 原文。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **45 人企业智能体状态数据库、联邦 RAG 与 FinOps 治理团队**（全载工程时薪 `$100.00/h`）月度 TCO 对比由闭合参数方程计算得出，并由 `tests/radar-integration.cjs` 自动校验：

| 方案路径 | 月度多套数据库集群、ETL 管道与商业 APM 费用 | 月度跨库 ETL 权限同步、P99 索引抖动排障与跨马具重训工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：分立向量/全文/SQL 集群 + 重型 ETL 同步 + 商业 APM** | `$5,500.00` | `43.0h` | `$4,300.00` | **`$9,800.00`** | `$117,600.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管 PaaS (`托管云向量库 + 云企业搜索 + 云监控`)** | `$1,750.00` | `8.0h` | `$800.00` | **`$2,550.00`** | `$30,600.00` | `-$7,250.00/月` (`-73.98%`) |
| **Path C：开源四件套 (`seekdb` + `openlit` + `swirl-search` + `memsearch`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,500.00/月` (`-96.94%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【`oceanbase/seekdb` 异步双层 HNSW 边写边查与 COW `FORK/MERGE` 沙箱】** 在构建高频写入且毫秒后即查的智能体状态层时，是否已使用 `seekdb` 一库收敛向量、全文与标量 SQL，并在高风险状态变更前调用 `FORK` 创建写时复制沙箱分支？
- [ ] **【`swirlai/swirl-search` 敏感存量系统 Zero-ETL 联邦检索与源权限透传】** 面对严禁复制数据出域的内部系统，是否已采用 `SWIRL` 联邦实时检索替代脆弱的 ETL 向量同步管道，确保查询严格受限于当前登录用户的源系统权限？
- [ ] **【`zilliztech/memsearch` 跨 8 大编码马具记忆打通与 `Skills from memory`】** 是否已为团队使用的 `Claude Code`、`Codex`、`DeepSeek Harness`、`Pi` 等装配 `memsearch` 插件，开启 `Jev` 重排与后台程序性 Skill 自动提炼？
- [ ] **【`openlit/openlit` OpenTelemetry 全链路成本、护栏与 GPU ROI 监控】** 是否已通过 `OpenLIT` 统一采集各智能体与编码马具的 OTel 遥测，建立按任务与模型维度的 Token + GPU 成本 ROI 看板？

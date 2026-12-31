# pgvector企业选型：SQL共存、1.0升级与托管版本核验FAQ

> 中文 | [English](r56-pgvector-enterprise-sql-retrieval.en.md) · pgvector/pgvector · 2026-12-31 · Round 56
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

业务资料、租户规则和团队能力已在PostgreSQL，先评估pgvector通常比立即新增专用向量服务更易复用。它在数据库内存储/查询向量，不生成所有Embedding，也不把检索距离变成答案概率。要按实际PostgreSQL、扩展和索引版本验收，尤其不能把旧0.8配置习惯直接套到当前1.0。

适合把产品文档、支持条目或结构化业务元数据与向量一起管理，复用SQL关联、事务和数据库运营。收益来自少一个数据副本/服务及更直接的业务关联，不是所有规模都胜过专用引擎。本文未安装扩展、查询数据库、启用云资源或运行召回/模型测试。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: pgvector、自建/托管PostgreSQL、专用引擎与云搜索怎么选？

已有关系数据、SQL过滤和DBA能力，先用同业务查询评估pgvector；若独立检索容量/租户负载、检索功能或运维边界确有缺口，再比较Qdrant/Weaviate/Milvus。Azure Database for PostgreSQL支持vector扩展，但云上可用版本、权限、规格和升级窗口要查目标环境；已有Azure AI Search则比较全文/向量混合检索。GitHub API许可NOASSERTION保留，固定全文是PostgreSQL式宽松许可，不误写MIT；模型/托管合同另核。

### Q2: 应用、向量、SQL权限和源资料怎样保持一致？

受信应用认证用户并确定允许范围，授权摄取写源ID、版本、内容与固定Embedding模型信息；资料和向量可在相同数据库事务中维护，但外部源/模型调用不会因此自动成为同一事务。查询要核真实数据库角色、SQL权限和按需配置的行级策略，不能假设安装vector即自带租户规则。PostgreSQL行级策略有所有者/特权角色语义，需按真实应用连接角色验收。连接池的身份上下文、删除、备份恢复和源版本也纳入测试；模型出站另审。

### Q3: 1.0、精确/近似检索与托管升级有哪些必须先核的变化？

固定CHANGELOG将1.0.0标为2026-12-08，README要求PostgreSQL15+；主分支还有1.0.1 unreleased，GitHub releases空数组不等没有版本。1.0改变部分默认检索行为，不能仅复述旧版调参；按真实过滤、租户分布与计划测试候选数量/排序和资源影响。精确只相对已存向量/度量，不代表资料完整或答案正确；近似路径要验业务质量，不引用文档速度当实测。托管平台须查已装/可用扩展与回滚，不能用上游tag推其已支持，备份存在也不等恢复已演练。

## 🧭 直观可视化图解

![编号式企业职责流](r56-pgvector-enterprise-sql-retrieval.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要SQL业务资料和向量共存？"}
 B -->|是| C["pgvector/pgvector + 受控试点"]
 B -->|否| D["比较Azure PostgreSQL + vector / Dedicated vector service / Azure AI Search / Foundry IQ"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["业务入口 / 认证主体与数据库角色"]
 N1["资料摄取 / 源版本、内容与允许范围"]
 N2["Embedding / 固定模型与单独数据出口"]
 N3["PostgreSQL / 业务行、向量与事务"]
 N4["查询门禁 / SQL权限、行策略与租户上下文"]
 N5["检索规划 / 过滤、精确/近似与候选"]
 N6["交付验收 / 来源、引用与答案质量"]
 N7["数据库运营 / 扩展、索引、容量与恢复"]
 N0 --> N1
 N1 --> N2
 N2 --> N3
 N3 --> N4
 N4 --> N5
 N5 --> N6
 N6 --> N7
```

```mermaid
sequenceDiagram
 participant U as 请求者
 participant P as 策略服务
 participant A as Agent
 participant D as 企业数据
 participant H as 评审者
 U->>P: 带范围的业务任务
 P->>A: 核准身份与边界
 A->>D: 按权限读取
 A->>H: 证据与变更建议
 H->>P: 独立写入审批
 P-->>U: 可审计完成或显式失败
```

## 📊 同类开源与商业云服务横向选型矩阵

| 方案 | 定位/场景 | 集成成本 | 运维复杂度 | 协议/许可 | TCO边界 |
| --- | --- | --- | --- | --- | --- |
| pgvector on owned PostgreSQL | SQL业务资料和向量共存 | 扩展、角色、模型与查询计划 | 既有DBA加向量索引容量 | 固定PostgreSQL式许可；API未分类 | 少搬数据，不代表零新增运维 |
| Azure PostgreSQL + vector | 托管关系库中的向量能力 | 允许列表、每库启用与实际版本 | 云平台与应用DB责任 | 扩展、模型和Azure服务条款 | 上游版本与托管可用版本分核 |
| Dedicated vector service | 独立Qdrant/Weaviate/Milvus检索 | 新服务、数据副本和同步 | 独立检索平台或托管 | 逐产品核心与企业条款 | 先证明功能/容量缺口再拆分 |
| Azure AI Search / Foundry IQ | 托管全文/向量/混合搜索 | 索引、权限与生成链路 | 搜索服务与业务数据治理 | 服务/API/模型条款 | 比较既有云索引的全链路成本 |

把向量放进关系库可减少系统数量，但会与业务数据共享容量、升级和恢复窗口。拆为专用服务能独立运营，却引入复制、同步与另一套权限边界。

## 🧪 应用落地收益/TCO 与 7-Card

合成规划：每月3000项同验收知识支持任务；人工0.20h，完整辅助保留0.08h。不把全RAG人工收益只归pgvector，数据库/模型金额均预算。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 3000 任务/月; $100/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工查阅基线 | 0.2 | 0 | 0 | 0 | 0 | 0 | 60000.00 |
| 既有SQL加向量情景 | 0.08 | 18 | 168 | 500 | 1100 | 0 | 28800.00 |
| 托管SQL/向量情景 | 0.08 | 11 | 120 | 850 | 1100 | 400 | 28450.00 |
| 独立检索平台情景 | 0.1 | 22 | 216 | 750 | 1000 | 300 | 36050.00 |

业务库竞争、过滤/租户分布、索引维护、备份、Embedding和人工质量复核另估；没有召回率、吞吐、SQL计划或时延实测。

[7-Card 证据卡片](r56-pgvector-enterprise-sql-retrieval.cards.html) · [交互学习页面](r56-pgvector-enterprise-sql-retrieval.html) · [封存专题数据](r56-pgvector-enterprise-sql-retrieval.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 先验既有SQL能否满足同业务任务。
- [ ] API许可未分类与全文许可分别记录。
- [ ] 目标PostgreSQL、vector与索引版本固定。
- [ ] 主体、数据库角色和租户上下文可信。
- [ ] SQL权限/行策略按真实应用角色测试。
- [ ] 升级默认、过滤、候选与业务质量一起验。
- [ ] 源版本、删除、模型迁移和外部事务分清。
- [ ] 容量竞争、备份恢复和全链路费用闭合。

**公开来源**:
- [Pinned pgvector · 2c3ccd4a2a7e22e1fb9a568340e5b15b32918665](https://github.com/pgvector/pgvector/blob/2c3ccd4a2a7e22e1fb9a568340e5b15b32918665/README.md)
- [Fixed full license, API NOASSERTION retained separately](https://github.com/pgvector/pgvector/blob/2c3ccd4a2a7e22e1fb9a568340e5b15b32918665/LICENSE)
- [1.0.0 date/default changes and 1.0.1 unreleased status](https://github.com/pgvector/pgvector/blob/2c3ccd4a2a7e22e1fb9a568340e5b15b32918665/CHANGELOG.md)
- [PostgreSQL official row-policy and role semantics](https://www.postgresql.org/docs/current/ddl-rowsecurity.html)
- [Microsoft official vector extension enablement](https://learn.microsoft.com/en-us/azure/postgresql/extensions/how-to-use-pgvector)
- [Microsoft official hybrid-search alternative](https://learn.microsoft.com/en-us/azure/search/hybrid-search-overview)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

> 核查日期 2027-01-01 · 来源核查把握：中（当前官方文档，不是运行效果或模型置信度）。全部成本输入为合成情景；承诺前复核当前价格与功能。 [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)

# Weaviate企业选型：租户生命周期、模型出口与混合许可FAQ

> 中文 | [English](r57-weaviate-enterprise-multitenant-search.en.md) · weaviate/weaviate · 2026-12-31 · Round 57
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

企业需对象/向量存储、混合检索及可选模型集成，可评估Weaviate；已有SQL向量或云搜索先按同任务比较。先定义真实租户、可读范围、Embedding/生成出口与保留，再选自建/Cloud。固定主仓已是BSD核心与单独企业许可的混合，不能沿用“整仓全BSD”的历史印象。

适合多客户知识支持、产品/内容语义检索与带元数据的推荐候选。可在检索链整合Embedding、重排或生成，但每个模型出口和费用仍需批准。价值必须由真实查询/授权/引用与业务结果验证；本专题未运行Weaviate、导入资料、测试租户/TTL/恢复或调用模型。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: 自建、Cloud、已有向量库与云搜索如何选，许可有什么变化边界？

若需要对象+向量、混合检索和模型集成，可比较Weaviate；只缺向量能力先验已有PostgreSQL或Qdrant，已有Azure AI Search则复用全文/向量混合检索。GitHub API的NOASSERTION原样保留；固定LICENSE明确企业目录外BSD-3-Clause，企业目录单独授权，不把全部功能一概判免费或收费。模型、Cloud、支持和客户端条款另核。自建换控制也承担身份、容量、升级和恢复；README示例镜像与所见1.41.3发布不混为同版。

### Q2: 向量化、生成、多租户和角色怎样形成清晰边界？

导入可用集成模型自动向量化，也可带自有向量；近文本查询、重排、生成可能调用各自模型，数据库在自有云不代表原文永不出站。入口认证主体并绑定受信租户，Collection开启多租户后各租户独立分片，但租户选择与角色授权仍要正确关联。自动创建租户会将大小写/拼写差异当新租户，不能让不受控名称扩大数据域。Collection、Tenant、对象、备份和角色管理权限分别验；角色未授予不等显式deny，多角色组合按真实权限测试。

### Q3: TTL、租户状态与备份恢复为什么不能只看一个绿色状态？

当前TTL按Collection配置，没有独立租户TTL；可按对象DATE属性决定到期。到期对象由后台定期删除，查询是否先排除要配置，聚合仍可能计入未删除对象。源撤权、缓存/备份和下游副本保留另验。当前备份含active/inactive租户，但offloaded跳过；inactive支持有最低版本/回补条件，旧文档只含active不能泛化。备份按实例/Collection恢复，不能单独恢复一租户；角色/用户也不是默认随数据恢复。1.41还有文件系统前提，升级与恢复要实际演练。

## 🧭 直观可视化图解

![编号式企业职责流](r57-weaviate-enterprise-multitenant-search.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要对象/向量与模型集成检索？"}
 B -->|是| C["weaviate/weaviate + 受控试点"]
 B -->|否| D["比较Weaviate Cloud / Enterprise / Existing PostgreSQL / Qdrant / Azure AI Search / Foundry IQ"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["业务入口 / 认证主体与受信租户映射"]
 N1["资料导入 / 源版本、对象与向量"]
 N2["模型路径 / 自带向量或明确Embedding出口"]
 N3["检索范围 / Collection、Tenant与对象权限"]
 N4["候选处理 / 混合、重排与可选生成"]
 N5["生命周期 / 到期、查询排除与后台删除"]
 N6["恢复范围 / 状态、Collection与身份配置"]
 N7["运营责任 / 混合许可、模型、容量与账单"]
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
| Weaviate self-managed | 对象/向量与模型集成检索 | 模型、租户、角色、生命周期，中高 | 集群、存储、升级与备份 | 固定BSD核心+单独企业许可 | 整合能力不免多模型数据出口 |
| Weaviate Cloud / Enterprise | 托管检索与约定企业能力 | 部署、许可、模型和恢复范围 | 提供方与企业应用分工 | 服务、企业模块与模型条款 | 合同与目标部署验证，不靠泛化标签 |
| Existing PostgreSQL / Qdrant | 既有SQL或独立向量底座 | 按查询、模型与租户缺口核 | 复用既有平台团队 | 各项目固定许可与服务条款 | 少复制数据、少一套运营面 |
| Azure AI Search / Foundry IQ | 托管全文/向量混合检索 | 索引、权限、模型与生成链路 | 云搜索与业务治理分工 | 服务、API、模型条款 | 先比较既有云搜索和组织成本 |

模型、租户和生命周期整合能减少应用拼装，却也让一次查询跨更多数据/费用边界。业务隔离、统计、物理删除和可恢复性必须分别定义。

## 🧪 应用落地收益/TCO 与 7-Card

合成规划：每月3000项同验收知识支持任务；人工0.20h，完整RAG辅助保留0.08h。不把全链路收益归单个数据库，模型/云/许可数额均预算。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 3000 任务/月; $100/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工查阅基线 | 0.2 | 0 | 0 | 0 | 0 | 0 | 60000.00 |
| 自建整合检索情景 | 0.08 | 28 | 240 | 800 | 1200 | 0 | 30800.00 |
| 托管/企业检索情景 | 0.08 | 12 | 156 | 1100 | 1200 | 750 | 29550.00 |
| 既有SQL/搜索复用 | 0.11 | 10 | 96 | 500 | 950 | 300 | 36550.00 |

租户状态/数量、导入模型、重排/生成、复制、TTL、备份和人工复核影响真实费用；没测召回率、吞吐、可用性或时延。

[7-Card 证据卡片](r57-weaviate-enterprise-multitenant-search.cards.html) · [交互学习页面](r57-weaviate-enterprise-multitenant-search.html) · [封存专题数据](r57-weaviate-enterprise-multitenant-search.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 固定许可全文、部署形态和具体功能授权。
- [ ] API NOASSERTION不替换成整仓BSD断言。
- [ ] 向量化、重排、生成的数据/计费出口逐项核。
- [ ] 主体、租户ID和自动创建权限受控。
- [ ] Collection、Tenant、对象和角色权限分开验。
- [ ] TTL、查询排除、聚合与删除延迟可解释。
- [ ] 按版本/状态/范围实际恢复数据和身份配置。
- [ ] 同查询、同任务质量与全链路TCO比较。

**公开来源**:
- [Pinned Weaviate · 9ff0b0320f3c858d4808bb17749c5e0b95d86738](https://github.com/weaviate/weaviate/blob/9ff0b0320f3c858d4808bb17749c5e0b95d86738/README.md)
- [Fixed mixed BSD/enterprise license boundary](https://github.com/weaviate/weaviate/blob/9ff0b0320f3c858d4808bb17749c5e0b95d86738/LICENSE)
- [Tenant shards, automatic creation and availability states](https://docs.weaviate.io/weaviate/manage-collections/multi-tenancy)
- [Authentication-dependent roles and distinct resource permissions](https://docs.weaviate.io/weaviate/configuration/rbac)
- [TTL, query filtering, aggregates and deletion prerequisites](https://docs.weaviate.io/weaviate/manage-collections/time-to-live)
- [Versioned tenant backup coverage and restore scope](https://docs.weaviate.io/deploy/configuration/backups)
- [Microsoft official managed hybrid-search comparison](https://learn.microsoft.com/en-us/azure/search/hybrid-search-overview)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

> 核查日期 2027-01-01 · 来源核查把握：中（当前官方文档，不是运行效果或模型置信度）。全部成本输入为合成情景；承诺前复核当前价格与功能。 [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)

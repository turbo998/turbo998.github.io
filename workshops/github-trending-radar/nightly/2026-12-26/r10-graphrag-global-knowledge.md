# GraphRAG企业跨文档知识：全局主题、关系证据与RAG选型 FAQ

> 中文 | [English](r10-graphrag-global-knowledge.en.md) · microsoft/graphrag · 2026-12-26 · Round 10
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

企业要回答跨大量文档的共同主题、关系和趋势时，可评估GraphRAG；精确查一条手册事实或字段先用普通检索/RAG。它是LLM驱动的知识提取/变换方法与演示代码，不是官方支持的Microsoft托管服务。只有全局问题收益覆盖索引、模型消费与派生数据治理成本，才值得引入。

场景是产品/售后团队从批准的工单、调查报告与手册中整理反复出现的问题主题，帮助架构师分析系统改进方向。收益是减少跨资料人工关联和重复阅读，形成能追溯到来源的综述；不把自动关系或摘要当真实因果、审批资格或客户事实。发现主题后仍要回到具体记录核查。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: GraphRAG与普通RAG、关系数据库和托管检索怎么选？

先分问题：问某个具体实体或原文事实，用局部检索；问整批资料的共同主题，才考虑全局摘要。官方文档的Local Search结合实体图与原始片段，Global Search汇总AI生成主题组报告，代价更高；DRIFT扩展关联调查，Basic Search提供基本向量RAG比较。它不是所有问题都优于普通RAG，也不是替代有明确业务实体/关系的现有数据库。已有托管知识检索可先复用，只有代表全局任务证明额外价值再加图索引，避免为了“Graph”重建所有资料管线。

### Q2: 企业摄取、派生图、查询与事实权限如何分层？

资料摄取保留原始文档ID、版本、引用与ACL，模型提取实体/关系和主题摘要只是派生证据。按批准资料范围建立图/主题报告，混合权限的摘要不能因为引用某个公开片段就发给所有用户；要分离生成范围、查询授权与输出证据。原文更新、删除和撤权传播到图、向量、主题报告与缓存，并明确延迟与失败。查询入口核真实用户、租户和问题类型，模型只拿可见资料，输出关系/综述回源核验；业务建议、写入和发布独立批准，Trace去敏与留存。

### Q3: 支持边界、质量、索引费用与版本升级要注意什么？

README明确这是演示方法代码，不是官方支持Microsoft服务，MIT也不提供客户SLA。默认配置/提示词不保证你的资料质量，实体关系和主题分组需要代表问题、引用、错误关系与拒绝用户验收。索引和全局查询有额外模型与资源成本，不能只比单次回答Token。版本升级可能要求配置/提示词迁移或重索引，源码提示某些初始化会覆盖配置，必须先备份而不是在生产照抄命令。当前固定源9f837908…，v3.3.0为近期旧发布非今日突破。本班未索引客户资料、运行GraphRAG或测benchmark，质量、吞吐、价格和ROI未知。

## 🧭 直观可视化图解

![编号式企业职责流](r10-graphrag-global-knowledge.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要跨资料关系和全局主题方法？"}
 B -->|是| C["microsoft/graphrag + 受控试点"]
 B -->|否| D["比较Basic/vector RAG / Existing business graph/data APIs / Managed knowledge retrieval"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["企业资料 / 使用权、文档ID、版本与ACL"]
 N1["受控索引 / 提取实体、关系与原文依据"]
 N2["派生知识 / 主题组报告、向量与权限范围"]
 N3["更新治理 / 删除、撤权、缓存与新鲜度"]
 N4["身份/问题路由 / 局部事实或全局主题"]
 N5["授权检索 / 图/报告/原文与最小上下文"]
 N6["事实/业务核查 / 引用、关系、人工与批准"]
 N7["观测验收 / 索引成本、错误、留存与TCO"]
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
| GraphRAG | 跨资料关系和全局主题方法 | 摄取、模型、派生索引和应用，高 | 索引、配置、模型、权限和版本自管 | MIT演示代码；非官方托管支持承诺 | 全局收益需覆盖索引/治理，不只算回答 |
| Basic/vector RAG | 具体原文/实体事实检索 | 摄取、索引、模型与权限，中 | 已有检索可复用，更新/质量仍负责 | 具体框架、数据和模型条款 | 简单任务优先，跨资料问题加人工兜底 |
| Existing business graph/data APIs | 已有业务实体与真实关系 | 身份、领域数据与查询，中 | 数据模型与业务规则维护 | 企业数据库/服务/数据权限 | 不必由LLM重新猜真实业务关系 |
| Managed knowledge retrieval | 托管索引/检索与知识连接 | 资料、身份、ACL和应用，中 | 少底座维护；派生/事实仍核验 | 商业服务；功能/地域/支持现查 | 不是等价GraphRAG，按实际任务比较 |

图和主题组能扩展关联分析，也会放大索引、权限和错误关系责任。先验证问题确实需要全局视角，局部RAG/已有业务关系能解决就不增加图；派生摘要必须像原始资料一样受控。

## 🧪 应用落地收益/TCO 与 7-Card

合成教学情景：1000次同资料/权限/综述质量的跨文档查询每月，人工基线0.15h/问；人工包含引用、关系、更新和错误复核。普通RAG情景保留人工补全全局答案。运行/模型输入含假设索引与查询费用，不是Microsoft或GraphRAG报价。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 1000 任务/月; $80/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工跨文档综述基线 | 0.15 | 0 | 0 | 0 | 0 | 0 | 12000.00 |
| GraphRAG受控情景 | 0.07 | 18 | 120 | 400 | 1000 | 0 | 9240.00 |
| 普通RAG加人工情景 | 0.1 | 10 | 60 | 200 | 400 | 0 | 9800.00 |
| 托管检索加人工情景 | 0.1 | 5 | 32 | 500 | 400 | 200 | 9713.33 |

需补实际错关系、重索引、ACL传播、Token、存储、支持和拒答；局部任务不应付全局复杂度，未运行产品或测ROI。

[7-Card 证据卡片](r10-graphrag-global-knowledge.cards.html) · [交互学习页面](r10-graphrag-global-knowledge.html) · [封存专题数据](r10-graphrag-global-knowledge.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 先分局部事实与全局主题，不为所有问答建图。
- [ ] 原文ID、版本、引用和ACL贯穿所有派生知识。
- [ ] 混合权限摘要按生成/查询/输出范围隔离。
- [ ] 更新、删除、撤权和缓存传播时间/失败明确。
- [ ] 关系与主题回源核查，不当真实因果或审批权限。
- [ ] 配置/提示词升级和重索引先备份与验证。
- [ ] 演示代码与官方托管SLA/支持分开核查。
- [ ] 同质量比较索引、查询、人工兜底与完整TCO。

**公开来源**:
- [Pinned GraphRAG methodology/support README · 9f837908c0cac04e3673f52db5f64800ac1cadb9](https://github.com/microsoft/graphrag/blob/9f837908c0cac04e3673f52db5f64800ac1cadb9/README.md)
- [Official local/global/DRIFT/basic question types](https://microsoft.github.io/graphrag/query/overview/)
- [Official indexing and derived artifacts](https://microsoft.github.io/graphrag/index/overview/)
- [Recent v3.3.0 source release, not today's advance](https://github.com/microsoft/graphrag/releases/tag/v3.3.0)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

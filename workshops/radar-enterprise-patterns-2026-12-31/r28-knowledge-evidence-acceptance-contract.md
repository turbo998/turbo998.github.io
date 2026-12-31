# 知识问答验收合约：缓存、撤权、版本与证据交付参考实验FAQ

> 中文 | [English](r28-knowledge-evidence-acceptance-contract.en.md) · infiniflow/ragflow · 2026-12-31 · Round 28
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

在RAGFlow、Dify或托管检索试点之前，先约定何时允许把文档交给生成器、何时必须HOLD或拒绝。本专题用原创本地参考合约实际执行6个合成夹具，覆盖当前许可、撤权、授权不可用、索引落后、删除和引用变旧。它不是产品适配器、真实身份系统、模型Benchmark或上游平台安全认证。

企业客服不能只验一个正确答案，还要验用户权限改变、手册更新、源系统不可用时的交付行为。先把合约写清可减少返工与责任争议，再让候选产品用真实身份和资料集接受相同验收。参考实验仅验证合约逻辑，不用6个夹具外推生产覆盖率、错误率、质量或性能。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: 为什么先定义合约，而不是把框架默认行为当企业要求？

RAGFlow的Team共享、Dify的应用Key/user映射和Azure文档级权限处于不同层次。先定义真实登录主体、业务文档、允许范围、有效版本、撤权时效和未知时停机策略，再确定平台原生能力、连接器及需要自建的适配。合约不是强制每次都访问远端授权服务；若使用令牌、快照或缓存，也要明确新鲜度和撤权窗口并实测。参考实现选择每次重新问模拟授权方，是一种可解释策略，不是所有产品默认。

### Q2: 6个实际执行的夹具具体证明了什么？

每个夹具先预热一个合成文档缓存。当前允许且版本一致返回1项候选；撤权和源删除分别拒绝、返回0项；授权方不可用返回HOLD，索引旧版本返回HOLD；旧引用遇到已更新索引仍HOLD。这些0是夹具真实返回项数，不是缺失数据填零。每案包含预热共2次模拟授权调用。代码没有LLM、语义召回、网络、真实ACL服务或持久数据库；Map只是测试缓存，固定principal只是外部可信身份的占位，不完成认证。

### Q3: 怎样从参考实验走向真实产品验收，仍有哪些未解决边界？

将模拟授权和版本信号换成受信任的企业身份/策略/源元数据，核调用失败、超时、撤权传播与并发修改；确保源内容不能自己授予权限。生产候选证据进入模型前与最终答复交付前如何校验、是否接受时点一致性，要明确竞态窗口。真实系统还需检索质量、引用支持、个人/租户隔离、源删除、缓存清理、日志保留和恢复演练。这里的candidate_ready只表示参考边界满足，不表示答案正确、永远有权或业务动作获批；参考实现不承诺跨系统原子性。

## 🧭 直观可视化图解

![编号式企业职责流](r28-knowledge-evidence-acceptance-contract.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要澄清交付合约和未知状态？"}
 B -->|是| C["infiniflow/ragflow + 受控试点"]
 B -->|否| D["比较RAGFlow pilot / Dify app pilot / Managed retrieval pilot"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["业务请求 / 已由外部认证的真实主体"]
 N1["企业策略 / 文档、范围、当前权利与版本"]
 N2["状态判定 / 明确允许、拒绝或未知"]
 N3["索引缓存 / 候选版本与策略信号比较"]
 N4["证据门禁 / 不匹配HOLD、拒绝不返回"]
 N5["生成验收 / 模型与引用支持另行评估"]
 N6["交付检查 / 版本、权限与竞态窗口"]
 N7["真实试点 / 超时、并发、删除与运维演练"]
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
| Original local reference | 澄清交付合约和未知状态 | 模拟授权、缓存和版本，无产品集成 | 非持久、非联网、非生产实现 | 原创参考代码，非上游复制 | 只验证逻辑，不证明性能/覆盖率 |
| RAGFlow pilot | 文档/切块/知识运营验收 | 按固定版团队与源权限适配 | 同步、清理、索引和依赖 | 主仓、模型与组件分别核 | 真实资料与撤权尾部另测 |
| Dify app pilot | 知识应用、用户映射和流程 | 后端身份与应用Key分层 | 发布、共享模型与数据治理 | 固定版主仓/插件/产品核验 | 不能以应用成功替代源ACL验收 |
| Managed retrieval pilot | 托管索引与文档权限路径 | 按源/API/委托身份核 | 托管服务与业务门禁分工 | 服务、模型与预览功能条款 | 托管减少运维，不免业务合约 |

这不是用玩具程序替代产品测试，而是先把产品测试的问题问对。严谨区分模拟授权、真实身份、候选证据和已验收答案，避免把演示当上线依据。

## 🧪 应用落地收益/TCO 与 7-Card

合成规划：每月2000项同验收知识支持任务；纯人工0.20h，辅助仍保留0.08h。合约实施/维护与模型预算是人为假设，不由6个夹具推导，也不是产品报价。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 2000 任务/月; $100/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工查阅基线 | 0.2 | 0 | 0 | 0 | 0 | 0 | 40000.00 |
| 自建证据合约情景 | 0.08 | 24 | 192 | 500 | 1000 | 0 | 21500.00 |
| 托管底座加门禁情景 | 0.08 | 12 | 144 | 700 | 1000 | 600 | 20700.00 |
| 既有授权/检索复用情景 | 0.1 | 10 | 96 | 300 | 800 | 300 | 23200.00 |

授权服务、缓存一致性、并发、保留和真实资料质量均需生产级实测。固定模型/运行预算只用于线性情景，不能代表实际成本增长或零事故保证。

[7-Card 证据卡片](r28-knowledge-evidence-acceptance-contract.cards.html) · [交互学习页面](r28-knowledge-evidence-acceptance-contract.html) · [封存专题数据](r28-knowledge-evidence-acceptance-contract.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 真实身份认证与参考principal占位分清。
- [ ] 当前权利、版本与可信来源绑定。
- [ ] 未知状态有明确HOLD与用户通知。
- [ ] 缓存命中不跳过约定授权与版本检查。
- [ ] 源、索引、引用和交付时点一致性验收。
- [ ] 撤权、删除、不可用和并发真实演练。
- [ ] 引用支持、拒答和答案质量单独验证。
- [ ] 参考结果不外推产品质量、性能或认证。

**公开来源**:
- [Original local contract reference; synthetic-only](knowledge-boundary-lab.cjs)
- [Sealed actual six-fixture results and explicit limitations](knowledge-boundary-lab.report.json)
- [RAGFlow team/source-right distinction](https://ragflow.io/docs/guides/team/resource_sharing/resource_sharing_and_permissions)
- [RAGFlow sync/deletion lifecycle](https://ragflow.io/docs/add_data_source/overview_and_page_management)
- [Dify API identity responsibility](https://docs.dify.ai/en/api-reference/guides/end-user-identity)
- [Microsoft official source-specific document permissions](https://learn.microsoft.com/en-us/azure/search/search-document-level-access-overview)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

> 核查日期 2027-01-01 · 来源核查把握：中（当前官方文档，不是运行效果或模型置信度）。全部成本输入为合成情景；承诺前复核当前价格与功能。 [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)

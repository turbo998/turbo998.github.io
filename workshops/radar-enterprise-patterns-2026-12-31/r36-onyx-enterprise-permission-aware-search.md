# Onyx企业搜索：连接器、源权限同步与版本/采购边界FAQ

> 中文 | [English](r36-onyx-enterprise-permission-aware-search.en.md) · onyx-dot-app/onyx · 2026-12-31 · Round 36
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

企业知识分布在多个业务应用，希望统一搜索、引用回答与受限Agent，可评估Onyx Standard及对应Enterprise能力。Lite更接近轻量聊天，不支持同样的文档索引。新采用先核源权限同步与用户组所需版别、合同和真实可用性，不把README的MIT徽标或Cloud试用链接当完整交付承诺。

适合员工知识检索、支持资料查找、入职和跨项目研究。价值在统一资料发现、减少应用间切换，但答案仍需核引用是否支持结论、资料是否过期、用户是否有权。Agent外部动作、Web搜索和文件执行是额外边界，不能因为内部资料查得到就允许它改业务系统。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: Standard、Lite、Community/Enterprise和Cloud怎么选？

部署模式与商业版别是两条轴：Standard含索引/后台同步等完整知识底座，Lite用于轻量聊天而非同等企业检索。Community与Enterprise分别核；官方把源权限同步、用户组及多SSO等列为Enterprise/Cloud能力，不能从MIT核心推断都免费。固定2394452a…许可为普通部分MIT、ee目录商业许可。当前welcome明确Cloud新注册暂关需联系销售，README仍有试云链接，不能承诺即时开通。按当前合同、版本与部署验收，不只照历史教程。

### Q2: 源系统、连接器凭据、用户组和检索权限怎样连起来？

连接器凭据限定能摄取哪些资料，Document Access限定资料在Onyx中谁可见，Connector Access限定谁能管理连接器，三者不能混用。Public/全组织来源可能把服务账号读到的私人资料提供给所有用户；同一文档被另一公开连接器索引也可能扩大可见范围。源权限同步须选支持的连接器/认证和版别，并核资料/身份/组映射。权限是叠加，组管理者的局部管理与授给组成员的全组织管理能力不同；服务账号能聊天也不代表有检索权限。

### Q3: 同步时效、暂停/删除、版别变动与离线有哪些限制？

内容刷新、源权限同步、源删除清理分开调度，不能以Indexed状态证明实时权限。官方称权限变化可能几分钟至一小时才反映，是文档说明不是本班SLA实测；暂停/失败时已索引资料仍可检索。删除连接器仅移除它独有的资料，其他来源副本另核。当前连接器页与权限页对CE可见性有不同表述，且连接器页警告降级可能放宽可见性，因此许可到期/降级先HOLD并真实回归，不凭猜测上线。自建也需逐项核模型、Embedding、工具和Web出站；未部署Onyx或运行模型。

## 🧭 直观可视化图解

![编号式企业职责流](r36-onyx-enterprise-permission-aware-search.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要自建聊天与标准知识索引？"}
 B -->|是| C["onyx-dot-app/onyx + 受控试点"]
 B -->|否| D["比较Onyx Enterprise / Cloud / Self-hosted chat interface / Managed retrieval + owned app"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["业务来源 / 内容、源身份与权限"]
 N1["连接器摄取 / 受限凭据、范围和版别"]
 N2["独立同步 / 内容、权利、组与删除"]
 N3["知识索引 / 版本、出处和多来源副本"]
 N4["企业入口 / 登录、组、服务账号与过滤"]
 N5["检索/Agent / 证据、模型与受限工具"]
 N6["答复验收 / 引用、拒答与授权业务动作"]
 N7["运营采购 / 时效、保留、版别和可用性"]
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
| Onyx Standard Community | 自建聊天与标准知识索引 | 连接器、模型、存储和基础身份，高 | 索引、同步与依赖自负责 | MIT普通部分；企业例外另核 | 源权限/组要求可能需要商业版 |
| Onyx Enterprise / Cloud | 源权限同步、组织治理与支持 | 按连接器、身份、版别和合同核 | 自建或托管按合同分工 | 企业许可与服务条款 | Cloud开通可用性先确认 |
| Self-hosted chat interface | 多模型聊天与有限知识工具 | 按源权限与同步缺口核 | 应用、模型与文件生命周期 | 界面/插件/模型分别核许可 | 聊天功能不替代企业检索底座 |
| Managed retrieval + owned app | 现有应用接托管索引/知识检索 | 源、API、身份和应用，高 | 托管索引加业务/数据治理 | 云、连接器和模型条款 | 省索引运营，不免应用和权限验收 |

选企业知识平台时，权限传播和删除时效与检索质量同等重要。把部署模式、商业版别和实际Cloud可用性拆开，避免买到或自建了不满足合约的方案。

## 🧪 应用落地收益/TCO 与 7-Card

合成规划：每月3000项同验收企业知识任务；人工0.20h，辅助保留0.08h。摄取、索引、模型、商业版与支持费用为预算，不是Onyx/Azure报价。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 3000 任务/月; $100/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工查找基线 | 0.2 | 0 | 0 | 0 | 0 | 0 | 60000.00 |
| 自建标准知识底座情景 | 0.08 | 32 | 264 | 750 | 1100 | 0 | 31250.00 |
| 企业治理/受支持情景 | 0.08 | 16 | 192 | 850 | 1100 | 1200 | 30350.00 |
| 既有托管检索复用情景 | 0.1 | 12 | 120 | 500 | 900 | 600 | 34200.00 |

初次索引、权限同步、删除清理、连接器故障和商业版别可能主导成本；固定预算非规模价格，未测质量、撤权尾部、并发或SLA。

[7-Card 证据卡片](r36-onyx-enterprise-permission-aware-search.cards.html) · [交互学习页面](r36-onyx-enterprise-permission-aware-search.html) · [封存专题数据](r36-onyx-enterprise-permission-aware-search.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] Standard/Lite与Community/Enterprise两轴分清。
- [ ] 摄取凭据、文档读权与管理权限分层。
- [ ] 源权限同步连接器、认证和版别可用。
- [ ] 内容、权限/组、删除时钟与故障验收。
- [ ] 公开连接器、多来源副本与叠加权限核清。
- [ ] 到期/降级与文档矛盾先HOLD后回归。
- [ ] Cloud开通、混合许可与支持合同确认。
- [ ] 同质量核索引、同步、模型与完整TCO。

**公开来源**:
- [Pinned Onyx source · 2394452a696047b90366832ff437d616643e994a](https://github.com/onyx-dot-app/onyx/blob/2394452a696047b90366832ff437d616643e994a/README.md)
- [Pinned MIT/Enterprise license boundary](https://github.com/onyx-dot-app/onyx/blob/2394452a696047b90366832ff437d616643e994a/LICENSE)
- [Current editions and Cloud availability warning](https://docs.onyx.app/welcome)
- [Enterprise feature/permission-sync boundaries](https://docs.onyx.app/admins/getting_started/enterprise_edition)
- [Connector credentials/access, sync/prune and downgrade warning](https://docs.onyx.app/admins/connectors/overview)
- [Groups, service accounts and document access; compare edition statements](https://docs.onyx.app/admins/permissions/understanding_permissions)
- [Current deployment mode and lifecycle setup](https://docs.onyx.app/deployment/getting_started/quickstart)
- [Microsoft official managed retrieval comparison](https://learn.microsoft.com/en-us/azure/search/search-what-is-azure-search)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

> 核查日期 2027-01-01 · 来源核查把握：中（当前官方文档，不是运行效果或模型置信度）。全部成本输入为合成情景；承诺前复核当前价格与功能。 [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)

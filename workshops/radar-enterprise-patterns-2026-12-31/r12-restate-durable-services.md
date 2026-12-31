# Restate企业持久服务：业务Key、Agent状态与Cloud/BYOC/自建FAQ

> 中文 | [English](r12-restate-durable-services.en.md) · restatedev/restate · 2026-12-31 · Round 12
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

应用既要可恢复的Agent/后端步骤，又要按业务实体保存状态和串行处理，可评估Restate；已有Temporal、Hatchet或可靠数据库/队列平台先比较复用。业务服务运行环境与Restate协调环境分开部署，Cloud、BYOC和自建分配不同运营责任。服务端当前BSL许可和SDK许可也不能混为“全部Apache”。

员工资源申请可先生成配置建议、等待负责人批准，再执行跨系统开通、通知和状态查询。每个申请需要稳定状态，进程中断后不能重复开通，多个请求也不能互相覆盖。价值在于减少手写重试、会话和状态接线，但真实身份、批准和外部资源操作契约仍由企业负责。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: Restate与普通服务、队列及其他持久平台怎么选？

无状态服务适合独立请求，Virtual Object适合按实体Key保留状态并限制同Key写入并发，Workflow适合按实例ID运行的多步审批等流程。若只要少量短任务，现有数据库/队列可能足够；若已有成熟持久引擎，先比较迁移、可观测和团队经验，而不是叠加第二层恢复。Restate SDK服务是你自己的应用，不能把托管Restate环境当成自动代管所有业务服务。

### Q2: 业务Key、状态、批准和外部副作用架构怎样划分？

入口核租户/用户/资源范围后，选择稳定业务Key；Key隔离与串行执行不替代数据授权，也不提供跨不同Key、数据库和外部SaaS的一次原子提交。业务服务通过持久上下文记录步骤，非确定性I/O使用相应持久操作；外部写入仍需提供方支持的幂等键与独立对账。批准绑定申请、版本、参数摘要、人员和期限，恢复后重新核其有效性。Journal、对象状态、模型请求及Trace都可能含数据副本，应单独定义驻留、留存和删除。

### Q3: Cloud、BYOC、自建以及BSL有什么边界？

官方区分Restate运营的Cloud、在客户云账户/VPC里由Restate运营的BYOC、以及客户自己运营的自建；选择改变协调环境位置与责任，不改变业务服务仍需部署的事实。BYOC也不自动保证所连模型/SaaS或遥测都不出站。固定服务端04914aed…为BSL 1.1，附加条款允许部分生产/内部应用场景，但限制面向第三方直接注册/调用自有服务的Public Restate Platform Service；相应版本在约定变更日转Apache。TypeScript SDK当前MIT，其他组件逐项核。最新列出v1.8.2为12月17日，不伪称元旦新发或已测性能。

## 🧭 直观可视化图解

![编号式企业职责流](r12-restate-durable-services.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要托管协调环境，快速采用？"}
 B -->|是| C["restatedev/restate + 受控试点"]
 B -->|否| D["比较Restate BYOC / Restate self-hosted / Existing durable / queue stack"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["业务入口 / 租户、用户、资源和稳定Key"]
 N1["身份/策略 / 真实权限与执行预算"]
 N2["Restate环境 / 调度、Journal和恢复"]
 N3["自有业务服务 / Agent、实体状态和步骤"]
 N4["批准/等待 / 申请、摘要、版本和期限"]
 N5["外部系统 / 提供方幂等和真实回执"]
 N6["数据边界 / Journal、对象状态与Trace"]
 N7["运营与许可 / Cloud、BYOC、自建和TCO"]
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
| Restate Cloud | 托管协调环境，快速采用 | 服务连通、身份、数据合同，中 | 环境托管，自有服务仍负责 | Cloud合同、Server/SDK各自条款 | 设施成本减少不等于业务运维消失 |
| Restate BYOC | 客户账户/VPC里的托管环境 | 网络、账户权限及责任边界，中高 | 供应商运营环境，客户管外围服务 | BYOC合同和支持约定 | 驻留、云支出与托管费用一起核 |
| Restate self-hosted | 自主控制协调与持久状态 | 服务、集群、存储和恢复，中高 | 全部容量、升级、恢复和值守 | 固定Server BSL；SDK另审 | 控制权高，固定运行成本保留 |
| Existing durable / queue stack | 已有后端异步与持久能力 | 复用多，补业务契约与可观测 | 沿用现有平台团队 | 对应组件、服务及提供方条款 | 先比较迁移成本和实际缺口 |

把恢复交给运行层不等于把业务一致性、授权或数据生命周期外包。按稳定业务Key建模很有价值，但仍要核外部系统、许可和运营边界。

## 🧪 应用落地收益/TCO 与 7-Card

合成规划：800项同权限/批准/开通结果验收的请求/月；人工0.22h，持久服务保留0.07h。Cloud/BYOC/许可输入均是假设预算，不是Restate报价。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 800 任务/月; $80/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工资源开通基线 | 0.22 | 0 | 0 | 0 | 0 | 0 | 14080.00 |
| 自建持久服务情景 | 0.07 | 18 | 132 | 300 | 350 | 0 | 7450.00 |
| 托管协调环境情景 | 0.07 | 7 | 84 | 550 | 350 | 250 | 6750.00 |
| 复用现有后端情景 | 0.09 | 10 | 96 | 180 | 300 | 0 | 7680.00 |

线性拐点假设固定费用和同质量，应补状态/Journal、服务宿主、网络、模型、运维与许可审查；未执行上游引擎或实测一致性/吞吐。

[7-Card 证据卡片](r12-restate-durable-services.cards.html) · [交互学习页面](r12-restate-durable-services.html) · [封存专题数据](r12-restate-durable-services.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 明确业务服务和协调环境各由谁运营。
- [ ] 稳定Key对应正确租户、实体和业务意图。
- [ ] 同Key串行不替代权限或跨系统事务。
- [ ] 外部动作有提供方幂等、回执和对账。
- [ ] 恢复批准绑定原申请、版本和期限。
- [ ] Journal、状态、模型和Trace数据地图完整。
- [ ] Server BSL、SDK和公共平台交付分别审。
- [ ] 同质量核宿主、持久、网络和完整TCO。

**公开来源**:
- [Pinned Restate source · 04914aede5427db099ccb8adbad7601b5c077e5c](https://github.com/restatedev/restate/blob/04914aede5427db099ccb8adbad7601b5c077e5c/README.md)
- [Pinned BSL 1.1 additional grants and future Apache change](https://github.com/restatedev/restate/blob/04914aede5427db099ccb8adbad7601b5c077e5c/LICENSE)
- [Official service, object-key and workflow distinctions](https://docs.restate.dev/foundations/services.md)
- [Official durable actions and retained state](https://docs.restate.dev/foundations/actions.md)
- [Application services versus Restate environment](https://docs.restate.dev/foundations/key-concepts.md)
- [Cloud, BYOC and self-host operational comparison](https://docs.restate.dev/hosting/overview.md)
- [TypeScript SDK license separately reviewed](https://github.com/restatedev/sdk-typescript/blob/main/LICENSE)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

# Hatchet企业AI流程：长时间等待、故障恢复与任务队列选型FAQ

> 中文 | [English](r1-hatchet-durable-business.en.md) · hatchet-dev/hatchet · 2026-12-31 · Round 1
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

需要AI按中间结果动态派工、等待人审并跨重启继续，可评估Hatchet；已有Temporal或Azure Durable Functions时，先比较现有平台复用成本。Hatchet的持久任务记录等待与子任务，外部API放在子任务；恢复检查点、触发去重和真实订单幂等是三种不同责任。

场景是售后工单：检索合同、生成建议、等待负责人批准，再更新CRM并发通知。痛点不只是模型回答慢，而是进程重启后丢审批、重复发通知、客户间任务互相挤占。价值应按每张合格工单的人工分钟、重做率和对账成本验收，而不是按任务吞吐宣传值。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: 什么时候用Hatchet，而不是普通队列、Temporal或云托管？

简单、可安全重试的独立任务，用现有队列加worker可能已经足够；动态Agent循环、等人审批及中断恢复需要持久执行时，再比较Hatchet。Temporal同样以工作流历史与Activity分离，已有团队经验时不要只为语法重建平台。Azure团队可比较Durable Functions的状态/检查点/重试托管，但仍需应用代码、后端和监控。自建Hatchet要算数据库、worker容量、升级、恢复演练与值守；Hatchet Cloud并不自动免除企业身份、出站和业务幂等。

### Q2: 怎样接入企业身份、RAG、业务API和审批？

入口验证调用者与租户，网关限制用途、速率和数据范围；Hatchet控制流程，子任务做检索、模型调用和业务API访问。审批记录绑定工单、资源版本、操作摘要、审批人和过期时间；恢复后不能把旧批准用于新方案。实际CRM写入使用业务操作键并持久保存外部回执；如果请求发出后超时，先查询原结果再决定重试。队列按租户限制并发只是资源公平，不是数据授权。日志、事件输入和模型轨迹单独做留存和去敏。

### Q3: 持久任务、自动重试和幂等配置的边界是什么？

官方文档要求持久任务只等待或派子任务，并且按事件历史确定性执行；不能直接在里面读数据库或调外部API。普通任务重试默认0，配置retries=3是最多4次尝试，不是全部异常都会被修复。TTL去重只覆盖其时间窗，status去重在终态释放，均不等于CRM永久不重复。py/2.3.2的公开说明修复了持久操作确认丢失后捕获异常、再发新操作可能卡重放的问题；这是12月30日发布的已核动态，不冒称今天新发。未部署上游或验证恢复/性能。

## 🧭 直观可视化图解

![编号式企业职责流](r1-hatchet-durable-business.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要动态任务、长等待、持久恢复？"}
 B -->|是| C["hatchet-dev/hatchet + 受控试点"]
 B -->|否| D["比较Hatchet Cloud / Temporal / Azure Durable Functions"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["业务入口 / 调用者、租户、工单范围"]
 N1["API网关 / 策略、限流、受控出站"]
 N2["Hatchet / 等待、子任务与历史"]
 N3["执行Worker / 检索、模型与API"]
 N4["批准记录 / 人员、版本、摘要、有效期"]
 N5["业务后端 / 操作键、对账与真实回执"]
 N6["持久底座 / 事件、数据与恢复演练"]
 N7["运营验收 / 质量、人工、隔离与TCO"]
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
| Hatchet self-hosted | 动态任务、长等待、持久恢复 | SDK、worker、DB与企业身份，中高 | 容量、备份、升级、值守 | 当前核心MIT；组件/服务另审 | 控制权高，固定运维成本保留 |
| Hatchet Cloud | 复用同类执行模式，减少引擎自运维 | worker连通、身份、数据条款，中 | 引擎责任减少，应用仍值守 | Cloud合同、地域与限额另核 | 以真实报价/任务用量比较 |
| Temporal | 跨语言长期业务流程与Activity | 确定性、Activity与版本治理，中高 | 自建或Cloud；worker仍需运营 | 核心/SDK及Cloud条款分别核 | 已有平台团队时复用收益大 |
| Azure Durable Functions | Azure Functions中的有状态编排 | 函数、活动、后端与身份，中 | 运行时托管，应用/恢复验收保留 | Azure服务条款与依赖分别核 | 按执行、存储、计划及人工核价 |

先选业务恢复契约，再选执行引擎；不要把队列去重窗口、重放成功或绿色任务状态当成外部交易完成。已有平台可复用时，自建新品必须覆盖迁移、运维与团队学习成本。

## 🧪 应用落地收益/TCO 与 7-Card

合成教学情景：每月1000张同质量合格工单；人工基线0.20h/张，Hatchet方案保留0.08h/张。各路径固定运行/模型/许可费用只是预算假设，固定费用不随输入量自动伸缩，不是平台价格。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 1000 任务/月; $60/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工基线 | 0.2 | 0 | 0 | 0 | 0 | 0 | 12000.00 |
| Hatchet自建情景 | 0.08 | 18 | 120 | 240 | 360 | 0 | 7080.00 |
| 托管执行情景 | 0.08 | 7 | 72 | 500 | 360 | 200 | 6640.00 |
| 复用现有平台情景 | 0.08 | 8 | 48 | 180 | 360 | 0 | 6060.00 |

拐点依赖同质量、同人工单价与固定费用假设；实际应补重试模型Token、审批等待、数据出站、恢复演练、跨区与支持。未测ROI、产品延迟或平台吞吐。

[7-Card 证据卡片](r1-hatchet-durable-business.cards.html) · [交互学习页面](r1-hatchet-durable-business.html) · [封存专题数据](r1-hatchet-durable-business.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 定义每张合格工单的业务完成与人工基线。
- [ ] 持久代码只做允许操作，外部副作用放子任务。
- [ ] 批准绑定调用者、工单、版本、摘要和期限。
- [ ] 业务键与外部回执持久化，超时先对账。
- [ ] 区分TTL、status去重与真实业务幂等。
- [ ] 分别验租户调度、权限、日志留存与出站。
- [ ] 固定SDK/引擎版本并演练重放、升级和恢复。
- [ ] 比较同质量下自建、托管和现有平台全TCO。

**公开来源**:
- [Pinned Hatchet README and MIT source · 8af437058902dc6034117085832346c0cc2fa45d](https://github.com/hatchet-dev/hatchet/blob/8af437058902dc6034117085832346c0cc2fa45d/README.md)
- [Hatchet durable tasks and deterministic boundaries](https://docs.hatchet.run/v1/durable-tasks)
- [Hatchet retry defaults and side-effect caution](https://docs.hatchet.run/v1/retry-policies)
- [Hatchet TTL/status idempotency semantics](https://docs.hatchet.run/v1/idempotency)
- [Hatchet Python SDK py/2.3.2 release](https://github.com/hatchet-dev/hatchet/releases/tag/py/2.3.2)
- [Temporal workflow history and replay](https://docs.temporal.io/workflow-execution)
- [Temporal Activities and retained idempotency responsibility](https://docs.temporal.io/activities)
- [Microsoft Learn · Durable Functions stateful workflows](https://learn.microsoft.com/en-us/azure/durable-task/durable-functions/durable-functions-overview)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

> 核查日期 2026-12-31 · 来源核查把握：中（当前官方文档，不是运行效果或模型置信度）。全部成本输入为合成情景；承诺前复核当前价格与功能。 [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)

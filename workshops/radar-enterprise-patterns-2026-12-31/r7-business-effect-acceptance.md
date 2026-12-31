# 跨框架业务副作用验收：丢回执、过期批准与HOLD教学实验FAQ

> 中文 | [English](r7-business-effect-acceptance.en.md) · hatchet-dev/hatchet · 2026-12-31 · Round 7
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

选Hatchet、Inngest或Trigger.dev之前，先约定外部动作不确定时如何停止、对账和人工接管。本专题用原创本地合成提供方说明：触发一次不等于代码只运行一次，工作流成功不等于业务回执已确认。4个参考夹具实际执行，但没有运行上述产品、真实业务API或模型，不能据此比较产品性能或认证安全。

服务工单已向外部系统提交状态更新，但网络丢失响应。重试可能重复通知，直接标成功可能漏单；过期批准恢复则可能操作已经变更的记录。架构评审需要一个能区分未知、已确认和待批准的验收契约，而不只是“失败自动重试”的按钮。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: 为什么平台幂等不能直接等于业务exactly-once？

三个公开来源分别说明了不同层次：Hatchet持久上下文对等待/子任务做检查点，Inngest保存step输出且事件/函数去重有窗口，Trigger.dev触发键返回原run而run内部仍可能重跑。外部提供方接受请求和本地保存回执不是一个原子事务。即使用本地业务台账，进程在两者之间停止仍可能留下未知；有可信查询就对账，没有查询就HOLD或按正式补偿流程处理，不能猜测没发生。

### Q2: 本地实验实际演示什么，不能说明什么？

4个确定性夹具分别是：丢回执后盲重试产生2次副作用；查询原结果后确认仅1次；无法查询时保留未知且再次调用仍不重发；批准过期时不提交。计数是夹具内部真值，不是未知外部系统可查询的结果。实现中的Map只是持久业务台账的替身，固定reviewer字符串不是身份验证；生产必须用真实持久存储、并发约束和经过鉴权的审批证据。实验不证明任何框架本身通过这些场景。

### Q3: 怎样把这些验收放进真实端到端架构？

入口生成稳定业务操作键并核调用者/资源权限，批准绑定操作、参数摘要、记录版本与期限。发送前把attempt-started写入持久台账；业务API收到同键时尽量返回原结果，外部回执独立保存。恢复后先读台账和提供方状态，不把timeout、HTTP202或绿色run当最终完成；无法排除迟到副作用时保持HOLD。并发执行、台账丢失、人工重放、窗口过期和补偿必须在真实选定部署中另测。

## 🧭 直观可视化图解

![编号式企业职责流](r7-business-effect-acceptance.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要按业务操作返回同一结果？"}
 B -->|是| C["hatchet-dev/hatchet + 受控试点"]
 B -->|否| D["比较Workflow trigger dedupe / Ledger + reconciliation / Blind retry / status-only"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["业务意图 / 真实调用者、资源与操作键"]
 N1["批准证据 / 操作、版本、摘要和期限"]
 N2["持久台账 / 未尝试、进行中、未知与完成"]
 N3["工作流引擎 / 有界重试和恢复"]
 N4["外部提供方 / 真副作用与回执"]
 N5["独立对账 / 查询原结果或保持HOLD"]
 N6["业务结局 / 确认完成、人工或补偿"]
 N7["验收证据 / 实际部署测试与完整TCO"]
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
| Provider-native business key | 按业务操作返回同一结果 | 实际API契约、范围与期限，中 | 仍需回执、监控和异常对账 | 提供方/数据/服务条款 | 优先比较真实提供方保证 |
| Workflow trigger dedupe | 控制启动次数或活动run | 配置键、窗口、scope，低中 | 不替代外部副作用幂等 | 按选定引擎与部署条款 | 少重复调度，仍有业务对账 |
| Ledger + reconciliation | 不确定结果的恢复与接管 | 持久状态、查询、并发和审批，中高 | 未知HOLD、人工与补偿责任 | 原创参考代码；后端条款另核 | 额外成本换取明确失败语义 |
| Blind retry / status-only | 仅凭异常或run状态决定重发 | 接入简单，业务风险未解决 | 重复/漏执行的人工处置 | 不是可接受的授权替代 | 演示便宜不等于全成本低 |

这不是凭一个样例保证exactly-once，而是把“不知道”保留为显式业务状态。真实提供方的查询、幂等和延迟语义决定可恢复边界，不能由框架或本地Map替它承诺。

## 🧪 应用落地收益/TCO 与 7-Card

合成规划：每月800个需要对账/处理的同质量业务请求，纯人工0.10h，受控自动化保留0.035h；功能夹具计数不用于推算真实ROI或差错率。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 800 任务/月; $80/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工对账基线 | 0.1 | 0 | 0 | 0 | 0 | 0 | 6400.00 |
| 受控台账/对账情景 | 0.035 | 8 | 72 | 100 | 200 | 0 | 3660.00 |
| 托管工作流加业务保护 | 0.035 | 5 | 60 | 300 | 200 | 150 | 3690.00 |
| 人工优先的小规模情景 | 0.07 | 3 | 24 | 50 | 100 | 0 | 5030.00 |

固定费用和人工保留是假设；应补真实失败频率、延迟副作用、并发、补偿、法务和支持。四个确定性夹具不能外推准确率或生产吞吐。

[7-Card 证据卡片](r7-business-effect-acceptance.cards.html) · [交互学习页面](r7-business-effect-acceptance.html) · [封存专题数据](r7-business-effect-acceptance.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 区分触发、执行尝试、业务操作和回执。
- [ ] 操作键覆盖正确业务粒度和版本。
- [ ] 发送前持久记录attempt-started。
- [ ] 未知状态再次进入时不盲目提交。
- [ ] 批准来自真实人员并绑定资源和期限。
- [ ] 无法可信对账时有HOLD/人工/补偿责任人。
- [ ] 真实部署测试并发、崩溃、晚到与台账恢复。
- [ ] 不把夹具结果当产品性能或生产认证。

**公开来源**:
- [Original local reference implementation](settlement-lab.cjs)
- [Actual local assertions and synthetic fixture results](settlement-lab.report.json)
- [Hatchet durable operation boundaries](https://docs.hatchet.run/v1/durable-tasks)
- [Inngest external-effect idempotency boundary](https://www.inngest.com/docs-markdown/durable-execution/guides-and-advanced/idempotency)
- [Trigger.dev task versus provider idempotency](https://trigger.dev/docs/idempotency)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

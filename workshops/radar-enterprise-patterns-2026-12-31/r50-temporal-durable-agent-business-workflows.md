# Temporal企业Agent流程：跨天审批、执行恢复与托管选型FAQ

> 中文 | [English](r50-temporal-durable-agent-business-workflows.en.md) · temporalio/temporal · 2026-12-31 · Round 50
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

跨天客服工单、资料处理和人工批准流程需要在进程故障后继续，可评估Temporal耐久执行底座；短请求先用现有框架，Azure Functions团队先比较Durable Functions/Task托管路径。Temporal不是LLM推理器、低代码业务界面或外部系统恰好一次保证。自建/Cloud调度服务与自有Worker、模型、审批和业务回执分开核。

典型业务是“取资料→模型分析→等待有权人批准→更新企业系统→核对回执”，中途故障不希望从头手工接续。价值是减少丢单和恢复开发，而非提高模型答案质量或取消系统间对账。本文仅应用/架构选型，未执行Temporal、Worker、云资源、外部业务写入或模型。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: Temporal、自建/Cloud、Durable Functions与已有工作流怎么选？

长寿命代码流程、异步人审、多语言Activity与自有Worker集成可评估Temporal。自建承担服务、持久库、可见性、升级和恢复；Cloud托管Temporal Service，不替企业执行全部Worker/模型/工具。固定Server主仓MIT不等云合同、SDK/集成与模型权利相同。Azure既有应用可比较Durable Functions的状态/检查点/重试托管和Standalone Durable Task SDK路径；已有Restate/Hatchet/Inngest则用相同故障/审批/账本案例比较，不必为每个Agent再建调度层。

### Q2: 端到端怎样拆分Workflow、Worker、模型调用与人工批准？

前端/API网关认证用户并建立业务任务；Workflow持久记录顺序、等待和状态，Worker执行代码，外部API/数据库/模型IO放在Activity等受支持边界。恢复主要按历史回放重建状态，不是把进程内存原样存回；已完成Activity结果重用，不能把LLM非确定调用直接放入要求可回放的流程代码。审批入口验证真实身份、对象版本、范围与时效后传Signal/Update等消息；消息里的姓名/approved字段本身不构成授权。历史保存参数/结果，Worker自有不等于状态数据从未出站。

### Q3: 耐久、重试、取消与恰好一次有哪些真实边界？

官方区分观察到一次完成与Activity实际可能多次/部分执行；业务已写成功但Worker未回报时可被重试。收款/发券/变更等必须由接收系统支持稳定业务操作ID、去重与真实回执；未知先对账，不盲重放。重试/超时与模型SDK、网关策略要避免叠加，取消不自动撤回已提交业务。长流程还要验代码升级兼容、历史增长、数据保留、租户权限、审批迟到和恢复演练。Cloud降低服务运维但Worker、模型预算和业务补偿仍归企业；地域/预览准入与合同重新核实。

## 🧭 直观可视化图解

![编号式企业职责流](r50-temporal-durable-agent-business-workflows.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要自有长流程与跨语言Activity？"}
 B -->|是| C["temporalio/temporal + 受控试点"]
 B -->|否| D["比较Temporal Cloud + owned Workers / Azure Durable Functions / Task / Existing workflow foundation"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["业务入口 / 认证主体与稳定任务ID"]
 N1["耐久服务 / 历史、状态、队列与调度"]
 N2["自有Worker / 流程代码与兼容升级"]
 N3["Activity边界 / 模型、企业API与资料"]
 N4["有权审批 / 身份、范围、版本与时效"]
 N5["外部副作用 / 接收端去重与业务回执"]
 N6["异常对账 / 未知、重试、取消与补偿"]
 N7["运营责任 / 存储、模型费用与恢复演练"]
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
| Temporal self-hosted | 自有长流程与跨语言Activity | Worker、服务、存储和版本，高 | 服务/库/Worker/升级恢复 | 固定Server MIT；SDK/依赖另核 | 定制控制换平台运维责任 |
| Temporal Cloud + owned Workers | 托管耐久服务，自有业务执行 | 连接、Worker、身份、数据与合同 | 提供方服务与自有执行分工 | 云合同、Action/存储与Worker预算 | 托管不免模型、业务回执和补偿 |
| Azure Durable Functions / Task | Azure既有应用的状态编排 | 按Functions或Standalone模型选 | 所选后端、应用与云运营 | Azure服务、SDK、模型条款 | 先复用既有托管与团队能力 |
| Existing workflow foundation | Restate/Hatchet/Inngest等已有底座 | 用相同故障/审批案例验缺口 | 按当前自建/托管责任 | 逐产品和版本核许可 | 避免重复调度层、重试和状态源 |

耐久执行解决流程恢复，不替代语义质量、接收端幂等或有权批准。长寿命流程把恢复开发换成历史、版本和平台运营责任。

## 🧪 应用落地收益/TCO 与 7-Card

合成规划：每月1800项同验收跨系统工单；人工0.35h，辅助保留0.12h。服务、Worker、模型和合同费用为预算，不是Temporal/Azure报价。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 1800 任务/月; $100/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工接续工单基线 | 0.35 | 0 | 0 | 0 | 0 | 0 | 63000.00 |
| 自建耐久流程情景 | 0.12 | 30 | 288 | 850 | 1000 | 0 | 28850.00 |
| 托管服务/自有Worker情景 | 0.12 | 15 | 180 | 1050 | 1000 | 650 | 27300.00 |
| 既有云编排复用情景 | 0.15 | 11 | 120 | 650 | 850 | 300 | 30900.00 |

业务步骤数、等待、重试、历史保留、Action/存储、接收方对账和Worker峰值需单独估；未测吞吐、恢复时间、质量或时延。

[7-Card 证据卡片](r50-temporal-durable-agent-business-workflows.cards.html) · [交互学习页面](r50-temporal-durable-agent-business-workflows.html) · [封存专题数据](r50-temporal-durable-agent-business-workflows.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 先确认业务确需长流程与故障后继续。
- [ ] Workflow、Activity、Worker与托管服务分清。
- [ ] 模型/外部IO走受支持耐久边界。
- [ ] 接收方稳定操作ID、去重和回执实测。
- [ ] 审批身份、范围、版本与迟到超时验收。
- [ ] 重试、取消、未知对账与补偿明确。
- [ ] 历史数据、代码升级与恢复责任闭合。
- [ ] 自建/Cloud/Azure按同任务和费用口径比较。

**公开来源**:
- [Pinned Temporal Server · 3d5633b060526deb3c357ed5158a7518b1004c45](https://github.com/temporalio/temporal/blob/3d5633b060526deb3c357ed5158a7518b1004c45/README.md)
- [Durable AI application patterns and per-framework integrations](https://docs.temporal.io/ai)
- [History replay and external IO boundaries](https://docs.temporal.io/workflows)
- [Activity execution, retries, receiver idempotency and history payloads](https://docs.temporal.io/activity-definition)
- [Approval and timeout pattern; application identity still required](https://docs.temporal.io/design-patterns/approval)
- [Cloud Service versus owned Worker responsibilities](https://docs.temporal.io/evaluate/cloud)
- [Microsoft official Durable Functions/Task hosting distinction](https://learn.microsoft.com/en-us/azure/durable-task/durable-functions/durable-functions-overview)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

> 核查日期 2027-01-01 · 来源核查把握：中（当前官方文档，不是运行效果或模型置信度）。全部成本输入为合成情景；承诺前复核当前价格与功能。 [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)

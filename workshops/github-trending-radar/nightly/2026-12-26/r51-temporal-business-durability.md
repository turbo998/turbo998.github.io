# Temporal企业AI工作流：持久执行、Activity幂等与托管选型 FAQ

> 中文 | [English](r51-temporal-business-durability.en.md) · temporalio/temporal · 2026-12-26 · Round 51
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

跨服务、长等待/恢复、人工批准的企业流程可评估Temporal，把非确定LLM/API放Activity；简单业务函数/连接器少组件，轻量持久库比较DBOS，托管服务减少底座维护。Workflow重放、Activity重试、业务幂等、权限与批准不同，外部副作用仍由目标服务和真实回执负责。

场景是企业服务工单跨资料分析、人工确认、业务API与通知，故障/更新后不丢流程并能明确对账。价值是少手工追状态与重复操作、可回滚，而不是所有模型/第三方API天然可靠；先明确业务契约与状态，再选择持久运行底座。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: Temporal、Agent框架、DBOS与托管流程什么时候选？

Temporal提供跨服务持久执行，适合长时间等待、复杂失败恢复与业务状态；Agent框架组织模型/工具，通常仍需运行/状态/事务底座，两者可组合。DBOS用Postgres提供轻量持久库，简单函数/连接器先用最少组件，托管Temporal/工作流平台省部分运维。选型先看业务等待、状态历史、升级、并发与幂等要求，不把LLM循环等同业务Workflow或仅因“可靠”换整个平台。Cloud与开源服务、Worker和模型责任各自核验。

### Q2: 企业Workflow、LLM/API Activity、人工批准与事务架构怎样搭？

入口认证真实用户/用途，Workflow只写可重放控制，LLM、数据库、网络/API等非确定操作放Activity，状态/参数保留最少资料与版本。人工批准绑定请求、主体、资源、动作、有效期，恢复/重试不能延长或换目标。Activity目标服务核真实权限、业务幂等键、并发与事务回执，粒度平衡故障隔离与历史成本。Worker/Service/数据库/对象和模型Key分权限/留存，取消/失败/未回报副作用先对账，升级按历史兼容/版本策略，明确补偿与回滚。

### Q3: 重放、未回报重试、幂等与升级有哪些边界？

官方Activity文档说已完成且记录的Activity重放不重做，但Worker做完崩溃未通知Service会重试；缺幂等可能损坏业务却不触发平台错误，目标服务必须执行幂等键。Workflow确定性要求同历史产生相同控制Command，LLM/API不能直接置于重放路径；更改/重排控制需版本策略，参数/选项改变也需区分已排队和新任务，不能当旧批准仍有效。MIT服务不免Worker、DB、网络、模型/Cloud许可和SLA。固定源3d5633b0…，未部署/执行Workflow/调用API或测可靠性/延迟/ROI。

## 🧭 直观可视化图解

![编号式企业职责流](r51-temporal-business-durability.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要跨服务持久Workflow/Activity？"}
 B -->|是| C["temporalio/temporal + 受控试点"]
 B -->|否| D["比较DBOS / Agent framework / connectors / Managed durable workflow"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["企业请求 / 身份、用途、资源与版本"]
 N1["Workflow控制 / 可重放状态、等待与版本策略"]
 N2["Activity边界 / LLM、DB、API与非确定I/O"]
 N3["Worker/Service / 权限、队列、历史与失败"]
 N4["独立批准 / 当前人员、动作、资源与有效期"]
 N5["业务后端 / 幂等键、并发与事务回执"]
 N6["对账/补偿 / 未回报、取消、重试与回滚"]
 N7["运营验收 / 升级、留存、支持与全TCO"]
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
| Temporal self-hosted | 跨服务持久Workflow/Activity | Service、Worker、DB/历史与API，高 | 升级、确定性、幂等与业务权限 | MIT服务；SDK/模型/组件另审 | 恢复收益换集群/历史/工程投入 |
| DBOS | Postgres轻量持久库/队列 | 应用、DB、步骤与版本，中至高 | DB、恢复、外部副作用与权限 | MIT库；Cloud/组件另审 | 少底座，DB/事务责任保留 |
| Agent framework / connectors | 模型/工具或固定业务步骤 | 模型、状态、工具与API，中 | 持久运行/幂等/批准可能另做 | 框架/平台/模型条款 | 简单任务先用少组件路径 |
| Managed durable workflow | 托管跨服务流程运行 | Worker、身份、任务与数据，中 | 少Service底座，业务/Activity保留 | 商业服务；功能/地域/历史现查 | 运行/历史/支持、Worker与人工全算 |

持久执行可减少丢状态，但平台重放和业务仅写一次是两回事。LLM/API隔离成Activity，真实权限、批准和目标幂等优先，按等待/恢复需求而非Agent热度选择底座。

## 🧪 应用落地收益/TCO 与 7-Card

合成教学情景：400项同状态/权限/批准/恢复/事务验收的跨服务任务每月，人工基线0.25h/项；人工保留Activity、对账、升级和回滚。USD是假设，不是Temporal/Cloud/模型报价。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 400 任务/月; $80/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工跨服务任务基线 | 0.25 | 0 | 0 | 0 | 0 | 0 | 8000.00 |
| 自托管持久Workflow情景 | 0.12 | 18 | 100 | 400 | 350 | 0 | 6696.67 |
| 轻量持久库情景 | 0.12 | 12 | 80 | 250 | 350 | 0 | 5933.33 |
| 托管Workflow情景 | 0.12 | 6 | 60 | 450 | 350 | 300 | 5820.00 |

需补实际重复副作用、历史/队列/DB、Worker、模型、对账/补偿与支持；恢复不计业务成功，未运行平台或测ROI。

[7-Card 证据卡片](r51-temporal-business-durability.cards.html) · [交互学习页面](r51-temporal-business-durability.html) · [封存专题数据](r51-temporal-business-durability.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] Workflow控制与LLM/DB/API非确定I/O分开。
- [ ] Activity粒度、队列/历史与版本策略明确。
- [ ] 批准绑定当前主体、资源、动作与有效期。
- [ ] 目标服务幂等键/并发/事务回执可验证。
- [ ] 完成未回报、取消、重试先对账副作用。
- [ ] Worker/Service/DB/模型Key与资料权限分开。
- [ ] 升级历史兼容、补偿/回滚和留存独立验收。
- [ ] 同质量比较重复动作、历史、人工与完整TCO。

**公开来源**:
- [Pinned Temporal README · 3d5633b060526deb3c357ed5158a7518b1004c45](https://github.com/temporalio/temporal/blob/3d5633b060526deb3c357ed5158a7518b1004c45/README.md)
- [Current activity retries/idempotency and completed-unreported effects](https://docs.temporal.io/activity-definition)
- [Current workflow determinism/I-O/versioning boundaries](https://docs.temporal.io/workflow-definition)
- [Current DBOS durable-library alternative](https://docs.dbos.dev/)
- [Pinned MIT service license](https://github.com/temporalio/temporal/blob/3d5633b060526deb3c357ed5158a7518b1004c45/LICENSE)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

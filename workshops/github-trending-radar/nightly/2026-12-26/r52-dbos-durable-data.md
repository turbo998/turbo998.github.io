# DBOS企业Data+AI流程：Postgres、Step与持久执行选型 FAQ

> 中文 | [English](r52-dbos-durable-data.en.md) · dbos-inc/dbos-transact-py · 2026-12-26 · Round 52
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

企业Python服务需轻量持久流程/队列、已有Postgres运维，可评估DBOS；复杂跨服务/多语言比较Temporal，简单任务先函数/连接器，托管服务减少底座。Workflow/Step、数据库事务、外部API副作用和业务批准不同，Postgres成为关键运行依赖，不能把“只要数据库”当无运维或任意失败可恢复。

场景是企业文档/工单摄取与分析流程跨解析、模型、索引和人工确认，重启后能从有效结果接续。价值是少重做/追状态与可对账，模型/API写入仍需幂等、权限和回执，不是给所有函数加注解就有生产可靠性。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: DBOS、Temporal、Agent框架与托管流程怎么选？

DBOS把持久Workflow/Step/队列依托Postgres，适合愿意维护应用和数据库的团队；Temporal多一层服务/Worker与历史治理，复杂跨服务流程可比较。Agent框架组织模型/工具，确定业务函数和连接器更简单，持久库不替代它们的权限/质量。托管DB/流程或Conductor可减少部分运营，但备份、访问、保留和业务对账仍负责。先看状态/等待/数据规模、团队PG能力和外部副作用，再选底座，不用数据库单组件宣传计算TCO。

### Q2: 企业数据、Workflow/Step、Postgres与业务批准如何集成？

入口认证真实用户/用途，Workflow只控制可恢复顺序，非确定LLM/API/文件操作成Step，输入输出只保存必要数据/版本与引用。系统DB/业务DB/对象/模型Key分权限与留存，生产迁移由DBA或受控高权限完成，应用低权限运行。解析/检索/模型输出是候选，人工批准绑定资源/动作/版本/有效期，Step恢复仍重验真实权限与目标幂等。队列、重复任务、未回报副作用、取消与失败对账，Conductor/MCP控制面不能默认允许模型重启全部业务流程。

### Q3: Step调用、重试、PG连接池、历史与扩展有哪些边界？

官方Step页说在Workflow外调用只是普通函数，无Checkpoint/重试/超时；嵌套Step是父Step的一部分，不能当独立恢复单元。重试需显式配置，默认内存重试崩溃后可从第一尝试重来，外部仅写一次需目标API幂等；durable retry另验。生产Checklist要求连接池session模式而非transaction，内部Schema迁移、连接/数据写入/保留/PG可用性要运维，别用上游吞吐估计代替负载测试。MIT核心/扩展/Cloud分许可。固定源92efdb31…，未部署/调用Workflow/DB/API或测恢复/ROI。

## 🧭 直观可视化图解

![编号式企业职责流](r52-dbos-durable-data.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要PG-backed持久Workflow/Step/队列？"}
 B -->|是| C["dbos-inc/dbos-transact-py + 受控试点"]
 B -->|否| D["比较Temporal / Functions / agent framework / Managed workflows / database"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["企业数据/任务 / 身份、用途、来源与版本"]
 N1["Workflow / 可恢复顺序、等待与允许范围"]
 N2["Step I/O / LLM、解析、文件、API与最少结果"]
 N3["Postgres / 系统Schema、连接、历史与权限"]
 N4["独立批准 / 资源、动作、人员与有效期"]
 N5["业务后端 / 并发、幂等与事务回执"]
 N6["队列/恢复 / 未回报、取消、重试与对账"]
 N7["运营控制 / 管理面、迁移、备份与全TCO"]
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
| DBOS Transact | PG-backed持久Workflow/Step/队列 | 应用、PG、步骤、身份与版本，中至高 | DB、连接池、历史与外部副作用 | MIT库；扩展/Cloud/模型另审 | 少流程集群，PG/对账责任保留 |
| Temporal | 跨服务持久Workflow/Activity | Service、Worker、状态与历史，高 | 确定性、幂等、升级与权限 | MIT服务；SDK/Cloud另审 | 复杂控制换工程/运营成本 |
| Functions / agent framework | 确定步骤或模型/工具组织 | 现有API、模型、身份和应用，低至中 | 持久运行/恢复/幂等可能另做 | 框架/平台/模型条款 | 小任务少组件，不假定长期可靠 |
| Managed workflows / database | 托管运行与数据库配套 | 应用、身份、PG/服务与数据，中 | 少底座维护，业务/数据准入保留 | 商业服务；功能/地域/保留现查 | DB/消费/支持、应用与人工全算 |

轻量持久库可以减流程集群，但数据库、Step调用范围和外部副作用仍是责任边界。把状态/重试与业务仅写一次分开，验PG/连接池/权限/恢复后再算托管或自建TCO。

## 🧪 应用落地收益/TCO 与 7-Card

合成教学情景：400项同资料/状态/权限/恢复/事务验收的数据任务每月，人工基线0.25h/项；人工保留Step、数据库、失败与对账。USD是假设，不是DBOS/PG/Cloud报价。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 400 任务/月; $80/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工数据任务基线 | 0.25 | 0 | 0 | 0 | 0 | 0 | 8000.00 |
| DBOS受控应用情景 | 0.12 | 12 | 80 | 250 | 350 | 0 | 5933.33 |
| 跨服务Workflow情景 | 0.12 | 18 | 100 | 400 | 350 | 0 | 6696.67 |
| 托管流程/PG情景 | 0.12 | 6 | 60 | 450 | 350 | 300 | 5820.00 |

需补实际DB/连接池、历史/对象、模型、重复副作用、迁移/备份与支持；恢复步骤不计质量合格，未运行库或测ROI。

[7-Card 证据卡片](r52-dbos-durable-data.cards.html) · [交互学习页面](r52-dbos-durable-data.html) · [封存专题数据](r52-dbos-durable-data.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] Workflow与Step非确定I/O/调用范围明确。
- [ ] Workflow外/嵌套Step不假定独立持久保障。
- [ ] 重试/崩溃/durable retry与API幂等分开验收。
- [ ] PG session连接池、连接数和真实负载测试。
- [ ] 系统/业务Schema、迁移/应用最少权限分开。
- [ ] 历史/对象/模型数据留存、备份与恢复明确。
- [ ] 管理/MCP面、批准、取消和副作用对账受控。
- [ ] 同质量比较DB、重复动作、人工与完整TCO。

**公开来源**:
- [Pinned DBOS README · 92efdb3172cfb81fc9c83e313e062642dda1b11a](https://github.com/dbos-inc/dbos-transact-py/blob/92efdb3172cfb81fc9c83e313e062642dda1b11a/README.md)
- [Current step scope, nested behavior, retries and crash recovery](https://docs.dbos.dev/python/tutorials/step-tutorial)
- [Current production PG pooling/schema/history/access obligations](https://docs.dbos.dev/production/checklist)
- [Current durable-library/enterprise-control-plane layers](https://docs.dbos.dev/)
- [Pinned MIT library license](https://github.com/dbos-inc/dbos-transact-py/blob/92efdb3172cfb81fc9c83e313e062642dda1b11a/LICENSE)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

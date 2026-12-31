# A2A企业Agent协作：任务、身份、Artifact与MCP分工FAQ

> 中文 | [English](r20-a2a-enterprise-delegation.en.md) · a2aproject/A2A · 2026-12-31 · Round 20
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

多个独立Agent系统需在不共享内部记忆/实现的前提下分工，可评估A2A；单一应用工具调用优先比较直接API/MCP，不必为了多Agent增加协议。Agent Card、Message、Task、Artifact解决发现、沟通、进度和交付，但真实主体、资源权限、批准与业务回执仍由企业端到端设计。

企业工单助手可向合作服务商Agent委派受限诊断，接收证据和报告，再由内部负责人批准生产变更。价值是减少不同框架之间的定制对接，而不是让外部Agent自动获得内部运维权。接收任务、报告完成、Artifact可访问以及生产动作实际完成是不同验收点。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: 什么时候用A2A，而不是MCP、直接API或工作流引擎？

对方是独立Agent，自己决定内部工具和流程、可能长时间运行并需回传状态/产物时，A2A任务模型有价值。对方只是一个可定义输入输出的工具，MCP或既有API往往更简单；同一团队内明确步骤可由已有工作流引擎编排。AG-UI连接用户交互，A2UI描述界面，都不是A2A替代品。规范数据模型/操作与JSON-RPC、gRPC、HTTP/REST绑定分层，不能只读旧README一句话就假设所有客户端只支持一个传输。

### Q2: 跨团队/企业的发现、委派、授权和产物怎样搭？

先通过受控登记/供应商流程核远端Agent与合同，Agent Card只用于发现声明，不作为可信身份来源。企业入口用既有IdP/网关确认真实调用者，再向远端发送最少任务上下文，远端独立核其资源/工具授权；转发一条请求不会自动继承人的更高权限。任务、业务请求和回调关联ID可对齐，但ID不是访问凭据。Artifact文件/URL需核来源、权限、有效期及版本，未知内容按外部输入处理；涉及生产写入再走独立批准和幂等/回执。

### Q3: 同步响应、异步任务、终态和版本有哪些边界？

远端可直接返回Message，也可返回需要后续跟踪的Task；拿到任务ID或流断开都不表示完成。等待输入/认证、取消、拒绝、失败和完成需要不同业务处理，额外凭据应走企业受控鉴权流程，不写入自然语言消息或日志。当前任务生命周期文档规定终态任务不重启，后续修订用新Task关联原上下文/产物；应用负责管理“最新已接受产物”，协议不替代文档版本库。当前规范1.0与仓库patch/SDK版本逐项固定，未执行官方SDK、跨Agent任务或权限测试。

## 🧭 直观可视化图解

![编号式企业职责流](r20-a2a-enterprise-delegation.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要独立Agent系统之间的任务协作？"}
 B -->|是| C["a2aproject/A2A + 受控试点"]
 B -->|否| D["比较MCP / direct API / Internal workflow runtime / Managed agent integration"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["业务意图 / 真实主体、工单范围与批准边界"]
 N1["受控发现 / 远端身份、合同与Agent Card"]
 N2["企业入口 / 认证、授权、预算与最少数据"]
 N3["A2A交互 / Message、Task与所选绑定"]
 N4["远端Agent / 独立工具、资料和执行责任"]
 N5["产物验收 / 来源、版本、访问与实际结局"]
 N6["生产后端 / 独立批准、幂等与回执"]
 N7["运营与治理 / 回调、审计、超时和全TCO"]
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
| A2A | 独立Agent系统之间的任务协作 | 身份、任务状态、产物及绑定，中高 | 远端SLO、回调、超时与产物治理 | Apache协议；实现/服务另审 | 减少定制对接，不免跨企业治理 |
| MCP / direct API | 明确工具、资料或已有服务调用 | 输入输出、授权和回执，中 | 工具/后端可用性和幂等 | 所选协议实现、组件和服务条款 | 工具场景可能更少层、更经济 |
| Internal workflow runtime | 同一团队内明确流程与恢复 | 状态、任务、工具及持久层，中高 | 引擎/Worker和实际副作用治理 | 运行库、自建或托管条款 | 不因协议流行重写既有流程 |
| Managed agent integration | 供应商支持的Agent接入/托管 | 身份、模型、网络与合同，中 | 实际共享责任与业务验收 | 所选服务及SDK条款 | 按支持范围和锁定风险比较 |

A2A统一交互契约，不替你选择可信合作方、托管Agent或批准生产动作。跨系统协作带来的灵活性，要用更明确的身份、数据、状态和产物管理来支撑。

## 🧪 应用落地收益/TCO 与 7-Card

合成规划：1000项同范围/证据/批准验收的跨团队诊断/月；人工0.24h，协议协作保留0.09h。模型、远端和许可均为假设，不是A2A或任何Agent服务报价。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 1000 任务/月; $90/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工跨团队协作基线 | 0.24 | 0 | 0 | 0 | 0 | 0 | 21600.00 |
| 受控A2A集成情景 | 0.09 | 14 | 120 | 300 | 500 | 0 | 11060.00 |
| 受支持托管集成情景 | 0.09 | 6 | 84 | 550 | 500 | 350 | 10670.00 |
| 既有API/工单集成 | 0.12 | 9 | 84 | 180 | 400 | 0 | 12820.00 |

线性拐点未含真实远端调用、资料传输、Task等待、产物存储、供应商支持和治理；未测协议延迟、任务成功率或ROI。

[7-Card 证据卡片](r20-a2a-enterprise-delegation.cards.html) · [交互学习页面](r20-a2a-enterprise-delegation.html) · [封存专题数据](r20-a2a-enterprise-delegation.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 先确认对方需要是独立Agent而不是工具。
- [ ] 远端身份/合同与Card声明分开核。
- [ ] 主体、资源和资料最小化端到端落实。
- [ ] Message、Task和业务回执不混淆。
- [ ] 终态、缺输入/认证、取消和失败有明确处理。
- [ ] 回调/文件URL、产物访问与版本受控。
- [ ] 规范、绑定、SDK和服务版本实际互通验收。
- [ ] 支持、数据、审计与完整TCO已核。

**公开来源**:
- [Pinned A2A source · bdd9c9edfaeb11c33714fee059bd73c65ddda4d9](https://github.com/a2aproject/A2A/blob/bdd9c9edfaeb11c33714fee059bd73c65ddda4d9/README.md)
- [Current normative model, operations and protocol bindings](https://a2a-protocol.org/latest/specification/)
- [Core cards, messages, tasks and artifacts](https://a2a-protocol.org/latest/topics/key-concepts/)
- [Enterprise identity, authorization and data responsibilities](https://a2a-protocol.org/latest/topics/enterprise-ready/)
- [Task lifecycle, terminal states and artifact refinements](https://a2a-protocol.org/latest/topics/life-of-a-task/)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

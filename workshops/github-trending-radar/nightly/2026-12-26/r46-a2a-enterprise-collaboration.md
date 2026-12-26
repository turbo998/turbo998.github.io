# A2A企业跨Agent协作：AgentCard、任务与MCP选型 FAQ

> 中文 | [English](r46-a2a-enterprise-collaboration.en.md) · a2aproject/A2A · 2026-12-26 · Round 46
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

企业确需跨团队/框架的独立Agent协作，可评估A2A；工具/资料接口用MCP，确定跨服务流程用HTTP/Workflow，单框架内部直接调用更少组件。A2A只定义发现/消息/任务/Artifact等协作契约，真实身份、委托、资料、工具写入与审批仍由各服务执行，协议版本/绑定和能力需固定。

场景是企业支持Agent把产品知识/专业分析任务交给独立服务，汇总最少授权证据后由业务人批准后续动作，减少重复开发和共享内部状态。价值是同结果/身份/权限/失败验收下的复用与协作，不是开放AgentCard就允许所有服务调用或共享客户记忆。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: A2A、MCP、HTTP API与单框架Handoff怎么选？

A2A用于独立Agent任务/消息/Artifact协作且可保持内部实现不透明，MCP提供工具/资源接口，HTTP/Workflow更适合确定业务服务和事务。单框架内部专业Agent不一定需要远程协议，多一层就多身份、版本、网络与失败成本。当前规范最新发布1.0.0把数据模型/操作/绑定分开，JSON-RPC/gRPC/HTTP实现需对齐版本与能力，不能把旧README的一个传输当全部现规范。按是否真独立、长任务/流式需求和企业治理选，不按协议热度。

### Q2: 企业客户端、AgentCard、身份、任务与业务数据架构怎样搭？

企业入口校真实用户/用途，只发现批准Agent端点并验证身份/TLS、版本与能力；AgentCard是声明，协议payload角色不是用户认证。凭据按标准HTTP/OAuth等外部流程取得，服务端每请求鉴权并按Skill/资料/动作/租户核授权，二级工具凭据不借同一卡片转授。任务/上下文/消息/Artifact关联原请求与实际版本，取消/失败/终态保持明确，不重复提交副作用；流式/回调端点和文件引用按允许来源/范围/留存校验。下游工具/业务API重验资源与独立批准、幂等/回执，最终Agent汇总证据而非替人签事务。

### Q3: 协议版本、Opaque、任务状态与企业安全有哪些边界？

官方规范把proto作为规范数据源、派生Schema/SDK要跟随生成，旧字段/别名和重大升级需迁移，不是不同绑定即无差异。Send可能返回Task或直接Message，终态不能继续收消息；completed只表远程任务状态，不证明用户业务操作/文件结果正确。Opaque不分享内部工具/记忆仍可泄露消息/Artifact，HTTPS与Card auth声明不替代服务端资源授权，失败不转宽权限备用服务。Apache协议/SDK不覆盖托管Agent、模型、数据与工具许可。固定源bdd9c9ed…，未部署Agent/签Token/发任务或测互通、延迟和ROI。

## 🧭 直观可视化图解

![编号式企业职责流](r46-a2a-enterprise-collaboration.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要独立Agent协作/发现/长任务？"}
 B -->|是| C["a2aproject/A2A + 受控试点"]
 B -->|否| D["比较MCP / HTTP API / business workflow / Single-framework handoff"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["企业请求 / 主体、用途、资料与允许协作"]
 N1["发现/Card / 批准端点、版本、身份与能力"]
 N2["身份/委托 / TLS、凭据、Skill与租户政策"]
 N3["任务/消息 / 原请求、Context、状态与版本"]
 N4["独立远程Agent / 最少资料与工具权限"]
 N5["流/Artifact / 回调、文件引用、失败与留存"]
 N6["业务后端 / 独立批准、幂等与事务回执"]
 N7["汇总/运营 / 证据、互通、支持与全TCO"]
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
| A2A | 独立Agent协作/发现/长任务 | 协议、身份、版本、服务与状态，高 | 互通、数据、回调/Artifact与权限 | Apache协议；SDK/Agent/模型另审 | 跨框架复用换网络/治理成本 |
| MCP | 工具/资源的统一接口 | Client/Server、认证、Schema与数据，中 | 工具权限、传输、版本与副作用 | 协议/SDK/工具服务条款 | 接口复用，不替代独立Agent任务 |
| HTTP API / business workflow | 确定跨服务逻辑与事务 | API、身份、Schema、状态与回执，中 | 并发、重试、幂等与可靠性 | 业务/框架/托管服务条款 | 标准任务可能更简单可控 |
| Single-framework handoff | 内部专业Agent/节点协作 | 框架、工具、状态与模型，中 | 同进程/运行边界与资料最少化 | 框架/模型/工具许可 | 少协议层，内部权限仍负责 |

跨Agent协议让独立团队复用，但新增身份、版本、任务、回调和资料交换责任。只在真正独立协作时采用，保持后端真实权限与回执，不用AgentCard、Opaque或Task完成证明安全/业务成功。

## 🧪 应用落地收益/TCO 与 7-Card

合成教学情景：500项同主体/资料/版本/任务/事务验收的专业协作每月，人工基线0.2h/项；人工保留远程失败、Artifact、身份和批准复核。USD是假设，不是A2A/Agent/模型报价。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 500 任务/月; $80/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工专业协作基线 | 0.2 | 0 | 0 | 0 | 0 | 0 | 8000.00 |
| 受控A2A协作情景 | 0.1 | 14 | 80 | 300 | 450 | 0 | 6403.33 |
| 内部框架/API情景 | 0.1 | 9 | 60 | 200 | 450 | 0 | 5770.00 |
| 托管协作服务情景 | 0.1 | 6 | 50 | 400 | 450 | 300 | 5963.33 |

需补实际互通缺项、回调/文件、Token、网络、重试/状态与支持；Task completed不计业务成功，未运行协议或测ROI。

[7-Card 证据卡片](r46-a2a-enterprise-collaboration.cards.html) · [交互学习页面](r46-a2a-enterprise-collaboration.html) · [封存专题数据](r46-a2a-enterprise-collaboration.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 先确认独立Agent协作，而非普通工具/内部函数。
- [ ] Card/端点/TLS/版本与能力仅批准集合。
- [ ] 身份/二级凭据外部取得，每请求资源鉴权。
- [ ] 用户角色文本、Card/Context不当委托授权。
- [ ] Task/Message/终态/取消/重试与原副作用关联。
- [ ] Artifact/文件/流式/回调最少资料与来源校验。
- [ ] 下游工具/事务独立批准、幂等与回执。
- [ ] 同质量比较互通、Token、网络、人工与全TCO。

**公开来源**:
- [Pinned A2A README · bdd9c9edfaeb11c33714fee059bd73c65ddda4d9](https://github.com/a2aproject/A2A/blob/bdd9c9edfaeb11c33714fee059bd73c65ddda4d9/README.md)
- [Current 1.0.0 data/operation/binding and task semantics](https://a2a-protocol.org/latest/specification/)
- [Current enterprise identity/TLS/data/action authorization](https://a2a-protocol.org/latest/topics/enterprise-ready/)
- [Pinned Apache protocol license](https://github.com/a2aproject/A2A/blob/bdd9c9edfaeb11c33714fee059bd73c65ddda4d9/LICENSE)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

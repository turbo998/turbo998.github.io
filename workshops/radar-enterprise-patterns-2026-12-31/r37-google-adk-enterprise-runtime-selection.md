# Google ADK企业集成：状态图、人审机制与托管运行时选型FAQ

> 中文 | [English](r37-google-adk-enterprise-runtime-selection.en.md) · google/adk-python · 2026-12-31 · Round 37
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

企业需要将模型、工具、确定步骤和人工输入组成可测试Agent应用，可评估Google ADK；不必因为默认Gemini就假设只能用Google Cloud，也不能因可容器化就假设所有语言、状态后端与人审机制等价。先固定SDK版本/语言和实际状态/确认路径，再选择自建容器、Cloud Run或Agent Runtime等托管层。

适合支持升级、订单调查、资料审核和有明确批准步骤的辅助流程。确定规则保留代码/状态图，模型只做需要判断的环节；人审应核实际对象、参数、策略版本和审批者。收益来自减少手工衔接与可解释流程，不是官网演示分数、工具可调用或图执行结束就证明业务正确。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: ADK、自有容器、Cloud Run、Agent Runtime与现有框架怎么选？

ADK是Apache-2.0 SDK，模型/工具/会话与部署可分别组合；已有LangGraph、Agent Framework或业务工作流能满足要求时先比较复用。Cloud Run主要提供托管容器计算，Agent Runtime提供Agent专用托管服务，两者不是同一责任层，也不把SDK许可变成免费云运行。自建适合有平台能力和特殊治理的团队，托管适合降低设施工作但需核身份、网络、数据、状态与费用。开发Web界面不应直接充当企业生产入口。

### Q2: 企业身份、会话、长期记忆和业务工具如何集成？

企业前端接后端/网关验证登录与租户，再映射允许的应用、用户和会话；会话ID/用户标签本身不是认证。会话历史/状态、跨会话记忆和文件产物是不同存储与保留责任，内存演示不能当生产恢复。工具使用最小服务或委托身份，MCP/A2A连通不提升业务权利；模型、搜索、文件、遥测各自核出站。将批准请求与精确调用/执行实例绑定，业务写入另做幂等/对账，错误和未知状态不能一律显示成功。

### Q3: ADK 1.x/2.x、语言支持、人审与持久会话有哪些关键限制？

固定22d9bd69…的README为ADK 2.0状态图，但API同时列1.x/2.x发布，不能把列表首项、示例或不同语言文档直接混用。当前工具确认页对TypeScript/Go/Kotlin标实验性，并明确该Tool Confirmation机制不支持数据库会话与Vertex AI托管会话服务；这不等于所有工作流人工输入都不支持。需要持久人审时必须验证所选机制/后端组合，否则HOLD或用已验证替代路径。恢复时确认调用与执行实例必须匹配；官网评估/延迟演示未作为本班数据，未运行ADK或模型。

## 🧭 直观可视化图解

![编号式企业职责流](r37-google-adk-enterprise-runtime-selection.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要代码优先Agent与确定工作流？"}
 B -->|是| C["google/adk-python + 受控试点"]
 B -->|否| D["比较ADK on Cloud Run / Google Cloud Agent Runtime / Existing framework / workflow"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["业务入口 / 真实用户、租户和范围"]
 N1["企业网关 / 策略、预算与会话映射"]
 N2["ADK编排 / 固定规则、图与模型判断"]
 N3["状态底座 / 会话、记忆、文件与保留"]
 N4["人审路径 / 机制、后端、调用与审批者"]
 N5["业务工具 / 委托身份、最小权利与对账"]
 N6["运行部署 / 自建容器或明确托管服务"]
 N7["运营验收 / 质量、恢复、追踪与TCO"]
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
| ADK on owned runtime | 代码优先Agent与确定工作流 | 身份、工具、状态与部署，高 | 自有后端、恢复和升级 | 固定SDK Apache-2.0；模型另核 | 可控性换平台工程责任 |
| ADK on Cloud Run | 托管容器计算中的Agent应用 | 应用状态、身份和服务集成 | 托管计算加应用/数据责任 | 云、模型与网络服务条款 | 省计算运营，不免Agent状态治理 |
| Google Cloud Agent Runtime | Agent专用托管运行服务 | 按SDK、接口、会话与功能支持核 | 服务与企业身份/业务分工 | 托管服务和模型独立计费/许可 | 托管支持不代表所有语言/人审等价 |
| Existing framework / workflow | 已有状态图、SDK或业务编排 | 按人审、状态和模型缺口核 | 复用既有团队与托管责任 | 对应框架/组件/服务条款 | 只有实际缺口值得再引入SDK |

框架和模型可以可替换，但会话持久化、人审机制、语言成熟度和云托管接口仍需逐组合验收，不能用协议支持或演示分数代替。

## 🧪 应用落地收益/TCO 与 7-Card

合成规划：每月1200项同验收审核/支持任务；人工0.35h，辅助保留0.15h。模型、运行、状态和托管费用为预算，不是Google/Azure报价。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 1200 任务/月; $100/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工审核基线 | 0.35 | 0 | 0 | 0 | 0 | 0 | 42000.00 |
| 自建ADK应用情景 | 0.15 | 28 | 240 | 550 | 900 | 0 | 24250.00 |
| 托管容器/运行时情景 | 0.15 | 12 | 144 | 750 | 900 | 600 | 22650.00 |
| 既有工作流复用情景 | 0.2 | 10 | 96 | 300 | 750 | 300 | 27150.00 |

持久人审、状态、工具重试、语言迁移、数据出站和运维可能主导成本；固定预算非规模价格，未测质量、恢复SLA或模型延迟。

[7-Card 证据卡片](r37-google-adk-enterprise-runtime-selection.cards.html) · [交互学习页面](r37-google-adk-enterprise-runtime-selection.html) · [封存专题数据](r37-google-adk-enterprise-runtime-selection.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 实际场景需要Agent/状态图而非普通API。
- [ ] SDK主版本、语言、依赖与文档固定。
- [ ] 真实主体、租户和会话映射先授权。
- [ ] 会话、记忆与产物分别持久化和保留。
- [ ] 人审机制与会话后端组合真实支持。
- [ ] 批准对象、调用、执行实例与时效绑定。
- [ ] 模型/工具出站、幂等和恢复分别验收。
- [ ] 自建/托管责任与同质量TCO核清。

**公开来源**:
- [Pinned Google ADK source · 22d9bd6995aa37098a691673ee372e928aae64a2](https://github.com/google/adk-python/blob/22d9bd6995aa37098a691673ee372e928aae64a2/README.md)
- [ADK concepts and lifecycle](https://adk.dev/get-started/about/)
- [Graph-based workflow version support](https://adk.dev/graphs/)
- [Session identity, events and service lifecycle](https://adk.dev/sessions/session/)
- [Tool Confirmation language and persistence limitations](https://adk.dev/tools-custom/confirmation/)
- [Owned containers versus managed deployment](https://adk.dev/deploy/)
- [Agent Runtime deployment payload and paid-service boundary](https://adk.dev/deploy/agent-runtime/)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

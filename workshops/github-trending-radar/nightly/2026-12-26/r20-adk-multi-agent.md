# Google ADK企业多Agent：任务协作、工具确认与平台选型 FAQ

> 中文 | [English](r20-adk-multi-agent.en.md) · google/adk-python · 2026-12-26 · Round 20
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

已有Python与Google应用生态，需显式Workflow和专业Agent分工，可评估ADK；微软栈比较Agent Framework，状态图比较LangGraph，标准业务服务比较托管平台。多Agent、MCP、A2A和工具确认是不同层，具体语言/版本/Session服务兼容性必须验证，不能从Python开发示例推断生产平台支持。

场景是售后服务联合知识检索、产品分析和工单处理：不同专业步骤拿最少数据，主流程汇总带证据的建议，人员批准后业务API写回。收益是减少跨团队搬运和漏项，不按Agent数量算价值；确定业务规则仍用函数，不自动增加远程协作者权限。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: ADK、Agent Framework、LangGraph与托管平台什么时候用？

当前ADK README和Workflow文档提供图、动态、协作和模板方式，适合Python服务团队按任务选择显式节点或专业Agent，不能把复杂度全部推给协调Agent。Agent Framework偏Python/.NET、LangGraph偏状态图，托管平台可减底座维护；固定业务流程先用函数/连接器。ADK源码main可能包含尚未发布能力，稳定包、语言版本、模型/Session和部署服务分别评审，不把当前main能力当所有安装版本承诺。

### Q2: 多Agent、MCP/A2A、工具确认和业务写入架构怎样搭？

企业身份/API把主体、用途、数据范围和预算交给主Workflow，每个专业Agent只拿必需上下文，后端再校真实资源权限。MCP提供工具接口，A2A为远程Agent协作边界；发现能力/返回任务状态不是委托业务权限，跨服务要独立身份、超时、失败和证据契约。人工或监督系统确认绑定工具请求ID、动作摘要、人员、资源版本和有效期；启用Resume时还要同Invocation ID。业务API执行并发/幂等、事务与回执，拒绝/暂停/失败保持明确；Trace/Session按租户和留存去敏。

### Q3: 工具确认与Session兼容有哪些真实限制？

当前官方工具确认页明确TypeScript/Go/Kotlin仍实验，TypeScript需手工实现；并列出DatabaseSessionService与VertexAiSessionService不支持该功能。REST确认需匹配函数请求ID与名称，Resume还需原Invocation，否则启动新Invocation；不能把confirmed布尔值当批准者身份或持久审批保证。主Workflow、自建/托管状态、工具确认和业务审批必须共同验收，不为兼容限制默默退化为无审批写入。当前固定源码229e79b6…，本班未运行ADK/远程Agent/云服务或测模型，不报告可靠性、延迟、报价或ROI。

## 🧭 直观可视化图解

![编号式企业职责流](r20-adk-multi-agent.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要Python多Agent/Workflow与工具？"}
 B -->|是| C["google/adk-python + 受控试点"]
 B -->|否| D["比较Microsoft Agent Framework / LangGraph / Managed agent platform"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["业务请求 / 主体、用途、资料与范围"]
 N1["身份/API策略 / 租户、权限与预算"]
 N2["ADK Workflow / 显式节点与专业Agent分工"]
 N3["状态/上下文 / Session、版本与最少数据"]
 N4["MCP/A2A边界 / 工具、远程身份与证据"]
 N5["确认/审批 / 请求、Invocation与人员"]
 N6["业务API / 真实资源、并发、幂等与回执"]
 N7["观测/验收 / 拒绝、失败、留存与全TCO"]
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
| Google ADK | Python多Agent/Workflow与工具 | 节点、Session、工具和服务，中至高 | 语言/版本/状态/确认组合自验 | Apache代码；模型/部署另审 | 分工收益须覆盖Token和运行复杂度 |
| Microsoft Agent Framework | Python/.NET Agent/Workflow | 模型、状态与企业服务，中至高 | 自管或托管配套，领域仍负责 | MIT与各模型/云服务条款 | 技能复用与实际服务责任一起算 |
| LangGraph | 明确状态图、工具和人工暂停 | 图、存储、API与部署，中至高 | 节点、checkpoint和副作用自管 | MIT框架；模型/平台另审 | 显式控制换工程投入 |
| Managed agent platform | 标准Agent运行与企业集成 | 身份、数据、模型与工具，中 | 少底座维护，业务审批保留 | 商业服务；功能/地域/限制现查 | 消费、集成、支持和人工全算 |

多Agent可拆专业职责，也增加Token、远程状态和失败边界。先用最少必要节点，逐层核身份/证据/审批，工具确认的语言/Session限制不能用来绕过业务控制。

## 🧪 应用落地收益/TCO 与 7-Card

合成教学情景：500项同数据、权限、证据和写回验收的售后任务每月，人工基线0.2h/项；人工保留Session、协调、失败和批准复核。USD是假设，不是ADK/模型/云报价。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 500 任务/月; $80/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工售后任务基线 | 0.2 | 0 | 0 | 0 | 0 | 0 | 8000.00 |
| ADK受控协作情景 | 0.09 | 14 | 80 | 250 | 450 | 0 | 5953.33 |
| 其他框架协作情景 | 0.09 | 14 | 80 | 250 | 450 | 0 | 5953.33 |
| 标准托管协作情景 | 0.09 | 5 | 40 | 300 | 450 | 400 | 5416.67 |

需补实际错分工、多Agent Token、状态/确认兼容、人工和支持；不按Agent调用数算收益，未运行框架或测ROI。

[7-Card 证据卡片](r20-adk-multi-agent.cards.html) · [交互学习页面](r20-adk-multi-agent.html) · [封存专题数据](r20-adk-multi-agent.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 先区分明确节点、专业Agent与开放协作任务。
- [ ] main、稳定包、语言与部署服务能力分别核查。
- [ ] 每Agent仅拿最少资料，真实资源权限后端重验。
- [ ] MCP/A2A发现、身份、任务与业务委托边界分开。
- [ ] 确认绑定请求ID、Invocation、人员、版本和有效期。
- [ ] Session/确认兼容限制不默默降级为无审批。
- [ ] 拒绝、暂停、失败、并发、幂等和回执都可追溯。
- [ ] 同质量比較错分工、Token、人工与完整TCO。

**公开来源**:
- [Pinned ADK README · 229e79b64a74cfabbec5672c37380e4289f97979](https://github.com/google/adk-python/blob/229e79b64a74cfabbec5672c37380e4289f97979/README.md)
- [Current explicit/dynamic/collaborative/template workflow boundaries](https://adk.dev/workflows/)
- [Current confirmation languages, REST/Invocation and Session limitations](https://adk.dev/tools-custom/confirmation/)
- [Pinned Apache source license](https://github.com/google/adk-python/blob/229e79b64a74cfabbec5672c37380e4289f97979/LICENSE)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

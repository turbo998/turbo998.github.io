# Strands企业Harness：SDK/托管、MCP刷新与AgentCore选型 FAQ

> 中文 | [English](r53-strands-harness-runtime.en.md) · strands-agents/harness-sdk · 2026-12-26 · Round 53
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

企业需要可组合模型/工具/上下文的Agent，可评估Strands SDK或预组装Harness；明确状态图比较LangGraph，微软栈比较MAF，托管运行比较AgentCore。当前旧sdk-python地址已指向harness-sdk，身份/版本需重新固定；SDK、模型、MCP、Host/状态与商业平台不同，工具刷新/默认Provider不能扩大数据和动作权限。

场景是企业服务Copilot用批准资料/工具处理任务，团队复用模型适配、上下文和观测，必要时迁入托管运行。价值是少手工接线与明确信息/失败，不是换模型/自动加载MCP就允许所有工具；业务人批准关键操作，后端继续核权限与回执。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: Strands SDK/Harness、其他框架与AgentCore怎么选？

官方Strands文档明确SDK是进程内库，不需先建托管控制面；预组装Harness与可自定义SDK是两种起点。LangGraph显式状态，MAF提供不同语言/组件生态，AgentCore是可独立组合Runtime/Harness/Gateway/Identity等托管服务，不能把它们都叫Agent框架。Strands默认Bedrock，选其他Provider需实际组件/认证，AWS账号并非所有方案必需。先定任务、工具/资料范围、状态、Host运维和语言，再选最少运行层，不按“任何模型任何云”宣传承诺功能一致。

### Q2: 企业身份、Harness、MCP工具刷新与托管运行如何集成？

企业入口校真实用户/用途，Harness携带最少资料/版本/预算，工具后端核资源/动作/批准，模型/Hook不当独立授权人。MCP连接按传输/身份限定服务和工具；自动工具列表变化必须重新验Schema、资源与允许策略，单模型调用保持一致快照，不能把服务声明当新权限。状态/记忆/Trace、文件/代码执行与Key按Host/用户范围治理，异步/流式/失败/取消可追溯。托管Runtime/Identity/Gateway分别验接口/地区/留存，关键业务仍独立批准/幂等/回执。

### Q3: 工具快照/刷新、Provider、语言和仓库身份有哪些边界？

官方MCP页说托管连接在下一模型调用前应用工具变化，Bidi保持启动集合；未确认订阅会警告并继续不刷新，手工list_tools是固定快照，不把旧工具当新可用。当前官网Python/TS/Rust预览能力不同，默认Provider/模型与观测需要数据/费用允许，Hook/Guardrail不证明业务正确。只读API确认sdk-python旧地址现full_name为harness-sdk，不能用旧名/SHA背书新接口。Apache SDK与AgentCore/模型/工具/Cloud不同许可。固定源884089d4…，未安装/调用MCP/模型/部署云或测ROI。

## 🧭 直观可视化图解

![编号式企业职责流](r53-strands-harness-runtime.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要进程内库或预组装Agent循环？"}
 B -->|是| C["strands-agents/harness-sdk + 受控试点"]
 B -->|否| D["比较LangGraph / MAF / AgentCore Runtime / Harness / Functions / model API"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["企业入口 / 真实主体、用途、资料与任务"]
 N1["SDK/Harness / 模型、上下文、Hook与预算"]
 N2["MCP身份 / 传输、服务、工具允许集合"]
 N3["快照/刷新 / Schema、版本、订阅与新权限评审"]
 N4["业务后端 / 真实资源、动作、数据权限"]
 N5["独立批准 / 当前人员、版本、幂等与回执"]
 N6["运行/状态 / Host或托管、失败、记忆与Trace"]
 N7["运营验收 / Provider、语言、许可与全TCO"]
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
| Strands SDK / harness | 进程内库或预组装Agent循环 | 模型、工具、应用、身份与状态，中 | Host、MCP快照、资料与预算 | Apache SDK；Provider/工具另审 | 少接线，运行/数据责任保留 |
| LangGraph / MAF | 显式状态或多语言Agent/Workflow | 图/语言、Store、Provider与API，中至高 | 状态、节点、权限与部署 | 框架/模型/平台条款 | 控制/生态复用与工程全算 |
| AgentCore Runtime / Harness | 托管运行或预组装Agent服务 | 数据、身份、模型、工具与部署，中 | 少底座维护，业务/模块契约保留 | 商业服务；地区/能力/留存现查 | Runtime/模型/记忆、支持与人工全算 |
| Functions / model API | 明确小任务与确定业务步骤 | API、身份、Schema与应用，低至中 | 少开放Agent，资料/事务仍负责 | API/模型/业务服务条款 | 简单任务更少组件/运行成本 |

可组合SDK降低接线，但自动工具刷新、Provider切换与预组装Harness都增加权限/数据面。先固定最少工具与真实后端批准，分清进程内和托管运行，按语言/状态/运营能力选择。

## 🧪 应用落地收益/TCO 与 7-Card

合成教学情景：500项同数据/工具/身份/状态/事务验收的服务任务每月，人工基线0.2h/项；人工保留MCP刷新、Provider、失败和批准复核。USD是假设，不是Strands/AgentCore/模型报价。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 500 任务/月; $80/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工服务任务基线 | 0.2 | 0 | 0 | 0 | 0 | 0 | 8000.00 |
| Strands受控SDK情景 | 0.09 | 10 | 60 | 250 | 400 | 0 | 5450.00 |
| 显式框架/状态情景 | 0.09 | 14 | 90 | 250 | 400 | 0 | 5970.00 |
| 托管Runtime/Harness情景 | 0.09 | 5 | 40 | 350 | 400 | 300 | 5316.67 |

需补实际旧工具/订阅失败、Token、Host/状态/Trace、模块与支持；SDK接入不计生产合格，未运行框架或测ROI。

[7-Card 证据卡片](r53-strands-harness-runtime.cards.html) · [交互学习页面](r53-strands-harness-runtime.html) · [封存专题数据](r53-strands-harness-runtime.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 旧Repo/当前身份/SDK与协议版本重新固定。
- [ ] 进程内SDK/预组装Harness/托管平台不混用。
- [ ] Provider/语言/Preview与实际工具能力逐项核查。
- [ ] MCP传输/身份/快照/订阅失败与工具刷新可见。
- [ ] 新工具Schema/资源范围独立批准，不自动放权。
- [ ] 数据/状态/Trace/文件/Key按用户/Host治理。
- [ ] 关键动作真实资源权限、幂等/批准/回执保留。
- [ ] 同质量比较旧工具、Token、运行、人工与全TCO。

**公开来源**:
- [Pinned canonical Strands README · 884089d4aed79d3f789d5b1f13cd6fb27e50b79e](https://github.com/strands-agents/harness-sdk/blob/884089d4aed79d3f789d5b1f13cd6fb27e50b79e/README.md)
- [Current SDK/library/harness/provider/language layers](https://strandsagents.com/docs/)
- [Current MCP managed refresh/fixed snapshots/Bidi/subscription behavior](https://strandsagents.com/docs/user-guide/concepts/tools/mcp-tools/)
- [Official AgentCore modular runtime/harness/identity/gateway services](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html)
- [Pinned Apache SDK license](https://github.com/strands-agents/harness-sdk/blob/884089d4aed79d3f789d5b1f13cd6fb27e50b79e/LICENSE.APACHE)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

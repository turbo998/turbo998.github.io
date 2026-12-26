# OpenAI Agents SDK企业工具：HITL、会话恢复与服务选型 FAQ

> 中文 | [English](r36-openai-agent-approval.en.md) · openai/openai-agents-python · 2026-12-26 · Round 36
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

企业需要Python Agent、工具/Handoff和明确人工暂停，可评估OpenAI Agents SDK；明确状态图比较LangGraph，微软栈比较Agent Framework，托管服务减少底座维护。工具批准、RunState、会话历史、Computer安全检查和业务事务是不同契约，调用者身份/资源权限与幂等不能交给SDK状态保存。

场景是企业支持Copilot查资料/工单、生成候选动作，敏感工具在明确批准前暂停，恢复后执行真实业务API并验回执。价值是减少重复确认和任务丢失，不是所有工具默认有人工控制；本地Shell/编辑、外部MCP和托管工具逐项限定权限。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: Agents SDK、LangGraph、Agent Framework与托管运行怎么选？

SDK提供Agent、工具、Handoff、会话与HITL，适合Python服务团队保留应用/运行责任。LangGraph偏显式状态图，Agent Framework偏Python/.NET集成，托管运行减少底座维护但权限/数据/批准仍负责。SDK与Responses托管工具、运行Host、数据库和网关不是一层，不能用统一模型API推断工具能力/批准一致。先确定哪些动作需要暂停、谁批准、哪里存状态和如何验事务，再比较开发栈与运营。

### Q2: 企业身份、工具、RunState、会话与业务写入怎样集成？

入口认证用户/用途，工具在服务端核真实资源权限，批准绑定具体调用/动作/版本/审批人/有效期，嵌套Agent与Handoff不能扩大范围。暂停保存完整RunState和同会话/后端，状态校完整性/版本/最少留存，批准后恢复原顶层运行；会话只保留对话，不能当运行进度。执行API用业务幂等键、并发与回执，取消/超时后先查真实副作用再重试，新Tool ID不标识旧事务。Trace/MCP/模型/本地Shell/编辑各路径独立授权和去敏，不把结果缺失当动作未发生。

### Q3: 本地工具默认、Computer检查、坏参数与会话兼容有哪些边界？

当前官方HITL页说本地Shell/ApplyPatch批准为opt-in且默认False，on_approval回调本身不启用批准；Computer on_safety_check只处理返回的安全检查，不是同暂停流程。Callable工具规则遇不能安全读取的参数会人工批准而不调用规则，但Schema有效不证明业务值/身份有效。Session不能同run的conversation_id/previous_response_id等续接并用；批准暂停期间同Session另开run可能损坏工具历史，应先完成或独立Session。SDK MIT不覆盖模型/托管工具/Host。固定源eb04526e…，未运行SDK/工具/事务或测成功率/延迟/ROI。

## 🧭 直观可视化图解

![编号式企业职责流](r36-openai-agent-approval.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要Python Agent/工具/Handoff与HITL？"}
 B -->|是| C["openai/openai-agents-python + 受控试点"]
 B -->|否| D["比较LangGraph / Microsoft Agent Framework / Managed agent runtime"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["企业入口 / 真实身份、用途与资源范围"]
 N1["Agent/工具 / Handoff、MCP与允许动作"]
 N2["批准规则 / 请求、版本、人员与有效期"]
 N3["状态存储 / 完整RunState、会话与后端"]
 N4["恢复控制 / 原运行、坏参数、拒绝与暂停"]
 N5["业务API / 幂等键、并发与事务回执"]
 N6["副作用对账 / 取消、超时、缺输出与原动作"]
 N7["运营验收 / Trace、密钥、留存与全TCO"]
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
| OpenAI Agents SDK | Python Agent/工具/Handoff与HITL | 应用、工具、状态与模型，中至高 | Host、批准、会话兼容与事务 | MIT SDK；模型/工具另审 | 少手工接线，运行/数据责任保留 |
| LangGraph | 显式状态图、工具和人工暂停 | 图、存储、API与部署，高 | Checkpoint、节点副作用和权限 | MIT框架；模型/平台另审 | 状态控制换工程投入 |
| Microsoft Agent Framework | Python/.NET企业Agent/Workflow | 语言、模型、状态与企业服务，中至高 | 自管或托管配套，业务审批保留 | MIT/语言/模型/云服务条款 | 现有技能与真实运行责任一起算 |
| Managed agent runtime | 标准Agent运行与托管工具 | 身份、数据、模型与工具，中 | 少底座维护，业务/副作用仍负责 | 商业服务；工具/地区/留存现查 | 消费、支持、审阅和人工全算 |

SDK简化Agent工具和暂停，但状态/历史/回调不是企业授权或事务原子性。敏感本地/托管工具明确启用批准，缺输出先对账，按同权限/质量选择运行底座。

## 🧪 应用落地收益/TCO 与 7-Card

合成教学情景：500项同数据/工具/批准/恢复/事务验收的支持任务每月，人工基线0.2h/项；人工保留状态、坏参数、缺结果和副作用复核。USD是假设，不是SDK/模型/平台报价。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 500 任务/月; $80/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工支持任务基线 | 0.2 | 0 | 0 | 0 | 0 | 0 | 8000.00 |
| SDK受控工具情景 | 0.09 | 12 | 70 | 250 | 400 | 0 | 5676.67 |
| 状态图框架情景 | 0.09 | 14 | 90 | 250 | 400 | 0 | 5970.00 |
| 托管运行工具情景 | 0.09 | 5 | 40 | 350 | 400 | 300 | 5316.67 |

需补实际错动作、会话兼容、Token、状态/Trace、取消对账和支持；暂停不计成功，未运行SDK或测ROI。

[7-Card 证据卡片](r36-openai-agent-approval.cards.html) · [交互学习页面](r36-openai-agent-approval.html) · [封存专题数据](r36-openai-agent-approval.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 真实主体/资源权限与工具允许范围服务端核验。
- [ ] Shell/编辑/MCP/托管工具逐项配置批准。
- [ ] 回调、Computer检查与暂停HITL不同责任。
- [ ] 批准绑定调用、动作、版本、人员和有效期。
- [ ] RunState完整性、同Session/后端与续接兼容明确。
- [ ] 暂停Session不并发插新运行破坏工具历史。
- [ ] 取消缺输出先查副作用，业务幂等键和回执保留。
- [ ] 同质量比较误动作、对账、Token、人工与全TCO。

**公开来源**:
- [Pinned Agents SDK README · eb04526e37a33840685cdb8e5ff51c5a16574e43](https://github.com/openai/openai-agents-python/blob/eb04526e37a33840685cdb8e5ff51c5a16574e43/README.md)
- [Current nested/local/computer approval and bad-argument behavior](https://openai.github.io/openai-agents-python/human_in_the_loop/)
- [Current session/continuation, paused-run and side-effect recovery](https://openai.github.io/openai-agents-python/sessions/)
- [Pinned MIT SDK license](https://github.com/openai/openai-agents-python/blob/eb04526e37a33840685cdb8e5ff51c5a16574e43/LICENSE)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

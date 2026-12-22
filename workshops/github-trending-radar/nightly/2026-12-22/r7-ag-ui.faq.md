# AG-UI 企业客服前端：统一事件交互，不把界面确认当业务授权

> 语言：中文 | [English](r7-ag-ui.faq.en.md) | [H5](r7-ag-ui.html) | [7-Card](r7-ag-ui.cards.html)

> anonymized_reported / synthetic · product_independently_reproduced=false · source_head: `27bc26f470422944cf2a47b54b11460de4dabbf4`

## 01 · 核心结论速览

它是什么：连接 Agent 后端与用户应用的事件协议，帮助前端呈现流式回答、工具状态与人工交互。不是模型、业务工作流引擎，也不是完整的界面组件规范。

一句话选型：自有前端需要连接多个 Agent 后端时评估 AG-UI；需要现成客户端组件时评估 CopilotKit；已深耕 TypeScript 的应用可比较 AI SDK；标准客服与业务流程优先比较托管平台。不同层的组件可以组合，不按热度强行排总榜。

业务切入点是服务工单解释、草稿、进度与人工接管。界面显示“已确认”、流结束或连接断开，都不等于业务操作已经授权、提交或取消。

## 02 · 客户与架构师 Q&A

### Q1：AG-UI、MCP、A2A 和 A2UI 怎么分工？

AG-UI 连接 Agent 与用户应用；MCP 连接工具与数据；A2A 面向 Agent 间协作；A2UI 是生成式界面的另一层描述规范。名字相近不等于职责相同。一个客服应用可以通过 AG-UI 展示后端进度，通过受控工具访问工单，并由应用自己的组件渲染草稿。不要把协议支持推导为已经具备身份认证、数据库事务、审计留存或任意界面安全执行能力。

### Q2：一个可落地的客服集成架构是什么？

员工先登录企业前端，经 API 网关进入租户隔离的后端；后端工作流读取工单权限、对象版本和当前状态。AG-UI adapter 只负责把运行状态和草稿呈现给前端。人工同意变更时，前端提交明确的业务命令；业务服务重新验权、检查对象版本并幂等写入，随后独立读回。线程/运行标识可用于关联日志，但不是审批人身份或授权凭证。这些企业控制是建议接入层，不声称上游自动完成。

### Q3：断线、重复事件与过期确认怎么处理？

后端保存权威任务状态，前端只是该状态的一个视图。重连后按所选 adapter 的能力重新获取或恢复状态；不能假定任何事件流都自动持久化或支持无损重放。旧标签页的确认必须绑定原对象版本，重复写命令必须有幂等处理。用户点击停止时，应用还需向执行链传递取消并确认最终状态；屏幕不再输出不代表外部工作已停止。重连与取消是要测试的业务能力，不是协议名称带来的承诺。

### Q4：为什么不直接生成任意 HTML 交给员工操作？

优先用受控组件与明确的数据契约呈现模型提案，限制组件、字段、可调用动作和外部资源。租户数据不得通过 UI 事件或工具结果泄露给不相关会话。人工接管需要真实业务人员看到当前上下文并有权行动，而不是前端伪造一个“已人工审核”布尔值。官网功能说明混合当前和规划能力；必须以选定 SDK、adapter 和应用组件逐项验收，不能把伙伴名单当产品认证。

### Q5：开源前端栈与 Copilot Studio 怎么选？

需要定制交互、多后端协议或嵌入自有产品时，开放协议与客户端库更灵活，也意味着自己维护状态、升级、兼容性与运营。标准渠道、知识连接、运行记录和业务流程若能复用既有托管平台，常可减少自建工作。许可证要看实际文件：本次 AI SDK 的仓库 API 返回 NOASSERTION，但读取 LICENSE 明确写 Apache-2.0；不能把机器识别失败说成没有许可，也不能把核心许可外推到托管产品。微软能力依据2026-12-23公开官方概览，证据把握度中等，未核租户/区域/实际价格；承诺前以最新官方资料确认。

## 03 · 直观可视化图解

```mermaid
flowchart TD
  A[Service-agent application] --> B{Owned product frontend and multiple backends?}
  B -->|Yes| P[Evaluate AG-UI protocol and adapters]
  P --> C[Choose client components such as CopilotKit]
  A --> T{TypeScript application toolkit priority?}
  T -->|Yes| V[Compare AI SDK integration]
  A --> M{Standard business channels and workflows?}
  M -->|Yes| S[Evaluate managed platform]
  C --> G[Backend authority and real business acceptance]
  V --> G
  S --> G
```

```mermaid
flowchart TB
  U[Authenticated service frontend] --> G[API gateway and tenant scope]
  G --> A[AG-UI adapter]
  A --> W[Agent and durable workflow]
  W --> T[Authorized ticket tools]
  T --> D[System of record]
  W --> P[Draft and progress events]
  P --> U
  U --> C[Explicit human business command]
  C --> V[Reauthorize, check version, idempotency]
  V --> D
  D --> R[Independent commit readback]
```

```mermaid
sequenceDiagram
  participant UI as Staff frontend
  participant Agent as Agent workflow
  participant Auth as Business authority
  participant Ticket as Ticket system
  UI->>Agent: Explain ticket and prepare change
  Agent->>Auth: Check read scope
  Auth->>Ticket: Authorized read
  Ticket-->>UI: Draft and progress via adapter
  UI->>Auth: Confirm object and original version
  Auth->>Ticket: Reauthorize and compare revision
  alt Current and authorized
    Ticket-->>UI: Idempotent commit and readback
  else Stale or unauthorized
    Ticket-->>UI: Reject and refresh; no stale commit
  end
```

![ag-ui-protocol/ag-ui](r7-ag-ui.architecture.svg)

## 04 · 横向选型决策矩阵

| 方案 / 定位 | 适用场景 | 集成成本 | 运维复杂度 | 协议许可 | TCO |

|---|---|---|---|---|---|

| AG-UI: Agent ↔ 用户应用事件协议 | 跨后端统一自有前端交互 | 协议、adapter、任务状态与授权；中高 | 兼容、重连、取消与事件治理自管 | MIT | 减少部分连接重复工作，仍有应用运维 |

| CopilotKit: Agent 前端组件与集成栈 | 需要客户端交互组件的自有应用 | 客户端、后端adapter与组件策略；中等 | 应用与组件版本自管；托管能力单独核验 | 核心 MIT；托管服务另约 | 工程、模型和可能的托管费用全计 |

| Vercel AI SDK: TypeScript AI 应用工具库 | 深度整合既有 TypeScript 产品 | 应用代码、模型与状态契约；中高 | 应用、提供商与版本演进自管 | 本次 LICENSE 实读 Apache-2.0；非 API 识别结果 | 模型/应用托管另计，不等同托管平台免费 |

| Copilot Studio: 托管 Agent、渠道与工作流 | 标准业务集成与低代码运营 | 组织、渠道、连接器与治理；依环境 | 减少部分平台自管，业务授权仍需企业设计 | 商业服务与连接器条款 | 以实际用量与合同核验；本次无报价 |

## 05 · 合成定量收益 / TCO 与七卡报告

一单为一个可审工单建议，不是自动成功提交。所有时间/费用是假设，残留人工包括复核；路径质量和故障率未实测，不能据此宣布性能或成本冠军。

假设: 2000 units/month × 6 min/unit × $35.00/h. 人工基线: $7,000.00/month. 初建摊销: 12 months.

| 合成路径 | 残留分钟/单 | 运维小时/月 | 初建小时 | 其他月成本假设 | 月 TCO | 相对人工机会差额 |

|---|---:|---:|---:|---:|---:|---:|

| 协议化自有应用（假设） | 2 | 16 | 120 | $400.00 | $3,643.33 | $3,356.67 |

| SDK 应用（假设） | 2.2 | 16 | 96 | $450.00 | $3,856.67 | $3,143.33 |

| 托管 Agent（假设，非报价） | 2.5 | 8 | 48 | $1,200.00 | $4,536.67 | $2,463.33 |

```text
TCO = volume * residual_minutes / 60 * labor_rate
    + operations_hours * labor_rate
    + setup_hours * labor_rate / amortization_months
    + other_assumed_monthly_costs
```

这些是敏感性分析输入，不是测量得出的供应商对比。成功率、延迟、置信度、实际报价与真实节省：null。

## 06 · 企业引入与架构评审 Checklist

- [ ] 区分交互协议、组件格式、工具协议和业务工作流。

- [ ] 为所选 SDK/adapter 验证兼容、连接中断、恢复与取消，不外推规划清单。

- [ ] 可信身份和租户权限由后端校验，不相信前端自报审批。

- [ ] 写命令绑定对象版本，重复请求有幂等与独立读回。

- [ ] 使用受控组件和明确数据契约，限制外部资源及可调用动作。

- [ ] 日志关联标识不当作授权凭证，禁止跨租户缓存/状态复用。

- [ ] 分开核验开源核心、实际 LICENSE、托管服务与模型条款。

- [ ] 把人工复核、状态维护、故障恢复与模型费用一起纳入 TCO。

## 来源与口径

- [Pinned AG-UI README](https://github.com/ag-ui-protocol/ag-ui/blob/27bc26f470422944cf2a47b54b11460de4dabbf4/README.md)

- [AG-UI official overview; checked 2026-12-23](https://docs.ag-ui.com/introduction)

- [CopilotKit upstream core](https://github.com/CopilotKit/CopilotKit)

- [AI SDK LICENSE; read 2026-12-23](https://github.com/vercel/ai/blob/main/LICENSE)

- [Copilot Studio official overview; checked 2026-12-23](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)

- [Azure Pricing Calculator; confirm current figures before commitments](https://azure.microsoft.com/pricing/calculator/)

[封存报告](r7-ag-ui.report.json) · 2026-12-23T01:35:32.439+08:00

原创分析，不重新分发上游代码、截图或 benchmark 数据集。

# Anarlog 企业会议知识：本地笔记、模型处理与对外分享是三项不同授权

> 语言：中文 | [English](r9-anarlog.faq.en.md) | [H5](r9-anarlog.html) | [7-Card](r9-anarlog.cards.html)

> anonymized_reported / synthetic · product_independently_reproduced=false · source_head: `887a0b1e8fcfc733d70b6d8ec3b4cdd765a21184`

## 01 · 核心结论速览

它是什么：从设备音频生成转写与会议笔记的本地优先应用，可按配置使用本机、自己选择的模型服务或可选托管服务。适合验证跨会议应用的个人工作笔记，不自动具备企业会议记录治理。

一句话选型：已在 Teams/M365 中工作且重视组织治理时，先核验已有 recap 能力与实际许可；需要跨应用、本地可控记录时试点 Anarlog；需要深度定制转写管线且有人维护时考虑 Whisper 等组件。

笔记只是草稿证据，不是客户确认、员工身份或业务写入授权。本次不录音、不处理真实会议、不运行转写/模型，不宣称节省、准确率或合规认证。

## 02 · 客户与架构师 Q&A

### Q1：无机器人入会为什么仍要讨论告知与合法依据？

录下设备音频仍然在处理参与者的声音和谈话内容，即使参会列表没有机器人。按适用法律和组织政策核对告知、同意或其他有效依据，并让参与者知道记录和用途。不要把它当隐蔽记录工具，也不应把“会议允许参加”推导为“可以送任何模型、同步到任何云或发给任何人”。对客户与跨境会议，由企业合规负责人确认边界。

### Q2：本地优先应该拆成哪些实际数据流？

分别画出音频采集、实时/批量转写、摘要与问答、网页搜索、云同步、导出和分享。上游 README 说明可以使用本机转写与本地模型服务，也有自选 API、可选 Pro/CloudSync 和托管搜索路径；因此要核对实际配置、默认开关、域名级出站与数据位置。不要只看到本地 SQLite 就认为原始音频、提示内容、搜索词和备份都没有离开设备。

### Q3：怎样接入企业知识和后续行动，而不把会议草稿变成事实？

采集前确认范围，输出保留来源时间和上下文；让有权限的人核对人名、金额、承诺和责任人。说话人标签不等于验证过的身份，模型总结也不等于客户批准。只把审阅后的最小内容发布到有权限控制的知识库，访问/保留策略随发布对象管理。CRM、工单、邮件和日历更新作为单独业务命令，经真实操作人审批后执行；不因待办出现在笔记中就自动发送或写入。

### Q4：Anarlog 与 Teams intelligent recap 的关键差异是什么？

Anarlog 的价值候选是跨应用和设备端控制；团队要自己处理终端、模型、备份、同步和共享治理，Windows/Linux 的 Beta 与各平台实时/批量能力不能混为一致 SLA。Teams recap 更贴近既有会议身份、许可与策略，但能力按会议、通话、活动、角色和配置不同。官方文档甚至区分完整 recap 与特定计划会议的不保存转写模式；不能一概说全部需要录音或全部不保存数据。先按实际功能核验许可证和策略，再比较替代投入。

### Q5：开源许可和“已有 M365”分别能证明什么？

MIT 说明相关核心代码许可，不覆盖 Anarlog Pro/云服务、模型、会议内容或所有外部服务；Whisper 只是转写组件，不提供完整会议权限与知识治理。已有 M365 也不说明所需 recap 功能必然已授权、已启用或对所有与会者可用。微软资料已于2026-12-23核验，证据把握度中等：未检查具体租户、席位、区域、法律适用或合同价。下面只有合成成本情景，不能替代采购与合规审查。

## 03 · 直观可视化图解

```mermaid
flowchart TD
  A[Enterprise meeting knowledge] --> B{Existing Teams governance and entitlement?}
  B -->|Yes| M[Evaluate actual managed recap configuration]
  B -->|Cross-app local control needed| L[Controlled Anarlog trial]
  A --> C{Custom transcription pipeline required?}
  C -->|Yes| W[Evaluate Whisper plus owned application controls]
  M --> R[Review notes and authorize publication]
  L --> R
  W --> R
  R --> S[Separate approved business actions]
```

```mermaid
flowchart TB
  P[Notice, policy and lawful processing scope] --> A[Approved device capture]
  A --> T[Chosen transcription path]
  T --> D[Local draft and source context]
  D --> M[Approved local or remote summary model]
  M --> H[Authorized human review]
  H --> K[Permission-controlled knowledge]
  H --> B[Separate business-action approval]
  B --> S[CRM, ticket or calendar authority]
  E[Explicit sync, search and sharing policy] -.-> D
  E -.-> M
```

```mermaid
sequenceDiagram
  participant Owner as Meeting owner
  participant App as Notes application
  participant Model as Approved processing path
  participant Human as Authorized reviewer
  participant System as Business authority
  Owner->>App: Approved scope and processing settings
  App->>Model: Permitted audio or text only
  Model-->>App: Draft with source context
  App->>Human: Review transcript and proposed actions
  Human->>System: Separate object-bound action request
  System-->>Human: Actual authorized result
  Human-->>App: Publish only approved knowledge
```

![fastrepl/anarlog](r9-anarlog.architecture.svg)

## 04 · 横向选型决策矩阵

| 方案 / 定位 | 适用场景 | 集成成本 | 运维复杂度 | 协议许可 | TCO |

|---|---|---|---|---|---|

| Anarlog: 本地优先会议笔记应用 | 跨会议应用、希望控制本机数据路径 | 终端、模型、知识发布和管理政策；中高 | 设备/平台差异、备份、同步、外发和更新自管 | 核心 MIT；Pro/云服务与模型另核 | 本机与模型、人审、维护和适用云服务 |

| Whisper + owned workflow: 转写组件，不是完整会议平台 | 需要定制数据与应用流程的工程团队 | 采集、身份、存储、UI、摘要与治理自建；高 | 模型、设备、队列和应用全栈自管 | 核心 MIT；依赖/分发单独审查 | 许可不是全部；工程与设备人力必须计入 |

| Teams intelligent recap / M365: 受管会议、通话与活动 recap 能力 | 已有 Teams 身份、策略和会议协作 | 按实际许可、角色与录制/转写模式核验 | 减少部分应用自管，组织数据配置仍需负责 | 商业许可与功能/策略条件；不由已有席位推断 | 实际增量许可、存储与治理费用另核 |

## 05 · 合成定量收益 / TCO 与七卡报告

一单为一次会议的笔记整理/复核，不包含会议本身时间。全部是假设；已有许可的增量成本、真实准确率、敏感内容处理和合规成本均未测量，不记成零。

假设: 80 units/month × 30 min/unit × $60.00/h. 人工基线: $2,400.00/month. 初建摊销: 12 months.

| 合成路径 | 残留分钟/单 | 运维小时/月 | 初建小时 | 其他月成本假设 | 月 TCO | 相对人工机会差额 |

|---|---:|---:|---:|---:|---:|---:|

| 本地笔记路径（假设） | 12 | 6 | 24 | $80.00 | $1,520.00 | $880.00 |

| 自建转写应用（假设） | 15 | 8 | 40 | $100.00 | $1,980.00 | $420.00 |

| 受管 recap（假设，非报价） | 10 | 3 | 12 | $400.00 | $1,440.00 | $960.00 |

```text
TCO = volume * residual_minutes / 60 * labor_rate
    + operations_hours * labor_rate
    + setup_hours * labor_rate / amortization_months
    + other_assumed_monthly_costs
```

这些是敏感性分析输入，不是测量得出的供应商对比。成功率、延迟、置信度、实际报价与真实节省：null。

## 06 · 企业引入与架构评审 Checklist

- [ ] 按适用法律和组织政策核对告知、有效依据与参会者权益。

- [ ] 分别画出采集、转写、模型、搜索、同步、备份与分享路径。

- [ ] 核查平台 Beta 与实时/批量差异，不外推所有设备统一 SLA。

- [ ] 核对实际配置与域名级出站，不把本地 SQLite 当零外发证明。

- [ ] 人工核对责任人、金额与承诺，保留来源时间和上下文。

- [ ] 知识发布与 CRM/邮件/日历动作分开验权，不能从摘要自证批准。

- [ ] 实读核心、模型、商业云与 M365 具体许可/策略条件。

- [ ] 比较复核、终端、存储与治理全成本，不把纪要生成速度当真实 ROI。

## 来源与口径

- [Pinned Anarlog README](https://github.com/fastrepl/anarlog/blob/887a0b1e8fcfc733d70b6d8ec3b4cdd765a21184/README.md)

- [Official Anarlog documentation](https://docs.anarlog.so)

- [Whisper official repository / core MIT license](https://github.com/openai/whisper)

- [Teams intelligent recap requirements; verified 2026-12-23](https://learn.microsoft.com/en-us/microsoftteams/intelligent-recap-calls-meetings)

[封存报告](r9-anarlog.report.json) · 2026-12-23T03:01:56.567+08:00

原创分析，不重新分发上游代码、截图或 benchmark 数据集。

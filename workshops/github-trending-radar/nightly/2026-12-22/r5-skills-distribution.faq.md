# 企业 Agent Skills 分发：复用操作方法，不复用业务权限

> 语言：中文 | [English](r5-skills-distribution.faq.en.md) | [H5](r5-skills-distribution.html) | [7-Card](r5-skills-distribution.cards.html)

> anonymized_reported / synthetic · product_independently_reproduced=false · source_head: `248fea646fa7fdc2ebee05b7c083550047bc884b`

## 01 · 核心结论速览

它是什么：发现、安装、恢复与更新技能包的 CLI。技能包把操作方法、参考资料和可选脚本交给兼容 Agent；分发器不是 Agent 编排服务、MCP 服务端或企业审批引擎。

一句话选型：需要跨开发工具复用方法时，可将审阅过的最小技能包纳入团队分发；只需共享指南时版本化文档更简单；需要可靠业务连接、审批与持久状态时，使用受控工具/工作流或托管平台，而不是加长技能说明。

当日版本改善固定来源解析、lock 恢复与可机读检查，有利于工程化分发，但不证明技能内容安全、客户端行为一致或模型任务成功率提高。

## 02 · 客户与架构师 Q&A

### Q1：企业为什么需要技能包，而不是一份长系统提示？

把经常复用的方法独立成可版本化包，能够按任务加载并由责任团队维护，减少把所有指南常驻在每次对话中的负担。但这只是组织知识的方法，不是质量保证。先为一个稳定流程提炼最小指南，例如“收集采购需求并生成待审草稿”，定义适用范围、停止条件与输出格式；不要把整个技能市场一次性装进企业运行环境。

### Q2：技能、MCP 与托管工作流分别管什么？

技能告诉 Agent 如何做；MCP 连接可调用的能力；业务服务决定调用者是否有权做；工作流保存状态、重试与审批。它们可以组合，但不能互相冒充。采购技能可解释需要哪些字段，却不能自行授权供应商准入或付款。后端仍按可信身份、对象、金额/范围、审批有效期与幂等键检查写入；把这些要求写进自然语言并不等于已被强制执行。

### Q3：团队分发如何做到版本一致，而不是每台机器都“最新”？

先审来源、许可、脚本、依赖与出站要求，再批准具体提交和安装范围；CI/受管设备按批准的 lock 恢复，检查实际安装内容，并把客户端及策略版本纳入收据。上游 README 说明 Git 条目的恢复使用记录的 commit，更新命令才推进版本；因此“restore”和“update”应分开审批。内容摘要能帮助发现漂移，但不能证明作者可信、指令正确或业务权限有效。

### Q4：跨 Agent 兼容是不是意味着企业行为完全一样？

不是。客户端可能在发现、加载、脚本执行、工具权限与用户确认上存在差异。用同一组业务验收任务验证每个实际客户端：是否加载了正确指南、是否遵守停止条件、权限不足时是否拒绝、输出能否交给原业务系统。分发工具列出了客户端，不等于为每一种客户端配置承诺 SLA。遥测、安装范围与共享目录也要按企业策略确认；本次没有安装或运行该 CLI。

### Q5：何时直接选择托管业务平台？

当主要诉求是让业务人员配置连接器、审批、运行记录和统一治理，且已有 Power Platform 环境时，先比较 Copilot Studio/Power Automate 的完整集成成本。技能包适合方法复用和开发者工作台扩展，不应为省一点分发配置而重建业务授权、状态存储与运维平台。公开技能内容集合、分发 CLI 和托管工作流位于不同层，正确结果可能是“技能指导 + 已授权工具 + 现有审批”，而不是选一个包替换全部系统。

## 03 · 直观可视化图解

```mermaid
flowchart TD
  A[Reusable enterprise procedure] --> B{Only a shared reference?}
  B -->|Yes| D[Versioned documentation]
  B -->|Task-specific agent guidance| S[Reviewed minimum skill package]
  S --> T{Needs business effects?}
  T -->|No| R[Reviewable draft]
  T -->|Yes| M[Authorized API or MCP service]
  M --> W[Existing approval and durable workflow]
  A --> P{Business-led low-code integration?}
  P -->|Yes| C[Evaluate managed platform]
```

```mermaid
flowchart TB
  C[Reviewed source and license] --> A[Approved commit and lock]
  A --> D[Controlled skill distribution]
  D --> H[Compatible agent client]
  U[Employee request and identity] --> H
  H --> G[Tool gateway]
  G --> B[Business authorization service]
  B --> W[Workflow and approval]
  W --> S[System of record]
  D -.-> L[Installed-version evidence]
  W -.-> L
```

```mermaid
sequenceDiagram
  participant Team as Procedure owner
  participant Dist as Managed distribution
  participant Agent as Agent client
  participant Tool as Business service
  participant Human as Authorized approver
  Team->>Dist: Reviewed source commit and approved scope
  Dist->>Agent: Restore approved package
  Agent->>Tool: Scoped task proposal
  Tool->>Tool: Check trusted caller and business policy
  alt Approval required
    Tool->>Human: Object-bound approval request
    Human-->>Tool: Actual approval event
  end
  Tool-->>Agent: Authorized result or explicit denial
```

![vercel-labs/skills](r5-skills-distribution.architecture.svg)

## 04 · 横向选型决策矩阵

| 方案 / 定位 | 适用场景 | 集成成本 | 运维复杂度 | 协议许可 | TCO |

|---|---|---|---|---|---|

| vercel-labs/skills: 技能发现与分发 CLI | 跨兼容客户端复用已审方法 | 来源、lock、宿主与安装范围；中等 | 版本升级、脚本依赖与客户端验收自管 | CLI MIT；各技能许可独立 | 审阅、维护和 Agent 用量；不是零成本授权系统 |

| Versioned guides / Git-managed packages: 文档或人工受管分发基线 | 小范围、低频更新、方法简单 | 较少工具，需人工保证版本；低至中等 | 责任人与更新流程不可省略 | 按自有内容与依赖分别确认 | 低平台开销，人工分发随规模增加 |

| Reviewed skill collections: 内容目录，不是执行控制平台 | 发现参考方法并选最小子集 | 逐项审阅、适配与版本固定；依内容 | 目录大小与更新频率增加审阅负担 | 按每个技能、脚本与素材核验 | 发现方便不消除审阅和工具费用 |

| Copilot Studio / Power Automate: 托管 Agent 与业务流程能力 | 业务连接器、审批与受管运行记录 | 租户、连接、DLP 与流程；依环境 | 减少部分平台自管，企业权限与内容仍需维护 | 商业服务与连接器条款 | 以实际用量与平台报价核算 |

## 05 · 合成定量收益 / TCO 与七卡报告

每单是一次重复方法指导任务，不是已完成的业务交易。全部是教学假设；人工残留包含输出审阅，未知合规和错误损失未被当成零。

假设: 250 units/month × 20 min/unit × $40.00/h. 人工基线: $3,333.33/month. 初建摊销: 12 months.

| 合成路径 | 残留分钟/单 | 运维小时/月 | 初建小时 | 其他月成本假设 | 月 TCO | 相对人工机会差额 |

|---|---:|---:|---:|---:|---:|---:|

| 版本化指南（假设） | 10 | 6 | 12 | $50.00 | $1,996.67 | $1,336.67 |

| 受管技能分发（假设） | 6 | 12 | 24 | $200.00 | $1,760.00 | $1,573.33 |

| 托管流程（假设，非报价） | 4 | 10 | 60 | $800.00 | $2,066.67 | $1,266.67 |

```text
TCO = volume * residual_minutes / 60 * labor_rate
    + operations_hours * labor_rate
    + setup_hours * labor_rate / amortization_months
    + other_assumed_monthly_costs
```

这些是敏感性分析输入，不是测量得出的供应商对比。成功率、延迟、置信度、实际报价与真实节省：null。

## 06 · 企业引入与架构评审 Checklist

- [ ] 区分内容目录、分发器、工具协议、业务服务与审批状态机。

- [ ] 为每个技能指定责任人、适用范围、来源、许可与停止条件。

- [ ] 固定获批提交与实际安装内容；恢复和升级分别审批。

- [ ] 审查脚本、依赖、安装范围、共享目录与遥测/出站策略。

- [ ] 逐客户端测试加载、权限不足拒绝和输出契约，不外推兼容矩阵。

- [ ] 业务写入由可信身份、对象范围、审批有效期与幂等检查强制约束。

- [ ] 将方法复用收益与错误复核、平台维护和真实模型费用一起计算。

- [ ] 保留版本撤销与人工接管；不把 lock 或安装成功当任务成功。

## 来源与口径

- [Pinned skills CLI README](https://github.com/vercel-labs/skills/blob/248fea646fa7fdc2ebee05b7c083550047bc884b/README.md)

- [Agent Skills format overview; checked 2026-12-22](https://agentskills.io/home)

- [skills v1.12.2 first-party release](https://github.com/vercel-labs/skills/releases/tag/v1.12.2)

- [Copilot Studio overview](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)

[封存报告](r5-skills-distribution.report.json) · 2026-12-23T00:55:51.788+08:00

原创分析，不重新分发上游代码、截图或 benchmark 数据集。

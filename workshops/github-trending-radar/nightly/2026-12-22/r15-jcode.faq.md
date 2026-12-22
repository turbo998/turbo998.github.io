# Jcode 并行研发选型：共享进程节省资源，不等于任务可安全并行

> 语言：中文 | [English](r15-jcode.faq.en.md) | [H5](r15-jcode.html) | [7-Card](r15-jcode.cards.html)

> anonymized_reported / synthetic · product_independently_reproduced=false · source_head: `33dc317008a4d949f2e16c9c92a155de6173532e`

## 01 · 核心结论速览

它是什么：支持多会话、共享后台进程和 Agent 协作的开源编码工具。它面向开发工作流，不是自动解决仓库语义冲突、生产权限和企业变更管理的平台。

真实用途：平台团队把独立维护工单分成可审查、可回滚的小变更，例如互不依赖的测试和文档任务。先证明任务可分离，再增加并行度；共享目录中收到文件变更通知，不等于不存在冲突。

选型：要自管多会话和扩展执行可评估 Jcode/OpenCode；偏好托管执行与仓库协作可比较 GitHub Copilot。真实模型额度、权限、隔离、评审和运维决定TCO，不能由上游内存或终端启动演示直接推出生产ROI。

## 02 · 客户与架构师 Q&A

### Q1：客户应该优先并行哪些研发任务？

选择输入明确、验收独立、外部效果少、修改范围可分离的任务；给每个任务固定基线、文件范围、测试和预算。共享数据库迁移、公共接口改动、同一生成文件或依赖升级往往需要先串行规划。业务收益看最终被接受的变更数、审查/返工、交付周期和事故，而不是同时开了多少个窗口。

### Q2：共享后台与协作消息解决了什么，没解决什么？

上游描述共享进程、多会话通知和协作消息，可减少某些重复运行开销并改善协调。但通知只是告知别人在改，不是仓库事务、独占写锁或语义正确性证明。分别管理工作区、端口、临时目录、测试数据库、凭据和外部资源。即使各分支单独测试通过，也要在最终合并树重新验证相互作用。

### Q3：企业端到端参考架构怎样搭？

从现有工单和代码托管入口进入，由外部任务控制面分配范围、身份与总预算，队列把工作送入隔离工作区。编码工具通过获准模型入口和工具连接工作，输出具体提交、测试及风险说明。独立检查器与人审确认当前源版本和最终集成树，再由既有发布流程决定是否合入。任务取消必须同时核对运行状态和残留外部效果；Agent 自述完成不替代证据。

### Q4：怎样理解 README 中的内存与启动测试？

当前 README 区分近期脚本模型回复的同项目版本测试，与更早使用真实模型的跨工具快照；两者工作负载、版本和范围不同，不能拼接成今天的企业能力排名。进程内存、首次终端输入、首次模型输出、完成代码变更和人工接受分别是不同指标。本报告不复制这些数值为坐标，也未复现上游测试；真实资源、模型质量和交付收益均未知。

### Q5：开源和自修改能力会怎样影响企业运营？

MIT代码许可不等于任意模型订阅、OAuth账户、数据外发或企业权限的使用许可，需分别确认供应商条款。工具能修改/重载自身时，开发中的工具版本与受控生产执行器应分开；升级要有固定版本、构建来源、回滚和独立验收。托管平台可减少部分执行环境自管，但企业仍要负责需求、敏感数据、策略和代码评审。本轮没有安装编码工具、调用模型、提交PR或执行任何客户仓库任务。

## 03 · 直观可视化图解

```mermaid
flowchart TD
  A[Engineering task backlog] --> B{Tasks independently reviewable?}
  B -->|No| C[Serial plan shared dependencies first]
  B -->|Yes| D{Preferred ownership?}
  D -->|Owned multisesion runtime| E[Evaluate Jcode or OpenCode]
  D -->|Managed repository execution| F[Evaluate GitHub Copilot]
  E --> G[Scope, workspace, identity and budget controls]
  F --> G
  G --> H[Independent checks on final integrated tree]
  H --> I[Existing review and release authority]
```

```mermaid
flowchart TB
  I[Existing tasks and repository intake] --> P[External scope, identity and budget control]
  P --> Q[Bounded work queue]
  Q --> W[Isolated task workspaces]
  W --> A[Coding runtime and approved models/tools]
  A --> C[Candidate commits and evidence]
  C --> T[Independent tests and human review]
  T --> M[Final integrated-tree validation]
  M --> R[Existing release authority]
  O[Runtime state and external effects] -.-> P
```

```mermaid
sequenceDiagram
  participant Owner as Engineering owner
  participant Queue as Task controller
  participant Agent as Coding workspace
  participant Check as Independent checks
  participant Review as Human review
  Owner->>Queue: Scope, baseline and budget
  Queue->>Agent: Approved isolated task
  Agent-->>Check: Candidate revision and test evidence
  Check-->>Review: Current-revision results and uncertainties
  alt Accepted and integration unchanged
    Review-->>Owner: Eligible for existing merge workflow
  else Stale, conflicting or incomplete
    Review-->>Queue: Hold, rebase or redesign task
  end
```

![1jehuang/jcode](r15-jcode.architecture.svg)

## 04 · 横向选型决策矩阵

| 方案 / 定位 | 适用场景 | 集成成本 | 运维复杂度 | 协议许可 | TCO |

|---|---|---|---|---|---|

| Jcode: 共享后台、多会话与协作编码工具 | 有平台能力的自管研发团队 | 仓库、模型、工作区、身份和验证；中高 | 运行、升级、协调和外部资源隔离自管 | MIT | 模型、人工审查、冲突返工和执行运维 |

| OpenCode: 开源编码 Agent 与可配置工作流 | 需要自有工具链与模型集成的团队 | 实际模式、权限、源版本与CI；中高 | 应用、依赖、模型接入与策略仍自管 | MIT | 环境、模型与独立验收，不只比较启动速度 |

| GitHub Copilot cloud / coding agent: 托管代码任务执行与仓库协作 | 优先既有GitHub协作和托管执行 | 任务入口、执行环境、策略与审核；依组织 | 部分环境托管；代码与业务风险仍需企业验收 | GitHub、模型及实际方案条款 | 实际订阅/使用、执行与审查另核，未报价 |

## 05 · 合成定量收益 / TCO 与七卡报告

每单是一个经独立验收的维护变更，不是会话、模型请求或同时运行的Agent。所有工时和费用是假设，真实接受率、模型费用与资源使用未测。

假设: 40 units/month × 120 min/unit × $80.00/h. 人工基线: $6,400.00/month. 初建摊销: 12 months.

| 合成路径 | 残留分钟/单 | 运维小时/月 | 初建小时 | 其他月成本假设 | 月 TCO | 相对人工机会差额 |

|---|---:|---:|---:|---:|---:|---:|

| 单任务自管工具链（假设） | 50 | 8 | 24 | $50.00 | $3,516.67 | $2,883.33 |

| 自管多会话平台（假设） | 45 | 16 | 56 | $100.00 | $4,153.33 | $2,246.67 |

| 托管执行与人审（假设） | 45 | 6 | 16 | $800.00 | $3,786.67 | $2,613.33 |

```text
TCO = volume * residual_minutes / 60 * labor_rate
    + operations_hours * labor_rate
    + setup_hours * labor_rate / amortization_months
    + other_assumed_monthly_costs
```

这些是敏感性分析输入，不是测量得出的供应商对比。成功率、延迟、置信度、实际报价与真实节省：null。

## 06 · 企业引入与架构评审 Checklist

- [ ] 先确认任务可分离，并记录共同依赖、基线与最终验收人。

- [ ] 分别隔离目录、端口、临时数据、凭据与外部系统。

- [ ] 按任务与整批工作设总预算，不只设单次模型限制。

- [ ] 模型/工具出站与许可独立核查，不从OAuth登录推断无限使用权。

- [ ] 候选提交、测试和审查证据绑定当前源版本。

- [ ] 最终集成树重跑必要检查，不能拼接各分支绿色状态。

- [ ] 取消、工具自修改和升级保留运行状态、外部效果与回滚证据。

- [ ] 以被接受变更、返工、质量与总成本评估收益，不拿会话数当产能。

## 来源与口径

- [Pinned Jcode README; scripted and older live-model tests have different scope; not reproduced](https://github.com/1jehuang/jcode/blob/33dc317008a4d949f2e16c9c92a155de6173532e/README.md)

- [Pinned OpenCode README / MIT code; permissions depend on configured behavior](https://github.com/anomalyco/opencode/blob/7253f77349ce4856e691183e5d7253862a426407/README.md)

- [GitHub official Copilot execution/repository-workflow documentation; reviewed 2026-12-23](https://docs.github.com/copilot/concepts/about-copilot-coding-agent)

[封存报告](r15-jcode.report.json) · 2026-12-23T04:18:58.432+08:00

原创分析，不重新分发上游代码、截图或 benchmark 数据集。

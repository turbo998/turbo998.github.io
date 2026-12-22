# Harness² 企业应用：把执行配置改进放在离线实验，不让模型自己批准上线

> 语言：中文 | [English](r6-harness2.faq.en.md) | [H5](r6-harness2.html) | [7-Card](r6-harness2.cards.html)

> anonymized_reported / synthetic · product_independently_reproduced=false · source_head: `6868817518876de8fd170c6a8354daca273b6191`

## 01 · 核心结论速览

它是什么：在模型权重不变时，尝试调整提示、工具指导、记忆和执行组织的研究框架。适合平台团队离线探索复杂任务为什么失败，不是可以直接替换生产工作流的托管编排服务。

一句话选型：已知问题先修明确的流程或接口；需要系统比较执行配置时，先建独立业务验收集和预算，再评估 Harness²；主要需要统一评测、追踪与运维时，比较开源回归工具或 Foundry 评估/可观测能力。

本次不转录上游 benchmark 分数，不运行模型，不把研究数据外推成企业业务成功率。对配置的自我反思只是改进建议，不是独立验收。

## 02 · 客户与架构师 Q&A

### Q1：什么企业问题值得尝试，什么问题不值得？

例如同一客服知识工作流时而漏检资料、时而调用错误工具，可以离线比较不同工具指导和上下文组织是否改善结果。先排除权限缺失、数据源错误、接口不稳定与明确程序缺陷；这些问题通常应直接修复，而不是花多轮模型调用搜索提示配置。一次演示成功也不能证明优化适用于新客户或新任务。

### Q2：如何讲清上游机制，而不陷入底层研发？

可以理解为“提出几种执行配置，在隔离任务上试一试，结合观察保留候选，并把经验用于下一次改进”。上游区分当前任务内的改进与跨任务积累的改进方法，同时保持模型权重不变。企业真正关心的是多做了多少次调用、哪些内容被修改、如何避免记住评估答案，以及失败时如何回到已知版本；不需要逐行研究框架源码或把专业术语当业务价值。

### Q3：端到端集成怎样阻止实验修改真实权限？

从脱敏任务库与固定业务验收标准建立离线流水线；实验 runner 使用模拟工具或低风险隔离系统。把身份、租户权限、真实审批、网络策略和总预算放在实验可修改范围之外。候选配置带源版本、实验参数、调用费用和结果证据，经过独立保留集、确定性业务规则与人工评审后才进入灰度发布。生产端仍按现有审批与状态管理运行，优化器不能自行签发上线许可。

### Q4：为什么同一个模型自评“更好”还不够？

优化器可能偏爱更长、更像评审标准的回答，或把开发样例记进经验库。开发集与保留集分开，保留集不能进入可修改记忆；用业务系统事实、引用正确性、禁止动作与人工复核等独立证据验收。同步比较预算与端到端耗时，不能只看一个质量总分。若同等质量和覆盖范围没有证据，下面的合成 TCO 也不能用来宣布某路径胜出。

### Q5：何时用开源回归工具或 Foundry 更合适？

主要需求是运行固定测试矩阵、回归和 CI 门禁时，先用较简单的评测工具；主要需求是把数据集评估、生产追踪和监控统一到 Azure 平台时，评估 Foundry。官方文档区分确定性评估器与 AI 辅助评估器，并描述 OpenTelemetry / Application Insights 集成；这些能力不自动证明评估结论正确，也不授予生产权限。本次于2026-12-23核验公开官方文档，Azure证据把握度为中等：未核查具体租户、区域、可用配额或实际报价。功能和定价会变化，承诺前须以官方文档与定价计算器确认。

## 03 · 直观可视化图解

```mermaid
flowchart TD
  A[Agent workflow failure] --> B{Known API, data or program defect?}
  B -->|Yes| F[Fix the actual defect]
  B -->|No| C{Need configuration exploration?}
  C -->|Yes| H[Bounded offline Harness2 trial]
  C -->|No| E[Fixed regression and evaluation tooling]
  H --> I[Independent holdout, budget and policy checks]
  E --> I
  I --> R[Human approval and controlled release]
```

```mermaid
flowchart TB
  D[Sanitized development tasks] --> O[Offline experiment controller]
  O --> R[Isolated candidate runners]
  R --> M[Approved model route and mock tools]
  R --> C[Versioned candidate configurations]
  C --> E[Independent holdout and deterministic verifier]
  E --> H[Authorized release review]
  H --> P[Canary and existing production workflow]
  B[External identity, network, approval and budget policy] -.-> O
  B -.-> P
  P --> A[Observability and rollback]
```

```mermaid
sequenceDiagram
  participant Team as Platform team
  participant Opt as Offline optimizer
  participant Run as Isolated runner
  participant Verify as Independent verifier
  participant Review as Release authority
  Team->>Opt: Sanitized tasks and bounded editable scope
  Opt->>Run: Candidate configuration
  Run-->>Opt: Development observations and actual cost
  Opt->>Verify: Versioned candidate without holdout answers
  Verify-->>Review: Business evidence, failures and budget
  alt Gates pass
    Review-->>Team: Authorized canary revision
  else Gates fail or unknown
    Review-->>Team: Hold; retain known production version
  end
```

![google-research/harness2](r6-harness2.architecture.svg)

## 04 · 横向选型决策矩阵

| 方案 / 定位 | 适用场景 | 集成成本 | 运维复杂度 | 协议许可 | TCO |

|---|---|---|---|---|---|

| Harness²: 研究型执行配置优化 | 平台团队离线探索复杂任务失败 | 任务集、执行器、隔离与独立评估；高 | 候选、记忆、预算、评估泄漏与回滚自管 | Apache-2.0 | 多候选/多轮调用与人工验收，不默认更省钱 |

| Fixed regression / versioned configuration: 显式配置与测试基线 | 已知业务流程与可定位问题 | 复用现有 CI 和测试；低至中等 | 较少动态配置，仍需维护任务集 | 按测试工具和自有内容核验 | 工程修复与维护；避免无必要搜索预算 |

| Open evaluation tooling: 测试矩阵与回归工具；不是同等优化器 | 跨模型/提示的固定验收和 CI | 数据集、评估器和日志；中等 | 评估器有效性、数据隐私与运行环境自管 | 按选定发行版与评估组件核验 | 调用与评估成本，不能只看开源许可费 |

| Microsoft Foundry evaluation / observability: 受管评估、追踪与监控能力 | Azure 平台上的应用生命周期治理 | 数据集、评估器、身份与遥测；依环境 | 部分平台托管，业务验收与数据治理仍由企业负责 | Azure、模型与评估服务条款 | 实际评估调用、模型、追踪和存储另核；无本次报价 |

## 05 · 合成定量收益 / TCO 与七卡报告

一单是一次离线改进评审批次；所有时间与费用是假设，尚未证明各路径有相同质量/覆盖范围，因此不能按此选赢家。额外模型尝试费用在其他成本假设中列入。

假设: 40 units/month × 240 min/unit × $70.00/h. 人工基线: $11,200.00/month. 初建摊销: 12 months.

| 合成路径 | 残留分钟/单 | 运维小时/月 | 初建小时 | 其他月成本假设 | 月 TCO | 相对人工机会差额 |

|---|---:|---:|---:|---:|---:|---:|

| 固定回归基线（假设） | 80 | 16 | 40 | $100.00 | $5,186.67 | $6,013.33 |

| 离线多候选探索（假设） | 45 | 24 | 80 | $2,500.00 | $6,746.67 | $4,453.33 |

| 受管评估（假设，非报价） | 60 | 10 | 50 | $1,800.00 | $5,591.67 | $5,608.33 |

```text
TCO = volume * residual_minutes / 60 * labor_rate
    + operations_hours * labor_rate
    + setup_hours * labor_rate / amortization_months
    + other_assumed_monthly_costs
```

这些是敏感性分析输入，不是测量得出的供应商对比。成功率、延迟、置信度、实际报价与真实节省：null。

## 06 · 企业引入与架构评审 Checklist

- [ ] 先排查明确的数据、接口、权限与程序问题，不把一切归因于提示。

- [ ] 定义脱敏开发集与独立保留集，禁止答案进入可改记忆。

- [ ] 权限、网络、真实审批和总预算位于实验可改范围之外。

- [ ] 实验使用隔离 runner 与模拟工具，不携带生产凭据。

- [ ] 记录候选源版本、配置、调用次数、费用、失败与重试。

- [ ] 用独立业务证据、确定性规则与人工复核共同验收。

- [ ] 灰度、回滚与生产状态管理保留在现有发布平台。

- [ ] 云能力、模型与评估器条款按最新官方资料核验；未知质量/价格不填零。

## 来源与口径

- [[1] Pinned Harness² README](https://github.com/google-research/harness2/blob/6868817518876de8fd170c6a8354daca273b6191/README.md)

- [[2] Microsoft Foundry observability; verified 2026-12-23](https://learn.microsoft.com/en-us/azure/foundry/concepts/observability)

- [[3] Copilot Studio lifecycle capabilities; verified 2026-12-23](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)

- [[4] Azure Pricing Calculator; confirm current figures before commitments](https://azure.microsoft.com/pricing/calculator/)

[封存报告](r6-harness2.report.json) · 2026-12-23T01:14:31.182+08:00

原创分析，不重新分发上游代码、截图或 benchmark 数据集。

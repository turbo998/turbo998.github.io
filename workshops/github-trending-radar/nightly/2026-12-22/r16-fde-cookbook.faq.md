# FDE Cookbook 企业应用：把教学配方变成可验收方案，而不是直接上线演示

> 语言：中文 | [English](r16-fde-cookbook.faq.en.md) | [H5](r16-fde-cookbook.html) | [7-Card](r16-fde-cookbook.cards.html)

> anonymized_reported / synthetic · product_independently_reproduced=false · source_head: `e3d6dac20b33c6038b8daf22eb6f50b0f0029e00`

## 01 · 核心结论速览

它是什么：面向客户场景的系统设计学习材料与演示应用集合，覆盖知识问答、业务Agent、成本、评估及交付。固定源README显示22份已发布、30份计划；不能把计划数量当成已完成的生产服务。

最适合的业务用途：用于客户发现、架构工作坊和PoC验收设计。将示例中的人数、文档量、成本与时延换成客户自己的业务证据，并明确哪些环节只由离线替身演示。

选型按目的分层：学习方法用cookbook；需要可部署的RAG起点可审查官方Azure样例；希望低代码搭建与连接业务系统可评估Copilot Studio。学习材料、参考代码和托管平台不是同一种交付承诺。

## 02 · 客户与架构师 Q&A

### Q1：解决方案架构师怎样把它用于真实客户，而不是做一次漂亮演示？

先确认业务痛点、现在的人工流程、出错代价、使用人群、数据权属和不能自动化的动作。例如知识助手要回答哪类员工问题、哪些文档不能跨部门、何时需要转人工。把这些问题写成可验收任务，再决定检索、Agent还是确定性工作流；不是看见某个配方就强行匹配客户。客户原始数据、真实账户与生产接口在批准前不进入教学演示。

### Q2：无需API Key运行能证明什么？

它可以演示数据如何流动、预设分支怎样处理、预算公式如何计算，以及验收集的结构。已核第一应用README明确使用离线替身、数据虚构且不是生产代码；连接真实模型是另一条路径。不能把离线回答当作模型质量，把示例时间当作P95，把预设权限分支当作真实企业授权。本文没有运行该应用或调用任何模型。

### Q3：从工作坊到生产，参考架构该怎样补齐？

将用户入口、应用API/网关、编排、检索与工具、企业身份/数据政策、观测与人审分层。教学工作区只接合成数据和模拟动作；获准PoC再连接固定范围的真实身份、数据、模型和只读/可恢复接口。上线前补齐负向权限、文档更新/撤销、部分结果、预算、故障恢复、审计和运营责任；将真实发布决定交给已有业务与变更管理流程。

### Q4：为什么官方样例和托管平台也不能跳过生产验收？

Azure RAG样例展示Azure OpenAI与AI Search的文档问答，并明确警告未补齐安全配置不要直接用于生产；可选登录/ACL不是默认已完成客户权限治理。Copilot Studio官方说明支持Agent、工作流、连接器与多个运行harness，但某些自然语言/应用创建体验标为preview。实际租户、功能状态、权限、渠道与计费需按项目核验；平台托管不证明客户业务结果已经正确。微软资料核验于2026-12-23，证据把握度中等，未做租户或报价验证。

### Q5：许可、ROI和项目交付边界怎样讲清？

当前cookbook元数据未检测到许可证，不能把“可在GitHub阅读”当作允许复制、改作和商用分发；本报告只写原创选型分析并链接原文，不归档其代码或全文。Azure样例代码MIT与云服务计费分开。ROI先测真实任务的时间、质量、复核和运营成本，再做阶段投入；教学里示例的巨大规模或节省不是客户成果。真实模型质量、时延、兼容性与采购价格本轮均未测，确认金额请使用官方计算器和实际报价。

## 03 · 直观可视化图解

```mermaid
flowchart TD
  A[Customer pain and acceptance contract] --> B{Current objective?}
  B -->|Learn and scope architecture| C[Use cookbook as reference]
  B -->|Owned RAG application starter| D[Review official Azure sample]
  B -->|Low-code business execution platform| E[Evaluate Copilot Studio]
  C --> F[Approved bounded PoC]
  D --> F
  E --> F
  F --> G[Real identity, data, quality, cost and failure evidence]
  G --> H[Production ownership and business acceptance]
```

```mermaid
flowchart TB
  U[Customer task and user surface] --> G[Application API and gateway]
  G --> A[Agent or deterministic orchestration]
  A --> R[Retrieval and approved tools]
  I[Enterprise identity and data policies] --> R
  R --> D[Versioned business data and systems]
  O[Observability, budget and human review] -.-> A
  S[Synthetic teaching environment] --> P[Approved bounded PoC]
  P --> V[Independent end-to-end acceptance]
  V --> B[Existing production ownership and release]
```

```mermaid
sequenceDiagram
  participant Customer as Business owner
  participant SA as Solution architect
  participant Demo as Synthetic demo
  participant PoC as Approved PoC
  participant Review as Acceptance owners
  Customer->>SA: Pain, baseline, data and constraints
  SA->>Demo: Illustrate proposed task and failure paths
  Demo-->>SA: Teaching behavior, not production evidence
  SA->>PoC: Approved real-scope acceptance plan
  PoC-->>Review: Quality, access, cost and recovery evidence
  alt Required evidence complete
    Review-->>Customer: Staged production decision
  else Missing or failed evidence
    Review-->>SA: Revise scope or hold
  end
```

![priyankavergadia/fde-cookbook](r16-fde-cookbook.architecture.svg)

## 04 · 横向选型决策矩阵

| 方案 / 定位 | 适用场景 | 集成成本 | 运维复杂度 | 协议许可 | TCO |

|---|---|---|---|---|---|

| FDE Cookbook: 客户场景学习材料与教学演示 | 架构学习、发现与工作坊准备 | 改写为客户任务/验收计划；低起步 | 不提供托管生产或企业SLA | 当前未检测；复制/改作/分发需确认 | 学习、适配、人审与后续PoC；不是免费生产 |

| Azure RAG chat sample: Azure服务上的RAG参考应用 | 需要自有代码和部署的企业问答起点 | 云账户、数据、模型、身份/ACL与安全配置；中高 | 应用与生产化自负；服务部分托管 | 样例MIT；云/模型/数据另有条款 | 计算、检索、模型、存储、观测与运维；未报价 |

| Copilot Studio: 低代码Agent与工作流构建管理 | 希望复用托管平台、渠道和业务连接 | 实际harness/功能状态、身份、数据和工具；依场景 | 部分平台托管；业务验收、内容与治理仍自负 | 实际平台、连接器和模型条款 | 按实际方案和使用范围评估完整费用 |

## 05 · 合成定量收益 / TCO 与七卡报告

每单是一个经过评审的场景发现/架构方案包，不是模型请求、生产项目或客户收益。工时与资源费全部是假设；不同交付范围不可用此表比较报价。

假设: 3 units/month × 960 min/unit × $100.00/h. 人工基线: $4,800.00/month. 初建摊销: 12 months.

| 合成路径 | 残留分钟/单 | 运维小时/月 | 初建小时 | 其他月成本假设 | 月 TCO | 相对人工机会差额 |

|---|---:|---:|---:|---:|---:|---:|

| 学习材料辅助工作坊（假设） | 480 | 6 | 16 | $100.00 | $3,233.33 | $1,566.67 |

| 自有参考应用适配（假设） | 540 | 10 | 24 | $600.00 | $4,500.00 | $300.00 |

| 托管平台原型（假设） | 420 | 4 | 16 | $900.00 | $3,533.33 | $1,266.67 |

```text
TCO = volume * residual_minutes / 60 * labor_rate
    + operations_hours * labor_rate
    + setup_hours * labor_rate / amortization_months
    + other_assumed_monthly_costs
```

这些是敏感性分析输入，不是测量得出的供应商对比。成功率、延迟、置信度、实际报价与真实节省：null。

## 06 · 企业引入与架构评审 Checklist

- [ ] 用客户痛点、原流程、用户与数据限制开场，不从框架倒推需求。

- [ ] 标注每一步是真实系统、模拟工具还是离线模型替身。

- [ ] 把教学参数替换为获准客户证据，不复制示例规模当承诺。

- [ ] 选择确定性流程、检索或Agent时说明责任与不自动化的动作。

- [ ] PoC核查身份、权限、更新/撤销、质量、部分结果与故障。

- [ ] 分别确认学习材料、样例代码、素材、模型与平台许可。

- [ ] 按实际地区/方案/使用量核算完整成本，未知不填零。

- [ ] 由业务、数据和运营负责人批准阶段准入、回滚与退出计划。

## 来源与口径

- [Pinned cookbook README: released versus planned materials; no license detected in metadata](https://github.com/priyankavergadia/fde-cookbook/blob/e3d6dac20b33c6038b8daf22eb6f50b0f0029e00/README.md)

- [Pinned first-app README explicitly describes fictional data/offline stand-in/non-production code](https://github.com/priyankavergadia/fde-cookbook/blob/e3d6dac20b33c6038b8daf22eb6f50b0f0029e00/apps/01-answer-framework/README.md)

- [Pinned official Azure RAG sample and production security notice](https://github.com/Azure-Samples/azure-search-openai-demo/blob/9e8fe4299478c9d9512028e8483581bc79ab577d/README.md)

- [Copilot Studio official overview and preview boundaries; verified 2026-12-23](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)

- [Azure Pricing Calculator: confirm actual figures before commitments](https://azure.microsoft.com/pricing/calculator/)

[封存报告](r16-fde-cookbook.report.json) · 2026-12-23T04:45:37.204+08:00

原创分析，不重新分发上游代码、截图或 benchmark 数据集。

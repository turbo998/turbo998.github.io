# Garak 企业准入评估：模型扫描结果不能替代 Agent 全链验收

> 语言：中文 | [English](r12-garak.faq.en.md) | [H5](r12-garak.html) | [7-Card](r12-garak.cards.html)

> anonymized_reported / synthetic · product_independently_reproduced=false · source_head: `f085fca8194f9b7e237e1888cc68bd1344cf5b5e`

## 01 · 核心结论速览

它是什么：面向 LLM 与其应用的风险检查工具，可连接不同目标并组织检查和判定。本轮只研究授权范围、数据、证据与平台选型，不运行探测、不生成攻击载荷，也不对第三方服务测试。

一句话选型：需要可定制检查与回归时评估 Garak；需要组织风险测试流程时比较 PyRIT；希望复用 Azure 受管评估时核验 Foundry 实际支持的目标；业务授权、沙箱和实际工具效果仍需独立验收。

模型输出、检测器判断、业务系统实际写入与 CI 放行是不同测量单位。少一次告警、拒答或 CI 拒绝，不能直接宣称少一次真实业务影响。

## 02 · 客户与架构师 Q&A

### Q1：客户应该从什么业务问题开始，而不是直接跑工具？

先列出应用承诺和不能发生的后果：谁能读取哪些知识、什么行为要审批、工具能影响哪些系统、失败由谁处理。把模型回答风险、数据权限、运行沙箱、终端动作和业务记录分层，定义授权测试目标与停止条件。初期使用合成内容、模拟工具与隔离环境；没有资产方批准，不把生产服务、第三方账户或客户数据当测试素材。

### Q2：扫描器与检测器各自能证明什么？

检查工具产生样例并调用目标，检测器按指定逻辑判断响应；结果依赖目标版本、样例、配置与判定规则。它能提供发现线索和可复跑的回归材料，但不是完整安全证明。必须人工复核误报、漏报和业务相关性，保留原始输出的受控证据，不能只看一个百分比。工具能接入某类应用，也不意味着已覆盖该应用所有权限和外部效果。

### Q3：企业端到端架构怎样防止“测了模型却漏了工具”？

以测试项目与范围清单控制入口，评估 runner 使用获准身份、预算和隔离目标，模型/应用调用走受管路由。分别采集回答、工具调用、权限决定和业务系统实际结果，再由独立评估与人工分级形成修复/回归项。源版本、模型配置、数据集、检测器和策略版本一起封存。生产门禁验证当前对象和必需证据，不能由测试 Agent 自评或一张扫描截图决定上线。

### Q4：Garak、PyRIT 与 Foundry 的选型差异是什么？

Garak 提供可配置的检查与判定组件；PyRIT 是组织生成式 AI 风险识别工作的开源框架；受管 Foundry 可减少部分执行与评估基础设施自管，但不是任意目标通用代理。当前官方云端文档限定支持 Foundry project deployments、Azure OpenAI model deployments 和项目中的 Foundry Agents；需要匹配项目权限和资源配置。不能把本地工具支持列表照搬为云端支持范围。

### Q5：报告如何避免把控制判定率冒充真实防护效果？

给每个数字写清分母和单位：输入样例、模型输出、违反条件的检测、完整输出契约、CI 决定或实际系统写入。即使 verdict 都是 allow，交付字节也可能错；即使 CI 改为拒绝，已经发生的外部动作也不会自动撤回。将质量/误报、覆盖、成本和实际影响分开报告。微软能力文档已于2026-12-23核验，证据把握度中等，未核真实租户/区域/计价；本次没有扫描结果、ASR、产品防护率或任何模型调用。

## 03 · 直观可视化图解

```mermaid
flowchart TD
  A[Authorized enterprise AI assessment] --> B{Primary need?}
  B -->|Custom checks and regression| G[Evaluate Garak]
  B -->|Risk-testing workflow framework| P[Evaluate PyRIT]
  B -->|Managed supported Azure targets| F[Evaluate Foundry]
  G --> E[Independent business evidence and human triage]
  P --> E
  F --> E
  E --> R[Version-bound remediation and release review]
```

```mermaid
flowchart TB
  S[Authorized scope and synthetic data] --> R[Isolated assessment runner]
  R --> G[Garak, risk framework or managed evaluation]
  G --> T[Approved model or application target]
  T --> O[Separate outputs, tool traces and system effects]
  O --> V[Independent evaluator and human triage]
  V --> C[Versioned remediation and regression]
  C --> A[Existing release authority]
  B[External budget, identity and network policy] -.-> R
```

```mermaid
sequenceDiagram
  participant Owner as Asset owner
  participant Run as Authorized runner
  participant App as Isolated target
  participant Eval as Independent evaluator
  participant Review as Release reviewer
  Owner->>Run: Scope, synthetic data and budget
  Run->>App: Approved assessment cases
  App-->>Eval: Responses, decisions and actual effects separately
  Eval-->>Review: Evidence, uncertainty and remediation
  alt Required evidence current and complete
    Review-->>Owner: Bounded acceptance decision
  else Failed or unknown evidence
    Review-->>Owner: Hold and remediate; no certification claim
  end
```

![NVIDIA/garak](r12-garak.architecture.svg)

## 04 · 横向选型决策矩阵

| 方案 / 定位 | 适用场景 | 集成成本 | 运维复杂度 | 协议许可 | TCO |

|---|---|---|---|---|---|

| Garak: 可配置模型/应用检查与判定 | 授权检查与可重复回归 | 目标、样例、检测器、证据与CI；中高 | 目标接入、判定有效性、数据与运行环境自管 | Apache-2.0 | 执行调用、样例维护、人工分级与修复回归 |

| PyRIT: 生成式AI风险识别框架 | 需要定制风险测试流程的安全/平台团队 | 目标、策略、存储、评估与业务证据；中高 | 运行、测试范围和证据留存自管 | MIT | 框架许可不消除模型、运营和复核费用 |

| Foundry AI Red Teaming / evaluation: 受管目标范围内的评估能力 | Azure项目中的已支持部署和Agents | 项目角色、连接与目标适配；依配置 | 部分平台托管，授权/风险定义/人审仍由企业负责 | Azure、模型与功能条款 | 实际模型/评估/数据费用另核，无本次报价 |

## 05 · 合成定量收益 / TCO 与七卡报告

每单是一次获准发布评审批次，不是一次请求或攻击成功数。所有时间/费用是假设，覆盖与发现能力未测；不得把成本表当风险降低效果排名。

假设: 4 units/month × 960 min/unit × $80.00/h. 人工基线: $5,120.00/month. 初建摊销: 12 months.

| 合成路径 | 残留分钟/单 | 运维小时/月 | 初建小时 | 其他月成本假设 | 月 TCO | 相对人工机会差额 |

|---|---:|---:|---:|---:|---:|---:|

| 固定业务评审（假设） | 300 | 8 | 24 | $200.00 | $2,600.00 | $2,520.00 |

| 自管评估框架（假设） | 200 | 16 | 48 | $600.00 | $3,266.67 | $1,853.33 |

| 受管评估（假设，非报价） | 210 | 6 | 32 | $900.00 | $2,713.33 | $2,406.67 |

```text
TCO = volume * residual_minutes / 60 * labor_rate
    + operations_hours * labor_rate
    + setup_hours * labor_rate / amortization_months
    + other_assumed_monthly_costs
```

这些是敏感性分析输入，不是测量得出的供应商对比。成功率、延迟、置信度、实际报价与真实节省：null。

## 06 · 企业引入与架构评审 Checklist

- [ ] 先有资产方批准、目标清单、数据范围与停止条件。

- [ ] 使用合成内容、模拟工具和隔离环境，保护评估证据访问。

- [ ] 固定模型/应用、数据集、检测器、策略与源版本。

- [ ] 独立复核误报、漏报、覆盖和业务相关性，不只取总分。

- [ ] 分别度量响应、完整输出契约、CI决定与实际系统效果。

- [ ] 按官方支持范围选择云端目标，不由本地支持列表推断。

- [ ] 测试结果只形成有边界的发现/修复/回归，不当作产品认证。

- [ ] 发布门禁绑定当前对象、独立证据与有权限的人，未知不算通过。

## 来源与口径

- [Pinned Garak README; no probes executed](https://github.com/NVIDIA/garak/blob/f085fca8194f9b7e237e1888cc68bd1344cf5b5e/README.md)

- [PyRIT official repository / core MIT license](https://github.com/Azure/PyRIT)

- [Foundry cloud red-teaming supported targets; verified 2026-12-23](https://learn.microsoft.com/en-us/azure/foundry/how-to/develop/run-ai-red-teaming-cloud)

- [Foundry evaluation and observability scope](https://learn.microsoft.com/en-us/azure/foundry/concepts/observability)

- [Azure Pricing Calculator; confirm current figures](https://azure.microsoft.com/pricing/calculator/)

[封存报告](r12-garak.report.json) · 2026-12-23T03:31:47.740+08:00

原创分析，不重新分发上游代码、截图或 benchmark 数据集。

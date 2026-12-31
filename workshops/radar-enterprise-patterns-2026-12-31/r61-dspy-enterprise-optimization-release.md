# DSPy企业选型：业务指标、留出集、优化预算与3.5迁移FAQ

> 中文 | [English](r61-dspy-enterprise-optimization-release.en.md) · stanfordnlp/dspy · 2026-12-31 · Round 61
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

企业有可重复的工单分类、字段提取或RAG流程，且有授权样本、可靠业务指标与迭代预算，可评估DSPy的模块化程序/提示优化。已有稳定提示和回归足够时不必先引入优化环。它不替代生产身份、工具治理、持久执行或独立质量发布门禁；本文只谈应用/选型与运营，不研究优化算法内核，也不执行模型评测。

适合把反复人工调提示的工作转成有版本的试验与发布流程。收益必须由未参与优化的业务任务、保留人工和完整费用验证，不能直接复制官网案例。未运行DSPy、优化器、模型、训练或评测，也未下载示例数据。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: DSPy、普通提示/CI、Agent框架与托管评估怎么选？

当任务可重复、指标能反映业务合格条件，且需多阶段组合/模型迁移时可试DSPy。少量稳定提示先用现有代码和回归；promptfoo等CI/评估工具可继续作为独立门禁，不必与优化器合并。Agno/PydanticAI/Agent Framework主要提供执行/工具/状态能力，DSPy优化不自动补齐这些责任；已有Foundry观测/评估则比较复用流程。固定主仓MIT与学生、反思/评委模型、数据和托管服务条款分开，优化效果未实测不承诺降本或准确率。

### Q2: 怎样把授权样本、指标、反思模型与上线程序接成闭环？

业务负责人定义合格条件与失败类型，标注/去敏样本按训练、选择验证和最终留出用途隔离。官方示例中训练样本与指标反馈会送给反思模型，验证集也参与选择，因此都不是最终独立测试。明确学生、反思、评委、Embedding和元数据获取各条出口与预算。优化产物连同程序、数据版本、模型/Provider、指标和依赖封存，审查是否含原始示例；再经未参与选择的用例和人工评审灰度发布。工具写入批准仍在可信业务服务。

### Q3: 3.5迁移、模型兼容、缓存与预算有哪些要重新验证？

固定迁移文档明确默认提示/Adapter和API集成已变化，即使Signature没改也需重评。OpenAI/Azure的auto可选Responses，Chat-only代理要显式核路由；原生与可选LiteLLM兼容路径分清，Provider失败不会自动换后端。请求参数适配记录、Embedding和旧缓存迁移单独验；旧缓存可能重生成。候选、传输重试与Adapter格式修复是不同调用源，关闭一层重试不等只调用一次。未知费用保持None，完整请求/费用以真实收据核，不由上限相乘推算。官网横幅、API release和固定迁移文档也不能混作一个版本。

## 🧭 直观可视化图解

![编号式企业职责流](r61-dspy-enterprise-optimization-release.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要模块化程序与指标驱动迭代？"}
 B -->|是| C["stanfordnlp/dspy + 受控试点"]
 B -->|否| D["比较Existing prompts + CI / Existing agent runtime / Existing managed evaluation"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["业务合同 / 合格条件、失败与负责人"]
 N1["授权数据 / 训练、选择验证与最终留出"]
 N2["模块程序 / 固定签名、逻辑和模型配置"]
 N3["优化路径 / 学生、反思与评委出口"]
 N4["证据账本 / 真实调用、缺失、缓存与费用"]
 N5["版本产物 / 程序、示例、指标和依赖"]
 N6["独立发布 / 未参与选择用例与人工评审"]
 N7["生产运行 / 身份、工具、漂移与回滚"]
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
| DSPy optimization workflow | 模块化程序与指标驱动迭代 | 数据、指标、模型路径和版本，高 | 试验预算、产物与发布责任 | 固定MIT；模型/数据/服务另核 | 优化目标必须对应真实业务 |
| Existing prompts + CI | 少量稳定提示与明确回归 | 复用现有用例、判定和发布门禁 | 原有应用和质量流程 | 工具、模型与API条款 | 没有持续调优需求先不加环 |
| Existing agent runtime | 工具、状态和业务执行 | 按需要组合而非替换全部 | 执行、审批、恢复与观测 | 框架、托管与模型条款 | 程序优化不自动解决生产治理 |
| Existing managed evaluation | 托管数据集、评估与观测流程 | 复用既有项目身份和质量门禁 | 服务与业务判定分工 | 平台、模型和数据条款 | 保留独立验收，不只看优化分数 |

把人工试提示变成可管理优化环，有助于重复迭代，但也增加数据、模型调用、指标设计和发布责任。指标被优化并不保证所有未测业务目标改善。

## 🧪 应用落地收益/TCO 与 7-Card

合成规划：每月3000项同验收业务任务；人工0.18h，完整应用辅助保留0.07h。模型与反思/评委、优化维护等为预算，不由官网案例或未跑优化推导。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 3000 任务/月; $100/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工业务处理基线 | 0.18 | 0 | 0 | 0 | 0 | 0 | 54000.00 |
| 自有优化/应用情景 | 0.07 | 26 | 240 | 450 | 1500 | 0 | 27550.00 |
| 托管模型/评估组合情景 | 0.07 | 14 | 168 | 750 | 1500 | 650 | 26700.00 |
| 既有提示/CI复用情景 | 0.1 | 10 | 96 | 250 | 1000 | 250 | 33300.00 |

数据标注、反思/评委、候选、重试、格式修复、缓存失效与人工发布影响成本；未测质量、准确率、Token、降本或时延。

[7-Card 证据卡片](r61-dspy-enterprise-optimization-release.cards.html) · [交互学习页面](r61-dspy-enterprise-optimization-release.html) · [封存专题数据](r61-dspy-enterprise-optimization-release.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 先证明业务需要持续优化而非少量提示维护。
- [ ] 指标、错误类型和业务责任人明确。
- [ ] 训练、选择验证、最终留出用途隔离。
- [ ] 学生、反思、评委与Embedding数据出口经批准。
- [ ] 3.5默认、API路径与兼容模式逐项重验。
- [ ] 候选、格式修复、重试与缓存费用分开记录。
- [ ] 优化产物审原始示例与依赖，独立验收后发布。
- [ ] 生产身份、工具批准、漂移和回滚不交给分数。

**公开来源**:
- [Pinned DSPy · 5ba8e0d0872d00ed72242fee035034392b69fbeb](https://github.com/stanfordnlp/dspy/blob/5ba8e0d0872d00ed72242fee035034392b69fbeb/README.md)
- [Fixed 3.5 prompt/default/integration migration requirements](https://github.com/stanfordnlp/dspy/blob/5ba8e0d0872d00ed72242fee035034392b69fbeb/docs/docs/community/upgrading-to-3-5.md)
- [Fixed route, adaptation, cache, retry and unknown-cost contract](https://github.com/stanfordnlp/dspy/blob/5ba8e0d0872d00ed72242fee035034392b69fbeb/docs/docs/community/normalized-lm-api-migration.md)
- [Metric definition and input/label separation; no example scores adopted](https://dspy.ai/current/getting-started/metrics/)
- [Reflection egress and train/selection/held-out distinctions; no example scores adopted](https://dspy.ai/current/getting-started/gepa-optimization/)
- [Microsoft official managed observation/evaluation comparison](https://learn.microsoft.com/en-us/azure/foundry/concepts/observability)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

> 核查日期 2027-01-01 · 来源核查把握：中（当前官方文档，不是运行效果或模型置信度）。全部成本输入为合成情景；承诺前复核当前价格与功能。 [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)

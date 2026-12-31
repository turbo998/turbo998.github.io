# promptfoo功能回归选型：绿色CI、断言覆盖、缓存与数据出站FAQ

> 中文 | [English](r48-promptfoo-functional-ci-regression-selection.en.md) · promptfoo/promptfoo · 2026-12-31 · Round 48
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

企业要将提示词、RAG回答合同与模型/API适配变更放进可重复CI回归，可评估promptfoo；已有测试只需少量格式/字段检查时先复用。它是测试工具，不是生产Agent编排、鉴权或自动发布批准。本文只做功能质量回归架构选型，不运行模型、攻击测试、自动分享或CI工作流，也不提供模型评测成绩。

支持助手升级、知识问答提示调整和结构化业务输出是典型场景。业务负责人先定义同一批经授权输入的合格条件，平台团队固定配置与版本，再比较真实失败与缺失。能降低人工逐条核验的组织成本，但通过率只证明选定用例/断言，不是通用准确率、真实用户收益或生产可用性。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: 什么时候选promptfoo、既有单元测试或完整LLMOps平台？

多提示/多Provider、数据驱动用例与模型辅助判定适合评估promptfoo的声明式配置、CLI/库与CI接入。仅检查业务JSON字段可先用原测试框架；需要线上Trace、长期数据集协作与组织治理再比较Opik/Langfuse/LangWatch或既有Foundry能力。固定主仓MIT不等所有Provider、模型、托管协作与数据权利免费。主项目、Action和npm版本分别固定，不能把Action示例旧包号当本班最新发布。

### Q2: 如何设计不把配置、数据与密钥混在一起的CI集成？

先审查配置、可执行Provider/断言与测试文件，再由受信工作流读取受保护环境中的Provider凭据。用去敏数据，分别标出目标模型、Judge/Embedding、报告、缓存和日志的数据接收方。Action不自动跑独立基线；要比较前后需自己安排相同输入/判定/版本和独立结果。明确禁用分享与评论，不能把no-share/no-cache解释成不调用Provider或不写本地结果/日志。本文未部署工作流、发评论、分享报告或调用Provider。

### Q3: 哪些“通过”“重复”“便宜/快速”最容易误读？

断言要放在实际测试或defaultTest.assert，当前官方说明suite根级assert不会自动应用；阈值通过不能证明计划检查均执行。错误、未评分和跳过单列，核计划/实际非零覆盖。缓存会保留完整响应；repeat每个索引有独立命名空间，但再次执行仍可能回用缓存，不能拿重放当新模型重复试验。成本/时延断言在响应后检查，不限制事前总预算，也不取消慢请求；并发、重试、Judge和失败调用另计。模型辅助评分不是业务真实回执。

## 🧭 直观可视化图解

![编号式企业职责流](r48-promptfoo-functional-ci-regression-selection.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要多提示/Provider的数据驱动回归？"}
 B -->|是| C["promptfoo/promptfoo + 受控试点"]
 B -->|否| D["比较Existing unit tests / CI / Existing LLMOps platform / Existing Foundry evaluation"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["业务合同 / 经授权样本与合格条件"]
 N1["版本基线 / 提示、配置、Provider和判定"]
 N2["可信CI / 受保护凭据与最小权限"]
 N3["执行路径 / 目标模型与独立Judge出站"]
 N4["结果状态 / 通过、失败、错误与未评分"]
 N5["覆盖核对 / 计划、实际与缓存来源"]
 N6["报告留存 / 缓存、日志、分享受众"]
 N7["发布评审 / 前后可比、费用与人工批准"]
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
| promptfoo CLI / library + CI | 多提示/Provider的数据驱动回归 | 可信配置、数据、凭据和判定 | CI、版本、缓存和模型调用 | 固定主仓MIT；Provider/数据另核 | 轻量测试不等线上治理平台 |
| Existing unit tests / CI | 字段、格式与明确业务合同 | 复用夹具和已有门禁 | 已有测试与CI运维 | 已有工具/依赖条款 | 少量确定规则不必新增平台 |
| Existing LLMOps platform | 长期Trace、数据集与人审协作 | 采集、身份、数据模型与评估 | 观测存储与组织运营 | 核心、商业与模型条款 | 与轻量CI按职责组合，避免复制 |
| Existing Foundry evaluation | 既有云项目评估与观测流程 | 项目身份、数据出站和服务范围 | 云平台与应用团队 | 所选云功能/地区/模型条款 | 先验既有能力缺口再新增 |

测试工具降低组织回归成本，但不能替代样本代表性、断言正确性、可信CI、费用硬限制与业务批准。缓存与模型辅助判定都必须进入实验解释。

## 🧪 应用落地收益/TCO 与 7-Card

合成规划：每月1200项同验收业务回归案例审查；人工0.20h，CI辅助保留0.07h。模型/Judge/CI预算不是真实调用成本或报价。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 1200 任务/月; $100/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工逐案回归基线 | 0.2 | 0 | 0 | 0 | 0 | 0 | 24000.00 |
| 轻量CI回归情景 | 0.07 | 14 | 144 | 180 | 650 | 0 | 11830.00 |
| 平台协作回归情景 | 0.07 | 10 | 120 | 400 | 650 | 600 | 12050.00 |
| 原测试框架复用情景 | 0.1 | 9 | 96 | 120 | 450 | 0 | 14270.00 |

矩阵规模、重复、缓存命中、Judge、重试和人工校准影响真实费用；没运行模型、测试工具或性能比较，不能由合成节省反推质量。

[7-Card 证据卡片](r48-promptfoo-functional-ci-regression-selection.cards.html) · [交互学习页面](r48-promptfoo-functional-ci-regression-selection.html) · [封存专题数据](r48-promptfoo-functional-ci-regression-selection.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 定义同验收样本、判定、基线与业务负责人。
- [ ] 配置和可执行扩展可信后才接入凭据。
- [ ] 主仓、Action与包版本分别固定。
- [ ] 目标、Judge、Embedding与报告受众逐项授权。
- [ ] 计划/实际断言覆盖与错误分母单列。
- [ ] 缓存、重复和新鲜调用策略可复述。
- [ ] 分享、评论、结果、缓存与日志分别控制。
- [ ] 预算/取消前置，不以事后断言替代批准。

**公开来源**:
- [Pinned promptfoo source · bf22ee9a08e8c25be5e89d33b63a2e9792b49918](https://github.com/promptfoo/promptfoo/blob/bf22ee9a08e8c25be5e89d33b63a2e9792b49918/README.md)
- [Scope, local execution and provider calls](https://www.promptfoo.dev/docs/intro/)
- [Functional workflow and post-response cost/latency checks](https://www.promptfoo.dev/docs/getting-started/)
- [Assertions, coverage and pass-rate interpretation](https://www.promptfoo.dev/docs/configuration/expected-outputs/)
- [Trusted CI, separate baseline, no-share and comment controls](https://www.promptfoo.dev/docs/integrations/github-action/)
- [CLI controls and distinct data-retention options](https://www.promptfoo.dev/docs/usage/command-line/)
- [Response caching and repeated-call freshness](https://www.promptfoo.dev/docs/configuration/caching/)
- [Microsoft official Foundry comparison](https://learn.microsoft.com/en-us/azure/foundry/concepts/observability)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

> 核查日期 2027-01-01 · 来源核查把握：中（当前官方文档，不是运行效果或模型置信度）。全部成本输入为合成情景；承诺前复核当前价格与功能。 [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)

# Instructor企业字段提取：Schema、局部预览、重问与业务验收FAQ

> 中文 | [English](r52-instructor-typed-business-extraction.en.md) · 567-labs/instructor · 2026-12-31 · Round 52
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

采购条目、客户工单等需要把授权文本转为Python类型对象，可评估Instructor的Schema、验证与重问封装。只需单一Provider原生结构化输出可先直接用SDK；需要工具编排/状态转Agent框架，需要OCR/版面先比较文档服务。Instructor不验证所有业务事实，也不授予写入ERP/工单系统的权限。

把供应条目描述或工单正文整理为明确字段，可减少手工复制和格式修正，但必须保留来源、缺失状态、单位/版本和人工复核。若原资料错误或缺字段，返回合法对象也不代表应下单、改客户记录或完成审批。本专题只做选型与接口边界研究，未运行Instructor、模型、提取任务或云文档分析。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: Instructor、Provider原生输出、Agent框架与文档云服务怎么组合？

Instructor把Pydantic Schema、解析、验证失败后的重问与多Provider接口放在应用内。若原生JSON Schema已足够且无需统一验证/重问，直接SDK更简单；PydanticAI/Agno等解决更完整的Agent执行，不是同一层。扫描件/表格先看Azure Document Intelligence的OCR、版面、预构建/自定义提取，再决定是否加语义归一，不能把一个Schema库当OCR平台。固定主仓MIT与模型/云/依赖条款分开；canonical是567-labs/instructor，旧owner链接不当新项目。

### Q2: 从资料到最终业务写入，哪些验证必须放在模型之外？

应用先取得有权资料并最小化后送给选定Provider，回包先核结构、范围、必填字段，再核来源支持、单位、日期、主数据ID和业务规则。验证上下文与LLM辅助验证仍要审数据出口，错误信息被重问时也会再次发送；日志不要直接记录全部kwargs/原始响应。模型给出的客户ID、金额或approved字段不构成身份/权限。写入前核真实主体、当前版本、必要人审与幂等业务操作ID，未知数据明确保留，不补0或空串伪装合格。

### Q3: Partial流、重试、超时和Token预算为什么要分别解释？

当前文档说明不完整快照可绕过原模型完整验证，必填字段仍可能None；只作UI预览，不在每个快照触发业务写。SDK传输重试与Instructor解析/验证重问是不同计数，Hook不涵盖每次SDK内部请求；上限乘积不是实际调用数。numeric timeout/停止条件在尝试之间检查，不等整个操作的硬截止；取消也不保证远端停止计费。token_budget限制后续验证重试，不是当前请求硬上限；需要兼容用量且当前不支持所有流式路径。最终对象、每次尝试与完整费用/耗时分别验，缺失保持unknown。

## 🧭 直观可视化图解

![编号式企业职责流](r52-instructor-typed-business-extraction.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要Schema优先字段提取与验证重问？"}
 B -->|是| C["567-labs/instructor + 受控试点"]
 B -->|否| D["比较Native provider structured output / PydanticAI / Agno runtime / Azure Document Intelligence"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["业务资料 / 授权、来源、单位和版本"]
 N1["提取前处理 / OCR或文本与数据最小化"]
 N2["Schema请求 / 选择兼容Provider与模式"]
 N3["局部预览 / 不完整字段不触发业务写"]
 N4["完整验证 / 结构、必填、范围与重问"]
 N5["业务核对 / 来源、主数据与当前规则"]
 N6["批准交付 / 真实身份、复核与幂等写"]
 N7["证据运营 / 总尝试、未知用量与去敏日志"]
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
| Instructor in Python | Schema优先字段提取与验证重问 | Provider模式、验证与源事实核对 | 应用、模型、重试和日志 | 固定主仓MIT；Provider/依赖另核 | 类型边界清晰，不承担完整Agent平台 |
| Native provider structured output | 单Provider的直接Schema请求 | SDK、模式、解析和业务校验 | 原应用与模型生命周期 | Provider/API/模型条款 | 简单需要少一层，仍要事实核对 |
| PydanticAI / Agno runtime | 需要工具、状态和多步Agent | 类型提取加完整执行治理 | 运行、状态、工具与观测 | 框架、托管与模型分别核 | 只需提取时避免过度建设 |
| Azure Document Intelligence | OCR、版面与文档字段模型 | 源文件、API版本、字段和后处理 | 托管分析与应用数据治理 | 所选API/模型/地区服务条款 | 可作前级，不与Schema库完全互斥 |

Schema与重问减少格式工作，不把模型推断变成事实证明。更多重试可能增加费用与等待；流式预览提升交互感知，不应降低最终验证门槛。

## 🧪 应用落地收益/TCO 与 7-Card

合成规划：每月3000项同验收业务记录整理；人工0.12h，辅助保留0.04h。模型、OCR、运行和复核预算不是产品报价或提取成绩。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 3000 任务/月; $100/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工整理基线 | 0.12 | 0 | 0 | 0 | 0 | 0 | 36000.00 |
| 类型提取集成情景 | 0.04 | 14 | 120 | 180 | 800 | 0 | 15380.00 |
| 托管文档/语义组合情景 | 0.04 | 9 | 96 | 650 | 800 | 350 | 15500.00 |
| 既有SDK/规则复用情景 | 0.06 | 8 | 72 | 120 | 600 | 0 | 20120.00 |

真实文档版面、字段缺失、验证重问、SDK重试、OCR和人工复核决定成本；没测准确率、Token、质量或时延。

[7-Card 证据卡片](r52-instructor-typed-business-extraction.cards.html) · [交互学习页面](r52-instructor-typed-business-extraction.html) · [封存专题数据](r52-instructor-typed-business-extraction.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 先确定文本、OCR还是完整Agent问题。
- [ ] 固定Python库、SDK、Provider、模式与模型。
- [ ] 有权资料和错误反馈的数据出口可说明。
- [ ] Partial预览与最终结构验证明确分开。
- [ ] 来源、单位、主数据和业务规则另验。
- [ ] 重问、传输重试、截止与Token预算不混报。
- [ ] 未知字段/用量不填0，原始日志去敏。
- [ ] 最终业务写入仍有身份、复核与回执。

**公开来源**:
- [Pinned canonical Instructor · b01fff4e01ecab2bdcea6ad24e795bc3f549b89d](https://github.com/567-labs/instructor/blob/b01fff4e01ecab2bdcea6ad24e795bc3f549b89d/README.md)
- [Official extraction scope, not executed results](https://python.useinstructor.com/)
- [Validation and reasking responsibilities](https://python.useinstructor.com/concepts/reask_validation/)
- [Partial snapshots and final validation boundary](https://python.useinstructor.com/concepts/partial/)
- [SDK requests, extraction attempts, timeout and token-budget scope](https://python.useinstructor.com/concepts/retrying/)
- [Provider mode/API compatibility](https://python.useinstructor.com/integrations/openai/)
- [Raw response and retained usage inspection](https://python.useinstructor.com/concepts/raw_response/)
- [Microsoft official OCR/layout/document extraction comparison](https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/overview?view=doc-intel-4.0.0)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

> 核查日期 2027-01-01 · 来源核查把握：中（当前官方文档，不是运行效果或模型置信度）。全部成本输入为合成情景；承诺前复核当前价格与功能。 [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)

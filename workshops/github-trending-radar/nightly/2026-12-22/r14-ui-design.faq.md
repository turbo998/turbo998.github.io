# 企业生成式 UI 选型：设计建议、组件代码和业务平台是三层能力

> 语言：中文 | [English](r14-ui-design.faq.en.md) | [H5](r14-ui-design.html) | [7-Card](r14-ui-design.cards.html)

> anonymized_reported / synthetic · product_independently_reproduced=false · source_head: `9e49c6c9fe950f558a5f0806ad02ff81a6f61227`

## 01 · 核心结论速览

它是什么：为编码 Agent 提供设计检索、风格/排版/布局建议与交付检查的技能。它可以辅助需求到界面方案，但不是自动完成研究、组件实现、身份权限和生产运维的业务应用平台。

真实用途：企业自助门户、知识助手、业务表单和分析界面的原型探索。先验证用户能完成什么任务、如何处理空值/错误/权限与人工接管，再讨论颜色和视觉风格。

选型按层组合：设计技能辅助方向，Fluent UI/shadcn/ui 提供可维护组件基础，Power Apps 提供另一条业务应用开发/连接路径。三者不是相同层级的一键替代关系，也没有“用了组件就自动符合无障碍”的保证。

## 02 · 客户与架构师 Q&A

### Q1：客户什么时候值得使用设计技能，而不是再买一个界面工具？

当产品团队有研发能力，却在每个原型反复搜索布局、排版和交互建议时，可评估把经过审阅的设计知识放进开发工作流。先给出真实任务和用户群，例如采购人员查找供应商、解释缺失材料并提交审批；不要只要求“做得高级”。已有成熟企业设计系统时，技能应服从现有组件与内容规范，而不是每个 Agent 重新发明一套风格。

### Q2：它与 Fluent UI、shadcn/ui、Power Apps 怎样组合？

设计技能建议结构和样式，不等于已实现组件；组件库提供代码基础，不等于业务数据与运行平台。Fluent UI 有 React/Web Components 等项目；shadcn/ui 提供可定制、可继续建设自有组件库的代码。Power Apps 则提供业务应用、数据连接和扩展能力，应按数据底座、团队技能、生命周期、连接器及实际许可评估。不要用截图相似度决定企业架构。

### Q3：从原型到生产的端到端架构是什么？

由任务与用户需求形成交互契约，设计技能在企业设计系统约束下提出方案。前端使用已审组件，通过应用 API/身份底座访问获准数据；模型状态、检索引用、错误和人工接管都有可理解的表示。以合成数据完成原型后，再按权限、数据完整性、真实业务任务和适用无障碍要求验收。把前端发布、数据/API变更和模型配置纳入既有回滚与可观测流程，不让生成器成为发布授权者。

### Q4：漂亮截图和自动扫描能否证明无障碍通过？

不能。按组织适用的 WCAG 2.2 范围检查语义、键盘操作与焦点、缩放/重排、对比度、错误说明和动态状态等；复杂组件还要核对行为。自动扫描只覆盖可自动判断的部分，不能代替人工操作、辅助技术与实际用户任务验证。组件默认行为、生成的ARIA或一个无违规报告都不是完整符合性结论。本研究未对这些上游产品做无障碍审计，也没有实际用户测试。

### Q5：如何验证投入产出，避免“生成更快、交付更慢”？

以同一个经用户验收的任务流为单位，同时统计初稿、组件适配、问题修复、业务/无障碍复核和后续维护；记录任务完成率、错误和求助等真实证据，未测就保持未知。原型中模拟的提交成功、权限或模型回答不能作为后台真实结果。技能和两个组件项目代码许可不覆盖第三方字体/图标；Fluent UI 明确另列资产许可。Power Apps 实际许可和集成费用另核，本轮没有报价或生产部署。

## 03 · 直观可视化图解

```mermaid
flowchart TD
  A[Enterprise user task and data contract] --> B{Missing capability?}
  B -->|Design exploration| C[Evaluate reviewed design guidance]
  B -->|Owned frontend components| D[Evaluate Fluent UI or shadcn/ui]
  B -->|Business-app platform and connectors| E[Evaluate Power Apps]
  C --> F[Enterprise design-system constraints]
  D --> F
  E --> G[Data, identity and lifecycle review]
  F --> G
  G --> H[Real-task and accessibility acceptance]
```

```mermaid
flowchart TB
  U[User needs and task contract] --> D[Design guidance under enterprise rules]
  D --> C[Reviewed components and frontend]
  C --> A[Application API and identity]
  A --> B[Authorized business data and AI services]
  B --> C
  C --> V[Task, access and accessibility review]
  V --> P[Existing release and rollback workflow]
  O[Telemetry and human handoff] -.-> C
```

```mermaid
sequenceDiagram
  participant User as Business user
  participant UI as Frontend
  participant API as Authorized application API
  participant Review as Independent reviewers
  User->>UI: Attempt the agreed business task
  UI->>API: Request under current user authority
  alt Data and authority valid
    API-->>UI: Actual result and status
    UI-->>User: Understandable result and next action
  else Missing, denied or partial
    API-->>UI: Explicit bounded status
    UI-->>User: Explain issue and provide recovery or handoff
  end
  Review->>UI: Validate tasks, keyboard, states and applicable requirements
```

![nextlevelbuilder/ui-ux-pro-max-skill](r14-ui-design.architecture.svg)

## 04 · 横向选型决策矩阵

| 方案 / 定位 | 适用场景 | 集成成本 | 运维复杂度 | 协议许可 | TCO |

|---|---|---|---|---|---|

| UI UX Pro Max skill: 设计检索与生成指导 | 研发主导的界面原型与方向探索 | Agent、设计规范与现有栈；依成熟度 | 审阅知识、技能来源、输出与维护 | MIT；引用资产另核 | 设计/模型/适配/人工验证，不只看初稿 |

| Fluent UI: React 与 Web Components 等界面基础 | 维护自有前端与企业一致性 | 框架版本、组件、主题与行为；中 | 应用、依赖升级与实际行为仍自管 | React代码MIT；字体/图标另有资产条款 | 集成、应用和手工验收，不附送后台 |

| shadcn/ui: 可复制、定制并扩展的组件代码 | 研发团队建设自己的组件库 | 组件与工程规范结合；中 | 自有分支改造、更新和验收责任 | MIT | 自有组件维护和应用生命周期 |

| Power Apps: 业务应用开发、连接与扩展平台 | 现有M365/Dataverse/业务数据与流程 | 数据、权限、连接器与环境；依应用 | 部分平台托管；应用质量与治理仍自负 | 实际Power Apps/连接器条款另核 | 用户/应用/连接、维护和验收；未报价 |

## 05 · 合成定量收益 / TCO 与七卡报告

每单是一个经过评审的界面任务流改版，不是一个生成页面或一个用户席位。人工、平台与模型费用均为假设；没有上游工具用时、用户完成率或真实许可价格。

假设: 12 units/month × 120 min/unit × $80.00/h. 人工基线: $1,920.00/month. 初建摊销: 12 months.

| 合成路径 | 残留分钟/单 | 运维小时/月 | 初建小时 | 其他月成本假设 | 月 TCO | 相对人工机会差额 |

|---|---:|---:|---:|---:|---:|---:|

| 技能辅助原型（假设） | 60 | 6 | 20 | $50.00 | $1,623.33 | $296.67 |

| 自有组件体系（假设） | 45 | 8 | 48 | $100.00 | $1,780.00 | $140.00 |

| 业务平台应用（假设） | 55 | 3 | 18 | $300.00 | $1,540.00 | $380.00 |

```text
TCO = volume * residual_minutes / 60 * labor_rate
    + operations_hours * labor_rate
    + setup_hours * labor_rate / amortization_months
    + other_assumed_monthly_costs
```

这些是敏感性分析输入，不是测量得出的供应商对比。成功率、延迟、置信度、实际报价与真实节省：null。

## 06 · 企业引入与架构评审 Checklist

- [ ] 定义目标用户、真实任务、成功条件与需要人工接管的状态。

- [ ] 优先使用企业现有设计系统、内容规范与受审组件。

- [ ] 固定技能、依赖与组件版本，不复制未核来源资源。

- [ ] 分别处理加载、空值、部分结果、权限拒绝、错误与真实成功。

- [ ] 按适用WCAG范围核对键盘、焦点、语义、重排、对比与状态。

- [ ] 自动扫描之外保留人工交互、辅助技术及用户任务证据。

- [ ] 把身份、数据、模型调用与后端授权纳入端到端集成验收。

- [ ] 成本包含适配、修复、验收、维护与实际许可，不只比较生成时间。

## 来源与口径

- [Pinned UI UX Pro Max README; upstream capabilities not independently reproduced](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/9e49c6c9fe950f558a5f0806ad02ff81a6f61227/README.md)

- [Pinned Fluent UI README; code and assets have distinct terms](https://github.com/microsoft/fluentui/blob/5c5f85992e8ceef8187f985a5d7fe58bd1ddc024/README.md)

- [Pinned shadcn/ui README / MIT code](https://github.com/shadcn-ui/ui/blob/b37b8de86abf8da35698ac8a0249118959330ed6/README.md)

- [Power Apps official overview; verified 2026-12-23; actual plan/price not verified](https://learn.microsoft.com/en-us/power-apps/powerapps-overview)

- [W3C WCAG 2.2; criteria reference, not a product conformance claim](https://www.w3.org/TR/WCAG22/)

[封存报告](r14-ui-design.report.json) · 2026-12-23T04:09:34.354+08:00

原创分析，不重新分发上游代码、截图或 benchmark 数据集。

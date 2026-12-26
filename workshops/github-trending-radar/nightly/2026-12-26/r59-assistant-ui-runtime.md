# assistant-ui企业聊天：Runtime、Tool UI与后端选型 FAQ

> 中文 | [English](r59-assistant-ui-runtime.en.md) · assistant-ui/assistant-ui · 2026-12-26 · Round 59
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

企业需要可组合聊天/流式/工具结果与人工交互，可评估assistant-ui；可编程Agent UI比较CopilotKit，动态组件比较OpenUI/json-render，固定关键业务用确定UI/API。组件、聊天Runtime、Agent后端、可选Cloud与真实业务批准不同，按钮/工具结果/线程历史不授资源权限。

场景是企业服务Copilot清楚显示工具进展、错误、来源与候选动作，业务人回答/批准后后端执行。价值是少上下文搬运与误读，不是漂亮聊天就让模型自动写业务系统；资料和附件只按允许范围呈现。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: assistant-ui、CopilotKit、生成式UI与固定页面怎么选？

assistant-ui提供聊天组件与连接现有后端的Runtime，适合团队自有Agent/API；CopilotKit比较应用/工具协议，OpenUI/json-render按受控词汇动态组合展示，固定页面适合关键流程。前端不替代后端模型/权限/状态，Cloud存储可选。按现有后端、工具结果、人工决定、渠道与运维选择，不按聊天功能数或生产UX宣传保证安全。

### Q2: 企业组件、Runtime、工具UI与Agent API怎样集成？

入口认证用户/用途，Runtime管理消息/分支/流式，把请求送明确后端，后端校真实资料/工具权限。Tool UI展示loading/result/error，render不执行工具，前端输入/批准绑定当前调用/资源/版本/人员/有效期，真实API独立验批准/幂等/回执。生成式词汇/附件/Markdown/URL最少允许，部分/取消/合成结果明确。线程/Cloud/日志/模型留存去敏，组件可见不当资料权限。

### Q3: 前端Runtime、可选Cloud、跨端与自动Setup有哪些边界？

官方Architecture说明组件/Runtime不直接调用模型，Backend产结果；可选Cloud存线程/消息/报告，不把MIT库当托管数据许可。不同Adapter/渠道/生成式Pattern能力各验，前端人工输入不自动批准全部工具。README的自动Setup会安装/改项目/接Provider，仍需明确执行权限，不能因仓库指导默认运行。固定源4ed2b9a5…，未安装/调用工具/存Cloud/生成客户应用或测ROI。

## 🧭 直观可视化图解

![编号式企业职责流](r59-assistant-ui-runtime.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要聊天/Runtime/工具UI？"}
 B -->|是| C["assistant-ui/assistant-ui + 受控试点"]
 B -->|否| D["比较CopilotKit / OpenUI / json-render / Deterministic UI / managed app"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["企业入口 / 用户、用途、资料范围"]
 N1["聊天组件 / 输入、消息、工具状态"]
 N2["Runtime / 分支、流式、协议与后端"]
 N3["Agent API / 模型、真实权限与工具"]
 N4["Tool UI / 结果、错误、人工决定与当前调用"]
 N5["业务后端 / 批准、版本、幂等与回执"]
 N6["数据存储 / 线程、附件、Cloud与留存"]
 N7["运营验收 / 渠道、许可、支持与全TCO"]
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
| assistant-ui | 聊天/Runtime/工具UI | 组件、Adapter、后端与身份，中 | 消息、批准、资料与后端接口 | MIT库；Cloud/模型另审 | 少聊天初建，业务责任保留 |
| CopilotKit | 应用Copilot/工具协议与UI | 前后端、工具、模型与身份，中 | 协议/Handler、状态与权限 | 核心/服务/模型条款 | 应用集成便利，验收不可免 |
| OpenUI / json-render | 词汇/Catalog动态组件展示 | 组件、状态、模型与Handler，中 | 部分状态、事实与Action权限 | 各库/Cloud/模型条款 | 展示复用换动态验证 |
| Deterministic UI / managed app | 固定业务页面或托管应用 | 身份、数据、API和组件，中 | 真实权限、状态、事务与交互 | 应用/平台/服务条款 | 初建/消费/支持与人工全算 |

聊天UI减少交互初建，但工具展示/人工决定/线程不是后端权限或事务。保持明确Adapter、独立批准与回执，Cloud和附件数据分路径验收。

## 🧪 应用落地收益/TCO 与 7-Card

合成教学情景：500项同资料/工具/权限/交互/回执验收的服务查询每月，人工基线0.15h/项，人工保留消息、错误、附件与批准。USD是假设，不是库/Cloud/模型报价。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 500 任务/月; $80/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工服务查询基线 | 0.15 | 0 | 0 | 0 | 0 | 0 | 6000.00 |
| 受控聊天UI情景 | 0.07 | 8 | 50 | 200 | 350 | 0 | 4323.33 |
| 定制业务UI情景 | 0.07 | 6 | 80 | 150 | 350 | 0 | 4313.33 |
| 托管聊天/应用情景 | 0.07 | 4 | 40 | 300 | 350 | 250 | 4286.67 |

需补实际错消息、Adapter、Token、Cloud/附件、支持与人工；UI结果不计真实执行，未运行框架或测ROI。

[7-Card 证据卡片](r59-assistant-ui-runtime.cards.html) · [交互学习页面](r59-assistant-ui-runtime.html) · [封存专题数据](r59-assistant-ui-runtime.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 组件/Runtime/Backend/Cloud职责分开。
- [ ] 真实主体/资料/工具权限后端重验。
- [ ] Tool UI只显示，不当执行/事务回执。
- [ ] 批准绑定调用、资源、版本、人员和有效期。
- [ ] 部分/错误/取消/合成状态不当成功。
- [ ] 附件/URL/词汇/Cloud/日志留存分别审查。
- [ ] Adapter/渠道/Setup权限与许可验收。
- [ ] 同质量比较消息错误、Token、人工与全TCO。

**公开来源**:
- [Pinned assistant-ui README · 4ed2b9a5ffad4ac1a3b8b08f80230970620e0213](https://github.com/assistant-ui/assistant-ui/blob/4ed2b9a5ffad4ac1a3b8b08f80230970620e0213/README.md)
- [Current components/runtime/backend/cloud responsibilities](https://www.assistant-ui.com/docs/architecture)
- [Current tool render versus execution](https://www.assistant-ui.com/docs/tools/tool-ui)
- [Current generative vocabularies/patterns](https://www.assistant-ui.com/docs/tools/generative-ui)
- [Pinned MIT library license](https://github.com/assistant-ui/assistant-ui/blob/4ed2b9a5ffad4ac1a3b8b08f80230970620e0213/LICENSE)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

# json-render企业UI：Catalog、State/Action与生产选型 FAQ

> 中文 | [English](r58-json-render-catalog.en.md) · vercel-labs/json-render · 2026-12-26 · Round 58
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

企业需要模型以受控JSON组合数据/组件/动作，可评估json-render；流式语言比较OpenUI，跨端协议比较A2UI，关键业务保持确定UI/API。Catalog/Registry、模型输出、UI状态、Action Handler与真实后端权限不同，类型/可见性/流式Patch不证明字段事实或业务已批准。

场景是企业Copilot把已授权查询结果展示成动态表格/图表/候选操作，减少每种问题定制页面。价值是同事实/可访问性/状态和回执下更快理解与处理，不是让模型生成任意代码或调用任意API；关键提交保持独立批准与后端验证。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: json-render、OpenUI、A2UI与确定UI怎么选？

json-render以Catalog定义组件/Action、Registry提供实现，模型生成受限Spec，适合团队维护明确组件与事件。OpenUI有流式专用语言，A2UI是跨端数据协议，确定UI更适合固定关键动作；格式/Token宣传不能替代业务质量。不同Renderer/React/Native/图像等目标能力不完全相同，当前React需要目标版本/Peer依赖核验。按组件、状态、事件、后端权限和渠道选，不因为通用JSON就省掉验收。

### Q2: 企业资料、Spec、State绑定、Action与业务API如何集成？

企业身份/API先核真实资料/资源范围，模型只拿必要结果；Catalog限定Props/Action/URL，Registry实现可信组件与服务，不接受任意代码。JSON Pointer/两向绑定只改变UI状态，不能让模型构造隐藏管理员/资源版本；流式Patch区分未完成/无效/部分/失败，关键动作直到完整授权才启用。Action Handler服务端重验用户/资源/用途/版本，独立批准、并发/幂等/回执，UI成功文字不当事务证据。数据/Spec/状态/日志/模型留存去敏，渠道/可访问性独立验收。

### Q3: 类型、Visibility、Handler、Peer与模型有哪些边界？

官方文档把AI输出作为组件意图，真实Handler由应用提供；代码不由模型生成不代表Handler安全或数据权限自动正确。Visibility隐藏不删客户端数据，State绑定不做后端授权；组件/Schema通过也不证明图表事实。React/各Renderer/模型生成SDK、实验Jev等应按目标依赖与能力分别验，不能从一个例子外推全平台。Apache库不覆盖模型/组件/服务许可。固定源6907fa99…，未安装/生成Spec/运行组件/调用Action或测ROI。

## 🧭 直观可视化图解

![编号式企业职责流](r58-json-render-catalog.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要Catalog受限JSON/组件/事件？"}
 B -->|是| C["vercel-labs/json-render + 受控试点"]
 B -->|否| D["比较OpenUI / A2UI / Deterministic product UI / API"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["企业用户 / 任务、身份、资料与展示范围"]
 N1["数据API / 真实资源权限与必要结果"]
 N2["Catalog/Registry / Props、Action、URL与可信组件"]
 N3["模型Spec / 类型、版本、流式Patch与失败"]
 N4["UI State / 数据绑定、可见性、完整状态与渠道"]
 N5["Action后端 / 主体、资源、用途与版本重验"]
 N6["独立批准 / 敏感动作、幂等与事务回执"]
 N7["运营验收 / 可访问性、数据留存与全TCO"]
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
| json-render | Catalog受限JSON/组件/事件 | 组件、Schema、状态、Handler与模型，中 | 事实、渠道、权限与Action后端 | Apache库；组件/模型另审 | 少页面重建，状态/验收责任保留 |
| OpenUI | 受控组件/流式语言与可选Gateway | 组件、模型、数据与事件，中 | 部分状态、修复、留存与业务权限 | MIT核心；Cloud/模型另审 | 展示灵活，不计语法修复为事实正确 |
| A2UI | 跨端数据UI与Catalog协议 | 消息、Catalog、Renderer与事件，中 | 协议/版本、状态与能力差异 | Apache项目；组件/服务另审 | 跨端复用换集成/验收成本 |
| Deterministic product UI / API | 固定关键动作与完整业务状态 | 前端、API、身份和组件，中至高 | 权限、事务与交互验收明确 | 应用/组件/业务服务条款 | 多初建，确定风险/责任 |

受限Spec可提高展示复用，但组件/Handler、状态、资料与业务事务仍需独立控制。关键操作保持确定API与批准，按同事实/交互质量选格式，不拿Catalog当安全证书。

## 🧪 应用落地收益/TCO 与 7-Card

合成教学情景：500项同资料/权限/展示/Action回执验收的Copilot查询每月，人工基线0.15h/项；人工保留Spec、状态、字段和关键动作。USD是假设，不是框架/模型/平台报价。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 500 任务/月; $80/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工展示查询基线 | 0.15 | 0 | 0 | 0 | 0 | 0 | 6000.00 |
| 受控JSON UI情景 | 0.07 | 10 | 60 | 200 | 350 | 0 | 4550.00 |
| 确定产品UI情景 | 0.07 | 6 | 80 | 150 | 200 | 0 | 4163.33 |
| 托管应用/展示情景 | 0.07 | 4 | 40 | 300 | 350 | 250 | 4286.67 |

需补实际错组件/绑定、部分Patch、Token、渠道/Handler、许可与支持；JSON合法不计业务合格，未运行Renderer或测ROI。

[7-Card 证据卡片](r58-json-render-catalog.cards.html) · [交互学习页面](r58-json-render-catalog.html) · [封存专题数据](r58-json-render-catalog.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 真实资料/资源权限后端先核，模型最少上下文。
- [ ] Catalog/Registry组件、Props、Action与URL明确。
- [ ] State/Visibility/绑定不当鉴权或删除数据。
- [ ] 未完成/无效/部分Patch失败和关键按钮状态可见。
- [ ] Handler重验主体、资源、版本、用途与幂等。
- [ ] 敏感动作独立批准，真实业务回执保留。
- [ ] 各Renderer/Peer/渠道/可访问性逐项验收。
- [ ] 同质量比较错绑定、Token、人工与完整TCO。

**公开来源**:
- [Pinned json-render README · 6907fa9944d22878bb3b62eb36b4dc1963d45f0b](https://github.com/vercel-labs/json-render/blob/6907fa9944d22878bb3b62eb36b4dc1963d45f0b/README.md)
- [Current catalog/registry/spec/streaming structure](https://json-render.dev/docs)
- [Current state/data/two-way binding semantics](https://json-render.dev/docs/data-binding)
- [Current trusted component/action handlers and registry](https://json-render.dev/docs/registry)
- [Pinned Apache library license](https://github.com/vercel-labs/json-render/blob/6907fa9944d22878bb3b62eb36b4dc1963d45f0b/LICENSE)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

# A2UI企业跨端：Catalog、双向RPC与UI/业务边界 FAQ

> 中文 | [English](r60-a2ui-cross-platform.en.md) · google/A2UI · 2026-12-26 · Round 60
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

企业需要Agent以数据描述跨Web/原生UI，可评估A2UI；JSON组件比较json-render，流式语言比较OpenUI，跨Agent协作用A2A而非A2UI。Catalog/Renderer、UI数据、双向函数与真实业务API不同，Schema/Surface/端口可达不证明事实/身份/批准，版本与各端能力需固定。

场景是企业Copilot把授权数据/候选计划展示为多端一致的组件，并收集用户输入/批准，减少每端重复页面。价值是同事实/可访问性/权限/回执下复用，不是让模型生成代码、共享客户状态或替人调用所有函数。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: A2UI、A2A、OpenUI/json-render与确定UI怎么选？

A2UI定义Agent/Renderer数据消息、Catalog与跨端映射；A2A处理独立Agent任务，不是同协议。OpenUI专用语言和json-render组件Spec可比较前端数据/事件栈，固定UI适合关键业务动作。客户端、Catalog、版本与模型生成能力各核，不按格式精简或项目名称推断安全。先确定展示/状态/函数范围和后端，再选最少协议层。

### Q2: 企业身份、Surface、数据与RPC架构怎样搭？

企业身份/API核主体/用途/资料权限，Agent只拿必要结果，Catalog限定组件、函数、参数/URL和状态路径。Renderer验证消息/版本/能力，区分部分/失败/完成，输入和函数调用仍绑定真实用户、资源、版本与独立批准，后端核权限/幂等/回执。UI数据、附件、日志、模型历史分别留存去敏，deleteSurface只移除界面不能当业务/Cloud删除。跨Web/原生/MCP各入口/焦点/交互独立验收。

### Q3: v1.0、严格/宽松验证、Catalog与许可有哪些边界？

当前规范v1.0新增双向函数与新的消息/绑定格式，旧0.9不能机械混用。theme在strict为无效，relaxed会丢字段，忽略不代表需求满足或授权；数据模型/组件更新不保证业务值正确。原生主题/各语言SDK/Catalog已发布与Roadmap能力分别核验，Apache项目不覆盖业务数据、模型或第三方组件。固定源dcc9f182…，未安装/发消息/执行RPC或测互通/ROI。

## 🧭 直观可视化图解

![编号式企业职责流](r60-a2ui-cross-platform.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要跨端数据UI/Catalog协议？"}
 B -->|是| C["google/A2UI + 受控试点"]
 B -->|否| D["比较json-render / OpenUI / Deterministic UI / A2A"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["企业入口 / 身份、用途、资料范围"]
 N1["Agent / 最少数据与候选UI"]
 N2["Catalog / 组件、函数、参数与允许状态"]
 N3["协议 / v1消息、验证与部分失败"]
 N4["Renderer / 跨端组件、主题与交互"]
 N5["RPC/输入 / 主体、资源、版本与批准"]
 N6["业务后端 / 权限、幂等与实际回执"]
 N7["运营验收 / 数据生命周期、许可与全TCO"]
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
| A2UI | 跨端数据UI/Catalog协议 | 消息、SDK、Renderer、函数与身份，中 | 版本/状态、交互与真实权限 | Apache项目；模型/组件另审 | 跨端复用，验收不免 |
| json-render | 受限JSON/组件/Action | Schema、状态、Handler与模型，中 | 事实、部分状态与业务Action | Apache库；服务另审 | 少页面重建，后端责任保留 |
| OpenUI | 组件/专用流式语言 | 组件、模型、数据与事件，中 | 修复、留存、权限与交互 | MIT核心；Cloud另审 | 展示灵活，不计语法为质量 |
| Deterministic UI / A2A | 固定业务界面或独立Agent任务 | 明确层次、身份、API和状态，中至高 | 按真实业务/协议分别验收 | 应用/协议/服务条款 | 不同层不能按功能总数排名 |

数据UI协议能增加跨端复用，但消息/函数/状态不是业务授权或生命周期。固定版本与最少Catalog，真实后端批准/回执与各端交互验收优先。

## 🧪 应用落地收益/TCO 与 7-Card

合成教学情景：500项同数据/权限/跨端展示/回执验收的查询每月，人工基线0.15h/项，人工保留消息/函数/部分状态。USD是假设，不是协议/平台/模型报价。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 500 任务/月; $80/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工跨端查询基线 | 0.15 | 0 | 0 | 0 | 0 | 0 | 6000.00 |
| 受控A2UI情景 | 0.07 | 10 | 60 | 200 | 350 | 0 | 4550.00 |
| 确定产品UI情景 | 0.07 | 6 | 80 | 150 | 200 | 0 | 4163.33 |
| 托管应用情景 | 0.07 | 4 | 40 | 300 | 350 | 250 | 4286.67 |

需补实际旧消息/客户端缺项、Token、函数、数据/许可和支持；Schema合法不计业务合格，未运行协议或测ROI。

[7-Card 证据卡片](r60-a2ui-cross-platform.cards.html) · [交互学习页面](r60-a2ui-cross-platform.html) · [封存专题数据](r60-a2ui-cross-platform.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] A2UI/A2A/组件格式与业务层分开。
- [ ] 固定v1/SDK/Renderer/Catalog真实能力。
- [ ] 最少资料，真实用户/资源权限后端验证。
- [ ] Catalog组件/函数/状态/URL限制明确。
- [ ] Strict/relaxed、未知字段/部分失败可见。
- [ ] RPC独立批准、版本/幂等与回执。
- [ ] Surface删除不当业务/Cloud擦除。
- [ ] 同质量比较互通、Token、人工与全TCO。

**公开来源**:
- [Pinned A2UI README · dcc9f1820f6daacb2b8cd78ef2aa630c7f517651](https://github.com/google/A2UI/blob/dcc9f1820f6daacb2b8cd78ef2aa630c7f517651/README.md)
- [Current v1.0 messages/RPC/validation semantics](https://a2ui.org/specification/v1.0-a2ui/)
- [Pinned Apache project license](https://github.com/google/A2UI/blob/dcc9f1820f6daacb2b8cd78ef2aa630c7f517651/LICENSE)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

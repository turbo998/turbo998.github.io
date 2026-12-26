# Pydantic AI企业契约：类型、依赖、Deferred工具与选型 FAQ

> 中文 | [English](r37-pydantic-ai-contract.en.md) · pydantic/pydantic-ai · 2026-12-26 · Round 37
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

企业Python服务需要工具/依赖/结构输出的可验证类型契约，可评估Pydantic AI；确定抽取/规则先用函数，复杂状态比较Graph/持久引擎，托管Agent按运行层比较。类型验证、依赖对象、Deferred批准、真实数据权限与事务不同，框架/Harness/Gateway和观测产品分别验收。

场景是企业服务Copilot把授权工单/文档抽取成明确字段、分类与候选处理计划，再由确定代码/业务人验证后执行。价值是少格式错误和交接返工，事实、资料新鲜度与业务批准仍独立负责，不以强类型或模型置信度证明完成。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: Pydantic AI、其他SDK、Pydantic Graph与托管平台怎么选？

Pydantic AI把Python工具、依赖与输出类型组合，适合已有类型/Schema工程习惯的团队。OpenAI Agents SDK/Agent Framework比较工具/运行/HITL，Graph和Durable execution承载更明确控制；简单字段规则不要引入开放Agent。Pydantic Evals、Graph、Harness、Gateway和Logfire是不同组件/产品，不从README功能数量推断每Provider或持久引擎一致。按输出契约、现有语言、实际权限与运维选择，不用格式强制当业务质量保证。

### Q2: 身份、依赖、结构输出、Deferred工具与业务写入架构怎样搭？

入口认证后由服务端生成可信依赖对象，只给工具必要的数据库/API与主体范围，不让客户端构造任意user_id/凭据。模型输出经类型与领域规则核来源、资源、版本、允许动作，推荐只读工具产生typed plan，业务人批准后由确定代码应用。Deferred请求可同进程解析或带历史/结果启动后续运行，关联conversation_id和原调用/动作，不复用旧run_id当新批准。外部结果、缓存、Trace和生成图片/工具各有数据/权限范围，业务API执行并发/幂等与回执，未完成/拒绝/失败明确。

### Q3: 类型、输出模式、依赖、持久批准和模型有哪些边界？

官方依赖页明确deps_type用于静态类型，不在运行时使用，真实授权仍需业务代码。结构输出可选Tool/Native/Prompt模式，若允许str则可返回普通文本，类型正确不证明字段事实或可信概率。Deferred后续run有新run_id，conversation_id关联；同进程等待与持久引擎暂停不同，目标引擎支持逐版本验收。Core/Harness/Graph/模型与Logfire/Gateway许可和出站分别审查，不能自动向外发客户Trace或假定价格数据一直新。固定源4d81a9c2…，未运行框架/模型/持久引擎或测准确率/ROI。

## 🧭 直观可视化图解

![编号式企业职责流](r37-pydantic-ai-contract.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要Python类型化Agent/工具/输出？"}
 B -->|是| C["pydantic/pydantic-ai + 受控试点"]
 B -->|否| D["比较OpenAI Agents SDK / Agent Framework / Pydantic Graph / durable engine / Managed agent platform"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["企业入口 / 真实主体、用途、资料与任务"]
 N1["依赖边界 / 可信服务端对象、API与数据库范围"]
 N2["Agent/工具 / 类型契约与最少允许操作"]
 N3["结构输出 / Schema、事实、来源与领域规则"]
 N4["Deferred/计划 / 原调用、历史、结果与关联"]
 N5["独立批准 / 人员、动作、资源版本与有效期"]
 N6["确定写入 / 真实权限、并发、幂等与回执"]
 N7["运营验收 / 引擎、Trace、消费与全TCO"]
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
| Pydantic AI | Python类型化Agent/工具/输出 | 依赖、模型、Schema与API，中至高 | 事实、领域规则、批准与运行 | MIT框架；模型/配套产品另审 | 少格式返工，业务质量仍负责 |
| OpenAI Agents SDK / Agent Framework | 工具/运行/Handoff与HITL | 工具、状态、语言与API，中至高 | 批准、会话、副作用与部署 | SDK/框架/模型服务条款 | 接线收益与真实运行责任全算 |
| Pydantic Graph / durable engine | 明确控制或跨进程持久执行 | 图、状态、引擎与版本，高 | 恢复、等待、确定性与事务 | 各框架/引擎/Cloud条款 | 可靠控制换工程/运营成本 |
| Managed agent platform | 标准Agent运行与企业集成 | 身份、数据、模型与工具，中 | 少底座维护，事实/批准保留 | 商业服务；功能/数据/地域现查 | 消费、集成、支持和人工全算 |

类型契约能降低格式/接口错误，但业务事实、权限和事务不能由静态类型代替。只读计划与确定批准写入优先，Deferred/引擎/Provider按目标组合验收，不用框架广度替代可核结果。

## 🧪 应用落地收益/TCO 与 7-Card

合成教学情景：500项同字段/事实/权限/计划与事务验收的服务任务每月，人工基线0.2h/项；人工保留Schema、来源、Deferred和批准复核。USD是假设，不是框架/模型/Gateway报价。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 500 任务/月; $80/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工字段/服务任务基线 | 0.2 | 0 | 0 | 0 | 0 | 0 | 8000.00 |
| 类型化Agent情景 | 0.09 | 10 | 60 | 250 | 400 | 0 | 5450.00 |
| 确定规则/抽取情景 | 0.09 | 7 | 50 | 150 | 250 | 0 | 4893.33 |
| 托管服务Agent情景 | 0.09 | 5 | 40 | 350 | 400 | 300 | 5316.67 |

需补实际错事实、模式/Provider差异、Token、引擎/Trace、回执与支持；类型通过不计质量合格，未运行框架或测ROI。

[7-Card 证据卡片](r37-pydantic-ai-contract.cards.html) · [交互学习页面](r37-pydantic-ai-contract.html) · [封存专题数据](r37-pydantic-ai-contract.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 可信依赖由服务端生成，类型不当权限。
- [ ] 工具最少数据/操作与真实资源权限核验。
- [ ] 输出模式/str/Schema与事实来源分别验收。
- [ ] 优先只读typed plan，批准后确定代码写入。
- [ ] Deferred原调用/历史/新run与conversation关联明确。
- [ ] 同进程等待与持久引擎暂停按版本真实核验。
- [ ] 模型/Trace/Gateway/配套产品许可与出站分开。
- [ ] 同质量比较错事实、Token、引擎、人工与全TCO。

**公开来源**:
- [Pinned Pydantic AI README · 4d81a9c27e31ff48037cf78c0077e225a358781b](https://github.com/pydantic/pydantic-ai/blob/4d81a9c27e31ff48037cf78c0077e225a358781b/README.md)
- [Current output types, modes and plain-text acceptance](https://pydantic.dev/docs/ai/core-concepts/output/)
- [Current deferred approval, run correlation and durable waits](https://pydantic.dev/docs/ai/tools-toolsets/deferred-tools/)
- [Current static deps_type versus runtime dependencies](https://pydantic.dev/docs/ai/core-concepts/dependencies/)
- [Pinned MIT source license](https://github.com/pydantic/pydantic-ai/blob/4d81a9c27e31ff48037cf78c0077e225a358781b/LICENSE)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

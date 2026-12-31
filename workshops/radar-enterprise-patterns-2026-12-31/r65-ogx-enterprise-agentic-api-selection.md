# OGX企业选型：Llama Stack更名、兼容API与服务端Agent循环FAQ

> 中文 | [English](r65-ogx-enterprise-agentic-api-selection.en.md) · ogx-ai/ogx · 2026-12-31 · Round 65
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

企业需自有OpenAI兼容API、服务端Responses循环，并组合模型、文件、向量与MCP工具，可评估OGX。本班从旧Llama Stack地址取得canonical ogx-ai/ogx，不能沿用旧名把它理解为只面向Llama或一份API规范。只缺模型路由优先复用现有网关；需要哪些资源/状态由自己持有，再决定是否引入完整服务器。

适合支持助手、文档任务和多应用共享后端，减少不同SDK与服务端循环的重复集成。模型推理和资料治理仍有独立责任。未启动服务器、自动发现环境、下载模型或执行兼容/模型测试。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: OGX、应用内Agent SDK、已有网关与托管平台怎么选？

OGX以HTTP服务器为主，组合Chat/Responses、文件/向量资源和工具执行，应用可用不同语言客户端。它主要连接推理Provider，不是自己替代vLLM/Ollama等模型引擎。若已有应用内Agent SDK就比较是否真需统一API/资源所有权；仅转发/治理模型流量先复用网关，托管业务流程先比较已有Agent服务/Copilot Studio。代理Provider的Responses和在自有服务器运行循环不是同一责任。固定主仓MIT与各Provider、模型、SDK和服务合同另核。

### Q2: 模型、文件、资源ID和企业身份怎样接成可控架构？

企业入口认证主体并约束模型、工具、数据和费用；OGX调用已配置Provider，文件/向量/对话状态由所选后端维护，MCP工具按明确范围接入。remote指外部接口/进程，不必然公网；inline也不代表整条链路无模型下载或外部调用。conversation、previous_response和vector_store等ID是资源关联，不代替租户/用户授权。记录真实提供方、资料出口、资源归属、保留/删除与业务回执。客户端API形状相似不保证工具批准、取消和重复写行为相同。

### Q3: 更名、Provider矩阵、quickstart和“兼容”有哪些必须重验的边界？

更名公告、当前SDK/CLI和Provider配置分别查，旧公告中的迁移状态不等今天包状态。当前兼容矩阵对不同Provider覆盖不同，passing、skipped、not-tested不能混为全支持；较旧限制页的基准也不覆盖当前所有版本，本篇不转写百分比。quickstart流程缺Embedding时可连Responses/向量能力一起关闭，模型列表可用不等业务链ready。README旧fake-key样例与当前go的临时认证配置不混用，生产用受信证书和明确凭据管理，不照搬本地跳过验证示例。状态、持久化、重启/密钥轮换、SSE和回执需目标部署实测。

## 🧭 直观可视化图解

![编号式企业职责流](r65-ogx-enterprise-agentic-api-selection.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要自有兼容API与服务端Agent循环？"}
 B -->|是| C["ogx-ai/ogx + 受控试点"]
 B -->|否| D["比较Application agent SDK / Existing gateway + provider API / Managed agent/business service"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["应用客户端 / 所选SDK与真实业务任务"]
 N1["企业入口 / 身份、允许模型、工具与预算"]
 N2["OGX服务 / API适配与Responses循环"]
 N3["推理Provider / 明确模型与执行位置"]
 N4["资料Provider / 文件、向量与摄取"]
 N5["工具边界 / MCP、参数批准和业务回执"]
 N6["资源状态 / 归属、关联、保留与删除"]
 N7["运营验收 / 兼容、恢复、证书与费用"]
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
| OGX owned API server | 自有兼容API与服务端Agent循环 | Provider、数据、工具、身份和状态，高 | API服务、存储、升级与恢复 | 固定主仓MIT；Provider/模型另核 | 组合完整功能换更大运营边界 |
| Application agent SDK | 现有应用内工具循环与流程 | 按所需API/状态契约适配 | 原应用与执行环境 | SDK、模型与运行服务条款 | 无需共享服务器就不先新增 |
| Existing gateway + provider API | 模型路由治理和已有资源服务 | 明确转发与本地执行责任 | 既有网关与上游提供方 | 网关、Provider与数据合同 | 代理兼容不等自有Agent资源层 |
| Managed agent/business service | 标准业务与托管执行/连接器 | 身份、资料、工具和发布迁移 | 服务与业务治理分工 | 所选平台/模型/功能合同 | 先比较交付、维护和数据责任 |

统一API能减少客户端差异，不消除Provider、模型、状态和工具语义差异。多SDK、多资料后端越灵活，组合验收与持续运营责任越大。

## 🧪 应用落地收益/TCO 与 7-Card

合成规划：每月2400项同验收支持/文档任务；人工0.25h，完整应用辅助保留0.10h。不把全收益归API服务器，模型/存储/托管均预算。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 2400 任务/月; $100/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工业务处理基线 | 0.25 | 0 | 0 | 0 | 0 | 0 | 60000.00 |
| 自有API/Agent应用情景 | 0.1 | 30 | 240 | 700 | 1100 | 0 | 30800.00 |
| 托管业务平台情景 | 0.1 | 14 | 168 | 1000 | 1100 | 750 | 29650.00 |
| 既有网关/应用复用 | 0.13 | 12 | 96 | 450 | 1000 | 300 | 34950.00 |

Provider组合、工具循环、文件摄取、Embedding、状态保留、重试和人工核验影响费用；未测协议覆盖、质量、Token或时延。

[7-Card 证据卡片](r65-ogx-enterprise-agentic-api-selection.cards.html) · [交互学习页面](r65-ogx-enterprise-agentic-api-selection.html) · [封存专题数据](r65-ogx-enterprise-agentic-api-selection.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 确认需要自有API/资源层而非仅转发。
- [ ] canonical项目、SDK、CLI与配置版本固定。
- [ ] 模型推理、API循环与资料后端责任分层。
- [ ] 真实主体、资源归属、工具批准与预算闭合。
- [ ] Embedding、文件、向量与Responses依赖真实验证。
- [ ] passing、skipped、未测与旧限制日期不混同。
- [ ] 生产证书、凭据、重启与清理不照搬开发示例。
- [ ] 同任务、同工具/状态合约与全链路TCO比较。

**公开来源**:
- [Pinned canonical OGX · f8dc881bf5da17e56ca9c3f5356b7c8ac66f5a83](https://github.com/ogx-ai/ogx/blob/f8dc881bf5da17e56ca9c3f5356b7c8ac66f5a83/README.md)
- [Rename announcement and server versus inference distinction](https://ogx-ai.github.io/blog/from-llama-stack-to-ogx)
- [API surfaces and endpoint/provider limitations](https://ogx-ai.github.io/docs/api-openai)
- [Current quickstart prerequisites and temporary development configuration](https://ogx-ai.github.io/docs/getting_started/quickstart)
- [Inline/remote provider categories](https://ogx-ai.github.io/docs/providers)
- [Different tested/skipped/untested coverage; no results adopted](https://ogx-ai.github.io/docs/api-openai/provider_matrix)
- [Older dated limitations, not assumed current for every feature](https://ogx-ai.github.io/docs/providers/openai_responses_limitations)
- [Microsoft official managed low-code comparison](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

# assistant-ui企业界面选型：会话适配、工具状态与可选云存储FAQ

> 中文 | [English](r60-assistant-ui-enterprise-interface-selection.en.md) · assistant-ui/assistant-ui · 2026-12-31 · Round 60
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

企业需把AI助手嵌入自己的React产品并定制消息、工具卡片和交互，可评估assistant-ui；已有聊天门户或AI SDK UI满足需求就先复用。分清组件、前端会话runtime、真实后端与可选Assistant Cloud，避免重复保存消息或把渲染层当授权/耐久执行层。本文聚焦React，其他端能力按各自适配矩阵核。

适合客户门户、研发助手和内部业务工作台中的嵌入式聊天体验。减少流、附件和工具交互的重复前端工程，但答案、权限、状态和数据责任仍在完整应用中。未运行安装器、接云、上传文件或调用模型。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: assistant-ui、AI SDK UI、既有门户与托管低代码怎么选？

已有产品界面且需可编辑组件、工具UI和适配多后端时可比较assistant-ui；AI SDK UI已够用可少一层，现成Open WebUI/LibreChat满足独立门户则不必先重建前端，标准低代码业务比较Copilot Studio。assistant-ui组件复制进应用后由你维护，runtime在这里是会话状态/协议适配器，不是运行Python工具的Agent服务器。固定主仓MIT与可选Assistant Cloud商业合同分开；适配包、Core/UI依赖和后端协议版本须一起固定。

### Q2: 组件、模型后端、工具和Assistant Cloud的数据路径是什么？

组件读会话runtime并发交互，runtime连企业后端或受保护Agent服务，后端才按真实身份/工具范围调用模型或工具。工具render仅展示，不执行；外部执行工具不能在UI适配中再跑一次。可选Cloud不只是皮肤：可保存线程/消息、运行报告、参与事件与服务端Trace，标题/质量功能还可调用配置模型。按runtime核哪些是后端原始记录、哪些是Cloud副本与可关闭采集，明确保留/删除和账号范围；浏览器不能持有模型或Cloud后端管理Key。

### Q3: 附件、工具状态、重新连接与版本有哪些容易误读？

默认AI SDK附件适配可接受多种文件并变为Data URL，但Provider不一定支持该格式/大小；选了本地文件不代表不会出站。工具参数和结果可仍为partial/preliminary，不能提前当业务回执。当前renderText的complete覆盖其他非运行态、含失败/取消，需用完整状态渲染区别错误、拒绝、取消和成功，缺失不填0。UI可重连/列出历史不等后端任务已恢复或撤销。所见GitHub release前三是组件包，不是主React runtime版本；弃用包、unstable接口和跨平台适配按实际版本核，不把示例当兼容测试。

## 🧭 直观可视化图解

![编号式企业职责流](r60-assistant-ui-enterprise-interface-selection.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要嵌入自有产品的可编辑聊天界面？"}
 B -->|是| C["assistant-ui/assistant-ui + 受控试点"]
 B -->|否| D["比较Optional Assistant Cloud / Existing UI / chat portal / Copilot Studio"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["产品界面 / 企业登录与场景上下文"]
 N1["可编辑组件 / 消息、表单与工具卡片"]
 N2["会话runtime / 后端协议与状态适配"]
 N3["业务后端 / 模型、工具与真实授权"]
 N4["工具状态 / 部分、失败、拒绝、取消与成功"]
 N5["资料出口 / 附件、模型与可选Cloud"]
 N6["持久记录 / 原始历史、副本与保留"]
 N7["运营验收 / 版本、重连、恢复和成本"]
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
| assistant-ui library + adapter | 嵌入自有产品的可编辑聊天界面 | 设计系统、runtime与后端协议 | 自有组件升级和应用后端 | 固定主仓MIT；依赖/后端另核 | 减少前端拼装，不替代Agent平台 |
| Optional Assistant Cloud | 托管历史、报告和相关模型功能 | runtime采集、身份、数据与合同 | 服务与企业副本/保留责任 | 商业Cloud和模型条款 | 可选但开启后是实际数据出口 |
| Existing UI / chat portal | AI SDK UI、CopilotKit或现成门户 | 按交互与后端功能缺口核 | 复用既有应用/门户维护 | 各库、门户与商业条款 | 需求已满足就少引入一套状态 |
| Copilot Studio | 托管低代码助手与业务流程 | 身份、连接器、harness与发布 | 云平台与业务治理分工 | 功能、harness、计费条款 | 标准业务先比较托管交付 |

组件所有权带来定制自由，也带来设计、升级与状态适配维护。可选云可减少持久化工程，但新增副本、模型与遥测路径需要单独治理。

## 🧪 应用落地收益/TCO 与 7-Card

合成规划：每月3000项同验收支持任务；人工0.20h，完整应用辅助保留0.08h。不把全部收益归UI库，运行/历史存储/模型与人审费用均预算。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 3000 任务/月; $100/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工支持基线 | 0.2 | 0 | 0 | 0 | 0 | 0 | 60000.00 |
| 自有UI/后端情景 | 0.08 | 24 | 216 | 500 | 1200 | 0 | 29900.00 |
| 可选Cloud/托管情景 | 0.08 | 12 | 144 | 800 | 1200 | 600 | 29000.00 |
| 既有UI/门户复用 | 0.11 | 9 | 96 | 350 | 1000 | 250 | 36300.00 |

设计定制、协议适配、附件、Cloud采集、模型循环、存储和人工复核影响真实费用；无体验、质量、Token或时延实测。

[7-Card 证据卡片](r60-assistant-ui-enterprise-interface-selection.cards.html) · [交互学习页面](r60-assistant-ui-enterprise-interface-selection.html) · [封存专题数据](r60-assistant-ui-enterprise-interface-selection.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 先确认自有嵌入界面而非现成门户需求。
- [ ] 组件、会话runtime、真实后端和Cloud分层。
- [ ] 按所选前端/后端协议锁适配版本。
- [ ] 工具渲染不重复执行，批准由真实服务端核。
- [ ] partial、失败、拒绝、取消和成功清楚展示。
- [ ] 附件格式/体积与模型支持、资料出口匹配。
- [ ] 原始历史、Cloud副本、Trace与保留分清。
- [ ] 重连、后端恢复、取消与全链路TCO分别验。

**公开来源**:
- [Pinned assistant-ui · 0fa7d04d045cb77f9b7dfb79e53a35a4757d7e06](https://github.com/assistant-ui/assistant-ui/blob/0fa7d04d045cb77f9b7dfb79e53a35a4757d7e06/README.md)
- [Current supported surfaces and backend entries](https://www.assistant-ui.com/docs)
- [Components, conversation runtimes, backend and optional Cloud](https://www.assistant-ui.com/docs/architecture)
- [Runtime/protocol/version and community adapter distinctions](https://www.assistant-ui.com/docs/runtimes/pick-a-runtime)
- [Optional Cloud capture, transcript copies and model features](https://www.assistant-ui.com/docs/cloud)
- [Attachment lifecycle, data URLs and provider-format limits](https://www.assistant-ui.com/docs/guides/attachments)
- [Rendering is not execution; partial and non-running state semantics](https://www.assistant-ui.com/docs/tools/tool-ui)
- [Microsoft official managed low-code comparison](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

# AG-UI企业交互协议：运行状态、共享数据与MCP/A2A/A2UI分工FAQ

> 中文 | [English](r18-agui-enterprise-interaction.en.md) · ag-ui-protocol/ag-ui · 2026-12-31 · Round 18
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

同一个Agent后端要接多种用户界面，并统一消息、工具、共享状态和人审事件，可评估AG-UI；它不是Agent执行引擎、身份系统或组件库。MCP接工具，A2A接其他Agent，A2UI等描述界面，AG-UI负责用户应用与Agent之间的运行交互。协议正确、UI渲染成功和业务批准是三种验收。

企业工单Copilot既要实时显示检索/工具进度，又要让员工修订计划、批准变更，并在断线后正确恢复展示。统一事件协议可减少每个Agent框架/前端之间的定制接线；但接收状态补丁、工具参数或一个“成功”事件不能自动更新正式工单或冒充员工批准。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: AG-UI、MCP、A2A、A2UI和SDK组件如何选？

先画调用关系：用户界面到Agent是AG-UI类运行交互，Agent到工具/资料是MCP类能力接入，独立Agent之间是A2A类协作，A2UI/MCP Apps等定义具体展示载荷。CopilotKit等客户端SDK把协议接入实际产品，但协议不决定你的UI或业务工作流。已有单一后端且界面简单时，可以先保持现有受控API，只有跨端/跨框架互用收益覆盖适配和验收成本时再加协议层。

### Q2: 运行、状态和前端工具如何纳入企业权限？

入口认证真实主体并绑定thread/run到租户与业务资源，服务端决定可用工具与资料。事件先做结构与顺序/生命周期校验，再交给UI；共享state是远端输入而非数据库可信事实，snapshot与delta需要按实际协议同步。前端工具调用只能使用允许组件/动作，真正写业务数据仍回后端核权、批准、版本和幂等。状态和消息会往返传输，不能放服务端秘密；取消、等待人审、失败、断流和业务已提交需分别展示。

### Q3: 1.0兼容、结束事件和费用统计有什么边界？

当前1.0规范把Schema结构与行为规则分开，能解析事件不代表顺序、归属和降级正确。运行结束还包含中断/取消等情况，工具参数传完不代表工具执行成功；连接丢失不能由客户端伪造完成。新旧版本互通有损失时要按规范警告，不把“向后兼容”当所有新状态均被旧UI识别。usage中缓存/推理等是总量的组成部分而非自动额外相加；未收到用量应保留未知。本研究只读规范，未运行官方SDK、后端或协议互通测试。

## 🧭 直观可视化图解

![编号式企业职责流](r18-agui-enterprise-interaction.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要用户应用与Agent的运行事件协议？"}
 B -->|是| C["ag-ui-protocol/ag-ui + 受控试点"]
 B -->|否| D["比较MCP / A2A / A2UI / UI payload specs / Existing API / managed UI"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["企业应用 / 真实员工、资源与业务意图"]
 N1["后端入口 / 身份、thread/run所有权和配额"]
 N2["AG-UI适配 / 版本、结构、顺序及错误"]
 N3["Agent运行层 / 模型、检索与工具计划"]
 N4["共享界面 / 消息、state和允许的组件"]
 N5["批准/工具 / 真实人员、版本与业务授权"]
 N6["业务提交 / 幂等、正式记录和回执"]
 N7["验收运营 / 断流、兼容、数据和全TCO"]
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
| AG-UI | 用户应用与Agent的运行事件协议 | 客户端/服务端适配、状态与版本，中 | 传输、错误、归属与恢复展示 | MIT协议/SDK；后端/模型另核 | 少定制接线，互通测试保留 |
| MCP / A2A | 工具/上下文或Agent间协作 | 不同方向的身份、资源和协议，中 | 工具/远端Agent真实授权 | 各实现、服务和协议条款 | 互补层次，不作为同类UI替换 |
| A2UI / UI payload specs | 声明式界面及组件载荷 | catalog、renderer、事件与业务，中 | 展示与动作处理分别验收 | 对应规范、SDK和组件条款 | 描述UI不等于运行/身份协议 |
| Existing API / managed UI | 单一产品受控交互或托管Agent渠道 | 需求有限可少一层，迁移另核 | 按既有产品/服务职责运营 | 应用/托管及模型条款 | 互用收益不足时先复用 |

AG-UI降低的是用户交互适配成本，不替代Agent编排或业务事务。先确定状态、身份和失败语义，再谈协议兼容及生成式UI。

## 🧪 应用落地收益/TCO 与 7-Card

合成规划：1000项同权限/状态/完成语义的交互请求/月；人工/定制接线0.12h，标准协议情景保留0.045h。协议没有此固定报价，输入只是教学预算。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 1000 任务/月; $80/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工/定制适配基线 | 0.12 | 0 | 0 | 0 | 300 | 0 | 9900.00 |
| 标准事件协议情景 | 0.045 | 10 | 96 | 180 | 300 | 0 | 5520.00 |
| 托管Agent交互情景 | 0.045 | 4 | 72 | 450 | 300 | 300 | 5450.00 |
| 现有API受控复用 | 0.06 | 7 | 60 | 120 | 300 | 0 | 6180.00 |

线性拐点未含真实跨端开发、断线恢复、兼容矩阵、模型Token和可访问性；未实测协议延迟、浏览器产品或Agent成功率。

[7-Card 证据卡片](r18-agui-enterprise-interaction.cards.html) · [交互学习页面](r18-agui-enterprise-interaction.html) · [封存专题数据](r18-agui-enterprise-interaction.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 用户交互、工具、Agent协作和UI描述分层。
- [ ] thread/run绑定真实主体和业务资源。
- [ ] 结构、顺序、生命周期与版本都验收。
- [ ] 共享state和模型输出都视作外部输入。
- [ ] 前端动作不替代后端授权和批准。
- [ ] 取消、中断、失败、断流和提交结果分开显示。
- [ ] 兼容损失可见，费用子项不重复累计。
- [ ] 逐实际适配器核互通、数据和全TCO。

**公开来源**:
- [Pinned AG-UI source · 84695706f7e8023fb50cf3015b6699edd9d291b7](https://github.com/ag-ui-protocol/ag-ui/blob/84695706f7e8023fb50cf3015b6699edd9d291b7/README.md)
- [Frozen AG-UI 1.0 structural/behavioral scope](https://docs.ag-ui.com/spec/1.0)
- [Run, cancellation, failure and usage semantics](https://docs.ag-ui.com/spec/1.0/events/lifecycle.md)
- [State snapshots, deltas and trust boundary](https://docs.ag-ui.com/spec/1.0/events/state.md)
- [Version negotiation and downgrade obligations](https://docs.ag-ui.com/spec/1.0/basic/versioning.md)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

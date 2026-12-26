# Deep Agents企业长任务：规划、文件、子任务与运行选型 FAQ

> 中文 | [English](r7-deepagents-workbench.en.md) · langchain-ai/deepagents · 2026-12-26 · Round 7
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

企业资料分析、研发调查和长报告任务确需规划、文件暂存、上下文整理与子任务时，可评估Deep Agents Harness；单步问答/确定函数不需要，明确状态图可直接用LangGraph，标准业务流程先托管。Harness提供默认能力组合，不等于企业沙箱、身份平台或无人审核执行许可。

例子是架构师从批准资料中整理方案、把不同接口/产品调查拆成有界子任务，再汇总双语设计与选型矩阵。价值是减少重复读资料和主上下文膨胀，形成可审阅产物；不是把更多子Agent当更高质量。客户资料、工具调用和发布权限按原任务范围保持，最终交付仍需独立人审核。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: Deep Agents、LangGraph、普通工具Agent和托管工作台怎样选？

Deep Agents在LangGraph之上给长任务常用规划、文件、上下文管理、子Agent和人工中断，适合不想从零组合这些能力的开发团队。若执行顺序/状态边界已经明确，直接写LangGraph图可能更透明；单工具查询或确定规则用普通函数/轻Agent更简单。托管工作台减少存储/运行底座，但数据与审批仍需负责。同步子Agent会让主流程等待，异步工作有独立设计；只有分工确有收益才委派，不把简单连续调查人为拆成多代理。

### Q2: 文件、记忆、沙箱、子任务与审批如何形成端到端架构？

企业用户/任务经API验证身份、资料与操作范围，主Agent只持最小批准工具。把内部暂存、客户项目文件和跨会话记忆分路由治理，保留来源、版本、留存与租户/用户命名空间。子任务收到有界目标和批准资料引用，其权限仍在后端每次验证，结果只是待评审证据，不能自行提升发布或写入权。需要执行代码时用经过评审的隔离运行环境，凭据/网络限制独立于上下文。敏感工具显式配置人工中断，恢复仍核审批人、动作和版本；产物与实际执行回执形成完成证据，Trace先去敏。

### Q3: 不同Backend、默认子Agent和长任务有什么实际边界？

官方文档说默认文件系统在thread的LangGraph状态中，依赖checkpointer跨轮保留；它不是本机真实磁盘，也不默认跨thread共享。FilesystemBackend访问本机目录，Store可跨thread，Composite可分路由；持久性仍取决于实际存储实现。LocalShellBackend直接在主机执行且不隔离，不应把它当沙箱。默认同步general-purpose子Agent带文件工具，不需要委派时应按文档关闭，而不是期待提示词收回工具权。上下文压缩、自动补消息历史不证明外部操作成功。MIT源码不包括模型/沙箱/存储服务全部条款；本班未运行Harness、子Agent或模型任务，不报告长任务成功率、时延或ROI。

## 🧭 直观可视化图解

![编号式企业职责流](r7-deepagents-workbench.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要带规划/文件/委派的长任务Harness？"}
 B -->|是| C["langchain-ai/deepagents + 受控试点"]
 B -->|否| D["比较LangGraph / Simple tools/functions / Managed agent workbench"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["企业长任务 / 用户、资料与交付范围"]
 N1["API策略 / 租户、工具、数据和预算"]
 N2["主Harness / 规划、上下文与可审阅状态"]
 N3["文件/记忆路由 / 暂存、项目与跨thread数据"]
 N4["有界子任务 / 批准引用、权限与结果证据"]
 N5["执行环境 / 沙箱、凭据、网络与失败"]
 N6["独立中断审批 / 人员、动作、版本与回执"]
 N7["企业交付 / 来源、审阅、留存和全TCO"]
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
| Deep Agents | 带规划/文件/委派的长任务Harness | 模型、Backend、工具与审批，中至高 | 状态、存储、隔离与默认能力治理 | MIT；模型/沙箱/托管服务另审 | 减少组合工程，增加工具/存储责任 |
| LangGraph | 明确状态和流程边界的可编程图 | 图、存储、工具与UI，高 | 每节点、checkpoint与运行自管 | MIT框架；其他服务条款分开 | 更多显式工程换透明控制 |
| Simple tools/functions | 单步查询和确定规则任务 | 现有API/工具，低至中 | 常规服务与少量状态 | 工具、企业代码与模型条款 | 少委派与上下文成本，简单任务优先 |
| Managed agent workbench | 托管运行与标准任务协作 | 身份、数据、模型与工具，中 | 少底座维护；任务/审批仍负责 | 商业服务；功能、数据和许可现查 | 消费、支持、审阅和留存一起算 |

Harness把常用能力装在一起，企业仍必须控制它们各自的真实权限。只有规划/文件/分工收益覆盖存储、工具和审阅复杂度时才值得；上下文分离不能当主机或租户隔离。

## 🧪 应用落地收益/TCO 与 7-Card

合成教学情景：100个相同验收的资料调查/设计任务每月，人工基线2h/项；人工含来源、客户数据、工具、失败和最终审阅。所有运行/模型/许可为假设，不是Deep Agents/LangSmith/沙箱服务报价。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 100 任务/月; $80/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工长任务基线 | 2 | 0 | 0 | 0 | 0 | 0 | 16000.00 |
| Deep Agents受控情景 | 1.1 | 12 | 80 | 250 | 700 | 0 | 11243.33 |
| 自写LangGraph情景 | 1.1 | 16 | 120 | 250 | 700 | 0 | 11830.00 |
| 标准托管工作台情景 | 1.1 | 5 | 40 | 300 | 700 | 400 | 10866.67 |

需补实际子任务重试、Token、文件/记忆留存、沙箱、数据外发和支持；不把所有自动产物计合格，未运行产品或测ROI。

[7-Card 证据卡片](r7-deepagents-workbench.cards.html) · [交互学习页面](r7-deepagents-workbench.html) · [封存专题数据](r7-deepagents-workbench.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 长任务确需规划/文件/委派，简单查询不用Harness。
- [ ] 暂存、项目和跨thread记忆分路由、版本、留存与权限。
- [ ] 真实后端每次验证用户/租户/工具范围，委派不授新权。
- [ ] 区分状态文件、本机磁盘、Store和真正隔离沙箱。
- [ ] 默认子Agent/工具按需要关闭，不靠提示词撤回权限。
- [ ] LocalShell不当沙箱，网络/凭据/执行单独限制。
- [ ] 中断/恢复重验审批，实际操作与产物回执明确。
- [ ] 同质量比较主/子任务、失败、审阅与完整TCO。

**公开来源**:
- [Pinned Deep Agents README · bbb59d20d0a6610df4f019714562311974cbfc9a](https://github.com/langchain-ai/deepagents/blob/bbb59d20d0a6610df4f019714562311974cbfc9a/README.md)
- [Official backend/state/local-shell/sandbox boundaries](https://docs.langchain.com/oss/python/deepagents/backends)
- [Official synchronous subagents and disabling defaults](https://docs.langchain.com/oss/python/deepagents/subagents)
- [Official tool-specific human interruptions](https://docs.langchain.com/oss/python/deepagents/human-in-the-loop)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

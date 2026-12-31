# Deep Agents企业选型：Harness、共享文件、人审与托管边界FAQ

> 中文 | [English](r64-deepagents-enterprise-harness-selection.en.md) · langchain-ai/deepagents · 2026-12-31 · Round 64
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

企业需多步骤资料研究、内容维护与跨工具工作，且需要文件上下文、分工和人审，可评估Deep Agents Harness。它位于LangChain代理构建块和LangGraph运行时之上，不与两者完全互斥。先定义真实工具/数据权限、线程/用户存储和批准范围，再选择自建SDK、自定义Agent Server或LangSmith托管，不因“开箱即用”忽略运营责任。

适合把分散检索、资料整理和报告草稿串成可评审任务。减少上下文管理与分工胶水，但不让任务文本/技能自己扩展权限。未执行Agent、安装技能、启动沙箱、跑模型或采用厂商Benchmark成绩。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: Deep Agents、LangChain/LangGraph、其他框架与托管怎么选？

要预装规划、文件上下文、子Agent和技能等可评估Deep Agents；只需轻量工具循环可直接用LangChain，需要显式自定义图/业务流程可用LangGraph，几层可以组合。已有Agent Framework/PydanticAI/Agno等先按同任务核缺口。SDK MIT与LangSmith服务/部署/模型条款分开；当前生产指南把Managed Agents标为public beta，不能把推荐入口当正式SLA承诺。Python、JS/TS、CLI和托管路径也要逐版核，不凭一个示例推所有语言/模型功能对等。

### Q2: 默认文件、长期记忆、子Agent与Shell怎样做企业边界？

默认文件在LangGraph线程状态，经checkpointer保留同线程；不自动跨线程共享。该后端可在主/子Agent之间共享，所以上下文窗口隔离不是文件隔离。跨线程Store、真实磁盘、远程沙箱与本机Shell是不同后端；内存Store/Checkpoint演示不证明进程重启后耐久。本机Shell不是OS隔离，文件路径规则也不覆盖所有自定义工具/网络凭据。入口用受信身份绑定线程、用户和存储命名空间，最小化工具、文件与数据出口；技能和来源内容不授予额外权限。

### Q3: 人审、恢复、委派和“拒绝”有哪些需要实测的语义？

HITL需要checkpointer与正确线程关联，内存示例不能当生产恢复；批准者身份/参数/时效仍由应用核。approve、edit、reject和respond含义不同：respond是人直接返回合成工具结果，拒绝副作用要用reject，不以一句“不同意”冒充成功结果。工具中断后的消息修补只修历史，不等外部动作已取消/未发生，未知回执要对账。同步子Agent默认阻塞与异步委派另分，隔离上下文不保证加速或低成本；按实际模型调用、沙箱生命周期、恢复与当前权限验收。

## 🧭 直观可视化图解

![编号式企业职责流](r64-deepagents-enterprise-harness-selection.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要文件上下文与多步任务Harness？"}
 B -->|是| C["langchain-ai/deepagents + 受控试点"]
 B -->|否| D["比较LangChain / custom LangGraph / LangSmith Managed / Agent Server / Existing maintained framework"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["业务任务 / 授权资料、范围与验收责任"]
 N1["身份入口 / 真实用户、线程与命名空间"]
 N2["Harness / 规划、上下文与受限工具"]
 N3["存储后端 / 线程状态、长期Store与文件"]
 N4["执行后端 / 沙箱或受控工具服务"]
 N5["委派边界 / 上下文、共享文件与任务预算"]
 N6["人审恢复 / 批准、拒绝、Checkpoint与回执"]
 N7["运营责任 / 数据出口、持久化、版本与费用"]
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
| Deep Agents SDK | 文件上下文与多步任务Harness | 工具、后端、存储、身份与批准 | 应用、模型、沙箱和持久化 | 固定MIT；模型/执行服务另核 | 预置能力不等生产隔离已完成 |
| LangChain / custom LangGraph | 轻量循环或显式业务图 | 按需组合状态与执行逻辑 | 既有图、工具与平台运营 | 核心与托管部署条款分核 | 与Harness组合而非无条件替代 |
| LangSmith Managed / Agent Server | 托管或可配置运行基础设施 | 服务阶段、身份、数据、沙箱与合同 | 所选Cloud/BYOC/自建责任 | LangSmith服务、部署和模型条款 | 当前Managed入口public beta需明确门禁 |
| Existing maintained framework | 已有Agent/流程与业务治理 | 按同资料、工具、审批案例核缺口 | 复用既有应用/平台团队 | 各框架、托管和模型条款 | 不因预置菜单多就重复搭平台 |

预置Harness减少分工和上下文工程，却可能增加共享文件、长期记忆、更多模型调用与沙箱费用。必须把“能做”收敛到“被授权做”，并独立验证恢复和业务回执。

## 🧪 应用落地收益/TCO 与 7-Card

合成规划：每月1800项同验收资料研究/报告任务；人工0.35h，完整辅助保留0.12h。模型、沙箱、存储和托管为预算，不由厂商Bench推导。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 1800 任务/月; $100/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工资料研究基线 | 0.35 | 0 | 0 | 0 | 0 | 0 | 63000.00 |
| 自建Harness应用情景 | 0.12 | 30 | 240 | 700 | 1300 | 0 | 28600.00 |
| 托管运行情景 | 0.12 | 14 | 168 | 1000 | 1300 | 800 | 27500.00 |
| 既有工作流复用情景 | 0.15 | 11 | 108 | 450 | 1000 | 300 | 30750.00 |

委派、上下文重用、文件/记忆、沙箱保留、重试和人工核验影响费用；未测质量、模型准确率、Token、吞吐或时延。

[7-Card 证据卡片](r64-deepagents-enterprise-harness-selection.cards.html) · [交互学习页面](r64-deepagents-enterprise-harness-selection.html) · [封存专题数据](r64-deepagents-enterprise-harness-selection.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 先确认业务需要完整Harness而非轻量工具循环。
- [ ] SDK、LangChain、LangGraph与托管层分清。
- [ ] 真实主体绑定thread、user和存储命名空间。
- [ ] 上下文隔离与文件/工具/凭据隔离分别验。
- [ ] 文件规则、Shell和自定义工具权限独立强制。
- [ ] 人审决定、参数、身份、时效和回执可解释。
- [ ] 真实checkpointer/store、沙箱恢复与删除演练。
- [ ] 委派/模型/存储/沙箱和人工计入同质量TCO。

**公开来源**:
- [Pinned Deep Agents · 86e79284bd2fe9dfa37463da2394714257206dd7](https://github.com/langchain-ai/deepagents/blob/86e79284bd2fe9dfa37463da2394714257206dd7/README.md)
- [Harness versus framework/runtime and managed options](https://docs.langchain.com/oss/python/deepagents/overview)
- [Thread/shared files, local shell and backend choices](https://docs.langchain.com/oss/python/deepagents/backends)
- [Checkpoints and distinct approval/reject/respond semantics](https://docs.langchain.com/oss/python/deepagents/human-in-the-loop)
- [Context isolation, shared tools and sync/async distinctions](https://docs.langchain.com/oss/python/deepagents/subagents)
- [Identity, durability and public-beta deployment responsibilities](https://docs.langchain.com/oss/python/deepagents/going-to-production)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

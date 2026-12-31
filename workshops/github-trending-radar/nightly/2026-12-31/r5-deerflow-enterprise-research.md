# DeerFlow企业长任务 FAQ：调研工作台、Deep Agents与托管Agent如何选型

> 中文 | [English](r5-deerflow-enterprise-research.en.md) · bytedance/deer-flow · 2026-12-31 · Round 5
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

售前调研、政策简报或多资料报告需要计划、文件、工具和人工复核时，可评估DeerFlow的整套工作台。已有应用只缺一组长任务能力，可比较Deep Agents SDK；需要精细控制状态和分支时比较LangGraph；希望减少运行维护时评估托管Agent。自动续跑和上下文保留帮助完成任务，但不保证事实正确、无限运行或业务授权。

场景是售前团队把获准的产品资料、客户需求和公开竞品文档整理成带出处的方案初稿。价值是减少搜集和重复整理，让架构师把时间留给选型与客户判断；合格报告必须区分事实/推断、保留引用、说明缺失，并由责任人批准对外分享。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: 什么时候选整套DeerFlow工作台，而不是SDK、显式状态图或托管Agent？

希望直接评估聊天入口、任务上下文、文件产物和工具协作的整条体验时，工作台比从SDK组装更直观，但前端、服务、持久状态和执行环境都要运营。Deep Agents提供规划、文件、子Agent、上下文与可插拔运行环境等默认能力，适合嵌入自有产品；LangGraph让团队显式定义状态、分支与人工暂停，需自己补产品体验。Microsoft Foundry当前区分托管Prompt Agent、自带代码Hosted Agent及外部进程调用Responses API；调用托管模型API不等于代码已经被托管。简单资料问答可先用既有RAG/企业搜索，不必为了“长任务”引入多Agent。

### Q2: 企业调研入口到带引用报告，端到端架构怎么搭？

业务入口接收用户身份、调研范围和交付标准；API策略核验租户、来源权限、预算和运行截止。编排层把任务拆成可检查步骤，读取已授权知识与公开资料；执行工具进入受限工作区，外部页面是证据而非命令。文件、记忆与持久状态按用户/项目划分命名空间，恢复时重新核验访问权。产物保存到受控对象存储，报告带来源URL/版本、事实与推断标记、缺失清单；架构师先验收，再由独立发布流程分享。控制平面负责身份、工具范围、预算和审批，数据平面负责模型请求、资料处理与文件生成。监控关联ID、失败步骤、成本和人工修订，不把文件写出或任务状态绿色当客户已收到合格报告。

### Q3: 目标续跑、子Agent、沙箱与Trace有哪些边界？

固定源ef5af203…的文档说明目标状态会保留，续跑仍受缺失信息、外部等待、预算、无进展等停止条件影响；不能把它理解为一定在后台完成的SLA。子Agent的上下文分离不自动提供进程、网络或租户隔离，文件和执行后端也要分别配置。DeerFlow部署文档把模型资源与工作台本身分开定容，持久服务器与开发机不是同一部署承诺。Deep Agents生产文档同样要求设计用户/线程/Agent的存储与授权边界；LangSmith Cloud部署会自动发送Trace，采用时要审查正文、凭据、保留及数据去向，不能假设SDK本地就代表全部数据本地。代码MIT不覆盖模型、搜索/工具供应商和托管服务条款。本班未运行上游、生成客户报告或测质量/时延。

## 🧭 直观可视化图解

![编号式企业职责流](r5-deerflow-enterprise-research.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要含任务体验与产物的长任务工作台？"}
 B -->|是| C["bytedance/deer-flow + 受控试点"]
 B -->|否| D["比较Deep Agents SDK / LangGraph / Microsoft Foundry Agent Service"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["调研入口 / 身份、范围与合格标准"]
 N1["任务策略 / 来源权限、预算与截止"]
 N2["任务编排 / 计划、工具与检查点"]
 N3["受限执行 / 工作区、网络与文件边界"]
 N4["获准资料 / 企业知识与公开来源"]
 N5["受控产物 / 报告、引用与缺失记录"]
 N6["架构师验收 / 事实、选型与分享批准"]
 N7["运营复盘 / 完成、返工、成本与留存"]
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
| DeerFlow | 含任务体验与产物的长任务工作台 | 界面/服务/存储/工具集成，中至高 | 自管工作台、状态、执行与升级 | 根仓MIT；模型/搜索/工具条款另核 | 体验集成换维护；按合格报告成本验收 |
| Deep Agents SDK | 嵌入应用的默认长任务能力 | 自有产品前端、身份与执行需接入 | 自管SDK运行；托管产品另有合同 | SDK MIT；LangSmith服务与模型另核 | 复用既有产品；不能把库当完整托管平台 |
| LangGraph | 显式AI状态、分支与人工暂停 | 图、工具、持久状态与产品体验，中高 | 状态迁移、恢复与运行自己负责 | 框架MIT；托管/观测服务另核 | 细粒度控制须覆盖自建工程成本 |
| Microsoft Foundry Agent Service | 托管Agent或自带代码的托管运行 | 模型、数据、工具、身份及发布，中 | 少运行底座工作；业务验收仍自负 | 商业服务；Agent类型/功能/区域现查 | 区分模型/工具消费与Hosted运行计算费用 |

先问是否需要完整工作台、可嵌入能力、显式流程或托管运行，再比较产品。持续执行不是无限执行，恢复状态不是事实核验，外部分享必须独立授权。

## 🧪 应用落地收益/TCO 与 7-Card

合成预算：每月100篇同质量门槛的企业调研报告，自动化路径都保留1.2h人工核查/篇，不假设某框架更聪明。运行、模型、许可为固定预算假设，改变数量只调整人工部分，不是云报价。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 100 任务/月; $80/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工调研基线 | 2.5 | 0 | 0 | 0 | 0 | 0 | 20000.00 |
| 完整工作台自管情景 | 1.2 | 16 | 80 | 300 | 600 | 0 | 12313.33 |
| 嵌入既有应用情景 | 1.2 | 12 | 64 | 300 | 600 | 0 | 11886.67 |
| 托管Agent运行情景 | 1.2 | 6 | 40 | 500 | 600 | 300 | 11746.67 |

实际需补来源许可、搜索/工具调用、上下文、失败重做、文件存储、Trace、值守与审批等待；人工占用和端到端等待分开。未测模型质量、生成时延或客户ROI。

[7-Card 证据卡片](r5-deerflow-enterprise-research.cards.html) · [交互学习页面](r5-deerflow-enterprise-research.html) · [封存专题数据](r5-deerflow-enterprise-research.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 定义调研范围、合格报告与负责验收的架构师。
- [ ] 先确定需要工作台、SDK、显式图还是托管运行。
- [ ] 工具资料访问按当前身份授权，外部内容不作为命令。
- [ ] 分别隔离上下文、文件、执行和用户/项目持久状态。
- [ ] 设置预算、截止、暂停/取消和无进展的人工接管。
- [ ] 产物保留出处、版本、事实/推断标记及显式缺失。
- [ ] 核查Trace与模型/搜索供应商数据流，分享独立审批。
- [ ] 同质量度量人工核查、返工、等待与完整TCO。

**公开来源**:
- [Pinned DeerFlow README, ef5af203ad024435dc9c93f85f310abac423a777](https://github.com/bytedance/deer-flow/blob/ef5af203ad024435dc9c93f85f310abac423a777/README.md)
- [Pinned goals, context and explicit stopping boundaries](https://github.com/bytedance/deer-flow/blob/ef5af203ad024435dc9c93f85f310abac423a777/docs/guide/context.md)
- [Pinned deployment ownership and separate model sizing](https://github.com/bytedance/deer-flow/blob/ef5af203ad024435dc9c93f85f310abac423a777/docs/guide/deployment.md)
- [Pinned Deep Agents SDK README](https://github.com/langchain-ai/deepagents/blob/86e79284bd2fe9dfa37463da2394714257206dd7/README.md)
- [Pinned LangGraph state orchestration and MIT source](https://github.com/langchain-ai/langgraph/blob/72319860b86fce92239489bb278d7f775cb6d9af/README.md)
- [Official Deep Agents production boundaries and tracing; accessed 2027-01-01](https://docs.langchain.com/oss/python/deepagents/going-to-production)
- [Microsoft official agent types and runtime responsibilities; accessed 2027-01-01](https://learn.microsoft.com/en-us/azure/ai-foundry/agents/overview)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

> 核查日期 2027-01-01 · 来源核查把握：中（当前官方文档，不是运行效果或模型置信度）。全部成本输入为合成情景；承诺前复核当前价格与功能。 [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)

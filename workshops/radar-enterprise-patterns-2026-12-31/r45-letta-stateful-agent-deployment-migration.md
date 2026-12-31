# Letta企业有状态Agent：执行/状态位置、App Server与旧API迁移FAQ

> 中文 | [English](r45-letta-stateful-agent-deployment-migration.en.md) · letta-ai/letta-code · 2026-12-31 · Round 45
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

企业需要跨会话记忆、真实工作区和可嵌入的有状态Agent，可评估当前Letta Code/Agent SDK/App Server；只需记忆检索可比较Mem0或业务数据库，已有Agent平台则先比较复用。状态存在哪里、命令在哪里执行、谁管理产品任务是不同问题；旧letta V1服务器资料不能当当前API部署指南。

适合内部工作助手、研发维护、资料分析和周期性内容草稿。价值是延续经批准的上下文和工作区，但记忆不是业务真相，Agent后台反思也不是人审。企业应先限制文件/工具/出站、明确哪些非敏感信息可长期保存，再以真实产物与业务验收决定是否扩大自主执行。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: Cloud、BYO机器、本地与自托管App Server怎么选？

Cloud可让状态在Letta Cloud、工具在托管沙箱；也可选择自有机器执行而状态仍在Cloud。本地后端将状态与执行放当前机器；remote客户端连接自己运营的App Server，其状态位置由Server后端决定。模型/工具仍可能出网，local不是所有模型离线承诺。只需要可检索事实，不一定要完整执行Harness；只有明确工具循环需求再比较这套平台、现有SDK或托管Agent服务。固定当前主仓Apache-2.0，Cloud/模型/机器和其他组件条款另核。

### Q2: 企业应用、App Server、人审与任务状态如何集成？

企业后端负责真实用户/租户、任务、业务结果和重试策略，再用SDK/受认证App Server管理Agent执行与事件；会话/运行标识不是认证。按实际工作区、进程身份、网络和最小工具配置执行，直接浏览器连接的认证限制要通过可信后端/代理解决，不把API Key放前端。传输确认、排队、运行、等待批准、完成和业务回执分开显示；requires_approval不是完成，断线重连须恢复订阅/外部工具，不能盲目重复已发送动作。

### Q3: V1迁移、Python集成、记忆回顾和沙箱保留有哪些限制？

固定旧仓README明确V1 API服务器已退休，当前实现转到letta-code；这不是整个Letta项目已归档。当前Agent SDK面向JS/TS，Python应用需按App Server协议集成，不能沿用旧Python客户端/REST假设。记忆Git历史、跨会话共享与后台dreaming需独立保留/审查；Agent reviews before applying是第二次模型审查，不是用户批准且增加Token。Cloud会话关闭默认不要求立刻销毁沙箱，TTL、独占归属、文件清理与历史分别验收；发送后失败先查会话，不把超时当从未执行。未运行Letta或模型。

## 🧭 直观可视化图解

![编号式企业职责流](r45-letta-stateful-agent-deployment-migration.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要托管状态与执行环境？"}
 B -->|是| C["letta-ai/letta-code + 受控试点"]
 B -->|否| D["比较Cloud state + own machine / Local / self-hosted App Server / Memory-only / existing agent stack"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["业务入口 / 认证主体、租户和目标"]
 N1["应用控制 / 产品任务、批准与重试策略"]
 N2["接入接口 / Agent SDK或App Server协议"]
 N3["执行位置 / 托管沙箱、自有机器或Server"]
 N4["状态位置 / Cloud或明确本地后端"]
 N5["工具与模型 / 最小身份、文件和出站"]
 N6["交付验收 / 事件、批准、产物与业务回执"]
 N7["生命周期 / 记忆历史、沙箱TTL、删除与恢复"]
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
| Letta Cloud / managed sandbox | 托管状态与执行环境 | 应用身份、模型和合同核验 | 托管底座加任务/数据治理 | Cloud、模型与功能条款 | 会话关闭不等立即资源销毁 |
| Cloud state + own machine | 本地工具执行，云端状态延续 | 机器、权限、连接和出站，高 | 机器与云端数据责任分开 | 核心、Cloud、工具和模型条款 | 本机运行不表示消息/记忆本地 |
| Local / self-hosted App Server | 明确本地状态或自有运行设施 | 认证、状态、协议和工作区，高 | 自有Server、文件、备份和升级 | 固定主仓Apache-2.0；依赖另核 | 控制权换端到端运维责任 |
| Memory-only / existing agent stack | 仅事实记忆或已有Agent运行底座 | 按状态/执行真实缺口核 | 复用既有业务与平台责任 | 组件、模型和服务条款 | 不因记忆需求再引入完整机器执行 |

有状态Agent选型要同时画出状态路径和执行路径。持续记忆、共享文件与后台改写可提升体验，也扩大数据生命周期责任；不以品牌更名或旧API教程省略迁移验收。

## 🧪 应用落地收益/TCO 与 7-Card

合成规划：每月1200项同验收内部维护/分析任务；人工0.35h，辅助保留0.15h。模型、记忆、机器和托管费用为预算，不是Letta或沙箱报价。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 1200 任务/月; $100/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工维护基线 | 0.35 | 0 | 0 | 0 | 0 | 0 | 42000.00 |
| 自托管状态/执行情景 | 0.15 | 28 | 240 | 650 | 1100 | 0 | 24550.00 |
| 托管Agent/沙箱情景 | 0.15 | 12 | 144 | 850 | 1100 | 700 | 23050.00 |
| 既有Agent/记忆复用情景 | 0.2 | 10 | 96 | 300 | 800 | 300 | 27200.00 |

记忆回顾、长任务、沙箱TTL、文件、模型重试、协议迁移和运维影响TCO；固定预算非规模价格，未测质量、长期学习收益、Token或时延。

[7-Card 证据卡片](r45-letta-stateful-agent-deployment-migration.cards.html) · [交互学习页面](r45-letta-stateful-agent-deployment-migration.html) · [封存专题数据](r45-letta-stateful-agent-deployment-migration.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 当前letta-code与退休V1服务器分清。
- [ ] 固定SDK语言、版本和App Server协议。
- [ ] 执行位置与状态位置分别画清。
- [ ] 真实主体、租户、工作区和最小工具身份。
- [ ] 传输确认、等待审批、完成和业务回执分清。
- [ ] 断线、重放、重试和对账实际演练。
- [ ] 记忆Git历史、dreaming与人审/遗忘合约验收。
- [ ] 沙箱归属、TTL、文件清理与同质量TCO。

**公开来源**:
- [Pinned current Letta source · 2de875c64a1c1195ee50cb47c3d97990ffba8446](https://github.com/letta-ai/letta-code/blob/2de875c64a1c1195ee50cb47c3d97990ffba8446/README.md)
- [Pinned old-repository lifecycle notice, not project-wide archival](https://github.com/letta-ai/letta/blob/8816d3a8516893bfdc0fa14bfb1235226012e295/README.md)
- [Current JS/TS SDK and Python protocol requirement](https://docs.letta.com/agent-sdk/quickstart)
- [State/execution deployment matrix and sandbox TTL](https://docs.letta.com/agent-sdk/deployment)
- [App Server versus hosted computer connection](https://docs.letta.com/self-hosting/app-server)
- [Protocol lifecycle, authentication and completion boundaries](https://docs.letta.com/self-hosting/app-server/protocol-lifecycle)
- [Memory history and model-only background review](https://docs.letta.com/configuration/memory)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

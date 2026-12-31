# Microsoft Agent Framework企业选型：SDK、检查点与托管服务边界FAQ

> 中文 | [English](r10-microsoft-agent-framework.en.md) · microsoft/agent-framework · 2026-12-31 · Round 10
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

已有.NET/Python企业应用，需要工具调用、明确工作流、状态和观测，可评估Microsoft Agent Framework；标准化托管需求先比较所选Foundry服务。框架SDK、模型服务和Agent托管是不同层次。内存检查点不是跨重启持久层，会话删除也不等同提供方历史删除；迁移Semantic Kernel/AutoGen应逐业务能力验收，而不是只替换包名。

合同助手可读取有权限的资料，生成条款对比，调用规则检查，等待负责人批准，再写入业务系统。价值是复用既有.NET/Python服务、身份和工程治理，减少自建Agent接线。状态恢复、数据留存、工具写入和模型回答事实性仍需要独立验收，不因微软提供SDK而自动成立。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: Agent Framework、既有SDK和托管服务怎么选？

MAF适合希望在自己应用中组合模型、工具、中间件和工作流的团队；确定性函数能完成的业务，不必为了框架改成多Agent。已有Semantic Kernel/AutoGen系统先盘点工具、会话、错误处理、观测和审批，再逐项迁移，避免一次性重写。Foundry集成/托管可以减少部分运行设施，但需分别核具体服务的身份、数据、网络、模型和运维边界。Go当前官方文档标为公共预览且有功能差异，不能把Python/.NET能力自动外推到所有语言。

### Q2: 企业身份、工具、会话和检查点架构怎样设计？

入口核用户、租户和资料范围；Agent工具只拿必要身份与字段，危险业务动作经独立后端审批。会话、工作流检查点、外部提供方历史和Trace分别记录所有者、用途、留存及删除策略。内存存储只用于测试/短任务，单机磁盘与分布式存储需按故障域选；跨进程恢复时固定工作流定义及内部Agent标识，而不是只固定外层名称。检查点保存已处理状态，不替代真实业务幂等与外部回执。

### Q3: 恢复、迁移和数据清理有哪些核心限制？

官方说明检查点在执行阶段边界保存状态，不是每条外部语句的原子快照。当前文档列内存、本地文件和Cosmos等不同持久能力；部署前应对照实际SDK版本和语言，而不是依赖旧教程路径。迁移文档说明统一会话类型没有普遍删除所有托管历史的API，需按提供方能力保留标识并调用相应清理。MIT框架不替代模型、工具、数据和托管条款；第三方系统的数据出站责任仍由应用团队负责。本研究未调用模型、迁移会话或恢复真实工作流。

## 🧭 直观可视化图解

![编号式企业职责流](r10-microsoft-agent-framework.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要自有.NET/Python Agent应用？"}
 B -->|是| C["microsoft/agent-framework + 受控试点"]
 B -->|否| D["比较Chosen Foundry hosting / Existing SK / AutoGen / LangGraph / typed Python agent"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["企业入口 / 用户、租户和合同范围"]
 N1["身份/网关 / 最少凭据与数据策略"]
 N2["MAF应用 / Agent、函数与明确流程"]
 N3["状态存储 / 会话、检查点与稳定标识"]
 N4["工具/模型 / 分层授权与受控出站"]
 N5["业务写入 / 独立批准、幂等和回执"]
 N6["数据生命周期 / 提供方历史与Trace"]
 N7["迁移验收 / 语言、版本、托管和TCO"]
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
| Microsoft Agent Framework | 自有.NET/Python Agent应用 | 会话、工具、状态和身份，中 | 应用与持久层自己负责 | MIT框架；模型/服务另审 | 已有语言栈和服务复用价值 |
| Chosen Foundry hosting | 所选托管Agent/模型服务 | 服务身份、数据、网络与部署，中 | 按实际托管责任分工 | 对应云服务和模型条款 | 设施节省需和服务成本一起核 |
| Existing SK / AutoGen | 已有Agent与工具集成 | 先盘点迁移差异，避免全重写 | 沿用现有平台并计划生命周期 | 固定版本组件许可与支持 | 迁移收益须覆盖改造与回归成本 |
| LangGraph / typed Python agent | 显式状态图或类型化应用契约 | 按团队语言、状态与工具需求，中高 | 运行、持久、身份和评价保留 | 库、持久引擎和服务各自审查 | 不能按模型支持数量直接排名 |

MAF解决应用编排，不把SDK变成完整托管平台，也不把检查点变成业务交易。先定义真实迁移/故障/删除验收，再决定框架和宿主。

## 🧪 应用落地收益/TCO 与 7-Card

合成规划：700项同资料权限/质量/批准的合同助手请求/月，人工0.20h，MAF应用保留0.07h。所有模型、运行、托管及许可输入为预算假设，不是微软或模型报价。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 700 任务/月; $85/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工合同处理基线 | 0.2 | 0 | 0 | 0 | 0 | 0 | 11900.00 |
| MAF自有应用情景 | 0.07 | 12 | 108 | 240 | 400 | 0 | 6590.00 |
| 托管Agent服务情景 | 0.07 | 5 | 72 | 500 | 400 | 300 | 6300.00 |
| 逐步改造现有应用 | 0.09 | 8 | 72 | 150 | 350 | 0 | 7045.00 |

拐点假设固定费用和同质量；需补会话/检查点存储、Trace、模型Token、迁移回归、服务支持与数据清理。未实测节省工时或框架效果。

[7-Card 证据卡片](r10-microsoft-agent-framework.cards.html) · [交互学习页面](r10-microsoft-agent-framework.html) · [封存专题数据](r10-microsoft-agent-framework.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 先决定函数、单Agent或明确工作流。
- [ ] 固定语言、SDK版本与实际提供方能力。
- [ ] 会话/检查点所有权与故障域明确。
- [ ] 跨重建内部标识和状态兼容已验证。
- [ ] 工具写入有真实批准和业务回执。
- [ ] 本地/提供方历史/Trace分别核留存删除。
- [ ] 第三方工具/模型出站和条款已审。
- [ ] 迁移、恢复、回归与完整TCO都验收。

**公开来源**:
- [Pinned MAF README · 125e0d652965c8a1f76279b2e432ac567ee62250](https://github.com/microsoft/agent-framework/blob/125e0d652965c8a1f76279b2e432ac567ee62250/README.md)
- [Microsoft Learn · current framework overview and language limits](https://learn.microsoft.com/en-us/agent-framework/overview/)
- [Microsoft Learn · checkpoint timing, stores and rehydration](https://learn.microsoft.com/agent-framework/workflows/checkpoints)
- [Microsoft Learn · workflow-agent session persistence](https://learn.microsoft.com/en-us/agent-framework/workflows/as-agents)
- [Microsoft Learn · Semantic Kernel migration and hosted-history cleanup](https://learn.microsoft.com/en-us/agent-framework/migration-guide/from-semantic-kernel/)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

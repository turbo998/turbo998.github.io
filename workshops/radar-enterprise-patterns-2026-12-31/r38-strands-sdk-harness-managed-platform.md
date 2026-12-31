# Strands企业Agent：SDK、预装Harness与AgentCore托管服务选型FAQ

> 中文 | [English](r38-strands-sdk-harness-managed-platform.en.md) · strands-agents/harness-sdk · 2026-12-31 · Round 38
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

已有应用后端，需要模型调用、工具循环、状态与观测而不想自行维护Agent循环，可评估Strands SDK；希望预装常用能力可比较Strands harness。它们与Amazon Bedrock AgentCore的托管Harness/Runtime/Memory/Gateway是不同层次。先界定应用、模型、执行、持久层和策略责任，再比较自建、现有SDK复用或按需采购托管服务。

适合支持调查、内部工作助手、数据分析和有边界的工具自动化。价值是减少手写循环与模型适配工作，而不是让SDK替企业完成登录、业务权限、沙箱和SLA。简单确定流程继续用业务代码；只有任务确实需要根据工具结果做多步判断时才增加Agent自由度。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: Strands SDK、harness、AgentCore与现有框架怎样选？

SDK是应用内库，不要求先搭托管控制面/调度平台；harness预先组合模型、工具、记忆等，但默认工具与资源仍要按业务审查。默认模型提供方为Bedrock，可显式改用其他受支持提供方，不等于必须使用AWS。AgentCore的托管Harness、Runtime、Memory、Gateway等是独立云服务，既可组合也可独立选，并非安装Apache SDK即获得。已有LangGraph/ADK/Agent Framework时先比较真实控制流、团队与部署缺口。

### Q2: 企业身份、工具、会话和模型怎样进入端到端架构？

企业后端验证用户/租户并给每次调用明确业务范围，SDK只拿必要工具和最小服务/委托凭据。Hook可接入策略、人审与日志，但组织规则和业务授权必须真实执行；代码工具也不自动获得独立沙箱。为会话指定应用私有存储和唯一用户/会话ID，避免在不可信工作目录沿用默认状态。把会话、跨会话记忆、审计/追踪、业务回执与文件分别保留和删除，外部写入仍需幂等/对账。

### Q3: 会话迁移、快照去敏、跨语言和当晚新版本有哪些边界？

当前文档推荐新会话采用快照存储，旧仓库格式的会话需要显式迁移，不能仅换管理器名字；多Agent编排状态与每个Agent对话覆盖也需分别验收。对最新状态去敏不会改写旧不可变快照或其他归档，恢复旧快照可能带回原文，所以保留/删除政策要覆盖所有副本。Python、TypeScript和预览语言功能不同。12月31日23:10:47 BJT真实发布Python v1.72.0，包含实时语音接入和策略命名空间等变化；与harness v0.9.0是不同包版本，不外推为全部跨语言能力。未运行Strands、AgentCore或模型。

## 🧭 直观可视化图解

![编号式企业职责流](r38-strands-sdk-harness-managed-platform.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要应用进程内模型/工具循环？"}
 B -->|是| C["strands-agents/harness-sdk + 受控试点"]
 B -->|否| D["比较Strands harness / Bedrock AgentCore services / Existing SDK / workflow"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["业务入口 / 认证主体、租户和目标"]
 N1["应用控制 / 范围、预算、策略和人审"]
 N2["Strands层 / SDK或审过默认的Harness"]
 N3["模型层 / 明确提供方、凭据和出站"]
 N4["工具执行 / 最小身份、隔离与业务门禁"]
 N5["状态存储 / 会话、记忆、快照与版本"]
 N6["业务确认 / 证据、回执、失败与对账"]
 N7["托管选择 / Runtime、Memory、Gateway及运营"]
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
| Strands SDK | 应用进程内模型/工具循环 | 应用、身份、状态与部署，高 | 自有后端、存储和升级 | 固定主仓Apache-2.0；依赖另核 | 省循环代码，不免平台责任 |
| Strands harness | 预装工具/记忆/上下文的Agent | 逐项审默认模型/工具/权限 | 应用和执行环境自行负责 | 包、工具、模型与资源许可核 | 更快起步但默认不等业务批准 |
| Bedrock AgentCore services | 托管Harness/运行/记忆/网关等 | 按所选服务、身份和网络集成 | 云服务加企业业务/数据职责 | 各服务、模型和区域条款 | 模块化采购，不把所有能力算免费 |
| Existing SDK / workflow | 已有Agent框架或确定业务流程 | 按中间判断与工具缺口核 | 复用既有团队与托管服务 | 框架、组件与服务条款 | 无真实缺口不再引入一套循环 |

SDK可替换模型和工具，不意味着自动可替换会话格式、业务授权与托管运营。先明确在哪一层缺能力，再决定引入库、预装Harness还是云服务。

## 🧪 应用落地收益/TCO 与 7-Card

合成规划：每月1200项同验收支持/调查任务；人工0.30h，辅助保留0.12h。模型、会话、执行和托管费用为预算，不是AWS或其他云报价。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 1200 任务/月; $100/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工调查基线 | 0.3 | 0 | 0 | 0 | 0 | 0 | 36000.00 |
| 自建SDK应用情景 | 0.12 | 24 | 216 | 550 | 1000 | 0 | 20150.00 |
| 托管运行/治理服务情景 | 0.12 | 12 | 144 | 750 | 1000 | 600 | 19150.00 |
| 既有框架复用情景 | 0.16 | 10 | 96 | 300 | 800 | 300 | 22400.00 |

默认工具、状态迁移、快照保留、外部API、循环步数与运维影响成本；固定预算非规模价格，未测质量、时延或恢复SLA。

[7-Card 证据卡片](r38-strands-sdk-harness-managed-platform.cards.html) · [交互学习页面](r38-strands-sdk-harness-managed-platform.html) · [封存专题数据](r38-strands-sdk-harness-managed-platform.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 真实需求需要Agent循环，非普通确定代码。
- [ ] SDK、harness和云服务层次分清。
- [ ] 固定canonical仓库、包和语言版本。
- [ ] 用户/租户映射与最小工具身份。
- [ ] 会话ID和应用私有存储显式指定。
- [ ] 旧格式迁移、恢复与外部对账验收。
- [ ] 去敏与删除覆盖最新状态和历史副本。
- [ ] 模型、循环、存储、托管与TCO核清。

**公开来源**:
- [Pinned Strands source · ccc1de4720823835ae1a5077c42a5a79f9cb2617](https://github.com/strands-agents/harness-sdk/blob/ccc1de4720823835ae1a5077c42a5a79f9cb2617/README.md)
- [SDK as library, providers and language differences](https://strandsagents.com/latest/documentation/docs/)
- [Session migration, storage and immutable-snapshot retention](https://strandsagents.com/docs/user-guide/sdk/agents/session-management/)
- [Hooks and request-context integration](https://strandsagents.com/docs/user-guide/sdk/agents/hooks/)
- [Actual December 31 Python release](https://github.com/strands-agents/harness-sdk/releases/tag/python/v1.72.0)
- [Canonical Python-only release notes](https://strandsagents.com/changelog/sdk/python-v1.72.0/)
- [AWS official AgentCore modular service boundaries](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

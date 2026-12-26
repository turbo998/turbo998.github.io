# Semantic Kernel企业迁移：Agent Framework、Session与Foundry FAQ

> 中文 | [English](r48-semantic-kernel-migration.en.md) · microsoft/semantic-kernel · 2026-12-26 · Round 48
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

已有Semantic Kernel企业Agent应按官方后继Agent Framework评估迁移，保留插件/数据/会话与业务契约；新项目按语言/Provider/运行层选择，标准托管需求比较Foundry。统一类型和更简单API不等于托管数据自动删除、批准兼容或所有语言同能力，迁移先做同权限/版本/结果验收与可回滚切换。

场景是企业现有客服/知识/工作流Agent需要持续支持与多模型/工具集成，避免重建或无控升级。价值是少兼容与交接返工、保留服务和可信回执，不是机械替换命名空间；模型、资料权限、插件副作用与托管历史各自迁移。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: 继续SK、迁MAF、选LangGraph或Foundry怎么决定？

固定SK README明确MAF为后继且报告1.0稳定支持，新建/升级应按官方指南核目标包而非沿用旧示例。MAF服务Python/.NET/Go不同组件，LangGraph适合显式状态图，Foundry托管减少底座维护；框架和托管Agent不是同层。存量先盘点插件、模型/Provider、状态/历史、知识和支持，保留可运行版本与合同，不把后继公告当必须立刻停旧服务。按真实业务契约、团队语言与运行能力选，不用“更快/更简单”宣传计算ROI。

### Q2: 插件、资料、会话、身份与托管Agent如何端到端迁移？

封存真实代码/依赖、模型部署/工具契约、用户/租户/资料权限与任务版本，私有存Key/托管记录和历史，不上传旧Secrets。把输入输出、暂停/失败、批准/幂等/回执写成目标无关契约，再逐插件/Provider映射，确定函数不必重写为Agent。Session/Checkpoint/模型历史/知识Store分别迁移与删除，原批准不跨新资源/版本自动延续。生产身份选明确Credential/服务主体，避免开发Fallback误用账号；新旧隔离同案例验证，小范围独立批准切换、保留状态对账和回滚。

### Q3: Session删除、Provider/语言、Credential与稳定支持有哪些边界？

当前官方迁移指南说MAF Session没有统一Chat history删除API，因为Provider不都支持托管/删除；调用者要保存关联并用Provider SDK删除可删数据，不能把本地Session销毁当云历史擦除。指南提醒生产慎用DefaultAzureCredential，需考虑明确身份避免探测/Fallback。Go当前Public Preview且缺声明Agent/CodeAct/functional workflow等，其他Provider能力也不同；核心稳定不证明所有插件/托管SLA。MIT代码与Foundry/模型/资料/工具条款分开。固定源f63e0ed8…，未迁移/调用Agent/删历史/部署云或测ROI。

## 🧭 直观可视化图解

![编号式企业职责流](r48-semantic-kernel-migration.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要存量插件/Agent/Process连续性？"}
 B -->|是| C["microsoft/semantic-kernel + 受控试点"]
 B -->|否| D["比较Microsoft Agent Framework / LangGraph / Microsoft Foundry managed agents"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["存量SK / 版本、插件、模型、数据与支持"]
 N1["契约封存 / 输入输出、身份、批准与回执"]
 N2["目标选择 / MAF语言、Provider或托管Agent"]
 N3["状态/数据迁移 / Session、历史、知识与生命周期"]
 N4["身份/工具 / 明确Credential、资源与版本"]
 N5["隔离验收 / 新旧案例、失败、回执与能力差异"]
 N6["独立切换 / 批准、幂等对账、回滚与删除"]
 N7["运营验收 / 支持、许可、留存与完整TCO"]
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
| Existing Semantic Kernel | 存量插件/Agent/Process连续性 | 实际依赖/契约/支持盘点，中 | 维护、Provider与后继迁移路径 | MIT代码；工具/云服务另审 | 少即时重建，兼容/维护成本保留 |
| Microsoft Agent Framework | Python/.NET/Go Agent与Workflow | 语言、插件、Provider、Session，高 | 能力差异、状态、身份和部署 | MIT框架；模型/服务另审 | 后继复用换迁移/验收投入 |
| LangGraph | 明确状态图与工具控制 | 节点、存储、API与任务，高 | Checkpoint、副作用与数据权限 | MIT框架；平台/模型另审 | 控制透明，重写/运行全算 |
| Microsoft Foundry managed agents | 托管Agent/模型与企业集成 | 身份、数据、工具和Provider，中至高 | 少底座维护，业务/历史/批准保留 | 商业服务；功能/地域/留存现查 | 迁移、消费、支持和人工全算 |

后继框架可减少旧兼容负担，但统一Agent/Session不统一Provider状态、删除和业务批准。保持中立契约、明确身份/历史生命周期与可回滚迁移，语言/工具能力逐项验收。

## 🧪 应用落地收益/TCO 与 7-Card

合成教学情景：500项同插件/资料/权限/Session/事务验收的存量Agent任务每月，人工基线0.2h/项；人工保留迁移、历史、失败与批准复核。USD是假设，不是SK/MAF/Foundry报价。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 500 任务/月; $80/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工存量Agent任务基线 | 0.2 | 0 | 0 | 0 | 0 | 0 | 8000.00 |
| 现有受控SK情景 | 0.09 | 14 | 30 | 250 | 400 | 0 | 5570.00 |
| 迁移MAF情景 | 0.09 | 12 | 100 | 250 | 400 | 0 | 5876.67 |
| 迁移托管Agent情景 | 0.09 | 5 | 80 | 350 | 400 | 300 | 5583.33 |

需补实际缺插件、历史/数据迁移、Provider、双运行、Credential、支持与人工；换包不计成功，未迁移或测ROI。

[7-Card 证据卡片](r48-semantic-kernel-migration.cards.html) · [交互学习页面](r48-semantic-kernel-migration.html) · [封存专题数据](r48-semantic-kernel-migration.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 实际版本/插件/Provider/资料/历史和支持盘点。
- [ ] 目标无关输入输出、权限、批准/回执先封存。
- [ ] 语言/Provider/工具/托管能力逐目标核验。
- [ ] 生产明确Credential，开发Fallback不当身份策略。
- [ ] Session/历史/知识迁移与Provider删除分开。
- [ ] 新版本/资源重验批准，幂等/对账/回滚明确。
- [ ] 稳定核心/Preview/商业SLA与许可不混用。
- [ ] 同质量比较迁移、双运行、消费、人工与全TCO。

**公开来源**:
- [Pinned Semantic Kernel README · f63e0ed87184485933684c2178660f161731f73e](https://github.com/microsoft/semantic-kernel/blob/f63e0ed87184485933684c2178660f161731f73e/README.md)
- [Official migration/session-deletion/production-credential responsibilities](https://learn.microsoft.com/en-us/agent-framework/migration-guide/from-semantic-kernel/)
- [Official MAF component/language/provider and Go-preview boundaries](https://learn.microsoft.com/en-us/agent-framework/overview/)
- [Pinned MIT source license](https://github.com/microsoft/semantic-kernel/blob/f63e0ed87184485933684c2178660f161731f73e/LICENSE)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

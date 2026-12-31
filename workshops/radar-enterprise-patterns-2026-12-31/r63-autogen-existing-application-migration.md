# AutoGen存量迁移FAQ：仓库已归档，不再作为新项目默认推荐

> 中文 | [English](r63-autogen-existing-application-migration.en.md) · microsoft/autogen · 2026-12-31 · Round 63
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

本班API确认microsoft/autogen archived=true，固定README顶端明确停止Microsoft维护并建议迁移Agent Framework。本专题仅供已有应用做冻结、风险盘点与迁移，不作新采用推荐。归档具体日期未知，不能用最后release/push时间替代；也不能把SDK归档误写成所有模型/云服务关停。

已有多Agent应用需要保留业务工具、历史和运行记录，同时转移持续维护责任。重点是不中断业务并避免迁移双写，不是追旧框架内部实现。未安装AutoGen/Studio、运行代码或MCP服务器、迁移应用或调用模型。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: 现有应用如何处理，新项目为什么不从该归档仓继续？

先冻结实际依赖与部署，盘点外部工具/代码执行、资料、凭据、会话和业务回执，再选择官方Agent Framework路径或已有受维护替代；标准低代码业务比较托管方案。顶端公告明确不再提供Microsoft修复/支持，不能因Star多或底部旧maintenance文字承诺持续维护。API许可NOASSERTION保留；固定法律说明区分MIT代码与CC BY4.0文档，模型/扩展与目标服务另核。持续使用的过渡责任须由企业明确承担，不把它当新项目低风险默认。

### Q2: 从旧多Agent对话迁到新Workflow，需要保留哪些业务合约？

以真实业务任务列状态、消息、工具Schema、执行位置、终止条件、人工批准、Checkpoint和取消路径。模型客户端、消息/Session与Team/Workflow不是逐名替换；原对话状态可能由Agent持有，目标需要显式会话管理。工具循环默认、请求/响应型人审、Checkpoint恢复和多消息返回逐项测试。先只读影子运行比较结果，写动作由同一可信后端按稳定业务ID去重，并核外部真实回执；历史可加载不代表代码执行器、文件和批准仍有效。

### Q3: Studio、0.2/0.7历史、语言和目标支持矩阵有哪些误读？

固定README将Studio定位原型UI，不是自带生产身份/治理的应用；框架与Studio的作用不能混用。旧0.2、后续AgentChat/Core、.NET和第三方近名项目也不是一个兼容包。官方迁移页以Python为主，部分Provider/分布式对照带版本/计划背景，不等当前目标各语言的完整能力清单。按目标固定包重查；缺少映射不造等价API。迁移前后同任务的错误、重复、迟到批准、预算和资料范围回归，不依据框架继任宣传宣称速度或质量改善。

## 🧭 直观可视化图解

![编号式企业职责流](r63-autogen-existing-application-migration.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要仅过渡盘点与迁移，不新采用？"}
 B -->|是| C["microsoft/autogen + 受控试点"]
 B -->|否| D["比较Agent Framework migration / Existing maintained runtime / Managed business-agent service"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["存量冻结 / 实际包、部署与维护责任"]
 N1["业务盘点 / 工具、资料、状态与回执"]
 N2["目标选择 / 官方继任、已有运行时或托管"]
 N3["状态映射 / Agent历史、Session和Checkpoint"]
 N4["权限映射 / 主体、工具范围与人审"]
 N5["同任务回归 / 终止、错误、重复与预算"]
 N6["切换门禁 / 只读影子、写去重和回滚"]
 N7["退役清理 / 历史、文件、凭据与外部资源"]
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
| Frozen existing AutoGen app | 仅过渡盘点与迁移，不新采用 | 冻结依赖与外部权限，控制变更 | 企业自行明确过渡责任 | MIT代码/CC文档；API未分类 | 归档，无Microsoft持续修复承诺 |
| Agent Framework migration | 官方推荐继任与新应用底座 | 会话、Workflow、人审和客户端映射 | 目标版回归、观测与恢复 | 目标包、Provider和服务条款 | 不是重命名包或自动搬迁所有状态 |
| Existing maintained runtime | 已有框架/语言与生产流程 | 以业务合约而非历史API验收 | 复用既有应用/平台团队 | 各框架、托管与模型条款 | 没有收益不做第二次无必要重写 |
| Managed business-agent service | 标准低代码业务/连接器流程 | 身份、资料、渠道和发布迁移 | 云平台与业务治理分工 | 所选功能、模型与服务合同 | 比较交付/持续运营，不看旧榜单 |

从归档SDK迁出有一次性成本，但不能用不明维护状态节省账面费用。优先保持真实业务权限、状态和副作用合约，框架接口其次。

## 🧪 应用落地收益/TCO 与 7-Card

合成规划：每月2400项同验收支持任务；人工0.25h，现有/迁移后的完整应用均保留0.10h。过渡、回归、模型与云数额均预算，不是假定上游仍提供支持。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 2400 任务/月; $100/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工支持基线 | 0.25 | 0 | 0 | 0 | 0 | 0 | 60000.00 |
| 限时过渡情景 | 0.1 | 30 | 144 | 500 | 1100 | 0 | 29800.00 |
| 受维护目标迁移情景 | 0.1 | 20 | 264 | 550 | 1100 | 0 | 29850.00 |
| 托管业务方案情景 | 0.1 | 14 | 168 | 850 | 1100 | 700 | 29450.00 |

历史代际、工具/代码执行、状态、双跑去重、资料清理和语言适配影响迁移费用；未测质量、速度、兼容性或时延。

[7-Card 证据卡片](r63-autogen-existing-application-migration.cards.html) · [交互学习页面](r63-autogen-existing-application-migration.html) · [封存专题数据](r63-autogen-existing-application-migration.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 归档与维护公告证据固定，未知日期保留。
- [ ] 不推荐新采用，存量过渡责任明确。
- [ ] 代码、文档、扩展和模型许可分清。
- [ ] 历史代际、语言、Studio和目标包分别盘点。
- [ ] Session、Checkpoint、工具和人审合约映射。
- [ ] 默认循环、终止、错误、预算和权限回归。
- [ ] 只读影子、写去重、真实回执与回滚闭合。
- [ ] 旧执行环境、文件、凭据和托管资源退役有计划。

**公开来源**:
- [Pinned archived AutoGen notice · 8390985108cb1e3881f5f7297765758d8ad2540c](https://github.com/microsoft/autogen/blob/8390985108cb1e3881f5f7297765758d8ad2540c/README.md)
- [Official API archive observation; exact capture in local evidence JSON](https://api.github.com/repos/microsoft/autogen)
- [Fixed MIT code license](https://github.com/microsoft/autogen/blob/8390985108cb1e3881f5f7297765758d8ad2540c/LICENSE-CODE)
- [Fixed CC BY4.0 documentation license](https://github.com/microsoft/autogen/blob/8390985108cb1e3881f5f7297765758d8ad2540c/LICENSE)
- [Microsoft official Python-focused migration guidance](https://learn.microsoft.com/en-us/agent-framework/migration-guide/from-autogen/)
- [Microsoft official managed low-code alternative](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

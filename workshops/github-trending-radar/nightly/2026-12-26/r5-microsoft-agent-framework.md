# Microsoft Agent Framework企业Copilot：框架、业务函数与托管运行选型 FAQ

> 中文 | [English](r5-microsoft-agent-framework.en.md) · microsoft/agent-framework · 2026-12-26 · Round 5
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

已有Python/.NET服务、需要可编程Agent/工作流与OpenTelemetry的企业，可评估Microsoft Agent Framework；规则明确的任务先写业务函数，标准应用比较托管平台，显式AI状态也比较LangGraph。官方说明它承接AutoGen/Semantic Kernel能力，但迁移不是改包名。框架的模型/工具集成不自动提供企业权限、地域合规或完整生产运维。

场景是企业内部Copilot把知识检索、Python分析与.NET工单服务连接起来，生成建议并由业务服务执行批准动作。价值是复用服务和开发技能、减少重复集成并获得可核Trace；不是让更多Agent自治或把SDK成功返回当业务完成。先选择能产生可验业务结果的少量工具，保留现有身份、领域规则与审批。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: 什么时候选框架、普通函数、LangGraph或托管Agent？

官方指南明确：开放式对话/工具规划适合Agent，步骤确定的流程适合Workflow；能用函数解决就不必上Agent。Microsoft Agent Framework适合微软开发栈、会话/中间件/Trace与工作流整合，LangGraph适合已有状态图和Python生态，标准企业应用可优先托管。Harness是带默认规划、文件与记忆的Agent封装，不等同最小Agent或完整业务系统。不要因为AutoGen本班观测已归档就强行替换全部系统；先盘点工具、状态、测试和真实迁移收益。语言与Provider支持逐项验证，Go文档仍public preview且有不同功能缺口，不能宣称全语言同等。

### Q2: 企业前端、Agent服务、模型和业务工具怎样组成完整架构？

前端经API网关验证企业用户、租户和任务用途，Agent服务创建有范围的会话，工具调用仍在服务端验证资源和当前用户。模型Client与MCP是调用集成层，业务工具包装已有Python/.NET服务，输入、输出、并发与幂等由领域API负责。会话/记忆、Workflow checkpoint、文件存储分别治理命名空间、版本和留存；框架暂停不自动授权写入。批准服务绑定具体动作、审批人和资源版本，执行回执后才记业务完成。OpenTelemetry贯穿关联ID、工具/模型失败、重试与费用，采集正文前先去敏。运行可自管或托管，但网络、凭据、数据外发和客户SLA需要独立设计。

### Q3: 主线、发布包、实验模块与第三方工具有什么边界？

固定本班源e643cf85…与具体语言包版本，不把main新增功能或“多两行托管”当稳定包/部署验收。官方说明某些coding-agent Skill仍需main引用；AF Labs是独立实验包，不是核心生产依赖。开发期方便的凭据发现与生产身份策略不同，生产应指定合适的受控身份而非无意探测多个登录来源。第三方模型、工具和服务器有独立许可、费用与数据处理，不能因Microsoft框架就自动继承Azure合规或地域边界。框架MIT不包含托管服务SLA；本班未运行SDK、迁移系统或部署Foundry，不报告性能、报价或ROI实测。

## 🧭 直观可视化图解

![编号式企业职责流](r5-microsoft-agent-framework.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要可编程Agent/Workflow与微软开发集成？"}
 B -->|是| C["microsoft/agent-framework + 受控试点"]
 B -->|否| D["比较Plain business functions / LangGraph / Managed agent platform"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["企业Copilot / 用户、任务与现有应用"]
 N1["API身份策略 / 租户、用途、数据和预算"]
 N2["Agent/Workflow / 规划或明确执行路径"]
 N3["会话状态 / 记忆、checkpoint、文件与留存"]
 N4["模型/MCP集成 / Provider能力与最小凭据"]
 N5["业务工具API / Python/.NET、领域规则与幂等"]
 N6["独立批准 / 动作、人员、版本与事务回执"]
 N7["运行/观测 / 身份、外发、OTel、失败与TCO"]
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
| Microsoft Agent Framework | 可编程Agent/Workflow与微软开发集成 | 会话、模型、工具和业务API，中至高 | 运行/状态/版本/Trace自管或配托管 | MIT；语言包、第三方与云服务另审 | 复用开发能力收益不免生产责任 |
| Plain business functions | 确定规则与固定字段任务 | 现有服务/API，低至中 | 常规代码、状态与监控 | 企业代码与已有服务条款 | 无需模型规划，最简单路径可先行 |
| LangGraph | 显式状态化AI执行图 | 图、存储、工具与API，中至高 | checkpoint、代码与运行治理 | MIT框架；模型/部署服务另审 | 既有生态可复用，不按语言数量定价值 |
| Managed agent platform | 标准托管Agent运行与集成 | 身份、数据、模型与工具，中 | 少底座维护；业务/身份责任保留 | 商业服务；功能、区域和SLA现查 | 运行消费、支持与人工批准一起算 |

框架价值是复用可编程控制，不是自动治理。普通函数、Agent规划和明确Workflow按任务分别选择；成熟业务API/身份底座应保留，迁移靠同任务验收而非历史惯性。

## 🧪 应用落地收益/TCO 与 7-Card

合成教学情景：500项内部运营请求每月，人工基线0.2h/项，人工保留数据、工具结果、失败和独立审批。运行/模型/许可是假设，不是Microsoft/Foundry或竞品报价；同业务质量和同工具范围比较。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 500 任务/月; $80/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工运营基线 | 0.2 | 0 | 0 | 0 | 0 | 0 | 8000.00 |
| MAF受控Agent情景 | 0.09 | 12 | 80 | 200 | 400 | 0 | 5693.33 |
| LangGraph自管情景 | 0.09 | 12 | 80 | 200 | 400 | 0 | 5693.33 |
| 标准托管Agent情景 | 0.09 | 5 | 40 | 250 | 400 | 400 | 5316.67 |

需补实际错选工具、会话存储、Token、网络、身份与支持；能用确定函数的任务不应付Agent复杂度成本。未运行任何框架或云服务，不测ROI。

[7-Card 证据卡片](r5-microsoft-agent-framework.cards.html) · [交互学习页面](r5-microsoft-agent-framework.html) · [封存专题数据](r5-microsoft-agent-framework.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 先区分确定函数、开放Agent与明确Workflow，不先堆模型。
- [ ] 语言、Provider、稳定包与main/实验功能逐项固定核查。
- [ ] 真实用户与租户资源权限在服务端每工具重新验证。
- [ ] 会话、记忆、checkpoint和文件留存/命名空间隔离。
- [ ] 业务API控制领域规则、并发、幂等和真实事务结果。
- [ ] 独立审批绑定动作/资源版本，暂停/恢复不替代许可。
- [ ] 第三方数据、费用、地域与许可单独检查，OTel去敏。
- [ ] 同任务质量验证迁移收益、返工、运行和完整TCO。

**公开来源**:
- [Pinned MAF README · e643cf85e1feca440ffecc48569489da0855e018](https://github.com/microsoft/agent-framework/blob/e643cf85e1feca440ffecc48569489da0855e018/README.md)
- [Official agents/workflows/harness and language boundaries](https://learn.microsoft.com/agent-framework/overview/agent-framework-overview)
- [Official migration guidance](https://learn.microsoft.com/agent-framework/migration-guide/from-autogen)
- [Pinned transparency and third-party responsibilities](https://github.com/microsoft/agent-framework/blob/e643cf85e1feca440ffecc48569489da0855e018/TRANSPARENCY_FAQ.md)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

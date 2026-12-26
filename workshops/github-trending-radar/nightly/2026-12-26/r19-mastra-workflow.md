# Mastra企业TypeScript流程：持久暂停、业务审批与托管Runner选型 FAQ

> 中文 | [English](r19-mastra-workflow.en.md) · mastra-ai/mastra · 2026-12-26 · Round 19
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

已有TypeScript/Node产品，需要明确步骤、Agent工具、暂停恢复和应用集成时，可评估Mastra；模型/流式接线可用AI SDK，跨服务长期业务可靠性比较Temporal，标准连接器流程先用n8n/托管。框架快照保存执行状态，不替代用户身份、业务版本、批准有效期和幂等事务。

场景是B2B业务服务接收资料、查企业记录、生成建议、等待负责人审核并更新状态，减少跨页面/服务手工搬运与丢失上下文。价值是同质量处理周转、显式失败和可审阅结果；固定规则用函数更简单，不把每一步都交给模型。业务系统继续负责真实资源与事务。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: Mastra、AI SDK、Temporal与n8n怎么比较？

Mastra把Agent、Workflow、记忆与观测组合到TypeScript应用，适合愿意维护显式步骤与存储的开发团队。AI SDK侧重模型/工具/流式集成，复杂业务状态仍需另设计；Temporal侧重跨服务持久执行，n8n侧重连接器固定流程，不能按同层特性数量排名。Mastra默认运行引擎和托管Workflow Runner是不同选择，托管能减少部分底座维护但不免授权/验收。先选择确定函数、明确Workflow或开放Agent，再看现有代码与运维能力。

### Q2: 企业状态、Storage、回调和业务写入怎样端到端集成？

用户从企业身份/API进入，Workflow的步骤输入/输出和恢复数据按本地Schema与领域规则验证；真实资源权限在服务端重验。持久Storage保存Run/Step快照、记忆、Trace和任务，每类数据有用户/租户范围、版本、留存与备份。外部回调/人工批准绑定具体运行、动作摘要、资源版本、审批人和有效期，恢复仍核条件，不把approved布尔值当权限。业务API执行并发/幂等与事务回执，暂停、失败、重试和取消不默认为完成；前端只呈现授权状态，日志/模型上下文去敏。

### Q3: 内存Storage、快照兼容、EE与生产运维有哪些边界？

官方文档说默认内存Store适合测试，退出会丢数据；跨重启/进程持久性要配置适配器，适配器支持的记忆、Workflow、观测等数据域也可能不同。快照恢复需要明确Run/Step和版本兼容，不能由一个本地示例推断多实例/长期SLA。源码核心Apache-2.0，EE目录有Enterprise许可，生产使用与开发测试权利分开；模型、Runner和第三方工具也各有条款。当前固定源e6a699d3…，本班未运行Mastra/Runner、创建业务任务或测模型，不报告延迟、可靠性、报价或ROI。

## 🧭 直观可视化图解

![编号式企业职责流](r19-mastra-workflow.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要TypeScript Agent/Workflow/状态整合？"}
 B -->|是| C["mastra-ai/mastra + 受控试点"]
 B -->|否| D["比较AI SDK / Temporal / n8n / managed business workflow"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["企业应用 / 用户、资料、任务与用途"]
 N1["身份/API策略 / 租户、资源与预算"]
 N2["Mastra Workflow / 明确步骤、函数与受控Agent"]
 N3["Storage状态 / Run/Step、记忆、Trace与留存"]
 N4["回调/批准 / 人员、动作、版本与有效期"]
 N5["业务API / 真实权限、并发、幂等与事务"]
 N6["前端结果 / 授权状态、失败、暂停与恢复"]
 N7["运营验收 / 备份、版本、模型消费与全TCO"]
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
| Mastra | TypeScript Agent/Workflow/状态整合 | 步骤、存储、工具与API，中至高 | 版本、Storage、运行与领域规则 | 核心Apache；EE/Runner/模型另审 | 应用复用收益须覆盖状态/运营成本 |
| AI SDK | 模型/工具/流式应用接线 | Provider、工具、UI与API，中 | 本地验证、版本和业务状态另负责 | Apache代码；Gateway/模型另审 | 不自动替代持久业务流程 |
| Temporal | 跨服务长期业务持久执行 | Workflow、Activity与Worker，高 | 运行/Cloud与确定性/版本治理 | 框架/Cloud/业务服务条款 | 可靠性工程与业务事务责任一起算 |
| n8n / managed business workflow | 标准连接器、步骤与人工流程 | 现有连接器、身份与许可，中 | 自管/托管，领域授权仍负责 | 具体平台/连接器/模型条款 | 标准任务少代码，消费和人工不免 |

应用框架让步骤和状态更一致，但快照不是业务授权或事务保证。选最少必要组件，明确Storage、回调、批准与真实业务API的责任，长期价值要用同任务质量和运营成本证明。

## 🧪 应用落地收益/TCO 与 7-Card

合成教学情景：500项同资料/权限/状态与审批验收的B2B流程每月，人工基线0.2h/项；人工保留字段、恢复、失败与业务复核。费用是假设，不是Mastra/Runner/云报价。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 500 任务/月; $80/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工业务流程基线 | 0.2 | 0 | 0 | 0 | 0 | 0 | 8000.00 |
| Mastra受控流程情景 | 0.09 | 12 | 80 | 200 | 400 | 0 | 5693.33 |
| 自写持久流程情景 | 0.09 | 16 | 120 | 200 | 400 | 0 | 6280.00 |
| 标准托管流程情景 | 0.09 | 5 | 40 | 300 | 400 | 400 | 5366.67 |

需补实际错状态、存储/快照、回调、Token、EE/Runner、备份和支持；不计所有恢复为成功，未运行框架或测ROI。

[7-Card 证据卡片](r19-mastra-workflow.cards.html) · [交互学习页面](r19-mastra-workflow.html) · [封存专题数据](r19-mastra-workflow.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 先区分确定函数、明确Workflow与开放Agent任务。
- [ ] 持久Storage适配器、数据域、用户/租户与留存核查。
- [ ] Run/Step、输入/输出/恢复Schema和版本兼容明确。
- [ ] 回调/批准绑定人员、动作、资源版本与有效期。
- [ ] 恢复后重验授权，业务API执行并发/幂等与回执。
- [ ] 内存测试、分布运行、快照备份与长期SLA分开验收。
- [ ] Apache/EE、Runner、模型与第三方许可各自核查。
- [ ] 同质量比较恢复、失败、消费、人工与完整TCO。

**公开来源**:
- [Pinned Mastra README · e6a699d373f680dbc07f0c46c717f721b1517555](https://github.com/mastra-ai/mastra/blob/e6a699d373f680dbc07f0c46c717f721b1517555/README.md)
- [Official workflow/built-in-versus-managed runner boundaries](https://mastra.ai/docs/workflows/overview)
- [Official suspend/resume/snapshot semantics](https://mastra.ai/docs/workflows/suspend-and-resume)
- [Official memory-versus-persistent/domain storage](https://mastra.ai/docs/storage)
- [Pinned core/enterprise license mapping](https://github.com/mastra-ai/mastra/blob/e6a699d373f680dbc07f0c46c717f721b1517555/LICENSE.md)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

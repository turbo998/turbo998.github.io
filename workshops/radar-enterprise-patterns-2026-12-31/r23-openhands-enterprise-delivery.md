# OpenHands企业研发效能：Canvas、执行后端、沙箱与托管选型FAQ

> 中文 | [English](r23-openhands-enterprise-delivery.en.md) · OpenHands/OpenHands · 2026-12-31 · Round 23
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

企业希望把编程Agent融入受控研发工作流，可评估OpenHands当前Agent Canvas、Software Agent SDK/Agent Server与企业/Cloud产品，但必须分层选型。控制界面、Agent执行、自动化调度和代码沙箱不是同一组件；后端在哪里、能读写哪些仓库/文件、使用哪些模型与凭据，比能否打开聊天页更重要。

团队可以将重复维护、小功能和测试补充交给Agent形成候选Patch，再由工程师审查和CI验收。价值在于减少等待和机械编码，但不能把生成代码、测试进程退出或Agent宣告完成当作合并/上线批准；代码质量、依赖、许可、回归和运维风险要按企业标准单独评审。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: OpenHands Canvas、SDK、Cloud/Enterprise和现有Copilot怎么选？

Canvas偏面向人的工作台，SDK/Agent Server适合嵌入自有开发平台，Automation Server负责何时派工；不要把一个仓库当整个产品全部实现。Cloud减少执行设施搭建，Enterprise提供不同组织治理和部署责任，需核合同。已有GitHub Copilot或IDE/CI平台时，先比较仓库权限、环境、任务连续性、支持和全成本；托管服务也有计划/组织策略限制，不能直接把所有工作区能力互相外推。

### Q2: 企业代码、模型、执行后端和发布怎样形成端到端边界？

入口先明确仓库/分支、任务范围、可用网络和预算，给Agent独立工作区与最少文件/凭据，不在共享开发机上默认开放全部目录。Docker/VM/Cloud只是不同执行选择，实际挂载、进程身份、网络和远程工具决定隔离。模型出站与代码/对话存储分别审查，后台自动化和人工会话也要各自限权。候选Patch先跑真实测试与审查，再由有权限的流程合并部署；推送、PR和生产操作不能由普通任务描述自动获得授权。

### Q3: 当前产品边界、迁移和数据有哪些限制？

固定源0451ea0a…属于当前Canvas仓库，官方把SDK、Agent Server、Automation和历史legacy放在不同仓库，旧CLI/旧GUI不能直接当当前部署指南。Enterprise当前文档区分单机Compose试用与Kubernetes生产，并明确两者会话/自动化/用户/设置迁移尚无官方支持路径，不能把PoC上线当无缝升级。MIT主仓不覆盖所有仓库和商业功能，分别核版本与许可。模型/运行性能和SWE-bench宣传未复现，本报告不引用分数。本研究没有安装或运行任何编程Agent。

## 🧭 直观可视化图解

![编号式企业职责流](r23-openhands-enterprise-delivery.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要编程Agent工作台与后端选择？"}
 B -->|是| C["OpenHands/OpenHands + 受控试点"]
 B -->|否| D["比较Software Agent SDK / Server / OpenHands Cloud / Enterprise / Existing Copilot / CI"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["研发任务 / 仓库、分支、范围和验收标准"]
 N1["企业入口 / 真实开发者、策略和预算"]
 N2["Canvas/调度 / 人工会话或受限自动派工"]
 N3["执行后端 / Agent Server与明确工作区"]
 N4["沙箱/模型 / 挂载、凭据、网络与出站"]
 N5["候选变更 / Patch、依赖、测试与证据"]
 N6["正式交付 / 人审、授权合并和部署"]
 N7["运营与采购 / 数据、维护、产品版本和TCO"]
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
| OpenHands Agent Canvas | 编程Agent工作台与后端选择 | 工作区、模型、执行后端与策略，中 | 实际后端、存储和权限治理 | 固定主仓MIT；组件另核 | 界面易用不免执行环境运营 |
| Software Agent SDK / Server | 自有研发平台中的Agent执行 | 工具、环境、身份、队列及UI，高 | 平台工程、版本与运行值守 | 对应仓库/SDK及依赖条款 | 自由度高，集成责任完整 |
| OpenHands Cloud / Enterprise | 托管或企业自有基础设施产品 | 组织、SSO、仓库、网络和合同，中高 | 按产品/部署分工，PoC与生产不同 | 商业功能、模型与基础设施条款 | 支持、治理与迁移成本一起核 |
| Existing Copilot / CI | 现有IDE或GitHub等研发流程 | 仓库/任务/环境和策略，依现状 | 复用既有团队与托管责任 | 计划、组织和模型服务条款 | 先比较现有投资和真实缺口 |

编程Agent平台的选择是研发控制面、执行环境和代码交付责任的选择，不是排行榜分数选择。标准流程先复用，特定环境/治理需求才自建或采购新平台。

## 🧪 应用落地收益/TCO 与 7-Card

合成规划：300项同审查/回归验收的维护任务/月；人工0.80h，Agent辅助仍保留0.35h。计算、模型和许可均为预算假设，不是OpenHands/Copilot报价或真实生产效率。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 300 任务/月; $100/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工维护基线 | 0.8 | 0 | 0 | 0 | 0 | 0 | 24000.00 |
| 受控自建Agent情景 | 0.35 | 20 | 180 | 450 | 900 | 0 | 15350.00 |
| 托管/受支持产品情景 | 0.35 | 8 | 96 | 650 | 900 | 700 | 14350.00 |
| 现有IDE/CI复用情景 | 0.45 | 8 | 72 | 200 | 700 | 400 | 16200.00 |

线性拐点未含仓库复杂度、失败尝试、审查、依赖、模型Token、沙箱资源、迁移和支持；未测代码成功率、SWE-bench或延迟。

[7-Card 证据卡片](r23-openhands-enterprise-delivery.cards.html) · [交互学习页面](r23-openhands-enterprise-delivery.html) · [封存专题数据](r23-openhands-enterprise-delivery.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 仓库、分支、任务和验收范围明确。
- [ ] Canvas、执行、调度和沙箱责任分开。
- [ ] 工作区、凭据、网络和模型出站最小化。
- [ ] 后台派工不自动获得push/PR/生产授权。
- [ ] 候选代码经过真实测试、审查和依赖检查。
- [ ] 历史产品、当前组件和商业许可分别核。
- [ ] PoC到生产的数据/身份迁移和回滚验证。
- [ ] 同质量核审查、失败尝试和完整TCO。

**公开来源**:
- [Pinned OpenHands source · 0451ea0a9d616bdd23297fc439e4b4eed999dc8a](https://github.com/OpenHands/OpenHands/blob/0451ea0a9d616bdd23297fc439e4b4eed999dc8a/README.md)
- [Official product and repository boundaries](https://docs.openhands.dev/overview/introduction)
- [Canvas backend, workspace and trust boundary](https://docs.openhands.dev/openhands/usage/agent-canvas/overview.md)
- [Enterprise trial/production and migration limitations](https://docs.openhands.dev/enterprise/overview.md)
- [Pinned self-host responsibility guidance](https://github.com/OpenHands/OpenHands/blob/0451ea0a9d616bdd23297fc439e4b4eed999dc8a/docs/SELF_HOSTING.md)
- [GitHub current cloud/client/session/environment distinctions](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

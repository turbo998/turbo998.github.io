# Orca日徽标榜首企业专题：跨渠道研发任务、主机权限与独立审批 FAQ

> 中文 | [English](r13-orca-team-governance.en.md) · stablyai/orca · 2026-12-26 · Round 13
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

企业研发团队需要自有主机、多Agent工作树和跨渠道接续，可受控评估Orca；标准GitHub任务委派先比较托管Coding Agent，单后端会话可用更小工作台。它是本班筛选15项中来源日徽标榜首，不是质量/生产成熟度认证。关键选型门槛是请求者、工具凭据持有者和独立审批人的分离，而不是Bot数量。

场景是研发负责人从GitHub、Slack或调度任务接收CI调查，Bot在隔离工作树中起草变更、输出证据并等待独立评审。价值是减少任务切换、共享主检出冲突和重复调查，提升可审阅交付周转；不把外部评论、模型自信或默认Full access当合并批准。代码与工具权限仍按企业仓库/主机/用户政策执行。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: Orca、自管会话工作台和GitHub托管Agent怎么选？

Orca官方文档把Bot放在一个选定主机上，用该主机已登录Agent处理聊天、外部渠道和调度任务，代码工作交给独立工作树Worker。需要控制主机、多个Agent与远程接续时值得试点；标准仓库任务且不愿维护运行环境，先比较托管Agent；单后端会话不必上完整Bot/连接器层。比较实际入口、数据与运行责任，不把桌面工作台和编排SDK当同一层。日徽标只说明这次来源采样热度，不能证明企业治理或ROI。

### Q2: 请求、事件、Webhook、主机和审批怎样构成端到端架构？

上游企业身份和任务策略限制仓库、主机、允许动作与数据，Orca入口/连接器再按各自规则处理，不能宣称产品自动提供企业IdP。官方Who can ask对白名单请求做检查，但获准请求使用Bot所有者的访问，而且请求者可审批；真正职责分离要有独立评审/业务控制。事件自动化和Webhook是另一入口，不能靠删除请求白名单关闭；Webhook需签名秘密、保密URL与重放/幂等治理。Agent/Worker工作树分离变更，不分离主机凭据、网络与模型外发。独立审批绑定动作/版本/人员，实际Git或业务回执后记完成；失败、暂停、取消和重连保留审计。

### Q3: 默认权限、Cloud数据、记忆与撤权有哪些实际边界？

官方文档说默认聊天权限Full access，新Bot可能继承；需要审核应选支持审批的Agent并改新会话模式，旧会话不会自动改变。“谁请求谁可批准”不是独立审批者。Slack/GitHub/Linear和Webhook通过Orca Cloud，部分内容会暂存，Webhook正文可保留至7天；本机记忆不等于所有数据本地。停Bot不删除历史/记忆，移除请求者不停止事件/Webhook，需分别暂停或撤回连接。记忆与外部文本是数据，不应成为新权限；平台/Agent重启持续行为也有差异。本班固定源56c148a…，未部署Bot、改仓库或测模型，不把MIT、热度或文档规则当生产安全/SLA。

## 🧭 直观可视化图解

![编号式企业职责流](r13-orca-team-governance.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要自有主机多Agent/Bot工作台？"}
 B -->|是| C["stablyai/orca + 受控试点"]
 B -->|否| D["比较t3code / Pi Web / GitHub managed coding agent / Existing CI / deterministic automation"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["企业任务 / 请求者、仓库、数据与目的"]
 N1["入口策略 / 聊天、事件、Webhook分别批准"]
 N2["连接控制面 / Orca Cloud与渠道范围"]
 N3["Bot主机 / 所有者凭据、Agent与运行权限"]
 N4["Worker工作树 / 独立变更、工具和失败"]
 N5["模型/数据 / 最小资料、网络和留存"]
 N6["独立评审 / 人员、动作、版本与合并批准"]
 N7["结果回执 / 事件幂等、撤权、审计与TCO"]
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
| Orca | 自有主机多Agent/Bot工作台 | 主机、Agent、渠道和治理，中至高 | 主机、凭据、连接与会话自负 | MIT代码；Agent订阅/渠道/Cloud条款 | 协作收益要覆盖主机/审批与数据治理 |
| t3code / Pi Web | 研发会话、Diff与接续工作台 | 服务、Agent与项目权限，中 | 状态、登录和运行自行负责 | 具体项目与模型/工具许可 | 较小入口面，按实际后端/主机比较 |
| GitHub managed coding agent | 标准仓库任务委派与评审 | 身份、仓库和任务，低至中 | 托管执行；评审与合并仍自负 | 商业服务；账户、消费与功能现查 | 少主机运维但不免授权/人工审阅 |
| Existing CI / deterministic automation | 固定检查、告警与明确动作 | 已有CI/规则与身份，低至中 | 常规流水线、凭据与日志治理 | CI、业务系统和仓库政策 | 不需模型规划时优先最简单组件 |

Orca提高任务可见性和自有运行灵活性，但多入口与所有者凭据共享需要独立治理。工作树、请求白名单、Agent审批与企业职责分离各管不同问题，不能互相替代。

## 🧪 应用落地收益/TCO 与 7-Card

合成教学情景：400个同仓库/质量/独立评审的研发调查任务每月，人工基线0.3h/项；人工保留证据、权限、失败与合并审阅。费用是假设，不是Orca/Agent订阅/GitHub报价，日徽标不作为收益输入。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 400 任务/月; $80/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工研发调查基线 | 0.3 | 0 | 0 | 0 | 0 | 0 | 9600.00 |
| Orca受控团队情景 | 0.16 | 12 | 80 | 200 | 700 | 0 | 7513.33 |
| 自管会话工作台情景 | 0.16 | 10 | 60 | 150 | 700 | 0 | 7170.00 |
| 标准托管Agent情景 | 0.16 | 4 | 32 | 0 | 700 | 400 | 6753.33 |

需补实际退回、主机、模型Token/订阅、渠道/Cloud、留存、网络和支持；不自动算全任务合格，未运行产品或测ROI。

[7-Card 证据卡片](r13-orca-team-governance.cards.html) · [交互学习页面](r13-orca-team-governance.html) · [封存专题数据](r13-orca-team-governance.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 明确仓库/主机/数据任务，不因榜首热度放宽权限。
- [ ] 请求者、工具凭据所有者和独立审批人分离。
- [ ] 聊天白名单、事件和Webhook入口各自批准/暂停。
- [ ] Webhook签名/URL保密、幂等和重放治理明确。
- [ ] 新旧会话审批模式分别核，工作树不当凭据隔离。
- [ ] Cloud/模型/渠道数据、记忆和留存逐流核查。
- [ ] 真实变更/合并回执与撤权验证，不以状态或自信完成。
- [ ] 同质量比较返工、主机、订阅、审阅与完整TCO。

**公开来源**:
- [Pinned Orca README · 56c148a34e7b9682a957cdde690dc32dbc8d6101](https://github.com/stablyai/orca/blob/56c148a34e7b9682a957cdde690dc32dbc8d6101/README.md)
- [Official bot/worker/runtime quickstart](https://orca.dev/docs/bots)
- [Official requester/approval/event/webhook and data boundaries](https://orca.dev/docs/bots/security)
- [Captured daily-badge source; not global quality or rolling24h](https://github.com/trending/typescript?since=daily)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

# T3 Code企业研发工作台：远程身份、MCP与Agent选型 FAQ

> 中文 | [English](r31-t3code-remote-workbench.en.md) · pingdotgg/t3code · 2026-12-26 · Round 31
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

企业开发团队需要复用已授权Agent CLI、统一线程/工作树与跨设备审阅，可评估T3 Code；团队托管/审批比较Orca或托管Coding Agent，固定自动化直接CLI/CI。Host、远程传输、外部MCP、Provider与Git操作各有身份/权限责任，MIT代码不等于品牌许可，订阅复用不等于无限免费推理。

场景是研发人员在受控主机运行代码Agent，通过手机/浏览器查看进展、回答问题和审阅diff，减少切换机器与失去执行上下文。价值是同代码权限/审阅/回执下更顺畅接续，不是让远程客户端或外部Agent直接获得宽权限主机控制；主机必须可用且任务可追踪。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: T3 Code、Orca、原生CLI与托管Coding Agent怎么选？

T3 Code复用已登录Provider，给线程、工作树、Git审阅与多端接续统一界面，适合愿意维护Host/CLI/设备权限的团队。Orca可比较团队远程工作台和审批，托管Coding Agent减少部分运行底座，但源码、Secrets与任务权限仍负责；原生CLI/CI适合明确自动化。不要将工作台、模型订阅和企业治理混为一层，也不按“支持所有Agent”宣传假定Provider/模型能力相同。优先现有身份、代码隔离、审阅和Host运维能力。

### Q2: 远程设备、Host、Provider、工作树与外部MCP如何集成？

企业设备通过批准的传输/配对进入Host，账户、设备批准和撤销与网络可达分开；Host上的Provider CLI持有真实代码/工具权限，工作树隔离文件不隔离全部凭据/共享服务。线程绑定项目、仓库、base/head、工具范围和预算，Git提交/推送/PR按独立批准与实际回执。外部MCP以OAuth/允许模式核身份，Read only只读，启动/停止任务按明确权限；跨Host链接不能当权限转授或无限链式委托。浏览器预览/端口转发、附件、终端和秘密逐入口治理，失败/中断先查原线程与版本，不重发副作用。

### Q3: 设备默认、路由依赖、Host寿命与商标有哪些边界？

当前远程文档说同T3 Connect账号设备默认可连接，可打开新设备审批；LAN/Tailscale路由若由Connect发现仍可能依赖其认证，真正独立配对要另做，不能把链路切换当身份灾备。Host睡眠/关闭最后窗口会影响运行，托盘/后台服务与通知应按版本明确。外部MCP有只读/监督/完整权限，部分内部线程工具外部不能用；模型切换也不等于旧授权自动延续。MIT只覆盖代码，公开Fork须替换T3名称/Logo等品牌。日徽标+1263为封存口径，24h unknown；固定源e2183789…，未安装/配对/联网Agent或测SLA/费用/ROI。

## 🧭 直观可视化图解

![编号式企业职责流](r31-t3code-remote-workbench.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要本机/远程多Provider研发工作台？"}
 B -->|是| C["pingdotgg/t3code + 受控试点"]
 B -->|否| D["比较Orca workbench / Native CLI / CI automation / Managed coding agent"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["企业设备 / 账户、配对、新设备批准与撤销"]
 N1["传输边界 / LAN、私网、Connect与独立身份"]
 N2["Host运行 / 生命周期、CLI、工具与凭据"]
 N3["线程/工作树 / 项目、仓库、版本与任务范围"]
 N4["Provider/模型 / 原订阅、预算与执行权限"]
 N5["外部MCP/预览 / OAuth、允许模式与端口"]
 N6["独立Git审阅 / diff、批准、推送与PR回执"]
 N7["运营验收 / 中断、数据、品牌与全TCO"]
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
| T3 Code | 本机/远程多Provider研发工作台 | Host、CLI、身份、设备与项目，中 | 运行、凭据、MCP/预览与Git权限 | MIT代码；品牌/Provider另审 | 接续收益换Host/设备运维 |
| Orca workbench | 研发任务、远程接续与团队审阅 | 团队、来源、模型与权限，中 | 审批者、Host/Cloud与会话边界 | 代码/服务/模型条款分开 | 托管便利与留存/真实权限一起算 |
| Native CLI / CI automation | 明确研发任务和确定自动化 | 现有CLI、Runner、代码与Secrets，低至中 | 运行、权限、输出与任务回执 | 工具/订阅/模型/代码条款 | 少工作台，接续/审阅另做 |
| Managed coding agent | 托管任务与代码平台集成 | 仓库、任务、身份与模型，中 | 少底座维护，源码/Secrets与准入保留 | 商业服务；权限/数据/额度现查 | 消费、审阅、支持与人工全算 |

统一工作台能改善接续，但也集中Host、代码、凭据与外部入口。设备/网络/Provider权限分别治理，关键Git副作用独立审阅，不能用私网、工作树或模型切换当自动隔离。

## 🧪 应用落地收益/TCO 与 7-Card

合成教学情景：300项同代码/设备/任务范围/审阅回执验收的研发接续每月，人工基线0.2h/项；人工保留diff、Host、权限和失败复核。USD是假设，不是T3/订阅/Cloud报价。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 300 任务/月; $80/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工研发接续基线 | 0.2 | 0 | 0 | 0 | 0 | 0 | 4800.00 |
| T3受控工作台情景 | 0.1 | 8 | 40 | 200 | 350 | 0 | 3856.67 |
| 原生CLI/CI情景 | 0.1 | 6 | 40 | 150 | 350 | 0 | 3646.67 |
| 托管研发任务情景 | 0.1 | 4 | 30 | 300 | 350 | 300 | 3870.00 |

需补实际断连/重复任务、Host、Provider消费、设备/预览与支持；不计所有接续合格，未运行工作台或测ROI。

[7-Card 证据卡片](r31-t3code-remote-workbench.cards.html) · [交互学习页面](r31-t3code-remote-workbench.html) · [封存专题数据](r31-t3code-remote-workbench.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] Host账户、设备批准、配对与撤销独立核查。
- [ ] 网络可达/路由与Connect身份依赖分开。
- [ ] 工作树不当凭据隔离，项目/线程/仓库范围明确。
- [ ] Provider、模型切换、订阅与实际执行权限核验。
- [ ] 外部MCP模式、链接、预览/端口转发逐入口治理。
- [ ] Host寿命、中断、原任务查询和副作用回执明确。
- [ ] Git提交/推送/PR与公开Fork品牌独立审阅。
- [ ] 同质量比较重复任务、模型、Host、人工与全TCO。

**公开来源**:
- [Pinned T3 Code README · e2183789b2eafa3c66846655a812b8b095c10996](https://github.com/pingdotgg/t3code/blob/e2183789b2eafa3c66846655a812b8b095c10996/README.md)
- [Pinned remote routes, device approval and host lifetime](https://github.com/pingdotgg/t3code/blob/e2183789b2eafa3c66846655a812b8b095c10996/docs/user/remote-access.md)
- [Pinned outside-agent OAuth/modes and tool limits](https://github.com/pingdotgg/t3code/blob/e2183789b2eafa3c66846655a812b8b095c10996/docs/user/outside-agents.md)
- [Pinned MIT source license; trademarks separately governed](https://github.com/pingdotgg/t3code/blob/e2183789b2eafa3c66846655a812b8b095c10996/LICENSE)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

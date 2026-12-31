# NocoBase企业业务应用：版本、权限、交付许可与Power Apps选型FAQ

> 中文 | [English](r2-nocobase-business-app.en.md) · nocobase/nocobase · 2026-12-31 · Round 2
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

企业要在自有数据和可编辑代码上搭工单、合同或采购应用，可评估NocoBase；已有Dataverse和Power Platform治理时，先比较Power Apps复用。当前默认分支是v3、近期v3发布标记Beta，不应把v2稳定版和v3新能力混为一谈。NocoBase 3是带额外限制的定制许可，不能简单标注纯Apache或默认允许开发平台SaaS。

采购申请应用可让AI整理条款、补充字段、解释异常，把发起、审批、文件和订单关联起来。价值来自减少表单与后台重复开发，并保留人员/部门/记录/字段的一致权限，不是让模型替采购负责人批准。客户必须分别验收开发Agent改代码的权限，以及线上业务Agent读取/写入实际记录的权限。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: NocoBase、Appsmith、自写应用和Power Apps怎么选？

NocoBase面向完整业务应用底座，适合愿意维护代码、数据模型与部署的团队。Appsmith更偏通过控件、数据源、查询和JavaScript快速搭内部界面，复杂业务权限仍需按后端契约设计。Power Apps模型驱动应用围绕Dataverse表、关系、表单、视图和安全角色，已有该数据底座与治理能力时能减少重建。自写React/API适合高度差异化体验，但身份、审批、审计和运营不能漏算。先定主数据、角色、发布路径及交付许可，不按功能总数排名。

### Q2: 人员、API key、业务Agent和Coding Agent如何分层？

以企业IdP确认人员和组织，应用服务在API及数据库查询层实施操作、行和字段权限。当前v3文档说明个人key受本人权限与所选scope共同约束，系统key有专用权限集；业务Agent继承发起人的业务权限，humanOnly操作阻止key及Agent执行。多角色可能扩大范围，restriction是硬上限；隐藏菜单不是撤销API访问。Coding Agent运行在连接的开发环境，需要单独限制代码仓、测试、数据和发布权限。AI生成草稿、人审、实际后端写入与回执分别验收。

### Q3: 当前版本与许可证有哪些不能跳过的门禁？

本次固定v3源9fdd95ed…；发布API中nocobase-v3-beta/2026-12-30.1明确prerelease=true，v2.2.67是另一版本线。默认分支和网页功能不代表生产验收。v3定制许可在Apache基础上添加品牌展示、公共开发平台SaaS/PaaS和某些扩展发布限制，商业版也不是无限制开发平台转售许可。交付具体客户业务应用与向公众提供开发平台是不同模式，应由法务按条文和商业合同判断。Windows开发文档要求WSL；这里只研究选型，未安装、迁移或验证权限隔离。

## 🧭 直观可视化图解

![编号式企业职责流](r2-nocobase-business-app.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要可编辑业务应用及内嵌Agent？"}
 B -->|是| C["nocobase/nocobase + 受控试点"]
 B -->|否| D["比较Appsmith / Power Apps model-driven / Custom React + API"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["客户入口 / 人员、组织、业务请求"]
 N1["身份/网关 / 登录、范围与受控连接"]
 N2["业务应用 / 表单、记录、流程与文件"]
 N3["服务端权限 / 操作、行、字段与硬上限"]
 N4["业务Agent / 最少数据、草稿与明确提议"]
 N5["人审与写入 / 版本、操作键与回执"]
 N6["开发控制面 / 代码审查、测试与发布"]
 N7["运营与法务 / 版本、许可、备份与TCO"]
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
| NocoBase 3 | 可编辑业务应用及内嵌Agent | 数据模型、角色、插件与发布，中高 | 自有应用、DB、版本与备份 | 定制NocoBase许可，附加限制 | 复用底座，保留运维/法务/版本成本 |
| Appsmith | 数据库/API上的内部工具界面 | 控件、查询、JS和后端权限，中 | Cloud或自托管，应用逻辑保留 | 核心Apache；商业功能另审 | 界面交付快不等于业务底座全包 |
| Power Apps model-driven | Dataverse数据密集业务应用 | 数据迁移、角色、连接与ALM，中 | 平台托管，环境与治理仍负责 | Microsoft服务/许可与连接器另核 | 已有平台与许可可复用时优先比较 |
| Custom React + API | 高度差异化界面与业务契约 | 身份、流程、数据与UI全部设计，高 | 完整应用值守、测试与升级 | 各库、模型、数据及服务分开审 | 自由度最高，底座不免费 |

先固定版本线、权限语义、交付商业模式和主数据，再决定平台。网页列出的企业功能不等于当前版本/当前edition全部可用，更不等于已经验收。

## 🧪 应用落地收益/TCO 与 7-Card

合成教学情景：800个同权限/审批/数据质量验收的业务请求/月。人工0.18h/项；复用NocoBase保留0.07h/项。以下license只是预算占位，不引用任何edition价格，也不把免费社区许可当零运维。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 800 任务/月; $70/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工/分散表单基线 | 0.18 | 0 | 0 | 0 | 0 | 0 | 10080.00 |
| NocoBase复用情景 | 0.07 | 14 | 144 | 220 | 280 | 0 | 6240.00 |
| 托管业务平台情景 | 0.07 | 6 | 84 | 200 | 280 | 650 | 5960.00 |
| 自写全栈情景 | 0.07 | 22 | 240 | 200 | 280 | 0 | 7340.00 |

拐点仅在固定费用和同质量成立；应补数据迁移、商业edition报价/续维、模型、连接器、身份、备份和升级。未实测节省工时、权限或迁移。

[7-Card 证据卡片](r2-nocobase-business-app.cards.html) · [交互学习页面](r2-nocobase-business-app.html) · [封存专题数据](r2-nocobase-business-app.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 固定v2/v3、发布状态与实际edition。
- [ ] 把自有业务应用交付与公共开发平台区分。
- [ ] 法务核定制许可、品牌与扩展限制。
- [ ] 人员、个人key、系统key与Agent分别验权。
- [ ] 服务端操作、行、字段及restriction保持一致。
- [ ] Coding Agent不自动持有生产数据或发布权。
- [ ] 真实迁移、备份恢复与回滚演练通过。
- [ ] 同质量核模型、身份、人工与完整TCO。

**公开来源**:
- [Pinned NocoBase v3 README · 9fdd95ed5788da5684c374a077f277834639b907](https://github.com/nocobase/nocobase/blob/9fdd95ed5788da5684c374a077f277834639b907/README.md)
- [Pinned NocoBase 3 custom license](https://github.com/nocobase/nocobase/blob/9fdd95ed5788da5684c374a077f277834639b907/LICENSE.txt)
- [NocoBase v3 beta release · prerelease=true](https://github.com/nocobase/nocobase/releases/tag/nocobase-v3-beta/2026-12-30.1)
- [NocoBase unified server permission model](https://docs.nocobase.com/manual/foundation/roles-and-permissions/)
- [NocoBase business versus coding agents](https://docs.nocobase.com/manual/foundation/business-agents/)
- [Current edition boundaries, not measured TCO](https://www.nocobase.com/pricing/)
- [Appsmith official internal-app overview](https://docs.appsmith.com/)
- [Pinned Appsmith Apache project source · 49f658df9f80aadf0504e48ee978e02009bf69a7](https://github.com/appsmithorg/appsmith/blob/49f658df9f80aadf0504e48ee978e02009bf69a7/LICENSE)
- [Microsoft Learn · Power Apps model-driven applications](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-driven-app-overview)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

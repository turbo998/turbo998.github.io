# Horizon企业AI情报简报：来源、评分、发布与托管方案选型 FAQ

> 中文 | [English](r9-horizon-intelligence.en.md) · Thysrael/Horizon · 2026-12-26 · Round 9
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

企业架构师/产品团队需要聚合多来源、按领域筛选去重并形成双语简报时，可评估Horizon；少量RSS和人工摘要更简单，已有业务自动化可复用n8n，需低运维时比较托管情报服务。它是来源与编辑流程，不是事实验证器、采购顾问或可无条件公开私有订阅内容的许可。

场景是AI Solution Architect每日筛选模型、Agent与平台动态，把相关变化关联客户应用与架构选型，产出可在几分钟内读懂的摘要。价值是减少信息重复、查找与整理时间，保留可复核来源和决策含义；不能以收集条数或模型评分当业务收益。私有RSS、企业资料和外部通知接收者分别授权，赞助商宣传不直接进入采购结论。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: Horizon、人工RSS、n8n与托管情报怎么选？

Horizon公开README提供多来源收集、按Profile配置处理方式、0–10自定义编辑评分、去重/领域配额和多语言输出，适合来源多且研究主题明确的团队。来源少、事实要求高的简报可以先RSS加人工；已有n8n适合固定收集/通知链，不必再维护第二个调度系统。托管情报减少抓取/索引运维，但数据、授权与结果质量仍需评审。Profile决定读什么和怎么呈现，不意味着模型理解了真实商业影响，也不需要把所有渠道/工具一次装上。

### Q2: 企业来源、模型、去重与发布如何形成可审计架构？

先定义企业研究范围、批准来源、资料权利和发布时间，收集层保留URL、原始时间、版本与抓取失败。模型只读批准内容片段，编辑评分/去重/配额与事实核查分开；摘要、背景和建议都能回到来源，缺证据就unknown而不是填分或推断。内部资料与跨期历史按用户/团队权限筛选，不把历史内容当新发布许可。最终简报经过独立人工核查和脱敏，再发到批准的知识库、Pages或接收渠道；每个目标有幂等、状态与真实发布回执，失败/不确定不盲重推。日志、订阅配置、模型凭据和接收名单留在受控服务端。

### Q3: 评分、新闻权利、赞助与自动发布有什么边界？

0–10是团队自定义编辑尺度，不是模型置信度、性能benchmark或采购准确率；多个重复报道也不等于独立验证。源代码MIT不授新闻全文、私人订阅或客户材料的再发布权，公开版应使用原创短摘要与来源链接。README赞助折扣和质量/额度宣传是广告，不作为本研究价格、SLA或事实依据；服务与订阅使用条款另核。自动调度、MCP和历史上下文不能提升工具/通知权限，私有Feed URL和Webhook凭据也不公开。本班仅核源e7d54dbc…与真实日徽标1295，不运行Horizon、不发邮件或消息，不报告摘要质量、价格或ROI实测。

## 🧭 直观可视化图解

![编号式企业职责流](r9-horizon-intelligence.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要多来源、Profile驱动情报简报？"}
 B -->|是| C["Thysrael/Horizon + 受控试点"]
 B -->|否| D["比较RSS + manual curation / n8n + existing models / Managed intelligence service"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["研究任务 / 企业领域、来源和发布范围"]
 N1["资料收集 / URL、时间、权利与失败"]
 N2["模型处理 / 最小片段、摘要与来源"]
 N3["编辑筛选 / Profile、评分、去重与配额"]
 N4["事实/应用核查 / 原始证据、变化和业务含义"]
 N5["企业数据治理 / 私有历史、脱敏和用户权限"]
 N6["独立发布批准 / 目标、接收者、版权与幂等"]
 N7["回执观测 / 版本、失败、阅读价值和TCO"]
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
| Horizon | 多来源、Profile驱动情报简报 | 来源、模型、配置与发布，中 | 抓取、订阅、状态与调度自管 | MIT代码；新闻/订阅/模型权利另审 | 整理效率收益须与事实/授权审核一起算 |
| RSS + manual curation | 少量可靠来源与严格人工核查 | 来源、阅读与模板，低 | 少平台维护，人工整理较多 | Feed和文章使用/发布权 | 可作为相同事实质量的基线 |
| n8n + existing models | 固定收集、审核与通知流程 | 连接器、模型、审批与目标，中 | 已有平台复用，队列/版本仍治理 | Sustainable Use/Enterprise和内容/模型条款 | 避免重复调度，仍需编辑质量/许可 |
| Managed intelligence service | 托管收集、索引与领域提醒 | 领域、用户、资料与许可，中 | 少抓取维护，审核和数据责任保留 | 具体服务、资料和模型许可 | 消费/订阅、支持与人工核查一起算 |

多来源和评分能减少噪声，但企业价值取决于事实、应用关联和批准发布。优先最小可靠来源/流程，自托管灵活性不能抵消版权、数据和通知风险，也不拿广告价格作TCO证据。

## 🧪 应用落地收益/TCO 与 7-Card

合成教学情景：20份相同事实/应用/版权验收的企业简报每月，人工基线3h/份；人工包含阅读、事实、去重、业务含义与发布审核。USD为假设，不是Horizon、赞助商或托管服务报价。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 20 任务/月; $80/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工RSS简报基线 | 3 | 0 | 0 | 0 | 0 | 0 | 4800.00 |
| Horizon受控情景 | 1.7 | 8 | 40 | 100 | 200 | 0 | 3926.67 |
| 已有n8n简报情景 | 1.7 | 6 | 32 | 100 | 200 | 0 | 3713.33 |
| 托管情报情景 | 1.7 | 3 | 16 | 100 | 200 | 500 | 3866.67 |

需补实际来源失败、误判、模型Token、订阅、历史存储、阅读/审核和通知维护；不把原始新闻数算合格简报，未测真实ROI。

[7-Card 证据卡片](r9-horizon-intelligence.cards.html) · [交互学习页面](r9-horizon-intelligence.html) · [封存专题数据](r9-horizon-intelligence.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 企业领域、批准来源、权利与发布时间先定义。
- [ ] URL、原始时间、版本和抓取失败可复核。
- [ ] 编辑评分与去重不当事实、置信度或benchmark。
- [ ] 摘要与业务建议回源，缺证据明确unknown。
- [ ] 私有Feed、历史、凭据和接收名单按用户范围治理。
- [ ] 原创短摘要和来源链接，不转发无权公开全文。
- [ ] 最终发布独立批准、幂等和真实回执，失败不盲重。
- [ ] 同事实/应用质量比较人工、订阅、消费与全TCO。

**公开来源**:
- [Pinned Horizon README · e7d54dbc20b2b299c36a5d2f7d66a3f8e5e1daac](https://github.com/Thysrael/Horizon/blob/e7d54dbc20b2b299c36a5d2f7d66a3f8e5e1daac/README.md)
- [Pinned configuration, source/profile/delivery boundaries](https://github.com/Thysrael/Horizon/blob/e7d54dbc20b2b299c36a5d2f7d66a3f8e5e1daac/docs/configuration.md)
- [Pinned MCP integration; not additional authority](https://github.com/Thysrael/Horizon/blob/e7d54dbc20b2b299c36a5d2f7d66a3f8e5e1daac/src/mcp/README.md)
- [Actual captured daily-badge evidence; not exact 24h](https://github.com/trending?since=daily)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

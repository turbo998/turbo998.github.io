# Semantic Kernel企业存量选型：插件复用与Agent Framework迁移FAQ

> 中文 | [English](r62-semantic-kernel-enterprise-migration.en.md) · microsoft/semantic-kernel · 2026-12-31 · Round 62
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

Semantic Kernel存量应用应先盘点插件、模型接入、会话和业务门禁，再按风险分层迁往Microsoft Agent Framework；新项目优先评估官方继任路径与托管替代。当前仓库未archive且仍有语言包发布，不等于无需迁移规划；官方继任公告也不是关停日期。本文研究应用SDK迁移，不涉及系统内核研发。

适合已有C#或Python业务助手，希望保留企业API、身份和知识连接投资。迁移目标是可维护性与明确生命周期，不凭官方简化API描述承诺质量或速度改善。未迁移代码、创建托管资源、调用插件或运行模型。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: 继续维护SK、迁移Agent Framework、改用托管或重写该怎么选？

现有应用稳定且近期无目标功能缺口，可先固定版本、修订支持/升级计划，不为追新立即重写。新需求优先按官方Agent Framework迁移指引做小范围试点；当前固定README称其1.0稳定API/支持承诺，但本次不认证任意生产配置。标准连接器/低代码业务比较Copilot Studio，特定Python应用也可比较已有PydanticAI/Agno等底座。SDK、托管Agent服务和完整业务应用不是同一层。固定SK主仓MIT与模型、插件、继任包和服务条款分别核。

### Q2: 从现有插件到新Agent，会话与身份怎么迁？

先列真实用户、工作负载身份、可读资料、可写工具与批准者。逐项映射插件/函数Schema、依赖注入、消息与流事件、Provider选项和状态存储；工具注册更简单不代表原鉴权/审批过滤器已迁完。官方指引将旧thread与新AgentSession的创建责任分开，历史和资源ID要绑定正确用户/租户。生产选择明确工作负载凭据，不把开发机默认凭据链当上线身份策略。读操作先灰度，外部写保持同一幂等业务ID与回执核对，避免双跑产生两次动作。

### Q3: 语言包、托管资源清理和迁移收益有哪些不能直接假设？

Python、.NET、Java及Provider/工作流支持按实际包与迁移范围逐项核，不因同品牌认为功能对等；API所见语言release不是单一平台版本。官方说明通用AgentSession不提供对所有Provider统一的历史删除API，若使用托管会话需保留资源关联并调用相应Provider清理。局部重构不保证保存状态、工具权限、错误/取消和观测语义不变。目标框架变更、旧Provider服务生命周期和业务数据保留是三条时间线；没有执行同任务回归，就不宣称更快、更省或已兼容。

## 🧭 直观可视化图解

![编号式企业职责流](r62-semantic-kernel-enterprise-migration.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要满足需求的存量业务助手？"}
 B -->|是| C["microsoft/semantic-kernel + 受控试点"]
 B -->|否| D["比较Phased Agent Framework migration / Managed business-agent service / Existing alternative runtime"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["存量盘点 / 场景、版本与业务责任"]
 N1["身份边界 / 用户、租户与工作负载凭据"]
 N2["功能映射 / 插件、Schema、Provider和事件"]
 N3["会话映射 / 历史、资源ID与存储"]
 N4["门禁迁移 / 资料范围、审批和幂等回执"]
 N5["同任务回归 / 读灰度、写去重和错误"]
 N6["切换回滚 / 版本、流量和资源清理"]
 N7["长期运营 / 框架、服务与保留时间线"]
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
| Maintain pinned Semantic Kernel | 满足需求的存量业务助手 | 少量改造，保留明确升级计划 | 现有SDK、Provider与业务门禁 | 固定主仓MIT；插件/模型另核 | 未archive不等长期路线无需评审 |
| Phased Agent Framework migration | 官方继任路线与新需求 | 插件、会话、事件和批准映射 | 目标版本回归、清理和回滚 | 继任包、Provider和服务条款 | 不是重命名包或自动搬迁所有状态 |
| Managed business-agent service | 标准低代码/托管业务流程 | 身份、连接器、数据和发布适配 | 云平台与业务治理分工 | 所选服务/功能/模型条款 | 先比较交付与持续运维成本 |
| Existing alternative runtime | 特定语言/运行约束的已有底座 | 按同业务/工具/恢复案例核缺口 | 已有平台与应用团队 | 各框架、托管与模型条款 | 没有收益不做第二次无必要重写 |

迁移可统一未来维护路线，也可能丢失旧应用隐含的会话、过滤和回执规则。优先保护业务契约，再减少框架样板代码。

## 🧪 应用落地收益/TCO 与 7-Card

合成规划：每月2400项同验收支持任务；人工0.25h，SK和迁移后完整应用均保留0.10h。不假定迁移自动提高质量，工程/云/模型均预算。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 2400 任务/月; $100/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工支持基线 | 0.25 | 0 | 0 | 0 | 0 | 0 | 60000.00 |
| 固定SK维护情景 | 0.1 | 26 | 144 | 500 | 1100 | 0 | 29400.00 |
| 分层迁移情景 | 0.1 | 20 | 240 | 550 | 1100 | 0 | 29650.00 |
| 托管业务方案情景 | 0.1 | 14 | 168 | 850 | 1100 | 700 | 29450.00 |

插件复杂度、语言、托管历史、双跑去重、回归和资源清理影响迁移费用；未测质量、速度、兼容性或时延。

[7-Card 证据卡片](r62-semantic-kernel-enterprise-migration.cards.html) · [交互学习页面](r62-semantic-kernel-enterprise-migration.html) · [封存专题数据](r62-semantic-kernel-enterprise-migration.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 场景与功能缺口先于框架迁移决定。
- [ ] 语言、插件、Provider与状态依赖盘点。
- [ ] 真实主体、工作负载身份与资料范围不丢失。
- [ ] 审批、过滤、错误与幂等回执同案例回归。
- [ ] 旧thread与新session/资源ID映射清楚。
- [ ] 托管历史删除和保留按Provider验证。
- [ ] 读灰度、写去重、切换与回滚预案齐全。
- [ ] 公告、实际支持期限与实测收益分开。

**公开来源**:
- [Pinned Semantic Kernel · f63e0ed87184485933684c2178660f161731f73e](https://github.com/microsoft/semantic-kernel/blob/f63e0ed87184485933684c2178660f161731f73e/README.md)
- [Microsoft official SDK/application scope](https://learn.microsoft.com/en-us/semantic-kernel/overview/)
- [Official language-specific migration, session and provider cleanup guidance](https://learn.microsoft.com/en-us/agent-framework/migration-guide/from-semantic-kernel/)
- [Microsoft official managed low-code alternative](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

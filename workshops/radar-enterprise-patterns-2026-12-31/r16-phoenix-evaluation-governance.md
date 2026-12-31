# Arize Phoenix企业评价：样本分母、数据保留与自建许可FAQ

> 中文 | [English](r16-phoenix-evaluation-governance.en.md) · Arize-ai/phoenix · 2026-12-31 · Round 16
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

团队希望用OpenInference/OTel跟踪Agent，结合人工标注、数据集和实验迭代，可评估Phoenix；已有Langfuse/APM时按真实协作和治理缺口比较。当前Phoenix Server为ELv2，免费自建不等于任意对外托管权。在线评价受目标、过滤、采样和延迟影响，分数只能代表确实被评价的样本，不是全部生产请求。

企业客服需要发现错误回答和无效工具结果，把失败对话变成回归集，再比较新Prompt或检索策略。Phoenix能降低追踪和标注的接线成本，但上线责任仍需要人工标准、业务回执、数据权限与代表性样本；没有annotation可能是未入选、排队、失败或未完成，不能当“质量为零”或“全部合格”。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: Phoenix、Langfuse、Arize AX和已有APM怎么选？

Phoenix适合先做Trace、人工/自动annotation与数据集实验的团队；Langfuse可比较Prompt与工程闭环。已有APM可复用链路/指标，但AI语义、样例和评价协作可能需要补。Phoenix与Arize AX不是同一产品，当前文档把更复杂组织/空间治理及受支持企业部署引向AX，不能把AX功能默认为Phoenix自建能力。先列角色、数据边界、服务支持和对外交付模式，再比较平台。

### Q2: Trace、在线评价、人工标注和正式发布如何分工？

将业务请求和真实工具回执关联到Trace，采集前去敏并核所有exporter。项目evaluator只对启用后到达、满足过滤/采样的数据运行，历史数据和离线实验走对应路径。Span、Trace、Session代表不同目标，当前文档说明Trace evaluator读请求和最终答案，不自动检查中间步骤；会话静默达到评价延迟也不证明业务结束。报告同时保留总请求、入选、完成、失败与缺失分母，人工标注/Judge校准独立，发布由业务/质量负责人批准。

### Q3: 权限、自建隐私、保留和ELv2有哪些边界？

当前文档区分admin/member/viewer，能配置沙箱的权限和能测试代码evaluator的权限要按实际执行凭据共同审查。自建不等于所有网络请求消失：UI遥测/外部资源及自己配置的模型或托管沙箱分别控制，隔离配置不替代后者的资料政策。默认数据长期保留，retention按规则及计划执行而非到期立即物理消失；初建DB的环境变量也不能冒充已修改现有策略。固定Server源6b3af703…为ELv2，限制部分对外托管/受保护功能修改，组件许可逐项核。本研究未向Phoenix发送Trace、执行evaluator或测模型质量。

## 🧭 直观可视化图解

![编号式企业职责流](r16-phoenix-evaluation-governance.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要Trace、annotation与实验协作？"}
 B -->|是| C["Arize-ai/phoenix + 受控试点"]
 B -->|否| D["比较Langfuse / Arize AX / managed offering / Existing APM + custom eval"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["业务请求 / 主体、资料权限与真实结局"]
 N1["采集出口 / 关联ID、最少字段与去敏"]
 N2["Phoenix / 项目、存储、Trace和Session"]
 N3["评价选择 / 目标、过滤、采样和延迟"]
 N4["执行边界 / 模型、代码evaluator和凭据"]
 N5["质量证据 / 完整分母、人工和回归集"]
 N6["正式变更 / 独立批准、版本和回执"]
 N7["数据治理 / 遥测、保留、许可和TCO"]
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
| Phoenix self-hosted | Trace、annotation与实验协作 | 采集、DB、身份与评价，中 | 应用、存储、保留和执行环境 | 当前Server ELv2，不笼统称MIT | 免费自建仍有运维/模型/标注成本 |
| Langfuse | 观测、Prompt、数据集与评价闭环 | SDK、数据、身份及存储，中高 | Cloud或自建，证据治理保留 | MIT核心+企业模块 | 按实际协作和平台复用比较 |
| Arize AX / managed offering | 所选受支持企业治理和服务 | 产品边界、身份、数据合同，中 | 按Cloud/企业部署实际分工 | 商业合同与支持范围 | 不要把AX与Phoenix功能混算 |
| Existing APM + custom eval | 既有观测加定制质量检查 | 复用链路，自己补样例和标注，中 | 沿用团队，加评价运行责任 | APM、模型和代码组件条款 | 需求有限时降低重复设施 |

评价平台不是业务完成探测器，也不是凭一个均分自动发版的裁判。需要把采样、完成状态、失败和数据生命周期纳入证据，再做托管、自建与商业治理选型。

## 🧪 应用落地收益/TCO 与 7-Card

合成规划：1200项同分母/样本标准/人工验收的质量审查/月；人工0.14h，平台辅助0.055h。模型与平台/存储输入为预算假设，不是Phoenix或AX报价，也不是实际Judge成本。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 1200 任务/月; $80/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工Trace/质量审查 | 0.14 | 0 | 0 | 0 | 0 | 0 | 13440.00 |
| 自建Phoenix情景 | 0.055 | 12 | 84 | 240 | 300 | 0 | 7340.00 |
| 受支持企业平台情景 | 0.055 | 5 | 60 | 450 | 300 | 450 | 7280.00 |
| 既有APM加评价情景 | 0.075 | 7 | 60 | 150 | 250 | 0 | 8560.00 |

固定费用线性模型未含真实采样、排队、Judge调用、人工一致性、附件、保留和清理；本报告没有实测评价分数或正确率。

[7-Card 证据卡片](r16-phoenix-evaluation-governance.cards.html) · [交互学习页面](r16-phoenix-evaluation-governance.html) · [封存专题数据](r16-phoenix-evaluation-governance.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 目标是Span、Trace还是Session已明确。
- [ ] 总量、入选、完成、失败和缺失分母保留。
- [ ] 评价延迟不代替真实业务完成事件。
- [ ] Judge和人工标准经过校准，发布另批准。
- [ ] 代码evaluator和沙箱凭据按执行权限审查。
- [ ] 遥测、外部资源、模型与沙箱出站分开验。
- [ ] 实际保留策略和清理时刻可回读验证。
- [ ] ELv2、产品边界和完整TCO已核。

**公开来源**:
- [Pinned Phoenix source · 6b3af703a1c3aad05389ede9e6691d152d87defb](https://github.com/Arize-ai/phoenix/blob/6b3af703a1c3aad05389ede9e6691d152d87defb/README.md)
- [Pinned Phoenix Server ELv2 license](https://github.com/Arize-ai/phoenix/blob/6b3af703a1c3aad05389ede9e6691d152d87defb/LICENSE)
- [Official Phoenix engineering/evaluation overview](https://arize.com/docs/phoenix)
- [Official self-hosting and enterprise product boundary](https://arize.com/docs/phoenix/self-hosting)
- [Official role and evaluator execution permissions](https://arizeai-433a7140.mintlify.site/docs/phoenix/settings/access-control-rbac.md)
- [Official retention rules, schedules and initialization](https://arizeai-433a7140.mintlify.site/docs/phoenix/settings/data-retention.md)
- [Official telemetry, external resources and configured-service privacy](https://arizeai-433a7140.mintlify.site/docs/phoenix/self-hosting/security/privacy.md)
- [Project evaluator selection, targets and idle delays](https://arizeai-433a7140.mintlify.site/docs/phoenix/evaluation/project-evaluators/overview.md)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

# 企业技能库选型：从海量目录到少量可验收的角色任务包

> 语言：中文 | [English](r17-skills-curation.faq.en.md) | [H5](r17-skills-curation.html) | [7-Card](r17-skills-curation.cards.html)

> anonymized_reported / synthetic · product_independently_reproduced=false · source_head: `c0e36876e87bf399b51a19adbfd9fb903f864b9d`

## 01 · 核心结论速览

它是什么：为编码Agent组织可安装任务指南的社区目录，并提供AAS Core等发现/比较工具。固定源宣称3913+技能，这只是目录范围，不是已验证的企业SOP、质量得分或生产支持承诺。

业务价值：减少团队反复整理代码评审、文档维护和项目规划指南的工作；真正可交付的是与岗位、技术栈和权限匹配的一小套任务包，而不是把整个目录放进Agent上下文。

当前边界：上游V23.1.0说明Core支持目录检查、选编、栈验证和计划预览，apply/recovery仍实验性。先审计划与来源，再做隔离验证；远程只读目录不代表Agent的其他工具或外发链路只读。

## 02 · 客户与架构师 Q&A

### Q1：客户怎样从目录选出真正有价值的技能？

按岗位任务而非热门名称选，例如团队希望统一“变更说明必须包含影响范围和恢复办法”。先定义输入、输出、禁止动作、证据和负责人，再检查候选是否解决这个任务、是否依赖当前技术栈、是否需要额外工具或外部服务。为同类任务保留少量经过比较的指南，避免冲突指令、重复上下文和没人负责升级的技能堆积。

### Q2：目录、分发工具与业务工作流怎么分工？

AAS帮助发现和选择内容；Vercel Skills等工具解决另一层的技能分发与宿主接入；内部Git目录保留企业自己的适配、审阅和版本记录。真正的数据库更新、客户通知或审批由现有授权工作流处理。技能写着“执行某动作”不授予身份或业务权限；安装成功也不意味着在所有宿主行为一致。

### Q3：企业端到端引入架构怎样设计？

由角色需求进入技能选编清单，记录精确来源、许可证、宿主、依赖、工具和出站范围。独立评审后存入内部版本化任务包，在合成仓库/模拟系统中验证正常、缺失、过期和越范围输入，再经受控分发交给获准Agent。实际执行仍走应用身份、网关和业务工具权限，输出由独立任务验收负责。升级、撤销、宿主变更和恢复都需要可核对证据。

### Q4：为什么不全部自写，或直接用托管平台？

公开目录适合寻找成熟思路，但筛选、适配、测试与更新并不免费。独有业务规范、敏感流程或高变更成本任务可能更适合内部自写。标准业务流程需要数据连接、审批和运营时可评估Copilot Studio等平台；它解决运行/连接问题，不自动供应正确的企业指南。可以用目录辅助发现，再以自有小任务包或托管工作流落地，不必选一个包办全部。

### Q5：许可、可信度和收益怎样核验？

当前上游将原创代码MIT、原创文字CC BY 4.0及导入技能的第三方条款分开，不能只看仓库MIT徽标。逐项保留来源与必要署名，不复制不明来源内容。目录收录、stars、安装量和工具兼容列表均不等于代码安全或任务有效。用相同任务比较输出质量、复核/返工、上下文与模型消耗及维护工时；本轮未安装任何技能、运行Core或调用模型，真实质量与成本保持未知。

## 03 · 直观可视化图解

```mermaid
flowchart TD
  A[Role task and acceptance contract] --> B{Main gap?}
  B -->|Discover task guidance| C[Review selected AAS candidates]
  B -->|Proprietary business rules| D[Author owned task pack]
  B -->|Managed business execution| E[Evaluate managed workflow platform]
  C --> F[Terms, source, stack and tool review]
  D --> F
  F --> G[Synthetic isolated task validation]
  G --> H[Controlled distribution]
  H --> I[Existing runtime and business authority]
  E --> I
```

```mermaid
flowchart TB
  R[Role needs and task contract] --> C[Catalog discovery and comparison]
  C --> S[Source, terms, host and dependency review]
  S --> P[Small versioned enterprise task pack]
  P --> T[Isolated synthetic task validation]
  T --> D[Controlled host distribution]
  D --> A[Approved agent runtime]
  A --> G[Identity, gateway and business-tool policy]
  G --> V[Independent task acceptance and audit]
  U[Updates, revocation and ownership] -.-> P
```

```mermaid
sequenceDiagram
  participant Team as Role owner
  participant Catalog as Catalog and curator
  participant Test as Isolated task checks
  participant Host as Approved host
  participant Review as Task reviewer
  Team->>Catalog: Inputs, outputs, constraints and owner
  Catalog->>Test: Reviewed pinned minimum pack
  Test-->>Team: Task evidence and unresolved limitations
  alt Pack and host accepted
    Team->>Host: Controlled distribution
    Host-->>Review: Output under existing business authority
  else Missing terms, scope or evidence
    Team-->>Catalog: Hold or replace candidate
  end
```

![sickn33/agentic-awesome-skills](r17-skills-curation.architecture.svg)

## 04 · 横向选型决策矩阵

| 方案 / 定位 | 适用场景 | 集成成本 | 运维复杂度 | 协议许可 | TCO |

|---|---|---|---|---|---|

| AAS catalog / Core: 任务指南目录、检索与计划预览 | 有评审能力的团队发现和比较候选 | 逐项适配、宿主和工具验证；依任务 | 目录更新不替代内部维护；apply/recovery实验性 | 原创代码MIT/文字CC BY 4.0；导入项另核 | 选编、审核、上下文、模型与维护 |

| Vercel Skills + owned Git pack: 技能分发与自有版本化选编 | 已有明确少量技能的多宿主团队 | 固定来源、宿主路径与版本恢复；中 | 内容和实际执行验收仍自负 | 工具与每个内容项分开核查 | 分发运维、更新、适配和独立验证 |

| Owned business runbooks: 企业自有任务指南与审阅流程 | 专有规则、敏感流程与少量高价值任务 | 自写任务契约、版本和测试；中高 | 全部内容生命周期与人员责任 | 企业权利与第三方依赖分别处理 | 专家时间、变更维护和平台对接 |

| Managed business workflows: 如Copilot Studio的业务运行与连接平台 | 需要托管连接、审批与运营的已定义流程 | 身份、数据、实际功能/条款与验收；依组织 | 部分平台托管；指南正确性与授权仍自负 | 实际平台、连接器、模型与内容条款 | 实际使用和维护另核；目录不是运行报价 |

## 05 · 合成定量收益 / TCO 与七卡报告

每单是一个经过评审的角色任务指南改版，不是安装次数或生产执行。下面只比较固定任务包范围的假设准备/维护成本；真实任务质量、工具使用和平台报价未测。

假设: 8 units/month × 180 min/unit × $80.00/h. 人工基线: $1,920.00/month. 初建摊销: 12 months.

| 合成路径 | 残留分钟/单 | 运维小时/月 | 初建小时 | 其他月成本假设 | 月 TCO | 相对人工机会差额 |

|---|---:|---:|---:|---:|---:|---:|

| 目录辅助选编（假设） | 90 | 4 | 24 | $50.00 | $1,490.00 | $430.00 |

| 内部专家自写（假设） | 120 | 3 | 16 | $100.00 | $1,726.67 | $193.33 |

| 平台内任务适配（假设） | 100 | 2 | 16 | $300.00 | $1,633.33 | $286.67 |

```text
TCO = volume * residual_minutes / 60 * labor_rate
    + operations_hours * labor_rate
    + setup_hours * labor_rate / amortization_months
    + other_assumed_monthly_costs
```

这些是敏感性分析输入，不是测量得出的供应商对比。成功率、延迟、置信度、实际报价与真实节省：null。

## 06 · 企业引入与架构评审 Checklist

- [ ] 按角色任务定义输入、输出、禁止动作、验收人与证据。

- [ ] 先比较少量候选，拒绝无必要的整库安装和冲突指令。

- [ ] 分别核查原创代码、文字、导入技能、脚本和素材许可。

- [ ] 固定来源、依赖、宿主、工具与出站范围。

- [ ] 在合成工作区验证正常、缺失、过期和越范围输入。

- [ ] 将安装、内容指令与业务身份/授权保持分离。

- [ ] 保留升级、撤销、恢复与宿主差异的独立证据。

- [ ] 比较被接受任务质量与总维护成本，不使用目录规模代替ROI。

## 来源与口径

- [Pinned AAS README: catalog scope, Core preview, separate code/content/imported terms](https://github.com/sickn33/agentic-awesome-skills/blob/c0e36876e87bf399b51a19adbfd9fb903f864b9d/README.md)

- [Pinned Skills distribution source from this shift](https://github.com/vercel-labs/skills/blob/248fea646fa7fdc2ebee05b7c083550047bc884b/README.md)

- [Official managed agents/workflows scope; plan/features require project review](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)

[封存报告](r17-skills-curation.report.json) · 2026-12-23T04:53:10.424+08:00

原创分析，不重新分发上游代码、截图或 benchmark 数据集。

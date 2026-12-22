# OpenMAIC 企业培训：把互动课堂接入 LMS，不让生成内容决定正式成绩

> 语言：中文 | [English](r4-openmaic.faq.en.md) | [H5](r4-openmaic.html) | [7-Card](r4-openmaic.cards.html)

> anonymized_reported / synthetic · product_independently_reproduced=false · source_head: `11b667b5fdb28d9f7db94ae15a8343c0089dba55`

## 01 · 核心结论速览

它是什么：把主题或文档组织成幻灯片、测验、讨论与项目式学习的多 Agent 交互课堂平台。可试用于产品培训、新员工入职和操作练习，但多位 AI 角色并不等于多名独立专家。

一句话选型：需要新型课堂交互并愿意维护平台时试点 OpenMAIC；主要缺少课程分发与学习记录时先完善 LMS；主要需求是受管知识问答时比较 Copilot Studio + 现有学习平台。三者可能组合，不应强行当互斥替代品。

当日 v1.7.1 是提供商响应大小限制的维护修复，不是教学效果突破。本报告不测学习提升、模型质量或课堂并发，只提供架构、试点验收与合成 TCO。

## 02 · 客户与架构师 Q&A

### Q1：第一个企业场景怎么挑？

选已批准教材、有明确答案且风险可控的产品入门课，让员工提问、练习和查看引用；讲师审核内容后才向小组开放。不要从法律合规考试、劳动评价或高风险操作认证开始。课程讨论次数、角色数量和生成页数只是活动量，不能直接当学习效果或 ROI。要用独立前测/后测、人工纠错时间和实际任务表现判断收益。

### Q2：如何嵌入现有学习与权限架构？

从企业学习门户进行 SSO 与课程授权，读取获批的教材版本和学员组，再通过后端适配层启动课堂；模型、语音和媒体供应商经统一网关与预算管理。课堂记录进入受控存储，只有明确允许的进度事件同步到 LMS。完成页面不是企业正式认证凭证；课程成绩、留存期限与证书仍由现有系统决定。本图是建议集成，不声称上游已提供完整 LMS/SSO 连接器。

### Q3：多 Agent、语音与项目沙箱带来哪些额外成本？

一次学员提问可能引发多个角色、内容生成和语音调用，不能按聊天消息数估算总模型账单。项目式课程还可能需要执行沙箱、文件存储、队列、导出与清理。按每堂课记录角色/工具调用、人工教材审阅、重试和媒体费用，并对课堂设置任务预算与停止条件。默认不接入生产凭据；项目练习使用合成业务系统，不能因代码在课堂生成就获得企业执行权限。

### Q4：为什么开源课堂不能直接替换 Moodle 或托管 Agent？

OpenMAIC 侧重生成与互动教学；Moodle 侧重课程组织、学习活动和记录治理；托管 Agent 更适合标准对话、连接器与平台治理。企业应先列必需能力：谁能看教材、讲师如何改版、学习记录归谁、是否需要可审计考试、谁值守平台，再组合组件。MIT 核心不涵盖模型、声音、教材或托管服务条款；Moodle 的 GPL-3.0 也需按部署和修改方式审查，不能仅按“免费”比较。

### Q5：当日版本与投产验收有什么关系？

本次固定 README 区分了 v1.7.0 的课堂/工作台能力与 v1.7.1 的提供商传输修复。后者限制解压后的响应规模，不应误读成模型上下文窗口、学习成功率或性能 SLA。升级前对模型列表、非流式/流式回答及媒体响应做预算与故障回退验证，教材与历史课程做回归。公开研究没有运行产品、真实学员或外部模型，因此不能声称升级已消除风险或提高成绩。

## 03 · 直观可视化图解

```mermaid
flowchart TD
  A[Enterprise learning need] --> B{Main gap?}
  B -->|Courses and authoritative records| L[Improve existing LMS]
  B -->|Managed knowledge Q and A| C[Managed agent plus LMS]
  B -->|Generated interactive classroom| O[Controlled OpenMAIC pilot]
  O --> R[Instructor-approved materials and bounded providers]
  R --> E[Independent learning assessment]
  E --> L
```

```mermaid
flowchart TB
  U[Employee learning portal] --> I[SSO and course entitlement]
  I --> V[Approved content revision]
  V --> A[Enterprise classroom adapter]
  A --> O[OpenMAIC classroom and workbench]
  O --> G[Model and media gateway with budgets]
  O --> S[Synthetic practice sandbox]
  O --> D[Governed classroom records]
  D --> H[Instructor assessment]
  H --> L[Existing LMS record and certificate authority]
```

```mermaid
sequenceDiagram
  participant Learner as Employee
  participant Portal as Learning portal
  participant Class as Classroom
  participant Teacher as Instructor
  participant LMS as LMS authority
  Learner->>Portal: Open assigned course
  Portal->>Class: Approved material version and learner scope
  Class-->>Learner: Discussion and practice
  Learner-->>Class: Practice response
  Class-->>Teacher: Advisory feedback and evidence
  Teacher->>LMS: Authorized assessment event
  LMS-->>Learner: Official record under existing policy
```

![THU-MAIC/OpenMAIC](r4-openmaic.architecture.svg)

## 04 · 横向选型决策矩阵

| 方案 / 定位 | 适用场景 | 集成成本 | 运维复杂度 | 协议许可 | TCO |

|---|---|---|---|---|---|

| OpenMAIC: 生成与互动课堂 | 小组培训、入门与项目练习试点 | 身份、教材、模型与 LMS 适配；中高 | 应用、数据库、媒体/模型与练习环境自管 | MIT 核心；模型/教材/声音独立 | 按课堂总调用、讲师复核与平台值守计算 |

| Moodle / existing LMS: 课程与学习活动管理；不是等价生成器 | 权威学习记录、课程组织和评估流程 | 现有学习流程可复用；插件能力另核 | 自管或由服务商运维，取决于部署 | GPL-3.0 | 平台、插件、内容制作与管理员成本 |

| Copilot Studio + LMS: 受管知识 Agent 与既有学习系统组合 | 标准课程问答和受控连接器流程 | 知识源、身份、DLP 与 LMS 事件；依环境 | 减少部分 Agent 平台自管，内容治理仍在企业 | 商业服务与原 LMS 条款 | 实际用量与连接器/平台条款另核，不是本页假设报价 |

| Foundry + custom learning app: 自定义 AI 应用底座；不是完整 LMS | 需要专有教学交互与企业数据集成 | 前端、编排、检索与记录契约；高 | 云能力部分托管，应用与教学验收自管 | Azure/模型商业条款及自有应用许可 | 模型、数据、应用、媒体与工程人力全计 |

## 05 · 合成定量收益 / TCO 与七卡报告

每单指一次需要讲师支持的练习/提问，不是学员成绩。全部时间与费用是假设；残留时间含讲师核对和纠错，未计量的学习失败成本不得视为零。

假设: 1200 units/month × 10 min/unit × $45.00/h. 人工基线: $9,000.00/month. 初建摊销: 12 months.

| 合成路径 | 残留分钟/单 | 运维小时/月 | 初建小时 | 其他月成本假设 | 月 TCO | 相对人工机会差额 |

|---|---:|---:|---:|---:|---:|---:|

| 自管交互课堂（假设） | 4 | 20 | 100 | $500.00 | $5,375.00 | $3,625.00 |

| 托管问答 + LMS（假设） | 5 | 8 | 40 | $900.00 | $5,910.00 | $3,090.00 |

| 复用 LMS 内容改进（假设） | 6 | 6 | 24 | $200.00 | $5,960.00 | $3,040.00 |

```text
TCO = volume * residual_minutes / 60 * labor_rate
    + operations_hours * labor_rate
    + setup_hours * labor_rate / amortization_months
    + other_assumed_monthly_costs
```

这些是敏感性分析输入，不是测量得出的供应商对比。成功率、延迟、置信度、实际报价与真实节省：null。

## 06 · 企业引入与架构评审 Checklist

- [ ] 明确需要互动课堂、LMS 还是知识问答，不按产品热度替换权威记录系统。

- [ ] 固定教材版本与学员权限，核验模型、语音和素材授权。

- [ ] SSO、LMS 事件和证书接入视为待验证适配，不默认原生具备。

- [ ] 讲师先审生成内容；正式成绩和认证只由有权限的系统/人员决定。

- [ ] 练习沙箱使用合成数据，无生产凭据，明确资源与退出预算。

- [ ] 按课堂聚合所有角色、模型、媒体、重试和讲师时间。

- [ ] 按 v1.7.1 发布范围验证响应预算与升级回归，不外推为教学或性能保证。

- [ ] 用独立评估测学习收益，明确隐私留存与员工评价边界。

## 来源与口径

- [Pinned OpenMAIC README](https://github.com/THU-MAIC/OpenMAIC/blob/11b667b5fdb28d9f7db94ae15a8343c0089dba55/README.md)

- [OpenMAIC v1.7.1 first-party release](https://github.com/THU-MAIC/OpenMAIC/releases/tag/v1.7.1)

- [Moodle upstream and license](https://github.com/moodle/moodle)

- [Copilot Studio overview](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)

[封存报告](r4-openmaic.report.json) · 2026-12-23T00:40:39.992+08:00

原创分析，不重新分发上游代码、截图或 benchmark 数据集。

# AIChat 企业客服选型：知识答疑、留资与管理员权限必须分开

> 语言：中文 | [English](r8-aichat.faq.en.md) | [H5](r8-aichat.html) | [7-Card](r8-aichat.cards.html)

> anonymized_reported / synthetic · product_independently_reproduced=false · source_head: `b30063db893e8c071d9e57ffbab6fb599f7163e6`

## 01 · 核心结论速览

它是什么：把网站挂件、独立对话页、FAQ 门户、混合检索和人工协同组合起来的公开客服实现。本轮来自近两周新仓发现池；“面向企业”不是已经通过企业生产验收。

一句话选型：希望快速试点多站点接待和 FAQ 的小团队可验证 AIChat；要复用通用应用/工作流平台时比较 Dify；文档处理与检索为中心时比较 RAGFlow；希望减少平台运维且已有微软环境时比较 Copilot Studio + 受管检索。

先从公开、已审核 FAQ 开始，不把内部文档、真实访客信息和在线热发布权限一次性接入。检索分数、界面隔离和营销意图都不能代替数据权限或用户同意。

## 02 · 客户与架构师 Q&A

### Q1：第一个可衡量业务场景是什么？

在企业官网提供已发布产品 FAQ，帮助访客获得带来源的解释，无法回答时转交人工。分别记录问题是否解决、人工修订时间、错误答案和人工接管完成情况，再考虑自愿留资。不要把聊天次数、索取手机号次数或模型判断的“高意向”当成交收入，也不要要求访客交出联系方式才允许查看基本帮助。

### Q2：多站点为什么还需要后端权限模型？

站点标识和域名路由决定去哪里处理请求，不等于来访者有权读取该站点的所有资料。匿名访问只检索获批公开内容；需要内部资料时先认证用户，再在检索前按租户、文档权限和发布状态过滤，并把同样边界传到分块、缓存、引用和会话。Shadow DOM 主要处理样式/组件隔离，不能当作安全沙箱或租户授权证明。

### Q3：知识、模型、人工和 CRM 的端到端架构怎么搭？

访客触点经网关进入可信站点映射与会话服务；受权检索返回当前版本的依据，经获批模型路由生成答案。证据不足、用户要求人工或任务越界时进入有状态接管队列，确认坐席实际接收，避免 AI 和人工同时改写回复。留资作为独立命令，检查目的、同意/适用依据、最小字段与留存，再写 CRM。会话摘要和线索清洗也属于数据处理，不能因调用模型就忽略其权限和外发范围。

### Q4：应怎样看待上游的置信度护栏、热更新和无损接管？

把它们作为验收项，而不是已经证实的 SLA。检索分数或模型自报置信度不直接表示答案正确率；分别测证据缺失、资料撤权、跨站点问题和人工未接单。管理员设备配对、代码热更新与回滚属于管理控制平面，应与访客和业务 Agent 分离，保留独立审批、版本、备份与恢复演练。本次没有安装、调用在线演示或运行该产品，因此不确认零停机、同步时延或数据隔离效果。

### Q5：开源/公开源码平台与云服务怎样公平比较？

先对齐需求：客服触点、文档检索、人工坐席、CRM 和治理是否都在范围内，不要拿检索引擎单价对比完整客服系统。Dify 当前 LICENSE 是带多租户和前端标识附加条件的 Apache-2.0 修改版，不能直接当无附加条件的 Apache-2.0；RAGFlow 核心为 Apache-2.0，模型与第三方组件另核。受管平台可减少部分运维，但文档权限、同意、业务接管与实际报价仍需核验。微软能力依据已读取的官方概览和源权限文档，证据把握度中等；未验证具体租户、区域或真实价格，本页不构成法律认证。

## 03 · 直观可视化图解

```mermaid
flowchart TD
  A[Customer-service need] --> B{Primary gap?}
  B -->|Website FAQ and handoff pilot| C[Evaluate AIChat]
  B -->|General app and workflow platform| D[Evaluate Dify and its exact license]
  B -->|Document and retrieval foundation| R[Evaluate RAGFlow]
  B -->|Managed business operations| M[Evaluate managed agent and retrieval]
  C --> G[Align identity, knowledge, consent and human ownership]
  D --> G
  R --> G
  M --> G
```

```mermaid
flowchart TB
  U[Visitor widget and FAQ portal] --> G[Gateway and trusted site mapping]
  G --> S[Session and reply ownership]
  S --> R[Retrieval with permission and publication filters]
  R --> M[Approved model route]
  M --> A[Evidence-backed answer]
  S --> H[Stateful human handoff]
  S --> C[Separate consent and lead command]
  C --> CRM[CRM with retention policy]
  P[Separate admin approval and release plane] -.-> S
  P -.-> R
```

```mermaid
sequenceDiagram
  participant Visitor as Visitor
  participant Session as Session service
  participant Knowledge as Authorized knowledge
  participant Staff as Human staff
  participant CRM as Lead service
  Visitor->>Session: Product question
  Session->>Knowledge: Approved site/public scope
  Knowledge-->>Session: Current evidence or no match
  Session-->>Visitor: Cited answer or handoff offer
  alt Human requested
    Session->>Staff: Context with actual acceptance request
    Staff-->>Session: Reply ownership accepted
  end
  alt Visitor voluntarily provides allowed lead data
    Session->>CRM: Separate purpose-bound lead command
  else Lead capture refused
    Session-->>Visitor: Continue FAQ and human assistance
  end
```

![yaojingang/AIChat](r8-aichat.architecture.svg)

## 04 · 横向选型决策矩阵

| 方案 / 定位 | 适用场景 | 集成成本 | 运维复杂度 | 协议许可 | TCO |

|---|---|---|---|---|---|

| AIChat: 网站客服、FAQ 与人工协同实现 | 多站点公开知识低风险试点 | 访客端、会话、检索与 CRM；中高 | 新仓维护成熟度、数据、模型与发布运维需验证 | 本次源声明 MIT；依赖/模型另核 | 集成、坐席复核、模型与平台维护 |

| Dify: 公开源码 AI 应用/工作流平台 | 希望复用通用应用与流程能力 | 客服触点、坐席与企业授权仍需适配 | 自管或托管按具体发行版评估 | 修改版 Apache-2.0；多租户/前端条件及商业授权须核查 | 平台、模型、集成与适用授权费用 |

| RAGFlow: 文档理解与检索导向平台 | 重点在文档接入和知识回答 | 坐席、CRM 与业务 UI 不能默认已齐备 | 文档、索引、模型和运行环境自管 | 核心 Apache-2.0；各模型/组件独立 | 解析、检索、模型与运维全部计入 |

| Copilot Studio + managed retrieval: 受管 Agent/流程与检索组合 | 已有平台治理且希望减少自建值守 | 知识源、身份、渠道与接管流程；依环境 | 部分平台托管，内容授权与业务运营仍需负责 | 商业服务、连接器与模型条款 | 以租户实际用量与报价核算；本次无报价 |

## 05 · 合成定量收益 / TCO 与七卡报告

一单是一次可审的问题处理，不是成交或营销转化。所有时间/费用是假设，残留人工包括纠错；未证明质量相同，不能据此认定哪个产品最便宜。

假设: 3000 units/month × 5 min/unit × $30.00/h. 人工基线: $7,500.00/month. 初建摊销: 12 months.

| 合成路径 | 残留分钟/单 | 运维小时/月 | 初建小时 | 其他月成本假设 | 月 TCO | 相对人工机会差额 |

|---|---:|---:|---:|---:|---:|---:|

| 客服实现试点（假设） | 1.8 | 24 | 120 | $500.00 | $4,220.00 | $3,280.00 |

| 通用平台集成（假设） | 1.6 | 20 | 96 | $800.00 | $4,040.00 | $3,460.00 |

| 托管组合（假设，非报价） | 1.5 | 10 | 60 | $1,500.00 | $4,200.00 | $3,300.00 |

```text
TCO = volume * residual_minutes / 60 * labor_rate
    + operations_hours * labor_rate
    + setup_hours * labor_rate / amortization_months
    + other_assumed_monthly_costs
```

这些是敏感性分析输入，不是测量得出的供应商对比。成功率、延迟、置信度、实际报价与真实节省：null。

## 06 · 企业引入与架构评审 Checklist

- [ ] 新仓先做低风险试点，不将企业定位或 Star 当成熟度证明。

- [ ] 匿名用户只检索已发布公开资料，内部访问先认证并在检索前过滤。

- [ ] 把权限和版本传到分块、缓存、摘要、FAQ 门户和引用。

- [ ] 接管需真实坐席接受并明确回复所有权，不能只显示按钮成功。

- [ ] 留资按用途、最小字段、有效依据与留存独立审核；拒绝后仍有帮助通道。

- [ ] 管理设备、代码发布和回滚与访客/业务 Agent 平面分离。

- [ ] 实读平台许可及附加条件，模型、文档和托管服务单独核验。

- [ ] 用独立业务结果与纠错工时评估价值，不以聊天量或模型意向分数冒充收入。

## 来源与口径

- [Pinned AIChat README](https://github.com/yaojingang/AIChat/blob/b30063db893e8c071d9e57ffbab6fb599f7163e6/README.md)

- [Dify actual LICENSE; read 2026-12-23](https://github.com/langgenius/dify/blob/main/LICENSE)

- [RAGFlow official repository and core license](https://github.com/infiniflow/ragflow)

- [Copilot Studio official overview; checked 2026-12-23](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)

- [Azure AI Search / Foundry IQ source-specific access boundaries; checked 2026-12-22](https://learn.microsoft.com/en-us/azure/search/search-document-level-access-overview)

- [Azure Pricing Calculator; recheck current conditions before commitment](https://azure.microsoft.com/pricing/calculator/)

[封存报告](r8-aichat.report.json) · 2026-12-23T02:22:59.518+08:00

原创分析，不重新分发上游代码、截图或 benchmark 数据集。

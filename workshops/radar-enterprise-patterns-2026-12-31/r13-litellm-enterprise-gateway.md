# LiteLLM企业AI网关：客户计量、故障转移与APIM选型FAQ

> 中文 | [English](r13-litellm-enterprise-gateway.en.md) · BerriAI/litellm · 2026-12-31 · Round 13
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

多应用需要模型接入、访问范围、用量和故障转移统一时，可评估LiteLLM Proxy；仅单应用适配可先用SDK，已有Azure APIM时先比较现成治理及当前统一模型API预览。不要机械叠两层网关：明确谁负责身份、格式、路由、配额和计费。内部用户、客户计量标签与真实业务租户是不同概念。

企业客服、研发Copilot和知识问答共享多模型资源，需要按应用/客户预算、控制可用模型并知道费用花到哪里。价值是减少各应用重复保存提供方凭据和实现路由，但路由成功、成本估算和客户财务入账不是同一验收结果；备用模型也必须满足相同数据、用途和安全要求。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: LiteLLM SDK、Proxy、Portkey和Azure APIM怎么选？

SDK把模型适配/Router放入应用，Proxy增加集中key、管理和数据库责任；两者测试路径不同。Portkey可比较路由、缓存和治理，但开源gateway与商业平台能力要拆开。APIM不只是传统限流：当前官方文档已列统一模型API预览、模型/工具治理等，不能再断言它绝不做格式转换；按tier、协议和预览状态逐项核。已有APIM可负责企业入口，只有确有额外适配/模型路由需求才考虑内层LiteLLM，并避免双重重试/重复计量。

### Q2: 客户身份、虚拟key、预算和用量怎样接业务系统？

业务后端认证客户和用户，选择稳定客户标签，再用受限应用key调用网关，不能把前端随意传的客户ID当身份或内部管理用户。当前Customer Management与内部org/team/user分开，客户组织/团队/成员是同一请求的不同聚合，不能相加重复计费。费用后台异步记录，成功模型响应不证明跟踪完成；免费容量满时新层级可能未注册/未跟踪，缺失不能填0。上线需把业务请求ID、网关日志、提供方用量与最终账单对齐，管理查询也先核客户读取权限。

### Q3: fallback、兼容、许可和版本有哪些验收边界？

故障转移改变提供方/模型时，要重新核地区、资料用途、上下文、工具Schema、流式和计量；不能为了成功绕开预算拒绝或安全策略。当前文档指出某些mock测试参数只对直接Router测试有效，Proxy验收应在受控非生产环境触发真实支持的故障路径。固定源596d0be7…核心MIT而enterprise目录商业许可；rc与稳定/维护版本分开评估。来源里的吞吐/延迟宣传未复现，本报告不引用为性能结论。未部署网关、调用模型或生成费用账单。

## 🧭 直观可视化图解

![编号式企业职责流](r13-litellm-enterprise-gateway.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要应用内模型适配和Router？"}
 B -->|是| C["BerriAI/litellm + 受控试点"]
 B -->|否| D["比较LiteLLM Proxy / Portkey / Azure APIM AI gateway"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["业务应用 / 真实客户、用户与请求ID"]
 N1["企业入口 / 身份、资料策略与API治理"]
 N2["模型适配 / SDK或Proxy、能力与路由"]
 N3["Key/配额 / 最少模型范围和预算"]
 N4["模型后端 / 获准提供方、地区和用途"]
 N5["业务消费 / 事实验收与工具独立授权"]
 N6["计量对账 / 业务、网关、提供方和账单"]
 N7["运营与许可 / 版本、故障、日志和TCO"]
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
| LiteLLM SDK | 应用内模型适配和Router | 应用依赖、提供方差异，中 | 各应用版本与凭据治理 | 固定核心MIT；实际模块另核 | 单应用简单，重复接线可能增长 |
| LiteLLM Proxy | 集中key、模型和用量治理 | 网关、数据库、身份、计量，中高 | 可用性、升级、计量完整性 | MIT核心+商业enterprise边界 | 集中运营，保留平台和值守 |
| Portkey | 模型网关与可选商业控制面 | 路由/缓存、身份、数据条款，中 | Cloud/私有部署与实际edition | MIT gateway不等于商业平台全功能 | 按实际部署/支持/能力比较 |
| Azure APIM AI gateway | 企业API/模型/MCP等治理 | 策略、模型API预览、tier与网络，中 | 平台托管，应用策略和后端仍负责 | Azure服务与依赖条款 | 现有API平台复用与叠层成本 |

统一入口不是统一所有模型语义，也不自动生成可靠财务账。先确定访问与数据边界，再核失败、兼容和计量；少一层职责不清的网关通常比多一项功能更重要。

## 🧪 应用落地收益/TCO 与 7-Card

合成规划：3000项同模型质量/资料策略/计量验收的请求/月；分散运维人工0.06h/项，集中方案保留0.025h。运行、模型和许可均为假设，不是网关/云服务报价或真实Token计费。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 3000 任务/月; $80/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 分散接入运维基线 | 0.06 | 0 | 0 | 0 | 1800 | 0 | 16200.00 |
| 集中Proxy情景 | 0.025 | 14 | 120 | 300 | 1800 | 0 | 10020.00 |
| 托管AI网关情景 | 0.025 | 6 | 84 | 550 | 1800 | 300 | 9690.00 |
| 复用既有APIM情景 | 0.03 | 8 | 72 | 250 | 1800 | 0 | 10370.00 |

线性拐点未含真实Token分布、失败重试、缓存、数据库、日志、tier和企业edition；模型量变时固定模型预算假设不成立，必须重新估算。未测延迟或平台吞吐。

[7-Card 证据卡片](r13-litellm-enterprise-gateway.cards.html) · [交互学习页面](r13-litellm-enterprise-gateway.html) · [封存专题数据](r13-litellm-enterprise-gateway.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 明确SDK、Proxy与企业入口各自职责。
- [ ] 真实用户/客户由业务后端鉴权和映射。
- [ ] 虚拟key、模型范围、预算和管理角色分开核。
- [ ] 客户各层聚合不重复相加，缺失不填0。
- [ ] fallback满足相同数据、安全和用途策略。
- [ ] 协议、流式、工具能力按真实路径验收。
- [ ] APIM按tier/预览、LiteLLM按模块/版本核能力。
- [ ] 业务/网关/提供方/账单及全TCO可对齐。

**公开来源**:
- [Pinned LiteLLM source · 596d0be7ab6853cb2d325d3b93c85b3a00e4db84](https://github.com/BerriAI/litellm/blob/596d0be7ab6853cb2d325d3b93c85b3a00e4db84/README.md)
- [Pinned MIT/commercial license mapping](https://github.com/BerriAI/litellm/blob/596d0be7ab6853cb2d325d3b93c85b3a00e4db84/LICENSE)
- [Virtual keys and ownership boundaries](https://docs.litellm.ai/docs/proxy/virtual_keys)
- [Customer Management, asynchronous accounting and capacity](https://docs.litellm.ai/docs/proxy/customers)
- [Fallback path and direct-SDK versus Proxy validation](https://docs.litellm.ai/docs/proxy/reliability)
- [Microsoft Learn · current APIM AI gateway and unified-model preview](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)
- [Portkey official AI gateway feature boundaries](https://portkey.ai/docs/product/ai-gateway)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

> 核查日期 2027-01-01 · 来源核查把握：中（当前官方文档，不是运行效果或模型置信度）。全部成本输入为合成情景；承诺前复核当前价格与功能。 [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)

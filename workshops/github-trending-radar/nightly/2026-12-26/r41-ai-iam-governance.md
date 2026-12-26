# AI-IAM企业Agent治理：Audience、MCP与Entra/Keycloak选型 FAQ

> 中文 | [English](r41-ai-iam-governance.en.md) · huizhi-ai/AI-IAM · 2026-12-26 · Round 41
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

企业需要自建Agent主体、Audience隔离与MCP审计，可在隔离试点评估AI-IAM；现有SSO/RBAC不必重建，Keycloak/Entra负责身份基础，APIM/APISIX负责入口，业务API仍核资源/动作。开源PoC的角色/演示Scope/组织同步不能当企业权威权限，生产Profile、密钥轮换和连接器能力逐项验收。

场景是企业把人、后台Agent与工具调用分开归因，限制可用模型/工具并追溯实际业务动作，减少共享Key和菜单/API分散策略。价值是同主体/资源/用途验收下更清楚的责任与最少权限，不是通过IAM界面创建Agent就可替人写业务系统。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: AI-IAM、Keycloak、Entra Agent ID与网关怎么选？

AI-IAM源码关注Agent主体、portal/ai/mcp Audience、Token Exchange与MCP工具审计，可补现有企业IAM执行面。Keycloak有身份管理/授权服务，Entra Agent ID提供专门Agent身份，不能照搬README把所有传统IAM都描述成只做人登录。APIM/APISIX是入口政策，不是完整企业目录或业务授权。已有SSO/组织/权限权威应复用，AI-IAM当前README把Entra等OIDC social login列Roadmap，不能当现成连接器。按身份源、范围、治理/运维能力与许可选，不默认另建重复目录。

### Q2: 企业身份、委托、Token、MCP与业务资源架构怎样搭？

企业目录/SSO确定真实用户、组织与生命周期，服务端校委托人/Agent/用途/资源并签允许Audience/Scope，portal会话不直接交模型或工具。Gateway核iss/aud/exp/签名与最少模型/工具权限，MCP tools/list过滤与tools/call审计还需后端资源/版本/动作授权。Agent optional userId只是归因字段，不能由客户端冒充委托者；PROPOSE与WRITE、独立审批和事务回执分开。组织同步、外部ID映射、Key撤销/轮换、缓存和审计各有范围/留存，拒绝/失败不fallback成宽权限成功。

### Q3: Local/Prod、内部Key、组织连接器与成熟度有哪些边界？

固定配置文档说默认local、prod需显式安全参数，Spring不自动读.env；生产签名、Cookie HTTPS/来源、数据库与内部Gateway/MCP/业务读写Key分别配置。旧单内部Key兼容不能当最少权限，应清理/验撤销和轮换；密钥Hash存储不证明调用合法。DingTalk/Fxiaoke同步opt-in、Entra等Roadmap需实际目标版本核验，演示Scope/多租户声明不替代跨租户/资源测试。MIT源码不免身份/数据库/网关运维和支持。本班同REST约2.973h观察净增0是实测，不是缺值/24h。固定源cb4b9cc5…，未部署/签Token/同步目录/调用工具或测ROI。

## 🧭 直观可视化图解

![编号式企业职责流](r41-ai-iam-governance.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要自建Agent Audience/Scope与MCP治理？"}
 B -->|是| C["huizhi-ai/AI-IAM + 受控试点"]
 B -->|否| D["比较Keycloak / Microsoft Entra Agent ID / APIM / APISIX + business authorization"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["企业身份源 / 用户、组织、生命周期与权威权限"]
 N1["委托控制 / Agent、主体、用途与资源范围"]
 N2["Token边界 / Audience、Scope、签名与有效期"]
 N3["入口网关 / 模型/MCP政策、Key与失败"]
 N4["MCP工具 / 允许列表、调用和审计"]
 N5["业务后端 / 真实资源、版本与READ/PROPOSE/WRITE"]
 N6["独立批准 / 人员、动作、并发与事务回执"]
 N7["运营验收 / 同步、撤销、轮换、留存与全TCO"]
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
| AI-IAM | 自建Agent Audience/Scope与MCP治理 | 目录、JWT、DB、网关与业务，高 | Prod、同步、Key、权限与审计 | MIT代码；身份/服务/组件另审 | 执行面灵活换运维/身份责任 |
| Keycloak | 自建身份与应用授权服务 | Realm、客户端、角色与API，高 | 目录、升级、委托/业务映射 | 开源/组件与实际发行条款 | 已有IAM可复用，Agent执行层另做 |
| Microsoft Entra Agent ID | 企业Agent身份与生命周期 | 既有租户、Agent、权限与应用，中 | 托管身份基础，业务/工具责任保留 | 商业身份服务；功能/许可现查 | 身份消费/接入/治理与人工全算 |
| APIM / APISIX + business authorization | 企业入口政策与后端资源授权 | 网关、身份、模型/工具与API，中至高 | 入口与业务权限分别验收 | 网关/身份/模型/服务条款 | 复用平台，不能只做tools/list过滤 |

Agent IAM可让执行面更明确，但身份、委托、工具Scope与资源批准不能合并。先复用企业权威目录与网关，隔离PoC验跨Audience/租户/资源，再选择自建或托管身份。

## 🧪 应用落地收益/TCO 与 7-Card

合成教学情景：500项同主体/委托/资源/工具与审计验收的Agent任务每月，人工基线0.2h/项；人工保留组织映射、Token/Key、失败和业务批准。USD是假设，不是AI-IAM/Entra/网关报价。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 500 任务/月; $80/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工Agent权限/任务基线 | 0.2 | 0 | 0 | 0 | 0 | 0 | 8000.00 |
| 自建Agent IAM情景 | 0.1 | 16 | 90 | 300 | 300 | 0 | 6480.00 |
| 复用IAM/网关情景 | 0.1 | 10 | 70 | 250 | 300 | 0 | 5816.67 |
| 托管Agent身份情景 | 0.1 | 6 | 50 | 350 | 300 | 300 | 5763.33 |

需补实际跨范围、目录/同步、签名/撤销、DB/网关、支持与人工；Scope过滤不计业务已授权，未运行IAM或测ROI。

[7-Card 证据卡片](r41-ai-iam-governance.cards.html) · [交互学习页面](r41-ai-iam-governance.html) · [封存专题数据](r41-ai-iam-governance.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 复用真实目录/主体/组织与生命周期权威。
- [ ] Agent委托由服务端核验，userId不是授权。
- [ ] Audience/Scope/iss/exp/签名/轮换分别验收。
- [ ] tools/list/call与真实资源/READ/PROPOSE/WRITE分开。
- [ ] 业务批准/版本/并发/幂等与回执保留。
- [ ] Local/Prod、内部Key、Cookie/数据库不照搬默认。
- [ ] 同步连接器/Roadmap、跨租户与撤销真实测试。
- [ ] 同质量比较跨范围错误、治理、人工与完整TCO。

**公开来源**:
- [Pinned AI-IAM README · cb4b9cc50e9d075f9a340723aaa1e1c066ced373](https://github.com/huizhi-ai/AI-IAM/blob/cb4b9cc50e9d075f9a340723aaa1e1c066ced373/README.md)
- [Pinned local/prod/internal-key/signing configuration](https://github.com/huizhi-ai/AI-IAM/blob/cb4b9cc50e9d075f9a340723aaa1e1c066ced373/docs/configuration.md)
- [Official Microsoft Entra Agent ID identity constructs](https://learn.microsoft.com/en-us/entra/agent-id/what-are-agent-identities)
- [Current Keycloak identity/authorization documentation](https://www.keycloak.org/documentation)
- [Pinned MIT source license](https://github.com/huizhi-ai/AI-IAM/blob/cb4b9cc50e9d075f9a340723aaa1e1c066ced373/LICENSE)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

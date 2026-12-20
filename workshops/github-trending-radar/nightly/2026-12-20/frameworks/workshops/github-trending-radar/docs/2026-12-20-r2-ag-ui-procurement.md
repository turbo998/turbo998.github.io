# AG-UI 采购例外审批：流式结束不等于 ERP 获准写入

独立夜间研究 **Round 2** · 2026-12-20 研究日 / 2026-12-21 北京时间核验。主题是现有采购门户内的协作与审批，不是知识交接，也不是通用生成式 UI 展示。

入口：[独立交互 H5](../deep-dives/2026-12-20-r2-ag-ui-procurement.html) · [English FAQ](2026-12-20-r2-ag-ui-procurement.en.md) · [封存证据与输入](../evidence/2026-12-20-r2-ag-ui-procurement.json) · [高分辨率架构图](../../../assets/github-ai-radar-2026-12-20-r2-ag-ui-procurement.svg)。

固定研究对象：`ag-ui-protocol/ag-ui@1ff38611f020c2d171c289bcfe4e570b7927c269`；同类前端集成对照：`vercel/ai@94bffe07b2a3de442ad262d1e245940f1172fe86`。Microsoft Learn 页面可变，证据记录抓取时间、HTML SHA-256 与短摘录，不伪装成不可变版本链接。

## 1. 执行决策：先决定谁拥有审批，再决定用哪种流

**建议：有现成采购门户、需要跨 Agent 运行时的流式协作，才将 AG-UI 作为前端—Agent 的契约候选。采购授权、可靠写入与审计仍由企业后端拥有。** 它不是 ERP、审批引擎、身份平台或托管 SLA。这里的“采用”指进入受控试点，而非宣称生产就绪。[AG-ARCH]

真实应用形态：采购员提交交期或供应商条件例外；Agent 汇总结构化申请、解释政策差异、准备提交建议；财务审批员核对金额、供应商与版本后批准；后端再将批准的不可变提案写入 ERP。供应商名称、合同和银行资料不进入公共 UI 状态。本轮使用 **合成 CNY 12,000 申请**，不是客户订单，也不测模型判断质量。

| 决策条件 | 建议路径 | 必须保留的边界 |
| --- | --- | --- |
| 必须复用现有门户，后端包含多种 Agent 框架或语言 | AG-UI + 框架适配器 | 服务端审批、租户/对象权限、ERP 幂等 |
| 前后端主要由一个 TypeScript 团队维护，标准聊天/工具 UI 足够 | AI SDK UI 优先验证 | 数据流与工具交互不代替业务授权 |
| 主要希望在现有 Microsoft 渠道内低代码交付 | Copilot Studio 优先验证 | 渠道认证、数据策略、连接器权限与 ERP 审批仍须配置 |
| 必须自定义门户，但希望托管 Agent 状态与运行能力 | Foundry Agent Service + 自建 UI/适配层 | 托管运行时与 AG-UI 不是二选一；适配器必须单独验证 |
| 无人承担有状态运行、版本升级、值班和审计 | 暂缓自建协议栈 | 保留人工审批或选择经审查的托管交付 |

Copilot Studio / Foundry 是**交付层级不同的托管替代**，不是对 AG-UI 逐项替换的协议。不能把“有 SDK”推导为“低 TCO”，也不能把“托管”推导为“免治理”。[MS-AUTH] [MS-DLP] [MS-FOUNDRY]

## 2. 客户 Q&A：看得到进度，不代表有权执行

**Q1：什么时候选择开源 AG-UI，而不是直接选云产品？**
当客户必须在现有门户保留表单、审批队列与可访问性，同时希望不同 Agent 后端共用一个事件契约时，协议边界有价值。若渠道、连接器和业务人员配置速度比 UI 自由度更重要，先评估 Copilot Studio。若只想托管 Agent 运行时，Foundry 仍可位于 AG-UI 适配器后面；本轮没有部署验证此组合，不宣称即插即用。[AG-ARCH] [MS-FOUNDRY]

**Q2：AG-UI 与 MCP / Agent-to-Agent 协议是什么关系？**
本轮只研究应用—Agent 的有序事件交换。后端可通过工具连接器访问 ERP，或与别的 Agent 协作，但不能因为上游工具返回“成功”，就认为浏览器获得审批权。不要把工具连接协议、Agent 间协调协议与 UI 协议的职责混为一谈。[AG-ARCH]

**Q3：端到端集成有哪些组件？**
门户登录后，经网关到 BFF（面向前端的后端）。BFF 验证令牌签发者、受众、到期时间和租户，服务端再检查申请对象权限。适配器将框架事件转为 AG-UI；状态库保存提案版本与待处理 interrupt；审批 API 验证审批员权限与不可变提案摘要；事务/发件箱驱动 ERP 集成；审计库保存主体、决策、版本与回执。浏览器不能持有 ERP 写入凭据，模型不能修改审批策略。

**Q4：SSE 能否断线后从原事件位置恢复？**
固定提交的 **1.0 HTTP + SSE 文档明确不使用 Last-Event-ID，也不提供原流续传**。断线后重新运行是新 `runId`，不能把 EventSource 自动重连当成业务恢复。企业可以增加自己的状态查询/新快照服务，但这是应用能力，不是协议免费提供的保证。HTTP 200 后仍可能出现 `RUN_ERROR`；缺少终止事件必须显示“状态未知/需同步”，不能显示“已批准”。[AG-SSE]

**Q5：共享状态能否作为审批事实？**
`STATE_SNAPSHOT` 替换视图基线；`STATE_DELTA` 使用 RFC 6902 JSON Patch。顺序、基线和允许更新的路径必须校验。视图里的 `approved=true` 只是客户端数据，不能授权 ERP。服务端事实至少包含租户、申请 ID、版本、金额/币种摘要、审批主体、有效期和幂等键；金额变更后必须重新审批。坏 patch 应原子失败并获取新快照。[AG-STATE]

**Q6：人机协作具体如何继续？**
固定提交的 concepts 文档描述：先输出恢复所需的快照，然后以 `RUN_FINISHED.outcome.type="interrupt"` 结束当前 run；同一 thread 的新 run 用 `resume[]` 回答全部未完成 interrupt。`resolved` 的 payload 可以表达拒绝；`cancelled` 表达放弃，不等于批准。关联 ID、payload schema、有效期与重复提交都必须处理。协议的恢复关联规则不替企业实现审批角色验证或分布式事务。[AG-INTERRUPTS]

**Q7：旧客户端会不会把新终态误读成成功？**
1.0 生命周期文档说明：未知可选 outcome 被移除后，缺失 outcome 被当作 success。不能用升级后的生产者和未核验消费者处理高风险审批。必须锁定 SDK 版本并测试 interrupt / cancel / error 的真实序列；尤其不能只根据 `RUN_FINISHED` 写入 ERP。本轮明确采用 concepts 的有限事件子集，不宣称完整 1.0 SDK 一致性。[AG-LIFECYCLE]

**Q8：云替代能免除这些工作吗？**
不能。Copilot Studio 的 Microsoft 自动认证只覆盖文档列出的渠道；其他渠道需按文档配置手动认证，认证更改需发布后生效。数据策略可限制连接器、HTTP 与 Direct Line 等渠道，不代表 ERP 行级审批自动完成。Foundry Standard Setup 文档描述客户自管状态资源和项目级隔离，也明确部分 hosted-agent 会话存储另有行为；项目隔离不等于多个 ERP 业务租户自动隔离。[MS-AUTH] [MS-DLP] [MS-FOUNDRY]

**Q9：取消是不是撤销订单？**
不是。关闭 UI 连接只说明客户端不再接收数据。已经提交 ERP 的操作必须通过 ERP 支持的撤销/冲正流程补偿，不能回滚聊天记录来“撤销”。AI SDK 的可恢复流文档也区分断开与取消，要求独立停止端点；同样不能将其等同于 ERP 撤销。[AI-RESUME]

## 3. 三张集成图：选型、信任边界与业务时序

选择树是架构建议，不是产品评分。图中的策略、BFF、发件箱与 ERP 均为企业能力盒子；微软服务的 SVG 图标来自未改动官方图标包。[MS-ICONS]

```mermaid
flowchart TD
    A["采购例外协作"] --> B{"必须嵌入现有自定义门户？"}
    B -->|"否；Microsoft 渠道与低代码优先"| C["评估 Copilot Studio"]
    B -->|"是"| D{"希望托管 Agent 运行能力？"}
    D -->|"是"| E["评估 Foundry Agent Service + 自建 UI/适配器"]
    D -->|"否；自营运行时"| F{"多框架/多语言后端？"}
    F -->|"是"| G["评估 AG-UI 契约 + 适配器"]
    F -->|"否；统一 TypeScript"| H["先验证 AI SDK UI"]
    C --> I["共同门禁：对象权限、审批版本、ERP 幂等、审计"]
    E --> I
    G --> I
    H --> I
```

```mermaid
flowchart LR
    subgraph Browser["不可信客户端边界"]
        UI["采购门户与只读投影视图"]
    end
    subgraph Enterprise["企业控制面"]
        ID["身份验证与审批策略"]
        GW["网关/BFF"]
        CP["版本化提案与待审批状态"]
        AU["脱敏审计与回执"]
    end
    subgraph Runtime["运行与集成数据面"]
        AD["AG-UI/AI SDK 适配器"]
        AG["自营或托管 Agent"]
        TOOL["只读业务查询"]
        AP["审批 API 与事务发件箱"]
        ERP["ERP 幂等写入与补偿"]
    end
    UI -->|"HTTPS 输入/事件流；不是授权"| GW
    ID -->|"可信主体与对象权限"| GW
    GW <--> AD
    AD <--> AG
    AG --> TOOL
    AD <--> CP
    UI -->|"新的审批请求"| AP
    ID -->|"审批员权限与策略"| AP
    CP -->|"绑定版本/摘要/有效期"| AP
    AP --> ERP
    AP --> AU
    ERP -->|"确定回执或待对账"| AU
```

```mermaid
sequenceDiagram
    actor Buyer as 采购员
    participant UI as 门户
    participant BFF as BFF/适配器
    participant State as 状态与策略
    actor Finance as 财务审批员
    participant ERP as ERP 集成
    Buyer->>UI: 提交采购例外草稿
    UI->>BFF: 经认证的新 run
    BFF->>State: 检查对象权限并保存提案 v1
    BFF-->>UI: RUN_STARTED / STATE_SNAPSHOT
    BFF-->>UI: RUN_FINISHED interrupt（无 ERP 写入）
    Finance->>UI: 核对金额/版本并批准或拒绝
    UI->>BFF: 新 run + resume；原 thread/interrupt
    BFF->>State: 重验审批权限、摘要、TTL、幂等记录
    alt 合法批准且尚未提交
        State->>ERP: 持久事务/发件箱与幂等提交
        ERP-->>State: 回执；未知结果则对账
        BFF-->>UI: 业务已提交 + 回执
    else 拒绝、过期、变更或无权限
        BFF-->>UI: 拒绝/需重审；零新增 ERP 写入
    end
    Note over UI,ERP: 断线或 run 结束本身都不授权、也不撤销 ERP
```

**现实部署边界**：门户/BFF、审批服务与集成工作进程在企业订阅或受控网络中；ERP 只允许集成身份访问。每个业务租户的键包含 `tenant + object + version`，不能仅以 thread ID 作授权。托管 Agent 收到的是最小化提案；是否允许送出合同字段由合规审查决定。可用性目标、私网/出站限制、区域、日志保留与恢复目标必须由具体云资源和合同核实，本轮均未部署。

## 4. 横向比较：协议、框架与托管平台不要混在一个评分里

| 路径与层级 | 适用性 | 集成机制与代价 | 运维责任 | 授权 / 协议 / 许可证据 | TCO 驱动与边界 |
| --- | --- | --- | --- | --- | --- |
| AG-UI：应用—Agent 事件契约 | 现有门户、多框架/多语言、共享状态协作 | 前端客户端 + 框架适配器；快照、patch、interrupt；完整兼容性需实测 | 自建状态、恢复、升级、网关与值班 | 固定根 LICENSE 为 MIT、含 AS IS；协议不提供 ERP 授权或商业 SLA [AG-LICENSE] | 软件许可不等于运营免费；适配器维护、测试、审计、存储与推理 |
| AI SDK UI：前端/服务端 SDK | TypeScript 为主的聊天和工具交互 | useChat/数据流；客户端确认与服务端工具；恢复流需自建存储/端点 [AI-STREAM] [AI-TOOLS] | 应用团队管理状态、恢复流和部署 | 固定根 LICENSE 为 Apache 2.0；认证与 ERP 权限需应用实现 [AI-LICENSE] | 统一栈可能减少适配面；不代表不需要运行时/云预算 |
| Copilot Studio：托管低代码渠道 | Microsoft 渠道、连接器和业务人员配置优先 | 原生渠道或自定义站点路径；须先核验当前渠道能力与审批连接器 | 平台负责部分运行能力；企业仍管策略、连接器、环境与运营 | 文档支持认证和数据策略；不声称原生 AG-UI 或此场景已部署 [MS-AUTH] [MS-DLP] | 需要正式渠道/容量/连接器报价；价格、SLA 与数据边界未测，均为 null |
| Foundry Agent Service：托管 Agent 运行层 | 自定义门户但不想自营全部 Agent 状态/运行能力 | BFF + 自建流适配器；Standard Setup 的 BYO 资源需配置 [MS-FOUNDRY] | 平台 + 企业 BYO 数据/网络/角色权限的共同责任 | 标准设置文档限定支持的数据范围；不推广为任意业务多租户隔离 | 托管用量、模型、BYO 资源、适配器与支持；无本轮报价或部署测量 |
| 直接 SSE/自建 JSON：定制基线 | 非常小且固定的单应用接口 | 设计自己的事件、状态、错误和审批合同 | 全部由应用团队负责 | 没有 AG-UI 兼容承诺；自建代码依赖许可证逐项审查 | 初期少依赖，后期契约演进、客户端差异与迁移成本可能扩大 |

这是**定性适配矩阵**，不是速度/安全排名。许可证只验证所引根文件，依赖、示例资产、商标与服务合同需另审。没有依据的“生产就绪”、SLA、区域合规、租户隔离与厂商单位价格都不填入矩阵。

## 5. 合成商业敏感度与本地参考实测：分开看

**合成假设（不是报价、客户结果或财务承诺）**：每月 1,200 件申请；60% 适用；75% 采纳；每件适用且采纳申请节省 4 分钟；人工机会成本 USD 50/h；初期集成 120h；每月运维 18h；基础设施占位预算 USD 250/月。推理费用、托管正式报价、税费、资金成本均未测，保持 `null`。USD 与合成采购金额 CNY 不做汇率换算。

```text
可释放工时 = 1200 × 0.60 × 0.75 × 4 / 60 = 36 h/月
毛机会价值 = 36 × 50 = USD 1800/月
已填占位运行成本 = 18 × 50 + 250 = USD 1150/月
报价前余量 = 1800 - 1150 = USD 650/月
初期机会成本 = 120 × 50 = USD 6000
完整净额 = 650 - 托管报价 - 推理费用（未报价时为 null）
简单回收期 = 6000 / 完整正净额（完整净额未知或非正时为 null）
```

USD 650 是**尚未计入未报价成本的月度余量/上限**，不是实际节省。只有托管报价与推理费用已填且总额小于余量，简单回收期才有意义。零输入是显式合成情景，不等于厂商免费。节省时间未必释放现金或减少岗位。

| 运维工时/月 | 采纳 25% | 采纳 50% | 采纳 75% | 采纳 100% |
| --- | --- | --- | --- | --- |
| 6h | USD 50 | USD 650 | USD 1250 | USD 1850 |
| 18h | USD -550 | USD 50 | USD 650 | USD 1250 |
| 30h | USD -1150 | USD -550 | USD 50 | USD 650 |

单元格为报价前余量，其他假设不变。负值说明即使不计未报价费用也不划算。预算评审还应加入训练、审批差错返工、审计、日志、数据出口、停机、迁移与退出成本；不要因为矩阵中某条路径看起来更短就假设这些成本为零。

**本地参考实测**：本轮自写的有限事件/审批门禁示例，不导入 AG-UI SDK。Node `v26.13.0` / Windows ARM64；同一进程 HTTP loopback；5 次预热后顺序执行 20 个“提案 + 审批”双请求；包括 JSON/SSE 编解码，不包括模型、真实身份平台、数据库或 ERP。该次中位数 **6.7616 ms/双请求**，最近秩 p95 **14.0717 ms/双请求**；原始样本在证据中，不用于厂商比较或 SLA。包括预热共 25 次合成写入记录，不是真实 ERP 操作。

可复现命令（从本仓库根目录；Windows 路径）：

```powershell
node .\workshops\github-trending-radar\tools\2026-12-20-r2-ag-ui-procurement-reference.mjs
node --test .\workshops\github-trending-radar\tools\2026-12-20-r2-ag-ui-procurement.test.mjs
```

参考程序只用 Node 内置模块。浏览器/图表测试使用本机已有的 Puppeteer、Mermaid 和 Microsoft Edge；本轮没有安装任何依赖。其他机器需准备这些验证工具，不能把浏览器测试当作零依赖程序。审批 TTL 测试使用固定 fixture 时钟，不是生产身份或时间验证。

[参考实现](../tools/2026-12-20-r2-ag-ui-procurement-reference.mjs) / [聚焦测试](../tools/2026-12-20-r2-ag-ui-procurement.test.mjs) 验证同租户对象关联、审批范围、摘要/版本/TTL、拒绝/取消、重复和冲突、碎片 SSE、坏 patch 与 HTTP 200 错误。可信主体来自**本地 fixture 映射**，不是认证实现；内存 Map 和同步提交不能证明跨进程 exactly-once、持久恢复或生产租户隔离。本轮不制作七卡评分；已有 [参考七卡](../cards.html) 属于另一知识交接示例，不代表 AG-UI 测评。

## 6. 企业评审清单：先证据，再扩大试点

| 门禁 | 需要的证据 / 验收动作 | 未通过时 |
| --- | --- | --- |
| 业务责任 | 谁申请、谁批准、哪个系统保存最终状态；审批角色与代理规则 | 保留人工操作，禁止自动写入 |
| 版本与协议 | 锁定生产/消费 SDK、框架适配器与 event schema；真实 interrupt/cancel/error 合同测试 | 不把“上游支持”当成组合兼容 |
| 身份与对象授权 | 验证 issuer/audience/expiry、tenant、对象成员关系与审批 scope；测试跨租户/撤权 | 服务端拒绝，不能仅隐藏按钮 |
| 提案不可变 | 申请金额/币种/供应商、策略版本、摘要、TTL 绑定审批；变更重审 | 不执行旧批准 |
| 持久化与 ERP | 数据库事务/发件箱；ERP 幂等键；崩溃、超时未知结果、重试与对账测试 | 不宣称 exactly-once 或成功 |
| 状态同步 | 全量快照、patch 原子性、允许路径、断线与新 run；错误状态可见 | 显示未知并同步，不猜成功 |
| 数据与云边界 | 最小共享状态、PII 脱敏、日志保留/删除、云区域/网络/工具出站核验 | 敏感字段不送给 Agent |
| 托管替代 | 核验渠道认证、连接器权限、数据策略、Standard Setup 与存储例外 | 不将项目隔离等同 ERP 业务租户隔离 |
| 运营与 TCO | 正式报价、容量限制、真实采纳/工时数据、值班、升级、退出方案 | 只保留合成敏感度，不报告 ROI |
| 法务与采购 | 固定根许可证、依赖清单、商标、服务合同/SLA 与支持范围 | 法务/采购审查后再扩大 |

**建议试点范围**：先只读提案与人工核对，再连接 ERP 沙箱的受限例外提交接口；最后经审批将指定采购队列纳入生产。拒绝、过期、版本变更、撤权和重复操作应和正常批准同等重要。上线判定必须依据真实身份、持久存储、ERP 沙箱与运维演练，本轮没有完成这些部署，不能代替企业验收。

**证据说明**：仓库名称/提交属于 metadata；协议机制与云功能属于 upstream-reported；业务/TCO 属于 synthetic；本机参考样本属于 measured_local_reference。`product_independently_reproduced=false`，产品性能、准确率、报价与 SLA 均为 `null`。本地校验结果和源/输入封印详见独立 JSON。

[AG-LICENSE]: https://github.com/ag-ui-protocol/ag-ui/blob/1ff38611f020c2d171c289bcfe4e570b7927c269/LICENSE
[AG-ARCH]: https://github.com/ag-ui-protocol/ag-ui/blob/1ff38611f020c2d171c289bcfe4e570b7927c269/docs/spec/1.0/architecture.mdx
[AG-EVENTS]: https://github.com/ag-ui-protocol/ag-ui/blob/1ff38611f020c2d171c289bcfe4e570b7927c269/docs/concepts/events.mdx
[AG-STATE]: https://github.com/ag-ui-protocol/ag-ui/blob/1ff38611f020c2d171c289bcfe4e570b7927c269/docs/concepts/state.mdx
[AG-INTERRUPTS]: https://github.com/ag-ui-protocol/ag-ui/blob/1ff38611f020c2d171c289bcfe4e570b7927c269/docs/concepts/interrupts.mdx
[AG-SSE]: https://github.com/ag-ui-protocol/ag-ui/blob/1ff38611f020c2d171c289bcfe4e570b7927c269/docs/spec/1.0/basic/transports/http-sse.mdx
[AG-LIFECYCLE]: https://github.com/ag-ui-protocol/ag-ui/blob/1ff38611f020c2d171c289bcfe4e570b7927c269/docs/spec/1.0/events/lifecycle.mdx
[AI-LICENSE]: https://github.com/vercel/ai/blob/94bffe07b2a3de442ad262d1e245940f1172fe86/LICENSE
[AI-STREAM]: https://github.com/vercel/ai/blob/94bffe07b2a3de442ad262d1e245940f1172fe86/content/docs/04-ai-sdk-ui/50-stream-protocol.mdx
[AI-TOOLS]: https://github.com/vercel/ai/blob/94bffe07b2a3de442ad262d1e245940f1172fe86/content/docs/04-ai-sdk-ui/03-chatbot-tool-usage.mdx
[AI-RESUME]: https://github.com/vercel/ai/blob/94bffe07b2a3de442ad262d1e245940f1172fe86/content/docs/04-ai-sdk-ui/03-chatbot-resume-streams.mdx
[MS-AUTH]: https://learn.microsoft.com/en-us/microsoft-copilot-studio/configuration-end-user-authentication
[MS-DLP]: https://learn.microsoft.com/en-us/microsoft-copilot-studio/admin-data-loss-prevention
[MS-FOUNDRY]: https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/standard-agent-setup
[MS-ICONS]: https://learn.microsoft.com/en-us/azure/architecture/icons/

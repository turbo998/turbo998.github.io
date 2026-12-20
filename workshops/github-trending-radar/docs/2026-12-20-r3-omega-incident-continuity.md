# Omega 事件调查：可恢复证据与企业运行层选型

独立夜间 **Round 3**，研究日 2026-12-20；2026-12-21T01:50:58.187377+08:00 一手核验。离线学习资产，无付费推理、产品部署或生产就绪声明。

[English](2026-12-20-r3-omega-incident-continuity.en.md) · [Interactive H5](../deep-dives/2026-12-20-r3-omega-incident-continuity.html) · [Sealed evidence](../evidence/2026-12-20-r3-omega-incident-continuity.json) · [SVG](../../../assets/github-ai-radar-2026-12-20-r3-omega-incident-continuity.svg)

## 1. 执行决策：先做只读事件调查，不让长运行自动扩大权限

**建议将 Omega 纳入“持续事件调查助手”的受控试点，而不是直接采购为无人值守修复平台。** 适合 Node/TypeScript 团队，希望把排程、调查步骤、工具与协作组合在自有服务内，并愿意承担状态存储、升级和故障演练。若已有 Python/LangGraph 投资且调查路径明确，优先保留 LangGraph；若主要缺少托管运行与会话边界，可评估 Amazon Bedrock AgentCore Runtime **加一个经验证的框架**。它们不在同一产品层级，不能按功能计数判胜负。[O-ARCH] [LG-PERSIST] [AWS-RUNTIME]

**真实应用场景形态：电商平台夜间事件调查与次日交班。** 监控告警聚合成事件，助手读取限定时间窗的指标、脱敏日志摘要与发布记录，形成“事实—假设—待验证”时间线；工单只追加带证据哈希的调查便笺，工程师确认后才在现有变更系统执行修复。这里的客户事件与数量均为合成，不是客户交付实绩。与采购审批不同，本轮重点是数小时工作怎样留下可恢复证据，以及重试时怎样不重复写调查记录。

| 决策条件 | 优先候选 | 暂缓条件 |
|---|---|---|
| TypeScript、自有服务、长期任务组合与协作 | Omega 受控只读试点 | 无人负责状态、值班和版本迁移 |
| Python/现有图工作流、明确节点和检查点 | LangGraph 自托管 | 误把内存 checkpointer 当持久化 |
| 托管计算和会话隔离是主要缺口 | AgentCore Runtime + 框架 | 地域、数据出域、私网连接和服务契约未审查 |
| 要自动改变生产配置 | 保留现有 ITSM/变更执行器 | 不把本轮任何候选直接授予生产写权限 |

**生产边界：首个试点限定单一业务域、单主机状态、只读诊断工具和一个追加式工单接口。** 不声称跨租户 SaaS、安全多主机故障接管或 24×7 SLA 已成立。Omega 的公开框架与 Future AGI 私有托管产品具有不同边界；公开源码不能证明后者的商业能力。[O-BOUND] [O-MULTI]

## 2. 客户 Q&A：工作恢复、工具权限和数据边界必须分开

### Q1：什么时候选开源，而不是直接选云？
当企业需要保留自有工作流、控制检查点和工具实现，并有运行维护能力时，开源有价值。Omega 更适合本轮 TypeScript 组合式调查试点；LangGraph 更适合现有 Python 图与确定的节点恢复流程。AgentCore 是托管运行层，可以承载框架，不负责替你设计调查逻辑或工单业务权限。不要因为 Apache/MIT 免源码授权费，就推导总成本低；也不要把托管视为免运维。[O-LICENSE] [LG-LICENSE] [AWS-CONTRACT]

### Q2：端到端要集成哪些组件？
监控入口验证签名并去重，BFF（面向前端的后端）从可信身份推导业务域/事件权限，队列给每个事件稳定工作键。工作进程读取企业数据适配器，保存检查点与工具调用记录；证据库保存脱敏摘要、来源时间和哈希，不保存生产令牌。工具策略限制查询范围、时间窗、返回行数及总调用预算。独立工单适配器检查当前事件版本并实现幂等追加。审计关联入口事件、主体、工作版本、工具调用和工单回执；人工变更平台位于模型权限之外。

### Q3：“持久化”是否表示任何进程崩溃后都从原地继续？
不是。固定版本文档区分工作流检查点、durable run、运行时工具 journal、saga、工作队列与 governed process。工作流检查点需由应用的 saver/存储真正落盘；进行中的 **整个 superstep** 可能重新执行，即使其中一个并行节点已结束。Durable run 有可恢复工具轮次才从它之后继续；没有可用轮次或超过 **1 MiB JSON** 限制时可能从原输入重来。不能用一个“持久化”开关承诺所有路径都恢复。[O-DUR] [O-RESUME] [O-RUN-CODE]

### Q4：工单追加已经成功、journal 还没记录时崩溃怎么办？
这是外部系统与本地记录之间的“不确定效果”窗口。固定源码的 JSON-only journal 路径会拒绝重复执行非成功项，而不是证明 exactly-once。企业适配器需用业务域/事件/版本的幂等键，到工单系统查询回执并对账；没有可信回执则交给人，不能直接重放。改变证据摘要、事件版本或工具参数后，不得复用旧批准、旧回执或旧键。本轮参考程序演示此边界，不使用 Omega SDK。[O-JOURNAL-CODE] [O-DUR]

### Q5：只读工具为什么仍需要授权？
日志与指标也可能泄漏租户、账户和令牌。签入权不等于读某事件的权：必须从服务端主体推导业务域，限定来源、行数、字段和时间窗；禁止从浏览器任意 tenantId 直接建立权限。Omega 的 resourceContext 让配置的 handler 读取持久化上下文，不会自动实现 owner 检查；未匹配 handler 的路径可能保留 allow-all。列表、分析、复制、恢复与流接口都要单独测。已接受的流不持续重授权，长期会话需应用层吊销/重认证策略。[O-AUTH]

### Q6：工具白名单和 durable approval 能否当沙箱？
不能。Default-deny authorizer 决定一个名字/参数能否调用，不知道已允许工具的代码内部会做什么。只读工具仍须限制执行环境与出站连接。Durable grant 按工具名、身份和覆盖参数匹配；同名工具可能共享授权，因此使用明确命名空间，最小权限、短期有效期和精确参数。工单便笺与真正的生产变更应使用不同连接器和凭据；后者不进入本轮工具集合。[O-DENY] [O-APPROVAL]

### Q7：容器换宿主机、加多副本就能高可用吗？
不要这样推导。固定文档对 **Omega Agents 的 session/memory** 绑定 canonical path/device/inode，身份改变的容器替换或迁移不支持恢复；这不是对所有 durable-run store 的统一限制。SQLite 协调是单主机边界，Postgres 多主机 tenant lease API 标为 experimental。Fencing 可阻止特定 journal 的过期写入，却不撤销已经发生的外部工具副作用。先逐机制验证备份恢复、身份和失效场景，再决定复制拓扑。[O-SELF] [O-MULTI]

### Q8：AgentCore 的隔离和认证能替代企业租户控制吗？
AWS 文档报告 microVM 模式按会话隔离资源、最长 8 小时；Instances 是不同模式，不能混成“无限任务”。会话隔离不是工单/日志对象级权限，也不是跨会话持久状态的完整策略。Runtime inbound 选择 IAM SigV4 或 JWT，两者不能在同一 Runtime 同时启用；用户标识 header 不是经验证的最终用户身份。需审查框架服务端口/路径、OIDC 签发者与受众、短期出站凭据、地域与数据保留。这里没有 AWS 部署或隔离测试，也没有取得 SLA 或报价。[AWS-RUNTIME] [AWS-AUTH] [AWS-CONTRACT] [AWS-LIFE]

### Q9：能否让助手从历史事件“自我改进”并直接上线？
本轮只允许提出经过证据关联的规则/提示词变更，进入离线回归和人工变更流程。自我改进原语不等于安全改进或已部署；新的工具、字段、查询范围和提示词都要版本化，比较旧版本回归并留回滚点。不引用 README 的模型质量或速度宣传作本轮实测，演示中的脚本模型也不是自主根因判断证据。[O-ARCH] [O-README] [O-VERSION]

## 3. 选型树、集成边界与业务时序：三图讲清恢复对象

下面三段是可复制的 Mermaid 源码；H5 同时提供高分辨率、无需外部脚本的 SVG 总图。图中的策略和存储是企业设计建议，不是产品已交付能力。

```mermaid
flowchart TD
  A{"主要缺口是什么？"} -->|"自有长期任务组合"| B{"团队和现有资产？"}
  B -->|"TypeScript / 自有工具"| O["Omega 只读试点"]
  B -->|"Python / 现有图"| L["保留 LangGraph + 持久 checkpointer"]
  A -->|"托管运行和会话边界"| C{"允许数据与运行进入所选 AWS 区域？"}
  C -->|"是；服务契约已验证"| M["AgentCore Runtime + 已验证框架"]
  C -->|"否或未评审"| S["自托管 / 暂缓"]
  O --> G["共同门禁：对象授权、状态恢复、工单幂等、值班"]
  L --> G
  M --> G
  G --> H["生产修复仍由现有变更平台执行"]
```

```mermaid
flowchart LR
  subgraph CP["企业控制面：不是模型可改的提示词"]
    ID["可信身份 + 业务域权限"]
    P["工具策略 / 预算 / 版本 / 数据保留"]
    CA["人工 ITSM 变更系统"]
  end
  subgraph DP["企业调查数据面"]
    E["监控告警 + 去重"] --> B["BFF + 事件对象授权"]
    B --> Q["持久队列 / 稳定工作键"]
    Q --> W["调查工作进程"]
    W --> ST[("检查点 / journal / 脱敏证据")]
    W --> T["只读数据适配器"]
    T --> D[("指标 / 发布 / 脱敏日志")]
    W --> A["工单追加适配器：键 / 版本 / 回执"]
    A --> I[("既有 ITSM")]
  end
  ID --> B
  P --> W
  I --> CA
  W -. "可选；仅经审查数据" .-> R["托管运行或模型边界"]
  ST --> AU["关联审计与交班包"]
```

```mermaid
sequenceDiagram
  participant M as 监控入口
  participant B as 企业后端
  participant W as 调查进程
  participant S as 检查点/证据库
  participant T as 工单适配器
  participant H as 值班工程师
  M->>B: 签名告警；入口去重
  B->>W: 从可信主体派生事件权限与稳定工作键
  W->>S: 保存脱敏证据与已完成步骤
  W->>S: 工单调用标记 started
  W->>T: 以事件/版本/证据摘要幂等追加
  T-->>W: 外部回执
  Note over W,S: 故障窗口：回执成功但 journal 未完成
  B->>W: 在同一工作身份下重新启动
  W->>S: 读取 started：停止盲目重放
  W->>T: 查询相同业务键的可信回执
  alt 回执与版本/摘要一致
    W->>S: 对账记录 succeeded；不再追加
    W-->>H: 交班证据与未证实假设
  else 缺失/不一致
    W-->>H: 不确定效果；人工对账
  end
  H->>H: 另行通过现有变更平台决定修复
```

设计约束：当前事件再验证、稳定工作键与外部幂等键是不同层；只读查询允许重取，但过期证据必须重新采集。日志去标识不代表可以无限保留。多 Agent 并行不默认优于一个确定流程：先测是否减少交班遗漏，再引入更多角色。

## 4. 横向比较矩阵：比较责任和集成层，不给未经测量的总分

| 候选 | 适用性 | 集成方式 | 运维责任 | 授权 / 协议 / 许可 | TCO 关注 |
|---|---|---|---|---|---|
| Omega 自托管框架 | TypeScript 组合式、长期调查与工具/协作试点 | SDK 嵌入自有 Node 服务或受保护 serve；检查点与 journal 按机制落盘 | 企业监督进程、状态、备份、追踪出站、升级；高级 surface 稳定性不同 | 根许可 Apache-2.0；resourceContext 与 pre-action handler 需配置；HTTP/MCP/A2A 不自动给业务权限；托管产品合同另议 | 授权费不是主要成本；状态迁移、值班、connector 审查和回归占比可能更大 |
| LangGraph 自托管框架 | Python/JS、明确图节点、已有生态资产 | 图 + 持久 checkpointer + Store；thread ID/namespace 由应用治理 | 企业负责数据库、checkpoint 清理、工作进程和观测；RAM saver 不是持久化 | 根许可 MIT；interrupt 恢复节点前置代码可能重跑；业务认证/授权仍是应用责任 | 可复用现有图减少重写；数据库和运行团队成本仍存在 |
| AgentCore Runtime + 框架 | 托管运行和会话边界优先；允许 AWS 数据边界 | 按 Runtime 服务契约适配；审核 inbound/outbound 身份、会话与持久化 | AWS 运行托管计算；客户仍负责应用状态、框架、权限、区域、数据和告警 | 商业服务条款，不是 OSS 许可；microVM 会话隔离是上游报告；IAM/JWT inbound 选一；不等于事件对象授权 | Runtime、模型、观测、网络、持久服务需真实报价；合成分析只计算报价前余量 |
| 现有规则告警 + 人工调查 | 事件量低、流程尚未标准化、证据不足 | 复用监控与 ITSM，无新增 Agent 权限 | 现有值班流程与查询维护 | 原平台权限和合同；没有新增运行框架也不意味着零风险 | 无新平台构建；可能更高人工耗时，但本轮未实测 |

比较证据：[O-LICENSE] [O-AUTH] [O-DENY] [O-VERSION] [LG-LICENSE] [LG-PERSIST] [LG-INT] [AWS-RUNTIME] [AWS-AUTH] [AWS-CONTRACT]。

**选型前的排除条件**：不能接受数据出域时排除未审查托管路径；不能维护有状态进程时排除自建长期运行；要求已证实的多主机隔离或 SLA 时，先拿专项证据/合同，不用本轮素材替代。Omega 可以与托管运行层组合，但本轮没有验证该组合适配，不宣称一键部署。

## 5. 可复现证据与 TCO 敏感性：USD 1,020 是合成报价余量，不是节省承诺

**四种证据口径**：metadata 只表示仓库/提交/计数；upstream_reported 表示源码或官方文档描述；synthetic 表示本轮假设或夹具；measured_local_reference 只表示本机参考程序观察。产品质量、产品延迟、云账单、SLA、生产租户隔离验证均为 **null**。固定 Omega 提交 `0e367bdd8232eba95d01b646d172df6fb7647ca1`，LangGraph 代码 `88bcebd3ffcc98d1ddc0ec80ce65283b8f43e99e`，文档 `43e52eefd92eecd5dce3ac61f3e4a3b9dfcc5875`；AWS latest 页面按抓取时间、原始字节 SHA-256 与短摘录封存，URL 仍可变化。

**合成业务/TCO 输入（USD、月度）**：240 件事件，人工 24 分钟→辅助后 16 分钟，即节省 8 分钟；完全成本人工费率 60/小时。自建运维 28 小时/月、基础设施占位 180/月、一次构建 120 小时；托管路径运维 8 小时/月、共享基础设施占位 120/月、一次构建 60 小时；构建按 12 月摊销。这些不是厂商价格、客户节省或生产测量。模型、Runtime、观测、网络、税费和商业支持未报价，不能置零。

```text
benefit = events × saved_minutes / 60 × loaded_hourly_rate
self_base = 28 × 60 + 180 + 120 × 60 / 12 = 2,460
managed_base = 8 × 60 + 120 + 60 × 60 / 12 = 900
benefit = 240 × 8 / 60 × 60 = 1,920
self_pre_quote_margin = 1,920 - 2,460 = -540
managed_quote_headroom = 1,920 - 900 = 1,020
managed_after_quote_margin = 1,020 - real_remaining_quote
```

“余量”是还能容纳多少未建模报价，不是实际总 TCO 或净节省。默认报价为 null；若**假设**剩余报价为 1,100/月，则合成余量为 -80。自建 308 件/月、托管报价前 113 件/月是同样假设下的整数盈亏平衡阈值，不含未报价项；节省分钟为 0 时阈值为 null。

| 事件/月 | 节省分钟 | 合成收益 USD | 自建报价前余量 USD | 托管报价余量 USD |
|---|---|---|---|---|
| 120 | 4 | 480 | -1,980 | -420 |
| 120 | 8 | 960 | -1,500 | 60 |
| 120 | 12 | 1,440 | -1,020 | 540 |
| 240 | 4 | 960 | -1,500 | 60 |
| 240 | 8 | 1,920 | -540 | 1,020 |
| 240 | 12 | 2,880 | 420 | 1,980 |
| 480 | 4 | 1,920 | -540 | 1,020 |
| 480 | 8 | 3,840 | 1,380 | 2,940 |
| 480 | 12 | 5,760 | 3,300 | 4,860 |

**本地参考演示，绝不是产品 benchmark**：8 个 Node 测试通过，其中一项启动并强制终止 **20 个真实子进程**。每次在合成工单已写而本地 journal 尚未成功的窗口结束进程；重启先停止盲目重放，查询文件模拟的外部回执，再对账。20 次隔离重复使用同一合成事件夹具，每次最终有 1 条便笺，观察到重复 0 条。与此相关的错误业务域、缺 scope、证据变更、键冲突、缺回执/摘要不一致都有拒绝测试。

本机 `Node v26.13.0` / Windows ARM64；“子进程启动 + 检查点/回执文件写入 + 强制终止 + 对账”的端到端本地 wall time，20 次中位 **487.92 ms**，nearest-rank p95 **696.45 ms**。原始样本在 JSON；未预热，最大首轮约 1911.78 ms 也保留。它混合了进程、磁盘与本机负载，不预测云延迟/吞吐；没有断电、网络分区、真实认证或生产工单测试。样例使用同步单进程文件账本，不是多写者事务实现。

```powershell
node workshops\github-trending-radar\tools\2026-12-20-r3-omega-incident-continuity-reference.mjs
node --test workshops\github-trending-radar\tools\2026-12-20-r3-omega-incident-continuity.test.mjs
```

纯离线，无模型请求或云部署。H5 计算器使用同一公式；图表没有模型分数，未重做七卡报告，也没有把参考计时包装为模型评测。

## 6. 企业评审清单：通过门禁才扩大场景与权限

- [ ] 明确只读调查业务域、事件对象 owner 与人工最终责任；根因假设与确认事实分栏。
- [ ] 签名入口与去重；tenant/owner 从可信主体派生；所有 thread/run/list/stream/resume 操作负向授权测试。
- [ ] 查询窗口、字段、行数、速率和总预算受服务端限制；脱敏和出站域名白名单；生产令牌不进 prompt/日志。
- [ ] 逐机制标注恢复单元；保存 saver 失败、superstep 半完成、轮次过大、无可用 checkpoint 的行为。
- [ ] 幂等键包含业务域、事件与版本；外部回执可查且与 payload digest 绑定；未知效果人工对账。
- [ ] 明确状态备份/恢复及加密范围；不把 file store 加密推断为 SQLite/全部 state 自动加密。
- [ ] 试点先单主机；容器 identity、持久目录、租约 fencing 和跨主机实验面逐项审查。
- [ ] 不共享不同权限工具的名字/凭据；默认拒绝、精确参数、授权有效期；生产变更执行器完全分离。
- [ ] 固定依赖与工具/提示词版本；stable/evolving/experimental 清单；回归、升级演练与回滚负责人。
- [ ] 评审追踪收集器目标与内容，避免自托管却把 trace 默认发送到未审查服务。[O-SELF]
- [ ] 托管路径审查所选区域、会话生命周期、持久状态、私网与身份、保留/删除策略；取得合同与真实报价。
- [ ] 用现场事件量和真实人工时间替换 synthetic 输入；采集重复率、恢复失败率和交班遗漏率，而非只看回答速度。

**试点退出门槛建议（设计，不是本轮成绩）**：所有负向授权与不确定效果测试通过；演练恢复/回滚可审计；值班与成本 owner 明确；数据/法务/采购审查完毕。可用性目标与事故响应必须由企业/合同定义，本轮不提供 SLA 承诺。

**阅读来源与素材责任**：下表全部是一手来源。仓库文件 URL 固定到完整 SHA；AWS 文档 latest 用哈希快照，不伪装成不可变版本。SVG 的 Amazon Bedrock AgentCore 图标来自 AWS 官方 2026-07-31 包，原始 SVG 字节以 data URI 嵌入，未改色/重绘；其他矩形仅表示普通能力，不是服务图标。此研究无个人署名、私有链接、密钥或客户数据。


| ID | 一手来源 / 分类 |
|---|---|
| O-LICENSE | [LICENSE](https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/LICENSE) · pinned_primary_source |
| O-ARCH | [ARCHITECTURE.md](https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/ARCHITECTURE.md) · pinned_primary_source |
| O-BOUND | [product-boundary.json](https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/product-boundary.json) · pinned_primary_source |
| O-README | [README.md](https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/README.md) · pinned_primary_source |
| O-DUR | [docs/public-docs/concepts/durability.md](https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/docs/public-docs/concepts/durability.md) · pinned_primary_source |
| O-RESUME | [docs/public-docs/how-to/workflows/resume-after-a-crash.md](https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/docs/public-docs/how-to/workflows/resume-after-a-crash.md) · pinned_primary_source |
| O-AUTH | [docs/public-docs/deploy/thread-resource-auth.md](https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/docs/public-docs/deploy/thread-resource-auth.md) · pinned_primary_source |
| O-DENY | [docs/public-docs/how-to/tools/deny-tools-by-default.md](https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/docs/public-docs/how-to/tools/deny-tools-by-default.md) · pinned_primary_source |
| O-APPROVAL | [docs/public-docs/components/approvals-and-hitl-durable.md](https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/docs/public-docs/components/approvals-and-hitl-durable.md) · pinned_primary_source |
| O-SELF | [docs/public-docs/deploy/self-hosting.md](https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/docs/public-docs/deploy/self-hosting.md) · pinned_primary_source |
| O-MULTI | [docs/public-docs/deploy/multinode.md](https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/docs/public-docs/deploy/multinode.md) · pinned_primary_source |
| O-VERSION | [docs/public-docs/help/versioning.md](https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/docs/public-docs/help/versioning.md) · pinned_primary_source |
| O-JOURNAL-CODE | [packages/core/src/runtime.ts](https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/packages/core/src/runtime.ts) · pinned_primary_source |
| O-RUN-CODE | [packages/core/src/runs.ts](https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/packages/core/src/runs.ts) · pinned_primary_source |
| LG-LICENSE | [LICENSE](https://github.com/langchain-ai/langgraph/blob/88bcebd3ffcc98d1ddc0ec80ce65283b8f43e99e/LICENSE) · pinned_primary_source |
| LG-PERSIST | [src/oss/langgraph/persistence.mdx](https://github.com/langchain-ai/docs/blob/43e52eefd92eecd5dce3ac61f3e4a3b9dfcc5875/src/oss/langgraph/persistence.mdx) · pinned_primary_source |
| LG-INT | [src/oss/langgraph/interrupts.mdx](https://github.com/langchain-ai/docs/blob/43e52eefd92eecd5dce3ac61f3e4a3b9dfcc5875/src/oss/langgraph/interrupts.mdx) · pinned_primary_source |
| AWS-RUNTIME | [AWS-RUNTIME](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agents-tools-runtime.html) · mutable_primary_documentation_snapshot |
| AWS-AUTH | [AWS-AUTH](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-oauth.html) · mutable_primary_documentation_snapshot |
| AWS-CONTRACT | [AWS-CONTRACT](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-service-contract.html) · mutable_primary_documentation_snapshot |
| AWS-LIFE | [AWS-LIFE](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-lifecycle-settings.html) · mutable_primary_documentation_snapshot |

[AWS 官方图标使用说明与素材包](https://aws.amazon.com/architecture/icons/)。

[O-LICENSE]: https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/LICENSE
[O-ARCH]: https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/ARCHITECTURE.md
[O-BOUND]: https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/product-boundary.json
[O-README]: https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/README.md
[O-DUR]: https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/docs/public-docs/concepts/durability.md
[O-RESUME]: https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/docs/public-docs/how-to/workflows/resume-after-a-crash.md
[O-AUTH]: https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/docs/public-docs/deploy/thread-resource-auth.md
[O-DENY]: https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/docs/public-docs/how-to/tools/deny-tools-by-default.md
[O-APPROVAL]: https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/docs/public-docs/components/approvals-and-hitl-durable.md
[O-SELF]: https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/docs/public-docs/deploy/self-hosting.md
[O-MULTI]: https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/docs/public-docs/deploy/multinode.md
[O-VERSION]: https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/docs/public-docs/help/versioning.md
[O-JOURNAL-CODE]: https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/packages/core/src/runtime.ts
[O-RUN-CODE]: https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/packages/core/src/runs.ts
[LG-LICENSE]: https://github.com/langchain-ai/langgraph/blob/88bcebd3ffcc98d1ddc0ec80ce65283b8f43e99e/LICENSE
[LG-PERSIST]: https://github.com/langchain-ai/docs/blob/43e52eefd92eecd5dce3ac61f3e4a3b9dfcc5875/src/oss/langgraph/persistence.mdx
[LG-INT]: https://github.com/langchain-ai/docs/blob/43e52eefd92eecd5dce3ac61f3e4a3b9dfcc5875/src/oss/langgraph/interrupts.mdx
[AWS-RUNTIME]: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agents-tools-runtime.html
[AWS-AUTH]: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-oauth.html
[AWS-CONTRACT]: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-service-contract.html
[AWS-LIFE]: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-lifecycle-settings.html

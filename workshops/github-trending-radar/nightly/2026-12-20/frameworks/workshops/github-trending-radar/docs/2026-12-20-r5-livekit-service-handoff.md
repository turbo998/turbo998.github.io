# LiveKit 设备售后预约：语音中断与人工接管不丢业务承诺

独立研究 ROUND 5 · 2026-12-20 夜间批次 · 主仓库 `livekit/agents`，固定提交 `35ad2fe58cfece5de1b05b0d4d8036a86267e4e2`。研究场景为**企业设备售后预约与人工服务调度**，不是医疗、紧急处置或自动维修指导。

[English FAQ](2026-12-20-r5-livekit-service-handoff.en.md) · [交互 H5](../deep-dives/2026-12-20-r5-livekit-service-handoff.html) · [封存证据与输入](../evidence/2026-12-20-r5-livekit-service-handoff.json) · [高分辨率 SVG](../../../assets/github-ai-radar-2026-12-20-r5-livekit-service-handoff.svg)

**证据读法：**仓库代码按 commit 固定；官方在线文档不冒充不可变版本，获取的完整原文与 SHA-256 封存在 JSON，文中短 ID 对应其条目。`metadata` 仅为检索时信息；`upstream_reported` 是上游功能/限制描述；`synthetic` 是本轮人为成本/业务假设；`local_reference` 仅为本地参考程序。没有部署产品、接真实电话、调用付费推理或测量厂商性能；未知价格、音频延迟、容量、SLA、生产隔离都为 `null`。

## 1. 执行决策：保留现有服务台，把语音与预约事务分开

**建议：用一个售后服务区域、一个预约类型，验证“能中断说话，但不重复预约；能转人工，但不丢已提交结果”。** 客户来电说设备型号、工单号和可用时间，助手查可预约时段并复述；客户确认后提交预约。客户突然插话“等一下，我想问保修”，或要求转人工时，企业必须知道预约究竟已提交、尚未提交还是状态未知。让 LLM 再问一遍、再调一次接口不是可靠恢复策略。

LiveKit Agents 适合需要自定义对话/模型、WebRTC 与电话接入、程序化工具和接管流程的团队。它是语音代理框架，不是完整的客服运营套件，也不是预约数据库。企业已有 Amazon Connect 呼叫中心、重点是队列/坐席/固定预约意图时，优先保留托管呼叫中心并用 Lex V2 + Lambda 接业务服务；不应为了更自由的模型重建全部坐席运营。[L-README] [A-OVERVIEW] [A-LEX]

**术语速读：**STT 把语音转文字，LLM 处理对话，TTS 把文字读出来；WebRTC 传输实时媒体，SIP 连接电话系统；CAS 是“比较并交换”，这里用容量修订号拒绝过期预约；outbox 是与业务提交一起保存、之后可靠发送的待发事件；CCaaS 是托管呼叫中心。

| 决策条件 | 先验证的路径 | 不是这个结论 |
|---|---|---|
| 有平台运维团队，必须控制媒体/工具边界，需要深度自定义语音 | LiveKit Agents + 自托管 LiveKit 媒体服务 | 开源即免运维、自动隔离或免费电话 |
| 同样需要定制，允许媒体/代理跨托管边界，运行团队有限 | LiveKit Cloud + 自有预约网关 | Cloud 替你验证客户身份/预约授权 |
| 已有多种传输适配和自定义音频处理，愿意维护管线 | Pipecat + 经批准的传输/部署 | Pipecat 自带完整客服队列或预约事务 |
| 已有托管坐席与队列，需求主要是受控意图和人工接管 | Amazon Connect Customer + Lex V2 + Lambda | 固定意图一定比自由对话差，或托管自带业务幂等 |

**落地边界：**第一阶段只接受已核验客户的已有工单；只查时段和预约，不收付款、不做远程维修、不做大规模外呼、不多租户共享实例。现有服务调度系统是预约与取消的唯一事实源。自托管试点放在经批准的企业网络，媒体入口、代理 worker、业务网关、数据存储分区；仅允许批准的模型出站。自有服务器仍会经 PSTN/SIP 运营商和模型供应商传输数据，不能称“全部不出企业”。[L-HOST] [S-README]

## 2. 客户 Q&A：中断、接管、身份和业务提交是四个不同状态

### Q1：什么时候选择开源 LiveKit，而不是 Pipecat 或托管呼叫中心？

当主要缺口是**可编程实时会话**而不是坐席运营，且团队能负责媒体、worker 生命周期、电话适配和观测时，LiveKit 值得试点。Pipecat 的核心是可组合管线与 frames，适合已有处理器/传输资产的团队；本轮没有运行它，不能宣布谁更快。Amazon Connect Customer 的官方范围包含队列、路由、坐席工作区和运营分析；若这些已经存在，重新建设它们通常不是本项目目标。[P-README] [P-FRAMES] [A-OVERVIEW]

选择 Cloud 的条件是数据边界与合同已批准，不是“没有运维所以可以忽略授权”。不同平台都要接同一个受控预约服务，才能公平比较工作量和失败恢复。不要把语音框架、模型 API、PSTN 运营商与 CCaaS 当作同一层产品。

### Q2：端到端如何接企业服务台？

来电经过企业批准的 SIP trunk 与入站调度规则进入媒体房间；Web 客户端先到企业身份后端，后端发行限定房间/身份/权限的短期 JWT。代理 worker 从媒体服务接 job，用 STT–LLM–TTS 或批准的 realtime 模型理解请求。LLM 只产生工具参数，不能决定 tenant、客户身份或权限。[L-README] [L-AUTH] [L-GRANTS]

**自有预约网关**从已核验服务会话读取主体和工单授权，查询时段并生成带修订号的预约意图；复述并确认后，以稳定业务 key、payload hash 和容量版本条件提交。业务服务原子保存预约和幂等结果，返回回执；回执读取、审计和必要通知通过持久日志/outbox 衔接。这个事务/outbox 是**建议的企业设计**，不是声称框架内置。只有业务系统支持条件提交/幂等或能加适配层，才允许自动预约；否则保持人工提交。

### Q3：客户打断助手，正在运行的预约工具会不会取消？

**默认不会因此自动取消业务工作。** 官方工具文档写明：用户插话可中断工具所在语音回合，但工具继续后台运行到返回；已完成工具的结果可能被保留。Python 固定源码也显式处理在中断后完成的工具结果。停止 TTS、改变聊天上下文、取消本地 task 和撤销远端预约是不同操作。[L-TOOLS] [L-ACTIVITY]

只读查询可按 SDK 的取消机制传播取消信号；有副作用的请求若已送到后端，即使连接断开，也必须按幂等 key 查询真实状态。**不说“已取消”，除非预约系统确认取消完成。** 本轮用本地参考程序演示“speech epoch 增加但预约回执仍存在”，没有测真实音频或 SDK 调度。SDK 行为按所用版本/语言复核，在线文档与固定提交存在版本漂移的可能。

### Q4：关闭中断能解决预约竞态吗？

不能。官方文档提供不可中断工具等控制，但阻止说话中断不等于跨数据库事务、撤销、身份或确认。网络超时、worker 重启、重复 webhook、两个客户争同一时段仍会发生。[L-TOOLS]

设计上分开两类编号：`speech_epoch` 只代表输出是否过时；`authority_epoch` 是业务写入权限的 fencing token（栅栏编号）。客户插话只使旧语音失效；人工接管开始时冻结新的自动提交并递增权限编号。已进入业务事务的请求可能仍完成，必须在接管资料中查回执。真正防止旧 worker 写入，需要业务后端在同一事务内验证最新编号，而不是只在代理进程里检查。

### Q5：转到另一个 AI Agent，与转真人有什么不同？

LLM 工具返回 Agent 可以切换内部代理；它不等于电话接入真人。官方文档说明，被中断的内部 agent handoff 不生效，Python 与 Node.js 的历史记录方式不同；不能把“发出了 handoff”当完成。[L-TOOLS]

真人 warm transfer 通常先让客户等待，再拨入独立咨询房间，向人工提供上下文，然后把人工移入客户房间；失败可回到客户。固定源码含 `beta.workflows.WarmTransferTask`；在线文档将预置任务明确标为 **BETA、Python 可用，Node.js 不提供此预置任务**。手工流程示例并不改变该限制。外拨 trunk、允许拨号目标、振铃/咨询超时、号码权益与服务商互通需要另评审。[L-WARM] [L-TRANSFER]

### Q6：人工没有接通，怎样不丢客户也不重复预约？

企业接管状态应区分 `consulting / accepted / failed / uncertain`。开始接管先冻结新的自动写；咨询包包含工单、客户核验状态、已确认意图、已提交回执、未决请求和权限编号，**不能只传一段模型摘要**。收到经过认证、绑定 transfer attempt 的接管确认后才让人工取得写权限；重复确认要幂等。

明确知道人工未加入时可恢复自动处理并发新权限编号；如果媒体合并状态未知，保持冻结并核对参与者和业务日志。按超时直接恢复可能造成双 owner。Cold transfer 使用 SIP REFER，官方说明会结束客户的 LiveKit 会话；不要把 cold transfer 当作能继续控制双方会话的 warm transfer。[L-TRANSFER] [L-COLD]

### Q7：来电显示、房间 token、MCP 或模型工具 schema 能证明客户有权预约吗？

都不能单独证明。来电显示只是接入元数据，不等于已核验账号；Web token 的房间权限是媒体访问权限，不是工单访问权。生产 token 要由后端生成，官方开发 token server 被明确描述为不适合生产安全。[L-AUTH] [L-GRANTS]

服务后端绑定主体—客户—工单关系，校验确认的参数与当前容量；不要采用模型、浏览器或号码带来的 `tenantId`。工具/MCP/RPC 是调用协议，不负责企业身份或审批。对电话用户用企业批准的低摩擦核验或安全链接；未核验只能查询公开服务信息或转人工，不收集敏感验证信息到聊天记录。

### Q8：自托管实际要维护什么，哪些上游数字不能直接拿来 sizing？

LiveKit 媒体服务器、SIP/运营商互通、worker 池、STT/LLM/TTS 出站、预约网关和日志各自有运行 owner。官方文档说 worker 用 WebSocket 注册接收 jobs，不需要为 worker 暴露公网入站口；**媒体与电话入口仍需单独网络规划**。滚动升级要先停止接新 job 并等待长会话排空，不能按短 HTTP 请求的方式直接缩容。[L-HOST] [S-README]

上游自托管页的 4 核/8GB、10–25 jobs 只是起始建议；其 30 个代理负载案例只描述 VAD、循环语音和输出正弦波，不是完整预约业务的模型/工具/SIP容量。本文不把它换算成承诺并发。测量前先定义首音延迟、误中断率、预约完成率、接管成功率与 drain 失败；本轮这些产品指标均为 `null`。

### Q9：Amazon Connect 的托管路径为什么也需要自己的预约事务？

Connect flow 能用 Lambda 调用企业服务，Lex V2 能采集意图和参数；坐席安全 profiles 控制控制台/CCP 权限，但不是客户工单授权。[A-LEX] [A-LAMBDA] [A-SECURITY]

当前官方 Lambda block 文档分别写明同步等待最多 **8 秒**、异步最多 **60 秒**；异步调用会继续到下一个 block，可配 Wait；错误/限流可重试。另一个集成页仍强调同步 8 秒与串行函数总时长。因此引用时区分模式，不能说“托管 Lambda 全部只等 8 秒”，也不能把异步 60 秒当作无限长业务事务。重试会重送副作用，仍要稳定幂等 key、状态查询和 Error/Timeout 到人工的分支。[A-LAMBDA-BLOCK] [A-LAMBDA]

### Q10：许可、隐私和生产 SLA 能怎样承诺？

固定 `livekit/agents/LICENSE` 和 `livekit/livekit/LICENSE` 为 Apache-2.0，Pipecat 根许可为 BSD-2-Clause。但 Agents 另有 **MODEL_LICENSE**：所覆盖 LiveKit proprietary models 只能与 LiveKit Agents framework 一起用，不能推导模型权重也受 Apache-2.0，或可直接移到 Pipecat。[L-LICENSE] [S-LICENSE] [P-LICENSE] [L-MODEL-LICENSE]

Cloud、电话、模型插件、增强降噪、第三方模型和支持协议各自审查；开源许可不提供托管服务 SLA/地域/隔离证据。本文没有获得合同、租户隔离验证、RPO/RTO 或生产验收，所以不承诺这些。图中 LiveKit/Pipecat 使用原始官方 banner/logo，AWS 图标来自 AWS 官方 2026-07-31 architecture package，原字节与来源哈希封存；仅作技术说明，无背书，商标权不随代码许可转让。[A-ICONS]

## 3. 三张 Mermaid 图：先选缺口，再分边界，最后看失败序列

**选型树（规则是本轮设计，不是厂商评分）：**

```mermaid
flowchart TD
  A["售后预约项目"] --> B{"主要缺口是坐席队列与运营吗"}
  B -->|是| C["优先保留 Amazon Connect Customer"]
  C --> D["Lex V2 意图 + Lambda + 自有预约事务"]
  B -->|否| E{"已有可组合管线与传输资产吗"}
  E -->|是| F["评估 Pipecat + 自有接管适配"]
  E -->|否| G{"能承担媒体与 worker 运维吗"}
  G -->|是| H["LiveKit Agents + 自托管媒体"]
  G -->|否| I{"托管数据与电话边界已批准吗"}
  I -->|是| J["LiveKit Cloud + 自有预约网关"]
  I -->|否| K["暂停扩展；保留人工服务"]
  D --> L["共同门禁：客户核验 / 参数确认 / 幂等 / 接管"]
  F --> L
  H --> L
  J --> L
```

**集成架构（实线数据流；不是现成部署模板）：**

```mermaid
flowchart LR
  subgraph EX["外部边界：客户、运营商、批准模型"]
    P["客户电话 / Web"]
    SIP["企业批准 SIP trunk"]
    M["批准 STT / LLM / TTS"]
  end
  subgraph RT["实时会话区：媒体与 worker"]
    R["LiveKit media room"]
    W["LiveKit Agents worker"]
    C["私有咨询房间"]
  end
  subgraph BIZ["企业业务区：身份与持久事务"]
    ID["身份后端 / 房间 JWT"]
    G["预约网关 / authority epoch"]
    DB["现有调度系统 / 容量 CAS / 幂等回执"]
    O["审计日志 / outbox / 人工工作台"]
  end
  P --> SIP --> R
  P --> ID --> R
  R <--> W
  W <--> M
  W -->|"工具参数不是授权"| G
  ID -->|"已核验主体与工单"| G
  G --> DB --> O
  W --> C --> O
  O -->|"已认证接管确认"| G
```

**业务序列（已有预约可能完成；接管必须对账）：**

```mermaid
sequenceDiagram
  participant C as 客户
  participant A as 语音代理
  participant G as 预约网关
  participant D as 调度系统
  participant H as 人工坐席
  C->>A: 核验后提出预约
  A->>G: 查时段、生成有修订的意图
  G-->>A: 复述参数与确认凭据
  C->>A: 确认此意图
  A->>G: 提交 key、hash、authority epoch
  G->>D: 事务验证授权、容量与幂等
  C->>A: 插话并要求转人工
  Note over A,G: 停旧语音不等于撤销预约
  D-->>G: 已提交回执或状态未知
  A->>G: 开始接管，冻结新自动写
  G-->>A: 当前回执与未决请求
  A->>H: 私有咨询与结构化接管包
  alt 人工认证接管并确认加入
    H->>G: transfer attempt 接管确认
    G-->>H: 新权限编号
    H->>C: 按真实回执继续服务
  else 明确未接通
    A->>G: 失败、确认未加入
    G-->>A: 恢复自动 owner 与新编号
    A->>C: 解释状态、继续或约回拨
  else 状态未知
    G-->>A: 保持冻结，人工核对媒体与预约
  end
```

## 4. 同类方案矩阵：比较相同业务边界，不混用产品层

| 路径 | 适用性/不适用 | 企业集成与接管 | 运行责任 | 授权、协议、许可 | TCO 必问 |
|---|---|---|---|---|---|
| LiveKit Agents + 自托管媒体 | 定制会话与边界控制；不是完整 CCaaS | WebRTC/SIP、工具网关；Python beta warm transfer；对接现有人工工作台 | 企业负责媒体、trunk、workers、升级、排空、观测与存储 | JWT 房间 grants ≠ 工单授权；框架/媒体 Apache-2.0；模型另审 | 运行人力、冗余/闲置、运营商、模型、出站与支持 |
| LiveKit Cloud + 自有网关 | 定制但希望减少运行基础设施；托管边界必须获批 | 框架业务接口保留；媒体/代理部署模式按合同确认 | 服务商运行其托管组件；企业仍管应用、工具、数据和失败恢复 | 托管条款与地域未知；不能由 OSS 推导 Cloud SLA | 平台/分钟/模型/电话组合报价及双腿咨询时间 |
| Pipecat + 自托管传输 | 已有管线/处理器资产；非坐席运营替代品 | frames + 服务/传输适配；需自有人工接管与事务层 | 企业负责选用传输、管线、部署、观测和业务状态 | `InterruptionFrame` 停管线输出不证明远端回滚；BSD-2-Clause；依赖另审 | 改造/集成人力、选用媒体与模型、闲置与故障定位 |
| Amazon Connect Customer + Lex V2 + Lambda | 现成托管队列/坐席，受控预约意图；自由模型流程需另评估 | flows/Lex 参数/Lambda 企业网关；利用坐席与队列，仍需预约对账 | AWS 托管相关服务；企业管 flow、IAM、业务 API、区域/配额和联动 | CCP profiles 与 Lambda resource policy ≠ 客户授权；托管条款非 OSS；同步/异步分模式 | 电话、Lex、Lambda、启用功能、日志、坐席流程维护与支持 |

依据：[L-README] [L-HOST] [L-TOOLS] [L-TRANSFER] [P-README] [P-FRAMES] [A-OVERVIEW] [A-LAMBDA-BLOCK] [A-SECURITY]。本轮不排列延迟/准确率/生产能力名次。托管方案的单一区域可用性、号码国家/权限、服务合同和租户设计都待项目级核验。

## 5. 合成业务/TCO 与本地参考：看报价余量，不编厂商价格

**所有金额为 synthetic USD 规划单位，不是厂商报价。** 假设每月 10,000 通、每通 6 分钟；30% 通话能真正完成预约并减少 4 分钟人工工作，人工机会成本 USD 40/小时。则电话量 `60,000 分钟`，机会价值 `10,000 × 0.30 × 4 ÷ 60 × 40 = 8,000`。它是容量重分配价值，不等于裁员节省；30% 未测，也不能把误预约、失败接管和返工算成成功。

工程/运维假设 USD 80/小时，实施费用按 12 月摊销。下表固定分配基础设施也是假设；托管项填 0 只表示**未在这个内部小计分配基础设施**，不代表服务免费。

| 路径 | 实施小时 | 月运维小时 | 假设月分配基础设施 | 报价前内部小计 | 剩余外部报价余量 |
|---|---:|---:|---:|---:|---:|
| LiveKit 自托管 | 360 | 60 | 600 | 7,800.00 | 200.00 |
| LiveKit Cloud | 300 | 32 | 0 | 4,560.00 | 3,440.00 |
| Pipecat 自托管 | 380 | 56 | 550 | 7,563.33 | 436.67 |
| Connect 托管路径 | 200 | 20 | 0 | 2,933.33 | 5,066.67 |

`内部小计 = (实施小时/12 + 月运维小时) × 80 + 分配基础设施`。`余量 = 机会价值 − 小计`；再减**尚未知的外部总报价 Q**才能得净值，所以 `total/net = null`，不是已经赚了这些钱。Q 必含未分配的电话/媒体/平台、双腿咨询、STT/LLM/TTS、日志保留、带宽、冗余、支持与税费；已计入的成本不可重复。H5 的 `Q` 是使用者统一输入的合成情景，不是同一供应商报价或真实比较。

**敏感性：**完成比例 10%/30%/50% 时机会价值分别 2,666.67 / 8,000 / 13,333.33。10% 下连 Connect 路径的内部小计也超出机会价值；50% 下 LiveKit 自托管报价余量变成 5,533.33，但完成率未验证。固定 30% 时若只省 2 分钟，价值减半为 4,000。低通量时固定运维占比高；增量市场业务、全员实时助理等不同目标不能套这张表。

**可运行参考，不是产品 benchmark：**

```text
node workshops\github-trending-radar\tools\2026-12-20-r5-livekit-service-handoff-reference.mjs
node --test workshops\github-trending-radar\tools\2026-12-20-r5-livekit-service-handoff.test.mjs
```

默认命令只做参考逻辑与静态检查，浏览器测试明确跳过。已有 Puppeteer/Chromium 时，可在 PowerShell 设 `$env:R5_BROWSER_VALIDATION='1'` 再运行测试；`R5_BROWSER_EXECUTABLE` 可指定已有 headless-shell 可执行文件。`R5_SEAL_DIAGRAMS='1'` 重新从 Mermaid 源码渲染并封存图形；它会更新本轮生成文件，而不是部署产品。本轮实际执行了 21 项检查，包括浏览器项；Windows 浏览器 profile 的延后清理由本轮本地工具完成。

程序在合成已核验 claims 上模拟预约网关，覆盖正常预约、插话后回执、JSON checkpoint 重新加载后的重试、错 tenant、未核验来电、过期时段、改参数须重确认、接管冻结、已知失败恢复、未知状态继续冻结、重复人工确认和错误 transfer ID 共 **12 个夹具**。实际本地运行结果/墙钟时长在 evidence 中封存；时长只包含顺序 JavaScript 参考逻辑，不能当 LiveKit 延迟、并发能力或厂商成功率。这里不是 7-card 模型评测，不生成厂商分数。

**局限：**该模型无真实认证、确认过期策略、数据库并发、分布式事务、SIP、语音识别和云调用；JSON reload 演示状态恢复不等于持久数据库 crash safety。真实实现需要数据库唯一约束/条件更新、事务内权限栅栏、确认 TTL、可靠 outbox、回执对账与独立故障注入。参考状态机是企业设计示例，不修改任何上游 SDK。

## 6. 企业评审清单：通过业务安全和接管验收，才扩大范围

- [ ] **业务 owner：**售后负责定义适用工单、预约/取消语义、成功口径与返工；不自动远程修理或紧急处置。
- [ ] **身份与权限：**来电显示不能授权；Web JWT 后端发行且限定房间；工单权限取已核验主体；电话未核验有人工兜底。
- [ ] **事务：**确认绑定 tenant/工单/时段/revision/hash/TTL；容量 CAS、稳定 key、原子回执；超时先查询，不盲重发。
- [ ] **接管：**冻结新自动写、事务栅栏、认证 transfer ACK、结构化已提交/未决包；已知失败可恢复，未知状态不双 owner。
- [ ] **音频与电话：**测试语言/口音、噪声、静默、插话、DTMF、号码目标 allowlist、trunk 故障和跨运营商转接；咨询资料不泄给客户音轨。
- [ ] **网络与运行：**媒体入口与 worker 出站分开评审；部署/扩容/排空/恢复 owner；试点与生产分离；密钥轮换和日志脱敏。
- [ ] **数据治理：**录音/转写取得合法依据；最小化、地域、保留/删除、模型出站、第三方处理协议；不把开放源码当合规证明。
- [ ] **选型与合同：**核验框架/模型/插件不同许可；Cloud/CCaaS 地域、配额、号码、SLA/支持与价格取得正式证据。
- [ ] **验收：**分别测首音延迟、误中断、正确预约/取消、接管成功、异常恢复与人工返工；设定项目 SLO 后再测，本轮没有填数。
- [ ] **退出：**通话状态、预约事实、审计和接口不绑模型摘要；可关闭自动提交，回到现有坐席；研究包仅本地提交，未发布。

**封存来源目录：**仓库 commit 不代表已发布稳定版本。下面是引用入口，JSON 包含所有获取内容、哈希、许可快照、原始官方图标以及量化输入。LiveKit 文档仓库未公开可取，本轮明确使用官方文档内容哈希封存；Amazon Connect 官方页当前使用 **Amazon Connect Customer** 新名称，不拿旧品牌假定新功能。

[L-README]: https://github.com/livekit/agents/blob/35ad2fe58cfece5de1b05b0d4d8036a86267e4e2/README.md
[L-LICENSE]: https://github.com/livekit/agents/blob/35ad2fe58cfece5de1b05b0d4d8036a86267e4e2/LICENSE
[L-MODEL-LICENSE]: https://github.com/livekit/agents/blob/35ad2fe58cfece5de1b05b0d4d8036a86267e4e2/MODEL_LICENSE
[L-ACTIVITY]: https://github.com/livekit/agents/blob/35ad2fe58cfece5de1b05b0d4d8036a86267e4e2/livekit-agents/livekit/agents/voice/agent_activity.py
[L-WARM]: https://github.com/livekit/agents/blob/35ad2fe58cfece5de1b05b0d4d8036a86267e4e2/livekit-agents/livekit/agents/beta/workflows/warm_transfer.py
[S-README]: https://github.com/livekit/livekit/blob/1aa082dced71248e669f6be91cee42f4cf1afbb8/README.md
[S-LICENSE]: https://github.com/livekit/livekit/blob/1aa082dced71248e669f6be91cee42f4cf1afbb8/LICENSE
[P-README]: https://github.com/pipecat-ai/pipecat/blob/a5dc0dd4782b5df7a6750de03d47fa6d44b2a832/README.md
[P-LICENSE]: https://github.com/pipecat-ai/pipecat/blob/a5dc0dd4782b5df7a6750de03d47fa6d44b2a832/LICENSE
[P-FRAMES]: https://github.com/pipecat-ai/pipecat/blob/a5dc0dd4782b5df7a6750de03d47fa6d44b2a832/src/pipecat/frames/frames.py
[L-TOOLS]: https://docs.livekit.io/agents/logic/tools/definition.md
[L-TRANSFER]: https://docs.livekit.io/telephony/features/transfers/warm.md
[L-COLD]: https://docs.livekit.io/telephony/features/transfers/cold.md
[L-HOST]: https://docs.livekit.io/deploy/custom/deployments.md
[L-AUTH]: https://docs.livekit.io/frontends/build/authentication.md
[L-GRANTS]: https://docs.livekit.io/frontends/reference/tokens-grants.md
[A-OVERVIEW]: https://docs.aws.amazon.com/connect/latest/adminguide/what-is-amazon-connect.html
[A-LEX]: https://docs.aws.amazon.com/connect/latest/adminguide/amazon-lex.html
[A-LAMBDA]: https://docs.aws.amazon.com/connect/latest/adminguide/connect-lambda-functions.html
[A-LAMBDA-BLOCK]: https://docs.aws.amazon.com/connect/latest/adminguide/invoke-lambda-function-block.html
[A-SECURITY]: https://docs.aws.amazon.com/connect/latest/adminguide/connect-security-profiles.html
[A-ICONS]: https://aws.amazon.com/architecture/icons/

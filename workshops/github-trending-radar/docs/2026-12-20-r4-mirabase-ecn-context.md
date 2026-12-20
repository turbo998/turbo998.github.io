# Mirabase 制造业 ECN：版本化上下文与派生记忆失效

独立夜间 **Round 4** · 研究日 2026-12-20 · 一手核验日 2026-12-21（BJT）。本轮研究的是工程变更通知（ECN）的**修订一致性与上下文生命周期**，不是知识交班、采购审批或事件调查。场景取自常见企业流程，客户、数据与经济性全部合成；未交付真实客户系统。

[English FAQ](2026-12-20-r4-mirabase-ecn-context.en.md) · [独立交互 H5](../deep-dives/2026-12-20-r4-mirabase-ecn-context.html) · [封存来源与输入](../evidence/2026-12-20-r4-mirabase-ecn-context.json) · [高分辨率 SVG](../../../assets/github-ai-radar-2026-12-20-r4-mirabase-ecn-context.svg)

## 1. 执行决策：把 Mirabase 放在受控上下文层，不替换 PLM 的发布权

**建议：以一个产品项目的“已发布 ECN 影响分析包”做只读试点。** Mirabase 把文件、不可变版本、派生知识/记忆和带引用的任务上下文放在同一个系统，值得验证“变更后是否仍引用旧修订”。但“写入成功”“检索已更新”“旧记忆已退役”“工程发布已批准”是四件不同的事。不能因为有引用，就让代理直接修改 BOM、工艺参数或生产工单。[M-CON] [M-ARCH]

**真实应用场景形态：制造企业工程师处理供应商规格修订。** PLM（产品生命周期管理）系统发布 ECN，附件包括规格书、测试记录与受影响零件清单。助手为工程师整理：哪些已发布要求变了、依据是哪一份文件的哪一修订、哪些副本或旧记忆冲突、哪些问题仍需工程人员确认。最终输出是证据清单和差异摘要，发布决定仍在 PLM。用合成的紧固参数说明版本追踪，不构成工程操作建议。

| 企业主要缺口 | 优先路径 | 不应推导 |
|---|---|---|
| 代理经常拿到旧修订，需要文件—记忆—引用联动 | Mirabase 自托管受控试点 | 引用正确就等于工程判断正确 |
| 已有 Microsoft 365 文件协作和审批，缺少上下文适配 | SharePoint Online + Microsoft Graph + 自有修订门禁 | 新建一套文件库天然更好 |
| 需要自托管文件协作、版本下载/恢复，代理上下文不是主要需求 | Nextcloud + 独立上下文适配器 | 文件版本历史等于派生记忆治理 |
| 缺少运行团队、允许新的托管数据边界 | 同时评估 Mirabase Cloud；先审查合同和功能差异 | OSS 代码证明托管 SLA、地域或生产隔离 |

**可落地边界：一个业务域、一个项目 Space、单机部署拓扑、只读发布源、人工审批。** 不做多租户 SaaS、不自动发布设计变更、不迁移正式档案；容器、备份、访问控制和模型出站都由企业评审。根许可文件为 Apache-2.0；“托管同一引擎”是上游描述，不是本轮部署结论。[M-LIC] [M-ED] [M-HOST]

## 2. 客户 Q&A：版本、记忆、权限和工程审批分别治理

### Q1：什么时候选 Mirabase 开源，而不是 Nextcloud 或云服务？
当主要成本来自多个代理重复读取、混用旧版本和无法解释记忆来源，并且团队能维护有状态服务时，优先测试 Mirabase。若主要需要人工文件协作和版本恢复，Nextcloud 更贴近原需求；已有 Microsoft 365 文件治理时，优先在 SharePoint 外加上下文门禁，避免复制权限和档案。它们都不是 PLM；比较的是能否形成可靠的**已发布修订证据包**，不是谁功能列表更长。[M-ARCH] [N-VER] [S-VER]

### Q2：端到端要怎么接企业系统？
PLM 发布事件经签名/来源校验后进入接入服务；连接器从 PLM 重新读取当前发布状态、稳定文档 ID、修订号和附件哈希，再按项目映射到 Space。持久队列分开处理“附件已提交”和“索引可用”。身份后端依据已认证的主体与项目成员关系选择 Space，不能采用浏览器提交的 projectId 作为授权。

Mirabase 负责版本化来源、处理和上下文组装；企业修订登记簿负责 PLM 修订与 Mirabase Entry/version 的映射。上下文返回后，确定性门禁再次读取当前发布登记簿，检查每个引用的版本、摘录和来源访问权。工程师看到冲突和未完成处理项，而不是得到静默降级的旧答案。最终发布由 PLM API 的版本条件或人工流程确认；跨系统之间仍有竞态，不能把最后一次读取宣传为全局事务。

### Q3：为什么文件刚更新，助手仍可能看到旧要求？
固定版本区分 `latest_version_id`（最新提交，默认文件读取）和 `current_version_id`（供搜索/上下文使用的已处理版本）。新版本处理中，两者可能不同。上游另有小文本即时词检索路径；不能假定所有格式、所有检索路线立即一致。**工程发布包必须按来源版本验证，不能只看 HTTP 成功或任意一个 indexed 状态。**[M-CON] [M-ARCH]

记忆也不是立即全部重写：原引用在新文本中仍存在时，来源可迁移且不调用模型；引用消失时先标为 stale，记忆可能继续使用到新提取替换它。上游报告默认 **6 小时 stale grace**，定期 sweep 才退役未替换项。因此本轮建议包门禁独立拒绝 stale 或来源版本不匹配的派生记忆，而不是等 grace 到期。该默认值来自源码文档，不是本轮计时。[M-ARCH]

### Q4：分支和 proposal 能保证代理只提案、不改生产吗？
它们可辅助文件变更评审，不能替代企业发布授权。分支文件合并前不进入搜索；上游说明最多 **1,000 路径**合并是全有或全无，更大合并按任务分块。`write_mode: proposal` 针对代理修改**其他成员**文件；REST 需 `Prefer: handling=proposal`，缺少时返回 `403 proposal_required`。不要误认为所有新建/自有文件都会自动进入同一审批路径。[M-ARCH] [M-REV]

提案冲突返回 `409 proposal_conflict`，需要基于当前版本重新提案；已决定则为 `409 proposal_closed`。本轮把评审后的内容放到独立的“已发布”接入路径，PLM 批准与上下文提案不是同一个批准。也不把 1,000 路径的单次合并限制当作系统容量或性能结果。

### Q5：两个文件说不同要求，是否“更新日期较新”自动胜出？
不是。上游说明，每个文件只沿自己的修改链更新记忆；PDF 与 Markdown 副本是独立来源，修改其一不会同步另一份。不同文件的矛盾可能都保留为 current；只有相同字节才标为 duplicate。**先按 PLM 的权威来源和发布修订选取，再把副本冲突显式交给人。** 模型不能凭时间戳裁定工程标准。[M-ARCH]

参考程序演示两个来源对同一属性值冲突时拒绝“ready”。它只比较人工给定的合成属性，不证明能自动从 PDF 提取语义冲突；真实系统需字段标准化、抽取评审与来源权威规则。

### Q6：Space、MCP 和引用已经有了，还需要自有授权吗？
需要。Space 是上游权限/路径边界；未指定 `space_ids` 时，搜索/上下文可以读取**该 key 能读的所有 Space**，不是只读 default。为一个项目服务时必须显式限制 Space。每个代理独立 principal/key，最小 capability，限定 read/write root；根 key 不给客户端。[M-CON] [M-REV]

自托管引擎没有 Cloud 的 MCP OAuth 登录，客户端使用 API key；企业身份后端负责接入 SSO、项目成员与撤销，不假装源码自带完整企业 SSO。第三方附件应考虑 `memory_exclude` 或 index-only；不向读不可信内容的代理授予 `memory:confirm`，把候选记忆送评审；禁止其写 `/.mirabase/skills/`。标签与引用不能消除提示注入风险，也不能作为代码沙箱。[M-ED] [M-SEC]

### Q7：`as_of` 或导出能直接满足工程档案与审计保留吗？
不能。上游 `as_of` 是最近 **90 天**的索引过滤，使用**今天的权限**，不重放历史权限；部分记忆视图仍不包含在历史包中。这不是合规级时间旅行或历史授权证明。[M-ARCH]

跨部署 Space 导出主要搬运最多 **10,000 个路径文件的最新版本**；旧版本、metadata、部分无路径内容、记忆评审/纠正/遗忘、principals、keys、audit 不随该导出完整迁移。记忆在目标重新提取。不要把“地址和 key 改一下”理解为完整档案迁移。正式发布附件和不可变发布清单保留在现有档案系统，另外演练数据库/对象/索引的协调备份。[M-ED] [M-RUN]

### Q8：企业试点实际部署在哪里，哪些能力未验证？
推荐在经审查的企业网络里运行一个单机 Compose 拓扑：引擎/API 与 worker、PostgreSQL、Qdrant、SeaweedFS（S3 兼容）及经批准的 embedding endpoint。上游也提供 starter、Helm 与 AWS 模板；本轮没有运行它们，不能借模板声称高可用或隔离已通过。starter 是本地评估路径，不直接用于正式数据。[M-HOST] [M-OPS]

外部 OCR、embedding、语言模型属于另外的数据处理边界，按文档类型允许或拒绝出站。本轮**不下载模型、不部署云、不调用付费推理**。先验证来源写入/索引状态、权限负测、备份恢复、密钥轮换和审计；若没有这些 owner，暂停扩展。正式 SLA、RPO/RTO、租户隔离验证、地域与支持合同都未取得，证据值为 null。

### Q9：保留 SharePoint 时，Graph delta 如何接，不会漏修订吗？
先处理所有 `@odata.nextLink` 页，再持久保存最后的 `@odata.deltaLink`；删除项用 `deleted` facet 清理本地索引/派生包。delta 返回项目的**最新状态，不是每一次变化事件**；同一 item 多次出现要采用最后出现项。token 失效的 `410 Gone` 要按服务返回的重新同步指引重建状态。因此不能把它当作“完整 ECN 审计日志”；发布事件/清单另取自 PLM。[S-DELTA]

Graph Selected 权限需要管理员 consent、对目标资源显式赋权、token 携带对应 scope，三者缺一不可；还要验证目标 endpoint 与 scope 兼容，不能假定一个 Selected scope 自动适用于所有调用。同步账户能读文件，不表示最终工程师能读；服务端交付前仍需对象授权。SharePoint 版本保留受管理员配置约束，也不能保证永久保存每次编辑。[S-SCOPE] [S-VER]

### Q10：Nextcloud 的版本 API 可以复用吗？
可以通过 WebDAV `PROPFIND` 枚举文件版本，下载/恢复能力由官方版本端点提供；正常文件上传和版本记录仍由服务器管理。默认版本老化与空间回收会删除旧版；命名版本可排除自动到期，但这不是不可删除的法定留存。上下文索引、修订映射、源 ACL 检查和派生记忆失效仍需独立实现。Nextcloud server 根许可为 AGPL-3.0 文本；应用、商业订阅和修改后网络服务义务需法务分别审查。[N-DAV] [N-VER] [N-RET] [N-LIC]

## 3. 三图：先选责任边界，再画集成与变更时序

Mermaid 为可复制源图；H5 提供无需外部脚本的 SVG 总图。框中企业门禁是**设计建议**，不是 Mirabase、Nextcloud 或 SharePoint 的现成 PLM 连接器。

```mermaid
flowchart TD
  A{"主要缺口？"} -->|"代理引用旧修订"| B{"愿意承担有状态运行？"}
  B -->|"是；允许自托管"| M["Mirabase 受控上下文层"]
  B -->|"否；托管边界可审查"| C["评估 Mirabase Cloud 合同与差异"]
  A -->|"已有 M365 文件治理"| S["SharePoint Online + Graph + 修订门禁"]
  A -->|"自托管文件协作为主"| N["Nextcloud + WebDAV + 上下文适配器"]
  M --> G["共同门禁：发布修订 / 来源 ACL / 引用 / stale"]
  C --> G
  S --> G
  N --> G
  G --> P["PLM 保留工程发布权；冲突交人工"]
```

```mermaid
flowchart LR
  subgraph CP["企业控制面"]
    ID["SSO 主体 / 项目成员 / 撤销"]
    POL["来源权威 / Space 映射 / 数据出站 / 保留策略"]
    REL[("PLM 已发布修订登记簿")]
    HUMAN["工程审批；发布权不进入代理"]
  end
  subgraph DP["单项目上下文数据面"]
    PLM["只读发布附件"] --> IN["连接器：稳定 ID / 修订 / 哈希"]
    IN --> Q["持久队列：提交与索引分开"]
    Q --> ENG["上下文服务：版本 / 知识 / 记忆"]
    ENG --> STORE[("主数据库 + 对象 + 检索索引")]
    UI["工程师页面"] --> BFF["身份后端；显式项目授权"]
    BFF --> ENG
    ENG --> GATE["版本与引用门禁；拒绝 stale / 冲突"]
    GATE --> PACK["证据清单 + 差异草稿 + 未完成项"]
  end
  ID --> BFF
  POL --> IN
  POL --> ENG
  REL --> GATE
  PACK --> HUMAN
  HUMAN --> REL
  ENG -. "可选；经批准数据" .-> MODEL["OCR / embedding / 语言模型边界"]
```

```mermaid
sequenceDiagram
  participant P as PLM 发布源
  participant C as 企业连接器
  participant M as 上下文服务
  participant G as 版本门禁
  participant H as 工程师
  P->>C: ECN-R2 已批准；附件与修订清单
  C->>P: 重新读取发布状态与附件哈希
  C->>M: 写来源新版本；记录 Entry/version 映射
  Note over C,M: latest 已提交；current 可能仍为 R1
  H->>M: 请求该项目的已发布影响分析
  M->>G: 引用版本、摘录、派生记忆与状态
  G->>P: 再核对当前发布修订与访问权
  alt 索引滞后、stale、冲突或权限撤销
    G-->>H: 暂不交付 ready 包；明确原因
  else 所有引用与权威发布版本一致
    G-->>H: 交付版本绑定的证据包
    H->>P: 通过现有 PLM 流程审查；按版本条件提交
  end
  Note over G,P: 跨系统不是全局事务；发布步骤仍需条件写或人工确认
```

## 4. 横向矩阵：比较整合责任，不编造产品分数

| 候选 | 适用性 | 集成方式 | 运维责任 | 授权 / 协议 / 许可 | TCO 关注 |
|---|---|---|---|---|---|
| Mirabase 自托管 | 代理文件与派生记忆需要来源版本联动 | REST `/v2`、MCP、SDK；自建 PLM 修订连接器和交付门禁 | 引擎/worker、DB/对象/索引、队列、模型出站、恢复、升级 | 根 Apache-2.0；principal/key + Space/root/capability；自托管无 Cloud MCP OAuth；不等于已测隔离 | 无源码授权费不等于低成本；状态与数据生命周期运维是主要增量 |
| Nextcloud 自托管 + 上下文适配器 | 人工协作、文件版本下载/恢复优先 | WebDAV 文件/版本 API；额外建设索引、发布清单和记忆治理 | 文件/数据库/应用/升级/备份，加自建适配器 | server 根 AGPL-3.0；源用户权限不自动传给外部索引；应用及订阅另审 | 复用文件协作可能降低迁移；适配器和重复存储可能增加 TCO |
| SharePoint Online + Graph + 门禁 | 已有 M365 文件治理，允许其托管边界 | Graph delta/versions；显式资源授权；PLM 发布日志另取 | Microsoft 托管文件平台；客户负责权限、连接器、同步游标、索引和回归 | 商业服务合同；Selected scopes 三步；版本保留依配置；本轮未验证 SLA | 必须区分现有订阅与新增许可、连接器/索引/模型/网络真实报价 |
| Mirabase Cloud 变体 | 希望复用 API，不自运维引擎 | 同引擎/SDK 是上游描述；Cloud MCP OAuth；提案用 key/API 评审 | 上游报告管理扩缩、备份、升级；企业仍管业务授权与数据处理 | Cloud 商业合同另取；Cloud console 当前不列 Reviews；地区/隔离/支持未核实 | 含模型不代表任何用量免费或长期成本固定；本轮不引用报价/性能 |

来源：[M-ED] [M-REV] [M-HOST] [N-DAV] [N-LIC] [N-RET] [S-DELTA] [S-SCOPE] [S-VER]。这些候选处在不同层级；需比较**同一 ECN 端到端能力与责任**。已有 PLM/M365/Nextcloud 不轻易迁移；先证明上下文增量收益，再决定是否更换来源系统。

## 5. 可复现业务/TCO：USD 2,900 是合成报价余量，不是厂商节省

**证据分类**：metadata=抓取时仓库信息；upstream_reported=固定源码/官方文档描述；synthetic=假设；measured_local_reference=本机确定性样例。Mirabase 固定提交 `041f7c3994f2c1e564c7314235333246c9c8917c`；另外三份仓库的完整 SHA 和每个来源原始 UTF-8 SHA-256 都在 JSON。没有产品/模型 benchmark，也没有七卡分数。

**合成月度输入（USD）**：300 件 ECN；每件减少 18 分钟查证/整理；完全成本人工费率 75/小时；建设成本按 12 月摊销。三个路径**使用同样的人工作业收益**，不是宣称产品节省相同或某产品更快。自托管 Mirabase：32 运维小时/月、450 基础设施占位/月、160 建设小时；Nextcloud 适配：24/350/140；已有 SharePoint 适配：10/150/100。这些成本全部是假设，不是供应商价格。

```text
benefit = changes × saved_minutes / 60 × loaded_hourly_rate
base = operations_hours × rate + infrastructure_placeholder + setup_hours × rate / months
Mirabase base = 32×75 + 450 + 160×75/12 = 3,850
Nextcloud base = 24×75 + 350 + 140×75/12 = 3,025
SharePoint adaptation base = 10×75 + 150 + 100×75/12 = 1,525
benefit = 300×18/60×75 = 6,750
pre_quote_margin = benefit - base → 2,900 / 3,725 / 5,225
after_quote_margin = pre_quote_margin - actual_remaining_quote
```

模型、商用支持、许可增量、备份/观测/网络/税费等剩余项未报价，`actual_remaining_quote=null`，所以完整净值为 **null**，不能补零。已有 M365 许可不被本轮计作零价格；应依据新增用户/功能是否需要增量许可取得报价。若仅作假设输入剩余成本 3,000/月，Mirabase 路径净值为 -100；这仍不是实账。

| ECN/月 | 节省分钟 | 合成收益 USD | Mirabase 报价前余量 | Nextcloud 报价前余量 | SharePoint 适配报价余量 |
|---|---|---|---|---|---|
| 100 | 6 | 750 | -3,100 | -2,275 | -775 |
| 100 | 18 | 2,250 | -1,600 | -775 | 725 |
| 100 | 30 | 3,750 | -100 | 725 | 2,225 |
| 300 | 6 | 2,250 | -1,600 | -775 | 725 |
| 300 | 18 | 6,750 | 2,900 | 3,725 | 5,225 |
| 300 | 30 | 11,250 | 7,400 | 8,225 | 9,725 |
| 600 | 6 | 4,500 | 650 | 1,475 | 2,975 |
| 600 | 18 | 13,500 | 9,650 | 10,475 | 11,975 |
| 600 | 30 | 22,500 | 18,650 | 19,475 | 20,975 |

在同样默认输入下，报价前整数盈亏平衡为 **172 / 135 / 68 件/月**；节省分钟或人工费率为 0 时该阈值为 null。H5 可改变业务量、分钟、费率和剩余报价，直接复算，不用厂商性能坐标。

**本地参考演示，不是 Mirabase 测试。** 一个无依赖 Node 程序使用可信主体/发布登记簿的合成快照，在交付前验证 Space、发布修订、latest/current、引用摘录哈希、stale 和记忆冲突。10 个固定样例中 1 个 ready，另外 9 个拒绝；拒绝类别为索引未就绪、发布变更、stale、撤权、错 Space、错引用版本、伪造摘录、源删除和双来源冲突。缺证据、无支持记忆和未发布新版本另有测试。

```powershell
node workshops\github-trending-radar\tools\2026-12-20-r4-mirabase-ecn-context-reference.mjs
node --test workshops\github-trending-radar\tools\2026-12-20-r4-mirabase-ecn-context.test.mjs
```

样例不使用 Mirabase SDK、不处理真实 PDF、不验证模型语义、网络认证、持久化或并发事务。观察仅证明本地策略示例按给定夹具运行；产品延迟、质量、云账单、SLA、生产隔离和就绪状态均为 **null**。实际执行结果与验证环境封存在 JSON；不是引用上游 LoCoMo 宣传数据，也不是模型评测。

## 6. 企业评审清单：先通过修订一致性与权限负测，再扩大范围

- [ ] 明确 PLM 是发布权威；建立稳定文档 ID、发布修订、附件哈希与 Entry/version 映射，不靠文件名/时间戳。
- [ ] 明确哪类文件可入库、哪些只能 index-only、哪些不得送外部 OCR/模型；第三方内容作为数据而非指令。
- [ ] 每个项目显式 Space，主体由身份后端推导；跨项目/撤权/目录 root/无路径内容的负向授权测试。
- [ ] 单独记录“提交成功”“索引可交付”“记忆来源已更新”；索引滞后与 stale 默认拒绝 ready，不静默使用旧要求。
- [ ] 双副本矛盾、重复字节、删除/恢复/永久清除、无引用、摘录不匹配逐项测试；抽取正确性另外人工评审。
- [ ] 提案模式覆盖新建、自有、他人、分支、合并、冲突与重提案；工程审批不能由代理自己的 proposal 完成。
- [ ] 客户端不持根 key；最小 capability；无不可信代理的 `memory:confirm`；限制 skills 写入；轮换/撤销可观测。
- [ ] Graph 同步处理全部分页、重复 item、删除、token 失效和权限变更；delta 不代替正式发布日志。
- [ ] 审查 Nextcloud/SharePoint 版本保留配置和实际归档策略；Mirabase export/as_of 不作完整历史审计证明。
- [ ] 单机状态、索引重建、DB/对象协调恢复、升级迁移、密钥管理和运行值班都指定 owner；RPO/RTO 先演练再承诺。
- [ ] 托管候选审查地域、数据处理/删除、隔离证据、商业条款、支持和真实报价；不从 README 推导 SLA。
- [ ] 用现场 ECN 数量、查证分钟和增量成本替换 synthetic；计量修订误用率、证据遗漏和人工复核时间。

**试点出口（设计门槛，不是本轮成绩）**：已发布修订无静默降级；所有授权/生命周期负测通过；跨系统发布条件与回滚明确；工程、数据、法务和运维 owner 签署。未经工程审批不修改生产配置或设计数据。

### 一手来源与素材责任

每个源码/文档链接固定到完整提交 SHA；JSON 保存 23 份来源原始内容、哈希和抓取时间。下面列出主要阅读入口，其余实现文件在证据中。SVG 使用 Microsoft 官方 SharePoint CDN 图标和 Nextcloud 官方仓库 logo 的**未修改原始字节**；普通矩形是能力框，不是自绘服务图标。AI 辅助整理，需企业工程评审；无私有链接、密钥或客户数据。

来源归属：Mirabase、Nextcloud 与 Microsoft Graph 文档贡献者。Nextcloud 文档的 [COPYING](https://github.com/nextcloud/documentation/blob/38e9cfb55beac3551edfe178ab104b9a57550f70/COPYING) 是 CC BY 3.0 文本；Graph 文档的 [LICENSE](https://github.com/microsoftgraph/microsoft-graph-docs-contrib/blob/bb9ba2fd2eb76d168b667f522aeda0d3c22fadc1/LICENSE) 是 CC BY 4.0 文本，均与产品/服务许可分开。JSON 另封存这两份许可通知；来源原文未改写，FAQ 是独立综合与翻译，不暗示官方背书。

| ID | 固定一手来源 |
|---|---|
| M-CON | [Mirabase concepts][M-CON] |
| M-ARCH | [Mirabase architecture][M-ARCH] |
| M-REV | [Members, Space access and reviews][M-REV] |
| M-SEC | [Security model][M-SEC] |
| M-ED | [Open source and Cloud boundary][M-ED] |
| M-HOST | [Self-hosting overview][M-HOST] |
| M-OPS | [Self-hosting runbook][M-OPS] |
| M-RUN | [Operations][M-RUN] |
| M-LIC | [Apache-2.0 LICENSE][M-LIC] |
| N-VER | [Nextcloud version control][N-VER] |
| N-DAV | [Nextcloud WebDAV versions][N-DAV] |
| N-RET | [Nextcloud version aging][N-RET] |
| N-LIC | [Nextcloud server COPYING][N-LIC] |
| S-DELTA | [Microsoft Graph driveItem delta][S-DELTA] |
| S-VER | [Microsoft Graph versions][S-VER] |
| S-SCOPE | [Selected permissions overview][S-SCOPE] |

[M-CON]: https://github.com/mirabase/mirabase/blob/041f7c3994f2c1e564c7314235333246c9c8917c/docs/concepts.md
[M-ARCH]: https://github.com/mirabase/mirabase/blob/041f7c3994f2c1e564c7314235333246c9c8917c/docs/architecture.md
[M-REV]: https://github.com/mirabase/mirabase/blob/041f7c3994f2c1e564c7314235333246c9c8917c/docs/access-and-reviews.md
[M-SEC]: https://github.com/mirabase/mirabase/blob/041f7c3994f2c1e564c7314235333246c9c8917c/docs/security-model.md
[M-ED]: https://github.com/mirabase/mirabase/blob/041f7c3994f2c1e564c7314235333246c9c8917c/docs/editions.md
[M-HOST]: https://github.com/mirabase/mirabase/blob/041f7c3994f2c1e564c7314235333246c9c8917c/docs/self-hosting-overview.md
[M-OPS]: https://github.com/mirabase/mirabase/blob/041f7c3994f2c1e564c7314235333246c9c8917c/docs/self-hosting.md
[M-RUN]: https://github.com/mirabase/mirabase/blob/041f7c3994f2c1e564c7314235333246c9c8917c/docs/operations.md
[M-LIC]: https://github.com/mirabase/mirabase/blob/041f7c3994f2c1e564c7314235333246c9c8917c/LICENSE
[N-VER]: https://github.com/nextcloud/documentation/blob/38e9cfb55beac3551edfe178ab104b9a57550f70/user_manual/files/version_control.rst
[N-DAV]: https://github.com/nextcloud/documentation/blob/38e9cfb55beac3551edfe178ab104b9a57550f70/developer_manual/client_apis/WebDAV/versions.rst
[N-RET]: https://github.com/nextcloud/documentation/blob/38e9cfb55beac3551edfe178ab104b9a57550f70/admin_manual/configuration_files/file_versioning.rst
[N-LIC]: https://github.com/nextcloud/server/blob/fa2d7268b60360aa93d089a25080abc4ec0495fe/COPYING
[S-DELTA]: https://github.com/microsoftgraph/microsoft-graph-docs-contrib/blob/bb9ba2fd2eb76d168b667f522aeda0d3c22fadc1/api-reference/v1.0/api/driveitem-delta.md
[S-VER]: https://github.com/microsoftgraph/microsoft-graph-docs-contrib/blob/bb9ba2fd2eb76d168b667f522aeda0d3c22fadc1/api-reference/v1.0/api/driveitem-list-versions.md
[S-SCOPE]: https://github.com/microsoftgraph/microsoft-graph-docs-contrib/blob/bb9ba2fd2eb76d168b667f522aeda0d3c22fadc1/concepts/permissions-selected-overview.md

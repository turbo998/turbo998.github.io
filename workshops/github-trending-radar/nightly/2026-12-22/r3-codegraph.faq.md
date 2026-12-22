# CodeGraph 企业代码知识：图检索补充依赖关系，不能替代版本与权限

> 语言：中文 | [English](r3-codegraph.faq.en.md) | [H5](r3-codegraph.html) | [7-Card](r3-codegraph.cards.html)

> anonymized_reported / synthetic · product_independently_reproduced=false · source_head: `6b9839fe13e62d8ea2836f49dbd043b0ef05b398`

## 01 · 核心结论速览

它是什么：把源码中的符号、文件与关系组织为本地代码知识图，通过 MCP/CLI 向编码 Agent 提供源码和调用关系上下文。业务切入点是新人理解、变更影响分析与故障定位，不是向架构师展示解析器实现。

先问问题：只想找一段文字，用普通检索；想追踪符号与调用关系，试图检索；想统一搜索代码、设计与业务文档，再评估带权限过滤的企业检索底座。不同层的组件不能只比 Star 或单次命中。

本地数据库和上游自动同步是功能说明，不是数据不外发或索引永不过期的证明。模型上下文、遥测、备份、共享目录与跨仓库权限都要单独审查。

## 02 · 客户与架构师 Q&A

### Q1：什么时候值得引入代码图，而不是继续用搜索？

在跨模块依赖、接口实现、事件回调和单体拆分影响分析中，可以验证图上下文是否减少人工跳转。简单字符串、错误日志、配置项或单文件问题，LSP 与 ripgrep 往往更直接。先选十几类真实问题、固定提交与人工答案，记录找到证据花的时间及错误路径；不要把“检索到了源码”当“理解了完整业务行为”。

### Q2：企业接入架构里必须固定什么？

研发入口先验证用户及允许访问的仓库，再路由到该项目的索引；索引服务只挂载获批项目目录。返回结果带仓库、完整提交、文件、行范围和索引构建状态。若允许工作树未提交改动，还必须标记 dirty 并记录实际文件快照，不能只附一个没有代表当前文件的 HEAD。高风险变更评审优先使用干净、固定版本的 CI 索引。

### Q3：MCP 接入以后，为什么还要独立验权？

MCP 解决工具交互，不自动继承 GitHub/企业仓库的每用户 ACL。上游允许工具指定 projectPath 查询已索引项目，企业共享服务因此不能把调用者传入的任意路径直接当授权。服务端以可信身份映射仓库白名单，拒绝越界目录与跨租户缓存复用。图中的一条依赖边也可能泄露受限服务名称，所以不只过滤最终代码片段。

### Q4：与 Azure AI Search、托管编码助理如何选择？

CodeGraph 侧重本地代码关系和 Agent 上下文；托管编码助理侧重整体开发体验与平台集成；Azure AI Search / Foundry IQ 是通用受管检索基础能力，不自动成为语言级调用图。若目标是企业文档与源码联合问答，需设计代码解析、分块、版本和 ACL 元数据，再决定是否同时保留图服务。微软文档说明不同源权限、API 与 preview 能力各有范围，不能一句“支持权限”就推导任意 Git 仓库 ACL 已自动同步。

### Q5：本地和自动同步两项宣传应怎样验收？

分别观察索引、模型、遥测与下载出站。上游 README 声明存在匿名用量遥测及关闭选项；这与“本地存代码”并不矛盾，但企业应按政策决定。模拟编辑、删除、分支切换、监视进程退出和部分索引失败，再检查结果是否对应当前快照。动态生成代码、运行时注入与跨语言关系可能不完整，任何图都不能代替实际测试。本次没有安装或运行 CodeGraph，性能与覆盖率均未复现。

## 03 · 直观可视化图解

```mermaid
flowchart TD
  A[Developer question] --> B{Text or exact identifier lookup?}
  B -->|Yes| C[LSP and text search]
  B -->|Relationships and impact| D[Trial project-scoped code graph]
  A --> E{Code plus enterprise documents?}
  E -->|Yes| F[Managed retrieval with explicit version and ACL metadata]
  D --> G[Verify source snapshot and evidence]
  F --> G
  G --> H[Human reasoning and tests]
```

```mermaid
flowchart TB
  U[Developer identity] --> A[Repository authorization]
  A --> R[Project-scoped MCP router]
  R --> G[CodeGraph index service]
  S[Approved clean source snapshot] --> G
  G --> E[Evidence: revision, path, range, status]
  E --> M[Approved model endpoint]
  M --> H[Developer answer with citations]
  H --> T[Independent source check and tests]
  A -.-> L[Audit and retention]
  G -.-> L
```

```mermaid
sequenceDiagram
  participant Dev as Developer
  participant Auth as Repository authority
  participant Graph as Project graph
  participant Model as Approved model
  Dev->>Auth: Question and requested repository
  Auth->>Graph: Authorized repository and fixed snapshot
  Graph-->>Auth: Code evidence and index state
  alt Revision and scope valid
    Auth->>Model: Approved context only
    Model-->>Dev: Answer with source references
  else Stale or unauthorized
    Auth-->>Dev: Deny or rebuild; no unsupported answer
  end
```

![colbymchenry/codegraph](r3-codegraph.architecture.svg)

## 04 · 横向选型决策矩阵

| 方案 / 定位 | 适用场景 | 集成成本 | 运维复杂度 | 协议许可 | TCO |

|---|---|---|---|---|---|

| CodeGraph: 项目代码关系检索 | 依赖理解、入职和变更影响 | 索引、MCP、项目映射；中等 | 本地索引、同步与版本自管 | MIT | 设备/索引与工程维护，模型费用另计 |

| LSP + ripgrep: 符号导航与文本检索工具链 | 精确标识符、配置和小范围阅读 | 通常复用 IDE；低至中等 | 语言服务器与工具维护 | 按语言服务器与工具分别核验 | 人工组织上下文；不必为简单查询建新平台 |

| GitHub Copilot: 托管编码助理与仓库上下文体验 | 已有 GitHub/IDE 工作流的广泛研发支持 | 组织与仓库策略；依环境 | 减少部分索引平台自管，仍需权限和审阅 | 商业服务条款 | 实际用量、席位和组织条款另核 |

| Azure AI Search / Foundry IQ: 通用受管检索底座；不是自动代码调用图 | 跨文档与源码知识问答 | 解析、分块、版本与权限元数据；中高 | 云索引运维部分托管，数据契约自管 | Azure 商业条款；按 API/源确认功能状态 | 容量、提取、模型和数据同步均需纳入 |

## 05 · 合成定量收益 / TCO 与七卡报告

任务是一次需要追溯证据的代码问题；时间与成本都是教学假设，不是检索性能或模型准确率。残留时间包含核对与错误路径返工。

假设: 200 units/month × 40 min/unit × $70.00/h. 人工基线: $9,333.33/month. 初建摊销: 12 months.

| 合成路径 | 残留分钟/单 | 运维小时/月 | 初建小时 | 其他月成本假设 | 月 TCO | 相对人工机会差额 |

|---|---:|---:|---:|---:|---:|---:|

| 本地图检索（假设） | 20 | 8 | 24 | $80.00 | $5,446.67 | $3,886.67 |

| 受管跨源检索（假设） | 22 | 12 | 64 | $400.00 | $6,746.67 | $2,586.67 |

| 托管编码助理（假设，非报价） | 18 | 6 | 16 | $650.00 | $5,363.33 | $3,970.00 |

```text
TCO = volume * residual_minutes / 60 * labor_rate
    + operations_hours * labor_rate
    + setup_hours * labor_rate / amortization_months
    + other_assumed_monthly_costs
```

这些是敏感性分析输入，不是测量得出的供应商对比。成功率、延迟、置信度、实际报价与真实节省：null。

## 06 · 企业引入与架构评审 Checklist

- [ ] 按用户与仓库验权，projectPath 只作选择器，不作授权证据。

- [ ] 记录提交、实际文件快照、dirty 标志和索引状态。

- [ ] 覆盖编辑、删除、切分支、监视进程退出及部分索引失败。

- [ ] 分别检查索引、模型、遥测与下载的出站行为。

- [ ] 把跨仓库关系与缓存都纳入权限隔离。

- [ ] 将图视作证据线索，保留人工检查与实际测试。

- [ ] 跨源检索明确代码解析、版本和 ACL 元数据，不默认自动继承。

- [ ] 许可与实际费用单独核验，不复用上游未复现覆盖率。

## 来源与口径

- [Pinned CodeGraph README and telemetry declaration](https://github.com/colbymchenry/codegraph/blob/6b9839fe13e62d8ea2836f49dbd043b0ef05b398/README.md)

- [Official document-level access controls; checked 2026-12-22](https://learn.microsoft.com/en-us/azure/search/search-document-level-access-overview)

- [GitHub Copilot documentation](https://docs.github.com/en/copilot)

- [ripgrep upstream repository](https://github.com/BurntSushi/ripgrep)

- [Language Server Protocol overview](https://microsoft.github.io/language-server-protocol/)

[封存报告](r3-codegraph.report.json) · 2026-12-22T23:58:05.868+08:00

原创分析，不重新分发上游代码、截图或 benchmark 数据集。

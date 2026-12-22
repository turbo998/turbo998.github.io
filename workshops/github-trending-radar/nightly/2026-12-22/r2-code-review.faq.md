# Open Code Review：用 AI 增加审查线索，不把评论当合并授权

> 语言：中文 | [English](r2-code-review.faq.en.md) | [H5](r2-code-review.html) | [7-Card](r2-code-review.cards.html)

> anonymized_reported / synthetic · product_independently_reproduced=false · source_head: `b4f617a60f22ba6f158e41b7a3884681cac18ce0`

## 01 · 核心结论速览

它是什么：读取 Git 变更、按规则组织上下文、让模型生成结构化审查意见的 CLI。其混合设计把文件选择等确定性步骤与模型判断分开；这不意味着所有缺陷都会被发现。

先选工作模式：native 模式由 OCR 调用自己配置的模型；delegation 模式由现有宿主 Agent 执行分析。后者无需独立 OCR API key，不等于无需宿主认证、没有配额费用或等价执行完整 native pipeline。

建议从低风险仓库的非阻塞建议开始。已有 GitHub 工作流且需要快速覆盖时先评估 Copilot review；只有审查规则、模型托管或部署位置确有差异化要求时，自建投入才更容易成立。

## 02 · 客户与架构师 Q&A

### Q1：它解决什么业务痛点，不能解决什么？

它能在人工评审前整理变更和可疑问题，减少 reviewer 从零理解代码的准备成本。不要用评论数量衡量价值：误报、重复评论和错误行号都增加人工负担。模型建议不替代单元测试、类型检查、静态分析、代码所有者审核或业务验收；更不是合并与生产发布许可。

### Q2：企业流水线怎么接，才能避免旧评论误用到新代码？

PR 事件携带 base/head 完整提交；隔离 runner 检出固定版本，限制模型出站和仓库令牌权限；结果绑定 repository、base、head、文件与行范围。发评论前再次读取实时 head，变化则丢弃或重新运行，不能直接把旧结论标为当前通过。模型输出进入建议通道，合并仍由分支保护、确定性检查与有权限的人决定。

### Q3：native 与 delegation 为什么不能混着算成本和效果？

native 的供应商配置、上下文与专用流水线和宿主 Agent 的认证、模型、工具权限不同。delegation 是 CLI/skill 提供选文件、规则与流程约束，由宿主承担分析；不应把订阅会话当通用 API 凭据，也不能把宿主剩余额度当零成本。试点报告必须标记模式、模型、源版本、任务范围和实际账单归属，否则无法判断改进来自工具、模型还是更多预算。

### Q4：怎么比较同类开源、Copilot review 和 CodeQL？

Open Code Review 与 PR-Agent 都可作为自管的生成式 PR 审查候选，需要维护执行环境、模型路由、规则与发布权限。Copilot review 更贴近 GitHub 托管协作，但要核验组织策略、runner 与用量条款。CodeQL 是基于数据库和查询的静态分析，不是另一种聊天 reviewer；应与 AI 审查互补。PR-Agent 原入口 qodo-ai/pr-agent 已解析到 The-PR-Agent/pr-agent，当前描述明确不是 Qodo free tier；本次 API 许可为 MIT，不沿用旧印象。

### Q5：如何做业务验收而不制造漂亮但无意义的分数？

用已脱敏、获许可且未进入提示的变更集，交人工专家标注并分开统计真正可行动的问题、误报、漏报、定位准确性和审阅分钟。盲审分歧要复核，不能把工具自己的 reflection 当独立裁判。试点还需验证恶意 PR 内容不能驱动 runner 执行任意命令或读取凭据。本次仅作架构研究，没有运行 OCR、PR-Agent、Copilot 或 CodeQL，不转录上游 benchmark 分数。

## 03 · 直观可视化图解

```mermaid
flowchart TD
  A[Review bottleneck] --> B{Deterministic rule or known pattern?}
  B -->|Yes| C[Tests and static analysis]
  B -->|Contextual reasoning| D{Need owned models or custom deployment?}
  D -->|Yes| E[Trial OCR or PR-Agent]
  D -->|No| F[Evaluate managed Copilot review]
  E --> G[Revision-bound advisory findings]
  F --> G
  G --> H[Authorized reviewer and branch protection]
```

```mermaid
flowchart TB
  E[PR event: base and head] --> Q[Queue and policy]
  Q --> R[Isolated read-only review runner]
  R --> C[Deterministic file selection and rules]
  C --> M[Approved model route]
  M --> O[Structured advisory findings]
  O --> V[Validate location, duplicates and current head]
  V --> P[Least-privilege comment publisher]
  P --> H[Human reviewer]
  H --> B[Branch protection and existing CI]
  R -.-> A[Redacted audit and cost records]
```

```mermaid
sequenceDiagram
  participant Git as Repository host
  participant Job as Review runner
  participant Model as Model endpoint
  participant Pub as Comment publisher
  participant Human as Authorized reviewer
  Git->>Job: Review base/head
  Job->>Model: Approved context and rules
  Model-->>Job: Advisory findings
  Job->>Git: Read live PR head
  Git-->>Job: Current head
  alt Head unchanged
    Job->>Pub: Revision-bound findings
    Pub-->>Human: Draft/advisory comments
  else Head changed
    Job-->>Git: Discard stale review; rerun required
  end
```

![alibaba/open-code-review](r2-code-review.architecture.svg)

## 04 · 横向选型决策矩阵

| 方案 / 定位 | 适用场景 | 集成成本 | 运维复杂度 | 协议许可 | TCO |

|---|---|---|---|---|---|

| Open Code Review: 混合流水线 + 模型审查 | 自定义规则与模型托管 | CLI、隔离 runner 与结果发布；中高 | 规则、模型、上下文和版本自管 | Apache-2.0 | 模型、runner、维护及误报复核 |

| OCR delegation: 宿主 Agent 分析模式 | 已有 Agent 和认证的本地预审 | CLI/skill + 宿主权限；中等 | 宿主与规则生命周期仍需管理 | OCR Apache-2.0；宿主另行约束 | 无独立 OCR key 不等于免费 |

| The-PR-Agent/pr-agent: 开源 PR 助手 | 可自管的 PR 审查集成候选 | 平台事件、模型与配置；中高 | 运行、规则、令牌与模型自管 | 本次 API 显示 MIT；复核具体分发 | 不要混同 Qodo 托管产品价格 |

| GitHub Copilot review: 托管 Agent 审查能力 | 已有 GitHub 协作与组织治理 | 组织策略、仓库规则与 runner；依环境 | 减少审查引擎自管，仍需规则与复核 | 商业服务条款与用量策略 | 模型用量与适用 runner 成本另核 |

| CodeQL + existing CI: 静态查询与确定性检查；互补而非替代 | 可形式化的代码模式与回归门禁 | 构建/提取、规则、SARIF；依语言 | 查询与语言构建环境维护 | CLI 条款；私库适用条件独立核验 | 执行成本与许可适用性，不按评论计价 |

## 05 · 合成定量收益 / TCO 与七卡报告

全部为教学假设，人工残留时间包含审阅与误报处理，不是厂商质量或价格测量。暂未计量的漏报业务损失可能改变结论。

假设: 400 units/month × 30 min/unit × $60.00/h. 人工基线: $12,000.00/month. 初建摊销: 12 months.

| 合成路径 | 残留分钟/单 | 运维小时/月 | 初建小时 | 其他月成本假设 | 月 TCO | 相对人工机会差额 |

|---|---:|---:|---:|---:|---:|---:|

| 自管 native（假设） | 15 | 16 | 48 | $600.00 | $7,800.00 | $4,200.00 |

| 宿主 delegation（假设） | 18 | 8 | 24 | $350.00 | $8,150.00 | $3,850.00 |

| 托管审查（假设，非报价） | 16 | 6 | 16 | $900.00 | $7,740.00 | $4,260.00 |

```text
TCO = volume * residual_minutes / 60 * labor_rate
    + operations_hours * labor_rate
    + setup_hours * labor_rate / amortization_months
    + other_assumed_monthly_costs
```

这些是敏感性分析输入，不是测量得出的供应商对比。成功率、延迟、置信度、实际报价与真实节省：null。

## 06 · 企业引入与架构评审 Checklist

- [ ] 记录 native/delegation、模型、规则版本、base/head 与任务范围。

- [ ] PR 内容当不可信输入；隔离 runner，不暴露合并、发布或云管理员凭据。

- [ ] 发表前重核 head、文件和定位；变更后不能复用旧通过。

- [ ] 保留现有 tests、CodeQL/静态检查、代码所有者与分支保护。

- [ ] 用独立标注比较误报、漏报、可行动性与人工净分钟，而非评论数。

- [ ] 核对源代码外发、模型地区/留存与组织授权。

- [ ] 计入 runner、模型、维护、误报复核与失败重试的实际费用。

- [ ] 固定开源项目真实归属与许可，不把旧地址当当前服务条款。

## 来源与口径

- [Pinned Open Code Review README](https://github.com/alibaba/open-code-review/blob/b4f617a60f22ba6f158e41b7a3884681cac18ce0/README.md)

- [GitHub Copilot code review; checked 2026-12-22](https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/code-review)

- [CodeQL CLI and eligibility](https://docs.github.com/en/code-security/concepts/code-scanning/codeql/codeql-cli)

- [PR-Agent canonical repository; API ownership/license checked 2026-12-22](https://github.com/The-PR-Agent/pr-agent)

[封存报告](r2-code-review.report.json) · 2026-12-22T23:51:30.630+08:00

原创分析，不重新分发上游代码、截图或 benchmark 数据集。

# Pi 企业研发工具选型：可扩展 Agent 不是现成的受管执行平台

> 语言：中文 | [English](r11-pi.faq.en.md) | [H5](r11-pi.html) | [7-Card](r11-pi.cards.html)

> anonymized_reported / synthetic · product_independently_reproduced=false · source_head: `9df9d5dfa92bc2dfec393969a0f74efcf26d4213`

## 01 · 核心结论速览

它是什么：可扩展的 Agent harness、编码 CLI 与相关开发库，可交互使用或接入自有程序。它适合有平台工程能力的团队定制研发工作流，不是安装后自动获得隔离、审批和租户治理。

一句话选型：希望快速覆盖日常研发时先比较既有托管/受管 Coding Agent；需要自己定义终端体验与工具链时评估 Pi；需要从业务应用层构建 Agent 服务时比较 SDK。三者不是相同层的产品。

关键事实来自上游明确声明：Pi 没有内建文件、进程、网络或凭据权限限制，默认以启动者权限运行。本次不安装或执行它，只给出企业接入与选型边界。

## 02 · 客户与架构师 Q&A

### Q1：什么时候定制开源 CLI 的投入才值得？

有特殊仓库流程、内部工具、可复用扩展或需要嵌入自有工作台时，定制可能减少重复接线。若只是让开发者理解代码、改测试和提交评审，先验证现有平台能否满足，不应为工具自由度重建权限、计费、审计和运维。用一组固定、获许可的变更任务比较人审后的交付时间、返工和总成本，而不是只比较模型输出速度。

### Q2：最小企业集成架构是什么？

任务入口先绑定请求人与仓库权限，调度层创建独立、限权的工作区和执行环境，再以获批模型路由运行 Agent。凭据通过受控机制按任务范围提供，不放进提示、仓库或日志；工具与网络范围由实验之外的策略强制执行。结果生成变更与证据，交确定性 CI、代码所有者与有权限的人评审。main 合并与生产发布仍属于现有平台，不能由 Agent 自述完成。

### Q3：容器、扩展和并发各自不能证明什么？

容器本身不保证挂载目录、网络或凭据最小化；扩展包安装成功不说明可信或获准执行；多个任务 ID 也不是多个隔离租户。按执行环境分别核查文件挂载、用户、资源预算、网络、凭据和回收，并在每次任务结束后对账。上游列出的不同沙箱集成有不同架构，不要把任意一种安装方式当已经通过企业安全验收。

### Q4：订阅登录、模型 API 与平台费用如何分开？

客户端支持某种登录方式，不代表可以把个人席位当无限后端 API、共享给任意机器人或用于所有企业服务。按提供商和企业合同确认允许的使用方式、预算归属、并发与数据处理条款。定制平台还要计入工作区、CI、存储、失败重试、人审和值守。本次没有验证真实套餐、限额或账单，所有成本输入只是教学假设。

### Q5：与 SDK、Copilot 受管环境怎么比较？

Pi 提供可定制运行与终端体验；SDK 提供构建业务 Agent 的组件；受管 Coding Agent 提供平台化执行与协作，但环境、仓库范围和治理能力按具体产品配置变化。GitHub 最新官方资料区分 client、session 与 environment，并区分 cloud sandbox、Actions-based 和 Remote；所以客户端名称不能直接说明代码在哪里执行。以实际环境、组织策略和源代码权限验收，不将框架 MIT 或受管标签当完整合规证明。

## 03 · 直观可视化图解

```mermaid
flowchart TD
  A[Engineering agent need] --> B{Primary requirement?}
  B -->|Standard developer coverage| M[Evaluate managed coding agent]
  B -->|Owned terminal and extensions| P[Evaluate Pi]
  B -->|Custom business-agent service| S[Evaluate agent SDK]
  P --> E[External execution and permission controls]
  S --> E
  M --> R[Verify actual platform environment]
  E --> C[CI and authorized human review]
  R --> C
```

```mermaid
flowchart TB
  U[Requester and repository authority] --> O[Task policy and scheduler]
  O --> W[Isolated least-privilege workspace]
  W --> A[Pi or selected agent runtime]
  A --> G[Approved model route]
  A --> T[Scoped tools and network]
  T --> D[Versioned change and evidence]
  D --> C[Deterministic CI and code-owner review]
  C --> M[Existing merge and release authority]
  O -.-> L[Budget, audit and cleanup ledger]
```

```mermaid
sequenceDiagram
  participant User as Authorized requester
  participant Policy as Platform policy
  participant Agent as Bounded agent task
  participant CI as CI and reviewer
  participant Forge as Repository authority
  User->>Policy: Request repository change
  Policy->>Agent: Scoped workspace, tools and budget
  Agent-->>CI: Versioned change and evidence
  CI->>Forge: Check actual branch revision and required gates
  alt Current authorized change passes
    Forge-->>User: Reviewable integration result
  else Stale, failed or unknown
    Forge-->>User: Hold without autonomous bypass
  end
```

![earendil-works/pi](r11-pi.architecture.svg)

## 04 · 横向选型决策矩阵

| 方案 / 定位 | 适用场景 | 集成成本 | 运维复杂度 | 协议许可 | TCO |

|---|---|---|---|---|---|

| Pi: 可扩展 Agent harness/编码 CLI | 需要自有终端体验与内部扩展 | 外部隔离、权限、模型与交付治理；高 | 无内建权限限制，运行边界需额外负责 | MIT | 模型、环境、扩展维护与人审全计 |

| OpenAI Agents SDK / application SDK: 构建自有 Agent 服务的开发组件 | 围绕业务应用编排与集成 | 前端、服务、工具、身份、状态与策略自建 | SDK 不替代企业运行平台与授权 | 所查 OpenAI SDK 核心 MIT；服务/模型另约 | 应用工程、模型、追踪与运维 |

| Managed Coding Agent / Copilot: 平台化研发执行与协作 | 希望复用既有开发者与仓库平台 | 按实际环境、仓库与组织策略核验 | 减少部分平台自管，配置和代码评审仍必需 | 商业服务及可用环境条款 | 模型/计算/席位按真实合同和账单核验 |

## 05 · 合成定量收益 / TCO 与七卡报告

一单为人审后的变更交付，不是模型回复。全部为教学假设，返工包含于残留人工，尚未证明相同质量/覆盖范围，不用此表宣称框架胜出。

假设: 120 units/month × 60 min/unit × $70.00/h. 人工基线: $8,400.00/month. 初建摊销: 12 months.

| 合成路径 | 残留分钟/单 | 运维小时/月 | 初建小时 | 其他月成本假设 | 月 TCO | 相对人工机会差额 |

|---|---:|---:|---:|---:|---:|---:|

| 自有 CLI 平台（假设） | 25 | 20 | 80 | $800.00 | $6,166.67 | $2,233.33 |

| SDK 自建平台（假设） | 20 | 24 | 120 | $900.00 | $6,080.00 | $2,320.00 |

| 受管研发平台（假设，非报价） | 25 | 8 | 24 | $1,300.00 | $5,500.00 | $2,900.00 |

```text
TCO = volume * residual_minutes / 60 * labor_rate
    + operations_hours * labor_rate
    + setup_hours * labor_rate / amortization_months
    + other_assumed_monthly_costs
```

这些是敏感性分析输入，不是测量得出的供应商对比。成功率、延迟、置信度、实际报价与真实节省：null。

## 06 · 企业引入与架构评审 Checklist

- [ ] 先确认需要 CLI、SDK 还是受管平台，避免为自由度重建全部治理。

- [ ] 把 client/session/environment 分开记录，明确代码实际执行位置。

- [ ] 外部强制执行文件、进程、网络、凭据和资源边界。

- [ ] 扩展与技能固定已审版本，不因安装成功获得更高权限。

- [ ] 逐任务提供最小凭据，不进入提示、仓库或日志。

- [ ] 核验订阅/API/计算/席位的真实使用许可与计费归属。

- [ ] 变更绑定当前提交，经 CI、代码所有者与有权限的人审核。

- [ ] 回收环境并对账实际结果/费用，失败重试不当成功。

## 来源与口径

- [Pinned Pi README and explicit permission boundary](https://github.com/earendil-works/pi/blob/9df9d5dfa92bc2dfec393969a0f74efcf26d4213/README.md)

- [OpenAI Agents SDK official repository/core license](https://github.com/openai/openai-agents-python)

- [Current GitHub cloud environment distinctions; checked 2026-12-23](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github)

[封存报告](r11-pi.report.json) · 2026-12-23T03:25:59.497+08:00

原创分析，不重新分发上游代码、截图或 benchmark 数据集。

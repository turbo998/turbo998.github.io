# NOCA 企业桌面自动化：先用 API，把 Computer Use 留给接口缺口

> 语言：中文 | [English](r1-noca.faq.en.md) | [H5](r1-noca.html) | [7-Card](r1-noca.cards.html)

> anonymized_reported / synthetic · product_independently_reproduced=false · source_head: `e26b0e9b765433325c34fd5504e650d8fa470916`

## 01 · 核心结论速览

它是什么：NOCA 是将模型规划、桌面/浏览器/终端操作与运行记录连接起来的实验性工具包，不是已经交付企业 SLA 的 RPA 平台。它适合验证旧系统没有接口、但存在明确人工操作流程的任务。

一句话选型：有稳定业务 API 或受控 MCP 工具时优先用结构化调用；必须操作界面且愿意承担平台工程时试点 NOCA；主要使用 Windows、Power Platform 且希望减少自建运维时，先比较 Copilot Studio computer use 与 Power Automate desktop flows。

价值不在于“代替所有员工点击”，而在于减少低风险、可撤销的查询、数据摘录和单据草稿时间。审批、付款、发信、删除与外部发布仍留在现有业务授权系统。

## 02 · 客户与架构师 Q&A

### Q1：客户有 ERP、CRM 和一堆桌面软件，应该从哪里开始？

先按任务而不是按产品列清单：谁请求、读取什么数据、是否写入、出错能否撤销、目前每单耗时。存在 API 的查询走 API 网关与最小权限服务身份；浏览器里有稳定元素且步骤固定，可优先考虑 Playwright 的确定性自动化。只有跨原生桌面、布局变化或确无接口的那部分才进入 Computer Use 试点。首个任务可选“在隔离测试系统中读取订单状态并产生草稿摘要”，不要选“自主审批采购并付款”。

### Q2：NOCA 与普通浏览器 Agent 的关键差别是什么？

上游描述了三种目标端控制器：Computer、Browser、Terminal；Agent 在 OpenShell 沙箱中运行，控制器运行在另一个目标机器/用户会话里。模型可以通过不同界面完成同一个任务，但这也意味着关闭浏览器写入能力并不自动关闭终端或桌面写入。必须分别约束三条动作路径，并以目标系统的真实权限限制最终影响。不要把 Agent 容器的文件隔离误认为目标桌面、目标账号和业务数据已经隔离。

### Q3：如何接入企业现有架构，而不让实验工具成为权限中心？

企业前端先经过身份验证和 API 网关，后端工作流检查租户、任务类型、数据范围与预算，再创建带任务 ID 的执行单。NOCA operator 负责启动与查看任务；模型路由将供应商密钥留在 Agent 沙箱之外；目标机器只使用专用低权限账号。执行结果回到草稿区，由业务系统的审批 API 检查请求人和审批人，再幂等提交。APIM、Entra ID、Key Vault、Monitor 等是建议接入的企业能力，不是 NOCA 自动提供的完整集成。

### Q4：Windows 客户端能否直接安装后当企业服务运行？

不能由“支持 Windows 目标”推导出“原生 Windows operator 完整支持”。本次官方概览列出的 operator 是满足条件的 Linux 或 Apple Silicon macOS；WSL2 必须满足 Linux 条件。目标桌面需要已登录的交互会话及平台权限。还要管理 Linux 容器引擎、OpenShell、镜像验证、目标会话、模型端点和日志保留。采购前验证目标应用的交互会话、MFA、锁屏、重启恢复和软件许可，不能把开发演示当无人值守运维承诺。

### Q5：何时托管方案更省心？云托管是否消除了风险？

已有 Power Platform 环境、Windows 运维和标准审批流的组织，通常先评估托管机器/桌面流与 Copilot Studio 的整合成本；NOCA 更适合愿意自建、需要跨模型与实验控制的团队。托管不等于零治理：官方文档提示 maker-provided credentials 可能让共享 Agent 的用户以作者权限行动；allowlist 对页面操作的限制也不等于阻止页面被打开。租户、凭据、DLP、监督人、地区/许可与实际可用性都应逐项确认，不能仅按开源许可费与席位费比较。

### Q6：如何判断业务试点真的有收益，而不是演示看起来成功？

封存同一批脱敏任务，分别记录人工基线、模型调用、人工复核、失败返工、最终业务结果与日志可追溯性。任务完成必须由目标系统读回确认，而不是由 Agent 自述“完成”。至少覆盖只读、允许的草稿、未授权写入、会话失效和重复提交；错误任务即使快速完成也不能算节省。下方计算只解释如何把人工与运维纳入 TCO，本次未运行 NOCA、模型或真实业务试点，所有成功率、延迟、置信度与云报价仍为 null。

## 03 · 直观可视化图解

```mermaid
flowchart TD
  A[Enterprise task] --> B{Stable authorized API or MCP tool?}
  B -->|Yes| C[API gateway and scoped service identity]
  B -->|No| D{Stable browser workflow?}
  D -->|Yes| E[Evaluate deterministic browser automation]
  D -->|No| F{Platform engineering and isolated targets available?}
  F -->|Yes| G[Controlled NOCA pilot]
  F -->|No| H[Evaluate managed desktop automation or keep human handling]
  G --> I[Business approval and independent result readback]
  H --> I
```

```mermaid
flowchart TB
  U[Enterprise frontend] --> G[Identity and API gateway]
  G --> W[Workflow: task scope, budget, approval]
  W --> O[NOCA operator control plane]
  O --> S[Agent in OpenShell sandbox]
  S --> R[Model router outside sandbox]
  R --> M[Approved model endpoint]
  S --> C[Authenticated HTTPS target controllers]
  C --> T[Separate target desktop session]
  T --> D[Business application with least-privilege account]
  D --> V[Independent readback and draft review]
  V --> P[Existing business approval API]
  W -.-> A[Audit and observability]
  V -.-> A
```

```mermaid
sequenceDiagram
  participant User as Requester
  participant WF as Enterprise workflow
  participant Agent as NOCA sandbox
  participant Target as Isolated target session
  participant System as Business authority
  User->>WF: Read order and prepare a draft
  WF->>System: Check requester scope
  System-->>WF: Scoped authorization
  WF->>Agent: Task ID and bounded request
  Agent->>Target: Read approved application
  Target-->>Agent: Observations
  Agent-->>WF: Draft and execution evidence
  WF->>System: Independent result readback
  System-->>WF: Verified business state
  WF-->>User: Review draft; no automatic commit
```

![NVIDIA/NOCA](r1-noca.architecture.svg)

## 04 · 横向选型决策矩阵

| 方案 / 定位 | 适用场景 | 集成成本 | 运维复杂度 | 协议许可 | TCO |

|---|---|---|---|---|---|

| API / controlled MCP: 结构化业务调用 | 存在稳定接口的查询和写入 | 接口契约与身份接入；初期中等 | 需维护连接器、限流与幂等；通常少于桌面会话 | 按具体工具和服务；不是 MCP 统一许可 | 集成投入换较低会话维护；报价待核 |

| Playwright: 确定性浏览器自动化 | 步骤和页面元素较稳定的 Web 流程 | 代码测试与选择器维护；中等 | 需维护浏览器运行环境与页面变化 | Apache-2.0 | 无统一桌面能力；需计维护人力 |

| browser-use: 模型驱动浏览器 Agent | 需要语义判断的 Web 任务 | 模型、浏览器会话和工具边界；中高 | 会话、模型费用与失败恢复自管 | MIT | 模型与浏览器成本待实测 |

| NOCA: 实验性跨桌面/浏览器/终端工具包 | 无接口的跨应用受控验证 | Operator、容器、目标机、三类控制器；高 | 双边界、目标会话、镜像与审计自管 | NVIDIA 代码 Apache-2.0；依赖独立许可 | 免费源码不等于零 TCO；没有本次实测报价 |

| Copilot Studio / Power Automate: 托管 Agent 与桌面业务自动化能力 | 已有 Windows / Power Platform 治理的组织 | 机器、连接、许可、审批与 DLP；依环境而定 | 减少部分平台自管，仍需目标应用和凭据治理 | 商业服务条款；核验区域和许可 | 以租户实际报价和真实容量计算；本页不提供报价 |

## 05 · 合成定量收益 / TCO 与七卡报告

全部是教学假设，不是供应商价格或测量结果；残留人工时间包含复核和返工预留。路径的成功率、延迟、实际云报价与真实节省均未测量。

假设: 1000 units/month × 12 min/unit × $40.00/h. 人工基线: $8,000.00/month. 初建摊销: 12 months.

| 合成路径 | 残留分钟/单 | 运维小时/月 | 初建小时 | 其他月成本假设 | 月 TCO | 相对人工机会差额 |

|---|---:|---:|---:|---:|---:|---:|

| 结构化 API 路径（假设） | 2 | 8 | 100 | $250.00 | $2,236.67 | $5,763.33 |

| NOCA 受控试点（假设） | 4 | 24 | 80 | $400.00 | $4,293.33 | $3,706.67 |

| 托管路径（假设，非报价） | 3 | 10 | 40 | $900.00 | $3,433.33 | $4,566.67 |

```text
TCO = volume * residual_minutes / 60 * labor_rate
    + operations_hours * labor_rate
    + setup_hours * labor_rate / amortization_months
    + other_assumed_monthly_costs
```

这些是敏感性分析输入，不是测量得出的供应商对比。成功率、延迟、置信度、实际报价与真实节省：null。

## 06 · 企业引入与架构评审 Checklist

- [ ] 把目标机器与 Agent 沙箱画成两个独立权限边界；分别限制浏览器、终端和桌面能力。

- [ ] 确认 API/MCP、确定性浏览器自动化和托管桌面流已比较，说明为什么仍需 Computer Use。

- [ ] 使用脱敏任务、专用低权限账号和可恢复目标环境，不沿用员工个人登录会话。

- [ ] 验证 operator/target 平台、容器、交互会话、MFA、重启恢复、模型端点与地区许可。

- [ ] 将审批绑定任务、目标对象、版本和有效期；生产写入具备幂等与目标系统独立读回。

- [ ] 把人工复核、失败返工、目标机、日志保留与平台值守全部纳入实际 TCO。

- [ ] 审批与操作日志按企业隐私策略脱敏和留存；不在公共报告暴露截图、凭据和客户数据。

- [ ] 保留 Apache-2.0 与第三方通知；模型、目标软件和外部素材许可单独审查。

## 来源与口径

- [Pinned NOCA README](https://github.com/NVIDIA/NOCA/blob/e26b0e9b765433325c34fd5504e650d8fa470916/README.md)

- [Pinned NOCA architecture](https://github.com/NVIDIA/NOCA/blob/e26b0e9b765433325c34fd5504e650d8fa470916/docs/architecture.md)

- [Official NOCA overview; checked 2026-12-22](https://docs.nvidia.com/noca/docs/overview)

- [Copilot Studio computer use; checked 2026-12-22](https://learn.microsoft.com/en-us/microsoft-copilot-studio/computer-use)

- [Playwright official repository / license](https://github.com/microsoft/playwright)

- [browser-use official repository / license](https://github.com/browser-use/browser-use)

[封存报告](r1-noca.report.json) · 2026-12-22T23:51:30.342+08:00

原创分析，不重新分发上游代码、截图或 benchmark 数据集。

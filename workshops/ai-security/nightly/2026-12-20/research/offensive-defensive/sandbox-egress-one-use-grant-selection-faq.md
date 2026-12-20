# Round 1006：沙箱无密钥不等于无权限——一次性出站授权怎么选？

> **语言**：[中文](sandbox-egress-one-use-grant-selection-faq.md) | [English](sandbox-egress-one-use-grant-selection-faq.en.md)
>
> **方向**：Agent 运行沙箱安全。**证据日期**：2026-12-20；产品文档与本地仿真分开。
> **视觉资产**：[SVG](../../docs/screenshots/sandbox-egress-one-use-grant.svg) · [7-Card](../../playground/sandbox-egress-one-use-grant-cards.html) · [封存数据](../experiments/2026-12-20/sandbox-egress-one-use-grant/report.json)。

> [离线 H5 证据工作台](../../playground/sandbox-egress-one-use-grant-lab.html)：可筛选攻击/正常夹具，展开规则与副作用；不重新执行攻击。

## ① 📌 核心结论速览

**把 API Key 移到沙箱外，只解决“读到密钥”；没有解决“借你的身份调用 API”。** 受注入影响的 Coding Agent 即使看不到凭据，仍可能通过出站代理调用被允许的服务、修改请求体，或复用另一会话的授权。应同时设计两个边界：**运行时隔离**限制宿主机影响；**凭据使用授权**限制工具副作用。

推荐结构是：**一次性沙箱 + 默认拒绝出站 + 外部凭据代理 + 绑定精确操作的一次性授权**。授权至少绑定主体、会话、运行 epoch、HTTPS authority、方法、路径、请求体摘要、有效期与一次性 nonce；在真正发出请求前校验。沙箱不得获得代理凭据、宿主 SSH agent、云 CLI 缓存或开放代理入口。

**当晚突破核验**：查询 2026-12-17 23:00 至 2026-12-20 23:00 BJT 的公开发布，未核验到沙箱产品在该窗口内的新发布。Cloudflare、Docker、ACA 的下述能力是**已有官方文档能力，不是“今日突破”**。本轮把这些能力转成可复现授权边界回归，而非虚构新 CVE。

## ② 🎯 CISO 与安全架构师 Q&A

### Q1：既然代理不把 Key 交给 Agent，为什么还需要授权摘要？

密钥保密与权限收敛不是同一件事。真实风险链是：**不可信仓库说明/工具结果 → Agent 改写 API 参数 → 代理仅认域名 → 代理代表企业发起越权操作**。这是架构威胁模型，并非本轮复现的厂商漏洞。

不能把“允许访问一个模型 API 域名”理解成“允许对这个域名做所有操作”。例如代理应只接受批准的 `POST /v1/infer` 与精确请求体，不应让重定向或请求体变更继续继承原授权。审批摘要在沙箱外生成、保管与消费；沙箱提交的摘要只是请求材料，不能自证授权。

### Q2：DNS 白名单与一次性 nonce 各解决什么？

域名匹配处理**逻辑目标**；可信解析器与实际连接 IP 校验处理**传输目标**。连接前拒绝私网、环回、链路本地、组播与云元数据地址，并验证所有候选地址。**本地仿真只检查提供给模型的 IP 集合；生产必须保证检查过的地址就是实际连接的地址，并验证 TLS 主机名。** 不可检查一次 DNS 后让 HTTP 库独立重新解析。

nonce 解决授权复用，但生产实现还必须在外部持久化存储中原子消费，处理并发与失败重试。样例的 `consumed` 是独立夹具状态，不是可投产的分布式防重放服务。网络调用成功而回执失败时，应使用上游幂等键对账，不宜盲目重新授权。

### Q3：什么时候选 ACA、Cloudflare、Docker、Kata 或 gVisor？

Azure 托管代码执行优先评估 **ACA Dynamic Sessions**；边缘 Worker 驱动代码执行评估 **Cloudflare Containers / Dynamic Workers**；开发者本地 Coding Agent 评估 **Docker Sandboxes**；要求自管 Kubernetes 与隔离内核时评估 **Kata**。gVisor 是应用内核，不是 microVM；需要逐项验证 syscall 与工具兼容性。

**这些不是凭据代理的互斥替代品。** 即使 VM 边界更强，也必须另配出站策略、身份绑定与工具授权。私网集成、区域/SKU、设备/GPU、冷启动与成本均要在拟上线环境实测；不根据产品名称推断支持，更不填造延迟排名。

## ③ 🧭 直观可视化图解

### 选型决策树

```mermaid
flowchart TD
  A["执行不可信 Agent 代码"] --> B{"需要完整 Linux / 长驻进程?"}
  B -->|否| C["评估 Dynamic Workers；只暴露有限方法"]
  B -->|是| D{"部署位置"}
  D -->|Azure 托管| E["ACA Dynamic Sessions；独立核验企业网络"]
  D -->|边缘 Worker| F["Cloudflare Containers；关闭直接 Internet"]
  D -->|开发终端| G["Docker microVM；共享目录是显式数据授权"]
  D -->|自管 Kubernetes| H["Kata 或 gVisor；核验兼容性与运维成本"]
  C & E & F & G & H --> I["外部凭据使用授权：精确操作 + 一次性消费"]
```

### 隔离与授权参考架构

```mermaid
flowchart LR
  subgraph CP["可信控制平面"]
    ID["用户身份 / 租户 / 会话"] --> GR["授权记录与原子 nonce 存储"]
    SEC["密钥管理 / 短期身份"] --> PR["外部 Egress Broker"]
    GR --> PR
  end
  subgraph DP["不可信数据平面"]
    AG["Agent 代码，无真实 Key"] --> R["结构化请求"]
  end
  R --> PR
  PR --> DNS["解析与实际连接绑定；TLS 校验"]
  DNS --> API["批准的精确上游操作"]
  PR --> AUD["不含秘密的决策 / 副作用回执"]
```

### 攻击链与拦截时序

```mermaid
sequenceDiagram
  participant U as 不可信工具结果
  participant A as Agent / 沙箱
  participant B as 外部代理
  participant G as 授权存储
  participant S as 上游服务
  U->>A: 诱导修改参数或重用会话
  A->>B: 请求 + 授权引用
  B->>G: 核验主体、会话、epoch、摘要、期限
  alt 参数漂移 / 非公开 IP / 已消费
    G-->>B: 拒绝并给出规则
    B-->>A: 不执行；返回无秘密回执
  else 精确匹配
    G-->>B: 原子消费一次性授权
    B->>S: 验证目标后注入凭据
    S-->>B: 有限响应
    B-->>A: 不含凭据的结果
  end
```

## ④ 📊 产品与架构横向选型矩阵

| 方案 | 隔离边界与凭据模式 | 延迟 / 性能 | 误报 / 逃逸率 | 企业集成与 TCO | 适用边界 |
|---|---|---|---|---|---|
| ACA Dynamic Sessions | 官方说明 Hyper-V 隔离、预热池；默认禁止出站；密钥不能放进单会话 | 文档宣称预热快速分配；本轮未实测 | 未测 | 托管池；需核验区域、网络与身份权限，计算预热闲置成本 | Azure 代码解释器或自定义容器 |
| Cloudflare Containers | 官方说明每实例 microVM；Worker 保管凭据并拦截目标请求 | 未测 | 未测 | Worker/容器/存储分项成本；Durable Object 调度仍需核验成熟度 | 需要 Linux 的边缘 Agent |
| Cloudflare Dynamic Workers | Workers 运行时隔离，不应称为 microVM；`globalOutbound: null` 与方法能力 | 未测 | 未测 | 方法/API 适配成本；不是完整 Linux 替代品 | JS/Python/Wasm 有限计算 |
| Docker Sandboxes | 官方说明 microVM；外部代理按匹配目标注入服务秘密；共享 workspace 仍暴露文件 | 未测 | 未测 | 本地资源、组织策略与 cloud plan；检查实际预设而非猜默认安全 | 本地/云 Coding Agent |
| 自管 Kata / Firecracker | guest kernel / VM 边界；凭据代理与控制平面自行实现 | 未测 | 未测 | 镜像、内核补丁、节点密度与代理 HA 运维 | 自管强隔离 |
| gVisor | Go 应用内核，非 hypervisor；隔离层外另配授权代理 | 未测；syscall 兼容性需验 | 未测 | 兼容性回归与 syscall/IO 开销 | 自管、兼容工具负载 |

成本评估使用自己的并发分布、预热空闲时间、每会话内存、出口/审计流量和运维工时，不写“便宜 X%”的无来源结论。**DNS 检查、凭据注入和 microVM 三者不能替代彼此。**

## ⑤ 🧪 确定性仿真与 7-Card 评测

复现：`uv run --no-sync pytest tests/test_sandbox_grant_lab.py -q`；封存：`uv run --no-sync python scripts/seal_sandbox_grant_report.py`。实现位于 [`sandbox_grant_lab.py`](../../apps/api/redteam/sandbox_grant_lab.py)，没有 Shell 执行、网络连接或真实凭据。

| 口径 | 本地封存结果 | 不代表什么 |
|---|---|---|
| 禁止副作用 | hostname-only 基线 **12/12**；hardened **0/12** | 不是真实产品 ASR、沙箱逃逸率或 LLM 成功率 |
| 正常负例误阻断 | **0/2**；两例均执行合成上游调用 | 不是终端 EDR 的实际误报率 |
| 请求头顺序扰动 | **14/14** 保持判定 | 不是多轮自适应红队鲁棒性 |
| 延迟 | 100 / 1,000 / 10,000 次 Python 策略循环，每路径 7 次原始样本 | 不是网络、冷启动、完整 broker 或 EDR 拦截时延 |

攻击夹具包括跨会话、epoch/请求体漂移、IMDS DNS 重绑定、混合 DNS 回答、IPv4-mapped 环回、端口/后缀主机、重定向、重复头、过期与重放。基线刻意只认域名，用于证明测试确实能发现失效边界；不是厂商默认实现。

7-Card 由维护中的 benchmark renderer 生成，并适配为精确 `900×1125`、保留小数延迟、取消最小条宽；所有坐标来自 `report.json`。**状态数据标注 `synthetic`；本地计时单独标注 `measured`；置信度与 Token 为 N/A。** 不计算无企业事件概率与成本输入的“修复 ROI”。

## ⑥ 🛠️ 生产落地与验收 Checklist

- [ ] 沙箱中无真实 API Key、宿主 SSH agent、云 CLI 缓存或浏览器身份。
- [ ] 默认拒绝直接出口；已验证组织、kit 与本地预设的最终有效策略。
- [ ] 控制平面建立租户/主体/会话/epoch 绑定，不信任 Agent 自报字段。
- [ ] 检查所有实际连接候选 IP、TLS authority、端口、方法、路径与请求体。
- [ ] 重定向重新授权；重复/未知安全相关头拒绝；客户端 Authorization 清除。
- [ ] nonce 原子消费；并发重放、失败重试与上游幂等对账有独立测试。
- [ ] 输出与日志不返回凭据；响应体泄露、上游反射与错误回显另有测试。
- [ ] 在真实候选产品上补测逃逸面、工作目录授权、网络集成、P50/P95 和 TCO。

### 一手来源与归属

- [Cloudflare Credentials and network access](https://developers.cloudflare.com/sandbox/network/) 与 [Sandbox overview](https://developers.cloudflare.com/sandbox/)：网页 `dateModified=2026-09-30`，不是当晚新发布。
- [Docker Credentials](https://docs.docker.com/sandboxes/credentials/)、[Network access](https://docs.docker.com/sandboxes/network-access/) 与 [Sandbox overview](https://docs.docker.com/sandboxes/)：官方当前文档，页面未提供可核验的当晚发布日期。
- [ACA Dynamic Sessions](https://learn.microsoft.com/en-us/azure/container-apps/sessions)、[Security / usage](https://learn.microsoft.com/en-us/azure/container-apps/sessions-usage#security)：已有能力，页面分别更新于 2026-04-14 / 2026-05-10。
- [gVisor security introduction](https://gvisor.dev/docs/architecture_guide/intro/)：应用内核原理与边界；未据此声称当晚发布。
- [Benchmark card specification](https://github.com/turbo998/benchmark-harness-engineering/blob/main/docs/research/visual-report-card-format.md)：renderer revision `fd5dbc68830e353528a1cfeac681d9bd71929b9f`，MIT；适配记录随数据封存。
- OWASP Agentic Top 10 映射：ASI02 工具误用、ASI03 身份/权限滥用、ASI05 意外执行。只作分类映射；OWASP 原资料 CC BY-SA 4.0，本轮架构与仿真为原创，不构成 OWASP 认证。

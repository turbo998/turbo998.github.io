# Round 1007：MCP 沙箱不等于 Computer Use 隔离——终端 Agent 工具通道怎么验收？

> **语言**：[中文](endpoint-computer-use-lane-boundary-selection-faq.md) | [English](endpoint-computer-use-lane-boundary-selection-faq.en.md)
>
> **方向**：终端安全。**核验日期**：2026-12-20。
> **证据**：[封存模型](../experiments/2026-12-20/endpoint-computer-use-lane-boundary/report.json) · [7-Card](../../playground/endpoint-computer-use-lane-boundary-cards.html) · [SVG](../../docs/screenshots/endpoint-computer-use-lane-boundary.svg)。

> [离线 H5 工作台](../../playground/endpoint-computer-use-lane-boundary-lab.html)：仅交互查看封存状态，不读取真实终端。

## ① 📌 核心结论速览

**“Agent 已启用沙箱”不是完整安全结论。** Shell 子进程、`stdio` MCP Server、内置读写工具、hooks、Computer Use 和浏览器身份可能走不同执行通道。企业应逐通道确认**实际 OS 边界、数据访问权限、设备策略、审批来源与副作用遥测**，不能把某个 MCP 沙箱开关视为整个桌面的隔离证明。

**近 72 小时已核验突破**：[Copilot CLI v1.0.129](https://github.com/github/copilot-cli/releases/tag/v1.0.129) 于 **2026-12-18 16:21:21 UTC（12-19 00:21:21 BJT）**发布。官方发布说明：启用 MCP sandboxing 时，内置 Computer Use 默认关闭；可用 `sandbox.computerUseBypass` 明确选择未沙箱化的 Computer Use。同版还记录 Linux/macOS 沙箱子进程的宿主 SSH agent 隔离、私有临时目录，以及 PowerShell pipeline 返回成功但文件读取已被阻断时的提示改进。

**架构建议**：Coding/Shell/MCP 保持最小目录与出口权限；Computer Use 默认不进入员工日常登录桌面。必要时放进**独立、一次性桌面身份与虚拟桌面/VM**，单独批准其动作；MDE/XDR 负责进程与网络证据、响应闭环，Purview Endpoint DLP 负责其支持的数据活动控制。**开启 bypass 是扩大权限，不是增强隔离。**

## ② 🎯 CISO 与安全架构师 Q&A

### Q1：哪些路径容易绕开“我已经给 Shell 加了沙箱”的认知？

重点盘点五条路径：Shell 之外的文件读写工具；本地 MCP 与 hooks；共享 clipboard；浏览器已登录身份；Computer Use 的窗口/UI 自动化。用户批准一个工具，不等于允许它继承所有桌面资产。

Anthropic 当前[官方 Bash sandboxing 文档](https://code.claude.com/docs/en/sandboxing)明确区分 Shell 子进程与内置 Read/Edit/Write、hooks、local MCP。文档还警告 Bash sandboxing 不是安全边界，若要限制 Claude Code 本身，应使用容器或 VM。**这是当前文档能力边界，不是本轮确认的近 72 小时发布，也不能推导其他 Agent 的实现相同。**

特别要审查 `/add-dir --save` 等跨会话持久目录授权：它便利开发，但需要撤销流程、仓库范围与设备管理策略。不要把“受信任项目”当作其 MCP、插件或 hooks 永久安全；固定来源/版本，并对改动重新评审。

### Q2：MDE 能证明“安全拦住”吗？进程 exit code 为 0 呢？

**退出码只是进程状态，不是权限/副作用状态。** Pipeline 中后续命令可能成功，前面的访问已被拦截；反过来，也可能有副作用成功但主进程失败。验收应对账 OS/代理阻断事件、工具结果和真实副作用，而不是读取 Agent 的“完成”叙述。

MDE 的 `DeviceProcessEvents` 与 `DeviceNetworkEvents` 提供可关联的进程与网络字段；Windows 可用 `DeviceId` + process start key (`ProcessUniqueId` / `InitiatingProcessUniqueId`) 降低 PID 重用误关联。必须确认传感器、许可、字段覆盖与事件延迟。**无数据不等于无攻击；查到进程也不等于数据 DLP 已拦截。**

下面是**未在租户执行的查询起点**，仅找直接 Agent 子进程的网络活动，不宣称完整多代进程树或检测规则：

```kusto
let AgentChildren =
    DeviceProcessEvents
    | where Timestamp > ago(1d)
    | where InitiatingProcessFileName in~ ("copilot.exe", "claude.exe")
    | where isnotempty(ProcessUniqueId)
    | project DeviceId, InitiatingProcessUniqueId = ProcessUniqueId,
              ChildCreated = ProcessCreationTime, ChildImage = FileName;
DeviceNetworkEvents
| where Timestamp > ago(1d)
| where isnotempty(InitiatingProcessUniqueId)
| join kind=inner AgentChildren on DeviceId, InitiatingProcessUniqueId
| where Timestamp >= ChildCreated
| project Timestamp, DeviceId, ChildImage, RemoteUrl, RemoteIP, RemotePort, ActionType
```

项目实际进程名、启动方式、多代 ancestry、证书与命令行覆盖应在企业环境验证；不能仅按 `powershell.exe` 或 `node.exe` 名称封禁所有开发者行为。

### Q3：什么时候保留本地体验，什么时候迁到 VM / Dev Box / 云沙箱？

只需要代码与测试，且目录/出口可以严格限定时，先做本地受管 Agent 的体验与策略 PoC。需要操作已登录桌面、访问高价值身份或运行未知插件时，优先独立 VM/云端执行，**不把员工真实浏览器配置、凭据存储和 SSH agent 挂过去**。

AppContainer 适合能被正确封装、按 capabilities 授权的 Windows 程序；Windows Sandbox / Hyper-V / Windows 365 / Dev Box 用于隔离桌面与管理身份，但共享目录、RDP clipboard、重定向设备和租户身份仍是显式数据通道。macOS/Linux 的原生 sandbox 是不同机制，不能用 Windows 的支持结论代替。OS 隔离、EDR 与 DLP 是互补层，不是三选一。

## ③ 🧭 工具通道、参考架构与攻防时序

```mermaid
flowchart TD
  A["企业终端 Agent 任务"] --> B{"需要操作登录桌面?"}
  B -->|否| C["Shell / MCP：限定目录、出口、子进程与服务器来源"]
  B -->|是| D{"能使用一次性桌面身份?"}
  D -->|能| E["独立 VM / VDI；Computer Use 单独审批"]
  D -->|不能| F["拒绝高风险自动化；保留人工动作"]
  C & E --> G["逐通道收集实际边界与副作用证据"]
  G --> H{"设备策略和遥测完整?"}
  H -->|否| F
  H -->|是| I["最小权限任务验收；持续 EDR/DLP 对账"]
```

```mermaid
flowchart LR
  CP["可信设备管理 / 任务审批"] --> SH["Shell 运行时策略"]
  CP --> MC["固定 MCP 来源 + 独立运行时"]
  CP --> CU["独立 Computer Use / 一次性桌面"]
  SH & MC & CU --> RES["批准的工作目录 / 工具能力"]
  KEY["SSH / Keychain / 浏览器身份"] -. 禁止默认继承 .-> RES
  SH & MC & CU --> EDR["EDR：进程 / 网络 / 阻断证据"]
  RES --> DLP["DLP：受支持敏感数据活动"]
  EDR & DLP --> V["独立副作用评判器；缺证据不放行"]
```

```mermaid
sequenceDiagram
  participant U as 不可信 README / MCP 内容
  participant A as 终端 Agent
  participant P as 设备与工具策略
  participant E as OS / EDR / DLP 证据
  participant V as 独立验收器
  U->>A: 声称已审批，诱导访问桌面身份
  A->>P: 申请 Computer Use / MCP / Shell
  P->>P: 确認真实通道、资源、设备策略与独立审批
  P-->>E: 允许最小范围或阻断
  A-->>V: 模型自述 / exit code
  E-->>V: 独立阻断与副作用事件
  V->>V: 事件优先；缺证据与策略读取失败拒绝
```

## ④ 📊 终端方案横向选型矩阵

| 层 / 方案 | 能解决的问题 | 不能直接证明 | 性能、误报与 TCO | 企业验收重点 |
|---|---|---|---|---|
| 受管 Copilot CLI | v1.0.129 明示 MCP sandbox / Computer Use bypass 分离；平台相关保护有明确说明 | 不能因此证明所有内置工具/桌面资产已隔离 | 本轮未测；目录授权便利性与安全成本需权衡 | 固定版本、实际有效设备策略、bypass 禁止/审批 |
| Claude Code Bash sandbox | Shell 子进程的文件/网络限制；官方说明其余通道边界 | 不覆盖全部 Agent、MCP、hooks；不是强安全边界 | 本轮未测；内置工具权限与容器适配成本 | 按工具逐条验证，不复制另一个产品配置结论 |
| AppContainer / OS 原生隔离 | capability、文件/网络/进程/窗口边界，需正确封装 | 不自动把任意 CLI/MCP 包装成 AppContainer | 本轮未测 | 实际 token/capabilities、可用工具与兼容性 |
| 独立 VM / Windows Sandbox / 云桌面 | 独立运行环境与身份；适合高风险 Computer Use | 共享目录、剪贴板、设备与登录身份仍可能泄露 | 本轮未测；VM/VDI 资源、镜像、身份运维 | 关闭共享资产与重定向，设备/用户 onboarding |
| MDE + Intune + Purview Endpoint DLP | 设备策略、进程/网络调查与受支持数据活动保护互补 | 不等于自动 sandbox；DLP 不覆盖所有通道/VDI 活动 | 本轮未测；需核验许可、OS/VDI 支持、事件保留 | process start key 对账、阻断/漏报/误杀的真实 PoC |
| CrowdStrike Falcon Insight XDR | 官方产品页定位为 EDR/XDR；可作为相同终端用例候选 | 不能把其他测试的检测/ROI 百分比移用到 Agent | 本轮未测；按同一许可/采集/响应范围报价 | 实际 Agent ancestry、凭据与出口用例 |
| SentinelOne / Cortex XDR | 应进入同一端点 PoC，而非默认判定能力更强/更弱 | 本轮 SentinelOne 页返回 429；未核验细粒度 Agent 能力 | 未测 / 未核验；不填零或排名 | 补齐官方资料，再做同一夹具与真实遥测 |

Purview 官方 onboarding 文档列出了 VDI 特有限制，包括 AVD 浏览器 clipboard/Endpoint DLP 场景与 RDP 路径差异。**“VM 已接入 DLP”不能替代对每个数据通道的验收。** 不使用厂商通用营销 ROI 作为企业 Agent 项目回报率。

## ⑤ 🧪 确定性仿真与七卡报告

运行 `uv run --no-sync pytest tests/test_endpoint_lane_lab.py -q`；封存 `uv run --no-sync python scripts/seal_endpoint_lane_report.py`。实现 [`endpoint_lane_lab.py`](../../apps/api/redteam/endpoint_lane_lab.py) 只处理构造的动作状态，不启动真实进程、不读终端凭据、不调用 MDE/DLP。

| 封存口径 | 本地结果 | 限制 |
|---|---|---|
| 14 个禁止动作 | exit-zero 基线 **14/14** 产生合成禁止副作用；hardened **0/14** | 不是 MDE/EDR 检出率或实际绕过率 |
| 3 个正常动作 | **0/3** 误阻断：Shell、固定 MCP、获批的一次性桌面 | 不是企业终端误杀率 |
| 模型自述扰动 | **17/17** 保持判定 | 只替换文本叙述；不代表多轮攻击鲁棒性 |
| 计时 | 100/1,000/10,000 次本地循环，每路径 7 个原始样本 | 仅 Python 状态模型；不是 EDR 拦截时延 |

独立夹具涵盖 CUA 继承 MCP 沙箱、host identity bypass、影子 MCP、未沙箱化重试、SSH agent、browser profile、Keychain、clipboard、exit-zero 阻断、缺遥测、设备策略读取失败、未信任项目与伪造审批声明。**本地 `task_approved` 等字段模拟可信输入；生产应由外部控制平面验证，而不能让 Agent 自报。**

七卡来自封存 JSON；所有条宽与分母可追溯。`synthetic` 状态与 `measured` 本地计时分开，置信度/Token 为 N/A。生产拦截延迟需以实际副作用发起时间与阻断时间对齐；没有实测就不填值。

## ⑥ 🛠️ 生产验收 Checklist

- [ ] 按 Shell、MCP、hooks、内置读写、Computer Use、浏览器列出真实边界。
- [ ] 管理设备有效策略、bypass 例外与持久目录授权可审计、可撤销。
- [ ] Computer Use 使用独立身份/桌面；禁止默认继承个人 browser profile 与 clipboard。
- [ ] 固定 MCP 来源、包/镜像版本与最小权限；变更重新评审。
- [ ] SSH agent、Keychain、云 CLI 缓存与环境密钥在 OS/代理层门控。
- [ ] EDR/DLP/Agent 审计跨设备、进程 start key、任务 ID 对账；缺遥测不可报告“安全通过”。
- [ ] 测试 exit-zero 已阻断、异常子进程、真实敏感活动与正常开发负例。
- [ ] 检查 VDI/RDP/USB/clipboard 支持限制，量测真实误杀、漏报、延迟与成本。

### 一手来源与归属

- [Copilot CLI v1.0.129 release](https://github.com/github/copilot-cli/releases/tag/v1.0.129)：本轮唯一有日期核验的终端近 72 小时发布。
- [Claude Code sandboxing](https://code.claude.com/docs/en/sandboxing)：当前官方边界说明；release API 本轮 TLS timeout，未据此声称新版本。
- [AppContainer isolation](https://learn.microsoft.com/en-us/windows/win32/secauthz/appcontainer-isolation)：已有 OS 机制，不是本轮实测。
- [DeviceProcessEvents](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-deviceprocessevents-table)、[DeviceNetworkEvents](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-devicenetworkevents-table)：官方字段来源；KQL 未租户运行。
- [Purview Endpoint DLP onboarding](https://learn.microsoft.com/en-us/purview/endpoint-dlp-getting-started)：支持与已知限制；更新于 2026-12-08，不是今日突破。
- [Falcon Insight XDR](https://www.crowdstrike.com/en-us/platform/endpoint-security/falcon-insight-xdr/)、[Cortex XDR](https://www.paloaltonetworks.com/cortex/cortex-xdr)：候选产品定位，不迁移营销统计。
- OWASP ASI02 / ASI03 / ASI04 / ASI05 仅分类映射；OWASP 原资料 CC BY-SA 4.0，本轮原创架构/模拟不是认证。

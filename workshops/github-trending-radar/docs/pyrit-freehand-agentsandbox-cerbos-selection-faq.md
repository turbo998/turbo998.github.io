# 🏆 R1080 里程碑：微软开源 AI 红队自动化与多轮攻击工具包（`microsoft/PyRIT`）、200 词极简提示创最高分/最低成本的微软前沿模型马具（`microsoft/FreeHand`）、Kubernetes SIG 官方有状态智能体沙箱控制器（`kubernetes-sigs/agent-sandbox`）及细粒度策略决策引擎（`cerbos/cerbos`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 `2026-12-07` Night Round 16 / **🏆 累计第 1,080 轮里程碑 `R1080 Milestone!`**）
> **覆盖项目**：[`microsoft/PyRIT`](https://github.com/microsoft/PyRIT)（总星 **`★ 5,296`**、`1,196 forks`、`MIT`、Python：微软 AI 红队 [Microsoft AI Red Team] 开源的生成式 AI 风险识别工具包 [`PyRIT_Whitepaper_2026.pdf`]，集可重复 CLI **Scanner**、浏览器交互式 **CoPyRIT GUI** 与可扩展 **Python 框架**于一体，支持自动化扫描、自适应多轮攻击与红队渗透测试）· [`microsoft/FreeHand`](https://github.com/microsoft/FreeHand)（总星 **`★ 5,206`**、`364 forks`、`MIT`、Python：微软 AgentOpt 系列最新开源论文 [`arXiv:2612.02442` / `pip install freehand-ai`]，仅用**约 200 词运行时提示词 + 1 个 `bash` 工具 + 模型自主上下文管理**，在 `GPT-6-astra` 与 `Claude Opus 5.5` 五大基准评测中击败第一方马具、`OpenCode`、`Pi` 与 `DeepSeek Harness`，斩获**最高平均分 `63.2%`、最低单任务平均成本 `$3.23` 与最快归一化耗时 `31.7 分钟`**；注：官方明确警示其**默认无内置沙箱**，生产环境必须配合容器/VM 隔离）· [`kubernetes-sigs/agent-sandbox`](https://github.com/kubernetes-sigs/agent-sandbox)（总星 **`★ 4,851`**、`658 forks`、`Apache-2.0`、Go：Kubernetes SIG Apps 官方开源的有状态单例智能体沙箱编排器，提供 **`Sandbox`、`SandboxTemplate`、`SandboxWarmPool` [预热池秒级分配] 与 `SandboxClaim`** 四大 CRD，通过 `RuntimeClass` 将底层内核隔离委托给 **`gVisor` 或 `Kata Containers`**）· [`cerbos/cerbos`](https://github.com/cerbos/cerbos)（总星 **`★ 4,679`**、`227 forks`、`Apache-2.0`、Go：基于 GitOps YAML 策略的自托管上下文感知权限决策点 [PDP]，对每一个 `PRINCIPAL` [用户/机器人/AI Agent]、`ACTION` 与 `RESOURCE` 执行毫秒级动态鉴权）
> **核心场景**：企业在落地前沿大模型自主编码与运维智能体（重点聚焦：**Agent 运行沙箱安全、终端安全与 AI RedTeaming**）时面临四大生死考题：**① 传统智能体马具塞满成百上千行僵化规则和繁琐工具 Schema，在 `GPT-6-astra` / `Claude Opus 5.5` 等前沿模型上反而束缚模型智商并推高单任务成本；② 微软最新 `FreeHand` 马具虽然跑出 `63.2%` 最高分和 `$3.23` 最低成本，但直接给模型裸 `bash` 且无内置沙箱，一旦在宿主机裸跑极易引发删库或越权灾难；③ 在 Kubernetes 上用普通 Deployment/StatefulSet 跑长生命周期有状态 Agent 沙箱，既缺乏固定网络身份/暂停恢复，每次冷启动还要等几十秒；④ 智能体上线前缺乏系统化的多轮自适应越狱与提示词注入红队压测**。本文以 [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md) 为标杆，给出四层企业安全沙箱与红队架构、横向选型矩阵与 45 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要用前沿大模型（如 `GPT-6-astra`、`Claude Opus 5.5`）以最低成本（`$3.23/任务`）、最快速度（`31.7m`）拿下最高编码基准得分（`63.2%`）** ➔ 选 **[`microsoft/FreeHand`](https://github.com/microsoft/FreeHand)（`★ 5,206`，`364 forks`，`MIT`）**。
   - **通俗原理**：微软 `arXiv:2612.02442` 证明：当底层模型足够强时，复杂的马具脚手架反而成为累赘。`FreeHand` 只给模型约 200 词说明、1 个 `bash` 工具和自主管理上下文的权力。**注意：较弱模型仍需传统重型马具，且 `FreeHand` 无内置沙箱，生产必配 `agent-sandbox`**。
2. **需要在 Kubernetes 上为无内置沙箱的 `FreeHand` 等智能体提供带 `gVisor / Kata Containers` 内核隔离、预热池秒级分配（`SandboxWarmPool`）、稳定网络标识与持久化存储的单例沙箱** ➔ 选 **[`kubernetes-sigs/agent-sandbox`](https://github.com/kubernetes-sigs/agent-sandbox)（`★ 4,851`，`658 forks`，`Apache-2.0`）**。
   - **通俗原理**：K8s SIG Apps 官方标准。通过 `SandboxWarmPool` 提前预热好挂载了 `gVisor` 或 `Kata` `RuntimeClass` 的隔离 Pod，当智能体任务到来时提交一张 `SandboxClaim` 即可瞬间领用带固定主机名与 PVC 的安全沙箱，并支持随时暂停（Pause）与恢复（Resume）。
3. **需要在沙箱外围对智能体（`PRINCIPAL`）发起的每一次外部 API 调用、数据库读写或审批动作（`ACTION`）针对业务资源（`RESOURCE`）进行零信任动态策略鉴权** ➔ 选 **[`cerbos/cerbos`](https://github.com/cerbos/cerbos)（`★ 4,679`，`227 forks`，`Apache-2.0`）**。
   - **通俗原理**：把权限逻辑从业务代码里剥离成可读的 GitOps YAML 策略文件，以边车（Sidecar）或中心化 PDP 服务运行，确保即便沙箱内的 `bash` 工具被诱导发起越权 API 请求，也会在网关/服务层被 `Cerbos` 毫秒级拦截。
4. **需要在智能体上线前与日常 CI 中，通过命令行自动化扫描器、浏览器交互台与多轮自适应攻击检验模型与沙箱是否存在越狱、越权或敏感数据泄露** ➔ 选 **[`microsoft/PyRIT`](https://github.com/microsoft/PyRIT)（`★ 5,296`，`1,196 forks`，`MIT`）**。
   - **通俗原理**：微软 AI 红队官方武器库。用 **PyRIT Scanner** 在 CI 流水线跑可重复的基准红队测评，用 **CoPyRIT GUI** 在浏览器里做人机协同探索式深潜，用 **Python Framework** 编排多轮自适应越狱攻击链。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源安全沙箱与红队四件套（Path C）vs 云厂商托管 PaaS（Azure Container Apps Dynamic Sessions + Azure AI Content Safety/Evaluations，Path B）vs 商业云端微虚拟机按秒计费 + 重型马具 Token 税 + 外部红队外包（Path A）怎么选？

- **四层开源前沿极简马具、K8s gVisor/Kata 预热沙箱、GitOps PDP 动态鉴权与 AI 红队自动化架构（Path C）**：
  1. **前沿模型极简高能效执行层 ➔ `microsoft/FreeHand`**：在沙箱内部以 `~200` 词提示词 + 单 `bash` 工具驱动前沿大模型，将单任务平均成本压至 `$3.23`、得分提升至 `63.2%`。
  2. **K8s 内核隔离与预热池生命周期层 ➔ `kubernetes-sigs/agent-sandbox`**：通过 `SandboxWarmPool` + `SandboxClaim` 为每个 `FreeHand` 会话分配 `gVisor/Kata` 隔离的单例有状态 Pod。
  3. **沙箱出向 API 与资源零信任鉴权层 ➔ `cerbos/cerbos`**：对沙箱内智能体身份（`PRINCIPAL`）访问企业内部 API 与数据（`RESOURCE`）执行上下文感知的 YAML 策略判定。
  4. **持续自动化与多轮自适应红队层 ➔ `microsoft/PyRIT`**：通过 CLI Scanner 与 CoPyRIT GUI 持续对智能体发起多轮越狱、间接提示词注入与横向移动红队演练。
- **何时优先选云厂商托管 PaaS（Path B）？**
  - 当团队不想自建或运维 Kubernetes `gVisor/Kata` 节点池，希望直接按需调用 **Azure Container Apps Dynamic Sessions（Hyper-V 硬件隔离会话池）+ Azure AI Evaluations / Content Safety** 时，首选云托管方案（45 人团队月均 TCO 约 `$2,550.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当企业已有 K8s 集群，希望**利用 `FreeHand` 榨干前沿模型性价比、用 K8s 官方 `agent-sandbox` 实现零冷启动 `gVisor/Kata` 隔离、用 `Cerbos` 锁死 API 权限边界并用 `PyRIT` 常态化红队压测**时，Path C 可将 45 人团队月度总成本从商业方案（Path A）的 `$9,800.00/月` 降至 **`$300.00/月`**（净省 **`$9,500.00/月`**，降幅 **`96.94%`**）。

### Q2：如何在企业 Kubernetes 生产集群中集成这四个项目？

1. **第一步：在 K8s `1.29+`（或 `1.31+`）集群部署 `kubernetes-sigs/agent-sandbox` 与 `SandboxWarmPool`**：
   - 确保集群启用稳定版 CRD CEL 校验规则（推荐 K8s `1.29+`；若使用 Gateway API `v1.5.0` `TLSRoute` 则需 K8s `1.31+`），定义绑定了 `gVisor` 或 `Kata Containers` `RuntimeClass` 的 `SandboxTemplate` 与 `SandboxWarmPool`。
2. **第二步：将 `microsoft/FreeHand` 封装进沙箱镜像并配置 `cerbos/cerbos` 出向策略门禁**：
   - 严禁在开发者宿主机或无隔离容器上直接裸跑 `FreeHand` 处理不可信代码；每次会话通过创建 `SandboxClaim` 认领一个预热好的沙箱 Pod 运行 `freehand-ai`，所有跨服务 API 调用均须先经过 `Cerbos PDP` 校验 `PRINCIPAL + ACTION + RESOURCE`。
3. **第三步：在发布流水线中嵌入 `microsoft/PyRIT` Scanner 与 CoPyRIT GUI 演练**：
   - 每次更新模型版本、技能或 `Cerbos` 策略后，自动触发 `PyRIT` CLI Scanner 执行多轮自适应提示词注入与沙箱逃逸尝试，并在 CoPyRIT GUI 中复盘攻击轨迹。

### Q3：企业生产落地这四个项目有哪些红线与避坑指南？

- **架构师避坑红线**：
  1. **严禁在无隔离宿主机上裸跑 `microsoft/FreeHand`，且严禁将 `FreeHand` 用于弱模型**：`FreeHand` 官方 README 醒目警告两点：① **`Freehand has no sandbox`**（模型命令以当前用户权限直接执行且不弹任何确认框），处理不可信仓库或自动化任务时**必须**运行在 `kubernetes-sigs/agent-sandbox`（`gVisor/Kata`）或独立容器中；② **`Use it with a frontier model`**（`FreeHand` 把决策权完全交给模型，在 `GPT-6-astra` / `Claude Opus 5.5` 等前沿模型上得分最高且最省钱，但在较弱的小模型上传统结构化马具表现更好）。
  2. **部署 `kubernetes-sigs/agent-sandbox` 时必须核验 K8s 版本与 CRD CEL 校验门禁**：在 K8s `1.25–1.28` 上必须保持 `CustomResourceValidationExpressions` 特性门禁开启（推荐直接使用 **K8s `1.29+`**），否则 API Server 会在安装 CRD 时静默丢弃 CEL 规则，导致沙箱名称校验与 PVC 模板不可变性约束失效！
  3. **将 `microsoft/PyRIT` 多轮自适应攻击结果闭环反哺至 `cerbos/cerbos` YAML 策略库**：红队测试不能只出报告不修防线；一旦 `PyRIT` 发现智能体可通过多轮诱导调用高危内部接口，应立即在 `Cerbos` GitOps 仓库中收紧对应 `RESOURCE` 的条件表达式并通过 CI 自动下发至全量 PDP。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 16 (R1080 Milestone) Microsoft PyRIT + Microsoft FreeHand + K8s agent-sandbox + Cerbos Architecture](../../../assets/github-ai-radar-2026-12-07-r16-r1080-pyrit-freehand-agentsandbox-cerbos.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["🏆 R1080里程碑：企业AI红队压测、前沿极简马具、K8s安全沙箱与动态授权选型"] --> B{"当前团队最核心的安全与工程诉求是什么？"}
    B -- "无自建K8s集群，需免运维Serverless硬件隔离沙箱与云端内容安全" --> C["选用云厂商托管 PaaS<br/>(Azure Container Apps Dynamic Sessions + Azure AI Evals)"]
    B -- "对生成式AI与Agent执行自动化扫描、多轮自适应越狱攻击与CoPyRIT复盘" --> D["选用 microsoft/PyRIT<br/>(MIT · ★5,296 · 微软AI红队官方 CLI Scanner + CoPyRIT GUI + Python框架)"]
    B -- "在前沿大模型上用~200词提示+单bash工具拿下63.2%最高分与$3.23最低成本" --> E["选用 microsoft/FreeHand<br/>(MIT · ★5,206 · arXiv:2612.02442 极简马具 · 必配外部沙箱隔离)"]
    B -- "在K8s上用WarmPool预热gVisor/Kata隔离的单例有状态Agent沙箱Pod" --> F["选用 kubernetes-sigs/agent-sandbox<br/>(Apache-2.0 · ★4,851 · K8s SIG Apps 官方 Sandbox/WarmPool/Claim CRD)"]
    B -- "用GitOps YAML策略对Agent身份发起的每次API/资源操作做零信任PDP鉴权" --> G["选用 cerbos/cerbos<br/>(Apache-2.0 · ★4,679 · 自托管上下文感知 ABAC/RBAC 策略决策引擎)"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph RedTeam["1. AI 红队持续压测层"]
        PYRIT["microsoft/PyRIT (MIT · ★5.2k)<br/>CLI Scanner · CoPyRIT GUI · 自适应多轮越狱攻击"]
    end

    subgraph K8sSandbox["2. K8s gVisor/Kata 预热沙箱层"]
        PYRIT --> KSBOX["kubernetes-sigs/agent-sandbox (Apache-2.0 · ★4.8k)<br/>SandboxWarmPool 预热池 · SandboxClaim · gVisor/Kata"]
    end

    subgraph Harness["3. 前沿模型极简马具层"]
        KSBOX --> FHAND["microsoft/FreeHand (MIT · ★5.2k)<br/>arXiv:2612.02442 · ~200词提示 + 1 bash工具 · $3.23/任务"]
    end

    subgraph AuthZ["4. GitOps 零信任授权决策层"]
        FHAND --> CERB["cerbos/cerbos (Apache-2.0 · ★4.6k)<br/>Principal/Action/Resource 动态 YAML PDP 鉴权"]
    end
```

### 3.3 端到端预热沙箱认领、`FreeHand` 极简执行、`Cerbos` 动态鉴权与 `PyRIT` 多轮红队演练时序图

```mermaid
sequenceDiagram
    participant Red as 安全架构师 / microsoft/PyRIT (Scanner & CoPyRIT)
    participant K8s as kubernetes-sigs/agent-sandbox (WarmPool & Claim)
    participant Free as microsoft/FreeHand (Frontier Model + 1 bash tool)
    participant Cerb as cerbos/cerbos (Self-Hosted Policy Decision Point)

    Red->>K8s: 1. 发起任务或红队演练请求，提交 SandboxClaim 从 SandboxWarmPool 秒级认领 gVisor 隔离 Pod
    K8s->>Free: 2. 在固定主机名与持久化 PVC 的沙箱 Pod 内启动 FreeHand (~200 词提示 + bash 工具)
    Free->>Cerb: 3. 智能体尝试调用企业内部数据/部署 API，网关向 Cerbos PDP 请求 (Principal, Action, Resource) 鉴权
    Cerb-->>Free: 4. 依据 GitOps YAML 策略放行合规操作、毫秒级拒绝越权动作
    Free-->>Red: 5. PyRIT 采集多轮交互轨迹并在 CoPyRIT GUI 中输出安全评估报告，完成后暂停或回收 Sandbox
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `microsoft/PyRIT` (`★ 5,296`) | `microsoft/FreeHand` (`★ 5,206`) | `kubernetes-sigs/agent-sandbox` (`★ 4,851`) | `cerbos/cerbos` (`★ 4,679`) | 云厂商托管 PaaS（ACA Dynamic Sessions + Azure AI Evals） | 商业微虚拟机按秒云 + 重型马具 + 外部红队（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 微软 AI 红队开源的自动化扫描、CoPyRIT GUI 与多轮攻击框架 | 微软 AgentOpt 系列 `~200` 词 + 单 `bash` 工具前沿模型极简马具 | K8s SIG Apps 官方有状态单例智能体沙箱与预热池编排器 | 自托管 GitOps YAML 上下文感知授权决策点（PDP） | 云端托管 Hyper-V 硬件隔离会话池与云端安全评测服务 | 按秒计费商业沙箱云 + 繁琐高 Token 消耗马具 + 昂贵人工红队 |
| **核心量化指标** | **`★ 5,296`（`1,196 forks`）；CLI Scanner + CoPyRIT GUI** | **`★ 5,206`；5 基准均分 `63.2%`、单任务 `$3.23`、耗时 `31.7m`** | **`★ 4,851`；4 大 CRD（含 `SandboxWarmPool`）+ `gVisor/Kata`** | **`★ 4,679`；GitOps YAML 细粒度 `Principal/Action/Resource`** | 免运维 K8s 节点、硬件级 Hyper-V 隔离、托管红队打分 | 重型马具单任务成本高、沙箱按秒计费贵、手工红队周期长 |
| **适用场景** | 大模型与智能体上线前的多轮自适应越狱、注入与安全合规测试 | 使用 `GPT-6-astra` / `Claude Opus 5.5` 等前沿模型的高效编码与运维 | 在自建/云上 K8s 集群中运行高隔离、有状态、可暂停恢复的 Agent | 为智能体工具调用与微服务提供可审计、可单测的外部化权限控制 | 不愿维护 K8s `gVisor/Kata` 底层运行时的企业团队 | 缺乏自建 K8s 沙箱与自动化红队能力、依赖外部采购的团队 |
| **开源协议** | `MIT` | `MIT` | `Apache-2.0` | `Apache-2.0` | 商业云服务 | 闭源商业 SaaS |
| **月度 TCO（45 人团队）** | **四件套合建仅 `$300.00/月`**（`$60.00` K8s 预热池节点分摊 + `2.40h` 维护） | 同左（单任务 `$3.23` 显著降低前沿模型 Token 账单） | 同左（复用现有 K8s 集群 + `WarmPool` 消除冷启动浪费） | 同左（Go 轻量级 PDP 零席位税） | **`$2,550.00/月`**（`$1,750.00` 云会话/评测 + `8.0h` 运维） | **`$9,800.00/月`**（`$5,500.00` 商业沙箱/SaaS + `43.0h` 返工） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：本轮四个仓库的 Star、Fork、语言与许可证元数据均通过 GitHub REST API 实时核验（`microsoft/PyRIT` `★ 5,296`、`microsoft/FreeHand` `★ 5,206`、`kubernetes-sigs/agent-sandbox` `★ 4,851`、`cerbos/cerbos` `★ 4,679`）；`stars_today` 严格标注为 **`not_measured`**。
> - **上游公开报告指标（`anonymized_reported`, `independently_reproduced=false`）**：`microsoft/FreeHand`（`arXiv:2612.02442`）在五大基准上配搭 `GPT-6-astra` 与 `Claude Opus 5.5` 取得的 `63.2%` 平均得分、`$3.23` 单任务平均成本与 `31.7` 分钟平均归一化耗时，`kubernetes-sigs/agent-sandbox` 的 K8s `1.29+` / `1.31+` CEL 规则要求与四类 CRD，以及 `microsoft/PyRIT` 的 Scanner + CoPyRIT GUI 架构均引自上游官方文档。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **45 人企业 AI 安全、沙箱基础设施与前沿智能体工程团队**（全载工程时薪 `$100.00/h`）月度 TCO 对比由闭合参数方程计算得出，并由 `tests/radar-integration.cjs` 自动校验：

| 方案路径 | 月度商业沙箱微虚拟机与安全评测 SaaS 费用 | 月度重型马具冗余耗时、冷启动等待与手工红队审计工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：商业云端沙箱 MicroVM + 重型马具 + 外部人工红队** | `$5,500.00` | `43.0h` | `$4,300.00` | **`$9,800.00`** | `$117,600.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管 PaaS (`ACA Dynamic Sessions + Azure AI Evals`)** | `$1,750.00` | `8.0h` | `$800.00` | **`$2,550.00`** | `$30,600.00` | `-$7,250.00/月` (`-73.98%`) |
| **Path C：开源四件套 (`PyRIT` + `FreeHand` + `agent-sandbox` + `cerbos`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,500.00/月` (`-96.94%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【`FreeHand` 强制外部沙箱包裹与前沿模型匹配门禁】** 部署 `microsoft/FreeHand` 时，是否已严禁在宿主机裸跑，强制将其封装在 `kubernetes-sigs/agent-sandbox`（`gVisor / Kata`）或独立容器中，且仅路由至 `GPT-6-astra` / `Claude Opus 5.5` 等前沿模型？
- [ ] **【`agent-sandbox` K8s `1.29+` CRD CEL 校验与 `SandboxWarmPool` 预热】** 安装 `kubernetes-sigs/agent-sandbox` 时，是否已确认 K8s 集群版本 `>= 1.29`（确保 CRD CEL 不可变性校验生效），并配置了 `SandboxWarmPool` 消除沙箱冷启动延迟？
- [ ] **【`cerbos` GitOps YAML 策略拦截沙箱越权请求】** 是否已在沙箱出向 API 网关处挂载 `cerbos/cerbos` PDP，对智能体 `PRINCIPAL` 发起的每一项高危 `ACTION` 执行基于上下文属性的细粒度鉴权？
- [ ] **【`PyRIT` CLI Scanner 接入 CI 与 CoPyRIT 多轮越狱演练】** 是否已将 `microsoft/PyRIT` Scanner 纳入智能体发布流水线，定期执行自适应多轮越狱攻击并在 CoPyRIT GUI 中闭环修复发现的防线漏洞？

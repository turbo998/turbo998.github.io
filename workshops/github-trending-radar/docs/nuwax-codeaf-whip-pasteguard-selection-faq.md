# 主控与沙箱解耦的企业级智能体操作系统（`nuwax-ai/nuwax`）、同开源模型下斩获 DeepSWE 第一的单二进制软件工厂（`Agent-Field/CodeAF`）、常驻守护进程与子智能体时序可视化的 Go 编码马具（`context-labs/whip`）及跨网页聊天/API/编码工具的双向脱敏隐私代理（`sgasser/pasteguard`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 `2026-12-07` Night Round 43 / 累计第 1,107 轮 `R1107`）
> **覆盖项目**：[`nuwax-ai/nuwax`](https://github.com/nuwax-ai/nuwax)（总星 **`★ 926`**、`191 forks`、`Apache-2.0`、TypeScript：**Nuwax Agent OS 企业级智能体开发与运营平台** [`nuwax-cli`]，将核心业务面 **Main Project Service [智能体创建分发、知识库、模型代理、记忆系统与插件生态]** 与吃算力的 **Agent Computer [Sandbox 沙箱个人电脑]** 彻底解耦，支持在多台服务器上横向扩容独立沙箱节点）· [`Agent-Field/CodeAF`](https://github.com/Agent-Field/CodeAF)（总星 **`★ 905`**、`114 forks`、`Apache-2.0`、Go：专为开源权重模型打造的**单二进制软件工厂 [`codeaf`]**——在搭载完全相同开源模型的 **DeepSWE 基准测试中击败 Claude Code、Codex、OpenCode、Kilo 及 DeepSeek 官方马具勇夺 10 款编码马具总冠军 [#1 on DeepSWE]**，同时创下最低单题解决成本）· [`context-labs/whip`](https://github.com/context-labs/whip)（总星 **`★ 894`**、`106 forks`、`Apache-2.0`、Go：**WhipCode** 高速单二进制 Go 编码智能体马具，同时提供 macOS 桌面端、Bubbletea TUI 与按需分离的 Web 网关 [`whipcode web`]，由底层常驻守护进程 [`whipcode daemon start`] 持有任务——关闭窗口绝不中断会话，内置模型目录实时发现、MCP 支持与并行子智能体执行轨迹时间轴）· [`sgasser/pasteguard`](https://github.com/sgasser/pasteguard)（总星 **`★ 854`**、`51 forks`、`Apache-2.0`、TypeScript：**三端通用的本地优先双向 PII 与密钥脱敏代理 [`ghcr.io/sgasser/pasteguard:latest`]**，覆盖 ① **浏览器对话扩展** [ChatGPT/Claude/Gemini：你看到原始客户姓名/密钥，大模型只收到占位符]、② **应用与 SDK 网关** [改一行 Base URL，请求自动脱敏、响应自动还原真实值] 与 ③ **编码智能体护盾** [在日志、堆栈、工单与配置离开开发机发往 Codex/Claude Code/Cursor/Copilot 前彻底掩码]）
> **核心场景**：企业在搭建主控与重型桌面沙箱分离的私有 Agent OS、用高性价比开源模型跑出超越闭源旗舰马具的编码效果、防止关掉终端或桌面窗口导致后台多子智能体任务夭折、以及在严苛数据合规红线下放心地把生产日志/客户工单喂给云端大模型时，常遭遇四大痛点：**① 把智能体管理后台与浏览器/桌面沙箱绑死在同一台单机上，只要并发开几个沙箱主服务就卡死；② 直接拿开源模型套在针对专有闭源模型调优的马具里跑代码，不仅 Token 消耗高而且解题率掉档；③ 终端关掉或网络闪断就丢掉正在跑的 3 个后台 Subagent 状态；④ 工程师为了排障把带客户手机号、生产连接串的报错日志直接贴进网页版 ChatGPT 或 Claude Code，触发严重的合规泄密**。本文以 [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md) 为标杆，给出四层企业集成架构、横向选型矩阵与 45 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要在网页端（ChatGPT/Claude/Gemini）、内部 AI 应用与编码智能体（Codex/Claude Code/Cursor/Copilot）发出的请求离开本机前自动将 PII 与密钥替换为占位符，并在模型返回结果中无感还原真实值** ➔ 选 **[`sgasser/pasteguard`](https://github.com/sgasser/pasteguard)（`★ 854`，`51 forks`，`Apache-2.0`）**。
   - **通俗原理**：智能体时代的“双向隐私翻译官”。你贴进去的是含真实客户名与密钥的日志，云端大模型看到的只是安全的占位符，等大模型分析完返回结果时，PasteGuard 又自动把占位符替换回真实名字展现给你。
2. **需要一套用开源模型就能在 DeepSWE 基准上击败 10 款主流马具夺得第 1 名（`#1 on DeepSWE`）且单题成本最低的 Go 单二进制软件工厂** ➔ 选 **[`Agent-Field/CodeAF`](https://github.com/Agent-Field/CodeAF)（`★ 905`，`114 forks`，`Apache-2.0`）**。
   - **通俗原理**：专门针对开源大模型习性深度调优的工程马具，把多个项目汇总在一个工厂窗口里并行推进，只在真正需要人类判断的节点请求介入。
3. **需要底层由共享守护进程（Daemon）托管、支持同时在桌面端（带并行子智能体轨迹时间轴）、Bubbletea TUI 与按需 Web 网关（`whipcode web`）无缝切换的 Go 编码马具** ➔ 选 **[`context-labs/whip`](https://github.com/context-labs/whip)（`★ 894`，`106 forks`，`Apache-2.0` — `WhipCode`）**。
   - **通俗原理**：窗口只是视图，干活的是后台 Daemon。关掉桌面 App 或在 `whipcode web` 里按 `Ctrl+C` 只关闭网页入口，绝不中断后台正在运转的子智能体。
4. **需要快速私有化部署一套包含知识库、模型代理、记忆系统、插件市场，且支持将重型“智能体个人电脑沙箱（Agent Computer Sandbox）”横向拆分到多台独立服务器的全功能 Agent OS** ➔ 选 **[`nuwax-ai/nuwax`](https://github.com/nuwax-ai/nuwax)（`★ 926`，`191 forks`，`Apache-2.0`）**。
   - **通俗原理**：通过 `nuwax-cli` 极速拉起主服务，并在后台挂载 1 到 N 台独立的 Agent Computer 沙箱服务器，实现控制面与重算力沙箱面解耦扩展。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源四件套（Path C）vs 云厂商托管 PaaS（企业云 DLP 网关 + 托管 Agent 平台 + 云端编码席位，Path B）vs 全量烧昂贵闭源模型 + 主控与沙箱耦合卡死 + 人工肉眼删改日志隐私（Path A）怎么选？

- **四层开源三端双向脱敏网关、Nuwax 控制/沙箱分离 Agent OS、CodeAF 开源模型软件工厂与 WhipCode 常驻守护多端马具架构（Path C）**：
  1. **出境请求双向 PII/密钥脱敏与回填层 ➔ `sgasser/pasteguard`**：统一拦截浏览器聊天、应用 API 与编码 CLI 请求，将敏感字段映射为占位符并在响应流中无损还原。
  2. **企业智能体编排与分布式沙箱电脑集群层 ➔ `nuwax-ai/nuwax`**：由主服务统管模型代理、知识库与记忆，将重型 `Agent Computer (Sandbox)` 分散部署于独立工作机。
  3. **开源模型最优性价比软件工厂层 ➔ `Agent-Field/CodeAF`**：利用 DeepSWE 榜首级开源模型马具在单窗口内批量攻克多项目研发工单。
  4. **常驻 Daemon 与多子智能体轨迹时间轴交互层 ➔ `context-labs/whip` (`WhipCode`)**：通过 `whipcode daemon`、Desktop、TUI 与按需 `whipcode web` 实时审阅并行 Subagents 进度。
- **何时优先选云厂商托管 PaaS（Path B）？**
  - 当企业已有现成的云端商业 DLP 网关合同且全部采用托管云桌面时，可选用 Path B（45 人团队月均 TCO 约 `$2,450.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当企业希望**用 `PasteGuard` 零改造实现网页/API/编码工具双向脱敏、用 `CodeAF` 和 `WhipCode` 将高性价比开源模型发挥出超越闭源马具的战力、并用 `Nuwax` 弹性扩展独立沙箱节点**时，Path C 可将 45 人团队月度总成本从传统方案（Path A）的 `$9,700.00/月` 降至 **`$300.00/月`**（净省 **`$9,400.00/月`**，降幅 **`96.91%`**）。

### Q2：如何在企业安全合规研发与私有 Agent 平台中把这四个项目组合起来？

1. **第一步：前置部署 `sgasser/pasteguard` (`:3000`) 守住数据出境关口**：
   - 启动 `docker run --rm -p 3000:3000 ghcr.io/sgasser/pasteguard:latest`，为团队浏览器安装扩展，并将内部应用、`CodeAF`、`WhipCode` 与 `Nuwax` 模型代理的上游 Base URL 指向 `PasteGuard`。
2. **第二步：使用 `nuwax-ai/nuwax` 搭建控制面与多机 `Agent Computer` 沙箱池**：
   - 在主节点运行 Main Project Service，在多台高配 Linux/macOS OrbStack 机器上部署独立的 `Agent Computer (Sandbox)` 并注册到主控台。
3. **第三步：用 `Agent-Field/CodeAF` 与 `context-labs/whip` 驱动开源大模型高效研发**：
   - 批量工单交给 `CodeAF`（固定 `VERSION=<tag>` 安装）以最低单题成本自动解决；需要交互式追踪多子智能体时间轴时使用 `WhipCode` 桌面端或 TUI。

### Q3：企业生产落地这四个项目有哪些红线与避坑指南？

- **架构师避坑红线**：
  1. **在 `context-labs/whip` (`WhipCode`) 中严格保持默认不暴露 Web 端口并遵循 Clean-Project Reset 升级规范**：`WhipCode` 默认启动 Daemon 与 Desktop 时绝不开启任何 Web 监听端口；仅在需要浏览器访问时显式运行 `whipcode web`（用完即停），且旧版内部安装升级至 `v1.0.0` 轨道时必须执行手动重置清单（`docs/team-reset.md`）而非就地覆盖。
  2. **安装 `Agent-Field/CodeAF` 时通过 `VERSION=<tag>` 锁定发布版本并校验 Checksum**：生产环境切勿使用无版本号脚本拉取浮动构建，务必从 Releases 页面选取明确 Tag。
  3. **在 `nuwax-ai/nuwax` 中将主服务与 `Agent Computer (Sandbox)` 物理分机部署**：由于每个 `Agent Computer` 包含完整的个人电脑沙箱环境、资源消耗较大，生产环境务必将其独立部署在专用沙箱宿主机集群上。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 43 (R1107) Nuwax + CodeAF + WhipCode + PasteGuard Architecture](../../../assets/github-ai-radar-2026-12-07-r43-r1107-nuwax-codeaf-whip-pasteguard.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业解耦沙箱Agent OS、DeepSWE榜首开源模型工厂、常驻Daemon马具与三端双向脱敏代理选型"] --> B{"当前企业安全合规或研发底座最核心的需求是什么？"}
    B -- "全托管商业云DLP网关与纯闭源云端席位，无自建沙箱或开源模型诉求" --> C["选用云厂商托管 PaaS<br/>(Cloud Enterprise DLP + 托管 Agent 平台 + 云编码席位)"]
    B -- "搭建带知识库/记忆/插件且能将重型Agent Computer沙箱横向拆到多台服务器的Agent OS" --> D["选用 nuwax-ai/nuwax<br/>(Apache-2.0 · ★926 · nuwax-cli · 主服务与多机沙箱解耦)"]
    B -- "在相同开源模型上跑出DeepSWE第1名(#1 of 10)且单题解决成本最低的软件工厂" --> E["选用 Agent-Field/CodeAF<br/>(Apache-2.0 · ★905 · Go单二进制 · 多项目单窗口工厂)"]
    B -- "共享Daemon关窗口不断连，兼具macOS桌面端、Bubbletea TUI与子智能体时间轴" --> F["选用 context-labs/whip<br/>(Apache-2.0 · ★894 · WhipCode · 实时模型目录发现 + 按需whipcode web)"]
    B -- "在浏览器聊天、应用API与编码Agent发往云端前自动将PII/密钥换成占位符并在响应还原" --> G["选用 sgasser/pasteguard<br/>(Apache-2.0 · ★854 · 本地优先双向隐私代理 · 保护日志/工单/代码)"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph Harnesses["1. CodeAF &amp; WhipCode 开源模型马具层"]
        CAF["Agent-Field/CodeAF (Apache-2.0 · ★905)<br/>DeepSWE #1 开源模型工厂 · 单窗口多项目"]
        WHIP["context-labs/whip (Apache-2.0 · ★894)<br/>共享 Daemon + 桌面/TUI/Web + 子智能体时间轴"]
    end

    subgraph AgentOS["2. Nuwax 主控与分布式沙箱层"]
        CAF --> NUW["nuwax-ai/nuwax (Apache-2.0 · ★926)<br/>主服务 (知识库/记忆/插件) + 多机 Agent Computer 沙箱"]
        WHIP --> NUW
    end

    subgraph PrivacyProxy["3. PasteGuard 三端双向脱敏出口层"]
        NUW --> PG["sgasser/pasteguard (Apache-2.0 · ★854)<br/>请求 PII/密钥掩码为占位符 &lt;-&gt; 响应自动还原真实值"]
    end
```

### 3.3 端到端 `WhipCode`/`CodeAF` 调度、`Nuwax` 独立沙箱执行与 `PasteGuard` 双向脱敏还原时序图

```mermaid
sequenceDiagram
    participant Dev as 工程师 / 业务人员
    participant Whip as CodeAF / WhipCode Daemon
    participant Nuw as nuwax-ai/nuwax (Main + Agent Computer Sandbox)
    participant Pg as sgasser/pasteguard (Local Privacy Proxy :3000)
    participant Cloud as 外部/私有大模型服务端

    Dev->>Whip: 1. 提交含生产报错日志与客户工单的多项目修复任务 (关掉窗口 Daemon 继续运行)
    Whip->>Nuw: 2. 分配独立服务器上的 Nuwax Agent Computer 沙箱执行复现与构建
    Nuw->>Pg: 3. 模型请求经 PasteGuard 拦截，自动将客户姓名/手机号/密钥替换为安全占位符
    Pg->>Cloud: 4. 仅向大模型发送脱敏后的占位符上下文并获取修复代码与分析响应
    Pg-->>Dev: 5. PasteGuard 在本地响应流中将占位符无损还原为真实业务字段并呈现给工程师
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `nuwax-ai/nuwax` (`★ 926`) | `Agent-Field/CodeAF` (`★ 905`) | `context-labs/whip` (`★ 894`) | `sgasser/pasteguard` (`★ 854`) | 云厂商托管 PaaS（商业云 DLP + 托管平台） | 全烧闭源模型 + 手工删改隐私（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 主服务与多机 `Agent Computer` 沙箱解耦的企业级 Agent OS | 同开源模型下获 DeepSWE 第 1 名的单二进制 Go 软件工厂 | 由共享 Daemon 驱动、带桌面/TUI/Web 与子智能体时间轴的 Go 马具 | 覆盖浏览器聊天、API 与编码 CLI 的本地双向 PII/密钥脱敏代理 | 商业云端 DLP 网关、托管沙箱与闭源编码席位 | 全员高价调闭源旗舰 API、单机沙箱拥堵卡死、人工在发 Prompt 前手动打码 |
| **核心量化指标** | **`★ 926`（`191 forks`）；主服务 + `N` 台独立 Agent Computer 沙箱** | **`★ 905`；10 款马具同测 `DeepSWE #1` + 最低单题成本** | **`★ 894`；`1` 个共享 Daemon 支撑 `3` 端 UI + 实时子智能体轨迹** | **`★ 854`；覆盖 `3` 大场景（网页/API/编码工具）双向占位符还原** | 99.9% SLA、云端合规策略库 | 闭源 Token 账单高昂、人工打码漏删密钥导致合规事故 |
| **适用场景** | 私有化部署企业知识库、模型代理、记忆与高密度桌面沙箱集群 | 利用高性价比开源权重模型批量攻克多项目软件工程任务 | 需要关掉窗口后台继续跑、且清晰查看多个并行 Subagent 时间轴的团队 | 严禁将真实客户数据、生产日志与密钥发往云端大模型的受监管团队 | 纯公有云重度托管客户 | 受困于数据出境合规红线与高昂闭源模型成本的团队 |
| **开源协议** | `Apache-2.0` | `Apache-2.0` | `Apache-2.0` | `Apache-2.0` | 商业云服务 | 闭源 SaaS |
| **月度 TCO（45 人团队）** | **四件套合建仅 `$300.00/月`**（`$60.00` 沙箱与代理节点 + `2.40h` 维护） | 同左（单 Go 二进制释放开源模型极致性价比） | 同左（单 Go 二进制零运行时依赖） | 同左（本地 Docker 容器零按量脱敏费） | **`$2,450.00/月`**（`$1,680.00` 云消费 + `7.7h` 运维） | **`$9,700.00/月`**（`$5,450.00` Token/DLP + `42.5h` 手工脱敏与返工） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：本轮四个仓库的 Star、Fork、语言与许可证元数据均通过 GitHub REST API 实时核验（`nuwax-ai/nuwax` `★ 926`、`Agent-Field/CodeAF` `★ 905`、`context-labs/whip` `★ 894`、`sgasser/pasteguard` `★ 854`）；`stars_today` 严格标注为 **`not_measured`**。
> - **上游公开报告指标（`anonymized_reported`, `independently_reproduced=false`）**：`nuwax-ai/nuwax` 的主服务与多机 `Agent Computer (Sandbox)` 分离部署架构，`Agent-Field/CodeAF` 在同开源模型 10 款编码马具对比中获 DeepSWE `#1` 与最低单题成本，`context-labs/whip`（`WhipCode`）的共享 Daemon、Desktop/TUI/Web 三端与子智能体时间轴，以及 `sgasser/pasteguard` 的浏览器聊天扩展、API 网关与编码智能体三端双向占位符脱敏还原均引自各项目官方 README 原文。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **45 人企业私有 Agent OS 运营、开源模型软件工厂与数据隐私合规团队**（全载工程时薪 `$100.00/h`）月度 TCO 对比由闭合参数方程计算得出，并由 `tests/radar-integration.cjs` 自动校验：

| 方案路径 | 月度闭源模型超额 Token、商业 DLP 网关 SaaS 与耦合沙箱主机支出 | 月度手工删改日志 PII/密钥、重跑因关窗口中断会话与调优马具工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：全烧闭源模型 + 单机沙箱耦合卡死 + 人工手动打码脱敏** | `$5,450.00` | `42.5h` | `$4,250.00` | **`$9,700.00`** | `$116,400.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管 PaaS (`企业云 DLP 网关 + 托管 Agent 平台 + 云编码席位`)** | `$1,680.00` | `7.7h` | `$770.00` | **`$2,450.00`** | `$29,400.00` | `-$7,250.00/月` (`-74.74%`) |
| **Path C：开源四件套 (`nuwax` + `CodeAF` + `whip` + `pasteguard`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,400.00/月` (`-96.91%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【`nuwax-ai/nuwax` 主服务与多机 `Agent Computer (Sandbox)` 分离部署】** 在私有环境使用 `nuwax-cli` 部署 Nuwax Agent OS 时，是否已将高资源消耗的 `Agent Computer` 沙箱节点拆分至独立服务器集群并接入主控服务？
- [ ] **【`Agent-Field/CodeAF` 锁定 `VERSION=<tag>` 释放开源模型 DeepSWE 性能】** 在引入 `CodeAF` 驱动开源大模型时，是否已在安装脚本中显式指定 `VERSION=<tag>` 并校验二进制 Checksum？
- [ ] **【`context-labs/whip` 共享 Daemon 托管与 `whipcode web` 按需隔离】** 部署 `WhipCode` 时，是否已保持默认不开启 Web 监听端口，仅在受信网络按需启动 `whipcode web`？
- [ ] **【`sgasser/pasteguard` 浏览器聊天、应用 API 与编码 CLI 三端统一双向脱敏】** 团队在使用 ChatGPT/Claude/Gemini 网页端或 Codex/Claude Code/Cursor/Copilot 时，是否已统一通过本地 `PasteGuard` 代理将 PII 与密钥掩码为占位符？

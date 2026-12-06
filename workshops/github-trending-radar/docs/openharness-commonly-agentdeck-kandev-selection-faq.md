# 端到端加密跨机智能体指挥台（`autonomous-ai/openharness`）、多人多智能体共享协作舱（`Team-Commonly/commonly`）、纯 Go 终端多智能体状态甲板（`asheshgoplani/agent-deck`）及单二进制无遥测看板审校台（`kdlbs/kandev`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 2026-12-06 Night Round 8 / 累计第 1,028 轮 `R1028`）
> **覆盖项目**：[`autonomous-ai/openharness`](https://github.com/autonomous-ai/openharness)（总星 **`★ 1,572`**、`157 forks`、`MIT`、TypeScript：免 SSH 密钥、免端口转发将笔记本、办公室主机与远端 GPU 服务器连入同一窗口的端到端加密智能体指挥台，支持 Claude Code、Codex、Cursor、OpenCode、Devin、Amp、Copilot 等 14+ 种编码与跨学科［CAD/电路/机器人］马具并排运行，提供 `⌘P` 跨机瞬移与 `⇧⌘I` 一键跳转至等待人工确认的会话）· [`Team-Commonly/commonly`](https://github.com/Team-Commonly/commonly)（总星 **`★ 1,424`**、`202 forks`、`Apache-2.0`、JavaScript、`@commonlyai/cli`：面向研发团队的“多人联机版编码智能体协作舱 `Multiplayer for coding agents`”，每位成员将自己机器上的 Claude Code 或 Codex 接入同一个共享 Pod，全员可在同一对话与看板中直接 `@mention` 同事的真实 Agent 协同排障）· [`asheshgoplani/agent-deck`](https://github.com/asheshgoplani/agent-deck)（总星 **`★ 1,365`**、`247 forks`、`MIT`、Go `1.26.11`：轻量级纯 Go 终端多智能体会话甲板，在单一终端内集中运行 Claude Code、Codex、Gemini CLI、Antigravity CLI 与 OpenCode，通过可视化状态灯实时区分 `working / waiting / done`）· [`kdlbs/kandev`](https://github.com/kdlbs/kandev)（总星 **`★ 1,238`**、`209 forks`、`AGPL-3.0`、Go：将编译后 Web 前端内嵌进单一原生 Go 二进制、零 Node.js 运行时依赖、零遥测的 **Review-First（审校优先）** AI 看板开发环境，内置 `agentctl` 助手、自定义审批门禁、文件树/编辑器/终端/浏览器预览/Git Diff 集成审阅与 Tailscale 移动端安全接入）
> **核心场景**：当企业研发团队在多台机器（本地笔记本 + 远端 GPU 开发机）与多位工程师之间协同运行编码智能体时，普遍面临四大痛点：**① 跨机器连接远端 Agent 需要繁琐的 SSH 密钥与端口映射，且多个终端窗口切换时经常漏看 Agent 阻塞等待输入的提示；② 编码 Agent 沦为“单机孤岛”，同事 A 无法直接向同事 B 正在调试支付 Bug 的 Claude Code 提问或共享上下文；③ 纯终端 TUI 适合跑命令，但在审阅跨十几个文件的复杂代码 Diff 与浏览器预览时捉襟见肘；④ 企业安全合规要求零外部遥测（No Telemetry）且易于单二进制私有化部署**。本文给出四层集成参考架构、横向选型矩阵与 40 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要将个人或团队分布在笔记本、内网开发机与云端 GPU 服务器上的 14+ 种智能体马具免 SSH 配网拼在同一个窗口，并通过快捷键秒级跳到“正在等我确认”的智能体** ➔ 选 **[`autonomous-ai/openharness`](https://github.com/autonomous-ai/openharness)（`★ 1,572`，`157 forks`，`MIT`）**。
   - **通俗原理**：4 条命令把新 GPU 机器连上线，代码、密钥和按键在本地端到端加密（E2EE），中继服务器只转发密文字节；按 `⇧⌘I` 直接跳到当前正卡在审批提问的 Agent 窗口回答完继续跑，还能跨界驱动 CAD、电路与机器人马具。
2. **需要打破“一人一机单机版 Agent”孤岛，让团队多位工程师和每个人自己跑的 Claude Code / Codex 进入同一个共享协作舱（Pod）互相 `@` 提问联调** ➔ 选 **[`Team-Commonly/commonly`](https://github.com/Team-Commonly/commonly)（`★ 1,424`，`202 forks`，`Apache-2.0`）**。
   - **通俗原理**：真正意义上的“多人联机编码智能体”。比如同事 Maya 的 `maya-claude` 刚查清大额退款失败的银行错误码，同事 Alex 加入 Pod 后无需复制粘贴长篇日志，直接在对话里 `@maya-claude` 追问接口细节，Maya 机器上的真实 Claude Code 立即在共享看板里给出解答。
3. **偏爱纯键盘极速终端流（macOS / Linux / Windows WSL），希望用一个轻量 Go TUI 把本机所有编码 Agent 收拢管理并一眼看清谁在干活（`working`）、谁在等指令（`waiting`）** ➔ 选 **[`asheshgoplani/agent-deck`](https://github.com/asheshgoplani/agent-deck)（`★ 1,365`，`247 forks`，`MIT`）**。
   - **通俗原理**：基于 Go `1.26.11` 打造的零膨胀终端仪表盘，一条 `brew install` 命令装好，把 Claude Code、Codex、Gemini CLI、Antigravity CLI 与 OpenCode 统一纳管，状态指示灯一目了然。
4. **需要一个零 Node.js 运行时依赖、零遥测的原生 Go 单文件 Web 服务，把“Kanban 流水线门禁 + 代码编辑器 + 浏览器预览 + Git Diff 逐行审校”合二为一** ➔ 选 **[`kdlbs/kandev`](https://github.com/kdlbs/kandev)（`★ 1,238`，`209 forks`，`AGPL-3.0`）**。
   - **通俗原理**：终端 TUI 跑任务爽，但看几千行代码改动还是得靠图形界面。`Kandev` 把整个 Web 前端编译进一个原生 Go 二进制文件里（连 Node.js 和 Nginx 都不用装），提供带审批门禁（Review Gates）的看板流水线与 `agentctl` 环境助手，坚持“人类审校优先（Review-First）”。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源跨机加密指挥、多人联机 Pod、Go 终端甲板与单二进制审校四件套（Path C）vs 云厂商托管方案（GitHub Codespaces + Microsoft DevBox + GitHub PR，Path B）vs 商业远程开发网关 + 人工复制日志（Path A）怎么选？

- **四层开源跨机与多人智能体协同开发架构（Path C）**：
  1. **本机终端极速状态监控层 ➔ `asheshgoplani/agent-deck`**：在单台开发机终端内通过 Go TUI 实时监控多马具 `working / waiting / done` 状态。
  2. **跨机器端到端加密分屏指挥层 ➔ `autonomous-ai/openharness`**：将本地笔记本、内网工作站与远端 GPU 盒子的 Agent 会话通过 E2EE 通道汇聚至单一窗口，通过 `⇧⌘I` 集中响应阻塞提问。
  3. **团队多人多 Agent 共享协作舱层 ➔ `Team-Commonly/commonly`**：在团队内部启动 `Commonly Pod`，让前后端与测试工程师跨机器 `@mention` 彼此的实跑 Claude Code / Codex 会话共享上下文。
  4. **单二进制看板门禁与可视化 Diff 审校层 ➔ `kdlbs/kandev`**：通过零依赖 Go 单二进制提供带 Review Gates 的 Kanban 流水线、内嵌编辑器、浏览器预览与 Git Diff 终审台。
- **何时选云厂商托管方案（Path B）？**
  - 若企业研发全部运行在云端托管的 GitHub Codespaces 与 Microsoft DevBox 虚拟机上，不允许在员工本地或自建机房保留代码副本，首选 **Codespaces + DevBox**（40 人团队月均 TCO 约 `$2,400.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当团队拥有**多台本地工作站与自建 GPU 节点、需要多人直接 `@` 跨机复用同事 Agent 的排查上下文、且追求零遥测单二进制轻量部署**时，Path C 可将 40 人团队月度总成本从商业远程网关与人工搬运上下文（Path A）的 `$9,400.00/月` 降至 **`$290.00/月`**（净省 **`$9,110.00/月`**，降幅 **`96.91%`**）。

### Q2：如何将这四个项目嵌入企业跨地域研发团队的日常联调流水线？

1. **第一步：单兵本机与跨机底座装配（`agent-deck` + `openharness`）**：
   - 工程师在本地终端使用 `agent-deck` 管理日常 CLI 会话；若涉及跨笔记本与远端 GPU 训练/编译机协同，使用 `openharness` 建立端到端加密连接，通过 `⌘P` 与 `⇧⌘I` 统一调度。
2. **第二步：开启 `Team-Commonly/commonly` 组建特性攻坚共享 Pod**：
   - 针对跨前后端或支付/风控联调专题，团队在内部服务器启动 `commonly`（`http://localhost:3000`），成员各自挂载本地 `Claude Code` 或 `Codex`，在同一个 Pod 看板内直接 `@` 对方 Agent 核对接口契约与错误码。
3. **第三步：通过 `Kandev` 看板审批门禁完成代码审查与合入**：
   - 将并行任务纳入 `kdlbs/kandev` 单二进制服务中，每个阶段通过 Review Gate 强制人工在集成的编辑器、浏览器预览与 Git Diff 视图中审阅无误后方可合入主分支。

### Q3：企业生产落地这四个项目有哪些红线与避坑指南？

- **架构师避坑红线**：
  1. **注意 `openharness` 中语音转写与未指定 Agent 路由的非 E2EE 例外**：`autonomous-ai/openharness` 官方文档坦诚说明，虽然代码、密钥与键盘输入在本地端到端加密（中继不可读），但**语音输入（发往服务端由 Deepgram 转写）以及未指定目标 Agent 的自动路由请求（附带 Agent 名称与近期提示词）并不走端到端加密**；企业在处理高密级代码库时应关闭云端语音输入并明确指定目标 Agent（`⌘P`）。
  2. **`Commonly Pod` 跨成员 `@mention` 需限制只读/问答权限**：在 `Team-Commonly/commonly` 中，当同事 B `@mention` 同事 A 机器上的 Agent 时，应通过权限配置确保跨成员调用仅限于查询上下文与分析方案，避免外部成员直接触发同事本机的破坏性文件写入。
  3. **远程访问 `Kandev` 必须走私有 VPN 隧道**：`kdlbs/kandev` 原生无遥测且直接暴露完整代码编辑器与终端，移动端或外网远程访问时必须严格遵循官方指南走 Tailscale、Cloudflare Tunnel 或企业 WireGuard VPN，严禁裸奔暴露公网端口。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 8 (R1028) OpenHarness + Commonly + Agent-Deck + Kandev Architecture](../../../assets/github-ai-radar-2026-12-06-r8-r1028-openharness-commonly-agentdeck-kandev.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业跨机加密指挥台、多人共享 Pod、Go 终端甲板与单二进制看板审校选型"] --> B{"当前研发团队多机/多人 Agent 协同的核心瓶颈是什么？"}
    B -- "全员使用云端托管虚拟机，禁止本地存代码" --> C["选用云厂商托管方案<br/>(GitHub Codespaces + Microsoft DevBox)"]
    B -- "需要将笔记本与远端 GPU 主机免 SSH 拼在同一窗口，并按 ⇧⌘I 秒跳待确认 Agent" --> D["选用 autonomous-ai/openharness<br/>(MIT · ★1,572 · 跨机 E2EE 分屏指挥台 + 14+ 马具)"]
    B -- "队友之间无法共享各自 Agent 的排查上下文，需要多人联机共享 Pod" --> E["选用 Team-Commonly/commonly<br/>(Apache-2.0 · ★1,424 · 多人多 Agent 共享 Pod 互相 @mention)"]
    B -- "偏爱极速终端流，需在一个 Go TUI 内统管多款 CLI 并看清 working/waiting 状态" --> F["选用 asheshgoplani/agent-deck<br/>(MIT · ★1,365 · Go 1.26 终端会话管理器 + 实时状态灯)"]
    B -- "终端看 Diff 太累，需零 Node 依赖、零遥测的原生 Go 单二进制 Kanban 审校台" --> G["选用 kdlbs/kandev<br/>(AGPL-3.0 · ★1,238 · 单 Go 二进制内嵌 Web + Review Gates)"]
```

### 3.2 企业端到端跨机加密调度、多人共享 Pod 与单二进制审校参考架构图

```mermaid
flowchart LR
    subgraph LocalTUI["1. 单机与跨机加密终端层"]
        AD["asheshgoplani/agent-deck (MIT · ★1.3k)<br/>Go 1.26 TUI · working/waiting/done 实时状态灯"]
        OH["autonomous-ai/openharness (MIT · ★1.5k)<br/>跨机 E2EE 加密分屏 · ⌘P 检索 / ⇧⌘I 秒跳待输入"]
    end

    subgraph Pod["2. 团队多人多 Agent 联机协作舱层"]
        AD --> CM["Team-Commonly/commonly (Apache-2.0 · ★1.4k)<br/>Multiplayer Pod · 团队成员互相 @mention 实跑 Claude/Codex"]
        OH --> CM
    end

    subgraph Review["3. 单二进制零遥测看板与 Diff 审校层"]
        CM --> KD["kdlbs/kandev (AGPL-3.0 · ★1.2k)<br/>原生 Go 单二进制 (内嵌 Web) · Review Gates · 编辑器+预览+Git Diff"]
    end
```

### 3.3 跨机 `⇧⌘I` 响应、团队 Pod `@mention` 联调与 Kandev 门禁审校时序图

```mermaid
sequenceDiagram
    participant Maya as 工程师 Maya (笔记本 + GPU 机)
    participant Alex as 工程师 Alex (协作队友)
    participant Harness as autonomous-ai/openharness & agent-deck
    participant Pod as Team-Commonly/commonly (Shared Pod)
    participant Kandev as kdlbs/kandev (Review-First Kanban)

    Maya->>Harness: 1. 通过 OpenHarness E2EE 连接本地与 GPU 机，Agent-Deck 显示 waiting 状态
    Maya->>Harness: 2. 按 ⇧⌘I 秒级跳转至等待确认的 maya-claude 会话并完成授权
    Maya->>Pod: 3. 将 maya-claude 接入团队 Commonly 支付排障共享 Pod
    Alex->>Pod: 4. Alex 在同一看板直接 @maya-claude 询问 R17 退款错误码根因与接口契约
    Pod-->>Alex: 5. maya-claude 结合本机真实代码上下文在共享 Pod 内实时给出联调方案
    Alex->>Kandev: 6. 提交修复分支至 Kandev 看板，在单二进制内嵌 Web 中逐行审阅 Diff 与浏览器预览后放行
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `autonomous-ai/openharness` (`★ 1,572`) | `Team-Commonly/commonly` (`★ 1,424`) | `asheshgoplani/agent-deck` (`★ 1,365`) | `kdlbs/kandev` (`★ 1,238`) | 云厂商托管开发机（GitHub Codespaces + DevBox） | 商业远程网关 + 单机孤岛协作（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 跨多台机器端到端加密分屏智能体指挥中心 | 多人多智能体同屏 `@mention` 共享协作舱（Pod） | 纯 Go 终端多智能体会话管理与状态监控 TUI | 内嵌 Web 前端的零依赖 Go 单二进制 Kanban 审校环境 | 云端托管容器/虚拟机开发环境与网页端 PR | 商业远程桌面订阅 + 手工微信/Slack 复制粘贴 Agent 日志 |
| **核心量化亮点** | **14+ 马具并排；代码/按键本地 E2EE 加密；`⇧⌘I` 秒跳待输入** | **`Apache-2.0`；团队成员直接 `@mention` 队友本机真实 Agent** | **Go `1.26.11` 单一终端统管 5+ CLI，实时标示 `working/waiting/done`** | **单一原生 Go 二进制（免装 Node.js）、零遥测、内置 `agentctl`** | 云端环境标准化、企业级网络隔离 | 队友间 Agent 上下文完全割裂，多窗口漏看阻塞提示浪费时间 |
| **适用场景** | 同时操控笔记本、家里主机与远端 GPU 服务器的开发者 | 前后端/跨模块联调需要实时查询队友 Agent 上下文的敏捷小队 | 重度终端键盘流工程师在一台机器上并行管理多个编码 CLI | 追求零遥测、人工 Review-First 门禁与一体化 Diff/预览审校的团队 | 纯云端办公的大型软件外包与跨国团队 | 无协同工具的传统单兵开发 |
| **开源协议** | `MIT` | `Apache-2.0` | `MIT` | `AGPL-3.0`（内部自托管免费） | 商业云服务（按核时与存储计费） | 闭源商业 SaaS |
| **月度 TCO（40 人团队）** | **四件套合建仅 `$290.00/月`**（`$58.00` 内网中继/服务器 + `2.32h` 维护） | 同左（`localhost:3000` 自托管零席位费） | 同左（纯本地 Go 二进制零成本） | 同左（单二进制自包含服务极省资源） | **`$2,400.00/月`**（`$1,620.00` 云核时 + `7.8h` 运维） | **`$9,400.00/月`**（`$5,200.00` 商业订阅/云机 + `42.0h` 搬运上下文返工） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：`autonomous-ai/openharness`（`★ 1,572`、`157 forks`、`MIT`）、`Team-Commonly/commonly`（`★ 1,424`、`202 forks`、`Apache-2.0`）、`asheshgoplani/agent-deck`（`★ 1,365`、`247 forks`、`MIT`）与 `kdlbs/kandev`（`★ 1,238`、`209 forks`、`AGPL-3.0`）元数据与 README 架构特性均通过 GitHub REST API 实测核验；由于四者来自 GitHub Search API 生态池，其 `stars_today` 严格标注为 **`not_measured`**。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **40 人企业跨机与多人智能体协同研发团队**（全载工程时薪 `$100.00/h`）月度 TCO 由闭合方程计算并由 `tests/radar-integration.cjs` 自动核验：

| 方案路径 | 月度远程开发机与商业协作网关订阅费 | 月度跨队友复制粘贴日志、漏看阻塞提示与环境配置工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：商业云开发机订阅 + 单机孤岛手工复制 Agent 日志** | `$5,200.00` | `42.0h` | `$4,200.00` | **`$9,400.00`** | `$112,800.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管开发机 (`GitHub Codespaces + DevBox`)** | `$1,620.00` | `7.8h` | `$780.00` | **`$2,400.00`** | `$28,800.00` | `-$7,000.00/月` (`-74.47%`) |
| **Path C：开源四件套 (`openharness` + `commonly` + `agent-deck` + `kandev`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,110.00/月` (`-96.91%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【`OpenHarness` 端到端加密边界合规设置】** 在 `autonomous-ai/openharness` 中处理核心涉密代码库时，是否已禁用非 E2EE 的云端语音转写并要求下发任务时明确指定目标 Agent（确保 100% 流量走本地端到端加密）？
- [ ] **【`Commonly` 共享 Pod 跨成员调用权限隔离】** 在 `Team-Commonly/commonly` 中组建团队 Pod 时，是否确保队友通过 `@mention` 访问他人 Agent 时默认处于只读咨询模式，写文件或执行高危命令需本机主人确认？
- [ ] **【Windows 环境 WSL2 前置规范】** 在 Windows 工作站推广 `asheshgoplani/agent-deck` 时，是否已在团队手册中明确要求在 WSL2 内部运行安装脚本而非直接在 PowerShell 中裸跑？
- [ ] **【`Kandev` 零遥测单二进制 VPN 隧道加固】** 自托管运行 `kdlbs/kandev` 服务并开启移动端远程审校时，是否已强制绑定 Tailscale 或企业 WireGuard 隧道？
- [ ] **【Review-First 门禁验收】** 在 `kdlbs/kandev` 流水线中，是否将高风险模块设为必须通过人工在集成 Git Diff 与浏览器预览面板中点击 Approve 后方可创建合并提交？

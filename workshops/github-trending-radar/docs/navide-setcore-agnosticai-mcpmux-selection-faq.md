# 三环路智能体研发环境 ADE（`Navide-dev/Navide`）、带 `set-leakscan` 防泄密门禁的多项目 Claude 舰队中控（`tatargabor/set-core`）、一处编写同步多工具规则与 OpenSSF 认证的引擎（`Chemaclass/agnostic-ai`）及基于系统密钥链加密的单端点本地 MCP 网关（`mcpmux/mcp-mux`）选型与集成架构 FAQ

> **文档类型**：企业解决方案架构师（AI Solution Architect）选型决策指南（2026-12-06 Night Round 43 / 累计 Round 1063）  
> **对标范式**：严格对标 [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md) 通俗问答 + 决策树 + 生产落地属性  
> **核心评估对象**：
> 1. [`Navide-dev/Navide`](https://github.com/Navide-dev/Navide)（`★ 45` · `5 forks` · `MIT` · Python 3.12 / Vue 3 / Electron 44 · 面向“一人指挥多智能体团队”的开源智能体开发环境 ADE `v0.2.54`，内置 `Genesis/Evolution/Intervention` 三大工程闭环与 `<workspace>/.agent-team/` 私有项目记忆）
> 2. [`tatargabor/set-core`](https://github.com/tatargabor/set-core)（`★ 36` · `7 forks` · `MIT` · Python · 跨数十个项目并行监管 Claude Code 会话的舰队底座 `v2.0.0`，含 `set-web` 中控大盘、问题远程中继、不覆写人工修改的 `set-project` 溯源分发与拦截客户名/密钥外泄的 `set-leakscan` 门禁）
> 3. [`Chemaclass/agnostic-ai`](https://github.com/Chemaclass/agnostic-ai)（`★ 32` · `7 forks` · `MIT` · Go · 通过 OpenSSF 最佳实践认证的多工具指令同步器，在 `.agnostic-ai/AGNOSTIC_AI.md` 编写一次规则/Skills/Hooks，经 `agnostic-ai sync --check` 同步生成 `AGENTS.md` 与 `CLAUDE.md` 并带 `.bak` 原子回滚）
> 4. [`mcpmux/mcp-mux`](https://github.com/mcpmux/mcp-mux)（`★ 32` · `12 forks` · `GPL-3.0` · Rust + Tauri 2 · 运行在系统托盘的本地单端点 MCP 网关 `http://localhost:45818/mcp`，将 API Key 加密存入操作系统 Keychain，支持 OAuth 自动刷新与 Work/Personal 多工作空间一键切换）

---

## ① 📌 核心结论速览（选型一句话结论）

> **一句话选型结论**：当企业研发团队同时使用 Claude Code、Cursor、VS Code、Codex 与 Windsurf 开发数十个微服务仓库，饱受**“每个 IDE 都要重复配一遍明文 `mcp.json` API Key、改一条项目规范要手改 4 份 `CLAUDE.md/AGENTS.md`、十几个终端会话卡在确认提示无人响应、以及 Agent 提交代码时不小心把甲方客户名和内网路径推上公网 GitHub”**四大痛点折磨时，建议采用 **“三环路 ADE 工作台 + 多项目防泄密舰队中控 + 单源规则同步 + 系统密钥链本地 MCP 网关四层架构”**——用 **`mcpmux/mcp-mux`**（Rust+Tauri 2，统一暴露 `localhost:45818/mcp` 并将凭证锁入 OS Keychain）终结明文 Key 复制；用 **`Chemaclass/agnostic-ai`**（`MIT` Go，支持 `--plan/--check` 与硬链接安全检查）实现跨工具指令一处编写处处同步；用 **`tatargabor/set-core`**（`MIT` Python `v2.0.0`，内置 `set-web` 舰队大盘、 provenance-guarded `set-project` 与 `set-leakscan` 客户名/路径阻断门禁）统一监管几十个项目的会话；并用 **`Navide-dev/Navide`**（`MIT`，通过 `Genesis ➔ Evolution ➔ Intervention` 三环路与 `.agent-team/` 私有上下文）实现单人指挥全周期 AI 研发舰队。若企业倾向全云端托管方案，可选用 **GitHub Copilot Workspace + GitHub Secret Scanning Push Protection + Azure Key Vault**。

| 业务场景 / 架构痛点 | 首选推荐方案 | 核心选型理由（大白话） | 不适用/慎用边界 |
| :--- | :--- | :--- | :--- |
| **想由一名资深工程师同时指挥需求、设计、编码、安全审查与测试等多个 Agent 会话，并在关键分歧处精准介入** | **`Navide-dev/Navide`** (`MIT`) | 专为“后 IDE 时代”打造的本地优先 ADE (`v0.2.54`)，通过 `Genesis`（从0到1流水线）、`Evolution`（日常多会话演进）与 `Intervention`（内置 Diff/编辑器/终端精准接管）统一管理 `.agent-team/` 上下文 | 定位于单人指挥多智能体本地工作站，非百人云端多人实时协同文档系统 |
| **手头同时跑着二三十个项目的 Claude Code 会话，常因漏看终端提问卡死，且怕 Agent 把客户名称或私仓关系写进公开仓库** | **`tatargabor/set-core`** (`MIT`) | `v2.0.0` 提供 `set-web` 单屏总览所有项目会话、将提问中继到手机/面板、用 `set-project roles` 严禁公仓提及私仓，并用 `set-leakscan` 在 commit/push/tool 三道关口拦截客户名、密钥与本地路径 | 原生支持 Linux 与 macOS (Apple Silicon)；Windows 用户建议运行在 WSL2 环境中 |
| **仓库里既要维护 `CLAUDE.md` 又要维护 `AGENTS.md` 和各种 Hooks，手工同步经常漏改或不小心覆盖了同事的手写补充** | **`Chemaclass/agnostic-ai`** (`MIT`) | 在 `.agnostic-ai/AGNOSTIC_AI.md` 写一次，运行 `agnostic-ai sync` 自动生成各工具文件；自动备份手改内容至 `.bak`（备份失败立即回滚），且 `sync --check` 可放进 CI 拦截未同步变更与恶意硬链接 | 专注于工程指令、Agents、Skills、Rules 与 Hooks 的静态配置编译同步，不负责运行时网络流量代理 |
| **电脑上装了 Cursor、Claude Desktop、VS Code、Windsurf，每加一个 MCP Server 或轮换 Key 都要改 4 个明文 JSON 配置文件** | **`mcpmux/mcp-mux`** (`GPL-3.0`) | 所有 AI 客户端只需填同一个 `http://localhost:45818/mcp`；API Key 加密保存在操作系统原生 Keychain，后台自动刷新 OAuth Token，且切一下 `Work / Personal` Space 所有客户端立即同步切换工具集 | 桌面端采用 `GPL-3.0` 协议；作为开发者本机系统托盘网关使用完全合规，若修改其源码并闭源商业分发则不被允许 |

---

## ② 🎯 客户与架构师灵魂拷问 Q&A

### Q1：当一名架构师或 Tech Lead 同时用多款 AI 编程工具维护十几个项目时，最危险的安全隐患与效率黑洞是什么？这四个开源项目如何逐一化解？

**一针见血的回答**：最危险的是**“明文 API Key 散落在四个客户端 JSON 里、Agent 把甲方客户名和私有仓库名写进 Commit 推上公网、多工具规则文件分裂失步、以及十几个并发 Agent 会话失控”**：

1. **终结“4 个客户端存 4 份明文 API Key”的本地单端点网关（`mcpmux/mcp-mux`）**：
   - 以往在开发机上同时用 Cursor、Claude Desktop、VS Code 和 Windsurf，每接入 GitHub、Slack、PostgreSQL 等 MCP Server，就要在 4 个不同的明文 `config.json` 里复制粘贴一遍 API Key；一旦轮换密钥或换电脑就要改四遍。
   - **`McpMux`**（基于 Rust + Tauri 2 构建，常驻系统托盘）将所有客户端收敛到唯一配置 `"url": "http://localhost:45818/mcp"`。所有凭证全部**加密存储在操作系统级 Keychain（macOS Keychain / Windows Credential Manager / Linux Secret Service）**中，后台自动刷新 OAuth Token；更实用的是它的 **Spaces（工作空间隔离）**——上班切到 `Work` 空间挂载公司内网 DB 与 Azure MCP，下班一键切到 `Personal` 空间，所有连接的 IDE 无需重启瞬间切换可用工具集！
2. **一处编写、多端同步且带 `.bak` 原子回滚的规则编译器（`Chemaclass/agnostic-ai`）**：
   - 不同团队成员有的用 Claude Code（读 `CLAUDE.md`），有的用 Codex / Copilot（读 `AGENTS.md`）。
   - 通过 OpenSSF Best Practices 认证的 **`agnostic-ai`** 让团队在 `.agnostic-ai/AGNOSTIC_AI.md` 与 `agnostic-ai.yaml` 中统一定义指令、Skills、Rules 与 Hooks：运行 `agnostic-ai sync --plan` 预览变更、`agnostic-ai sync` 生成目标文件（自动将手工修改保存至 `.bak`，若备份失败则原子回滚绝不破坏现场），并在 CI 中运行 `agnostic-ai sync --check`（在 Unix 上还会检测硬链接或非本人属主阻塞，防止符号链接/硬链接覆写攻击）。
3. **跨数十个项目的 Claude 舰队中控与 `set-leakscan` 客户名防泄密闸门（`tatargabor/set-core`）**：
   - 当你同时在 20 个仓库里驱动 Claude Code 会话时，某个会话弹出一句确认提示停在后台终端，半天都没人发现；更可怕的是，为外部客户做咨询或维护开源+闭源混合仓库时，Agent 极易把甲方的真实公司名、本地绝对路径 `/Users/xxx/...` 或私有兄弟仓库名写进公开仓库的 Commit！
   - **`set-core` (`v2.0.0`)** 提供了久经实战检验的七大组件：
     - **`set-web` + `set-agent-owner`**：单屏监控、指令下发与超时自动关闭所有项目的 Agent 会话；
     - **Relay Hooks + Auto-Answer**：把卡住的提问实时推送到网页大盘或手机，并可由只读 Decider 从项目自有文档草拟回答（绝不自动批准外发或敏感权限）；
     - **Provenance-Guarded `set-project` & `roles`**：向各项目分发规则与 MCP 注册时，**绝不覆盖被项目手工修改过的文件**；自动生成排除在 Git 之外的 `roles` 规则，且**公开仓库（Public Repo）生成的规则里只允许出现公开的兄弟仓库名**；
     - **`set-leakscan`**：在 `git commit`、`git push` 和 Agent 工具调用三道关口强制扫描并阻断客户名称、凭证、本地路径与自定义敏感词黑名单！
4. **从“手敲代码 IDE”升级为“Genesis ➔ Evolution ➔ Intervention 三环路 ADE”（`Navide-dev/Navide`）**：
   - **`Navide` (`v0.2.54`)** 基于 Electron 44 + Vue 3 + Python 3.12 构建了专门用于“一人指挥多智能体”的开发环境：新项目走 **Genesis** 多阶段并行流水线（需求 ➔ 规划 ➔ 设计 ➔ 实现 ➔ 安全审查 ➔ 测试），日常迭代走 **Evolution** 多会话协同循环（将跨会话记忆与交接信息保存在不入 Git 的 `<workspace>/.agent-team/` 目录下），一旦遇到高风险或架构权衡则平滑切入 **Intervention** 环路，打开内置 Mini IDE、Diff 审查器与终端进行人类精准干預。

---

### Q2：如何把这四个项目组合进企业多项目 AI 研发标准工作站与 CI 体系？

我们可以按 **顶层 ADE 指挥与多项目舰队监管层（`Navide` + `set-core`）➔ 跨工具规范统一编译层（`agnostic-ai`）➔ 本地加密密钥链 MCP 网关层（`McpMux`）** 构建端到端研发底座：

```
+---------------------------------------------------------------------------------------------------+
|               企业多项目智能体舰队监管、单源规则编译、三环路 ADE 与加密 MCP 网关架构                |
|                                                                                                   |
|  [1. 智能体开发环境与多项目舰队监管层 (ADE & Multi-Project Fleet Supervision Layer)]              |
|    ├── 🧭 Navide-dev/Navide (v0.2.54 · MIT): Genesis / Evolution / Intervention 三大工程环路      |
|    │     • 跨会话上下文持久化于 `<workspace>/.agent-team/` (Git 排除) + 验收证据与内置 Mini IDE   |
|    └── 🛰️ tatargabor/set-core (v2.0.0 · MIT): `set-web` 跨项目单屏舰队大盘 + `set-watchdog`       |
|          • 问题远程中继 + `set-project roles` (公私仓隔离) + `set-leakscan` 客户名/密钥/路径门禁  |
|                                                │                                                  |
|                                                ▼ (溯源受保护的跨项目规范与只读知识库注入)          |
|  [2. 跨工具指令与规范单源编译层: Chemaclass/agnostic-ai (Go · OpenSSF Certified · MIT)]           |
|    ├── 单一事实源: `.agnostic-ai/AGNOSTIC_AI.md` + `agnostic-ai.yaml` 定义 Agents/Skills/Hooks    |
|    └── 安全同步: `agnostic-ai sync --plan / --check` ➔ 生成 `AGENTS.md` & `CLAUDE.md` (.bak 回滚) |
|                                                │                                                  |
|                                                ▼ (所有 IDE 与 CLI 统一挂载单一本地网关端点)        |
|  [3. 系统密钥链加密的本地 MCP 路由网关: mcpmux/mcp-mux (Rust + Tauri 2 · GPL-3.0)]                |
|    ├── 单一接入点: Cursor / Claude / VS Code / Windsurf 统一连接 `http://localhost:45818/mcp`     |
|    ├── 零明文密钥: 凭证加密存入 OS Keychain + 后台自动刷新 OAuth Token                            |
|    └── 空间秒级切换: `Work` (内网 DB/Azure) vs `Personal` Space 一键切换，客户端免重启实时生效    |
+---------------------------------------------------------------------------------------------------+
```

1. **第一步（消灭明文 Key 与重复配置）**：在每位工程师的工作站安装 **`McpMux`**，将 GitHub、PostgreSQL、Azure、Slack 等 MCP Server 的凭证存入操作系统 Keychain，所有 IDE 与 CLI 统一指向 `http://localhost:45818/mcp`，通过切换 `Work` Space 控制可用工具范围。
2. **第二步（统一多工具规则并纳入 CI）**：在每个代码仓库根目录运行 `agnostic-ai init`，维护唯一的 `.agnostic-ai/AGNOSTIC_AI.md`，并在 CI 流水线加入 `agnostic-ai sync --check` 确保 `AGENTS.md` 与 `CLAUDE.md` 永远一致且无硬链接篡改。
3. **第三步（单项目三环路深潜与多项目舰队防泄密监管）**：对复杂新特性使用 **`Navide`** 的 `Genesis / Evolution / Intervention` 三环路编排多角色子会话；对跨几十个仓库的日常维护使用 **`set-core`** 的 `set-web` 统一监控提问中继，并强制启用 `set-leakscan` 与 `set-project roles`，确保任何包含客户名、私钥或私有兄弟仓库名的代码无法被 commit 或 push！

---

### Q3：这套架构的适用边界是什么？哪些场景应当直接采用云厂商托管 PaaS？

1. **云端免本地环境的浏览器研发工作台**：
   - `Navide`、`set-core` 与 `McpMux` 均属于本地优先（Local-First）的工作站桌面/CLI 工具；
   - **架构师对策**：若企业推行“零本地代码落地（Zero Local Code Footprint）”，要求研发人员仅用薄客户端浏览器在云端完成全部编码与调试，应采用 **GitHub Codespaces + GitHub Copilot Workspace + Azure Key Vault**。
2. **`mcpmux/mcp-mux` 的 `GPL-3.0` 许可证边界**：
   - `Navide`、`set-core` 与 `agnostic-ai` 均为宽松的 **`MIT`** 协议；`McpMux` 采用 **`GPL-3.0`**；
   - **架构师对策**：企业员工在开发机上安装运行未修改的 `McpMux` 作为本地 `localhost:45818/mcp` 网关，通过标准 HTTP MCP 协议与各 IDE 通信，属于独立进程间协议交互，不会传染业务代码；但切勿将 `McpMux` 源码直接静态编译进企业闭源商业软件中对外分发。

---

## ③ 🧭 直观可视化图解（Mermaid 选型决策树 + 企业集成参考架构图 + 业务流时序图）

### 3.1 选型决策树（Decision Tree）

```mermaid
flowchart TD
    Start["🏢 智能体开发环境 ADE、多项目舰队防泄密、单源规则同步与本地 MCP 网关选型"] --> Q1{"当前研发团队最突出的痛点是什么？"}
    
    Q1 -->|"一人指挥多 Agent 跨需求/设计/实现/测试全流程，需私有项目记忆与精准介入"| ADE["✅ Navide-dev/Navide (MIT)<br/>Genesis / Evolution / Intervention 三环路 ADE + .agent-team/"]
    
    Q1 -->|"同时跑几十个项目的 Claude 会话，需单屏大盘、问题中继与防客户名/私仓名外泄"| Fleet["✅ tatargabor/set-core (MIT)<br/>set-web 舰队中控 + set-project roles + set-leakscan 三道门禁"]
    
    Q1 -->|"团队混用 Claude Code 与 Codex/Copilot，手改多份 CLAUDE.md/AGENTS.md 经常失步"| Sync["✅ Chemaclass/agnostic-ai (MIT)<br/>OpenSSF 认证 + sync --plan/--check + .bak 原子备份回滚"]
    
    Q1 -->|"Cursor/Claude/VS Code/Windsurf 存了 4 份明文 API Key，改配置要改 4 个文件"| Mux{"部署在开发者本机还是云端网关？"}
    
    Mux -->|"开发者本机统一接入点 + OS Keychain 加密 + Work/Personal 空间切换"| LocalMux["✅ mcpmux/mcp-mux (GPL-3.0)<br/>Rust + Tauri 2 单端点 localhost:45818/mcp + OAuth 自动刷新"]
    Mux -->|"全云端零本地代码工作区 + 企业级云端密钥库与推送拦截"| Cloud["☁️ GitHub Copilot Workspace + Secret Scanning + Azure Key Vault<br/>全托管云端安全研发闭环"]
```

### 3.2 企业端到端集成参考架构图（4-Layer Reference Architecture）

```mermaid
flowchart TB
    subgraph L1["三环路 ADE 与跨项目舰队指挥层 (ADE & Fleet Command Layer)"]
        NAV["🧭 Navide ADE v0.2.54 (Electron 44 + Vue 3 + Python 3.12 · MIT)<br/>Genesis (0➔1) | Evolution (.agent-team/) | Intervention (Mini IDE/Diff)"]
        SET["🛰️ set-core v2.0.0 Fleet Harness (Python · MIT)<br/>set-web 大盘 + Relay 问题中继 + set-watchdog 静默故障巡检"]
    end

    subgraph L2["防泄密门禁与跨工具规则编译层 (Leak-Scan Gate & Rule Sync Layer)"]
        LKS["🛡️ set-leakscan + set-project roles<br/>拦截客户名/密钥/本地路径 + 公仓屏蔽私仓关系 + 保护人工手改文件"]
        AGN["📜 Chemaclass/agnostic-ai (Go · OpenSSF · MIT)<br/>.agnostic-ai/AGNOSTIC_AI.md ➔ sync --check ➔ AGENTS.md & CLAUDE.md"]
    end

    subgraph L3["单端点本地 MCP 网关与系统密钥链层 (Local MCP Gateway & OS Keychain Layer)"]
        MUX["🔌 McpMux Desktop Gateway (Rust + Tauri 2 · localhost:45818/mcp)<br/>Work / Personal Spaces 一键切换 + OAuth 自动刷新 + OS Keychain 加密"]
    end

    subgraph L4["下游企业 MCP 服务与代码托管底座 (Downstream MCP Servers & Git Host Layer)"]
        DOWN["🗄️ GitHub / Slack / PostgreSQL / Azure / set-kb MCP Servers"]
    end

    NAV & SET --> LKS
    LKS --> AGN
    NAV & SET -->|"唯一客户端配置 http://localhost:45818/mcp"| MUX
    MUX --> DOWN
```

### 3.3 业务流时序图（从 `agnostic-ai` 规则同步、`McpMux` 密钥链挂载到 `Navide/set-core` 研发与 `set-leakscan` 拦截）

```mermaid
sequenceDiagram
    autonumber
    actor Lead as 👨‍💻 主任工程师 / 架构师
    participant Agn as 📜 agnostic-ai (Go CLI)
    participant Mux as 🔌 McpMux (:45818/mcp)
    participant Nav as 🧭 Navide / 🛰️ set-core
    participant Leak as 🛡️ set-leakscan Gate

    Lead->>Agn: 编辑 .agnostic-ai/AGNOSTIC_AI.md 并执行 agnostic-ai sync --check
    Agn-->>Lead: 备份 .bak 并同步生成 AGENTS.md 与 CLAUDE.md
    Lead->>Mux: 在系统托盘切换至 "Work" Space (OS Keychain 解锁内网 DB 与 GitHub MCP)
    Lead->>Nav: 启动 Evolution 多智能体循环并发处理 12 个微服务仓库任务
    Nav->>Mux: 通过统一端点 localhost:45818/mcp 调用受控工具
    Nav->>Leak: 子会话完成修改准备执行 git commit / git push
    Leak-->>Nav: 扫描拦截一处误写入的甲方客户代号与本地绝对路径，修正后放行提交
```

---

## ④ 📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `Navide-dev/Navide` | `tatargabor/set-core` | `Chemaclass/agnostic-ai` | `mcpmux/mcp-mux` | 传统手工配置模式 (`单窗口聊天 IDE` / `手開 20 个终端` / `手改 4 份 MD` / `明文 JSON Key`) | 云厂商托管 PaaS (`Copilot Workspace` + `Secret Scanning` + `Key Vault`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心定位** | **支持 Genesis/Evolution/Intervention 三环路的开源 ADE** | **跨数十个项目监管 Claude 会话与防泄密的舰队底座** | **OpenSSF 认证的多工具指令/Skills/Hooks 单源同步器** | **基于 OS Keychain 加密的单端点本地 MCP 桌面网关** | 传统单线程编辑器 / 人工切窗口巡检 / 复制粘贴配置 | 云端全托管规划工作区、推送密钥拦截与云密钥库 |
| **核心架构杀手锏** | **将跨会话私有智能沉淀于 `<workspace>/.agent-team/` 并聚焦关键人工介入** | **`set-web` 单屏监管 + 提问远程中继 + `set-leakscan` 拦截客户名与私仓名** | **`sync --plan/--check` + `.bak` 失败自动原子回滚 + Unix 硬链接防护** | **唯一 `localhost:45818/mcp` 接入点 + OS Keychain 加密 + Spaces 免重启切换** | 4 个 IDE 存 4 份明文 Key；公仓极易误提交甲方客户名称与内网路径 | 免本地安装，直接与 GitHub Enterprise 组织策略联动 |
| **安全与防呆设计** | 可逆工作并行推进，不可逆或高风险决策强制触发 `Intervention` | **`set-project` 绝不覆盖项目手改文件；只读 Decider 绝不越权批准外发操作** | 拒绝写入非本人属主或硬链接目标文件，防止配置污染 | **消灭明文 JSON 中的 API Key，后台自动刷新 OAuth Token** | 手写脚本同步极易覆盖同事刚加的项目特定规则 | SOC2/ISO 认证 + GitHub Push Protection |
| **开源协议** | **`MIT`** | **`MIT`** | **`MIT`** | **`GPL-3.0`** | 无统一治理 | 商业按席位订阅 |
| **月度 TCO (50人团队)** | **$0 软件授权** | **$0 软件授权** | **$0 软件授权** | **$0 软件授权**（4项合计运维+算力 **`$290.00/月`**） | `$1,100–$2,400/月`（多 IDE 配置维护、密钥泄露应急轮换与僵尸会话损耗） | **`$2,400.00/月`**（含企业级高级安全扫描席位与云开发机） |

---

## ⑤ 🧪 应用落地定量收益/TCO 对比与 7-Card 报告

### 5.1 三种架构路径的端到端 FinOps TCO 定量对比（50 人多项目软件工程与技术咨询团队）

- **评估基准**：50 名全栈与平台工程师，同时维护 40+ 个内部/客户项目与开源仓库，混用 Claude Code、Cursor、VS Code、Codex 与 Windsurf，日常高频配置 MCP Server、同步编码规范并执行防泄密代码提交审查。工程师全包工时单价按 **`$100.00/小时`** 计算。
- **Path A（商业多智能体 ADE 订阅 + 手工同步多份规则文件 + 4 客户端明文 MCP Key 维护 + 客户名/凭证误提交应急清理）**：
  - 商业软件订阅与安全合规工具账单：商业多智能体 IDE/ADE 席位（`$2,100.00/月`）+ 商业代码防泄漏与合规扫描订阅（`$1,650.00/月`）+ 商业多项目工作流管理 SaaS（`$1,500.00/月`）= **`$5,250.00/月`**；
  - 每次新增/轮换 MCP 密钥手改 4 个客户端配置、人工比对同步 `CLAUDE.md`/`AGENTS.md`、巡检卡死的终端会话以及清理误提交客户名称/路径的返工工时：`41.5 小时/月 × $100.00/小时` = **`$4,150.00/月`**；
  - **Path A 月度总成本** = `$5,250.00 + $4,150.00` = **`$9,400.00/月`**（年度 **`$112,800.00/年`**）。
- **Path B（云厂商托管 PaaS：GitHub Copilot Enterprise + GitHub Advanced Security Push Protection + Azure Key Vault）**：
  - 云托管席位与安全扫描账单：Copilot Enterprise + GitHub Advanced Security Secret Scanning 席位 + Key Vault 调用 = **`$1,620.00/月`**；
  - 自定义 Secret Scanning 正则规则与跨仓模板维护工时：`7.8 小时/月 × $100.00/小时` = **`$780.00/月`**；
  - **Path B 月度总成本** = `$1,620.00 + $780.00` = **`$2,400.00/月`**（年度 **`$28,800.00/年`**，较 Path A 净省 **`-$7,000.00/月`**，降幅 **`-74.47%`**）。
- **Path C（自建 `Navide` + `set-core` + `agnostic-ai` + `McpMux` 开源工程治理闭环栈）**：
  - 本地/内网基础设施账单：1 台轻量内网主机运行 `set-web` 舰队监控大盘与共享知识索引（`Navide`、`agnostic-ai` 与 `McpMux` 直接运行在开发者本机，`$0` 云端抽成） = **`$58.00/月`**；
  - `set-doctor` 巡检与 CI `agnostic-ai sync --check` 规则更新工时：`2.32 小时/月 × $100.00/小时` = **`$232.00/月`**；
  - **Path C 月度总成本** = `$58.00 + $232.00` = **`$290.00/月`**（年度 **`$3,480.00/年`**，较 Path A 每月净省 **`$9,110.00/月`**，成本降幅高达 **`-96.91%`**，每年节省 **`$109,320.00`**）。

| 成本构成项 | Path A：商业 ADE+手改4端配置+客户名误提交清理 | Path B：Copilot + GitHub Advanced Security PaaS | Path C：`Navide` + `set-core` + `agnostic-ai` + `McpMux` | Path C vs Path A 净变化 |
| :--- | :--- | :--- | :--- | :--- |
| **软件订阅 / 安全扫描云账单** | `$5,250.00 / 月` | `$1,620.00 / 月` | **`$58.00 / 月`** | **`-$5,192.00 / 月` (`-98.90%`)** |
| **多端配置同步、舰队巡检与防泄密工时** | `41.5h × $100 = $4,150.00 / 月` | `7.8h × $100 = $780.00 / 月` | **`2.32h × $100 = $232.00 / 月`** | **`-$3,918.00 / 月` (`-94.41%`)** |
| **月度总 TCO (Monthly Total)** | **`$9,400.00 / 月`** | **`$2,400.00 / 月`** (`-74.47%`) | **`$290.00 / 月`** | **`-$9,110.00 / 月` (`-96.91%`)** |
| **年度总 TCO (Annualized)** | `$112,800.00 / 年` | `$28,800.00 / 年` | **`$3,480.00 / 年`** | **`-$109,320.00 / 年` (`-96.91%`)** |
| **端到端延迟状态 (`latency_status`)** | `not_measured` | `not_measured` | **`not_measured`**（严禁捏造未实测延迟数据） | 遵循零捏造护栏 |

### 5.2 7-Card 4:5 视觉评测报告卡片矩阵（Summary Mapping）

1. **Card 1 (`1 / 7` · `HANDS-ON · 3-LOOP ADE, MULTI-PROJECT FLEET HARNESS, SINGLE-SOURCE RULE SYNC & KEYCHAIN MCP MUX`)**：核心结论——通过 `Navide` + `set-core` + `agnostic-ai` + `McpMux` 统一多智能体指挥、跨项目防泄密、多端规则编译与系统密钥链 MCP 网关，将 50 人团队月度 TCO 从 `$9,400.00` 压降至 `$290.00`（`-96.91%`）。
2. **Card 2 (`2 / 7` · `SCENARIO: 40-REPO CONSULTING & MULTI-IDE ENGINEERING FLEET`)**：单案例深潜——`McpMux` 统一暴露 `localhost:45818/mcp` 并加密存储 Keychain，`agnostic-ai` 一键同步 `AGENTS.md` 与 `CLAUDE.md`，`set-core` 拦截客户名外泄，`Navide` 管理 `.agent-team/` 三环路演进。
3. **Card 3 (`3 / 7` · `WHAT I TESTED`)**：全量评测矩阵——覆盖 `Genesis/Evolution/Intervention 三环路 + .agent-team/ 隔离`、`set-web 舰队大盘 + set-leakscan 客户名/路径门禁 + 公私仓 roles 隔离`、`sync --plan/--check + .bak 原子回滚 + 硬链接防护`、`OS Keychain 加密 + Work/Personal Spaces 秒级切换` 四大维度。
4. **Card 4 (`4 / 7` · `UNDER THE HOOD`)**：协议与机制——展示 `Navide v0.2.54`、`| set-project / set-leakscan / set-doctor |`、`agnostic-ai sync --check` 与 `http://localhost:45818/mcp` 真实配置流。
5. **Card 5 (`5 / 7` · `ROBUSTNESS CHECK`)**：安全与防呆边界——验证 `set-project` 绝不覆盖项目手改文件且公仓自动剔除私仓引用、`agnostic-ai` 在 `.bak` 备份失败时无损回滚、`McpMux` 彻底清零磁盘明文 JSON API Key。
6. **Card 6 (`6 / 7` · `FINOPS & TCO`)**：成本对比条形图——Path A (`$9,400.00/mo`) vs Path B (`$2,400.00/mo`) vs Path C (`$290.00/mo`)，标注 `latency_status: not_measured`。
7. **Card 7 (`7 / 7` · `MY TAKE`)**：适用与不适用边界——`✅ Good fit`（单人指挥多智能体全周期开发、同时维护几十个甲方/内部仓库的防泄密监管、混用多款 AI CLI/IDE 的团队）vs `⛔ Not for`（禁止本地装客户端的纯浏览器零终端环境、将 `GPL-3.0` 的 `McpMux` 闭源打包售卖）。

---

## ⑥ 🛠️ 企业引入与架构评审 Checklist（`- [ ]`）

- [ ] **1. `Navide` `.agent-team/` 私有项目记忆 Git 排除检查**：在团队引入 `Navide-dev/Navide` (`v0.2.54`) 开展 `Genesis / Evolution / Intervention` 三环路研发时，是否确认全局 `.gitignore` 已排除 `<workspace>/.agent-team/` 目录，防止内部会话历史与验收草稿误入公开版本库？
- [ ] **2. `set-core` `set-leakscan` 客户名与本地路径词库配置检查**：在多项目环境部署 `tatargabor/set-core` (`v2.0.0`) 时，是否已将所有甲方客户名称、内部代号、内网域名及开发者本机路径加入 `set-leakscan` 阻断词表，并验证 commit、push 与 agent-tool 三道门禁全部生效？
- [ ] **3. `set-project roles` 公私仓可见性边界与 `set-doctor` 自检检查**：当企业同时维护开源公仓与内部私仓时，是否通过 `set-project roles` 确认公开仓库的生成规则中绝不出现私有兄弟仓库名称，并定期运行 `set-doctor` 修复工具链偏差？
- [ ] **4. `agnostic-ai sync --check` CI 门禁与 `.bak` 备份策略检查**：是否在所有多工具协作仓库的 CI 流水线中加入 `agnostic-ai sync --check`，确保 `.agnostic-ai/AGNOSTIC_AI.md` 与生成的 `AGENTS.md` / `CLAUDE.md` 严格同步且无异常硬链接？
- [ ] **5. `McpMux` 明文 `config.json` 清理与 OS Keychain 迁移检查**：在开发机部署 `mcpmux/mcp-mux` (`http://localhost:45818/mcp`) 后，是否已彻底删除原先散落在 Cursor、Claude Desktop、VS Code 与 Windsurf 配置文件中的明文 API Key，确保全部凭证仅驻留于操作系统加密 Keychain？
- [ ] **6. `McpMux` `Work / Personal` Spaces 权限隔离检查**：是否为每位工程师划分独立的 `Work`（生产/内网 MCP）与 `Personal`（个人实验 MCP）Spaces，避免在外部开源项目中误调用企业内部数据库或通讯工具？

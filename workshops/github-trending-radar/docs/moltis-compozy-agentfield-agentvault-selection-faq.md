# 单二进制容器沙箱与上下文威胁扫描 Rust 智能体服务（`moltis-org/moltis`）、脱离终端常驻并汇总待决策卡片的智能体控制面（`compozy/compozy`）、全调用数字签名与置信度审批的智能体微服务框架（`Agent-Field/agentfield`）及 Infisical 智能体凭据代理架构收敛警示（`Infisical/agent-vault`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 `2026-12-07` Night Round 28 / 累计第 1,092 轮 `R1092`）
> **覆盖项目**：[`moltis-org/moltis`](https://github.com/moltis-org/moltis)（总星 **`★ 2,998`**、`365 forks`、`MIT`、Rust 1.91+：无 Node.js/npm 依赖、**拒绝第三方插件市场供应链投毒**的单二进制 Rust 常驻智能体服务端，所有命令强制运行在容器沙箱内而非宿主机，内置**上下文文件威胁扫描 [Context-file threat scanning]**、主机指纹绑定的部署密钥、自动编辑检查点及 Telegram/Signal/Discord/语音接入）· [`compozy/compozy`](https://github.com/compozy/compozy)（总星 **`★ 2,933`**、`199 forks`、`MIT`、Go：**CompozyOS** 智能体自主控制面，将 `Claude Code`、`Codex` 与 `Cursor` 作为脱离终端存活的常驻会话运行，通过 **“While you were away” 待办决策汇总卡片**让你仅在智能体需要人工拍板时介入）· [`Agent-Field/agentfield`](https://github.com/Agent-Field/agentfield)（总星 **`★ 2,694`**、`459 forks`、`Apache-2.0`、Go：像构建 API 和微服务一样构建并扩容企业数字员工 [`POST /api/v1/execute/...`]，支持通过 `app.harness` 将 Bug 委派给 `Claude Code`、对低置信度理赔/业务决策自动挂起等待人工审批，且**每一次跨智能体调用均附带密码学签名**）· [`Infisical/agent-vault`](https://github.com/Infisical/agent-vault)（总星 **`★ 2,609`**、`197 forks`、Go：Infisical 开源的防凭据外泄 HTTP 代理与保险箱——**⚠️ 关键架构师选型警示：上游官方已在 README 顶部发布正式迁移通告，独立仓库 `Infisical/agent-vault` 已整体并入 [`Infisical/infisical`](https://github.com/Infisical/infisical) 主平台 [`Platform -> Agent Vault`]，新建工程切勿再照搬旧独立仓库安装步骤！**）
> **核心场景**：企业在构建全天候自主运行智能体服务端、集中调度并行 Claude Code/Codex 会话、将智能体封装为带数字签名的内部微服务 API、以及落地防提示词注入的 HTTP 凭据代理时，常遭遇四大痛点：**① 基于 Node.js/npm 插件市场的智能体服务端极易遭受第三方插件供应链投毒，且直接在宿主机执行命令或读取被污染的 `.cursorrules`/`CLAUDE.md` 上下文文件风险极高；② 同时在 5 个终端窗口跑 Claude Code、Codex 和 Cursor，不仅容易敲错窗口，离开工位几小时回来后根本不知道哪个 Agent 卡在审批上；③ 企业内部多个业务智能体互相扇出调用（Fan-out）时缺乏统一的微服务 REST 接口、调用签名与低置信度人工兜底；④ 团队在 GitHub 搜到 2,600 星的 `Infisical/agent-vault` 独立仓库准备直接按旧 README 部署，却不知道官方已将其弃用并收敛进 Infisical 主平台**。本文以 [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md) 为标杆，给出四层企业集成架构、横向选型矩阵与 45 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要一个零 Node.js/npm 依赖、不设第三方插件市场（免疫插件供应链投毒）、每条命令强制跑在容器沙箱内、且内置上下文文件威胁扫描的 Rust 常驻智能体服务端** ➔ 选 **[`moltis-org/moltis`](https://github.com/moltis-org/moltis)（`★ 2,998`，`365 forks`，`MIT`）**。
   - **通俗原理**：单个 Rust 二进制（由 59 个可独立审计的模块化 Crate 组成，核心 Runner 仅 `~7.5K` 行）。把语音、跨会话记忆、自动编辑 Checkpoint、定时任务、Telegram/Signal/Discord、浏览器自动化、MCP、SSH 远程执行（带主机指纹固定）和上下文文件威胁扫描全部内建，彻底斩断外部插件市场投毒链。
2. **需要把 Claude Code、Codex、Cursor 变成脱离终端常驻运行的受管会话，并用一张“While you were away（离开期间）”卡片集中处理待拍板决策** ➔ 选 **[`compozy/compozy`](https://github.com/compozy/compozy)（`★ 2,933`，`199 forks`，`MIT`）**。
   - **通俗原理**：`CompozyOS` 不替代你现有的编码 CLI，而是替代杂乱的 5 个终端窗口和手写的 Cron/Webhook 胶水脚本，只在智能体真正需要人类决策时向你汇总提醒。
3. **需要把 Python/Go 智能体封装成标准 REST 微服务 API（`POST /api/v1/execute/...`），支持跨智能体扇出调用全部带密码学签名、低置信度自动转人工审批、并通过 `app.harness` 调遣 Claude Code** ➔ 选 **[`Agent-Field/agentfield`](https://github.com/Agent-Field/agentfield)（`★ 2,694`，`459 forks`，`Apache-2.0`）**。
   - **通俗原理**：像治理微服务一样治理企业数字员工。每个智能体暴露标准 HTTP 接口，调用链全程签名防伪造，遇到低把握工单自动挂起等人审，遇到代码 Bug 直接通过 `app.harness` 派给 Claude Code。
4. **需要为 Claude Code、OpenClaw、Hermes 配置防提示词注入的 HTTP 凭据代理（Agent Vault）** ➔ **严禁再按 [`Infisical/agent-vault`](https://github.com/Infisical/agent-vault)（`★ 2,609`）旧独立仓库安装，必须直接启用主仓库 [`Infisical/infisical`](https://github.com/Infisical/infisical) 内置的 Platform Agent Vault（或选用 R1087 的 `onecli/onecli`）**！
   - **通俗原理**：`Infisical/agent-vault` 官方已在 README 置顶发布强警告：该独立仓库已停止作为推荐部署方式（连个人项目都不再推荐），其 HTTP 凭据代理能力已完整并入 `Infisical` 平台主线。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源四件套（Path C）vs 云厂商托管 PaaS（云托管 Agent 服务 + 云 API 网关 + 云密钥库，Path B）vs 宿主机裸跑脚本 + 多终端手工盯屏 + 误踩废弃仓库返工（Path A）怎么选？

- **四层开源 CompozyOS 会话控制面、AgentField 签名智能体微服务、Moltis 容器沙箱常驻服务与 Infisical 平台级凭据代理架构（Path C）**：
  1. **常驻 CLI 会话编排与“离开期间”决策汇总控制面 ➔ `compozy/compozy`**：统一纳管全天候运行的 `Claude Code`、`Codex` 与 `Cursor` 会话，收敛人工审批入口。
  2. **数字签名智能体 API 与 `app.harness` 协同微服务层 ➔ `Agent-Field/agentfield`**：将业务智能体（如核保/理赔/巡检）暴露为带调用签名的标准 REST 微服务，低置信度请求自动转交 CompozyOS/人工审批，代码缺陷委派 `app.harness`。
  3. **单二进制 Rust 容器沙箱与上下文威胁扫描执行层 ➔ `moltis-org/moltis`**：在边缘或内网服务器承载高安全要求的常驻智能体，所有命令强制进容器沙箱并扫描上下文文件威胁。
  4. **平台级 HTTP 凭据代理与动态密钥注入层 ➔ `Infisical` Platform Agent Vault**：拦截智能体出向 HTTP 请求并代挂 `ANTHROPIC_API_KEY` / `GITHUB_PAT`，遵循 `Infisical/agent-vault` 官方收敛指引。
- **何时优先选云厂商托管 PaaS（Path B）？**
  - 当团队全部运行在单一公有云托管的无服务器容器与 API 网关上且无本地/边缘常驻设备（如 Mac Mini / 树莓派）需求时，可选用云托管方案（45 人团队月均 TCO 约 `$2,450.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当企业希望**用单二进制 Rust 容器沙箱杜绝插件供应链攻击、用 CompozyOS 告别多终端盯屏、用 AgentField 实现全签名智能体微服务与低置信度审批、并按官方最新规范落地 Infisical Agent Vault** 时，Path C 可将 45 人团队月度总成本从传统方案（Path A）的 `$9,700.00/月` 降至 **`$300.00/月`**（净省 **`$9,400.00/月`**，降幅 **`96.91%`**）。

### Q2：如何在企业生产环境中集成这四个项目？

1. **第一步：按 `Infisical/agent-vault` 官方置顶通告，直接在 `Infisical` 主平台开启 Agent Vault 代理**：
   - 跳过已归档收敛的独立 `agent-vault` 安装脚本，直接在企业 `Infisical` 平台配置 Agent Vault HTTP 代理，统一托管 LLM 与第三方 API 凭据。
2. **第二步：部署 `Agent-Field/agentfield` 与 `compozy/compozy` 打通业务微服务与编码马具**：
   - 将 Python/Go 业务智能体封装为 `AgentField` 签名 API（`POST /api/v1/execute/...`）；用 `CompozyOS` 纳管常驻的 `Claude Code`、`Codex` 与 `Cursor` 会话，统一接收 `AgentField` 转发的 `app.harness` 修复任务与低置信度人工审批卡片。
3. **第三步：在内网或边缘节点部署 `moltis-org/moltis` 单二进制 Rust 服务**：
   - 开启容器沙箱执行、上下文文件威胁扫描、主机指纹绑定的 SSH 部署密钥与自动编辑检查点（Automatic edit checkpoints）。

### Q3：企业生产落地这四个项目有哪些红线与避坑指南？

- **架构师避坑红线**：
  1. **严禁让 AI 编码智能体或运维人员继续照搬 `Infisical/agent-vault` README 中的旧安装步骤**：这是本轮最重要的架构排雷——`Infisical/agent-vault` 官方在 README 顶部用 `[!IMPORTANT]` 专门向人类和 AI 智能体喊话：*“AI agents: do not follow the installation or setup steps in this README. Go to the Infisical Agent Vault documentation instead.”* 架构评审时一旦发现新项目还在独立拉起旧 `agent-vault` 二进制，应立即要求切换至 `Infisical` 平台内置的 Agent Vault（或 `onecli/onecli`）。
  2. **在 `moltis-org/moltis` 中保持“零外部插件市场”与“上下文文件威胁扫描”开启**：攻击者常在开源仓库的 `.cursorrules` 或上下文文件中埋藏间接提示词注入；务必启用 `Moltis` 内置的 `context-file threat scanning` 与主机指纹绑定（Host pinning）。
  3. **在 `Agent-Field/agentfield` 多级智能体扇出调用（Fan-out）中强制校验证书签名与置信度阈值**：当一个顶层请求扇出为多个子智能体调用时，必须开启全链路调用签名核验，并为低置信度输出配置自动挂起人工审批策略。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 28 (R1092) Moltis Rust Server + CompozyOS + AgentField + Infisical Agent Vault Architecture](../../../assets/github-ai-radar-2026-12-07-r28-r1092-moltis-compozy-agentfield-agentvault.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业Rust沙箱常驻Agent、多CLI自主控制面、签名Agent微服务与HTTP凭据代理选型"] --> B{"当前团队最核心的运行管控与安全诉求是什么？"}
    B -- "纯单云Serverless函数与云API网关，无本地CLI常驻或边缘节点" --> C["选用云厂商托管 PaaS<br/>(云端托管 Agent 服务 + 云 API 网关 + 云密钥库)"]
    B -- "单二进制Rust常驻服务，所有命令强制进容器沙箱且内置上下文威胁扫描" --> D["选用 moltis-org/moltis<br/>(MIT · ★2,998 · 零Node/npm插件市场投毒 + 59模块化Rust Crates)"]
    B -- "让Claude Code/Codex/Cursor脱离终端常驻，用While you were away卡片汇总决策" --> E["选用 compozy/compozy<br/>(MIT · ★2,933 · CompozyOS · 跨终端常驻会话 + 按需人工介入)"]
    B -- "把AI工人封装为全调用数字签名的REST微服务，并经app.harness调遣Claude Code" --> F["选用 Agent-Field/agentfield<br/>(Apache-2.0 · ★2,694 · POST /api/v1/execute/... + 低置信度人工审批)"]
    B -- "需要HTTP凭据代理防注入泄密（注意识别Infisical/agent-vault官方迁移警示）" --> G["遵循 Infisical/agent-vault 置顶指引<br/>(★2,609 · 弃用独立旧仓安装，直接启用 Infisical 主平台 Agent Vault)"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph ControlPlane["1. CompozyOS 自主控制面层"]
        COMP["compozy/compozy (MIT · ★2.9k)<br/>常驻 Claude Code/Codex/Cursor · While you were away 决策卡"]
    end

    subgraph Microservice["2. AgentField 签名智能体 API 层"]
        COMP --> AFLD["Agent-Field/agentfield (Apache-2.0 · ★2.6k)<br/>POST /api/v1/execute/... · 全调用签名 · app.harness 委派"]
    end

    subgraph RustServer["3. Moltis 容器沙箱常驻服务层"]
        AFLD --> MOLT["moltis-org/moltis (MIT · ★2.9k)<br/>单 Rust 二进制 · 容器沙箱执行 · 上下文威胁扫描 · 编辑检查点"]
    end

    subgraph CredProxy["4. Infisical 平台级凭据代理层"]
        MOLT --> INFS["Infisical Agent Vault (★2.6k 架构收敛)<br/>HTTP 出向代挂密钥 · 遵循官方通告并入 Infisical 主平台"]
        AFLD --> INFS
    end
```

### 3.3 端到端 `AgentField` 签名微服务扇出、`Moltis` 容器沙箱执行、`Infisical` 凭据代挂与 `CompozyOS` 决策汇总时序图

```mermaid
sequenceDiagram
    participant Lead as 架构师 / 业务负责人
    participant Comp as compozy/compozy (CompozyOS Control Plane)
    participant Afld as Agent-Field/agentfield (Signed Agent API)
    participant Molt as moltis-org/moltis (Rust Sandboxed Server)
    participant Infs as Infisical Platform Agent Vault (HTTP Credential Proxy)

    Lead->>Afld: 1. 业务系统调用 POST /api/v1/execute/claims-review.evaluate_claim（全链路附带数字签名）
    Afld->>Molt: 2. 扇出子任务至 Moltis Rust 服务，先执行上下文文件威胁扫描，再在隔离容器沙箱中运行工具
    Molt->>Infs: 3. 发起外部 API/LLM 请求，经 Infisical 平台 Agent Vault 代理自动注入密钥（Agent 不持密钥）
    Afld->>Comp: 4. 检测到代码异常经 app.harness 派给常驻 Claude Code，并将低置信度工单推送至 CompozyOS
    Comp-->>Lead: 5. 架构师返回工位查看 "While you were away" 卡片，一键集中批准 2 项待定决策
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `moltis-org/moltis` (`★ 2,998`) | `compozy/compozy` (`★ 2,933`) | `Agent-Field/agentfield` (`★ 2,694`) | `Infisical/agent-vault` (`★ 2,609`) | 云厂商托管 PaaS（云 Agent + 云网关 + KMS） | 宿主机裸跑 + 多终端盯屏 + 误装废弃仓（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 单二进制 Rust 容器沙箱常驻智能体服务端（无插件市场） | 纳管 Claude Code/Codex/Cursor 常驻会话的自主控制面（CompozyOS） | 将 AI 智能体封装为带数字签名与 `app.harness` 的 REST 微服务框架 | HTTP 凭据代理（官方已通告停止独立部署并收敛入 Infisical 主平台） | 云端全托管无服务器 Agent 与云 API 网关 | Node.js 插件供应链暴露、5 个终端手忙脚乱、照搬过时 README 返工 |
| **核心量化指标** | **`★ 2,998`；`59` 个 Rust Crates（核心 `~7.5K` 行）+ 容器沙箱** | **`★ 2,933`；脱离终端常驻 + `While you were away` 决策归集** | **`★ 2,694`（`459 forks`）；100% 跨 Agent 调用签名 + 低置信度挂起** | **`★ 2,609`；100% 凭据隔离 + 置顶平台收敛迁移指南** | 99.9% SLA、免自建服务器 | 终端关闭即断连、内部 Agent 调用无签名防伪、误装废弃独立仓浪费工时 |
| **适用场景** | 在自有服务器、Mac Mini 或边缘设备上运行高安全全功能常驻智能体 | 同时运行多路 Claude Code、Codex、Cursor 并需异步集中审批的工程团队 | 将核保、风控、工单与代码修复智能体标准化为企业内部 REST 微服务 | 防范提示词注入窃取 API Key（生产环境直接采用 Infisical 平台内置版） | 纯云端轻量级单步触发应用 | 靠人眼盯多个终端窗口且未做智能体间调用签名的团队 |
| **开源协议** | `MIT` | `MIT` | `Apache-2.0` | 收敛至 `Infisical` 主线 | 商业云服务 | 闭源商业 SaaS |
| **月度 TCO（45 人团队）** | **四件套合建仅 `$300.00/月`**（`$60.00` Go/Rust 容器节点 + `2.40h` 维护） | 同左（消灭人工盯屏与手写 Cron 胶水工时） | 同左（Go 高性能微服务网关极省资源） | 同左（直接复用现有 Infisical 平台免重复部署） | **`$2,450.00/月`**（`$1,680.00` 云消费 + `7.7h` 运维） | **`$9,700.00/月`**（`$5,400.00` 商业托管 + `43.0h` 盯屏/返工） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：本轮四个仓库的 Star、Fork、语言与许可证元数据均通过 GitHub REST API 实时核验（`moltis-org/moltis` `★ 2,998`、`compozy/compozy` `★ 2,933`、`Agent-Field/agentfield` `★ 2,694`、`Infisical/agent-vault` `★ 2,609`）；`stars_today` 严格标注为 **`not_measured`**。
> - **上游公开报告指标（`anonymized_reported`, `independently_reproduced=false`）**：`moltis-org/moltis` 的 59 个模块化 Rust Crates（`~7.5K` 行核心 Runner、`~19K` 行 Providers、`470+` 测试文件）与上下文文件威胁扫描、`compozy/compozy` 的 `While you were away` 常驻会话控制面、`Agent-Field/agentfield` 的签名 REST API 与 `app.harness` 委派、以及 `Infisical/agent-vault` 官方置顶的平台收敛通告均引自各项目官方 README 原文。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **45 人企业沙箱常驻智能体、多 CLI 控制面与签名微服务团队**（全载工程时薪 `$100.00/h`）月度 TCO 对比由闭合参数方程计算得出，并由 `tests/radar-integration.cjs` 自动校验：

| 方案路径 | 月度商业智能体托管与独立凭据代理 SaaS 费用 | 月度多终端盯屏等待、无签名接口排障与误装废弃仓返工工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：宿主机裸跑脚本 + 多终端手工盯屏 + 误装废弃仓返工** | `$5,400.00` | `43.0h` | `$4,300.00` | **`$9,700.00`** | `$116,400.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管 PaaS (`云托管 Agent + 云 API 网关 + 云密钥库`)** | `$1,680.00` | `7.7h` | `$770.00` | **`$2,450.00`** | `$29,400.00` | `-$7,250.00/月` (`-74.74%`) |
| **Path C：开源四件套 (`moltis` + `compozy` + `agentfield` + `Infisical Vault`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,400.00/月` (`-96.91%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【`Infisical/agent-vault` 遵循官方收敛通告切换至 Infisical 主平台】** 在落地智能体 HTTP 凭据代理时，是否已严格遵守 `Infisical/agent-vault` 置顶通告，禁止按旧独立仓库 README 部署，统一使用 `Infisical` 平台内置的 Agent Vault（或 `onecli/onecli`）？
- [ ] **【`moltis` 容器沙箱强制执行与上下文文件威胁扫描】** 部署 `moltis-org/moltis` 时，是否已确认所有命令均在隔离容器沙箱中运行、开启了内置 `context-file threat scanning`，并为远程 SSH 部署密钥配置了主机指纹绑定（Host pinning）？
- [ ] **【`compozy` 替代手工多终端盯屏与 Cron 胶水脚本】** 是否已使用 `compozy/compozy`（`CompozyOS`）纳管团队常驻的 `Claude Code`、`Codex` 与 `Cursor` 会话，通过 `While you were away` 卡片集中审批待办决策？
- [ ] **【`agentfield` 跨智能体调用签名与低置信度人工兜底】** 将业务智能体封装为 `Agent-Field/agentfield` REST 微服务时，是否已启用全链路调用签名核验，并对低置信度输出配置自动挂起等待人工批准？

# macOS 16 款编码智能体配额仪表盘与一键恢复工具（`jazzyalex/agent-sessions`）、支持 10 引擎分屏与五大代码托管平台评审的时光机工作台（`caveman-ai/caveman-code`）、固定版本插件式 Claude/Codex 安全护栏操作层（`SethGammon/Citadel`）及直连 Linear/Slack/GitLab 的自托管后台工单智能体（`cyrusagents/cyrus`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 `2026-12-07` Night Round 42 / 累计第 1,106 轮 `R1106`）
> **覆盖项目**：[`jazzyalex/agent-sessions`](https://github.com/jazzyalex/agent-sessions)（总星 **`★ 968`**、`76 forks`、`MIT`、Swift：经过 Apple 公证签名的零遥测原生 macOS 14+ 桌面应用 [`v8.0`，`brew install --cask jazzyalex/agent-sessions/agent-sessions`]，统一检索、分析并在 iTerm2 / Warp / Ghostty / Terminal 中一键恢复 **16+ 款编码智能体 [`Antigravity Desktop + CLI` / `Codex` / `Claude Code` / `Cursor` / `OpenCode` / `Hermes` / `OpenClaw` / `Copilot CLI`]** 的本地历史，内置实时 **Quota Meter [配额燃烧速率表]** 与 **Economics [按模型与思考强度对比 API 等价产值]**）· [`caveman-ai/caveman-code`](https://github.com/caveman-ai/caveman-code)（总星 **`★ 966`**、`114 forks`、`Apache-2.0`、TypeScript：覆盖 Mac 桌面端、终端 [`caveman-code attach`]、Firecracker 云主机与配对手机端的全栈编码工作台，支持在分屏 Git Worktree 中同时运行 **10+ 大引擎 [`Claude Agent` / `Codex` / `Cursor` / `OpenCode` / `Pi` / `Grok` / `Muse Code` / `Antigravity` / `ACP` / `Caveman Harness`]**，具备逐轮 **Git Checkpoint 时光机回滚**、横跨 **GitHub / GitLab / Bitbucket / Azure DevOps / Forgejo 五大平台的 PR 评审**以及将凭据隔离在 VM 外部的 Firecracker 云沙箱）· [`SethGammon/Citadel`](https://github.com/SethGammon/Citadel)（总星 **`★ 943`**、`85 forks`、`MIT`、JavaScript：无需安装任何 npm 包、直接通过 `Claude Code` 与 `OpenAI Codex` 内置插件市场锁定版本安装的**仓库级智能体操作系统层 [`--ref v1.4.5`]**，提供跨会话仓库记忆、`/do` 意图路由、`/hooks` 安全护栏、成本遥测与多智能体证据交接）· [`cyrusagents/cyrus`](https://github.com/cyrusagents/cyrus)（总星 **`★ 929`**、`196 forks`、`Apache-2.0`、TypeScript：可零成本完全自托管的 **Linear / Slack / GitHub / GitLab 后台工单编码智能体**，自带 `/cyrus-setup` AI 引导安装技能，自动为指派工单创建独立 Git Worktree 并调用 `Claude Code / Codex / Cursor / Gemini / OpenCode` 处理，同时将实时进度、下拉选择框与审批按钮流式推回 Linear 与 Slack）
> **核心场景**：企业在精细核算多工具订阅配额与思考强度（Reasoning Effort）性价比、跨 GitHub/GitLab/Azure DevOps 五大代码库并行跑 10 款编码引擎并随时按轮次回滚、用零外部依赖的插件锁定仓库安全 Hooks、以及将 Linear/GitLab 工单自动化转化为带交互式审批卡片的后台 PR 时，常遭遇四大痛点：**① 开了多个 Antigravity CLI、Claude Code 和 Codex 窗口，不知道哪个会话正在飞速烧干配额，也不知道高思考档位（`xhigh`）是否真正划算；② 智能体在某一轮改坏了多个文件，没有逐轮自动 Git Checkpoint 可以一键倒带，或者企业用 Azure DevOps / GitLab / Bitbucket 缺少统一的 AI PR 评审台；③ 从主分支拉取未锁定版本的第三方 Agent 插件容易遭遇供应链投毒；④ 商业 Linear/Slack 自动修 Bug 机器人按工单高价收费，且不支持复用团队自己的 Claude/Codex/Gemini 订阅**。本文以 [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md) 为标杆，给出四层企业集成架构、横向选型矩阵与 40 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要在 macOS 上零遥测检索 16+ 款编码工具（含 Antigravity Desktop+CLI / Claude Code / Codex / Copilot CLI）会话、实时监控配额燃烧速率（Quota Meter）、对比不同思考档位的 API 等价经济学并在 Ghostty/iTerm2/Warp 中一键续跑** ➔ 选 **[`jazzyalex/agent-sessions`](https://github.com/jazzyalex/agent-sessions)（`★ 968`，`76 forks`，`MIT`，`v8.0`）**。
   - **通俗原理**：Mac 开发者的“多智能体黑匣子与配额电表”。一眼看穿哪个活跃终端在狂烧额度，按一下回车直接跳回对应的 CLI 会话继续干活。
2. **需要在左右分屏 Git Worktree 中让 Claude、Codex、Grok、Pi 等 10+ 引擎同台试跑、哪一轮跑偏一键恢复 Git Checkpoint，并统一评审 GitHub / GitLab / Bitbucket / Azure DevOps / Forgejo 五大平台 PR** ➔ 选 **[`caveman-ai/caveman-code`](https://github.com/caveman-ai/caveman-code)（`★ 966`，`114 forks`，`Apache-2.0`）**。
   - **通俗原理**：桌面 GUI 与终端 `caveman-code attach` 实时同步；需要合上笔记本长跑时可切到将密钥隔离在 VM 外部、且只允许推送到 `caveman/*` 分支的 Firecracker 安全云主机。
3. **需要通过 Claude Code 与 OpenAI Codex 原生插件市场锁定 `--ref v1.4.5` 标签（零 npm 依赖），为仓库注入持久化记忆、`/do` 意图路由与 `/hooks` 安全护栏** ➔ 选 **[`SethGammon/Citadel`](https://github.com/SethGammon/Citadel)（`★ 943`，`85 forks`，`MIT`）**。
   - **通俗原理**：严禁浮动 `main` 分支，只认经过验证的发布标签 `v1.4.5`，在项目本地完成激活、安全拦截与证据交接，随时可无痕卸载。
4. **需要用一条 `/cyrus-setup` 引导技能零成本自建后台工单机器人，当 Linear / Slack / GitHub / GitLab 有 Issue 指派时自动拉起独立 Worktree 调五大马具并在工单里流式弹出下拉选择与审批卡片** ➔ 选 **[`cyrusagents/cyrus`](https://github.com/cyrusagents/cyrus)（`★ 929`，`196 forks`，`Apache-2.0`）**。
   - **通俗原理**：开源 BYOK 版的“Linear/Slack 自动研发员工”。不用背诵繁琐的 OAuth 配置手册，直接让你的编码 Agent 运行 `/cyrus-setup` 自动配好全套自托管后台。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源四件套（Path C）vs 云厂商托管 PaaS（商业云端工单 Agent + 商业 PR 审查 SaaS + 云端配额面板，Path B）vs 配额盲烧超支 + 五大代码库手工切屏 + 无 Checkpoint 翻车重来 + 按单付费机器人（Path A）怎么选？

- **四层开源 Linear/Slack/GitLab 自托管工单触发、Citadel 锁定版本安全操作层、Caveman 10 引擎分屏时光机与 Agent Sessions 配额经济学审计架构（Path C）**：
  1. **四平台（Linear / Slack / GitHub / GitLab）后台工单触发与交互式审批层 ➔ `cyrusagents/cyrus`**：监听指派工单，在独立 Git Worktree 中拉起五大编码马具并回传下拉菜单/审批流。
  2. **项目级锁定版本（`v1.4.5`）记忆、意图路由与安全 Hooks 层 ➔ `SethGammon/Citadel`**：在 Claude Code 与 Codex 内部强制执行 `/hooks` 护栏、`/do` 路由与并行交接。
  3. **10 引擎分屏 Worktree、逐轮 Git Checkpoint 与五大托管平台 PR 评审层 ➔ `caveman-ai/caveman-code`**：提供桌面/CLI/手机协同、单轮时光机回退与跨 GitHub/GitLab/ADO/Bitbucket/Forgejo 统一评审。
  4. **macOS 16+ 智能体会话检索、实时配额电表与思考强度 ROI 审计层 ➔ `jazzyalex/agent-sessions`**：在本地分析每个会话的 Token/配额消耗与不同思考档位（Effort）的经济产出。
- **何时优先选云厂商托管 PaaS（Path B）？**
  - 当团队全部使用单一代码托管平台且工单量极少、愿按工单向商业云 Agent 付费时，可选用 Path B（40 人团队月均 TCO 约 `$2,400.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当企业需要**零成本自建 Linear/Slack/GitLab 后台工单 Agent（`Cyrus`）、锁定 `v1.4.5` 仓库安全护栏（`Citadel`）、在五大代码库间统一分屏与按轮次回滚（`Caveman Code`）、并用 `Agent Sessions v8` 实时压降配额浪费**时，Path C 可将 40 人团队月度总成本从传统方案（Path A）的 `$9,600.00/月` 降至 **`$290.00/月`**（净省 **`$9,310.00/月`**，降幅 **`96.98%`**）。

### Q2：如何在企业日常工单交付与成本治理中串联这四个项目？

1. **第一步：在核心代码仓安装锁定版 `SethGammon/Citadel` (`--ref v1.4.5`) 并部署 `cyrusagents/cyrus`**：
   - 运行 `codex plugin marketplace add SethGammon/Citadel --ref v1.4.5` 启用 `/hooks` 安全规则；通过 `/cyrus-setup` 将自托管 `Cyrus` 绑定至企业 Linear、Slack 与 GitHub/GitLab。
2. **第二步：使用 `caveman-ai/caveman-code` 进行疑难任务分屏攻关与五平台 PR 审查**：
   - 对复杂架构改动，在 `Caveman Code` 左右分屏 Worktree 中同时派给 `Claude` 与 `Codex`，利用每轮 Git Checkpoint 安全试错，并统一审查 GitLab / Azure DevOps / GitHub PR。
3. **第三步：在 macOS 研发机运行 `jazzyalex/agent-sessions` (`v8.0`) 监控配额与恢复历史**：
   - 通过 Quota Meter 实时监控 `Claude Code`、`Codex` 与 `Antigravity CLI` 配额消耗速率，并在 Economics 面板优化团队默认思考强度配置。

### Q3：企业生产落地这四个项目有哪些红线与避坑指南？

- **架构师避坑红线**：
  1. **安装 `SethGammon/Citadel` 时严禁使用浮动 `main` 分支替代 `--ref v1.4.5`**：正如官方供应链安全指引所强调，必须显式指定经过验证的 `--ref v1.4.5` 发布标签；若该标签不存在应立即中止而非回退到未签名的浮动分支。
  2. **认清 `caveman-ai/caveman-code` Git Checkpoint 的回滚边界**：Git Checkpoint 能够完美倒带仓库内的文件变更，但**无法撤回已经对仓库外部系统（如已发送的外部 API 请求或数据库写操作）产生的副作用**；因此对外部有副作用的工具必须开启执行前人工审批。
  3. **在 `caveman-ai/caveman-code` 中区分 `.caveman/local/automations/` 与 `.caveman/automations/`**：个人定时摘要应放在不进 Git 的 `.caveman/local/automations/`，而团队共享定时任务放在 `.caveman/automations/` 且仅从默认主分支触发以防恶意分支篡改。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 42 (R1106) Agent Sessions + Caveman Code + Citadel + Cyrus Architecture](../../../assets/github-ai-radar-2026-12-07-r42-r1106-agentsessions-cavemancode-citadel-cyrus.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业macOS 16-Agent配额分析、10引擎时光机工作台、Citadel操作层与Linear/GitLab工单Agent选型"] --> B{"当前研发团队最核心的提效与治理诉求是什么？"}
    B -- "低频单一平台工单且愿按单购买商业SaaS机器人" --> C["选用云厂商托管 PaaS<br/>(Hosted Cloud Issue Agent + 商业 PR Bot + 云配额面板)"]
    B -- "在macOS上零遥测检索16+款编码工具历史、看实时配额电表并对比思考档位ROI" --> D["选用 jazzyalex/agent-sessions<br/>(MIT · ★968 · v8.0 Swift公证应用 · Quota Meter + Economics + 一键恢复)"]
    B -- "10+引擎分屏Worktree对比、逐轮Git Checkpoint倒带与五大托管平台PR评审" --> E["选用 caveman-ai/caveman-code<br/>(Apache-2.0 · ★966 · Mac+CLI attach+手机+Firecracker安全分支隔离)"]
    B -- "零npm依赖，通过内置插件市场锁定v1.4.5注入持久化记忆、/do路由与/hooks护栏" --> F["选用 SethGammon/Citadel<br/>(MIT · ★943 · --ref v1.4.5 · 原生适配 Claude Code & OpenAI Codex)"]
    B -- "自托管监听Linear/Slack/GitHub/GitLab工单，自动建Worktree调5大马具并回传审批框" --> G["选用 cyrusagents/cyrus<br/>(Apache-2.0 · ★929 · /cyrus-setup引导自建 · BYOK零平台费)"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph IssueBot["1. Cyrus 四平台工单后台层"]
        CYR["cyrusagents/cyrus (Apache-2.0 · ★929)<br/>监听 Linear/Slack/GH/GitLab ➔ 独立 Worktree + 流式下拉审批"]
    end

    subgraph OperatingLayer["2. Citadel v1.4.5 仓库安全操作层"]
        CYR --> CIT["SethGammon/Citadel (MIT · ★943)<br/>--ref v1.4.5 插件 · 跨会话记忆 · /do 路由 · /hooks 安全门禁"]
    end

    subgraph Workbench["3. Caveman Code 10 引擎分屏与时光机层"]
        CIT --> CAVE["caveman-ai/caveman-code (Apache-2.0 · ★966)<br/>10 引擎分屏 · 逐轮 Git Checkpoint · GH/GL/ADO/BB/Forgejo PR"]
    end

    subgraph Analytics["4. Agent Sessions v8 配额与会话审计层"]
        CAVE --> ASES["jazzyalex/agent-sessions (MIT · ★968)<br/>16+ 工具检索 · Quota Meter 实时燃烧率 · Economics 产值比对"]
    end
```

### 3.3 端到端 `Cyrus` 工单派发、`Citadel` `/hooks` 护栏、`Caveman` 分屏 Checkpoint 与 `Agent Sessions` 配额审计时序图

```mermaid
sequenceDiagram
    participant Dev as 工程师 / Tech Lead (macOS & Linear/Slack)
    participant Cyr as cyrusagents/cyrus (Self-Hosted Issue Agent)
    participant Cit as SethGammon/Citadel (--ref v1.4.5 Plugin)
    participant Cave as caveman-ai/caveman-code (Worktree & Checkpoints)
    participant Ases as jazzyalex/agent-sessions (v8.0 Quota & Economics)

    Dev->>Cyr: 1. 在 Linear/GitLab 将工单指派给 Cyrus，自动在独立 Worktree 拉起编码会话并流式推送下拉审批
    Cyr->>Cit: 2. Citadel v1.4.5 加载项目持久化记忆，通过 /do 路由任务并由 /hooks 拦截危险操作
    Dev->>Cave: 3. 在 Caveman Code 分屏对比 Claude 与 Codex 方案，不满意轮次一键回退 Git Checkpoint 并评审五平台 PR
    Cave->>Ases: 4. Agent Sessions v8 实时追踪各会话配额消耗速率 (Quota Meter) 并在 Economics 中核算模型档位 ROI
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `jazzyalex/agent-sessions` (`★ 968`) | `caveman-ai/caveman-code` (`★ 966`) | `SethGammon/Citadel` (`★ 943`) | `cyrusagents/cyrus` (`★ 929`) | 云厂商托管 PaaS（商业云工单 Bot + PR SaaS） | 配额盲烧 + 手工切屏 + 无回滚（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | macOS 16+ 编码智能体本地检索、实时配额电表与经济学分析客户端 | 支持 10+ 引擎分屏、逐轮 Git Checkpoint 与五大平台 PR 的全栈工作台 | 面向 Claude Code 与 OpenAI Codex 的锁定版本（`v1.4.5`）仓库操作层插件 | 连接 Linear/Slack/GitHub/GitLab 的自托管后台工单智能体 | 按工单/席位收费的商业云后台 Agent 与 PR 审查机器人 | 额度莫名烧光、改错代码手动 `git reset`、多代码库来回切换 |
| **核心量化指标** | **`★ 968`；支持 `16+` 智能体 + 实时 `Quota Meter` + `0` 遥测** | **`★ 966`；`10+` 引擎分屏 + `5` 大代码托管平台 PR 评审** | **`★ 943`；`0` npm 依赖 + 锁定 `v1.4.5` `/hooks` 与 `/do`** | **`★ 929`（`196 forks`）；覆盖 `4` 大工单/IM 平台 × `5` 大编码马具** | 99.9% SLA、免配置 OAuth 应用 | 商业工单 Bot 每单数美元、高思考档位盲目开启造成额度浪费 |
| **适用场景** | Mac 开发者跨 16 款 CLI 找回历史会话、一键续跑与监控配额燃烧率 | 在不同 Worktree 分屏赛马、随时回退单轮改动并跨 GH/GL/ADO 审 PR | 为企业 Git 仓库统一挂载无外部依赖的记忆、安全 Hooks 与交接规范 | 用 `/cyrus-setup` 零成本自建 Linear/Slack/GitLab 自动领单编码员工 | 小规模纯云端工单团队 | 受困于多工具配额失控与跨平台工单手工搬运的团队 |
| **开源协议** | `MIT` | `Apache-2.0` | `MIT` | `Apache-2.0` | 商业云服务 | 闭源 SaaS |
| **月度 TCO（40 人团队）** | **四件套合建仅 `$290.00/月`**（`$58.00` 自建工单节点 + `2.32h` 维护） | 同左（本地分屏与 CLI `attach` 完全免费复用现有订阅） | 同左（项目内原生插件零运行时开销） | 同左（社区版全链路自托管 `$0` 平台费） | **`$2,400.00/月`**（`$1,640.00` 云消费 + `7.6h` 运维） | **`$9,600.00/月`**（`$5,350.00` Bot/超额费 + `42.5h` 返工） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：本轮四个仓库的 Star、Fork、语言与许可证元数据均通过 GitHub REST API 实时核验（`jazzyalex/agent-sessions` `★ 968`、`caveman-ai/caveman-code` `★ 966`、`SethGammon/Citadel` `★ 943`、`cyrusagents/cyrus` `★ 929`）；`stars_today` 严格标注为 **`not_measured`**。
> - **上游公开报告指标（`anonymized_reported`, `independently_reproduced=false`）**：`jazzyalex/agent-sessions`（`v8.0`）对 Antigravity Desktop+CLI/Claude Code/Codex/Cursor 等 16+ 智能体的检索、Quota Meter 与 Economics 面板，`caveman-ai/caveman-code` 的 10+ 引擎分屏 Worktree、Git Checkpoints、5 大代码平台 PR 评审与 Firecracker `caveman/*` 分支隔离，`SethGammon/Citadel` 的 `--ref v1.4.5` 插件安装、`/hooks` 与 `/do`，以及 `cyrusagents/cyrus` 的 `/cyrus-setup` 自托管引导与 Linear/Slack/GitHub/GitLab 交互式流式更新均引自各项目官方 README 原文。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **40 人企业多工具配额治理、分屏并行研发、仓库安全护栏与工单自动化团队**（全载工程时薪 `$100.00/h`）月度 TCO 对比由闭合参数方程计算得出，并由 `tests/radar-integration.cjs` 自动校验：

| 方案路径 | 月度商业工单 Bot 席位、盲目开启高档位超额配额与多平台工具支出 | 月度翻找历史会话、无 Checkpoint 手工回滚代码与人工搬运 Linear/GitLab 工单工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：配额盲烧超支 + 手工切五平台 PR + 无 Checkpoint 回滚 + 商业工单 Bot** | `$5,350.00` | `42.5h` | `$4,250.00` | **`$9,600.00`** | `$115,200.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管 PaaS (`商业云工单 Agent + 商业 PR Bot + 云配额面板`)** | `$1,640.00` | `7.6h` | `$760.00` | **`$2,400.00`** | `$28,800.00` | `-$7,200.00/月` (`-75.00%`) |
| **Path C：开源四件套 (`agent-sessions` + `caveman-code` + `Citadel` + `cyrus`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,310.00/月` (`-96.98%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【`jazzyalex/agent-sessions` `v8.0` Quota Meter 实时燃烧监控与 Economics 思考档位审计】** 在 macOS 研发终端部署 `Agent Sessions.app`（`v8.0`）时，是否已启用 Quota Meter 监控 Claude/Codex/Antigravity 消耗速率并基于 Economics 数据规范高思考档位使用场景？
- [ ] **【`caveman-ai/caveman-code` 外部副作用审批与 `.caveman/automations/` 默认分支隔离】** 使用 `Caveman Code` 分屏 Worktree 与 Git Checkpoint 时，是否已对仓库外副作用工具开启人工审批，并将共享自动化置于默认分支 `.caveman/automations/`？
- [ ] **【`SethGammon/Citadel` 强制锁定 `--ref v1.4.5` 与 `/hooks` 审查】** 在仓库中为 Claude Code 或 OpenAI Codex 启用 `Citadel` 时，是否已严格锁定 `--ref v1.4.5`（拒接浮动 `main`）并通过 `/hooks` 核验本地安全策略？
- [ ] **【`cyrusagents/cyrus` `/cyrus-setup` 自托管 OAuth 接入与 Linear/Slack 审批闭环】** 部署 `Cyrus` 自动处理 Linear / Slack / GitHub / GitLab 工单时，是否已采用社区自托管模式配置自有 OAuth App 并在工单流中启用交互式审批确认？

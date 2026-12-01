# Git 原生智能体项目管理与知识大脑（`sherwinvishesh/clara`）、Firecrawl 极简智能体协同工作台（`firecrawl/yoji`）、毫秒级技能与护栏类型检查器（`itsthecsguy/ratchet`）与 Cloudflare 自托管录屏转智能体上下文平台（`ankurmans/vertov-screen-recorder`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 2026-12-01 Night Round 1 / 累计第 945 轮）
> **覆盖项目**：[`sherwinvishesh/clara`](https://github.com/sherwinvishesh/clara)（`created: 2026-11-26`、`5d`、`★ 435`、`87 ★/d`、`144 forks`、`Apache-2.0`、TypeScript：专为与 AI 编码智能体协同的软件团队设计的 Git 原生项目管理与项目第二大脑（`clara-ipm`），将看板存储在仓库 `.clara/` 目录的 Markdown 与追加日志中，零服务器/零数据库/零遥测，提供 **102 项统一操作与 19 个智能体 MCP 工具**、支持 7 大编码智能体一键配置与 7 类主流看板导入，并自动维护写有 5 类工程笔记的项目关联 Wiki）· [`firecrawl/yoji`](https://github.com/firecrawl/yoji)（`created: 2026-11-27`、`4d`、`★ 351`、`88 ★/d`、`35 forks`、`Apache-2.0`、TypeScript：Firecrawl 官方开源的极简智能体桌面工作台，将键盘优先任务列表、Google 日历工作块规划、Slack/Asana 统一收件箱与 AI 智能体对话及人工审批卡片（HITL）整合进单一界面，数据完全托管在用户自有的 **Convex** 实例上）· [`itsthecsguy/ratchet`](https://github.com/itsthecsguy/ratchet)（`created: 2026-11-28`、`3d`、`★ 303`、`101 ★/d`、`15 forks`、`MIT`、Rust：单文件 `~5 MB` 离线 Rust 二进制技能类型检查与强约束执行器，将 `CLAUDE.md`、`AGENTS.md` 与 `SKILL.md` 中的自然语言规范编译为确定性规则，在 3.5 万文件大仓上 **`~36 ms` 完成静态类型与死路径检查（`ratchet lint`）**，并在 **9 大编码智能体生命周期钩子（`PreToolUse`）中以 `~1.8 ms` 零大模型调用拦截违规命令与敏感文件读写**）· [`ankurmans/vertov-screen-recorder`](https://github.com/ankurmans/vertov-screen-recorder)（`created: 2026-11-21`、`10d`、`★ 339`、`34 ★/d`、`4 forks`、`AGPL-3.0`、TypeScript：面向“先展示后行动（Show-First Work）”人机协同团队的开源 Loom 替代方案，一键自托管在企业自有 **Cloudflare 账号（Workers + D1 + R2 + Queues）** 上，支持划掉转写文字直接剪辑视频、框选批注、免登录外部客户录屏收集，并通过 API/MCP 将带时间戳的转写文本与画面直接喂给 AI 智能体）
> **核心场景**：当企业研发组织从“单兵试用 Coding Agent”迈向“40 人以上规模化人机协同交付”时，往往陷入四大工程泥潭：**① Jira/Asana 里的需求上下文与 Git 代码仓严重割裂，每次开新会话都要重复解释背景；② 架构师与开发者在 Slack、日历、工单系统与多个 Agent 审批弹窗之间高频切屏；③ 写在 `CLAUDE.md` / `AGENTS.md` 里的工程红线（如“严禁跑 `npm install` 污染锁文件、严禁读取 `.env`”）经常被大模型无视；④ 前端 UI 错位或交互 Bug 靠人工打字描述耗时费力（“翻译税”极高）**。本文拆解如何用这四个新晋高星项目搭建企业级 **“录屏取证 ➔ 统一收件箱调度 ➔ Git 原生工单与记忆 ➔ 1.8ms 强约束执行”** 闭环底座，并与商业 SaaS 及云厂商托管方案进行横向选型对比。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要让需求看板、历史会话记忆与代码住在同一个 Git 仓库里，让多个 Coding Agent 通过 MCP 自动领单、在独立 `git worktree` 中开发并自动沉淀项目 Wiki** ➔ 选 **[`sherwinvishesh/clara`](https://github.com/sherwinvishesh/clara)（`★ 435`，`87 ★/d`，`Apache-2.0`）**。
   - **通俗原理**：传统 Jira 只管催进度，Agent 每次结单后对话里的排障经验就彻底蒸发。`clara` 把整个看板放在仓库 `.clara/` 文件夹的 Markdown 里，提供 19 个 MCP 工具让 Agent 自动拉取就绪工单、创建独立分支工作树，并在交单时自动生成代码关联笔记（支持聊天总结、Sprint 规划、复盘、阶段拆解、每日站会 5 类自动笔记），下个 Agent 接手相关模块时直接带着历史上下文开干。
2. **需要将散落在 Slack、Asana、Google 日历里的待办事项与多个后台 AI 智能体的运行状态和审批请求收拢到一个自有数据的极简桌面指挥舱** ➔ 选 **[`firecrawl/yoji`](https://github.com/firecrawl/yoji)（`★ 351`，`88 ★/d`，`Apache-2.0`）**。
   - **通俗原理**：由明星爬虫项目 Firecrawl 团队打造。它把 Slack 提及/私信、Asana 任务评论和 AI Agent 的实时对话及审批请求（如请求批准发布版本）并排放在同一个收件箱里，按 `⌃Space` 即可全局自然语言速记任务并排入日历，所有底层数据保存在你自己的 Convex 实例中。
3. **需要把写在 `CLAUDE.md` / `AGENTS.md` / `SKILL.md` 里的“软口头叮嘱”变成 `~1.8 ms` 确定性拦截的硬门禁，彻底杜绝 Agent 误敲危险命令或写坏锁文件** ➔ 选 **[`itsthecsguy/ratchet`](https://github.com/itsthecsguy/ratchet)（`★ 303`，`101 ★/d`，`MIT`）**。
   - **通俗原理**：大模型经常在长会话后忘记 `CLAUDE.md` 里的规则。`ratchet` 是一个仅 `~5 MB` 的纯离线 Rust 工具：一方面用 `ratchet lint` 在 `~36 ms` 内扫描 3.5 万文件仓库，揪出技能文件里失效的文件路径、死 Glob（`W108`）或未绑定规则的空头叮嘱（`W102`）；另一方面挂载到 9 大智能体的 `PreToolUse` 钩子上，不调任何 LLM、在 `~1.8 ms` 内解析 Shell 语法树，直接拦下违规命令并把正确修复指令（`fix: pnpm test`）塞回给模型自愈。
4. **需要告别“写八百字小论文描述一个前端按钮点不动”的翻译税，在企业自有 Cloudflare 账号上零坐席费部署支持文字剪辑与 MCP 直连的异步录屏平台** ➔ 选 **[`ankurmans/vertov-screen-recorder`](https://github.com/ankurmans/vertov-screen-recorder)（`★ 339`，`34 ★/d`，`AGPL-3.0`）**。
   - **通俗原理**：针对“展示优先工作流（Show-First Work）”设计。用浏览器插件或网页录下问题，停录秒出分享链接；删掉右侧转写稿里的废话即可同步剪掉视频对应片段，还能通过 MCP 让编码智能体直接读取带时间戳的语音转写与画面标注，精准复现并修复问题。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源人机协同四件套 vs 商业 SaaS 组合（Jira + Linear + Loom Business + 商业 Agent 管理台）vs 云厂商托管 PaaS（Azure Boards + GitHub Projects + Copilot Coding Agent）怎么选？

- **四层开源人机协同交付架构（Path C）**：
  1. **视觉问题采集与零翻译税输入层 ➔ `ankurmans/vertov-screen-recorder`**：用自托管 Cloudflare（Workers/D1/R2）录屏与时间戳转写替代长篇文字报障，通过 API/MCP 直通智能体。
  2. **个人与团队智能体专注调度层 ➔ `firecrawl/yoji`**：在单一桌面端聚合 Slack/Asana 消息、日历专注时间块与多智能体人工审批（HITL）。
  3. **仓库内工单编排与项目第二大脑层 ➔ `sherwinvishesh/clara`**：用 `.clara/` Markdown 看板与 19 个 MCP 工具管理智能体领单、`git worktree` 隔离开发与 5 类自动工程笔记沉淀。
  4. **工具调用前确定性护栏强约束层 ➔ `itsthecsguy/ratchet`**：用 `~36 ms` 静态类型检查与 `~1.8 ms` `PreToolUse` 钩子确保所有智能体严格遵守仓库工程规范。
- **何时直接选云厂商托管方案？**
  - 若企业已深度标准化 **GitHub Enterprise + GitHub Issues/Projects + GitHub Copilot Coding Agent / Azure DevOps**，希望在云端完成跨部门大型项目群（Portfolio）治理、企业级 SAML/Entra ID 审计与云端沙箱自动提 PR，直接用 GitHub 原生托管能力最省心。
  - **何时引入本轮开源四件套（Path C）？** 当团队希望**彻底消除商业 Loom/Asana/Linear 按人头叠加的高昂订阅费**、需要将**项目上下文与历史会话决策 100% 作为 Markdown 随 Git 分支版本化流转**、且必须在本地与 CI 中对 **Claude Code / Cursor / Codex / OpenCode 等多家智能体施加毫秒级确定性命令与文件读写拦截**时，Path C 可节省 **96.74%** 的软件席位与人工上下文搬运成本。

### Q2：如何将这四个项目嵌入企业现有研发流水线？

1. **报障与需求录入阶段（`vertov-screen-recorder` ➔ `yoji` / `clara`）**：
   - 产品经理、QA 或外部客户通过 `vertov-screen-recorder`（免账号请求录屏链接）录制复现视频，Cloudflare Queues 自动生成带时间戳的转写文本与标注截图；在 `firecrawl/yoji` 收件箱中确认后，一键转化为 `sherwinvishesh/clara` 的 `.clara/` 工单。
2. **智能体领单与隔离实现阶段（`clara` + `ratchet`）**：
   - 编码智能体通过 `clara` 的 19 个 MCP 工具领取就绪工单，自动读取关联的“项目第二大脑”历史笔记并在独立 `git worktree` 中开始编码；每次智能体尝试执行 Shell 命令、读写文件或调用 MCP 工具前，`itsthecsguy/ratchet` 在 `~1.8 ms` 内执行确定性规则校验（拦截禁用包管理器、保护敏感配置、强制执行测试）。
3. **交单评审与知识回写阶段（`clara` ➔ `yoji`）**：
   - 智能体通过 `clara` 提交代码（禁止智能体自行将工单改为 Done 或篡改评审人），自动向 `.clara/` 第二大脑写入本次会话改动文件、验证结果与问答记录，并在工程师的 `firecrawl/yoji` 面板弹出审批卡片。

### Q3：企业落地这套架构有哪些合规与运维边界需要注意？

- **架构师避坑红线**：
  1. **许可证边界隔离（`AGPL-3.0` vs `Apache-2.0` / `MIT`）**：`clara`（`Apache-2.0`）、`yoji`（`Apache-2.0`）与 `ratchet`（`MIT`）均为宽松商业友好协议；而 `vertov-screen-recorder` 为 `AGPL-3.0`，企业应将其作为独立部署在自有 Cloudflare 账号下的内部研发辅助工具通过标准 HTTP API / MCP 调用，避免修改其源码并作为商业 SaaS 对外售卖。
  2. **规则演进采用四级灰度（`shadow` ➔ `warn` ➔ `ask` ➔ `enforce`）**：在存量大型仓库初次引入 `itsthecsguy/ratchet` 时，先用 `ratchet lint` 修复 `CLAUDE.md` / `SKILL.md` 中的失效路径（`W103`）与空头规则（`W102`），再将新规则设为 `shadow` 或 `ask` 观察一周，确认无误杀后切为 `enforce`（偶发特例用 `ratchet approve` 单次放行）。
  3. **录屏与收件箱敏感凭据脱敏**：在配置 `vertov-screen-recorder` 与 `yoji`（Convex 后端）时，务必使用企业私有 Cloudflare R2 存储桶与自有 Convex 实例，并在 `ratchet` 中配置 `when: read` 与 `pattern:` 规则防止智能体读取或外发本地密钥文件。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 1 (R945) clara + yoji + ratchet + vertov-screen-recorder Architecture](../../../assets/github-ai-radar-2026-12-01-r1-r945-clara-yoji-ratchet-vertov.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业人机协同项目管理、工作台、护栏执行与视觉上下文选型"] --> B{"当前团队规模化使用 Coding Agent 的最大痛点是什么？"}
    B -- "全员标准化 GitHub Enterprise + Azure DevOps，追求零运维云托管" --> C["选用云厂商托管 PaaS<br/>(GitHub Projects + Copilot Coding Agent + Azure Boards)"]
    B -- "工单与代码割裂、Agent 换会话就失忆、多 Agent 并发冲突" --> D["选用 sherwinvishesh/clara<br/>(Apache-2.0 · ★435 · .clara/ Git 看板 + 19 MCP + 第二大脑 Wiki)"]
    B -- "Slack/Asana/日历与多个 Agent 审批请求散落各处、频繁切屏" --> E["选用 firecrawl/yoji<br/>(Apache-2.0 · ★351 · 自有 Convex 后端极简智能体桌面工作台)"]
    B -- "CLAUDE.md / SKILL.md 软规范常被模型无视、缺乏毫秒级硬门禁" --> F["选用 itsthecsguy/ratchet<br/>(MIT · ★303 · ~36ms 技能类型检查 + ~1.8ms PreToolUse 拦截)"]
    B -- "靠打字描述 UI/交互 Bug 耗时费力、商业 Loom 按人头收费贵" --> G["选用 ankurmans/vertov-screen-recorder<br/>(AGPL-3.0 · ★339 · 自有 Cloudflare 录屏文字剪辑 + MCP 直连)"]
```

### 3.2 企业端到端人机协同软件交付参考架构图

```mermaid
flowchart LR
    subgraph Show_First["1. 视觉取证与零翻译税输入层"]
        REC["ankurmans/vertov-screen-recorder (AGPL-3.0)<br/>自有 Cloudflare Workers/D1/R2 · 划词剪视频 · 时间戳 MCP"]
    end

    subgraph Cockpit["2. 个人与团队智能体指挥舱层"]
        REC --> YOJI["firecrawl/yoji (Apache-2.0)<br/>自有 Convex 部署 · Slack/Asana 收件箱 + 日历 + Agent 审批"]
    end

    subgraph Repo_Board["3. Git 原生工单与第二大脑记忆层"]
        YOJI --> CLARA["sherwinvishesh/clara (Apache-2.0)<br/>.clara/ Markdown 看板 · 19 MCP 工具 · 独立 Worktree + 5 类自动笔记"]
    end

    subgraph Hard_Gate["4. 毫秒级确定性护栏执行层"]
        CLARA --> RATCHET["itsthecsguy/ratchet (MIT · ~5 MB Rust)<br/>~36ms Skill Lint + ~1.8ms PreToolUse 拦截 (9 大 Agent 马具)"]
    end
```

### 3.3 端到端录屏报障、Agent 领单开发与确定性护栏拦截时序图

```mermaid
sequenceDiagram
    participant User as 产品经理 / 架构师 (yoji + Vertov)
    participant Vertov as vertov-screen-recorder (Cloudflare MCP)
    participant Clara as sherwinvishesh/clara (.clara/ 19 MCP)
    participant Agent as Coding Agent (Claude Code / Cursor / Codex)
    participant Ratchet as itsthecsguy/ratchet (~1.8ms PreToolUse)

    User->>Vertov: 1. 录制 30 秒 UI 交互缺陷，划掉口误自动剪辑并生成分享链接
    User->>Clara: 2. 在 yoji 工作台中确认并创建关联录屏链接的 .clara/ Markdown 工单
    Agent->>Clara: 3. 通过 19 个 MCP 工具认领工单，拉取第二大脑关联笔记与独立 git worktree
    Agent->>Vertov: 4. 通过 MCP 读取带时间戳的录屏转写文本与红框标注上下文
    Agent->>Ratchet: 5. 尝试执行违规命令 Bash("npm install") 或读取受保护密钥
    Ratchet-->>Agent: 6. ~1.8ms 离线语法树拦截，返回 deny 与修复建议 "fix: pnpm install"
    Agent->>Clara: 7. 单测与 ratchet check 全部通过后交单，自动写入会话总结笔记并推送到 yoji 待人类审批
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `sherwinvishesh/clara` (`★ 435`) | `firecrawl/yoji` (`★ 351`) | `itsthecsguy/ratchet` (`★ 303`) | `ankurmans/vertov-screen-recorder` (`★ 339`) | 云厂商托管 PaaS（GitHub Projects + Copilot Coding Agent + Azure Boards） | 传统商业 SaaS 组合（Jira + Asana + Loom Business + 人工审查，Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | Git 原生 Markdown 看板 + 19 MCP + 项目第二大脑 Wiki | 基于自有 Convex 的任务/日历/收件箱/Agent 一体化桌面端 | `CLAUDE.md`/`SKILL.md` 毫秒级类型检查与 `PreToolUse` 强约束器 | 自有 Cloudflare 账号自托管的文字剪辑录屏与 Agent MCP 平台 | 云端托管研发项目管理与云沙箱编码 Agent | 按坐席计费的多套独立商业办公与录屏 SaaS |
| **差异化杀手锏** | **0 数据库/0 服务器，102 操作与 5 类自动笔记随 Git 版本化** | **将 Slack/Asana、日历排期与多 Agent 审批收拢至单一界面** | **`~36ms` 静态检查 3.5 万文件仓，`~1.8ms` 零 LLM 拦截违规工具调用** | **消除打字描述 UI 问题的翻译税，转写稿划词剪视频并直通 MCP** | 企业级权限合规开箱即用，与 GitHub PR 原生集成 | 生态成熟，但各系统间上下文割裂、按人头收费高昂 |
| **适用场景** | 多 Coding Agent 并行领单、跨会话项目记忆沉淀 | 架构师与开发者日常多线任务、外部通知与 Agent 协同 | 跨 9 大编码智能体统一强制执行仓库安全与工程红线 | 视觉/交互 Bug 报障、异步演示、免账号收集客户复现视频 | 深度绑定 GitHub Enterprise / Azure 的大型研发组织 | 传统纯人工敏捷开发团队 |
| **开源协议** | `Apache-2.0` | `Apache-2.0` | `MIT` | `AGPL-3.0`（内部自托管） | 商业云服务（按席位/算力计费） | 闭源商业 SaaS |
| **月度 TCO（40 人团队）** | **四件套合建仅 `$305.00/月`**（`$65.00` Convex/CF 资源 + `2.4h` 维护） | 同左（自有 Convex 实例零按席位抽成） | 同左（`~5 MB` 纯本地二进制零 Token 开销） | 同左（运行在自有 Cloudflare Workers/D1/R2） | 约 `$2,360.00/月`（企业席位 + 托管 Agent 运行时） | **`$9,350.00/月`**（`$4,950.00` SaaS 席位费 + `44.0h` 人工搬运与返工） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 报告

> **📊 数据来源与闭式核算声明（Provenance & Closed-Form Schema）**：
> - **provenance**: `synthetic`（基于 40 人企业 AI 产品与研发工程团队月度协同与交付工作负载模型：`independently_reproduced = false`；底层办公终端硬件采购基线 `base_hardware_capex = not_measured`；Track B 单日增量 `track_b_stars_today = not_measured`）。
> - **核算公式**：
>   - **Path A（采购商业项目与任务管理 SaaS + 商业 Loom 视频席位 + 商业 Agent 审计工具 + 工程师手工跨系统搬运工单上下文、打字复现视觉 Bug 与排查 Agent 违规改坏环境）**：月度商业 SaaS 订阅费 **`$4,950.00`** + 跨系统搬运上下文、撰写长篇 Bug 描述与修复违规指令人工 **`44.0h × $100.00/h = $4,400.00`** = **`$9,350.00/月`**。
>   - **Path C（自建 `sherwinvishesh/clara` + `firecrawl/yoji` + `itsthecsguy/ratchet` + `ankurmans/vertov-screen-recorder` 开源人机协同交付栈）**：自有 Convex 与 Cloudflare Workers/D1/R2 轻量云资源分摊 **`$65.00`** + 规则库与看板同步维护人工 **`2.4h × $100.00/h = $240.00`** = **`$305.00/月`**。
>   - **净节省（Net Savings vs Path A）**：**`-$9,045.00/月`**（成本降低 **`96.74%`**）。

| 评估方案 | 商业协同/录屏 SaaS 与云资源成本 | 上下文搬运、文字报障与违规返工人工（`$100/h`） | 月度总 TCO | 相对 Path A 净节省 | 核心架构交付收益 |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Path A：商业 Jira/Asana/Loom 按席位订阅 + 人工搬运上下文与口头约束** | `$4,950.00` | `44.0h` (`$4,400.00`) | **`$9,350.00`** | Baseline | 会话结束即失忆；`CLAUDE.md` 口头规则常被突破导致锁文件与环境污染 |
| **Path B：裸写 Markdown TODO + 手工传 MP4 录屏 + 脚本拼凑 Git Hooks** | `$1,280.00` | `18.5h` (`$1,850.00`) | **`$3,130.00`** | `-$6,220.00` (`-66.52%`) | 缺乏 MCP 自动领单与多智能体统一 `PreToolUse` 语法树级拦截 |
| **Path C：`clara` + `yoji` + `ratchet` + `vertov-screen-recorder` 闭环栈** | **`$65.00`** | **`2.4h` (`$240.00`)** | **`$305.00`** | **`-$9,045.00` (`-96.74%`)** | **19 工具 Git 看板与第二大脑 + 统一收件箱 + `1.8ms` 确定性护栏 + 录屏直通 MCP** |

- 🔗 **关联 7-Card 4:5 视觉评测报告**：[`workshops/github-trending-radar/cards.html`](../cards.html) · [`cards.en.html`](../cards.en.html)

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **存量工单一键迁入与 `.clara/` 分支保护**：使用 `sherwinvishesh/clara` 内置的 7 类导入器（Jira / Linear / GitHub Issues 等）将活跃迭代迁入仓库 `.clara/` 目录，并确认开启“禁止 Agent 自行将工单移至 Done 或修改 Reviewer”的人机审批硬约束。
- [ ] **自有 Convex 实例部署与临时密钥销毁**：为 `firecrawl/yoji` 配置企业自托管或专属 Convex 部署，初始化完成后立即在 Convex 控制台吊销一次性 Deploy Key，确保桌面端仅保留签名会话凭证。
- [ ] **`CLAUDE.md` / `SKILL.md` 静态体检与 `PreToolUse` 钩子挂载**：在 CI 中引入 `ratchet lint` 消除未绑定规则的空头约束（`W102`）与失效文件引用（`W103`），并通过 `ratchet setup` 将 `~1.8 ms` 确定性拦截挂载至团队使用的全部编码智能体。
- [ ] **私有 Cloudflare R2 存储桶与生命周期清理策略**：将 `ankurmans/vertov-screen-recorder` 部署在企业自有 Cloudflare 账号下，配置 R2 存储桶私有访问签名与 90 天自动归档策略，严禁包含客户 PII 的录屏链接公开索引。

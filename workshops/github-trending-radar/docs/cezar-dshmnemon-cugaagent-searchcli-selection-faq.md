# 复用 11 款 CLI 登录态并支持 ×2/×3 赛马比选的零数据库 ADE（`open-mercato/cezar`）、DeepSeek Harness 三层可视记忆与回测技能插件（`omdsh-dev/dsh-mnemon`）、IBM 联合打造的私有化策略受控企业马具（`cuga-project/cuga-agent`）及字节火山 AI 搜索/推荐调优 CLI（`volcengine/SearchCLI`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 `2026-12-07` Night Round 35 / 累计第 1,099 轮 `R1099`）
> **覆盖项目**：[`open-mercato/cezar`](https://github.com/open-mercato/cezar)（总星 **`★ 1,226`**、`213 forks`、`MIT`、TypeScript：无需额外 API Key、直接复用本机或 VPS 上 **11 款主流编码 CLI 登录态 [`claude` / `codex` / `copilot` / `cursor` / `agy` / `gemini` / `junie` / `kimi` / `omp` / `opencode` / `pi`]** 的零数据库 ADE 与编排驾驶舱，所有状态存为 `.ai/cezar/` 纯文本文件，支持单任务独立 Git Worktree、**同一任务 `×2` 或 `×3` 并行赛马比对 Diff**、子任务 Worktree 委托以及直连 GitHub Issues / Jira / Linear）· [`omdsh-dev/dsh-mnemon`](https://github.com/omdsh-dev/dsh-mnemon)（总星 **`★ 1,214`**、`90 forks`、`MIT`、TypeScript：面向 **DeepSeek Harness [DSH]** 的可组合三层视图记忆与自进化技能系统——将记忆拆分为常驻 `Runtime memory [USER.md / MEMORY.md]`、按需检索 `Project Documents` 与长期 `Memory Spaces [记忆空间]`，每轮回复下方直观展示本轮读写的记忆条、支持一键点击 🧠 图标去重提炼入库，并对自动改写的 `SKILL.md` 执行**历史回测 [Backtest，如得分从 `40` 跃升至 `93 (+53)`]** 后再采纳）· [`cuga-project/cuga-agent`](https://github.com/cuga-project/cuga-agent)（总星 **`★ 1,211`**、`222 forks`、`Apache-2.0`、Python `3.11.5–3.14`：由 **IBM SiL** 联合构建的企业级主权受控通用智能体马具 [Configurable Generalist Agent]，支持私有云/物理隔离 [Air-Gapped] K8s 部署、非法意图拦截、高危 OpenAPI/MCP 工具审批门禁、动态工具短名单 [Shortlisting]、工具调用预算上限与单次运行 Token 收据 [`uv run cuga start manager --crm`]）· [`volcengine/SearchCLI`](https://github.com/volcengine/SearchCLI)（总星 **`★ 1,201`**、`40 forks`、`Apache-2.0`、TypeScript：字节跳动火山引擎开源的 AI 搜索、推荐与对话式检索 CLI [`vs`] 及可安装的 **`Viking skills`**，提供 `vs dataset / app / data`、`vs search / recommend / chat run` 以及自动化检索策略调优 `vs search tune query-generate | plan | run | report`，内置 Dry-Run、确认门禁与写后读校验 [Read-after-Write Verification]）
> **核心场景**：企业在推进多编码 CLI 24/7 云端值守与赛马择优、解决 DeepSeek Harness 跨会话失忆与技能盲改退化、在金融/政企内网落地策略受控的 CRM/API 自动化、以及让智能体稳定调优企业级搜索与推荐系统时，常遭遇四大痛点：**① 团队买了 Claude/Copilot/Cursor/Kimi 订阅，却在自动化编排台里被迫重新充值按量 API Key，且缺少对关键 Issue 同时跑 2–3 个模型比选最优 Diff 的工作台；② 把所有历史全塞进单一向量库要么挤爆每轮上下文、要么漏掉核心偏好，且自动生成的 `SKILL.md` 缺乏回测（Backtest）验证就盲目覆盖线上技能；③ 政企/金融客户要求智能体离线主权部署、精细限制每次任务的工具调用预算并生成可审计收据；④ 业务搜索与推荐策略靠人工拍脑袋改参数，缺乏带写后读校验与 `query-generate -> plan -> run -> report` 的自动化调优 CLI**。本文以 [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md) 为标杆，给出四层企业集成架构、横向选型矩阵与 45 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要直接复用现有的 11 款编码 CLI 登录订阅（零额外 API Key），在本地或 VPS 上针对 GitHub/Jira/Linear 工单自动拉起独立 Git Worktree 甚至 `×2 / ×3` 赛马比选 Diff** ➔ 选 **[`open-mercato/cezar`](https://github.com/open-mercato/cezar)（`★ 1,226`，`213 forks`，`MIT`）**。
   - **通俗原理**：零数据库（状态全在 `.ai/cezar/` 纯文本文件）的多智能体驾驶舱。支持手机端随时查看、开启 Autonomous 免打扰跑通全流程，或让两个不同智能体在各自 Worktree 中对同一工单同台竞技。
2. **需要为 DeepSeek Harness（DSH）配备“常驻偏好 + 项目文档 + 长期记忆空间”三层透明记忆，并在采纳新 `SKILL.md` 前先做定量回测（Backtest）** ➔ 选 **[`omdsh-dev/dsh-mnemon`](https://github.com/omdsh-dev/dsh-mnemon)（`★ 1,214`，`90 forks`，`MIT`）**。
   - **通俗原理**：每条回复下方直接列出本轮读写的文档与记忆（点一下即可打开编辑），遇到重要结论点一下 🧠 自动去重归档；改写技能时先跑回测对比（如 `Current 40 -> Draft 93 [+53]`），确认分数提升再上线。
3. **需要在私有云或离线隔离（Air-Gapped）环境中运行带意图拦截、工具级审批、工具短名单裁剪与单次运行账单收据的企业通用智能体（CRM/ERP/Web）** ➔ 选 **[`cuga-project/cuga-agent`](https://github.com/cuga-project/cuga-agent)（`★ 1,211`，`222 forks`，`Apache-2.0`，IBM SiL 出品）**。
   - **通俗原理**：专为受监管企业打造的主权智能体马具（CUGA）。可预加载模型权重离线部署，通过 `/manage` 控制台精细配置哪些 OpenAPI/MCP 工具必须人工审批、单任务最多调几次工具。
4. **需要通过带 Dry-Run、确认门禁与写后读校验的 CLI 及 `Viking skills`，让智能体自动化管理与调优生产级搜索、推荐与对话检索服务** ➔ 选 **[`volcengine/SearchCLI`](https://github.com/volcengine/SearchCLI)（`★ 1,201`，`40 forks`，`Apache-2.0`）**。
   - **通俗原理**：字节火山引擎开源的搜索与推荐工程 CLI（`vs`）。一条命令执行 `vs search tune query-generate | plan | run | report`，把“造查询集 ➔ 跑检索评测 ➔ 查 Bad Case ➔ 调优策略”变成可审计的闭环。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源四件套（Path C）vs 云厂商托管 PaaS（云端编码舰队 + 托管企业自动化 + 云搜索控制台，Path B）vs 11 款工具重复买 API Key + 无回测盲改技能 + 人工肉眼调优搜索 Bad Case（Path A）怎么选？

- **四层开源 11-CLI 零数据库 ADE 驾驶舱、DSH 三层透明记忆与技能回测、IBM CUGA 主权策略控制与火山 SearchCLI 自动调优架构（Path C）**：
  1. **多项目工单联动与 11-CLI Worktree 赛马编排层 ➔ `open-mercato/cezar`**：连接 Jira/Linear/GitHub Issues，复用现有 CLI 订阅在独立 Worktree 中并行或 `×2 / ×3` 赛马执行任务。
  2. **DSH 三层可组合记忆与技能回测进化层 ➔ `omdsh-dev/dsh-mnemon`**：通过 `Runtime memory + Project Documents + Memory Spaces` 提供精准上下文，并对沉淀的 `SKILL.md` 执行回测验证。
  3. **主权私有化与策略受控业务执行层 ➔ `cuga-project/cuga-agent`**：在私有 K8s 中通过意图阻断、工具短名单与预算上限安全驱动企业 CRM/OpenAPI/MCP。
  4. **生产级搜索/推荐/对话检索自动调优层 ➔ `volcengine/SearchCLI`**：通过 `vs` CLI 与 `Viking skills` 执行带写后读校验的数据接入与检索质量闭环调优。
- **何时优先选云厂商托管 PaaS（Path B）？**
  - 当企业完全采用单一公有云托管工作流与云搜索图形界面、无离线主权部署或本地 CLI 订阅复用需求时，可选用云托管方案（45 人团队月均 TCO 约 `$2,450.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当企业希望**零额外 API Key 复用 11 款编码 CLI、让 DSH 拥有可审计三层记忆与回测技能、用 IBM CUGA 在私有环境严格管控工具权限与预算、并用火山 SearchCLI 自动化调优业务搜索与推荐**时，Path C 可将 45 人团队月度总成本从传统方案（Path A）的 `$9,700.00/月` 降至 **`$300.00/月`**（净省 **`$9,400.00/月`**，降幅 **`96.91%`**）。

### Q2：如何在企业研发与业务智能体平台中集成这四个项目？

1. **第一步：部署 `open-mercato/cezar` 统一接管 Jira/Linear/GitHub 研发队列**：
   - 在团队开发服启动 `Cezar`，接入 `claude`、`codex`、`copilot`、`kimi`、`opencode` 等既有登录态；针对核心工单开启 `×2` 赛马模式并在手机端比对 Diff。
2. **第二步：在 DeepSeek Harness 中启用 `omdsh-dev/dsh-mnemon` 插件**：
   - 开启默认 `Layered strategy`（常驻 `USER.md`/`MEMORY.md` + 按需检索项目文档与记忆空间），并在 Skills 页面对候选技能改进草案运行 Backtest。
3. **第三步：通过 `cuga-project/cuga-agent` 与 `volcengine/SearchCLI` 闭环业务操作与检索调优**：
   - 用 `uv run cuga start manager --crm` 启动带策略护栏的企业业务智能体，并挂载 `SearchCLI` 的 `Viking skills` 执行 `vs search tune` 持续优化商品/知识检索与推荐召回率。

### Q3：企业生产落地这四个项目有哪些红线与避坑指南？

- **架构师避坑红线**：
  1. **在 `open-mercato/cezar` 中升级 GitHub 评论拉取逻辑以适配列表接口瘦身**：正如官方兼容性公告所提示，GitHub 列表行在下一小版本起可能省略完整 `body`，消费端务必从 `/api/v1/github/comments/:kind/:number`（`detail.body`）按需拉取全文，且坚持“任何 PR 不得未经人工点击自动合并”。
  2. **在 `omdsh-dev/dsh-mnemon` 中严禁跳过 Backtest 直接全量替换生产 `SKILL.md`**：自动从对话中提炼的技能草案必须通过历史样本回测对比（确认新得分显著高于基线）后方可采纳，并保留一键回滚旧版本能力。
  3. **在 `cuga-project/cuga-agent` 与 `volcengine/SearchCLI` 中强制开启写操作确认门禁（Confirmation Gates）与单次运行工具调用预算**：对 CRM 写入、搜索索引变更等有状态操作必须启用 `SearchCLI` 的 Dry-Run / Read-after-Write 校验与 `CUGA` 的工具级审批策略。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 35 (R1099) Cezar + dsh-mnemon + CUGA Agent + Volcengine SearchCLI Architecture](../../../assets/github-ai-radar-2026-12-07-r35-r1099-cezar-dshmnemon-cugaagent-searchcli.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业11-CLI零数据库ADE、DSH三层记忆与技能回测、IBM主权受控马具与火山搜索CLI选型"] --> B{"当前研发或业务智能体的核心痛点是什么？"}
    B -- "纯公有云图形化配置与单一厂商托管API，无私有化或CLI订阅复用需求" --> C["选用云厂商托管 PaaS<br/>(云端编码舰队 + 托管企业自动化 + 云搜索控制台)"]
    B -- "零API Key复用11款CLI登录态，在Git Worktree中×2/×3赛马并直连Jira/Linear" --> D["选用 open-mercato/cezar<br/>(MIT · ★1,226 · .ai/cezar/纯文件零DB · 手机响应式 + 子任务委托)"]
    B -- "为DeepSeek Harness配备三层可视记忆、一键🧠归档与SKILL.md历史回测" --> E["选用 omdsh-dev/dsh-mnemon<br/>(MIT · ★1,214 · Runtime/Docs/Memory Spaces + Backtest)"]
    B -- "在私有云/离线环境运行带意图阻断、工具短名单与预算收据的IBM企业马具" --> F["选用 cuga-project/cuga-agent<br/>(Apache-2.0 · ★1,211 · IBM SiL · OpenAPI/MCP 策略审批与离线预载)"]
    B -- "用CLI与Viking skills自动化接入数据并闭环调优搜索、推荐与对话检索" --> G["选用 volcengine/SearchCLI<br/>(Apache-2.0 · ★1,201 · vs search tune · Dry-Run + 写后读校验)"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph ADE["1. Cezar 11-CLI 赛马编排层"]
        CEZ["open-mercato/cezar (MIT · ★1.2k)<br/>复用 11 款 CLI 登录态 · ×2/×3 Worktree 赛马 · Jira/Linear"]
    end

    subgraph Memory["2. dsh-mnemon 三层记忆与技能回测层"]
        CEZ --> MNEM["omdsh-dev/dsh-mnemon (MIT · ★1.2k)<br/>Runtime + Docs + 记忆空间 · 🧠 一键提炼 · SKILL.md 回测"]
    end

    subgraph Sovereign["3. IBM CUGA 主权策略执行层"]
        MNEM --> CUGA["cuga-project/cuga-agent (Apache-2.0 · ★1.2k)<br/>意图拦截 · 工具短名单与审批门禁 · Token 账单收据"]
    end

    subgraph SearchTune["4. 火山 SearchCLI 检索与调优层"]
        CUGA --> SCLI["volcengine/SearchCLI (Apache-2.0 · ★1.2k)<br/>vs dataset/app/search/recommend · vs search tune 闭环"]
    end
```

### 3.3 端到端工单赛马、DSH 记忆与技能回测、CUGA 策略执行与 `SearchCLI` 检索调优时序图

```mermaid
sequenceDiagram
    participant Arch as 架构师/研发负责人
    participant Cez as open-mercato/cezar (11-CLI Worktree ADE)
    participant Mnem as omdsh-dev/dsh-mnemon (3-Tier Memory & Skill Backtest)
    participant Cuga as cuga-project/cuga-agent (IBM SiL Policy Harness)
    participant Vs as volcengine/SearchCLI (AI Search & Viking Skills)

    Arch->>Cez: 1. 从 Jira/GitHub Issue 触发 ×2 并行任务，分配给各自 Git Worktree 中的编码 CLI
    Cez->>Mnem: 2. 加载三层记忆 (USER.md + 项目文档 + 记忆空间)，对话结束后回测新 SKILL.md (40 -> 93)
    Mnem->>Cuga: 3. 通过 CUGA 策略门禁 (工具短名单 + 调用预算 + 审批) 执行企业 CRM 与 API 变更
    Cuga->>Vs: 4. 调用 SearchCLI (vs search tune query-generate -> plan -> run -> report) 验证并调优检索质量
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `open-mercato/cezar` (`★ 1,226`) | `omdsh-dev/dsh-mnemon` (`★ 1,214`) | `cuga-project/cuga-agent` (`★ 1,211`) | `volcengine/SearchCLI` (`★ 1,201`) | 云厂商托管 PaaS（云编码台 + 云搜索控制台） | 重复买 Key + 盲改技能 + 手工调搜索（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 复用 11 款编码 CLI 登录态的零数据库 `.ai/cezar/` 并行 ADE | DeepSeek Harness 专属三层透明记忆与 `SKILL.md` 回测进化插件 | IBM SiL 打造的私有化/离线策略受控通用企业智能体马具 | 火山引擎 AI 搜索、推荐与对话检索 CLI（`vs`）及 `Viking skills` | 商业云端托管 Agent 与搜索后台 | 订阅之外重复付 API 账单、全量塞记忆爆上下文、人工盲调搜索参数 |
| **核心量化指标** | **`★ 1,226`；支持 `11` 款 CLI + `×2/×3` 赛马 + `0` 数据库** | **`★ 1,214`；`3` 层记忆 + `8+1` 存储后端 + 技能分数回测** | **`★ 1,211`；支持 Python `3.11.5–3.14` + 离线 K8s + 单次运行收据** | **`★ 1,201`；`4` 步自动调优流水线 + Dry-Run / 写后读核验** | 99.9% SLA、免本地额外部署 | API 费用翻倍、未回测技能上线引发回归、搜索 Bad Case 定位耗时数天 |
| **适用场景** | 本地或自有 VPS 24/7 并行跑多工单、手机端随时审阅与 Diff 比选 | 需要清晰掌控每轮读写了哪些记忆并稳健迭代 DSH 技能的团队 | 金融/政企/大型企业在私有云或离线环境自动化操作 CRM、API 与文档 | 将商品/内容搜索、个性化推荐与对话检索标准化接入智能体工作流 | 纯公有云轻度集成场景 | 缺乏订阅复用、记忆分层与检索自动化调优工具的传统团队 |
| **开源协议** | `MIT` | `MIT` | `Apache-2.0` | `Apache-2.0` | 商业云服务 | 闭源 SaaS + 手工脚本 |
| **月度 TCO（45 人团队）** | **四件套合建仅 `$300.00/月`**（`$60.00` 自建节点 + `2.40h` 维护） | 同左（默认 Mnemon Native 本地零成本存储） | 同左（工具短名单与预算上限大幅压降无效推理开销） | 同左（开源 CLI 与 `Viking skills` 免除定制胶水维护） | **`$2,450.00/月`**（`$1,680.00` 云消费 + `7.7h` 运维） | **`$9,700.00/月`**（`$5,450.00` 重复 Key/SaaS + `42.5h` 返工） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：本轮四个仓库的 Star、Fork、语言与许可证元数据均通过 GitHub REST API 实时核验（`open-mercato/cezar` `★ 1,226`、`omdsh-dev/dsh-mnemon` `★ 1,214`、`cuga-project/cuga-agent` `★ 1,211`、`volcengine/SearchCLI` `★ 1,201`）；`stars_today` 严格标注为 **`not_measured`**。
> - **上游公开报告指标（`anonymized_reported`, `independently_reproduced=false`）**：`open-mercato/cezar` 复用 11 款 CLI 登录态、`.ai/cezar/` 零数据库存储与 `×2/×3` Diff 比选，`omdsh-dev/dsh-mnemon` 的三层记忆（Runtime / Project Docs / Memory Spaces）、8+1 存储后端与技能回测示例（`Current 40 -> Draft 93 [+53]`），`cuga-project/cuga-agent`（IBM SiL）的离线预载、意图阻断、工具短名单与每轮收据，以及 `volcengine/SearchCLI` 的 `vs` 命令集与 `Viking skills` 均引自各项目官方 README 原文。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **45 人企业多 CLI 编排、DSH 记忆工程、受控业务自动化与智能检索调优团队**（全载工程时薪 `$100.00/h`）月度 TCO 对比由闭合参数方程计算得出，并由 `tests/radar-integration.cjs` 自动校验：

| 方案路径 | 月度重复采购 API Key、商业记忆云与搜索调优 SaaS 费用 | 月度手工建 Worktree、排查盲改技能回归与人工调优搜索 Bad Case 工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：11 款工具重复买 Key + 盲改技能 + 手工调搜索 Bad Case** | `$5,450.00` | `42.5h` | `$4,250.00` | **`$9,700.00`** | `$116,400.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管 PaaS (`云编码舰队 + 托管企业自动化 + 云搜索台`)** | `$1,680.00` | `7.7h` | `$770.00` | **`$2,450.00`** | `$29,400.00` | `-$7,250.00/月` (`-74.74%`) |
| **Path C：开源四件套 (`cezar` + `dsh-mnemon` + `cuga-agent` + `SearchCLI`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,400.00/月` (`-96.91%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【`open-mercato/cezar` 11-CLI 登录态复用与核心工单 `×2/×3` Worktree 赛马】** 在部署 `Cezar` 连接 GitHub Issues / Jira / Linear 时，是否已直接复用团队既有 CLI 订阅并为核心变更开启多 Worktree 赛马比选（且保持人工最终合并门禁）？
- [ ] **【`omdsh-dev/dsh-mnemon` 三层记忆分层策略与 `SKILL.md` 强制回测】** 在 DeepSeek Harness 中使用 `dsh-mnemon` 时，是否已启用 `Layered strategy` 按需检索长文档/记忆空间，并强制所有自动改写的 `SKILL.md` 通过 Backtest 后再上线？
- [ ] **【`cuga-project/cuga-agent` 工具级审批门禁、动态短名单与调用预算上限】** 在私有云或离线 K8s 部署 IBM `CUGA` 时，是否已通过 `/manage` 为写操作 OpenAPI/MCP 工具配置审批门禁与单次运行工具调用预算（Tool-Call Budget）？
- [ ] **【`volcengine/SearchCLI` Dry-Run 写后读校验与 `vs search tune` 闭环】** 智能体通过 `SearchCLI`（`vs`）与 `Viking skills` 操作企业搜索/推荐应用时，是否已启用确认门禁、写后读校验以及 `query-generate -> plan -> run -> report` 自动调优流水线？

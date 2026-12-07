# 18 智能体确定性工程配置器（`Gentleman-Programming/gentle-ai`）、内嵌 SearXNG 生成式 UI 搜索引擎（`miurla/morphic`）、YAML 持久化多马具编排组（`mvschwarz/openrig`）及 Vercel 断点续扫代码库漏洞审计马具（`vercel-labs/deepsec`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 `2026-12-07` Night Round 10 / 累计第 1,074 轮 `R1074`）
> **覆盖项目**：[`Gentleman-Programming/gentle-ai`](https://github.com/Gentleman-Programming/gentle-ai)（总星 **`★ 9,820`**、`918 forks`、`MIT`、Go：专为开发者已安装的 **18 款 AI 编码智能体** [`Claude Code`, `Cursor`, `OpenCode`, `Codex`, `Pi` 等] 打造的单二进制 Go 确定性工程环境配置器，一键为智能体注入项目记忆、标准开发工作流与提交级可验证证据链）· [`miurla/morphic`](https://github.com/miurla/morphic)（总星 **`★ 9,401`**、`2,384 forks`、`Apache-2.0`、TypeScript：内置 **Generative UI** 的开源 AI 搜索与问答引擎，将流式 JSON 规范实时渲染为带信源署名的图片、网格与结构化卡片，提供 Quick 与 Adaptive 双检索模式，且 `docker compose up -d` 开箱内嵌 **SearXNG + PostgreSQL + Redis** [无需购买付费搜索 API Key 即可运行]，并支持 Tavily/Brave/Exa 与 Better Auth / Supabase Auth）· [`mvschwarz/openrig`](https://github.com/mvschwarz/openrig)（总星 **`★ 9,052`**、`793 forks`、`Apache-2.0`、TypeScript：“**马具包装模型，而 Rig 包装你的所有马具**” [`@openrig/cli` `v0.7.30`]，用一份 YAML 定义由 Claude Code、Codex 与 Oh My Pi `OMP` 组成的持久化智能体战队，在 `tmux` 之上提供拓扑图 + 席位状态表 [`Seats`] TUI，让 Lead Agent 跨团队协调专家并保持稳定上下文地址）· [`vercel-labs/deepsec`](https://github.com/vercel-labs/deepsec)（总星 **`★ 8,692`**、`532 forks`、`Apache-2.0`、TypeScript：Vercel Labs 开源的自托管代码库深度安全漏洞扫描马具 `npx deepsec init`，将状态保存在 `.deepsec/` 目录中支持**随时中断无损续扫**、硬性预算/时长熔断 [`--max-cost-usd 100 --max-duration 2h`]、以及 **`scan` [免费快速模式匹配] ➔ `process` [高思考等级 AI 审计] ➔ `revalidate` [二次验真砍除误报] ➔ `export` [导出修复 Prompt]** 四阶流水线与 CI 增量门禁 `process --diff`）
> **核心场景**：企业在规模化管理多编码智能体团队、构建内网免订阅费 AI 搜索门户以及对大型存量代码库执行深度安全审计时，常面临四大痛点：**① 团队内部 18 种编码工具各自为战，缺乏统一的记忆规范与提交证据要求；② 采购商业 AI 搜索与商业搜索 API 按查询量计费高昂；③ 多个终端里的 Claude Code 与 Codex 会话像一盘散沙，缺乏基于 YAML 定义的固定岗位（Seat）与 Lead 协调机制；④ 传统静态 SAST 扫不出复杂业务逻辑漏洞，而直接用高推理等级大模型全量扫大型仓库动辄花费数千至上万美元，一旦网络中断或预算失控就血本无归**。本文以 [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md) 为标杆，给出四层企业集成架构、横向选型矩阵与 40 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要用一套纯 Go 工具统一配置团队现有的 18 款编码智能体（Claude Code/Cursor/Codex/OpenCode/Pi），强制赋予它们项目记忆、确定性工作流与可验证 Commit 证据** ➔ 选 **[`Gentleman-Programming/gentle-ai`](https://github.com/Gentleman-Programming/gentle-ai)（`★ 9,820`，`918 forks`，`MIT`）**。
   - **通俗原理**：不替你换掉顺手的编辑器，而是给现有的 18 款智能体装上统一的“工程纪律底座”，解决“写完代码就失忆、提了代码没证据”的顽疾。
2. **需要在企业内网用一条 `docker compose up -d` 拉起自带免费 SearXNG 元搜索、PostgreSQL 历史持久化与流式 Generative UI 卡片的私有 Perplexity 替代品** ➔ 选 **[`miurla/morphic`](https://github.com/miurla/morphic)（`★ 9,401`，`2,384 forks`，`Apache-2.0`）**。
   - **通俗原理**：`Morphic` 把 SearXNG、Postgres 与 Redis 直接打包进了官方 Docker Compose——无需购买任何第三方商业搜索 API Key，即可针对内外部信源执行 Quick（快速）或 Adaptive（自适应深潜）搜索，并流式渲染富媒体生成式 UI 界面。
3. **需要把零散的 Claude Code、Codex 与 Oh My Pi 终端会话编成一份 YAML 战队配置（Rig），通过固定席位（Seat）与 Lead Agent 持久协同推进复杂项目** ➔ 选 **[`mvschwarz/openrig`](https://github.com/mvschwarz/openrig)（`★ 9,052`，`793 forks`，`Apache-2.0`）**。
   - **通俗原理**：“Harness 包装大模型，而 Rig 包装你的所有 Harnesses。”只需通过 `npx skills add` 注入 `rigs` 技能并输入 `/rigs`（Claude）或 `$rigs`（Codex），`OpenRig` 就会按 YAML 蓝图拉起带不同运行时、模型与职责的固定席位（Seats），并在 TUI 中实时展示战队拓扑图与每个席位的上下文状态。
4. **需要在自有基础设施上用最高推理等级（`--thinking-level`）深挖大型存量代码库潜伏漏洞，且必须具备“断点续扫 + 金额/时间硬上限 + `process --diff` 增量门禁 + `revalidate` 降误报”** ➔ 选 **[`vercel-labs/deepsec`](https://github.com/vercel-labs/deepsec)（`★ 8,692`，`532 forks`，`Apache-2.0`）**。
   - **通俗原理**：Vercel Labs 官方出品的重型安全审计马具。针对全量扫描大型仓库可能消耗数千美元的现实，它设计了四道 FinOps 与可靠性护栏：① `.deepsec/` 状态持久化，中断重跑自动跳过已分析文件；② `--max-cost-usd` 与 `--max-duration` 硬熔断；③ 先跑免费的 `pnpm deepsec scan` 模式过滤，只对候选点跑 AI `process`；④ 日常 PR 仅跑 `process --diff` 并用 `revalidate` 过滤误报。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源四件套（Path C）vs 云厂商托管 PaaS（GitHub Advanced Security + Azure AI Search，Path B）vs 商业 SAST SaaS + 无上限全量 LLM 扫描（Path A）怎么选？

- **四层开源确定性工程配置、YAML 战队编排、生成式搜索与受控深度安全审计架构（Path C）**：
  1. **18 智能体统一工程纪律与记忆初始化层 ➔ `Gentleman-Programming/gentle-ai`**：标准化全团队 18 款本地编码工具的工作流与提交证据规范。
  2. **YAML 多马具持久化战队（Rig）调度层 ➔ `mvschwarz/openrig`**：将 Claude Code、Codex 与 OMP 组织为固定席位（Seats），由 Lead Agent 统筹需求分解与跨席位协作。
  3. **内嵌 SearXNG 生成式 UI 搜索与信源核验层 ➔ `miurla/morphic`**：为研发团队与智能体提供零搜索 API 税的 Quick/Adaptive 引证搜索与结果 URL 分享。
  4. **带预算熔断与断点续扫的深度漏洞猎杀层 ➔ `vercel-labs/deepsec`**：对核心代码库执行分阶段（`scan -> process -> revalidate -> export`）深度安全审计，并将导出的修复 Prompt 交回 `OpenRig` 席位自动打补丁。
- **何时优先选云厂商托管 PaaS（Path B）？**
  - 当企业代码全量托管在 GitHub Enterprise Cloud 且希望直接开启零配置的 CodeQL / Secret Scanning 原生门禁时，优先选 **GitHub Advanced Security + Azure AI Search**（40 人团队月均 TCO 约 `$2,450.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当企业需要**深挖传统静态规则扫不出的深层业务逻辑漏洞、用 `--max-cost-usd` 严格锁死安全扫描 Token 预算、在自有容器内零搜索 API 费运行 Generative UI 搜索并统一编排 Claude/Codex 混合战队**时，Path C 可将 40 人团队月度总成本从传统方案（Path A）的 `$9,700.00/月` 降至 **`$290.00/月`**（净省 **`$9,410.00/月`**，降幅 **`97.01%`**）。

### Q2：如何在企业研发与安全流水线中把这四个项目串成闭环？

1. **第一步：用 `gentle-ai` 与 `openrig` 组建纪律严明的多马具研发战队**：
   - 运行 `gentle-ai` 统一 18 款智能体的工作流与记忆规范；在 Node 22/24 + `tmux` 环境下安装 `@openrig/cli` 与 `rigs` 技能（添加技能后记得执行 `/reload-skills` 或重启会话），拉起包含 Architect、Builder（Codex）与 Reviewer（Claude Code / OMP）的 YAML Rig。
2. **第二步：Docker Compose 一键部署 `Morphic`（含 SearXNG）提供内网引证搜索**：
   - 启动 `ghcr.io/miurla/morphic:latest` 及其配套的 SearXNG + Postgres + Redis 容器，接入企业网关或本地 Ollama，供团队检索最新 CVE 与技术文档。
3. **第三步：用 `vercel-labs/deepsec` 执行带预算上限的深度漏洞扫描与闭环修复**：
   - 首次基准审计运行 `npx deepsec init --max-cost-usd 100 --max-duration 2h`；日常 CI 门禁仅运行免费的 `pnpm deepsec scan` + 增量 `process --diff` + `revalidate`，最后通过 `pnpm deepsec export --format md-dir --out ./findings` 导出修复指南交由 `OpenRig` 自动生成修复 Commit。

### Q3：企业生产落地这四个项目有哪些红线与避坑指南？

- **架构师避坑红线**：
  1. **严禁在不加 `--max-cost-usd` 的情况下对超大型单体仓库盲跑全量 `deepsec`**：`vercel-labs/deepsec` 官方 README 坦诚提醒——因默认调用最强模型与最高 `--thinking-level`，对巨型代码库执行无限制全量扫描可能耗费**数千甚至上万美元**！架构师必须遵循三条铁律：① 首次运行必加 `--max-cost-usd` 与 `--max-duration` 硬上限；② 先跑免费的 `pnpm deepsec scan` 观察候选规模；③ 日常 PR 强制只跑增量 `process --diff`。
  2. **注意 `mvschwarz/openrig` 中 Oh My Pi (`OMP`) 的内核依赖与 `/reload-skills` 刷新机制**：根据 `openrig` `v0.7.30` 官方说明，OMP 并非独立的内核 Provider，底层仍需已登录的 Claude Code 或 Codex 支撑；且在运行中的会话里通过 `npx skills add` 安装 `rigs` 技能后，当前会话的技能列表不会自动刷新——Agent 应直接用文件读取工具读取刚写入的 `~/project/.claude/skills/rigs/SKILL.md` 继续执行，或由人工输入 `/reload-skills`。
  3. **在 Apple Silicon Mac 上为 `openrig` 优先选用 Node.js 22**：官方文档明确建议在 Apple Silicon 上使用 Node.js 22（`>= 22.14.0`），Windows 用户则需在 WSL2 内运行 `tmux` 与 `openrig`。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 10 (R1074) Gentle-AI + Morphic + OpenRig + Vercel deepsec Architecture](../../../assets/github-ai-radar-2026-12-07-r10-r1074-gentleai-morphic-openrig-deepsec.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业多智能体配置、生成式UI搜索、YAML战队编排与深度安全审计选型"] --> B{"当前团队的核心工程诉求是什么？"}
    B -- "全托管GitHub静态CodeQL扫描与Azure云原生检索" --> C["选用云厂商托管 PaaS<br/>(GitHub Advanced Security + Azure AI Search)"]
    B -- "统一配置团队现有的18款编码Agent，赋予持久记忆与可验证提交证据" --> D["选用 Gentleman-Programming/gentle-ai<br/>(MIT · ★9,820 · Go确定性环境配置 · 覆盖18款Agent)"]
    B -- "内网自建免搜索API费的Perplexity替代品，带流式JSON生成式UI" --> E["选用 miurla/morphic<br/>(Apache-2.0 · ★9,401 · 内嵌SearXNG+Postgres+Redis + Quick/Adaptive搜索)"]
    B -- "用YAML将Claude Code与Codex编排为持久化固定席位(Seats)战队" --> F["选用 mvschwarz/openrig<br/>(Apache-2.0 · ★9,052 · v0.7.30 · YAML Rigs + tmux拓扑与席位状态TUI)"]
    B -- "用高推理等级Agent深挖存量代码库潜伏漏洞，且需断点续扫与预算硬熔断" --> G["选用 vercel-labs/deepsec<br/>(Apache-2.0 · ★8,692 · .deepsec断点续扫 + --max-cost-usd + revalidate降误报)"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph Env["1. 18 智能体确定性环境层"]
        GAI["Gentleman-Programming/gentle-ai (MIT · ★9.8k)<br/>18 款编码 Agent 统一记忆、工作流与证据规范"]
    end

    subgraph Rig["2. YAML 多马具持久化战队层"]
        GAI --> ORIG["mvschwarz/openrig (Apache-2.0 · ★9.0k)<br/>Claude Code + Codex + OMP 固定 Seats · Lead 协调"]
    end

    subgraph Search["3. 内嵌 SearXNG 生成式搜索层"]
        ORIG --> MOR["miurla/morphic (Apache-2.0 · ★9.4k)<br/>Docker Compose (SearXNG+PG+Redis) · 流式 Gen-UI"]
    end

    subgraph AppSec["4. 受控预算深度漏洞审计层"]
        ORIG --> DSEC["vercel-labs/deepsec (Apache-2.0 · ★8.6k)<br/>scan (免费) ➔ process (--diff) ➔ revalidate ➔ export"]
        MOR --> DSEC
    end
```

### 3.3 端到端受控预算漏洞扫描、二次验真降误报与 OpenRig 战队闭环修复时序图

```mermaid
sequenceDiagram
    participant Sec as 安全架构师 / 研发 Lead
    participant Dsec as vercel-labs/deepsec (.deepsec/ Harness)
    participant Mor as miurla/morphic (SearXNG + Gen-UI Search)
    participant Rig as mvschwarz/openrig (YAML Multi-Harness Rig)
    participant Gai as Gentle-AI (Evidence & Memory Gate)

    Sec->>Dsec: 1. 执行 pnpm deepsec scan (免费模式匹配) + process --diff (--max-cost-usd 100)
    Dsec->>Dsec: 2. 运行 pnpm deepsec revalidate 二次验真剔除误报，导出 ./findings 修复指令
    Dsec-->>Rig: 3. 将真实漏洞报告移交 OpenRig Lead Seat，分派给 Codex Builder Seat
    Rig->>Mor: 4. Builder Seat 查询内网 Morphic (SearXNG Adaptive 模式) 获取安全加固参考方案
    Rig->>Gai: 5. Reviewer Seat (Claude Code) 核验补丁，由 Gentle-AI 生成带完整测试证据的 Commit
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `Gentleman-Programming/gentle-ai` (`★ 9,820`) | `miurla/morphic` (`★ 9,401`) | `mvschwarz/openrig` (`★ 9,052`) | `vercel-labs/deepsec` (`★ 8,692`) | 云厂商托管 PaaS（GHAS + Azure AI Search） | 商业 SAST SaaS + 无上限全量 LLM 扫描（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 覆盖 18 款编码智能体的 Go 确定性记忆、工作流与证据配置器 | 内嵌 SearXNG 与流式 JSON 生成式 UI 的开源 AI 搜索引擎 | 将 Claude Code/Codex/OMP 封装为 YAML 持久席位战队的系统 | 支持断点续扫、预算熔断与二次降误报的深度安全审计马具 | 云原生静态代码扫描、密钥检测与托管企业检索服务 | 按代码行/席位计费商业 SAST + 无预算护栏全量推理扫描 |
| **核心量化指标** | **`★ 9,820`；支持 `18` 款编码 Agent + 跨 Mac/Linux/Win** | **`★ 9,401`（`2,384 forks`）；自带免费 SearXNG + 流式 Gen-UI** | **`★ 9,052`；YAML 席位拓扑 + 跨马具持久上下文地址** | **`★ 8,692`；`--max-cost-usd` 硬熔断 + `scan/process/revalidate` 四阶** | 99.9% SLA、GitHub PR 原生集成、免自建容器 | 全量盲扫单次耗数千美元、传统 SAST 误报率高且漏业务逻辑 |
| **适用场景** | 团队统一多编码工具工程规范与提交证据链 | 企业内网私有化 AI 搜索门户、免商业搜索 API 税的知识问答 | 多角色编码智能体长期驻留协作、Lead 统筹跨模块复杂开发 | 核心仓库上线前深度业务逻辑漏洞挖掘、PR 增量 AI 安全门禁 | 标准化在 GitHub Enterprise 与 Azure 的常规合规扫描 | 预算极其充裕、不计 Token 成本跑全量推理的极少数场景 |
| **开源协议** | `MIT` | `Apache-2.0` | `Apache-2.0` | `Apache-2.0` | 商业云服务 | 闭源商业 SaaS |
| **月度 TCO（40 人团队）** | **四件套合建仅 `$290.00/月`**（`$58.00` 容器/存储 + `2.32h` 维护） | 同左（内嵌 SearXNG 免搜索 API 账单） | 同左（复用现有 Claude/Codex 订阅） | 同左（免费 `scan` + 增量 `process --diff` + 预算上限） | **`$2,450.00/月`**（`$1,680.00` 云订阅 + `7.7h` 运维） | **`$9,700.00/月`**（`$5,450.00` SAST/扫描费 + `42.5h` 排障） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：本轮四个仓库的 Star、Fork、语言与许可证元数据均通过 GitHub REST API 实时核验（`Gentleman-Programming/gentle-ai` `★ 9,820`、`miurla/morphic` `★ 9,401`、`mvschwarz/openrig` `★ 9,052`、`vercel-labs/deepsec` `★ 8,692`）；`stars_today` 严格标注为 **`not_measured`**。
> - **上游公开架构声明（`anonymized_reported`, `independently_reproduced=false`）**：`gentle-ai` 的 18 款智能体支持、`miurla/morphic` 的 Docker Compose 内嵌 SearXNG+Postgres+Redis 架构、`mvschwarz/openrig`（`v0.7.30`）的 YAML Seats 与 OMP 内核依赖说明、以及 `vercel-labs/deepsec` 的 `.deepsec/` 断点续扫、`--max-cost-usd` / `--max-duration` 熔断与 `scan -> process -> revalidate -> export` 流程均引自各项目官方 README 原文。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **40 人企业应用安全（AppSec）、内网搜索与平台工程团队**（全载工程时薪 `$100.00/h`）月度 TCO 对比由闭合参数方程计算得出，并由 `tests/radar-integration.cjs` 自动校验：

| 方案路径 | 月度商业 SAST/搜索订阅与全量扫描 Token 费 | 月度误报甄别、中断重扫与多工具配置漂移工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：商业 AppSec SAST + 按席位搜索 + 无上限全量扫描** | `$5,450.00` | `42.5h` | `$4,250.00` | **`$9,700.00`** | `$116,400.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管 PaaS (`GitHub Advanced Security + AI Search`)** | `$1,680.00` | `7.7h` | `$770.00` | **`$2,450.00`** | `$29,400.00` | `-$7,250.00/月` (`-74.74%`) |
| **Path C：开源四件套 (`Gentle-AI` + `Morphic` + `OpenRig` + `deepsec`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,410.00/月` (`-97.01%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【`deepsec` 预算硬熔断与增量 `process --diff` 门禁】** 在运行 `vercel-labs/deepsec` 时，是否已在初始化命令中强制加入 `--max-cost-usd` 与 `--max-duration` 阈值，并在日常 CI 中采用免费的 `pnpm deepsec scan` + `process --diff` + `revalidate` 组合防止账单失控？
- [ ] **【`OpenRig` 技能热加载与 Apple Silicon Node 22 规范】** 在使用 `mvschwarz/openrig` 时，是否已在 Apple Silicon 上锁定 Node.js 22（`>= 22.14.0`），并确保在已打开的 Claude Code 会话中添加 `rigs` 技能后直接读取 `SKILL.md` 或执行 `/reload-skills`？
- [ ] **【`Morphic` 内嵌 SearXNG 隐私外呼核查】** 通过 Docker Compose 部署 `miurla/morphic` 时，是否已启用内置 SearXNG 容器并核对 `docs/PRIVACY.md` 中的外呼配置？
- [ ] **【`Gentle-AI` 18 智能体提交证据统一门禁】** 是否已使用 `Gentleman-Programming/gentle-ai` 对齐团队内不同开发者使用的 Claude Code、Cursor、Codex 与 OpenCode 工程记忆与 Commit 证据模板？

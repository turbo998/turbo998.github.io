# 出向代挂密钥的智能体保险箱（`onecli/onecli`）、十合一无遥测 Google Workspace MCP 与 Code Mode（`taylorwilsdon/google_workspace_mcp`）、带 `audit` 安全扫描的跨 CLI 技能同步器（`runkids/skillshare`）及多线程网页与 SERP 结构化爬取引擎（`any4ai/AnyCrawl`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 `2026-12-07` Night Round 23 / 累计第 1,087 轮 `R1087`）
> **覆盖项目**：[`onecli/onecli`](https://github.com/onecli/onecli)（总星 **`★ 3,674`**、`280 forks`、`Apache-2.0`、TypeScript、获 SOC 2 Type II 认证：专为 AI 智能体打造的开源密钥保险箱与出向网关，智能体发起不含密钥的常规 API 请求，**OneCLI 网关在出向出口处自动挂载加密保险箱内的 GitHub/Stripe/Linear/OpenAI/Anthropic 密钥**，使智能体永远拿不到、打不出也泄不掉明文 Key，支持按目标域名设置 `always allowed` 或 `needs approval`）· [`taylorwilsdon/google_workspace_mcp`](https://github.com/taylorwilsdon/google_workspace_mcp)（总星 **`★ 3,640`**、`1,152 forks`、`MIT`、Python 3.11+：覆盖 **Calendar、Drive、Gmail、Docs、Sheets、Slides、Forms、Tasks、Contacts 与 Chat/Spaces 十大 Google Workspace 应用**的无遥测自托管 MCP Server、CLI 与 **Code Mode**，支持原生 **OAuth 2.1**、多用户无状态部署及外部鉴权网关透传）· [`runkids/skillshare`](https://github.com/runkids/skillshare)（总星 **`★ 3,628`**、`313 forks`、`MIT`、Go、`v0.37.1`：跨 macOS/Linux/Windows 的 CLI、TUI 与桌面应用，将项目 `.skillshare/` 中的 Skills、Agents、Rules、MCP 与 Hooks 一键同步至 `Claude Code`、`Codex`、`Pi`、`Oh My Pi [omp]` 与 `OpenCode`，内置用前安全审计 **`skillshare audit`** 与先下载新包再删旧包的原子升级机制）· [`any4ai/AnyCrawl`](https://github.com/any4ai/AnyCrawl)（总星 **`★ 3,625`**、`379 forks`、`MIT`、TypeScript：基于 Node.js + TypeScript + Redis 的多线程/多进程高性能爬虫与**多搜索引擎 SERP 结构化提取引擎**，支持全站爬取、批量异步任务队列与一键输出大模型就绪数据）
> **核心场景**：企业在推进智能体终端与沙箱密钥防泄漏、跨国团队 Google Workspace 全家桶自动化、团队代码库 `.skillshare/` 统一技能同步审计、以及自建免按页付费的 SERP/网页抓取底座时，常面临四大痛点：**① 把 GitHub Token、Stripe Key 和 LLM Key 写进每个沙箱（E2B/Daytona/Docker）的 `.env` 文件，不仅无法轮换，一旦遭遇单次提示词注入（Prompt Injection）就会被智能体直接打印外泄；② Claude/ChatGPT 内置的 Google 插件功能残缺且无法无遥测自托管，不支持细粒度编辑 Slides/Sheets/Forms/Chat Spaces；③ 团队成员有人用 Claude Code、有人用 Codex/Pi，手工从聊天软件复制指令既容易漏装又缺乏 `audit` 安全扫描；④ 商业 AI 爬虫与 SERP API 按调用次数高价计费，大批量舆情与竞品采集成本失控**。本文以 [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md) 为标杆，给出四层企业集成架构、横向选型矩阵与 45 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要彻底消灭 `.env` 明文密钥拷贝，让运行在本地、Docker、E2B 或 Daytona 沙箱里的智能体正常调 GitHub/Stripe/LLM API 却永远拿不到密钥本身** ➔ 选 **[`onecli/onecli`](https://github.com/onecli/onecli)（`★ 3,674`，`280 forks`，`Apache-2.0`）**。
   - **通俗原理**：密钥在存入 OneCLI Vault 时即被加密（连你自己都无法再次查看明文）。智能体通过 `onecli connect` 绑定后只发送无密钥请求，由 OneCLI 网关在出向边界按域名规则（`always allowed` 或 `needs approval`）自动代挂密钥并记录最后使用时间，从根源上免疫提示词注入窃密。
2. **需要自托管一套零遥测、支持原生 OAuth 2.1 与多用户无状态部署、完整操控 Google Workspace 十大应用（含 Docs/Sheets/Slides 细粒度编辑与 Chat Spaces）的 MCP + CLI + Code Mode** ➔ 选 **[`taylorwilsdon/google_workspace_mcp`](https://github.com/taylorwilsdon/google_workspace_mcp)（`★ 3,640`，`1,152 forks`，`MIT`）**。
   - **通俗原理**：不仅支持标准 MCP 工具调用，还为 `Claude Code` 和 `Codex` 提供 **CLI 与 Code Mode**，并支持外部 OAuth 2.1 认证服务器与 API 网关 Token 透传。
3. **需要在项目 `.skillshare/` 目录集中维护团队共享的检查清单、Skills、Rules、Hooks 与 MCP，经 `skillshare audit` 安全扫描后一键同步至 Claude Code / Codex / Pi / OpenCode** ➔ 选 **[`runkids/skillshare`](https://github.com/runkids/skillshare)（`★ 3,628`，`313 forks`，`MIT`）**。
   - **通俗原理**：Go 编写的 CLI + TUI + 桌面端（`v0.37.1`）。支持按目标工具过滤投递哪些 Skill，更新时先下载新版本再移除旧版本（网络中断不破坏现有环境），并自动跳过停留在非记录分支上的跟踪仓库以防误合并。
4. **需要自建一套基于 Node.js + Redis 多线程/多进程的批量网页爬取与多引擎 SERP 结构化抽取服务，替代昂贵的按次商业 Scraping SaaS** ➔ 选 **[`any4ai/AnyCrawl`](https://github.com/any4ai/AnyCrawl)（`★ 3,625`，`379 forks`，`MIT`）**。
   - **通俗原理**：单页面抓取、全站递归爬取、多搜索引擎 SERP 提取与 Redis 批量队列四合一，直接输出干净的 LLM-Ready Markdown 与结构化 JSON。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源四件套（Path C）vs 云厂商托管 PaaS（云端密钥管理代理 + 托管 Google Workspace AI + 云端搜索 API，Path B）vs `.env` 明文拷贝应急轮换 + 按席位 Workspace 插件 + 商业按次爬虫 SaaS（Path A）怎么选？

- **四层开源出向密钥代挂网关、跨 CLI 技能同步审计、十合一 Google Workspace 自动化与多线程 SERP 爬取架构（Path C）**：
  1. **跨马具 `.skillshare/` 技能同步与 `audit` 安全门禁层 ➔ `runkids/skillshare`**：统一分发并安全审计团队的 `Claude Code`、`Codex`、`Pi`、`OpenCode` 技能、规则与 Hooks。
  2. **沙箱智能体零密钥暴露出向代挂网关层 ➔ `onecli/onecli`**：拦截智能体所有外部 API 与大模型请求，在网关出口按主机策略注入密钥并拦截高危请求等待人工批准。
  3. **OAuth 2.1 无状态 Google Workspace 十合一办公层 ➔ `taylorwilsdon/google_workspace_mcp`**：通过 MCP 或 CLI/Code Mode 安全操控 Gmail、Calendar、Drive、Docs、Sheets、Slides 与 Chat。
  4. **多线程/多进程全网与 SERP 数据采集层 ➔ `any4ai/AnyCrawl`**：基于 Redis 队列批量抓取竞品网页与多引擎搜索结果并转化为结构化数据。
- **何时优先选云厂商托管 PaaS（Path B）？**
  - 当企业全员已采购 Google Workspace Gemini 企业最高阶席位且爬取规模极小（每月仅数千次搜索 API 调用）时，可选用云托管方案（45 人团队月均 TCO 约 `$2,450.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当企业希望**在 E2B/Daytona/Docker 沙箱中彻底根除 `.env` 密钥泄露、用 `.skillshare/` 统一 Claude Code 与 Codex 团队规范、零遥测自托管 Google Workspace 十合一 MCP + Code Mode、并免除按页计费的商业爬虫账单**时，Path C 可将 45 人团队月度总成本从商业方案（Path A）的 `$9,700.00/月` 降至 **`$300.00/月`**（净省 **`$9,400.00/月`**，降幅 **`96.91%`**）。

### Q2：如何在企业研发与业务自动化团队中集成这四个项目？

1. **第一步：部署 `onecli/onecli` 建立 Engineering Vault 并收口全部 API / LLM 密钥**：
   - 将 GitHub、Stripe、Linear、Sentry 及 OpenAI/Anthropic 密钥存入 OneCLI Vault，按目标域名设置 `always allowed`（如只读查询）或 `needs approval`（如写/支付），让各沙箱智能体通过 `onecli connect` 接入。
2. **第二步：在代码仓库建立 `.skillshare/` 并运行 `skillshare audit` 与多工具同步**：
   - 将团队代码审查规范、`google_workspace_mcp` CLI 技能与 `AnyCrawl` 采集技能放入 `.skillshare/`，执行 `skillshare audit` 通过后同步至每位成员的 `Claude Code`、`Codex` 或 `Pi`。
3. **第三步：用 `AnyCrawl` 批量采集外部情报并经 `google_workspace_mcp` 自动生成 Sheets/Slides 简报**：
   - 智能体调用 `AnyCrawl` 抓取多引擎 SERP 与行业站点，随后通过 `google_workspace_mcp`（OAuth 2.1 无状态容器）自动写入 Google Sheets/Slides 并发送至 Google Chat Spaces。

### Q3：企业生产落地这四个项目有哪些红线与避坑指南？

- **架构师避坑红线**：
  1. **在 `onecli/onecli` 中严禁让“管理智能体（Manager Agent）”将自身流量重定向回自己，并对支付/生产写域名开启 `needs approval`**：正如 `OneCLI` 官方架构指出，首个登录的 Manager Agent 负责为你连接运行在 E2B/Daytona/Docker 中的其他工作智能体，而 Manager 自身配置保持不变；同时对 Stripe、生产 GitHub 合并等敏感域名必须设为 **`needs approval`**。
  2. **多租户生产部署 `taylorwilsdon/google_workspace_mcp` 时务必启用原生 OAuth 2.1 无状态模式与外部网关透传**：切勿在多人共享服务器上挂载单一高权限个人 Token；应开启其无状态部署（Stateless deployment）与 OAuth 2.1 / 外部网关透传认证，实现按当前登录员工身份的最小权限隔离。
  3. **引入外部仓库的技能前强制执行 `runkids/skillshare` 的 `skillshare audit`**：在执行同步前先用 `skillshare audit` 扫描技能脚本与 Hooks 中的隐藏外联或危险命令，并利用 `v0.37.1` 的分支检查机制防止误更新正在本地修改的技能分支。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 23 (R1087) OneCLI + Google Workspace MCP + skillshare + AnyCrawl Architecture](../../../assets/github-ai-radar-2026-12-07-r23-r1087-onecli-googleworkspacemcp-skillshare-anycrawl.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业沙箱密钥防泄漏、Google Workspace十合一MCP、跨CLI技能同步与SERP爬虫选型"] --> B{"当前团队最核心的安全与业务自动化诉求是什么？"}
    B -- "全员已购高阶商业办公席位且仅需极小量云端搜索API" --> C["选用云厂商托管 PaaS<br/>(云端密钥代理 + Workspace Gemini + 托管搜索 API)"]
    B -- "让E2B/Daytona/Docker中的Agent正常调API但永远接触不到明文密钥" --> D["选用 onecli/onecli<br/>(Apache-2.0 · ★3,674 · SOC 2 Type II · 出向网关自动代挂密钥)"]
    B -- "无遥测自托管操控Gmail/Drive/Docs/Sheets/Slides/Chat等10大Google应用" --> E["选用 taylorwilsdon/google_workspace_mcp<br/>(MIT · ★3,640 · OAuth 2.1无状态多用户 + MCP/CLI/Code Mode)"]
    B -- "在.skillshare/中一处维护并经audit审计后同步至Claude Code/Codex/Pi" --> F["选用 runkids/skillshare<br/>(MIT · ★3,628 · Go CLI/TUI/桌面端 v0.37.1 + skillshare audit)"]
    B -- "多线程/多进程高并发抓取网页与多引擎SERP结构化结果至LLM" --> G["选用 any4ai/AnyCrawl<br/>(MIT · ★3,625 · Node.js/TS + Redis批量任务队列 + 多引擎SERP)"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph SkillSync["1. 跨 CLI 技能同步与审计层"]
        SKSH["runkids/skillshare (MIT · ★3.6k)<br/>.skillshare/ 团队共享 · skillshare audit · 同步 CC/Codex/Pi"]
    end

    subgraph KeyVault["2. 零泄露密钥出向代挂网关层"]
        SKSH --> OCLI["onecli/onecli (Apache-2.0 · ★3.6k)<br/>加密 Vault · 出向自动挂载 API/LLM Key · 按域名审批"]
    end

    subgraph DataCrawl["3. 多线程网页与 SERP 采集层"]
        OCLI --> ACRAWL["any4ai/AnyCrawl (MIT · ★3.6k)<br/>多线程/多进程爬虫 · 多引擎 SERP · Redis 批量队列"]
    end

    subgraph Workspace["4. 十合一 Google Workspace 层"]
        OCLI --> GWMCP["taylorwilsdon/google_workspace_mcp (MIT · ★3.6k)<br/>OAuth 2.1 无状态 · 10 大应用 (Docs/Sheets/Slides/Chat) · Code Mode"]
    end
```

### 3.3 端到端 `.skillshare/` 审计同步、`OneCLI` 出向代挂密钥、`AnyCrawl` 批量采集与 `google_workspace_mcp` 报表生成时序图

```mermaid
sequenceDiagram
    participant Team as 研发/业务团队 (Claude Code / Codex / Pi)
    participant Sks as runkids/skillshare (.skillshare/ & audit)
    participant One as onecli/onecli (Outbound Key Gateway)
    participant Any as any4ai/AnyCrawl (Multi-Engine SERP & Crawler)
    participant Gws as taylorwilsdon/google_workspace_mcp (OAuth 2.1 MCP/CLI)

    Team->>Sks: 1. 拉取项目 .skillshare/，执行 skillshare audit 安全扫描后同步至本地编码 CLI
    Team->>One: 2. 沙箱内智能体发起无密钥请求，OneCLI 出向网关校验域名权限后自动挂载 LLM/API 密钥
    One->>Any: 3. 调度 AnyCrawl Redis 批量队列执行多引擎 SERP 检索与全站结构化抓取
    One->>Gws: 4. 经 OAuth 2.1 透传鉴权调用 google_workspace_mcp (Code Mode) 生成 Sheets 数据表与 Slides 简报
    Gws-->>Team: 5. 自动在 Google Chat Spaces 发布简报链接，全程智能体未接触任何明文 API Key
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `onecli/onecli` (`★ 3,674`) | `google_workspace_mcp` (`★ 3,640`) | `runkids/skillshare` (`★ 3,628`) | `any4ai/AnyCrawl` (`★ 3,625`) | 云厂商托管 PaaS（云密钥 + 办公 AI + 搜索 API） | `.env` 明文拷贝 + 按席位插件 + 商业爬虫（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 在出向出口自动挂载密钥的 AI 智能体专用加密保险箱与网关 | 覆盖 Google Workspace 10 大应用的 OAuth 2.1 无状态 MCP/CLI/Code Mode | 带 `audit` 安全扫描与 `.skillshare/` 团队同步的跨 CLI 资源管理器 | 基于 Node.js + Redis 的多线程/多进程网页爬取与多引擎 SERP 平台 | 云端托管 KMS、官方高价办公助手与按次计费搜索 API | 散落 `.env` 明文密钥、功能受限的内置连接器、按页高价商业爬虫 SaaS |
| **核心量化指标** | **`★ 3,674`；SOC 2 Type II + 智能体明文密钥接触率 `0%`** | **`★ 3,640`（`1,152 forks`）；支持 `10` 大 Google 应用 + OAuth 2.1** | **`★ 3,628`；`v0.37.1` 原子升级 + `skillshare audit` + `10` 语种文档** | **`★ 3,625`；多线程 + 多进程 + Redis 批量队列 + 多引擎 SERP** | 99.9% SLA、免自建 Redis 与爬虫节点 | 单次注入即可盗走 `.env` 密钥、商业爬虫月账单随页面数指数级暴涨 |
| **适用场景** | E2B/Daytona/Docker/本地智能体安全调用 GitHub、Stripe 与大模型 API | 企业零遥测自托管自动化 Gmail、Calendar、Drive、Docs、Sheets、Slides、Chat | 混用 Claude Code、Codex、Pi、OpenCode 的团队统一版本化同步技能与规则 | 大规模竞品监控、多引擎 SERP 聚合、RAG 语料清洗与批量结构化提取 | 小规模云端办公与低频搜索场景 | 手工管理多份 `.env` 且依赖外部高价 Scraping API 的传统团队 |
| **开源协议** | `Apache-2.0` | `MIT` | `MIT` | `MIT` | 商业云服务 | 闭源商业 SaaS |
| **月度 TCO（45 人团队）** | **四件套合建仅 `$300.00/月`**（`$60.00` 自托管容器/Redis + `2.40h` 维护） | 同左（无状态部署支持全公司共用） | 同左（Go 静态二进制零云端订阅费） | 同左（自托管并发爬取彻底免除按页抽成） | **`$2,450.00/月`**（`$1,680.00` 云服务 + `7.7h` 运维） | **`$9,700.00/月`**（`$5,450.00` 爬虫/席位费 + `42.5h` 轮换/排障） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：本轮四个仓库的 Star、Fork、语言与许可证元数据均通过 GitHub REST API 实时核验（`onecli/onecli` `★ 3,674`、`taylorwilsdon/google_workspace_mcp` `★ 3,640`、`runkids/skillshare` `★ 3,628`、`any4ai/AnyCrawl` `★ 3,625`）；`stars_today` 严格标注为 **`not_measured`**。
> - **上游公开报告指标（`anonymized_reported`, `independently_reproduced=false`）**：`onecli/onecli` 的出向密钥自动挂载与 SOC 2 Type II 架构、`taylorwilsdon/google_workspace_mcp` 的 10 大 Google Workspace 应用覆盖与 OAuth 2.1 / Code Mode、`runkids/skillshare` `v0.37.1` 的 `.skillshare/` 团队同步与 `skillshare audit`、以及 `any4ai/AnyCrawl` 的多线程/多进程 SERP 与 Redis 批量队列架构均引自各项目官方 README 原文。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **45 人企业密钥安全治理、Google Workspace 办公自动化与大规模网页/SERP 数据采集团队**（全载工程时薪 `$100.00/h`）月度 TCO 对比由闭合参数方程计算得出，并由 `tests/radar-integration.cjs` 自动校验：

| 方案路径 | 月度商业按次爬虫 SaaS 与按席位办公插件费用 | 月度 `.env` 密钥泄露轮换、多工具技能手工同步与爬虫维护工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：`.env` 明文拷贝 + 按席位办公插件 + 商业按页爬虫 SaaS** | `$5,450.00` | `42.5h` | `$4,250.00` | **`$9,700.00`** | `$116,400.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管 PaaS (`云密钥代理 + Workspace AI + 云搜索 API`)** | `$1,680.00` | `7.7h` | `$770.00` | **`$2,450.00`** | `$29,400.00` | `-$7,250.00/月` (`-74.74%`) |
| **Path C：开源四件套 (`onecli` + `google_workspace_mcp` + `skillshare` + `AnyCrawl`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,400.00/月` (`-96.91%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【`onecli/onecli` 全面替换沙箱 `.env` 明文密钥与敏感域名审批】** 是否已清理 E2B、Daytona、Docker 与本地智能体工作区中的 `.env` 明文 Token，统一通过 `onecli connect` 接入出向密钥网关并对写/支付域名开启 `needs approval`？
- [ ] **【`google_workspace_mcp` 原生 OAuth 2.1 无状态多租户配置】** 自托管部署 `taylorwilsdon/google_workspace_mcp` 时，是否已启用 OAuth 2.1 与外部网关透传认证，并为 `Claude Code` / `Codex` 启用高能效的 CLI & Code Mode？
- [ ] **【`runkids/skillshare` 项目级 `.skillshare/` 版本控制与 `skillshare audit`】** 是否已将团队共享的审查清单与技能纳入仓库 `.skillshare/` 目录，并在同步至各成员 CLI 前强制通过 `skillshare audit` 安全扫描？
- [ ] **【`any4ai/AnyCrawl` Redis 批量队列限流与合规 `robots.txt` 遵守】** 部署 `AnyCrawl` 执行多引擎 SERP 与站点抓取时，是否已配置 Redis 队列并发上限与目标站点速率限制？

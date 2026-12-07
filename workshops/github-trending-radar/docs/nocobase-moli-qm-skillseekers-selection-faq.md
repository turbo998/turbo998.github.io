# 【🏆 R1070 里程碑】AI 原生业务系统基座（`nocobase/nocobase`）、结构优先按需渲染 Rust 智能体浏览器（`lexmount/moli`）、YC 开源团队多人智能体工作台（`yc-software/qm`）及 18 源转 22 平台技能编译器（`yusufkaraaslan/Skill_Seekers`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 `2026-12-07` Night Round 6 / 累计第 1,070 轮里程碑 `R1070`）
> **覆盖项目**：[`nocobase/nocobase`](https://github.com/nocobase/nocobase)（总星 **`★ 25,161`**、`2,974 forks`、NocoBase License、TypeScript：面向 AI 研发的开源业务系统基础底座 **NocoBase Core** [Node.js 24+]，每个新建应用开箱自带 **30+ 个经过生产验证的基础构建块** [细粒度权限、身份认证、工作流引擎、审批流、文件存储]、统一的 `AGENTS.md` 架构契约与随版本同步的开发技能，并内置遵循所有者权限与审计留痕的 7×24 业务内生智能体）· [`lexmount/moli`](https://github.com/lexmount/moli)（总星 **`★ 24,969`**、`736 forks`、`Apache-2.0`、Rust：Product Hunt 单日冠军“**Structure first. Pixels on demand.**”AI 智能体无头浏览器，支持 CLI、CDP、WebDriver Classic 与 WebDriver BiDi；默认直接输出零像素布局开销的 Markdown [`--dump markdown`] 或紧凑语义树 [`--dump semantic_tree_text`]，仅在显式传入 `--layout` 时按需执行视觉排版导出 PNG/PDF）· [`yc-software/qm`](https://github.com/yc-software/qm)（总星 **`★ 16,482`**、`2,038 forks`、`MIT`、TypeScript：Y Combinator 开源的面向 Slack 与 Web 的多人协作智能体马具 `@yc-software/qm` [基于 Postgres + Pi 循环]，为每位成员和每个群组频道提供独立作用域的持久化沙箱、专属记忆、密钥视图、定时任务 `crons`、入站 Webhook 与管理员审批晋升的组织级共享技能）· [`yusufkaraaslan/Skill_Seekers`](https://github.com/yusufkaraaslan/Skill_Seekers)（总星 **`★ 15,426`**、`1,582 forks`、`MIT`、Python：`v3.9.0` AI 数据层与技能编译器，内置 **40 个 MCP 工具** 与 **3,900+ 通过单测**，支持通过 `skill-seekers scan` 自动扫描代码库或将文档网站、GitHub 仓库、PDF、Word、PPT、Jupyter、OpenAPI、视频等 **18 类异构信源** 一键编译导出至 **22 个目标平台** [Claude、Gemini、OpenAI、Cursor、Windsurf、LangChain、LlamaIndex 等]）
> **核心场景**：企业在利用编码智能体构建内部业务系统（CRM/ERP/工单审批）与团队级 AI 协作中心时，常遭遇四大工程瓶颈：**① 让编码智能体从零手写权限控制、审批流与认证模块不仅边缘 Bug 频发，而且换个会话架构风格就彻底漂移；② 爬虫与检索智能体每抓一个网页都做完整像素级 GPU/CPU 光栅化排版，算力浪费严重；③ 个人智能体（ChatGPT Dots / 单机 CLI）无法直接搬进企业 Slack/Web 群聊，缺乏个人私密作用域与频道共享沙箱的权限边界；④ 企业内部沉淀了海量 PDF、PPT、Confluence、OpenAPI 与代码库，手工把它们改写成各家 Agent 专属 Skill 与 RAG 索引费时费力**。本文以 [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md) 为标杆，给出四层企业集成架构、横向选型矩阵与 45 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要让编码智能体只专注编写核心业务逻辑，免去每次重复手写易出错的 RBAC 权限、审批流与工作流底座，并让业务 Agent 在严格权限审计下 7×24 内生运行** ➔ 选 **[`nocobase/nocobase`](https://github.com/nocobase/nocobase)（`★ 25,161`，`2,974 forks`，NocoBase License）**。
   - **通俗原理**：AI 写代码虽快，但每次从零生成权限与审批系统必然导致“架构失控（Architecture Drift）”。`NocoBase Core` 直接提供 30+ 个生产级业务积木、统一的 `AGENTS.md` 架构规范与版本化开发技能，让 Claude Code / Codex / Cursor 在受控轨道上开发业务系统。
2. **需要一台默认只跑“结构化语义树/Markdown 提取（零像素排版开销）”、仅在需要截图/PDF 时才按需开启 `--layout` 的高性能 Rust 无头浏览器** ➔ 选 **[`lexmount/moli`](https://github.com/lexmount/moli)（`★ 24,969`，`736 forks`，`Apache-2.0`）**。
   - **通俗原理**：90% 的智能体网页读取任务根本不需要像素级排版！`Moli` 采用“结构优先、像素按需”架构——日常用 `moli fetch --dump semantic_tree_text` 极速返回大模型友好的紧凑语义树，遇到需要视觉留证时再加 `--layout --dump screenshot`，兼顾完整浏览器兼容性与极低资源占用。
3. **需要在企业自有云上部署一套打通 Slack 群聊与 Web 端、支持“个人私密沙箱 + 频道共享沙箱 + 管理员审批技能晋升”的常驻多人智能体平台** ➔ 选 **[`yc-software/qm`](https://github.com/yc-software/qm)（`★ 16,482`，`2,038 forks`，`MIT`）**。
   - **通俗原理**：YC 开源的团队级常驻智能体框架。基于单个 Postgres 数据库 + `Pi` 多模型循环，让每个员工和每个 Slack 频道都拥有各自隔离的持久化沙箱、专属记忆、密钥视图与定时 Cron 任务，数据与模型 Key 100% 掌控在企业自己云内。
4. **需要将企业现有的 18 类异构资产（代码库、文档站、PDF、Word、PPT、OpenAPI、培训视频）一键扫描并编译为适配 22 个 AI 平台与 RAG 框架的标准技能包** ➔ 选 **[`yusufkaraaslan/Skill_Seekers`](https://github.com/yusufkaraaslan/Skill_Seekers)（`★ 15,426`，`1,582 forks`，`MIT`）**。
   - **通俗原理**：运行 `skill-seekers scan ./my-app` 即可自动识别项目技术栈并生成专属配置，支持把 18 种格式的内部知识一次性打包为 Claude、Gemini、Cursor、Windsurf、LangChain 等 22 个目标平台的即用型 Skill ZIP 包（内置 40 个 MCP 工具与 `3,900+` 单测验证）。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源四件套（Path C）vs 云厂商托管 PaaS（Copilot Studio + Power Platform + ACA，Path B）vs 裸写业务底座 + 商业群聊 Bot SaaS（Path A）怎么选？

- **四层开源业务系统底座、多人协作马具、技能编译与按需渲染浏览器架构（Path C）**：
  1. **18 源异构知识与代码库技能编译层 ➔ `yusufkaraaslan/Skill_Seekers`**：将企业存量代码库、API 文档、PDF/PPT 规范自动编译为版本化 AI Skills。
  2. **多人 Slack/Web 作用域隔离协作马具层 ➔ `yc-software/qm`**：在团队频道与个人工作区中挂载编译好的技能包（支持管理员门禁晋升），执行 7×24 定时巡检与内部微应用发布。
  3. **结构优先按需渲染网页执行层 ➔ `lexmount/moli`**：为 `qm` 与编码智能体提供极低开销的 `semantic_tree_text` 网页抓取与按需 `--layout` 视觉取证。
  4. **30+ 构建块 AI 原生业务系统运行层 ➔ `nocobase/nocobase`**：承载核心 CRM/ERP/审批业务系统，确保智能体生成的功能模块严格遵循统一权限与审计规范。
- **何时优先选云厂商托管 PaaS（Path B）？**
  - 当企业全员深度绑定 Microsoft 365 / Teams / Dataverse 且倾向于零代码 SaaS 订阅时，首选 **Microsoft Copilot Studio + Power Platform**（45 人团队月均 TCO 约 `$2,550.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当企业需要**完全掌控核心业务系统源码、在自有云内运行跨模型多人 Slack/Web 常驻智能体、批量自动化生产跨平台 AI 技能包并降低无头浏览器算力消耗**时，Path C 可将 45 人团队月度总成本从传统方案（Path A）的 `$9,800.00/月` 降至 **`$300.00/月`**（净省 **`$9,500.00/月`**，降幅 **`96.94%`**）。

### Q2：如何在企业研发与业务数字化流程中端到端集成这四个项目？

1. **第一步：用 `Skill_Seekers` 扫描企业代码库与 `NocoBase Core` 规范生成标准技能**：
   - 运行 `skill-seekers scan` 与 `skill-seekers create` 将内部 OpenAPI、架构 PDF 与 `NocoBase Core` 的 30+ 模块文档打包为标准技能包。
2. **第二步：在 `yc-software/qm` 中通过管理员门禁分发团队技能并挂载 `Moli` 浏览器**：
   - 基于企业内网 Postgres 启动 `qm`（同时开启 Web 与 Slack 表面），导入技能包并安装 `moli` 的 `moli-webfetch` 技能，使频道智能体能以 `--dump semantic_tree_text` 高速采集外部与内网网页。
3. **第三步：基于 `NocoBase Core` 交付架构一致、权限受控的生产业务系统**：
   - 编码智能体遵循 `NocoBase Core` 的 `AGENTS.md` 契约，在 30+ 预置构建块之上编写差异化业务逻辑，上线后由内生业务 Agent 在所有者权限边界内 7×24 处理日常审批与数据流转。

### Q3：企业生产落地这四个项目有哪些红线与避坑指南？

- **架构师避坑红线**：
  1. **核查 `nocobase/nocobase` 的自定义商业许可证（NocoBase License）边界**：注意 GitHub API 显示 `nocobase` 许可证为自定义 **NocoBase License**（`NOASSERTION`）而非标准 MIT/Apache-2.0；企业内部自用部署完全免费，但若涉及抹除品牌标识或向第三方提供商业多租户 SaaS 转售，必须事先核对其商业授权条款。
  2. **在 `yc-software/qm` 中严格分离个人作用域（Personal Scope）与频道共享作用域（Room Scope）的密钥视图**：`qm` 支持按作用域隔离 Keychain 与持久化沙箱；切勿将高权限生产数据库写凭据配置在全员可见的公共 Slack 频道 Scope 中，应将其限制在受控 Project Scope 并启用管理员技能晋升审批。
  3. **按需开启 `lexmount/moli` 的 `--layout` 开关以最大化吞吐**：在日常文本与 DOM 结构采集中始终使用默认的免排版模式（`--dump markdown` 或 `--dump semantic_tree_text`），仅在需要生成视觉回归截图或导出分页 PDF 时才附加 `--layout` 参数。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 6 (R1070 Milestone) NocoBase + Moli + YC QM + Skill Seekers Architecture](../../../assets/github-ai-radar-2026-12-07-r6-r1070-nocobase-moli-qm-skillseekers.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业AI业务系统底座、多人协作Agent马具、按需渲染浏览器与技能编译器选型"] --> B{"当前团队最核心的工程落地诉求是什么？"}
    B -- "全员深度绑定M365/Dataverse，追求零自建服务器运维" --> C["选用云厂商托管 PaaS<br/>(Microsoft Copilot Studio + Power Platform + ACA)"]
    B -- "防止AI从零乱写权限/工作流导致架构漂移，需30+预置模块业务底座" --> D["选用 nocobase/nocobase<br/>(NocoBase Lic · ★25,161 · 30+生产构建块 + AGENTS.md + 内生业务Agent)"]
    B -- "无头浏览器默认免像素排版极速提语义树，仅按需开启视觉渲染" --> E["选用 lexmount/moli<br/>(Apache-2.0 · ★24,969 · Structure-First Rust浏览器 + CLI/CDP/BiDi)"]
    B -- "在自有云部署打通Slack与Web、按个人/频道隔离沙箱的常驻多人Agent" --> F["选用 yc-software/qm<br/>(MIT · ★16,482 · Postgres+Pi核心 + 作用域隔离沙箱/记忆/Cron + 技能晋升门禁)"]
    B -- "将18类异构文档/代码/视频一键编译为适配22个AI平台的标准技能包" --> G["选用 yusufkaraaslan/Skill_Seekers<br/>(MIT · ★15,426 · v3.9.0 · 40 MCP工具 + 3,900+单测 + 18源转22目标)"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph Compiler["1. 18 源异构技能编译层"]
        SS["yusufkaraaslan/Skill_Seekers (MIT · ★15.4k)<br/>18 类信源扫描 · 40 MCP 工具 · 导出 22 平台"]
    end

    subgraph TeamHarness["2. 多人 Slack/Web 协作马具层"]
        SS --> QM["yc-software/qm (MIT · ★16.4k)<br/>Postgres + Pi 循环 · 个人/频道隔离沙箱 · 技能晋升审批"]
    end

    subgraph Browser["3. 结构优先按需渲染浏览器层"]
        QM --> MOLI["lexmount/moli (Apache-2.0 · ★24.9k)<br/>semantic_tree_text 免排版提取 · --layout 按需截图/PDF"]
    end

    subgraph BizCore["4. 30+ 模块业务系统运行层"]
        QM --> NB["nocobase/nocobase (★25.1k · Node 24+)<br/>30+ 权限/审批/工作流积木 · AGENTS.md 防漂移 · 内生业务 Agent"]
        MOLI --> NB
    end
```

### 3.3 端到端技能编译、多人频道协同采集与受控业务系统交付时序图

```mermaid
sequenceDiagram
    participant Team as 业务与研发团队 (Slack / Web)
    participant Seek as yusufkaraaslan/Skill_Seekers (v3.9.0)
    participant Qm as yc-software/qm (Multiplayer Harness)
    participant Moli as lexmount/moli (Rust Browser)
    participant Noco as nocobase/nocobase (NocoBase Core)

    Team->>Seek: 1. 执行 skill-seekers scan 扫描内部代码库、OpenAPI 与 PDF 规范 (18 类信源)
    Seek-->>Qm: 2. 生成标准技能包，经管理员审批后晋升至 QM 组织级共享技能目录
    Team->>Qm: 3. 在 Slack 项目频道 @QM 触发竞品数据采集与内部审批应用构建任务
    Qm->>Moli: 4. 在频道独立沙箱内调用 moli fetch --dump semantic_tree_text 免像素排版高速抓取
    Qm->>Noco: 5. 遵循 NocoBase Core AGENTS.md 契约，在 30+ 预置权限/工作流模块上组装业务应用
    Noco-->>Team: 6. 发布带完整 RBAC 权限与审计日志的业务系统，由内生 Agent 7×24 值守运行
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `nocobase/nocobase` (`★ 25,161`) | `lexmount/moli` (`★ 24,969`) | `yc-software/qm` (`★ 16,482`) | `yusufkaraaslan/Skill_Seekers` (`★ 15,426`) | 云厂商托管 PaaS（Copilot Studio + Power Platform） | 裸写业务底座 + 商业群聊 Bot SaaS（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 内置 30+ 权限/工作流构建块与防漂移契约的 AI 业务系统底座 | “结构优先、像素按需”的轻量级 Rust 智能体无头浏览器 | 面向 Slack 与 Web 的多作用域隔离多人常驻智能体马具 | 支持 18 类信源转 22 个 AI/RAG 目标平台的技能编译器与 MCP | 云端全托管低代码业务应用与企业群聊智能体平台 | 每次从零让 AI 裸写权限代码 + 按席位采购闭源群聊 Bot |
| **核心量化指标** | **`★ 25,161`；`30+` 预置业务积木 + `AGENTS.md` 同步技能** | **`★ 24,969`；免排版语义树导出 + CLI/CDP/BiDi 四协议** | **`★ 16,482`（`2,038 forks`）；Postgres + `Pi` 多模型 + 独立沙箱** | **`★ 15,426`；`18` 源 ➔ `22` 目标 + `40` MCP 工具 + `3,900+` 单测** | 99.9% SLA、M365 原生集成、免基础设施运维 | 架构风格严重漂移、无头浏览器算力浪费、按席位费高昂 |
| **适用场景** | 用 AI 快速构建长期可维护的 CRM、ERP、审批与内部运营系统 | 高吞吐网页 Markdown/语义树抓取与按需视觉截图/PDF 留证 | 团队在 Slack 频道与 Web 端共享智能体、定时巡检与内部微应用 | 将企业存量文档、代码库、PDF/PPT/视频批量转化为跨平台 Skill | 全面标准化在微软 M365 生态的企业部门级应用 | 缺乏统一底座约束、各项目各自为战的传统开发团队 |
| **开源协议** | `NocoBase License` | `Apache-2.0` | `MIT` | `MIT` | 商业云服务（按席位/消息计费） | 闭源商业 SaaS |
| **月度 TCO（45 人团队）** | **四件套合建仅 `$300.00/月`**（`$60.00` Postgres/节点 + `2.40h` 维护） | 同左（免像素排版极省 CPU/内存） | 同左（自有云部署零席位税） | 同左（一次编译导出 22 平台免重复劳动） | **`$2,550.00/月`**（`$1,750.00` 云订阅 + `8.0h` 运维） | **`$9,800.00/月`**（`$5,500.00` SaaS/VM + `43.0h` 重构返工） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：本轮四个仓库的 Star、Fork、语言与许可证元数据均通过 GitHub REST API 实时核验（`nocobase/nocobase` `★ 25,161`、`lexmount/moli` `★ 24,969`、`yc-software/qm` `★ 16,482`、`yusufkaraaslan/Skill_Seekers` `★ 15,426`）；`stars_today` 严格标注为 **`not_measured`**。
> - **上游公开报告指标（`anonymized_reported`, `independently_reproduced=false`）**：`nocobase/nocobase` 的 `30+` 预置构建块、`lexmount/moli` 的按需 `--layout` 与四协议支持、`yc-software/qm` 的 Postgres + `Pi` 作用域沙箱架构、以及 `yusufkaraaslan/Skill_Seekers`（`v3.9.0`）的 `18` 类信源、`22` 个导出目标、`40` 个 MCP 工具与 `3,900+` 通过测试均引自各项目官方文档。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **45 人企业 AI 业务系统与团队协作工程组织**（全载工程时薪 `$100.00/h`）月度 TCO 对比由闭合参数方程计算得出，并由 `tests/radar-integration.cjs` 自动校验：

| 方案路径 | 月度商业团队 Bot 席位与云浏览器主机费 | 月度权限/工作流架构漂移重构与手工写 Skill 工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：AI 裸写权限/工作流底座 + 商业按席位团队 Bot SaaS** | `$5,500.00` | `43.0h` | `$4,300.00` | **`$9,800.00`** | `$117,600.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管 PaaS (`Copilot Studio + Power Platform`)** | `$1,750.00` | `8.0h` | `$800.00` | **`$2,550.00`** | `$30,600.00` | `-$7,250.00/月` (`-73.98%`) |
| **Path C：开源四件套 (`nocobase` + `moli` + `yc-software/qm` + `Skill_Seekers`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,500.00/月` (`-96.94%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【`NocoBase Core` 许可证与 30+ 模块复用审计】** 在引入 `nocobase/nocobase` 构建内部业务系统前，是否已核对其自定义 `NocoBase License` 商业条款（内部使用 vs 对外商业白标分发），并强制编码智能体复用其预置的 30+ 权限与审批模块而非从零手写？
- [ ] **【`Moli` 默认免像素排版策略】** 在配置 `lexmount/moli` 抓取任务时，是否已将默认命令设为免排版的 `--dump semantic_tree_text` 或 `--dump markdown`，仅在确需视觉截图或 PDF 归档时才开启 `--layout`？
- [ ] **【`YC QM` 个人与频道作用域权限隔离】** 在企业自有云部署 `yc-software/qm` 对接 Slack 时，是否已严格隔离个人 Scope 与公共频道 Scope 的 Keychain 凭据，并启用管理员对全组织共享 Skill 的晋升审批？
- [ ] **【`Skill_Seekers` 18 源自动化编译流水线】** 是否已将 `yusufkaraaslan/Skill_Seekers`（`v3.9.0`）接入文档与代码库 CI，当 OpenAPI 或架构文档更新时自动重新打包分发至团队使用的全部 AI 编程助手？

# 官方 `agy acp` 协议 OpenCode 桥、Gemini Web 零 API 费终端 CLI、文件夹即智能体的单二进制 Rust 框架与五平台网页 AI 闭环路由器选型指南：`opencode-antigravity-acp` vs `gemini-web-bridge-cli` vs `egin` vs `Web-AI-Router` vs Azure APIM & Foundry（2026-12-01 Night Round 23 · R967）

> **文风标杆**：严格对标 `ib-vs-ethernet-roce-selection-faq.md`，以通俗问答、Mermaid 选型树/集成架构/时序图、横向选型矩阵、闭式 TCO 演算与架构师 Checklist，一次讲透 **通过 Google 官方本地 `agy acp --stdio` 协议在 OpenCode 中合规复用 Antigravity 订阅模型的插件（`system1970/opencode-antigravity-acp`）、不扒 Cookie 将 Gemini Web 变为带 `/goal` 自循环与 `127.0.0.1` OpenAI 适配器的本地终端 CLI（`Krittof/gemini-web-bridge-cli`）、把文件夹直接作为持久化后端智能体并用单 Rust 二进制运行/评测/压测的框架（`zaidmukaddam/egin`）与汇聚 5 大浏览器网页 AI 实现“规划 ➔ 本地执行 ➔ 自动验收”闭环的零依赖路由器（`wanghuayu666/Web-AI-Router`）** 的企业落地边界与云服务取舍。

![2026-12-01 R23 R967 Architecture & TCO Summary](../../../assets/github-ai-radar-2026-12-01-r23-r967-opencodeacp-geminiwebcli-egin-webairouter.svg)

---

## 📌 一、核心结论速览（选型一句话结论）

1. **如果你在 OpenCode Desktop 或 CLI 中开发，希望直接使用已订阅的 Google Antigravity 模型（如 Gemini 4 Hydrogen），且要求严格遵守官方架构——仅调用 Google 官方安装在本地的 `agy acp --stdio --process-per-session` 协议服务（绝不提取 OAuth Token、绝不伪造私有 HTTP Header）**：选 **`system1970/opencode-antigravity-acp`**（12 天 `47★`、`4★/d`、`11 forks`，`MIT`，TypeScript）。它支持默认 Code Mode、纯文本跨模型无缝切换、MCP 工具与 `AGENTS.md`。
2. **如果个人开发者或原型工程师已订购 Gemini Web (`gemini.google.com/app`)，想在 Windows 10/11 或 macOS 终端里零 API 账单使用带 `/goal` 自主循环、Task 模式、思考轨迹展示、可插拔 MCP 连接器与 `127.0.0.1` OpenAI 本地接口的现代 CLI（通过无感后台浏览器驱动，绝非扒取 Cookie 的逆向反代）**：选 **`Krittof/gemini-web-bridge-cli`**（3 天 `47★`、`16★/d`、`14 forks`，`MIT`，Python 3.10+）。
3. **如果后端与平台团队厌倦了动辄几十个 Python 包依赖的脆弱智能体框架，希望“一个智能体就是一个普通文件夹（配置 + 提示词 + 工具定义）”，用一个编译好的 Rust 单二进制文件直接完成初始化（`research`/`ops`/`support`/`marketing`/`web` 模板）、运行、HTTP 服务化、评测与基准压测，并可热插拔 6 大搜索源与 6 大微虚拟机沙箱**：选 **`zaidmukaddam/egin`**（7 天 `47★`、`7★/d`，`MIT`，Rust）。若需云原生全托管多租户企业 Agent 与 Entra RBAC 集成，选 **Microsoft Foundry Agent Service + Azure API Management**。
4. **如果个人或小团队在浏览器里同时登录了 Gemini、ChatGPT、Claude、Grok 与 DeepSeek 五大网页端，希望用一个纯 Python 标准库（`asyncio` + SQLite，零第三方依赖）的本地控制台把它们串联成“网页大模型规划决策 ➔ 本地 Agent 落地执行 ➔ 网页大模型自动验收”的闭环**：选 **`wanghuayu666/Web-AI-Router`（及独立桌面版 `LycheePro`）**（5 天 `56★`、`11★/d`，`MIT`，数据 100% 留存本机 `~/.webai-router/`）。
5. **闭式 FinOps 结论（月度 10,000 次 OpenCode 跨模型切换、终端 `/goal` 自循环、后端持久化 Agent 评测运行与五平台规划-执行-验收工作流 = 100 批次）**：
   - **Path A（在已有订阅外重复支付高额按量 API 账单 + 臃肿 Python 容器集群运维 + 商业多模型路由 SaaS）**：`$5,060.00/月` 固定底座 + `$4,140.00/月` 按量计费 = **`$9,200.00/月`**；
   - **Path B（Azure API Management AI Gateway + Microsoft Foundry Durable Agents + Azure Container Apps + GitHub Copilot）**：`$2,250.00/月` 底座 + `$1,170.00/月` 用量 = **`$3,420.00/月`**（较 Path A 节省 **62.83%**，具备生产级高并发 SLA、统一审计与企业合规背书）；
   - **Path C（自建开源组合：`opencode-antigravity-acp` + `gemini-web-bridge-cli` + `egin` + `Web-AI-Router`）**：`$60.00/月` 极简 Rust 单二进制宿主与本地存储底座 + `$230.00/月` 按需搜索/沙箱耗材 = **`$290.00/月`**（较 Path A 每月净省 **`$8,910.00`**，降幅 **96.85%**；`independently_reproduced: false`，`latency_ms: "not_measured"`）。

---

## 🎯 二、客户与架构师灵魂拷问 Q&A（大白话穿刺）

### Q1：为什么市面上一堆“白嫖反代脚本”经常导致封号，而 `opencode-antigravity-acp` 与 `gemini-web-bridge-cli` 却能赢得架构师关注？同时什么时候必须切回企业级云 API？
- **大白话拆解**：
  - **官方协议与真实浏览器驱动 vs 伪造协议反代**：很多黑灰产网关通过抓包扒取 OAuth Token 或 Cookie、伪造客户端 User-Agent 头去重放私有接口，极易触发上游风控。相反，`opencode-antigravity-acp` **只调用 Google 官方安装在本地机器上的 `agy acp --stdio --process-per-session` 标准进程**，通过纯文本上下文交接实现 OpenCode 内的跨模型切换；而 `gemini-web-bridge-cli` 与 `Web-AI-Router` 则通过本机受控浏览器会话完成个人交互。
  - **清晰的架构选型分水岭**：
    - **个人研发、本地原型探索与单兵提效**：使用 `opencode-antigravity-acp`、`gemini-web-bridge-cli` 或 `Web-AI-Router` 复用本人合法订阅，只绑定 `127.0.0.1` 本机回环；
    - **企业面向外部客户的生产应用、高并发微服务与多租户系统**：**绝对不能**用网页端桥接器承接生产流量！生产后端应当采用 **`zaidmukaddam/egin`**（单 Rust 二进制连接官方 OpenAI / Claude / Gemini / Amazon Bedrock API 与 Firecrawl / microsandbox）或直接部署在 **Azure API Management + Microsoft Foundry** 上。

### Q2：为什么说 `zaidmukaddam/egin` 的“Filesystem-First（文件夹即智能体 + 单 Rust 二进制）”代表了后端 Agent 工程化的重要趋势？
- **痛点对比**：
  - 传统 Python Agent 框架往项目里塞入上百个依赖包，写个客服或运维 Agent 要继承一堆复杂基类，换个搜索源（从 Brave 换到 Firecrawl）或换个代码沙箱（从 Docker 换到 E2B / Daytona / microsandbox）要改半天代码，而且没有内置基准评测器。
  - 在 `egin` 中，**一个 Agent 就是一个干净的文件夹**（支持 `basic`、`research`、`ops`、`support`、`marketing`、`web` 六大工程模板一键初始化）。编译出的单个 Rust 二进制文件同时内置了运行器（`run`）、服务端（`serve`）、评测器（`eval`）与跑分器（`benchmark`），底层模型、搜索源与微虚拟机沙箱全部配置化即插即用，内存占用极低且天然适合放进 Git 仓库做版本控制与 CI 回归测试。

### Q3：这套方案在落地时有哪些必须遵守的红线？
1. **严禁将个人订阅桥接工具暴露至公网或多人工位共享**：`opencode-antigravity-acp`、`gemini-web-bridge-cli`（`127.0.0.1` 适配器）与 `Web-AI-Router` 仅限开发者本人在单机合法使用，严禁将其端口映射到公网或作为团队共享 API 池使用。
2. **`egin` 生产工具执行的沙箱隔离**：当使用 `egin` 运行 `ops` 或 `web` 模板执行外部命令时，生产环境务必将其沙箱后端配置为 `microsandbox`（每会话独立 microVM）、`E2B` 或 `Daytona`，切勿在生产服务器上直接使用无隔离的 `host` 模式。

---

## 🧭 三、直观可视化图解（Mermaid 选型决策树 + 企业集成架构图 + 业务流时序图）

### 3.1 选型决策树（Decision Tree）

```mermaid
flowchart TD
    A["企业与开发者模型路由、终端桥接与持久化后端 Agent 选型"] --> B{"使用场景是个人本地研发还是企业生产服务？"}
    B -->|"1. 个人本地研发：在 OpenCode 中使用 Antigravity 订阅"| C{"是否要求 100% 走官方本地 agy acp 协议？"}
    C -->|"是：零 Token 提取 + Code Mode + 跨模型纯文本交接"| C1["选 system1970/opencode-antigravity-acp (MIT)"]
    C -->|"否：企业多租户统一网关"| C2["选 Azure API Management AI Gateway"]

    B -->|"2. 个人本地研发：将网页版大模型用于终端与多 Agent 闭环"| D{"偏好单终端 CLI 还是五平台规划-执行-验收控制台？"}
    D -->|"带 /goal 自循环 + 思考轨迹 + 127.0.0.1 接口的 Gemini CLI"| D1["选 Krittof/gemini-web-bridge-cli (MIT)"]
    D -->|"聚合 Gemini/GPT/Claude/Grok/DeepSeek 规划与自动验收"| D2["选 wanghuayu666/Web-AI-Router (纯 Python 标准库)"]

    B -->|"3. 企业生产后端：构建可评测、可插拔沙箱的持久化 Agent 服务"| E{" 선호架构形态？"}
    E -->|"文件夹即 Agent + 单 Rust 二进制 (内置 run/serve/eval/bench)"| E1["选 zaidmukaddam/egin (6大搜索源 + 6大微虚拟机沙箱)"]
    E -->|"云原生全托管多智能体 PaaS"| E2["选 Microsoft Foundry Agent Service"]
```

### 3.2 企业端到端集成参考架构图（Enterprise Reference Architecture）

```mermaid
flowchart LR
    subgraph LocalDev["个人研发终端层 (严格绑定 127.0.0.1 本机)"]
        OC["OpenCode + opencode-antigravity-acp<br/>(官方 agy acp --stdio · Code Mode)"]
        GCLI["gemini-web-bridge-cli<br/>(/goal 自循环 · 思考轨迹 · MCP 连接器)"]
        WAR["Web-AI-Router 本地控制台<br/>(五平台网页 AI 规划 ➔ 本地执行 ➔ 自动验收)"]
    end

    subgraph ProdBackend["企业生产持久化 Agent 服务层 (zaidmukaddam/egin)"]
        DIR["Agent 文件夹声明<br/>(research / ops / support / marketing / web)"]
        BIN["egin 单 Rust 二进制引擎<br/>(run · serve · eval · benchmark)"]
        DIR --> BIN
    end

    subgraph PluggableInfra["可插拔生产模型、检索与硬件沙箱底座"]
        LLM["官方生产 API<br/>(Azure OpenAI / Claude / Gemini / Bedrock)"]
        SRCH["6 大检索适配器<br/>(Firecrawl / Brave / SearXNG / You.com)"]
        SBX["6 大隔离沙箱<br/>(microsandbox microVM / E2B / Daytona)"]
    end

    OC -->|"研发并提交 Agent 文件夹"| DIR
    GCLI -->|"本地原型验证"| DIR
    WAR -->|"多模型交叉验收"| DIR
    BIN --> LLM
    BIN --> SRCH
    BIN --> SBX
```

### 3.3 业务全链路时序图（Sequence Diagram）

```mermaid
sequenceDiagram
    autonumber
    actor Dev as 解决方案架构师 / 研发工程师
    participant WAR as Web-AI-Router (本地五平台控制台)
    participant OC as OpenCode + opencode-antigravity-acp
    participant Egin as egin (单 Rust 二进制后端)
    participant Sbx as microsandbox / Firecrawl

    Dev->>WAR: 在本地控制台发起：“设计并实现企业知识巡检与运维排障 Agent”
    WAR->>WAR: 调度浏览器端 Claude 与 Gemini 交叉规划架构并输出验收标准
    Dev->>OC: 在 OpenCode 中通过官方 agy acp --stdio 驱动模型编写 egin 文件夹配置
    OC->>Egin: 执行 egin init ops-agent --template ops 并编写工具契约
    Dev->>Egin: 运行 egin eval & egin benchmark 执行离线基准评测
    Egin->>Sbx: 在每会话独立 microVM (microsandbox) 与 Firecrawl 检索下完成安全验证
    Egin-->>WAR: 将评测报告回传 Web-AI-Router 完成自动验收并打包单二进制容器上线
```

---

## 📊 四、同类开源与商业云服务横向选型决策矩阵

| 维度 | `system1970/opencode-antigravity-acp` | `Krittof/gemini-web-bridge-cli` | `zaidmukaddam/egin` | `wanghuayu666/Web-AI-Router` | 同赛道开源竞品（抓包逆向反代 / 重型 Python Agent 框架 / 手动切浏览器标签） | 商业/云托管 PaaS（Azure APIM + Microsoft Foundry + 商业多模型聚合云） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心定位** | 通过 Google 官方 `agy acp` 协议在 OpenCode 中使用 Antigravity 模型的插件 | 将 Gemini Web 转为带 `/goal` 循环与本地 `127.0.0.1` 接口的终端 CLI | “文件夹即 Agent”、单 Rust 二进制包揽运行/服务/评测/压测的后端框架 | 聚合 5 大网页 AI 实现“规划 ➔ 本地执行 ➔ 自动验收”的零依赖路由器 | 易封号的伪造 Header 脚本、依赖臃肿的 Python 框架或人肉复制粘贴 | 企业级全托管 API 网关与云原生多智能体 PaaS |
| **适用场景** | OpenCode 开发者合规复用本机已登录的 Antigravity 订阅模型与 Code Mode | 个人开发者在终端零 API 费运行多步任务循环与本地 MCP 工具 | 企业生产环境构建高吞吐、易版本控制、内置评测与微虚拟机隔离的后端 Agent | 本地一站式调度 Gemini/ChatGPT/Claude/Grok/DeepSeek 协同规划与验收 | 短期玩具实验 | 面向外部客户的高并发生产系统、金融政企合规与全组织配额治理 |
| **核心差异化亮点** | 零 OAuth 窃取、零私有接口重放，纯调官方 `agy acp --stdio` 进程 | 无感后台浏览器驱动（非逆向反代）、内置 `/goal` 循环与思考轨迹展示 | 单 Rust 二进制、6 大行业模板、可插拔 6 大搜索源与 6 大微虚拟机沙箱 | 纯 Python 标准库（`asyncio`+SQLite）零第三方依赖，数据 100% 留存本机 | 缺少官方 ACP 协议合规性、缺乏内置评测器或存在第三方云中转泄密风险 | 99.99% SLA、Entra ID 统一认证、内容安全护栏与商业赔付保障 |
| **集成成本** | 极低（npm 一键安装至 OpenCode） | 极低（Python 3.10+ 安装即用，暴露 `127.0.0.1` 本地接口） | 极低（`egin init <name> --template research` 秒级生成完整目录） | 极低（零依赖脚本或直接下载 `LycheePro` 桌面安装包） | 中~高 | 低（标准 Azure 订阅与 SDK 接入） |
| **运维复杂度** | 极低（跟随官方 `agy` 进程生命周期） | 极低（本机单用户守护） | 极低（单个静态编译 Rust 二进制 + 纯文本目录） | 极低（本地 `~/.webai-router/` SQLite 自动持久化） | 高（Python 虚拟环境冲突与容器镜像臃肿） | 极低（全托管云服务） |
| **开源协议** | `MIT` | `MIT` | `MIT` | `MIT` | `MIT` / `Apache-2.0` | 商业专有订阅 / 按 Token 计费 |
| **月度 TCO（10k 次工作流）** | 归入组合总计 **`$290.00/月`** | 归入组合总计 **`$290.00/月`** | 归入组合总计 **`$290.00/月`** | 归入组合总计 **`$290.00/月`** | 约 `$580.00–$1,200.00/月`（含重型容器内存开销与重复 API 账单） | **Path A: `$9,200.00/月`** / **Path B (Azure): `$3,420.00/月`** |

---

## 🧪 五、应用落地定量收益 / 闭式 TCO 对比与 7-Card 报告映射

### 5.1 基准负载假设（10,000 次/月 = 100 批次 × 100 次本地辅助研发与后端持久化 Agent 执行工作流）
- **业务规模**：40 人全栈研发与后端智能体工程团队，每月执行 **10,000 次** 混合工作流（含个人开发环境下的 OpenCode ACP 跨模型编码、终端 `/goal` 原型探索、多浏览器网页 AI 交叉验收、以及生产测试环境下的 `egin` 单二进制 Agent 评测与沙箱执行，折合 `100` 个标准批次）。
- **数据溯源声明**：仓库元数据全部来自 `2026-12-01` GitHub API 实测抓取（见 `evidence/trending-daily-2026-12-01-audit.json`）；端到端推理延迟统一标注为 `latency_ms: "not_measured"`，`independently_reproduced: false`。

| 成本项 / 路径 | Path A：重复按量 API 账单 + 重型 Python 容器集群 + 商业多模型路由 SaaS | Path B：Azure 企业级托管架构（Azure APIM AI Gateway + Microsoft Foundry Durable Agents + ACA + Copilot） | Path C：自建开源工作台（`opencode-antigravity-acp` + `gemini-web-bridge-cli` + `egin` + `Web-AI-Router`） |
| :--- | :--- | :--- | :--- |
| **月度固定底座成本（Fixed Base）** | **`$5,060.00 / 月`**（商业路由平台 `$1,460` + 重型多容器常驻内存主机池 `$1,800` + 重复开发席位订阅 `$1,800`） | **`$2,250.00 / 月`**（APIM Standard v2 + Foundry 基础池 + GitHub Copilot 席位） | **`$60.00 / 月`**（`egin` 极轻量单 Rust 二进制容器宿主与本地存储分摊） |
| **每 100 次工作流边际成本（Marginal / 100 runs）** | **`$41.40 / 100 次`**（研发阶段全额按量 API 账单 + 商业路由器按次抽成） | **`$11.70 / 100 次`**（Foundry 批处理推理 + ACA 按秒弹性算力） | **`$2.30 / 100 次`**（本地原型复用已有合法订阅零额外 API 费 + 生产 `egin` 精简沙箱调用） |
| **10,000 次/月（100 批次）变动成本** | **`$4,140.00 / 月`**（`100 × $41.40`） | **`$1,170.00 / 月`**（`100 × $11.70`） | **`$230.00 / 月`**（`100 × $2.30`） |
| **月度总拥有成本（Total Monthly TCO）** | **`$9,200.00 / 月`**（基准 Baseline） | **`$3,420.00 / 月`**（较 Path A 节省 `$5,780.00/月`，**-62.83%**） | **`$290.00 / 月`**（较 Path A 节省 **`$8,910.00/月`**，**-96.85%**） |

---

## 🛠️ 六、企业引入与架构评审 Checklist

- [ ] **【官方 ACP 边界与 ToS 合规】确认 `opencode-antigravity-acp` 仅连接本机官方 `agy acp --stdio` 进程**：严禁使用任何提取 OAuth Token 或重放私有 HTTP 接口的第三方魔改插件。
- [ ] **【本机回环锁定】确保 `gemini-web-bridge-cli` 与 `Web-AI-Router` 严格监听 `127.0.0.1`**：个人网页端辅助工具仅限开发者本机单人原型与规划验收使用，严禁对公网开放端口或用于多租户商业中转。
- [ ] **【生产微服务切换官方 API 与隔离沙箱】在 `egin` 生产部署中绑定企业官方 API Key 与 `microsandbox`**：将 `egin` 文件夹配置纳入 Git 评审，生产环境统一路由至 **Azure OpenAI / Amazon Bedrock / Claude API**，并将工具沙箱设为每会话独立 microVM（`microsandbox` / `E2B` / `Daytona`）。
- [ ] **【上线前自动化基准】在 CI 中运行 `egin eval` 与 `egin benchmark`**：每次修改 Agent 提示词或搜索插件后，必须通过 `egin` 内置评测器验证准确率与成本回归。

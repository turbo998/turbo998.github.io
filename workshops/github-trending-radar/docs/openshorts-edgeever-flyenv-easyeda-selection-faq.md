# 开源无水印 9:16 智能竖屏切片与 MCP 平台（`mutonby/openshorts`）、Cloudflare/Docker 免费全端同步富媒体笔记 MCP（`tianma-if/edgeever`）、原生多语言本地开发环境与 MCP（`xpf0000/FlyEnv`）及嘉立创 EDA Pro 原理图/PCB 自动检查 Agent（`zhoushoujianwork/easyeda-agent`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 2026-12-06 Night Round 19 / 累计第 1,039 轮 `R1039`）
> **覆盖项目**：[`mutonby/openshorts`](https://github.com/mutonby/openshorts)（总星 **`★ 10,312`**、`2,195 forks`、`MIT`、Python：开源 OpusClip / Vizard / Klap 平替，支持 Docker 免费无水印自托管，内置 **Clip Generator、AI Shorts［UGC 数字人视频］与 YouTube Studio** 三大工具及 **API + MCP Server**，能自动识别单人人脸追踪裁切与双人上下分屏［字幕精准压在分屏接缝处不挡脸］）· [`tianma-if/edgeever`](https://github.com/tianma-if/edgeever)（总星 **`★ 4,064`**、`2,105 forks`、`AGPL-3.0`、TypeScript：面向 Evernote / Obsidian 平替的 AI 原生富媒体知识库，支持表格、白板、思维导图、架构图、海报、网页剪藏与 **MCP Server**，可在 **Cloudflare 或 Docker** 上 100% 免费自托管并全平台实时同步）· [`xpf0000/FlyEnv`](https://github.com/xpf0000/FlyEnv)（总星 **`★ 3,403`**、`406 forks`、`BSD-3-Clause`、TypeScript：横跨 Windows、macOS 与 Linux 的原生本地全栈开发环境［XAMPP / Laragon / Laravel Herd 现代平替］，一键管理 PHP/Node.js/Python/Java/Go、数据库、Web 服务器、本地 HTTPS 与 Startup Groups，并通过 **MCP** 向编码智能体开放本机环境）· [`zhoushoujianwork/easyeda-agent`](https://github.com/zhoushoujianwork/easyeda-agent)（总星 **`★ 1,434`**、`155 forks`、Go：嘉立创 EDA 专业版［EasyEDA Pro］开源 AI 自动化层，提供 **CLI / Agent Skill / MCP** 与 **EdaDesk Desktop**，通过官方 `eda.*` API 读写原理图与 PCB，并在写入前后自动校验器件身份、引脚网络、几何与 DRC）
> **核心场景**：企业在推进长视频自动宣发切片、跨端知识沉淀、本地多栈开发环境标准化与硬件原理图/PCB 自动化设计时，常遭遇四大痛点：**① 商业 AI 视频切片 SaaS（OpusClip/Vizard）按分钟计费昂贵、免费版强加水印且不支持私有化部署与 MCP 调用；② 团队知识散落在多套高价 SaaS 笔记与白板工具中，缺乏统一的免费 Cloudflare/Docker 自托管与 MCP 接入；③ 研发本地配环境繁琐，编码 Agent 无法通过标准 MCP 安全读取本机多版本运行时、数据库与反向代理状态；④ 硬件工程师在嘉立创 EDA Pro 中画原理图和查 PCB DRC 耗费大量人工核对引脚时间**。本文给出四层集成架构、横向选型矩阵与 40 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要一套开源无水印、支持 Docker 自托管与 MCP 调用的 AI 长视频转 9:16 爆款竖屏短视频工作台（自动处理单人追脸与双人上下分屏且字幕压接缝不挡脸）** ➔ 选 **[`mutonby/openshorts`](https://github.com/mutonby/openshorts)（`★ 10,312`，`2,195 forks`，`MIT`）**。
   - **通俗原理**：把 1 小时播客或产品发布会丢进去，AI 自动挑出高光片段；画面里有两个人时自动上下叠放并把字幕放在中间接缝处，切回单人镜头时自动切回人脸居中追踪，彻底省去商业 OpusClip 按时长付费与去水印限制。
2. **需要一套可 100% 免费跑在自有 Cloudflare 或 Docker 上的 Evernote/Obsidian 级全端同步 AI 笔记（原生内置表格、白板、思维导图、架构图、海报、网页剪藏与 MCP Server）** ➔ 选 **[`tianma-if/edgeever`](https://github.com/tianma-if/edgeever)（`★ 4,064`，`2,105 forks`，`AGPL-3.0`）**。
   - **通俗原理**：把富文本、白板、思维导图、图文海报生成和 MCP 接口整合进同一个轻量工作台，既能用 Cloudflare 免费额度零服务器成本跑起来，又能让外部 Agent 直接读写知识库。
3. **需要在 Windows / macOS / Linux 本机免容器开销地按项目切换 PHP、Node.js、Python、Java、Go、数据库与本地 HTTPS，并通过 MCP 让编码智能体直接操控本机服务** ➔ 选 **[`xpf0000/FlyEnv`](https://github.com/xpf0000/FlyEnv)（`★ 3,403`，`406 forks`，`BSD-3-Clause`）**。
   - **通俗原理**：一个项目绑定一套专属运行时版本、数据库、本地域名与 Startup Group 一键启停，并通过内置 MCP 让 Claude Code / Codex / Cursor 清楚知道本机装了哪些服务、端口在哪。
4. **需要让 AI 智能体直接通过官方 `eda.*` API 操控嘉立创 EDA 专业版（EasyEDA Pro），完成从芯片数据手册、原理图绘制到 PCB 布局布线与 DRC 规则前后端校验** ➔ 选 **[`zhoushoujianwork/easyeda-agent`](https://github.com/zhoushoujianwork/easyeda-agent)（`★ 1,434`，`155 forks`）**。
   - **通俗原理**：支持 CLI / Agent Skill / MCP 三种标准接入模式（并配套 EdaDesk 桌面端），每次写入原理图或 PCB 前后都会强制核对元器件型号、引脚网络（Pin Nets）、几何尺寸、DRC 设计规则与保存状态，杜绝 AI 瞎连飞线。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源视频切片、边缘知识库、原生本地环境与硬件 EDA 自动化四件套（Path C）vs 云厂商托管方案（Azure AI Video Indexer + Notion AI + GitHub Codespaces，Path B）vs 商业 OpusClip + 商业笔记 SaaS + 手工 EDA 检查（Path A）怎么选？

- **四层开源内容生产、全端知识沉淀、本地全栈环境与硬件 EDA 架构（Path C）**：
  1. **原生多语言本地开发环境与 MCP 层 ➔ `xpf0000/FlyEnv`**：在开发者本机统一编排 PHP/Node/Python/Java/Go、数据库与本地 HTTPS，并通过 MCP 暴露给编码 Agent。
  2. **嘉立创 EDA Pro 原理图与 PCB 自动化层 ➔ `zhoushoujianwork/easyeda-agent`**：通过 CLI/Skill/MCP 调用官方 `eda.*` API 执行电路设计与写入前后 DRC/引脚网络双重校验。
  3. **Cloudflare/Docker 全端同步富媒体知识库与 MCP 层 ➔ `tianma-if/edgeever`**：沉淀技术文档、白板、思维导图与网页剪藏，对外提供统一知识 MCP。
  4. **开源无水印 9:16 竖屏视频高光切片与配音 MCP 层 ➔ `mutonby/openshorts`**：将长视频自动裁切为单/双人自适应竖屏短视频并生成字幕与多语配音。
- **何时选云厂商托管方案（Path B）？**
  - 若企业完全采用云端容器开发（GitHub Codespaces）且仅需标准媒资检索（Azure AI Video Indexer），首选 **Codespaces + Azure Video Indexer + Notion AI**（40 人团队月均 TCO 约 `$2,400.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当团队需要**免除按分钟计费的商业视频切片水印、在自有 Cloudflare/Docker 上零月租托管全端同步知识库、在本机原生秒起多语言环境并通过 MCP 驱动嘉立创 EDA Pro 自动画板查错**时，Path C 可将 40 人团队月度总成本从商业 SaaS 与手工排障（Path A）的 `$9,400.00/月` 降至 **`$290.00/月`**（净省 **`$9,110.00/月`**，降幅 **`96.91%`**）。

### Q2：如何将这四个项目串成“软硬件研发 + 知识沉淀 + 视频宣发”全链路闭环？

1. **第一步：软件与硬件研发环境标准化（`FlyEnv` + `easyeda-agent`）**：
   - 软件工程师用 `FlyEnv` 的 Startup Groups 一键拉起项目所需的 Node.js/Python/Go、数据库与本地 HTTPS 并接入编码 Agent MCP；硬件工程师将 `easyeda-agent`（CLI/Skill/MCP）挂载到 Claude Code 或 Codex，读取数据手册自动绘制原理图并执行 DRC 闭环校验。
2. **第二步：项目文档、架构图与白板沉淀至 `EdgeEver`**：
   - 软硬件研发过程中的设计表格、思维导图、架构图与网页参考资料统一通过 `EdgeEver`（部署于自有 Cloudflare 或内网 Docker）实时同步，并通过 `EdgeEver MCP` 供全团队智能体检索。
3. **第三步：产品演示与技术分享长视频经 `OpenShorts` 自动切片分发**：
   - 将产品发布会或内部分享长视频送入自托管 `OpenShorts` Docker 容器，通过 MCP 自动识别高光时刻、智能切换单人追脸/双人上下分屏布局、压制字幕并产出 9:16 竖屏短视频。

### Q3：企业生产落地这四个项目有哪些红线与避坑指南？

- **架构师避坑红线**：
  1. **`easyeda-agent` 投板打样（Gerber 导出）前必须保留硬件工程师终审与 DRC 零报错门禁**：虽然 `zhoushoujianwork/easyeda-agent` 在写入前后会自动检查器件身份、引脚网络与 DRC，但在提交嘉立创 SMT 贴片或 PCB 打样前，必须由硬件工程师人工复核高压隔离、差分线阻抗与封装引脚方向；同时注意区分开源的 `easyeda-agent`（CLI/Skill/MCP）与独立专有软件 `EdaDesk Desktop`。
  2. **`FlyEnv` MCP 接口仅限绑定本机回环地址（`127.0.0.1`）**：`xpf0000/FlyEnv` 能够启停本机数据库、Web 服务器与修改本地站点配置，其 MCP Server 必须严格限制在开发者本机进程间通信，严禁暴露到局域网或公网。
  3. **开源许可证合规边界（`MIT` / `BSD-3-Clause` vs `AGPL-3.0`）**：`mutonby/openshorts`（`MIT`）与 `xpf0000/FlyEnv`（`BSD-3-Clause`）为宽松商业友好协议；`tianma-if/edgeever` 采用 `AGPL-3.0`，作为企业内部知识库自托管完全免费合规，若修改其源码并作为商业云笔记对外提供服务则需履行 `AGPL-3.0` 开源义务。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 19 (R1039) OpenShorts + EdgeEver + FlyEnv + EasyEDA-Agent Architecture](../../../assets/github-ai-radar-2026-12-06-r19-r1039-openshorts-edgeever-flyenv-easyeda.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业 9:16 视频高光切片、全端富媒体知识库、原生本地开发环境与硬件 EDA MCP 选型"] --> B{"当前研发、内容运营或硬件设计的核心痛点是什么？"}
    B -- "全云端容器开发 + 标准云视频检索" --> C["选用云厂商托管方案<br/>(GitHub Codespaces + Azure AI Video Indexer)"]
    B -- "商业 OpusClip 昂贵且带水印，需 MIT 开源自托管 9:16 智能单/双人追脸切片与 MCP" --> D["选用 mutonby/openshorts<br/>(MIT · ★10,312 · 2,195 Forks · 双人上下分屏接缝字幕 + AI Shorts + MCP)"]
    B -- "商业笔记/白板 SaaS 分散昂贵，需 Cloudflare/Docker 免费自托管全端同步富媒体笔记与 MCP" --> E["选用 tianma-if/edgeever<br/>(AGPL-3.0 · ★4,064 · 2,105 Forks · 表格/白板/导图/海报/剪藏 + MCP)"]
    B -- "Docker 本地开发笨重，需原生秒起 PHP/Node/Python/Java/Go/DB/HTTPS 并向 Agent 暴露 MCP" --> F["选用 xpf0000/FlyEnv<br/>(BSD-3-Clause · ★3,403 · 406 Forks · 跨三端原生本地环境 + Startup Groups + MCP)"]
    B -- "嘉立创 EDA Pro 画原理图与查 PCB DRC 费时，需 CLI/Skill/MCP 调用官方 eda.* API 自动设计校验" --> G["选用 zhoushoujianwork/easyeda-agent<br/>(★1,434 · 155 Forks · EasyEDA Pro 原理图/PCB 自动化 + 写入前后 DRC/引脚校验)"]
```

### 3.2 企业端到端软硬件协同研发、知识库与视频宣发参考架构图

```mermaid
flowchart LR
    subgraph DevEDA["1. 软硬件本地开发与 EDA 自动化层"]
        FE["xpf0000/FlyEnv (BSD-3-Clause · ★3.4k)<br/>PHP/Node/Python/Java/Go + DB + 本地 HTTPS + MCP"]
        EDA["zhoushoujianwork/easyeda-agent (★1.4k)<br/>EasyEDA Pro eda.* API · 原理图/PCB/引脚/DRC 双重校验 MCP"]
    end

    subgraph Knowledge["2. 全端富媒体知识沉淀层"]
        FE --> EE["tianma-if/edgeever (AGPL-3.0 · ★4.1k · 2.1k Forks)<br/>Cloudflare / Docker 自托管 · 白板/思维导图/表格/海报 + MCP"]
        EDA --> EE
    end

    subgraph MediaMCP["3. 9:16 竖屏短视频自动切片层"]
        EE --> OS["mutonby/openshorts (MIT · ★10.3k · 2.2k Forks)<br/>高光检测 · 单人追脸 / 双人上下叠放接缝字幕 · Docker + MCP"]
    end
```

### 3.3 软硬件联调、知识归档与高光竖屏视频自动生产时序图

```mermaid
sequenceDiagram
    participant Eng as 软硬件工程师 / 运营团队
    participant Fly as xpf0000/FlyEnv (本地多栈环境 MCP)
    participant Easy as zhoushoujianwork/easyeda-agent (EasyEDA Pro MCP)
    participant Edge as tianma-if/edgeever (Cloudflare/Docker 知识库 MCP)
    participant Shorts as mutonby/openshorts (Docker 竖屏切片 MCP)

    Eng->>Fly: 1. 软件轨：一键启动 Startup Group (Node/Python/DB/HTTPS) 并通过 MCP 联调后端接口
    Eng->>Easy: 2. 硬件轨：通过 easyeda-agent 读取芯片手册，调用 eda.* API 绘制原理图并完成 DRC 与引脚校验
    Fly->>Edge: 3. 将软硬件架构图、BOM 表格与接口文档实时同步至 EdgeEver 知识库
    Edge->>Shorts: 4. 运营轨：将产品演示长视频送入 OpenShorts MCP，自动完成双人分屏追踪、接缝字幕与 9:16 成片导出
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `mutonby/openshorts` (`★ 10,312`) | `tianma-if/edgeever` (`★ 4,064`) | `xpf0000/FlyEnv` (`★ 3,403`) | `zhoushoujianwork/easyeda-agent` (`★ 1,434`) | 云厂商托管方案（Azure Video Indexer + Codespaces） | 商业 OpusClip + 商业笔记 SaaS + 手工画板（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 开源无水印 9:16 竖屏视频高光切片、AI 数字人短片与 MCP 平台 | 支持 Cloudflare/Docker 免费自托管的 AI 富媒体笔记与 MCP | 跨三端原生多语言、数据库、Web 服务器本地环境与 MCP | 嘉立创 EDA 专业版（EasyEDA Pro）开源原理图/PCB 自动化 CLI/Skill/MCP | 云端视频媒资分析与托管云开发容器 | 按分钟收费视频剪辑 SaaS + 多套笔记订阅 + 手工 PCB 连线查错 |
| **核心量化亮点** | **`★ 10.3k / 2,195 forks`；单人追脸 + 双人上下叠放接缝字幕；无水印** | **`★ 4.1k / 2,105 forks`；融合表格/白板/导图/海报/剪藏 + MCP** | **`★ 3.4k / 406 forks`；免 Docker 原生管理 5+ 语言与本地 HTTPS + MCP** | **`★ 1.4k / 155 forks`；官方 `eda.*` API 写入前后器件/引脚/DRC 校验** | 免本地硬件维护，弹性云端扩容 | 视频按量计费昂贵、本地环境冲突频发、PCB 漏查飞线导致废板 |
| **适用场景** | 播客、技术峰会、产品演示长视频批量转 TikTok/Shorts/视频号竖屏 | 研发与产品团队在自有 Cloudflare/Docker 构建全端同步第二大脑 | 全栈开发者按项目隔离运行时版本并让编码 Agent 接管本地环境 | 嵌入式与物联网团队自动化完成嘉立创 EDA Pro 原理图与 PCB 规则检查 | 纯云端标准化软件研发与媒资归档 | 零散手工剪辑与传统纯手动硬件画板 |
| **开源协议** | `MIT` | `AGPL-3.0` | `BSD-3-Clause` | 源码公开（`easyeda-agent` 仓库；`EdaDesk` 为独立专有桌面端） | 商业云服务 | 闭源商业 SaaS |
| **月度 TCO（40 人团队）** | **四件套合建仅 `$290.00/月`**（`$58.00` 自建 GPU 切片容器与存储 + `2.32h` 维护） | 同左（Cloudflare 免费层或轻量 Docker 零许可费） | 同左（`BSD-3-Clause` 本机原生免费运行） | 同左（CLI/Skill/MCP 开源免费接入本地 Agent） | **`$2,400.00/月`**（`$1,620.00` 云端算力与席位 + `7.8h` 运维） | **`$9,400.00/月`**（`$5,250.00` 商业订阅 + `41.5h` 手工裁视频与查 PCB DRC） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：`mutonby/openshorts`（`★ 10,312`、`2,195 forks`、`MIT`）、`tianma-if/edgeever`（`★ 4,064`、`2,105 forks`、`AGPL-3.0`）、`xpf0000/FlyEnv`（`★ 3,403`、`406 forks`、`BSD-3-Clause`）与 `zhoushoujianwork/easyeda-agent`（`★ 1,434`、`155 forks`）元数据与 README 特性均通过 GitHub REST API 实测核验；由于四者来自 GitHub Search API 生态池，其 `stars_today` 严格标注为 **`not_measured`**。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **40 人企业软硬件协同研发、知识管理与内容自动化团队**（全载工程时薪 `$100.00/h`）月度 TCO 由闭合方程计算并由 `tests/radar-integration.cjs` 自动核验：

| 方案路径 | 月度商业视频切片 SaaS、企业笔记订阅与开发工具费 | 月度手工 9:16 抠像对字幕、环境排障与 PCB 引脚/DRC 核对工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：商业切片 SaaS (OpusClip) + 付费笔记 + 手工环境/PCB 核对** | `$5,250.00` | `41.5h` | `$4,150.00` | **`$9,400.00`** | `$112,800.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管方案 (`Azure Video Indexer + Notion AI + Codespaces`)** | `$1,620.00` | `7.8h` | `$780.00` | **`$2,400.00`** | `$28,800.00` | `-$7,000.00/月` (`-74.47%`) |
| **Path C：开源四件套 (`openshorts` + `edgeever` + `flyenv` + `easyeda-agent`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,110.00/月` (`-96.91%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【`OpenShorts` 肖像权与音视频版权合规审查】** 自托管部署 `mutonby/openshorts` 批量生成 9:16 竖屏切片或 AI Shorts 数字人视频时，是否已确认源视频具备商用改编授权并关闭未经授权的第三方社媒自动发帖？
- [ ] **【`EdgeEver` Cloudflare / Docker 数据备份策略】** 在 Cloudflare 或内网 Docker 部署 `tianma-if/edgeever` 承载团队核心技术文档与白板时，是否已配置每日定时快照备份？
- [ ] **【`FlyEnv` 本地 MCP 端口与凭据隔离】** 启用 `xpf0000/FlyEnv` 的 MCP 接口供编码智能体操控本地数据库与 Web 服务时，是否确保仅连接本地开发库而非生产数据库凭据？
- [ ] **【`easyeda-agent` 打样前硬件 DRC 与封装终审】** 使用 `zhoushoujianwork/easyeda-agent`（CLI/Skill/MCP）自动修改嘉立创 EDA Pro 原理图与 PCB 后，是否严格检查其写入后 DRC 报告并由硬件工程师完成 Gerber 导出前终审？
- [ ] **【开源协议区分】** 确认 `OpenShorts`（`MIT`）与 `FlyEnv`（`BSD-3-Clause`）可自由商用集成，`EdgeEver`（`AGPL-3.0`）仅用于内部自托管知识库，且区分开源 `easyeda-agent` 与独立专有 `EdaDesk Desktop`。

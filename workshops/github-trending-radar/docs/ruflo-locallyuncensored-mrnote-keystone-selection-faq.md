# 8.3 万星多智能体蜂群元马具（`ruvnet/ruflo`）、免 Docker 全合一本地 AI 桌面工作台（`PurpleDoubleD/locally-uncensored`）、无限画布五大编辑器 AI 办公套件（`mrnote-ai/MRNote`）及园区安防摄像头自然语言检索与 VLM 告警网关（`seeARMS/keystone`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 `2026-12-09` Night Round 3 / 累计第 1,111 轮 `R1111`）
> **覆盖项目**：[`ruvnet/ruflo`](https://github.com/ruvnet/ruflo)（今日日榜 **`#6`**、**`+470 ★ today`**、总星 **`★ 83,680`**、`9,878 forks`、`MIT`、TypeScript：专为 Claude Code 与 Codex 打造的开源智能体元马具 `Agent Meta-Harness`，支持通过 `npx ruflo` 一键部署多人智能体蜂群、协调自治工作流并完成跨模块并行编码与交叉验证）· [`PurpleDoubleD/locally-uncensored`](https://github.com/PurpleDoubleD/locally-uncensored)（今日日榜 **`#8`**、**`+463 ★ today`**、总星 **`★ 5,933`**、`924 forks`、`AGPL-3.0`、TypeScript：免 Docker、免命令行、免配置文件的全合一本地 AI 桌面工作台 `v3.1.6`，提供 Windows `setup.exe`、macOS Apple Silicon `.dmg`、Linux `.AppImage` 与 Android `.apk` 原生安装包，在一个窗口内集成离线对话 [8GB RAM 可跑]、**修改前强制先展示 Diff 的编码智能体** 以及本地生图/生视频 [6–12GB VRAM]）· [`mrnote-ai/MRNote`](https://github.com/mrnote-ai/MRNote)（Track B 新仓黑马、速率 **`168 ★/d`**、总星 **`★ 1,177`**、`122 forks`、`AGPL-3.0`、TypeScript：融合 Notion、Miro 与 Microsoft Office 的下一代 AI 无限画布办公套件，支持在同一张空间画布上同时展开并原地编辑 **文档 Docs、电子表格 Sheets、演示文稿 Slides、PDF 与代码 Code** 五大原生编辑器）· [`seeARMS/keystone`](https://github.com/seeARMS/keystone)（Track B 新仓黑马、速率 **`176 ★/d`**、总星 **`★ 1,407`**、`153 forks`、`Apache-2.0`、Python：面向 UniFi Protect 与第三方标准 RTSP 摄像头的开源虚拟 `AI Key` 与 `AI Port` 网关，免除采购数千美元的专有 AI 硬件盒子，利用本地 Ollama 或云端视觉大模型实现自然语言/以图搜视频 `Find Anything`、详尽语义事件描述、人脸与车牌识别及 Home Assistant 联动）
> **核心场景**：企业在赋能研发、综合办公与园区/门店物理运营时，常面临四大痛点：**① 单一编码智能体处理跨多微服务的大型重构时捉襟见肘，缺乏轻量级的蜂群任务拆解与协同元马具；② 非技术岗位员工想在本地安全使用大模型聊天、生图与轻量改代码，但被复杂的 Docker/Python 环境配置劝退；③ 产品与架构评审时需要在 Word、Excel、PPT、PDF、白板与代码窗口之间来回切换，上下文极度割裂；④ 企业园区与连锁门店已有数百路传统监控摄像头，想升级自然语言搜画面与智能告警却被厂商高昂的专有 AI 硬件盒子（单台数百至上千美元）绑架**。本文以 [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md) 为标杆，提供四层企业集成架构、横向选型矩阵与 40 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要在 Claude Code 与 Codex 之上快速拉起多角色智能体蜂群（Swarm），对复杂工程任务进行自动拆解、并行开发与合并核验** ➔ 选 **[`ruvnet/ruflo`](https://github.com/ruvnet/ruflo)（`+470 ★ today`，`★ 83,680`，`MIT`）**。
   - **通俗原理**：单个编码智能体就像单兵作战，遇到前后端+数据库+测试同时改的大需求容易顾此失彼。`ruflo` 作为拥有 `8.3 万星` 与近万 Fork 的元马具（Meta-Harness），通过一行 `npx ruflo` 把 Claude Code 和 Codex 组织成职责分明的自治小队，协同推进大型需求。
2. **需要为企业员工提供“零 Docker、零命令行、双击即装”的本地离线对话、生图/生视频与 Diff 先行编码工作台** ➔ 选 **[`PurpleDoubleD/locally-uncensored`](https://github.com/PurpleDoubleD/locally-uncensored)（`+463 ★ today`，`★ 5,933`，`AGPL-3.0`）**。
   - **通俗原理**：它把聊天、画图、做视频和写代码装进了一个开箱即用的桌面安装包（`v3.1.6`），普通 8GB 内存办公机就能离线跑对话，且其内置编码智能体坚持 **“先展示 Diff、人类确认后再落盘”** 的安全设计。
3. **需要在方案设计与跨部门评审中彻底消除“在白板、Word、Excel、PPT、PDF 和代码编辑器之间来回切窗口”的割裂感** ➔ 选 **[`mrnote-ai/MRNote`](https://github.com/mrnote-ai/MRNote)（`168 ★/d`，`★ 1,177`，`AGPL-3.0`）**。
   - **通俗原理**：传统白板只能贴截图，点开还要跳去外部软件。`MRNote` 让整套 PPT、Excel 表格、长文档、PDF 批注和代码块直接以活态（Live Editable）铺在同一张无限画布上，边画架构图边改表格与代码。
4. **需要让企业园区、仓库与门店现有的监控摄像头零硬件改装获得“大白话搜监控画面 + 视觉大模型详细告警描述”能力** ➔ 选 **[`seeARMS/keystone`](https://github.com/seeARMS/keystone)（`176 ★/d`，`★ 1,407`，`Apache-2.0`）**。
   - **通俗原理**：无需按摄像头路数购买昂贵的闭源硬件盒子。`keystone` 在企业本地服务器上模拟成虚拟 `AI Key` 和 `AI Port` 接入现有 NVR（支持 UniFi 及第三方摄像头），接上本地 Ollama 视觉模型后，保安或店长直接输入“过去一小时背双肩包的人”或“车道上的白色轿车”就能秒级定位录像并推送语义告警。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源四件套（Path C）vs 云厂商托管 PaaS（Azure AI Foundry + Microsoft 365 Copilot + Azure AI Vision，Path B）vs 商业多工具 SaaS + 专有 AI 硬件盒子（Path A）怎么选？

- **四层企业研发蜂群、零配置端侧工作台、空间画布办公与物理安防视觉参考架构（Path C）**：
  1. **多智能体研发蜂群编排层 ➔ `ruvnet/ruflo`**：在核心工程团队使用 `npx ruflo` 统一调度 Claude Code 与 Codex 蜂群，高效交付跨模块研发任务。
  2. **零配置全合一端侧生产力层 ➔ `PurpleDoubleD/locally-uncensored`**：为业务、设计与通用研发人员分发免 Docker 的本地桌面端，支持离线聊天、多模态创作与 Diff 先行代码修改。
  3. **五合一无限画布协同规划层 ➔ `mrnote-ai/MRNote`**：将需求文档（Docs）、测算表（Sheets）、汇报胶片（Slides）、参考规范（PDF）与原型代码（Code）汇聚在同一张空间画布。
  4. **物理园区与门店视觉语义层 ➔ `seeARMS/keystone`**：在边缘服务器运行 `keystone` 对接存量摄像头与本地 Ollama VLM，实现自然语言录像检索、人脸/车牌识别与智能告警。
- **何时优先选云厂商托管 PaaS（Path B）？**
  - 当企业全员重度依赖云端 SharePoint/OneDrive 实时多人合规协同，且需要将跨国分支机构视频流汇总至云端统一分析时，优先选 **Azure AI Foundry + Microsoft 365 Copilot + Azure AI Vision**（40 人团队月均 TCO 约 `$2,400.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当企业希望**在本地零席位费运行多智能体编码蜂群、为员工提供零配置离线多模态工作台、在同一无限画布内同屏编辑五大办公格式，并用一台本地边缘服务器为存量监控摄像头赋能 VLM 自然语言搜索**时，Path C 可将 40 人团队月度总成本从商业 SaaS + 专有硬件盒子方案（Path A）的 `$9,600.00/月` 压降至 **`$290.00/月`**（净省 **`$9,310.00/月`**，降幅 **`96.98%`**）。

### Q2：如何在企业环境中端到端集成这四个开源项目？

1. **第一步：用 `MRNote` 开展空间化方案共创，用 `ruflo` 执行多智能体并行开发**：
   - 架构师与产品经理在 `MRNote` 画布中同屏拉通 PRD 文档、TCO 表格与系统架构图；定稿后交由 `ruvnet/ruflo` 蜂群自动拆解子任务并驱动 Claude Code / Codex 并行实现。
2. **第二步：在员工桌面部署 `locally-uncensored` 处理日常离线多模态与代码微调**：
   - 员工直接安装 `Locally Uncensored v3.1.6`，在本地 GPU/CPU 上完成敏感文档问答、营销配图生成与带 Diff 预览的脚本编写。
3. **第三步：在园区/门店边缘节点部署 `keystone` 升级存量安防监控**：
   - 通过引导式安装脚本或 Home Assistant 插件部署 `seeARMS/keystone`，挂载本地 Ollama 视觉模型，开启 `Find Anything` 自然语言检索与车牌/人脸识别。

### Q3：企业引入这四个项目有哪些安全合规红线与避坑指南？

- **架构师避坑红线**：
  1. **严格管控 `locally-uncensored` 的“Optional LU Cloud”外呼开关与模型合规准入**：`PurpleDoubleD/locally-uncensored` 支持 100% 本地离线模式，但也内置了可选的付费云端 GPU 切换开关（`LU Cloud`）。企业内网部署时**必须在防火墙策略或企业构建版中禁用 `LU Cloud` 外连域名**，并由 IT 统一分发经过合规审查的企业标准 GGUF/扩散模型权重。
  2. **注意 `locally-uncensored` 与 `MRNote` 的 `AGPL-3.0` 许可证边界**：两者均采用 `AGPL-3.0` 协议，企业将其作为内部员工桌面工具或内网独立办公画布使用完全合规，但**切勿将其源码嵌入对外商业化闭源软件产品中**。
  3. **园区监控部署 `keystone` 必须落实本地闭环与隐私保留期策略**：人脸与车牌识别数据属于高敏生物/轨迹信息，配置 `seeARMS/keystone` 的事件描述视觉模型时，**应强制指向内网自建的 Ollama / vLLM 实例而非外部公有云 API**，确保监控画面帧 100% 不出园区内网。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 3 (R1111) ruflo + locally-uncensored + MRNote + keystone Architecture](../../../assets/github-ai-radar-2026-12-09-r3-r1111-ruflo-locallyuncensored-mrnote-keystone.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业多Agent蜂群、零配置本地AI桌面、五合一无限画布与智能监控选型"] --> B{"当前团队在研发、办公或园区运营中最核心的痛点是什么？"}
    B -- "需要跨国云端OneDrive实时协同与全托管企业SLA" --> C["选用云厂商托管 PaaS<br/>(Azure AI Foundry + M365 Copilot + Azure AI Vision)"]
    B -- "单编码Agent难以应付大型跨模块工程，需协调Claude Code与Codex蜂群协同" --> D["选用 ruvnet/ruflo<br/>(MIT · +470★ today · ★83,680 · npx ruflo 多人智能体蜂群元马具)"]
    B -- "非技术员工配不出Docker/Python环境，需一键安装本地聊天+生图+Diff编码桌面端" --> E["选用 PurpleDoubleD/locally-uncensored<br/>(AGPL-3.0 · +463★ today · ★5,933 · 免Docker全合一本地AI工作台 v3.1.6)"]
    B -- "方案评审时在白板、Word、Excel、PPT、PDF与代码间频繁切窗口导致效率低下" --> F["选用 mrnote-ai/MRNote<br/>(AGPL-3.0 · 168★/d · ★1,177 · 无限画布同屏编辑 Docs/Sheets/Slides/PDF/Code)"]
    B -- "园区存量摄像头想加自然语言搜画面与VLM告警，但原厂AI硬件盒子太贵" --> G["选用 seeARMS/keystone<br/>(Apache-2.0 · 176★/d · ★1,407 · 开源虚拟AI Key/Port + Ollama语义监控)"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph Canvas["1. 无限画布五合一方案共创层"]
        MRN["mrnote-ai/MRNote (AGPL-3.0 · ★1.1k)<br/>同屏编辑 Docs / Sheets / Slides / PDF / Code"]
    end

    subgraph Swarm["2. 多智能体研发蜂群编排层"]
        MRN --> RUF["ruvnet/ruflo (MIT · +470★ today · ★83.6k)<br/>Claude Code + Codex 自治蜂群元马具"]
    end

    subgraph Studio["3. 零配置端侧多模态与Diff编码层"]
        RUF --> LUC["locally-uncensored (AGPL-3.0 · +463★ today · ★5.9k)<br/>免Docker桌面端 · Diff先行审查 · 本地生图/视频"]
    end

    subgraph Vision["4. 物理园区视觉语义检索层"]
        RUF --> KEY["seeARMS/keystone (Apache-2.0 · ★1.4k)<br/>虚拟 AI Key/Port · Find Anything · 本地 Ollama VLM"]
    end
```

### 3.3 端到端空间画布规划、蜂群并行研发、端侧 Diff 审查与园区视觉检索时序图

```mermaid
sequenceDiagram
    participant Team as 架构师 / 研发 / 运营人员
    participant Mrn as mrnote-ai/MRNote (5-Editor Infinite Canvas)
    participant Ruf as ruvnet/ruflo (Claude/Codex Swarm)
    participant Luc as locally-uncensored (Local Desktop Studio)
    participant Key as seeARMS/keystone (Virtual AI Key/Port)

    Team->>Mrn: 1. 在同一张无限画布中同步编写需求文档、预算表格、架构胶片与原型代码
    Mrn->>Ruf: 2. 启动 npx ruflo 将跨模块开发任务分发给 Claude Code 与 Codex 自治蜂群
    Ruf->>Luc: 3. 桌面端 locally-uncensored 生成本地多模态素材并先展示代码 Diff 供人工确认
    Team->>Key: 4. 运营人员在监控台用自然语言检索园区异常画面（如“过去1小时卸货区货车”）
    Key-->>Team: 5. 调用内网 Ollama VLM 返回精准视频片段与结构化语义事件描述
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `ruvnet/ruflo` (`★ 83,680`) | `PurpleDoubleD/locally-uncensored` (`★ 5,933`) | `mrnote-ai/MRNote` (`★ 1,177`) | `seeARMS/keystone` (`★ 1,407`) | 云厂商托管 PaaS（Azure AI Foundry + M365 Copilot + Vision） | 商业白板/办公 SaaS + 专有 AI 监控硬件盒（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 面向 Claude Code 与 Codex 的多人智能体蜂群元马具 | 免 Docker 一键安装的本地对话/生图/生视频/编码桌面端 | 同屏原地编辑五大格式（文/表/演/PDF/码）的无限画布 | 兼容 UniFi 与第三方摄像头的开源虚拟 AI Key/Port 网关 | 云端全托管智能体平台、Office Copilot 与视觉认知服务 | 多套独立商业 SaaS 订阅 + 按路数购买的昂贵专有硬件盒 |
| **核心量化指标** | **`+470 ★ today`；`83.6k★` + `9,878 forks` 成熟生态** | **`+463 ★ today`；`v3.1.6` 四端原生包 + Diff 先行编码** | **`168 ★/d`；1 张无限画布融合 5 类原生重度编辑器** | **`176 ★/d`；支持自然语言/以图搜图 + 本地 Ollama 描述** | 99.9% SLA、Entra ID 治理、企业级云存储合规 | 窗口切换损耗大、专有 AI 硬件盒子单价高昂 |
| **适用场景** | 大型复杂代码库多智能体并行开发与协同重构 | 零配置快速普及员工端侧离线问答、视觉创作与辅助编码 | 架构设计、产品规划、招投标方案一屏拉通共创 | 智慧园区、连锁门店、仓储物流存量监控低成本智能化升级 | 跨国大型集团标准化公有云办公与集中视觉分析 | 依赖传统人工拉监控录像与碎片化办公工具的团队 |
| **开源协议** | `MIT` | `AGPL-3.0` | `AGPL-3.0` | `Apache-2.0` | 商业云服务（按席位 / API 调用量计费） | 闭源商业 SaaS / 专有硬件 |
| **月度 TCO（40 人团队）** | **四件套合建仅 `$290.00/月`**（`$58.00` 本地电费/边缘算力 + `2.32h` 维护） | 同左（利用员工现有 PC/Mac 本地免费运行） | 同左（内网自托管消减多套商业白板/文档席位费） | 同左（`Apache-2.0` 免除专有硬件 AI 盒子采购费） | **`$2,400.00/月`**（`$1,640.00` 云消费 + `7.6h` 运维） | **`$9,600.00/月`**（`$5,350.00` 商业订阅/硬件折旧 + `42.5h` 人工损耗） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：`ruvnet/ruflo`（日榜 `#6`、`+470 ★ today`、`★ 83,680`、`9,878 forks`、`MIT`）与 `PurpleDoubleD/locally-uncensored`（日榜 `#8`、`+463 ★ today`、`★ 5,933`、`924 forks`、`AGPL-3.0`）实测自封存的 GitHub Trending 原始快照 [`evidence/trending-daily-2026-12-09-raw.html`](../evidence/trending-daily-2026-12-09-raw.html)（LF `sha256: 0a0fc0f4b9cc84b5d8f061a333ac6ab0811c034f4f8ac673dffa2b86e8f189d6`）；`seeARMS/keystone`（`★ 1,407`、`153 forks`、`Apache-2.0`）与 `mrnote-ai/MRNote`（`★ 1,177`、`122 forks`、`AGPL-3.0`）提取自 [`evidence/search-new-repos-2026-12-09-raw.json`](../evidence/search-new-repos-2026-12-09-raw.json)（LF `sha256: 50a94d8a36ffb42f310260707693cc5a2bc2658aea9744b568b784784d7a5050`），Track B 的 `stars_today` 严格标注为 **`not_measured`**。
> - **上游公开报告指标（`anonymized_reported`, `independently_reproduced=false`）**：`locally-uncensored` 的 8GB RAM 对话 / 6–12GB VRAM 视觉生成硬件门槛与 `v3.1.6` 四端发行包、`MRNote` 的五大内嵌编辑器及 `keystone` 的虚拟 AI Key/Port 适配范围均引自各项目官方公开文档。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **40 人企业 AI 研发、数字化办公与园区运营团队**（全载工程时薪 `$100.00/h`）月度 TCO 对比由闭合参数方程计算得出，并由 `tests/radar-integration.cjs` 自动校验：

| 方案路径 | 月度商业 SaaS 订阅与专有监控 AI 硬件折旧 | 月度跨工具上下文切换、人工翻查监控录像与运维工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：商业白板/办公 SaaS + 专有 AI 监控硬件盒 + 人工查录像** | `$5,350.00` | `42.5h` | `$4,250.00` | **`$9,600.00`** | `$115,200.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管 PaaS (`Azure AI Foundry + M365 Copilot + Vision`)** | `$1,640.00` | `7.6h` | `$760.00` | **`$2,400.00`** | `$28,800.00` | `-$7,200.00/月` (`-75.00%`) |
| **Path C：开源四件套 (`ruflo` + `locally-uncensored` + `MRNote` + `keystone`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,310.00/月` (`-96.98%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【`locally-uncensored` 禁用云端开关与企业合规模型分发】** 在员工办公机部署 `PurpleDoubleD/locally-uncensored` 时，是否已在企业网络策略中屏蔽可选的 `LU Cloud` 外部 GPU 服务，并统一预置经企业安全审计的本地模型权重？
- [ ] **【`ruflo` 多智能体蜂群并发上限与预算配额】** 使用 `ruvnet/ruflo` 调度 Claude Code 与 Codex 蜂群时，是否已配置单任务最大并发子智能体数与失败熔断阈值，防止循环重试消耗过多配额？
- [ ] **【`MRNote` 与 `locally-uncensored` 的 `AGPL-3.0` 内部使用边界】** 是否已确认 `mrnote-ai/MRNote` 与 `locally-uncensored` 仅作为企业内部办公与辅助研发工具独立部署，不将其源码并入对外商业闭源发布包？
- [ ] **【`keystone` 监控视频流 100% 本地 Ollama 闭环】** 在园区或门店部署 `seeARMS/keystone` 时，是否已将其事件描述视觉模型绑定至内网自建的 Ollama 实例，确保含人脸/车牌的视频帧绝不发往外部公有云？

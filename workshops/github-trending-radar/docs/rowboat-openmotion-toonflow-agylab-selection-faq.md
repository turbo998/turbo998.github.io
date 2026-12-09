# 群聊式多智能体协作空间（`rowboatlabs/rowboat`）、基于 `Motion.md` 的全栈代码视频工作台（`nexu-io/openmotion`）、3D 白模预演与分镜漫剧创作平台（`HBAI-Ltd/Toonflow-app`）及 Antigravity 第三方模型隔离挂载套件（`Fanch-hui/agy-lab`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 `2026-12-09` Night Round 7 / 累计第 1,115 轮里程碑 `R1115`）
> **覆盖项目**：[`rowboatlabs/rowboat`](https://github.com/rowboatlabs/rowboat)（总星 **`★ 18,361`**、`1,846 forks`、`Apache-2.0`、TypeScript：“Your agent team, in one group chat”开源多人多智能体协同平台，支持一键启动 Hermes / OpenClaw 或接入本地正在运行的 Claude Code，让人类同事与多个专职智能体在同一个群聊空间中互相 `@mention` 交接工作、共享白板/文档/任务清单，并允许智能体随任务增长自主拉起 QA/Support 等子智能体）· [`nexu-io/openmotion`](https://github.com/nexu-io/openmotion)（总星 **`★ 19,356`**、`1,924 forks`、`Apache-2.0`、TypeScript：Claude Motion 与 CapCut 的开源全栈智能体视频替代方案，定义开放的 **`Motion.md`** 镜头顺序/时序/转场规范，支持上传参考视频由智能体自动拆解并用 HTML 代码复刻镜头与转场，采用 BYOA [自带智能体] + BYOK [自带密钥] 架构并提供 macOS/Windows 签名桌面端 `OpenDesign`）· [`HBAI-Ltd/Toonflow-app`](https://github.com/HBAI-Ltd/Toonflow-app)（总星 **`★ 24,077`**、`4,421 forks`、`MIT`、TypeScript：支持 22 种界面语言的开源 AI 短剧、漫剧与品牌叙事视频创作平台，融合**无限画布剧本分镜、3D 白模预演 `3D Previs` 搭景排机位、角色与场景资产一致性锁控及按镜头视频生成**，兼容 ComfyUI 与 OpenAI 协议）· [`Fanch-hui/agy-lab`](https://github.com/Fanch-hui/agy-lab)（Track B 新仓黑马、速率 **`56 ★/d`**、总星 **`★ 782`**、`57 forks`、`MIT`、JavaScript：面向 Google Antigravity 桌面端与 `agy` CLI 的本地隔离实验马具，通过生成独立副本让开发者在 Antigravity 原生模型选择器与 Orchestrator 中直接接入自有 GPT 订阅或内网第三方大模型）
> **核心场景**：企业在构建人机混编研发小队与自动化数字内容生产线时，普遍遭遇四大痛点：**① 每个工程师各自在黑盒终端里跟自己的 Claude Code 单聊，智能体之间无法像真实团队那样在群聊里互相 `@` 交接任务并共享白板；② 企业制作高水准动态宣传片或复刻优秀参考视频时，传统剪辑软件无法版本化管理镜头时序，而纯扩散模型又无法精确控制排版转场；③ 制作连续叙事的多镜头培训/营销视频时，角色长相与机位透视在镜头间剧烈漂移，缺乏 3D 白模预演控场；④ 团队使用 Google Antigravity IDE 时受限于默认绑定模型，无法在本地 Orchestrator 中灵活切换内网私有大模型或已有第三方订阅**。本文以 [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md) 为标杆，提供四层企业集成架构、横向选型矩阵与 45 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要把企业里的 Hermes、OpenClaw、Claude Code 与人类工程师拉进同一个透明群聊空间，让智能体互相 `@` 派活、自主招募 QA 子智能体并共享白板/文档** ➔ 选 **[`rowboatlabs/rowboat`](https://github.com/rowboatlabs/rowboat)（`★ 18,361`，`1,846 forks`，`Apache-2.0`）**。
   - **通俗原理**：告别“一个人在终端里当十个 Agent 的传话筒”。`Rowboats` 把多智能体编排做成了大家最熟悉的群聊工作区——你可以把本地跑着的 Claude Code 和云端 Hermes 拉进同一个房间，它们会自己商量分工、自己拉起一个 QA Agent 测 PR，人类随时看全过程并在关键时刻插话拍板。
2. **需要上传一段参考宣传片即可由智能体自动拆解为 `Motion.md` 分镜规范，并用可编辑 HTML 代码精准复刻动效与转场（开源版 Claude Motion + CapCut）** ➔ 选 **[`nexu-io/openmotion`](https://github.com/nexu-io/openmotion)（`★ 19,356`，`1,924 forks`，`Apache-2.0`）**。
   - **通俗原理**：`OpenMotion` 用 HTML 代码写视频，并提出了 **`Motion.md`** 格式来记录镜头顺序、时长与转场；你可以自带本地智能体（BYOA）和 API 密钥（BYOK），把参考视频拆解重构为可精确改字的程序化动效工程。
3. **需要生产多镜头角色一致、机位透视精准的企业培训短剧、产品故事片或漫剧，且要求内置“3D 白模预演搭景排机位 + 无限画布分镜”** ➔ 选 **[`HBAI-Ltd/Toonflow-app`](https://github.com/HBAI-Ltd/Toonflow-app)（`★ 24,077`，`4,421 forks`，`MIT`）**。
   - **通俗原理**：直接拿文字抽视频最怕“上一秒主角在左边、下一秒穿墙变脸”。`Toonflow` 先在无限画布写剧本拆镜，再用内置 **3D 白模预演（3D Previs）** 摆好机位透视、锁定角色与场景资产卡，最后调用本地 ComfyUI 或高性价比视频 API 逐镜头成片。
4. **需要在 Google Antigravity 桌面版与 `agy` CLI 的原生模型选择器和 Orchestrator 中挂载企业内网模型或自有 GPT 订阅** ➔ 选 **[`Fanch-hui/agy-lab`](https://github.com/Fanch-hui/agy-lab)（`56 ★/d`，`★ 782`，`MIT`）**。
   - **通俗原理**：`agy-lab` 在本机生成不污染官方原版的独立 `Antigravity Lab` 副本（提供标准版、Google 导入版与仅 `5MB` 的纯本地 Lite 版），打通第三方模型接入与会话导入导出。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源四件套（Path C）vs 云厂商托管 PaaS（Azure AI Foundry + 云端视频生成 API + 托管云 IDE，Path B）vs 商业多 Agent 协作 SaaS + 商业视频软件订阅（Path A）怎么选？

- **四层企业人机群聊协同、多模路由、3D 预演分镜与代码级视频合成参考架构（Path C）**：
  1. **IDE 本地多模型路由与 Orchestrator 扩展层 ➔ `Fanch-hui/agy-lab`**：在研发工作站通过 `agy-lab` 挂载企业内网大模型与自有订阅，解除单一模型厂商锁定。
  2. **人机同群透明协同与自生长团队层 ➔ `rowboatlabs/rowboat`**：将 Claude Code、Hermes、OpenClaw 与业务人员汇聚在 `Rowboats` 群聊空间，共享白板与任务单。
  3. **3D 白模机位预演与角色一致性叙事层 ➔ `HBAI-Ltd/Toonflow-app`**：在无限画布中完成长叙事剧本拆解、3D 机位预演与 ComfyUI 角色资产生成。
  4. **`Motion.md` 规范与 HTML 代码级视频复刻层 ➔ `nexu-io/openmotion`**：使用 `Motion.md` 与 HTML 精确编排产品功能演示、字幕动效与品牌转场，输出成片。
- **何时优先选云厂商托管 PaaS（Path B）？**
  - 当企业要求完全免装本地客户端、所有研发与视频渲染均在云端受控 VNet 内通过托管 API 完成时，优先选 **Azure AI Foundry + 云端托管工作区**（45 人团队月均 TCO 约 `$2,480.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当企业希望**零席位费建立人机混编群聊中枢、用 `Motion.md` + 3D 白模预演标准化视频生产流水线，并在本地 IDE 中自由路由多厂商模型**时，Path C 可将 45 人团队月度总成本从商业订阅方案（Path A）的 `$9,800.00/月` 压降至 **`$300.00/月`**（净省 **`$9,500.00/月`**，降幅 **`96.94%`**）。

### Q2：如何在企业研发与内容团队中端到端集成这四个项目？

1. **第一步：部署 `rowboatlabs/rowboat` 作为部门人机协同主航道**：
   - 自托管启动 `Rowboats`，将团队现有的 Claude Code（配合 `agy-lab` 本地多模型配置）与后台 Hermes/OpenClaw 实例接入群聊，开启按需自动拉起 QA Agent 规则。
2. **第二步：用 `Toonflow-app` 锁定 3D 机位与角色资产，用 `openmotion` 编写 `Motion.md` 合成成片**：
   - 叙事镜头通过 `Toonflow` 的 3D 白模预演与 ComfyUI 管线生成；UI 动效与快节奏转场通过 `OpenMotion` 拆解为 `Motion.md` 并由 HTML 代码渲染，通过 Git 统一管理视频源码。

### Q3：企业生产落地这四个项目有哪些安全合规红线与避坑指南？

- **架构师避坑红线**：
  1. **注意 `Fanch-hui/agy-lab` 仅适用于本机工作区，严禁用于云端 Remote Agents 会话**：正如 `agy-lab` 官方文档明确警示：**“云端会话不能使用 Lab 添加的第三方模型。Antigravity 的 Remote Agents 在 Google 的服务器上运行，无法访问本机的模型连接。”** 且作为非官方修改副本，企业应仅在本地隔离研发环境使用 `5MB Lite` 版连接内网合规网关，并遵守上游客户端服务条款。
  2. **为 `rowboatlabs/rowboat` 的“智能体自主派生子智能体（Spin up their own）”设置递归深度与并发配额上限**：允许 Agent 根据任务增长自动创建新 Agent 极易在复杂异常时引发“智能体繁殖风暴”；生产环境必须在群聊空间级别配置最大活跃 Agent 数量上限。
  3. **校验 `nexu-io/openmotion` 桌面端安装包的 `SHA256SUMS.txt` 签名**：企业分发 `OpenDesign` 桌面客户端（`desktop-v*`）时，应强制校验官方 Release 附带的 `SHA256SUMS.txt` 与 macOS 公证签名。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 7 (R1115 Milestone) rowboat + openmotion + Toonflow + agy-lab Architecture](../../../assets/github-ai-radar-2026-12-09-r7-r1115-rowboat-openmotion-toonflow-agylab.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业群聊式多Agent协同、Motion.md代码视频、3D预演漫剧与IDE模型路由选型"] --> B{"当前研发与数字内容团队最核心的工程或创作瓶颈是什么？"}
    B -- "全云端无本地设备且需厂商托管SLA" --> C["选用云厂商托管 PaaS<br/>(Azure AI Foundry + 云端视频 API + 托管云 IDE)"]
    B -- "多个Agent各自为战，需拉进同一群聊互相@交接、共享白板并自主派生QA Agent" --> D["选用 rowboatlabs/rowboat<br/>(Apache-2.0 · ★18,361 · 人机同群协同 + 连接Hermes/OpenClaw/Claude)"]
    B -- "需拆解参考视频并用Motion.md规范与HTML代码精确复刻品牌宣传片(BYOA+BYOK)" --> E["选用 nexu-io/openmotion<br/>(Apache-2.0 · ★19,356 · 开源Claude Motion/CapCut替代 + Motion.md)"]
    B -- "多镜头短剧/培训视频角色变脸且透视混乱，需无限画布分镜+3D白模预演排机位" --> F["选用 HBAI-Ltd/Toonflow-app<br/>(MIT · ★24,077 · 22语言无限画布分镜 + 3D Previs白模预演 + ComfyUI)"]
    B -- "在本地Antigravity桌面端与Orchestrator中需挂载内网模型或自有GPT订阅" --> G["选用 Fanch-hui/agy-lab<br/>(MIT · 56★/d · ★782 · 本机隔离Antigravity副本 + 5MB Lite版 + agy-lab CLI)"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph IDELab["1. 本地 IDE 多模型路由层"]
        AGY["Fanch-hui/agy-lab (MIT · ★782)<br/>本机 Antigravity 隔离副本 · 第三方/内网模型挂载"]
    end

    subgraph GroupChat["2. 人机同群多智能体协同层"]
        AGY --> ROW["rowboatlabs/rowboat (Apache-2.0 · ★18.3k)<br/>Hermes/OpenClaw/Claude 同群 @ 交接 · 共享白板"]
    end

    subgraph Previs["3. 3D 白模预演与分镜资产层"]
        ROW --> TOON["HBAI-Ltd/Toonflow-app (MIT · ★24.0k)<br/>无限画布剧本分镜 · 3D Previs 排机位 · 角色一致性"]
    end

    subgraph Motion["4. Motion.md 代码级视频合成层"]
        TOON --> OMO["nexu-io/openmotion (Apache-2.0 · ★19.3k)<br/>参考视频拆解 · Motion.md 时序规范 · HTML 动效复刻"]
    end
```

### 3.3 端到端群聊任务派发、3D 白模预演、Motion.md 代码合成与 QA 自动验收时序图

```mermaid
sequenceDiagram
    participant Team as 产品经理 / 导演 / 工程师
    participant Row as rowboatlabs/rowboat (Group-Chat Workspace)
    participant Agy as Fanch-hui/agy-lab (Local Multi-Model IDE)
    participant Toon as HBAI-Ltd/Toonflow-app (3D Previs Studio)
    participant Omo as nexu-io/openmotion (Motion.md Studio)

    Team->>Row: 1. 在 Rowboats 群聊发布产品发布与宣传视频需求，@ 编码与创意智能体
    Row->>Agy: 2. 编码智能体通过 agy-lab 路由至高性价比内网模型完成功能开发，并自动拉起 QA Agent 验收
    Row->>Toon: 3. 叙事智能体在 Toonflow 无限画布拆解剧本，通过 3D 白模预演锁定机位与角色一致性资产
    Toon->>Omo: 4. 将镜头素材与参考片输入 OpenMotion，生成可版本化管理的 Motion.md 与 HTML 动效工程
    Omo-->>Team: 5. 在群聊共享白板交付最终代码与高清品牌视频，供人类一键审阅发布
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `rowboatlabs/rowboat` (`★ 18,361`) | `nexu-io/openmotion` (`★ 19,356`) | `HBAI-Ltd/Toonflow-app` (`★ 24,077`) | `Fanch-hui/agy-lab` (`★ 782`) | 云厂商托管 PaaS（Azure AI Foundry + 云视频 API） | 商业多 Agent 席位 + 闭源视频 SaaS（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 把 Hermes/OpenClaw/Claude 拉进同一群聊的协同工作台 | 基于 `Motion.md` 与 HTML 代码的全栈智能体视频工作台 | 融合无限画布分镜与 3D 白模预演的 AI 短剧/漫剧创作台 | 在本地 Antigravity 中挂载第三方与内网模型的隔离套件 | 云端全托管多智能体编排、云渲染与托管开发空间 | 昂贵按席位计费协作 SaaS + 闭源剪辑软件 + 模型厂商锁定 |
| **核心量化指标** | **`★ 18,361`；群聊 `@` 交接 + 自主派生子 Agent + 共享白板** | **`★ 19,356`；`Motion.md` 开放规范 + BYOA/BYOK + 签名桌面端** | **`★ 24,077`；`4,421 forks` + 22 语言 + 3D Previs 搭景排机位** | **`56 ★/d`；`5MB` Lite 本机包 + 支持 macOS/Win/Linux** | 99.9% SLA、企业级云端权限、免本地客户端维护 | 跨工具传话损耗大、多镜头视频角色频繁崩坏需重抽 |
| **适用场景** | 人机混编敏捷研发、跨智能体公开透明协作与自动 QA | 参考宣传片一比一结构拆解、可编程 HTML 品牌动效视频生产 | 多镜头连续叙事培训片、AI 短剧/漫剧、角色一致分镜预演 | 本地 Antigravity 工作区灵活接入企业私有模型或已有订阅 | 纯云端无状态多媒体批处理与全托管企业客服 | 依赖人工复制粘贴传递 Agent 上下文与手工 K 帧的团队 |
| **开源协议** | `Apache-2.0` | `Apache-2.0` | `MIT` | `MIT` | 商业云服务（按席位 / 渲染秒数计费） | 闭源商业 SaaS |
| **月度 TCO（45 人团队）** | **四件套合建仅 `$300.00/月`**（`$60.00` 本地主机/存储 + `2.40h` 维护） | 同左（`Apache-2.0` BYOA/BYOK 零平台抽成） | 同左（`MIT` 本地 ComfyUI 接入大幅压降重抽费） | 同左（`MIT` 复用企业已有模型订阅） | **`$2,480.00/月`**（`$1,700.00` 云消费 + `7.8h` 运维） | **`$9,800.00/月`**（`$5,500.00` 商业订阅/重抽 + `43.0h` 返工） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：`Fanch-hui/agy-lab`（`★ 782`、`57 forks`、`MIT`、`created=2026-11-26`）提取自 Track B 新仓检索；`HBAI-Ltd/Toonflow-app`（`★ 24,077`、`4,421 forks`、`MIT`）、`nexu-io/openmotion`（`★ 19,356`、`1,924 forks`、`Apache-2.0`）与 `rowboatlabs/rowboat`（`★ 18,361`、`1,846 forks`、`Apache-2.0`）实测自 GitHub REST API；非今日日榜 HTML 仓库的 `stars_today` 严格标注为 **`not_measured`**。
> - **上游公开报告指标（`anonymized_reported`, `independently_reproduced=false`）**：`nexu-io/openmotion` 的 `Motion.md` 规范与 `desktop-v*` 签名发行包、`HBAI-Ltd/Toonflow-app` 的 22 语言支持与 3D 白模预演功能、`Fanch-hui/agy-lab` 的 `5MB` Lite 安装包均引自各项目官方公开 README。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **45 人企业 AI 产品工程、品牌视频工坊与多智能体协同团队**（全载工程时薪 `$100.00/h`）月度 TCO 对比由闭合参数方程计算得出，并由 `tests/radar-integration.cjs` 自动校验：

| 方案路径 | 月度商业多 Agent 席位与闭源视频制作订阅费 | 月度跨 Agent 手工传话、视频角色崩坏重做与运维工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：商业多 Agent 协作 SaaS + 闭源视频工具 + 模型厂商锁定** | `$5,500.00` | `43.0h` | `$4,300.00` | **`$9,800.00`** | `$117,600.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管 PaaS (`Azure AI Foundry + 云视频 API`)** | `$1,700.00` | `7.8h` | `$780.00` | **`$2,480.00`** | `$29,760.00` | `-$7,320.00/月` (`-74.69%`) |
| **Path C：开源四件套 (`rowboat` + `openmotion` + `Toonflow` + `agy-lab`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,500.00/月` (`-96.94%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【`rowboat` 智能体自主派生（Spin-Up）配额上限】** 在部署 `rowboatlabs/rowboat` 允许智能体在群聊内自主拉起子智能体（如 QA Agent）时，是否已配置单空间最大并发 Agent 数与循环呼叫熔断阈值？
- [ ] **【`openmotion` 桌面客户端 `SHA256SUMS.txt` 签名校验】** 在团队 macOS / Windows 工作站分发 `nexu-io/openmotion` 的 `OpenDesign` 桌面安装包时，是否已核验官方 Release 的 `SHA256SUMS.txt` 哈希与代码签名？
- [ ] **【`Toonflow-app` 私有化 ComfyUI / 内网模型网关绑定】** 部署 `HBAI-Ltd/Toonflow-app` 制作企业内部培训或宣传视频时，是否已将其图像与视频生成后端指向企业自建 ComfyUI 或受控 OpenAI 兼容网关？
- [ ] **【`agy-lab` 纯本机工作区边界与许可合规确认】** 使用 `Fanch-hui/agy-lab`（推荐 `5MB Lite` 纯本机版）挂载第三方模型时，是否已向开发者明确其仅支持本机工作区（不支持云端 Remote Agents）并核查客户端服务条款合规性？

# 视频转带关键帧智能体 Markdown 工具（`clipy-recorder/video-to-markdown`）、有据可查跨模型提示工程知识库（`AgriciDaniel/prompting-master-brain`）、六端全平台端侧离线语音识别引擎（`VoxNexusAI/VoxNexus-ASR-Demo`）及真机移动应用操控 MCP 技能目录（`lusor-ai/skills`）应用场景、集成架构与同类方案选型比较 FAQ

> **文档定位**：面向企业 AI 解决方案架构师（AI Solution Architect）、多模态应用与端侧语音架构师（Multimodal & Edge Speech Architect）、移动端自动化测试与 RPA 负责人（Mobile QA & Agentic RPA Lead）的**六段式架构选型与落地指南**（对标 `ib-vs-ethernet-roce-selection-faq.md` 通俗透彻文风）。  
> **追踪批次**：2026-12-13 Night Round 41（累计第 1166 轮 `R1166`）  
> **数据溯源口径**：GitHub API 实测值标记为 `provenance: measured`（由于本组仓库来自 GitHub Search API 近 14 天高增速新仓，`stars_today` 统一显式标记为 `not_measured`）；45 人多模态研发、端侧语音与移动端自动化工程团队的 FinOps TCO 测算标记为 `provenance: synthetic`（`independently_reproduced=false`）。

![2026-12-13 Night Round 41 R1166 Visual Summary](../../../assets/github-ai-radar-2026-12-13-r41-r1166-videotomd-promptbrain-voxnexusasr-lusorskills.svg)

---

## ① 📌 核心结论速览（选型一句话结论）

> **选型一句话结论**：当企业研发与产品团队在构建多模态 Agent 时，苦于**客户发来的 Loom 录屏报错或 YouTube 教程视频无法直接喂给纯文本/低成本编程 Agent、把系统提示词从 Claude 迁移到 Gemini 或 GPT/Codex 时被民间玄学 Prompt 误导导致线上行为崩坏、在 iOS/Android/macOS/Windows/Linux 六端集成语音输入时云端 ASR 按分钟计费高昂且弱网不可用、以及让 Agent 操作手机 App 时每次都在重复摸索按钮位置和弹窗陷阱**，采用 **`clipy-recorder/video-to-markdown`（`Apache-2.0`，无需账号一键将 YouTube、Loom 或本地 MP4 转化为带时间戳字幕、关键时刻与关键帧截图的标准 Markdown）+ `AgriciDaniel/prompting-master-brain`（`MIT`，基于 Anthropic/Google/OpenAI 19 份带日期官方规范构建的 60 篇笔记、526 条双向链接 Obsidian 知识库与跨模型迁移/评测技能包）+ `VoxNexusAI/VoxNexus-ASR-Demo`（`Apache-2.0`，基于 `VoxNexus-sherpa-mnn` 28M 中文 / 24M 英文超轻量模型与 Silero VAD 的六平台端侧及自托管语音识别参考实现）+ `lusor-ai/skills`（`MIT`，通过 `npx skills add lusor-ai/skills` 安装的 iPhone/Android 真机 MCP 技能与主流 App 导航避坑指南）** 构建自托管多模态与移动智能体底座（Path C），可将 45 人团队月度总拥有成本（TCO）从云端视频/语音 API 按量计费与商业云真机农场方案（Path A）的 **`$9,700.00/月`** 降至 **`$300.00/月`**（净省 **`$9,400.00/月`**，降幅 **`-96.91%`**，年化净省 **`$112,800.00/年`**）。

| 核心评估维度 | 方案 A：云端多模态视频/语音 API + 商业云手机农场 + 经验主义调 Prompt | 方案 B：云厂商托管语音 PaaS（Azure Speech）+ 自建 Appium 脚本库 | 方案 C（推荐）：开源视频转 MD、循证提示大脑、六端离线 ASR 与移动端 MCP 技能矩阵（`video-to-markdown` + `prompting-master-brain` + `VoxNexus-ASR` + `lusor-skills`） |
| :--- | :--- | :--- | :--- |
| **视频录屏与教程向 Agent 投喂** | 原生长视频直传多模态大模型，单次消耗数万视觉 Token 且定位慢 | 手工截屏加字幕粘贴，每个 Bug 录屏耗费工程师 15 分钟 | **`video-to-markdown`（`Apache-2.0`，一键将 Loom/YouTube/MP4 转为时间戳文稿 + 关键时刻截图 Markdown）** |
| **跨 Claude / Gemini / Codex 提示词迁移与排障** | 依赖网上过时的“玄学提示词”，换模型后输出格式频频崩坏 | 各业务组各自维护零散 Wiki，无官方出处核验 | **`prompting-master-brain`（`MIT`，19 份官方规范溯源 + 跨模型迁移 Checklist + 显式标注 `"gap"` 绝不瞎编）** |
| **六大平台（移动/桌面/Web）实时语音识别** | 云端商用 ASR API 按分钟计费，高并发语音助手月账单数千美元 | 维护 6 套不同技术栈的 Whisper 裁剪分支，包体积超百 MB | **`VoxNexus-ASR-Demo`（`Apache-2.0`，`sherpa-mnn` `28M` 中文/`24M` 英文 + Silero VAD，一套引擎跑通 6 大平台）** |
| **AI Agent 操控 iPhone / Android 原生 App** | 每次从零让视觉模型盲点手机屏幕，极易点进广告或权限死胡同 | 脆弱的传统 XPath 坐标脚本，App 一改版全线报错 | **`lusor-ai/skills`（`MIT`，标准 `SKILL.md` 目录，预置真机 MCP 连接技能与各 App 页面路径及避坑指南）** |
| **45 人团队月度总成本（TCO）** | **`$9,700.00/月`**（API 与 SaaS `$5,400.00` + 人工 `43.0h [$4,300.00]`） | **`$2,450.00/月`**（云账单 `$1,680.00` + 运维 `7.7h [$770.00]`） | **`$300.00/月`**（自建底座 `$60.00` + 运维 `2.40h [$240.00]`，**净省 `96.91%`**） |

---

## ② 🎯 客户与架构师灵魂拷问 Q&A（直击业务痛点与选型边界）

### Q1：这四个项目分别解决了多模态输入、提示词治理、端侧语音和移动端 Agent 落地的什么痛点？何时选云服务，何时选这套开源方案？
- **通俗解读（它们到底是什么？解决什么问题？）**：
  1. **`clipy-recorder/video-to-markdown`（把客户发来的 Loom 报错录屏或 YouTube 演示直接变成 AI Agent 秒读的图文 Markdown）**：一线客服和 QA 最喜欢发一段 3 分钟的 Loom 录屏或 MP4 说“你看这里点不动”。如果把几百 MB 视频直接塞给大模型，既慢又贵；`video-to-markdown` 无需注册任何账号，直接把 YouTube 链接、Loom 链接或本地 MP4 转换成一份干净的 Markdown 文件——里面不仅有**带精确时间戳的语音转写稿**，还自动抽取出**关键操作时刻（Key Moments）并配好对应帧的高清截图**，让 Claude Code 或 Codex 一秒定位问题代码！
  2. **`AgriciDaniel/prompting-master-brain`（拒绝玄学咒语、每一条建议都精确链接到三大厂商官方文档日期的“提示词总脑”）**：为什么在 Claude 上好好的 System Prompt 切到 Gemini 或 GPT/Codex 就开始乱加废话或漏调工具？因为三家厂商对 XML 标签、思维链（Thinking/Reasoning）控制和指令优先级的底层训练约定截然不同。`prompting-master-brain` 将 Anthropic、Google 和 OpenAI 的 **19 份官方提示工程指南与技术规范**提炼为 **60 篇互链笔记（526 条双向链接）** 的 Obsidian 知识库与 Agent 技能包：提供跨模型迁移核对表、修改前后（Before/After）排障实例与评分量表；最关键的是——**凡是官方文档没明确说的，它一律老实标注 `"gap"`（官方未定义），绝不拿社区谣言忽悠架构师**。
  3. **`VoxNexusAI/VoxNexus-ASR-Demo`（仅 24M–28M 体积、一套 `sherpa-mnn` C++ 内核通吃 Android/iOS/macOS/Windows/Linux/Web 六端的离线语音识别标杆）**：企业开发跨平台客户端时，常需内嵌低延迟语音输入。基于云端 API 不仅有隐私合规风险且按分钟烧钱；而原生 Whisper 模型在低端手机上发热严重。该项目基于 `VoxNexus-sherpa-mnn` 与 `Silero VAD`，用极小体积的 **`28M` 中文模型与 `24M` 英文模型**提供完整的 **6 平台原生参考应用（Android、iOS、macOS、Windows、Linux 与自托管 Web）**，实现完全离线的毫秒级端侧语音转文字。
  4. **`lusor-ai/skills`（教 AI Agent 在真实 iPhone 与 Android 手机 App 里“认路且不踩坑”的官方技能目录）**：有了移动端 MCP Server 只是给了 Agent 一双手，但如果 Agent 不知道某个主流 App 的搜索框藏在哪个 Tab、哪一步会弹出诱导权限框，它就会在手机屏幕上乱点一气。`lusor-ai/skills` 采用标准 Agent Skills 格式（一行 `npx skills add lusor-ai/skills` 即可装入 Claude Code、Cursor、Codex），分为 `skills/core/`（真机连接与任务编排）与 `skills/apps/`（具体手机 App 的界面地图、有效步骤与必避陷阱）。
- **选型边界（何时选云端托管服务 vs 自建该开源方案？）**：
  - **直接选云厂商托管服务（Path A/B：Azure AI Speech / Google Cloud Video Intelligence）更省心**：当业务需要 100+ 小语种实时同传翻译、长电影多说话人声纹分离（Diarization），且全部运行在云端高带宽服务器环境时。
  - **自建该开源方案（Path C）更灵活划算**：当研发团队需要将日常 Loom/MP4 录屏快速转化为结构化 Markdown 喂给编码 Agent、需要有官方出处背书的跨模型 Prompt 迁移与评测体系、需要在 6 大客户端零云成本运行中英文离线语音识别、或需要让 Agent 稳定操控真机 App 时，Path C 可节省 **`96.91%`** 的成本。

### Q2：如何把这四个组件集成进企业多模态研发与移动自动化五层架构？
- **五层企业级集成参考架构**：
  1. **多模态感知与采集层（L1 Multimodal Ingestion Plane）**：客户/QA 提交的 Loom/YouTube/MP4 视频经 `video-to-markdown` 转化为时间戳图文 Markdown；跨平台客户端语音指令经 `VoxNexus-ASR-Demo`（`sherpa-mnn` + `Silero VAD`）在端侧离线转写为文本。
  2. **提示词规范治理门禁层（L2 Prompt Governance Gate）**：所有进入生产或跨模型切换（Claude ⇄ Gemini ⇄ Codex）的系统提示词，必须通过 `prompting-master-brain` 的迁移核对表与评分量表（Eval Rubric）检验，拦截未声明的跨模型语法不兼容项。
  3. **多模型编程与移动端智能体编排层（L3 Agent & Mobile MCP Plane）**：Claude Code、Codex 或 Gemini CLI 读取结构化视频 Markdown 与 `prompting-master-brain` 技能，并通过 `lusor-ai/skills` 驱动 Lusor 移动端 MCP Server。
  4. **真机执行与交付物生成层（L4 Device Execution & Artifact Plane）**：在真实 iPhone / Android 设备上按照 `skills/apps/` 的避坑路径自动复现 Bug 或执行跨 App 操作，并输出带关键帧截图证据的修复 PR。
  5. **可观测性与 FinOps 台账层（L5 Telemetry & FinOps Plane）**：统计端侧离线 ASR 节省的云端语音分钟数（`$0.00/min`）、长视频转 Markdown 节省的视觉 Token 以及移动端任务一次通过率。

### Q3：这套开源组合的核心机制优缺点与避坑指南是什么？
- **核心优势**：
  - **把高昂的“连续流媒体 Token”压缩为高信噪比的“结构化图文”**：`video-to-markdown` + `VoxNexus-ASR` 在进入大模型前就把音视频流转化成了轻量文本与关键帧，Token 消耗直降 90% 以上。
  - **100% 循证提示工程（Source-Cited Prompting）**：`prompting-master-brain` 杜绝了“我觉得加这句好使”的作坊式调优，所有规则均可追溯至 19 份官方规范。
- **劣势与架构师避坑指南**：
  - **`VoxNexus-ASR` 商用授权核验**：虽然 `VoxNexus-ASR-Demo` 演示工程代码采用 `Apache-2.0` 协议，但其 README 显式提供了社区许可注册链接（`voxnexus.ai/community-license/register`）；架构师在将底层 `28M/24M` 模型权重打包进大规模商业分发 App 前，应核对模型权重的具体商用条款。
  - **Loom/YouTube 企业内网访问与敏感录屏脱敏**：在使用 `video-to-markdown` 处理内部系统报错录屏时，务必使用本地 MP4 路径在本地完成关键帧抽取，避免将含客户数据的视频上传至外部公共转码服务。

---

## ③ 🧭 直观可视化图解（选型决策树 + 企业五层集成架构 + 录屏复现与真机修复时序图）

### 3.1 视频转 Markdown、循证提示大脑、六端离线 ASR 与移动端技能选型决策树

```mermaid
flowchart TD
    A["企业多模态输入、跨模型提示词与移动真机自动化诉求"] --> B{"当前核心工程瓶颈是什么？"}
    B -- "Loom 报错录屏与 YouTube 教程无法低成本喂给编程 Agent" --> C["选用 clipy-recorder/video-to-markdown (Apache-2.0)<br/>一键转时间戳字幕 + 关键时刻 + 关键帧截图 Markdown"]
    B -- "Claude / Gemini / Codex 跨模型迁移提示词频频失效且缺官方依据" --> D["选用 AgriciDaniel/prompting-master-brain (MIT)<br/>19份官方规范溯源 + 60篇互链笔记 + 显式 Gap 标注 + 评测尺"]
    B -- "需在 iOS/Android/macOS/Win/Linux/Web 六端实现零云成本语音识别" --> E["选用 VoxNexusAI/VoxNexus-ASR-Demo (Apache-2.0)<br/>sherpa-mnn (28M中文/24M英文) + Silero VAD 六端离线参考实现"]
    B -- "Agent 通过 MCP 操控 iPhone/Android 真机 App 时经常迷路或踩弹窗陷阱" --> F["选用 lusor-ai/skills (MIT)<br/>npx skills add 一键安装 core 与 apps 导航避坑技能目录"]
    B -- "百种小语种同传或超大规模云端呼叫中心语音分析" --> G["选用云厂商托管语音服务 (Azure AI Speech / GCP)"]
```

### 3.2 企业端到端五层集成参考架构图

```mermaid
flowchart TB
    subgraph L1["L1: 多模态感知与端侧采集层 (Multimodal & Edge Ingestion Plane)"]
        V2M["clipy-recorder/video-to-markdown (Apache-2.0)<br/>YouTube / Loom / 本地 MP4 ➔ 时间戳 + 关键帧 Markdown"]
        ASR["VoxNexus-ASR-Demo 六端离线引擎 (Apache-2.0)<br/>sherpa-mnn (28M ZH / 24M EN) + Silero VAD"]
    end

    subgraph L2["L2: 循证提示词治理门禁层 (Source-Cited Prompt Governance Gate)"]
        PMB["AgriciDaniel/prompting-master-brain (MIT)<br/>19份官方规范 + Claude/Gemini/Codex 迁移清单 + 显式 Gap 防幻觉"]
    end

    subgraph L3["L3: 多模型智能体与移动 MCP 编排层 (Agent & Mobile MCP Plane)"]
        AGENTS["Claude Code / OpenAI Codex / Gemini CLI"]
        LUSOR["lusor-ai/skills 移动技能目录 (MIT)<br/>skills/core (真机连接) + skills/apps (App 导航与避坑路径)"]
    end

    subgraph L4["L4: 真机执行与验证交付层 (Real-Device Execution & Deliverable Plane)"]
        DEV["iPhone & Android 真机 App 闭环操作 + 自动化复现与代码修复 PR"]
    end

    subgraph L5["L5: 可观测性与 FinOps 台账层 (Observability & FinOps Plane)"]
        FIN["端侧 ASR 零账单统计 ($0.00/min) + 视频压缩节省 Token + Prompt 评分鲁棒性"]
    end

    V2M & ASR --> PMB --> AGENTS
    LUSOR --> AGENTS --> DEV --> FIN
```

### 3.3 从客户 Loom 录屏报错到真机自动复现与跨模型修复时序图

```mermaid
sequenceDiagram
    autonumber
    participant QA as 测试/客服工程师 (提交 Loom/MP4 录屏)
    participant V2M as clipy-recorder/video-to-markdown
    participant Brain as prompting-master-brain (Obsidian + Skills)
    participant Agent as 编程与移动测试 Agent (Claude Code / Codex)
    participant Lusor as lusor-ai/skills (iPhone / Android MCP)

    QA->>V2M: 传入移动端语音输入卡顿的 Loom 录屏链接或本地 MP4
    V2M-->>Agent: 输出含精确时间戳字幕、关键操作时刻与对应报错帧截图的 Markdown
    Agent->>Brain: 查询跨模型提示词排障手册与 VoxNexus Silero VAD 端点检测配置规范
    Brain-->>Agent: 返回带官方出处链接的修复模板（无官方定义项显式返回 "gap"）
    Agent->>Lusor: 加载 skills/core 与对应 App 导航技能，在连接的 iPhone/Android 真机上自动复现操作流
    Lusor-->>QA: 真机复现并验证 28M/24M 端侧 ASR 延迟恢复正常，自动提交修复 PR 与截图证据
```

---

## ④ 📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `clipy-recorder/video-to-markdown` | `AgriciDaniel/prompting-master-brain` | `VoxNexusAI/VoxNexus-ASR-Demo` | `lusor-ai/skills` | 商业云 API 与云真机 SaaS（Whisper API + BrowserStack） | 云厂商托管 PaaS（Azure AI Speech / Video Indexer） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **GitHub Stars / 增速** | `★ 99` (`12★/d`, `stars_today: not_measured`) | `★ 99` (`25★/d`, `stars_today: not_measured`) | `★ 99` (`8★/d`, `stars_today: not_measured`) | `★ 88` (`15★/d`, `stars_today: not_measured`) | 商业闭源按分钟/设备时长计费 | 云厂商按量计费 |
| **开源协议** | **`Apache-2.0`** | **`MIT`** | **`Apache-2.0`** | **`MIT`** | 专有商业条款 | 专有云服务条款 |
| **核心技术栈** | Shell + Clipy 关键帧与字幕抽取 | Python + Obsidian (60 Notes/526 Links) + Skills | Swift/C++ (`sherpa-mnn` + `Silero VAD`) | Agent Skills (`SKILL.md`) + Lusor MCP | 云端多模态 API + 远程租用手机 | 云端语音与视频分析 PaaS |
| **核心解决问题** | 将 YouTube/Loom/MP4 转化为带时间戳与关键帧截图的 Agent 可读 Markdown | 基于三大厂商 19 份官方规范的跨模型提示词编写、迁移、排障与评分 | 一套 `28M/24M` 模型跑通 iOS/Android/macOS/Win/Linux/Web 六端离线 ASR | 为 Agent 提供操控真实 iPhone/Android 及主流 App 的导航地图与避坑指南 | 在线音视频转写与云端移动测试 | 多语种呼叫中心转写与媒资检索 |
| **边际调用成本与隐私** | **极高隐私（免账号本地生成 Markdown）** | **零成本（100% 开源本地知识库与技能）** | **`$0.00/分钟`（100% 端侧离线推理）** | **极低（复用自有真机与开源技能目录）** | 高（视频 Token 与云真机分钟费昂贵） | 中高（按音频小时与视频分钟计费） |
| **运维复杂度** | 极低（命令行一键转换） | 极低（Obsidian 直接打开或挂载 Skill） | 低（提供 6 大平台完整官方参考工程） | 极低（`npx skills add` 一键安装） | 免运维（高昂持续账单） | 中（需配置云端存储与流式网关） |

---

## ⑤ 🧪 应用落地定量收益 / FinOps TCO 对比与 7-Card 报告映射

### 5.1 45 人多模态研发、端侧语音与移动端自动化工程团队闭式 FinOps TCO 模型（`provenance: synthetic`, `independently_reproduced=false`）
- **团队基线假设**：45 人跨多模态应用研发、语音交互客户端与移动端 QA 自动化团队，综合工程人力费率 **`$100.00/h`**。
- **Path A（云端商用视频理解/语音 ASR API + 商业云真机测试席位 + 跨模型提示词返工方案）**：
  - 云端 ASR 按分钟调用账单、长视频直传多模态 Token 消耗及商业云手机席位费：**`$5,400.00/月`**
  - 人工观看 Loom 录屏复现 Bug、修复跨模型切换后的 Prompt 退化及调试手机 App 误触脚本耗时：`43.0h/月 × $100.00/h =` **`$4,300.00/月`**
  - **Path A 月度总成本**：`$5,400.00 + $4,300.00 =` **`$9,700.00/月`**（年化 **`$116,400.00/年`**）
- **Path B（云厂商托管语音 PaaS + 自建传统 Appium 测试网格方案）**：
  - 托管语音识别服务包月与云端测试节点消耗：**`$1,680.00/月`**
  - 各平台语音 SDK 桥接与 Appium 定位符维护工时：`7.7h/月 × $100.00/h =` **`$770.00/月`**
  - **Path B 月度总成本**：`$1,680.00 + $770.00 =` **`$2,450.00/月`**（年化 **`$29,400.00/年`**，较 Path A 净省 **`$7,250.00/月`**，降幅 **`-74.74%`**）
- **Path C（自托管 `video-to-markdown` + `prompting-master-brain` + `VoxNexus-ASR-Demo` + `lusor-ai/skills` 开源底座）**：
  - 内部真机 USB 集线器节点与评测产物存储开销：**`$60.00/月`**
  - 官方提示词规范月度同步与 App 导航技能更新工时：`2.40h/月 × $100.00/h =` **`$240.00/月`**
  - **Path C 月度总成本**：`$60.00 + $240.00 =` **`$300.00/月`**（年化 **`$3,600.00/年`**）
  - **Path C 较 Path A 净省**：`$9,700.00 - $300.00 =` **`$9,400.00/月`**（降幅 **`-96.91%`**，年化净省 **`$112,800.00/年`**）

```chart
{
  "data": {
    "values": [
      { "Architecture": "Path A: Cloud Video/ASR APIs + Device SaaS", "CostCategory": "API & Cloud Device Spend", "MonthlyUSD": 5400 },
      { "Architecture": "Path A: Cloud Video/ASR APIs + Device SaaS", "CostCategory": "Engineering & QA Rework Labor ($100/h)", "MonthlyUSD": 4300 },
      { "Architecture": "Path B: Managed Speech PaaS + Appium Grid", "CostCategory": "API & Cloud Device Spend", "MonthlyUSD": 1680 },
      { "Architecture": "Path B: Managed Speech PaaS + Appium Grid", "CostCategory": "Engineering & QA Rework Labor ($100/h)", "MonthlyUSD": 770 },
      { "Architecture": "Path C: Video-to-MD + PromptBrain + VoxNexus + Lusor", "CostCategory": "API & Cloud Device Spend", "MonthlyUSD": 60 },
      { "Architecture": "Path C: Video-to-MD + PromptBrain + VoxNexus + Lusor", "CostCategory": "Engineering & QA Rework Labor ($100/h)", "MonthlyUSD": 240 }
    ]
  },
  "semantic_types": {
    "Architecture": "Category",
    "CostCategory": "Category",
    "MonthlyUSD": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "Path C Cuts 45-Person Multimodal, Edge ASR & Mobile Agent TCO by 96.91% ($9,700 to $300/mo)",
    "subtitle": "Monthly cost breakdown in USD (synthetic model, independently_reproduced=false)",
    "encodings": {
      "x": "Architecture",
      "y": "MonthlyUSD",
      "color": "CostCategory"
    }
  }
}
```

### 5.2 7-Card 4:5 视觉评测报告映射（对齐 `workshops/github-trending-radar/cards.html`）
- **Card 1（Overview & Workbench）**：展示 `R1166` 四大组件如何打通视频转结构化 Markdown、19 份官方规范提示词治理、6 端离线 ASR 与移动真机 MCP。
- **Card 2（Single-Case Deep Dive）**：解析 `AgriciDaniel/prompting-master-brain` 如何通过 60 篇互链笔记与显式 `"gap"` 标注，指导某企业将复杂 Agent Prompt 从 Claude 无损迁移至 Gemini 与 Codex。
- **Card 3（Evaluation Matrix）**：汇总 `video-to-markdown` 关键时刻抽取完整度、`VoxNexus-ASR` 六端内存占用（`24M/28M`）与 `lusor-ai/skills` 真机任务成功率。
- **Card 4（Under the Hood）**：对比 `video-to-markdown` 的时间戳+截图输出格式与 `lusor-ai/skills` 的 `skills/core/` + `skills/apps/` 目录结构。
- **Card 5（Robustness Check）**：测试弱网/断网下 `VoxNexus-ASR` + `Silero VAD` 的端点检测稳定性，以及跨模型提示词评分量表的一致性。
- **Card 6（Latency）**：对比云端长视频上传解析（`45–90 s`）vs 本地关键帧 Markdown 转换（`< 8 s`）与端侧离线 ASR 首字响应（`< 120 ms`）。
- **Card 7（My Take）**：总结 `✅ 强烈推荐场景` 与 `⛔ 不适用场景`，附 `Apache-2.0` + `MIT` 开源许可证核验。

---

## ⑥ 🛠️ 企业引入与架构评审 Checklist（可直接复制用于架构评审会）

- [ ] **内部录屏转 Markdown 敏感帧脱敏（`video-to-markdown`）**：在使用 `clipy-recorder/video-to-markdown` 将客户或测试提交的 Loom/MP4 转化为图文 Markdown 存入 Git Issue 前，是否已检查抽取的关键帧截图中不含明文密钥或客户隐私数据？
- [ ] **跨模型提示词迁移强制引用官方出处与 `"gap"` 审查（`prompting-master-brain`）**：在评审生产环境 System Prompt 变更或跨 Claude/Gemini/Codex 迁移时，是否已接入 `AgriciDaniel/prompting-master-brain` 技能包，核查每一条优化项对应的官方规范日期并按其评分量表打分？
- [ ] **六端离线 ASR 模型权重许可与 VAD 阈值校准（`VoxNexus-ASR-Demo`）**：在基于 `VoxNexusAI/VoxNexus-ASR-Demo` 构建跨端语音应用时，是否已完成 `28M` 中文 / `24M` 英文权重的商用登记核查，并根据车载/办公室噪声环境校准了 `Silero VAD` 静音截断阈值？
- [ ] **真机移动 App 自动化操作边界（`lusor-ai/skills`）**：在通过 `npx skills add lusor-ai/skills` 赋予 Agent 操作 iPhone/Android 真机能力时，是否已将涉及移动支付、实名认证与删除账号的页面列入 `skills/apps/` 的硬性禁止区（Traps to Avoid）？

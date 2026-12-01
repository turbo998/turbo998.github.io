# 57 画风 HTML+GSAP 有声动态图形短片技能、本机无声唇语听写插件、零抢鼠标 Windows 桌面自动化 MCP Pro 与 Antigravity 右侧内嵌 Codex 监控面板选型指南：`pulupulu-motion` vs `lip-dictation` vs `windows-computer-use-pro` vs `antigravity-codex-mcp` vs Power Automate（2026-12-01 Night Round 29 · R973）

> **文风标杆**：严格对标 `ib-vs-ethernet-roce-selection-faq.md`，以通俗问答、Mermaid 选型树/集成架构/时序图、横向选型矩阵、闭式 TCO 演算与架构师 Checklist，一次讲透 **内置 57 套美术风格配方、9 类解说语法与零漂移有声解说管线的 HTML+GSAP 动态图形短片技能（`Alucard0x1/pulupulu-motion`）、在开放式办公室或静音会议中对着摄像头无声动嘴唇即可通过本地 Auto-AVSR 输入指令的 Claude Code 插件（`batanus/lip-dictation`）、具备 `3ms` 找窗、`0px` 物理鼠标移动、独立 STA 进程防卡死、Win11 词级中文 OCR 与原子私密剪贴板的增强版 Windows 桌面 MCP（`Sensrey/windows-computer-use-pro` v3.1）与基于官方 `codex app-server` 及 `SEP-1865` 规范在 Google Antigravity 右侧内嵌 Frosted Graphite 实时监控面板的零依赖 MCP（`poliucode/antigravity-codex-mcp`）** 的企业应用边界与云服务取舍。

![2026-12-01 R29 R973 Architecture & TCO Summary](../../../assets/github-ai-radar-2026-12-01-r29-r973-pulupulu-lipdictation-wincuapro-agycodexmcp.svg)

---

## 📌 一、核心结论速览（选型一句话结论）

1. **如果技术市场、数据分析或教育团队想让 AI Coding Agent 制作带配乐、音效和真人级语音旁白的完整动态图形解释视频（Motion-Graphics Explainer & Data Stories），且要求画面展示数字（如 `$1.2M`）与口播读音（`"one point two million dollars"`）精确映射、字幕时间轴零漂移**：选 **`Alucard0x1/pulupulu-motion`**（12 天 `44★`、`4★/d`，`MIT`，Python）。Agent 直接把整部短片写成 HTML + GSAP 网页（内置 57 种美术风格配方与 9 种叙事语法），用本机 Chrome 逐帧渲染合成有声 MP4。
2. **如果开发者在开放式工位、图书馆、咖啡馆或正在参加静音远程会议时，不方便大声说话唤醒语音输入，双手又不想敲长篇指令**：选 **`batanus/lip-dictation`**（5 天 `44★`、`9★/d`、`5 forks`，`MIT`，TypeScript）。对着 Mac 摄像头无声做出嘴型，本机运行的 `Auto-AVSR` 唇语识别模型直接将文字打进 Claude Code 输入框——全程不录音、视频帧 100% 不出本机，录几十句即可快速适应个人口型。
3. **如果企业需要在 Windows 11 工作站上让 Antigravity / Claude Code / Codex / Cursor 自动操作原生软件或微信/企业自绘 DirectUI 客户端，受够了原版 Computer Use“每次点击抢走你的物理鼠标、点出模态弹窗就卡死 MCP 服务 40 秒、中文输入乱码且污染 `Win+V` 剪贴板历史”**：选 **`Sensrey/windows-computer-use-pro`（Enhanced Windows-MCP `v3.1`）**（6 天 `40★`、`7★/d`，`MIT`，Python）。它实现 `3ms` 纯 Win32 找窗、`0px` 物理鼠标移动、独立 STA 子进程隔离模态框、Win11 原生离线 `zh-Hans-CN` 词级 OCR + `0%` 遮挡外置标尺，以及不污染 `Win+V` 且自动回读校验防误发回车的 Owner-HWND 原子私密剪贴板！若需跨数千台虚拟机的云端企业级无人值守流程机器人，选 **Microsoft Power Automate Hosted RPA**。
4. **如果在 Google Antigravity（尤其是 Orchestrator 编排模式）中调度本机官方 OpenAI Codex，希望既 100% 走官方本地 `codex app-server --stdio` 协议（零封号风险、零外部 Python 依赖），又能在 Antigravity 右侧边栏直接打开一个基于 `SEP-1865` 标准的 Frosted Graphite 实时监控面板（带 3D 旋转粒子球与中英双语切换）**：选 **`poliucode/antigravity-codex-mcp`**（2 天 `41★`、`21★/d`、`6 forks`，`MIT`，Python 3.11+）。
5. **闭式 FinOps 结论（月度 10,000 次 57 画风有声数据短片渲染、无声唇语指令输入、Windows 零抢鼠标后台自动化与 Antigravity-Codex 可视化编排工作流 = 100 批次）**：
   - **Path A（外部动态图形视频外包 + 云端语音识别 API + 商业纯视觉 RPA 席位 + 自研监控面板工程维护）**：`$5,200.00/月` 固定底座 + `$4,200.00/月` 按量计费 = **`$9,400.00/月`**；
   - **Path B（Azure AI Speech/Video + Microsoft Power Automate Hosted RPA + Microsoft Foundry 编排）**：`$2,310.00/月` 底座 + `$1,190.00/月` 用量 = **`$3,500.00/月`**（较 Path A 节省 **62.77%**，具备企业级 RPA 凭据保险箱与 SLA）；
   - **Path C（自建开源组合：`pulupulu-motion` + `lip-dictation` + `windows-computer-use-pro` + `antigravity-codex-mcp`）**：`$58.00/月` 本地工作站环境底座 + `$232.00/月` 零图片 Token 的原生 UIA 树操控与本地渲染耗材 = **`$290.00/月`**（较 Path A 每月净省 **`$9,110.00`**，降幅 **96.91%**；`independently_reproduced: false`，`latency_ms: "not_measured"`）。

---

## 🎯 二、客户与架构师灵魂拷问 Q&A（大白话穿刺）

### Q1：`windows-computer-use-pro v3.1` 相比传统截图流 Computer Use 和早期 Windows MCP 到底强在哪四个工程细节？
- **大白话拆解（四大硬核痛点逐个击破）**：
  1. **不抢鼠标 + 不被模态弹窗卡死（`BM_CLICK` + 独立 STA 子进程）**：普通桌面自动化一跑起来，你的鼠标就被抢走没法干活；更糟的是当 Agent 点了一个会弹出“确认保存吗？”模态对话框（Modal Dialog）的 UIA 按钮时，Windows COM 调用会一直阻塞等待弹窗关闭，直接把整个 MCP Server 卡死 40 秒超时！`v3.1` 对原生 Win32 按钮发后台 `BM_CLICK`，对复杂 UIA 按钮拉起**独立 STA 子进程**隔离 COM 套间，你的物理鼠标全程 `0px` 移动。
  2. **专治微信、企微、游戏登录器等“自绘无 UIA 树”软件（`PrintWindow` + Win11 离线中文词级 OCR + 0% 遮挡外置标尺）**：很多国产客户端用自绘 DirectUI，UIA 树里只有 1 个外框。`v3.1` 用 MSDN 规范 `PrintWindow` 后台抓图（窗口被挡住也能抓），调用 Windows 11 原生离线 `zh-Hans-CN` 词级 OCR 精准定位文字按钮，并在图像**外围**加上 0% 遮挡的真实桌面坐标标尺，杜绝 DPI 缩放偏移。
  3. **根治中文输入乱码、花括号 `{}` 误触回车与剪贴板污染（Owner-HWND 原子私密剪贴板）**：用 `SendKeys` 敲中文或代码时经常和中文输入法打架，甚至把代码里的 `{ENTER}` 当成回车直接把半截消息发出去！`v3.1` 的 `SendToWindow` 采用带排他锁的原子私密剪贴板（标记排除在 `Win+V` 历史与云剪贴板之外，贴完毫秒级恢复用户原剪贴板），且**先回读输入框内容确认无误才允许触发回车（`PASTE_UNVERIFIED` 拦截）**！

### Q2：我们已经有了 `orencut`（33 个静音 Remotion 组件）和 `drawcast`（白板画图配音），为什么还要关注 `pulupulu-motion`？
- **三大视频生成技能的精准分工**：
  - 选 **`orencut`**：当你需要快速生成一段 **3–8 秒的无声 B-Roll 数字滚动或打勾卡片**插进现有剪辑工程；
  - 选 **`drawcast`**：当你想模仿架构师拿马克笔在白板上**边说话边画方框箭头**讲透一个协议流程；
  - 选 **`pulupulu-motion`**：当你要做一部完整的**全屏有声动态图形数据故事片（HTML + GSAP）**——它自带 **57 种美术视觉配方（Art-Style Recipes）** 和 **9 种解释型叙事语法**，并且专门解决了“画面大字显示 `$4.2B`，TTS 口播却读成生硬符号或字幕时间轴错位”的行业难题，在本地 Chrome 中逐帧渲染出带背景音乐、音效和对齐旁白的成片。

### Q3：这套桌面效率与自动化组合有哪些使用边界？
1. **`lip-dictation` 的准确率与发声前人工预览**：作者坦诚说明，纯视觉唇语识别（Auto-AVSR）由于缺乏声带震动信息，对于同口型音素（如 `p/b/m`）天然存在一定歧义；经几十句个人口型微调后准确率显著提升，但文字上屏到输入框后仍建议扫一眼再按回车发送。
2. **`antigravity-codex-mcp` 的 `SEP-1865` 面板支持**：其右侧内嵌的 Frosted Graphite 实时监控与 3D 粒子球基于 MCP `SEP-1865` Apps 规范构建，在支持 MCP Apps 渲染的 Google Antigravity Orchestrator 视图中体验最佳。

---

## 🧭 三、直观可视化图解（Mermaid 选型决策树 + 企业集成架构图 + 业务流时序图）

### 3.1 选型决策树（Decision Tree）

```mermaid
flowchart TD
    A["企业 57画风动态图形片、无声唇语输入、零抢鼠标 Windows MCP 与 Codex 监控面板选型"] --> B{"当前核心场景需求？"}
    B -->|"1. 让 Agent 自动制作有声动态图形短片 (Motion Graphics)"| C{"叙事与视觉复杂度？"}
    C -->|"57套美术配方 + 9类叙事语法 + HTML/GSAP + 零字幕漂移有声成片"| C1["选 Alucard0x1/pulupulu-motion (MIT)"]
    C -->|"33套即挑即用静音 Remotion B-Roll 组件"| C2["选 OrenFang/orencut"]

    B -->|"2. 在安静办公区 / 静音会议中免打字向 Claude Code 下达指令"| D{"环境是否允许出声说话？"}
    D -->|"不允许出声：对着摄像头动嘴唇 + 本地 Auto-AVSR 识别"| D1["选 batanus/lip-dictation (零录音 · 视频不出本机 · MIT)"]
    D -->|"允许出声：多语种实时语音转写"| D2["选 本地 Whisper / Azure AI Speech"]

    B -->|"3. Windows 11 桌面原生软件与自绘客户端 (微信/企微) 自动化"| E{"部署规模？"}
    E -->|"开发/办公单机：3ms找窗 + 0px鼠标 + 独立STA + 离线中文OCR + 私密剪贴板"| E1["选 Sensrey/windows-computer-use-pro (v3.1 · MIT)"]
    E -->|"跨云数千台虚拟机集中无人值守 RPA 调度"| E2["选 Microsoft Power Automate Hosted RPA"]

    B -->|"4. 在 Antigravity Orchestrator 中调度本机官方 Codex 并实时可视化监控"| F{"是否需要右侧内嵌 SEP-1865 监控面板？"}
    F -->|"是：官方 codex app-server + Frosted Graphite 3D 面板 + 零依赖"| F1["选 poliucode/antigravity-codex-mcp (Python 3.11+ · MIT)"]
    F -->|"否：仅需命令行 statusline.py 零 Token 状态栏"| F2["选 JAY201368/codex-castor"]
```

### 3.2 企业端到端集成参考架构图（Enterprise Reference Architecture）

```mermaid
flowchart LR
    subgraph InputAndOrch["1. 无声交互与双模型可视化编排层"]
        LIP["batanus/lip-dictation<br/>(本地 Auto-AVSR 无声唇语输入 · 零音频采集)"]
        ACM["poliucode/antigravity-codex-mcp<br/>(官方 codex app-server + SEP-1865 Frosted Graphite 面板)"]
    end

    subgraph WinExecution["2. 零抢鼠标 Windows 后台执行层 (v3.1)"]
        WCP["Sensrey/windows-computer-use-pro<br/>(3ms Win32 · 独立 STA 防卡死 · Win11 离线中文 OCR · 私密剪贴板)"]
    end

    subgraph MediaRender["3. 57 画风动态图形有声短片渲染层"]
        PLP["Alucard0x1/pulupulu-motion<br/>(57 美术配方 · 9 叙事语法 · HTML+GSAP 逐帧 Chrome 渲染)"]
    end

    LIP -->|"静默注入编码/自动化指令"| ACM
    ACM -->|"调度后台桌面采集与填表"| WCP
    ACM -->|"传入结构化数据指标"| PLP
```

### 3.3 业务全链路时序图（Sequence Diagram）

```mermaid
sequenceDiagram
    autonumber
    actor Arch as 解决方案架构师 (正在高管静音会议中)
    participant Lip as lip-dictation (本地 Auto-AVSR)
    participant Agy as Antigravity + antigravity-codex-mcp
    participant Win as windows-computer-use-pro v3.1
    participant Pulu as pulupulu-motion (HTML+GSAP 引擎)

    Arch->>Lip: 在静音会议中对着摄像头无声动嘴型：“抓取本地ERP月报数据并生成复古科技风讲解视频”
    Lip-->>Agy: 本机唇语识别上屏，触发 Antigravity Orchestrator 并点亮右侧 SEP-1865 3D 监控面板
    Agy->>Win: 调度官方 codex app-server 通过 Windows-MCP v3.1 后台操作自绘客户端
    Win->>Win: 3ms 定位窗口 -> PrintWindow 后台抓图 + Win11 离线中文 OCR -> 0px 鼠标移动与原子私密剪贴板安全提取数据
    Agy->>Pulu: 选用 57 画风中的指定配方与数据故事语法，编写 HTML+GSAP 页面并对齐口播数字与展示数字
    Pulu-->>Arch: 本机 Chrome 逐帧渲染输出零字幕漂移的 1080p 有声数据短片 MP4
```

---

## 📊 四、同类开源与商业云服务横向选型决策矩阵

| 维度 | `Alucard0x1/pulupulu-motion` | `batanus/lip-dictation` | `Sensrey/windows-computer-use-pro` (`v3.1`) | `poliucode/antigravity-codex-mcp` | 同赛道开源竞品（手写 Manim / 语音识别 Whisper / 原版截图 CUA / 无 UI 的 stdio 脚本） | 商业/云托管 PaaS（动效设计外包 + 云端语音 API + UiPath/Power Automate + 商业编排云） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心定位** | 含 57 画风、9 语法与零漂移旁白的 HTML+GSAP 有声短片技能 | 基于本地 Auto-AVSR 模型的 Claude Code 摄像头无声唇语听写插件 | `3ms` 找窗、`0px` 鼠标、独立 STA 与原子剪贴板的增强版 Windows MCP | 基于官方 `codex app-server` 与 `SEP-1865` 内嵌监控面板的 Antigravity MCP | 缺乏配音同步的代码动画、必须出声的麦克风工具或抢鼠标卡死的旧版 CUA | 商业视频制作公司、云端 ASR 计费服务与企业级重型 RPA 平台 |
| **适用场景** | 自动生成带背景乐、音效与精准数字旁白的动态图形解说片 | 开放办公区、图书馆或静音远程会议中免打字、免出声输入指令 | 后台静默操作 Windows 原生软件及微信/自绘客户端且不打断人工键鼠 | 在 Antigravity 中零封号风险调度本机官方 Codex 并实时可视化追踪进度 | 对视频旁白对齐无要求或独占整台虚拟机跑慢速截图点击的场景 | 跨国企业大规模财务机器人集群与影视级广告宣传片采购 |
| **核心差异化亮点** | 展示数字与口播读音分离校准、57 种风格配方、本地 Chrome 逐帧渲染 | 零音频录制、视频 100% 不出本机、几十句样本即可快速适应个人口型 | 独立 STA 防模态框 40s 卡死、Win11 离线中文词级 OCR、`PASTE_UNVERIFIED` 防误发 | Python 3.11+ 零外部依赖、原生支持 `SEP-1865` 右侧毛玻璃 3D 监控面板 | 原版 Windows CUA 遇模态框即卡死，遇中文输入法易乱码或污染 `Win+V` | 99.9% SLA 与集中治理，但按机器人席位/按分钟外包计费昂贵 |
| **集成成本** | 低（安装本地渲染器与 Agent Skill 即可由本机 Chrome 出片） | 低（macOS 本地挂载 Auto-AVSR 模型与 Claude Code 插件） | 低（一键接入 Antigravity / Claude Code / Codex / Cursor） | 极低（Python 3.11+ 零依赖直连本机官方 Codex） | 中~高 | 低~中（商业席位采购） |
| **运维复杂度** | 极低（页面即文本源码，无云端渲染农场） | 极低（纯本机推理） | 极低（无状态本地 Win32/UIA/OCR 服务） | 极低（零第三方包依赖） | 中 | 极低（全托管云服务） |
| **开源协议** | `MIT` | `MIT` | `MIT` | `MIT` | `MIT` / `Apache-2.0` | 商业专有订阅 |
| **月度 TCO（10k 次工作流）** | 归入组合总计 **`$290.00/月`** | 归入组合总计 **`$290.00/月`** | 归入组合总计 **`$290.00/月`** | 归入组合总计 **`$290.00/月`** | 约 `$600.00–$1,250.00/月`（含全屏截图视觉 Token 与模态框超时重跑浪费） | **Path A: `$9,400.00/月`** / **Path B (Azure): `$3,500.00/月`** |

---

## 🧪 五、应用落地定量收益 / 闭式 TCO 对比与 7-Card 报告映射

### 5.1 基准负载假设（10,000 次/月 = 100 批次 × 100 次动态图形出片、静默指令输入、Windows 后台自动化与双模型编排工作流）
- **业务规模**：40 人解决方案架构、运营自动化与技术内容团队，每月执行 **10,000 次** 混合工作流（含 HTML+GSAP 有声数据解说片渲染、开放办公区/会议静默唇语指令下达、Windows 11 桌面原生与自绘客户端后台无感自动化、以及 Antigravity 调度本地 Codex 可视化编排，折合 `100` 个标准批次）。
- **数据溯源声明**：仓库元数据全部来自 `2026-12-01` GitHub API 实测抓取（见 `evidence/trending-daily-2026-12-01-audit.json`）；上游作者报告的 `3ms` Win32 找窗指标标记为 `anonymized_reported (independently_reproduced=false)`，本班次统一标注 `latency_ms: "not_measured"`。

| 成本项 / 路径 | Path A：商业视频外包 + 云端语音 API + 商业纯视觉 RPA 席位 + 自研监控面板维护 | Path B：Azure 企业级托管架构（Azure AI Speech/Video + Power Automate Hosted RPA + Microsoft Foundry） | Path C：自建开源工作台（`pulupulu-motion` + `lip-dictation` + `windows-computer-use-pro` + `antigravity-codex-mcp`） |
| :--- | :--- | :--- | :--- |
| **月度固定底座成本（Fixed Base）** | **`$5,200.00 / 月`**（商业视频动效外包保底 `$2,100` + 商业视觉 RPA 无人值守席位 `$1,900` + 语音与面板服务 `$1,200`） | **`$2,310.00 / 月`**（Power Automate Hosted RPA 基础池 + Azure AI Speech/Video + Foundry） | **`$58.00 / 月`**（本地 Windows 11 / macOS 工作站环境分摊） |
| **每 100 次工作流边际成本（Marginal / 100 runs）** | **`$42.00 / 100 次`**（每步全屏截图视觉 Token + 模态框卡死超时重跑 + 按秒视频云渲染点数） | **`$11.90 / 100 次`**（云端 RPA 执行分钟数 + 批处理 TTS 语音合成费） | **`$2.32 / 100 次`**（原生 Win32/UIA `0 图片 Token` 操控 + 本机 Chrome 逐帧零云费渲染） |
| **10,000 次/月（100 批次）变动成本** | **`$4,200.00 / 月`**（`100 × $42.00`） | **`$1,190.00 / 月`**（`100 × $11.90`） | **`$232.00 / 月`**（`100 × $2.32`） |
| **月度总拥有成本（Total Monthly TCO）** | **`$9,400.00 / 月`**（基准 Baseline） | **`$3,500.00 / 月`**（较 Path A 节省 `$5,900.00/月`，**-62.77%**） | **`$290.00 / 月`**（较 Path A 节省 **`$9,110.00/月`**，**-96.91%**） |

---

## 🛠️ 六、企业引入与架构评审 Checklist

- [ ] **【口播数字与展示数字双轨校验】在 `pulupulu-motion` 脚本中启用 Spoken-vs-Display 数字分离规则**：确保图表上展示简写（如 `$4.2B`）时，TTS 旁白轨传入完整自然语言读法，消除字幕与语音错位。
- [ ] **【口型微调与发送前人工确认】首次使用 `lip-dictation` 时完成个人几十句口型校准**：保持“唇语转文字上屏后由人工目视确认再回车执行”的安全习惯，防止同口型词汇误触发高危命令。
- [ ] **【强制开启 `PASTE_UNVERIFIED` 拦截与 `--no-control` 模式】在 `windows-computer-use-pro v3.1` 中启用原子私密剪贴板回读校验**：确保向微信、企微或内部 ERP 窗口自动填入文本时，不污染系统 `Win+V` 剪贴板且未完成回读比对绝不自动发送回车。
- [ ] **【官方 `codex app-server` 协议校验】确认 `antigravity-codex-mcp` 绑定本机官方已登录的 Codex 客户端**：利用右侧 `SEP-1865` 监控面板实时观察子任务状态，杜绝使用任何非官方逆向接口。

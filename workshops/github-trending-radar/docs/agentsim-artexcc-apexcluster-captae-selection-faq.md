# Linux 免 Mac 运行 iOS 模拟器 Agent（`Developing-Gamer/agent-sim`）、69 工具自主渗透测试平台（`sresarehumantoo/ARTEX-CC`）、六大厂商三权分立多 Agent 集群（`Johnson-Durui/ApexCluster`）与本地音视频字幕检索及整站复刻库（`sol1560/Captae`）企业选型与集成架构 FAQ

> **文档类型**：企业级 AI 解决方案架构师（AI Solution Architect）选型决策与端到端集成架构指南（对标 `ib-vs-ethernet-roce-selection-faq.md` 标杆文风）  
> **覆盖日期与轮次**：2026-11-30 Night Round 10（累计第 **935** 轮 `R935`）  
> **核心覆盖项目**：
> - **`Developing-Gamer/agent-sim`**：`★ 647` · **`72 ★/d`（近 9 天新建黑马 `#25`）** · `64 forks` · `Apache-2.0` · `Rust`（基于 `x86Sim` 在普通 x86-64 Linux 虚拟机上免 Mac、免 GPU 运行 Apple iOS 模拟器的 Agent 操控层：提供 15 个 MCP 工具、紧凑 `@e1/@e2` 文本快照与 SSH 透传，开机仅需 `12–30s`）
> - **`sresarehumantoo/ARTEX-CC`**：`★ 392` · **`44 ★/d`（近 9 天新建黑马 `#38`）** · `143 forks` · `AGPL-3.0` · `Go`（直接复用现有 Claude Code 订阅、零额外 API Key 的自主渗透测试平台：暴露 69 个 MCP 工具、PostgreSQL 资产与探索双图谱、内置 HTTP 流量录制代理与断点续测 `graph_overview`）
> - **`Johnson-Durui/ApexCluster`**：`★ 320` · **`29 ★/d`（近 11 天新建黑马 `#45`）** · `15 forks` · `MIT` · `TypeScript`（横跨 Anthropic/OpenAI/Google/xAI/DeepSeek/Meta 六大厂商的本地三权分立多 Agent 工程集群：自动剥离 `*_API_KEY` 优先复用本地订阅、支持最高 64 并发 Worker、不可变 Docker 沙箱与 Gate A/B 双关卡验收）
> - **`sol1560/Captae`**：`★ 1,494` · **`374 ★/d`（近 4 天新建黑马 `#14`）** · `193 forks` · `AGPL-3.0` · `Rust`（本地优先的音视频片段下载、直播录制、本地 `faster-whisper` 字幕全文检索与 30 页离线整站复刻素材库，内置细粒度权限开关的 AI 助手 MCP Server）  
> **阅读耗时**：约 8 分钟 | **适用角色**：移动研发与 QA 平台负责人、企业红蓝对抗与 AppSec 架构师、AI 工程效能总监、数字资产与竞品研究负责人、FinOps 架构师

---

## ① 📌 核心结论速览（Executive Summary — 选型一句话结论）

先抛开虚拟化系统调用与图数据库表结构，用通俗大白话回答企业研发、安全与产品团队最关心的四个核心问题：**“它们是什么？能帮企业砍掉哪四块昂贵的硬件与云服务开支？和商业云服务比怎么选？”**

1. **它们解决的完整企业级移动测试、红队验真、多厂协同与本地素材复刻闭环**：
   - 企业在推进全平台应用交付与安全验收（**多厂商模型协同开发 → Linux CI 跑 iOS 自动化测试 → 上线前自主渗透测试 → 竞品音视频与交互网页离线归档**）时，长期面临四大高成本瓶颈：
     1. **跑 iOS 模拟器自动化测试必须租用天价云端 Mac 机器**：GitHub Actions 或云厂商的 macOS Runner 计费倍率高达 Linux 机器的 **10 倍**（或逼迫企业采购维护专门的 Mac mini 机柜），只为了装个 `.ipa` 点几下界面；
     2. **跨厂商多 Agent 协同既怕单家模型“既当运动员又当裁判员”，又怕重复买多份 API 预算**：工程师电脑上明明已经买了 Claude Pro/Max 和 ChatGPT Plus/Pro 订阅，但跑多 Agent 框架时却还要额外充值按量计费的 API Key；
     3. **自主渗透测试工具既烧 Token 又容易“断片失忆”**：传统 AI 渗透工具自带死循环 Agent 狂烧独立 API 账单，且一旦中断第二天重开就忘了昨天扫过哪些子域名、抓过哪些数据包；
     4. **竞品参考视频与动态网页随时下架、且整段下载太占空间**：产品与设计团队想只截取 2 小时发布会里的 3 分钟片段、按字幕里说过的某句话秒搜历史素材，或者把竞品 30 个动态交互网页原样录下来断网回放并转成干净 HTML/CSS 工程，传统下载器根本做不到。
   - 今晚 Round 10（`R935`）精选的四个高热度开源项目，恰好组成了企业**“六厂三权分立研发集群 + 普通 Linux 免 Mac 跑 iOS 测试 + 69 工具持久化自主渗透 + 本地字幕检索与整站复刻库”**的降本王牌组合：
     - **用 `Developing-Gamer/agent-sim` 在普通廉价 Linux 虚拟机上免 Mac、免 GPU 跑 iOS 模拟器测试**：构建于 `x86Sim` 之上，在普通 Ubuntu 24.04 x86-64 虚拟机（8 核 / 16GB 内存）上 `12–30 秒` 即可启动 Apple iOS 运行时。它不靠昂贵的逐帧截图喂给视觉模型，而是将 iOS 屏幕解析为极简 `@e1 button "General" (201,320)` 文本快照，暴露 **15 个标准 MCP 工具**（`snapshot`、`tap`、`type`、`install` 等，支持通过 `ssh my-linux-vm agent-sim mcp` 远程无损透传），默认 2x 精简特效极速滑动，需要高保真截图时一键切换 `--fidelity high`。
     - **用 `Johnson-Durui/ApexCluster` 实现“六大厂商三权分立 + 零额外 API 费”的生产级工程交付**：原生编排 Anthropic、OpenAI、Google、xAI、DeepSeek、Meta 六大厂商模型（方案发散、主区构建、异厂交叉评审、独立席位验收严格分离），内置 **Gate A（PRD/架构签收）与 Gate B（交付包签收）** 双人工关卡、最高 `64` 并发 Worker 池、不可变 Docker 沙箱与 14 项内置开源技能；最实用的是其子进程启动前自动剥离全部 `*_API_KEY` 环境变量，**100% 直接复用开发者本机已登录的 Claude Code 与 Codex 订阅额度**。
     - **用 `sresarehumantoo/ARTEX-CC` 直接拿现有 Claude 订阅跑企业级持久化渗透测试**：将上游 ARTEX 渗透模型封装为 **69 个 MCP 工具**供 Claude Code 直接调用（零独立 API Key、零额外 Token 账单）。所有发现的域名、端口、凭据、测试覆盖率与内置录制代理（Recording Proxy）抓到的 HTTP 报文全部实时持久化进 **PostgreSQL 资产与探索双图谱**——今天下班暂停，明天一句 `graph_overview` 立即无缝续测并自动生成完整渗透报告。
     - **用 `sol1560/Captae` 打造支持“只下一段、直播录制、字幕搜片与 30 页整站离线复刻”的本地 MCP 素材库**：Rust 编写的跨平台本地媒体与网页归档中枢。支持流媒体按时间段精准截取（`--section 1:23-4:56`，无需下完全片）、直播流限时录制（`--record-live`）、本机 `faster-whisper` 离线转写字幕并按台词全文检索、用自有模型仅凭标题+前 300 字字幕低 Token 自动分类，更能**一键将多达 30 页的动态网站连同全部网络请求原样录制到本地断网交互回放**，并联动 `magpie` 经 3 轮视觉截图比对自动重写出干净的 HTML/CSS 工程代码。
2. **一句话选型核心结论**：
   - **选商业云托管方案（GitHub Actions macOS 10x 计费 Runner + 商业自动化渗透 SaaS + 多厂商按量 API 充值 + 云端素材网盘）**：适合硬件与安全预算极其宽裕、不介意 10 倍 macOS CI 溢价且无内网离线归档需求的团队；
   - **选 `agent-sim` + `ARTEX-CC` + `ApexCluster` + `Captae` 自建全栈工作台**：适合 **20–200+ 人规模的移动应用研发、企业安全红蓝对抗、全栈产品工程与竞品情报团队**。在 40 人跨职能研发与安全团队基准下，可将月度综合 TCO 从 **$10,150.00/月** 降至 **$335.00/月**（净省 **$9,815.00/月，降幅 -96.70%**），同时彻底摆脱测试环境对物理 Mac 的硬件绑定并实现跨厂商三权分立质量验真。

---

## ② 🎯 客户与架构师灵魂拷问 Q&A（聚焦业务场景、架构落地与选型边界）

### Q1：【应用场景与选型边界】这四个开源项目分别解决企业工程与安全中的什么具体痛点？何时该用它们，何时仍需保留物理 Mac 或商业云服务？

**A：按“跨厂多 Agent 协同编码 → Linux 跑 iOS 模拟器测试 → 持久化自主渗透验真 → 本地多模态与整站复刻”四个环节精准切分边界：**

1. **环节一：多模型协同开发与交叉验收（`Johnson-Durui/ApexCluster` vs 单一厂商 Agent 自写自审 vs 全量购买多厂商业 API）**
   - **真实业务痛点**：让同一个大模型既写 PRD、又写代码、再自己做 Code Review，往往把需求理解偏差一路带到线上；但如果为每个工程师同时配置 6 家大模型厂商的按量 API Key，月底账单直接失控。
   - **何时必选 `ApexCluster`**：当团队成员已配备 Claude Pro/Max 或 ChatGPT Plus/Pro 本地订阅，希望通过**环境隔离自动复用本地订阅（零额外 API 账单）**，并实行严格的**“跨厂商三权分立”**（例如由 Claude 澄清编排、Gemini 发散方案、GPT 构建实现、异厂模型交叉评审与独立验收），辅以 Gate A / Gate B 人工关卡与不可变 Docker 沙箱时。

2. **环节二：iOS 移动应用自动化 UI 测试与 Agent 探索（`Developing-Gamer/agent-sim` vs 租用云端 Mac Runner / 真机农场）**
   - **真实业务痛点**：企业后端和 CI 流水线全都跑在廉价的 Linux x86-64 服务器上，唯独 iOS 客户端一跑自动化 UI 测试就得买昂贵的 macOS 云主机；而且传统截图式 UI 自动化每次操作都要先等截图、再传大图给多模态模型，又慢又费 Token。
   - **何时必选 `agent-sim`**：在 **日常 PR 功能冒烟测试、UI 布局/可访问性巡检与 Coding Agent 自主交互调测** 阶段，直接在普通 8 核 / 16GB 的 Ubuntu 24.04 Linux 虚拟机上运行 `agent-sim`。每次 `tap` 或 `scroll` 动作执行后直接返回紧凑的 `@e1/@e2` 控件树快照（省去二次查询轮次），且支持笔记本 Agent 通过 `ssh my-linux-vm agent-sim mcp` 远程驱动服务器上的 iOS 模拟器。
   - **何时仍需物理 Mac / Apple 真机（与昨晚 R1 `R926` 互补）**：涉及 Apple Metal 底层重度 3D 游戏渲染性能压测、蓝牙/相机硬件外设调用，或最终上架 App Store 的官方 Xcode 归档签名时，仍使用物理 Mac；而 90% 的日常业务流与 UI 交互测试全部卸载至廉价 Linux `agent-sim` 节点。

3. **环节三：授权范围内的持续渗透测试与安全验真（`sresarehumantoo/ARTEX-CC` vs 传统一次性漏扫脚本 vs 昂贵商业 AI 渗透 SaaS）**
   - **真实业务痛点**：商业 AI 渗透平台按目标资产数或 Token 消耗高额收费；而普通开源安全 Agent 把状态全塞在上下文窗口里，跑半小时上下文满了就开始忘事、重复扫同一个接口，且没有完整的 HTTP 原始请求抓包证据链。
   - **何时必选 `ARTEX-CC`**：在企业获得明确书面授权的内部预发环境或红蓝演练中，利用其 **“Claude Code 出大脑（复用现有订阅）+ ARTEX-CC 出双手（69 个 MCP 工具 + PostgreSQL 双图谱 + 内置 Recording Proxy）”** 架构。它把资产关系与探索意图全部外化到 PostgreSQL 图谱中，支持跨多天、多实例协同作业，并自动保存每一条漏洞的 HTTP 原始流量证据。

4. **环节四：外部参考视频切片、离线字幕检索与竞品整站复刻（`sol1560/Captae` vs 命令行裸跑 `yt-dlp` vs 手工扒网页）**
   - **真实业务痛点**：产品经理和设计师收集了上百个竞品演示视频和活动落地页，过两周想找“哪段视频提到了多租户计费”根本翻不到，或者当初收藏的竞品网页已经改版下线；用 `yt-dlp` 只能把 3 小时直播全下下来再手动剪。
   - **何时必选 `Captae`**：需要 **按时间段精准流式截下载（`--section`）**、**直播实时受控录制（`--record-live --max-minutes`）**、**本地 `faster-whisper` 转写后按台词搜视频**，以及通过右键 **“复刻整站（最多 30 页请求级录制离线回放）”** 并联动 `magpie` 自动对照截图生成可编辑的 HTML/CSS 工程时。

---

### Q2：【端到端集成架构】如何将 `Captae`、`ApexCluster`、`agent-sim` 与 `ARTEX-CC` 串联成企业级“竞品复刻 → 跨厂三权分立研发 → Linux iOS 联调 → 69 工具渗透验真”闭环流水线？

**A：构建“四层企业级全栈竞品工程、跨厂多 Agent 交付与移动/安全联调架构”：**

1. **第一层：本地多模态参考素材库与整站复刻输入层（`sol1560/Captae` MCP Server）**
   - 产品与设计团队通过 `Captae` 浏览器插件与桌面端，按时间区间（`--section`）截取行业标杆演示片段、录制技术直播，并通过本地 `faster-whisper` 生成可检索字幕库。
   - 对目标参考网站执行“复刻整站（最多 30 页离线请求录制）”，联动 `magpie` 经最多 3 轮视觉截图比对产出干净的初始 HTML/CSS 原型，或通过 `Captae` 的受控 MCP Server 将“文字稿 + 关键画面”直送下游研发集群。

2. **第二层：跨六大厂商三权分立编排与双关卡研发层（`Johnson-Durui/ApexCluster` Command Deck）**
   - 在 `ApexCluster` 的 React 19 指挥台中输入业务目标，系统自动清理子进程 `*_API_KEY` 以优先复用本机 Claude Code / Codex 订阅，并拉起不可变 Docker 沙箱与最高 `64` 并发 Worker 池。
   - **三权分立与双关卡流转**：先由架构集群（如 `Claude Fable` + `Gemini Carbon`）并行产出 PRD、架构文档与原型，在 **关卡 A（Gate A）** 停下交由架构师签收；随后由构建席位（`GPT Sol` / `Claude Opus`）编写前后端与移动端代码，由异厂席位交叉评审并由独立席位（`GPT Astra`）执行 **关卡 B（Gate B）** 验收。

3. **第三层：Linux x86-64 免 Mac iOS 模拟器交互调测层（`Developing-Gamer/agent-sim` over SSH MCP）**
   - 针对交付的 iOS 客户端包（`.ipa`）或移动 Web 页面，`ApexCluster` 中的测试 Agent 通过 SSH Stdio 透传（`ssh linux-ci-vm agent-sim mcp`）连接内网 Linux 虚拟机上的 `agent-sim`。
   - 在 `12–30 秒` 内拉起 iOS 模拟器，调用 `install`、`launch`、`snapshot`、`tap`、`type`、`scroll` 等 15 个 MCP 工具遍历全量业务路径；平时以默认 2x 极速模式验证功能流，最终签收前开启 `--fidelity high --device hifi` 生成 3x 视网膜级截图附入 Gate B 报告。

4. **第四层：69 工具持久化图谱自主渗透测试层（`sresarehumantoo/ARTEX-CC` + PostgreSQL）**
   - 在预发环境上线前，安全验证席位通过 Claude Code 挂载 `ARTEX-CC` 的 **69 个 MCP 工具**。
   - 所有探测命令强制经过 `ARTEX-CC` 内置的 **HTTP 录制代理（Recording Proxy）** 发往被测靶标；发现的每个子域、API 路由、越权漏洞与请求响应报文自动写入 **PostgreSQL 资产与探索双图谱**，支持多实例协同（Multi-Instance Coordination）并在 Web UI 实时导出合规渗透测试报告。

---

### Q3：【核心机制与优缺点边界】在生产环境落地这四个项目时，架构师必须严守哪些法律合规红线、开源协议传染性与技术边界？

**A：四大核心技术机制与生产防踩坑指南如下：**

1. **`sresarehumantoo/ARTEX-CC` 与 `sol1560/Captae` 的 `AGPL-3.0` 协议隔离与授权合规红线**：
   - **核心优势**：两者均提供工业级完整功能与标准 MCP 接口。
   - **架构防坑点**：① **法律与授权铁律**：`ARTEX-CC` 属于主动进攻型渗透测试平台，**必须且只能在企业拥有明确所有权或书面渗透授权的内部靶场/预发环境中使用**，严禁指向未授权外部域名，且必须开启其内置 Recording Proxy 留存完整审计轨迹；② **开源协议隔离（AGPL-3.0）**：`ARTEX-CC` 与 `Captae` 均采用 **AGPL-3.0** 协议——企业应将其作为**独立的内部测试/工具进程通过 MCP 协议（Stdio / JSON-RPC）调用**，严禁将其源码直接静态编译进企业闭源商业发行软件中；对于 `Captae` 下载或复刻的外部音视频与网页，仅限内部竞品研究与学习参考，严禁抓取付费 DRM 内容或侵犯第三方版权对外商用分发。

2. **`Developing-Gamer/agent-sim` 的“Linux x86Sim 兼容性边界与双档保真度切换”**：
   - **核心优势**：彻底打破“没有苹果电脑就不能让 Agent 调测 iOS 应用”的物理限制，且每次动作直接携带执行后的新屏幕快照返回（减少一半 MCP 往返轮次）。
   - **架构防坑点**：`agent-sim` 明确处于早期快速迭代阶段（详见其 `docs/KNOWN_ISSUES.md`），运行在普通 Ubuntu 24.04 x86-64 机器上（建议 `>=8 vCPU`、`16 GB` 内存、`60 GB` 磁盘，首次 `agent-sim setup` 需约 30 分钟下载 `8 GB` Apple iOS Runtime）。架构师在跑高并发功能回归时应使用默认的 **2x 减特效模式（滚动速度快一倍）**，仅在需要像素级视觉毛玻璃/阴影验收时才额外启动 `--fidelity high` 实例。

3. **`Johnson-Durui/ApexCluster` 的“本地订阅环境变量剥离与缺席位弹性降级”机制**：
   - **核心优势**：即使开发者只配齐了 6 大厂商中的 2–3 家，也能通过“缺模型照样自由配队”弹性重组三权分立角色。
   - **架构防坑点**：为确保双模型评审工作台（`/api/runs`）严格消耗本机包月订阅而不误扣按量计费账单，必须保持其内置的**子进程环境变量清洗机制**（自动剥离 `ANTHROPIC_API_KEY`、`OPENAI_API_KEY`、`CODEX_API_KEY` 等），并在执行无人值守构建时开启不可变 Docker 沙箱（Immutable Docker Sandbox）。

4. **`sol1560/Captae` 的“直播录制限时保护与 MCP 工具最小权限开放”**：
   - **核心优势**：当 AI 助手通过 MCP 让 `Captae` 录制直播流时，内置了**默认最多 10 分钟（最高上限 180 分钟）自动停止并保存**的防撑爆机制，且异常退出后下次启动会自动恢复未整理切片（原始临时数据保留 7 天自动清理）。
   - **架构防坑点**：在企业工作站启用 `Captae` 的 MCP Server 时，管理员应在“设置 -> AI 助手”面板中按需关闭高消耗工具（仅开放 `查素材库`、`字幕`、`发给 AI` 等必要接口），并利用其内置的“仅发送标题+简介+前 300 字字幕开头”机制实现极低 Token 消耗的自动标签归档。

---

## ③ 🧭 直观可视化图解（选型决策树 + 企业集成参考架构图 + 业务流时序图）

### 3.1 企业跨厂多 Agent 编排、Linux iOS 调测、自主渗透与多模态归档选型决策树

```mermaid
flowchart TD
    Start["🏢 企业跨厂工程协同、移动调测、红队渗透与素材库选型"] --> Q1{"当前亟待解决哪类工程或成本痛点？"}

    Q1 -->|"1. 单一模型自写自审质量差，且不想重复买多份按量 API"| ClusterCheck{"团队是否已有 Claude Pro / ChatGPT Plus 等本地订阅？"}
    ClusterCheck -->|"希望零额外 API 费实现跨厂商三权分立 (发散/构建/评审/验收)"| ApexCluster["✅ 部署 Johnson-Durui/ApexCluster (MIT)<br/>• 自动剥离 *_API_KEY 复用本机订阅 + 6 大厂商自动路由<br/>• Gate A (PRD/架构) & Gate B (交付包) 双关卡 + 64 并发 Worker<br/>• 不可变 Docker 沙箱 + 14 项内置开源 Skills"]

    Q1 -->|"2. 跑 iOS 模拟器测试被迫租用 10 倍高价的云端 Mac 机器"| SimCheck{"测试内容是常规业务流/UI 交互还是底层 Metal 硬件？"}
    SimCheck -->|"底层 Metal 重度 3D 压测 / 最终 Xcode 官方签名上架"| PhysicalMac["保留少量物理 Mac / 真机节点"]
    SimCheck -->|"90% 日常 .ipa 安装、UI 交互、文本树快照与 CI 冒烟"| AgentSim["✅ 在普通 Linux VM 部署 Developing-Gamer/agent-sim<br/>• 基于 x86Sim 免 Mac 免 GPU 在 Ubuntu x86-64 运行 iOS<br/>• 12-30s 启动 + @e1/@e2 文本快照 + 15 个 MCP 工具 (支持 SSH 透传)"]

    Q1 -->|"3. 上线前安全渗透测试靠人工或易断片失忆的临时脚本"| PentestCheck{"是否在已获授权靶场且希望复用现有 Claude 订阅？"}
    PentestCheck -->|"需要持久化资产图谱、流量抓包证据链与断点续测"| ArtexCC["✅ 引入 sresarehumantoo/ARTEX-CC (69 MCP Tools)<br/>• Claude Code 出大脑 (0 额外 API 费) + ARTEX 出双手<br/>• PostgreSQL 资产与探索双图谱 (graph_overview 跨天续测)<br/>• 内置 HTTP Recording Proxy 完整留存漏洞流量证据"]

    Q1 -->|"4. 竞品参考视频按台词检索、只下一段或 30 页动态整站复刻"| MediaCheck{"是否需要本地离线字幕库、直播录制与网页转代码？"}
    MediaCheck -->|"需要流式截片段 + faster-whisper 字幕搜片 + 整站复刻"| Captae["✅ 部署 sol1560/Captae (Rust + MCP Server)<br/>• --section 只下一段 + --record-live 直播限时录制<br/>• 本地 faster-whisper 转写搜字幕 + 300字摘要低成本 AI 分类<br/>• 30 页请求级离线整站复刻 + 联动 magpie 3 轮视觉比对转 HTML/CSS"]
```

---

### 3.2 企业级“竞品整站复刻 → 六厂三权分立研发 → Linux iOS 调测 → 69 工具渗透验真”参考架构图

```mermaid
flowchart TB
    subgraph ArchiveLayer["📦 第一层：本地音视频字幕检索与整站复刻素材库 (sol1560/Captae)"]
        MediaIngest["精准片段下载 (--section) & 直播限时录制 (--record-live <=180m)<br/>本地 faster-whisper 离线语音转写 · 按字幕台词毫秒级检索"]
        SiteClone["30 页动态网页请求级离线复刻 & magpie 视觉重构<br/>对照原网页截图最多 3 轮迭代生成干净 HTML/CSS · 受控 MCP Server"]
    end

    subgraph WorkbenchLayer["🏛️ 第二层：六大厂商三权分立多 Agent 工程集群 (Johnson-Durui/ApexCluster)"]
        SubIsolation["本地订阅零 API 费通道 & 不可变 Docker 沙箱<br/>自动剥离 *_API_KEY 复用 Claude Pro / ChatGPT Plus 订阅 · 最高 64 并发 Worker"]
        TriadGates["跨厂三权分立路由与 Gate A / Gate B 双人工关卡<br/>Claude Fable 编排 · Gemini 发散 · GPT Sol 构建 · Claude Opus 互评 · GPT Astra 验收"]
    end

    subgraph SimLayer["📱 第三层：普通 Linux 免 Mac iOS 模拟器交互测试层 (Developing-Gamer/agent-sim)"]
        X86SimVM["Ubuntu 24.04 x86-64 VM (基于 x86Sim · 免 Mac 免 GPU)<br/>12–30s 极速启动 Apple iOS Runtime · 默认 2x 极速模式 & --fidelity high 3x 模式"]
        SimMcp["15 个 iOS 操控 MCP 工具 (支持 SSH Stdio 跨机透传)<br/>install (.ipa) · launch · snapshot (@e1/@e2 文本树) · tap · type · scroll"]
    end

    subgraph PentestLayer["🛡️ 第四层：69 工具持久化双图谱自主渗透测试层 (sresarehumantoo/ARTEX-CC)"]
        ArtexMcp["69 个渗透测试 MCP 工具 (复用 Claude Code 订阅)<br/>graph_overview · set_goals · insert_assets · add_intent · record_fact"]
        ProxyGraph["内置 HTTP Recording Proxy & PostgreSQL 双图谱持久化<br/>全量请求/响应取证 · 跨天断点续测 · 多实例协同与自动化合规报告"]
    end

    MediaIngest --> SiteClone
    SiteClone -->|"参考原型与字幕文稿"| SubIsolation
    SubIsolation --> TriadGates
    TriadGates -->|"编译产出 .ipa 与移动端页面"| X86SimVM
    X86SimVM --> SimMcp
    SimMcp -->|"返回每步操作后的新屏幕快照"| TriadGates
    TriadGates -->|"部署预发靶标触发安全验收"| ArtexMcp
    ArtexMcp --> ProxyGraph
    ProxyGraph -->|"输出零高危漏洞取证报告"| TriadGates
```

---

### 3.3 全链路竞品复刻、跨厂三权分立构建、Linux iOS 自动化测试与 ARTEX-CC 渗透验收时序图

```mermaid
sequenceDiagram
    autonumber
    actor Lead as 研发总监 / 安全架构师
    participant Cap as sol1560/Captae (本地素材与整站库)
    participant Apex as Johnson-Durui/ApexCluster (六厂集群)
    participant Sim as Developing-Gamer/agent-sim (Linux iOS)
    participant Artex as sresarehumantoo/ARTEX-CC (PostgreSQL 渗透图谱)

    Lead->>Cap: 1. 截取参考演示片段 (--section) 并对目标参考站点执行“复刻整站”
    Cap-->>Apex: 2. 本地 faster-whisper 转写字幕 + magpie 3 轮截图对照产出初始 HTML/CSS
    Lead->>Apex: 3. 一句话下达开发指令；ApexCluster 剥离 *_API_KEY 复用本地多平台订阅
    Apex-->>Lead: 4. 架构集群产出 PRD、架构文档与原型，触发【关卡 A】人工签收
    Lead-->>Apex: 5. 批准关卡 A；异厂 Worker 在不可变 Docker 沙箱内并行实现后端与 iOS 客户端
    Apex->>Sim: 6. 通过 ssh linux-vm agent-sim mcp 连接普通 Linux 虚拟机，安装 .ipa 并 boot (15s)
    Sim-->>Apex: 7. 执行 snapshot -> tap @e2 -> type，每步直接返回最新屏幕文本树与高保真截图
    Apex->>Artex: 8. 预发环境就绪，Claude Code 调用 ARTEX-CC 的 69 个 MCP 工具启动授权渗透测试
    Artex->>Artex: 9. 经 Recording Proxy 抓包测试 API，将资产、路径与凭据写入 PostgreSQL 双图谱
    Artex-->>Apex: 10. 输出完整覆盖率与零高危漏洞报告（支持 graph_overview 随时复查）
    Apex-->>Lead: 11. 汇总 PRD、源码、Linux iOS 测试录屏与渗透报告，触发【关卡 B】最终交付签收
```

---

## ④ 📊 同类开源与商业云服务横向选型决策矩阵

以下矩阵从**核心定位、最适用企业场景、量化技术指标、安全与合规要点、开源协议与月度 TCO** 六个维度，对比本轮四大项目与传统商业云采购方案：

| 对比维度 | `Developing-Gamer/agent-sim` (`★ 647` · `#25` `72 ★/d`) | `sresarehumantoo/ARTEX-CC` (`★ 392` · `#38` `44 ★/d`) | `Johnson-Durui/ApexCluster` (`★ 320` · `#45` `29 ★/d`) | `sol1560/Captae` (`★ 1,494` · `#14` `374 ★/d`) | 传统商业方案（云端 Mac Runner + 商业渗透 SaaS + 多厂按量 API + 云网盘） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 在**普通 Linux x86-64 虚拟机上免 Mac、免 GPU 运行 Apple iOS 模拟器的 Agent 操控层** | 复用 Claude Code 订阅的 **69 工具、PostgreSQL 双图谱自主渗透测试平台** | 横跨 **6 大模型厂商、复用本地订阅的三权分立多 Agent 软件工程集群** | 本地优先的**音视频区间下载、直播录制、离线字幕搜索与 30 页整站复刻 MCP 库** | 租用 10 倍高价云 Mac 节点 + 采购商业渗透按资产包 + 重复充值多厂 API |
| **最适用企业场景** | 在廉价 Linux CI 节点上让 Coding Agent 自动安装 `.ipa`、点按调测 iOS 应用与 Safari 网页 | 企业内部预发环境授权红蓝对抗、跨天断点续测、多实例协同与 HTTP 流量取证 | 从一句话需求到 PRD（关卡 A）、异厂编码互审、独立验收（关卡 B）的全流程受控交付 | 精准截取竞品视频片段、录制直播、本地转写按台词搜片、离线归档复刻动态网页 | 预算无限、所有 CI 均跑在物理 Mac 机房且完全依赖外部安全公司人工渗透的团队 |
| **量化工程指标** | **`12–30s` 极速开机**、**15 个 MCP 工具**、`@e1/@e2` 文本快照、默认 2x 极速与 `3x` 高保真双档 | **69 个 MCP 工具**、**0 额外 LLM API 账单**、PostgreSQL 持久化图谱、内置 Recording Proxy | 编排 **6 大前沿厂商**、最高 **64 并发 Worker**、内置 **14 项开源技能**、React 19 指挥台 | **`--section` 秒级截流**、直播录制默认 **10m/最高 180m**、最多 **30 页整站复刻**、300 字摘要分类 | GitHub Actions macOS Runner 计费为 Linux 的 **10 倍**；传统安全 Agent 无持久化图谱易失忆 |
| **安全与合规控制** | **高**（纯内网 Linux VM 运行，支持 SSH Stdio 安全透传，无需将未发布 `.ipa` 上传第三方真机云） | **极高**（必须仅用于授权目标；全量流量经 Recording Proxy 留痕入库，完整可审计） | **极高**（启动前强制剥离 `*_API_KEY`，代码在不可变 Docker 沙箱执行，双人工关卡签收） | **高**（文件与登录态 100% 留在本机，`faster-whisper` 离线转写，MCP 工具支持逐项开关审计） | **中**（预发布移动包与内部靶标需暴露给外部第三方测试云平台） |
| **开源协议** | **Apache-2.0** | **AGPL-3.0**（作为独立 MCP 服务端进程隔离调用） | **MIT** | **AGPL-3.0**（作为本地独立工具/MCP 进程使用） | 闭源专有商业条款 |
| **40 人团队月均 TCO** | **$0 许可费**（将 90% iOS 交互测试从 10x 价格的 Mac 云主机迁回廉价 Linux VM） | **$0 许可费**（直接复用已有 Claude Code 订阅，省去高昂商业 AI 渗透席位费） | **$0 许可费**（直接复用本机 Claude/ChatGPT 包月订阅，省去双倍按量 API 账单） | **$0 许可费**（本地磁盘归档与本地 Whisper 转写，省去云端转写与归档 SaaS 费） | **$10,150.00 / 月**（切换至上述 Path C 自建栈后降至 **$335.00 / 月**，净省 **-96.70%**） |

---

## ⑤ 🧪 应用落地定量收益 / TCO 对比与 7-Card 报告口径

为帮助移动工程负责人、企业安全总监（CISO）与 FinOps 委员会量化投资回报，我们以 **40 人规模的企业移动全栈研发、多 Agent 工程协同与安全红蓝对抗团队**（每月在 CI 中运行 1,200+ 小时 iOS 模拟器自动化测试、开展 8 轮预发环境全量渗透测试、完成 20 个跨模块产品特性的多模型协同开发与竞品交互归档，综合人力工时成本按 `$100.00/小时` 计算）为基准，建立闭式（Closed-Form）月度 TCO 精算模型：

### 5.1 三种架构路径月度 TCO 闭式定量对比表（Provenance: `synthetic` · `independently_reproduced = false`）

| 成本构成项 | Path A：10倍溢价云端 Mac CI 集群 + 商业 AI 渗透 SaaS + 多厂商按量 API 重复充值 + 手工归档 | Path B：商业托管真机云 + 托管应用安全扫描 + 企业统一按量 API 网关 | Path C：`agent-sim` + `ARTEX-CC` + `ApexCluster` + `Captae` 自建全栈工作台 | Path C 对比 Path A 净节省 |
| :--- | :--- | :--- | :--- | :--- |
| **云端 Mac 算力溢价、商业渗透订阅、多厂 API 账单与存储费** | **$5,500.00 / 月**<br/>（macOS 云 Runner 10 倍计费溢价 + 商业渗透平台按资产订阅 + 6 厂按量 API 消耗 + 云端音视频转写 SaaS） | **$2,900.00 / 月**<br/>（商业设备云包月席位 + 托管漏扫与 API 网关配额） | **$95.00 / 月**<br/>（普通 Linux x86-64 8核/16GB 虚拟机运行 `agent-sim` + `ARTEX-CC` PostgreSQL 与本地素材存储增量，`base_hardware_capex = not_measured`） | **-$5,405.00 / 月** (`-98.27%`) |
| **手工 iOS 回归点测、渗透状态断片重跑、跨模型搬运与素材整理工时** | **46.5 小时 / 月 × $100.00/h = $4,650.00 / 月**<br/>（手工点测 iOS 界面 `14h` + 渗透中断重扫与整理抓包证据 `13.5h` + 手工在多模型间复制上下文 `11h` + 手工剪视频扒网页 `8h`） | **9.5 小时 / 月 × $100.00/h = $950.00 / 月**<br/>（云端测试脚本维护与漏洞复核） | **2.4 小时 / 月 × $100.00/h = $240.00 / 月**<br/>（`ApexCluster` Gate A/B 签收、`ARTEX-CC` 靶标范围审批与 `agent-sim` 高保真截图终审） | **-$4,410.00 / 月** (`-94.84%`) |
| **月度总拥有成本（Total Monthly TCO）** | **$10,150.00 / 月** | **$3,850.00 / 月**（省 `-62.07%`） | **$335.00 / 月** | **-$9,815.00 / 月（净省 -96.70%）** |
| **核心质量与安全收益** | iOS 测试被物理 Mac 卡脖子；渗透测试无持久化图谱；单模型自写自审易漏 Bug | 流程标准化，但云端 Mac 与商业渗透席位年费依然高昂 | **Linux 免 Mac 跑 iOS 测试** + **6 厂三权分立双关卡** + **69 工具 PostgreSQL 持久渗透图谱** | **摆脱 Mac 算力税 + 研发/安全双闭环** |

> **数据溯源与护栏声明（Guardrails）**：上述闭式 TCO 参数（`Path A = $5,500.00 + 46.5h × $100.00 = $10,150.00/月`，`Path C = $95.00 + 2.4h × $100.00 = $335.00/月`，净节省 `$9,815.00/月 [-96.70%]`）代表面向 40 人企业移动全栈研发、多 Agent 协同与安全测试团队的标准化架构评估场景（`provenance: synthetic`, `independently_reproduced: false`）；存量办公开发机与内网宿主服务器硬件折旧记为 `base_hardware_capex = not_measured`，Track B 黑马仓库单日增量记为 `track_b_stars_today = not_measured`，绝不将未测量值虚构为零。

---

## ⑥ 🛠️ 企业引入与架构评审 Checklist（Actionable Architecture Review Checklist）

在将 `Developing-Gamer/agent-sim`、`sresarehumantoo/ARTEX-CC`、`Johnson-Durui/ApexCluster` 与 `sol1560/Captae` 引入企业生产研发与安全体系前，请逐项核对以下 10 条架构评审清单：

- [ ] **1. `agent-sim` Linux 宿主机规格与基础镜像预热（`agent-sim setup`）**：在 Ubuntu 24.04 x86-64 CI 节点上确保满足 `>=8 vCPU`、`16 GB` 内存与 `60 GB` 可用磁盘，提前完成一次性 `agent-sim setup`（预置 `x86Sim` 与 `8 GB` Apple iOS Runtime）并制作虚拟机快照，使每次 CI 启动耗时稳定在 `12–30 秒`。
- [ ] **2. 日常回归采用默认 2x 极速模式、视觉验收开启 `--fidelity high`**：在高频自动化功能测试中使用 `agent-sim` 默认的 2x 精简动效模式（获取 2 倍滚动速度与紧凑 `@e1/@e2` 文本树），仅在 UI 视觉还原度终审时挂载 `--fidelity high --device hifi` 生成 3x 截图。
- [ ] **3. 通过 SSH Stdio 透传实现跨平台开发机远程驱动 iOS 模拟器**：为使用 Windows 或 Linux 工作站的开发人员配置 `claude mcp add agent-sim -- ssh <linux-vm> agent-sim mcp`，无需分发本地重型镜像即可共享内网 Linux iOS 测试池。
- [ ] **4. `ARTEX-CC` 渗透测试书面授权范围（Scope）与 Recording Proxy 强制开启**：在启动任何 `ARTEX-CC` 会话前，必须在 `set_goals` 与 Recording Proxy 白名单中严格锁定已获书面授权的内部预发域名/IP 段，严禁向公网非授权资产发起探测。
- [ ] **5. `ARTEX-CC` PostgreSQL 双图谱持久化备份与 `AGPL-3.0` 进程隔离**：为 `ARTEX-CC` 配置独立的 PostgreSQL 实例以支持 `graph_overview` 跨天断点续测与多实例协同；同时严格将其作为独立内部安全评估工具通过 MCP 协议调用，遵守 `AGPL-3.0` 许可证边界。
- [ ] **6. `ApexCluster` 子进程 `*_API_KEY` 自动剥离与本地订阅通道校验**：在团队工作站运行 `npm run probe` 验证 `ApexCluster` 已正确剥离环境变量中的按量计费 API Key，确保多模型交叉评审严格复用已批准的本地订阅通道。
- [ ] **7. 严格执行 `ApexCluster` 三权分立角色分配与 Gate A / Gate B 签收**：在重要业务特性交付中关闭 Gate A 的 20 秒无操作自动放行，强制要求人类架构师在 Gate A 签收 PRD/架构契约、独立异厂模型在 Gate B 完成测试报告验真后方可合并上线。
- [ ] **8. 启用 `ApexCluster` 不可变 Docker 沙箱（Immutable Docker Sandbox）**：对所有并发 Worker（最高 64 并发）的代码构建与测试执行强制开启不可变 Docker 容器隔离，防止多 Agent 并行操作污染宿主机环境。
- [ ] **9. `Captae` MCP 工具最小权限开放与直播录制上限（`--max-minutes`）管控**：在 `Captae` 设置中按需裁剪暴露给 AI 助手的 MCP 工具集，确认直播流自动录制保持默认 10 分钟（最高不超过 180 分钟）保护，且 AI 自动分类仅发送标题与前 300 字字幕摘要。
- [ ] **10. 规范 `Captae` 整站复刻与音视频素材的内网合规使用边界**：明确团队使用 `Captae` “只下一段（`--section`）”与“30 页复刻整站 + `magpie` 重构”仅限于公开非 DRM 资料的内部竞品分析与交互学习，严禁将复刻的第三方版权素材直接用于商业公开发布。

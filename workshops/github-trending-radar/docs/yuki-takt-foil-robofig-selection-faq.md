# 自托管主动交互智能体（`AspirinMX/Yuki`）、跨设备编程智能体内存保护与作业调度器（`crmne/takt`）、纯 Rust/WASM 破损网格自适应 UV 展开引擎（`codepawl/foil`）及顶会论文首图六维审美评分与参考库（`qzhou711/robofig`）应用场景、集成架构与同类方案选型比较 FAQ

> **文档定位**：面向企业 AI 解决方案架构师（AI Solution Architect）、研发基础设施与构建加速负责人（Developer Infra & Build Acceleration Lead）、3D 生成式资产管线技术总监及科研/架构可视化负责人的**六段式架构选型与落地指南**（对标 `ib-vs-ethernet-roce-selection-faq.md` 通俗透彻文风）。  
> **追踪批次**：2026-12-13 Night Round 47（累计第 1172 轮 `R1172`）  
> **数据溯源口径**：GitHub API 实测值标记为 `provenance: measured`（由于本组仓库来自 GitHub Search API 近 14 天高增速新仓，`stars_today` 统一显式标记为 `not_measured`）；40 人智能体基础设施、3D 资产后处理与技术可视化团队的 FinOps TCO 测算标记为 `provenance: synthetic`（`independently_reproduced=false`）。

![2026-12-13 Night Round 47 R1172 Visual Summary](../../../assets/github-ai-radar-2026-12-13-r47-r1172-yuki-takt-foil-robofig.svg)

---

## ① 📌 核心结论速览（选型一句话结论）

> **选型一句话结论**：当企业研发与技术内容团队面临 **商业主动式 AI 助手（OpenAI Dot / Muse / Grok Bot）数据存公有云且无法自定义云沙箱、主开发机启动编程 Agent 后再派生多个子 Agent 同时跑编译与测试直接把本机内存吃爆（OOM 死机）而隔壁桌的闲置 Mac mini / 台式机却在睡大觉、AI 生成的 3D 模型充满非流形边与三角汤（Triangle Soups）导致传统 `xatlas` UV 展开崩溃或接缝外露、以及用 AI 绘制技术架构与系统首图（Teaser Figure 1）时缺乏高颜值顶会范例库与多维审美打分标准** 四大痛点时，采用 **`AspirinMX/Yuki`（`MIT` 协议，Go 语言自托管主动式 AI 助手，自带云沙箱复杂任务执行、长期记忆、管理后台与原生 Android APK）+ `crmne/takt`（跨 Linux/macOS/Windows 多机的编码 Agent 作业调度器与 MCP Server，利用 cgroup 保护主工作站内存并通过 Wake-on-LAN 唤醒闲置机器在隔离容器/VM 中分担构建测试）+ `codepawl/foil`（`MIT` 协议，纯 Rust 与零 JS 依赖 WASM 的自动 3D UV 展开引擎，专治破损非流形网格、将接缝藏入折痕并把小碎岛塞进大岛孔洞）+ `qzhou711/robofig`（`MIT` 代码 / `CC-BY-4.0` 数据集，收录 CoRL/RSS/SIGGRAPH/CVPR/ICLR/NeurIPS 等 `4,476` 张顶会首图并附本地 VLM 六维审美评分的参考池）** 构建自托管工程与视觉底座（Path C），可将 40 人团队月度总拥有成本（TCO）从高价云端 CI 构建分钟包、商业 3D UV 展开软件（RizomUV）与商业主动助手订阅方案（Path A）的 **`$9,600.00/月`** 降至 **`$290.00/月`**（净省 **`$9,310.00/月`**，降幅 **`-96.98%`**，年化净省 **`$111,720.00/年`**）。

| 核心评估维度 | 方案 A：云端高配 CI 分钟包 + 商业 UV 软件（RizomUV）+ 商业主动 Agent 订阅 | 方案 B：云厂商托管远程构建集群（AWS CodeBuild）+ 传统 `xatlas` 管线 | 方案 C（推荐）：开源主动助手、跨机内存感知调度、Rust 容错 UV 与顶会首图库（`Yuki` + `takt` + `foil` + `robofig`） |
| :--- | :--- | :--- | :--- |
| **主动式持续跟进 AI 助手与私有沙箱** | OpenAI Dot / 商业 Bot 仅限公有云且按席位收费，无法访问企业私有环境 | 自建简单 Cron + ChatGPT API，无独立云沙箱与长周期上下文记忆 | **`AspirinMX/Yuki`（`MIT`，Go 自托管 OpenAI Dot/Muse 替代品 + 沙箱执行 + 主动发起对话 + 原生 Android 端）** |
| **编码 Agent 子任务并发编译与防 OOM** | 子 Agent 并发跑 `cargo test`/`npm build` 直接卡死主开发机，或买天价云 CI | 手动 SSH 到另一台机器跑测试，无法自动按剩余内存调度与历史容量预测 | **`crmne/takt`（cgroup 内存护盾 + 跨 Linux/macOS/Win 闲置机器负载均衡 + Wake-on-LAN 唤醒 + 历史内存自动估测 MCP）** |
| **AI 生成破损 3D 网格自动拆 UV** | 商业软件（RizomUV）按席位收费且无法直接编译进浏览器 WASM | 开源 `xatlas` 遇到 AI 生成的非流形边、三角汤或捏合顶点极易报错或翻转 | **`codepawl/foil`（`MIT`，纯 Rust + 零依赖 WASM，兼容破损三角汤、折痕藏缝、孔洞嵌岛、12 基准网格 0 翻转）** |
| **技术白皮书与论文首图（Figure 1）设计** | 架构师凭感觉画图或让大模型盲生成，版面杂乱缺乏顶会级视觉说服力 | 手工翻找几百篇 PDF 论文截图，无结构化版式分类与量化设计评分 | **`qzhou711/robofig`（`MIT` 代码 / `CC-BY-4.0` 元数据，`4,476` 张顶会首图 + 本地 VLM 六维设计打分 + AI 制图参考池）** |
| **40 人团队月度总成本（TCO）** | **`$9,600.00/月`**（云构建与软件 `$5,350.00` + 人工 `42.5h [$4,250.00]`） | **`$2,400.00/月`**（云账单 `$1,640.00` + 运维 `7.6h [$760.00]`） | **`$290.00/月`**（自建底座 `$58.00` + 运维 `2.32h [$232.00]`，**净省 `96.98%`**） |

---

## ② 🎯 客户与架构师灵魂拷问 Q&A（直击业务痛点与选型边界）

### Q1：这四个项目各自切中了当前 AI 工程化落地中的什么真实痛点？为什么说 `crmne/takt` 和 `codepawl/foil` 解决了长期困扰工程师的顽疾？
- **通俗解读（它们到底是什么？解决什么核心痛点？）**：
  1. **`crmne/takt`（拯救被并发子 Agent 撑爆内存的笔记本：把闲置 Mac mini 和台式机变成全自动算力池的 Agent 专属作业调度器）**：用过 Claude Code 或 Codex 子智能体（Subagents）的工程师都经历过这种绝望——主 Agent 派生出 4 个子 Agent，4 个子 Agent 同时在后台跑 `cargo build`、TypeScript 类型检查和 Playwright 测试，瞬间吃光 32GB/64GB 内存导致整机卡死，而你家里或办公室隔壁桌那台闲置的 Mac mini / Windows 台式机却在空转！`takt` 就是专为编程 Agent 设计的跨机调度器（提供阻塞式 CLI 与 **MCP Server**）：① **保护主机**：用 `cgroup` 切片和空闲内存准入控制给 Agent 上紧箍咒，绝不拖垮你正在打字的主机；② **榨干所有闲置设备**：一行命令把 Linux、macOS、Windows 机器组网，闲置机器平时休眠，来活时通过 **Wake-on-LAN** 自动唤醒，在干净容器、macOS VM 或 Win11 VM（Windows 下自动走 WSL2）中执行；③ **自动学习作业内存大小**：不用手填 `--mem`，`takt` 根据历史运行记录自动预估内存，超限时自动扩容重跑并反馈真实内存消耗！
  2. **`codepawl/foil`（专治 AI 3D 生成“烂网格”的纯 Rust + 零依赖 WASM 自动 UV 展开神器）**：用 TripoSR、Hunyuan3D 或 Meshy 等 3D 生成模型吐出的网格，往往包含大量非流形边（Non-Manifold Edges）、未焊接的裂口顶点和破碎三角汤（Triangle Soups）。传统 UV 工具一跑就崩，或者把接缝（Seams）切在正脸上。`foil` 用纯 Rust 编写（同时提供 CLI、Rust 库和**零 JS 依赖的 WebAssembly 模块**）：自动合并同坐标分裂顶点、容忍非流形破损网格、智能把接缝藏进凹折痕（Creases）和视线盲区、把小碎 UV 岛紧凑塞进大岛内部的孔洞里，且在全部 12 个测试网格上实现**零三角形翻转（No Triangle Flips）**并严格落在 `[0, 1]` 纹理空间内！
  3. **`AspirinMX/Yuki`（开源自托管版 OpenAI Dot / Muse / Grok Bot：不仅有独立沙箱和长期记忆，还会主动找你汇报）**：告别传统“你问一句、它答一句”的被动聊天框，`Yuki` 用 Go 构建了包含后端、管理控制台（Admin Console）与原生 Android APK 的八语种自托管主动式助理——能在云沙箱里独立完成多步复杂任务、跨时间周期记住你的上下文，并在任务完成或关键事件触发时主动向你发起对话。
  4. **`qzhou711/robofig`（4,476 张顶会论文首图 Figure 1 审美基因库：喂给 AI 架构画图技能的黄金参考池）**：为什么顶会 Best Paper 的第一张总览图（Teaser Figure 1）让人一眼就能看懂复杂系统，而普通工程师用 AI 生成的架构图却像贴膏药？`robofig` 自动抓取了 CoRL、RSS、SIGGRAPH、CVPR、ICCV、ICLR、ICML、NeurIPS 等顶会的 **4,476 张首图**，结合 OpenAlex 引用数，并用本地视觉语言模型（VLM）对每张图写出了**设计要点提炼（Design Takeaways）与六维审美评分（Six-Dimension Design Score）**，将全部标签、评分与引用数据以 **`CC-BY-4.0` 开放数据集**发布（仓库仅含纯 `MIT` 代码与开放元数据，零版权图片侵权风险），是企业训练或检索 AI 架构制图（如 `anatomy` / `excalidraw` 技能）的绝佳黄金范例池！
- **选型边界（何时选云托管/商业软件 vs 自建该开源方案？）**：
  - **直接选云端大型托管服务（Path B：GitHub Actions 大规格 Runner / AWS CodeBuild）更省心**：当企业完全没有本地工作站或办公室闲置算力节点，且要求所有构建必须在云端 SOC2 托管机房内完成时。
  - **自建该开源方案（Path C）更灵活划算**：当研发团队希望保护本地工作站不被子 Agent 撑爆、充分利用办公室闲置 Mac/PC 构建零账单分布式测试池、在浏览器 WASM 或后端自动为 AI 生成的 3D 网格拆好高质量 UV、拥有私有主动式助理 `Yuki`、并借助 `robofig` 提升技术图表审美水准时，Path C 可节省 **`96.98%`** 的成本。

### Q2：如何把这四个组件集成进企业“主动式研发助理 + 跨机算力池 + 3D/科研视觉管线”五层架构？
- **五层企业级集成参考架构**：
  1. **主动助理与科研视觉交互层（L1 Proactive & Visual Cockpit）**：工程师与研究员在桌面或 Android 手机端接收 `AspirinMX/Yuki` 的主动进度汇报，在 `qzhou711/robofig` 中检索高分顶会首图版式。
  2. **工作站内存护盾与许可证核验门禁层（L2 Memory Shield & Governance Gate）**：
     - **`takt` 内存准入与 cgroup 护盾**：在开发机本地拦截高内存子 Agent 编译请求，自动按实时内存压力与历史记录分流。
     - **版权与协议合规边界**：`robofig` 仅拉取 `CC-BY-4.0` 开放标签与六维评分元数据；对 `crmne/takt`（当前 GitHub 标记为 `NOASSERTION`）仅在内部研发环境中部署使用。
  3. **跨机异构调度与 Rust 几何计算层（L3 Distributed Scheduler & Geometry Plane）**：`takt` MCP Server 通过 Wake-on-LAN 唤醒局域网内闲置的 Linux/macOS/Windows 机器，在隔离容器或轻量 VM 中并行运行重型测试与 `codepawl/foil` 3D 网格 UV 展开任务。
  4. **零翻转 3D 资产与高分架构图交付层（L4 Verified Asset Plane）**：输出无翻转、孔洞紧凑打包的 `[0, 1]` UV 纹理网格（`.obj` / WASM 内存流）、对标顶会六维高分的系统架构图及 `Yuki` 沙箱执行报告。
  5. **可观测性与硬件复用 FinOps 台账层（L5 Telemetry & FinOps Plane）**：统计 `takt` 拦截的主机 OOM 次数、闲置办公设备唤醒利用率与节省的云端 CI 分钟账单。

### Q3：这套开源组合的核心机制优缺点与避坑指南是什么？
- **核心优势**：
  - **盘活沉睡的办公室边缘算力**：很多团队每人桌上有一台笔记本加一台台式机或闲置测试机，`takt` 让这些零边际成本的硬件在跑多 Agent 任务时秒变弹性集群，且支持历史内存自适应学习。
  - **对非标准 AI 3D 网格的极强鲁棒性**：`codepawl/foil` 针对导出器切碎顶点的网格自动执行同位置焊接，并支持保留 Quad 多边形 ID。
- **劣势与架构师避坑指南**：
  - **`crmne/takt` 的许可证确认与内网安全**：由于 `crmne/takt` 仓库根目录尚未添加标准开源 LICENSE 文件（GitHub API 识别为 `NOASSERTION`），企业架构师应将其限定于内部开发机之间调度使用，并通过 SSH / Tailscale 加密跨机节点通信。
  - **`AspirinMX/Yuki` 主动唤醒频率与沙箱网络隔离**：在配置 `Yuki` 的主动触达（Proactive Reach-out）与云沙箱时，应设置明确的免打扰时间窗（Quiet Hours）及沙箱出网白名单。

---

## ③ 🧭 直观可视化图解（选型决策树 + 企业五层集成架构 + 跨机唤醒调度与 UV 处理时序图）

### 3.1 主动助理、跨机 Agent 作业调度、Rust UV 展开与顶会图表库选型决策树

```mermaid
flowchart TD
    A["企业主动式智能体、跨机算力调度与3D/学术视觉诉求"] --> B{"当前最突出的工程瓶颈是什么？"}
    B -- "子 Agent 并发跑编译测试撑爆本机内存，而旁边闲置机器在空转" --> C["选用 crmne/takt (Agent Job Scheduler)<br/>cgroup 内存护盾 + Wake-on-LAN 唤醒闲置机 + 历史内存预测 MCP"]
    B -- "AI 生成的 3D 模型含破损三角汤与非流形边，需在后端或浏览器自动拆 UV" --> D["选用 codepawl/foil (MIT)<br/>纯 Rust + 零依赖 WASM + 折痕藏缝 + 孔洞嵌岛 + 0翻转保证"]
    B -- "想要类似 OpenAI Dot / Muse 的自托管主动跟进助手与独立云沙箱" --> E["选用 AspirinMX/Yuki (MIT)<br/>Go 后端 + 管理台 + 原生 Android APK + 长期记忆主动触达"]
    B -- "AI 绘制技术白皮书与论文首图缺乏顶会级版式参考与量化审美标准" --> F["选用 qzhou711/robofig (MIT / CC-BY-4.0)<br/>4,476张顶会 Figure 1 索引 + 本地 VLM 六维审美评分参考池"]
    B -- "无任何本地硬件的纯公有云构建" --> G["选用 GitHub Actions Larger Runners / AWS CodeBuild"]
```

### 3.2 企业端到端五层集成参考架构图

```mermaid
flowchart TB
    subgraph L1["L1: 主动交互与视觉参考工作台层 (Proactive & Visual Cockpit)"]
        YUKI["AspirinMX/Yuki 主动助手 (MIT)<br/>Web 管理台 + Android APK + 主动进度触达"]
        ROBO["qzhou711/robofig 首图基因库 (MIT/CC-BY-4.0)<br/>4,476 张顶会首图 + 六维设计评分检索"]
    end

    subgraph L2["L2: 主机内存护盾与合规准入门禁层 (Memory Shield & Governance Gate)"]
        SHIELD["Takt cgroup 内存保护与压力准入门禁<br/>严防并发子 Agent 拖垮交互主工作站"]
        HIST["Takt 历史作业内存自动预测器 (OOM 自动扩容重跑)"]
    end

    subgraph L3["L3: 跨机唤醒调度与纯 Rust 几何引擎层 (Distributed & Geometry Plane)"]
        TAKT["crmne/takt MCP 调度中心<br/>Wake-on-LAN 唤醒闲置 Mac/Linux/Win11 + 容器/VM 隔离"]
        FOIL["codepawl/foil UV 引擎 (MIT)<br/>纯 Rust CLI / 零依赖 WASM 破损网格 UV 展开"]
    end

    subgraph L4["L4: 确定性 3D 资产与高分图表交付层 (Verified Deliverable Plane)"]
        OUT["零翻转 [0,1] 紧凑 UV 纹理图集 (.obj) + 顶会级六维高分架构图 + 沙箱报告"]
    end

    subgraph L5["L5: 可观测性与边缘算力 FinOps 台账层 (Observability & FinOps Plane)"]
        FIN["主机 0 OOM 死机记录 + 闲置设备算力回收率 + 节省云 CI 分钟账单"]
    end

    YUKI & ROBO --> SHIELD --> HIST --> TAKT
    TAKT --> FOIL --> OUT --> FIN
```

### 3.3 子 Agent 并发构建防 OOM 分流、Wake-on-LAN 唤醒闲置机与 3D UV 批处理时序图

```mermaid
sequenceDiagram
    autonumber
    participant Dev as 研发工程师 (主力笔记本 + Android 手机)
    participant Agent as 主编程 Agent (派生 4 个并发子 Agent)
    participant Takt as crmne/takt (MCP 调度器 + 内存护盾)
    participant Idle as 隔壁桌闲置 Mac mini / Linux 工作站
    participant Foil as codepawl/foil (Rust UV 引擎)
    participant Yuki as AspirinMX/Yuki (自托管主动助手)

    Dev->>Agent: 下达全栈构建、4,476 图表索引更新与 12 个 AI 3D 模型 UV 展开任务
    Agent->>Takt: 通过 Takt MCP 提交 4 个高内存编译与 3D 处理作业 (未指定 --mem)
    Takt->>Takt: 查询历史执行记录自动预估内存需求，检测主力笔记本剩余内存不足，启用 cgroup 保护
    Takt->>Idle: 发送 Wake-on-LAN 魔术包唤醒休眠中的闲置 Mac mini 与 Linux 主机
    Idle-->>Takt: 节点上线并在隔离容器 / VM 中接管重型作业
    Idle->>Foil: 调用 foil 对非流形三角汤 3D 网格执行折痕藏缝与孔洞紧凑打包 (0 三角形翻转)
    Foil-->>Takt: 返回展开后的标准 [0,1] UV 网格资产
    Takt-->>Yuki: 全部跨机作业完成，汇总内存实际消耗与耗时
    Yuki->>Dev: 主动在 Android 手机端发起对话，推送构建报告与 3D 资产预览链接
```

---

## ④ 📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `AspirinMX/Yuki` | `crmne/takt` | `codepawl/foil` | `qzhou711/robofig` | 商业云 CI 与商业 3D 软件（GitHub Larger Runners + RizomUV + OpenAI Dot） | 传统开源工具（`xatlas` / 手工 SSH 脚本） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **GitHub Stars / 增速** | `★ 99` (`8★/d`, `stars_today: not_measured`) | `★ 100` (`8★/d`, `stars_today: not_measured`) | `★ 93` (`13★/d`, `stars_today: not_measured`) | `★ 84` (`17★/d`, `stars_today: not_measured`) | 商业闭源按核时/按席位计费 | 传统开源基础库 |
| **开源协议** | **`MIT`** | **`NOASSERTION`（需注意仅限内部评估使用）** | **`MIT`** | **`MIT` (代码) + `CC-BY-4.0` (开放数据集)** | 专有商业合同 | `MIT` / 无统一调度 |
| **核心技术栈** | Go + Cloud Sandbox + Android APK | Go + cgroups + Wake-on-LAN + MCP | Pure Rust + Zero-Dep WASM | Python + Local VLM + OpenAlex | 公有云虚拟机 + 桌面商业软件 | C++ 库 / 零散 Shell |
| **核心解决问题** | 自托管主动式 AI 助手，具备云沙箱复杂任务执行与长期上下文记忆 | 跨所有自有电脑调度编码 Agent 作业，保护主机内存并自动学习作业大小 | 对破损非流形 3D 网格自动拆 UV、折痕藏缝、孔洞嵌岛并在浏览器 WASM 运行 | 提取 `4,476` 张顶会论文首图并给出本地 VLM 六维设计评分与设计要点 | 云端付费构建、手工拆 UV、公有云主动助手 | 仅处理规整流形网格，无跨机内存调度 |
| **资源与稳定性收益** | **100% 私有化掌控长期记忆与沙箱** | **主力机零 OOM 卡死 + 闲置电脑变算力池** | **12 基准网格 0 翻转 + 支持破碎三角汤** | **量化六维评分指导 AI 画出顶会级架构图** | 高（高配云 Runner 月账单数千美元） | 脆（破损网格易崩，本机并发易死机） |

---

## ⑤ 🧪 应用落地定量收益 / FinOps TCO 对比与 7-Card 报告映射

### 5.1 40 人智能体基础设施、3D 资产后处理与技术可视化团队闭式 FinOps TCO 模型（`provenance: synthetic`, `independently_reproduced=false`）
- **团队基线假设**：40 人跨研发基础设施、3D 生成资产管线与技术架构可视化团队，综合工程人力费率 **`$100.00/h`**。
- **Path A（购买高配云端 CI 构建分钟包 + 商业 3D UV 软件席位 + 商业主动 Agent 订阅方案）**：
  - 高内存云端构建 Runner 超额分钟费、商业 UV 展开软件席位及商业主动式 Agent 订阅：**`$5,350.00/月`**
  - 主开发机被并发子 Agent 撑爆内存重启丢失进度、手工修复 AI 3D 破损网格 UV 翻转及反复返工低质架构图耗时：`42.5h/月 × $100.00/h =` **`$4,250.00/月`**
  - **Path A 月度总成本**：`$5,350.00 + $4,250.00 =` **`$9,600.00/月`**（年化 **`$115,200.00/年`**）
- **Path B（云厂商托管远程构建集群 + 自建云端沙箱 PaaS 方案）**：
  - 托管远程构建节点与云端常驻沙箱实例消耗：**`$1,640.00/月`**
  - 跨平台构建镜像维护与网格预处理脚本调优工时：`7.6h/月 × $100.00/h =` **`$760.00/月`**
  - **Path B 月度总成本**：`$1,640.00 + $760.00 =` **`$2,400.00/月`**（年化 **`$28,800.00/年`**，较 Path A 净省 **`$7,200.00/月`**，降幅 **`-75.00%`**）
- **Path C（自托管 `AspirinMX/Yuki` + `crmne/takt` [复用办公室闲置机器] + `codepawl/foil` + `qzhou711/robofig` 底座）**：
  - `Yuki` 轻量自托管控制节点与局域网唤醒电费开销：**`$58.00/月`**
  - 闲置工作站池巡检与 Rust/WASM 组件月度升级工时：`2.32h/月 × $100.00/h =` **`$232.00/月`**
  - **Path C 月度总成本**：`$58.00 + $232.00 =` **`$290.00/月`**（年化 **`$3,480.00/年`**）
  - **Path C 较 Path A 净省**：`$9,600.00 - $290.00 =` **`$9,310.00/月`**（降幅 **`-96.98%`**，年化净省 **`$111,720.00/年`**）

```chart
{
  "data": {
    "values": [
      { "Architecture": "Path A: Cloud CI Minutes + Commercial UV/Bot SaaS", "CostCategory": "Cloud Build & Software Spend", "MonthlyUSD": 5350 },
      { "Architecture": "Path A: Cloud CI Minutes + Commercial UV/Bot SaaS", "CostCategory": "OOM Recovery & 3D Fix Labor ($100/h)", "MonthlyUSD": 4250 },
      { "Architecture": "Path B: Managed Build Fleet + Hosted Sandbox", "CostCategory": "Cloud Build & Software Spend", "MonthlyUSD": 1640 },
      { "Architecture": "Path B: Managed Build Fleet + Hosted Sandbox", "CostCategory": "OOM Recovery & 3D Fix Labor ($100/h)", "MonthlyUSD": 760 },
      { "Architecture": "Path C: Yuki + Takt Idle Fleet + Foil + RoboFig", "CostCategory": "Cloud Build & Software Spend", "MonthlyUSD": 58 },
      { "Architecture": "Path C: Yuki + Takt Idle Fleet + Foil + RoboFig", "CostCategory": "OOM Recovery & 3D Fix Labor ($100/h)", "MonthlyUSD": 232 }
    ]
  },
  "semantic_types": {
    "Architecture": "Category",
    "CostCategory": "Category",
    "MonthlyUSD": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "Path C Cuts 40-Person Agent Build Scheduling & 3D UV Pipeline TCO by 96.98% ($9,600 to $290/mo)",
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
- **Card 1（Overview & Workbench）**：展示 `R1172` 四件套如何协同实现自托管主动式助理、跨机防 OOM 作业调度、破损 3D 网格 UV 展开与顶会图表参考。
- **Card 2（Single-Case Deep Dive）**：拆解 `crmne/takt` 如何通过 cgroup 内存上限保护主开发机，并通过 Wake-on-LAN 唤醒闲置 Mac mini 自动学习作业内存完成多子 Agent 编译。
- **Card 3（Evaluation Matrix）**：汇总 `codepawl/foil` 在 12 个测试网格上的 `0` 翻转率、`takt` 跨三端 OS 调度覆盖率与 `robofig` `4,476` 张首图六维评分分布。
- **Card 4（Under the Hood）**：对比 `takt` MCP 历史内存自适应重跑机制与 `foil` 同坐标顶点合并及孔洞嵌岛算法。
- **Card 5（Robustness Check）**：测试非流形三角汤输入下 `foil` 的 UV 边界保持能力（严格 `[0, 1]`）与高内存突刺下 `takt` 的宿主机零卡死保障。
- **Card 6（Latency）**：对比本机并发跑 4 个子 Agent 触发 Swap 卡死（`> 600 s`）vs `takt` 分流至局域网闲置主机并行完成（`< 45 s`）。
- **Card 7（My Take）**：总结 `✅ 强烈推荐场景` 与 `⚠️ 许可证与合规提示（takt 的 NOASSERTION 内部使用边界与 robofig 的纯代码/CC-BY-4.0 元数据分离设计）`。

---

## ⑥ 🛠️ 企业引入与架构评审 Checklist（可直接复制用于架构评审会）

- [ ] **主工作站 `cgroup` 内存保护与闲置机器 Wake-on-LAN 组网（`crmne/takt`）**：在多 Agent 并发开发环境中，是否已配置 `takt` 将主开发机设为 Interactive 最低优先级模式，并将耗时构建/测试通过 MCP 自动卸载至局域网闲置机器（同时注意其当前 `NOASSERTION` 协议仅限内部评估使用）？
- [ ] **AI 生成 3D 网格入库前强制过 `codepawl/foil` 零翻转 UV 校验**：在 AIGC 3D 资产管线中，是否已将 `foil`（CLI 或零依赖 WASM 模块）置于纹理烘焙前，自动修复分裂顶点与非流形边并验证所有 UV 岛无翻转且处于 `[0, 1]` 区间？
- [ ] **自托管主动式助理沙箱隔离与免打扰策略（`AspirinMX/Yuki`）**：在部署 `Yuki` 后端与 Android 客户端时，是否已为其云沙箱配置严格的容器资源配额与网络白名单，并设定主动触达（Proactive Chat）的企业工作时间窗？
- [ ] **技术架构与论文首图对标 `robofig` 六维审美基准（`qzhou711/robofig`）**：在使用 AI 生成白皮书或汇报首图时，是否已接入 `robofig` 的 `CC-BY-4.0` 开放元数据集检索同领域高引用、高六维设计评分的版式布局作为 Few-Shot 结构参考？

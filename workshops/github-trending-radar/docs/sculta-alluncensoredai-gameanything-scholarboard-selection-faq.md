# 提速 89 倍纯 Rust 无头 3D 建模 MCP（`wrong-nebula/sculta`）、单命令端侧离线大模型调优器（`51bodila/all-uncensored-ai`）、港大万物游戏化交互实训引擎（`HKUDS/Game-Anything`）及纯本地数据驻留 AI 学习副驾（`Donglai-Wang/scholar-board`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 `2026-12-13` Night Round 10 / 🏆 **累计第 1,135 轮 `R1135` 里程碑！**）
> **覆盖项目**：[`wrong-nebula/sculta`](https://github.com/wrong-nebula/sculta)（赛道 B 飙升榜总冠军 **`#V1`**、**`2,034 ★/d`**、总星 **`★ 22,375`**、`1,740 forks`、`GPL-3.0`、`stars_today: not_measured`、Rust：专为 AI 智能体打造的 `~1.7 MB` 原生 / `~0.8 MB` WASM 纯 Rust 无头 3D 多面体与 B-Rep 建模引擎，通过声明式管道语言 `Sculta-Pipe`、语义边/面选择器、默认严格流形（Manifold）CSG 布尔运算、事务快照与零 GPU 摄影棚渲染器替代 `953 MB` 的传统 Blender `bpy` 栈，实测 8 模型套件冷启动与 GLB 导出从 `1,306.8 ms` 缩短至 **`15.3 ms`（提速 `~77×–89×`）**）· [`51bodila/all-uncensored-ai`](https://github.com/51bodila/all-uncensored-ai)（赛道 B 飙升榜亚军 **`#V2`**、**`2,028 ★/d`**、总星 **`★ 6,084`**、`620 forks`、`MIT`、`stars_today: not_measured`、Python：跨 Windows、macOS、Linux 与手机端的单命令离线 AI 硬件探测与 Ollama 自动调优安装器，自动检测设备算力、从数百款排行榜模型中挑选最佳版本并完成本地参数调优）· [`HKUDS/Game-Anything`](https://github.com/HKUDS/Game-Anything)（赛道 B 飙升榜 **`#V5`**、**`983 ★/d`**、总星 **`★ 6,881`**、`656 forks`、`MIT`、`stars_today: not_measured`、JavaScript/Python：香港大学数据智能实验室开源的“万物皆可游戏化（Play Games. Learn Anything）”智能体原生交互学习平台 `AGX`）· [`Donglai-Wang/scholar-board`](https://github.com/Donglai-Wang/scholar-board)（赛道 B 新晋黑马 **`48 ★/d`**、总星 **`★ 624`**、`11 forks`、`MIT`、`stars_today: not_measured`、TypeScript：原生支持 Windows 与 macOS 的 AI 学习与企业培训副驾，将 Canvas/LMS 课表、作业、笔记、自动出题练习与进度规划整合进单一桌面应用，**数据 100% 存储在用户本机**）
> **核心场景**：企业在构建工业 3D 零件自动化生成、离线私有化大模型交付、员工合规游戏化实训与内部学院学习平台时，常面临四大瓶颈：**① 让智能体在服务端批量生成 3D 机械件或展台模型时，传统无头 Blender 镜像重达 953MB、冷启动超 1.3 秒，且 LLM 写出的 `bpy` 脚本经常产生非流形破面网格；② 售前工程师去客户内网做离线 PoC 时，手动装驱动、选模型量化档位与调 Ollama 参数极其耗时；③ 企业枯燥的数百页安全合规手册与架构规范没人愿意看，完课率高但实操错误率居高不下；④ 员工与学员的考核成绩、学习笔记若上传第三方公有云 SaaS，极易触碰企业人事隐私红线**。本文以 [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md) 为标杆，提供四层企业集成架构、横向选型矩阵与 45 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要让智能体在无 GPU 的普通服务器或浏览器 WASM 中以 `15.3ms`（比无头 Blender 快 `77×–89×`）生成 100% 严格流形的 3D 模型与摄影棚预览图** ➔ 选 **[`wrong-nebula/sculta`](https://github.com/wrong-nebula/sculta)（`2,034 ★/d`，`★ 22,375`，`GPL-3.0`，飙升榜 `#V1`）**。
   - **通俗原理**：让 LLM 写 Blender `bpy` Python 脚本就像盲人摸象，既慢又容易切出破面。`sculta` 把整个 3D B-Rep 布尔建模与软光栅摄影棚渲染浓缩进 `1.7 MB` 的纯 Rust 二进制（WASM 版仅 `0.8 MB`），提供极简的 `Sculta-Pipe` 声明式语法、语义化边面选择与事务级快照，无需显卡即可在 `15.3 ms` 内完成 8 模型评估与 GLB 导出。
2. **需要在客户内网电脑或边缘终端上，用一条命令自动完成硬件算力体检、最优开源模型挑选与 Ollama 离线参数调优** ➔ 选 **[`51bodila/all-uncensored-ai`](https://github.com/51bodila/all-uncensored-ai)（`2,028 ★/d`，`★ 6,084`，`MIT`，飙升榜 `#V2`）**。
   - **通俗原理**：告别在几十个 GGUF 量化后缀里盲目试错。该项目运行一条命令即可扫描当前 Windows/Mac/Linux 设备的显存与内存，对比各大厂商原版与社区微调榜单，自动下载当前硬件能跑得最快的模型并在 Ollama 中调好线程数与上下文参数，全程离线免账号。
3. **需要将枯燥的企业安全规范、复杂系统架构文档或新员工入职手册一键转化为可交互闯关的实训小游戏** ➔ 选 **[`HKUDS/Game-Anything`](https://github.com/HKUDS/Game-Anything)（`983 ★/d`，`★ 6,881`，`MIT`，飙升榜 `#V5`）**。
   - **通俗原理**：港大 HKUDS 开源的 `Game-Anything (AGX)` 把文档知识点解析为可操作的闯关状态机——员工不再是机械点“下一页”刷完 PPT，而是在 AI 生成的故障排查或合规演练沙盘里边玩边学，大幅拉升复杂技术与制度的吸收率。
4. **需要为企业内部学院或高校培训提供打通 Canvas/LMS 课程表、随堂笔记、AI 自动出题测验且个人数据 100% 不出本机的桌面副驾** ➔ 选 **[`Donglai-Wang/scholar-board`](https://github.com/Donglai-Wang/scholar-board)（`48 ★/d`，`★ 624`，`MIT`）**。
   - **通俗原理**：`scholar-board` 提供原生 Windows 与 macOS 客户端，直接同步课程大纲、截止日期与成绩指标，基于本地课程讲义自动生成针对性练习题，所有个人学习轨迹与笔记完全保存在本地硬盘。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源四件套（Path C）vs 云厂商托管 PaaS（Cloud 3D Batch Render + Managed LXP/LMS + Cloud Endpoint Inference，Path B）vs 953MB GPU Blender 集群 + 外包游戏开发 + 云端按席位学习助手方案（Path A）怎么选？

- **四层企业端侧模型自调优、无头极速 3D 资产、游戏化互动实训与本地学习副驾参考架构（Path C）**：
  1. **端侧离线模型自动探测与调优底座层 ➔ `51bodila/all-uncensored-ai`**：在实训终端与内网服务器一键部署与硬件完美匹配的本地 Ollama 模型服务。
  2. **无 GPU 毫秒级 3D 实训资产与 CAD 生成层 ➔ `wrong-nebula/sculta`**：通过 `Sculta-Pipe` 与原生 MCP Server 在 `15.3ms` 内批量生成严格流形的 3D 设备模型（GLB）与零 GPU 渲染图。
  3. **文档转交互式游戏化实训沙盘层 ➔ `HKUDS/Game-Anything`**：将企业 SOP 文档与 `sculta` 生成的 3D 资产自动组装为可交互闯关实训游戏。
  4. **本地数据驻留的课程管理与随堂测验副驾层 ➔ `Donglai-Wang/scholar-board`**：在学员桌面端同步 LMS 进度、整理笔记并调用本地模型生成强化练习题，确保学员评价数据不出本机。
- **何时优先选云厂商托管 PaaS（Path B）？**
  - 当企业拥有十万级全球员工、需要与 Workday / SuccessFactors 深度集成的云端学习体验平台（LXP）与云端超大规模光追渲染农场时，优先选 **Cloud LXP + Managed Rendering PaaS**（45 人团队月均 TCO 约 `$2,500.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当企业需要**免除 953MB GPU Blender 集群开销、秒级生成参数化 3D 模型、快速在离线设备上拉起最优本地模型，并以零外包成本将内部培训文档游戏化**时，Path C 可将 45 人团队月度总成本从 GPU 渲染农场 + 游戏外包 + 商业席位费（Path A）的 `$9,800.00/月` 压降至 **`$300.00/月`**（净省 **`$9,500.00/月`**，降幅 **`96.94%`**）。

### Q2：如何在企业生产环境中端到端集成这四个项目？

1. **第一步：用 `all-uncensored-ai` 标准化离线实训主机与售前演示机的本地模型底座**：
   - 运行单命令硬件探测脚本，自动为不同配置的笔记本与工作站安装最优量化档位的官方原版或领域微调模型。
2. **第二步：将 `sculta` 作为独立 MCP / WASM 引擎接入 3D 资产与实训管线**：
   - 智能体通过 `sculta` MCP 发送 `Sculta-Pipe` 指令，利用语义边/面选择器与严格 CSG 布尔运算生成无破面的 GLB 部件，直接嵌入网页或实训沙盘。
3. **第三步：用 `Game-Anything` 生成互动闯关课程，由 `scholar-board` 承载个人复习闭环**：
   - 培训部门用 `Game-Anything` 将枯燥 SOP 编译为互动游戏发布至内网；员工在桌面端使用 `scholar-board` 同步课程安排、记录实训笔记并生成自测题。

### Q3：企业引入这四个项目有哪些许可证与合规避坑红线？

- **架构师避坑红线**：
  1. **严格通过独立 CLI / MCP 进程或独立 WASM 模块隔离 `wrong-nebula/sculta` 的 `GPL-3.0` 传染性**：`sculta` 采用 `GPL-3.0` 协议，企业智能体通过标准 `stdio`/HTTP MCP 协议或独立命令行调用 `sculta` 生成 `.glb` / `.png` 资产完全不会传染调用方业务代码，但**严禁将 `sculta` 的 Rust 源码静态链接进企业闭源专有软件中分发**。
  2. **在企业环境使用 `51bodila/all-uncensored-ai` 时优先锁定官方原版合规模型（Makers' Originals）**：该工具同时提供厂商原版（Makers' Originals）与去对齐版本（Uncensored Builds）模型选项；在面向企业员工或外部客户的正式办公环境中，架构师应在配置中**强制限定仅拉取具备明确商业许可（如 Apache-2.0 / MIT）的官方原版模型**，确保企业内容安全护栏有效。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 10 (R1135 Milestone) sculta + all-uncensored-ai + Game-Anything + scholar-board Architecture](../../../assets/github-ai-radar-2026-12-13-r10-r1135-sculta-alluncensoredai-gameanything-scholarboard.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业无头3D建模MCP、端侧离线模型调优、游戏化实训与本地学习副驾选型"] --> B{"当前企业3D数字资产与数字化培训最核心的痛点是什么？"}
    B -- "全球十万员工统一云端Workday/SuccessFactors培训且需照片级光追" --> C["选用云厂商全托管 PaaS<br/>(Cloud Render Farm + Managed Enterprise LXP)"]
    B -- "传统无头Blender重达953MB且bpy脚本慢又易破面，需无GPU毫秒级3D建模MCP" --> D["选用 wrong-nebula/sculta<br/>(GPL-3.0 · 2,034★/d · ★22,375 · 1.7MB纯Rust提速89倍3D B-Rep MCP)"]
    B -- "内网办公机与边缘设备手动配本地LLM太繁琐，需单命令自动测硬件并调优Ollama" --> E["选用 51bodila/all-uncensored-ai<br/>(MIT · 2,028★/d · ★6,084 · 单命令硬件探测与离线Ollama自动调优)"]
    B -- "枯燥的技术架构文档与安全合规手册没人看，急需自动转化为可交互闯关游戏" --> F["选用 HKUDS/Game-Anything<br/>(MIT · 983★/d · ★6,881 · 港大开源万物游戏化交互实训引擎 AGX)"]
    B -- "学员课表、笔记与自动出题副驾需与Canvas同步，且严禁个人学习数据上传云端" --> G["选用 Donglai-Wang/scholar-board<br/>(MIT · 48★/d · ★624 · 100%本地数据驻留的Win/Mac学习副驾)"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph LocalLLM["1. 端侧硬件自适应模型底座层"]
        UNC["51bodila/all-uncensored-ai (MIT · ★6.0k · #V2)<br/>单命令硬件扫描 · 官方原版模型精选 · Ollama离线调优"]
    end

    subgraph Rust3D["2. 89倍提速纯 Rust 无头 3D 层"]
        UNC --> SCUL["wrong-nebula/sculta (GPL-3.0 · ★22.3k · #V1)<br/>1.7MB二进制 / 0.8MB WASM · Sculta-Pipe · 15.3ms GLB导出"]
    end

    subgraph GameTrain["3. 万物游戏化交互实训生成层"]
        SCUL --> GAME["HKUDS/Game-Anything (MIT · ★6.8k · #V5)<br/>文档转闯关游戏沙盘 · 交互式场景评估 · 提升知识留存"]
    end

    subgraph StudyDesk["4. 纯本地数据驻留学习副驾层"]
        GAME --> SCHO["Donglai-Wang/scholar-board (MIT · ★624)<br/>Canvas/LMS同步 · 笔记与AI随堂出题 · 100%本机存储"]
    end
```

### 3.3 端到端离线模型自动调优、15.3ms 无头 3D 资产生成、游戏化实训编译与本地测验时序图

```mermaid
sequenceDiagram
    participant LND as 企业实训架构师 / 学员
    participant Auto as 51bodila/all-uncensored-ai (Offline Tuner)
    participant Scul as wrong-nebula/sculta (1.7MB Rust 3D MCP)
    participant Game as HKUDS/Game-Anything (AGX Gamifier)
    participant Board as Donglai-Wang/scholar-board (Local Copilot)

    LND->>Auto: 1. 在内网实训机执行单命令硬件体检，自动拉取最优官方模型并完成 Ollama 调优
    LND->>Scul: 2. 智能体通过 MCP 发送 Sculta-Pipe 指令，15.3ms 完成严格流形 CSG 建模与 GLB 导出（快 89 倍）
    Scul-->>Game: 3. Game-Anything 融合企业 SOP 文档与 3D 资产，自动编译为可交互闯关实训游戏
    Game-->>Board: 4. 学员在 scholar-board 桌面端完成闯关、同步 LMS 进度并基于本地笔记生成巩固测验（数据 100% 留存本机）
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `wrong-nebula/sculta` (`★ 22,375`) | `51bodila/all-uncensored-ai` (`★ 6,084`) | `HKUDS/Game-Anything` (`★ 6,881`) | `Donglai-Wang/scholar-board` (`★ 624`) | 云厂商托管 PaaS（Cloud 3D Render + Managed LXP） | 953MB GPU Blender + 游戏外包 + 云 SaaS（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | `1.7MB` 纯 Rust 无头 3D B-Rep 建模引擎与 MCP/WASM | 单命令端侧硬件探测与离线 Ollama 自动调优安装器 | 港大开源的将任意文档/主题转化为交互游戏的智能体平台 | 数据 100% 存本机的 Canvas/LMS 课程管理与 AI 练习桌面端 | 云端全托管 3D 渲染农场与企业级在线学习平台 | 笨重的无头 Blender 容器、高价游戏外包与按人头收费云助教 |
| **核心量化指标** | **`2,034 ★/d` (`#V1`)；`15.3ms` vs `1,306.8ms`（提速 `77×–89×`）** | **`2,028 ★/d` (`#V2`)；1 条命令横跨 Win/Mac/Linux/手机离线调优** | **`983 ★/d` (`#V5`)；Node 20.10+ / Python 3.10+ 自动游戏化生成** | **`48 ★/d`；Win/macOS 原生桌面端 + 100% 本地隐私存储** | 99.9% SLA、全球人事系统同步、云端弹性渲染 | Blender 冷启动超 1.3s 且占 953MB、游戏外包单课数万美元 |
| **适用场景** | 智能体在无 GPU 服务器或网页端毫秒级批量生成参数化 3D 模型 | 售前离线 PoC 环境一键交付、端侧私有大模型零门槛部署 | 企业合规培训、复杂云架构演练、新员工入职指南游戏化改造 | 内部技术学院、高校课程跟踪、兼顾隐私的个人/团队学习副驾 | 超大型跨国集团标准化视频网课与影视级云渲染 | 依赖人工外包开发实训沙盘与重型 GPU 容器的传统团队 |
| **开源协议** | `GPL-3.0` | `MIT` | `MIT` | `MIT` | 商业云服务（按核时 / 活跃学员席位计费） | 闭源商业软件与外包合同 |
| **月度 TCO（45 人团队）** | **四件套合建仅 `$300.00/月`**（`$60.00` 纯 CPU 节点/存储 + `2.40h` 维护） | 同左（`MIT` 免费脚本，省去全员手动折腾本地模型工时） | 同左（`MIT` 自动化生成互动沙盘，省去高昂外包开发费） | 同左（`MIT` 本地桌面应用，零云端按人头订阅费） | **`$2,500.00/月`**（`$1,720.00` 云消费 + `7.8h` 运维） | **`$9,800.00/月`**（`$5,500.00` GPU/外包/SaaS + `43.0h` 破面/配环境返工） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：本轮四个核心仓库均检索自封存的 GitHub Search API 原始快照 [`evidence/search-new-repos-2026-12-13-raw.json`](../evidence/search-new-repos-2026-12-13-raw.json)（LF `sha256: 86871adb817e2bb717b1b5715a3aa13d10b2492525a3eeb2afebbe440d5a6c5b`），其 `stars_today` 严格标注为 **`not_measured`**：`wrong-nebula/sculta`（`★ 22,375`、`1,740 forks`、`2,034 ★/d`、`GPL-3.0`、飙升榜 `#V1`）、`51bodila/all-uncensored-ai`（`★ 6,084`、`620 forks`、`2,028 ★/d`、`MIT`、飙升榜 `#V2`）、`HKUDS/Game-Anything`（`★ 6,881`、`656 forks`、`983 ★/d`、`MIT`、飙升榜 `#V5`）、`Donglai-Wang/scholar-board`（`★ 624`、`11 forks`、`48 ★/d`、`MIT`）。
> - **上游公开报告指标（`anonymized_reported`, `independently_reproduced=false`）**：`wrong-nebula/sculta` 对比无头 Blender 5.3 (`bpy`) 的 `15.3 ms` vs `1,306.8 ms`（`~77×–89×` 提速、`1.7 MB` vs `953 MB`）基准数据引自项目官方公开 README。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **45 人企业 3D 仿真工程与数字化实训赋能团队**（全载工程时薪 `$100.00/h`）月度 TCO 对比由闭合参数方程计算得出，并由 `tests/radar-integration.cjs` 自动校验：

| 方案路径 | 月度重型 GPU Blender 节点、游戏化外包与 LMS 席位支出 | 月度 `bpy` 破面排错、离线环境手动调优与课件制作工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：953MB GPU Blender 集群 + 实训游戏外包 + 商业 LMS 席位** | `$5,500.00` | `43.0h` | `$4,300.00` | **`$9,800.00`** | `$117,600.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管 PaaS (`Cloud 3D Render + Managed LXP`)** | `$1,720.00` | `7.8h` | `$780.00` | **`$2,500.00`** | `$30,000.00` | `-$7,300.00/月` (`-74.49%`) |
| **Path C：开源四件套 (`sculta` + `all-uncensored-ai` + `Game-Anything` + `scholar-board`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,500.00/月` (`-96.94%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【无头 3D 进程级 `GPL-3.0` 隔离】**：在生产管线调用 `wrong-nebula/sculta` (`GPL-3.0`) 时，是否已通过独立 CLI 子进程或 MCP 协议交互（消费其输出的 `.glb` / `.png`），避免将其源码静态链接入闭源商业程序？
- [ ] **【离线模型合规白名单】**：使用 `51bodila/all-uncensored-ai` (`MIT`) 自动部署端侧 Ollama 模型时，是否已锁定拉取官方原版合规模型（Makers' Originals）并核验商用许可证？
- [ ] **【高难 SOP 游戏化转化】**：是否已将新员工入职、云安全红线与故障演练文档接入 `HKUDS/Game-Anything` (`MIT`) 生成可交互评估沙盘？
- [ ] **【学员隐私本地驻留】**：在内部学院推广 `Donglai-Wang/scholar-board` (`MIT`) 时，是否已确认成绩、笔记与自测数据 100% 保存在学员本机且不向外部公有云泄露？

# 40 任务 SKY130 模拟芯片版图智能体基准、LeRobot `SO-100/101` 真机评测适配器、零依赖 `AGENTS.md` 薪资底线求职 CLI 与本地 Vosk/Kokoro 多端语音管家选型指南：`AnalogLayoutWorld` vs `inspect-robots-so101` vs `job-hunt-agent` vs `jarvis-base` vs Azure HPC（2026-12-01 Night Round 43 · R987）

> **文风标杆**：严格对标 `ib-vs-ethernet-roce-selection-faq.md`，以通俗问答、Mermaid 选型树/集成架构/时序图、横向选型矩阵、闭式 TCO 演算与架构师 Checklist，一次讲透 **评估 Coding Agent 将晶体管级网表转化为物理 GDS 版图的 40 题专家审阅 SKY130 开源 EDA 基准（`Nova-Silicon/AnalogLayoutWorld`）、在真实 `SO-ARM100 / SO-101` 机械臂上运行 Inspect Robots 评测并驱动 LeRobot 策略的 100% 覆盖率适配器（`robodeltas/inspect-robots-so101`）、通过 `AGENTS.md` 与零依赖 Python 3.11+ CLI 严防同公司重复投递与低于薪资底线报错的求职助手（`lincolixavier/job-hunt-agent`）与结合本机 Vosk 唤醒词、本机 Kokoro TTS、Mac/Web HUD、Telegram 与邮件摘要的零成本个人管家（`AndreaBuzzatti/jarvis-base`）** 的企业落地边界与云服务取舍。

![2026-12-01 R43 R987 Architecture & TCO Summary](../../../assets/github-ai-radar-2026-12-01-r43-r987-analoglayout-so101-jobhuntagent-jarvisbase.svg)

---

## 📌 一、核心结论速览（选型一句话结论）

1. **如果半导体 EDA 与硬件 AI 研发团队想用真实工程任务检验 Coding Agent（如 Claude Code、Codex、OpenCode）到底能不能操作开源 EDA 工具链，把固定的**晶体管级电路网表（Transistor-Level Netlists）转化为通过物理 DRC/LVS、电学特性与版图质量三重检验的 `GDS` 模拟芯片版图**：选 **`Nova-Silicon/AnalogLayoutWorld`**（13 天 `39★`、`3★/d`、`6 forks`，`Apache-2.0`，Python，`arXiv:2611.16991`）。它包含 **40 个经专家审阅的 SKY130 工艺真实任务**（涵盖放大器、基准源、电源管理、采样电路与振荡器），且不强迫 Agent 走僵硬的专用 MCP，直接用各马具原生工具操作全开源 EDA 栈！
2. **如果具身智能实验室已经用我们在第 33 轮介绍的 `robodeltas/worldevals` 跑通了仿真评测，现在想把同样的 `Inspect Robots` 评测套件直接跑在实验室桌面上最普及的开源低成本机械臂 **`SO-ARM100 / SO-101` Follower 真机**（由 Hugging Face `LeRobot` 策略驱动）上**：选 **`robodeltas/inspect-robots-so101`**（5 天 `38★`、`8★/d`，`MIT`，Python，具备 **`100%` 单元测试覆盖率与 `100%` 公共文档字符串覆盖率**）。
3. **如果候选人觉得上一轮的 `kevin-2023-code/job-agent` 偏重全平台自动安装与面试刷题，而你更想要一个**纯 Python 3.11+ 标准库零依赖 CLI + `AGENTS.md` 确定性规程**，专门管住 AI 求职时最致命的“六大乌龙”（同一家公司重复投两次、捏造不会的技能、漏看职位底部写的“每周 3 天线下坐班”、报出低于你底线的期望薪资、写出满屏 AI 腔的求职信）**：选 **`lincolixavier/job-hunt-agent`**（11 天 `37★`、`3★/d`，`MIT`，Python 3.11+ 零依赖 CLI）。
4. **如果开发者想在 Mac 或个人电脑上搭一个“像电影里钢铁侠管家一样能用语音唤醒、带酷炫动态核心 Web/Mac HUD、能连手机 Telegram 并帮你盯邮箱摘要”的全能个人助理，且要求**唤醒词（Vosk）与语音合成（Kokoro TTS）100% 在本机免费运行、大脑直接白嫖 Groq / Gemini 免费额度**：选 **`AndreaBuzzatti/jarvis-base`**（7 天 `33★`、`5★/d`、`9 forks`，`MIT`，Python）。
5. **闭式 FinOps 结论（月度 10,000 次 SKY130 模拟版图 Agent 评测、`SO-100/101` 真机 LeRobot 评测、零依赖规则筛岗与本机 Vosk/Kokoro 多端语音管家工作流 = 100 批次）**：
   - **Path A（商业闭源 EDA 评测许可席位 + 专有机械臂中间件 + 付费求职追踪 SaaS + 云端实时语音唤醒/TTS API 计费）**：`$5,300.00/月` 固定底座 + `$4,300.00/月` 按量计费 = **`$9,600.00/月`**；
   - **Path B（Azure HPC Cache for EDA + Azure IoT Operations + Azure AI Foundry + Azure AI Speech）**：`$2,380.00/月` 底座 + `$1,220.00/月` 用量 = **`$3,600.00/月`**（较 Path A 节省 **62.50%**，含企业级芯片设计云缓存与 SLA）；
   - **Path C（自建开源组合：`AnalogLayoutWorld` + `inspect-robots-so101` + `job-hunt-agent` + `jarvis-base`）**：`$60.00/月` 开源 SKY130 EDA 容器与本地机械臂工作站底座 + `$240.00/月` 本机 Vosk/Kokoro 免云语音费与零依赖 CLI 耗材 = **`$300.00/月`**（较 Path A 每月净省 **`$9,300.00`**，降幅 **96.88%**；`independently_reproduced: false`，`latency_ms: "not_measured"`）。

---

## 🎯 二、客户与架构师灵魂拷问 Q&A（大白话穿刺）

### Q1：为什么 `AnalogLayoutWorld` 坚持“不给 Agent 封装专用 MCP 玩具接口，而是让 Agent 直接用原生 Bash/文件工具操作真实开源 EDA”？
- **大白话拆解**：
  - **痛点**：过去很多芯片设计 AI 论文为了刷分，会给大模型包一层高度定制化的简化函数（比如只留几个填空参数），结果离开那个玩具环境到真实芯片公司里完全用不起来。
  - **真刀真枪考原生马具（Native Harness Tools）**：`Nova-Silicon/AnalogLayoutWorld` 提供 40 道专家精校的 **SKY130** 模拟电路题目（运放、带隙基准、LDO、采样电路、振荡器），输入是固定的晶体管级网表，Agent 必须靠自己马具的原生终端与文件读写能力去调开源 EDA 工具链产出最终 `GDS` 版图，最后由独立的物理、电学与版图质量验证器打分！

### Q2：`lincolixavier/job-hunt-agent` 和上一轮的 `kevin-2023-code/job-agent` 该怎么选？
- **一句话清晰分流**：
  - 如果你想要一个**纯 Python 3.11+ 零外部依赖的确定性状态机 CLI + `AGENTS.md` 契约**，重点锁死“防同司二投、强制薪资底线（Salary Floor）、强制远程/混合办公天数过滤与单页去 AI 味简历”，选 **`lincolixavier/job-hunt-agent`**；
  - 如果你希望在 10+ 种 IDE/CLI 中一键装入 Skill 并结合 `TrueInterview MCP` 每天针对面试薄弱项做互动刷题，选 **`kevin-2023-code/job-agent`**。

---

## 🧭 三、直观可视化图解（Mermaid 选型决策树 + 企业集成架构图 + 业务流时序图）

### 3.1 选型决策树（Decision Tree）

```mermaid
flowchart TD
    A["企业SKY130模拟版图基准、SO-101真机评测、零依赖求职CLI与本地Vosk/Kokoro语音管家选型"] --> B{"当前核心工程或个人效能诉求？"}
    B -->|"1. 评测 Coding Agent 将晶体管网表转化为模拟芯片 GDS 版图的真实工程能力"| C{"工艺与工具栈？"}
    C -->|"40 题专家审阅 SKY130 + 原生 Harness 操作全开源 EDA"| C1["选 Nova-Silicon/AnalogLayoutWorld (Apache-2.0 · arXiv:2611.16991)"]
    C -->|"3D 机械结构尺寸溯源与碰撞干涉诊断"| C2["选 HelpFreedom/Datum"]

    B -->|"2. 在真实 SO-ARM100 / SO-101 机械臂上运行 Inspect Robots 标准化评测"| D{"驱动策略框架？"}
    D -->|"Hugging Face LeRobot 策略 + 100% 测试/文档覆盖率适配器"| D1["选 robodeltas/inspect-robots-so101 (MIT · Python)"]
    D -->|"跨真机与仿真器的通用 VLA 基准目录"| D2["选 robodeltas/worldevals"]

    B -->|"3. 用零依赖 CLI 与 AGENTS.md 严格拦截同司重投、低于薪资底线与混合办公陷阱"| E{"偏重规则账本 CLI 还是面试刷题 MCP？"}
    E -->|"Python 3.11+ 零依赖 CLI + AGENTS.md + 单页去 AI 腔 CV"| E1["选 lincolixavier/job-hunt-agent (MIT · 0 Dependencies)"]
    E -->|"跨 10+ Agent 一键安装 + TrueInterview MCP 每日特训"| E2["选 kevin-2023-code/job-agent"]

    B -->|"4. 搭建本地 Vosk 唤醒 + 本地 Kokoro TTS + Web/Mac HUD + Telegram/Gmail 个人助手"| F{"预算与语音隐私要求？"}
    F -->|"本机免费唤醒/TTS + 免费 Groq/Gemini 额度 + 动画 HUD"| F1["选 AndreaBuzzatti/jarvis-base (MIT · Python)"]
    F -->|"macOS ⌘J 直接免确认操控本地 Claude Code"| F2["选 mehulmpt/bol"]
```

### 3.2 企业端到端集成参考架构图（Enterprise Reference Architecture）

```mermaid
flowchart LR
    subgraph VoiceAndCareer["1. 本地语音 HUD 与零依赖规则管家层"]
        JRV["AndreaBuzzatti/jarvis-base<br/>(本机 Vosk 唤醒 + 本机 Kokoro TTS + Mac/Web HUD + Telegram/Gmail)"]
        JHA["lincolixavier/job-hunt-agent<br/>(Python 3.11+ 0依赖 CLI + AGENTS.md · 薪资底线与防重投门禁)"]
    end

    subgraph SiliconAndRobot["2. SKY130 模拟芯片版图与 SO-101 真机评测层"]
        ALW["Nova-Silicon/AnalogLayoutWorld<br/>(40 题 SKY130 网表➔GDS · 物理/电学/版图质量三重独立验证)"]
        SO1["robodeltas/inspect-robots-so101<br/>(Inspect Robots ➔ SO-ARM100/101 真机 + LeRobot 策略评测)"]
    end

    JRV -->|"语音与 Telegram 触发实验"| ALW
    JRV -->|"远程播报真机评测结果"| SO1
    JRV -->|"汇总岗位与邮件动态"| JHA
```

### 3.3 业务全链路时序图（Sequence Diagram）

```mermaid
sequenceDiagram
    autonumber
    actor Eng as 硬件/具身智能工程师
    participant Jar as jarvis-base (本地 Vosk + Kokoro HUD)
    participant EDA as AnalogLayoutWorld (40 题 SKY130 基准)
    participant Arm as inspect-robots-so101 (SO-ARM 真机评测)
    participant Hunt as job-hunt-agent (0 依赖 AGENTS.md CLI)

    Eng->>Jar: 本地语音唤醒 Jarvis，通过动画 HUD 或 Telegram 下达今日基准测试与邮件巡检指令
    Jar->>EDA: 启动 Coding Agent 在 AnalogLayoutWorld 中跑 40 道 SKY130 网表转 GDS 任务并执行 DRC/LVS 电学检验
    Jar->>Arm: 调用 inspect-robots-so101 在真实 SO-101 机械臂上评测最新训练的 LeRobot 策略
    Jar->>Hunt: 运行 job-hunt-agent 零依赖 CLI 过滤符合薪资底线与办公模式规则的机会并生成单页真实 CV
```

---

## 📊 四、同类开源与商业云服务横向选型决策矩阵

| 维度 | `Nova-Silicon/AnalogLayoutWorld` | `robodeltas/inspect-robots-so101` | `lincolixavier/job-hunt-agent` | `AndreaBuzzatti/jarvis-base` | 同赛道开源竞品（玩具级合成电路题 / 手写串口机械臂脚本 / 无状态提示词投简历 / 全云端扣费语音助手） | 商业/云托管 PaaS（商业 EDA 云授权 + 商业工业机器人套件 + 商业猎头 SaaS + 云端语音 API） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心定位** | 面向 Agent 的 40 题 SKY130 模拟芯片网表转 GDS 开源评测基准 | 面向真实 `SO-100/101` 机械臂与 LeRobot 策略的 Inspect Robots 适配器 | 基于 `AGENTS.md` 与零依赖 Python 3.11+ CLI 的诚实求职追踪助手 | 本机 Vosk 唤醒 + 本机 Kokoro TTS + HUD/Telegram/Gmail 的免费个人助手 | 脱离真实工艺规则的玩具题、无单测的硬件脚本、会重投同司的野生 Prompt 或高账单在线语音流 | 百万美元级商业 EDA 许可、专有机器人控制栈与按分钟计费的云语音服务 |
| **适用场景** | 评估并改进 Coding Agent 在真实模拟 IC 版图设计与开源 EDA 上的表现 | 将标准化 `Inspect Robots` 基准直接落地到低成本 `SO-ARM` 真机上评测 | 严防重复投递、严守最低薪资底线与远程/混合办公规则的受控求职 | 零 API 账单搭建支持语音唤醒、Mac 桌面 HUD、Telegram 与邮件摘要的私人助理 | 纯数字逻辑 Verilog 小脚本或纯仿真环境 | 大型晶圆厂/Fabless 设计中心与工业自动化产线 |
| **核心差异化亮点** | **40 道专家精校 SKY130 任务** + 不绑专用 MCP 考原生马具 + 物理/电学/版图三重独立验证 | **100% 单元测试与公共文档覆盖率**，无缝打通 `Inspect Robots` 与 `LeRobot` `SO-100/101` | **0 外部依赖 Python 3.11+ CLI** + 显式拦截“同司二投 / 低于底薪 / 隐蔽坐班 / AI 腔” | **本机免费跑 Vosk 唤醒与 Kokoro TTS** + 结合 Groq/Gemini 免费层与多端入口 | 商业 EDA 无法直接放入开源 CI 供社区横向跑分；在线 24h 语音监听成本高且泄露隐私 | 工业级先进制程 PDK 支持，但授权门槛与云算力费用极高 |
| **集成成本** | 低（全开源 SKY130 EDA 工具链 + 标准任务目录） | 极低（Python 包安装并连接 `SO-100/101` 真机） | 极低（零依赖 Python 3.11+ 直接运行 + `AGENTS.md`） | 低（Python + 本地 Vosk/Kokoro 模型 + 免费 Groq/Gemini Key） | 中~高 | 高 |
| **运维复杂度** | 低（独立自动化评分器） | 极低（CI 100% 覆盖保障） | 极低（本地轻量台账，无外部依赖损坏风险） | 极低（全部语音处理在本地完成） | 中~高 | 低~中 |
| **开源协议** | `Apache-2.0` | `MIT` | `MIT` | `MIT` | `MIT` / `Apache-2.0` | 商业专有 |
| **月度 TCO（10k 次工作流）** | 归入组合总计 **`$300.00/月`** | 归入组合总计 **`$300.00/月`** | 归入组合总计 **`$300.00/月`** | 归入组合总计 **`$300.00/月`** | 约 `$690.00–$1,450.00/月`（含 24/7 云端语音流计费与人工核查返工） | **Path A: `$9,600.00/月`** / **Path B (Azure): `$3,600.00/月`** |

---

## 🧪 五、应用落地定量收益 / 闭式 TCO 对比与 7-Card 报告映射

### 5.1 基准负载假设（10,000 次/月 = 100 批次 × 100 次 SKY130 版图评测、`SO-101` 真机评测、零依赖求职筛查与本地语音管家工作流）
- **业务规模**：45 人芯片 EDA 算法、具身智能硬件与全栈研发团队，每月执行 **10,000 次** 混合工作流（含 40 题 SKY130 模拟版图 Agent 自动化验证、`SO-100/101` 机械臂 LeRobot 策略真机跑分、`AGENTS.md` 规则化筛选与追踪、以及本地 Vosk/Kokoro 语音与邮件摘要，折合 `100` 个标准批次）。
- **数据溯源声明**：仓库元数据全部来自 `2026-12-01` GitHub API 实测抓取（见 `evidence/trending-daily-2026-12-01-audit.json`）；端到端推理延迟统一标注为 `latency_ms: "not_measured"`，`independently_reproduced: false`。

| 成本项 / 路径 | Path A：商业评测 EDA 席位分摊 + 专有机械臂中间件 + 付费追踪 SaaS + 云端 24/7 语音唤醒/TTS 账单 | Path B：Azure 企业级托管架构（Azure HPC Cache for EDA + IoT Operations + Foundry + Azure Speech） | Path C：自建开源工作台（`AnalogLayoutWorld` + `inspect-robots-so101` + `job-hunt-agent` + `jarvis-base`） |
| :--- | :--- | :--- | :--- |
| **月度固定底座成本（Fixed Base）** | **`$5,300.00 / 月`**（商业 EDA 测试席位分摊 `$2,500` + 专有硬件仿真与中间件 `$1,500` + 商业语音与追踪 SaaS `$1,300`） | **`$2,380.00 / 月`**（Azure HPC 缓存底座 + IoT Operations + Foundry 基础池） | **`$60.00 / 月`**（开源 SKY130 EDA 容器与实验室 `SO-101` 控制机分摊） |
| **每 100 次工作流边际成本（Marginal / 100 runs）** | **`$43.00 / 100 次`**（云端实时语音唤醒与神经网络 TTS 计费 + 人工检查版图 DRC/LVS 工时） | **`$12.20 / 100 次`**（云端 HPC 计算小时费 + Azure Speech 按量计费） | **`$2.40 / 100 次`**（本机免费 Vosk/Kokoro + 全开源 SKY130 自动 DRC/LVS 验证 + Groq/Gemini 免费层） |
| **10,000 次/月（100 批次）变动成本** | **`$4,300.00 / 月`**（`100 × $43.00`） | **`$1,220.00 / 月`**（`100 × $12.20`） | **`$240.00 / 月`**（`100 × $2.40`） |
| **月度总拥有成本（Total Monthly TCO）** | **`$9,600.00 / 月`**（基准 Baseline） | **`$3,600.00 / 月`**（较 Path A 节省 `$6,000.00/月`，**-62.50%**） | **`$300.00 / 月`**（较 Path A 节省 **`$9,300.00/月`**，**-96.88%**） |

---

## 🛠️ 六、企业引入与架构评审 Checklist

- [ ] **【芯片版图 Agent 三重独立门禁】在 EDA 智能体研发中接入 `Nova-Silicon/AnalogLayoutWorld`**：使用 40 道专家审阅的 SKY130 任务检验 Agent 原生工具调用能力，要求产出的 GDS 同时通过物理、电学与版图质量三重验证。
- [ ] **【真机评测版本锁定】在连接 `SO-100 / SO-101` 机械臂时固定 `robodeltas/inspect-robots-so101` 版本**：利用其 100% 测试覆盖率的适配器将 `worldevals` 基准无缝落地到 `LeRobot` 硬件策略评估。
- [ ] **【求职红线写入确定性 CLI】在 `lincolixavier/job-hunt-agent` 中配置硬性薪资底线与办公模式规则**：由零依赖 Python 3.11+ CLI 强制拦截同公司重复投递与低于底薪的岗位，并将最终人工确认环节交还给用户。
- [ ] **【语音唤醒与合成 100% 本地化】在 `AndreaBuzzatti/jarvis-base` 中保持 Vosk 与 Kokoro 本地运行**：确保麦克风常驻唤醒流不出本机，仅将脱敏后的文本意图发往推理模型。

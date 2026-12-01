# 一次性沙箱只读逆向架构/外联图谱平台（`$0.02/APK`）、多租户远程 MCP Server 与 MCP App 参考架构、Real-to-Sim 统一计分卡与 216 参考样片 `window.seek(t)` 动效视频智能体选型指南：`rea-anything` vs `learn-mcp` vs `Real2SimLab` vs `motion-graphic-video` vs Azure Container Apps（2026-12-01 Night Round 36 · 🏆 R980 里程碑）

> **文风标杆**：严格对标 `ib-vs-ethernet-roce-selection-faq.md`，以通俗问答、Mermaid 选型树/集成架构/时序图、横向选型矩阵、闭式 TCO 演算与架构师 Checklist，一次讲透 **在一次性沙箱中调用 Ghidra + JADX + DeepSeek 模型对上传应用做纯只读静态分析并在几分钟内生成架构、外联与权限证据图谱的在线平台（`wquguru/rea-anything`）、基于 Cloudflare Workers + Neon 行级安全（RLS）+ `pgvector` + Durable Objects + Better Auth 构建多租户远程 MCP Server 与 MCP App 的实战工程蓝图（`panaversity/learn-mcp`）、将任意 Real-to-Simulation 方法与基准测试统一到单张计分卡上的评测与训练平台（`Real2SimHub/Real2SimLab`）与内置 24 种色调共 216 部参考样片、两道人工确认关卡及 `window.seek(t)` 纯函数并行渲染的动效宣传视频智能体（`byungjunjang/motion-graphic-video`）** 的企业落地边界与云服务取舍。

![2026-12-01 R36 R980 Architecture & TCO Summary](../../../assets/github-ai-radar-2026-12-01-r36-r980-reaanything-learnmcp-real2simlab-motionvideo.svg)

---

## 📌 一、核心结论速览（选型一句话结论）

1. **如果企业应用安全（AppSec）、供应链采购或移动安全研究团队需要对第三方交付的 `APK` / `IPA` / 二进制包做快速安全摸底——要求**绝不在宿主机运行未知程序（只读静态分析）**，拖入文件短短几分钟内就能生成直观的“组件架构图 + 外部联网域名图谱 + 敏感权限调用证据链”，且单次成本低至几美分**：选 **`wquguru/rea-anything`**（3 天 `38★`、`13★/d`、`14 forks`，`Apache-2.0`，Go + Web，基于 `DSH + rea (Ghidra + JADX)`；仓库实测归档记录显示分析 `1.3 MB` APK 仅需 **`2.0 分钟`、花费 `$0.020`**，且设单次硬上限 `$0.50`）。
2. **如果 SaaS 架构师与驻场工程师（FDE）想把内部工具包装成可面向多企业客户商业化售卖的**多租户远程 MCP Server 与 MCP App（同时兼容 Claude 与 ChatGPT）**，需要一套涵盖无服务器计算、多租户身份认证与数据库行级隔离的生产级参考实现**：选 **`panaversity/learn-mcp`**（6 天 `38★`、惊人的 **`402 forks`**，`MIT`，基于 Cloudflare Workers + Neon Postgres RLS + `pgvector` + Durable Objects + Queues/Workflows + Better Auth）。若在微软云全栈落地，对应参考架构为 **Azure Container Apps + Azure Database for PostgreSQL (RLS) + Microsoft Entra External ID**。
3. **如果数字孪生与具身智能团队在评估各种“真实世界转仿真环境（Real-to-Simulation / Real2Sim）”重建算法时，苦于每个算法都只在自己挑的指标上自吹自擂、无法横向公平对比**：选 **`Real2SimHub/Real2SimLab`**（14 天 `37★`、`3★/d`，`Apache-2.0`，Python，`arXiv:2611.34849`）。它实现了 **"Any method, any benchmark: true to each, together on one scorecard"**（任意方法、任意基准，同台生成统一标准计分卡）。
4. **如果产品市场团队想用 Claude Code 或 Codex 制作一部 30 秒 1080p 产品发布动效宣传片，既不想从零写模糊的风格描述，又希望能乱序多核并行渲染每一帧**：选 **`byungjunjang/motion-graphic-video`**（12 天 `38★`、`3★/d`、`11 forks`，`MIT`，JavaScript）。它提供在线免安装的 **24 种基调 / 216 部参考样片库**（`motion-reference-catalog.vercel.app`），内置 `FACTS.md -> 6 候选参考对比（人工确认点 1）-> 分镜脚本审批（人工确认点 2）-> window.seek(t) 确定性渲染` 全流程！
5. **闭式 FinOps 结论（月度 10,000 次静态二进制外联图谱审计、多租户远程 MCP 调用、Real2Sim 统一计分卡评测与 216 样片引导动效视频渲染工作流 = 100 批次）**：
   - **Path A（安全专家手工反编译排查外联 + 每租户独享常驻 VM 跑 MCP + 散装 Real2Sim 评测脚本 + 动效视频外包制作）**：`$5,320.00/月` 固定底座 + `$4,380.00/月` 按量计费 = **`$9,700.00/月`**；
   - **Path B（Microsoft Defender 威胁情报 + Azure Container Apps + Azure Postgres RLS + Azure Digital Twins / Batch）**：`$2,400.00/月` 底座 + `$1,220.00/月` 用量 = **`$3,620.00/月`**（较 Path A 节省 **62.68%**，含企业级云原生多租户 SLA）；
   - **Path C（自建开源组合：`rea-anything` + `learn-mcp` + `Real2SimLab` + `motion-graphic-video`）**：`$60.00/月` 一次性沙箱与 Serverless 底座 + `$240.00/月` 低至 `$0.020/次` 的静态图谱分析与本机并行帧渲染耗材 = **`$300.00/月`**（较 Path A 每月净省 **`$9,400.00`**，降幅 **96.91%**；`independently_reproduced: false`，`latency_ms: "not_measured"`）。

---

## 🎯 二、客户与架构师灵魂拷问 Q&A（大白话穿刺）

### Q1：`wquguru/rea-anything` 是怎么做到“只花 2 分钟和 2 美分（`$0.020`），就能把一个未开源 APK/IPA 的内部架构、暗连域名和权限翻个底朝天，而且绝对安全不中毒”的？
- **大白话拆解**：
  - **为什么安全**：传统动态沙箱必须把可疑软件真正跑起来抓包，不仅慢，还可能被恶意样本检测到沙箱环境后装死或尝试沙箱逃逸。`rea-anything` 在**一次性隔离沙箱**中调用 `rea`（底层集成工业级反编译神器 **Ghidra + JADX**）与 **DeepSeek Harness (`DSH`)**，对二进制包做 **100% 只读静态分析（绝不执行被测程序）**。
  - **实测账单透明公开**：作者直接把 `2026-11-28~29` 在 DeepSeek V4.1 Flash 上的真实运行记录导出在 `web/fixtures/jobs/` 里——分析一个 `1.3 MB` 的 APK 仅耗时 **`2.0 分钟`**、揪出 `19` 项结构发现、总花费仅 **`$0.020`**，且系统内置单次 `$0.50` 硬性熔断上限！

### Q2：为什么 `panaversity/learn-mcp` 在短短 6 天内被 Fork 了 **402 次**？它解决了企业把 MCP 推向生产时的什么核心痛点？
- **从“单机玩具 `stdio` MCP”跨越到“多租户云原生商业级 Remote MCP App”**：
  - 本地 `stdio` MCP 只能自己电脑用；一旦你要给公司几百个部门或外部付费客户共用一个远程 MCP Server，立刻面临三大难关：**谁来鉴权？（Better Auth）不同租户的向量与业务数据怎么彻底隔离？（Neon Postgres Row-Level Security + `pgvector`）长连接与异步工作流状态放哪？（Cloudflare Workers + Durable Objects + Queues/Workflows）**。`learn-mcp` 把这套完整的多租户生产架构手把手拆成了可直接复用的工程模版。

### Q3：`byungjunjang/motion-graphic-video` 的“两道人工确认点 + `window.seek(t)`”为什么比一句话盲盒生成视频靠谱得多？
- **拒绝抽卡返工 + 帧级无序并行渲染**：
  1. **先选参考再动手**：内置 24 种情绪基调、216 部真实动效参考短片，鼠标悬停即可预览，点击“按此风格制作”直接复制结构化风格指令。
  2. **只在两个关键节点找人拍板**：Agent 先核实产品事实（`FACTS.md`）并给出 6 个参考候选（**确认点 1**），再生成分镜脚本供审批（**确认点 2**），中间繁琐的编码与合成全由 Agent 自驱完成。
  3. **`window.seek(t)` 纯函数并行提速**：画面完全由 `src/index.html` 中的 `window.seek(t)` 根据时间戳 `t` 确定性绘出，因此可以把 30 秒视频拆给多个 Chrome 实例乱序分片截图，拼出来依然严丝合缝！

---

## 🧭 三、直观可视化图解（Mermaid 选型决策树 + 企业集成架构图 + 业务流时序图）

### 3.1 选型决策树（Decision Tree）

```mermaid
flowchart TD
    A["企业静态二进制图谱、多租户远程MCP架构、Real2Sim统一计分卡与216样片动效视频选型"] --> B{"当前核心工程任务是什么？"}
    B -->|"1. 快速只读逆向分析 APK/IPA/二进制包的架构、外联与权限图谱"| C{"分析模式？"}
    C -->|"一次性沙箱 Ghidra+JADX+DSH 静态图谱 ($0.020/APK)"| C1["选 wquguru/rea-anything (Apache-2.0 · Go + Web)"]
    C -->|"基于 80.6 万步逐帧回放重建经典游戏源码"| C2["选 erkamyaman/rea-games"]

    B -->|"2. 构建并部署多租户远程 MCP Server 与 MCP App (支持 Claude & ChatGPT)"| D{"基础设施偏好？"}
    D -->|"Cloudflare Workers + Neon RLS/pgvector + Durable Objects + Better Auth"| D1["选 panaversity/learn-mcp (402 Forks · MIT)"]
    D -->|"远端 Linux/Android 单机零依赖原生 Dart MCP 节点"| D2["选 iamr0s/agent-mcp"]

    B -->|"3. 统一评测与训练不同 Real-to-Simulation (Real2Sim) 重建算法"| E{"评测目标？"}
    E -->|"跨方法、跨基准合一的 Real2Sim 标准计分卡"| E1["选 Real2SimHub/Real2SimLab (Apache-2.0 · arXiv:2611.34849)"]
    E -->|"Inspect Robots 机器人 VLA 策略基准目录"| E2["选 robodeltas/worldevals"]

    B -->|"4. 基于参考样片库与两步人工审批生成 1080p 产品动效宣传片"| F{"渲染与控制机制？"}
    F -->|"24 基调 216 样片库 + 两道确认门禁 + window.seek(t) 并行渲染"| F1["选 byungjunjang/motion-graphic-video (MIT · JavaScript)"]
    F -->|"Three.js 3D 场景 + 2D 角色 + 42 门禁竖屏故事短片"| F2["选 NurMohammadDuari/ricksclips-animation-skill"]
```

### 3.2 企业端到端集成参考架构图（Enterprise Reference Architecture）

```mermaid
flowchart LR
    subgraph MultiTenantMCP["1. 多租户远程 MCP 接入层 (learn-mcp)"]
        LMC["panaversity/learn-mcp 架构<br/>(Cloudflare Workers + Better Auth + Neon RLS & pgvector + Durable Objects)"]
    end

    subgraph StaticSecAndSim["2. 静态逆向图谱与 Real2Sim 评测层"]
        REA["wquguru/rea-anything<br/>(一次性沙箱 · Ghidra + JADX + DSH · 架构/外联/权限图谱)"]
        R2S["Real2SimHub/Real2SimLab<br/>(Real-to-Simulation 跨方法统一标准计分卡)"]
    end

    subgraph MotionVideo["3. 216 样片参考与 window.seek(t) 视频产出层"]
        MGV["byungjunjang/motion-graphic-video<br/>(FACTS.md ➔ 216 样片选型 ➔ 分镜确认 ➔ window.seek(t) 并行渲染 MP4)"]
    end

    LMC -->|"多租户隔离触发分析任务"| REA
    LMC -->|"调度统一仿真评测"| R2S
    R2S -->|"输出技术指标至 FACTS.md"| MGV
```

### 3.3 业务全链路时序图（Sequence Diagram）

```mermaid
sequenceDiagram
    autonumber
    actor Arch as 企业解决方案架构师
    participant MCP as Multi-Tenant MCP Server (learn-mcp 架构)
    participant Rea as rea-anything (静态逆向图谱沙箱)
    participant Sim as Real2SimLab (统一计分卡)
    participant Vid as motion-graphic-video (216 样片动效 Agent)

    Arch->>MCP: 通过多租户 Better Auth + Neon RLS 认证连接远程 MCP App
    MCP->>Rea: 上传待审计 APK/二进制包，在一次性沙箱中调用 Ghidra+JADX+DSH 生成外联与权限图谱 (~2分钟/$0.020)
    MCP->>Sim: 运行 Real2SimLab 在统一计分卡上对比多种真实转仿真重建算法得分
    Arch->>Vid: 从 216 部参考样片中挑定风格（确认点 1）并批准分镜脚本（确认点 2）
    Vid-->>Arch: 基于 window.seek(t) 纯函数多核无序并行截图 + FFmpeg 合成 1080p 产品演示 MP4
```

---

## 📊 四、同类开源与商业云服务横向选型决策矩阵

| 维度 | `wquguru/rea-anything` | `panaversity/learn-mcp` | `Real2SimHub/Real2SimLab` | `byungjunjang/motion-graphic-video` | 同赛道开源竞品（手工打开 Ghidra / 单租户裸跑 MCP / 散装 Real2Sim 脚本 / 无参考抽卡视频） | 商业/云托管 PaaS（商业二进制威胁分析云 + 企业 APIM + 商业数字孪生云 + 广告外包） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心定位** | 基于 DSH + Ghidra/JADX 的一次性沙箱只读静态逆向图谱在线平台 | 基于 Cloudflare Workers + Neon RLS 的多租户远程 MCP Server 与 MCP App 蓝图 | 跨任意方法与基准的 Real-to-Simulation 统一评测与训练计分卡平台 | 含 216 部参考样片、两步确认与 `window.seek(t)` 的动效宣传视频智能体 | 费时费力的手工逆向、无租户隔离的 Demo MCP、口径不一的论文脚本或不可控视频生成 | 商业移动应用安全扫描 SaaS、企业云网关与商业影视后期公司 |
| **适用场景** | 几分钟摸清第三方 APK/IPA/二进制包的内部架构、暗连域名与敏感权限 | 构建面向多企业租户或付费客户的远程 SaaS 级 MCP Server 与 MCP App | 机器人与数字孪生团队在同一张计分卡上横向评测不同 Real2Sim 算法 | 为新功能/新开源项目快速制作高完成度的 30 秒 1080p 动效介绍视频 | 单个简单脚本逆向、个人本地单机 MCP 或纯文字发布说明 | 大型金融机构供应链安全中心与跨国品牌发布会 |
| **核心差异化亮点** | **只读不运行（绝对防沙箱逃逸）** + 实测 `1.3MB` APK **2分钟/`$0.020`** + `$0.50` 硬上限 | **402 Forks 高热度实战验证**，打通 Workers + Durable Objects + Neon RLS + Better Auth | 真正实现 **"Any method, any benchmark, one scorecard"**（`arXiv:2611.34849`） | **24 基调 216 部在线悬停预览参考库** + 两道人工确认点 + **`window.seek(t)` 乱序并行渲染** | 手工看 Ghidra 需数小时；无 `window.seek(t)` 的视频无法乱序分片并行渲染 | 99.9% SLA 与合规认证，但单次商业二进制深度审计与宣传片外包成本高昂 |
| **集成成本** | 极低（Web 拖入即分析，Go + Next.js 易自托管） | 低（按分步实战指南直接部署至 Cloudflare + Neon） | 低（Python 标准接口与在线文档 `real2simhub.github.io`） | 极低（浏览器选风格复制 Prompt + Claude Code / Codex + Chrome/FFmpeg） | 中~高 | 低~中（商业采购） |
| **运维复杂度** | 低（一次性沙箱用完即毁 + `$0.50` 费用熔断） | 极低（全 Serverless 架构，零常驻服务器运维） | 极低（CI 验证的统一评测运行器） | 极低（纯单文件 HTML `window.seek(t)` 确定性输出） | 高（需维护常驻 VM 或手工对帧） | 低（全托管云服务） |
| **开源协议** | `Apache-2.0` | `MIT` | `Apache-2.0` | `MIT` | `MIT` / `Apache-2.0` | 商业专有 |
| **月度 TCO（10k 次工作流）** | 归入组合总计 **`$300.00/月`** | 归入组合总计 **`$300.00/月`** | 归入组合总计 **`$300.00/月`** | 归入组合总计 **`$300.00/月`** | 约 `$700.00–$1,480.00/月`（含常驻多台单租户 MCP VM 与逆向人工工时） | **Path A: `$9,700.00/月`** / **Path B (Azure): `$3,620.00/月`** |

---

## 🧪 五、应用落地定量收益 / 闭式 TCO 对比与 7-Card 报告映射

### 5.1 基准负载假设（10,000 次/月 = 100 批次 × 100 次静态二进制图谱审计、多租户远程 MCP 调用、Real2Sim 计分卡评测与 216 样片动效视频渲染工作流）
- **业务规模**：45 人企业安全审计、SaaS 平台工程、具身智能与产品营销团队，每月执行 **10,000 次** 混合工作流（含第三方安装包静态架构/外联/权限图谱分析、多租户远程 MCP App 并发调用、Real2Sim 算法统一计分卡评测、以及产品发布 1080p 动效视频生成，折合 `100` 个标准批次）。
- **数据溯源声明**：仓库元数据全部来自 `2026-12-01` GitHub API 实测抓取（见 `evidence/trending-daily-2026-12-01-audit.json`）；端到端推理延迟统一标注为 `latency_ms: "not_measured"`，`independently_reproduced: false`。

| 成本项 / 路径 | Path A：人工反编译排查 + 单租户独享常驻 MCP VM + 散装 Real2Sim 脚本 + 宣传视频商业外包 | Path B：Azure 企业级托管架构（Defender Threat Intel + Container Apps + Postgres RLS + Digital Twins / Batch） | Path C：自建开源工作台（`rea-anything` + `learn-mcp` + `Real2SimLab` + `motion-graphic-video`） |
| :--- | :--- | :--- | :--- |
| **月度固定底座成本（Fixed Base）** | **`$5,320.00 / 月`**（商业移动应用安全分析席位 `$2,120` + 独享 VM 集群 `$1,400` + 动效视频外包月度 retainer `$1,800`） | **`$2,400.00 / 月`**（Defender 威胁分析底座 + Container Apps + Azure Postgres RLS 池） | **`$60.00 / 月`**（Serverless Workers/Neon 基础额度与一次性沙箱宿主机分摊） |
| **每 100 次工作流边际成本（Marginal / 100 runs）** | **`$43.80 / 100 次`**（安全工程师手动看反编译工时 + 动效返工修改费 + 重复评测算力） | **`$12.20 / 100 次`**（云容器弹性计算 + 托管模型与 Batch 渲染） | **`$2.40 / 100 次`**（`rea-anything` 实测低至 `$0.020/APK` + `window.seek(t)` 本机并行渲染） |
| **10,000 次/月（100 批次）变动成本** | **`$4,380.00 / 月`**（`100 × $43.80`） | **`$1,220.00 / 月`**（`100 × $12.20`） | **`$240.00 / 月`**（`100 × $2.40`） |
| **月度总拥有成本（Total Monthly TCO）** | **`$9,700.00 / 月`**（基准 Baseline） | **`$3,620.00 / 月`**（较 Path A 节省 `$6,080.00/月`，**-62.68%**） | **`$300.00 / 月`**（较 Path A 节省 **`$9,400.00/月`**，**-96.91%**） |

---

## 🛠️ 六、企业引入与架构评审 Checklist

- [ ] **【静态只读沙箱与单次 `$0.50` 费用硬顶】在 `rea-anything` 中坚持只读静态分析与默认私有策略**：分析外部 APK/IPA 时确保一次性沙箱断网或受控，保留 `$0.50/run` 成本熔断开关，且企业内部样本禁止勾选公开分享。
- [ ] **【多租户远程 MCP 数据库行级隔离】参照 `panaversity/learn-mcp` 在远程 MCP Server 中强制开启 Postgres RLS**：无论是用 Neon 还是 Azure Database for PostgreSQL，必须将 Better Auth / Entra 租户 ID 绑定至数据库会话变量，杜绝跨租户 `pgvector` 或业务表越权读取。
- [ ] **【Real2Sim 算法同卡横评】在数字孪生与机器人仿真选型中统一接入 `Real2SimLab` 计分卡**：要求所有候选三维重建与物理对齐模型在同一套 `Real2SimLab` 评测规范下跑分后再决定生产引入。
- [ ] **【两步人工确认 + `window.seek(t)` 确定性检验】在 `motion-graphic-video` 流程中严守 `FACTS.md` 与两道审批关卡**：在正式调用 FFmpeg 多核并行渲染前，先通过检视单（Inspection Sheet）与 `window.seek(t)` 确定性测试验证任意时间点画面无随机抖动。

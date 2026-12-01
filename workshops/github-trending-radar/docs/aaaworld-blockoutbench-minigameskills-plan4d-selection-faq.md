# 135 任务可玩性评测智能体、Unreal 63 规则白盒关卡工作台、8 阶段小游戏制作/防泄密质检技能与 NeurIPS 2026 可规划 4D 世界生成选型指南：`AAAWorld` vs `BlockoutBench` vs `minigame-skills` vs `Plan4D` vs Azure PlayFab（2026-12-01 Night Round 40 · R984）

> **文风标杆**：严格对标 `ib-vs-ethernet-roce-selection-faq.md`，以通俗问答、Mermaid 选型树/集成架构/时序图、横向选型矩阵、闭式 TCO 演算与架构师 Checklist，一次讲透 **面向 135 个开放集任务生成可玩 HTML 游戏并由四路评审（含开源权重 `AAAWorld-GRA-35B-A3B`）计算等权 Elo 的基准平台（`InfRec-Cardinal/AAAWorld`）、内置 63 条结构与可玩性规则以消除 AI 空间穿模幻觉并导出 Unreal Engine 白盒包的轻量离线 2D/3D 桌面图台（`BlockoutBench/BlockoutBench`）、通过 `GAME_PIPELINE.md` 严控 8 阶段制作门禁并扫描 Git 历史防止 API 密钥泄露的配对技能（`threeaus/minigame-skills`）与将观测场景+文本动作转化为未来视频与动态可规划 4D 世界的 NeurIPS 2026 开源模型（`AMAP-ML/plan4d`）** 的企业落地边界与云服务取舍。

![2026-12-01 R40 R984 Architecture & TCO Summary](../../../assets/github-ai-radar-2026-12-01-r40-r984-aaaworld-blockoutbench-minigameskills-plan4d.svg)

---

## 📌 一、核心结论速览（选型一句话结论）

1. **如果互动娱乐、教育科技或大模型评测团队想检验一个模型“写出来的 HTML 交互应用/小游戏到底能不能玩、好不好玩、多轮改稿策略哪家强”，而不再靠人工一个个点开试玩**：选 **`InfRec-Cardinal/AAAWorld`**（1 天 `33★`、`33★/d`，`Apache-2.0`，Python，配套 Hugging Face 135 题开放集 `Lance1573/AAAWorld-Open-Set` 与开源评审模型权重 **`Lance1573/AAAWorld-GRA-35B-A3B`**）。它通过 Human、Gemini GRA、Qwen GRA 与自训 `AAAWorld GRA` 四路等权 Elo 天梯，实现可玩性自动化评测！
2. **如果 3D 场景与游戏开发团队让 AI 帮忙设计关卡，发现直接让大模型往沉重的 Unreal Engine 里塞资产全是“门比角色窄、楼梯接错楼层、掩体浮空、敌人卡墙”等空间幻觉**：选 **`BlockoutBench/BlockoutBench`（白盒图台）**（6 天 `33★`、`6★/d`、`6 forks`，Windows x64 离线桌面版，Electron + Three.js）。它先在极轻量的 2D 平面图 + 3D 透视离线查看器里用 **63 条结构与可玩性规则**挑完错、看完节奏热力图，确认合格后再一键导出标准白盒包给 Unreal Engine！
3. **如果用 Claude Code 快速制作营销互动小游戏或可玩 Demo，经常遇到“AI 写了一半漏了音效/动效反馈，或者不小心把 `ELEVENLABS_API_KEY` 硬编码提交进了前端代码库导致账单被刷爆”**：选 **`threeaus/minigame-skills`**（3 天 `39★`、`13★/d`、`8 forks`）。它由两个互补 Skill 组成：`minigame-make` 强制执行 **8 阶段门禁**（樱井政博制作原则 ➔ 核心循环 ➔ 统一 UI 规范 ➔ 分级庆祝演出 ➔ 离线生成 ElevenLabs/Suno 音频 ➔ 素材 ➔ 迪士尼 12 动画原则 ➔ 四问复盘，进度持久化于 `GAME_PIPELINE.md`）；`minigame-qa` 则逐项重新取证验收，并**全量扫描仓库与 Git 历史中的密钥，一旦搜到立即判为不可发布**！
4. **如果自动驾驶、具身导航或空间智能团队需要一个能根据“当前观测到的真实场景 + 一句文本动作指令”，同时生成**未来演变视频**与**可规划动态 4D 几何世界（Plannable 4D Worlds）**的开源基座模型**：选 **`AMAP-ML/plan4d`**（12 天 `39★`、`3★/d`，`Apache-2.0`，Python，南洋理工大学 NTU 与阿里高德 AMAP 联合发表于 **NeurIPS 2026**，`arXiv:2611.26516`，已在 Hugging Face `GD-ML/plan4d` 开源模型权重）。
5. **闭式 FinOps 结论（月度 10,000 次可玩交互应用 GRA 自动评测、Unreal 63 规则白盒前置校验、8 阶段防漏项/防泄密质检与 4D 动态世界规划工作流 = 100 批次）**：
   - **Path A（人工众包试玩打分 + 沉重 Unreal 引擎反复导入穿模返工 + 前端硬编码 API Key 泄露盗刷 + 自建闭源 4D 仿真管线）**：`$5,280.00/月` 固定底座 + `$4,320.00/月` 按量计费 = **`$9,600.00/月`**；
   - **Path B（Azure PlayFab + Azure Remote Rendering GPU 云主机 + GitHub Advanced Security 密钥扫描 + Azure Machine Learning）**：`$2,360.00/月` 底座 + `$1,220.00/月` 用量 = **`$3,580.00/月`**（较 Path A 节省 **62.71%**，具备企业级云游戏后端与 GHAS 安全合规 SLA）；
   - **Path C（自建开源组合：`AAAWorld` + `BlockoutBench` + `minigame-skills` + `Plan4D`）**：`$60.00/月` 本地 GPU/桌面工作站底座 + `$240.00/月` 本地 `AAAWorld-GRA-35B-A3B` 评审与离线音效生成耗材 = **`$300.00/月`**（较 Path A 每月净省 **`$9,300.00`**，降幅 **96.88%**；`independently_reproduced: false`，`latency_ms: "not_measured"`）。

---

## 🎯 二、客户与架构师灵魂拷问 Q&A（大白话穿刺）

### Q1：为什么 AI 直接生成 3D 关卡或交互应用经常“看着有模有样，一上手玩全卡死”？`BlockoutBench` 和 `AAAWorld` 怎么从“前、后”两端夹击解决这个问题？
- **大白话拆解**：
  - **前端关卡白盒预检（`BlockoutBench` 63 条硬规则）**：大模型不懂“门宽小于角色碰撞体就走不过去”或“二楼楼梯没连上地板”。如果每次都导进几十 GB 的 Unreal Engine 编译运行才发现卡死，效率极低。`BlockoutBench` 定义了 AI 原生的白盒关卡规范，在几兆大小的离线 Electron + Three.js 查看器里用 **63 条结构与可玩性规则**把穿模、浮空、窄门、死胡同一网打尽，再导出给 Unreal。
  - **后端可玩性自动评审（`AAAWorld` Game Review Agent）**：对于生成出来的完整 HTML 游戏，`AAAWorld` 提供 135 个开放集任务与开源权重 **`AAAWorld-GRA-35B-A3B`**，不仅测代码能不能跑，还结合 Gemini/Qwen/Human 四路 Elo 评估“多轮修订策略（Revision Strategies）”是否真正提升了可玩性。

### Q2：`threeaus/minigame-skills` 里的“制作时离线生成音频 + `minigame-qa` 扫 Git 历史密钥”为什么是互动应用上线的保命符？
- **切断运行时 API 账单爆炸与密钥泄露**：很多开发者让 AI 写小游戏时，AI 会直接把调用 ElevenLabs 语音或大模型接口的代码写进前端 JavaScript 里——一旦网页发布上线，任何人按 F12 就能拿走你的 API Key，或者成千上万玩家每次点击都在实时烧你的 API 余额！`minigame-skills` 强制规定：**所有音效与音乐只在制作阶段离线生成为静态文件，游戏运行时绝不调用生成接口**；且 `minigame-qa` 会在发布前扫描整个仓库及 Git 历史，只要发现任何残留密钥直接一票否决（判为不可发布）！

---

## 🧭 三、直观可视化图解（Mermaid 选型决策树 + 企业集成架构图 + 业务流时序图）

### 3.1 选型决策树（Decision Tree）

```mermaid
flowchart TD
    A["企业交互游戏GRA评测、Unreal 63规则白盒图台、8阶段防泄密制作技能与NeurIPS 4D世界选型"] --> B{"当前核心工程任务是什么？"}
    B -->|"1. 自动评测大模型生成的 135 项开放集可玩游戏与多轮改稿策略"| C{"评审器选择？"}
    C -->|"开源 AAAWorld-GRA-35B-A3B + Gemini/Qwen/Human 四路等权 Elo"| C1["选 InfRec-Cardinal/AAAWorld (Apache-2.0 · 含 Blind Play Arena)"]
    C -->|"基于 80.6 万步逐帧回放验证跨引擎像素级复刻"| C2["选 erkamyaman/rea-games"]

    B -->|"2. 在导入 Unreal Engine 前校验 AI 关卡空间结构并消灭穿模/窄门/断梯"| D{"验证规则数与运行形态？"}
    D -->|"63 条结构与可玩性规则 + 离线 2D/3D 桌面查看器 + UE 白盒导出"| D1["选 BlockoutBench/BlockoutBench (Windows x64 离线桌面版)"]
    D -->|"Godot 4.7.2 本机二进制 API 反查与编译校验"| D2["选 EL4CTEO/godot-skills"]

    B -->|"3. 用 Claude Code 按标准门禁制作互动小游戏并严防 API Key 泄露"| E{"是否需要 8 阶段 GAME_PIPELINE.md 与 Git 历史密钥阻断？"}
    E -->|"是：minigame-make (樱井原则+迪士尼12律) + minigame-qa"| E1["选 threeaus/minigame-skills (8阶段门禁 + 离线音频 + 密钥扫描)"]
    E -->|"仅需免大模型分层合成 WAV 音效文件"| E2["选 owoevan-dev/sfx-skill"]

    B -->|"4. 从单帧观测场景与文本动作指令生成未来视频及可规划动态 4D 世界"| F{"模型架构？"}
    F -->|"NTU & 阿里高德 NeurIPS 2026 开源权重 (GD-ML/plan4d)"| F1["选 AMAP-ML/plan4d (Apache-2.0 · arXiv:2611.26516)"]
    F -->|"Real-to-Simulation 跨算法统一计分卡评测"| F2["选 Real2SimHub/Real2SimLab"]
```

### 3.2 企业端到端集成参考架构图（Enterprise Reference Architecture）

```mermaid
flowchart LR
    subgraph WorldAndBlockout["1. 4D 世界生成与 63 规则白盒关卡层"]
        P4D["AMAP-ML/plan4d (NeurIPS 2026)<br/>(观测场景 + 文本动作 ➔ 未来视频与动态可规划 4D 世界)"]
        BOB["BlockoutBench (白盒图台)<br/>(2D/3D 离线查看 · 63 条结构/可玩性规则挑错 · 导出 Unreal 白盒包)"]
    end

    subgraph MakeAndQA["2. 8 阶段交互制作与防泄密质检层"]
        MGS["threeaus/minigame-skills<br/>(minigame-make 8阶段 GAME_PIPELINE.md + minigame-qa 密钥阻断)"]
    end

    subgraph GRAEval["3. 135 任务可玩性自动评审天梯层"]
        AAW["InfRec-Cardinal/AAAWorld<br/>(135 开放集任务 · AAAWorld-GRA-35B-A3B 等四路等权 Elo 评分)"]
    end

    P4D -->|"提供空间动态先验"| BOB
    BOB -->|"输出零穿模结构规范"| MGS
    MGS -->|"提交无密钥泄露构建产物"| AAW
```

### 3.3 业务全链路时序图（Sequence Diagram）

```mermaid
sequenceDiagram
    autonumber
    actor Dev as 交互应用与空间智能架构师
    participant Plan as AMAP-ML/plan4d (NeurIPS 4D 世界)
    participant Bench as BlockoutBench (63 规则白盒图台)
    participant Skill as minigame-skills (make + qa)
    participant GRA as AAAWorld (GRA-35B-A3B 可玩性评测)

    Dev->>Plan: 输入观测场景与文本动作，通过 Plan4D 生成可规划动态 4D 空间序列
    Dev->>Bench: 在 BlockoutBench 离线 2D/3D 图台中运行 63 条结构与可玩性规则，修复窄门/浮空/断梯并导出 Unreal 白盒
    Dev->>Skill: 调用 /minigame-make 推進 8 阶段制作（离线固化音频），再由 /minigame-qa 复核并确认 Git 历史 0 密钥泄露
    Skill->>GRA: 将生成的交互构建送入 AAAWorld，由 AAAWorld-GRA-35B-A3B 与多路 Reviewer 计算可玩性 Elo 得分
```

---

## 📊 四、同类开源与商业云服务横向选型决策矩阵

| 维度 | `InfRec-Cardinal/AAAWorld` | `BlockoutBench/BlockoutBench` | `threeaus/minigame-skills` | `AMAP-ML/plan4d` | 同赛道开源竞品（纯静态代码编译测试 / 直接盲导 Unreal / 一句话無门禁写游戏 / 纯 2D 视频生成） | 商业/云托管 PaaS（Azure PlayFab + 云端 GPU 渲染桌面 + 商业众包试玩平台） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心定位** | 135 开放集可玩游戏生成基准与 `AAAWorld-GRA-35B-A3B` 自动评审平台 | 面向 Unreal 工作流的 AI 白盒关卡规范、63 规则校验器与 2D/3D 离线查看器 | 含 8 阶段 `GAME_PIPELINE.md` 制作门禁与 Git 密钥扫描质检的配对技能 | 从观测场景+文本动作生成未来视频与可规划动态 4D 世界的 NeurIPS 2026 模型 | 只测语法不测好不好玩的脚本、无空间规则的 JSON 生成器或不能用于路径规划的纯 2D 视频模型 | 云端游戏运营后端、高价云工作站与人工试玩外包服务 |
| **适用场景** | 自动评测不同模型与多轮改稿策略生成的交互应用/游戏真实可玩性 | 在进入重型 Unreal 引擎前快速原型化并筛除 AI 关卡的空间结构硬伤 | 用 Claude Code 制作完成度高、带离线音效与迪士尼动画原则且零密钥泄露的小游戏 | 自动驾驶、机器人导航与空间智能中的动作条件 4D 动态世界推演 | 静态网页排版或纯文本问答评测 | 百人级商业游戏工作室与全托管云仿真集群 |
| **核心差异化亮点** | 开源 **`AAAWorld-GRA-35B-A3B` 评审权重** + 四路等权 Elo 天梯 + 135 开放集任务 | **63 条结构与可玩性规则**（查窄门/擦障/卡墙/错层）+ 节奏热力图 + 纯离线桌面版 | **制作与质检双 Skill 分离** + 音效强制离线生成免运行时账单 + **Git 历史搜到密钥即禁发** | **NeurIPS 2026 录用（NTU & 阿里高德）**，同时输出未来视频与**可规划 4D 几何世界** | 直接进 Unreal 试错每次耗费数十分钟；运行时调 TTS/LLM 接口极易泄露 API Key | 99.9% SLA 与全球联机支持，但人工 QA 与重型云 GPU 按小时计费高昂 |
| **集成成本** | 低（Hugging Face 开放数据集与 `35B-A3B` MoE 权重直接拉取） | 极低（下载 Windows x64 免安装便携包即用） | 极低（拷入 `~/.claude/skills/` 即可调用 `/minigame-make` 与 `/minigame-qa`） | 低（`Apache-2.0` Python 代码 + Hugging Face `GD-ML/plan4d` 权重） | 中~高 | 中~高 |
| **运维复杂度** | 低（支持本地 GPU 跑 Qwen/AAAWorld GRA 或调 API） | 极低（100% 本地离线桌面应用，无需配服务器） | 极低（纯本地 Markdown 状态机 + 静态产物检查） | 低（标准 PyTorch 推理管线） | 高 | 低（云端全托管） |
| **开源协议** | `Apache-2.0` | 非商业许可（Noncommercial） | 开源 Skill（详见仓库） | `Apache-2.0` | `MIT` / `Apache-2.0` | 商业专有 |
| **月度 TCO（10k 次工作流）** | 归入组合总计 **`$300.00/月`** | 归入组合总计 **`$300.00/月`** | 归入组合总计 **`$300.00/月`** | 归入组合总计 **`$300.00/月`** | 约 `$710.00–$1,500.00/月`（含重型引擎返工算力与运行时 API 泄露风险损耗） | **Path A: `$9,600.00/月`** / **Path B (Azure): `$3,580.00/月`** |

---

## 🧪 五、应用落地定量收益 / 闭式 TCO 对比与 7-Card 报告映射

### 5.1 基准负载假设（10,000 次/月 = 100 批次 × 100 次 GRA 可玩性评测、63 规则白盒预检、8 阶段小游戏质检与 4D 世界推演工作流）
- **业务规模**：45 人互动内容研发、3D 关卡设计与空间智能算法团队，每月执行 **10,000 次** 混合工作流（含生成式交互构建 GRA 自动评测、Unreal 关卡导入前 63 规则白盒校验、8 阶段制作门禁与 Git 密钥扫描验收、以及动作条件 4D 动态世界规划，折合 `100` 个标准批次）。
- **数据溯源声明**：仓库元数据全部来自 `2026-12-01` GitHub API 实测抓取（见 `evidence/trending-daily-2026-12-01-audit.json`）；端到端推理延迟统一标注为 `latency_ms: "not_measured"`，`independently_reproduced: false`。

| 成本项 / 路径 | Path A：人工试玩测试场 + 重型 Unreal 反复导入返工 + 运行时 API Key 盗刷损耗 + 闭源 4D 仿真 | Path B：Azure 企业级托管架构（Azure PlayFab + Remote Rendering GPU VM + GHAS + Azure ML） | Path C：自建开源工作台（`AAAWorld` + `BlockoutBench` + `minigame-skills` + `Plan4D`） |
| :--- | :--- | :--- | :--- |
| **月度固定底座成本（Fixed Base）** | **`$5,280.00 / 月`**（外包人工试玩与 QA 席位 `$2,280` + 重型云端 Unreal GPU 工作站 `$1,800` + 运行时 API 网关与风控 `$1,200`） | **`$2,360.00 / 月`**（PlayFab + Remote Rendering 底座 + GitHub Advanced Security 席位） | **`$60.00 / 月`**（本地离线桌面工作站与自托管 `AAAWorld-GRA-35B-A3B` / `Plan4D` 推理节点分摊） |
| **每 100 次工作流边际成本（Marginal / 100 runs）** | **`$43.20 / 100 次`**（人工试玩工时 + 重型引擎编译等待 + 运行时实时调用 ElevenLabs/LLM 的高额账单） | **`$12.20 / 100 次`**（云端 GPU 渲染小时费 + 托管评测 API 费用） | **`$2.40 / 100 次`**（`BlockoutBench` 本地零成本秒级筛查 63 条规则 + 制作期一次性离线固化音效） |
| **10,000 次/月（100 批次）变动成本** | **`$4,320.00 / 月`**（`100 × $43.20`） | **`$1,220.00 / 月`**（`100 × $12.20`） | **`$240.00 / 月`**（`100 × $2.40`） |
| **月度总拥有成本（Total Monthly TCO）** | **`$9,600.00 / 月`**（基准 Baseline） | **`$3,580.00 / 月`**（较 Path A 节省 `$6,020.00/月`，**-62.71%**） | **`$300.00 / 月`**（较 Path A 节省 **`$9,300.00/月`**，**-96.88%**） |

---

## 🛠️ 六、企业引入与架构评审 Checklist

- [ ] **【可玩性多路 Elo 自动门禁】在交互生成研发中引入 `InfRec-Cardinal/AAAWorld`**：部署开源 `AAAWorld-GRA-35B-A3B`（35B 总参 / 3B 激活 MoE）与 Gemini/Qwen GRA 组合评审，定量对比不同多轮改稿策略对真实可玩性的提升。
- [ ] **【重型引擎前置 63 规则白盒筛查 & 许可核验】在导入 Unreal Engine 前必跑 `BlockoutBench`**：利用其 63 条结构与可玩性规则拦下穿模、窄门与错层楼梯；注意其默认 Noncommercial 许可证边界，商业项目需确认授权范围。
- [ ] **【离线音频固化 + Git 历史零密钥门禁】在 Claude Code 中配套使用 `/minigame-make` 与 `/minigame-qa`**：确保所有 ElevenLabs 音效与 Suno 音乐在构建期离线落盘为静态资源，并通过 `minigame-qa` 扫描 Git 历史杜绝任何 API Key 泄露。
- [ ] **【动作条件 4D 动态世界仿真】在具身导航与自动驾驶规划算法预研中接入 `AMAP-ML/plan4d`**：利用其 `Apache-2.0` 开源代码与 `GD-ML/plan4d` 权重，将文本动作指令转化为具备三维几何一致性的动态 4D 规划环境。

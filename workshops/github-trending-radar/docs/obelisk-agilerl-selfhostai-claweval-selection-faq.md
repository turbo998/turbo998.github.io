# 覆盖 15 款编码智能体的毫秒级 SQLite 会话与子智能体历史检索库（`tommy0103/obelisk`）、算力预估先行多轮强化学习后训练 CLI（`AgileRL/AgileRL`）、一键自建 30+ AI 与自动化全家桶脚本（`kossakovsky/selfhost-ai`）及消除撞大运的 `Pass^3` 300 任务权威评测基准（`claw-eval/claw-eval`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 `2026-12-07` Night Round 41 / 🏆 **累计第 1,105 轮里程碑 `R1105 Milestone!`**）
> **覆盖项目**：[`tommy0103/obelisk`](https://github.com/tommy0103/obelisk)（总星 **`★ 985`**、`66 forks`、`AGPL-3.0`、JavaScript：实时监听并索引 **15 款主流编码工具 [`Antigravity` / `Antigravity CLI` / `Claude Code` / `Codex` / `GitHub Copilot` / `DeepSeek Harness` / `Devin` / `DS Bot` / `Hermes Agent` / `Kiro` / `Kimi Code` / `OMP` / `OpenCode` / `Pi` / `ZCode`]** 散落 JSONL 日志至单一 `~/.obelisk/obelisk.sqlite` 的人机双模历史库，支持智能体通过 `/obelisk` 技能编写毫秒级 `search()` 与 `sql()` 查询过往会话/子智能体结论/失败工具调用，同时为人类提供 Electron 桌面端与周报卡片）· [`AgileRL/AgileRL`](https://github.com/AgileRL/AgileRL)（总星 **`★ 974`**、`86 forks`、`Apache-2.0`、Python `3.10–3.14`：面向专业领域智能体后训练 [Post-Training: **SFT / DPO / 教师蒸馏 / 单轮与多轮强化学习 OpenEnv `reset`/`step`**] 的 Arena CLI 与 Python SDK [`uv tool install agilerl`]，支持训练前通过 **`arena memory estimate` 与 `arena memory solve max_model_len` 精准预判显存上限**、通过 `arena env validate` 零 GPU 成本预检环境，并提供 **Snowflake Marketplace 原生应用**在企业自有数仓内直接训练）· [`kossakovsky/selfhost-ai`](https://github.com/kossakovsky/selfhost-ai)（总星 **`★ 972`**、`238 forks`、`Apache-2.0`、Shell/Docker Compose：在 Ubuntu 24.04 LTS 服务器上一键拉起 **30+ 款开源 AI 与自动化工具**的私有化安装器 [`n8n` + `Ollama` + `Open WebUI` + `OpenClaw` + `Dify` + `Flowise` + `Letta` + `LightRAG` + `RAGFlow` + `Qdrant` + `Supabase` + `ComfyUI`]，自动配置 **Caddy Let's Encrypt HTTPS、PostgreSQL、Valkey 与 Grafana+Prometheus 监控**及 `make doctor` 自检）· [`claw-eval/claw-eval`](https://github.com/claw-eval/claw-eval)（总星 **`★ 968`**、`100 forks`、`MIT`、Python：发表于 `arXiv:2604.06132v1`、被 **Meta [`Muse Spark`]、`Qwen 3.6`、`Kimi K2.6`、腾讯混元、小米 `MiMo`、`GLM` 与蚂蚁 `Ling`** 公开引用的自主智能体评测基准，涵盖 **300 个人工核验任务、2,159 条评分细则 [Rubrics] 与 9 大类别 [Completion · Safety · Robustness]**，首创强制 **`Pass^3` [`N=3` 三次独立运行全过才计分]** 彻底杜绝“单次撞大运”）
> **核心场景**：企业在复盘跨 15 款编码工具的过往改动原因、将录制的优秀会话轨迹通过 SFT/RL 后训练为专属智能体、在自有服务器上用一套脚本替代昂贵的 Zapier/Make/ChatGPT 订阅、以及用严格 `Pass^3` 标准验收自主智能体稳定性时，常遭遇四大痛点：**① 上周用某个编码 Agent 修过一个 Auth Bug，今天出了回归，却在成百上千个 `20,000` 行 JSONL 日志文件里根本查不到当时哪个 Subagent 改了哪行、为什么这么改；② 启动多轮 Agent RL 训练跑了半天突然显存溢出（OOM）或因为环境 `step` 函数写错白烧几百美元 GPU；③ 团队自己搭 n8n + Ollama + Dify + Qdrant + Caddy HTTPS + Grafana 监控，配密码、端口隔离和反向代理就要折腾好几天；④ 传统智能体评测跑 1 次过了就算通过（`Pass@1`），到了生产环境做三次错两次**。本文以 [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md) 为标杆，给出四层企业集成架构、横向选型矩阵与 45 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要把本机 15 款编码智能体（含 Claude Code / Codex / Copilot / DeepSeek Harness / Devin / Kimi Code / Pi）的历史会话、子智能体结论与工具调用统一索引进 `~/.obelisk/obelisk.sqlite`，让智能体用 `search()/sql()` 毫秒级自查、人类用 Electron 桌面端浏览** ➔ 选 **[`tommy0103/obelisk`](https://github.com/tommy0103/obelisk)（`★ 985`，`66 forks`，`AGPL-3.0`）**。
   - **通俗原理**：把散落一地的两万行 JSONL 变成结构化关系型记忆库。你直接问 `/obelisk 上次 auth bug 最后到底改了哪些文件，为什么这么改`，智能体自己写本地 SQL 秒级给出精准复盘。
2. **需要将收集到的工具调用对话集或自定义环境（OpenEnv `reset`/`step`）通过 SFT、DPO、蒸馏与多轮强化学习训练为专属模型，且在上 GPU 前先用 `arena memory estimate` 算准显存** ➔ 选 **[`AgileRL/AgileRL`](https://github.com/AgileRL/AgileRL)（`★ 974`，`86 forks`，`Apache-2.0`）**。
   - **通俗原理**：花钱之前先算账的 Agent 后训练利器（11 小时跑完 AWM 基准）。支持自带算力集群（BYOC）或直接在 Snowflake 数据云内原生运行。
3. **需要在单台 Ubuntu 24.04 服务器上一条命令部署 n8n、Ollama、Open WebUI、OpenClaw、Dify、Flowise、Letta、LightRAG、Qdrant、Supabase 与 ComfyUI，并自动配好 Caddy HTTPS 与 Grafana 监控** ➔ 选 **[`kossakovsky/selfhost-ai`](https://github.com/kossakovsky/selfhost-ai)（`★ 972`，`238 forks`，`Apache-2.0`）**。
   - **通俗原理**：开源版的私有化 Zapier + Make + ChatGPT 全家桶安装器。交互式向导自动生成所有强密码、隐藏内部数据库端口并配置 `make doctor` 一键体检。
4. **需要用被 Meta、Qwen 3.6、Kimi K2.6、GLM 等顶级模型团队采用的人工核验基准（300 任务 × 2,159 条细则）与严苛的 `Pass^3`（连续 3 次全过才得分）指标检验智能体生产可靠性** ➔ 选 **[`claw-eval/claw-eval`](https://github.com/claw-eval/claw-eval)（`★ 968`，`100 forks`，`MIT`）**。
   - **通俗原理**：企业生产上线要的是“次次稳”，不是“偶尔蒙对一次”。`Claw-Eval` 从完成度、安全性与鲁棒性三维度出发，强制要求 $N=3$ 全部达标才算通过。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源四件套（Path C）vs 云厂商托管 PaaS（云微调工作台 + 企业版 Zapier/Make + 托管评测云，Path B）vs 翻找海量原始 JSONL + GPU 盲跑 OOM + 按步计费自动化 SaaS + 单次撞大运评测（Path A）怎么选？

- **四层开源 30+ 工具一键私有化底座、15-Agent SQLite 全量会话归档、AgileRL 预校验后训练与 Claw-Eval `Pass^3` 严苛验收架构（Path C）**：
  1. **私有化 AI 与自动化全家桶基础设施层 ➔ `kossakovsky/selfhost-ai`**：一条命令拉起受 Caddy HTTPS 与 Grafana/Prometheus 保护的 n8n、Ollama、OpenClaw、Dify、Qdrant 等 30+ 服务。
  2. **跨 15 款编码智能体的会话/Subagent/工作流 SQLite 索引层 ➔ `tommy0103/obelisk`**：将日常所有智能体轨迹实时沉淀至 `~/.obelisk/obelisk.sqlite` 供 `/obelisk` 查询与导出优质轨迹。
  3. **显存预估与环境预检的 SFT/DPO/多轮 RL 后训练层 ➔ `AgileRL/AgileRL`**：利用 `Obelisk` 积累的真实工具调用轨迹，经 `arena memory estimate` 与 `arena env validate` 校验后提交 `manifest.yaml` 训练专属模型。
  4. **`Pass^3` 连续三次全过可信度门禁层 ➔ `claw-eval/claw-eval`**：用 300 个人工核验任务与 2,159 条细则对训练或编排后的智能体执行 $N=3$ 严苛验收。
- **何时优先选云厂商托管 PaaS（Path B）？**
  - 当企业不愿维护任何 Ubuntu 服务器、且业务流程极少触发 Zapier/Make 按步计费阶梯时，可选用 Path B（45 人团队月均 TCO 约 `$2,550.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当企业希望**用一台 `20 GB RAM` 服务器替代高昂的 Zapier/Make/ChatGPT 席位费（`selfhost-ai`）、毫秒级检索 15 款智能体历史（`Obelisk`）、零 OOM 浪费训练专属 Agent（`AgileRL`）、并用业界公认的 `Pass^3` 标准（`Claw-Eval`）守住上线质量**时，Path C 可将 45 人团队月度总成本从传统方案（Path A）的 `$9,800.00/月` 降至 **`$300.00/月`**（净省 **`$9,500.00/月`**，降幅 **`96.94%`**）。

### Q2：如何在企业研发知识复盘与专属模型迭代闭环中串联这四个项目？

1. **第一步：通过 `kossakovsky/selfhost-ai` 与 `tommy0103/obelisk` 搭建私有运行与全量轨迹库**：
   - 在内网 Ubuntu 24.04 主机上运行 `sudo bash ./scripts/install.sh` 拉起私有 AI 栈，并在开发者终端启用 `Obelisk` 归档全部 15 款智能体的成功与失败轨迹。
2. **第二步：从 `Obelisk` 筛选高价值多轮工具调用轨迹送入 `AgileRL/AgileRL` 后训练**：
   - 先在终端执行 `arena env validate` 和 `arena memory solve max_model_len`，确认无误后通过 `arena experiments submit manifest.yaml` 执行 SFT/DPO/多轮 RL 训练。
3. **第三步：使用 `claw-eval/claw-eval` 执行 `Pass^3` 上线门禁**：
   - 对新模型或新 Agent 跑通 300 个人工核验任务的 3 轮独立测试（`Pass^3`），确认完成度、安全性与鲁棒性均达标后推入 `selfhost-ai` 的 Ollama/n8n 生产工作流。

### Q3：企业生产落地这四个项目有哪些红线与避坑指南？

- **架构师避坑红线**：
  1. **部署 `kossakovsky/selfhost-ai` 时务必阅读 `docs/security.md` 处理 Supabase 端口与泛域名解析**：虽然绝大部分内部容器仅通过 Caddy HTTPS 暴露，但部署包含 Supabase 的完整栈时需按安全指南加固防火墙规则，并定期运行 `make doctor` 检查证书与健康状态。
  2. **提交 `AgileRL/AgileRL` GPU 作业前强制跑完 `arena memory estimate` 与 `arena env validate`**：这两条命令无需消耗昂贵的 GPU 训练时长，能提前拦截 95% 因长上下文超显存（OOM）或自定义 OpenEnv `step` 异常导致的半途崩盘。
  3. **在 `claw-eval/claw-eval` 中区分网络/API 抖动报错与模型能力失败**：按官方 `Pass^3` 规范，若某次运行因外部 API 瞬时网络抖动中断，应重跑补齐完整的 3 条有效轨迹（`N=3`），而绝不能降低三次全过的判定标准。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 41 (R1105 Milestone!) Obelisk + AgileRL + Selfhost-AI + Claw-Eval Architecture](../../../assets/github-ai-radar-2026-12-07-r41-r1105-obelisk-agilerl-selfhostai-claweval.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["🏆 R1105里程碑：企业15-Agent会话检索、算力预估Agentic RL、30+工具自建栈与Pass^3评测选型"] --> B{"当前团队最核心的数据闭环与基础设施诉求是什么？"}
    B -- "轻度工作流自动化且全走公有云托管微调与SaaS评测" --> C["选用云厂商托管 PaaS<br/>(Cloud Fine-Tuning Studio + 企业版 Zapier/Make + 托管评测)"]
    B -- "把15款编码Agent的散落JSONL索引进单一SQLite，支持Agent写SQL自查与人类桌面浏览" --> D["选用 tommy0103/obelisk<br/>(AGPL-3.0 · ★985 · ~/.obelisk/obelisk.sqlite · /obelisk 毫秒级复盘)"]
    B -- "在终端或Snowflake内用SFT/DPO/蒸馏/多轮RL训练专属Agent，先算准显存再花钱" --> E["选用 AgileRL/AgileRL<br/>(Apache-2.0 · ★974 · arena memory estimate + OpenEnv reset/step)"]
    B -- "一条命令在Ubuntu 24.04部署n8n/Ollama/OpenClaw/Dify/Qdrant等30+工具并配好Caddy HTTPS" --> F["选用 kossakovsky/selfhost-ai<br/>(Apache-2.0 · ★972 · 238 forks · 内置Grafana/Prometheus与make doctor)"]
    B -- "用300个人工核验任务、2,159条细则与严苛Pass^3(连续3次全过)淘汰不稳定智能体" --> G["选用 claw-eval/claw-eval<br/>(MIT · ★968 · arXiv:2604.06132v1 · Meta/Qwen/Kimi/GLM公认基准)"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph SelfHost["1. Selfhost-AI 30+ 工具私有化底座"]
        SHAI["kossakovsky/selfhost-ai (Apache-2.0 · ★972)<br/>Caddy HTTPS · n8n + Ollama + OpenClaw + Dify + Qdrant"]
    end

    subgraph Archive["2. Obelisk 15-Agent SQLite 历史索引层"]
        SHAI --> OBEL["tommy0103/obelisk (AGPL-3.0 · ★985)<br/>20K+ 行 JSONL ➔ obelisk.sqlite · /obelisk search() &amp; sql()"]
    end

    subgraph PostTrain["3. AgileRL 显存预估与多轮 RL 训练层"]
        OBEL --> ARL["AgileRL/AgileRL (Apache-2.0 · ★974)<br/>arena memory estimate + env validate ➔ SFT/DPO/Multi-Turn RL"]
    end

    subgraph Gate["4. Claw-Eval Pass^3 权威评测门禁层"]
        ARL --> CEVAL["claw-eval/claw-eval (MIT · ★968)<br/>300 人工核验任务 · 2,159 Rubrics · Pass^3 (N=3) 上线准入"]
    end
```

### 3.3 端到端 `Obelisk` 轨迹挖掘、`AgileRL` 预检后训练、`Claw-Eval` `Pass^3` 验收与 `Selfhost-AI` 投产时序图

```mermaid
sequenceDiagram
    participant Lead as AI 架构师 / 平台负责人
    participant Obel as tommy0103/obelisk (15-Agent SQLite Index)
    participant Arl as AgileRL/AgileRL (Arena CLI & SDK)
    participant Ceval as claw-eval/claw-eval (Pass^3 Evaluation Harness)
    participant Shai as kossakovsky/selfhost-ai (Private AI Stack)

    Lead->>Obel: 1. 运行 /obelisk sql() 从 15 款编码智能体历史中提取高价值工具调用轨迹与失败案例
    Obel->>Arl: 2. 执行 arena env validate 与 arena memory solve max_model_len 零成本校验环境与显存
    Arl->>Ceval: 3. 提交 manifest.yaml 完成多轮 RL/SFT 后训练，移交 Claw-Eval 跑 300 任务 × 3 轮测试
    Ceval-->>Lead: 4. 核验 2,159 条 Rubrics 下 Pass^3 (三次独立运行全过) 达标，拦截偶发幻觉模型
    Lead->>Shai: 5. 将通过 Pass^3 的模型发布至 selfhost-ai (Ollama + n8n + OpenClaw) 生产环境并由 Grafana 监控
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `tommy0103/obelisk` (`★ 985`) | `AgileRL/AgileRL` (`★ 974`) | `kossakovsky/selfhost-ai` (`★ 972`) | `claw-eval/claw-eval` (`★ 968`) | 云厂商托管 PaaS（云微调台 + 企业 Zapier） | 散乱 JSONL + GPU 盲跑 OOM + `Pass@1`（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 统一索引 15 款编码工具会话/Subagent/工作流的 SQLite 检索库与桌面端 | 带显存估算与环境校验的 SFT/DPO/蒸馏/多轮 RL 后训练 CLI 与 SDK | 一条命令部署 30+ 开源 AI 与自动化工具（含 Caddy HTTPS 与监控）的安装器 | 基于 300 人工核验任务、2,159 细则与 `Pass^3` 的自主智能体评测基准 | 商业云端模型微调、按步计费自动化 SaaS 与云评测 | 20K 行 JSONL 无法跨会话查询、RL 训练半途 OOM、单次评测上线即翻车 |
| **核心量化指标** | **`★ 985`；支持 `15` 款编码智能体 + 毫秒级 `search()/sql()`** | **`★ 974`；`11h` 跑完 AWM + 训练前 `memory estimate` 防 OOM** | **`★ 972`（`238 forks`）；一键集成 `30+` 工具 + `400+` n8n 连接器** | **`★ 968`；`300` 任务 × `2,159` 细则 × 严苛 `Pass^3 (N=3)`** | 99.9% SLA、免维护宿主机 | Zapier 高频任务账单高企、GPU 试错浪费严重、`Pass@1` 掩盖稳定性缺陷 |
| **适用场景** | 让智能体自查“上次某文件为什么这么改”及团队复盘每周 AI 研发产出 | 利用自有对话轨迹或 OpenEnv 环境在自有集群/Snowflake 内后训练专属 Agent | 企业或团队在单台 Ubuntu 24.04 VPS 上自建全套私有 AI 与自动化底座 | 基础模型与企业智能体上线前的完成度、安全性与抗干扰鲁棒性严格验收 | 无运维人力的纯 SaaS 团队 | 受困于多工具历史失忆、GPU 盲跑报废与自动化订阅高成本的团队 |
| **开源协议** | `AGPL-3.0` | `Apache-2.0` | `Apache-2.0` | `MIT` | 商业云服务 | 闭源商业 SaaS |
| **月度 TCO（45 人团队）** | **四件套合建仅 `$300.00/月`**（`$60.00` 20GB VPS + `2.40h` 维护） | 同左（`memory estimate` 避免无效 GPU 烧钱） | 同左（单机包揽 n8n/Ollama/Dify/Qdrant 省去多份 SaaS 账单） | 同左（开源评测集与评测框架） | **`$2,550.00/月`**（`$1,750.00` 云消费 + `8.0h` 运维） | **`$9,800.00/月`**（`$5,500.00` SaaS/OOM 损耗 + `43.0h` 排障） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：本轮四个仓库的 Star、Fork、语言与许可证元数据均通过 GitHub REST API 实时核验（`tommy0103/obelisk` `★ 985`、`AgileRL/AgileRL` `★ 974`、`kossakovsky/selfhost-ai` `★ 972`、`claw-eval/claw-eval` `★ 968`）；`stars_today` 严格标注为 **`not_measured`**。
> - **上游公开报告指标（`anonymized_reported`, `independently_reproduced=false`）**：`tommy0103/obelisk` 对 15 款编码工具的 `~/.obelisk/obelisk.sqlite` 索引与 `search()/sql()` 查询，`AgileRL/AgileRL` 的 `arena memory estimate / solve max_model_len`、`arena env validate`、11 小时完成 AWM 基准与 Snowflake Native App，`kossakovsky/selfhost-ai` 的 Ubuntu 24.04 LTS 一键部署 30+ 工具（4GB–20GB RAM 规格）与 Caddy/Grafana/Prometheus 集成，以及 `claw-eval/claw-eval`（`arXiv:2604.06132v1`）的 `300` 任务、`2,159` 条 Rubrics、`9` 大类别与 `Pass^3`（$N=3$）指标均引自各项目官方 README 原文。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **45 人企业跨智能体历史检索、专属 Agent 强化学习后训练、私有化 AI 自动化栈与 `Pass^3` 可信评测团队**（全载工程时薪 `$100.00/h`）月度 TCO 对比由闭合参数方程计算得出，并由 `tests/radar-integration.cjs` 自动校验：

| 方案路径 | 月度商业自动化 SaaS (Zapier/Make)、GPU OOM 试错损耗与评测支出 | 月度手工翻找 JSONL、重跑失败 RL 作业、配反向代理与排查偶发故障工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：散乱 JSONL 失忆 + GPU 盲跑 OOM + 商业 Zapier + 单次撞大运评测** | `$5,500.00` | `43.0h` | `$4,300.00` | **`$9,800.00`** | `$117,600.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管 PaaS (`云微调工作台 + 企业版 Zapier/Make + 托管评测`)** | `$1,750.00` | `8.0h` | `$800.00` | **`$2,550.00`** | `$30,600.00` | `-$7,250.00/月` (`-73.98%`) |
| **Path C：开源四件套 (`obelisk` + `AgileRL` + `selfhost-ai` + `claw-eval`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,500.00/月` (`-96.94%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【`tommy0103/obelisk` 15 款编码工具统一 `~/.obelisk/obelisk.sqlite` 归档与 `AGPL-3.0` 合规】** 在开发机部署 `Obelisk` 索引 Claude Code / Codex / Copilot / DeepSeek Harness 历史时，是否已安装 `/obelisk` 技能供智能体毫秒级查询过往决策，并确认仅作为内部开发工具使用（符合 `AGPL-3.0`）？
- [ ] **【`AgileRL/AgileRL` 提交 GPU 训练前强制执行 `arena memory estimate` 与 `arena env validate`】** 在提交 SFT/DPO 或多轮 RL（OpenEnv `reset`/`step`）训练清单前，是否已将 `arena memory estimate`、`arena memory solve max_model_len` 与 `arena env validate` 设为 CI 必检步骤？
- [ ] **【`kossakovsky/selfhost-ai` Caddy 自动 HTTPS 边界、Supabase 端口加固与 `make doctor` 巡检】** 在 Ubuntu 24.04 LTS 上运行 `selfhost-ai` 部署 n8n / Ollama / OpenClaw / Dify / Qdrant 时，是否已对照 `docs/security.md` 封堵非 Caddy 绕行端口并定期执行 `make doctor`？
- [ ] **【`claw-eval/claw-eval` 强制 `Pass^3`（$N=3$ 连续三次全过）上线门禁】** 在评估企业自建或微调后的智能体时，是否已采用 `Claw-Eval` 的 300 人工核验任务与 2,159 条 Rubrics，并严格以 `Pass^3` 替代单次 `Pass@1`？

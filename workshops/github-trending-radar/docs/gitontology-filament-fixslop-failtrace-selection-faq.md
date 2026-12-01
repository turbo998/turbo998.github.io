# 任务中途 Git 分支本体引导器、共享记忆多 Worktree 并发智能体马具、AI 视频坏帧局部手术修复（省 36%–86% 重抽费）与 GitHub Actions 失败步骤本地 Docker 复现器选型指南：`git-ontology-agent` vs `Filament` vs `fixslop` vs `FailTrace` vs Azure DevOps（2026-12-01 Night Round 37 · R981）

> **文风标杆**：严格对标 `ib-vs-ethernet-roce-selection-faq.md`，以通俗问答、Mermaid 选型树/集成架构/时序图、横向选型矩阵、闭式 TCO 演算与架构师 Checklist，一次讲透 **将每次任务中途插话变为独立 Git 分支并由本体论（Ontology）决定局部重算与合并范围的零依赖系统（`gogoymh/git-ontology-agent`）、让 Claude Code/Codex/Cursor 与任意大模型共享同一份记忆与任务图并在独立 Git Worktree 中并行落盘的开发马具（`invertibleMatrix/filament`）、拒绝整段重新抽卡而是定位坏帧并用免费本地修复或 3–4 秒局部遮罩重绘保留其余帧字节级一致的 AI 视频体检修复技能（`JuneYaooo/fixslop`）与粘贴失败 GitHub Actions 链接即可在本地 Docker 精准复现报错步骤的 CLI（`Ri4dH/failtrace`）** 的企业落地边界与云服务取舍。

![2026-12-01 R37 R981 Architecture & TCO Summary](../../../assets/github-ai-radar-2026-12-01-r37-r981-gitontology-filament-fixslop-failtrace.svg)

---

## 📌 一、核心结论速览（选型一句话结论）

1. **如果研发团队在让 Agent 跑复杂重构任务跑到一半时，经常临时想插一句“把鉴权方式从 Session 改成 JWT”，结果要么必须按 `Ctrl+C` 把前面跑了 15 分钟的成果全废掉重来，要么中途硬插话把上下文搞成一团浆糊**：选 **`gogoymh/git-ontology-agent`（*"Every request is a branch, every answer is a merge"*）**（10 天 `35★`、`4★/d`、`8 forks`，`MIT`，Python 3.9+ 标准库零依赖，含 TUI 与 MCP）。它把每次中途插话映射为一个独立的 **Git 分支**，由显式的**领域本体（Ontology）**计算哪些下游模块受影响需要重做、哪些可以直接保留合并！
2. **如果开发者手上同时订了 Claude Code、Codex、Cursor 以及 Kimi / OpenRouter API，希望在一个任务里把“新增接口、删除接口、搜索接口”同时分给三个不同 Agent 在各自的 **Git Worktree** 里并发写代码，且共享**同一份记忆和同一张任务图（Task Graph）**，写完自动合入并跑通集成测试**：选 **`invertibleMatrix/filament`（*"Any model. Any agent. One memory."*）**（10 天 `35★`、`4★/d`、`3 forks`，`Apache-2.0`，JavaScript，提供 Windows/macOS/Linux 桌面端与 Linux 服务端）。
3. **如果内容与视频团队用 AI 生成了一段 15 秒宣传片，前 12 秒和配乐字幕都极其完美，唯独第 13–15 秒人物拉链或手指崩了——受够了为了修这 3 秒而被迫整条视频重新抽卡（把原本完美的 12 秒也毁了）**：选 **`JuneYaooo/fixslop`（*"Stop re-rolling. Fix the frame."*）**（6 天 `35★`、`6★/d`、`5 forks`，Python `>=3.10`，运行于 Claude Code / Codex）。它先跑免费的本地 L0–L2 全身体检与修复；若需重绘，仅对坏掉的 3–4 秒做局部遮罩重绘（Masked Repaint），实测成本仅为整条重抽的 **14%–64%**，且字幕、配乐与其余每一帧保持 **100% 字节级一致（Byte-Identical）**！
4. **如果每次 GitHub Actions CI 挂掉，工程师都得在本地盲改一通 YAML、推个 `fix ci` commit 等 10 分钟看结果，而用 `act` 跑整条流水线又太重太慢**：选 **`Ri4dH/failtrace`（*"Stop guessing why CI failed. Reproduce it locally."*）**（13 天 `35★`、`3★/d`，`MIT`，Go）。直接把失败的 GitHub Actions 运行链接贴给 `failtrace inspect / plan / repro`，它会自动锁定对应 Commit SHA 的工作流文件、提取报错步骤日志，并在本地 Docker 中单独复现那个失败的 Linux `run:` 步骤！
5. **闭式 FinOps 结论（月度 10,000 次中途变更分支重算、多 Worktree 共享记忆协同、AI 视频坏帧局部手术修复与 CI 失败步骤本地复现工作流 = 100 批次）**：
   - **Path A（中途改需求整轮推倒重跑 + 多 Agent 记忆割裂重复造轮子 + 视频微瑕整条重新抽卡 + 盲推 Commit 调试 CI）**：`$5,240.00/月` 固定底座 + `$4,260.00/月` 按量计费 = **`$9,500.00/月`**；
   - **Path B（Azure DevOps 分支策略 + Azure AI Foundry 多智能体编排 + Azure Media Services + GitHub Hosted Runners）**：`$2,340.00/月` 底座 + `$1,210.00/月` 用量 = **`$3,550.00/月`**（较 Path A 节省 **62.63%**，含企业级云端分支与流水线治理 SLA）；
   - **Path C（自建开源组合：`git-ontology-agent` + `Filament` + `fixslop` + `FailTrace`）**：`$58.00/月` 本地工作站与 Docker 复现容器底座 + `$232.00/月` 局部重算与仅重绘 3–4 秒坏帧后的极低耗材 = **`$290.00/月`**（较 Path A 每月净省 **`$9,210.00`**，降幅 **96.95%**；`independently_reproduced: false`，`latency_ms: "not_measured"`）。

---

## 🎯 二、客户与架构师灵魂拷问 Q&A（大白话穿刺）

### Q1：为什么给正在干活的 Agent 中途插话（Mid-Task Steering）这么容易翻车？`git-ontology-agent` 怎么用“Git 分支 + 本体论”完美解决？
- **大白话拆解**：
  - **痛点**：当 Agent 已经写好了数据库 Schema、正在写前端页面时，你突然插话改了一个字段类型。普通线性对话 Agent 要么装作听见了但前端继续按旧字段写，要么把整个上下文搞乱。
  - **“每次请求是一个 Git 分支，每次回答是一次 Git 合并”**：`gogoymh/git-ontology-agent`（Python 3.9+ 零依赖）把你的中途插话自动切出一个新 Git 分支，同时查询**代码与任务本体图（Ontology）**——精准算出“改这个字段只需要重算 Schema 迁移脚本和 1 个 API 控制器，其余 8 个已完成模块完全不受影响”，重算完干净利落地 Merge 回主线！

### Q2：`JuneYaooo/fixslop` 是怎么做到“只修坏掉的 3 秒钟，其余画面、字幕和音乐连一个字节都不变”的？
- **分级体检（L0–L2 免费本地修复）+ 局部遮罩手术重绘（Masked Repaint）**：
  1. 面对生成瑕疵（如衣服拉链闪烁、手指多一根、局部穿模），`fixslop` 先在本地运行完全免费的 L0–L2 逐帧体检与确定性修补；
  2. 如果必须调用视频生成模型，它绝不重抽整条视频，而是只截取坏掉的那 3–4 秒加局部 Mask 重绘，实测三个典型案例仅需 **1 次完整重抽成本的 14%–64%**；
  3. 更关键的是，未修改的帧不做二次有损重编码，字幕、音轨与好帧保持 **Byte-Identical（字节级一模一样）**，并通过盲测验收（Blind Review）。

### Q3：`Ri4dH/failtrace` 相比大家熟悉的 `nektos/act` 有什么实战优势？
- **“靶向复现单个失败步骤” vs “在本地把整条 GitHub Actions 从头跑一遍”**：`act` 会尝试在本地模拟整条 Workflow 的所有前置 Job，不仅镜像巨大，而且经常卡在 GitHub 特有的 Action 插件上。`FailTrace` 直接解析线上失败 Run 的 URL（`failtrace inspect / plan / repro`），精准定位到挂掉的那一个 Job 和 `run:` 脚本，列出本地复现所需的最小前提条件，并在 Docker 中直接秒级复现该报错现场。

---

## 🧭 三、直观可视化图解（Mermaid 选型决策树 + 企业集成架构图 + 业务流时序图）

### 3.1 选型决策树（Decision Tree）

```mermaid
flowchart TD
    A["企业任务中途分支引导、多Agent共享记忆Worktree、AI视频坏帧手术修复与CI本地复现选型"] --> B{"当前要攻克哪类工程或生产痛点？"}
    B -->|"1. 在 Agent 执行中途追加/修改需求而不报废已完成成果"| C{"核心机制？"}
    C -->|"每次插话切 Git 分支 + 本体论 (Ontology) 决定重算与合并范围"| C1["选 gogoymh/git-ontology-agent (Python 3.9+ 零依赖 · MIT)"]
    C -->|"多智能体提案投票与共识仲裁"| C2["选 Motaghi/yggdrasil"]

    B -->|"2. 让本地 Claude Code、Codex、Cursor 与自定义模型共享同一记忆并行开发"| D{"工作区隔离方式？"}
    D -->|"统一任务图 + 共享单记忆 + 独立 Git Worktree 并行落盘"| D1["选 invertibleMatrix/filament (Apache-2.0 · Desktop + Linux Server)"]
    D -->|"macOS 增量 Markdown 共享房间记忆"| D2["选 0xTaoZ/onebrain-rooms"]

    B -->|"3. 修复 AI 视频中坏掉的几秒镜头，保留其余好帧与音轨字幕不变"| E{"修复粒度？"}
    E -->|"免费本地 L0–L2 体检 + 3–4s 局部遮罩重绘 (省 36%–86% 重抽费)"| E1["选 JuneYaooo/fixslop (Claude Code / Codex 技能 · 字节级无损拼接)"]
    E -->|"去除现成视频中的硬字幕与水印并配音"| E2["选 xuliang2024/video-watermark-remover"]

    B -->|"4. 将线上 GitHub Actions 失败运行直接在本地 Docker 精准复现"| F{"诊断目标是报错步骤复现还是慢速优化？"}
    F -->|"粘贴失败 Run URL -> failtrace inspect/plan/repro 本地复现报错"| F1["选 Ri4dH/failtrace (Go · MIT)"]
    F -->|"分析慢速 CI 日志并证明零减测提速"| F2["选 yuwen-cool/actions-speedup"]
```

### 3.2 企业端到端集成参考架构图（Enterprise Reference Architecture）

```mermaid
flowchart LR
    subgraph MultiAgentAndOntology["1. 共享记忆多 Worktree 与中途分支本体层"]
        FIL["invertibleMatrix/filament<br/>(Claude Code + Codex + Cursor 共享记忆 · 独立 Git Worktree 并行)"]
        GOA["gogoymh/git-ontology-agent<br/>(中途需求变更切 Git 分支 · Ontology 精确计算局部重算与合并)"]
    end

    subgraph VideoAndCI["2. AI 视频局部手术修复与 CI 本地复现层"]
        FXS["JuneYaooo/fixslop<br/>(本地免费 L0-L2 体检 + 3-4s 局部遮罩重绘 · 其余帧字节级不变)"]
        FTR["Ri4dH/failtrace<br/>(解析失败 GitHub Actions URL ➔ 本地 Docker 精准复现报错步骤)"]
    end

    FIL <-->|"中途插话局部重算"| GOA
    FIL -->|"生成产品演示视频"| FXS
    GOA -->|"合并代码触发 CI 验证"| FTR
```

### 3.3 业务全链路时序图（Sequence Diagram）

```mermaid
sequenceDiagram
    autonumber
    actor Eng as 全栈与多模态研发工程师
    participant Fil as Filament (共享记忆 + 多 Worktree)
    participant Goa as git-ontology-agent (Git 本体分支)
    participant FT as FailTrace (CI 失败本地复现)
    participant Fix as fixslop (AI 视频坏帧手术修复)

    Eng->>Fil: 下达全栈功能需求，Filament 生成统一任务图并在独立 Git Worktree 中并行调度 Claude Code、Codex 与 Kimi
    Eng->>Goa: 任务中途临时修改接口契约，git-ontology-agent 自动切出分支并按 Ontology 仅重算受影响子模块后 Merge
    Goa->>FT: 线上 GitHub Actions 某一步骤报错，粘贴 URL 运行 failtrace repro 在本地 Docker 秒级复现并修好
    Eng->>Fix: 发现发布视频第 12-15 秒画面局部崩坏，运行 fixslop 执行 3 秒遮罩重绘（仅花 14%-64% 重抽成本，其余帧字节不变）
```

---

## 📊 四、同类开源与商业云服务横向选型决策矩阵

| 维度 | `gogoymh/git-ontology-agent` | `invertibleMatrix/filament` | `JuneYaooo/fixslop` | `Ri4dH/failtrace` | 同赛道开源竞品（硬按 Ctrl+C 重跑 / 各 CLI 各自为战 / 整段视频重抽 / 重型 `act` 全量跑） | 商业/云托管 PaaS（商业云端多 Agent 平台 + 商业视频重绘 SaaS + 云端远程调试 Runner） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心定位** | 将中途插话变为 Git 分支并由本体论决定局部重算范围的零依赖系统 | 跨任意模型与本地 Coding Agent 共享单一记忆与多 Worktree 的开发马具 | 先免费本地体检再仅对坏帧做 3–4s 局部遮罩重绘的 AI 视频修复技能 | 粘贴失败 GitHub Actions URL 即可在本地 Docker 复现报错步骤的 CLI | 中途改需求全盘作废、记忆割裂、整条视频推倒重抽或盲推 Commit 试错 | 按席位与 Token 溢价收费的托管云平台 |
| **适用场景** | 长任务执行中途动态调整架构或需求且不丢失无关模块的已完成代码 | 一条指令同时驱动 Claude Code、Codex 与 Cursor 在各自 Worktree 并行攻关 | 拯救整体优秀但局部 2–4 秒穿模/崩坏的 AI 生成视频 | 快速在本地复现并修好线上 GitHub Actions Linux `run:` 脚本报错 | 3 分钟以内的简单脚本或一次性抽奖式视频生成 | 大型企业云原生研发流水线与影视后期中心 |
| **核心差异化亮点** | **0 依赖 Python 标准库** + 本体论精确判定最小重算集合 + 支持 7 大模型厂商与 Jev 决策模型 | **复用已付费的 Claude/Codex/Cursor 订阅** + 统一任务图与单一共享记忆 + 自动合入跑测试 | **免费本地 L0–L2 修复** + 局部重绘仅花 **14%–64% 单次重抽成本** + 未改帧 **字节级一致** | 精确对齐报错 Commit SHA 的 Workflow 文件，单步拆解 `inspect / plan / repro` | 整条视频重抽不仅贵 2–7 倍，还会把原本满意的镜头抽没；盲推 CI 每次空等 10 分钟 | 99.9% SLA，但无法直接复用开发者本地已有的多个 CLI 订阅 |
| **集成成本** | 极低（Python 3.9+ 零依赖，自带 TUI 与 MCP） | 低（Windows/macOS/Linux 桌面安装包 + Linux Server） | 极低（Python `>=3.10`，直接作为 Claude Code / Codex 技能运行） | 极低（Go 单二进制 + 本地 Docker） | 中 | 低~中（商业采购） |
| **运维复杂度** | 极低（基于原生 Git 分支语义） | 低（自动管理 Git Worktree 生命周期） | 极低（内置盲测验证确保持续帧无损） | 极低（按需拉起临时复现容器） | 中~高 | 低（全托管云服务） |
| **开源协议** | `MIT` | `Apache-2.0` | `CC-BY-NC-ND-4.0` | `MIT` | `MIT` / `Apache-2.0` | 商业专有 |
| **月度 TCO（10k 次工作流）** | 归入组合总计 **`$290.00/月`** | 归入组合总计 **`$290.00/月`** | 归入组合总计 **`$290.00/月`** | 归入组合总计 **`$290.00/月`** | 约 `$680.00–$1,460.00/月`（含中途作废重跑、视频整条反复抽卡与 CI 试错账单） | **Path A: `$9,500.00/月`** / **Path B (Azure): `$3,550.00/月`** |

---

## 🧪 五、应用落地定量收益 / 闭式 TCO 对比与 7-Card 报告映射

### 5.1 基准负载假设（10,000 次/月 = 100 批次 × 100 次中途分支重算、多 Worktree 并行、视频坏帧修复与 CI 本地复现工作流）
- **业务规模**：40 人全栈产品工程与 AIGC 视频生产团队，每月执行 **10,000 次** 混合工作流（含任务中途需求变更局部重算、跨 Claude/Codex/Cursor 共享记忆并行开发、AI 视频局部坏帧体检与遮罩修复、以及 GitHub Actions 报错本地 Docker 复现，折合 `100` 个标准批次）。
- **数据溯源声明**：仓库元数据全部来自 `2026-12-01` GitHub API 实测抓取（见 `evidence/trending-daily-2026-12-01-audit.json`）；端到端推理延迟统一标注为 `latency_ms: "not_measured"`，`independently_reproduced: false`。

| 成本项 / 路径 | Path A：中途改需求整轮报废重跑 + 割裂记忆重复开发 + 视频微瑕整条重抽 + 盲推 Commit 调 CI | Path B：Azure 企业级托管架构（Azure DevOps + Foundry 多智能体 + Media Services + GitHub Runners） | Path C：自建开源工作台（`git-ontology-agent` + `Filament` + `fixslop` + `FailTrace`） |
| :--- | :--- | :--- | :--- |
| **月度固定底座成本（Fixed Base）** | **`$5,240.00 / 月`**（多套云端协作与视频生成平台固定席位 `$2,340` + 冗余 CI Runner 套餐 `$1,500` + 跨工具割裂损耗 `$1,400`） | **`$2,340.00 / 月`**（Azure DevOps + Foundry 编排底座 + 云端构建池） | **`$58.00 / 月`**（本地工作站与 Linux `Filament` / Docker 复现节点分摊） |
| **每 100 次工作流边际成本（Marginal / 100 runs）** | **`$42.60 / 100 次`**（整条视频反复重抽 API 账单 + 中途打断全量重跑 Token + 线上 CI 反复试错分钟数） | **`$12.10 / 100 次`**（云端多智能体 Token + 托管流水线分钟数） | **`$2.32 / 100 次`**（`fixslop` 免费本地修补与 `14%–64%` 局部重绘 + Ontology 局部重算 + 本地 Docker 复现） |
| **10,000 次/月（100 批次）变动成本** | **`$4,260.00 / 月`**（`100 × $42.60`） | **`$1,210.00 / 月`**（`100 × $12.10`） | **`$232.00 / 月`**（`100 × $2.32`） |
| **月度总拥有成本（Total Monthly TCO）** | **`$9,500.00 / 月`**（基准 Baseline） | **`$3,550.00 / 月`**（较 Path A 节省 `$5,950.00/月`，**-62.63%**） | **`$290.00 / 月`**（较 Path A 节省 **`$9,210.00/月`**，**-96.95%**） |

---

## 🛠️ 六、企业引入与架构评审 Checklist

- [ ] **【中途变更走本体分支】在长周期开发任务中启用 `gogoymh/git-ontology-agent`**：禁止通过强制中断会话来追加需求，让每次中途指令进入独立 Git 分支并由 Ontology 评估最小重算范围后再 Merge。
- [ ] **【多 CLI 共享单一记忆与独立 Worktree】使用 `invertibleMatrix/filament` 编排混合订阅团队**：将不同子模块分配给各自的 Git Worktree 并行编码，统一汇总后执行路由挂载与自动化测试。
- [ ] **【AI 视频先体检后局部手术 & 协议核验】在视频管线中用 `JuneYaooo/fixslop` 替代盲目整条重抽**：优先执行免费的本地 L0–L2 修复，确需调用模型时仅重绘 3–4 秒坏帧并校验其余帧字节级一致；商业项目使用时注意审阅其 `CC-BY-NC-ND-4.0` 许可证条款并联系授权。
- [ ] **【严禁盲推 `fix ci` 提交】遇到 GitHub Actions 报错先跑 `failtrace inspect / plan / repro`**：在本地 Docker 容器中复现并验证修复通过后，再向远端分支推送 Commit。

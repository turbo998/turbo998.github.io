# NVIDIA 智能体轨迹自动故障归因（`NVIDIA/AutoFA`）、零依赖开源 AI 品牌推荐度审计（`AlexjComeau/marmalade`）、跨模型家族只读配置取证扫描器（`tornikeo/declaude`）与会话交接约束预检 CLI（`Larusajs/Handoff-Check`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 2026-12-01 Night Round 11 / 累计第 955 轮）
> **覆盖项目**：[`NVIDIA/AutoFA`](https://github.com/NVIDIA/AutoFA)（`created: 2026-11-17`、`14d`、`★ 74`、`12 forks`、`Apache-2.0 | CC-BY-4.0`、Python：NVIDIA 官方发布的模型与智能体马具自动化故障分析工具包，支持读取本地 **NeMo Gym**、**Harbor** 目录或远端 **EvalRDL** 评测运行记录，从海量失败轨迹中自动诊断已知故障模式、聚类发现新兴失效类型并沉淀为可复用的故障知识库）· [`AlexjComeau/marmalade`](https://github.com/AlexjComeau/marmalade)（`created: 2026-11-29`、`2d`、`★ 71`、`36 ★/d`、`8 forks`、`MIT`、Python 3.12+：零外部依赖的开源 **AEO / GEO（生成式引擎优化）** 测评平台与 Glama 认证 MCP Server，作为商业高价 SaaS（Profound / Peec AI / Jam）的免费替代方案，采用 `Jev 1.14` 评分体系量化审计各大 AI 模型向企业买家推荐哪些品牌）· [`tornikeo/declaude`](https://github.com/tornikeo/declaude)（`created: 2026-11-28`、`3d`、`★ 70`、`23 ★/d`、`3 forks`、`MIT`、Python：强制使用**异构模型（Google Gemini Neon、OpenAI Codex 或 DeepSeek/Qwen/Llama，严禁由 Claude 自审）**执行的只读取证扫描器与外科手术修复技能，专抓模型私自写入 `CLAUDE.md`/`AGENTS.md`/`GEMINI.md` 的自造禁令、跨 Agent 规则污染、隐藏的 `permissions.deny`、因点击“不再询问”意外保存在 `.claude/settings.local.json` 中的明文数据库密码/API Key 以及代码里的静默 `PROTECTED_FIELDS` 假成功桩）· [`Larusajs/Handoff-Check`](https://github.com/Larusajs/Handoff-Check)（`created: 2026-11-24`、`7d`、`★ 67`、`10 ★/d`、`1 fork`、`MIT`、TypeScript：确定性本地会话交接预检 CLI `v0.15.0`，在编码智能体恢复工作或执行高危命令前，通过 `--registry rules.review.json`、`--sources sources.json` 与 `--relations` 依赖/冲突图谱完成基于内容字节与实时时钟的准入校验）
> **核心场景**：当企业安全、评测与市场增长团队深度运营多智能体系统时，往往遭遇四大“隐蔽失真”挑战：**① 跑完上千条 Agent 基准评测（如 Harbor / NeMo Gym），只拿到一个冰冷的通过率数字，没人有精力逐条翻几十兆 JSONL 日志查清楚为什么失败；② 客户现在直接问 ChatGPT/Claude/Perplexity“买哪家企业软件”，而商业 GEO 监控工具动辄收费数百美元/月；③ 长期使用 Claude Code 后，模型悄悄在 `.claude/settings.local.json` 里攒下明文密钥、或在 `AGENTS.md` 里写下私造的拒绝规则污染其他模型；④ 多班次 Agent 跨会话交接时，前序约束与依赖状态已过期却无人拦截，直接带着脏状态启动命令**。本文拆解如何将这四个项目组合为企业级 **“轨迹故障归因 ➔ 异构取证排雷 ➔ 交接约束预检 ➔ AI 品牌可见度审计”** 治理体系。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要从单调的“评测通过率（Scalar Reward）”迈向自动化根因诊断，自动读取 NeMo Gym / Harbor / EvalRDL 评测轨迹并构建企业可复用 Agent 故障分类知识库** ➔ 选 **[`NVIDIA/AutoFA`](https://github.com/NVIDIA/AutoFA)（`★ 74`，`12 forks`，`Apache-2.0 | CC-BY-4.0`）**。
   - **通俗原理**：分数只能告诉你 Agent 挂了，不能告诉你它为什么挂。NVIDIA 开源的 `AutoFA` 直接挂载在 Claude Code 或 Codex 上读取跑完的评测目录，不仅能对照已知故障模式自动打标，还能从未知失败案例中聚类发现新型架构缺陷，持续沉淀进团队的 Failure Knowledge Bank。
2. **需要零成本监控各大主流大模型在回答买家选型提问时“究竟推荐了你的品牌还是竞品（AEO / GEO）”，替代每月数百美元的 Profound / Peec AI** ➔ 选 **[`AlexjComeau/marmalade`](https://github.com/AlexjComeau/marmalade)（`★ 71`，`36 ★/d`，`MIT`）**。
   - **通俗原理**：纯 Python 3.12+ 编写、**零第三方依赖**，同时提供 CLI 与标准 MCP Server。它针对目标买家画像与采购问题批量采样主流大模型回答，使用确定性 `Jev 1.14` 评分标准统计品牌提及率、首位推荐率与竞品对比倾向。
3. **需要用“异构模型交叉取证”揪出编码智能体留在代码库与本地配置文件里的明文密钥泄露、私造禁令污染与静默假成功代码桩** ➔ 选 **[`tornikeo/declaude`](https://github.com/tornikeo/declaude)（`★ 70`，`23 ★/d`，`MIT`）**。
   - **通俗原理**：让同一个模型家族去查它自己埋下的规则盲区往往会包庇放水。`declaude` 明确规定**必须用 Gemini Neon、OpenAI Codex 或开源权重模型（DeepSeek/Qwen）来审 Claude 留下的痕迹**：只读扫描三大高危面——① 植入 `CLAUDE.md`/`AGENTS.md`/`.cursorrules` 的自造拒答规则；② 点选“总是允许”后意外落盘在 `.claude/settings.local.json` 里的明文 API Key 与数据库密码；③ 代码里硬编码的 `PROTECTED_FIELDS` 静默丢弃字段或空实现桩。
4. **需要在多智能体跨会话恢复（Resume）或启动生产脚本前，用确定性本地 CLI 验证所有前置约束、`requires`/`conflicts` 依赖关系与源文件时效性** ➔ 选 **[`Larusajs/Handoff-Check`](https://github.com/Larusajs/Handoff-Check)（`★ 67`，`10 ★/d`，`MIT`）**。
   - **通俗原理**：通过 `npx handoff-check@0.15.0 run --profile production --registry rules.review.json --sources sources.json -- <cmd>` 在命令真正拉起前执行字节级非空校验、关系图冲突检查与当前时钟复核；只要有一项必检维护项未就绪或失效，立即阻断启动并输出结构化 JSON/Markdown 报告。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源治理四件套 vs 商业 SaaS 组合（Profound/Peec AI 商业 GEO + 商业 APM 人工看日志 + 单一模型自审）怎么选？

- **四维智能体质量、安全取证与品牌可见度治理栈（Path C）**：
  1. **评测轨迹自动故障归因层 ➔ `NVIDIA/AutoFA`**：对接 NeMo Gym / Harbor / EvalRDL，把失败日志转化为结构化故障知识库。
  2. **异构模型配置与代码取证层 ➔ `tornikeo/declaude`**：用 Gemini/Codex/DeepSeek 交叉清查 `.claude/` 明文密钥与跨文件规则污染。
  3. **会话交接确定性准入预检层 ➔ `Larusajs/Handoff-Check`**：在 Agent 恢复执行前强制校验 `rules.review.json` 与 `relations.json`。
  4. **零依赖 AI 品牌推荐度审计层 ➔ `AlexjComeau/marmalade`**：基于 `Jev 1.14` 与 MCP 持续追踪企业产品在 AI 选型问答中的推荐份额。
- **何时直接选商业 SaaS？**
  - 若非技术市场团队完全不具备运行 Python CLI 或 MCP 的能力，且预算充裕，可直接采购 **Profound / Peec AI** 托管看板。
  - **何时引入本轮开源四件套（Path C）？** 当企业希望**将 Harbor/NeMo 评测失败分析自动化（`AutoFA`）**、需要**防范多 Agent 混用时的规则串染与 `.claude/settings.local.json` 密钥泄露（`declaude`）**、要求**跨班次 Agent 交接具备确定性启动门禁（`Handoff-Check`）**、并希望**零订阅费自建 AI 搜索品牌可见度雷达（`marmalade`）**时，Path C 可节省 **96.84%** 的商业 SaaS 订阅与人工排障成本。

### Q2：如何将这四个项目嵌入企业 CI/CD 与夜间自动化研发流水线？

1. **会话启动前：确定性交接预检与异构取证（`Handoff-Check` + `declaude`）**：
   - 夜间或跨班次 Coding Agent 唤醒时，先由 `npx handoff-check@0.15.0 check --profile production` 校验上游源数据与依赖关系；每周末在 CI 中用 OpenAI Codex 或本地 Qwen 模型运行一次只读 `declaude` 扫描，清理 `.claude/settings.local.json` 残留密钥与越界规则。
2. **评测运行后：NVIDIA AutoFA 轨迹归因闭环**：
   - 当 Harbor 或 NeMo Gym 回归评测结束产生失败用例时，自动触发 `NVIDIA/AutoFA` 提取失败根因并更新故障分类库，指导下一轮 Prompt 或工具链修复。
3. **对外增长侧：Marmalade GEO 周期性巡检**：
   - 产品与市场 Agent 通过 `AlexjComeau/marmalade` MCP Server 每周跑一次核心行业选型词，输出 `Jev 1.14` 品牌推荐份额趋势表。

### Q3：落地这套架构有哪些安全与合规红线？

- **架构师避坑红线**：
  1. **严格遵守 `declaude` 的异构审计铁律**：切勿用 Claude 模型去运行 `tornikeo/declaude` 审计 Claude 自己生成的配置与代码；必须在 Codex、Gemini Neon 或开源模型会话中执行只读扫描，且任何修复写入必须经人类工程师确认。
  2. **`Handoff-Check` 显式关系表绑定**：正如 `Larusajs/Handoff-Check` 文档强调，关系检查（`--relations`）与维护门禁从不隐式自动猜路径，生产流水线必须显式传入版本受控的 `rules.review.json` 与 `sources.json`。
  3. **`AutoFA` 轨迹日志脱敏**：在将生产回放或 EvalRDL 远端评测轨迹送入 `NVIDIA/AutoFA` 建立共享故障知识库前，确保已剥离真实客户 token 与内网敏感凭据。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 11 (R955) NVIDIA AutoFA + marmalade + declaude + Handoff-Check Architecture](../../../assets/github-ai-radar-2026-12-01-r11-r955-autofa-marmalade-declaude-handoffcheck.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业 Agent 轨迹故障归因、GEO 品牌审计、异构取证与交接预检选型"] --> B{"当前团队最棘手的治理或增长痛点是什么？"}
    B -- "纯非技术市场团队零代码查看品牌曝光看板" --> C["选用商业 GEO SaaS<br/>(Profound / Peec AI)"]
    B -- "Harbor/NeMo 评测只知挂了不知为何挂、人工翻海量 Trace 极慢" --> D["选用 NVIDIA/AutoFA<br/>(Apache-2.0 · ★74 · 自动诊断已知/新兴故障模式并沉淀知识库)"]
    B -- "商业 GEO/AEO 监控太贵、需零依赖自测 AI 优先推荐哪家品牌" --> E["选用 AlexjComeau/marmalade<br/>(MIT · ★71 · Python 3.12+ 零依赖 + Jev 1.14 评分 + Glama MCP)"]
    B -- "长期用 Claude 后 settings.local.json 漏密钥、AGENTS.md 被植入私造规则" --> F["选用 tornikeo/declaude<br/>(MIT · ★70 · 异构模型只读取证扫描 + 清除跨 Agent 规则污染与假成功桩)"]
    B -- "多 Agent 跨会话恢复工作时缺乏确定性前置约束与关系图校验" --> G["选用 Larusajs/Handoff-Check v0.15.0<br/>(MIT · ★67 · 本地确定性 CLI 校验 rules/sources/relations 后再放行)"]
```

### 3.2 企业端到端智能体交接预检、异构取证、轨迹归因与 GEO 审计架构图

```mermaid
flowchart LR
    subgraph Pre_Resume["1. 会话交接确定性预检层"]
        HC["Larusajs/Handoff-Check v0.15.0 (MIT)<br/>rules.review.json + sources.json + relations 准入拦截"]
    end

    subgraph Cross_Forensics["2. 异构模型配置与代码取证层"]
        HC --> DEC["tornikeo/declaude (MIT · Gemini/Codex/OSS 执行)<br/>清查 settings.local.json 明文密钥、自造禁令与 PROTECTED_FIELDS 桩"]
    end

    subgraph Trace_RCA["3. NVIDIA 评测轨迹自动归因层"]
        DEC --> AFA["NVIDIA/AutoFA (Apache-2.0 | CC-BY-4.0)<br/>解析 NeMo Gym / Harbor / EvalRDL 轨迹 · 沉淀可复用故障知识库"]
    end

    subgraph GEO_Audit["4. 零依赖 AI 品牌推荐度审计层"]
        AFA --> MAR["AlexjComeau/marmalade (MIT · 0 Deps)<br/>Jev 1.14 评分体系 · Glama MCP · 审计大模型买家推荐份额"]
    end
```

### 3.3 端到端交接预检、异构排雷、Harbor 轨迹归因与 GEO 巡检时序图

```mermaid
sequenceDiagram
    participant Arch as 解决方案架构师 / QA 负责人
    participant Handoff as Larusajs/Handoff-Check (v0.15.0)
    participant Declaude as tornikeo/declaude (via Codex/Gemini)
    participant AutoFA as NVIDIA/AutoFA (Harbor/NeMo)
    participant Marmalade as AlexjComeau/marmalade (Jev 1.14 MCP)

    Arch->>Handoff: 1. 唤醒下一班次 Agent 前执行 handoff-check run --profile production
    Handoff-->>Arch: 2. 校验字节非空、依赖关系与当前时钟通过，放行启动
    Arch->>Declaude: 3. 调度异构模型 (Codex/Gemini) 对代码仓与 .claude/ 执行只读取证扫描
    Declaude-->>Arch: 4. 检出 settings.local.json 残留密钥与越界规则，经人工批准后定点清除
    Arch->>AutoFA: 5. 将 Harbor / NeMo Gym 评测运行目录送入 NVIDIA AutoFA
    AutoFA-->>Arch: 6. 自动聚类已知与新兴失败模式并更新团队 Failure Knowledge Bank
    Arch->>Marmalade: 7. 通过 MCP 运行行业买家提示词矩阵，输出 Jev 1.14 品牌推荐份额报告
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `NVIDIA/AutoFA` (`★ 74`) | `AlexjComeau/marmalade` (`★ 71`) | `tornikeo/declaude` (`★ 70`) | `Larusajs/Handoff-Check` (`★ 67`) | 商业 SaaS 组合（Profound/Peec AI + 商业可观测平台） | 只看评测总分 + 同模型自审 + 人工翻日志与盲目恢复会话 (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | NVIDIA 官方 NeMo Gym / Harbor / EvalRDL 轨迹自动故障分析器 | 零依赖 Python 3.12+ 开源 AEO/GEO 品牌推荐审计与 MCP | 强制异构模型执行的 `.claude` 配置、密钥与假成功桩取证扫描器 | 会话恢复与命令启动前的确定性约束与关系图校验 CLI | 按月高价收费的 AI 搜索可见度与云端日志平台 | 人工肉眼翻 JSONL 轨迹 + 忽略本地配置污染与交接断档 |
| **差异化杀手锏** | **不仅查已知错误，还能从海量轨迹自动聚类发现新兴失效模式** | **0 外部依赖 + `Jev 1.14` 确定性评分，直接省下数百美元/月 GEO 费** | **用异构模型打破同族包庇，专抓 `settings.local.json` 明文密钥** | **基于字节身份与实时时钟阻断带病交接，绝不隐式乱猜配置** | 非技术人员开箱即用 | 极易漏掉跨文件植入规则，且定位百条失败轨迹耗时数天 |
| **适用场景** | 大规模 Agent 基准测试（Harbor/NeMo）赛后根因归因与知识库建设 | 企业产品在 ChatGPT/Claude/Gemini 买家问答中的推荐率监测 | 多 Agent 协作仓库安全体检、清理编码助手遗留暗桩与密钥 | 跨班次/多工作树 Agent 任务交接门禁、生产脚本前置预检 | 纯市场公关外包报表 | 玩具级单次对话实验 |
| **开源协议** | `Apache-2.0 \| CC-BY-4.0` | `MIT` | `MIT` | `MIT` | 商业闭源按月订阅 | 内部手写脚本 |
| **月度 TCO（40 人团队）** | **四件套合建仅 `$300.00/月`**（`$62.00` 评测算力 + `2.38h` 维护） | 同左（零依赖标准库运行，仅耗少量模型采样 Token） | 同左（只读扫描脚本零授权费） | 同左（毫秒级本地 TypeScript CLI） | 约 `$2,580.00/月`（Profound/Peec 商业席位 + 日志存储） | **`$9,500.00/月`**（`$5,140.00` 商业订阅 + `43.6h` 人工翻轨迹与排障） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 报告

> **📊 数据来源与闭式核算声明（Provenance & Closed-Form Schema）**：
> - **provenance**: `synthetic`（基于 40 人企业 AI 评测工程、品牌 GEO 增长与多智能体安全治理团队月度工作负载模型：`independently_reproduced = false`；底层服务器采购基线 `base_hardware_capex = not_measured`；Track B 单日增量 `track_b_stars_today = not_measured`）。
> - **核算公式**：
>   - **Path A（采购商业 GEO/AEO 监控 SaaS [Profound / Peec AI] + 商业日志分析席位 + 评测工程师人工逐条翻阅 Harbor/NeMo 失败轨迹、安全工程师手工排查 `.claude` 密钥泄露与处理跨会话带病交接事故）**：月度商业 GEO 与日志 SaaS 订阅费 **`$5,140.00`** + 人工轨迹归因、配置取证与交接事故排障人工 **`43.6h × $100.00/h = $4,360.00`** = **`$9,500.00/月`**。
>   - **Path C（自建 `NVIDIA/AutoFA` + `AlexjComeau/marmalade` + `tornikeo/declaude` + `Larusajs/Handoff-Check` 闭环栈）**：本地评测与周期性 GEO 采样算力分摊 **`$62.00`** + 故障分类库与交接规则表维护人工 **`2.38h × $100.00/h = $238.00`** = **`$300.00/月`**。
>   - **净节省（Net Savings vs Path A）**：**`-$9,200.00/月`**（成本降低 **`96.84%`**）。

| 评估方案 | 商业 GEO / 可观测 SaaS 与算力成本 | 轨迹复盘、配置排雷与交接排障人工（`$100/h`） | 月度总 TCO | 相对 Path A 净节省 | 核心架构交付收益 |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Path A：商业 Profound/Peec SaaS + 人工翻评测日志 + 同模型自审** | `$5,140.00` | `43.6h` (`$4,360.00`) | **`$9,500.00`** | Baseline | 商业 GEO 按月收费高昂；人工翻数百条失败轨迹如同大海捞针 |
| **Path B：仅看评测总分 + 手工搜 `.claude` 目录 + 无校验直接恢复会话** | `$1,280.00` | `18.7h` (`$1,870.00`) | **`$3,150.00`** | `-$6,350.00` (`-66.84%`) | 不知道分数为何下跌；漏查 `PROTECTED_FIELDS` 假成功桩与过期交接状态 |
| **Path C：`NVIDIA/AutoFA` + `marmalade` + `declaude` + `Handoff-Check` 闭环栈** | **`$62.00`** | **`2.38h` (`$238.00`)** | **`$300.00`** | **`-$9,200.00` (`-96.84%`)** | **NVIDIA 自动故障归因 + 0 依赖 GEO + 异构取证排雷 + 确定性交接门禁** |

- 🔗 **关联 7-Card 4:5 视觉评测报告**：[`workshops/github-trending-radar/cards.html`](../cards.html) · [`cards.en.html`](../cards.en.html)

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **将 `NVIDIA/AutoFA` 接入 Harbor / NeMo Gym 回归流水线**：每次基准评测完成后自动运行 `AutoFA` 诊断失败轨迹，将新发现的失效模式追加至团队共享 Failure Knowledge Bank。
- [ ] **配置异构模型定期运行 `tornikeo/declaude` 只读扫描**：在 CI 或安全巡检中强制使用 OpenAI Codex、Google Gemini Neon 或开源模型扫描 `.claude/settings.local.json`、`CLAUDE.md` 与 `AGENTS.md`，阻断明文密钥落盘与跨模型规则污染。
- [ ] **在跨班次脚本前强制串联 `Larusajs/Handoff-Check`**：使用 `npx handoff-check@0.15.0 run --profile production` 绑定显式 `rules.review.json` 与 `sources.json`，未通过前置约束校验严禁拉起下游 Agent。
- [ ] **部署 `AlexjComeau/marmalade` MCP 建立内部 GEO 仪表盘**：利用其零依赖 Python 3.12+ 引擎与 `Jev 1.14` 评分规则按周追踪核心业务线在主流大模型中的推荐率变化。

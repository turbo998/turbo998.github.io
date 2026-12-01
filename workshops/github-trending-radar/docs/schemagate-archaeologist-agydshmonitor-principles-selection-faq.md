# 行级权限感知 Text-to-SQL 表裁剪器（省 75% Token）、18 智能体渐进式历史考古 MCP、Codex/DSH 双执行器右侧栏面板与长运行防规则漂移底座选型指南：`Schemagate` vs `Session-Archaeologist` vs `antigravity-codex-monitor` vs `principles` vs Azure Purview（2026-12-01 Night Round 34 · R978）

> **文风标杆**：严格对标 `ib-vs-ethernet-roce-selection-faq.md`，以通俗问答、Mermaid 选型树/集成架构/时序图、横向选型矩阵、闭式 TCO 演算与架构师 Checklist，一次讲透 **仅向大模型暴露调用者有权读取的数据库表并削减 75% Prompt Token 的行级安全（RLS）感知 Text-to-SQL 访问控制层（`Spemakqy10k/Schemagate`）、跨 18 款编程智能体按需逐块检索与还原历史会话而不塞爆当前上下文的考古 CLI/MCP（`autorun886/Session-Archaeologist`）、零 CDP/零 ASAR 侵入并同时支持本地 Codex CLI 与 DeepSeek Harness (DSH) 双执行器派单的 Antigravity 2.x 右侧栏原生监控面板（`Lyl101010/antigravity-codex-monitor`）与消除 `CLAUDE.md`/Skill/Hook 多处规则打架以实现无人值守长周期运行的马具原则库（`realfastAI/principles`）** 的企业落地边界与云服务取舍。

![2026-12-01 R34 R978 Architecture & TCO Summary](../../../assets/github-ai-radar-2026-12-01-r34-r978-schemagate-archaeologist-agydshmonitor-principles.svg)

---

## 📌 一、核心结论速览（选型一句话结论）

1. **如果企业数据平台团队在给业务部门上 Text-to-SQL 智能体（基于 LangChain、MCP 或自研 SQL Agent，连接 Postgres / Oracle / MySQL / SQL Server）时，最头疼两件事——① 把几百张表的完整 DDL 塞进 Prompt 每轮烧掉几万 Token 且模型看花眼写错 JOIN；② 普通员工通过追问大模型摸清了高管薪酬表或财务涉密表的字段结构（Schema 越权泄露）**：选 **`Spemakqy10k/Schemagate`（`PyPI: schemagate`）**（1 天 `38★`、`38★/d`、`9 forks`，`Apache-2.0`，Python，获 OpenSSF 最佳实践徽章）。它做到了**行级安全（RLS）感知的表级动态裁剪**：只把当前调用者有权限读且与问题相关的表喂给大模型，**立减 75% Prompt Token**，同时在 BIRD 隐藏测试集拿到 **`74.34 EX`**、在 UniQL Oracle 拿到 **`63.7%` 首试准确率**！若需对接企业全局数据资产血缘，搭配 **Microsoft Purview Data Governance**。
2. **如果开发者在 Claude Code、Codex、Cursor、Copilot CLI、OpenCode、Gemini CLI、Grok Build、Kimi Code、Hermes、Pi、OpenClaw 等 **18 种编程智能体**之间切换，或者经历上下文压缩（Context Compaction）后想让当前 Agent 接着上次的活干，但又不想把几十兆的历史完整聊天记录一股脑塞进新窗口**：选 **`autorun886/Session-Archaeologist`（`npm: session-archaeologist`）**（4 天 `38★`、`10★/d`，Go + MCP）。它提供四步渐进式考古（`查找相关会话 -> 浏览对话脉络 -> 点开特定工具调用 -> 仅读取所需结果`），每次只把有用的一小块历史取进当前上下文。
3. **如果在 Google Antigravity 2.x 中不仅想派单给本地 `Codex CLI`，还想同时调度本地 **DeepSeek Harness (`DSH`)** 双执行器，并在右侧原生面板实时查看进度条、执行命令、代码 Diff 与 Token 消耗（且要求零 CDP 注入、零修改 ASAR 包）**：选 **`Lyl101010/antigravity-codex-monitor`（`v2.1.3`）**（5 天 `38★`、`8★/d`，`MIT`，Python，Windows/macOS/Linux 全平台原生 MCP App）。
4. **如果团队每次发现 Agent 犯错就在 `CLAUDE.md` 加一行、在 Skill 里补一句、在 Hook 里写个检查，结果几天后同一条规则在 5 个地方有 5 种不同表述，导致你根本不敢放手让 Agent 自己跑长任务**：选 **`realfastAI/principles`（*"Tighter harness, longer leash"*）**（12 天 `41★`、`3★/d`，`Apache-2.0`，Ruby + Claude Plugin，带实时单测与 Spec 覆盖率徽章）。它用工程化单测与高内聚原则收紧马具（Harness），换取长周期无人值守运行的信任。
5. **闭式 FinOps 结论（月度 10,000 次 RLS 安全 Text-to-SQL 查询、18 智能体渐进历史找回、Codex/DSH 双执行器派单与长周期无漂移执行工作流 = 100 批次）**：
   - **Path A（全量 500 张表 DDL 塞爆 Prompt + 跨会话重读数兆完整历史记录 + 手动双终端切换 + 规则冲突导致人工全程盯屏返工）**：`$5,380.00/月` 固定底座 + `$4,420.00/月` 按量计费 = **`$9,800.00/月`**；
   - **Path B（Microsoft Purview 数据治理 + Azure SQL RLS + Azure AI Search 会话检索 + Azure Monitor）**：`$2,460.00/月` 底座 + `$1,240.00/月` 用量 = **`$3,700.00/月`**（较 Path A 节省 **62.24%**，具备企业级数据合规与 SLA）；
   - **Path C（自建开源组合：`Schemagate` + `Session-Archaeologist` + `antigravity-codex-monitor` + `realfastAI/principles`）**：`$60.00/月` 本地数据库网关与 MCP 底座 + `$240.00/月` 削减 75% Schema Token 与渐进式历史检索后的精简模型账单 = **`$300.00/月`**（较 Path A 每月净省 **`$9,500.00`**，降幅 **96.94%**；`independently_reproduced: false`，`latency_ms: "not_measured"`）。

---

## 🎯 二、客户与架构师灵魂拷问 Q&A（大白话穿刺）

### Q1：为什么企业做 Text-to-SQL 光靠数据库底层的权限报错不够，必须在模型前置一层 `Schemagate`？
- **大白话拆解**：
  - **痛点 1：Schema 元数据本身就是高敏资产**：很多团队以为“只要数据库账号没权限查 `hr_salary` 表，把所有表结构发给大模型也没事”。错！一旦大模型知道了受限表的表名、列名和外键关系，攻击者哪怕不执行 SQL，光靠诱导大模型解释 Schema 就能摸清企业核心数据资产架构！
  - **痛点 2：全量表结构是最大的 Token 吞金兽与准确率杀手**：把 300 张表的 `CREATE TABLE` 全塞进上下文，不仅每问一句话白烧上万 Token，还会严重干扰大模型的注意力。`Spemakqy10k/Schemagate` 在喂给 LLM 之前就结合调用者身份与行级安全策略（RLS）完成表级裁剪——**只给模型看调用者有权读的相关表**，一举砍掉 **75% Prompt Token**，并在 BIRD（`74.34 EX`）与 Oracle UniQL（`63.7%` 首试通过）上验证了高精度。

### Q2：`Session-Archaeologist` 怎么解决“换了个编程工具（比如从 Cursor 换到 Claude Code 或 Codex）上礼拜的排查过程全丢了”的问题？
- **统一索引 18 家本地历史 + 按需翻阅不爆窗**：每个 AI 编程工具都把会话存在各自私有的本地目录里，格式五花八门。`autorun886/Session-Archaeologist` 原生解析 `OpenCode`、`Codex`、`Claude Code`、`Cursor`、`Copilot CLI`、`Gemini CLI`、`Grok Build`、`Kimi Code`、`Hermes`、`Pi`、`OpenClaw` 等 18 种工具的本地历史库，并提供标准 MCP 接口：Agent 先搜出哪次历史会话改过某模块，再点开看当时的对话摘要，最后只展开那 1 条关键命令的输出，绝不把无关的巨型日志拉进当前上下文。

### Q3：`Lyl101010/antigravity-codex-monitor` 和上一轮看过的 `poliucode/antigravity-codex-mcp` 有什么区别，该怎么选？
- **精准选型对比**：
  - 如果团队同时使用 **`Codex CLI` 和 `DeepSeek Harness (DSH)` 两套本地执行器**，希望在 Antigravity 2.x 右侧栏一个面板里按任务类型灵活分派给 Codex 或 DSH，并实时查看进度条、执行命令、代码 Diff 与 Token 统计，选 **`Lyl101010/antigravity-codex-monitor`（`v2.1.3`）**；
  - 如果团队纯用官方 `codex app-server` 并偏爱磨砂石墨 3D 粒子流体视觉卡片，选 `poliucode/antigravity-codex-mcp`。两者均严格遵循零 CDP 注入、零 ASAR 篡改的安全底线！

---

## 🧭 三、直观可视化图解（Mermaid 选型决策树 + 企业集成架构图 + 业务流时序图）

### 3.1 选型决策树（Decision Tree）

```mermaid
flowchart TD
    A["企业行级安全Text-to-SQL、18智能体历史考古、Codex/DSH双执行器监控与防漂移马具选型"] --> B{"当前核心架构诉求是什么？"}
    B -->|"1. 为 Text-to-SQL 裁剪未授权表并削减 75% Prompt Token"| C{"目标数据库与集成方式？"}
    C -->|"Postgres/Oracle/MySQL/SQL Server + LangChain/MCP (PyPI: schemagate)"| C1["选 Spemakqy10k/Schemagate (Apache-2.0 · BIRD 74.34 EX)"]
    C -->|"企业级全链路数据目录与合规血缘治理"| C2["选 Microsoft Purview + Azure SQL RLS"]

    B -->|"2. 跨 18 种编程 Agent 按需检索与恢复过往会话决策而无需加载全量日志"| D{"使用场景？"}
    D -->|"四步渐进式会话考古 CLI + MCP (npm: session-archaeologist)"| D1["选 autorun886/Session-Archaeologist (Go · 支持 18 种 Agent)"]
    D -->|"恢复单个会话前确定性校验本地环境与任务约束"| D2["选 Larusajs/Handoff-Check"]

    B -->|"3. 在 Antigravity 2.x 右侧栏同时派单并监控本地 Codex CLI 与 DeepSeek Harness (DSH)"| E{"是否需要 Codex + DSH 双执行器支持与零 CDP 侵入？"}
    E -->|"是：原生 MCP App + 进度条/命令/Diff/Token 实时展示"| E1["选 Lyl101010/antigravity-codex-monitor (v2.1.3 · MIT)"]
    E -->|"仅需单官方 codex app-server 3D 粒子状态卡片"| E2["选 poliucode/antigravity-codex-mcp"]

    B -->|"4. 根治 CLAUDE.md、Skill 与 Hook 之间规则重复冲突，让 Agent 可靠长跑"| F{"治理方法论？"}
    F -->|"带 Spec 单测覆盖的紧马具原则插件 (Tighter harness, longer leash)"| F1["选 realfastAI/principles (Apache-2.0 · Ruby + Claude Plugin)"]
    F -->|"多轮散文与技术文档改稿五律规程"| F2["选 rc8s2242sr-cmd/writing-order"]
```

### 3.2 企业端到端集成参考架构图（Enterprise Reference Architecture）

```mermaid
flowchart LR
    subgraph HarnessAndHistory["1. 防冲突马具规则与 18 智能体历史考古层"]
        PRI["realfastAI/principles<br/>(统一 CLAUDE.md/Skill/Hook 规则 · Spec 测试保障)"]
        ARC["autorun886/Session-Archaeologist (MCP)<br/>(跨 18 款 Agent 渐进式检索历史决策与指定调用结果)"]
    end

    subgraph DualDispatch["2. Antigravity 双执行器监控层"]
        ACM["Lyl101010/antigravity-codex-monitor (v2.1.3)<br/>(零 CDP 右侧栏 MCP App · 统一派单 Codex CLI + DSH)"]
    end

    subgraph DataPlane["3. 行级安全 Text-to-SQL 表裁剪层"]
        SGT["Spemakqy10k/Schemagate<br/>(仅暴露调用者有权读取的表 · 省 75% Prompt Token · Postgres/Oracle/MySQL/MSSQL)"]
    end

    PRI -->|"注入无冲突执行准则"| ACM
    ARC -->|"按需补齐历史改造上下文"| ACM
    ACM -->|"生成与校验数据访问代码"| SGT
```

### 3.3 业务全链路时序图（Sequence Diagram）

```mermaid
sequenceDiagram
    autonumber
    actor Arch as 企业数据与平台架构师
    participant Mon as antigravity-codex-monitor (Codex + DSH)
    participant ArchMCP as Session-Archaeologist (18-Agent 历史考古)
    participant Prin as realfastAI/principles (马具规范)
    participant Gate as Schemagate (RLS Text-to-SQL 门禁)

    Arch->>Mon: 在 Antigravity 右侧栏发起报表 Agent 改造任务，指派本地 Codex CLI 与 DSH 协同执行
    Mon->>ArchMCP: 按需检索上周在 Cursor / Claude Code 中讨论过的权限字段变更记录（仅拉取关键调用片段）
    Mon->>Prin: 依据统一马具原则校验代码与 Hook 规则无冲突，持续无人值守推进
    Mon->>Gate: 在 SQL Agent 链路接入 Schemagate，按调用者身份裁剪未授权表
    Gate-->>Arch: Prompt Token 减少 75%，仅暴露合法可读表并高准确率生成目标 SQL
```

---

## 📊 四、同类开源与商业云服务横向选型决策矩阵

| 维度 | `Spemakqy10k/Schemagate` | `autorun886/Session-Archaeologist` | `Lyl101010/antigravity-codex-monitor` | `realfastAI/principles` | 同赛道开源竞品（全量 Schema 拼接 / 暴力塞入全量 JSONL 日志 / CDP 注入插件 / 散乱 `CLAUDE.md`） | 商业/云托管 PaaS（Microsoft Purview + 云端商业 BI Copilot + 托管企业 IDE） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心定位** | 行级权限感知的 Text-to-SQL 表级裁剪与访问控制库（省 75% Token） | 跨 18 款编程智能体的渐进式本地会话考古 CLI 与 MCP | 支持 Codex CLI + DSH 双执行器的 Antigravity 2.x 原生右侧栏监控面板 | 终结多处规则漂移冲突、保障长周期自主运行的马具原则库 | 把整库 DDL 发给模型、跨工具失忆、靠篡改安装包加面板或到处打补丁写规则 | 企业级云数据治理中心与按席位计费的商业 BI 问答套件 |
| **适用场景** | 多租户/多角色企业数据库（Postgres/Oracle/MySQL/SQL Server）Text-to-SQL 权限隔离与降本 | 换工具、跨窗口或上下文压缩后精准找回前序决策与某次命令输出 | 在 Antigravity 中零侵入混编调度本地 Codex CLI 与 DeepSeek Harness | 让长周期 Agent 摆脱“每跑 10 分钟就得人工救火”的规则治理 | 单表玩具数据库、从不换工具的短任务或一次性实验 | 万人级跨国集团数据资产治理与合规审计 |
| **核心差异化亮点** | **仅暴露调用者有权读取的表** + **Prompt Token 锐减 75%** + BIRD `74.34 EX` / UniQL Oracle `63.7%` | 支持 **18 种主流 Coding Agent**，按需逐层点开单个调用结果，绝不污染活跃上下文 | **Codex CLI + DSH 双执行器原生派单** + 进度条/命令/Diff/Token 四维实时展示 + 0 CDP/0 ASAR | 带完整自动化 Spec 与覆盖率验证，消除 `CLAUDE.md`/Skill/Hook 五处规则打架 | 全量 Schema 既泄密又浪费 4 倍 Token；暴力加载历史直接撑爆上下文窗口 | 99.9% SLA 与全局血缘图谱，但按数据扫描量与每用户席位高额计费 |
| **集成成本** | 极低（`pip install schemagate`，直接嵌入 LangChain / MCP） | 极低（`npx session-archaeologist` 或接入 MCP） | 极低（Python 轻量部署，原生接入 Antigravity 2.x MCP App） | 极低（Claude Plugin 一键安装） | 中 | 中~高 |
| **运维复杂度** | 极低（纯计算库，直连现有数据库权限元数据） | 极低（本地只读解析 18 种历史目录） | 极低（官方 MCP App 标准，升级 IDE 零失效） | 极低（版本化规则集） | 中~高（每次规则冲突或 IDE 升级均需人工排障） | 低（全托管云服务） |
| **开源协议** | `Apache-2.0` | 开源 CLI/MCP（详见仓库） | `MIT` | `Apache-2.0` | `MIT` / `Apache-2.0` | 商业专有 |
| **月度 TCO（10k 次工作流）** | 归入组合总计 **`$300.00/月`** | 归入组合总计 **`$300.00/月`** | 归入组合总计 **`$300.00/月`** | 归入组合总计 **`$300.00/月`** | 约 `$720.00–$1,520.00/月`（含 4 倍冗余 Schema Token 账单与加载全量历史爆窗消耗） | **Path A: `$9,800.00/月`** / **Path B (Azure): `$3,700.00/月`** |

---

## 🧪 五、应用落地定量收益 / 闭式 TCO 对比与 7-Card 报告映射

### 5.1 基准负载假设（10,000 次/月 = 100 批次 × 100 次 RLS Text-to-SQL 查询、18 智能体历史考古、Codex/DSH 双核派单与长周期马具运行工作流）
- **业务规模**：45 人企业数据工程与 AI 研发平台团队，每月执行 **10,000 次** 混合工作流（含多角色受控 Text-to-SQL 查询、跨 18 款编程智能体的历史决策检索、Antigravity 下 Codex CLI 与 DSH 双执行器协同开发、以及长周期无人值守任务，折合 `100` 个标准批次）。
- **数据溯源声明**：仓库元数据全部来自 `2026-12-01` GitHub API 实测抓取（见 `evidence/trending-daily-2026-12-01-audit.json`）；端到端推理延迟统一标注为 `latency_ms: "not_measured"`，`independently_reproduced: false`。

| 成本项 / 路径 | Path A：全量 500 表 DDL 塞入 Prompt + 重载数兆完整会话日志 + 手动双 CLI 切换 + 规则打架返工 | Path B：Azure 企业级托管架构（Microsoft Purview + Azure SQL RLS + AI Search 会话索引 + Monitor） | Path C：自建开源工作台（`Schemagate` + `Session-Archaeologist` + `antigravity-codex-monitor` + `principles`） |
| :--- | :--- | :--- | :--- |
| **月度固定底座成本（Fixed Base）** | **`$5,380.00 / 月`**（商业 Text-to-SQL BI 席位 `$2,380` + 跨工具上下文重建工时损耗 `$1,600` + 人工盯屏救火损耗 `$1,400`） | **`$2,460.00 / 月`**（Purview 数据目录底座 + Azure SQL 企业池 + AI Search 索引） | **`$60.00 / 月`**（本地 MCP 服务与数据库权限缓存容器分摊） |
| **每 100 次工作流边际成本（Marginal / 100 runs）** | **`$44.20 / 100 次`**（每次查询携带全量无关表 DDL 的 4 倍 Token 账单 + 全量历史重载 Token） | **`$12.40 / 100 次`**（受控云端模型 API 调用 + 向量检索计费） | **`$2.40 / 100 次`**（`Schemagate` 削减 75% Schema Token + `Session-Archaeologist` 按需只读单条调用结果） |
| **10,000 次/月（100 批次）变动成本** | **`$4,420.00 / 月`**（`100 × $44.20`） | **`$1,240.00 / 月`**（`100 × $12.40`） | **`$240.00 / 月`**（`100 × $2.40`） |
| **月度总拥有成本（Total Monthly TCO）** | **`$9,800.00 / 月`**（基准 Baseline） | **`$3,700.00 / 月`**（较 Path A 节省 `$6,100.00/月`，**-62.24%**） | **`$300.00 / 月`**（较 Path A 节省 **`$9,500.00/月`**，**-96.94%**） |

---

## 🛠️ 六、企业引入与架构评审 Checklist

- [ ] **【Text-to-SQL 前置表级权限隔离】在所有连接生产 Postgres/Oracle/MySQL/SQL Server 的 SQL Agent 前强制接入 `Schemagate`**：确保大模型提示词中绝对不出现当前调用者无权读取的表名与字段定义，同时验证 75% Token 缩减效果。
- [ ] **【按需分层读取历史】为开发团队配置 `Session-Archaeologist` MCP 服务**：教育 Agent 严格遵循“先搜会话 ➔ 读对话摘要 ➔ 仅点开所需工具调用结果”的渐进式检索引导，禁止一次性导入完整历史 JSONL。
- [ ] **【零侵入双执行器协同】在 Antigravity 2.x 中使用 `antigravity-codex-monitor` 统一纳管本地 Codex CLI 与 DSH**：通过右侧栏实时盯盘命令、Diff 与 Token 消耗，拒绝任何破坏客户端签名的 ASAR 解包补丁。
- [ ] **【单一事实源马具治理】引入 `realfastAI/principles` 清理散落在 `CLAUDE.md`、Skills 与 Hooks 中的重复冲突规则**：用可执行、可测试的统一原则替代零散的口头打补丁。

# 28 语言本地代码图谱与 259 工具 MCP（`Cranot/roam-code`）、1KB 按需契约与可审 PR 马具（`aimpact-inc/repo-harness`）、支持内网 Server 2019–2022 与 Entra-OBO 的 77 工具 Azure DevOps MCP（`Tiberriver256/mcp-server-azure-devops`）及省 75% Token 的真值演进记忆库（`RooAGI/Membrick`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 2026-12-06 Night Round 12 / 累计第 1,032 轮 `R1032`）
> **覆盖项目**：[`Cranot/roam-code`](https://github.com/Cranot/roam-code)（总星 **`★ 517`**、`50 forks`、`Apache-2.0`、Python `3.11+`、`pypi/roam-code`：纯本地零遥测的 28 语言代码分析 CLI 与 MCP Server，提供 **288 条命令与 259 个 MCP 工具［默认 `core` 预设精选 17 个］**，用本地 SQLite 代码依赖图、算法替代方案建议与范围检查取代每轮从头盲搜）· [`aimpact-inc/repo-harness`](https://github.com/aimpact-inc/repo-harness)（总星 **`★ 436`**、`36 forks`、`MIT`、TypeScript、`Bun >= 1.4.0`：围绕“交给 AI 一个 Issue，拿回一个几分钟就能审完的 PR”设计的仓库本地工作流马具，提供 **`~12 KB` 稳定根上下文 + 按触碰文件按需加载的 `~1 KB` 能力契约 `Capability Contracts` + 调用链 `CodeGraph`**，强制分离执行证据与验收权限，兼容 Claude、Codex 与 Pi）· [`Tiberriver256/mcp-server-azure-devops`](https://github.com/Tiberriver256/mcp-server-azure-devops)（总星 **`★ 407`**、`144 forks`、`MIT`、TypeScript、`Node.js >= 24.0.0`：暴露 **13 大工具集 77 个工具**、支持 **内网自建 Azure DevOps Server 2019/2020/2022（含 `/tfs` 路径）与云端 ADO Services**、支持 **`entra-obo` 无状态多用户 Streamable HTTP** 与 `--read-only` 故障关闭范围控制的社区标杆 MCP）· [`RooAGI/Membrick`](https://github.com/RooAGI/Membrick)（总星 **`★ 386`**、`9 forks`、`Apache-2.0`、Rust/Python、MCP `io.github.RooAGI/membrick`：免向量嵌入、免数据库服务器的本地当前真值记忆层，支持 8 大编码智能体并**节省 `75%` Token**，专门解决“项目改了主意但旧文档还在仓库里误导模型”的痛点——精准保留最新决策为当前真值、将过期设定归档为历史）
> **核心场景**：大型政企、金融机构与跨国研发团队在落地编码智能体时，普遍面临四大工程障碍：**① 许多核心系统仍运行在内网自建的 Azure DevOps Server 2019/2020/2022（TFS）上，微软官方 `microsoft/azure-devops-mcp` 仅聚焦云端且缺少多租户 `entra-obo` Streamable HTTP 与 `--read-only` 强锁；② 每个新会话都在几百万行代码库里重复 `grep` 耗尽 Token；③ 架构文档周一写超时重试 5 次、周五改成 2 次，普通检索把两份文档同时返回导致智能体随机写错；④ 智能体交上来的大 PR 缺少改动范围契约、已跑检查清单与回滚方案**。本文给出四层集成参考架构、横向选型矩阵与 40 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要让编码智能体直接调用本地预建好的 28 语言调用图谱、设计模式缺陷与算法替代建议（288 命令 / 259 MCP 工具，默认仅暴露 17 个核心工具防上下文膨胀）** ➔ 选 **[`Cranot/roam-code`](https://github.com/Cranot/roam-code)（`★ 517`，`50 forks`，`Apache-2.0`）**。
   - **通俗原理**：静态分析全靠本机 CPU 秒级跑完，零模型 Token 消耗、零源码上传。写代码前先用 `roam index` 查清文件与函数的依赖半径和必跑检查项，改完后再跑局部静态检查。
2. **需要终结“每个新会话都从头翻仓库、写完说一句 Done 却没任何测试证据”的乱象，用 `~12 KB` 根上下文 + `~1 KB` 按需契约产出带残余风险与回滚方案的可审 PR** ➔ 选 **[`aimpact-inc/repo-harness`](https://github.com/aimpact-inc/repo-harness)（`★ 436`，`36 forks`，`MIT`）**。
   - **通俗原理**：把任务状态绑定在 GitHub Issue 与 PR 上而非脆弱的聊天框里；平时只加载 `~12 KB` 根索引，改哪个文件才按需加载对应目录 `~1 KB` 的 Capability Contract，最后交出的 PR 强制附带执行证据、残余风险与回滚步骤。
3. **需要打通企业内网自建 Azure DevOps Server 2019/2020/2022（`/tfs`）或搭建带 `entra-obo`（以当前登录员工身份代理）与 `--read-only` 锁死模式的 Streamable HTTP 网关** ➔ 选 **[`Tiberriver256/mcp-server-azure-devops`](https://github.com/Tiberriver256/mcp-server-azure-devops)（`★ 407`，`144 forks`，`MIT`）**。
   - **通俗原理**：完美互补微软官方云端版 `microsoft/azure-devops-mcp`！它不仅兼容内网老版本 TFS/ADO Server 2019–2022，还能通过 `--toolsets pr-review,ci-debug,boards` 精准裁剪暴露给模型的工具集（全量 13 组 77 工具），并用 `--read-only` 从源头锁死误改工单与流水线的风险。
4. **需要解决“项目架构决策随时间变更，旧文档留在仓库里误导大模型”的顽疾，在不装向量库的前提下节省 `75%` 记忆 Token** ➔ 选 **[`RooAGI/Membrick`](https://github.com/RooAGI/Membrick)（`★ 386`，`9 forks`，`Apache-2.0`）**。
   - **通俗原理**：当周一文档写“网关重试 5 次”、周五改成“2 次”时，普通 RAG 会把 5 和 2 一起塞给模型猜；`Membrick` 明确将 `2` 标为**当前生效真值（Current Answer）**、将 `5` 归档为历史，跨 Claude Code、Codex、Gemini CLI 等 8 大马具零配置共享。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源内网 ADO、本地代码图谱、按需契约与真值记忆四件套（Path C）vs 云厂商官方组合（Azure DevOps Services + 官方 `microsoft/azure-devops-mcp` + GitHub Copilot，Path B）vs 手写内网 TFS 脚本 + 全仓盲搜（Path A）怎么选？

- **四层开源政企内网 DevOps 与零盲搜编码架构（Path C）**：
  1. **内网/云端 Azure DevOps 受控接入层 ➔ `Tiberriver256/mcp-server-azure-devops`**：通过 `entra-obo` 或 PAT 连接 ADO Server 2019–2022 / ADO Services，按场景裁剪 `boards / pr-review / ci-debug` 工具集并开启 `--read-only` 保护。
  2. **时序真值演进记忆层 ➔ `RooAGI/Membrick`**：跨 8 大编码智能体同步最新有效架构决议（剔除过期文档干扰，省 `75%` Token）。
  3. **28 语言本地静态图谱与模式检查层 ➔ `Cranot/roam-code`**：默认挂载 `core` 17 个精选 MCP 工具，提供本地零 Token 依赖追踪与算法优化建议。
  4. **按需契约加载与可审 PR 交付层 ➔ `aimpact-inc/repo-harness`**：加载 `~12 KB` 根上下文与 `~1 KB` 局部契约，在完结时生成含已执行检查、残余风险与回滚指南的标准 PR。
- **何时选云厂商官方组合（Path B）？**
  - 若企业已 100% 迁移至云端 Azure DevOps Services，且仅需在开发者本机通过 `stdio` 调用官方标准工具，首选 **Azure DevOps Services + 官方 `microsoft/azure-devops-mcp`**（40 人团队月均 TCO 约 `$2,400.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当企业运行着**内网 Azure DevOps Server 2019/2020/2022、需要多用户共享 Streamable HTTP `entra-obo` 网关、且希望通过本地 28 语言代码图谱、按需 1KB 契约与当前真值记忆砍掉 `75%` 上下文浪费**时，Path C 可将 40 人团队月度总成本从手写脚本与全仓盲搜（Path A）的 `$9,400.00/月` 降至 **`$290.00/月`**（净省 **`$9,110.00/月`**，降幅 **`96.91%`**）。

### Q2：如何将这四个项目串联成企业内网“ADO 工单拉取 ➔ 图谱分析 ➔ 契约编码 ➔ 可审 PR 交付”闭环？

1. **第一步：用 `mcp-server-azure-devops` (`init` + `doctor`) 打通内网 ADO 工单与 CI**：
   - 运行 `npx -y @tiberriver256/mcp-server-azure-devops init` 自动探测 Git 远端并生成 `ado-mcp.env`（密钥不落盘进客户端 JSON），按角色启用 `--toolsets boards,pr-review,ci-debug`。
2. **第二步：用 `Membrick` 与 `roam-code` 构建零过期、零盲搜本地上下文**：
   - 编码智能体接单后，先从 `Membrick` 拉取当前最新生效的架构决策（自动过滤被废止的历史设定），再调用 `roam-code` 的 `core` 预设（17 工具）定位受影响的函数调用链与必跑检查项。
3. **第三步：在 `repo-harness` 约束下按 1KB 局部契约修改并提交证据 PR**：
   - `repo-harness` 仅注入被修改模块对应的 `~1 KB` Capability Contract，驱动 Claude / Codex / Pi 完成开发与静态检查，最后输出包含“变更文件、实跑检查结果、残余风险与一键回滚方案”的 PR。

### Q3：企业生产落地这四个项目有哪些红线与避坑指南？

- **架构师避坑红线**：
  1. **`roam-code` 务必默认启用 `core` 17 工具预设而非一次性全开 259 工具**：`Cranot/roam-code` 全量包含 259 个 MCP 工具，若一次性全部注入大模型系统提示词会严重挤占上下文窗口；生产中应默认使用官方精选的 `17` 工具 `core` 预设，仅在专项重构时按需挂载扩展命令。
  2. **多用户共享部署 `mcp-server-azure-devops` 必须使用 `entra-obo` 并开启 `--read-only` 默认策略**：在企业内部作为 Streamable HTTP 服务共享部署时，切勿共用同一个高权限个人 PAT；必须配置 Microsoft Entra On-Behalf-Of（`entra-obo`）实现员工级权限透传，并对排障类 Agent 强制追加 `--read-only` 参数。
  3. **确保运行环境满足 `Node.js >= 24.0.0` 与 `Bun >= 1.4.0`**：`Tiberriver256/mcp-server-azure-devops` 要求 `Node.js >= 24.0.0`，`aimpact-inc/repo-harness` 要求 `Bun >= 1.4.0`；在企业标准化开发镜像中应预先封装好对应运行时并跑通 `doctor` 自检。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 12 (R1032) Roam-Code + Repo-Harness + ADO-MCP + Membrick Architecture](../../../assets/github-ai-radar-2026-12-06-r12-r1032-roamcode-repoharness-adomcp-membrick.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业 28 语言代码图谱、1KB 契约马具、内网 Azure DevOps MCP 与真值记忆选型"] --> B{"当前企业研发流水线的核心痛点是什么？"}
    B -- "纯云端 Azure DevOps Services 本机单人 stdio 轻量使用" --> C["选用微软官方云端 MCP<br/>(microsoft/azure-devops-mcp + Azure DevOps Services)"]
    B -- "需兼容内网 ADO Server 2019-2022 (/tfs)、entra-obo 多用户网关与 --read-only 锁死" --> D["选用 Tiberriver256/mcp-server-azure-devops<br/>(MIT · ★407 · 144 Forks · 13 工具集 77 工具 + 内网/云端双模)"]
    B -- "Agent 每轮重复 grep 全仓且缺本地跨语言依赖与算法优化检查" --> E["选用 Cranot/roam-code<br/>(Apache-2.0 · ★517 · 28 语言本地代码图谱 · 288 命令 / 17 核心 MCP 工具)"]
    B -- "跨会话上下文丢失、PR 缺乏验证证据与回滚方案" --> F["选用 aimpact-inc/repo-harness<br/>(MIT · ★436 · ~12KB 根上下文 + ~1KB 按需契约 + 可审证据 PR)"]
    B -- "项目架构决策改版后旧文档仍被检索出来误导模型" --> G["选用 RooAGI/Membrick<br/>(Apache-2.0 · ★386 · 省 75% Token · 区分当前真值 vs 历史归档)"]
```

### 3.2 企业端到端内网 ADO 接入、真值记忆、28 语言图谱与契约 PR 参考架构图

```mermaid
flowchart LR
    subgraph ADO["1. 内网/云端 Azure DevOps 网关层"]
        AD["Tiberriver256/mcp-server-azure-devops (MIT · ★407)<br/>ADO Server 2019-2022 & Cloud · entra-obo · 77 工具 / --read-only"]
    end

    subgraph TruthGraph["2. 当前真值记忆与 28 语言代码图谱层"]
        AD --> MB["RooAGI/Membrick (Apache-2.0 · ★386)<br/>省 75% Token · 当前有效真值 vs 历史决策归档"]
        AD --> RC["Cranot/roam-code (Apache-2.0 · ★517)<br/>28 语言本地依赖图谱 · core 17 MCP 工具 · 零源码外传"]
    end

    subgraph Harness["3. 按需契约与可审证据 PR 交付层"]
        MB --> RH["aimpact-inc/repo-harness (MIT · ★436)<br/>~12KB 根上下文 + ~1KB 局部契约 · 附带实跑检查/残余风险/回滚 PR"]
        RC --> RH
    end
```

### 3.3 内网 ADO 领单、Membrick 真值召回、Roam 依赖分析与 Repo-Harness 交付时序图

```mermaid
sequenceDiagram
    participant Eng as 企业架构师 / 评审人
    participant ADO as Tiberriver256/mcp-server-azure-devops
    participant Brick as RooAGI/Membrick (Current-Truth Memory)
    participant Roam as Cranot/roam-code (28-Lang Code Map)
    participant RepoH as aimpact-inc/repo-harness (Issue-to-PR Harness)

    Eng->>ADO: 1. 通过 entra-obo 鉴权从内网 ADO Server 2022 拉取工单与 CI 报错
    ADO->>RepoH: 2. 初始化跨会话任务，加载 ~12 KB 稳定根上下文
    RepoH->>Brick: 3. 检索当前生效架构真值 (自动过滤已废弃的历史重试/超时参数，省 75% Token)
    RepoH->>Roam: 4. 调用 core 预设 17 个本地 MCP 工具分析 28 语言调用链与静态检查项
    RepoH->>RepoH: 5. 仅按需加载被修改文件的 ~1 KB Capability Contract 完成代码修改与实测
    RepoH-->>ADO: 6. 提交附带“变更文件 + 已执行检查 + 残余风险 + 回滚步骤”的可审 PR
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `Cranot/roam-code` (`★ 517`) | `aimpact-inc/repo-harness` (`★ 436`) | `Tiberriver256/mcp-server-azure-devops` (`★ 407`) | `RooAGI/Membrick` (`★ 386`) | 微软官方云端组合（`microsoft/azure-devops-mcp` + Copilot） | 手写内网 TFS 脚本 + 全仓盲搜（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 28 语言本地静态代码图谱与模式检查 CLI/MCP | 基于 `~12KB` 根上下文与 `~1KB` 局部契约的 PR 交付马具 | 支持内网 ADO Server 2019–2022 与 `entra-obo` 的 77 工具 MCP | 区分“当前真值 vs 已废弃历史”的零数据库本地记忆层 | 面向云端 Azure DevOps Services 的官方 MCP 连接器 | 临时编写 REST 脚本 + 每轮全仓 `grep` + 静态文档检索 |
| **核心量化亮点** | **`28` 语言、`288` 命令、`259` MCP 工具（默认精选 `17` 个）** | **`~12 KB` 根索引 + `~1 KB` 局部契约；强制分离执行与验收** | **`144 forks`；`13` 工具集 `77` 工具 + `--read-only` + `entra-obo`** | **省 `75%` Token；支持 8 大马具，零向量库/服务器配置** | 官方维护、与云端 ADO Services 原生对齐 | 不支持老版本内网 TFS/ADO Server，过期文档频繁误导模型 |
| **适用场景** | 跨语言大型单体/微服务依赖影响面分析与本地静态检查 | 跨多会话、多机器将复杂 Issue 转化为几分钟可审完的高质量 PR | 政企/金融内网 ADO Server 2019–2022 接入与多用户只读排障 | 架构决策与配置频繁迭代、需严防旧文档污染的长期演进项目 | 纯云端 Azure DevOps Services 标准敏捷团队 | 极小规模无历史包袱的单文件脚本开发 |
| **开源协议** | `Apache-2.0` | `MIT` | `MIT` | `Apache-2.0` | `MIT` / 商业云服务 | 内部维护脚本 |
| **月度 TCO（40 人团队）** | **四件套合建仅 `$290.00/月`**（`$58.00` 内部网关/CI + `2.32h` 维护） | 同左（省去每轮重复全仓 grep Token） | 同左（免除内网 TFS 商业插件采购费） | 同左（省 `75%` 记忆 Token 且零数据库运维） | **`$2,400.00/月`**（`$1,620.00` 云席位 + `7.8h` 运维） | **`$9,400.00/月`**（`$5,200.00` 盲搜 Token/工具费 + `42.0h` 过期配置返工） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：`Cranot/roam-code`（`★ 517`、`50 forks`、`Apache-2.0`）、`aimpact-inc/repo-harness`（`★ 436`、`36 forks`、`MIT`）、`Tiberriver256/mcp-server-azure-devops`（`★ 407`、`144 forks`、`MIT`）与 `RooAGI/Membrick`（`★ 386`、`9 forks`、`Apache-2.0`）元数据与 README 架构特性均通过 GitHub REST API 实测核验；由于四者来自 GitHub Search API 生态池，其 `stars_today` 严格标注为 **`not_measured`**。
> - **上游公开报告指标（`anonymized_reported`, `independently_reproduced=false`）**：`Cranot/roam-code` 的 `288` 命令 / `259` MCP 工具（`17` 核心预设）/ `28` 语言、`aimpact-inc/repo-harness` 的 `~12 KB` 根上下文与 `~1 KB` 局部契约、`Tiberriver256/mcp-server-azure-devops` 的 `13` 工具集 `77` 工具、以及 `RooAGI/Membrick` 的 **`75%` Token 节省**均引自上游官方文档。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **40 人企业内网 ADO 研发、代码图谱分析与 PR 治理团队**（全载工程时薪 `$100.00/h`）月度 TCO 由闭合方程计算并由 `tests/radar-integration.cjs` 自动核验：

| 方案路径 | 月度代码分析订阅与全仓重复盲搜 Token 费 | 月度过期文档踩坑、内网 ADO 手工同步与无证据 PR 返工工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：商业代码分析 SaaS + 每轮全仓盲搜 + 过期文档返工** | `$5,200.00` | `42.0h` | `$4,200.00` | **`$9,400.00`** | `$112,800.00` | 基准 (`0.00%`) |
| **Path B：云端官方方案 (`Azure DevOps Services + 官方 MCP`)** | `$1,620.00` | `7.8h` | `$780.00` | **`$2,400.00`** | `$28,800.00` | `-$7,000.00/月` (`-74.47%`) |
| **Path C：开源四件套 (`roam-code` + `repo-harness` + `ado-mcp` + `Membrick`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,110.00/月` (`-96.91%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【`mcp-server-azure-devops` 工具集按需裁剪与 `--read-only`】** 在接入内网 Azure DevOps Server 2019–2022 时，是否使用 `--toolsets`（如 `pr-review,ci-debug`）替代全量 77 工具暴露，并对诊断 Agent 开启 `--read-only` 故障关闭保护？
- [ ] **【`roam-code` 默认 `core` 17 工具预设】** 是否确认团队 MCP 配置默认挂载 `Cranot/roam-code` 的 `17` 工具 `core` 预设，并通过 Git Hook 在代码提交后增量刷新 `roam index`？
- [ ] **【`repo-harness` PR 四要素强制门禁】** 在 CI 中检查由 `aimpact-inc/repo-harness` 提交的 PR 是否完整包含“变更文件列表、已执行检查结果、残余风险评估与回滚方案”？
- [ ] **【`Membrick` 架构决策真值更新规范】** 当团队修改核心配置或接口契约时，是否同步更新 `RooAGI/Membrick` 以确保旧数值被标记为历史归档而非当前真值？
- [ ] **【全栈 `MIT / Apache-2.0` 商业合规】** 本轮四件套均为 `MIT` 或 `Apache-2.0` 宽松协议，可直接在企业内网与商业软件中无限制部署。

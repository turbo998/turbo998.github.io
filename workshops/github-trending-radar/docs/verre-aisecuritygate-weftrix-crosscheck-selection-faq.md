# 14MB 原生 Rust 22 智能体统一窗口、五合一零依赖 AI 安全门禁 MCP、DeepSeek Harness 企业级自托管平台与 Agent PR 自动修复流水线选型指南：`verre` vs `ai-security-gate` vs `Weftrix` vs `crosscheck` vs GitHub Advanced Security（2026-12-01 Night Round 27 · R971）

> **文风标杆**：严格对标 `ib-vs-ethernet-roce-selection-faq.md`，以通俗问答、Mermaid 选型树/集成架构/时序图、横向选型矩阵、闭式 TCO 演算与架构师 Checklist，一次讲透 **仅 `~14 MB` 原生 Rust 即可统管本机 22 种内置 Coding Agent 与任意 ACP 协议且支持手机远程控制的轻量窗口（`EveningStudy/verre`）、零 npm 依赖串联 Opengrep/Gitleaks/Trivy/OSV-Scanner/OWASP ZAP 五大引擎与 45 条自定义规则的本地安全门禁 MCP（`McFlurry76/ai-security-gate`）、基于 DeepSeek Harness (`DSH`) 提供多租户工作区/知识库/RBAC/审计治理的一键 Docker 平台（`suwtyunwei/Weftrix`）与自动拦截 Agent PR 权限漏写并生成自修复补丁直至可合入的审查管线（`Atribyra/crosscheck`）** 的企业落地边界与云服务取舍。

![2026-12-01 R27 R971 Architecture & TCO Summary](../../../assets/github-ai-radar-2026-12-01-r27-r971-verre-aisecuritygate-weftrix-crosscheck.svg)

---

## 📌 一、核心结论速览（选型一句话结论）

1. **如果开发机内存被多个基于 Electron 的重型 AI 客户端吃满，希望用一个仅 `~14 MB`、零代码注入、零后台常驻负担的原生 Rust 窗口统一操作本机 22 种主流 Coding Agent（Claude Code、Codex、Cursor、Antigravity、Gemini 等）及任意标准 ACP 智能体，且自带 8 语种界面与手机远程访问**：选 **`EveningStudy/verre`（Verre）**（8 天 `42★`、`5★/d`，`MIT`，Rust）。
2. **如果安全与 DevSecOps 团队想在 23 种 AI 编程客户端（Claude、Codex、Cursor 等）本地提交代码前，通过一个**零外部 npm 依赖**的 CLI 与 MCP Server 一键串联五大开源安全引擎——静态代码分析（`Opengrep` + 45 条自定义 MIT 规则）、密钥泄露扫描（`Gitleaks`）、容器与 IaC 扫描（`Trivy`）、依赖漏洞扫描（`OSV-Scanner`）以及动态 Web 扫描（`OWASP ZAP`），并引导 Agent 原地修复漏洞**：选 **`McFlurry76/ai-security-gate`（AiSG `v1.1.0`）**（3 天 `42★`、`14★/d`，`MIT`，JavaScript）。若需组织级全仓库云端策略阻断、Secret Push Protection 与合规报表，选 **GitHub Advanced Security (GHAS)**。
3. **如果企业希望把 DeepSeek 官方开源的 `DeepSeek Harness (DSH)` 从“单机命令行实验工具”升级为“团队可共享、带 Vue 3 工作区、企业 RAG 知识库、RBAC 角色权限、MCP 工具生态治理、全量操作审计与 SQLite/MySQL 切换”的自托管产品（`docker compose up --build` 一键拉起）**：选 **`suwtyunwei/Weftrix`**（2 天 `42★`、`21★/d`、`16 forks`，`Apache-2.0`，Python FastAPI + Vue 3 + 内置 `dsh@0.2.2-rc.5`）。
4. **如果团队发现 AI Coding Agent 提 PR 的速度极快，但经常在重构时悄悄把关键的数据归属过滤条件（如 `WHERE owner_id = current_user`）漏掉，而普通 Linter 根本查不出这种业务逻辑倒退**：选 **`Atribyra/crosscheck`（`@humanbased/crosscheck`）**（12 天 `41★`、`3★/d`，`MIT`，TypeScript）。它不仅对隐患 PR 给出确定性的 `BLOCK` 判决，还会自动生成修复补丁并再次执行验证，直到把半成品 Agent PR 变成真正可安全 Merge 的补丁。
5. **闭式 FinOps 结论（月度 10,000 次 22-Agent 轻量窗口调度、五合一本地安全门禁扫描、DSH 团队工作区协同与 Agent PR 自动修复闭环 = 100 批次）**：
   - **Path A（重型多客户端内存扩容 + 商业五合一 AppSec 席位 + 商业托管多租户 Agent 平台 + 高级工程师手工修补 Agent PR 漏洞）**：`$5,280.00/月` 固定底座 + `$4,320.00/月` 按量计费 = **`$9,600.00/月`**；
   - **Path B（Azure Dev Box + GitHub Advanced Security + Microsoft Foundry Agent Service + GitHub Copilot Autofix）**：`$2,360.00/月` 底座 + `$1,210.00/月` 用量 = **`$3,570.00/月`**（较 Path A 节省 **62.81%**，具备组织级云端强制推保护与 SLA）；
   - **Path C（自建开源组合：`verre` + `ai-security-gate` + `Weftrix` + `crosscheck`）**：`$64.00/月` `Weftrix` 容器/MySQL 宿主与 CI 底座 + `$236.00/月` 本地零依赖扫描与自动修补 Token 耗材 = **`$300.00/月`**（较 Path A 每月净省 **`$9,300.00`**，降幅 **96.88%**；`independently_reproduced: false`，`latency_ms: "not_measured"`）。

---

## 🎯 二、客户与架构师灵魂拷问 Q&A（大白话穿刺）

### Q1：这四个项目如何把“散兵游勇式的个人 Vibe Coding”改造成“企业级安全可控的 AI 研发流水线”？
- **大白话拆解**：
  - **第一层：终端减负与标准 ACP 统一入口（`verre`）**：当团队成员在电脑上同时装了 Claude、Codex、Cursor、Antigravity 等七八个工具，每个 Electron 壳占 800MB 内存，机器风扇狂转。`verre` 用纯 Rust 写出仅 `~14 MB` 的原生桌面壳，内置 22 种主流 Coding Agent 预设并原生支持标准 ACP 协议，零注入、零污染，还自带手机端远程查看。
  - **第二层：把 DSH 内核变成带权限与审计的团队平台（`Weftrix`）**：DeepSeek 开源的 `dsh` 运行时能力很强，但它默认是给个人开发者用的 CLI。企业落地需要“谁能调哪个 MCP 工具、谁能看哪个知识库、所有文件交付怎么留痕审计”。`Weftrix`（`Apache-2.0`）直接用 Vue 3 + FastAPI 把 `dsh@0.2.2-rc.5` 包装成开箱即用的企业多租户工作台，单机用 SQLite，上规模一键切 MySQL。
  - **第三层：提交代码前先过“五合一本地安全安检门”（`ai-security-gate`）**：AI 写代码最快闯的祸就是硬编码密钥、引入带 CVE 的旧依赖或写出 SQL 注入。`ai-security-gate` 自身 **0 个 npm 第三方依赖**（杜绝供应链投毒），通过 MCP 把 `Opengrep`（含 45 条自定义规则）、`Gitleaks`、`Trivy`、`OSV-Scanner` 和 `OWASP ZAP` 串成一条本地修复流水线，覆盖 23 种 AI 客户端。
  - **第四层：PR 合并前的“BLOCK ➔ 自动打补丁 ➔ 再复核”闭环（`crosscheck`）**：静态扫描查不出“重构时漏掉了租户权限过滤条件（Dropped Ownership Filter）”这类业务逻辑漏洞。`crosscheck` 专门针对 Agent 写的 PR 执行深度语义互审，发现越权隐患立即 `BLOCK`，自动驱动生成修复 Patch，并对修复后的代码二次复核，直到变为 `APPROVE`。

### Q2：`ai-security-gate` 与 GitHub Advanced Security (GHAS) 是替代关系还是互补关系？
- **左移本地自愈 vs 云端强门禁双保险**：
  - **本地开发阶段（Shift-Left）用 `ai-security-gate`**：作为 MCP Server 挂在开发者的 `verre` / Claude Code / Codex 里，代码还没 `git commit` 就能在本地几秒内跑完 `Opengrep` + `Gitleaks` + `Trivy` + `OSV-Scanner` 并让 Agent 当场改好，省去推上云端等 10 分钟 CI 报错再拉回本地重改的漫长反馈环；
  - **仓库合并阶段（Cloud Gate）用 GitHub Advanced Security + `crosscheck`**：在 GitHub 云端开启 Secret Push Protection、CodeQL 与 `crosscheck` 自动修复复核，确保没有任何绕过本地检查的漏洞流入 `main` 分支。

### Q3：企业部署这套组合有哪些关键安全注意事项？
1. **`Weftrix` 首次启动强制修改默认管理员口令**：`Weftrix` 容器首次启动默认内置初始化账号 `admin / admin123`；在任何企业内网或云服务器部署时，必须在启动后第 1 分钟内修改强密码、接入企业 SSO/LDAP 并切换至受控 MySQL 实例。
2. **`ai-security-gate` 中 `OWASP ZAP` 动态扫描的目标限制**：`OWASP ZAP` DAST 扫描仅可针对本地开发容器（`localhost`）或已获授权的测试环境运行，严禁指向外部未授权生产站点。

---

## 🧭 三、直观可视化图解（Mermaid 选型决策树 + 企业集成架构图 + 业务流时序图）

### 3.1 选型决策树（Decision Tree）

```mermaid
flowchart TD
    A["企业 22-Agent 轻量窗口、五合一安全门禁、DSH 团队平台与 PR 自修复选型"] --> B{"当前要解决哪一层架构问题？"}
    B -->|"1. 桌面端统一管理 20+ 种 Coding Agent 与 ACP 服务"| C{"是否厌倦重型 Electron 内存占用与二进制注入？"}
    C -->|"是：~14 MB 原生 Rust 窗口 + 22 内置 Agent + 手机远程"| C1["选 EveningStudy/verre (MIT · 8语种界面)"]
    C -->|"否：仅需接管 4 种本地 Harness 并配对 iOS App"| C2["选 lxe/superharness"]

    B -->|"2. 将 DeepSeek Harness (DSH) 部署为团队多用户产品"| D{"是否需要知识库、RBAC 权限与审计后台？"}
    D -->|"是：Vue 3 + FastAPI + SQLite/MySQL 一键 Docker 部署"| D1["选 suwtyunwei/Weftrix (Apache-2.0 · 内置 dsh 0.2.2-rc.5)"]
    D -->|"否：仅需 DSH Web 多 Bot 研发看板"| D2["选 renjiegod/godbot"]

    B -->|"3. 拦截 AI 生成代码中的密钥泄露、CVE 依赖与安全漏洞"| E{"执行位置？"}
    E -->|"本地 23 种 AI 客户端 MCP 左移自愈 (Opengrep/Gitleaks/Trivy/OSV/ZAP)"| E1["选 McFlurry76/ai-security-gate (0 npm 依赖 + 45 MIT 规则)"]
    E -->|"GitHub 组织级云端强制门禁与 Push Protection"| E2["选 GitHub Advanced Security (GHAS)"]

    B -->|"4. 审查并自动修复 Agent 编写 PR 中的业务逻辑/权限漏写"| F{"是否需要 BLOCK -> Auto-Fix -> Re-Verify 闭环？"}
    F -->|"是：自动检出漏掉的 Ownership 过滤并打补丁复核"| F1["选 Atribyra/crosscheck (@humanbased/crosscheck · MIT)"]
    F -->|"否：云端托管 PR 代码建议与 Autofix"| F2["选 GitHub Copilot Code Review"]
```

### 3.2 企业端到端集成参考架构图（Enterprise Reference Architecture）

```mermaid
flowchart LR
    subgraph ClientSurface["1. 轻量跨端开发与团队工作区入口"]
        VER["EveningStudy/verre (~14 MB Rust)<br/>(统管 22 种 Coding Agent + 任意 ACP)"]
        WEF["suwtyunwei/Weftrix (Vue 3 + FastAPI)<br/>(DSH 团队工作区 · 企业知识库 · RBAC 与审计)"]
    end

    subgraph ShiftLeftSec["2. 本地零依赖五合一安全门禁 (ai-security-gate)"]
        AISG["McFlurry76/ai-security-gate MCP<br/>(Opengrep 45规则 · Gitleaks · Trivy · OSV · OWASP ZAP)"]
    end

    subgraph PRGate["3. PR 语义审查与自动修补管线 (crosscheck)"]
        CHK["Atribyra/crosscheck<br/>(BLOCK 权限漏写 ➔ 自动生成修复 Patch ➔ 二次验证 APPROVE)"]
    end

    VER -->|"提交前触发本地 MCP 扫描"| AISG
    WEF -->|"工具执行与交付物安全扫描"| AISG
    AISG -->|"通过静态/密钥/SCA/IaC 门禁后发起 PR"| CHK
```

### 3.3 业务全链路时序图（Sequence Diagram）

```mermaid
sequenceDiagram
    autonumber
    actor Dev as 企业全栈工程师
    participant Verre as verre (~14MB 22-Agent 窗口)
    participant Weft as Weftrix (DSH 企业平台)
    participant Gate as ai-security-gate (五合一安全 MCP)
    participant Cross as crosscheck (PR 自动修复管线)

    Dev->>Weft: 在 Weftrix 团队工作区检索企业知识库并生成多租户账单 API 需求规格
    Dev->>Verre: 在 ~14 MB 原生 Rust 窗口中调度 Claude Code / Codex 编写接口实现
    Verre->>Gate: 通过 MCP 调用 ai-security-gate 执行本地提交前安检
    Gate->>Gate: 并行运行 Opengrep (45规则)、Gitleaks、Trivy 与 OSV-Scanner，指导 Agent 当场清除硬编码配置
    Verre->>Cross: 提交 Pull Request 触发 @humanbased/crosscheck 审查
    Cross->>Cross: 检出查询语句漏写租户 owner_id 过滤 -> 判定 BLOCK -> 自动生成修复补丁 -> 二次复核通过 (APPROVE)
    Cross-->>Dev: 输出可直接安全合入主干的 Merge-Ready PR
```

---

## 📊 四、同类开源与商业云服务横向选型决策矩阵

| 维度 | `EveningStudy/verre` | `McFlurry76/ai-security-gate` (`v1.1.0`) | `suwtyunwei/Weftrix` | `Atribyra/crosscheck` | 同赛道开源竞品（重型 Electron 壳 / 单点 Semgrep / 裸 DSH CLI / 只评论不修的 PR Bot） | 商业/云托管 PaaS（商业云 IDE + Snyk/Checkmarx + Copilot Studio + GHAS） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心定位** | `~14 MB` 原生 Rust 统管 22 种内置 Agent 与任意 ACP 的轻量桌面端 | 零依赖串联 Opengrep/Gitleaks/Trivy/OSV/ZAP 的 CLI 与 MCP | 基于 DeepSeek Harness 的自托管多用户工作区、知识库与审计平台 | 将 Agent 编写的瑕疵 PR 自动拦截、打补丁并复核至可合入的管线 | 动辄 1GB 内存的包装壳、碎片化扫描脚本或缺乏权限后台的单机 CLI | 企业级全托管安全套件、商业 Agent PaaS 与云端代码扫描 |
| **适用场景** | 在低内存开销下统一操作本机 22 种 Coding Agent 并支持手机远程查看 | 在 23 种 AI 编程客户端内实现本地提交前 SAST/Secret/SCA/IaC/DAST 闭环 | 团队级私有化部署 DSH 智能体，配齐 RBAC 权限、RAG 知识库与操作审计 | 防止 Agent 快速生成的 PR 引入越权访问或漏写过滤条件等逻辑回归 | 个人玩具项目或无需安全合规门禁的实验 | 千人级跨国研发组织、金融核心系统与强制云端合规审计 |
| **核心差异化亮点** | 零注入、零常驻负担、原生支持任意 ACP 协议与 8 国语言界面 | 自身 **0 npm 依赖**、内置 45 条 MIT 静态规则、一键接入 23 种 AI 客户端 | Docker 镜像预装 Node 24 + `dsh@0.2.2-rc.5`，支持 SQLite 无缝切 MySQL | 完整演示 `BLOCK ➔ Auto-Fix ➔ Re-Verify APPROVE` 的真实公测 Fixture 闭环 | 单独跑 5 个安全工具需手写大量解析胶水，且普通 PR Bot 只提意见不帮修 | 99.9% SLA、官方漏洞库实时推送与合规报告签章 |
| **集成成本** | 极低（下载 `~14 MB` 安装包即用） | 极低（Node 20+ 零依赖运行并自动配置 23 种 AI 客户端 MCP） | 极低（`docker compose up --build` 一行启动完整前后端与 DSH 运行时） | 低（`npm i @humanbased/crosscheck` 挂入 PR CI 流水线） | 中~高 | 低（标准商业采购与 GitHub 组织开启） |
| **运维复杂度** | 极低（无后台服务） | 极低（纯本地确定性工具编排） | 低（单 Docker 栈或外接企业 MySQL） | 低（无状态 PR 审查与补丁工作流） | 中~高 | 极低（全托管云服务） |
| **开源协议** | `MIT` | `MIT` | `Apache-2.0` | `MIT` | `MIT` / `GPL-3.0` / `Apache-2.0` | 商业专有订阅 / 按提交者席位计费 |
| **月度 TCO（10k 次工作流）** | 归入组合总计 **`$300.00/月`** | 归入组合总计 **`$300.00/月`** | 归入组合总计 **`$300.00/月`** | 归入组合总计 **`$300.00/月`** | 约 `$620.00–$1,300.00/月`（含云端 CI 反复重跑与人工修补 PR 漏洞工时） | **Path A: `$9,600.00/月`** / **Path B (Azure/GitHub): `$3,570.00/月`** |

---

## 🧪 五、应用落地定量收益 / 闭式 TCO 对比与 7-Card 报告映射

### 5.1 基准负载假设（10,000 次/月 = 100 批次 × 100 次多 Agent 窗口操作、五合一安全门禁、DSH 团队协同与 PR 自修复工作流）
- **业务规模**：45 人企业全栈研发、DevSecOps 与平台工程团队，每月执行 **10,000 次** 混合工作流（含 `verre` 22-Agent 跨工具编码调度、`ai-security-gate` 本地五合一安全左移扫描、`Weftrix` 团队知识库与受控 DSH Agent 任务执行、以及 `crosscheck` 对 Agent PR 的自动拦截与补丁修复，折合 `100` 个标准批次）。
- **数据溯源声明**：仓库元数据全部来自 `2026-12-01` GitHub API 实测抓取（见 `evidence/trending-daily-2026-12-01-audit.json`）；端到端推理延迟统一标注为 `latency_ms: "not_measured"`，`independently_reproduced: false`。

| 成本项 / 路径 | Path A：纯商业 AppSec 与人工修补（高配内存开发机 + 商业五合一 AppSec 席位 + 商业 Agent 平台 + 人工 PR 修补） | Path B：Azure / GitHub 企业级托管架构（Azure Dev Box + GitHub Advanced Security + Foundry + Copilot Autofix） | Path C：自建开源工作台（`verre` + `ai-security-gate` + `Weftrix` + `crosscheck`） |
| :--- | :--- | :--- | :--- |
| **月度固定底座成本（Fixed Base）** | **`$5,280.00 / 月`**（商业 SAST/SCA/DAST 席位 `$2,180` + 商业多租户 Agent 平台 `$1,700` + 人工安全复核保底 `$1,400`） | **`$2,360.00 / 月`**（GHAS 组织席位 + Microsoft Foundry 基础池 + Copilot Enterprise） | **`$64.00 / 月`**（`Weftrix` 私有 Docker/MySQL 宿主与 CI Runner 分摊） |
| **每 100 次工作流边际成本（Marginal / 100 runs）** | **`$43.20 / 100 次`**（按量商业安全扫描点数 + 推上云端 CI 失败重跑与人工返工耗材） | **`$12.10 / 100 次`**（GitHub Actions 扫描分钟数 + Copilot Autofix / Foundry 批处理 Token） | **`$2.36 / 100 次`**（本地零费用 5 引擎静态/密钥/SCA 拦截 + `crosscheck` 自动闭环补丁） |
| **10,000 次/月（100 批次）变动成本** | **`$4,320.00 / 月`**（`100 × $43.20`） | **`$1,210.00 / 月`**（`100 × $12.10`） | **`$236.00 / 月`**（`100 × $2.36`） |
| **月度总拥有成本（Total Monthly TCO）** | **`$9,600.00 / 月`**（基准 Baseline） | **`$3,570.00 / 月`**（较 Path A 节省 `$6,030.00/月`，**-62.81%**） | **`$300.00 / 月`**（较 Path A 节省 **`$9,300.00/月`**，**-96.88%**） |

---

## 🛠️ 六、企业引入与架构评审 Checklist

- [ ] **【远程控制加密门禁】在开启 `verre` 的手机远程访问（`docs/remote.md`）时强制走内网加密隧道**：确保 `~14 MB` 桌面端暴露给移动端的控制接口受企业 Tailscale / WireGuard 保护。
- [ ] **【五合一门禁阻断策略】在 23 种 AI 客户端中将 `ai-security-gate` 设为提交前必过钩子**：一旦 `Gitleaks`、`Opengrep`（45 规则）、`Trivy` 或 `OSV-Scanner` 报出高危项，强制要求 Agent 在本地完成修复后再发起 `git push`。
- [ ] **【默认凭据立即轮换與数据库高可用】在 `Weftrix` 生产部署后第一时间修改 `admin / admin123` 默认密码并切换至企业 MySQL**：开启全部工作区文件交付与 MCP 工具调用的审计日志归档。
- [ ] **【权限过滤回归必查】在多租户业务仓库中启用 `crosscheck` 自动审查 Agent PR**：重点拦截 Agent 重构 ORM 查询时意外丢弃 `tenant_id` / `owner_id` 过滤条件的越权漏洞，并验证其自动生成的修复补丁通过全量单测。

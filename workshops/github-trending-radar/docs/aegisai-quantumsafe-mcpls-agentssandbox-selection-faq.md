# 欧盟 AI 法案合规与 LLM Guard 治理平台（`SdSarthak/AegisAI`）、零破坏迁移 FIPS 203/204/205 后量子密码学 Skill（`DrCintas/quantum-safe`）、将 LSP 编译器诊断转为 31 个 MCP 工具的 Rust 桥（`bug-ops/mcpls`）与宿主机注入密钥的每项目专属 MicroVM 沙箱（`inoio/agents-sandbox`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 2026-12-06 Night Round 31 / 累计第 1,051 轮 `R1051`）
> **覆盖项目**：[`SdSarthak/AegisAI`](https://github.com/SdSarthak/AegisAI)（总星 **`★ 102`**、**`391 forks`**、`AGPL-3.0` 徽标、Python `3.11+` + FastAPI + React 18：开源 **AI 治理、风险与合规［AI-GRC］平台**，集齐 **欧盟 AI 法案［EU AI Act］合规评估、LLM Guard 实时防护模块与法规情报 RAG**，支持 Docker 与免费免 Key 的 Ollama 本地部署及 MLflow 追踪）· [`DrCintas/quantum-safe`](https://github.com/DrCintas/quantum-safe)（总星 **`★ 133`**、`22 forks`、`MIT`、Python 标准库零依赖扫描器 + `SKILL.md`：将任意存量代码库无损迁移至 **NIST FIPS 203 / 204 / 205 后量子密码学［混合 `X25519MLKEM768`、`ML-DSA`、`SLH-DSA`］** 的五步法 Agent Skill，自动产出带 `file:line` 审计的 `QUANTUM_SAFE.md` 并写入 `CLAUDE.md`/`AGENTS.md` 防回退规则）· [`bug-ops/mcpls`](https://github.com/bug-ops/mcpls)（总星 **`★ 93`**、`20 forks`、`MIT/Apache-2.0`、Rust `MSRV 1.100`、`crates.io/crates/mcpls`：打通 **MCP 与语言服务器协议［LSP：`rust-analyzer`、`pyright`、`gopls` 等］** 的通用 Rust 桥接器 `v0.11`，将编译器级类型信息、交叉引用、诊断与安全重构暴露为 **31 个标准 MCP 工具**）· [`inoio/agents-sandbox`](https://github.com/inoio/agents-sandbox)（总星 **`★ 93`**、`11 forks`、`GPL-3.0`、Go：面向 Claude Code、Codex、OpenCode 与 Pi 的 **Linux/KVM 与 macOS 每项目专属 `microsandbox` MicroVM 启动器**，自带独立运行时目录并通过**宿主机侧密钥安全注入（Host-Side Secret Injection）**确保沙箱内智能体永远摸不到明文开发私钥）
> **核心场景**：企业在应对欧盟 AI 法案（EU AI Act）监管审计、按照 2027 后量子密码学（PQC）时间表改造存量 RSA/ECDSA 系统、赋予编码 Agent 编译器级精准符号重构能力，以及防止编码 Agent 把本地 `.env` 开发密钥误发到公网时，常面临四大痛点：**① 商业 AI-GRC 合规咨询软件年费数十万美元且法规问答无法私有化；② 工程师手工排查代码库里的传统非对称加密（RSA/ECDH/ECDSA）并改造为混合 `X25519MLKEM768` 极易改坏旧数据兼容性或引发 TLS 握手失败；③ 编码 Agent 靠 `grep` 文本搜索猜代码结构，缺少 LSP 语言服务器的精确类型与引用关系；④ 在宿主机直接跑编码 CLI，一旦模型产生幻觉或遭提示注入就可能把开发环境变量里的密钥泄露到外部 Wiki 或公网**。本文给出四层集成架构、横向选型矩阵与 40 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要一套开源可自托管（支持 Docker 与免 Key Ollama）、集成了欧盟 AI 法案（EU AI Act）风险分级评估、LLM Guard 护栏与法规知识库 RAG 的企业 AI-GRC 合规平台** ➔ 选 **[`SdSarthak/AegisAI`](https://github.com/SdSarthak/AegisAI)（`★ 102`，`391 forks`，`AGPL-3.0`）**。
   - **通俗原理**：基于 FastAPI + React 18 构建，把欧盟 AI 法案条文做成可检索的 RAG 知识库，一边对企业的 AI 系统做合规登记定级，一边提供 LLM Guard 模块与本地 MLflow 评测追踪。
2. **需要让 Claude Code 或任何支持 Agent Skills 的智能体按严谨安全工程师的五步法（清点 ➔ 按“先窃取后解密”风险排序 ➔ 迁移至 FIPS 203/204/205 `X25519MLKEM768`/`ML-DSA`/`SLH-DSA` ➔ 跑向后兼容与真机 TLS 握手验证 ➔ 生成 `QUANTUM_SAFE.md`）无损完成后量子密码学改造** ➔ 选 **[`DrCintas/quantum-safe`](https://github.com/DrCintas/quantum-safe)（`★ 133`，`22 forks`，`MIT`）**。
   - **通俗原理**：自带纯 Python 标准库零依赖扫描器（绝不打印明文密钥），将离散的旧加密调用收敛至具备算法 ID 的加密敏捷（Crypto-Agile）模块，验证新旧数据兼容与报文膨胀限制后，自动把防回退护栏写进 `CLAUDE.md` 与 `AGENTS.md`。
3. **需要通过 31 个标准 MCP 工具把 `rust-analyzer`、`pyright`、`gopls` 等 LSP 语言服务器的编译器级类型推导、精确引用查找、实时诊断与重命名重构直接赋能给 AI 编码客户端** ➔ 选 **[`bug-ops/mcpls`](https://github.com/bug-ops/mcpls)（`★ 93`，`20 forks`，`MIT/Apache-2.0`）**。
   - **通俗原理**：由纯 Rust（`MSRV 1.100`）编写的 `AI Client <--> MCP <--> mcpls <--> LSP` 高速桥接器，支持 HTTP 传输白名单与非信任工作区安全隔离，让 AI 像人类使用 IDE 一样精准理解代码符号而非盲目正则替换。
4. **需要为每个项目与编码 Agent（Claude Code / Codex / OpenCode / Pi）分配独立的 `microsandbox` MicroVM 虚拟机，并通过宿主机侧密钥代注入防止智能体读取或外泄明文开发密钥** ➔ 选 **[`inoio/agents-sandbox`](https://github.com/inoio/agents-sandbox)（`★ 93`，`11 forks`，`GPL-3.0`）**。
   - **通俗原理**：无需全系统安装复杂的虚拟化套件，`agents-sandbox` 在自有数据目录下自动拉起独立 MicroVM（绝不污染全局 `~/.microsandbox`），精准控制暴露给 Agent 的宿主目录与网络，并彻底阻断“迷糊 Agent 把开发密钥发到公开页面”的惨剧。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源 `AegisAI` 合规平台、`quantum-safe` 后量子迁移 Skill、31 工具 `mcpls` 桥接器与 `agents-sandbox` MicroVM 四件套（Path C）vs 云厂商托管方案（Microsoft Purview Compliance Manager + Azure Key Vault Managed HSM + GitHub Codespaces，Path B）vs 商业 GRC 咨询软件 + 人工排查加密算法 + 宿主机裸跑 Agent（Path A）怎么选？

- **四层开源 AI-GRC 法规治理、MicroVM 密钥隔离、LSP 编译器级精准重构与 FIPS 后量子迁移架构（Path C）**：
  1. **EU AI Act 合规评估、LLM Guard 与法规 RAG 治理层 ➔ `SdSarthak/AegisAI`**：统一登记企业 AI 系统合规风险等级，并通过法规 RAG 与 LLM Guard 提供运行期护栏。
  2. **每项目专属 MicroVM 隔离与宿主机侧密钥防泄密层 ➔ `inoio/agents-sandbox`**：将 Claude Code / Codex / OpenCode / Pi 关进独立 `microsandbox` MicroVM，阻断明文开发密钥暴露。
  3. **31 工具 LSP 编译器语义与精准重构 MCP 层 ➔ `bug-ops/mcpls`**：桥接 `rust-analyzer` / `pyright` / `gopls`，为沙箱内 Agent 提供零误判的跨文件引用分析与重构。
  4. **NIST FIPS 203/204/205 后量子密码学（PQC）五步法无损迁移层 ➔ `DrCintas/quantum-safe`**：利用 `mcpls` 精准符号定位与内置零依赖扫描器，将传统 RSA/ECDH/ECDSA 平滑升级为混合 `X25519MLKEM768` 与 `ML-DSA`/`SLH-DSA`。
- **何时选云厂商托管方案（Path B）？**
  - 若企业全部加密密钥均托管在云端硬件加密机（Azure Key Vault Managed HSM）且已采购全套 Microsoft Purview 合规中心，首选 **Purview Compliance Manager + Managed HSM + Codespaces**（40 人团队月均 TCO 约 `$2,400.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当企业需要**零授权费自建 EU AI Act 合规与法规 RAG 平台、用五步法 Skill 自动化完成代码库 FIPS 203/204/205 后量子密码迁移、用 31 个 LSP MCP 工具替代低效 `grep`，并在 Linux/macOS 上用带密钥保护的 MicroVM 隔离每一个编码 Agent** 时，Path C 可将 40 人团队月度总成本从商业咨询与手工改造（Path A）的 `$9,600.00/月` 降至 **`$290.00/月`**（净省 **`$9,310.00/月`**，降幅 **`96.98%`**）。

### Q2：如何将这四个项目串成“合规审计 ➔ 安全沙箱启动 ➔ LSP 精准定位 ➔ 后量子无损迁移”闭环？

1. **第一步：在 `AegisAI` 中完成 AI 系统与加密合规差距评估**：
   - 法务与安全架构师在 Docker/Ollama 部署的 `AegisAI` 中录入待上线系统，利用其 EU AI Act 评估模块与法规 RAG 导出安全整改清单。
2. **第二步：用 `agents-sandbox` 拉起带 `mcpls`（31 个 LSP 工具）的隔离编码环境**：
   - 研发人员通过 `agents-sandbox` 在专属 MicroVM 内启动 Claude Code 或 Codex（开发密钥由宿主机侧安全托管），并挂载 `bug-ops/mcpls` 连接项目对应的 `rust-analyzer`、`pyright` 或 `gopls`。
3. **第三步：触发 `quantum-safe` Skill 执行五步法 FIPS 203/204/205 迁移与验真**：
   - 对 Agent 下达 `"make this quantum-safe"` 指令：先跑纯标准库扫描器定位所有 RSA/ECDSA/X25519 调用点，借助 `mcpls` 的 `GetReferences`/重构工具替换为混合 `X25519MLKEM768` 与 `ML-DSA`/`SLH-DSA` 敏捷加密模块，跑通旧数据兼容测试与真机 TLS 握手检查后输出 `QUANTUM_SAFE.md`。

### Q3：企业生产落地这四个项目有哪些红线与避坑指南？

- **架构师避坑红线**：
  1. **`quantum-safe` 迁移必须采用“混合密钥交换（Hybrid `X25519MLKEM768`）+ 算法 ID 版本化”而非直接硬切**：后量子公钥与签名体积显著大于传统椭圆曲线（如 ML-DSA 签名约数 KB），生产迁移必须通过 `quantum-safe` Skill 的第 4 步（Verify：旧密文向后兼容测试 + 真实 TLS 握手分片/MTU 尺寸检查），严禁在不带算法版本头的情况下直接覆盖存量数据库密文。
  2. **`AegisAI` 生产环境必须配置持久化卷（Persistent Volumes）并保留法务终审**：`SdSarthak/AegisAI` 官方 README 提醒无持久化托管下重启会丢失上传的法规文档；企业内网 Docker 部署必须挂载持久化数据库与文档卷，且 AI-GRC 自动评估结果需由合规官（DPO/Compliance Officer）签字确认。
  3. **`mcpls` 面对非信任外部仓库时必须开启 Untrusted Workspace 限制**：由于 `rust-analyzer` 或 `pyright` 在解析恶意仓库构建脚本（如 `build.rs`）时可能执行代码，审计未知第三方代码时应遵循 `mcpls` 安全手册开启非信任工作区模式并配合 `agents-sandbox` MicroVM 隔离。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 31 (R1051) AegisAI + quantum-safe + mcpls + agents-sandbox Architecture](../../../assets/github-ai-radar-2026-12-06-r31-r1051-aegisai-quantumsafe-mcpls-agentssandbox.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业欧盟 AI 法案 GRC、FIPS 后量子迁移 Skill、31 工具 LSP-MCP 桥与 MicroVM 密钥隔离沙箱选型"] --> B{"当前合规治理、密码学升级或编码 Agent 安全隔离的核心痛点是什么？"}
    B -- "全云端 Purview 合规门户与云硬件 HSM" --> C["选用云厂商托管方案<br/>(Microsoft Purview + Azure Key Vault Managed HSM)"]
    B -- "需开源自托管 EU AI Act 合规评估、LLM Guard 护栏与法规情报 RAG (支持免费 Ollama)" --> D["选用 SdSarthak/AegisAI<br/>(AGPL-3.0 · ★102 · 391 Forks · FastAPI + React 18 + MLflow 追踪)"]
    B -- "需无损将代码库 RSA/ECDH/ECDSA 升级为 NIST FIPS 203/204/205 后量子算法并输出 QUANTUM_SAFE.md" --> E["选用 DrCintas/quantum-safe<br/>(MIT · ★133 · 零依赖扫描器 + X25519MLKEM768/ML-DSA/SLH-DSA + TLS 握手验证)"]
    B -- "Agent 靠 grep 猜代码易改错，需将 rust-analyzer/pyright/gopls 暴露为 31 个编译器级 MCP 工具" --> F["选用 bug-ops/mcpls<br/>(MIT/Apache-2.0 · ★93 · Rust MSRV 1.100 · v0.11 31 个 LSP-to-MCP 工具)"]
    B -- "怕编码 Agent 泄露本机开发密钥，需每项目独立 microsandbox MicroVM 与宿主机侧密钥管理" --> G["选用 inoio/agents-sandbox<br/>(GPL-3.0 · ★93 · Go · Linux/KVM & macOS 专属 MicroVM + 防密钥外泄)"]
```

### 3.2 企业端到端 AI-GRC 合规、MicroVM 沙箱、LSP 编译器桥与后量子迁移参考架构图

```mermaid
flowchart LR
    subgraph GRC["1. EU AI Act 合规与法规 RAG 治理层"]
        AEG["SdSarthak/AegisAI (AGPL-3.0 · 391 Forks)<br/>EU AI Act 风险评估 · LLM Guard · 法规情报 RAG + MLflow"]
    end

    subgraph MicroVMSandbox["2. 每项目专属 MicroVM 与密钥隔离层"]
        AEG --> ASB["inoio/agents-sandbox (GPL-3.0 · ★93 · Go)<br/>Claude/Codex/OpenCode/Pi 独立 microsandbox VM · 宿主机密钥保护"]
    end

    subgraph CompilerPQC["3. 31 工具 LSP 编译器桥与 FIPS 后量子迁移层"]
        ASB --> MLS["bug-ops/mcpls v0.11 (MIT/Apache-2.0 · ★93 · Rust)<br/>31 个 MCP 工具桥接 rust-analyzer / pyright / gopls"]
        MLS --> PQC["DrCintas/quantum-safe (MIT · ★133)<br/>FIPS 203/204/205 · X25519MLKEM768 + ML-DSA · QUANTUM_SAFE.md"]
    end
```

### 3.3 `AegisAI` 合规立项、`agents-sandbox` 隔离启动、`mcpls` 编译器分析与 `quantum-safe` PQC 迁移时序图

```mermaid
sequenceDiagram
    participant Sec as 安全与合规架构师
    participant Aegis as SdSarthak/AegisAI (AI-GRC + 法规 RAG)
    participant Sandbox as inoio/agents-sandbox (专属 MicroVM)
    participant MCPLS as bug-ops/mcpls (31 LSP MCP 工具)
    participant Quantum as DrCintas/quantum-safe (FIPS 203/204/205 Skill)

    Sec->>Aegis: 1. 执行 EU AI Act 合规评估与加密资产风险建档
    Aegis->>Sandbox: 2. 为目标仓库拉起独立 microsandbox MicroVM (宿主机侧保护明文开发密钥)
    Sandbox->>MCPLS: 3. 挂载 mcpls 31 个 LSP 工具精准解析全仓加密函数调用链与类型引用
    MCPLS->>Quantum: 4. 执行五步法迁移至混合 X25519MLKEM768 与 ML-DSA，跑通向后兼容与 TLS 握手测试并输出 QUANTUM_SAFE.md
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `SdSarthak/AegisAI` (`391 forks`) | `DrCintas/quantum-safe` (`★ 133`) | `bug-ops/mcpls` (`★ 93`) | `inoio/agents-sandbox` (`★ 93`) | 云厂商托管方案（Purview + Managed HSM） | 商业 GRC 套件 + 手工改 PQC + 裸跑 CLI（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 集成 EU AI Act 评估、LLM Guard 与法规 RAG 的开源 AI-GRC 平台 | 将存量代码无损迁移至 FIPS 203/204/205 后量子密码学的 Agent Skill | 将 LSP 语言服务器暴露为 31 个 MCP 工具的通用 Rust 桥接器 | 为每个项目/Agent 分配独立 MicroVM 并保护宿主密钥的沙箱启动器 | 云端合规中心与云端硬件加密机 | 高价 GRC 咨询软件 + 人工逐行替换加密算法 + 宿主机明文跑 Agent |
| **核心量化亮点** | **`391 forks`；支持 Docker 与免费 Ollama；内置 MLflow 评测追踪** | **`MIT`；纯标准库零依赖扫描；支持 `X25519MLKEM768`、`ML-DSA`、`SLH-DSA`** | **`MIT/Apache-2.0`；`v0.11` 提供 `31` 个编译器级 MCP 工具；HTTP 白名单** | **`GPL-3.0`；内置独立 `microsandbox` 运行时；显著降低开发密钥暴露** | 官方合规认证报表与 FIPS 140-3 硬件托管 | GRC 订阅昂贵、手改加密破坏旧数据、`grep` 重构漏改、密钥易外泄 |
| **适用场景** | 跨国业务 EU AI Act 合规自查、大模型护栏测试与内部法规问答 | 应对“现在窃取、未来量子解密”威胁的代码库后量子密码敏捷升级 | 为 Claude Code/Codex 提供 Rust/Python/Go 等语言的 IDE 级重构能力 | 在 Linux/KVM 与 macOS 上安全隔离多项目编码 Agent 与敏感开发凭据 | 纯公有云密钥托管与集团级行政合规 | 传统外包合规咨询与人工代码审计 |
| **开源协议** | `AGPL-3.0` | `MIT` | `MIT / Apache-2.0` | `GPL-3.0` | 商业云服务 | 闭源商业软件 |
| **月度 TCO（40 人团队）** | **四件套合建仅 `$290.00/月`**（`$58.00` 内网 GRC/KVM 节点 + `2.32h` 维护） | 同左（`MIT` 开源 Skill 零授权费） | 同左（`MIT/Apache-2.0` 原生 Rust 二进制零费用） | 同左（`GPL-3.0` 本地启动器零席位费） | **`$2,400.00/月`**（`$1,640.00` 云合规与 HSM + `7.6h` 运维） | **`$9,600.00/月`**（`$5,350.00` 商业 GRC/工具 + `42.5h` 手工审计与修复） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：`SdSarthak/AegisAI`（`★ 102`、`391 forks`、`AGPL-3.0`）、`DrCintas/quantum-safe`（`★ 133`、`22 forks`、`MIT`）、`bug-ops/mcpls`（`★ 93`、`20 forks`、`MIT/Apache-2.0`）与 `inoio/agents-sandbox`（`★ 93`、`11 forks`、`GPL-3.0`）元数据与 README 特性均通过 GitHub REST API 实测核验；由于四者来自 GitHub Search API 生态池，其 `stars_today` 严格标注为 **`not_measured`**。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **40 人企业 AI 合规治理（GRC）、后量子密码学升级与安全研发团队**（全载工程时薪 `$100.00/h`）月度 TCO 由闭合方程计算并由 `tests/radar-integration.cjs` 自动核验：

| 方案路径 | 月度商业 AI-GRC 软件、PQC 审计工具与云沙箱席位费 | 月度手工填报 EU AI Act 表单、手工改造加密算法与排查重构错误工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：商业 AI-GRC 咨询软件 + 手工 PQC 迁移 + 正则盲改返工** | `$5,350.00` | `42.5h` | `$4,250.00` | **`$9,600.00`** | `$115,200.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管方案 (`Microsoft Purview + Managed HSM + Codespaces`)** | `$1,640.00` | `7.6h` | `$760.00` | **`$2,400.00`** | `$28,800.00` | `-$7,200.00/月` (`-75.00%`) |
| **Path C：开源四件套 (`AegisAI` + `quantum-safe` + `mcpls` + `agents-sandbox`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,310.00/月` (`-96.98%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【`AegisAI` 法规文档持久化卷与合规官复核】** 内网 Docker 部署 `SdSarthak/AegisAI` 时，是否已挂载持久化存储卷保存企业上传的法规与系统档案，并由合规负责人审核 EU AI Act 分级结论？
- [ ] **【`quantum-safe` 向后兼容测试与 `QUANTUM_SAFE.md` 归档】** 使用 `DrCintas/quantum-safe` 将密钥交换与签名升级至 FIPS 203/204/205（`X25519MLKEM768` / `ML-DSA` / `SLH-DSA`）时，是否已通过旧密文解密回归测试与真机 TLS 握手检查？
- [ ] **【`mcpls` 31 工具白名单与非信任工作区防护】** 配置 `bug-ops/mcpls`（`v0.11`）桥接语言服务器时，是否已配置 HTTP 传输白名单与非信任仓库沙箱策略？
- [ ] **【`agents-sandbox` 每项目 MicroVM 与开发密钥托管】** 启动 Claude Code / Codex / OpenCode / Pi 时，是否通过 `inoio/agents-sandbox` 运行在独立 MicroVM 内并启用宿主机侧密钥防泄漏管理？
- [ ] **【许可证隔离】** 确认 `quantum-safe`（`MIT`）与 `mcpls`（`MIT/Apache-2.0`）可自由集成，并将 `AGPL-3.0`（`AegisAI`）与 `GPL-3.0`（`agents-sandbox`）作为独立内部平台与宿主启动器使用。

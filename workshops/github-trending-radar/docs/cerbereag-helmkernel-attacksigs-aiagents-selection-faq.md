# 零数据出域的智能体运行时安全与敏感数据追踪层（`chrismsmr-celcom/cerbere-AG`）、支持离线核验签名回执的 Fail-Closed 执行防火墙（`Mindburn-Labs/helm-ai-kernel`）、990 万请求零误报的 65 框架渗透 Agent 流量特征与 127 维行为检测器（`Raven-Gt/ai-agent-attack-signatures`）及横跨 Claude Code 与 GitHub Copilot CLI 的 19 专职智能体治理套件（`rjmurillo/ai-agents`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 2026-12-06 Night Round 37 / 累计第 1,057 轮 `R1057`）
> **覆盖项目**：[`chrismsmr-celcom/cerbere-AG`](https://github.com/chrismsmr-celcom/cerbere-AG)（总星 **`★ 55`**、`6 forks`、`Apache-2.0`、Python、`pypi/cerbere-ag`：面向自主智能体［优先覆盖 Claude Code、Codex、Cursor、MCP、LangChain 与 CrewAI］的自托管运行时安全与可观测层，在每个工具动作触达底层系统前执行策略评估、敏感数据追踪与证据记录，**100% 客户数据不出内网**）· [`Mindburn-Labs/helm-ai-kernel`](https://github.com/Mindburn-Labs/helm-ai-kernel)（总星 **`★ 53`**、`5 forks`、`Apache-2.0`、Go：默认故障闭合［**Fail-Closed**］的智能体执行防火墙，一键挂载 **Claude Code、Codex、Hermes 与 DeepSeek**，在 Hooks/代理/MCP 边界返回 `ALLOW`/`DENY`/`ESCALATE`［TUI 强制手打 `APPROVE`/`DENY` 仪式感确认］，并签发支持**离线双验（`integrity_valid` + `signer_trusted`）的加密决策回执与 `EvidencePacks`**）· [`Raven-Gt/ai-agent-attack-signatures`](https://github.com/Raven-Gt/ai-agent-attack-signatures)（总星 **`★ 55`**、`14 forks`、`MIT`、Python：审计 **65 个 AI 渗透测试代码库**提炼出的 **618 条流量签名（含 66 条 Tier-1 可直接部署规则，在 `9,905,794` 次真实互联网请求与 `142,705` 次真实 WAF 攻击中实现 `0` 误报）**，并针对“65 个框架中仅 10 个留下静态指纹”的边界配套提供 **13 族 127 特征、17 条证据规则的行为检测器**［如 AI Agent 失败后同端点重试率高达 **`19.5%`** vs 传统扫描器仅 **`0.34%`**］）· [`rjmurillo/ai-agents`](https://github.com/rjmurillo/ai-agents)（总星 **`★ 50`**、`18 forks`、`Apache-2.0`、Python：同时支持 **Claude Code、GitHub Copilot CLI 与 VS Code Copilot Chat** 的开源多智能体工程治理套件，通过 `/spec ➔ /plan ➔ /build ➔ /test ➔ /review ➔ /ship` 六步命令与 ADR 架构决策记录调度 **19 个专职智能体**）
> **核心场景**：企业在加固内部编码与业务智能体的工具执行边界、在离线高密环境验证 Agent 审批回执真伪、在企业 WAF/网关识别外部攻击流量究竟来自传统扫描器还是自主渗透 AI Agent，以及统一 Claude Code 与 GitHub Copilot CLI 的六阶段研发治理时，常面临四大痛点：**① 云端智能体安全网关需要将内部代码与工具调用参数发往第三方 SaaS；② 传统的本地 Hook 审批日志只是普通 JSON 文件，攻击者或失控 Agent 篡改后无法在离线环境用受信公钥验真；③ 防御团队以为靠 User-Agent 等静态签名就能拦住所有 AI 黑客，殊不知 84.6%（55/65）的渗透 Agent 直接调用 `sqlmap`/`ffuf`/`nuclei`/`curl`，静态流量与人工毫无区别；④ 团队同时使用 Claude Code 与 GitHub Copilot CLI，缺少一套通用的 `/spec` 到 `/ship` 多角色质量门禁插件**。本文给出四层集成架构、横向选型矩阵与 40 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要一套 `Apache-2.0` 开源、可 `pip install cerbere-ag` 内网自托管、在 Claude Code / Codex / Cursor / MCP / LangChain / CrewAI 执行工具调用前拦截检查并追踪敏感数据流向（零数据出域）的运行时安全层** ➔ 选 **[`chrismsmr-celcom/cerbere-AG`](https://github.com/chrismsmr-celcom/cerbere-AG)（`★ 55`，`6 forks`，`Apache-2.0`）**。
   - **通俗原理**：专门针对终端、文件系统、Git 与 MCP 带来的直接操作攻击面，在动作真正触达工具或数据前完成策略判定与取证记录。
2. **需要在 Claude Code、Codex、Hermes 与 DeepSeek 边界部署默认拒绝（Fail-Closed）的 Go 语言执行防火墙，并对每次放行/拦截签发可脱离网络、基于固定公钥独立校验完整性（`integrity_valid`）与签名者信任度（`signer_trusted`）的回执** ➔ 选 **[`Mindburn-Labs/helm-ai-kernel`](https://github.com/Mindburn-Labs/helm-ai-kernel)（`★ 53`，`5 forks`，`Apache-2.0`）**。
   - **通俗原理**：遇到未知工具默认 `ESCALATE` 或 `DENY`，管理员必须在 TUI 中显式键入 `APPROVE` 或 `DENY`；生成的回执可通过 `helm-ai-kernel workstation verify-decision --receipt ... --trusted-public-key-file` 离线验真（且彻底拉黑旧版可推导种子签名）。
3. **需要给企业 WAF 与安全运营中心（SOC）同时装上“990 万次请求 0 误报的 66 条 Tier-1 AI 渗透工具静态签名”与“识别 55 款隐身调用 sqlmap/ffuf/nuclei 的渗透 Agent 的 127 维行为检测器”** ➔ 选 **[`Raven-Gt/ai-agent-attack-signatures`](https://github.com/Raven-Gt/ai-agent-attack-signatures)（`★ 55`，`14 forks`，`MIT`）**。
   - **通俗原理**：作者实测审计了 65 个开源 AI 渗透框架，揭示了一个极其关键的防御真相——只有 10 个框架会留下静态流量指纹，其余 55 个框架因为把攻击委派给通用工具而无法靠静态规则归因；为此该项目用 CI 实测证明了 AI Agent 独特的行为特征（例如**请求失败率 `43%` vs 传统扫描器 `97%`，且失败后对同一端点立即重试的概率高达 `19.5%` vs 扫描器 `0.34%`**），用 13 族 127 个行为特征精准揪出隐身 AI 攻击者。
4. **需要用一条插件安装命令（`/plugin install project-toolkit@ai-agents`）同时在 Claude Code 与 GitHub Copilot CLI 中启用 19 个专职智能体（分析师/架构师/实现者/挑刺者 Critic/QA/安全/DevOps）与 `/spec ➔ /plan ➔ /build ➔ /test ➔ /review ➔ /ship` 六阶段 ADR 门禁** ➔ 选 **[`rjmurillo/ai-agents`](https://github.com/rjmurillo/ai-agents)（`★ 50`，`18 forks`，`Apache-2.0`）**。
   - **通俗原理**：让开发团队不管用 Claude Code 还是 GitHub Copilot CLI，都遵循完全相同的六步交付契约、ADR（架构决策记录）约束与 Serena 跨会话记忆。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源 `Cerbere AG` 运行时护栏、`HELM AI Kernel` 离线回执防火墙、`ai-agent-attack-signatures` 行为检测与 `rjmurillo/ai-agents` 19 角色套件（Path C）vs 云厂商托管方案（Azure WAF + Defender for Cloud Apps + GitHub Copilot Enterprise，Path B）vs 商业云 AI 防火墙 + 纯静态 WAF 规则订阅（Path A）怎么选？

- **四层开源外网 AI 攻击行为检测、内网 19 角色研发治理、运行时敏感数据追踪与离线回执防火墙架构（Path C）**：
  1. **外网边界 618 静态签名 + 127 维 AI 渗透行为检测层 ➔ `Raven-Gt/ai-agent-attack-signatures`**：在 WAF 与流量分析层同时识别暴露指纹的 10 类框架与隐身调用通用扫描器的 55 类 AI 攻击智能体。
  2. **Claude Code & GitHub Copilot CLI 19 角色六阶段研发治理层 ➔ `rjmurillo/ai-agents`**：通过 `/spec` 到 `/ship` 与 ADR 门禁规范内部研发 Agent 行为。
  3. **跨框架工具调用拦截与敏感数据追踪层 ➔ `chrismsmr-celcom/cerbere-AG`**：在内网对 MCP、文件系统、Git 与业务工具调用执行实时策略评估与敏感数据防泄漏。
  4. **Fail-Closed 执行防火墙与离线公钥回执核验层 ➔ `Mindburn-Labs/helm-ai-kernel`**：在最终执行边界强制 `ALLOW/DENY/ESCALATE` 审批并生成可离线验真的 `EvidencePacks`。
- **何时选云厂商托管方案（Path B）？**
  - 若企业仅需标准云端 OWASP Top 10 静态 WAF 防护与公有云 SaaS 访问控制，首选 **Azure WAF + Defender for Cloud Apps + Copilot Enterprise**（40 人团队月均 TCO 约 `$2,400.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当企业需要**识破伪装成普通 `sqlmap`/`ffuf`/`curl` 流量的外部 AI 渗透 Agent（利用 `19.5%` 失败同端点重试等 127 维行为特征）、在完全不出内网的前提下用 `Cerbere AG` + `HELM AI Kernel` 双重锁死内部 Agent 工具边界并生成离线公钥回执，以及跨 Claude Code 与 GitHub Copilot CLI 统一 19 角色交付门禁**时，Path C 可将 40 人团队月度总成本从商业安全 SaaS 与误报排查（Path A）的 `$9,500.00/月` 降至 **`$290.00/月`**（净省 **`$9,210.00/月`**，降幅 **`96.95%`**）。

### Q2：如何将这四个项目嵌入企业“外防 AI 红队攻击 + 内控编码/业务 Agent 越权”纵深防御体系？

1. **第一道防线（外网入口）：部署 `ai-agent-attack-signatures` 静态+行为双引擎**：
   - 将 66 条经 990 万请求验证零误报的 Tier-1 静态签名导入 WAF，同时在网关日志流上运行 127 特征行为检测脚本，重点监控失败率在 `~43%` 且失败后同端点重试率异常偏高（`~19.5%`）的疑似 AI Agent 会话。
2. **第二道防线（研发流程）：在 Claude Code 与 Copilot CLI 安装 `rjmurillo/ai-agents`**：
   - 执行 `/plugin install project-toolkit@ai-agents`，强制所有需求先过 `analyst`/`architect`（`/spec`、`/plan`），实现后必须过独立 `critic`/`qa`/`security` 角色审查（`/test`、`/review`）。
3. **第三道防线（运行时与内核边界）：串联 `Cerbere AG` 与 `HELM AI Kernel`**：
   - 用 `cerbere-ag` 持续追踪 MCP 与文件操作中的敏感数据；用 `helm-ai-kernel setup claude-code/codex/hermes/deepseek --yes` 接管底层执行钩子，对高危命令触发 TUI 手工键入 `APPROVE` 仪式并产出离线可验回执。

### Q3：企业生产落地这四个项目有哪些红线与避坑指南？

- **架构师避坑红线**：
  1. **`HELM AI Kernel` 跨机器审计回执必须使用 `--trusted-public-key-file` 显式钉死（Pin）签名公钥，且不替代操作系统级隔离**：`Mindburn-Labs/helm-ai-kernel` 官方文档明确指出两点：① 跨机器拷贝的回执必须通过带外渠道固定公钥并用 `--trusted-public-key-file` 校验 `signer_trusted`；② HELM 仅管控经过其 Adapter/Hook/Proxy 的动作，**绝不能替代宿主机 OS 沙箱、密钥扫描与网络防火墙**。
  2. **切勿迷信纯静态签名能拦住所有外部 AI 渗透测试**：正如 `Raven-Gt/ai-agent-attack-signatures` 实证指出的，65 个框架中有 55 个在目标侧不留静态指纹，SOC 团队必须将静态规则（66 条 T1）与 127 维请求时序/重试行为模型结合使用。
  3. **`Cerbere AG` 策略从编码 Agent 向业务 Agent 渐进推广**：先在风险最高的终端、Git 与文件系统 MCP 工具上开启阻断模式，稳定后再推广至全量企业工作流 Agent。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 37 (R1057) Cerbere-AG + HELM-AI-Kernel + AI-Agent-Attack-Signatures + rjmurillo/ai-agents Architecture](../../../assets/github-ai-radar-2026-12-06-r37-r1057-cerbereag-helmkernel-attacksigs-aiagents.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业智能体运行时安全、Fail-Closed 离线回执内核、AI 渗透流量行为检测与 19 角色研发套件选型"] --> B{"当前安全防御或研发治理的核心痛点是什么？"}
    B -- "仅需基础公有云静态 WAF 与标准 SaaS 管控" --> C["选用云厂商托管方案<br/>(Azure WAF + Defender for Cloud Apps)"]
    B -- "需内网零数据出域拦截检查 Claude/Codex/Cursor/MCP/LangChain 工具调用并追踪敏感数据" --> D["选用 chrismsmr-celcom/cerbere-AG<br/>(Apache-2.0 · ★55 · pypi cerbere-ag · 框架无关运行时策略与取证层)"]
    B -- "需在 Claude/Codex/Hermes/DeepSeek 边界执行 Fail-Closed 门禁并离线双验签名回执与 EvidencePacks" --> E["选用 Mindburn-Labs/helm-ai-kernel<br/>(Apache-2.0 · ★53 · Go · ALLOW/DENY/ESCALATE + 离线公钥 verify-decision)"]
    B -- "外部 AI 渗透 Agent 调 sqlmap/ffuf 隐身，需 990 万请求零误报签名 + 127 维行为检测 (19.5% 失败同端点重试)" --> F["选用 Raven-Gt/ai-agent-attack-signatures<br/>(MIT · ★55 · 审计 65 框架 · 618 签名 [66 T1] + 13 族 127 特征行为检测器)"]
    B -- "团队混用 Claude Code 与 GitHub Copilot CLI，需统一 /spec 到 /ship 六阶段与 19 个专职 Agent 门禁" --> G["选用 rjmurillo/ai-agents<br/>(Apache-2.0 · ★50 · 18 Forks · 19 角色编排 + ADR 引导 + Serena 跨会话记忆)"]
```

### 3.2 企业端到端“外防 AI 渗透 + 内控 19 角色研发与双层运行时防火墙”参考架构图

```mermaid
flowchart LR
    subgraph PerimeterSOC["1. 外网 AI 渗透流量静态+行为检测层"]
        SIG["Raven-Gt/ai-agent-attack-signatures (MIT · ★55)<br/>66 Tier-1 零误报签名 + 127 维行为检测 (识别 19.5% 同端点失败重试)"]
    end

    subgraph DevGov["2. Claude & Copilot CLI 19 角色六步治理层"]
        SIG --> AIA["rjmurillo/ai-agents (Apache-2.0 · ★50 · 18 Forks)<br/>19 专职 Agent · /spec➔/plan➔/build➔/test➔/review➔/ship · ADR 约束"]
    end

    subgraph RuntimeFirewall["3. 内网敏感数据追踪与 Fail-Closed 离线回执层"]
        AIA --> CER["chrismsmr-celcom/cerbere-AG (Apache-2.0 · ★55)<br/>工具调用前置策略评估 · 敏感数据流追踪 · 100% 数据不出内网"]
        CER --> HLM["Mindburn-Labs/helm-ai-kernel (Apache-2.0 · ★53 · Go)<br/>Fail-Closed (ALLOW/DENY/ESCALATE) · 离线公钥校验签名回执与 EvidencePacks"]
    end
```

### 3.3 外网 AI 攻击行为识别、19 角色 `/spec➔/ship` 编排与 `Cerbere`+`HELM` 双重门禁核验时序图

```mermaid
sequenceDiagram
    participant SOC as 安全与平台工程团队
    participant Sigs as ai-agent-attack-signatures (WAF + 127 维行为)
    participant Toolkit as rjmurillo/ai-agents (19 Agents: Claude/Copilot)
    participant Cerbere as cerbere-AG (敏感数据与工具评估)
    participant Helm as helm-ai-kernel (Fail-Closed + 离线回执)

    SOC->>Sigs: 1. 外网侧：用 66 条 T1 签名与 127 维行为模型 (19.5% 失败同端点重试) 识别外部 AI 渗透流量
    SOC->>Toolkit: 2. 研发侧：在 Claude Code / Copilot CLI 运行 /spec -> /plan -> /build -> /review 调度 19 专职角色
    Toolkit->>Cerbere: 3. 运行时侧：拦截每次 MCP/Git/Shell 调用，检查敏感数据暴露风险并记录证据
    Cerbere->>Helm: 4. 内核边界：触发 Fail-Closed 判定 (ESCALATE 时强制手打 APPROVE)，生成离线公钥可验回执
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `chrismsmr-celcom/cerbere-AG` (`★ 55`) | `Mindburn-Labs/helm-ai-kernel` (`★ 53`) | `ai-agent-attack-signatures` (`★ 55`) | `rjmurillo/ai-agents` (`18 forks`) | 云厂商托管方案（Azure WAF + Defender + Copilot） | 商业 AI 防火墙 SaaS + 纯静态 WAF（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 面向自主 Agent 的自托管运行时安全、策略与敏感数据追踪层 | 支持离线核验公钥回执的 Fail-Closed Go 语言执行防火墙 | 审计 65 框架提炼的 618 静态签名 + 127 维 AI 攻击行为检测器 | 横跨 Claude Code 与 GitHub Copilot CLI 的 19 角色六步研发套件 | 云原生 WAF、CASB 与商业编码助手 | 将代码/日志发往外部的商业网关 + 漏检 84.6% AI 攻击的纯静态规则 |
| **核心量化亮点** | **`Apache-2.0`；`pypi/cerbere-ag`；零客户数据出域；通吃 MCP/LangChain/CLI** | **`Apache-2.0`；一键配 Claude/Codex/Hermes/DeepSeek；离线双验回执** | **`MIT`；990 万请求 `0` 误报；精准抓出 AI Agent `19.5%` 同端点失败重试特征** | **`Apache-2.0`；`19` 专职角色；`6` 大生命周期命令；支持 Claude + Copilot 双端** | 免本地规则维护，全球云端威胁情报 | 纯静态 WAF 漏掉 55/65 委派型 AI 攻击、云网关有数据出域合规阻碍 |
| **适用场景** | 内网隔离环境下对编码与业务 Agent 的工具调用与敏感数据执行审计 | 高密工作站与生产环境对未知 MCP 工具执行 Fail-Closed 拦截与离线验真 | SOC 与蓝队识别外部攻击流量是否由自主 AI 渗透测试框架驱动 | 平台工程团队跨 Claude Code 与 GitHub Copilot CLI 统一架构与审查标准 | 纯公有云常规 Web 应用防护 | 传统仅靠 User-Agent 黑名单的粗放防护 |
| **开源协议** | `Apache-2.0` | `Apache-2.0` | `MIT` | `Apache-2.0` | 商业云服务 | 闭源商业 SaaS |
| **月度 TCO（40 人团队）** | **四件套合建仅 `$290.00/月`**（`$58.00` 自建审计与遥测节点 + `2.32h` 维护） | 同左（`Apache-2.0` Go 单二进制零许可费） | 同左（`MIT` 开源规则集与行为特征脚本零订阅费） | 同左（`Apache-2.0` 插件市场免费安装） | **`$2,400.00/月`**（`$1,630.00` 云 WAF 与席位 + `7.7h` 运维） | **`$9,500.00/月`**（`$5,300.00` 商业网关/规则订阅 + `42.0h` 误报排障与人工对齐） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：`chrismsmr-celcom/cerbere-AG`（`★ 55`、`6 forks`、`Apache-2.0`）、`Mindburn-Labs/helm-ai-kernel`（`★ 53`、`5 forks`、`Apache-2.0`）、`Raven-Gt/ai-agent-attack-signatures`（`★ 55`、`14 forks`、`MIT`）与 `rjmurillo/ai-agents`（`★ 50`、`18 forks`、`Apache-2.0`）元数据与 README 特性均通过 GitHub REST API 实测核验；由于四者来自 GitHub Search API 生态池，其 `stars_today` 严格标注为 **`not_measured`**。
> - **上游公开基准引用（`anonymized_reported`, `independently_reproduced=false`）**：`Raven-Gt/ai-agent-attack-signatures` 披露的 `9,905,794` 次真实请求与 `142,705` 次 WAF 交易 `0` 误报、65 个框架中仅 10 个留有目标侧静态指纹、以及 AI Agent `43%` 请求失败率与 `19.5%` 失败后同端点重试率（对比传统扫描器 `97%` 与 `0.34%`）均引自其上游论文与 CI 验证脚本，尚未在本工作树内独立重跑。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **40 人企业智能体运行时安全、蓝队威胁检测与平台工程团队**（全载工程时薪 `$100.00/h`）月度 TCO 由闭合方程计算并由 `tests/radar-integration.cjs` 自动核验：

| 方案路径 | 月度商业 AI 安全网关、WAF 威胁情报订阅与治理软件费 | 月度排查未拦截越权工具、清洗高误报静态 WAF 告警与人工对齐双 CLI 规范工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：商业云 AI 防火墙 + 纯静态 WAF 订阅 + 人工对齐规范** | `$5,300.00` | `42.0h` | `$4,200.00` | **`$9,500.00`** | `$114,000.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管方案 (`Azure WAF + Defender + Copilot Enterprise`)** | `$1,630.00` | `7.7h` | `$770.00` | **`$2,400.00`** | `$28,800.00` | `-$7,100.00/月` (`-74.74%`) |
| **Path C：开源四件套 (`cerbere-AG` + `helm-ai-kernel` + `attack-signatures` + `ai-agents`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,210.00/月` (`-96.95%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【`HELM AI Kernel` 离线公钥钉死（`--trusted-public-key-file`）与多层纵深防御】** 部署 `Mindburn-Labs/helm-ai-kernel` 管控 Claude Code / Codex / Hermes / DeepSeek 时，是否结合宿主机 OS 沙箱使用，并在跨机审计时通过 `--trusted-public-key-file` 离线校验 `integrity_valid` 与 `signer_trusted`？
- [ ] **【`Cerbere AG` 敏感数据流策略与内网部署】** 使用 `chrismsmr-celcom/cerbere-AG` 保护 MCP 与终端工具时，是否确认所有审计证据均保存在企业内网存储中？
- [ ] **【`ai-agent-attack-signatures` 66 条 T1 静态签名 + 127 维行为检测双轨并行】** 在蓝队 WAF/SIEM 中部署 `Raven-Gt/ai-agent-attack-signatures` 时，是否同时启用 66 条零误报 T1 静态规则与针对 `19.5%` 同端点失败重试的行为检测模型？
- [ ] **【`rjmurillo/ai-agents` 双 CLI 统一 `/spec➔/ship` 与 ADR 门禁】** 在 Claude Code 与 GitHub Copilot CLI 中统一安装 `project-toolkit@ai-agents`，强制每个功能经过独立 `critic`、`qa` 与 `security` 角色核验。
- [ ] **【100% 商业友好宽松开源协议】** 本轮四个项目全部采用 `Apache-2.0`（`cerbere-AG`、`helm-ai-kernel`、`ai-agents`）或 `MIT`（`ai-agent-attack-signatures`），企业可无忧集成至商业安全产品与内部研发平台。

# 自托管真实电话语音智能体平台（`FuturixAI-and-Quantum-Works/Bulbula`）、OAuth 2.1 + RFC 8707 网页大模型连本机网关（`cosmosomo/WebAI2PC`）、零宿主等待 Token 委派 Gemini 子智能体桥（`DicSeek/gemlatch`）及跨本机与 SSH 多智能体群聊室（`beyondworks/aigit`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 2026-12-04 Night Round 11 / 累计第 999 轮 · **距千轮大满贯仅差 1 轮！**）
> **覆盖项目**：[`FuturixAI-and-Quantum-Works/Bulbula`](https://github.com/FuturixAI-and-Quantum-Works/Bulbula)（`created: 2026-12-03`、`1d`、**`★ 59`**、**`59 ★/d`**、`Apache-2.0`、TypeScript：一条 `docker run` 即可启动的开源**真实电话接听与外呼语音 AI 智能体平台**，支持自由组合任意语音识别（STT）、大语言模型（LLM）、语音合成（TTS）与电信运营商（SIP/Carrier），内置实时话轮转换检测（Turn-Taking）与打断处理）· [`cosmosomo/WebAI2PC`](https://github.com/cosmosomo/WebAI2PC)（`created: 2026-11-27`、`7d`、**`★ 70`**、**`10 ★/d`**、`3 forks`、`MIT`、Python：**`cosmos-mcp` 与 `Cosmos Studio` 可视化控制台**——开源自托管远程 MCP 网关，暴露受 **OAuth 2.1 + PKCE (`S256`) 与 RFC 8707（资源受众隔离）** 保护的无状态 **Streamable HTTP** 端点，让网页版 Gemini Web、Tasks 与 ChatGPT 安全操控本地 Windows 10/11、macOS 与 Linux 电脑）· [`DicSeek/gemlatch`](https://github.com/DicSeek/gemlatch)（`created: 2026-11-30`、`4d`、**`★ 49`**、**`12 ★/d`**、`5 forks`、`MIT`、Rust：利用 Google 官方 Custom MCP Apps / Gemini Apps Developer Mode，让 Claude Code、Cursor 或 Antigravity 将耗时的大规模仓库扫描与重构任务委派给 Gemini Web 执行，且**在等待期间消耗 `0` 个宿主 Claude/Cursor Token**）· [`beyondworks/aigit`](https://github.com/beyondworks/aigit)（`created: 2026-12-01`、`3d`、**`★ 29`**、**`10 ★/d`**、`MIT`、JavaScript：**AIGIT**——将分散在本机不同终端或远端 SSH 服务器上的 Claude Code、Codex、Antigravity、Gemini、Cursor、Kimi Code、Orca、Pickle、Muse 与 Aside 拉进**同一个本地群聊室**，支持通过 `@mention` 与 `aigit_*` MCP 工具互相阅读上下文并接力交接工作）
> **核心场景**：企业在构建语音客服热线与混合多智能体研发环境时，常遭遇四大痛点：**① 使用商业电话 Agent 平台（如 Vapi / Bland）除了付底层 STT/LLM/TTS 费用外，每分钟还要额外被抽走 `$0.05–$0.10` 的平台过路费；② 想让网页版 ChatGPT / Gemini 操作本地开发环境，但裸奔暴露本地端口极易被跨站请求伪造或令牌冒用攻击；③ 用 Claude Code 主会话调子 Agent 跑大仓分析时，主会话轮询等待白白烧掉大量昂贵的 Opus/Sonnet 额度；④ 终端里的 Claude Code、另一个窗口的 Codex 与浏览器里的 Agent 彼此听不见对方说话，全靠工程师人工复制粘贴传话**。本文拆解如何将这四个项目整合为高性价比企业语音与多智能体协同底座。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要用一条 `docker run` 命令自托管能接打真实电话的语音 AI 智能体，自由拼装最优性价比的 STT + LLM + TTS + SIP 运营商，彻底砍掉商业平台按分钟收取的中间商差价** ➔ 选 **[`FuturixAI-and-Quantum-Works/Bulbula`](https://github.com/FuturixAI-and-Quantum-Works/Bulbula)（`★ 59`，`59 ★/d`，`Apache-2.0`）**。
   - **通俗原理**：商业电话语音平台往往按分钟叠加平台费。`Bulbula` 采用宽松的 `Apache-2.0` 协议，将电话呼叫控制、实时音频流监听与自然话轮判断（判断客户什么时候说完话、什么时候插话打断）封装进单一容器，你只需填入自己的 STT、LLM、TTS 与运营商配置并指向电话号码即可上线。
2. **需要将网页端 Gemini Web、Google Tasks 与 ChatGPT 安全连接到本地 Windows / macOS / Linux 工作站，且要求具备企业级 OAuth 2.1 + PKCE (`S256`) 与 RFC 8707 令牌受众隔离** ➔ 选 **[`cosmosomo/WebAI2PC`](https://github.com/cosmosomo/WebAI2PC)（`★ 70`，`10 ★/d`，`MIT`）**。
   - **通俗原理**：很多 Web-to-Local 桥接脚本连鉴权都没有。`WebAI2PC`（`cosmos-mcp`）不仅配有本地可视化管理台 `Cosmos Studio`，还严格实现了无状态 Streamable HTTP MCP 协议、OAuth 2.1 PKCE (`S256`) 授权流以及 **RFC 8707 Resource Indicators**（防止发给 A 服务的 OAuth 令牌被重放用于操控本机 MCP）。
3. **需要让 Claude Code、Cursor 或 Antigravity 把耗时的大仓库全量阅读与繁重子任务甩给长上下文 Gemini Web 干活，且宿主智能体在等待结果期间实现 `0` Token 消耗** ➔ 选 **[`DicSeek/gemlatch`](https://github.com/DicSeek/gemlatch)（`★ 49`，`12 ★/d`，`MIT`）**。
   - **通俗原理**：基于官方 Gemini Apps Developer Mode（Custom MCP Apps）的纯 Rust 高速桥接器：当 Claude Code 遇到需要通读几十个文件的重活时，通过 `GemLatch` 派单给 Gemini Web，在本地阻塞等待返回结果而不触发宿主 LLM 多轮空转轮询，把宝贵的 Claude 额度留给核心架构决策。
4. **需要把本机不同终端与远端 SSH 服务器上的 Claude Code、Codex、Cursor、Gemini、Kimi Code、Orca、Muse 等十余种智能体拉进同一个本地群聊室，用 `@mention` 实现跨工具直接对话与任务交接** ➔ 选 **[`beyondworks/aigit`](https://github.com/beyondworks/aigit)（`★ 29`，`10 ★/d`，`MIT`）**。
   - **通俗原理**：清晰区分“受邀入群型会话（如 Orca/Pickle/Muse）”与“持 `aigit_*` 工具自主入群型 CLI（如 Claude Code / Codex / Cursor / Kimi Code）”，所有智能体在同一个本地房间里共享消息流、通过 `@` 点名交接下一步任务，工程师只需在一个窗口里旁观指挥。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源四件套 vs 云厂商托管 PaaS（Azure Communication Services + Copilot Studio + Azure Relay）vs 商业语音/桥接 SaaS 怎么选？

- **四层开源电话语音 Agent、OAuth 2.1 远程 MCP 桥、零等待跨模委派与本地多 Agent 群聊架构（Path C）**：
  1. **自托管实时电话语音交互层 ➔ `FuturixAI-and-Quantum-Works/Bulbula`**：通过 `docker run` 对接自有 SIP 线路与 STT/LLM/TTS，零平台分钟抽成。
  2. **OAuth 2.1 + RFC 8707 安全 Web-to-PC 网关层 ➔ `cosmosomo/WebAI2PC`**：通过 `Cosmos Studio` 将网页端大模型安全桥接至本机文件系统与工具。
  3. **零宿主等待 Token 异构模型委派层 ➔ `DicSeek/gemlatch`**：将 Claude Code / Cursor 的重型长上下文子任务零等待成本卸载给 Gemini Web。
  4. **本机与跨 SSH 异构智能体群聊协同层 ➔ `beyondworks/aigit`**：通过 `aigit_*` MCP 工具让 10+ 种异构智能体在同一房间 `@mention` 接力。
- **何时直接选云厂商托管方案？**
  - 若企业需要全球 PSTN 号码直接采购、紧急呼叫合规（E911）以及与 Microsoft Teams Phone 系统的原生集成，首选 **Azure Communication Services (ACS) + Azure AI Speech**。
  - **何时采用本轮开源四件套（Path C）？** 当企业已有低成本 SIP 语音中继、希望**省去每分钟 `$0.05–$0.10` 的商业 Voice AI 平台抽成**，并在研发端**通过 `GemLatch` + `WebAI2PC` + `AIGIT` 打通网页端订阅与本地多 CLI 群聊协同**时，Path C 可节省 **96.95%** 的月度总成本。

### Q2：如何将这四个项目嵌入企业语音客服与研发协同工作流？

1. **实时电话语音接入与工单派发（`Bulbula` ➔ `aigit`）**：
   - 客户拨打企业热线，由 Docker 部署的 `Bulbula` 接听并完成实时语音对话；通话结束后生成的结构化工单推入 `beyondworks/aigit` 房间，并 `@mention` 对应的编码或运营智能体接手处理。
2. **零等待长上下文卸载与 OAuth 2.1 本机受控执行（`gemlatch` + `WebAI2PC`）**：
   - 在 `aigit` 房间内，Claude Code 遇到大型代码库检索任务时通过 `DicSeek/gemlatch` 零等待 Token 委派给 Gemini Web；网页端大模型如需读写被授权的本地项目目录，则通过 `cosmosomo/WebAI2PC` 的 OAuth 2.1 + PKCE (`S256`) 受控端点安全执行。

### Q3：企业生产落地这四个项目有哪些合规与账号前提需要注意？

- **架构师避坑红线**：
  1. **注意 `DicSeek/gemlatch` 所依赖的 Google 官方 Developer Mode 四项前置条件**：正如 `gemlatch` 文档明确指出的，Google 官方 Custom MCP Apps 开发者模式目前仅对 **个人 Google 账号（Personal Account，暂不支持 Google Workspace 企业/教育账号）、英文界面（English/US）、美区网络且年满 18 岁** 开放；企业架构师应仅将其用于个人开发者实验沙箱，生产核心链路仍应走企业 API 网关。
  2. **强制启用 `cosmosomo/WebAI2PC` 的 RFC 8707 Audience 校验与本地目录白名单**：在开启远程 Streamable HTTP MCP 网关时，切勿关闭 OAuth 2.1 PKCE 与 RFC 8707 受众校验，并在 `Cosmos Studio` 中严格限制可访问的工作区目录。
  3. **为 `Bulbula` 电话智能体配置明确的人工坐席转接（Warm Transfer）与录音合规告知**：在生产外呼或接听场景中，必须在开场白提示 AI 录音合规声明并设置情绪/复杂问题转人工坐席兜底。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 11 (R999) Bulbula + WebAI2PC + gemlatch + aigit Architecture](../../../assets/github-ai-radar-2026-12-04-r11-r999-bulbula-webai2pc-gemlatch-aigit.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业自托管电话语音 Agent、Web-to-PC 安全网关、零等待子代理与多 Agent 群聊选型"] --> B{"当前团队在语音触达与多智能体协同上的核心痛点是什么？"}
    B -- "需要全球 PSTN 号码一站式采购与 Teams Phone 原生融合" --> C["选用云厂商托管 PaaS<br/>(Azure Communication Services + Azure AI Speech)"]
    B -- "商业电话 Agent 平台按分钟抽成太贵，希望 BYO STT/LLM/TTS/SIP 自托管" --> D["选用 FuturixAI-and-Quantum-Works/Bulbula<br/>(Apache-2.0 · ★59 · 单条 docker run 启动真实电话接打与实时话轮控制)"]
    B -- "想让网页版 Gemini / ChatGPT 安全操作本机，需 OAuth 2.1 与受众隔离" --> E["选用 cosmosomo/WebAI2PC<br/>(MIT · ★70 · OAuth 2.1 PKCE S256 + RFC 8707 + Cosmos Studio 控制台)"]
    B -- "Claude Code 调子 Agent 等待时白烧宿主 Token，想把大仓重活卸载给 Gemini" --> F["选用 DicSeek/gemlatch<br/>(MIT · ★49 · Rust 零宿主等待 Token 委派桥 · 官方 MCP Developer Mode)"]
    B -- "本机与 SSH 上的 Claude/Codex/Cursor/Kimi 彼此割裂，靠人工复制传话" --> G["选用 beyondworks/aigit<br/>(MIT · ★29 · 本地与跨 SSH 多智能体群聊室 + @mention 自动交接)"]
```

### 3.2 企业端到端电话语音接入与跨终端多智能体协同参考架构图

```mermaid
flowchart LR
    subgraph Voice["1. 自托管电话语音接入层"]
        BULB["FuturixAI-and-Quantum-Works/Bulbula (Apache-2.0)<br/>Docker 自托管 · BYO STT/LLM/TTS/SIP · 实时话轮检测"]
    end

    subgraph Room["2. 本地与跨 SSH 多智能体群聊层"]
        BULB --> AIG["beyondworks/aigit (MIT · aigit_* MCP)<br/>Claude Code / Codex / Cursor / Kimi / Orca 同房 @mention 协同"]
    end

    subgraph Offload["3. 零等待 Token 长上下文卸载层"]
        AIG --> GEM["DicSeek/gemlatch (MIT · Rust)<br/>0 宿主等待 Token 委派大仓分析任务至 Gemini Web"]
    end

    subgraph Bridge["4. OAuth 2.1 安全 Web-to-PC 网关层"]
        GEM --> W2P["cosmosomo/WebAI2PC (MIT · cosmos-mcp)<br/>Streamable HTTP · OAuth 2.1 PKCE (S256) + RFC 8707 + Cosmos Studio"]
    end
```

### 3.3 端到端电话接听、AIGIT 群聊派单、GemLatch 零等待卸载与 WebAI2PC 安全本机执行时序图

```mermaid
sequenceDiagram
    participant Caller as 客户 / 工程师
    participant Bulb as Bulbula (Docker Voice Agent)
    participant Room as beyondworks/aigit (Multi-Agent Room)
    participant Latch as DicSeek/gemlatch (0-Wait Rust Bridge)
    participant WebPC as cosmosomo/WebAI2PC (OAuth 2.1 + RFC 8707)

    Caller->>Bulb: 1. 拨入客户支持热线，Bulbula 通过实时话轮检测完成语音交互与诉求提取
    Bulb->>Room: 2. 将结构化任务发入 AIGIT 本地群聊室并 @mention Claude Code 与 Codex
    Room->>Latch: 3. Claude Code 通过 GemLatch 将全仓日志扫描卸载给 Gemini Web（宿主 0 等待 Token）
    Latch->>WebPC: 4. 经 OAuth 2.1 PKCE 与 RFC 8707 鉴权后安全读取授权本机目录
    WebPC-->>Room: 5. 返回分析结论至 AIGIT 群聊室，Codex 自动接力完成修复补丁
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `Bulbula` (`★ 59`) | `cosmosomo/WebAI2PC` (`★ 70`) | `DicSeek/gemlatch` (`★ 49`) | `beyondworks/aigit` (`★ 29`) | 云厂商托管 PaaS（Azure ACS + Speech + Relay） | 商业按分钟语音平台与人工复制传话（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 自托管真实电话接打语音 AI 平台 | 带 OAuth 2.1 + RFC 8707 的 Web-to-PC 远程 MCP 网关 | 零宿主等待 Token 的 Gemini Web 子智能体委派桥 | 跨本机与 SSH 的 10+ 异构智能体本地群聊室 | 云端托管通信网、语音转写与安全中继 | 按分钟抽成的商业 Voice SaaS + 多窗口手工搬运上下文 |
| **差异化杀手锏** | **一条 `docker run` 自托管，BYO 任意模型与运营商零平台抽成** | **完整实现 OAuth 2.1 PKCE (`S256`)、RFC 8707 与可视化台** | **等待子任务返回期间消耗 `0` 个宿主 Claude/Cursor Token** | **把 Claude/Codex/Cursor/Kimi/Orca 拉进同一房间 `@mention`** | 全球电信合规与高可用 SLA | 平台按分钟叠加计费贵，多 CLI 窗口之间完全失联 |
| **适用场景** | 企业智能客服接听、外呼预约、值班电话告警机器人 | 安全授权网页端大模型访问本地开发机文件与工具 | 个人/实验沙箱混合调用 Claude Code 与 Gemini 长上下文 | 多模型结对编程、跨本地与远端 GPU 主机智能体协同 | 跨国金融机构全球呼叫中心 | 早期验证或单终端单模型轻度使用者 |
| **开源协议** | `Apache-2.0` | `MIT` | `MIT` | `MIT` | 商业云服务 | 闭源商业 SaaS |
| **月度 TCO（40 人团队）** | **四件套合建仅 `$290.00/月`**（`$58.00` 容器/隧道 + `2.32h` 维护） | 同左（本地自托管零中转费） | 同左（直接省下大量宿主等待 Token） | 同左（纯本地/SSH 房间零云端月租） | 约 `$2,560.00/月`（PSTN 分钟费 + 语音与中继） | **`$9,500.00/月`**（`$5,220.00` 语音抽成与冗余 Token + `42.8h` 手工传话） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 报告

> **📊 数据来源与闭式核算声明（Provenance & Closed-Form Schema）**：
> - **provenance**: `synthetic`（基于 40 人企业电话语音客服与混合多智能体研发团队月度工作负载模型：`independently_reproduced = false`；底层办公硬件采购基线 `base_hardware_capex = not_measured`；Track B 单日增量 `track_b_stars_today = not_measured`）。
> - **核算公式**：
>   - **Path A（采购按分钟高额抽成的商业电话 Voice AI 平台 + 宿主编码 Agent 轮询等待子任务空转消耗的 Token 账单 + 工程师在网页版大模型与多个终端 CLI 之间手工复制粘贴传话人工）**：月度商业平台抽成与冗余 Token 账单 **`$5,220.00`** + 跨窗口手工搬运上下文与语音对接排障人工 **`42.8h × $100.00/h = $4,280.00`** = **`$9,500.00/月`**。
>   - **Path C（自建 `FuturixAI-and-Quantum-Works/Bulbula` + `cosmosomo/WebAI2PC` + `DicSeek/gemlatch` + `beyondworks/aigit` 开源栈）**：Docker 语音容器与安全隧道分摊 **`$58.00`** + 网关与房间配置日常维护人工 **`2.32h × $100.00/h = $232.00`** = **`$290.00/月`**。
>   - **净节省（Net Savings vs Path A）**：**`-$9,210.00/月`**（成本降低 **`96.95%`**）。

| 评估方案 | 商业语音平台抽成 / 冗余 Token 与算力成本 | 跨窗口手工传话、语音集成与维护人工（`$100/h`） | 月度总 TCO | 相对 Path A 净节省 | 核心架构交付收益 |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Path A：商业按分钟抽成语音 SaaS + 宿主轮询烧 Token + 人工复制传话** | `$5,220.00` | `42.8h` (`$4,280.00`) | **`$9,500.00`** | Baseline | 电话平台每分钟抽成高；多个终端 Agent 彼此失联全靠人肉传话 |
| **Path B：自写 FreeSWITCH 脚本 + 无鉴权内网穿透暴露本机 MCP** | `$1,330.00` | `18.4h` (`$1,840.00`) | **`$3,170.00`** | `-$6,330.00` (`-66.63%`) | 裸奔暴露本机 MCP 存在严重安全隐患，且缺乏统一多 Agent 群聊室 |
| **Path C：`Bulbula` + `WebAI2PC` + `gemlatch` + `aigit` 闭环栈** | **`$58.00`** | **`2.32h` (`$232.00`)** | **`$290.00`** | **`-$9,210.00` (`-96.95%`)** | **Docker 电话 Agent + OAuth 2.1 本机网关 + 0 等待卸载 + 多 Agent 群聊** |

- 🔗 **关联 7-Card 4:5 视觉评测报告**：[`workshops/github-trending-radar/cards.html`](../cards.html) · [`cards.en.html`](../cards.en.html)

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **使用 `FuturixAI-and-Quantum-Works/Bulbula` 容器化部署自托管电话语音智能体**：对接企业自有 SIP 干线与低延迟 STT/LLM/TTS 服务，消除第三方语音平台按分钟抽成。
- [ ] **通过 `cosmosomo/WebAI2PC` 强制实施 OAuth 2.1 + PKCE (`S256`) 与 RFC 8707 受众隔离**：任何网页端大模型访问本地开发机均须经过 `Cosmos Studio` 授权与受众令牌校验。
- [ ] **在满足 Google Developer Mode 前提的个人研发沙箱中启用 `DicSeek/gemlatch`**：将大文件阅读与耗时排查卸载给 Gemini Web，节约主编码智能体 Token 配额。
- [ ] **利用 `beyondworks/aigit` 建立本机与跨 SSH 多智能体协同房间**：让 Claude Code、Codex 与 Cursor 通过 `aigit_*` 工具在同一个本地群聊室中通过 `@mention` 自动交接任务。

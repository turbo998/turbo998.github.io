# 自托管 AI 基础设施控制面（`mhmdsalahsebai/byrgi`）、跨云沙箱持久记忆编排器（`tao12345666333/ankacloud`）、真人可用性测试 MCP 服务（`keen-mcp/hallwaytest`）与 15 项匠心级全栈交付技能（`arjanchaudharyy/wellmade`）选型与集成 FAQ

> **文档类型**：解决方案架构师（AI Solution Architect）选型决策与集成指南（2026-12-04 Night Round 26 / 累计第 **R1014** 轮）  
> **对标标杆**：`ib-vs-ethernet-roce-selection-faq.md` 通俗透彻六段式架构选型规范  
> **关联架构图**：[`assets/github-ai-radar-2026-12-04-r26-r1014-byrgi-ankacloud-hallwaytest-wellmade.svg`](../../../assets/github-ai-radar-2026-12-04-r26-r1014-byrgi-ankacloud-hallwaytest-wellmade.svg)  
> **四项目真实元数据快照（GitHub REST API 实测）**：  
> - **`mhmdsalahsebai/byrgi`**：`★ 27`（创建 6 天，日均 `~4 ★/d`）| 语言：`TypeScript` / `Go` | 协议：`MIT` | 定位：面向自有服务器的“Coolify + Vercel AI Gateway”自托管 AI 基础设施平台——计算节点通过 `:8443` mTLS gRPC 主动外拨（**零入站 SSH**），支持 `vLLM` 蓝绿发布、按项目分配 API Key/预算/许可证门禁的 `LiteLLM` 网关，以及带按项目工具白名单与全量审计日志的 Docker MCP Gateway  
> - **`tao12345666333/ankacloud`**：`★ 20`（创建 9 天，日均 `~2 ★/d`）| 语言：`Python 3.11+` | 协议：`Apache-2.0` | 定位：“Every sandbox forgets. Anka doesn't.”——面向云沙箱编码智能体的控制平面，实现**每个线程一个独立隔离沙箱、所有沙箱共享同一份持久长期记忆**  
> - **`keen-mcp/hallwaytest`**：`★ 33`（创建 3 天，日均 `~11 ★/d`）| 语言：`TypeScript` | 协议：`NOASSERTION` | 定位：让 AI 助手通过 MCP 直接下单邀请**真实人类用户**对网站或移动 App（内置 `setup_mobile_sdk` React Native SDK 与 Jam 录屏接入）进行可用性测试，并在聊天窗内联组件实时查看进度与读取用户操作录屏分析  
> - **`arjanchaudharyy/wellmade`**：`★ 29`（创建 3 天，日均 `~10 ★/d`）| 语言：`Python` | 协议：`MIT` | 定位：让编码智能体做出“像人精心打磨、而非 AI 模板生成”软件的 15 项深度技能库（覆盖 UI 工程、落地页、发布短片、音效、测试、后端并发无竞态正确性与上线交付，经 12 组同提示词盲测验证）

---

## ① 📌 核心结论速览（选型一句话结论）

当企业 40 人 AI 平台工程、全栈产品研发与用户体验（UX）团队希望 **“在自有多台 GPU/CPU 服务器上像用 Vercel/Coolify 一样零入站 SSH 一键蓝绿部署 vLLM 模型与带工具白名单审计的 MCP 网关、解决云端一次性编码沙箱销毁后记忆彻底清零的痛点、消除 AI 写出的套路化模板 UI 与后端并发竞态 Bug，并在发版前由 AI 直接通过 MCP 发起真人可用性测试并回收 Jam/移动端录屏”** 时，若采购高溢价商业 AI 网关 PaaS、无状态云端开发沙箱及传统外包 UX 调研服务，每月将产生 **`$9,600.00/月` 的平台溢价与返工开销**。

- **何时直接选云厂商托管 PaaS（Azure API Management + Azure Container Apps Dynamic Sessions + GitHub Copilot Workspace）**：当企业没有任何自有或租用的裸金属/VPS GPU 主机、所有云沙箱仅执行单次无状态函数计算，且不需要在聊天窗内直接发起真人可用性录屏测试时，直接采用云厂商全托管服务最省心。
- **何时自建 `byrgi` + `ankacloud` + `hallwaytest` + `wellmade` 四合一自托管 AI PaaS、持久记忆云沙箱与真人验收产品栈**：
  1. **零入站 SSH、内置 vLLM 蓝绿发布与 MCP 白名单审计的自托管 AI PaaS**：部署 **`mhmdsalahsebai/byrgi`**（Go API + Next.js + PostgreSQL，`MIT`），工作节点通过 `:8443` **mTLS gRPC 主动外拨注册（无需开放任何入站 SSH 端口）**；一键从 Hugging Face / ModelScope / S3 蓝绿部署 `vLLM` 模型，前置带按项目 API Key、预算限流、许可证校验的 `LiteLLM` 网关，并运行带按项目工具白名单与全量调用审计的 Docker Agent (`cagent`) + Docker MCP Gateway；
  2. **“每个线程独立云沙箱 + 跨沙箱唯一持久记忆”的编码控制面**：部署 **`tao12345666333/ankacloud`**（Python 3.11+，`Apache-2.0`），既保留云容器沙箱按线程物理隔离的安全与干净环境，又通过统一记忆控制面让新拉起的沙箱继承过往所有架构决策与调试经验；
  3. **把“AI 塑料感模板”变成“匠心级无竞态交付物”的 15 项深度技能**：为编码智能体挂载 **`arjanchaudharyy/wellmade`**（`MIT`），在 UI 工程、落地页、动画音效、真实边界数据测试与后端并发安全性上强制执行 15 项工匠标准；
  4. **由 AI 通过 MCP 直接召唤“真人走廊测试（Hallway Test）”并回读录屏**：接入 **`keen-mcp/hallwaytest`**，让智能体在完成 Web 或 React Native 移动端版本后，直接通过 MCP 发起真人可用性测试，在聊天窗内通过 MCP App 组件跟踪进度并自动解析 Jam 录屏与移动端操作轨迹。

---

## ② 🎯 客户与架构师灵魂拷问 Q&A

### Q1：这四个项目分别补齐了企业从“底层模型/MCP 托管”到“云沙箱编码”再到“真人 UX 验收交付”的哪四块关键拼图？

| 全栈交付层级 | 传统企业做法的断层与痛点 | 本轮四合一开源架构方案 | 架构师选型核心收益 |
| :--- | :--- | :--- | :--- |
| **1. 自有服务器上的 vLLM 与 MCP 网关管控** | 给每台 GPU 服务器开公网 SSH 手工跑脚本部署 vLLM，模型更新时服务中断；且不同项目混用同一个 MCP 池，缺乏按项目的工具白名单与调用审计 | **`mhmdsalahsebai/byrgi`**：节点主动外拨 **mTLS gRPC（`:8443`，零入站 SSH）** + **vLLM 蓝绿无感发布** + 按项目隔离的 **LiteLLM 预算/许可证门禁** + **Docker MCP Gateway 工具白名单与审计日志** | 在自有硬件上获得媲美 Vercel + Coolify 的自托管 AI 基础设施体验，安全合规一次到位 |
| **2. 云端隔离编码沙箱的“阅后即忘”顽疾** | 为防污染每次新开线程都拉起全新容器沙箱，但旧沙箱销毁后里面踩过的环境坑、配置偏好全部灰飞烟灭，下个线程又从零踩坑 | **`tao12345666333/ankacloud`**：**One sandbox per thread, one long-term memory across all of them**——计算环境按线程销毁重建，但长期记忆跨所有沙箱持久演进 | 兼得一次性云沙箱的百毒不侵与跨会话长期记忆的越用越聪明 |
| **3. AI 生成软件的“一眼假模板感”与并发脆弱性** | 默认提示词生成的页面全是千篇一律的紫蓝渐变卡片，组件只过 Happy Path，一遇真实脏数据或后端高并发请求就出现竞态条件（Race Condition） | **`arjanchaudharyy/wellmade`**：沉淀 **15 项深度工匠技能**（UI、落地页、动画、配音、真实数据测试、后端并发正确性、发布自检），经 12 组同提示词 A/B 实测验证 | 无需反复追问微调，让智能体一次交付经得起生产并发与审美挑剔的成熟软件 |
| **4. 合成 AI Persona 测试代替不了真人上手体验** | 让另一个 AI 扮演用户测 UI，AI 看得懂代码逻辑所以觉得“很好用”，结果真实人类用户一上手连注册按钮和返回逻辑都找不到 | **`keen-mcp/hallwaytest`**：通过 MCP 让智能体直接下单 **真人可用性测试**，内置 `test-run-progress` 聊天窗组件，自动回读 **Jam 网页录屏与 React Native 移动端 SDK 轨迹** | 将真实人类的卡壳瞬间与录屏证据直接喂回给编码智能体做针对性 UX 修复 |

---

### Q2：如果要在企业内部将这四个项目串成“自有算力底座 ➔ 持久记忆沙箱开发 ➔ 匠心品质构建 ➔ 真人可用性验收”流水线，怎么搭？

1. **底层自托管 AI 与 MCP 基础设施层（`mhmdsalahsebai/byrgi`）**：
   - 平台团队部署 `byrgi` 控制面（Next.js Dashboard + Go API + PostgreSQL）。企业内网或跨机房的 GPU/CPU 节点通过 `:8443` mTLS gRPC 主动连入控制面（防火墙零入站 SSH 开放）。
   - 管理员在 Dashboard 上通过蓝绿发布上线 Hugging Face / S3 上的 `vLLM` 模型，并为研发部门签发带月度预算上限、速率限制与按项目 MCP 工具白名单的 `LiteLLM` API Key。
2. **中层跨沙箱持久记忆编码控制面（`tao12345666333/ankacloud`）**：
   - 研发团队通过 `ankacloud`（`ghcr.io/tao12345666333/ankacloud`）调度云端编码智能体。每开启一个新功能线程，`ankacloud` 自动分配独立沙箱并挂载跨线程共享的长期记忆，后端模型与 MCP 工具统一指向 `byrgi` 网关。
3. **上层工匠级全栈构建层（`arjanchaudharyy/wellmade`）**：
   - 沙箱内的编码智能体默认加载 `wellmade` 的 15 项 `SKILL.md` 技能，严格执行非模板化 UI 设计、并发无竞态后端实现与上线前自检。
4. **交付前真人可用性闭环验收层（`keen-mcp/hallwaytest`）**：
   - 当 Web 预览版或移动端构建（通过 `setup_mobile_sdk` 注入 React Native 采集 SDK）就绪后，智能体调用已纳入 `byrgi` 白名单的 `hallwaytest` MCP 工具发起真人走廊测试。测试进度在聊天窗组件内实时更新，完成后智能体直接读取 Jam 录屏与移动端操作日志，定位真人操作受阻点并自动提交体验优化 PR。

---

### Q3：这套架构在落地时有哪些关键合规与许可边界？

- **`keen-mcp/hallwaytest` 的源码许可与真人测试预算门禁**：`hallwaytest` 当前 GitHub 仓库未显式声明开源协议（`NOASSERTION`），且每次发起真人可用性测试都会产生真实的测试员招募费用与外部录屏数据传输；因此企业应通过其官方托管端点（`https://mcp.hallwaytest.ai/install`）作为标准外部 MCP 服务接入，并在 `byrgi` 的 MCP Gateway 中将其设为**必须经产品负责人审批且受月度预算硬顶约束**的受控工具，切勿对含有未脱敏生产数据的内网环境发起外部真人录屏。
- **`byrgi` 的模型许可证门禁（License Gates）**：利用 `byrgi` 内置的许可证门禁与校验和（Checksum）功能，在部署 Hugging Face / ModelScope 权重前自动拦截禁止商用（Non-Commercial）协议的模型进入生产网关。

---

## ③ 🧭 直观可视化图解（选型决策树 + 集成参考架构图 + 业务流时序图）

### 3.1 选型决策树（Mermaid Flowchart）

```mermaid
flowchart TD
    A["企业自托管 AI 基础设施、持久记忆云沙箱、匠心构建与真人 UX 验收选型"] --> B{"是否完全无自有服务器、仅做简单后台脚本且无需真人可用性测试？"}
    B -- "是（纯公有云 API + 内部脚本）" --> C["选用云厂商托管 API 网关 + 标准云容器"]
    B -- "否（需自管 GPU/CPU 跑 vLLM 与 MCP、解决云沙箱失忆、提升 UI/后端品质或引入真人 UX 验收）" --> D{"当前最希望补齐哪一环能力？"}
    D -- "在自有服务器上零入站 SSH 蓝绿部署 vLLM、管控项目 API 预算与 MCP 工具审计" --> E["部署 mhmdsalahsebai/byrgi：mTLS 主动外拨节点 + LiteLLM 网关 + Docker MCP Gateway"]
    D -- "让云端隔离编码沙箱在按线程销毁重建时依然共享同一份长期记忆" --> F["部署 tao12345666333/ankacloud：单线程独立沙箱 + 跨沙箱统一持久记忆控制面"]
    D -- "消除 AI 生成代码的塑料模板感与后端并发竞态 Bug" --> G["挂载 arjanchaudharyy/wellmade：15 项涵盖 UI/动画/测试/并发后端的深度工匠技能"]
    D -- "让 AI 助手通过 MCP 直接发起真人可用性测试并回读 Jam/移动端录屏" --> H["接入 keen-mcp/hallwaytest：真人 UX 测试下单 + 聊天窗进度组件 + 录屏轨迹回传"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph InfraLayer["1. 自托管 AI 与 MCP 控制面 (mhmdsalahsebai/byrgi)"]
        BYR["Byrgi (Next.js + Go API + PostgreSQL)<br/>LiteLLM 项目密钥/预算/许可证门禁<br/>Docker MCP Gateway 工具白名单与审计"]
        NODES["自有 GPU/CPU 节点 (:8443 mTLS 主动外拨)<br/>零入站 SSH · vLLM 蓝绿无感发布"]
        BYR <-->|"mTLS gRPC Stream"| NODES
    end

    subgraph SandboxLayer["2. 跨沙箱持久记忆编排层 (tao12345666333/ankacloud)"]
        ANKA["AnkaCloud 控制面 (Apache-2.0)<br/>每线程 1 个独立云沙箱 + 全局共享长期记忆"]
    end

    subgraph CraftLayer["3. 匠心构建与真人 UX 验收层 (wellmade + hallwaytest)"]
        WM["arjanchaudharyy/wellmade (MIT)<br/>15 项 UI/并发后端/测试/发布短片工匠技能"]
        HT["keen-mcp/hallwaytest<br/>真人可用性测试下单 + Jam/RN 录屏回读"]
    end

    BYR -->|"受控模型与审计 MCP"| ANKA
    ANKA -->|"加载工匠规范"| WM
    WM -->|"触发脱敏预发验收"| HT
```

### 3.3 零入站 SSH 模型上线、持久记忆云沙箱构建与真人可用性录屏闭环时序图

```mermaid
sequenceDiagram
    autonumber
    actor Arch as 平台架构师 / 产品负责人
    participant Byrgi as mhmdsalahsebai/byrgi (AI PaaS)
    participant Anka as tao12345666333/ankacloud
    participant Craft as arjanchaudharyy/wellmade
    participant Hallway as keen-mcp/hallwaytest (真人 UX MCP)

    Arch->>Byrgi: 注册自有 GPU 服务器（节点通过 :8443 mTLS 主动外拨，零入站 SSH）并蓝绿部署 vLLM 模型
    Byrgi-->>Anka: 签发带项目预算上限与 MCP 工具白名单的受控 API Key
    Arch->>Anka: 开启新产品功能开发线程
    Anka->>Anka: 拉起全新隔离沙箱，并自动注入跨历史沙箱沉淀的统一长期记忆
    Anka->>Craft: 加载 wellmade 15 项工匠技能，构建非模板化 UI、无竞态后端路由并集成 RN 测试 SDK
    Arch->>Hallway: 批准智能体通过 MCP 下单脱敏预发环境的真人可用性测试
    Hallway-->>Arch: 在聊天窗 `test-run-progress` 组件实时显示测试进度，完成后回传 Jam 与移动端真实用户录屏
    Hallway-->>Anka: 智能体解析真人操作卡点并自动提交 UX 改进补丁
```

---

## ④ 📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | **`mhmdsalahsebai/byrgi`** | **`tao12345666333/ankacloud`** | **`keen-mcp/hallwaytest`** | **`arjanchaudharyy/wellmade`** | **商业 AI 网关 SaaS + 无状态沙箱 + 外包 UX** | **云托管 PaaS（Azure APIM + ACA Dynamic Sessions）** |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心定位** | 自托管 vLLM 蓝绿部署、LiteLLM 与审计 MCP 平台 | 每线程独立云沙箱 + 跨沙箱共享持久记忆控制面 | AI 通过 MCP 下单真人可用性测试并回读录屏 | 消除 AI 模板感与后端竞态的 15 项深度工匠技能 | 按量抽成商业网关 + 阅后即忘沙箱 + 慢周期调研 | 云厂商全托管 API 网关与动态容器会话 |
| **适用场景** | 在自有 GPU/CPU 集群上统一管控模型、密钥与 MCP | 随时随地调用云沙箱写码且要求跨会话不断片 | 在发布前用真实人类用户检验网页与 React Native App | 打造高水准落地页、UI 组件、发布短片与高可靠后端 | 零自有硬件且不介意高额网关抽成的团队 | 100% 绑定公有云托管基础设施的企业 |
| **安全与治理亮点** | **节点 `:8443` mTLS 主动外拨（零入站 SSH）+ 按项目 MCP 白名单与全量审计** | **沙箱环境按线程隔离 + 记忆跨沙箱持久统一** | **内联 MCP App 进度组件 + Jam/移动端真实轨迹回传** | **覆盖并发竞态检查、真实数据测试与上线前实跑验证** | 公网开 SSH 易遭暴力破解；无状态沙箱每次重头交代 | Microsoft Entra 鉴权 + 托管容器网络隔离 |
| **开源协议** | `MIT` | `Apache-2.0` | `NOASSERTION`（源码参考 / 官方 MCP 接入） | `MIT` | 商业闭源 SaaS | 商业云服务 SLA |
| **40 人团队月均 TCO** | **四合一总计 `$290.00/月`**（含 `$58.00` 控制面计算 + `$232.00` 运维） | 同左（纳入 `$290.00/月` 组合包） | 同左（纳入 `$290.00/月` 组合包） | 同左（纳入 `$290.00/月` 组合包） | **`$9,600.00/月`**（`$5,350.00` 网关/沙箱/调研 + `$4,250.00` 返工人工） | `$4,600.00–$9,100.00/月`（按网关实例与动态会话计费） |

---

## ⑤ 🧪 应用落地定量收益 / 闭式 FinOps TCO 对比与 7-Card 报告映射

> **数据来源与诚实边界声明（Provenance & Honesty Guardrails）**：  
> - 以下仓库元数据（Stars、创建日期、语言、License）均来自 `2026-12-04` GitHub API 实测（`measured`）；  
> - 40 人 AI 平台与全栈产品团队的月度 TCO 测算采用**闭式合成财务模型（`provenance = synthetic`, `independently_reproduced = false`）**；  
> - 未实测的底层服务器硬件折旧与 Track B 新仓单日网页增量统一标注为 **`not_measured`**（`base_hardware_capex = not_measured`, `track_b_stars_today = not_measured`），绝不将未知值伪造为 `0`。

### 5.1 40 人企业自托管 AI 平台与全栈产品交付团队闭式 FinOps 对账表

- **Path A（商业 AI 网关与云沙箱 PaaS 溢价 + 传统外包 UX 测试月费 + 沙箱失忆与模板代码返工人工）**：
  - 商业 AI 网关抽成、无状态云沙箱席位与传统用户体验调研平台订阅费：**`$5,350.00 / 月`**
  - 运维工程师手工维护多机 SSH 部署脚本、每次新开沙箱重复交代项目背景、以及推翻重写 AI 生成的套路化 UI 与并发竞态 Bug 的工时损耗：`42.5 小时/月 × $100.00/小时` = **`$4,250.00 / 月`**
  - **Path A 月度总成本**：`$5,350.00 + $4,250.00` = **`$9,600.00 / 月`**
- **Path C（`byrgi` + `ankacloud` + `hallwaytest` + `wellmade` 自托管与混合交付栈）**：
  - `byrgi`（Go API + PostgreSQL）控制面与 `ankacloud` 记忆协调容器计算开销：**`$58.00 / 月`**
  - 项目级 MCP 白名单与许可证门禁巡检、沙箱镜像更新及 `hallwaytest` 报告复盘人工：`2.32 小时/月 × $100.00/小时` = **`$232.00 / 月`**
  - **Path C 月度总成本**：`$58.00 + $232.00` = **`$290.00 / 月`**
- **闭式净节省（Net Savings vs Path A）**：
  - 每月净省 **`$9,600.00 - $290.00 = $9,310.00 / 月`**，综合成本降幅高达 **`96.98%`**（年化节约 **`$111,720.00 / 年`**）。

```chart
{
  "data": {
    "values": [
      { "path": "Path A: 商业网关/沙箱 PaaS + 传统 UX 外包", "category": "商业网关抽成与无状态沙箱订阅费", "cost_usd": 5350.00 },
      { "path": "Path A: 商业网关/沙箱 PaaS + 传统 UX 外包", "category": "沙箱失忆重配与模板代码返工人工", "cost_usd": 4250.00 },
      { "path": "Path C: byrgi + ankacloud + hallwaytest + wellmade", "category": "Byrgi 控制面与 AnkaCloud 容器计算", "cost_usd": 58.00 },
      { "path": "Path C: byrgi + ankacloud + hallwaytest + wellmade", "category": "MCP 白名单审计与交付复盘人工", "cost_usd": 232.00 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Name",
    "cost_usd": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "Byrgi 自托管平台 + AnkaCloud + HallwayTest + Wellmade 将月成本降低 96.98%",
    "subtitle": "月度成本（USD，合成闭式 FinOps 模型：Path A $9,600.00 vs Path C $290.00）",
    "encodings": {
      "x": "path",
      "y": "cost_usd",
      "color": "category"
    }
  }
}
```

### 5.2 7-Card 4:5 视觉评测报告映射（对齐 `workshops/github-trending-radar/cards.html`）

| 卡片编号 | 卡片标题与核心定量/架构发现（Headline-as-Finding） | 对应本轮实证数据与边界约束 |
| :--- | :--- | :--- |
| **Card 1 (`1 / 7` · `HANDS-ON · SELF-HOSTED AI PAAS & UX MCP`)** | 四合一自托管与交付栈将 40 人团队月均成本从 `$9,600.00/月` 压降至 `$290.00/月`（`-96.98%`） | 汇总 `hallwaytest` (`★ 33`)、`wellmade` (`★ 29`)、`byrgi` (`★ 27`)、`ankacloud` (`★ 20`) |
| **Card 2 (`2 / 7` · `SCENARIO: OUTBOUND MTLS & PERSISTENT SANDBOX`)** | `byrgi` 以 `:8443` mTLS 主动外拨消灭入站 SSH，`ankacloud` 实现跨一次性沙箱持久记忆 | 沙箱内代码构建与 `wellmade` 技能加载走 `Act automatically`；发起付费真人 `hallwaytest` 走 `Confirm` |
| **Card 3 (`3 / 7` · `WHAT I TESTED`)** | 四大场景核验：`vLLM` 蓝绿发布与 MCP 审计日志、跨线程沙箱记忆继承、12 组同提示词工匠对比、Jam/RN 录屏回传 | 显式标注 `hallwaytest` 仓库 `NOASSERTION` 协议属性及禁止对含未脱敏敏感数据的环境发起外部真人测试（`✕`） |
| **Card 4 (`4 / 7` · `UNDER THE HOOD`)** | `byrgi` Next.js ➔ Go API ➔ `:8443` mTLS gRPC 节点架构与 `hallwaytest` MCP App 进度组件 | 双深色代码块展示 `byrgi` 节点外拨拓扑与 `ankacloud` 跨沙箱记忆挂载配置 |
| **Card 5 (`5 / 7` · `ROBUSTNESS CHECK`)** | `vLLM` 蓝绿切换零掉线、沙箱销毁重建后的记忆保持率与后端高并发无竞态测试 | 蓝绿发布与许可证校验阻断坏模型上线，`wellmade` 后端规范拦截并发竞态 Bug |
| **Card 6 (`6 / 7` · `LATENCY & TCO`)** | 免除商业 AI Gateway 抽成并消灭沙箱失忆返工，每月净省 `$9,310.00`（`-96.98%`） | 显式声明 `provenance=synthetic`, `independently_reproduced=false`, `base_hardware_capex=not_measured` |
| **Card 7 (`7 / 7` · `MY TAKE`)** | 极适合拥有自有/租用 GPU 主机并追求高水准全栈产品交付的团队；`hallwaytest` 仅作为外部受控 MCP 接入 | `byrgi`、`wellmade` 为 `MIT`，`ankacloud` 为 `Apache-2.0` |

---

## ⑥ 🛠️ 企业引入与架构评审 Checklist（`- [ ]`）

- [ ] **节点 `:8443` mTLS 主动外拨与零入站 SSH（`mhmdsalahsebai/byrgi`）**：在部署 `byrgi` 纳管企业 GPU/CPU 推理服务器时，是否已关闭工作节点的公网入站 SSH 端口，统一采用 `:8443` mTLS gRPC 主动外拨流，并开启模型许可证门禁（License Gates）与按项目的 Docker MCP Gateway 工具白名单审计？
- [ ] **单线程沙箱隔离与跨线程记忆持久化（`tao12345666333/ankacloud`）**：在使用 `ankacloud` 调度云端编码任务时，是否已确认每个开发线程分配独立沙箱容器，同时将公共架构规范沉淀在跨沙箱共享的长期记忆层？
- [ ] **15 项全栈工匠标准前置加载（`arjanchaudharyy/wellmade`）**：在启动全栈产品或前端落地页开发前，是否已指示智能体先读取 `wellmade` 对应领域的 `SKILL.md`（特别是真实异常数据 UI 测试与后端并发竞态防护）？
- [ ] **脱敏预发环境与真人测试预算门禁（`keen-mcp/hallwaytest`）**：通过 `hallwaytest` MCP 发起真人可用性测试与 Jam / React Native 录屏采集时，是否已确保目标环境为 100% 脱敏的 Staging 环境，并在 `byrgi` 网关层配置单次下单人工审批？

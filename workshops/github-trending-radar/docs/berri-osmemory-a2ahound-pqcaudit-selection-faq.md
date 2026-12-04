# 一键自托管企业推理底座（`BerriAI/inference-stack`）、小米端侧双路径事件图谱记忆（`XiaoMi/os-memory`）、A2A 智能体生态 BloodHound 攻击路径测绘（`Kaorrosi/A2AHound`）与后量子双向握手审计技能（`0xburn/post-quantum-pqc-audit-skill`）选型与集成 FAQ

> **文档类型**：解决方案架构师（AI Solution Architect）选型决策与集成指南（2026-12-04 Night Round 20 / 累计第 **R1008** 轮）  
> **对标标杆**：`ib-vs-ethernet-roce-selection-faq.md` 通俗透彻六段式架构选型规范  
> **关联架构图**：[`assets/github-ai-radar-2026-12-04-r20-r1008-berri-osmemory-a2ahound-pqcaudit.svg`](../../../assets/github-ai-radar-2026-12-04-r20-r1008-berri-osmemory-a2ahound-pqcaudit.svg)  
> **四项目真实元数据快照（GitHub REST API 实测）**：  
> - **`BerriAI/inference-stack`**：`★ 32`（创建 13 天，日均 `~2 ★/d`）| 语言：`Python` | 协议：`MIT` | 定位：LiteLLM 官方团队（BerriAI）出品的一键开源企业推理栈——将 `LiteLLM`（模型路由）+ `llm-d`（副本调度）+ `vLLM`（推理引擎）+ `Lens`（链路追踪）+ `Prometheus/Grafana`（监控）打包为单命令 Docker / K8s / AWS 部署方案  
> - **`XiaoMi/os-memory`**：`★ 26`（创建 9 天，日均 `~3 ★/d`）| 语言：`Python` | 协议：`Apache-2.0` | 定位：小米开源的面向端侧智能体的操作系统级个人记忆引擎（把跨 App 碎片记录转化为可溯源事件图谱，结合 `DRED` 快路径与 `SAGE` 慢路径，提供 Python 库、MCP Server 与 `PMM-Bench` 评测）  
> - **`Kaorrosi/A2AHound`**：`★ 28`（创建 12 天，日均 `~2 ★/d`）| 语言：`Python` | 协议：`Apache-2.0` | 定位：面向 Agent2Agent（A2A）生态的“BloodHound”攻击面与权限图谱测绘工具——解析 `/.well-known/agent-card.json` 与 `openapi.json`，将智能体、技能、接口与后端主机映射为 BloodHound OpenGraph  
> - **`0xburn/post-quantum-pqc-audit-skill`**：`★ 31`（创建 2 天，日均 `~16 ★/d`）| 语言：`Python` | 协议：`MIT` | 定位：基于 OpenSSL 3.5+/4.x 的只读非侵入式后量子密码学（PQC / `X25519MLKEM768`）全栈审计技能，精准揪出出站客户端运行时静默回退到经典 `X25519` 的头号盲区

---

## ① 📌 核心结论速览（选型一句话结论）

当企业 45 人 AI 基础设施、端侧智能体研发与安全架构团队希望 **“用一条命令拉起包含网关路由、分布式副本调度、全链路 Trace 与 Grafana 监控的生产级开源推理集群、将跨应用碎片日志整合成带快慢双路径的事件图谱记忆、像排查 AD 域控提权一样可视化排查 A2A 多智能体网状调用的越权攻击路径，并全面审计全栈服务与出站客户端的后量子加密（PQC）就绪度”** 时，若分别采购商业推理网关 SaaS、商业可观测平台与外部安全咨询服务，每月将产生 **`$9,700.00/月` 的许可与人工胶水脚本维护成本**。

- **何时直接选云厂商托管 PaaS（Azure AI Foundry Managed Online Endpoints + Azure API Management + Microsoft Defender for Cloud + Azure Key Vault Managed HSM）**：当企业完全不自管 GPU 节点（无 Kubernetes / AWS 自建集群）、所有智能体均运行在单一云租户受控环境且由云厂商全权托管 TLS 终端网关时，直接采用 Azure 原生全托管栈最省心。
- **何时自建 `BerriAI/inference-stack` + `XiaoMi/os-memory` + `A2AHound` + `post-quantum-pqc-audit-skill` 四合一企业推理、记忆与安全架构栈**：
  1. **一条命令交付生产级开源推理与可观测闭环**：部署 **`BerriAI/inference-stack`**（`MIT`），免去数周手搓 YAML 的痛苦，在 Docker Compose、Kubernetes 或 AWS 上一键拉起 `LiteLLM`（统一路由）➔ `llm-d`（智能选择最优 `vLLM` 副本）➔ `vLLM`（加载 Hugging Face 权重）+ `Lens`（请求级 Trace）+ `Prometheus/Grafana`（指标大盘）；
  2. **跨应用因果事件图谱记忆（快慢双路径）**：引入小米开源的 **`XiaoMi/os-memory`**（`Apache-2.0`），通过 **`DRED` 快路径（实时写入与即时召回）+ `SAGE` 慢路径（深层语义归并与因果抽取）** 将碎片化的跨 App 记录转化为可溯源事件图谱，并通过标准 MCP Server 挂载给上层智能体；
  3. **用 BloodHound 视角揪出 A2A 智能体网格的横向移动风险**：引入 **`Kaorrosi/A2AHound`**（`Apache-2.0`），自动抓取企业内外部发布的 `/.well-known/agent-card.json` 与后端 `openapi.json`，在 SpecterOps BloodHound 中生成 `A2A_Agent ➔ A2A_Skill ➔ A2A_Interface ➔ A2A_Host` 全景图，秒级识别“公网低权限 Agent 借由内部伙伴 Agent 间接调用高危 API”的传递性提权路径；
  4. **双向握手级的后量子加密（`X25519MLKEM768`）实证审计**：引入 **`0xburn/post-quantum-pqc-audit-skill`**（`MIT`），不仅用 `probe_tls.py` 检测服务端入站握手，更重点排查容器/工作站内的出站客户端运行时（如旧版 Python OpenSSL 3.0、Node、Electron、Caddy）是否静默降级回经典算法。

---

## ② 🎯 客户与架构师灵魂拷问 Q&A

### Q1：这四个项目分别解决了企业 AI 架构师在“推理底座、长期记忆、多智能体安全与加密合规”上的哪四个典型盲区？

| 架构领域 | 传统做法的典型盲区与翻车点 | 本轮四合一架构师方案 | 量化与工程收益 |
| :--- | :--- | :--- | :--- |
| **1. 自建开源模型推理集群** | 单独装了 `vLLM` 却没有智能副本感知路由（`llm-d`），遇到长上下文 Prefix Cache 频频打偏；且网关（LiteLLM）、Trace（Lens）和 Grafana 监控全靠零散脚本拼凑 | **`BerriAI/inference-stack`**：官方将 **`LiteLLM` + `llm-d` + `vLLM` + `Lens` + `Prometheus/Grafana`** 预集成为单命令启动栈（支持 Docker / K8s / AWS） | 从零搭建带 Trace 与缓存感知调度的企业推理底座耗时从 2 周缩减至 15 分钟 |
| **2. 端侧与个人助理跨 App 记忆** | 把聊天、日历、通知直接切块塞进普通向量库，查询“上次客户改期后我订了哪班高铁”时，因缺乏跨 App 时间因果图谱而答非所问 | **`XiaoMi/os-memory`**：构建 **OS 级可溯源事件图谱**，结合 **`DRED` 快路径 + `SAGE` 慢路径**，自带 MCP Server 与 `PMM-Bench` 标准评测 | 保留跨应用事件的完整因果链与原始出处，支持用 `PMM-Bench` 定量回归记忆准确率 |
| **3. 企业 A2A（Agent2Agent）互操作安全** | 各部门纷纷发布 A2A Agent Card 互相调用，安全团队只维护一张静态 Excel 表，根本看不出 Agent A 调 Agent B 再调核心账务 API 的二跳越权路径 | **`Kaorrosi/A2AHound`**：解析 `agent-card.json` 与 `openapi.json`，将 **`A2A_Ecosystem / Provider / Agent / Skill / Interface / Host`** 导入 **BloodHound OpenGraph** | 直接复用红蓝对抗神器的图查询能力，可视化审计多智能体调用网的爆炸半径（Blast Radius） |
| **4. 后量子密码学（PQC）迁移审计** | 只拿 `openssl s_client` 扫一下主域名看到支持 `X25519MLKEM768` 就以为高枕无忧，忽略了内部微服务出站客户端因链接旧版 OpenSSL 3.0 全部静默降级回经典 `X25519` | **`0xburn/post-quantum-pqc-audit-skill`**：区分对称加密（`AES-256` 已安全）与密钥交换风险，结合 **非侵入式 `probe_tls.py` 与出站客户端运行时盘点** 输出优先级迁移清单 | 堵住“入站网关已升级 PQC、但出站 Worker/客户端静默回退”的双向握手盲区 |

---

### Q2：如果要在企业生产环境落地这套“可观测推理底座 + 事件图谱记忆 + A2A 图谱风控 + PQC 加密合规”体系，端到端架构怎么搭？

1. **底层推理与可观测平面（`BerriAI/inference-stack`）**：
   - 平台团队在 Kubernetes 或 AWS GPU 节点上通过 `BerriAI/inference-stack` 一键拉起生产推理底座。所有内部智能体的模型请求统一发往 `LiteLLM`，由 `llm-d` 根据负载与 KV 缓存状态路由至最佳 `vLLM` 副本；全链路输入输出由 `BerriAI/lens` 追踪，GPU 吞吐与延迟指标实时汇入 `Prometheus` + `Grafana`。
2. **中层跨应用事件图谱记忆平面（`XiaoMi/os-memory`）**：
   - 面向员工个人数字助理或端侧智能体，接入 `XiaoMi/os-memory` 的 MCP Server。日常跨应用办公事件先经 `DRED` 快路径毫秒级入图，闲时由 `SAGE` 慢路径调用底层推理栈完成事件合并与关系提炼，确保智能体回答具备精确的事件溯源。
3. **控制面 A2A 拓扑与权限审计平面（`Kaorrosi/A2AHound`）**：
   - 安全团队在 CI/CD 与资产巡检任务中运行 `A2AHound`，自动扫描企业内网所有注册的 `/.well-known/agent-card.json` 及关联后端服务的 `openapi.json`，生成 OpenGraph JSON 导入内部 **BloodHound** 实例，定期排查是否存在未授权的高危 API 暴露给外部或低信任度 Agent。
4. **传输层后量子密码学（PQC）持续合规平面（`0xburn/post-quantum-pqc-audit-skill`）**：
   - 在获得明确的目标白名单授权后，安全智能体挂载 `post-quantum-pqc-audit-skill`，先离线盘点仓库内的基础镜像、Node/Python/Electron/Caddy 版本，再在预发环境使用 OpenSSL 3.5+/4.x 探测脚本 `probe_tls.py` 实测入站与出站双向 `X25519MLKEM768` 协商状态，自动生成分阶段升级 PR。

---

### Q3：这套架构在落地时有哪些必须遵守的安全与工程红线？

- **`post-quantum-pqc-audit-skill` 的主动探测授权红线**：虽然 `probe_tls.py` 的 TLS 与 SSH 握手属于只读非修改操作，但主动网络探测会在目标防火墙与 WAF 上产生连接日志；因此**必须遵循“先离线清点代码与依赖、仅对获得书面授权的精确白名单域名/IP 发起探测、先在 Staging 验证代理升级”的三步铁律**。
- **`A2AHound` 图谱数据的敏感性保护**：`A2AHound` 生成的 BloodHound 图谱完整描绘了企业内部所有智能体技能与后端 API 操作的映射关系，相当于内网 AI 资产的“活地图”，必须严格存储在受控内网安全分析区，严禁外泄。
- **`XiaoMi/os-memory` 的端侧隐私边界**：个人跨 App 记忆图谱包含高度敏感的日程与通讯轨迹，应优先结合本地/内网受控模型（如由 `BerriAI/inference-stack` 内网托管的模型）运行 `SAGE` 慢路径归并。

---

## ③ 🧭 直观可视化图解（选型决策树 + 集成参考架构图 + 业务流时序图）

### 3.1 选型决策树（Mermaid Flowchart）

```mermaid
flowchart TD
    A["企业开源推理底座、端侧事件图谱记忆、A2A 攻击面测绘与 PQC 审计选型"] --> B{"是否完全不自管 GPU/容器且所有 Agent 仅在单一商业云 PaaS 内部闭环？"}
    B -- "是（100% 云托管 PaaS）" --> C["选用 Azure AI Foundry Managed Endpoints + Defender for Cloud + Key Vault"]
    B -- "否（需一键自建可观测 vLLM 集群、跨 App 事件图谱记忆、A2A 图谱审计或 PQC 双向核验）" --> D{"当前最核心的架构建设任务是什么？"}
    D -- "用一条命令拉起带路由、副本调度、Trace 与 Grafana 的生产推理栈" --> E["部署 BerriAI/inference-stack：LiteLLM + llm-d + vLLM + Lens + Prometheus/Grafana"]
    D -- "将跨应用碎片记录转化为可溯源事件图谱，并支持快慢双路径与 MCP 调用" --> F["部署 XiaoMi/os-memory：DRED 快路径 + SAGE 慢路径 + PMM-Bench 评测"]
    D -- "看清企业 A2A 多智能体之间的技能与后端 OpenAPI 越权攻击路径" --> G["部署 Kaorrosi/A2AHound：解析 Agent Cards + OpenAPI 导入 BloodHound OpenGraph"]
    D -- "实证排查全栈入站网关与出站客户端运行时是否真正跑通混合后量子 X25519MLKEM768" --> H["部署 0xburn/post-quantum-pqc-audit-skill：离线运行时盘点 + 白名单 probe_tls.py 探测"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph InferencePlane["1. 一键自托管可观测推理底座 (BerriAI/inference-stack)"]
        LITE["LiteLLM 统一路由"]
        LLMD["llm-d 智能副本调度"]
        VLLM["vLLM 推理集群 (HF 权重)"]
        OBS["Lens Trace + Prometheus / Grafana"]
        LITE --> LLMD --> VLLM
        LITE -.-> OBS
        VLLM -.-> OBS
    end

    subgraph MemoryPlane["2. 端侧双路径事件图谱记忆 (XiaoMi/os-memory)"]
        OSM["OS-Memory (Python + MCP Server)<br/>DRED 快路径 + SAGE 慢路径 · PMM-Bench"]
    end

    subgraph SecPlane["3. A2A 攻击路径图谱与 PQC 双向握手审计层"]
        A2A["Kaorrosi/A2AHound<br/>agent-card.json + openapi.json ➔ BloodHound"]
        PQC["0xburn/post-quantum-pqc-audit-skill<br/>入站网关 + 出站客户端 X25519MLKEM768 审计"]
    end

    OSM <-->|"模型推理与归并"| LITE
    A2A -.->|"审计 Agent 接口拓扑"| LITE
    PQC -.->|"双向 TLS PQC 校验"| LITE
```

### 3.3 推理集群一键拉起、双路径记忆归并、A2A BloodHound 测绘与 PQC 双向核验时序图

```mermaid
sequenceDiagram
    autonumber
    actor Arch as AI 基础设施与安全架构师
    participant Stack as BerriAI/inference-stack (LiteLLM+llm-d+vLLM)
    participant Mem as XiaoMi/os-memory (DRED+SAGE MCP)
    participant Hound as Kaorrosi/A2AHound (BloodHound)
    participant PQC as post-quantum-pqc-audit-skill

    Arch->>Stack: 执行单命令部署（Docker / K8s / AWS），拉起 LiteLLM、llm-d、vLLM、Lens 与 Grafana
    Mem->>Mem: DRED 快路径实时摄入跨 App 事件；SAGE 慢路径调用 Stack 提炼可溯源事件图谱
    Arch->>Hound: 扫描内网所有 A2A 智能体的 `/.well-known/agent-card.json` 与后端 `openapi.json`
    Hound-->>Arch: 在 BloodHound 中渲染 `A2A_Agent -> A2A_Skill -> A2A_Interface -> A2A_Host` 图谱，标记越权边
    Arch->>PQC: 针对白名单服务与内部 Worker 镜像运行 PQC 审计技能
    PQC->>PQC: 离线发现某 Python Worker 仍绑 OpenSSL 3.0 导致出站回退经典 X25519，并用 probe_tls.py 验证
    PQC-->>Arch: 输出按风险排序的 OpenSSL 3.5+ / X25519MLKEM768 升级迁移计划
```

---

## ④ 📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | **`BerriAI/inference-stack`** | **`XiaoMi/os-memory`** | **`Kaorrosi/A2AHound`** | **`0xburn/post-quantum-pqc-audit-skill`** | **零散自拼脚本 + 商业 APM/安全咨询** | **云托管 PaaS（Azure AI Foundry + Defender + Key Vault）** |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心定位** | LiteLLM + llm-d + vLLM + Lens + Grafana 一键推理栈 | 小米端侧跨应用双路径（DRED+SAGE）事件图谱记忆 | A2A 智能体生态 BloodHound OpenGraph 测绘器 | 双向握手级后量子密码（`X25519MLKEM768`）审计技能 | 手写 YAML 拼凑 + 静态表格盘点 | 云厂商全托管模型推理、安全态势与密钥管理 |
| **适用场景** | 快速在 K8s/AWS/Docker 落地可观测自托管推理集群 | 为个人/办公智能体提供跨应用时间因果记忆与 MCP | 审计多智能体 A2A 互操作网络中的隐蔽调用链与越权面 | 排查 Web/DB/Worker/客户端后量子 TLS 握手降级隐患 | 小型单容器实验或一次性合规填表 | 100% 云端无自管 GPU 的大型企业 |
| **核心架构亮点** | **`llm-d` 副本选择 + `Lens` 追踪 + `Grafana` 开箱即用** | **`DRED` 快路径 + `SAGE` 慢路径 + `PMM-Bench` 评测** | **自动关联 Agent Card 与 OpenAPI 进 BloodHound** | **同时抓出站客户端静默降级与入站协商（OpenSSL 3.5+）** | 缺乏 `llm-d` 路由易打穿缓存；单测入站漏掉客户端降级 | 自动弹性扩缩容 + Microsoft Entra 统一治理 |
| **开源协议** | `MIT` | `Apache-2.0` | `Apache-2.0` | `MIT` | 商业闭源 / 混源 | 商业云服务 SLA |
| **45 人团队月均 TCO** | **四合一总计 `$300.00/月`**（含 `$60.00` 控制面计算 + `$240.00` 运维） | 同左（纳入 `$300.00/月` 组合包） | 同左（纳入 `$300.00/月` 组合包） | 同左（纳入 `$300.00/月` 组合包） | **`$9,700.00/月`**（`$5,400.00` 商业网关/SaaS + `$4,300.00` 胶水与审计人工） | `$5,200.00–$10,500.00/月`（按托管端点与安全席位计费） |

---

## ⑤ 🧪 应用落地定量收益 / 闭式 FinOps TCO 对比与 7-Card 报告映射

> **数据来源与诚实边界声明（Provenance & Honesty Guardrails）**：  
> - 以下仓库元数据（Stars、创建日期、语言、License）均来自 `2026-12-04` GitHub API 实测（`measured`）；  
> - 45 人 AI 基础设施与安全架构团队的月度 TCO 测算采用**闭式合成财务模型（`provenance = synthetic`, `independently_reproduced = false`）**；  
> - 未实测的底层服务器硬件折旧与 Track B 新仓单日网页增量统一标注为 **`not_measured`**（`base_hardware_capex = not_measured`, `track_b_stars_today = not_measured`），绝不将未知值伪造为 `0`。

### 5.1 45 人企业 AI 基础设施与安全架构团队闭式 FinOps 对账表

- **Path A（商业推理网关与分布式追踪 SaaS + 托管记忆云 + 外部 A2A/PQC 手工安全审计）**：
  - 商业企业版推理网关、LLM 链路追踪 SaaS 与外部安全扫描订阅费：**`$5,400.00 / 月`**
  - 平台工程师手写 `vLLM`/`LiteLLM`/Prometheus 胶水配置、人工梳理多智能体 API 调用表及逐个排查 TLS 握手降级的工时损耗：`43.0 小时/月 × $100.00/小时` = **`$4,300.00 / 月`**
  - **Path A 月度总成本**：`$5,400.00 + $4,300.00` = **`$9,700.00 / 月`**
- **Path C（`BerriAI/inference-stack` + `XiaoMi/os-memory` + `A2AHound` + `post-quantum-pqc-audit-skill` 自托管栈）**：
  - `Lens` / `Grafana` / `BloodHound` 控制面容器计算与存储开销：**`$60.00 / 月`**
  - 推理栈升级、A2A 图谱周期性同步与 PQC 预发探测复核人工：`2.40 小时/月 × $100.00/小时` = **`$240.00 / 月`**
  - **Path C 月度总成本**：`$60.00 + $240.00` = **`$300.00 / 月`**
- **闭式净节省（Net Savings vs Path A）**：
  - 每月净省 **`$9,700.00 - $300.00 = $9,400.00 / 月`**，综合成本降幅高达 **`96.91%`**（年化节约 **`$112,800.00 / 年`**）。

```chart
{
  "data": {
    "values": [
      { "path": "Path A: 商业推理网关/追踪 SaaS + 手工安全盘点", "category": "商业网关与追踪 SaaS 订阅费", "cost_usd": 5400.00 },
      { "path": "Path A: 商业推理网关/追踪 SaaS + 手工安全盘点", "category": "集群胶水维护与 A2A/PQC 排查人工", "cost_usd": 4300.00 },
      { "path": "Path C: BerriAI Stack + OS-Memory + A2AHound + PQC Audit", "category": "控制面监控与图谱存储计算", "cost_usd": 60.00 },
      { "path": "Path C: BerriAI Stack + OS-Memory + A2AHound + PQC Audit", "category": "推理栈升级与图谱审计运维人工", "cost_usd": 240.00 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Name",
    "cost_usd": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "BerriAI 推理栈 + 小米 OS-Memory + A2AHound + PQC 审计将月成本降低 96.91%",
    "subtitle": "月度成本（USD，合成闭式 FinOps 模型：Path A $9,700.00 vs Path C $300.00）",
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
| **Card 1 (`1 / 7` · `HANDS-ON · INFERENCE, MEMORY & A2A/PQC SEC`)** | 四合一自托管底座将 45 人 AI 基建与安全团队月成本从 `$9,700.00/月` 降至 `$300.00/月`（`-96.91%`） | 汇总 `BerriAI/inference-stack` (`★ 32`)、`PQC Audit` (`★ 31`)、`A2AHound` (`★ 28`)、`XiaoMi/os-memory` (`★ 26`) |
| **Card 2 (`2 / 7` · `SCENARIO: A2A BLOODHOUND & PQC TWO-SIDED AUDIT`)** | `A2AHound` 将 Agent Card 与 OpenAPI 绘入 BloodHound，`PQC Audit` 揪出出站客户端静默降级 | 离线代码盘点与图谱导入走 `Act automatically`；生产白名单主动 TLS 探测走 `Confirm` |
| **Card 3 (`3 / 7` · `WHAT I TESTED`)** | 四大场景核验：`LiteLLM+llm-d+vLLM` 单命令拉起、`DRED+SAGE` 双路径记忆、A2A 攻击面图谱、`X25519MLKEM768` 探测 | 显式标注主动网络探测需事先获取目标白名单授权及旧版 OpenSSL 3.0 客户端回退陷阱（`✕`） |
| **Card 4 (`4 / 7` · `UNDER THE HOOD`)** | `BerriAI/inference-stack` 流量链路（`LiteLLM ➔ llm-d ➔ vLLM`）与 `A2AHound` 7 类 OpenGraph 节点映射 | 双深色代码块展示 `A2AHound` 节点 Schema 与 `probe_tls.py` OpenSSL 3.5+ 检测输出 |
| **Card 5 (`5 / 7` · `ROBUSTNESS CHECK`)** | 多副本 `vLLM` 调度负载均衡、`PMM-Bench` 跨应用记忆溯源与双向 TLS 降级识别测试 | `llm-d` 消除单副本过载，双向审计确保入站与出站两端同时满足混合后量子协商 |
| **Card 6 (`6 / 7` · `LATENCY & TCO`)** | 免除数周手工集群拼装与商业网关年费，每月净省 `$9,400.00`（`-96.91%`） | 显式声明 `provenance=synthetic`, `independently_reproduced=false`, `base_hardware_capex=not_measured` |
| **Card 7 (`7 / 7` · `MY TAKE`)** | 极适合自建 GPU 推理平台、端侧/个人助理研发与企业 A2A/PQC 安全合规审计团队 | 全部采用 `MIT` 或 `Apache-2.0` 宽松商业友好协议 |

---

## ⑥ 🛠️ 企业引入与架构评审 Checklist（`- [ ]`）

- [ ] **网关、调度与可观测一体化核验（`BerriAI/inference-stack`）**：在 Docker / Kubernetes / AWS 上部署自托管推理集群时，是否已通过 `BerriAI/inference-stack` 统一打通 `LiteLLM`、`llm-d`、`vLLM`、`Lens` 与 `Prometheus/Grafana`，避免裸跑无链路追踪的单点推理容器？
- [ ] **快慢双路径配置与 `PMM-Bench` 基线回归（`XiaoMi/os-memory`）**：在为智能体接入 `XiaoMi/os-memory` MCP Server 时，是否已合理划分 `DRED` 快路径与 `SAGE` 慢路径的触发频率，并在上线前跑通 `PMM-Bench` 评估？
- [ ] **A2A 智能体卡片与 OpenAPI 联动图谱审计（`Kaorrosi/A2AHound`）**：企业内部每当新增或更新 `/.well-known/agent-card.json` 时，是否已自动触发 `A2AHound` 将最新节点与后端 `openapi.json` 同步至内网 BloodHound，检查是否存在越权调用链？
- [ ] **离线先行、白名单授权与双向 PQC 探测（`0xburn/post-quantum-pqc-audit-skill`）**：在开展后量子密码（`X25519MLKEM768`）审计时，是否严格执行了“先离线清点出站客户端 OpenSSL/运行时版本、仅对授权白名单运行 `probe_tls.py`、先在 Staging 验证”的安全规程？

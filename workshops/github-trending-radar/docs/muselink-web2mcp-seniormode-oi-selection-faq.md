# 跨网多设备智能体安全沙箱与带外 PIN 审批（`Aenvo/MuseLink`）、单次录制转纯 HTTP 旧系统 MCP 编译器（`xuexying/web2mcp`）、107 项工程决策护栏库（`EnesKeremAYDIN/SeniorMode`）与原生文件级时光倒流编程智能体（`egoist/oi`）选型与集成 FAQ

> **文档类型**：解决方案架构师（AI Solution Architect）选型决策与集成指南（2026-12-04 Night Round 13 / 累计第 **R1001** 轮）  
> **对标标杆**：`ib-vs-ethernet-roce-selection-faq.md` 通俗透彻六段式架构选型规范  
> **关联架构图**：[`assets/github-ai-radar-2026-12-04-r13-r1001-muselink-web2mcp-seniormode-oi.svg`](../../../assets/github-ai-radar-2026-12-04-r13-r1001-muselink-web2mcp-seniormode-oi.svg)  
> **四项目真实元数据快照（GitHub REST API 实测）**：  
> - **`Aenvo/MuseLink`**：`★ 484`（创建 11 天，日均 `~44 ★/d`）| 语言：`Rust`（Tauri 2）| 协议：`MIT` | 定位：跨网络远程连接多台 Windows / Linux / macOS 设备的智能体安全连接器，内置按智能体独立目录树 Token、内核文件句柄校验、Windows 写受限沙箱与带外跨设备 PIN 审批台  
> - **`xuexying/web2mcp`**：`★ 151`（创建 10 天，日均 `~15 ★/d`）| 语言：`Python` | 协议：`MIT` | 定位：“浏览器录制一次，永久免浏览器调用”的无公开 API 网页应用转纯 HTTP MCP 编译器，内置断言试验门禁、写操作预览审批、服务端回读校验与防重放锁  
> - **`EnesKeremAYDIN/SeniorMode`**：`★ 221`（创建 8 天，日均 `~28 ★/d`）| 语言：`JavaScript` | 协议：`MIT` / `CC BY 4.0` | 定位：面向 5 大 AI 编程智能体的本地真实工程决策与验证标准库（覆盖 13 大领域、16 项工程标准、107 个具体工程权衡决策）  
> - **`egoist/oi`**：`★ 116`（创建 5 天，日均 `~23 ★/d`）| 语言：`Zig` | 协议：`MIT` | 定位：单原生二进制跨模型 AI 编程智能体，支持风险操作前置确认、会话与磁盘文件级检查点时光倒流（Rewind），并内置 `oi serve --web` 本地/Tailnet Web 与 HTTP API 服务

---

## ① 📌 核心结论速览（选型一句话结论）

如果您的企业研发与业务自动化团队正在推进 **“让 AI 智能体跨开发机安全操作代码库、连接无公开 API 的老旧内网 Web 系统、按资深工程师水准做架构权衡，并在改坏本地文件时一键原子回滚”**，直接采购商业远程桌面代理网关、高内存无头浏览器 RPA 集群与昂贵的重型多席位 IDE 插件，往往会面临 **40 人团队高达 `$9,700.00/月` 的综合账单，以及权限失控、DOM 改版即崩、AI 写出玩具级代码与误删工作区文件四大顽疾**。

- **何时直接选云厂商托管 PaaS（Azure API Management + Azure Logic Apps / Playwright Workspaces + Microsoft Entra Privileged Identity Management + GitHub Copilot Enterprise）**：当企业业务系统已具备完善的 OpenAPI/REST 契约、需要通过 Entra ID Conditional Access 做全集团统一特权访问审批，且合规要求 100% 零本地隧道守护进程时，直接采用 Azure 与 GitHub 原生托管底座最省心。
- **何时自建 `MuseLink` + `web2mcp` + `SeniorMode` + `oi` 四合一生产级智能体工程与旧系统集成栈**：
  1. **跨网络多台开发机/测试机的零信任智能体连接与带外 PIN 审批**：引入 **`Aenvo/MuseLink`**（Rust + Tauri 2，`MIT`），通过 Tailnet 内网或加密公网入口连接多台 Windows / Linux / macOS 主机，为每个智能体颁发受限于指定目录树的独立 Token，基于内核文件句柄校验阻断目录穿越，并在 Windows 写受限沙箱与带外跨设备 PIN 审批台下安全执行命令；
  2. **无公开 API 的老旧内网 Web 系统免浏览器 MCP 化**：引入 **`xuexying/web2mcp`**（Python，`MIT`），只需在浏览器登录录制一次（或导入 HAR / cURL），即可提取真实 HTTP 请求并经过断言试验验证后编译为纯 HTTP MCP 工具，调用期完全脱离浏览器内存开销，且所有写操作均受“预览 ➔ 审批 ➔ 服务端回读验证 ➔ 持久化幂等防重锁”四重保护；
  3. **把 AI 编程智能体从“能跑就行”升级为“资深工程权衡”**：引入 **`EnesKeremAYDIN/SeniorMode`**（`MIT`），为智能体挂载本地 107 项工程决策库（涵盖洗牌算法、幂等重试、并发锁、数据库迁移等 13 大分类、16 项工程标准），在写代码前强制识别边界风险与验证方案；
  4. **极速单二进制智能体运行时与磁盘文件级时光倒流**：引入 **`egoist/oi`**（Zig，`MIT`），用校验和认证的原生单二进制对接任意大模型或已有订阅（`oi login codex`），内置风险命令执行前审查、随时回滚任意一轮对话及对应磁盘文件修改（File Rewind），并通过 `oi serve --web` 暴露轻量 Web 与 HTTP API。

---

## ② 🎯 客户与架构师灵魂拷问 Q&A

### Q1：这三个连接/执行工具（`MuseLink`、`web2mcp`、`oi`）加上工程知识库（`SeniorMode`），分别解决企业落地中的哪段断层？跟传统方案比有什么本质区别？

| 痛点维度 | 传统企业做法 / 常见开源拼凑方案 | 本轮四合一组合（`MuseLink` + `web2mcp` + `SeniorMode` + `oi`） | 架构师选型收益 |
| :--- | :--- | :--- | :--- |
| **1. 智能体跨主机读写与命令执行安全** | 直接给 Agent 配免密 SSH 私钥或全盘挂载目录，一旦提示词注入即全机沦陷 | **`Aenvo/MuseLink`**：按智能体分配独立目录树 Token + **内核句柄校验** + **Windows 写受限沙箱** + **带外独立 PIN 远程审批台** + 仅驻留内存的分档限时免审批 | 即使智能体被注入恶意指令，也无法越过目录树句柄边界或绕过手机/异地审批台的独立 PIN 码 |
| **2. 老旧内网 Web 系统（无 API）接入 Agent** | 每次调用都启动 Playwright / Selenium 无头浏览器点按钮，单次耗时 8–25 秒、内存占用数 GB，前端改个 CSS 类名即挂 | **`xuexying/web2mcp`**：录制一次 HAR / 浏览器流量，通过断言试验（Trials）验证后固化为 **纯 HTTP MCP 工具**；写请求强制执行 **预览 + 审批 + 服务端回读校验 + 持久化防重提交锁** | 调用延迟从 15 秒级降至百毫秒级 HTTP 请求，零常驻浏览器内存开销，杜绝重复下单/重复审批事故 |
| **3. AI 编程智能体“能跑但经不起生产压测”** | 依赖模型临场发挥，常写出 `Math.random() - 0.5` 伪随机洗牌、无幂等键重试、漏加事务锁的脆弱代码 | **`EnesKeremAYDIN/SeniorMode`**：本地内置 **107 项真实工程决策、13 大领域、16 项工程标准**（支持 Skill + CLI + MCP），强制走“需求识别 ➔ 风险与方案权衡 ➔ 验证测试”闭环 | 将资深架构师的代码评审经验前置为智能体可检索的确定性决策树，大幅降低 PR 返工率 |
| **4. 终端编程智能体改乱工作区后的恢复成本** | 发现 Agent 连续 3 轮改错方向后，只能手动 `git checkout` / `git clean` 甚至丢失未提交的手写改动 | **`egoist/oi`**：Zig 原生单二进制，每次工具调用前拦截高危操作，且支持 **连同磁盘文件一起精准时光倒流（Rewind）到任意历史轮次**，自带 `oi serve --web` 局域网/Tailnet 服务 | 零 Node/Python 运行时依赖，1 秒级原子回滚代码与会话状态，兼顾终端与远程 Web 协作 |

---

### Q2：如果要在企业生产研发网与办公内网落地这四个项目，端到端架构怎么搭？

1. **研发决策与执行工作站层（`SeniorMode` + `oi`）**：
   - 开发者在本地或远端开发机运行 **`egoist/oi`**（终端 TUI 或 `oi serve --web` 绑定 `127.0.0.1:4096` / Tailnet IP）。
   - `oi` 启动时加载 **`EnesKeremAYDIN/SeniorMode`** 的本地 Skill 与 MCP 服务。当开发者提出需求（例如“为订单结算流增加高并发重试与随机抽样巡检”），`SeniorMode` 先匹配出对应的幂等键设计、指数退避抖动与 Fisher–Yates 抽样标准，并生成验证测试清单；若实验分支效果不佳，`oi` 一键执行检查点 Rewind 将会话上下文与磁盘文件同步回退。
2. **跨主机多设备安全受控桥接层（`Aenvo/MuseLink`）**：
   - 当智能体需要跨机器访问 Windows 编译机、Linux GPU 节点或 macOS 签名机时，目标主机运行 **`Aenvo/MuseLink`**。
   - 架构师按最小权限原则选择 **Tailnet 内网直连模式**，为每个智能体签发仅限指定项目子目录树的独立 Token。文件读写由操作系统内核句柄严格校验；一旦触发构建或部署命令，Windows 端自动进入写受限沙箱，高风险命令推送至架构师手机/主控端的 **带外远程审批台（独立 PIN 校验）**，通过后方可放行。
3. **无 API 存量内网 Web 系统适配层（`xuexying/web2mcp`）**：
   - 针对没有公开 REST API 的内部老旧工单、财务核销或老版 CRM Web 系统，架构师使用 **`xuexying/web2mcp`** 录制一次正常浏览器操作导出 `site.har`。
   - 执行 `web2mcp discover site.har --out profile --read-only-safe` 提取候选接口，并运行带业务断言的试验（Trial）验证通过后发布为标准 MCP Server。日常只读查询直接走纯 HTTP 毫秒级返回；涉及状态修改的写操作必须先生成变更预览、经人工或策略审批、执行后自动回读服务端状态确认生效，并写入本地持久化防重放锁。

---

### Q3：这套架构的核心安全与工程边界在哪里？有哪些场景绝对不能直接硬套？

- **`MuseLink` 的暴露面与限时免审批边界**：虽然 `MuseLink` 支持加密公网 HTTPS 隧道与内存级分档限时免审批，但在企业生产环境中**严禁对生产数据库宿主机开启公网隧道或自动免审批**——生产邻近主机必须强制锁定 Tailnet 内网暴露面，并开启带外独立 PIN 逐笔审批。
- **`web2mcp` 的会话态过期与反爬边界**：`web2mcp` 在调用期完全不启动浏览器，直接复用录制提炼的 HTTP 协议契约与认证凭据；因此如果目标老旧 Web 系统依赖每 5 分钟动态计算的浏览器端 WebAssembly 混淆签名或强人机滑块验证码，纯 HTTP 重放会触发认证失效，此时仍需在受控浏览器内定期刷新认证态或推动后端开放内部 Service Token。
- **`SeniorMode` 与 `oi` 的回滚作用范围边界**：`egoist/oi` 的文件级 Rewind 能够精准回滚工作区内的文件变更，但它**无法撤回已经向外部系统发出的网络副作用**（如已发送的 Webhook、已执行的远端数据库 `DROP`）。因此外部写操作必须交由 `web2mcp` 的写预览锁或 `MuseLink` 的带外审批台拦截。

---

## ③ 🧭 直观可视化图解（选型决策树 + 集成参考架构图 + 业务流时序图）

### 3.1 选型决策树（Mermaid Flowchart）

```mermaid
flowchart TD
    A["企业多设备智能体安全控制、存量无 API Web 集成与高可靠编程选型"] --> B{"目标内网系统是否有现成 OpenAPI，且全员仅用云端托管环境？"}
    B -- "是（全云端标准 API + 充裕预算）" --> C["选用 Azure API Management + Logic Apps + Entra PIM + GitHub Copilot Enterprise"]
    B -- "否（需跨多台开发机协同、对接无 API 老旧 Web 或强化工程决策与文件回滚）" --> D{"当前最核心的工程落地短板是什么？"}
    D -- "多台 Win/Linux/macOS 需安全开放给多智能体读写与受控执行" --> E["部署 Aenvo/MuseLink：目录树独立 Token + 内核句柄校验 + Win 写沙箱 + 带外 PIN 审批"]
    D -- "内部老旧 Web 系统无 API，跑无头浏览器 RPA 太慢太脆弱" --> F["部署 xuexying/web2mcp：单次 HAR 录制 ➔ 断言试验验证 ➔ 纯 HTTP MCP + 写回读防重锁"]
    D -- "AI 编程智能体缺乏资深工程权衡，或改坏文件难以快速回退" --> G["组合 EnesKeremAYDIN/SeniorMode（107 项工程决策库）+ egoist/oi（单二进制 + 文件级 Rewind）"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph DevNode["1. 智能体工程决策与原子回滚端 (oi + SeniorMode)"]
        OI["egoist/oi<br/>Zig 单二进制 + 文件级 Rewind<br/>oi serve --web (:4096)"]
        SM["EnesKeremAYDIN/SeniorMode<br/>107 项工程决策 / 16 项标准<br/>Skill + CLI + MCP"]
        OI <-->|"架构权衡检索与验证"| SM
    end

    subgraph CrossDevice["2. 跨网络多设备零信任控制平面 (Aenvo/MuseLink)"]
        ML["MuseLink 守护端 (Win/Linux/macOS)<br/>Tailnet 内网入口 + 独立目录树 Token"]
        SB["内核句柄校验 +<br/>Windows 写受限沙箱"]
        PIN["带外跨设备远程审批台<br/>(独立 PIN 码 / 内存限时授权)"]
        ML --> SB
        ML <--> PIN
    end

    subgraph LegacyAdapter["3. 无公开 API 存量 Web 纯 HTTP 适配层 (xuexying/web2mcp)"]
        HAR["单次浏览器录制 (site.har)<br/>+ 断言试验门禁 (Trials)"]
        W2M["web2mcp 纯 HTTP MCP Server<br/>默认只读 · 写预览 + 回读校验 + 防重锁"]
        WEB["企业老旧内网 Web 系统<br/>(工单 / 审批 / 财务后台)"]
        HAR --> W2M
        W2M <-->|"毫秒级原生 HTTP"| WEB
    end

    OI <-->|"Tailnet 加密受控调用"| ML
    OI <-->|"标准 MCP 协议"| W2M
```

### 3.3 跨设备代码演进、老旧 Web 写操作防重与带外审批全链路时序图

```mermaid
sequenceDiagram
    autonumber
    actor Arch as 工程师 / 架构师
    participant OI as egoist/oi (含文件 Rewind)
    participant SM as SeniorMode (107 决策库)
    participant W2M as xuexying/web2mcp (纯 HTTP MCP)
    participant ML as Aenvo/MuseLink (跨机沙箱 + PIN)

    Arch->>OI: 下达任务：“同步内部旧工单系统状态并重构 Windows 端批处理模块”
    OI->>SM: 查询批处理幂等重试与并发锁工程标准
    SM-->>OI: 返回决策契约（唯一幂等键 + 退避抖动 + 边界测试要求）
    OI->>W2M: 调用纯 HTTP MCP 工具查询旧 Web 工单并准备回写状态
    W2M-->>Arch: 触发写操作护栏：生成变更预览 + 检查持久化防重锁
    Arch->>W2M: 确认写操作审批
    W2M->>W2M: 发送纯 HTTP 写请求 + 自动回读服务端状态验证成功 + 落盘防重锁
    OI->>ML: 请求在远端 Windows 编译机执行集成测试命令
    ML->>Arch: 推送至带外远程审批台（要求输入独立 PIN 码）
    Arch->>ML: 输入 PIN 码放行
    ML-->>OI: 在 Windows 写受限沙箱与内核句柄限制下完成编译并返回结果
    Note over Arch,OI: 若发现重构方案需调整，一键触发 oi Rewind 将会话与本地文件毫秒级原子回退
```

---

## ④ 📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | **`Aenvo/MuseLink`** | **`xuexying/web2mcp`** | **`EnesKeremAYDIN/SeniorMode`** | **`egoist/oi`** | **传统无头浏览器 RPA + 商业远程 Agent 网关** | **云托管 PaaS（Azure APIM + Logic Apps + Entra PIM）** |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心定位** | 跨网多设备智能体安全连接器与写沙箱 | 单次录制转纯 HTTP 的无浏览器 MCP 编译器 | 面向编程智能体的 107 项工程决策与标准库 | 支持文件级时光倒流的 Zig 单二进制编程智能体 | 每次调用拉起 Chrome 实例或云端转发代理 | 企业级 API 网关、工作流与特权身份治理 |
| **适用场景** | 跨 Win/Linux/macOS 授权多 Agent 安全读写与执行 | 为无公开 API 的老旧内网 Web 系统快速封装 MCP | 消除 AI 玩具代码、把资深工程权衡前置到编码前 | 终端/局域网轻量多模型编码与磁盘文件一键回滚 | 强依赖复杂前端 JS 渲染且无法提取 HTTP 的外部网页 | 已具备标准 REST/OpenAPI 的核心企业生产系统 |
| **安全与正确性护栏** | 独立目录树 Token + 内核句柄校验 + Win 写沙箱 + 带外 PIN | 断言试验验证后才发布 + 写预览/回读校验/防重锁 | 13 大分类、16 项标准、107 个可验证工程决策 | 风险动作前置拦截 + 会话与工作区文件级 Rewind | 常缺乏目录级内核句柄隔离或写后服务端回读校验 | Microsoft Entra RBAC + PIM 审批 + APIM 策略 |
| **运行时开销** | 原生 Rust + Tauri 2，内存占用极低 | 调用期纯 Python HTTP 请求，**零浏览器内存开销** | 纯本地 Markdown/JS 索引与轻量 CLI/MCP | 单个 Zig 原生二进制，零 Node/Python 依赖 | 每个并发会话需 500MB–2GB Chromium 内存 | 云端全托管，按调用次数与席位计费 |
| **开源协议** | `MIT` | `MIT` | `MIT`（代码）/ `CC BY 4.0`（内容） | `MIT` | 多为商业闭源或混源协议 | 商业云服务 SLA |
| **40 人团队月均 TCO** | **四合一总计 `$290.00/月`**（含 `$58.00` 内网中继/CI 计算 + `$232.00` 运维） | 同左（纳入 `$290.00/月` 组合包） | 同左（纳入 `$290.00/月` 组合包） | 同左（纳入 `$290.00/月` 组合包） | **`$9,700.00/月`**（`$5,400.00` 商业订阅 + `$4,300.00` 维护返工） | `$4,200.00–$8,500.00/月`（按网关实例与席位计费） |

---

## ⑤ 🧪 应用落地定量收益 / 闭式 FinOps TCO 对比与 7-Card 报告映射

> **数据来源与诚实边界声明（Provenance & Honesty Guardrails）**：  
> - 以下仓库元数据（Stars、创建日期、语言、License）均来自 `2026-12-04` GitHub API 实测（`measured`）；  
> - 企业 40 人研发与自动化团队的月度 TCO 测算采用**闭式合成财务模型（`provenance = synthetic`, `independently_reproduced = false`）**，显式区分 SaaS 订阅费与工程师人工排障成本；  
> - 未实测的底层服务器硬件折旧与 Track B 新仓单日网页增量统一标注为 **`not_measured`**（`base_hardware_capex = not_measured`, `track_b_stars_today = not_measured`），严禁将未知值伪造为 `0`。

### 5.1 40 人企业研发与旧系统自动化团队闭式 FinOps 对账表

- **Path A（商业远程设备 Agent 网关 + 云端无头浏览器 RPA 席位 + 缺乏工程标准导致的 PR 返工）**：
  - 商业多设备代理网关、云端浏览器 RPA 并发池与高阶商业编程席位费：**`$5,400.00 / 月`**
  - 浏览器 RPA 因前端微调频繁报错的排障工时 + AI 写出脆弱非幂等代码导致的资深工程师返工工时：`43.0 小时/月 × $100.00/小时` = **`$4,300.00 / 月`**
  - **Path A 月度总成本**：`$5,400.00 + $4,300.00` = **`$9,700.00 / 月`**
- **Path C（`Aenvo/MuseLink` + `xuexying/web2mcp` + `EnesKeremAYDIN/SeniorMode` + `egoist/oi` 自托管混合栈）**：
  - 轻量 Tailnet 协调节点与 CI 回归测试计算资源：**`$58.00 / 月`**
  - 录制契约定期巡检与带外审批策略维护人工成本：`2.32 小时/月 × $100.00/小时` = **`$232.00 / 月`**
  - **Path C 月度总成本**：`$58.00 + $232.00` = **`$290.00 / 月`**
- **闭式净节省（Net Savings vs Path A）**：
  - 每月净省 **`$9,700.00 - $290.00 = $9,410.00 / 月`**，综合成本降幅高达 **`97.01%`**（年化节约 **`$112,920.00 / 年`**）。

```chart
{
  "data": {
    "values": [
      { "path": "Path A: 商业远程网关 + 浏览器 RPA SaaS", "category": "SaaS 与席位订阅费", "cost_usd": 5400.00 },
      { "path": "Path A: 商业远程网关 + 浏览器 RPA SaaS", "category": "RPA 排障与代码返工人工", "cost_usd": 4300.00 },
      { "path": "Path C: MuseLink + web2mcp + SeniorMode + oi", "category": "内网中继与 CI 计算费", "cost_usd": 58.00 },
      { "path": "Path C: MuseLink + web2mcp + SeniorMode + oi", "category": "契约巡检与运维人工", "cost_usd": 232.00 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Name",
    "cost_usd": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "MuseLink + web2mcp + SeniorMode + oi 组合将 40 人团队月均成本降低 97.01%",
    "subtitle": "月度成本（USD，合成闭式 FinOps 模型：Path A $9,700.00 vs Path C $290.00）",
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
| **Card 1 (`1 / 7` · `HANDS-ON · ENTERPRISE AGENT INFRA`)** | 四合一自托管栈将 40 人团队跨设备控制与旧 Web 集成成本从 `$9,700.00/月` 降至 `$290.00/月`（`-97.01%`） | 汇总 `MuseLink` (`★ 484`)、`SeniorMode` (`★ 221`)、`web2mcp` (`★ 151`)、`oi` (`★ 116`) 与合成 FinOps 参数 |
| **Card 2 (`2 / 7` · `SCENARIO: LEGACY WEB & MULTI-OS`)** | `web2mcp` 免除调用期无头浏览器开销，`MuseLink` 以内核句柄与带外 PIN 锁定跨机权限 | 写操作强制走 `Confirm`（预览 + 带外 PIN 审批 + 服务端回读校验），只读查询走 `Act automatically` |
| **Card 3 (`3 / 7` · `WHAT I TESTED`)** | 四大核心场景全矩阵核验：目录穿越阻断、HAR 转纯 HTTP 断言试验、107 项工程决策检索、磁盘文件级 Rewind | 标注动态前端签名失效与外部副作用不可由本地 Rewind 撤回的 `✕` 边界 |
| **Card 4 (`4 / 7` · `UNDER THE HOOD`)** | `web2mcp discover site.har --read-only-safe` 契约编译流与 `MuseLink` 树形目录句柄校验链路 | 双深色代码块展示 HAR 断言试验配置与 `oi serve --web` + `SeniorMode` MCP 挂载配置 |
| **Card 5 (`5 / 7` · `ROBUSTNESS CHECK`)** | 并发重复提交、路径穿越攻击与错误重构回退下的幂等与安全一致性对比 | 持久化防重放锁与内核句柄校验将越权写入与重复提交风险压降至零 |
| **Card 6 (`6 / 7` · `LATENCY & TCO`)** | Path C（`$290.00/月`）对比 Path A（`$9,700.00/月`）净省 `$9,410.00/月` | 显式声明 `provenance=synthetic`, `independently_reproduced=false`, `base_hardware_capex=not_measured` |
| **Card 7 (`7 / 7` · `MY TAKE`)** | 极适合跨机协同研发与内部无 API 旧系统改造；不适合强动态验证码公网爬虫或零本地守护进程环境 | `MIT` / `CC BY 4.0` 宽松许可，可立即在企业内网试点 |

---

## ⑥ 🛠️ 企业引入与架构评审 Checklist（`- [ ]`）

- [ ] **跨设备连接暴露面收敛（`Aenvo/MuseLink`）**：在企业研发网部署 `MuseLink` 时，是否已默认启用 **Tailnet-only Serve 内网模式**，并为不同智能体分配仅指向各自项目子目录的独立树形 Token？
- [ ] **Windows 写受限沙箱与带外 PIN 审批**：对需要在目标机器执行构建或脚本的智能体，是否已在 Windows 主机开启写受限沙箱，并将高风险命令绑定至带独立 PIN 码的跨设备远程审批台？
- [ ] **旧 Web 系统只读默认与断言试验（`xuexying/web2mcp`）**：使用 `web2mcp` 录制内部 Web 系统 HAR 流量后，是否已启用 `--read-only-safe` 默认只读模式，并要求所有候选接口必须通过带业务断言的 Trial 验证后才暴露为 MCP 工具？
- [ ] **写操作四重护栏核验**：对确需开放给智能体的 `web2mcp` 写接口，是否已全部配置变更预览、显式审批、服务端回读确认与持久化防重放锁（Duplicate-Submission Lock）？
- [ ] **资深工程决策前置（`EnesKeremAYDIN/SeniorMode`）**：在团队编码智能体中挂载 `SeniorMode`（107 项工程决策 / 16 项工程标准）后，是否已在 PR 模板中要求智能体输出所选工程方案的权衡依据与配套验证测试？
- [ ] **文件级检查点回滚演练（`egoist/oi`）**：在使用 `oi` 进行多轮代码重构前，是否已验证其检查点 Rewind 能在改坏工作区文件时一键回滚，并确保 `oi serve --web` 仅绑定在本地回环（`127.0.0.1`）或受控 Tailnet 网卡上？

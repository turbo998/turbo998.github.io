# SAP S/4HANA 与 BTP ABAP Cloud 的 ADT MCP（`fr0ster/mcp-abap-adt`）、权限逐跳收窄且每步出回执的 Rust 技能运行时（`runxhq/runx`）、内嵌 DuckDB+NSQ 且含免费 SSO 的单二进制 AI 网站分析（`HitKeep/hitkeep`）与自带刹车门禁的 Claude/Copilot 软件工厂（`cbeeswax/software-factory`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 2026-12-06 Night Round 29 / 累计第 1,049 轮 `R1049`）
> **覆盖项目**：[`fr0ster/mcp-abap-adt`](https://github.com/fr0ster/mcp-abap-adt)（总星 **`★ 116`**、`31 forks`、`Apache-2.0`、TypeScript、`v26.1.0`：面向 **SAP ECC / S/4HANA 本地部署与 SAP BTP ABAP Cloud** 的 ABAP Development Tools［ADT］MCP Server，支持 JWT/XSUAA 与 Service Key 认证，主打 **AIPNV［AI Pairing, Not Vibing］**，提供独立只读二进制 `-ro`、`GetWhereUsed` 影响面分析、DDIC/CDS/RAP 行为读取与按组件大纲分段读取 `part: "size"`）· [`runxhq/runx`](https://github.com/runxhq/runx)（总星 **`★ 106`**、**`108 forks`**、`Apache-2.0`、Rust、`@runxhq/cli`：面向多 `SKILL.md` 链式协同的受控 Rust 运行时，核心铁律为 **“权限逐跳收窄绝不透传（Authority narrows. It does not pass through），工具边界按需注入凭据，且每一个动作都生成可核验回执（Every act produces a receipt）”**）· [`HitKeep/hitkeep`](https://github.com/HitKeep/hitkeep)（总星 **`★ 109`**、`12 forks`、`MIT`、Go、OpenSSF 最佳实践认证：内嵌 **DuckDB 与 NSQ**、免外部数据库/队列/缓存的单 Go 二进制主权级 AI Web 分析平台，统一流量、转化、Search Console 与 **AI Visibility［AI 搜索可见度］**，且将**自定义追踪域名与团队 SSO 100% 包含在公开 MIT 源码中**）· [`cbeeswax/software-factory`](https://github.com/cbeeswax/software-factory)（总星 **`★ 137`**、`21 forks`、`Unlicense`、JavaScript：面向 **Claude Code 与 GitHub Copilot** 的确定性“自带刹车（Ships with the brakes on）”软件工厂，以极小确定性控制程序串联 **`intake ➔ spec (spec check) ➔ build ➔ GATE ➔ reviews ➔ approve ➔ merge`**，默认关闭自动合并、强制 `factory:triage` 人工打标放行，且同一门禁连败 2 次立即停机交还人类）
> **核心场景**：企业在推进核心 ERP（SAP S/4HANA / BTP ABAP）智能化改造、跨多个 `SKILL.md` 技能串联企业工作流、自建免 SSO 税与追踪大模型引流效果的网站分析底座，以及用 Claude Code / GitHub Copilot 建立从 Issue/Sentry 报错到受审 PR 的自动化研发产线时，常面临四大痛点：**① 通用大模型不懂企业 SAP 系统里的自定义 Z 表、CDS 视图与 RAP 依赖关系，盲目改 ABAP 代码极易引发核心账务宕机；② 技能 A 调用技能 B 时如果把主 Agent 的全局密钥原样透传，极易造成越权泄露且事后无据可查；③ 开源分析工具往往把 SSO 单点登录与自定义域名锁在昂贵的商业企业版里（SSO Tax）；④ 没有刹车机制的全自动编码流水线会高速制造海量垃圾 PR（“accelerators without brakes produce slop at speed”）**。本文给出四层集成架构、横向选型矩阵与 40 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要让 AI 智能体通过官方 ADT 接口受控访问本地 SAP ECC/S/4HANA 或云端 SAP BTP ABAP Cloud，在改代码前先查清 `GetWhereUsed` 全量调用链、按大纲分段读取 DDIC/CDS/RAP 对象（坚持“AI 结对而非瞎猜 Vibe Coding”）** ➔ 选 **[`fr0ster/mcp-abap-adt`](https://github.com/fr0ster/mcp-abap-adt)（`★ 116`，`31 forks`，`Apache-2.0`）**。
   - **通俗原理**：提供专门编译的只读二进制（`-ro`）与精简工具集（`compact`），改任何一个 ABAP 类、表、CDS 视图或函数模块前先跑 `GetWhereUsed` 影响分析，并用 `part: "size"` 与 `GetObjectOutline` 只拉取所需代码段，既保安全又省 Token。
2. **需要让多个可移植 `SKILL.md` 技能跨部门接力执行复杂任务，同时强制做到“子技能权限只减不增、凭据仅在工具边界注入、每一步操作都封印一份可验证回执（Receipt）”** ➔ 选 **[`runxhq/runx`](https://github.com/runxhq/runx)（`★ 106`，`108 forks`，`Apache-2.0`）**。
   - **通俗原理**：在 `runx`（Rust 编写）里，每个技能是一个 URL；当上游技能调用下游技能时，权限（Authority）强制收窄而绝不透传主账号全量权限，API 密钥只在真正执行底层工具的边界瞬时注入，并生成不可篡改的执行回执。
3. **需要用一个免配外部数据库/Redis/消息队列的单个 Go 二进制（内嵌 DuckDB + NSQ）自托管隐私优先的 Web 与 AI 搜索可见度（AI Visibility）分析平台，且免费获得 MIT 开源的团队 SSO 与自定义域名** ➔ 选 **[`HitKeep/hitkeep`](https://github.com/HitKeep/hitkeep)（`★ 109`，`12 forks`，`MIT`）**。
   - **通俗原理**：告别把 SSO 拆进付费商业版的假开源套路，`HitKeep`（获 OpenSSF 最佳实践徽标）把无 Cookie 流量统计、转化漏斗、Google Search Console 与 AI 引擎可见度放进单个 Go 二进制里，开箱自带 SSO。
4. **需要为 Claude Code 与 GitHub Copilot 搭建一条从 GitHub Issues / Sentry 报错自动流转到已审 PR 的软件工厂，但要求“出厂自带刹车（Brakes On）”——由确定性小程序管流程、同门禁连败 2 次立即喊人、默认禁止自动 Merge** ➔ 选 **[`cbeeswax/software-factory`](https://github.com/cbeeswax/software-factory)（`★ 137`，`21 forks`，`Unlicense`）**。
   - **通俗原理**：把正向推力（Issues/Sentry 报错）与反向制动力（`spec check`、`GATE`、封顶的 `reviews` 轮次、人工 `approve`）清晰分离；采集器建的单子必须人类贴上 `factory` 标签才启动，且工厂会记住历史失败教训不再重蹈覆辙。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源 SAP ABAP ADT MCP、`runx` 受控技能运行时、`HitKeep` 单二进制分析与带刹车软件工厂四件套（Path C）vs 云厂商托管方案（SAP Joule + Google Analytics 360 + GitHub Copilot Workspace，Path B）vs 商业 SAP 外包插件 + 付费 SSO 分析 SaaS + 无刹车自动 PR 返工（Path A）怎么选？

- **四层开源受控技能治理、带刹车软件工厂、SAP 核心 ERP 结对与主权 AI 分析架构（Path C）**：
  1. **权限收窄与回执封印的技能工作流运行时层 ➔ `runxhq/runx`**：在多 `SKILL.md` 跨团队调用时强制收敛权限边界、隔离凭据并生成可审计 Receipt。
  2. **带确定性刹车门禁的 Claude Code / Copilot 软件工厂层 ➔ `cbeeswax/software-factory`**：按 `intake ➔ spec ➔ build ➔ GATE ➔ reviews ➔ approve` 推进交付，连败 2 次自动停机转人工。
  3. **SAP ECC/S/4HANA 与 BTP ABAP Cloud 受控 ADT 工程层 ➔ `fr0ster/mcp-abap-adt`**：通过 `-ro` 只读二进制与 `GetWhereUsed` 支撑严谨的 AIPNV（AI 结对编程）。
  4. **内嵌 DuckDB+NSQ 的单二进制主权 Web 与 AI 可见度分析层 ➔ `HitKeep/hitkeep`**：实时采集产品转化与 AI 搜索曝光并反哺下一轮产品迭代。
- **何时选云厂商托管方案（Path B）？**
  - 若企业已全量采购云端 SAP S/4HANA Public Cloud + SAP Joule 商业许可且无需本地 ECC 定制开发，首选 **SAP Joule + 云原生分析服务**（40 人团队月均 TCO 约 `$2,400.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当企业需要**兼顾本地 SAP ECC/S/4HANA 与云端 BTP ABAP Cloud 的代码影响面分析、用 `runx` 封堵多技能级联调用的权限逃逸、零 SSO 税自建单二进制 DuckDB 网站/AI 可见度分析，以及用带刹车门禁的软件工厂杜绝 AI 垃圾 PR** 时，Path C 可将 40 人团队月度总成本从商业软件与返工（Path A）的 `$9,500.00/月` 降至 **`$290.00/月`**（净省 **`$9,210.00/月`**，降幅 **`96.95%`**）。

### Q2：如何将这四个项目串成“产品数据洞察 ➔ 受控技能编排 ➔ 带刹车代码/ABAP 交付”闭环？

1. **第一步：单二进制部署 `HitKeep` 采集流量转化与 AI 搜索可见度**：
   - 运维团队启动单个 `HitKeep` Go 二进制（内嵌 DuckDB 与 NSQ，自带企业 SSO），实时监控网站转化漏斗、Search Console 与各大 AI 搜索对企业内容的引用可见度。
2. **第二步：用 `runx` 编排跨技能工作流并封印可验证回执**：
   - 将产品分析、合规检查与发布准备写成标准 `SKILL.md`，交由 `runxhq/runx` 在权限逐跳收窄（Authority Narrows）与工具边界凭据注入下安全执行，每步产出加密回执。
3. **第三步：通用研发走 `Software Factory` 刹车流水线，SAP 核心研发走 `mcp-abap-adt`**：
   - 通用微服务 Issue 贴上 `factory` 标签后进入 `Software Factory`，由 Claude Code / GitHub Copilot 经 `spec check` 与双败熔断 `GATE` 产出高质量待审 PR；SAP 核心模块则通过 `mcp-abap-adt`（`v26.1.0`）先跑 `GetWhereUsed` 与 `GetObjectOutline` 再稳妥修改 ABAP/CDS/RAP 代码。

### Q3：企业生产落地这四个项目有哪些红线与避坑指南？

- **架构师避坑红线**：
  1. **SAP 生产系统必须仅挂载 `mcp-abap-adt` 的 `-ro`（只读编译版）二进制**：`fr0ster/mcp-abap-adt` 提供了物理隔离的 `-ro` 只读二进制；在连接 SAP S/4HANA 生产环境或准生产（QA）环境排查问题时，必须强制使用 `-ro` 二进制，仅在开发系统（DEV）配合传输请求（Transport Request）开启读写工具。
  2. **`Software Factory` 严禁在磨合期开启 `approval.autoMerge = true`**：正如 `cbeeswax/software-factory` 作者警告的“没有刹车的油门只会全速生产垃圾”，生产落地必须保持 `approval.autoMerge = false`、保留 `factory:triage` 人工打标准入，并启用高风险/受保护路径强制人工审批。
  3. **`runx` 技能编排必须显式声明最小权限子集**：编写调用下游技能的 `SKILL.md` 时，遵循 `runx` 的“Authority narrows”契约，只向下游传递完成该子任务所需的最小只读或单表权限。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 29 (R1049) mcp-abap-adt + runx + HitKeep + Software-Factory Architecture](../../../assets/github-ai-radar-2026-12-06-r29-r1049-abapadt-runx-hitkeep-softwarefactory.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业 SAP ABAP ADT MCP、runx 受控技能运行时、HitKeep 单二进制分析与带刹车软件工厂选型"] --> B{"当前企业 ERP 研发、技能安全治理或自动化产线的核心痛点是什么？"}
    B -- "纯 SAP 公有云标准配置与商业云分析" --> C["选用云厂商托管方案<br/>(SAP Joule + Google Analytics 360)"]
    B -- "需在 SAP ECC/S/4HANA 与 BTP ABAP Cloud 中做 GetWhereUsed 影响分析与 DDIC/CDS/RAP 结对编程" --> D["选用 fr0ster/mcp-abap-adt<br/>(Apache-2.0 · ★116 · v26.1.0 · -ro 只读二进制 + JWT/XSUAA + 分段大纲读取)"]
    B -- "多 SKILL.md 级联调用怕权限透传泄密，需权限逐跳收窄、边界注密且每步生成可验证 Receipt" --> E["选用 runxhq/runx<br/>(Apache-2.0 · ★106 · 108 Forks · Rust 受控技能运行时 + 加密执行回执)"]
    B -- "需要免外部数据库/队列、内嵌 DuckDB+NSQ 且在 MIT 源码中免费包含 SSO 与 AI 可见度的分析台" --> F["选用 HitKeep/hitkeep<br/>(MIT · ★109 · 单 Go 二进制 + 无 Cookie 追踪 + Search Console + AI Visibility)"]
    B -- "需为 Claude Code/Copilot 搭建从 Issue/Sentry 到 PR 的流水线，且带双败熔断与人工刹车门禁" --> G["选用 cbeeswax/software-factory<br/>(Unlicense · ★137 · 确定性状态机 + spec check + GATE 双败转人工 + 默认禁自动 Merge)"]
```

### 3.2 企业端到端数据洞察、受控技能回执、带刹车软件工厂与 SAP ABAP 结对参考架构图

```mermaid
flowchart LR
    subgraph Analytics["1. 主权 Web 与 AI 可见度分析层"]
        HK["HitKeep/hitkeep (MIT · ★109 · 单 Go 二进制)<br/>内嵌 DuckDB + NSQ · 免费 SSO · 流量/转化/AI Visibility"]
    end

    subgraph SkillRuntime["2. 权限收窄与回执封印运行时层"]
        HK --> RX["runxhq/runx (Apache-2.0 · ★106 · 108 Forks · Rust)<br/>Authority Narrows · 工具边界注密 · 每步生成可验证 Receipt"]
    end

    subgraph DeliveryLines["3. 带刹车软件工厂与 SAP ABAP ADT 交付层"]
        RX --> SF["cbeeswax/software-factory (Unlicense · ★137)<br/>Claude Code + Copilot · intake➔spec➔build➔GATE(2败停机)➔reviews➔approve"]
        RX --> SAP["fr0ster/mcp-abap-adt v26.1.0 (Apache-2.0 · ★116)<br/>SAP ECC/S/4HANA & BTP Cloud · -ro 只读 / GetWhereUsed / CDS & RAP"]
    end
```

### 3.3 `HitKeep` 洞察触发、`runx` 窄权限调度、`Software Factory` 刹车门禁与 `mcp-abap-adt` 影响分析时序图

```mermaid
sequenceDiagram
    participant Team as 架构师 / SAP 顾问 / 研发主管
    participant Hit as HitKeep/hitkeep (DuckDB+NSQ 单二进制)
    participant Runx as runxhq/runx (权限收窄 + Receipt 运行时)
    participant Factory as cbeeswax/software-factory (带刹车 PR 产线)
    participant ABAP as fr0ster/mcp-abap-adt (SAP ADT MCP)

    Hit->>Runx: 1. 导出转化漏斗异常与 AI 搜索可见度报告，触发产品优化 SKILL.md 工作流
    Runx->>Factory: 2. 收窄权限并在工具边界注入凭据，生成带可验证 Receipt 的研发工单进入 factory:triage
    Team->>Factory: 3. 人工审核贴上 factory 标签放行，执行 spec check -> build -> GATE (若同错连败 2 次立即转人工)
    Factory->>ABAP: 4. 涉及 SAP 后端变更时，通过 mcp-abap-adt 执行 GetWhereUsed 影响分析与分段读取，生成受审 PR
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `fr0ster/mcp-abap-adt` (`★ 116`) | `runxhq/runx` (`108 forks`) | `HitKeep/hitkeep` (`★ 109`) | `cbeeswax/software-factory` (`★ 137`) | 云厂商托管方案（SAP Joule + GA360 + Copilot） | 商业 SAP 插件 + 付费 SSO 分析 + 无刹车脚本（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 连接本地 SAP ECC/S/4HANA 与云端 BTP ABAP Cloud 的 ADT MCP | 权限逐跳收窄、边界注密且每步生成可验证回执的 Rust 技能运行时 | 内嵌 DuckDB+NSQ、含免费 SSO 与 AI 可见度的单 Go 二进制分析平台 | 面向 Claude Code 与 GitHub Copilot、出厂自带刹车的确定性软件工厂 | 云端托管 ERP 助手与商业网站分析套件 | 昂贵商业 SAP 咨询工具 + 收取高额 SSO 税的分析 SaaS + 盲目自动合代码 |
| **核心量化亮点** | **`v26.1.0`；物理隔离 `-ro` 只读版；`GetWhereUsed` + DDIC/CDS/RAP 分段读取** | **`108 forks`；Rust 实现；Authority Narrows + 工具边界注密 + Receipt** | **`MIT`；OpenSSF 徽标；单二进制免外部 DB/队列；SSO 零付费墙** | **`Unlicense`；`intake➔spec➔build➔GATE➔reviews➔approve`；同门禁 2 败熔断** | 云端免运维与官方商业 SLA | 盲改 ABAP 引发生产故障、多技能串调越权泄密、无刹车脚本制造海量垃圾 PR |
| **适用场景** | SAP S/4HANA 升级改造、自定义代码影响面评估与 AIPNV 结对编程 | 跨销售、运营、安全与发布的多 `SKILL.md` 企业级受控编排 | 需要 100% 数据主权、无 Cookie 合规、SSO 与 AI 搜索可见度追踪的企业 | 将 GitHub Issues 与 Sentry 报错稳妥转化为高质量人工待审 PR | 纯公有云标准化轻度使用 | 传统人工逐个查 SAP 交叉引用与高风险裸跑脚本 |
| **开源协议** | `Apache-2.0` | `Apache-2.0` | `MIT` | `Unlicense`（公有领域） | 商业云服务 | 闭源商业 SaaS |
| **月度 TCO（40 人团队）** | **四件套合建仅 `$290.00/月`**（`$58.00` 单二进制宿主机与回执存储 + `2.32h` 维护） | 同左（`Apache-2.0` 开源运行时零许可费） | 同左（单 Go 二进制内嵌 DuckDB/NSQ，免外部 DB 与商业 SSO 税） | 同左（`Unlicense` 确定性调度器，复用现有 Claude/Copilot） | **`$2,400.00/月`**（`$1,630.00` 云许可与消费 + `7.7h` 运维） | **`$9,500.00/月`**（`$5,300.00` 商业插件与 SSO SaaS + `42.0h` 查 SAP 依赖与清理垃圾 PR） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：`fr0ster/mcp-abap-adt`（`★ 116`、`31 forks`、`Apache-2.0`）、`runxhq/runx`（`★ 106`、`108 forks`、`Apache-2.0`）、`HitKeep/hitkeep`（`★ 109`、`12 forks`、`MIT`）与 `cbeeswax/software-factory`（`★ 137`、`21 forks`、`Unlicense`）元数据与 README 特性均通过 GitHub REST API 实测核验；由于四者来自 GitHub Search API 生态池，其 `stars_today` 严格标注为 **`not_measured`**。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **40 人企业 SAP ERP 现代化、受控技能治理、主权数据分析与自动化研发团队**（全载工程时薪 `$100.00/h`）月度 TCO 由闭合方程计算并由 `tests/radar-integration.cjs` 自动核验：

| 方案路径 | 月度商业 SAP 辅助工具、企业版 SSO 分析 SaaS 与工作流席位费 | 月度手工查 SAP `Where-Used`、排查跨技能越权与返工无刹车垃圾 PR 工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：商业 SAP 插件 + 付费 SSO 分析 SaaS + 无刹车自动 PR 返工** | `$5,300.00` | `42.0h` | `$4,200.00` | **`$9,500.00`** | `$114,000.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管方案 (`SAP Joule + GA360 + Copilot Workspace`)** | `$1,630.00` | `7.7h` | `$770.00` | **`$2,400.00`** | `$28,800.00` | `-$7,100.00/月` (`-74.74%`) |
| **Path C：开源四件套 (`mcp-abap-adt` + `runx` + `hitkeep` + `software-factory`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,210.00/月` (`-96.95%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【`mcp-abap-adt` 生产 `-ro` 只读强制隔离与 `GetWhereUsed` 先行】** 在 SAP ECC/S/4HANA 或 BTP ABAP Cloud 接入 `fr0ster/mcp-abap-adt` 时，生产/QA 环境是否仅部署 `-ro` 只读二进制，且在 DEV 环境修改任何表/类/CDS 前强制先调用 `GetWhereUsed`？
- [ ] **【`runx` 跨技能权限逐跳收窄与回执归档】** 使用 `runxhq/runx` 执行多 `SKILL.md` 链式工作流时，是否校验每次跨技能调用均收窄了 Authority 并归档其加密 Receipt？
- [ ] **【`HitKeep` 单二进制 DuckDB 备份与 SSO 接入】** 自托管部署 `HitKeep/hitkeep` 时，是否已对接企业 IdP 开启免费内置 SSO 并配置内嵌 DuckDB 数据文件的定时快照？
- [ ] **【`Software Factory` 刹车门禁（`autoMerge: false` + 2 败转人工）】** 部署 `cbeeswax/software-factory` 驱动 Claude Code 与 GitHub Copilot 时，是否保持 `approval.autoMerge = false`、`factory:triage` 人工准入与门禁连败 2 次强制停机机制？
- [ ] **【100% 商业友好宽松许可】** 本轮四个项目分别采用 `Apache-2.0`（`mcp-abap-adt`、`runx`）、`MIT`（`hitkeep`）与 `Unlicense`（`software-factory`），零传染性开源义务。

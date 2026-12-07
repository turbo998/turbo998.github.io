# 【🏆 R1075 里程碑】多实体心智推理记忆底座（`plastic-labs/honcho`）、内置 Jev 决策模型与 DSH 的跨端智能体平台（`YaoApp/yao`）、自托管防反爬云浏览器 API（`steel-dev/steel-browser`）及 16 专家桌面指挥官（`Orkas-AI/Orkas`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 `2026-12-07` Night Round 11 / 累计第 1,075 轮里程碑 `R1075`）
> **覆盖项目**：[`plastic-labs/honcho`](https://github.com/plastic-labs/honcho)（总星 **`★ 8,416`**、`1,025 forks`、`AGPL-3.0`、Python：Plastic Labs 开源的 `v3.8.0` 推理优先有状态智能体记忆基础设施 [`honcho-ai` / `@honcho-ai/sdk` / `honcho-cli`]，通过 `Store -> Reason -> Query` 闭环将用户、智能体、群组与项目建模为随时间演化的实体 `Peers`，并支持多实体视角心智理论 [`Multi-peer perspective`：建模实体 A 对实体 B 的认知]）· [`YaoApp/yao`](https://github.com/YaoApp/yao)（总星 **`★ 8,380`**、`743 forks`、Go：跨桌面、Android、Web 与 Open API [`SSE + WebSocket`] 的自托管多机智能体与工作区管理平台 `v2.0`，原生集成 **DeepSeek Harness** 与 **Jev（TypeSafe AI 的 System One 强类型置信度决策模型）**，支持将对话转化为看板任务并持续进化为专职任务 Agent）· [`steel-dev/steel-browser`](https://github.com/steel-dev/steel-browser)（总星 **`★ 8,075`**、`1,027 forks`、`Apache-2.0`、TypeScript：开箱即用的开源云浏览器 API 与容器化沙箱 `ghcr.io/steel-dev/steel-browser`，内置会话/Cookie/LocalStorage 跨请求保持、代理链 IP 轮换、自定义 Chrome 扩展挂载、反检测指纹伪装、实时画面重放 UI 以及一键转 Markdown/Readability/PDF/截图接口）· [`Orkas-AI/Orkas`](https://github.com/Orkas-AI/Orkas)（总星 **`★ 7,702`**、`509 forks`、`MIT`、JavaScript：本地优先的桌面 AI 专家团队，由 **Commander（指挥官）** 统筹内置的 **16 位领域专家智能体** [`DeepResearcher`、`SeoGeoAgent`、`StockAnalyser`、`VideoStudio`、`OfficeWorker` 及 5 位电商专家] 并协同本机 `Claude Code`、`Codex`、`OpenCode`、`OpenClaw` 与 `Hermes-Agent`，支持待办任务自动推进 `Auto-advance` 与按小时/天/周/月定时自动化）
> **核心场景**：企业在构建电商与市场运营自动化、跨设备多节点智能体调度以及高并发外部网页数据采集时，常遭遇四大工程痛点：**① 传统 RAG 只会机械匹配相似文本块，无法推演“客户/同事/子智能体之间的认知关系与偏好变化”；② 员工拥有台式机、笔记本与移动设备，各设备上的智能体工作区彼此孤立，且每次路由判断都要调慢速大语言模型；③ 自建 Puppeteer 爬虫容器缺乏会话保持、代理解析、反指纹检测与实时回放调试界面，而购买商业云浏览器 API 按分钟计费账单高昂；④ 市场调研、SEO/GEO 诊断、PPT/Office 制作与视频合成散落在十几个独立工具里，缺乏统一指挥官（Commander）自动串联推进**。本文以 [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md) 为标杆，给出四层企业集成架构、横向选型矩阵与 45 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要让智能体不仅记住“说过什么话”，还能在后台异步推理提炼结论、建模多角色之间的相互认知（Multi-peer Theory of Mind）** ➔ 选 **[`plastic-labs/honcho`](https://github.com/plastic-labs/honcho)（`★ 8,416`，`1,025 forks`，`AGPL-3.0`）**。
   - **通俗原理**：`Honcho v3.8.0` 采用“推理优先（Reasoning-first）”而非单纯向量切片匹配：把对话与工具轨迹写入会话后，后台队列自动推理更新人物、智能体、群组与项目的实体表征（Peer Representations），支持通过 `honcho start --setup` 本地一键启动并接入 Claude Code、Cursor、OpenCode、Hermes 等全系工具。
2. **需要将分散在多台电脑、服务器与手机上的智能体统一纳入一个看板（Task Board），并用毫秒级 System-1 强类型决策模型（Jev）替代慢速文本生成做路由门控** ➔ 选 **[`YaoApp/yao`](https://github.com/YaoApp/yao)（`★ 8,380`，`743 forks`，Go）**。
   - **通俗原理**：`Yao Agents v2.0` 把你添加的每一台设备都变成智能体可调用的工作节点，原生集成 **DeepSeek Harness** 与 **Jev 强类型置信度决策模型**（不写废话文本，直接返回带置信度的类型化路由与门控决策），并通过标准 SSE/WebSocket Open API 嵌入企业业务流。
3. **需要在企业自有 Kubernetes / Docker 环境中自建一套带实时可视化重放 UI、代理链轮换、反爬指纹伪装与一键转 Markdown/PDF 接口的云浏览器 API** ➔ 选 **[`steel-dev/steel-browser`](https://github.com/steel-dev/steel-browser)（`★ 8,075`，`1,027 forks`，`Apache-2.0`）**。
   - **通俗原理**：相当于把商业 Browserbase / Steel Cloud 完整搬回企业内网！拉起 `ghcr.io/steel-dev/steel-browser` 组合镜像即可在 `:3000/documentation` 获得全套 REST/CDP/Playwright/Selenium 接口，自动管理浏览器生命周期、Cookie 保持、Chrome 插件加载与页面净化提取。
4. **需要在桌面端由一位“指挥官（Commander）”自动拆解复杂业务目标，联合内置的 16 位专业智能体（投研/SEO-GEO/电商/音视频/Office）与本机编码 CLI 自动推进待办事项** ➔ 选 **[`Orkas-AI/Orkas`](https://github.com/Orkas-AI/Orkas)（`★ 7,702`，`509 forks`，`MIT`）**。
   - **通俗原理**：比如你下达“调研某竞品并产出分析报告、汇报 PPT 与宣传短视频”，`Orkas Commander` 会自动制定 To-dos、开启 `Auto-advance` 依次调度 `DeepResearcher`、`SeoGeoAgent`、`PptMaker`、`VideoStudio` 以及你本机的 `Claude Code / Codex` 协同交付成品。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源四件套（Path C）vs 云厂商托管 PaaS（Azure AI Foundry + ACA 浏览器容器池 + Cosmos DB，Path B）vs 按量计费商业浏览器云 + 多头部门级 SaaS（Path A）怎么选？

- **四层开源跨端指挥、Jev 强类型路由、推理记忆与自托管云浏览器架构（Path C）**：
  1. **桌面 Commander 与 16 专家自动推进层 ➔ `Orkas-AI/Orkas`**：负责将高层业务目标拆解为项目 To-dos，按周期调度 16 位内置专家与本地编码 CLI。
  2. **多节点看板与 Jev System-1 强类型控制面层 ➔ `YaoApp/yao`**：跨桌面、移动端与服务器节点统一管理隔离工作区，利用内置 `Jev` 模型输出带置信度的确定性分诊决策。
  3. **多实体视角异步推理记忆底座 ➔ `plastic-labs/honcho`**：在后台持续推理沉淀客户、同事与各专家 Agent 的动态实体画像（Peer Representations）。
  4. **容器化防反爬浏览器 API 与实时回放沙箱层 ➔ `steel-dev/steel-browser`**：为 `DeepResearcher`、`SeoGeoAgent` 与电商专家提供高可用 CDP 浏览器会话、代理轮换与一键 Markdown/PDF 转换。
- **何时优先选云厂商托管 PaaS（Path B）？**
  - 当企业需要全球多区域托管数据库与弹性无服务器容器底座时，首选 **Azure AI Foundry + ACA + Azure Cosmos DB**（45 人团队月均 TCO 约 `$2,550.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当企业面临**高频外部电商/SEO 网页抓取账单高昂、多专家长链路任务需要自动接力推进、以及跨多台自有设备协同运行 DeepSeek Harness** 时，Path C 可将 45 人团队月度总成本从商业 SaaS 方案（Path A）的 `$9,800.00/月` 降至 **`$300.00/月`**（净省 **`$9,500.00/月`**，降幅 **`96.94%`**）。

### Q2：如何在企业环境中把这四个项目集成落地？

1. **第一步：使用 Docker 部署 `steel-browser` 与 `honcho` 构建内网基础设施层**：
   - 启动 `ghcr.io/steel-dev/steel-browser` 提供内网 `:3000` 浏览器沙箱 API 与实时回放面板；运行 `honcho start --setup`（并用 `honcho doctor` 校验健康度）启动 FastAPI 推理记忆服务。
2. **第二步：部署 `Yao Agents v2.0` 打通多机工作区与 Jev 置信度门控**：
   - 将团队的 GPU 工作站与办公机注册进 `Yao v2.0` 看板，利用其内置的 `Jev` 模型对入站任务执行快速置信度分级（高置信度自动执行，低置信度转人工确认）并调度内置 `DeepSeek Harness`。
3. **第三步：在业务与技术终端运行 `Orkas` 驱动 16 专家闭环交付**：
   - 将 `Orkas` 连接至内网 LLM 端点、`Honcho` 记忆与 `Steel` 浏览器 API，开启 `Auto-advance` 与定时任务，自动化产出市场调研报告、GEO 可引用性审计、Excel/PPT 与电商商品页更新。

### Q3：企业生产落地这四个项目有哪些红线与避坑指南？

- **架构师避坑红线**：
  1. **严防 `YaoApp/yao` 从 `v1.0` 直接原地升级至 `v2.0` 引发兼容性中断**：`YaoApp/yao` 官方 README 明确标注高亮警告——**`Yao 2.0` 与 `1.0` 不向后兼容（Not backward compatible）**！存量自托管 `Yao 1.0` 用户在升级前必须完整阅读 `BREAKING.md` 及关联的 `YaoApp/tai-golang` 架构说明，建议采用蓝绿双集群迁移而非原地覆盖。
  2. **严格遵守 `plastic-labs/honcho` 服务端（`AGPL-3.0`）与 SDK 的边界**：`honcho` 核心 FastAPI 服务端采用 **`AGPL-3.0`** 协议；企业内部自托管供内部员工与 Agent 调用完全合规，但若修改其 FastAPI 服务端源码对外提供商业云服务则需开源修改部分（通过官方 Python/TS SDK 客户端调用不受传染）。
  3. **为 `steel-dev/steel-browser` 配置内网访问鉴权与资源回收上限**：`steel-browser` 默认在 `:3000` 暴露完整浏览器控制 API 与实时画面监控 UI；在企业内网容器集群部署时，必须在反向代理层加上身份认证，并启用其内置的自动生命周期清理策略防止僵尸 Chrome 进程堆积。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 11 (R1075 Milestone) Honcho + Yao v2.0 + Steel Browser + Orkas Architecture](../../../assets/github-ai-radar-2026-12-07-r11-r1075-honcho-yao-steelbrowser-orkas.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业多实体推理记忆、跨机Jev门控、云浏览器API与16专家工作台选型"] --> B{"当前团队最核心的业务与架构诉求是什么？"}
    B -- "全球多区域云原生托管数据库与无服务器容器" --> C["选用云厂商托管 PaaS<br/>(Azure AI Foundry + ACA + Cosmos DB)"]
    B -- "需要超越静态向量匹配，在后台异步推演多角色/客户间的动态认知关系" --> D["选用 plastic-labs/honcho v3.8.0<br/>(AGPL-3.0内网服务 · ★8,416 · Store-Reason-Query + 多实体心智建模)"]
    B -- "跨桌面/手机/多服务器统一看板，且需原生DeepSeek Harness与Jev置信度决策" --> E["选用 YaoApp/yao v2.0<br/>(Go · ★8,380 · 内置Jev System-1强类型决策 + DSH · ⚠️注意v2.0不兼容v1.0)"]
    B -- "自建带实时回放UI、反指纹检测、代理轮换与一键转Markdown的浏览器API" --> F["选用 steel-dev/steel-browser<br/>(Apache-2.0 · ★8,075 · Docker API+UI合一 · 兼容Playwright/Puppeteer)"]
    B -- "桌面Commander统领16位内置专家(投研/SEO-GEO/电商/Office)与本地CLI自动推进" --> G["选用 Orkas-AI/Orkas<br/>(MIT · ★7,702 · Commander + 16专家 + Auto-advance待办 + 定时任务)"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph DesktopTeam["1. 16 专家桌面指挥层"]
        ORK["Orkas-AI/Orkas (MIT · ★7.7k)<br/>Commander + 16 专家 · Auto-advance 待办 · 定时自动化"]
    end

    subgraph ControlHub["2. 跨机看板与 Jev 决策层"]
        ORK --> YAO["YaoApp/yao v2.0 (Go · ★8.3k)<br/>多机隔离工作区 · Jev 强类型置信度决策 · DeepSeek Harness"]
    end

    subgraph Memory["3. 多实体异步推理记忆层"]
        YAO --> HON["plastic-labs/honcho v3.8.0 (AGPL-3.0 · ★8.4k)<br/>Store → Reason → Query · 多实体视角 Peer 表征"]
    end

    subgraph BrowserAPI["4. 自托管云浏览器沙箱层"]
        YAO --> STL["steel-dev/steel-browser (Apache-2.0 · ★8.0k)<br/>CDP/Playwright · 反检测与代理链 · 一键 Markdown/PDF + 实时重放"]
        HON --> STL
    end
```

### 3.3 端到端 Commander 目标拆解、Jev 置信度门控、Steel 网页采集与 Honcho 异步推理时序图

```mermaid
sequenceDiagram
    participant Biz as 业务负责人 / 架构师
    participant Ork as Orkas Commander (16 Specialists)
    participant Yao as Yao Agents v2.0 (Jev + DSH Hub)
    participant Stl as steel-dev/steel-browser (Browser API)
    participant Hon as plastic-labs/honcho (Reasoning Memory)

    Biz->>Ork: 1. 下达“竞品 SEO/GEO 审计 + 电商选品分析 + 汇报 PPT 制作”复合项目目标
    Ork->>Yao: 2. 拆解为 Auto-advance 待办，由 Yao 内置 Jev 模型返回强类型置信度路由决策
    Yao->>Stl: 3. 调度 SeoGeoAgent 与电商专家通过 Steel Browser API 并发抓取并转 Markdown
    Stl-->>Ork: 4. 返回结构化网页数据与 Core Web Vitals，由 OfficeWorker/PptMaker 生成报告与 PPT
    Ork->>Hon: 5. 将全链路交互存入 Honcho，后台异步 Reason 更新客户与竞品实体画像
    Hon-->>Biz: 6. 在 Yao 看板与 Orkas 桌面端交付审计报告、PPT 与可回放浏览器录像
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `plastic-labs/honcho` (`★ 8,416`) | `YaoApp/yao` (`★ 8,380`) | `steel-dev/steel-browser` (`★ 8,075`) | `Orkas-AI/Orkas` (`★ 7,702`) | 云厂商托管 PaaS（Foundry + ACA + Cosmos DB） | 按分钟计费云浏览器 + 多头商业 Bot（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 推理优先、多实体视角（Peer-centric）的有状态智能体记忆库 | 内置 Jev 强类型决策与 DeepSeek Harness 的跨端多机工作台 | 自托管防反爬浏览器 API、会话保持与实时回放容器沙箱 | 内置 Commander 与 16 位领域专家的本地优先桌面 AI 团队 | 云端全托管智能体编排、分布式数据库与弹性容器池 | 按分钟计费商业云浏览器 + 散乱的各部门 SaaS 订阅 |
| **核心量化指标** | **`★ 8,416`；`v3.8.0` `Store-Reason-Query` + 多实体表征** | **`★ 8,380`；跨桌面/安卓/Web + 原生集成 `Jev` 与 `DSH`** | **`★ 8,075`（`1,027 forks`）；API+UI 单镜像 + 代理/指纹/扩展** | **`★ 7,702`；`1` 指挥官 + `16` 内置专家 + `30+` 市场角色** | 99.9% SLA、全球多活存储、企业级 IAM | 云浏览器高并发账单高、跨工具手工导数据、记忆无推理 |
| **适用场景** | 长期客户成功助手、多角色博弈模拟、跨编码 CLI 深度画像记忆 | 跨多台自有电脑/服务器统一调度任务看板与强类型置信度门控 | 大规模 Web 自动化、反爬页面提取、需实时画面监控与回放的场景 | 市场调研、SEO/GEO 优化、股票回测、电商运营与 Office/视频一体交付 | 深度绑定 Azure 云底座的大型跨国企业 | 缺乏自建容器能力的轻量级个人或微型团队 |
| **开源协议** | `AGPL-3.0`（服务端）/ 开源 SDK | 自定义开源（见 `YaoApp` 仓库说明） | `Apache-2.0` | `MIT` | 商业云服务 | 闭源商业 SaaS |
| **月度 TCO（45 人团队）** | **四件套合建仅 `$300.00/月`**（`$60.00` 容器/存储 + `2.40h` 维护） | 同左（利用员工自有设备算力零云税） | 同左（`Apache-2.0` 自建免按分钟浏览器费） | 同左（`MIT` 开源 16 专家全免费） | **`$2,550.00/月`**（`$1,750.00` 云消费 + `8.0h` 运维） | **`$9,800.00/月`**（`$5,500.00` API/SaaS + `43.0h` 排障） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：本轮四个仓库的 Star、Fork、语言与许可证元数据均通过 GitHub REST API 实时核验（`plastic-labs/honcho` `★ 8,416`、`YaoApp/yao` `★ 8,380`、`steel-dev/steel-browser` `★ 8,075`、`Orkas-AI/Orkas` `★ 7,702`）；`stars_today` 严格标注为 **`not_measured`**。
> - **上游公开架构声明（`anonymized_reported`, `independently_reproduced=false`）**：`plastic-labs/honcho`（`v3.8.0`）的 `Store -> Reason -> Query` 闭环与多实体视角建模、`YaoApp/yao`（`v2.0`）的 DeepSeek Harness 与 Jev System-1 强类型置信度模型集成及 `BREAKING.md` 不兼容声明、`steel-dev/steel-browser` 的 CDP/代理/反检测/实时回放架构、以及 `Orkas-AI/Orkas` 的 Commander + 16 内置专家矩阵均引自各项目官方 README 原文。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **45 人企业 AI 产品、电商运营与 Web 自动化工程团队**（全载工程时薪 `$100.00/h`）月度 TCO 对比由闭合参数方程计算得出，并由 `tests/radar-integration.cjs` 自动校验：

| 方案路径 | 月度按量云浏览器 API 与部门级商业 Bot 订阅费 | 月度反爬封禁排障、会话丢失重跑与跨工具拼接工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：按量商业云浏览器 API + 商业记忆 + 多头部门 Bot** | `$5,500.00` | `43.0h` | `$4,300.00` | **`$9,800.00`** | `$117,600.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管 PaaS (`Azure AI Foundry + ACA + Cosmos DB`)** | `$1,750.00` | `8.0h` | `$800.00` | **`$2,550.00`** | `$30,600.00` | `-$7,250.00/月` (`-73.98%`) |
| **Path C：开源四件套 (`Honcho` + `Yao v2.0` + `Steel Browser` + `Orkas`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,500.00/月` (`-96.94%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【`Yao v2.0` 破坏性升级隔离与 `Jev` 置信度阈值配置】** 在部署 `YaoApp/yao` `v2.0` 前，是否已核查 `BREAKING.md` 与 Issue `#1595` 规范（严禁在 `v1.0` 实例上直接覆盖升级），并配置了 `Jev` System-1 模型的置信度门控阈值？
- [ ] **【`Steel Browser` 容器鉴权与生命周期自动回收】** 在内网部署 `ghcr.io/steel-dev/steel-browser` 时，是否已在 `:3000` API 与实时回放 UI 前置网关配置身份鉴权，并开启会话超时自动回收？
- [ ] **【`Honcho v3.8.0` `honcho doctor` 诊断与 `AGPL-3.0` 边界】** 启动 `plastic-labs/honcho` 后，是否已运行 `honcho doctor` 与 `honcho workspace inspect` 验证后台推理队列正常，并确保其 `AGPL-3.0` FastAPI 服务端仅作为内部记忆微服务调用？
- [ ] **【`Orkas` Auto-advance 待办人工审阅卡点】** 在使用 `Orkas-AI/Orkas` Commander 串联 16 位专家执行定时自动化任务时，是否在最终对外发布（电商上架/外发报告）前保留了人工 Review 验收步骤？

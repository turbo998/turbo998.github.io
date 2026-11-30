# 企业外部网页数据抽取（`firecrawl/firecrawl`）、近 30 天多源社区实证情报（`mvanhorn/last30days-skill`）、零依赖 52 类架构图生成（`cathrynlavery/diagram-design`）与参考模板驱动高管 PPT 交付（`forguse/ref-to-pptx-skill`）选型与集成架构 FAQ

> **文档类型**：AI 解决方案架构师（AI Solution Architect）选型决策与集成架构指南（对标 `ib-vs-ethernet-roce-selection-faq.md` 通俗透彻六段式规范）  
> **涵盖项目**：  
> 1. [`firecrawl/firecrawl`](https://github.com/firecrawl/firecrawl)（`+796 ★ today` 全站飙升 `#V3` · `★ 213,475` · `15,820 forks` · `AGPL-3.0`，将整站、动态 JS 页面与 550+ 数据源转化为 LLM 就绪 Markdown/结构化 JSON 的统一 Web Data API）  
> 2. [`mvanhorn/last30days-skill`](https://github.com/mvanhorn/last30days-skill)（`+768 ★ today` 全站飙升 `#V4` · `★ 77,968` · `4,650 forks` · `MIT`，跨 Reddit、X、YouTube、Hacker News、Polymarket 与全网检索近 30 天真实社区实证情报的 Agent 技能）  
> 3. [`cathrynlavery/diagram-design`](https://github.com/cathrynlavery/diagram-design)（`+685 ★ today` 全站飙升 `#V7` · `★ 75,977` · `4,890 forks` · `MIT`，覆盖 52 类技术图表、兼容 7 大主流编程 Agent 的零依赖 HTML+SVG 架构图生成技能）  
> 4. [`forguse/ref-to-pptx-skill`](https://github.com/forguse/ref-to-pptx-skill)（`★ 402` · `201 ★/d` 新仓黑马 `#B7` · `38 forks` · `MIT`，基于企业母版或参考视觉图自动合成原生可编辑 `.pptx` 汇报胶片的 Agent 技能）  
> **轮次归档**：`2026-11-30 Night Round 3 (Cumulative Round 928)`  
> **配套架构图**：[`assets/github-ai-radar-2026-11-30-r3-r928-firecrawl-last30days-diagramdesign-reftopptx.svg`](../../../assets/github-ai-radar-2026-11-30-r3-r928-firecrawl-last30days-diagramdesign-reftopptx.svg)  
> **英文版（English Version）**：[`firecrawl-last30days-diagramdesign-reftopptx-selection-faq.en.md`](firecrawl-last30days-diagramdesign-reftopptx-selection-faq.en.md)

---

## ① 📌 核心结论速览（Executive Summary — 一句话选型结论）

企业解决方案架构师与技术情报团队在日常交付中最常见的全链路痛点是：**“外部动态网页抓不全（反爬与复杂 DOM 污染 Token）→ 大模型知识停留在半年前（缺少近 30 天社区真实踩坑与舆情实证）→ 画架构图和排高管 PPT 耗时占去交付周期的 60%”**。把这四个高热度开源项目按**“四段式情报采集与交付流水线”**组合，即可在单条自动化工作流内打通从**外部网页抽取 → 近 30 天多源实证交叉核验 → 零依赖 HTML+SVG 架构图渲染 → 企业品牌级可编辑 PPTX 输出**的闭环：

| 业务场景 / 核心痛点 | 首选开源方案 | 为什么选它（通俗大白话解释） | 何时直接用商业 SaaS / 云托管 PaaS？ |
| :--- | :--- | :--- | :--- |
| **需要把海量外部动态网站、竞品文档、监管公告干净地变成 RAG / Agent 可读的 Markdown 或结构化 JSON** | **`firecrawl/firecrawl`** (`+796 ★ today` `#V3`) | 传统爬虫抓回来一堆广告、导航栏和乱码 HTML，塞进大模型既费 Token 又容易幻觉。`firecrawl` 提供统一的 `scrape`/`crawl`/`map`/`search`/`extract`/`interact` 接口，自动处理动态渲染、反爬轮换与正文清洗，直接吐出干净的 Markdown 或按 Schema 校验的 JSON | 目标站点防爬极其严苛且不愿自建代理池时，直接使用 **Firecrawl Cloud 托管 API** 或 **Azure AI Foundry + Bing Grounding** |
| **做技术选型、供应商背调或市场研判时，大模型只背诵半年前的旧通稿，不知道最近 30 天开发者在 Reddit/HN/X 上的真实踩坑** | **`mvanhorn/last30days-skill`** (`+768 ★ today` `#V4`) | 只要输入一句 `/last30days <主题>`，它就会并发检索 Reddit、X、YouTube、Hacker News、Polymarket 和全网最近 30 天的实证讨论，按互动权重与时间新鲜度去重合成带出处的实证简报，彻底治好大模型“拿旧黄历当新闻”的毛病 | 需要受合规审计的金融终端实时行情与持牌研报流时，采购 **Bloomberg / Refinitiv API** 或 **Perplexity Enterprise Pro** |
| **代码和方案写完了，但每次给客户或架构评审委员会（ARB）画系统架构图、时序图、C4 图都要在绘图软件里手工拖拽半天** | **`cathrynlavery/diagram-design`** (`+685 ★ today` `#V7`) | 零外部运行时依赖的 Agent 绘图技能，内置 **52 种标准技术图表模板**（含系统拓扑、C4、ER、时序、状态机、对比矩阵等），直接从代码仓库或方案文档生成自适应明暗主题的高清 HTML+SVG 架构图 | 团队需要多人实时白板协同批注、并与 Confluence/Teams 深度双向同步时，使用 **Miro / Lucidchart Enterprise / Microsoft Visio** |
| **需要把技术调研报告与架构图快速转化为符合公司 VI 规范（字体、配色、栅格布局）的高管汇报 `.pptx` 胶片** | **`forguse/ref-to-pptx-skill`** (`★ 402` · `201 ★/d` `#B7`) | 普通 AI 生成 PPT 往往“一眼假、排版丑、不能改”。`ref-to-pptx-skill` 允许你喂入一页企业标准母版或好看的参考设计图，先反推栅格坐标、色板与字号层级，再把技术内容渲染成**原生可编辑的 `.pptx` 组件** | 全员日常在 Office 365 内部用企业 Word 文档一键转内部周报幻灯片时，直接使用 **Microsoft 365 Copilot in PowerPoint** |

> 💡 **架构师一句话选型铁律**：  
> - **外部网页结构化抽取**用 **`firecrawl/firecrawl`**（干掉脆弱的手写爬虫脚本与 HTML 噪音）；  
> - **近 30 天鲜活社区实证背调**用 **`mvanhorn/last30days-skill`**（干掉预训练知识滞后与厂商公关软文偏见）；  
> - **架构评审图自动化生成**用 **`cathrynlavery/diagram-design`**（52 类零依赖 HTML+SVG 图表秒级出图）；  
> - **高管汇报胶片按母版对齐**用 **`forguse/ref-to-pptx-skill`**（参考图驱动原生可编辑 `.pptx` 交付）。  
> 四者组合可将 40 人解决方案架构与技术情报团队的月度综合成本从 **`$9,300.00/月`** 降至 **`$310.00/月`**（净省 **`$8,990.00/月`**，降幅 **`-96.67%`**）。

![2026-11-30 Night Round 3 (R928) Architecture Diagram](../../../assets/github-ai-radar-2026-11-30-r3-r928-firecrawl-last30days-diagramdesign-reftopptx.svg)

---

## ② 🎯 客户与架构师灵魂拷问 Q&A（Addressing Real Enterprise Pain Points）

### Q1：我们已经有 Python `BeautifulSoup` / `Playwright` 脚本和搜索引擎 API 了，为什么还要引入 `firecrawl/firecrawl` 和 `mvanhorn/last30days-skill`？
- **大白话本质区别**：
  1. **普通爬虫抓的是“网页源码垃圾堆”，`firecrawl` 交付的是“大模型可直接消化的干净上下文”**：现代企业门户、SaaS 定价页和技术文档大量采用 SPA 动态渲染、懒加载与反爬验证。自写 Playwright 脚本每当目标网站改一个 CSS 类名就全线报错，且抓回来的原始 DOM 往往 85% 都是脚本和导航噪音。`firecrawl` 把整站站点地图发现（`map`）、递归抓取（`crawl`）、页面交互点击（`interact`）和结构化 JSON 抽取（`extract`）封装成了单一幂等 API，平均可为下游 RAG 与 Agent 节省 **70%–85% 的无效输入 Token**。
  2. **通用网页搜索返回的是“SEO 营销软文”，`last30days-skill` 挖掘的是“过去 30 天一线开发者的真实血泪实证”**：当架构师评估“某个新发布的开源网关或云服务到底稳不稳定”时，普通搜索引擎前两页全是官方新闻稿和 SEO 农场文。`last30days-skill` 专门针对 **Reddit、X（Twitter）、YouTube 实测视频字幕、Hacker News 高赞评论与 Polymarket 预测市场** 限制在**最近 30 天时间窗**内做多源交叉印证，把真实的内存泄漏吐槽、限流坑点与替代方案汇总成带引用的决策矩阵。

### Q2：大模型直接写 Mermaid 或用现成 AI PPT 工具也能出图出胶片，为什么还要专门配 `cathrynlavery/diagram-design` 和 `forguse/ref-to-pptx-skill`？
- **大白话本质区别**：
  1. **`diagram-design` 解决的是“信息密度与视觉审美上限”**：原生 Mermaid 适合画简单的 5 节点流程图，但一旦画到企业级 **C4 架构图、多泳道控制面/数据面边界、带置信度热力条的选型矩阵或网络拓扑图**，Mermaid 就会出现文字重叠、连线乱穿、样式呆板的问题。`diagram-design` 提炼了 **52 种工业级 HTML+SVG 布局范式**，无需安装任何前端框架或图形库，就能让 Claude Code / Copilot / Cursor 直接输出印刷级、零外部依赖的响应式矢量图。
  2. **`ref-to-pptx-skill` 解决的是“企业视觉规范对齐与二次编辑自由”**：市面上大多数 AI 生成 PPT 工具要么套用千篇一律的固定模板，要么把整页做成一张不可编辑的静态图片。`ref-to-pptx-skill` 采用**“参考视觉解析 → 版式栅格映射 → 原生元素合成”**三步走：架构师只需丢进去一张本司标准金字塔汇报页或咨询公司参考页，它就能自动对齐留白、色号、标题栏与卡片比例，生成可在 PowerPoint 中任意拖拽修改文本框和形状的标准 `.pptx` 文件。

### Q3：这四个开源项目的开源协议与企业红线边界在哪里？特别是 `firecrawl` 的 `AGPL-3.0` 会不会传染企业内部业务代码？
- **三大工程与合规边界（架构师必读）**：
  1. **`firecrawl/firecrawl` 的 `AGPL-3.0` 独立微服务隔离准则**：`firecrawl` 核心仓库采用 `AGPL-3.0` 许可证。如果企业仅在**内部 VPC 中将其作为独立容器服务部署**，通过标准 HTTP/REST 或 MCP 协议向内部 Agent 提供网页抓取服务，且**不修改 `firecrawl` 源码对外提供商业 SaaS 爬虫服务**，则不会触发企业自有业务代码的开源传染；若需嵌入商业闭源产品分发，应采购 Firecrawl 官方商业授权或云托管版。
  2. **外部抓取与社区检索的合规与速率边界**：`firecrawl` 与 `last30days-skill` 均面向外部公网数据源，企业生产部署必须配置 **Robots.txt 尊重策略、域名白名单、出站代理审计日志与 PII（个人敏感信息）脱敏过滤层**，严禁抓取受密码保护但未获授权的第三方客户私有数据。
  3. **生成物的数据主权与零外联校验**：`diagram-design`（`MIT`）与 `ref-to-pptx-skill`（`MIT`）均可在本地沙箱中离线合成 HTML/SVG 与 `.pptx` 文件，架构图内严禁引用公网 CDN 字体或外部追踪脚本，确保在内网离线汇报环境中 100% 正常渲染。

---

## ③ 🧭 直观可视化图解（Visual Architecture & Decision Trees）

### 3.1 架构师选型决策树（Mermaid Decision Tree）

```mermaid
flowchart TD
    Start["🌐 企业外部情报采集、技术背调与高管架构交付需求"] --> Q1{"当前处于情报与交付流水线的哪个阶段？"}

    Q1 -->|"阶段 1：外部网站/文档/动态页面结构化采集"| WebNeed{"是否愿意自维反爬代理池？"}
    WebNeed -->|"内网自建容器 / 常规公开站点"| Firecrawl["🔥 firecrawl/firecrawl (+796★ #V3)<br/>AGPL-3.0 独立微服务隔离<br/>scrape / crawl / map / extract 统一接口"]
    WebNeed -->|"高强度反爬 / 零运维诉求"| FirecrawlCloud["☁️ Firecrawl Cloud API / Azure Bing Grounding<br/>商业托管代理池与 SLA 保障"]

    Q1 -->|"阶段 2：近 30 天社区真实踩坑与舆情背调"| CommunityNeed{"需要什么类型的外部情报？"}
    CommunityNeed -->|"一线开发者近 30 天实测、痛点与社区共识"| Last30["📡 mvanhorn/last30days-skill (+768★ #V4)<br/>MIT 开源 · Reddit / X / YouTube / HN / Polymarket<br/>近 30 天多源实证去重合成"]
    CommunityNeed -->|"持牌金融终端行情与审计级研报"| FinData["🏦 Bloomberg / Refinitiv / 持牌商业研报库"]

    Q1 -->|"阶段 3：技术方案与架构评审图绘制"| DiagNeed{"图表复杂度与协作方式？"}
    DiagNeed -->|"代码/ADR 自动生成高密度架构图"| DiagDesign["📐 cathrynlavery/diagram-design (+685★ #V7)<br/>MIT 开源 · 52 类零依赖 HTML+SVG 图表<br/>支持 Claude Code / Copilot / Cursor"]
    DiagNeed -->|"跨部门多人实时白板拖拽批注"| WhiteBoard["🖍️ Miro / Lucidchart / Microsoft Visio"]

    Q1 -->|"阶段 4：按企业母版输出高管汇报 PPTX"| DeckNeed{"对版式定制与可编辑性的要求？"}
    DeckNeed -->|"严格对齐参考视觉图 / 母版栅格且原生可编辑"| RefPPTX["📊 forguse/ref-to-pptx-skill (201★/d #B7)<br/>MIT 开源 · 参考图版式反推 + 原生 .pptx 合成"]
    DeckNeed -->|"Office 365 内部 Word 文档一键转常规胶片"| M365PPT["💼 Microsoft 365 Copilot in PowerPoint"]
```

### 3.2 企业端到端集成参考架构图（Frontend → Gateway → 4-Stage Intelligence & Delivery Pipeline → Observability）

```mermaid
flowchart TB
    subgraph Trigger["1. 架构师与研究交互入口 (Architect & Analyst Entry)"]
        CLI["💻 Claude Code / GitHub Copilot / Cursor<br/>选型调研与方案生成指令"]
        RefInput["🎨 企业 VI 母版参考图 / 竞品目标 URL 列表<br/>技术选型议题 (Topic Spec)"]
    end

    subgraph IngestPlane["2. 外部网页抽取与近 30 天实证背调平面 (Ingestion & Grounding Plane)"]
        FC["🔥 firecrawl/firecrawl 独立微服务容器<br/>1. map/crawl 整站结构发现与动态 JS 渲染<br/>2. 正文清洗为 LLM-Ready Markdown<br/>3. JSON Schema 严格字段抽取 (extract)"]
        L30["📡 mvanhorn/last30days-skill 实证引擎<br/>1. 锁定近 30 天滑窗 (Reddit/X/YT/HN/Polymarket)<br/>2. 社区互动权重排序与跨源交叉验证<br/>3. 提炼真实踩坑、性能实测与舆情风向"]
    end

    subgraph SynthesisPlane["3. 架构图与高管胶片自动合成平面 (Visual & Deck Synthesis Plane)"]
        DD["📐 cathrynlavery/diagram-design<br/>52 类图表路由 (C4 / 拓扑 / 时序 / 选型矩阵)<br/>输出零外部依赖 HTML + SVG 架构图"]
        R2P["📊 forguse/ref-to-pptx-skill<br/>1. 解析参考视觉图栅格、字体与色板<br/>2. 注入实证结论与 SVG 架构图<br/>3. 渲染原生可编辑 .pptx 高管汇报包"]
    end

    subgraph Gov["4. 合规脱敏、许可证隔离与可观测底座 (Governance & Observability)"]
        Guard["🛡️ 出站域名白名单 + PII 脱敏网关<br/>+ AGPL-3.0 网络边界隔离 + OpenTelemetry 追踪"]
    end

    CLI --> FC
    RefInput --> FC
    CLI --> L30
    FC --> DD
    L30 --> DD
    DD --> R2P
    RefInput --> R2P
    FC -.-> Guard
    L30 -.-> Guard
    R2P -.-> Guard
```

### 3.3 业务全链路时序图（从“新赛道技术背调需求”到“高管架构评审包交付”）

```mermaid
sequenceDiagram
    autonumber
    actor SA as 解决方案架构师 (SA)
    participant FC as firecrawl/firecrawl
    participant L30 as mvanhorn/last30days-skill
    participant DD as cathrynlavery/diagram-design
    participant R2P as forguse/ref-to-pptx-skill
    participant ARB as 架构评审委员会 (ARB)

    SA->>FC: 1. 提交候选厂商官方文档、定价页与 SLA 页面 URL 列表
    FC->>FC: 2. 动态渲染并清洗 DOM 噪音，按 JSON Schema 抽取定量参数与隐藏限制条款
    FC-->>SA: 3. 返回结构化官方参数表 + 干净 Markdown 知识库切片

    SA->>L30: 4. 触发 `/last30days` 检索候选方案在 Reddit/HN/X/YouTube 最近 30 天的真实反馈
    L30->>L30: 5. 聚合近 30 天生产故障贴、性能对比实测与社区迁移趋势
    L30-->>SA: 6. 输出带原始链接出处的《近 30 天社区实证与踩坑核验报告》

    SA->>DD: 7. 传入官方参数 + 社区实证结论，调用 `diagram-design` 生成集成架构图与选型矩阵
    DD-->>SA: 8. 产出零依赖、支持明暗主题的高清 HTML+SVG 架构图

    SA->>R2P: 9. 传入企业标准母版参考图 + 实证报告 + SVG 架构图
    R2P->>R2P: 10. 对齐母版栅格坐标、色板与字号，合成原生可编辑 `.pptx` 幻灯片
    R2P-->>ARB: 11. 交付全套双语选型 FAQ + SVG 架构图 + 可编辑高管汇报 `.pptx`（人工仅需 15 分钟终审）
```

---

## ④ 📊 同类开源与商业云服务横向选型决策矩阵（Comparative Selection Matrix）

| 选型维度 | `firecrawl/firecrawl` (网页抽取) | `mvanhorn/last30days-skill` (近30天实证) | `cathrynlavery/diagram-design` (52类图表) | `forguse/ref-to-pptx-skill` (参考图转PPTX) | 传统自写 Playwright + 手工 Visio/PPT | 商业 SaaS 全家桶 (Apify + Brandwatch + Beautiful.ai) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心定位** | 面向 AI Agent 的统一网页抓取与结构化抽取引擎 | 跨 6 大社区近 30 天实时实证与舆情合成技能 | 52 类零依赖 HTML+SVG 架构与技术图表生成技能 | 基于参考视觉图/母版生成原生可编辑 `.pptx` 技能 | 工程师手写爬虫脚本 + 架构师手工画图排胶片 | 商业爬虫云 + 商业舆情监测 + 商业 AI 演示文稿 SaaS |
| **GitHub 热度与增速** | `★ 213,475` (`+796 ★ today` `#V3` · `15,820 forks`) | `★ 77,968` (`+768 ★ today` `#V4` · `4,650 forks`) | `★ 75,977` (`+685 ★ today` `#V7` · `4,890 forks`) | `★ 402` (`201 ★/d` `#B7` · `38 forks`) | N/A | N/A（闭源商业软件） |
| **输入 Token 净化率 / 信息信噪比** | **极高**（自动剔除 70%–85% HTML/JS 噪音，直出干净 Markdown/JSON） | **极高**（强制过滤旧通稿，聚焦近 30 天高互动一手实证） | **极高**（语义直接映射为紧凑 SVG 矢量坐标） | **高**（版式栅格参数化，杜绝幻灯片文字溢出） | 低（爬虫易碎、手工搜集易漏掉近期踩坑贴） | 中–高（但跨平台导出与定制格式受限） |
| **产出物可编辑性与离线兼容性** | 标准 JSON / Markdown | 带时间戳与原帖链接的结构化 Markdown | **100% 离线自包含 HTML+SVG**（零 CDN 依赖） | **100% 原生可编辑 `.pptx`**（非静态死图） | 高（但纯手工耗时长达数天） | 低–中（常绑定专有云端画布，导出 PPTX 易变形） |
| **开源协议与合规边界** | `AGPL-3.0`（建议独立容器/REST 隔离部署或用商业云） | `MIT`（企业内网可自由修改分发） | `MIT`（企业内网可自由修改分发） | `MIT`（企业内网可自由修改分发） | 企业自有知识产权 | 商业闭源按席位/按量计费 |
| **集成与维护成本** | **低**（Docker Compose 一键启动微服务） | **极低**（Skill 目录即装即用） | **极低**（零依赖提示词与模板库） | **低**（Python `python-pptx` 确定性合成） | **极高**（每次页面改版或汇报改版都要重做） | **高**（多套 SaaS 采购审批与高昂年费） |

---

## ⑤ 🧪 应用落地定量收益 / TCO 对比与 7-Card 评测摘要（Quantitative FinOps & ROI）

### 5.1 基准场景设定（40 人企业解决方案架构、竞品情报与高管汇报交付团队）
- **团队规模**：40 名解决方案架构师与技术分析师（每月需完成 60 份外部技术/竞品背调、绘制 120 张系统架构与时序图、交付 30 套高管与客户汇报 `.pptx` 胶片；`base_hardware_capex = not_measured`，赛道 B 新仓单日增量 `track_b_stars_today = not_measured`，FinOps 模型溯源：`synthetic` / `independently_reproduced=false`）。
- **工程师与架构师综合人力成本**：`$100.00 / 小时`。

### 5.2 三种落地路径月度 TCO 闭式对比表

| 成本明细项 | Path A：商业爬虫 SaaS + 商业舆情订阅 + 手工画图排 PPT | Path B：通用云搜索 API + 通用对话大模型 + 商业 AI PPT SaaS | Path C（推荐）：自建 `firecrawl` 容器 + `last30days` + `diagram-design` + `ref-to-pptx` |
| :--- | :--- | :--- | :--- |
| **1. SaaS 许可 / 网关 / 基础设施月费** | `$4,900.00 / 月`（商业网页抓取配额 + 社媒舆情席位 + 商业绘图/演示软件许可） | `$2,150.00 / 月`（托管搜索 API 调用费 + 商业 AI 演示 SaaS 团队席位） | **`$90.00 / 月`**（内部隔离 VPC 部署 `firecrawl` Worker 容器与缓存节点） |
| **2. 爬虫维护、情报核验与图表/胶片排版人工** | `44.0 小时 / 月` × `$100.00/h` = `$4,400.00 / 月` | `11.5 小时 / 月` × `$100.00/h` = `$1,150.00 / 月` | **`2.2 小时 / 月` × `$100.00/h` = `$220.00 / 月`**（仅需对最终架构图与 PPTX 做 15 分钟人工终审） |
| **月度总拥有成本（Monthly TCO）** | **`$9,300.00 / 月`** | **`$3,300.00 / 月`** | **`$310.00 / 月`** |
| **年度总成本（Annualized TCO）** | `$111,600.00 / 年` | `$39,600.00 / 年` | **`$3,720.00 / 年`** |
| **相比 Path A 净节省（Net Savings）** | 基准线（Baseline） | 净省 `$6,000.00 / 月`（`-64.52%`） | **净省 `$8,990.00 / 月`（`-96.67%`）** |

```chart
{
  "data": {
    "values": [
      { "path": "Path A: Commercial Scraper+Social SaaS+Manual Slides", "component": "SaaS & API Subscriptions", "cost_usd": 4900.00 },
      { "path": "Path A: Commercial Scraper+Social SaaS+Manual Slides", "component": "Engineering & Formatting Labor", "cost_usd": 4400.00 },
      { "path": "Path B: Managed Search API + SaaS AI Deck Tool", "component": "SaaS & API Subscriptions", "cost_usd": 2150.00 },
      { "path": "Path B: Managed Search API + SaaS AI Deck Tool", "component": "Engineering & Formatting Labor", "cost_usd": 1150.00 },
      { "path": "Path C: firecrawl+last30days+diagram-design+ref-to-pptx", "component": "SaaS & API Subscriptions", "cost_usd": 90.00 },
      { "path": "Path C: firecrawl+last30days+diagram-design+ref-to-pptx", "component": "Engineering & Formatting Labor", "cost_usd": 220.00 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "component": "Category",
    "cost_usd": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "Path C cuts monthly intelligence & executive delivery TCO by 96.67% ($9,300.00 to $310.00/mo)",
    "subtitle": "Monthly cost breakdown in USD for a 40-person enterprise solution architecture team",
    "encodings": {
      "x": "path",
      "y": "cost_usd",
      "color": "component"
    }
  }
}
```

### 5.3 7-Card 4:5 视觉评测报告对齐摘要（Alignment with `cards.html` / `cards.en.html`）
- **Card 1（Overview）**：展示 `firecrawl`（`+796 ★ today` `#V3`）、`last30days-skill`（`+768 ★ today` `#V4`）、`diagram-design`（`+685 ★ today` `#V7`）与 `ref-to-pptx-skill`（`201 ★/d` `#B7`）在外部情报抽取与高管交付链路中的协同位置。
- **Card 3（Evaluation Matrix）**：验证 `firecrawl` JSON Schema 抽取准确率、`last30days-skill` 近 30 天时间戳过滤严格度、`diagram-design` 零外部依赖 CSP 合规性、以及 `ref-to-pptx-skill` 原生文本框可编辑率。
- **Card 6（FinOps & Latency Scaling）**：闭式核验 `$4,900.00 + 44.0h × $100.00 = $9,300.00/月` 降至 `$90.00 + 2.2h × $100.00 = $310.00/月`（净省 `$8,990.00/月`，`-96.67%`）。

---

## ⑥ 🛠️ 企业引入与架构评审 Checklist（Enterprise Adoption & ARB Review Checklist）

- [ ] **1. `firecrawl/firecrawl` 的 `AGPL-3.0` 许可证边界隔离**：确认 `firecrawl` 作为独立后端容器在企业内部 VPC 中通过 HTTP/REST 或 MCP 接口被调用，不将 `AGPL-3.0` 源码静态链接或打包进对外商业分发的专有软件。
- [ ] **2. 外部抓取合规与 PII 脱敏门禁**：在 `firecrawl` 出站代理层启用目标域名白名单、`robots.txt` 合规检查与抓取速率限制（Rate Limiting），并在入库 RAG 前通过正则/NER 脱敏个人姓名、邮箱与手机号。
- [ ] **3. 近 30 天社区情报交叉验证（防单一信源误导）**：使用 `mvanhorn/last30days-skill` 生成技术选型背调报告时，强制要求每条核心优缺点结论至少具备 **2 个独立平台出处**（例如 Reddit 生产排障贴 + Hacker News 架构师评论或官方 GitHub Issue 确认），并标注原始 URL 与发布日期。
- [ ] **4. 架构图零外联与明暗双主题回归校验**：使用 `cathrynlavery/diagram-design` 生成 HTML+SVG 架构图后，在 CI 中自动校验不包含任何外部 `<script src="http...">` 或 Google Fonts 外链，满足 `Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'`。
- [ ] **5. 高管汇报 `.pptx` 母版合规与脱敏审查**：使用 `forguse/ref-to-pptx-skill` 合成客户汇报胶片前，确认所输入的参考母版已获企业品牌授权，且最终生成的 `.pptx` 备注栏（Speaker Notes）中未残留内部调试 Prompt 或敏感内部 IP 地址。

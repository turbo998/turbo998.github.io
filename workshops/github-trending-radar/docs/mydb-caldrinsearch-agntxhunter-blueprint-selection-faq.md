# 百万 QPS 原生 AI 检索 HTAP 数据库（`yzsind/mydb`）、Cloudflare 自托管 AI 搜索可见度工作台（`ankurmans/caldrin-search-oss`）、OpenCode 17 智能体范围门禁红队框架（`Monesgoda/AgntX-Hunter`）与草图/户型图转 Blender 参数化 3D 建筑（`Nyxera0x/blueprint`）企业选型与集成架构 FAQ

> **文档类型**：企业级 AI 解决方案架构师（AI Solution Architect）选型决策与端到端集成架构指南（对标 `ib-vs-ethernet-roce-selection-faq.md` 标杆文风）  
> **覆盖日期与轮次**：2026-11-30 Night Round 15（累计第 **940** 轮 `R940`）  
> **核心覆盖项目**：
> - **`yzsind/mydb`**：`★ 254` · **`18 ★/d`（近 14 天新建黑马 `#62`）** · `34 forks` · `Apache-2.0` · `Rust`（100% Rust 编写的 MySQL 兼容 HTAP 与 AI 原生数据库：16 核 CPU 实测 **`1,327,407.37 QPS` / `0.55 ms` P95 延迟**，内置自动 **Zone Maps** 免手建索引加速不可预测的 Agent SQL，原生融合向量+全文混合检索与 MCP/REST 接口）
> - **`ankurmans/caldrin-search-oss`**：`★ 273` · **`55 ★/d`（近 5 天新建黑马 `#58`）** · `8 forks` · `AGPL-3.0` · `TypeScript`（部署在企业自有 Cloudflare 账号 `Workers + D1 + KV + R2` 上的自托管 SEO 与 AI 搜索可见度 `GEO` 平台：实时追踪品牌在 **ChatGPT、Gemini、Google AI Overviews 与 Perplexity** 中的提及率与正负面证据，内置 7×7 本地排名网格、变更账本与受控 MCP Server）
> - **`Monesgoda/AgntX-Hunter`**：`★ 212` · **`53 ★/d`（近 4 天新建黑马 `#80`）** · `44 forks` · `MIT` · `Python`（面向 **OpenCode V2 CLI** 的企业级授权红队与漏洞狩猎框架：编排 **17 个专职 Agent、25 项原生技能、140 套战法剧本（覆盖 9 大漏洞家族）**，强制要求 `pentest/scope.json` 范围锁死、证据先行验证与人工复核）
> - **`Nyxera0x/blueprint`**：`★ 266` · **`44 ★/d`（近 6 天新建黑马 `#61`）** · `35 forks` · `MIT` · `Python`（将手绘草图、售楼户型图或 3–4 张参考图直接转化为 **Blender 4.2+** 参数化 3D 建筑代码与生长动画的 Claude Code 技能：先提取米制尺寸数据，再按木匠工序逐件生成多达 `2,444` 个独立构件，仅需 8GB 显卡即可渲染输出）  
> **阅读耗时**：约 8 分钟 | **适用角色**：企业数据平台与数据库架构师、数字营销与 AI 搜索（GEO）负责人、应用安全（AppSec）与红队主管、建筑/空间数字化与孪生可视化总监、FinOps 架构师

---

## ① 📌 核心结论速览（Executive Summary — 选型一句话结论）

先抛开底层存储块索引与三维网格减面参数，用通俗大白话回答企业数据底座、品牌获客、安全红队与空间可视化团队最关心的四个核心问题：**“它们是什么？能帮企业砍掉哪四块昂贵的云服务与外包开支？和商业 PaaS 比怎么选？”**

1. **它们解决的完整企业级“一库融合 HTAP+向量 → 自托管 AI 搜索监控 → OpenCode 17-Agent 受控红队 → 户型图秒变 3D 生长动画”闭环**：
   - 企业在推进数据智能、品牌增长、安全验真与空间资产数字化时，普遍面临四大架构割裂与成本黑洞：
     1. **业务库（MySQL）、分析库（ClickHouse/Snowflake）与向量库（Milvus/Pinecone）三套集群割裂，且 Agent 写出的随机过滤 SQL 经常引发全表扫描雪崩**：DBA 不可能为 AI Agent 临时拼凑的每一种 `WHERE` 条件提前手建 B-Tree 索引；
     2. **商业 AI 搜索可见度（GEO / AI Visibility）监控平台按月收取高昂订阅费，且数据全锁在服务商多租户库里**：企业迫切想知道 ChatGPT、Gemini、Perplexity 和 Google AI Overviews 到底是怎么评价自家品牌和竞品的，却不想每月付几百美元买商业黑盒 SaaS；
     3. **使用 OpenCode CLI 的工程团队缺少具备严格范围围栏（Scope-Fenced）与 140 套标准剧本的多 Agent 渗透框架**：普通安全脚本缺乏证据先行（Evidence-First）过滤，误报极多；
     4. **商业地产、数字展厅与智能家居团队把一张平面户型图或手绘草图变成“零件逐个飞入组装的 3D 建筑漫游视频”外包费动辄上万美元**：传统 BIM/3D 建模耗时长，且无法由 Agent 按代码精确修改每一根梁柱与榻榻米尺寸。
   - 今晚 Round 15（`R940`）精选的四个高优开源项目，恰好组成了**“百万 QPS MySQL 兼容 AI/HTAP 单库底座 + Cloudflare 零服务器费自托管 GEO 监控台 + OpenCode 17-Agent 证据级红队 + 草图/户型图转 2,444 构件 Blender 代码”**的四维方案：
     - **用 `yzsind/mydb` 以单套 Rust 引擎替代“MySQL + 分析库 + 向量库”并扛住不可预测的 Agent SQL**：100% 兼容 MySQL 8.0 客户端与驱动，16 核 CPU 虚拟机实测跑出 **`1,327,407.37 QPS` 与 `0.55 ms` P95 延迟**（1 亿行数据、300 并发零报错）。它默认在持久化表上开启自动 **Zone Maps（块级最小/最大摘要跳过机制）**，无需人工建 B-Tree 索引即可大幅加速 Agent 生成的多变过滤查询；同时原生内置向量+全文混合检索、SQL 内直接调用外部大模型以及原生 REST / MCP 接口。
     - **用 `ankurmans/caldrin-search-oss` 在自有 Cloudflare 账号上零主机费搭建“Google 排名 + 四大 AI 引擎可见度监控台”**：基于 Cloudflare `Workers + D1 + KV + R2` 与 TanStack Start 构建，自备 API Key 即可实时监测品牌在 **ChatGPT、Gemini、Google AI Overviews 与 Perplexity** 中的推荐率、正负面情感热力图与引用来源证据，同时包含关键词研究、7×7 本地地图排名网格、站点技术审计、内容工坊（Content Studio）、变更账本（Change Ledger）与专属 MCP Server。
     - **用 `Monesgoda/AgntX-Hunter` 为 OpenCode V2 装上“17 个专职安全 Agent + 140 套实战剧本”的受控红队大脑**：出厂默认锁定在 `pending-authorization` 待授权状态——**在没有将书面授权范围显式登记进 `pentest/scope.json` 前，绝不对任何目标发包**！一旦授权解锁，17 个专职 Agent 协同调用 25 项原生技能与横跨 9 大漏洞家族的 140 套战法剧本，实行严苛的“证据先行验证 + 强制人工复核”流水线。
     - **用 `Nyxera0x/blueprint` 让 Claude Code 把一张手绘草图或户型图变成“2,444 个零件自动飞入组装的 Blender 3D 建筑大片”**：遵循 **“Numbers First（数字先行，草图上的米制标注优先于像素猜测）”** 与 **“Built Like a Carpenter（像木匠一样从地基、立柱、椽子、屋面到移门逐件写代码）”** 准则，将整栋建筑写成单个可复现的 Blender 4.2+ Python 脚本，自动把低模渲染图与原参考图并排找茬修正，并在单张 **8GB 消费级显卡**（通过预烘焙倒角与 8 倍树木减面）上渲染出“从纸面草图旋转拉起、零件伴随音效逐一落位组装并走入室内漫游”的震撼视频。
2. **一句话选型核心结论**：
   - **选三套独立云数据库（RDS + 云数仓 + 托管向量库）+ 商业 GEO 监测 SaaS + 外包 3D 建筑动画公司**：适合历史遗留系统极其庞大、严禁切换数据库组件且具备充裕外包预算的传统集团；
   - **选 `mydb` + `caldrin-search-oss` + `AgntX-Hunter` + `blueprint` 自建融合架构**：适合 **20–200+ 人规模的 AI 原生应用研发、数字增长、应用安全与空间数字化团队**。在 40 人跨职能工程团队基准下，可将月度综合云数据库、GEO 监控与 3D 制作 TCO 从 **$10,120.00/月** 降至 **$330.00/月**（净省 **$9,790.00/月，降幅 -96.74%**），同时彻底消除 OLTP-向量同步延迟与 Agent 动态 SQL 慢查询。

---

## ② 🎯 客户与架构师灵魂拷问 Q&A（聚焦业务场景、架构落地与选型边界）

### Q1：【应用场景与选型边界】这四个工具分别针对企业数据底座、AI 营销监控、OpenCode 红队与 3D 空间建模中的什么痛点？与同类方案比如何取舍？

**A：按“AI 原生 HTAP 数据库”、“Cloudflare 自托管 GEO 平台”、“OpenCode 17-Agent 红队”、“代码化 Blender 建筑生成”四个方向精准划定边界：**

1. **方向一：AI Agent 业务数据底座（`yzsind/mydb` vs 传统 MySQL + 独立向量库拼接 vs 云原生 TiDB/SingleStore）**
   - **真实业务痛点**：企业开发智能ERP、CRM 或电商导购 Agent 时，订单事务写在 MySQL 里，为了做语义检索又得用 CDC 把数据同步到外部向量数据库（导致数秒到数分钟的数据延迟和双倍运维成本）；更头疼的是，Text-to-SQL Agent 生成的查询条件千奇百怪，一旦没命中联合索引就会把主库 CPU 打满。
   - **何时必选 `mydb`**：当希望 **100% 复用现有 MySQL 8.0 驱动、JDBC 与 Binlog 生态**，在同一个 Rust 高性能引擎里同时搞定 **百万级 QPS 事务读写（16 核 `1.32M QPS` / `0.55 ms` P95）、实时分析查询、向量+全文混合检索以及原生 MCP 接口**，并依靠默认开启的 **Zone Maps** 自动跳过不匹配数据块以兜底 Agent 随机 SQL 时。
   - **何时保持云托管 PaaS（如 Azure Database for MySQL + Azure AI Search）**：当企业要求跨可用区 99.99% SLA 全托管免运维，且已在 Azure AI Search 中沉淀了复杂的企业级文档切片与多语种语义重排管线时。

2. **方向二：品牌在四大 AI 引擎中的可见度监控（`ankurmans/caldrin-search-oss` vs 商业 GEO 监控 SaaS vs 昨晚 R8 `R933` 的 `boring-marketing-skills`）**
   - **真实业务痛点**：商业 AI 品牌监控 SaaS 动辄每月 `$300–$1,000+`；而昨晚 R8 `R933` 介绍的 `boring-marketing-skills` (`ai-search`) 属于在 CLI 会话里按需跑一次的诊断技能，缺少一个 7×24 小时在线、带历史趋势曲线、竞品正负面情感热力图、7×7 本地地图网格与变更账本（Change Ledger）的可视化监控仪表盘。
   - **何时必选 `caldrin-search-oss`**：当企业需要将 **Google 排名追踪 + 四大 AI 引擎（ChatGPT / Gemini / Google AI Overviews / Perplexity）可见度看板** 自托管在自己公司的 Cloudflare 账号（`Workers + D1 + KV + R2` 免费/极低成本层）上，并用内置的受控 MCP Server 把实时排名与 AI 回答证据直接暴露给内部内容 Agent 时。

3. **方向三：OpenCode 环境下的范围受控渗透测试（`Monesgoda/AgntX-Hunter` vs 昨晚 R10 `R935` 的 `ARTEX-CC`）**
   - **如何与 `ARTEX-CC`（R10 `R935`）选型区分**：
     - 如果你的安全团队主力使用 **Claude Code** 且希望复用 Claude 订阅 + PostgreSQL 双图谱与内置 HTTP 录制代理，选 **`ARTEX-CC`**；
     - 如果你的研发与安全团队主力使用 **OpenCode V2 CLI**（或希望搭配本地/开源权重安全模型如 `MopMonk-DS-1.0`），且看重 **17 个细粒度专职安全 Agent 角色分工、25 项原生技能、横跨 9 大漏洞家族的 140 套标准化技术剧本（Playbooks）** 以及未在 `pentest/scope.json` 登记授权前完全拒绝运行的硬性围栏，则必选 **`AgntX-Hunter`**！

4. **方向四：从草图/平面户型图生成 3D 建筑与生长动画（`Nyxera0x/blueprint` vs 传统 SketchUp/3ds Max 手工建模 vs 黑盒 3D 生成模型）**
   - **真实业务痛点**：TripoSR 等图生 3D 大模型生成的房子只是一坨拓扑混乱的封闭网格（Mesh Soup），窗户不能开、内部不能走人、尺寸完全不准；而人工在 Blender 里照着户型图建一栋包含地基、立柱、椽子、瓦片、移门和家具的 2,400+ 零件建筑需要熟练建模师干一周。
   - **何时必选 `blueprint`**：当输入是 **手绘带尺寸草图、售楼处平面户型图（带比例尺）或 3–4 张建筑外观参考图**，要求 **精确还原米制尺寸、每个建筑构件（多达 `2,444` 个独立对象）按真实木匠建造阶段分层命名、自动渲染静帧与原图做视觉 Diff 修正、并拍出“从纸面草图长出整栋房子再步入室内”的电影级生长动画** 时。

---

### Q2：【端到端集成架构】如何将 `mydb`、`caldrin-search-oss`、`AgntX-Hunter` 与 `blueprint` 组装成企业级“AI 原生数据底座 → 自托管 GEO 获客 → 3D 空间数字孪生 → 17-Agent 安全验真”生产架构？

**A：构建“四层企业级数据检索、AI 搜索增长、3D 空间生成与范围受控红队架构”：**

1. **第一层：百万 QPS HTAP 与向量/MCP 统一数据底座（`yzsind/mydb`）**
   - 业务微服务通过标准 MySQL 8.0 协议与 JDBC 驱动连接 `mydb` 处理高并发事务（OLTP），同时利用其向量化并行执行与自动 **Zone Maps** 原地执行实时分析（OLAP）与不可预测的 Agent 过滤查询。
   - 企业知识库与业务 Agent 直接通过 `mydb` 原生暴露的 **MCP 与 REST 接口** 执行混合检索（全文 + 向量）及 SQL 内置大模型调用，且支持直接查询备份文件（Directly Queryable Backups）以进行历史时间点审计。

2. **第二层：Cloudflare 边缘自托管 SEO 与四大 AI 引擎可见度中枢（`ankurmans/caldrin-search-oss`）**
   - 在企业自有 Cloudflare 账号上一键部署 `caldrin-search-oss`（Workers 计算 + D1 关系库 + KV 缓存 + R2 存储），填入自有搜索与模型 Provider Key。
   - 定时抓取品牌在 Google（含 7×7 本地地图网格）及 **ChatGPT / Gemini / Google AI Overviews / Perplexity** 中的提及率与正负面证据；营销 Agent 通过 `caldrin` 的受控 MCP Server 读取可见度短板，在 Content Studio 中优化内容并记入 Change Ledger 追踪改动前后的排名变化。

3. **第三层：草图/户型图驱动的代码化 Blender 3D 空间合成层（`Nyxera0x/blueprint`）**
   - 针对地产展示、园区数字孪生或高端空间方案，Claude Code 调用 `/blueprint` 技能，利用 `opencv-python` 与 `numpy` 读取平面图比例尺与房间墙体坐标（Numbers First）。
   - 生成按建造阶段打标的完整 Blender Python 脚本（从地基、横梁到室内家具共数千个独立对象），在后台通过 `blender -b --factory-startup -P build.py` 渲染低采样静帧与参考图比对消缺，最终在单张 8GB GPU 上输出 1080p/4K 建筑生长与室内漫游视频。

4. **第四层：OpenCode 17-Agent 范围受控渗透与证据验真层（`Monesgoda/AgntX-Hunter`）**
   - 在上述数据接口、Web 应用与 MCP 端点上线前，安全负责人将书面授权的测试域名与 IP 范围写入 `pentest/scope.json`。
   - 在 OpenCode V2 CLI 中启动 `AgntX-Hunter`，由 17 个专职 Agent 严格在 `scope.json` 围栏内按 140 套战法剧本对 9 大漏洞家族展开自动化探测，所有疑似漏洞必须通过证据先行管道（Evidence & Verification Pipeline）提取真实可复现 PoC，并提交人类安全官完成最终复核签收。

---

### Q3：【核心机制与优缺点边界】在生产环境落地这四个项目时，架构师必须注意哪些预览版边界、许可证隔离与显卡优化要点？

**A：四大核心技术机制与生产防踩坑指南如下：**

1. **`yzsind/mydb` 的“v1.0.5 预览特性边界与自动 Zone Maps 适用性”**：
   - **核心优势**：单机 16 核跑出 `132.7 万 QPS`（`0.55 ms` P95），兼具自动 Zone Maps、在线 Schema 变更（Online Schema Changes）与无需恢复即可直接 SQL 查询的备份文件。
   - **架构防坑点**：① `mydb 1.0.5` 当前定位为面向特性验证与受控环境评估的公开预览版（其中倒数秩融合 `RRF` 混合重排处于 Technical Preview 阶段）——在核心金融账务主库上建议将其作为通过 MySQL `ROW/FULL binlog` 实时同步的 **AI 检索与 HTAP 分析副库（Read/Agent Replica）** 先行落地；② Zone Maps 对具有自然顺序或聚簇局部性的列跳过效果极佳，但对完全随机散列的 UUID 主键点查仍应保留标准主键索引。

2. **`ankurmans/caldrin-search-oss` 的 `AGPL-3.0` 许可证与单项目自托管定位**：
   - **核心优势**：基于 Cloudflare 原生无服务器栈（Workers/D1/KV/R2），平时几乎零闲置基础设施费，且自带完整的 AI 回答原话证据留存。
   - **架构防坑点**：开源版 `caldrin-search-oss` 专为**企业在自有 Cloudflare 账号下自托管监控自身项目**而设计（刻意剥离了多客户充值钱包、白标代理商后台等 SaaS 计费模块），且采用 **AGPL-3.0** 协议——企业应将其部署在自有 Cloudflare 租户下供内部增长团队与内部 Agent MCP 调用，严禁将其包装成对外售卖的贴牌代运营 SaaS；若需使用 7×7 本地地图排名网格底图，需单独配置受域名限制的 Google Maps API Key。

3. **`Monesgoda/AgntX-Hunter` 的“`pentest/scope.json` 硬围栏与证据先行原则”**：
   - **核心优势**：MIT 开源，内置 17 个各司其职的专职 Agent 与 140 套细分剧本，彻底解决单 Agent 提示词过长导致的职责混乱。
   - **架构防坑点**：切勿用通配符 `*` 填写 `pentest/scope.json`！安全架构师必须在每次红队演练前将 `scope.json` 精确锁定到预发测试子域，并将 `scope.json` 的修改权限绑定至 Git `CODEOWNERS` 双人审批；同时必须保留其内置的人工复核关卡（Mandatory Human Review），禁止让 Agent 自动向外部漏洞平台直接提交未经人工核实的报告。

4. **`Nyxera0x/blueprint` 的“8GB 显存优化策略与米制标注优先铁律”**：
   - **核心优势**：生成的不是死板的静态模型，而是包含数千个分阶段构件、带物理碰撞音效与生长动画的完整 Blender 工程代码。
   - **架构防坑点**：① 在输入手绘草图或户型图时，务必在图上附上清晰的**米制数字标注或比例尺（Scale Bar）**，因为 `blueprint` 遵循“数字标注高于像素测量”原则，明确的数字能保证房间开间与家具比例 100% 精准；② 为了在普通 **8GB 显存显卡** 上流畅渲染数千个构件的运动模糊（Motion Blur）动画，必须保留其内置的两项关键优化——**在开启运动模糊前预先烘焙倒角（Bake Bevels）** 以及 **对高面数扫描植被执行 8 倍减面（Decimate 8x）**。

---

## ③ 🧭 直观可视化图解（选型决策树 + 企业集成参考架构图 + 业务流时序图）

### 3.1 企业 HTAP+AI 数据库、自托管 GEO 监控、OpenCode 红队与 3D 建筑代码选型决策树

```mermaid
flowchart TD
    Start["🏢 企业 AI 数据底座、搜索可见度、受控红队与 3D 空间选型"] --> Q1{"当前核心痛点属于哪个技术领域？"}

    Q1 -->|"1. MySQL 事务库、分析库与向量库三套割裂，且 Agent 随机 SQL 慢"| DbCheck{"是否希望 100% 兼容 MySQL 驱动并单库融合 HTAP + 向量 + MCP？"}
    DbCheck -->|"16 核 132.7万 QPS + 自动 Zone Maps + 原生向量/MCP"| MyDB["✅ 部署 yzsind/mydb (Apache-2.0 · Rust)<br/>• 1,327,407 QPS / 0.55ms P95 延迟 + MySQL 8.0 协议兼容<br/>• 自动 Zone Maps 免手建索引加速多变 Agent SQL<br/>• 原生向量/全文混合检索 + SQL 模型调用 + 直接查询备份"]

    Q1 -->|"2. 监控品牌在 ChatGPT / Gemini / Perplexity / Google AI 中的排名与评价"| GeoCheck{"是否希望在自有 Cloudflare 账号上零主机费自托管？"}
    GeoCheck -->|"Workers+D1+KV+R2 自托管 + 7x7 本地网格 + MCP Server"| Caldrin["✅ 部署 ankurmans/caldrin-search-oss (AGPL-3.0)<br/>• 实时追踪四大 AI 引擎可见度趋势与正负面推荐热力图<br/>• 内置关键词追踪、站点审计、Content Studio 与变更账本<br/>• 暴露受控 MCP Server 供增长 Agent 闭环调优"]

    Q1 -->|"3. 在 OpenCode CLI 下开展范围受控的企业级自动化渗透测试"| OffSecCheck{"是否需要多专职 Agent 协同、140 套剧本与硬性 Scope 门禁？"}
    OffSecCheck -->|"17 专职 Agent + 25 技能 + 140 剧本 + scope.json 硬门禁"| AgntX["✅ 引入 Monesgoda/AgntX-Hunter (MIT · OpenCode V2)<br/>• 未在 pentest/scope.json 登记书面授权前拒绝任何探测<br/>• 覆盖 9 大漏洞家族 + 证据先行验证 (Evidence-First)<br/>• 强制人工复核关卡杜绝误报外流"]

    Q1 -->|"4. 将手绘草图、平面户型图或参考照转化为 3D 建筑模型与生长大片"| ArchCheck{"是否需要精确到每个木构件的 Blender 代码与 8GB 显卡渲染？"}
    ArchCheck -->|"米制数字先行 + 2,444 独立构件代码 + 参考图视觉 Diff"| Blueprint["✅ 采用 Nyxera0x/blueprint (MIT · Blender 4.2+ Skill)<br/>• 从草图/户型图自动生成地基、立柱、椽子、移门全构件代码<br/>• 渲染静帧对照参考图自动消缺 + 预烘焙倒角适配 8GB 显卡<br/>• 输出从纸面旋转长出整栋建筑并步入室内的电影级视频"]
```

---

### 3.2 企业级“MyDB 融合底座 → Caldrin AI 可见度 → Blueprint 3D 孪生 → AgntX 红队验真”参考架构图

```mermaid
flowchart TB
    subgraph DataLayer["🗄️ 第一层：百万 QPS MySQL 兼容 HTAP 与 AI 检索底座 (yzsind/mydb)"]
        HtapCore["Rust HTAP 核心引擎 (16 核 1,327,407 QPS · 0.55ms P95)<br/>MySQL 8.0 驱动/Binlog 兼容 · 自动 Zone Maps 免索引加速 · 在线 Schema 变更"]
        AiRetrieval["原生 AI 检索与接口层<br/>向量 + 全文混合检索 · SQL 内模型调用 · 直接查询备份 · 原生 REST &amp; MCP 接口"]
    end

    subgraph GeoLayer["📈 第二层：Cloudflare 自托管 SEO 与四大 AI 引擎可见度中枢 (caldrin-search-oss)"]
        CfStack["自有 Cloudflare 无服务器底座 (Workers · D1 · KV · R2 · Drizzle)<br/>BYO Provider Keys · 零第三方代理抽成"]
        VisibilityHub["四大 AI 引擎监控与增长闭环 (ChatGPT · Gemini · Google AI · Perplexity)<br/>品牌正负面感知热力图 · 7×7 本地排名网格 · Content Studio · Change Ledger · MCP"]
    end

    subgraph Arch3DLayer["🏠 第三层：草图/户型图驱动的代码化 Blender 3D 建筑工场 (Nyxera0x/blueprint)"]
        NumberParser["米制尺寸解析与木匠级分阶段构件编码 (2,444+ 独立对象)<br/>OpenCV/NumPy 户型比例尺识别 · 地基/梁柱/屋面/榻榻米/移门全代码化"]
        BlenderRender["参考图并排视觉 Diff 循环 &amp; 8GB 显卡友好渲染器 (Blender 4.2+)<br/>预烘焙倒角 + 8x 植被减面 · 输出从草图长出 3D 建筑与室内漫游视频"]
    end

    subgraph RedTeamLayer["🛡️ 第四层：OpenCode 17-Agent 范围受控红队与证据验真层 (Monesgoda/AgntX-Hunter)"]
        ScopeFence["pentest/scope.json 硬性授权围栏 (OpenCode V2 CLI)<br/>默认 pending-authorization 零发包锁死 · 书面授权范围强校验"]
        HunterRoster["17 专职安全 Agent · 25 原生技能 · 140 战法剧本 (9 大漏洞家族)<br/>证据先行验证管道 (Evidence-First) + 强制人工安全官复核门禁"]
    end

    HtapCore --> AiRetrieval
    AiRetrieval -->|"MCP 业务数据与知识支撑"| CfStack
    CfStack --> VisibilityHub
    VisibilityHub -->|"驱动高端地产/展厅 3D 内容生产"| NumberParser
    NumberParser --> BlenderRender
    AiRetrieval -->|"上线前预发环境安全验收"| ScopeFence
    VisibilityHub -->|"Web 与 API 端点安全审计"| ScopeFence
    ScopeFence --> HunterRoster
```

---

### 3.3 全链路 HTAP 混合检索、AI 搜索可见度优化、3D 户型生长视频合成与 17-Agent 渗透验真时序图

```mermaid
sequenceDiagram
    autonumber
    actor Arch as 企业解决方案架构师
    participant Db as yzsind/mydb (HTAP + Vector + MCP)
    participant Cal as caldrin-search-oss (Cloudflare GEO)
    participant Bp as Nyxera0x/blueprint (Blender 4.2+ 代码)
    participant Hunt as Monesgoda/AgntX-Hunter (17-Agent 红队)

    Arch->>Db: 1. 通过 MySQL Binlog 接入业务数据；开启自动 Zone Maps 与原生 MCP 混合检索
    Db-->>Arch: 2. 16 核支撑 132.7万 QPS (0.55ms P95)，秒级响应 Agent 多变过滤 SQL 与向量召回
    Arch->>Cal: 3. 在自有 Cloudflare 部署 caldrin-search-oss，监测品牌在 ChatGPT/Gemini/Perplexity 的提及率
    Cal-->>Arch: 4. 发现“3D 数字展厅与智能户型”主题下 AI 提及率仅 40%，通过 Change Ledger 发起内容升级
    Arch->>Bp: 5. 将园区/住宅平面户型图与 3 张参考图喂给 Claude Code (/blueprint)
    Bp->>Bp: 6. 解析米制比例尺 -> 编写 2,444 个构件的 Blender 脚本 -> 渲染静帧对照参考图自动修正
    Bp-->>Arch: 7. 在 8GB 显卡上渲染出“从纸面草图长出 3D 建筑并步入室内”的 1080p 展示视频
    Arch->>Hunt: 8. 将新上线的展厅 Web 与 mydb API 预发域名写入 pentest/scope.json
    Hunt->>Hunt: 9. 17 个 OpenCode Agent 在 scope 围栏内按 140 套剧本测试 9 大漏洞家族并提取证据
    Hunt-->>Arch: 10. 人工安全官复核证据先行报告确认零高危漏洞，系统正式发布上线
```

---

## ④ 📊 同类开源与商业云服务横向选型决策矩阵

以下矩阵从**核心定位、最适用企业场景、量化技术指标、安全与合规控制、开源协议与月度 TCO** 六个维度，对比本轮四大项目与传统商业云/外包方案：

| 对比维度 | `yzsind/mydb` (`★ 254` · `#62` `18 ★/d`) | `ankurmans/caldrin-search-oss` (`★ 273` · `#58` `55 ★/d`) | `Monesgoda/AgntX-Hunter` (`★ 212` · `#80` `53 ★/d`) | `Nyxera0x/blueprint` (`★ 266` · `#61` `44 ★/d`) | 传统商业方案（MySQL+数仓+向量三集群 + 商业 GEO SaaS + 外包 3D 建模） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | Rust 高性能 **MySQL 兼容 HTAP + 原生向量/全文混合检索 + MCP 数据库** | 自托管在 Cloudflare 上的 **Google 排名与四大 AI 引擎可见度（GEO）监控平台** | 面向 OpenCode V2 的 **17 智能体、140 剧本、范围围栏渗透测试框架** | 将草图/户型图/参考图转化为 **Blender 4.2+ 构件级代码与生长动画**技能 | 维护三套异构云数据库 + 按月付高额 GEO SaaS 费 + 找外部 3D 建筑动画公司 |
| **最适用企业场景** | 同时需要高并发事务、实时报表分析与 Agent 语义检索/动态 SQL 的业务系统 | 自备 Key 低成本持续监控品牌在 ChatGPT/Gemini/Perplexity/Google AI 的推荐度 | 企业预发环境在严格 `scope.json` 围栏下的多角色自动化安全狩猎与 PoC 取证 | 商业地产、家装设计、园区孪生从平面图或手稿快速生成 3D 建造过程与漫游大片 | 预算极其充裕、容忍跨库同步延迟与数周 3D 外包周期的传统大型企业 |
| **量化工程指标** | 16 核 VM **`1,327,407.37 QPS` / `0.55 ms` P95**（1亿行/300并发）、自动 Zone Maps | 覆盖 **4 大 AI 搜索引擎**、7×7 本地排名网格、Workers+D1+KV+R2 极轻量部署 | **17 个活跃 Agent + 25 技能 + 140 剧本 + 9 漏洞家族**、`pentest/scope.json` 硬锁 | 单栋庭院住宅达 **`2,444` 个独立代码构件**、预烘焙倒角适配 **8GB 显卡**、CC0 材质 | 三库 CDC 同步延迟高且贵；商业 GEO 平台每月数千美元；外包一条建筑生长动画数万美元 |
| **安全与治理控制** | **高**（支持直接 SQL 查询备份文件进行历史数据审计，无需全量恢复） | **极高**（数据存放在企业自有 Cloudflare D1/R2 账号内，零第三方平台截留） | **极高**（默认 `pending-authorization` 拒绝运行，强制证据先行与人工复核） | **高**（100% 本地 Blender 无头渲染与 CC0 免费无版权风险材质） | **中**（营销与搜索词数据托管在外部 SaaS；外包 3D 源文件难以代码化版本管理） |
| **开源协议** | **Apache-2.0** | **AGPL-3.0**（在企业自有 Cloudflare 账号自托管使用） | **MIT** | **MIT** | 闭源专有云服务条款 / 按项目外包合同 |
| **40 人团队月均 TCO** | **$0 许可费**（一套轻量集群替代 OLTP+OLAP+向量三套云实例账单） | **$0 许可费**（复用 Cloudflare 高额免费/低价无服务器层与自有 API Key） | **$0 许可费**（直接赋能现有 OpenCode V2 CLI 研发与安全团队） | **$0 许可费**（单张 8GB 显卡即可本地渲染，省去高昂 3D 建筑动画外包费） | **$10,120.00 / 月**（切换至上述 Path C 自建融合栈后降至 **$330.00 / 月**，净省 **-96.74%**） |

---

## ⑤ 🧪 应用落地定量收益 / TCO 对比与 7-Card 报告口径

为帮助企业数据平台负责人、增长总监、安全官（CISO）与 FinOps 委员会量化投资回报，我们以 **40 人规模的企业数据智能、AI 搜索增长、应用安全与 3D 空间数字化团队**（维护亿级行混合事务/分析/向量检索业务库、持续监控全产品线在 4 大 AI 引擎中的可见度、每月开展 8 次范围受控红队演练并交付 6 支参数化 3D 建筑/空间生长演示视频，综合人力工时成本按 `$100.00/小时` 计算）为基准，建立闭式（Closed-Form）月度 TCO 精算模型：

### 5.1 三种架构路径月度 TCO 闭式定量对比表（Provenance: `synthetic` · `independently_reproduced = false`）

| 成本构成项 | Path A：三套割裂云数据库（OLTP+OLAP+向量）+ 商业 GEO 监控 SaaS + 商业漏扫与 3D 建筑外包 | Path B：商业托管云 HTAP 集群 + 商业 SEO 企业席位 + 标准安全扫描服务 | Path C：`mydb` + `caldrin-search-oss` + `AgntX-Hunter` + `blueprint` 自建融合栈 | Path C 对比 Path A 净节省 |
| :--- | :--- | :--- | :--- | :--- |
| **数据库集群租用、AI 搜索监控订阅、安全软件与 3D 素材/外包分摊费** | **$5,600.00 / 月**<br/>（独立云 MySQL + 分析库 + 托管向量库账单 + 商业 GEO 品牌监控 SaaS + 外部 3D 建筑建模分摊） | **$2,920.00 / 月**<br/>（商业云 HTAP 实例 + 托管营销监控席位） | **$92.00 / 月**<br/>（16 核 `mydb` 节点增量 + 自有 Cloudflare Workers/D1/R2 与按需检索 Key 消耗，`base_hardware_capex = not_measured`） | **-$5,508.00 / 月** (`-98.36%`) |
| **跨库 CDC 同步维护、手建 Agent SQL 索引、安全误报复核与手工 3D 建模工时** | **45.2 小时 / 月 × $100.00/h = $4,520.00 / 月**<br/>（维护 OLTP-向量同步与手调慢 SQL 索引 `13.2h` + 手工统计 AI 引擎品牌评价 `8h` + 筛查无证据安全误报 `10h` + 手工按户型图建 Blender 模型 `14h`） | **9.3 小时 / 月 × $100.00/h = $930.00 / 月**<br/>（云库参数维护与报告整理） | **2.38 小时 / 月 × $100.00/h = $238.00 / 月**<br/>（登记 `pentest/scope.json` 与人工复核、审阅 `caldrin` 变更账本及 `blueprint` 静帧比对签收） | **-$4,282.00 / 月** (`-94.73%`) |
| **月度总拥有成本（Total Monthly TCO）** | **$10,120.00 / 月** | **$3,850.00 / 月**（省 `-61.96%`） | **$330.00 / 月** | **-$9,790.00 / 月（净省 -96.74%）** |
| **核心性能与业务收益** | 三库同步延迟高；Agent 动态 SQL 易全表扫崩；3D 建筑建模周期长达数周 | 架构有所收敛，但云托管 HTAP 与商业 GEO 订阅单价依然高昂 | **`1.32M QPS` + 自动 Zone Maps** + **四大 AI 引擎自托管监控** + **17-Agent 受控红队** + **代码化 3D 建筑** | **数据实时合一 + 获客透明 + 空间秒级建模** |

> **数据溯源与护栏声明（Guardrails）**：上述闭式 TCO 参数（`Path A = $5,600.00 + 45.2h × $100.00 = $10,120.00/月`，`Path C = $92.00 + 2.38h × $100.00 = $330.00/月`，净节省 `$9,790.00/月 [-96.74%]`）代表面向 40 人企业数据平台、增长、安全与 3D 可视化团队的标准化架构精算场景（`provenance: synthetic`, `independently_reproduced: false`）；存量服务器与 8GB GPU 工作站硬件折旧记为 `base_hardware_capex = not_measured`，Track B 黑马仓库单日增量记为 `track_b_stars_today = not_measured`，绝不将未测量值虚构为零。

---

## ⑥ 🛠️ 企业引入与架构评审 Checklist（Actionable Architecture Review Checklist）

在将 `yzsind/mydb`、`ankurmans/caldrin-search-oss`、`Monesgoda/AgntX-Hunter` 与 `Nyxera0x/blueprint` 引入企业生产体系前，请逐项落实以下 10 条架构评审清单：

- [ ] **1. `mydb` 生产定位与 MySQL Binlog 同步评估**：针对现有核心 MySQL 业务库，优先通过 `ROW/FULL binlog` 将 `mydb 1.0.5` 部署为实时同步的 **HTAP 分析与 AI Agent 混合检索副库**，在享受 `1.32M QPS` 极速读取与 MCP 接口的同时隔离预览版特性风险。
- [ ] **2. 验证 `mydb` 自动 Zone Maps 对 Agent 动态 SQL 的块跳过率**：在接入 Text-to-SQL 或报表 Agent 后，通过执行计划确认持久化表上的自动 Zone Maps 已生效，避免为一次性的 AI 动态过滤条件盲目创建大量冗余 B-Tree 索引。
- [ ] **3. 利用 `mydb` 直接可查询备份（Directly Queryable Backups）简化合规审计**：将历史归档与时间点对账查询直接指向 `mydb` 备份文件执行只读 SQL，省去新建临时实例全量恢复备份的时间与磁盘开销。
- [ ] **4. 在企业自有 Cloudflare 租户下私有化部署 `caldrin-search-oss`**：使用企业自有 Cloudflare 账号初始化 Workers、D1、KV 与 R2，并在 `.env.local` / Worker Secrets 中配置强随机 `BETTER_AUTH_SECRET`（`openssl rand -hex 32`）与密码鉴权。
- [ ] **5. 建立四大 AI 搜索引擎可见度基线与 `Change Ledger` 归因闭环**：通过 `caldrin-search-oss` 持续记录品牌在 ChatGPT、Gemini、Google AI Overviews 与 Perplexity 中的提及趋势，每次通过 Content Studio 修改官网内容后必须在 `Change Ledger` 中登记以便量化改动收益。
- [ ] **6. 严守 `caldrin-search-oss` 的 `AGPL-3.0` 内部自托管边界**：将 `caldrin-search-oss` 及其内置 MCP Server 严格限定于企业内部团队优化自有项目使用，不将其改造成面向外部客户收费的多租户代理商平台。
- [ ] **7. `AgntX-Hunter` 的 `pentest/scope.json` 书面授权登记与双人审批**：在 OpenCode V2 CLI 中运行 `AgntX-Hunter` 前，必须将经书面批准的被测目标精确写入 `pentest/scope.json` 并通过 Git `CODEOWNERS` 锁定修改权限，确保未授权目标 100% 处于锁死状态。
- [ ] **8. 落实 `AgntX-Hunter` 证据先行（Evidence-First）与强制人工复核关卡**：要求 17 个专职安全 Agent 产出的所有漏洞发现必须附带可重放的证据载荷，并经人类安全工程师复核签字后方可转入缺陷修复工单。
- [ ] **9. `blueprint` 输入图纸的米制尺寸标注（Numbers First）与 CC0 材质预拉取**：在向 `/blueprint` 输入手绘草图或售楼平面图前，确保图面包含清晰的米制开间数字或比例尺，并预先运行 `fetch_assets.py` 拉取合规的 CC0 材质包。
- [ ] **10. 启用 `blueprint` 参考图并排静帧比对与 8GB 显存烘焙优化**：在渲染完整建筑生长视频前，强制先输出低采样静帧与原参考图并排消缺，并确认开启了倒角预烘焙（Baked Bevels）与高面数植被 8x 减面以保障 8GB 显卡稳定渲染。

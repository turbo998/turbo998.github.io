# 母图派生可改字 PPT 与小红书图文（`oil-oil/oil-slide`）、100+ 代码画风竖屏视频引擎（`lumtekvn/lumreels`）、设计系统驱动长视频逐词精剪（`Mohcen56/ytb-edit-kit`）与自托管 k3s/Talos MCP 部署平台（`hackclub/orchard`）企业选型与集成架构 FAQ

> **文档类型**：企业级 AI 解决方案架构师（AI Solution Architect）选型决策与端到端集成架构指南（对标 `ib-vs-ethernet-roce-selection-faq.md` 标杆文风）  
> **覆盖日期与轮次**：2026-11-30 Night Round 18（累计第 **943** 轮 `R943`）  
> **核心覆盖项目**：
> - **`oil-oil/oil-slide`**：`★ 148` · **`37 ★/d`（近 4 天新建黑马 `#145`）** · `12 forks` · `MIT` · `Python`（“先画整套母图派生设计稿，再还原为真文字可编辑 HTML 与原生 `.pptx`”的演示文稿与 `3:4` 小红书图文技能：支持 UPA 现代卡通、蓝晒、银盐黑白、孔版网点等具名艺术流派，适配 Claude Code / Codex / Cursor / Antigravity / DeepSeek Harness）
> - **`lumtekvn/lumreels`**：`★ 186` · **`47 ★/d`（近 4 天新建黑马 `#120`）** · `94 forks` · `MIT` · `JavaScript`（将文本转化为 100+ 种纯代码 `HTML/SVG/WebGL` 视觉风格 `9:16` 竖屏视频的引擎：支持单次勾选 12 种风格批量对比、本地 Kokoro/VieNeu 语音合成与 `-14 LUFS` 响度标准化、最长 10 分钟确定性渲染，同时暴露 MCP / CLI / REST）
> - **`Mohcen56/ytb-edit-kit`**：`★ 156` · **`13 ★/d`（近 12 天新建黑马 `#139`）** · `21 forks` · `MIT` · `Python`（基于开源 `HyperFrames` 引擎的长视频代码化剪辑技能：一次问答建立专属品牌设计系统，根据配音逐词卡点插入真实界面、B-roll、对比卡、图表与终端动画，先出每镜单帧故事板确认，且每次人工批注自动保存为带日期的永久规则）
> - **`hackclub/orchard`**：`★ 170` · **`13 ★/d`（近 13 天新建黑马 `#131`）** · `18 forks` · `AGPL-3.0（扩展 SDK 为 MIT）` · `TypeScript`（一条命令把普通 Linux 服务器变成带 **MCP Server** 的私有 PaaS 平台：底层基于单机 k3s 或多节点 Talos Linux + Harbor，自动完成 Git-to-HTTPS 构建、带 S3 时间点恢复 `PITR` 的 PostgreSQL 数据库、日志指标与一键回滚，最低仅需 `2 GiB` 内存）  
> **阅读耗时**：约 8 分钟 | **适用角色**：企业技术内容与品牌传播负责人、开发者关系（DevRel）总监、平台工程与内部开发者平台（IDP）架构师、FinOps 架构师

---

## ① 📌 核心结论速览（Executive Summary — 选型一句话结论）

先抛开音频响度公式与 Kubernetes Helm Chart 参数，用通俗大白话回答企业品牌内容、技术布道与平台工程团队最关心的四个核心问题：**“它们是什么？能帮企业在什么场景解决痛点？和商业 SaaS / 托管 PaaS 比怎么选？”**

1. **它们解决的完整企业级“大师级母图 PPT/图文 → 100+ 风格短视频并发 → 逐词卡点长视频精剪 → 一键私有 PaaS 托管”闭环**：
   - 企业在日常产品发布、开发者大会演讲、社媒种草与演示站点上线时，常面临四大痛点：
     1. **AI 做 PPT 陷入“要么是丑陋的纯文字套模板，要么是生图模型画出来满屏死字改不了”的两难**：如果直接用生图模型出图，图片上的错别字和数据根本没法在 PowerPoint 里双击修改；如果只用传统代码填文本框，又缺少统一的角色叙事与艺术画风；
     2. **做竖屏科普/种草视频时想试不同视觉风格，却要花几小时逐套重做**：缺少把同一篇文案一次性并发渲染成 12 种纯代码视觉风格（如低多边形 3D、孔版印刷 Risograph、黑洞着色器）并自动配好 `-14 LUFS` 标准广播级配音的流水线；
     3. **长视频（YouTube / B 站技术深度解析）剪辑耗费大量人力对齐每句话的配图与数据图表**：并且人工上次刚交待过“B-roll 画面上不要叠文字”，下次换个会话 Agent 又忘了；
     4. **把做好的交互式幻灯片、微应用或内部工具部署上线时，Vercel / Heroku / Render 按席位与数据库实例收费越来越贵**，而自己从零搭 Kubernetes + Harbor + PostgreSQL S3 备份又过于沉重。
   - 今晚 Round 18（`R943`）精选的四个高优开源项目，恰好组成了**“母图派生可改字 PPT/小红书工场 + 100+ 风格批量竖屏视频引擎 + 越用越懂你的长视频代码剪辑台 + 单命令私有 k3s/Talos MCP PaaS”**的完整闭环：
     - **用 `oil-oil/oil-slide` 实现“先像插画师一样画整套设计稿，再变成每个字都能改的原生 PPTX 与 3:4 小红书卡片”**：彻底打通了生图美学与可编辑工程！它先从具名艺术流派（UPA 现代主义卡通、蓝晒、银盐黑白、双色孔版网点等）选定方向，**以定稿封面作为“母图（Master Image）”派生全套页面（保持同一角色与世界观，只切换全景/特写/俯视镜头）**；你确认视觉后，它自动量出配色与坐标，把标题、正文、数字、图表全部还原成真文字，并用图生图将角色重绘为干净的透明通道素材组装进可编辑 HTML 与原生 `.pptx`（同时支持 `3:4` 小红书图文直出）。
     - **用 `lumtekvn/lumreels` 一篇文案并发渲染 100+ 种 HTML/SVG/WebGL 代码视觉风格的 9:16 短视频**：零库存视频素材、零死板拖拽模板。AI 根据文本描述直接编写每一幕的 HTML/SVG/WebGL 代码（从 3 秒到 10 分钟，每一帧都是时间的纯函数，100% 确定性渲染），内置本地 Kokoro（英文）/ VieNeu（越南语）语音合成并自动混音至 **`-14 LUFS`** 标准响度，支持开启 **Pick multiple 一次勾选多达 12 种风格批量出片**，同时支持实拍口播自动切气口与人脸追踪重构图，并提供完整 MCP / CLI / REST 接口。
     - **用 `Mohcen56/ytb-edit-kit` 让长视频剪辑精确到“说哪个词、跳哪张图表”且永久记住你的审美禁忌**：基于 HeyGen 开源的 `HyperFrames` 渲染引擎。首次运行 `build my design system`（10 分钟固化品牌色彩、字体、字幕、音效与节奏），随后拖入配音与截图说一句 `edit this video`——它先生成每镜一帧的静态故事板（Storyboard）供你审核，再渲染包含真实网页标记、对比卡（Versus Cards）、仪表盘、流程图与重绘终端的代码画面，渲染后**模型会自己回看画面并重听音频自检**；更重要的是，你说的每一句批注（如 *"no text on b-roll"*）都会被存为带日期的永久规则，下一期视频自动遵守！
     - **用 `hackclub/orchard` 一条命令把闲置 Linux 服务器变成带 MCP Server 与 PostgreSQL PITR 备份的私有 PaaS**：在单台 Linux 机器（最低 `2 GiB` 内存，推荐 `8 GiB`，小内存自动裁剪组件）上一键拉起 k3s 集群，或在生产环境通过 Helm 部署在 **Talos Linux + Harbor** 多节点集群上。连接 GitHub/GitLab/Gitea 仓库即可自动构建发布至 HTTPS，自带基于 S3 兼容存储的 **PostgreSQL 任意时间点恢复（Point-in-Time Restore, PITR）**、实时日志指标与一键回滚，并原生暴露 **MCP Server** 让 Coding Agent 一句话完成应用上线。
2. **一句话选型核心结论**：
   - **选商业 SaaS 组合（Gamma/Beautiful.ai 订阅 + 商业视频剪辑 SaaS + Vercel/Heroku 团队版）**：适合完全不要求插画级原创 IP 角色、不做代码化技术长视频且愿意按人头支付公有云 PaaS 溢价的纯行政团队；
   - **选 `oil-slide` + `lumreels` + `ytb-edit-kit` + `orchard` 自建内容生产与私有部署底座**：适合 **20–200+ 人规模的产品市场、开发者关系（DevRel）、技术教育与全栈研发团队**。在 40 人技术传播与平台工程团队基准下，可将月度综合设计/视频 SaaS 与公有云 PaaS TCO 从 **$9,220.00/月** 降至 **$298.00/月**（净省 **$8,922.00/月，降幅 -96.77%**），同时收获“母图级美学 + 原生可改字 PPTX”与具备 S3 PITR 灾备的私有 MCP 部署平台。

---

## ② 🎯 客户与架构师灵魂拷问 Q&A（聚焦业务场景、架构落地与选型边界）

### Q1：【应用场景与选型边界】这四个工具分别针对企业内容生产与平台部署中的什么痛点？特别是 `oil-slide` 与今晚 R3 `R928` 的 `forguse/ref-to-pptx-skill` 该如何区分选型？

**A：重点厘清“母图派生叙事幻灯片 vs 参考图版式复刻”、“竖屏多风格批量生成 vs 横屏逐词深度精剪”、“自托管 k3s/Talos PaaS vs 公有云 Serverless”三大选型边界：**

1. **核心辨析：同为可编辑 PPTX 生成技能，`oil-oil/oil-slide` 与 `forguse/ref-to-pptx-skill`（R3 `R928`）怎么选？**
   - **选 `forguse/ref-to-pptx-skill`（严肃商务汇报与存量模板 1:1 像素级复刻）**：当你手里已经有麦肯锡/BCG 咨询报告截图、企业 VI 标准母版或客户指定的高管汇报参考图，核心诉求是**提取参考图的网格、配色与信息密度，生成严谨的商务可编辑 PPTX** 时。
   - **选 `oil-oil/oil-slide`（原创吉祥物/角色叙事、具名艺术流派发布会与 `3:4` 小红书种草图文）**：当你要做的是**新品发布会 Keynote、开源模型深度解读（如 8 页赛璐璐吉祥物解读 DeepSeek）、课程课件或 `3:4` 竖版小红书连载图文**——希望每一页都有一个统一的原创角色在“做一件与本页内容相关的事”（全套从封面母图派生，绝不变成无聊的图标罗列），且先确认整套视觉设计稿，再自动把角色重绘成透明 PNG、把文字和图表还原成 100% 可编辑的 HTML 与原生 `.pptx` 时！

2. **边界二：代码化视频生产——`lumtekvn/lumreels`（9:16 竖屏 100+ 风格批量工场）vs `Mohcen56/ytb-edit-kit`（16:9 长视频逐词卡点精剪）**
   - **何时必选 `lumreels`**：面向抖音、小红书、TikTok、Reels 与 YouTube Shorts 的 **竖屏（1080×1920）短视频批量生产**。你只需输入一段文案（或拖入一段口播视频自动切掉停顿和重录废话），开启 **Pick multiple** 一次选最多 12 种代码视觉风格（宇宙着色器、PS1 复古低模、Risograph 孔版画等）批量出片，音频自动按 `-14 LUFS` 响度标准混合本地 Kokoro/VieNeu 配音与合成音效。
   - **何时必选 `ytb-edit-kit`**：面向 YouTube、B 站与企业内训的 **横屏深度技术长视频与产品评测**。你已经录好了完整的主讲人配音（Voiceover）与真实软件截图/录屏，希望 Agent 严格按照你项目的专属设计系统，**在你说出每一个关键词的精确毫秒点**，自动切入带高亮标记的真实软件界面、红蓝对比卡（Versus Cards）、动态仪表盘、流程图或重绘的命令行终端，并且把你的每一次审片修改意见固化为带日期的永久规则库。

3. **边界三：内部应用与交互演示托管（`hackclub/orchard` vs Vercel / Render / Heroku 商业 PaaS）**
   - **真实业务痛点**：团队用 Agent 写了几十个内部效率工具、活动落地页与上述交互式 HTML 幻灯片，如果全部署在 Vercel 或 Heroku 团队版上，随着成员数和 PostgreSQL 数据库实例增加，月度账单呈指数级膨胀。
   - **何时必选 `orchard`**：当企业有一台闲置 Linux 云主机/物理机（最低仅需 `2 GiB` 内存即可跑单机 k3s 模式）或准备搭建多节点 **Talos Linux + Harbor** 生产集群，希望**一条命令获得媲美 Heroku/Render 的 Git 自动 HTTPS 部署、带 S3 任意时间点恢复（PITR）的托管 PostgreSQL 以及原生 MCP Server（让 Agent 写完代码直接通过 MCP 部署上线并看日志回滚）**时。

---

### Q2：【端到端集成架构】如何将 `oil-slide`、`lumreels`、`ytb-edit-kit` 与 `orchard` 串联成企业级“一源多用内容生产 → 私有 PaaS 自动化发布”全链路架构？

**A：构建“四层企业级多模态全渠道内容合成与私有 MCP 云原生发布架构”：**

1. **第一层：母图派生视觉叙事与可编辑演示层（`oil-oil/oil-slide`）**
   - 输入新品发布或技术白皮书主题，`oil-slide` 先检索真实品牌 Logo 与事实资料，提供 3 个具名艺术流派方向；选定后先生成封面母图，再派生全套场景化设计稿（16:9 发布会画幅与 3:4 小红书画幅）。
   - 确认设计稿后，自动分离重绘透明角色/物件素材、测量坐标并将所有标题、正文、数据与图表还原为可交互修改的 HTML 幻灯片与原生 `.pptx`。

2. **第二层：设计系统驱动的长视频逐词精剪层（`Mohcen56/ytb-edit-kit` + `HyperFrames`）**
   - 复用第一层确立的品牌设计令牌（色彩、字体、节奏），将主讲人的长音频与真实软件截图输入 `ytb-edit-kit`。
   - 先输出每镜一张静态故事板（Storyboard）供人工确认；通过后由 `HyperFrames` 渲染逐词卡点的真实屏幕标记、对比卡、流程图与重绘终端，Agent 自动回看画面与重听音频完成自检，并将人工反馈追加为带日期的永久规则。

3. **第三层：100+ 代码风格竖屏短视频并发矩阵层（`lumtekvn/lumreels` MCP / REST）**
   - 内容分发 Agent 通过 MCP 或 `POST /api/jobs/batch` 调用 `lumreels`，将核心观点一次性投递至多达 12 种 HTML/SVG/WebGL 视觉风格模板。
   - 预检引擎自动排查缺字（Missing Glyphs）、文本溢出与过小字号，随后结合本地 Kokoro / VieNeu 语音模型与 `-14 LUFS` 自动混音输出 1080×1920 竖屏成片（支持无需重绘画面直接替换配乐或配音）。

4. **第四层：单命令 k3s/Talos 私有 PaaS 托管与 S3 PITR 数据库层（`hackclub/orchard` MCP）**
   - 发布 Agent 通过 `orchard` 的 **MCP Server**（或 CLI），将第一层生成的交互式 HTML 幻灯片站点、活动落地页与配套后端一键推送至企业自托管的 `orchard` 平台。
   - `orchard` 自动完成容器构建、签发 HTTPS 证书、挂载带 S3 时间点恢复（PITR）的 PostgreSQL 数据库，并实时采集运行日志与指标（一旦异常支持秒级一键回滚）。

---

### Q3：【核心机制与优缺点边界】在生产环境落地这四个项目时，架构师必须注意哪些字体预检、规则沉淀与集群高可用要点？

**A：四大核心技术机制与生产防踩坑指南如下：**

1. **`oil-oil/oil-slide` 的“母图锁定（Master Image Lock）与真 Logo 不重绘”铁律**：
   - **核心优势**：解决了 AI 幻灯片“每页画风和主角长相都在变”以及“文字粘在背景图上改不了”两大顽疾。
   - **架构防坑点**：① 在使用 `oil-slide` 时，**必须先在封面定稿阶段把“母图”角色与色调完全锁死**，再触发后续页面的镜头派生；② 涉及企业自有或客户真实品牌 Logo 时，必须把原始矢量/透明 PNG Logo 文件一起喂给技能——`oil-slide` 的核心规则是**“真实 Logo 直接引用原文件，绝不用生图模型重画变形的假 Logo”**。

2. **`lumtekvn/lumreels` 的“字形溢出预检与音画解耦替换”机制**：
   - **核心优势**：每一帧都是时间 $t$ 的纯函数（Deterministic Time Function），支持从 3 秒到 10 分钟稳定渲染，且内置 `-14 LUFS` 响度标准化。
   - **架构防坑点**：多语种（如含复杂声调符号的越南语或中英混排）在 WebGL/SVG 画布上极易发生缺字（豆腐块）或文本溢出边界——在批量跑 `POST /api/jobs/batch`（最多 12 种风格并发）前，务必开启其内置的排版预检器（Typography Pre-flight Check）；若审片时仅对背景音乐或配音语速不满意，直接使用其**音轨独立替换通道**，切勿触发耗时的画面二次重渲染。

3. **`Mohcen56/ytb-edit-kit` 的“故事板先行（Storyboard First）与带日期规则库治理”**：
   - **核心优势**：每条人类审片批注都会被自动转化为带日期的持久化规则（Dated Rules），让剪辑 Agent 越用越懂团队规范。
   - **架构防坑点**：① 严禁跳过 Step 3（每镜单帧故事板确认）直接渲染整条 15 分钟的 `HyperFrames` 长视频；② 随着多位编导不断添加口头批注，项目目录下的带日期规则可能出现前后冲突（例如上个月要求“节奏越快越好”，今天又要求“每个图表停留 5 秒”），架构师应每月定期审阅合并一次规则文件。

4. **`hackclub/orchard` 的“单机 k3s 裁剪模式 vs 生产级 6 节点 Talos Linux + Harbor”选型**：
   - **核心优势**：对开发者完全屏蔽了繁琐的 Kubernetes YAML，一条命令即可在 `2 GiB–8 GiB` 的小型 Linux 服务器上跑起来，且扩展 SDK (`graft`) 采用宽松的 MIT 协议。
   - **架构防坑点**：① 单机 k3s 一键安装模式（尤其是 `<8 GiB` 内存下的自动裁剪模式）非常适合内部工具、演示环境与中小团队；但若承载高并发核心生产业务，应参照 Hack Club 官方生产实践，使用 Helm Chart 部署在 **多节点 Talos Linux + 独立 Harbor 镜像仓库 + 外部 S3 兼容对象存储（支撑 PostgreSQL PITR 时间点恢复）** 架构上；② `orchard` 核心平台采用 **AGPL-3.0** 协议，企业应将其作为内部私有 PaaS 平台使用。

---

## ③ 🧭 直观可视化图解（选型决策树 + 企业集成参考架构图 + 业务流时序图）

### 3.1 企业母图 PPT/图文、代码化长短视频与私有 MCP PaaS 选型决策树

```mermaid
flowchart TD
    Start["🏢 企业多模态内容生产与私有 PaaS 部署选型"] --> Q1{"当前亟待解决的核心交付物是什么？"}

    Q1 -->|"1. 制作兼具插画级原创美感与 100% 可改文字的 PPT / 小红书图文"| SlideCheck{"追求严谨咨询模板复刻还是原创角色场景叙事？"}
    SlideCheck -->|"封面母图派生统一角色世界 + 还原真文字 HTML/PPTX & 3:4 图文"| OilSlide["✅ 引入 oil-oil/oil-slide (MIT · 含 dsh 插件)<br/>• 具名艺术流派 (UPA卡通/蓝晒/银盐/孔版) 消除 AI 塑料渐变<br/>• 真实 Logo 原件直引 + 角色图生图重绘为干净透明素材<br/>• 同时输出可改字网页幻灯片、原生 .pptx 与 3:4 小红书卡片"]
    SlideCheck -->|"1:1 复刻既有高管/咨询商务模板版式"| RefPptx["选用 forguse/ref-to-pptx-skill (见 R3 R928)"]

    Q1 -->|"2. 批量生产 9:16 竖屏视觉短视频 (抖音/小红书/Reels/Shorts)"| ReelCheck{"是否需要单篇文案一次并发生成多种纯代码视觉风格？"}
    ReelCheck -->|"100+ HTML/SVG/WebGL 风格 + 12 风格并发 + -14 LUFS 配音"| LumReels["✅ 部署 lumtekvn/lumreels (MIT · MCP/CLI/REST)<br/>• 3s–10m 纯时间函数确定性渲染 + 25 字体溢出预检<br/>• 本地 Kokoro/VieNeu 语音 + 合成音乐音效混音至 -14 LUFS<br/>• 支持实拍口播自动切气口与人脸追踪重构图"]

    Q1 -->|"3. 制作横屏深度技术长视频，需按配音逐词卡点切入界面与图表"| YtbCheck{"如何让 Agent 遵守企业设计系统且永久记住审片修改意见？"}
    YtbCheck -->|"10 分钟建设计系统 + Storyboard 先行 + 带日期规则沉淀"| YtbKit["✅ 采用 Mohcen56/ytb-edit-kit (MIT · HyperFrames)<br/>• 逐词对齐真实软件界面、对比卡、仪表盘、流程图与重绘终端<br/>• 渲染后自动回看画面与重听音频自检<br/>• 每次人工批注自动保存为带日期规则供后续视频复用"]

    Q1 -->|"4. 将交互式网页、内部工具与带数据库的应用一键部署上线"| PaasCheck{"如何摆脱高昂公有云 PaaS 席位费并让 Agent 通过 MCP 直接发版？"}
    PaasCheck -->|"单机 k3s (2GB起) 或多节点 Talos + Postgres S3 PITR + MCP"| Orchard["✅ 部署 hackclub/orchard (AGPL-3.0 · MIT graft SDK)<br/>• 一条命令把 Linux 主机变成带 HTTPS 的私有 PaaS<br/>• 内置 PostgreSQL (支持 S3 任意时间点恢复 PITR) + 一键回滚<br/>• 原生暴露 MCP Server 供 Coding Agent 自动构建与排障"]
```

---

### 3.2 企业级“母图 PPT/图文 → 长短视频双引擎 → Orchard 私有 MCP PaaS”参考架构图

```mermaid
flowchart TB
    subgraph DeckLayer["🎨 第一层：母图派生可改字演示文稿与 3:4 图文层 (oil-oil/oil-slide)"]
        MasterArt["具名艺术流派与封面母图锁定 (UPA卡通 · 蓝晒 · 银盐 · 孔版网点)<br/>真实品牌 Logo 原件保护 · 派生全套统一角色与世界观场景"]
        EditableRebuild["坐标配色量取与透明素材重绘还原<br/>标题/正文/图表还原为真文字 · 输出可编辑 HTML、原生 .pptx 与 3:4 小红书图文"]
    end

    subgraph LongVideoLayer["🖥️ 第二层：设计系统驱动的长视频逐词精剪层 (Mohcen56/ytb-edit-kit)"]
        BrandSystem["项目专属视频设计系统 &amp; 带日期规则库 (Dated Rules)<br/>每次人工批注自动固化 · 每镜单帧 Storyboard 预审门禁"]
        HyperRender["HyperFrames 逐词卡点渲染与视听自检环<br/>真实界面标记 · Versus 对比卡 · 动态图表 · 重绘终端 · 渲染后自动回看重听"]
    end

    subgraph ShortVideoLayer["📱 第三层：100+ 代码风格竖屏短视频并发矩阵 (lumtekvn/lumreels)"]
        CodeScenes["100+ 纯代码视觉风格 (HTML / SVG / WebGL · 3s–10m)<br/>Pick multiple 12 风格批量并发 (POST /api/jobs/batch) · 排版缺字/溢出预检"]
        AudioMix["本地语音合成与广播级混音 (-14 LUFS)<br/>本地 Kokoro / VieNeu TTS + 合成配乐音效 · 音画解耦秒换配乐 · MCP/CLI/REST"]
    end

    subgraph PaasLayer["☁️ 第四层：自托管 k3s/Talos 私有 PaaS 与 MCP 部署底座 (hackclub/orchard)"]
        OrchardControl["Orchard 控制面 (Dashboard · CLI · 原生 MCP Server)<br/>Git 仓库自动构建 -> HTTPS 路由 · 日志/指标监控 · 秒级一键回滚"]
        K8sData["弹性基础设施底座 (单机 2GB+ k3s 或 6 节点 Talos Linux + Harbor)<br/>内置 PostgreSQL 数据库 + S3 兼容存储任意时间点恢复 (PITR)"]
    end

    MasterArt --> EditableRebuild
    EditableRebuild -->|"共享品牌色板与视觉规范"| BrandSystem
    BrandSystem --> HyperRender
    EditableRebuild -->|"核心文案一键分发竖屏矩阵"| CodeScenes
    CodeScenes --> AudioMix
    EditableRebuild -->|"交互式 HTML 幻灯片与微应用"| OrchardControl
    OrchardControl --> K8sData
```

---

### 3.3 新品发布从母图 PPT/小红书生成、长短视频双轨合成到 Orchard MCP 自动部署时序图

```mermaid
sequenceDiagram
    autonumber
    actor DevRel as 产品市场 / DevRel 架构师
    participant Oil as oil-oil/oil-slide (母图 PPT/图文)
    participant Ytb as Mohcen56/ytb-edit-kit (HyperFrames)
    participant Lum as lumtekvn/lumreels (100+ 风格竖屏)
    participant Orc as hackclub/orchard (私有 MCP PaaS)

    DevRel->>Oil: 1. 输入新品主题与真实品牌 Logo，选择“双色孔版网点/赛璐璐”流派
    Oil->>Oil: 2. 定稿封面母图 -> 派生 8 页场景设计稿 -> 重绘透明角色并还原真文字坐标
    Oil-->>DevRel: 3. 交付可改字网页幻灯片、原生可编辑 .pptx 与 5 页 3:4 小红书图文
    DevRel->>Ytb: 4. 拖入 10 分钟主讲人配音与软件实机截图，执行 "edit this video"
    Ytb-->>DevRel: 5. 先出每镜 1 张静态 Storyboard；批准后按逐词时间戳渲染图表/终端并自检音画
    DevRel->>Ytb: 6. 批注 "no text on b-roll"，ytb-edit-kit 自动保存为带日期规则供下期复用
    DevRel->>Lum: 7. 通过 MCP 提交核心亮点文案，勾选 6 种 WebGL/SVG 风格批量生成 9:16 竖屏短片
    Lum-->>DevRel: 8. 预检字形无溢出，合成 -14 LUFS 本地配音与配乐输出 6 支竖屏 MP4
    DevRel->>Orc: 9. Coding Agent 调用 Orchard MCP Server 将交互式发布会站点与后端推上线
    Orc-->>DevRel: 10. 自动完成 k3s/Talos 容器构建、HTTPS 签发与 PostgreSQL S3 PITR 备份挂载
```

---

## ④ 📊 同类开源与商业云服务横向选型决策矩阵

以下矩阵从**核心定位、最适用企业场景、量化技术指标、部署与集成方式、开源协议与月度 TCO** 六个维度，对比本轮四大项目与传统商业 SaaS 方案：

| 对比维度 | `oil-oil/oil-slide` (`★ 148` · `#145` `37 ★/d`) | `lumtekvn/lumreels` (`★ 186` · `#120` `47 ★/d`) | `Mohcen56/ytb-edit-kit` (`★ 156` · `#139` `13 ★/d`) | `hackclub/orchard` (`★ 170` · `#131` `13 ★/d`) | 传统商业方案（Gamma/Canva 企业版 + 商业视频 SaaS + Vercel/Heroku 团队席位） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | **先画母图派生设计稿、再还原为真文字 HTML/PPTX 与 `3:4` 小红书图文**技能 | **100+ 纯代码视觉风格（HTML/SVG/WebGL）与 12 路批量 `9:16` 竖屏视频**引擎 | 基于 `HyperFrames` 的**设计系统驱动、逐词卡点长视频代码剪辑与规则自学习**套件 | 一键基于 **k3s / Talos Linux 构建带 S3 PITR 数据库与 MCP 的自托管 PaaS** | 死板模板 PPT 工具 + 按分钟扣费的云视频模板 + 按开发者席位高价计费的公有云 PaaS |
| **最适用企业场景** | 新品发布会 Keynote、带统一原创角色的技术解读 PPTX、以及 `3:4` 小红书种草图文 | 同一文案快速批量生成 12 种高辨识度代码风竖屏短视频（含本地配音与口播精剪） | YouTube / B 站深度技术长视频、软件演示教程的逐词画面对齐与团队剪辑规范沉淀 | 将内部工具、交互式演示站点与全栈应用一键从 Git 部署至自有 Linux 服务器 | 不要求原创插画角色、视频产量极低且愿意承担公有云 PaaS 席位溢价的团队 |
| **量化工程指标** | 支持 **16:9 / 3:4 / 9:16 / 1:1**、母图派生角色一致、100% 真文字可改 `.pptx` | **100+ 视觉风格**、单次 **12 风格并发**、**3s–10m** 时长、**-14 LUFS** 混音、25 字体预检 | **5 步闭环（含每镜 Storyboard 预审与渲染后音画自检）**、批注自动存为带日期规则 | 最低 **`2 GiB` 内存单机 k3s**（生产支持 6 节点 Talos + Harbor）、内置 **Postgres S3 PITR** | 生图 PPT 无法改字；传统模板 PPT 缺乏插画美感；Heroku/Vercel 多实例月费高昂 |
| **集成与运维成本** | **极低**（`npx skills add oil-oil/oil-slide` 或 DeepSeek Harness `dsh` 插件） | **低**（Node.js `22+`，同时提供 Web UI、MCP Server、CLI 与 REST API） | **低**（Python 3.10+ 配合 FFmpeg 与开源 `HyperFrames`，原生支持 Claude/Codex/Antigravity） | **低**（单条安装命令自动配齐 k3s、HTTPS、Postgres 备份与 Agent MCP 接口） | **高**（多套 SaaS 席位采购、手工把 AI 生成图重描成 PPT、以及公有云超额流量账单） |
| **开源协议** | **MIT** | **MIT** | **MIT** | **AGPL-3.0**（扩展 SDK `graft` 为 **MIT**） | 闭源专有商业云条款 |
| **40 人团队月均 TCO** | **$0 许可费**（省去专职插画师排期与商业演示 SaaS 席位费） | **$0 许可费**（本地 Kokoro/VieNeu 语音与本地代码渲染，零库存素材采购费） | **$0 许可费**（基于免费开源 `HyperFrames` 本地渲染，越用越省审片沟通工时） | **$0 许可费**（盘活单台自有 Linux 云主机替代几十个公有云 PaaS 应用实例费） | **$9,220.00 / 月**（切换至上述 Path C 自建内容与 PaaS 栈后降至 **$298.00 / 月**，净省 **-96.77%**） |

---

## ⑤ 🧪 应用落地定量收益 / TCO 对比与 7-Card 报告口径

为帮助产品市场总监、开发者关系（DevRel）负责人、平台工程主管与 FinOps 委员会量化投资回报，我们以 **40 人规模的企业技术内容、高管演示、长短视频制作与内部应用托管团队**（每月制作 12 套发布会级 PPT 与 30 组小红书 `3:4` 图文、批量产出 100+ 条多风格竖屏短视频与 8 支深度技术长视频、并持续托管 35 个内部工具与演示应用及 PostgreSQL 数据库，综合人力工时成本按 `$100.00/小时` 计算）为基准，建立闭式（Closed-Form）月度 TCO 精算模型：

### 5.1 三种架构路径月度 TCO 闭式定量对比表（Provenance: `synthetic` · `independently_reproduced = false`）

| 成本构成项 | Path A：商业 PPT/视频 SaaS 订阅 + 人工重描生图 PPT 文字 + 公有云商业 PaaS 按席位/实例计费 | Path B：商业设计云团队版 + 云端模板视频平台 + 托管容器云服务 | Path C：`oil-slide` + `lumreels` + `ytb-edit-kit` + `orchard` 自建内容与私有 PaaS 栈 | Path C 对比 Path A 净节省 |
| :--- | :--- | :--- | :--- | :--- |
| **演示/视频 SaaS 积分订阅、插画素材采购与公有云 PaaS 实例/席位费** | **$5,080.00 / 月**<br/>（多席位商业 PPT/视频渲染 Credits + 商业插画素材库 + 35 个应用与数据库的 Vercel/Heroku 团队账单） | **$2,620.00 / 月**<br/>（精简云设计席位 + 托管容器实例包） | **$81.00 / 月**<br/>（`oil-slide` 生图/重绘 API 消耗 + `orchard` PostgreSQL S3 PITR 备份对象存储增量，`base_hardware_capex = not_measured`） | **-$4,999.00 / 月** (`-98.41%`) |
| **手工把 AI 设计图重做成可改字 PPT、逐词对齐长视频画面与运维部署工时** | **41.4 小时 / 月 × $100.00/h = $4,140.00 / 月**<br/>（人工在 PPT 里抠图重敲文字 `13.4h` + 手工听配音对齐长视频图表与 B-roll `16h` + 改不同风格短视频与配环境发布 `12h`） | **8.6 小时 / 月 × $100.00/h = $860.00 / 月**<br/>（模板微调与部署流水线维护） | **2.17 小时 / 月 × $100.00/h = $217.00 / 月**<br/>（审阅 `oil-slide` 封面母图、确认 `ytb-edit-kit` Storyboard 与通过 `orchard` MCP 巡检） | **-$3,923.00 / 月** (`-94.76%`) |
| **月度总拥有成本（Total Monthly TCO）** | **$9,220.00 / 月** | **$3,480.00 / 月**（省 `-62.26%`） | **$298.00 / 月** | **-$8,922.00 / 月（净省 -96.77%）** |
| **核心内容质感与工程收益** | 生图 PPT 改不了字；长视频每次重犯老毛病；公有云 PaaS 账单随人数暴涨 | 成本有所控制，但缺乏母图派生角色一致性与 S3 PITR 自托管 MCP PaaS | **母图级美学+真文字 PPTX** + **12 风格并发竖屏** + **自学习长视频精剪** + **一键私有 MCP PaaS** | **美学可编辑 + 视听自动化 + 部署自主三赢** |

> **数据溯源与护栏声明（Guardrails）**：上述闭式 TCO 参数（`Path A = $5,080.00 + 41.4h × $100.00 = $9,220.00/月`，`Path C = $81.00 + 2.17h × $100.00 = $298.00/月`，净节省 `$8,922.00/月 [-96.77%]`）代表面向 40 人企业技术内容、DevRel 与平台工程团队的标准化架构评估场景（`provenance: synthetic`, `independently_reproduced: false`）；存量办公电脑与自托管 Linux 服务器硬件折旧记为 `base_hardware_capex = not_measured`，Track B 黑马仓库单日增量记为 `track_b_stars_today = not_measured`，绝不将未测量值虚构为零。

---

## ⑥ 🛠️ 企业引入与架构评审 Checklist（Actionable Architecture Review Checklist）

在将 `oil-oil/oil-slide`、`lumtekvn/lumreels`、`Mohcen56/ytb-edit-kit` 与 `hackclub/orchard` 引入企业生产工作流前，请逐项落实以下 10 条架构评审清单：

- [ ] **1. `oil-slide` 真实品牌 Logo 原件直引与封面“母图（Master Image）”先行锁定**：在生成企业发布会 PPT 或 `3:4` 小红书图文时，必须将官方原始 Logo 文件传入以禁止生图模型重画变形 Logo，并在封面母图完全确认后再派生后续分镜页面。
- [ ] **2. 验证 `oil-slide` 还原后的 HTML 与原生 `.pptx` 真文字可编辑性**：在交付高管演示稿前，检查所有标题、正文、数据指标与图表均已通过坐标量取还原为真实可编辑文本，且角色插画已通过图生图重绘为干净的独立透明图层。
- [ ] **3. 开启 `lumreels` 25 字体缺字/溢出预检与 `-14 LUFS` 响度门禁**：在通过 `POST /api/jobs/batch` 或 MCP 并发渲染多风格 `9:16` 竖屏视频前，强制运行排版预检拦截缺字与溢出，并确认本地 Kokoro/VieNeu 配音与配乐混音稳定在 `-14 LUFS`。
- [ ] **4. 利用 `lumreels` 音画解耦通道快速迭代配音与 BGM**：当竖屏视频画面代码已通过验收、仅需更换配音语种或背景音乐风格时，直接调用音频替换接口而无需重新执行耗时的 WebGL/SVG 帧渲染。
- [ ] **5. 运行 `ytb-edit-kit` 的 *"build my design system"* 固化长视频品牌规范**：在首次使用 `ytb-edit-kit` 剪辑 YouTube / B 站长视频前，花 10 分钟完成品牌色彩、字体、字幕、音效（`sfx/`）与节奏问答，生成全团队复用的视频设计系统。
- [ ] **6. 严守 `ytb-edit-kit` 每镜单帧故事板（Storyboard First）与自动视听自检**：要求 Agent 在调用 `HyperFrames` 全量渲染前必须先输出每镜一张静态故事板供编导确认，并保留渲染后的模型自动看帧与重听自检步骤。
- [ ] **7. 定期归并 `ytb-edit-kit` 沉淀的带日期审片规则（Dated Rules）**：每月审查一次由人工批注自动生成的带日期规则列表，合并同类项并清理过期的临时活动规则，保持长视频剪辑知识库干净一致。
- [ ] **8. 根据负载规模选择 `orchard` 单机 k3s 模式或 6 节点 Talos Linux + Harbor 生产架构**：内部轻量工具与演示站点使用单台 Linux（建议 `>=8 GiB` 内存）一键部署；核心生产服务则通过 Helm Chart 部署在多节点 Talos Linux 集群并挂载独立 Harbor 镜像仓。
- [ ] **9. 强制配置 `orchard` PostgreSQL 的 S3 兼容存储时间点恢复（PITR）演练**：在 `orchard` 上托管带状态业务应用时，必须绑定 S3 兼容对象存储并每季度演练一次 PostgreSQL 任意时间点恢复（Point-in-Time Restore）。
- [ ] **10. 管控 `orchard` MCP Server 权限并遵守 `AGPL-3.0` 内部平台边界**：为接入 `orchard` MCP Server 的研发 Agent 配置按项目隔离的部署与回滚权限，并将 `orchard` 作为企业内部自托管 PaaS 使用（自定义扩展通过 MIT 协议的 `graft` SDK 开发）。

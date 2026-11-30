# 全漏斗数字营销 32 技能包（`boringmarketer/boring-marketing-skills`）、7 源深网情报 CLI（`SamuelZ12/research-sources`）、反 AI 塑料感 UI 审计与 6 大原型（`mocasus/unprompted`）与工程图纸级交互式 3D 原理解析页（`Moh4696/inkworks-skill`）企业选型与集成架构 FAQ

> **文档类型**：企业级 AI 解决方案架构师（AI Solution Architect）选型决策与端到端集成指南（对标 `ib-vs-ethernet-roce-selection-faq.md` 标杆文风）  
> **覆盖日期与轮次**：2026-11-30 Night Round 8（累计第 **933** 轮 `R933`）  
> **核心覆盖项目**：
> - **`boringmarketer/boring-marketing-skills`**：`★ 924` · **`66 ★/d`（近 14 天新建黑马 `#18`）** · `312 forks` · `MIT` · `Python`（面向 Claude Code / Codex / Cursor 的 32 项零付费工具数字营销与增长技能包：覆盖品牌声音提取、竞品分析、AI 搜索引擎可见度审计 `ai-search`、程序化 SEO、首屏转化检查与引流磁铁）
> - **`SamuelZ12/research-sources`**：`★ 621` · **`62 ★/d`（近 10 天新建黑马 `#26`）** · `32 forks` · `MIT` · `Python`（零 API Key 的极速深网社区情报 CLI `rsrc` 与 Agent 技能：补齐通用网页搜索漏掉的 X、Reddit、Hacker News、YouTube、LinkedIn、Instagram 与 App Store 7 大数据源，比 Agent-Reach 快 `2x–12x` 且 264 次实测 `0` 假阳性）
> - **`mocasus/unprompted`**：`★ 463` · **`232 ★/d`（近 2 天新建黑马 `#33`）** · `3 forks` · `MIT` · `JavaScript`（全通用反 AI 塑料感（Anti-Slop）网页设计技能与自动化 UI Linter：40 条去套路工艺规则 + 6 大 WCAG 验证行业视觉原型 + `slop-audit` 22 规则扫描器 + 保色相 WCAG 2.2 对比度求解器 `contrast-check` + 4 工具 MCP Server）
> - **`Moh4696/inkworks-skill`**：`★ 679` · **`136 ★/d`（近 5 天新建黑马 `#24`）** · `76 forks` · `MIT` · `JavaScript`（让 Coding Agent 用纯 Three.js 几何基元与单驱动角闭式运动学（Closed-Form Kinematics）生成“工程制图纸风格”交互式 3D 机械/系统原理解析页，支持 `sheet` 与 `figure` 双布局切换）  
> **阅读耗时**：约 8 分钟 | **适用角色**：产品市场与增长工程负责人（PMM / Growth）、前端与设计系统架构师、开发者关系（DevRel）与售前解决方案总监、FinOps 架构师

---

## ① 📌 核心结论速览（Executive Summary — 选型一句话结论）

先抛开复杂的色彩空间公式与三维运动学方程，用通俗大白话回答企业增长、前端与售前团队最关心的四个核心问题：**“它们是什么？能帮企业在什么场景解决痛点？和商业营销 SaaS / 外包设计比怎么选？”**

1. **它们解决的完整企业级数字增长与高质感产品体验闭环**：
   - 企业在推进新产品商业化落地与客户转化（**客户痛点深网调研 → 品牌定位与 AI 搜索 SEO → 反塑料感高转化官网设计 → 交互式 3D 核心原理解析**）时，普遍遭遇四大顽疾：
     1. **通用 Web Search 搜不到真实用户的吐槽与社交原话**：大模型自带的网页搜索在面对 X（Twitter）长帖评论、Reddit 垂直版块、LinkedIn 帖子与 App Store 差评时往往返回空结果或登录墙错误，导致产品定位脱离一线真实声音；
     2. **营销团队不懂用 Coding Agent，而高昂 SEO/营销 SaaS 工具用不起来**：买了一堆每月几百美元的商业 SEO 软件，却缺乏从“提炼品牌语调 → 审计 ChatGPT/Perplexity 是否推荐自家品牌（AI Search）→ 批量生成非套牌落地页”的端到端自动化工作流；
     3. **AI 写出的官网和落地页满屏“廉价 AI 塑料感（AI Slop）”**：只要不加严格约束，几乎所有大模型都会写出千篇一律的“蓝紫霓虹渐变、发光模糊球、四角星星徽章、三个一模一样的 `rounded-2xl` 卡片、对比度不及格的灰字表单”；
     4. **向企业客户讲解复杂工业/硬件/架构循环原理只能贴死板的静态图**：做 3D 建模（GLTF/Blender）成本太高，而生成式视频又没法让客户自己拖动曲轴角度、慢放单步观察每个冲程或压力循环。
   - 今晚 Round 8（`R933`）精选的四个高热度开源项目，恰好组成了企业**“7 源深网情报采集 + 32 技能全漏斗增长 + 40 规则反塑料感工业级 UI + 工程图纸级交互式 3D 原理展示”**的黄金增长栈：
     - **用 `SamuelZ12/research-sources` (`rsrc`) 在 1 秒内抓取通用搜索漏掉的 7 大社区一手声音**：零 Python 第三方依赖、零付费 API Key 的命令行工具与技能包，覆盖 **X、Reddit（无登录时自动回退至公共 Arctic Shift 归档库）、Hacker News、YouTube、LinkedIn、Instagram、App Store**；在 X 和 Reddit 上比 Agent-Reach 快 **`2x–12x`**，且坚持**“诚实返回（Honest Failure）”**铁律——遇到登录墙或验证码直接报错，绝不把登录页当正文骗过 Agent（264 次测试 `0` 假成功）。
     - **用 `boringmarketer/boring-marketing-skills` 给 Coding Agent 装上“32 项实战数字营销大脑”**：基于真实商业转化活动提炼的 32 个 MIT 开源技能，零付费工具依赖。只需运行 `/start-here` 输入企业网址（3 分钟自动提取品牌声音与受众痛点文件），即可按客户旅程顺序调用 `positioning-angles`、`competitive-intel`、**`ai-search`（检测并修复品牌在 ChatGPT / Perplexity / Google AI 中的推荐可见度）**、`programmatic-seo`、`first-screen-check`（手机首屏三要素检查）与 `lead-magnet`（生成报价计算器/核对单引流磁铁）。
     - **用 `mocasus/unprompted` 彻底铲除“AI 塑料感 UI”并强制通过 WCAG 2.2 门禁**：提供 **40 条去套路工艺规则（7 大渐进式技能）**，内置 **6 套通过 WCAG 验证的行业艺术指导原型**（`atelier` 工作室、`ledger` 金融账本、`press` 出版媒体、`instrument` 精密仪器、`nordic` 北欧极简、`brutalist` 先锋粗野），并配套零依赖 Node.js 自动化门禁——**`slop-audit`（22 条规则静态扫描器）**、**`contrast-check`（保持原有色相不变的 WCAG 2.2 对比度自动求解修复器）**、Git Pre-commit 钩子、GitHub Action 与 4 工具 Stdio MCP Server。
     - **用 `Moh4696/inkworks-skill` 纯代码生成“像工程制图纸一样会动的交互式 3D 原理解析页”**：无需任何外部 `.glb/.obj` 3D 模型文件，完全用 Three.js 基础几何体与**单驱动角闭式运动学（Closed-Form Kinematics）**绘制白底黑线、带编号引线气球（Drafting Balloons）与实时工况图表的 3D 交互说明书；读者可随时暂停、单步推进一个相位、拖动循环曲线或旋转视角，并支持通过 `?layout=sheet|figure` 在完整工程图纸与紧凑内嵌卡片间一键切换。
2. **一句话选型核心结论**：
   - **选商业营销 SaaS + 外包设计/3D 工作室组合（Ahrefs/SEMrush 企业版 + 商业舆情 API + 外包落地页与 3D 动画制作）**：适合完全没有内部前端/Agent 工程师、习惯全包给外部广告代理商的传统消费品企业；
   - **选 `research-sources` + `boring-marketing-skills` + `unprompted` + `inkworks-skill` 自建全栈增长与数字体验底座**：适合 **20–200+ 人规模的 B2B SaaS、开发者工具、智能硬件与高增长科技团队**。在 40 人产品市场、增长工程与前端体验团队基准下，可将月度综合 TCO 从 **$8,900.00/月** 降至 **$290.00/月**（净省 **$8,610.00/月，降幅 -96.74%**），同时彻底根除 AI 生成页面的廉价模板感并实现 AI 搜索引擎（GEO/AI Search）高可见度。

---

## ② 🎯 客户与架构师灵魂拷问 Q&A（聚焦业务场景、架构落地与选型边界）

### Q1：【应用场景与选型边界】这四个开源项目分别解决企业增长与数字体验中的什么核心痛点？何时该用它们替代商业 SaaS 或通用提示词？

**A：按“深网舆情采集 → 全漏斗营销转化 → 反塑料感 UI 审计 → 交互式 3D 技术说服”四个阶段切分选型边界：**

1. **阶段一：竞品差评与一线用户原话挖掘（`SamuelZ12/research-sources` vs 通用 Web Search vs 昂贵商业社交 API）**
   - **真实业务痛点**：X 官方企业 API 动辄每月数千美元，而大模型自带的 Bing/Google 网页搜索往往搜不到 X 的跟帖回复（`x replies`）、Reddit 垂直帖、LinkedIn 评论与 App Store 最新一星差评；更糟糕的是，很多爬虫脚本把“请登录查看”的 HTML 当成成功结果喂给 Agent，导致 Agent 胡编乱造。
   - **何时必选 `research-sources` (`rsrc`)**：当需要让 Agent **零 API 费、秒级（`<1s`）** 读取 X、Reddit、Hacker News、YouTube、LinkedIn、Instagram 与 App Store 7 大数据源，且要求严格的 **零假成功保障（264 次实测 `0` false success）** 时。在 5 主题对比评测中，挂载 `rsrc` 的 Agent 每个主题能多引用至少 4 条纯网页搜索完全漏掉的高价值原始链接。
   - **何时配合昨晚 R3 `R928` 的 `last30days-skill`**：`rsrc` 提供底层单帖/线程/评论与 App Store 差评的精准 JSON 抓取原语（`rsrc x thread`、`rsrc appstore read`），而 `last30days-skill` 适合做近 30 天跨平台热度聚合简报，两者互补。

2. **阶段二：从品牌定位、AI 搜索优化（GEO）到高转化落地页（`boringmarketer/boring-marketing-skills` vs 昂贵商业 SEO 套件 + 碎片化写手）**
   - **真实业务痛点**：现在越来越多企业买家直接问 ChatGPT、Perplexity 或 Google AI Overview “哪家方案最好”，传统只盯关键词密度的老旧 SEO 工具完全失效；而且内部工程师写出的产品落地页往往堆砌技术自嗨黑话，手机首屏连核心承诺、社会证明和行动按钮（CTA）都看不全。
   - **何时必选 `boring-marketing-skills`**：当企业希望用 **32 个实战验证的零付费工具技能**武装 Claude Code / Codex / Cursor——先跑 `start-here` 与 `brand-voice` 建立统一品牌上下文，再用 **`ai-search`** 专项排查并修复品牌在 ChatGPT/Perplexity/Google AI 中的提及率，用 `programmatic-seo` 批量生成高质量场景页，并用 `first-screen-check` 与 `lead-magnet` 打造高转化首屏与交互式报价计算器。

3. **阶段三：根除 AI 生成网页的“蓝紫霓虹塑料感”与无障碍违规（`mocasus/unprompted` vs 裸写 Tailwind 提示词 vs 手工 UI 走查）**
   - **真实业务痛点**：为什么一眼就能看出某个 SaaS 官网是 AI 写的？因为它充满了“紫粉渐变字、毛玻璃发光球、四角星图标、完全对称的三列圆角卡片、浅灰背景配浅灰小字（WCAG 对比度不及格）、手机端表格横向截断”。靠人工在 Code Review 里一遍遍纠正这些毛病极耗精力。
   - **何时必选 `unprompted`**：在任何前端/官网/控制台仓库接入 `npx github:mocasus/unprompted`。它不仅用 **40 条去套路规则** 和 **6 大行业视觉原型**（如金融报表选 `ledger`、精密监控台选 `instrument`、高端消费品选 `atelier`、技术媒体选 `press`）在生成阶段赋予大师级排版，更在提交阶段通过 **`slop-audit`（22 条反套路静态规则）** 与 **`contrast-check`（保色相自动计算合规色值的 WCAG 2.2 求解器）** 做确定性 CI 阻断。

4. **阶段四：工业装备、云原生状态机与复杂算法的可视化说服（`Moh4696/inkworks-skill` vs 静态架构图 vs 重型外部 3D 建模）**
   - **真实业务痛点**：向客户解释发动机四冲程、液压泵压力循环、分布式锁状态流转或硬件散热风道时，静态图片看不出动态因果关系，而找 3D 美术建 `.glb` 模型再绑定骨骼动画动辄耗时数周且无法与页面实时参数图表联动。
   - **何时必选 `inkworks-skill`**：当需要 Agent 用 **100% 纯代码（Three.js 几何基元 + 单一主驱动角 $\theta$ 的闭式运动学方程）** 生成可交互的“白底墨线工程制图纸（Engineering Sheet）”时——页面上的每一个活塞、齿轮、阀门与右侧的实时 P-V 图/时序图都由同一个角度变量严密推演，客户可任意暂停、单步点击每一相（Phase）、拖动进度条或调节油门/负载，毫厘不差。

---

### Q2：【端到端集成架构】如何将 `research-sources`、`boring-marketing-skills`、`unprompted` 与 `inkworks-skill` 串联成企业级“深网调研 → AI 搜索增长 → 艺术级反套路前端 → 3D 交互说明书”生产流水线？

**A：构建“四层企业级数字增长、工业级反套路 UI 与交互式 3D 体验架构”：**

1. **第一层：零假阳性深网舆情与竞品差评采集层（`SamuelZ12/research-sources` `rsrc` CLI）**
   - 增长与产品 Agent 调用 `rsrc` 采集一手市场证据：通过 `rsrc appstore read` 与 `rsrc reddit read`（自动对接公共 Arctic Shift 归档或 Ego Lite）提取竞品用户的真实痛点词汇；通过 `rsrc hn search`、`rsrc x thread` 与 `rsrc linkedin read` 追踪行业技术领袖讨论，输出结构化 JSON（含正文、作者、时间、互动量与 `meta.sources` 健康状态）。

2. **第二层：全漏斗品牌上下文与 AI 搜索（GEO）编排层（`boringmarketer/boring-marketing-skills`）**
   - **`start-here` 中枢建模**：结合第一层 `rsrc` 抓取的真实评论，运行 `start-here`、`brand-voice`、`audience-research` 与 `positioning-angles`，在仓库中生成全技能共享的品牌定位与受众原话档案。
   - **获客与转化生成**：运行 `ai-search` 审计并优化品牌在 ChatGPT / Perplexity / Google AI 中的引文结构；运行 `programmatic-seo`、`landing-page`、`direct-response-copy` 与 `lead-magnet` 生成针对不同行业场景的着陆页与交互式 ROI 计算器代码。

3. **第三层：工程制图纸级 3D 核心原理解析内嵌层（`Moh4696/inkworks-skill`）**
   - 针对核心产品技术卖点（如硬件结构、引擎周期、压缩机/泵阀控制回路），调用 `inkworks-skill` 生成单驱动角闭式运动学的 Three.js 墨线工程图。
   - 在独立技术详解页使用 `?layout=sheet`（含图纸边框分区编号、标题栏、相位面板与多维物理曲线），在官网着陆页首屏下方内嵌 `?layout=figure`（紧凑圆角网格卡片 + 虚线引线标签 + 精简控制条）。

4. **第四层：6 大原型艺术指导与反塑料感 CI/MCP 门禁层（`mocasus/unprompted`）**
   - **视觉定向**：为整站绑定项目专属 `DESIGN.md` 或从 `unprompted` 内置的 **6 大 WCAG 验证原型**（`atelier` / `ledger` / `press` / `instrument` / `nordic` / `brutalist`）中选定一套，彻底替换掉默认的蓝紫渐变套路。
   - **确定性交付门禁（`UNPROMPTED DELIVERY GATE`）**：通过 `unprompted` 的 4 工具 Stdio MCP Server、Git Pre-commit 钩子与 GitHub Action，自动运行 **`slop-audit`（扫描 22 类 AI 塑料感反模式）**、**`contrast-check`（自动执行保色相 WCAG 2.2 对比度修正）** 与 `first-screen-check`（移动端首屏承诺/证明/CTA 完整性校验），全绿后方才发布上线。

---

### Q3：【核心机制与优缺点边界】在生产环境落地这四个项目时，架构师必须注意哪些反爬限流、对比度修复与运动学建模边界？

**A：四大核心技术机制与生产防踩坑要点如下：**

1. **`SamuelZ12/research-sources` 的“个人会话限流与诚实报错（Honest Error）”机制**：
   - **核心优势**：不依赖易挂的第三方代理池，且对登录墙、验证码或错误跳转一律返回明确错误码（264 次测试 `0` 假成功）。
   - **架构防坑点**：① `hn`、`linkedin`、`appstore`、`youtube`（配合本地 `yt-dlp` + `deno`）以及基于公共 Arctic Shift 归档的 `reddit read` 均无需账号即可运行；但 **`x search` 与实时 `reddit search` 会复用开发者配置的自有浏览器会话（Session）**——因此在自动化 Agent 循环中**必须严格限制请求并发与频次**，切勿把个人账号当高频爬虫跑以免触发平台风控；② 在企业内网隔离环境中，建议设置环境变量 `RSRC_NO_UPDATE_CHECK=1` 关闭每日向 PyPI 的版本检查请求。

2. **`boringmarketer/boring-marketing-skills` 的“程序化 SEO 防薄内容（Anti-Thin-Page）”红线**：
   - **核心优势**：32 个技能按真实客户认知漏斗（`Start here -> Get found -> Get chosen -> Get the call`）严密咬合，且完全不强制绑定任何付费 SEO SaaS。
   - **架构防坑点**：在使用 `service-area-pages` 或 `programmatic-seo` 批量生成多地区/多行业着陆页时，严禁退化为“只把正文里的城市名或行业名做字符串替换”的垃圾薄页面（会被 Google 和 AI 搜索引擎直接降权惩罚）——必须严格遵循技能内置规则，为每个细分页面注入真实差异化场景数据、本地案例与专属 FAQ。

3. **`mocasus/unprompted` 的“保色相 WCAG 2.2 对比度求解与 6 大原型选型”机制**：
   - **核心优势**：传统无障碍修复工具发现浅灰字对比度不足时，往往粗暴地把颜色改成纯黑 `#000000`，破坏了整套品牌色彩体系；而 `unprompted` 的 `contrast-check` 求解器在固定色相（Hue）的前提下微调明度/饱和度，既达标 WCAG 2.2 AA/AAA 又保留品牌质感。
   - **架构防坑点**：切勿在同一个产品站点混用多个冲突原型——架构师应在项目初始化时根据业务属性唯一选定一套基准原型（例如企业财务/FinOps 台选 `ledger`、可观测/工业控制台选 `instrument`、研究简报选 `press`）固化为仓库根目录的 `DESIGN.md`，并将 `slop-audit` 接入 CI 阻断任何新提交夹带“发光模糊球”或“叙述式废话注释”。

4. **`Moh4696/inkworks-skill` 的“单驱动角闭式运动学（Closed-Form Kinematics）”边界**：
   - **核心优势**：所有部件位置均由单一主角度变量 $\theta$ 的解析数学公式直接算出（而非依赖每帧累加误差的物理引擎积分），因此读者无论正放、倒拖时间轴、0.1 倍慢放还是跳到任意相位，所有连杆、活塞与右侧波形图永远 100% 严丝合缝，零漂移。
   - **架构防坑点**：`inkworks-skill` 最适合展示**具有明确周期循环或确定性机械/信号传递关系**的系统（如发动机、泵阀、压缩机、齿轮箱、涡轮、锁具、协议状态周期）；对于无固定周期的非刚体流体爆炸或写实人物角色动画，不应强行用 Three.js 基础几何体手写闭式方程，而应交由专业 DCC 工具或昨晚 R7 `R932` 的 `motlab` 实景合成管线处理。

---

## ③ 🧭 直观可视化图解（选型决策树 + 企业集成参考架构图 + 业务流时序图）

### 3.1 企业深网调研、全漏斗营销、反塑料感 UI 与 3D 交互解析选型决策树

```mermaid
flowchart TD
    Start["🏢 企业产品增长、高质感前端与交互技术说服选型"] --> Q1{"当前核心痛点属于哪个业务阶段？"}

    Q1 -->|"1. 通用搜索抓不到 X / Reddit / HN / App Store 真实用户吐槽"| ResearchCheck{"是否需要零 API Key 极速抓取社交与评论原话？"}
    ResearchCheck -->|"需要 <1s 抓取 7 大社区且 0 假阳性报错"| Rsrc["✅ 部署 SamuelZ12/research-sources (rsrc CLI)<br/>• 覆盖 X / Reddit (Arctic Shift) / HN / YouTube / LinkedIn / IG / App Store<br/>• 比 Agent-Reach 快 2x-12x，264 次实测 0 假成功<br/>• 每个テーマ比纯 Web Search 多挖 4+ 条一手证据链接"]

    Q1 -->|"2. 缺少系统化品牌定位、AI 搜索可见度 (GEO) 与转化文案"| MktCheck{"是否希望零付费工具跑通全漏斗数字营销？"}
    MktCheck -->|"从 /start-here 品牌建模到 AI Search 审计与落地页转化"| BoringMkt["✅ 引入 boringmarketer/boring-marketing-skills (32 技能)<br/>• start-here 3 分钟生成全技能共享品牌与受众档案<br/>• ai-search 审计修复 ChatGPT / Perplexity / Google AI 提及率<br/>• first-screen-check + programmatic-seo + lead-magnet"]

    Q1 -->|"3. AI 生成的前端页面充满‘蓝紫渐变塑料感’且对比度违规"| UiCheck{"如何强制根除 AI Slop 并统一大师级艺术指导？"}
    UiCheck -->|"需要 40 条反套路规则 + 6 大行业原型 + CI/MCP 门禁"| Unprompted["✅ 接入 mocasus/unprompted (0 依赖 + MCP)<br/>• 6 大 WCAG 原型 (atelier / ledger / press / instrument / nordic / brutalist)<br/>• slop-audit 22 规则扫描 + contrast-check 保色相 WCAG 2.2 求解<br/>• Pre-commit Hook + GitHub Action + UNPROMPTED DELIVERY GATE"]

    Q1 -->|"4. 向客户展示复杂机械/硬件/系统循环原理，静态图说不清"| ExplainCheck{"是否需要可暂停、可单步、带实时图表的 3D 工程图？"}
    ExplainCheck -->|"零外部模型文件、纯 Three.js 闭式运动学墨线工程图纸"| Inkworks["✅ 采用 Moh4696/inkworks-skill (MIT)<br/>• 白底墨线工程制图纸 + 编号引线气球 + 实时工况曲线<br/>• 单驱动角闭式运动学：正倒拖时间轴与单步相位 0 漂移<br/>• ?layout=sheet (完整图纸) 与 ?layout=figure (内嵌卡片) 双模式"]
```

---

### 3.2 企业级“7 源深网情报 → 32 技能增长编排 → 3D 工程解析 → 反塑料感 UI 门禁”参考架构图

```mermaid
flowchart TB
    subgraph IntelLayer["🔎 第一层：7 源深网社区与差评情报采集层 (SamuelZ12/research-sources rsrc)"]
        RsrcSources["7 大深网数据源 (<1s 极速查询 · 0 API Key)<br/>X · Reddit (Arctic Shift) · Hacker News · YouTube · LinkedIn · Instagram · App Store"]
        HonestGate["诚实错误门禁 (264 次实测 0 假成功)<br/>拦截登录墙/验证码伪结果 · 输出统一结构化 JSON (作者/时间/互动)"]
    end

    subgraph FunnelLayer["📈 第二层：全漏斗数字营销与 AI 搜索 (GEO) 编排层 (boring-marketing-skills)"]
        BrandCore["/start-here 品牌大脑初始化 (~3 min)<br/>brand-voice · positioning-angles · audience-research · competitive-intel"]
        GetFound["AI 搜索与程序化获客 (Get Found)<br/>ai-search (ChatGPT/Perplexity/Google AI 可见度) · site-audit · programmatic-seo"]
        GetChosen["高转化落地与线索获取 (Get Chosen & Call)<br/>first-screen-check (手机首屏三要素) · landing-page · lead-magnet 计算器"]
    end

    subgraph ExplainLayer["⚙️ 第三层：工程制图纸级交互式 3D 原理解析层 (Moh4696/inkworks-skill)"]
        Kinematics["纯 Three.js 基元 + 单驱动角闭式运动学 (Closed-Form Kinematics)<br/>墨线轮廓 · 编号引线气球 · 单步相位控制 · 实时 P-V/时序联动图表"]
        DualLayout["双视图无缝切换 (?layout=)<br/>sheet 完整工程制图纸页 · figure 紧凑落地页内嵌卡片"]
    end

    subgraph ArtLayer["🎨 第四层：艺术指导原型与反 AI 塑料感验证门禁 (mocasus/unprompted)"]
        Archetypes["DESIGN.md + 6 大 WCAG 验证行业原型<br/>atelier · ledger · press · instrument · nordic · brutalist (40 条反套路规则)"]
        SlopGate["确定性 CI / Pre-commit / 4-Tool Stdio MCP 门禁<br/>slop-audit (22 规则扫描) · contrast-check (保色相 WCAG 2.2 求解) · DELIVERY GATE"]
    end

    RsrcSources --> HonestGate
    HonestGate -->|"一手用户原话与竞品痛点"| BrandCore
    BrandCore --> GetFound
    GetFound --> GetChosen
    GetChosen --> Kinematics
    Kinematics --> DualLayout
    DualLayout --> Archetypes
    Archetypes --> SlopGate
```

---

### 3.3 新产品深网调研、AI 搜索优化、3D 交互说明书与反塑料感官网发布时序图

```mermaid
sequenceDiagram
    autonumber
    actor PMM as 产品市场 / 增长架构师
    participant Rsrc as SamuelZ12/research-sources (rsrc)
    participant Boring as boring-marketing-skills (32 Skills)
    participant Ink as Moh4696/inkworks-skill (3D Sheet)
    participant Unp as mocasus/unprompted (Anti-Slop Gate)

    PMM->>Rsrc: 1. 执行 rsrc hn search & rsrc appstore read & rsrc reddit read 抓取竞品差评
    Rsrc-->>PMM: 2. <1s 返回 7 源结构化 JSON（零登录墙假阳性，多挖 4+ 条深网证据）
    PMM->>Boring: 3. 运行 /start-here 结合深网评论自动生成品牌语调与 positioning-angles 档案
    Boring->>Boring: 4. 运行 ai-search 诊断品牌在 ChatGPT/Perplexity 的盲区，生成 landing-page 与 lead-magnet
    PMM->>Ink: 5. 要求为产品核心引擎生成交互式 3D 工作原理说明模块
    Ink-->>PMM: 6. 生成单驱动角闭式运动学 Three.js 墨线图纸（支持 ?layout=figure 嵌入官网首屏下）
    PMM->>Unp: 7. 选定 instrument 精密仪器原型，触发 unprompted 渲染整站 UI 与文案
    Unp->>Unp: 8. MCP / CI 自动运行 slop-audit (22 规则) 与 contrast-check (保色相 WCAG 2.2 修复)
    Unp->>Boring: 9. 联动 first-screen-check 确认手机端首屏承诺、社会证明与 CTA 完整可见
    Unp-->>PMM: 10. 通过 UNPROMPTED DELIVERY GATE，零塑料感、高转化官网与 3D 说明书正式上线
```

---

## ④ 📊 同类开源与商业云服务横向选型决策矩阵

以下矩阵从**核心定位、最适用企业场景、量化技术指标、集成成本、开源协议与月度 TCO** 六个维度，对比本轮四大项目与传统商业营销 SaaS / 外包制作方案：

| 对比维度 | `boringmarketer/boring-marketing-skills` (`★ 924` · `#18` `66 ★/d`) | `SamuelZ12/research-sources` (`★ 621` · `#26` `62 ★/d`) | `mocasus/unprompted` (`★ 463` · `#33` `232 ★/d`) | `Moh4696/inkworks-skill` (`★ 679` · `#24` `136 ★/d`) | 传统商业方案（Ahrefs/SEMrush + 社交 API + 手工改 AI Slop + 外包 3D） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **核心业务定位** | 面向 Coding Agent 的 **32 项零付费工具全漏斗数字营销与 AI 搜索（GEO）技能包** | 零 API Key 的 **7 大深网社区/应用商店极速读取 CLI (`rsrc`) 与技能** | **40 规则反 AI 塑料感（Anti-Slop）网页设计引擎、6 大原型与自动化 UI Linter** | 纯代码生成**工程制图纸风格交互式 3D 原理解析页（`sheet` / `figure`）**技能 | 采购昂贵 SEO/舆情 SaaS 席位 + 人工重写 AI 塑料感页面 + 外包 3D 美术建模 |
| **最适用企业场景** | 新产品定位、ChatGPT/Perplexity 可见度优化（`ai-search`）、程序化 SEO、高转化落地页与引流计算器 | 挖掘通用搜索漏掉的 X 线程、Reddit 讨论、HN 评论、LinkedIn 动态与 App Store 差评 | 根除 AI 生成前端的蓝紫霓虹套路、自动修复 WCAG 2.2 对比度、建立大师级品牌排版 | 工业设备、泵阀/发动机、协议状态机、核心算法的交互式 3D 单步拆解与官网内嵌展示 | 预算极度充裕、完全依赖外部广告代理商与 3D 动画工作室的传统企业 |
| **量化工程指标** | **32 个实战技能**、`/start-here` **3 分钟初始化**、配套 49 块前线营销白板方法论 | 覆盖 **7 大数据源**、比 Agent-Reach **快 `2x–12x`**、**264 次测试 `0` 假成功**、每题多挖 **4+ URL** | **40 条去套路规则**、**6 大 WCAG 原型**、**22 规则 `slop-audit`**、4 工具 Stdio MCP Server | **0 外部模型文件**、单驱动角闭式运动学零漂移、支持 **`?layout=sheet\|figure`** 双布局 | 商业社交 API 月费数千美元；AI 裸写 UI 千篇一律；外包 3D 模型无法与代码参数精确联动 |
| **集成与运维成本** | **极低**（`npx skills add` 或 Claude Code 插件一键安装，零外部付费软件依赖） | **极低**（`uv tool install research-sources`，Python 3.11+ 零第三方 Python 包依赖） | **极低**（`npx github:mocasus/unprompted`，Node.js `20+` 零依赖，自带 Pre-commit 与 GHA） | **极低**（`npx skills add Moh4696/inkworks-skill`，纯前端 Three.js 代码直出） | **高**（多套 SaaS 采购审批 + 跨部门设计/3D 外包沟通返工） |
| **开源协议** | **MIT** | **MIT** | **MIT** | **MIT** | 闭源专有商业合同 / 按项目外包计费 |
| **40 人团队月均 TCO** | **$0 许可费**（替代多项付费营销文案与 SEO 辅助工具） | **$0 许可费**（省去昂贵的第三方社交舆情抓取 API 订阅） | **$0 许可费**（大幅节省前端 UI 走查与无障碍对比度返工工时） | **$0 许可费**（省去单页数千美元的外部 3D 交互说明页外包费） | **$8,900.00 / 月**（切换至 Path C 自建增长与体验栈后降至 **$290.00 / 月**，净省 **-96.74%**） |

---

## ⑤ 🧪 应用落地定量收益 / TCO 对比与 7-Card 报告口径

为帮助产品市场总监（PMM）、前端体验负责人与 FinOps 团队量化投资回报，我们以 **40 人规模的企业产品市场、增长工程、前端设计 QA 与技术文档团队**（每月开展 40+ 次竞品与深网舆情调研、上线 15 个行业落地页与程序化 SEO 专题、交付 4 个核心产品交互式 3D 原理解析页，综合人力工时成本按 `$100.00/小时` 计算）为基准，建立闭式（Closed-Form）月度 TCO 精算模型：

### 5.1 三种架构路径月度 TCO 闭式定量对比表（Provenance: `synthetic` · `independently_reproduced = false`）

| 成本构成项 | Path A：商业 SEO/舆情 SaaS 订阅 + 人工返工 AI 塑料感 UI + 外包/手工制作 3D 原理解析页 | Path B：商业托管营销与设计云套件（HubSpot 企业席位 + 商业 UI/无障碍插件） | Path C：`boring-marketing-skills` + `research-sources` + `unprompted` + `inkworks-skill` 自建栈 | Path C 对比 Path A 净节省 |
| :--- | :--- | :--- | :--- | :--- |
| **商业 SEO/社交情报 API、无障碍扫描订阅与外部工具费** | **$4,750.00 / 月**<br/>（多席位商业 SEO 套件 + X/社交数据商业抓取 API + 商业 UI/WCAG 扫描器与外包素材分摊） | **$2,600.00 / 月**<br/>（托管营销中心席位 + 商业设计插件订阅） | **$65.00 / 月**<br/>（共享 CI Runner 执行 `slop-audit`/`contrast-check` 算力与本地 `rsrc` 缓存存储，`base_hardware_capex = not_measured`） | **-$4,685.00 / 月** (`-98.63%`) |
| **手工铲除 AI 塑料感 UI、修 WCAG 对比度、写营销文案与 3D 说明页工时** | **41.5 小时 / 月 × $100.00/h = $4,150.00 / 月**<br/>（手工跨平台搜评论 `9h` + 撰写定位与着陆页文案 `11.5h` + 手工重构 AI 塑料感 CSS 与对比度 `11h` + 手写 3D 演示 `10h`） | **8.5 小时 / 月 × $100.00/h = $850.00 / 月**<br/>（模板配置与人工视觉走查） | **2.25 小时 / 月 × $100.00/h = $225.00 / 月**<br/>（审阅 `/start-here` 品牌档案、选定 `unprompted` 行业原型与验收 `inkworks` 3D 页面） | **-$3,925.00 / 月** (`-94.58%`) |
| **月度总拥有成本（Total Monthly TCO）** | **$8,900.00 / 月** | **$3,450.00 / 月**（省 `-61.24%`） | **$290.00 / 月** | **-$8,610.00 / 月（净省 -96.74%）** |
| **核心业务与体验收益** | 深网评论漏抓；AI 页面充满廉价霓虹套路；技术原理解析枯燥难懂 | 流程有所规范，但仍缺乏零假阳性 7 源深网 CLI 与闭式运动学 3D 工程图纸能力 | **7 源深网 `<1s` 采集** + **AI 搜索（GEO）优化** + **零 AI 塑料感 WCAG 2.2 门禁** + **3D 交互工程图纸** | **获客深度 + 品牌质感 + 技术说服力三赢** |

> **数据溯源与护栏声明（Guardrails）**：上述闭式 TCO 参数（`Path A = $4,750.00 + 41.5h × $100.00 = $8,900.00/月`，`Path C = $65.00 + 2.25h × $100.00 = $290.00/月`，净节省 `$8,610.00/月 [-96.74%]`）代表面向 40 人企业产品市场、增长工程与前端体验团队的标准化架构评估场景（`provenance: synthetic`, `independently_reproduced: false`）；存量开发终端与服务器硬件折旧记为 `base_hardware_capex = not_measured`，Track B 黑马仓库单日增量记为 `track_b_stars_today = not_measured`，绝不将未测量值虚构为零。

---

## ⑥ 🛠️ 企业引入与架构评审 Checklist（Actionable Architecture Review Checklist）

在将 `boringmarketer/boring-marketing-skills`、`SamuelZ12/research-sources`、`mocasus/unprompted` 与 `Moh4696/inkworks-skill` 引入企业生产环境前，请逐项落实以下 10 条架构评审清单：

- [ ] **1. `research-sources` (`rsrc check`) 连通性预检与内网版本检查静默**：通过 `uv tool install research-sources` 安装后，先运行 `rsrc check hn appstore` 验证 `meta.sources` 状态；在企业 CI 或受控服务器上设置 `RSRC_NO_UPDATE_CHECK=1` 关闭每日向 PyPI 的自动轮询。
- [ ] **2. `rsrc` 个人会话源（`x search` / `reddit search`）的速率限制保护**：在 Agent 调用规则中明确区分免登录源（HN、App Store、LinkedIn、YouTube 及基于 Arctic Shift 归档的 `reddit read`）与需个人 Session 的搜索源，对 `x search` 强制配置低频调用配额以保护账号安全。
- [ ] **3. 运行 `/start-here` 建立全仓库共享的品牌声音与定位基线**：在启动任何营销页面、SEO 文章或广告文案生成前，强制先运行 `boring-marketing-skills` 的 `start-here` 与 `brand-voice`，将提炼出的品牌档案纳入版本库作为全体 Agent 的单一事实源。
- [ ] **4. 定期执行 `ai-search` 审计品牌在生成式 AI 引擎中的可见度（GEO）**：每月使用 `ai-search` 技能实测企业核心产品词在 ChatGPT、Perplexity 与 Google AI 中的推荐排名与归因缺失项，并按报告优先级修正站点结构化事实与对比页。
- [ ] **5. 移动端 `first-screen-check` 首屏转化三要素强制校验**：在发布任何新着陆页（`landing-page`）或地区服务页（`service-area-pages`）前，运行 `first-screen-check` 确认手机视口第一屏同时包含清晰的价值承诺（Promise）、客户/数据证明（Proof）与直接行动入口（CTA）。
- [ ] **6. 选定企业专属 `unprompted` 行业视觉原型并固化 `DESIGN.md`**：根据产品定位从 `unprompted` 的 6 大 WCAG 验证原型（`atelier`、`ledger`、`press`、`instrument`、`nordic`、`brutalist`）中选定基准或提取自有 `DESIGN.md`，严禁 Agent 回退至默认的“蓝紫霓虹渐变 + 发光模糊球”套路。
- [ ] **7. 在 Git Pre-commit 与 GitHub Actions 中强制开启 `slop-audit`（22 规则）**：将 `unprompted` 的零依赖 `slop-audit` 扫描器与 4 工具 Stdio MCP Server 接入前端研发流水线，自动拦截套路化文案、移动端表格截断、AI 星星徽章与逐行废话注释。
- [ ] **8. 使用 `contrast-check` 保色相求解器实现 WCAG 2.2 无障碍全绿**：对前端组件库中的所有文本/背景色对运行 `contrast-check`，利用其保色相（Hue-Preserving）求解器自动修正不达标的浅灰辅助文字，确保 100% 满足 WCAG 2.2 对比度标准。
- [ ] **9. 核心硬件/算法原理页采用 `inkworks-skill` 单驱动角闭式运动学建模**：在用 `inkworks-skill` 构建交互式 3D 工程图时，代码审查必须确认所有运动部件与右侧图表均由单一主角度变量闭式函数驱动（禁止使用会累积漂移的帧增量定时器）。
- [ ] **10. 驗證 `inkworks-skill` 的 `?layout=sheet` 与 `?layout=figure` 双布局自适应**：确保每个交付的 3D 原理解析组件同时通过 `?layout=sheet`（独立全屏工程图纸汇报）与 `?layout=figure`（嵌入官网着陆页的紧凑交互卡片）双模式视觉与帧率验收。

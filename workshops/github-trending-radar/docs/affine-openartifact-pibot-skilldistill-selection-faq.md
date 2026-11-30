# 本地优先融合知识库（`toeverything/AFFiNE`）、9 类纯文件双向可编辑交付物（`JimLiu/open-artifact`）、桌面多 Agent 群聊协同战队（`w01fb0ss/PiBot`）与高阶会话蒸馏小模型技能（`sybil-solutions/skill-distill`）企业选型与集成架构 FAQ

> **文档类型**：企业级 AI 解决方案架构师（AI Solution Architect）选型决策与端到端集成指南（对标 `ib-vs-ethernet-roce-selection-faq.md` 标杆文风）  
> **覆盖日期与轮次**：2026-11-30 Night Round 5（累计第 **930** 轮 `R930`）  
> **核心覆盖项目**：
> - **`toeverything/AFFiNE`**：**`+535 ★ today`（Trending `#12`）** · `★ 80,678` · `6,024 forks` · `TypeScript`（开源隐私优先、本地优先的 Notion + Miro 超融合知识库与无边界画布工作台）
> - **`JimLiu/open-artifact`**：`★ 834` · **`64 ★/d`（近 13 天新建黑马 `#22`）** · `82 forks` · `Apache-2.0` · `TypeScript`（跨 Agent/跨模型通用的 9 类本地纯文件交互式交付物标准，支持在浏览器批注修改并一键 `"Send to agent"` 回传会话）
> - **`w01fb0ss/PiBot`**：`★ 759` · **`84 ★/d`（近 9 天新建黑马 `#23`）** · `111 forks` · `Apache-2.0` · `TypeScript`（基于 `pi` 内核的本地优先桌面 + Android 多 Agent 协同战队，支持群聊分工、`@anthropic-ai/sandbox-runtime` 沙箱审批与定时例程）
> - **`sybil-solutions/skill-distill`**：`★ 1,083` · **`120 ★/d`（近 9 天新建黑马 `#17`）** · `101 forks` · `MIT` · `Python`（Teacher-Student 会话蒸馏引擎：将顶级大模型成功的 Claude Code / Codex 会话自动提炼为经 3 轮干净 `tmux` 验证的 `SKILL.md`，让开源权重小模型低成本复现复杂任务）  
> **阅读耗时**：约 8 分钟 | **适用角色**：企业知识管理与协同办公架构师、AI 生产力平台负责人、研发效能与自动化主管、安全合规官（CISO）、FinOps 架构师

---

## ① 📌 核心结论速览（Executive Summary — 选型一句话结论）

先抛开底层存储格式与进程通信术语，用通俗大白话讲清：**“这四个项目是什么？帮企业解决什么业务痛点？和商业 SaaS / 全托管办公套件比怎么选？”**

1. **它们解决的完整企业级价值链闭环**：
   - 企业在落地日常 AI 协同办公与团队自动化（**团队知识沉淀 → Agent 生成业务交付物 → 多角色 Agent 协同执行 → 高频任务降本复用**）时，长期被四大核心痛点困扰：
     1. **文档与白板割裂且云端 SaaS 按人头收费高昂**：写结构化文档用 Notion、画架构脑图用 Miro，两边数据割裂且每人每月动辄 `$20–$40` 席位费，核心研发与战略文档存在外部 SaaS 云端还有合规顾虑；
     2. **Coding Agent 生成的交付物“只能看不能改”**：让 Agent 生成 PPT、报表、白板或设计稿，往往吐出一堆静态代码或一次性预览，业务人员想改个标题、挪个便签或在某个图表旁留条批注让 Agent 接着改，只能靠手打大段文字描述位置；
     3. **单 Agent 单打独斗、缺乏桌面级多角色协作与安全沙箱审批**：复杂业务流程需要研究员、开发、写作者、翻译等多个角色接力，且操作本地文件或浏览器时必须有统一的沙箱拦截与手机/桌面端人工审批；
     4. **每次跑日常重复任务都烧最贵的旗舰大模型 API**：用 Claude Opus / GPT 旗舰模型探索出一次完美的数据清洗或前端构建后，下次跑同样任务还得继续付昂贵的旗舰模型 Token 账单，无法把成功经验“固化”给便宜 10 倍的本地/开源权重小模型。
   - 今晚 Round 5（`R930`）精选的四个高优开源项目，共同构建了**“本地优先超融合知识底座 + 9 类双向可批注纯文件 Artifact + 桌面多 Agent 沙箱战队 + 旗舰向开源小模型技能蒸馏”**的闭环工作台：
     - **用 `toeverything/AFFiNE` 统一企业本地优先知识库与无边界白板**：`80.6K+ Star` 的开源 Notion + Miro 超融合替代方案，支持将富文本块、多视图数据库、思维导图、便签与演示幻灯片无缝混排在同一个无边界画布（Edgeless Canvas）上，本地落盘拥有 100% 数据主权并支持实时协同。
     - **用 `JimLiu/open-artifact` 让所有 Agent 产出“可手改、可批注、可回传”的 9 类纯文件交付物**：原 `baoyu-design` 全面升级的 Apache-2.0 开放标准，覆盖 **9 大交付物类型**（`Slides` 演示稿、`Design` 画板、`Design System` 品牌规范、`Whiteboard` 白板、`Sheets` 公式表格、`Data` 可溯源看板、`Docs` 多标签文档、`Motion` 短片、`Page` 交互微应用）。Agent 只写本地普通文件夹（如 `project/deck.json`、`sheet/sheet.json`），本地守护进程将其渲染为可视化编辑器；业务人员在页面上手改或打点批注后，点击 **`"Send to agent"`** 即可将精确批注推回 Claude Code、Codex、Cursor 或 Copilot 的当前会话。
     - **用 `w01fb0ss/PiBot` 组建受沙箱管控的桌面 + 移动端多 Agent 协同战队**：基于 `pi` 内核的 Apache-2.0 桌面与 Android 应用，允许创建具名角色 Bot（开发、调研、写作、翻译），在群聊中由 Coordinator 统筹拆解计划、经人工确认后分发执行；所有命令统一经由单一策略引擎与 **`@anthropic-ai/sandbox-runtime`** 沙箱运行并写入审计日志，支持桌面灵动岛（Live Island）、浏览器插件协同与文件夹触发例程（Routines），且零遥测、聊天与文件绝不经过第三方中转服务器。
     - **用 `sybil-solutions/skill-distill` 将旗舰模型成功会话蒸馏为开源小模型可复现的技能包**：在 Claude Code 或 Codex（**Teacher 教师模型**）圆满完成一次复杂任务后，自动读取会话日志（剔除机器隐私路径与系统噪音），为指定的开源权重或高性价比模型（**Student 学生模型**，如运行在 `omp` / `pi` / `opencode` 上的 DeepSeek-V4.1-Flash）编写专属 `SKILL.md`，并在隔离的 `tmux` 全新初始状态副本中**连续跑满 3 轮独立试验（Three Trials per Version）**，自动定位首次偏差点并迭代修正技能，直到学生模型稳定复现参考结果。
2. **一句话选型核心结论**：
   - **选商业全托管套件（Microsoft 365 Copilot + Loop + Copilot Studio 或 Notion Business + Miro Enterprise）**：适合深度绑定 Office 365 生态、全员为非技术行政/销售人员、且愿意按席位支付高额年费的大型传统企业；
   - **选 `AFFiNE` + `open-artifact` + `PiBot` + `skill-distill` 本地优先混合架构**：适合 **20–200+ 人规模的产品研发、战略咨询、数据分析与 AI 原生业务团队**。在 40 人知识工程与多 Agent 运营团队基准下，可将月度综合 TCO 从 **$9,000.00/月** 降至 **$300.00/月**（净省 **$8,700.00/月，降幅 -96.67%**），同时实现知识与交付物 100% 本地纯文件可控、高危操作沙箱强制审批，以及日常重复任务向开源小模型平滑降本。

---

## ② 🎯 客户与架构师灵魂拷问 Q&A（聚焦业务场景、架构落地与选型边界）

### Q1：【应用场景与选型边界】这四个开源项目分别解决企业协同与 Agent 落地中的什么核心痛点？何时自建它们最划算，何时直接买商业 SaaS 或微软托管服务？

**A：按“知识沉淀 → 交互交付 → 多角色执行 → 技能蒸馏降本”四个业务切面精准选型：**

1. **切面一：团队知识管理与可视化头脑风暴（`toeverything/AFFiNE` vs Notion + Miro 商业 SaaS vs Microsoft Loop）**
   - **真实业务痛点**：架构师与产品经理在规划新系统时，往往先在 Miro 画白板架构草图，再去 Notion 建需求表和 PRD 文档，最后去 PPT 做汇报——三套工具来回跳转、按人头双重付费，且一旦遇到内网涉密项目，公有云 SaaS 根本无法过安全合规审计。
   - **何时必选 `AFFiNE`**：当团队需要 **“文档（Docs）+ 无边界白板（Edgeless Canvas）+ 多视图表（Tables）”三合一**，且要求 **Local-First（数据优先保存在本地磁盘，支持自托管实时同步）** 时。画布上的便签和脑图节点可直接转化为结构化文档或一键进入演示模式。
   - **何时选 Microsoft Loop / SharePoint**：当企业所有审批流、日历会议与权限控制已 100% 建立在 Microsoft Entra ID 与 Teams 频道内，且无需无边界白板混排能力时。

2. **切面二：Agent 业务交付物的人机协同精修（`JimLiu/open-artifact` vs Claude.ai 网页封闭 Artifact vs 传统纯文件输出）**
   - **真实业务痛点**：Claude.ai 网页版的 Artifact 只能展示单个简单 HTML/React 组件，不仅与本地代码库隔离，也没法让业务人员直接在上面改表格公式、拖动胶片版式或针对视频第 12 秒画面打点批注；而本地 Coding Agent（Claude Code / Cursor / Codex）直接生成文件后，非技术同事根本不知道怎么改 JSON/HTML。
   - **何时必选 `open-artifact`**：当企业希望**任何本地 Coding Agent 都能产出业务人员可直接可视化编辑、评论并导出的 9 类标准化交付物**（`Slides` 导出 PPTX/PDF、`Sheets` 导出 XLSX/CSV、`Data` 溯源看板、`Design System` 品牌规范、`Motion` 视频分镜等），并通过 `"Send to agent"` 把人类在界面上的批注原路送回 Agent 会话完成精准迭代时。
   - **何时选 Power BI / Office 原生套件**：面对跨部门上万人规模的财务法定报表发布，需依赖企业级行级安全（RLS）与语义模型治理时。

3. **切面三：桌面级多 Agent 团队协作与高危操作管控（`w01fb0ss/PiBot` vs 单一 CLI Agent vs Microsoft Copilot Studio）**
   - **真实业务痛点**：普通 CLI Agent 只适合程序员单人写代码；而业务运营或全栈小队往往需要“1 个调研员 Bot 盯竞品网页 + 1 个分析员 Bot 算数据 + 1 个撰稿人 Bot 写报告”在同一个群聊里分工配合，并且希望离开电脑去开会时，能在手机（Android）上收到高危命令审批提醒并查看进度。
   - **何时必选 `PiBot`**：当需要**本地优先、零遥测的桌面多 Agent 战队**——内置 Coordinator 群聊拆解计划、所有 Shell 命令强制走 `@anthropic-ai/sandbox-runtime` 沙箱与单一策略引擎审批、完整记录外发审计日志，并支持自建 Cloudflare Worker Relay 实现手机端远程审批与多机 Runner 协同时。
   - **何时选 Microsoft Copilot Studio**：当构建面向全公司员工在 Teams 内自助问答的云端客服/HR 机器人，无需操作本地电脑桌面文件或本地浏览器标签页时。

4. **切面四：高成本探索会话向低成本模型规模化复现（`sybil-solutions/skill-distill` vs 每次全量调用旗舰模型 vs 重型微调 SFT/RLHF）**
   - **真实业务痛点**：微调（Fine-tuning）模型需要准备上千条标注样本和 GPU 算力，一旦业务规则变了模型就作废；但如果完全不沉淀，每次让团队成员用旗舰大模型从头摸索同一类周报生成、代码迁移或端到端测试，既慢又贵且输出质量不稳定。
   - **何时必选 `skill-distill`**：当架构师用 Claude Code 或 Codex（Teacher）跑通了一次高水准示范会话后，希望**零参数训练、纯靠结构化技能蒸馏**，让运行在本地或低价 API 上的开源权重模型（Student，如 `omp` + DeepSeek-V4.1-Flash）学会同样的决策步骤、避坑红线与自检脚本，并通过 **3 轮独立 `tmux` 盲测（3 Trials per Version）** 验证达到同源效果时。

---

### Q2：【端到端集成架构】如何将 `AFFiNE`、`open-artifact`、`PiBot` 与 `skill-distill` 组装成企业级“知识驱动 + 多 Agent 协同 + 双向交付 + 蒸馏降本”生产底座？

**A：推荐采用“四层企业本地优先智能工作台与技能进化架构”：**

1. **第一层：企业本地优先超融合知识与上下文底座（`toeverything/AFFiNE`）**
   - 团队将项目需求文档、架构白板（Edgeless Canvas）与多视图业务表统一存放在本地优先的 `AFFiNE` 工作区中，并将导出或同步的本地文档目录挂载为 `PiBot` 与本地 Coding Agent 的只读知识库（Knowledge Library）。

2. **第二层：受沙箱与策略引擎管控的多 Agent 协同编排层（`w01fb0ss/PiBot` + `@anthropic-ai/sandbox-runtime`）**
   - 在 `PiBot` 中按职责配置具名 Bot（如 `Researcher-Bot`、`Analyst-Bot`、`Designer-Bot`、`Dev-Bot`），分别绑定最匹配的模型与工具权限。
   - **群聊协同与审批门禁**：用户在群聊下达综合任务，Coordinator 生成分步计划并等待人类确认；执行过程中，任何文件读写、Shell 命令或外发请求均经过统一策略引擎与 `@anthropic-ai/sandbox-runtime` 沙箱隔离，高风险操作实时推送至桌面 Live Island 或 Android 端等待审批，全部操作落盘至本地审计日志。

3. **第三层：9 类纯文件交互式交付物与人机双向反馈总线（`JimLiu/open-artifact` + `@open-artifact/harness-kit`）**
   - 各角色 Bot 或 IDE Agent（Claude Code / Codex / Cursor / Copilot）通过 `/open-artifact` 技能或 `@open-artifact/harness-kit`（非 JS 应用走 `open-artifact harness --stdio`）在本地项目目录写出结构化纯文件（如 `project/deck.json`、`db/dash/meta.json`、`sheet/sheet.json`）。
   - 本地守护进程在 `http://127.0.0.1:<port>/a/<id>` 实时渲染可交互编辑器（其中 `Data` 看板通过 `Sources` 面板显式展示每个数字来自哪个 CSV/JSON 或 MCP 查询）；业务人员在线微调、框选画面或留下评审批注后，点击 **`"Send to agent"`** 将结构化评论精准打回原 Agent 会话闭环修改，定稿后一键导出为 PPTX / PDF / XLSX / MP4。

4. **第四层：Teacher-Student 会话蒸馏与高频例程降本层（`sybil-solutions/skill-distill`）**
   - 当某类复杂任务（如“从周度 CSV 指标生成带品牌规范的 `open-artifact` 数据看板与 6 页高管胶片”）由旗舰模型会话完美跑通后，触发 `skill-distill`。
   - **五步闭环蒸馏**：① `extract_session.py` 提取干净参考轨迹（剥离系统提示词与本机隐私路径）；② Teacher 编写面向 Student 的 `SKILL.md`；③ `distill.py` 在 `tmux` 中基于全新初始状态启动 Student（关闭宿主全局上下文干扰）连续跑 **3 次独立试验**；④ `capture_web.py` 通过无头 Chromium 抓取页面截图与控制台报错，对比参考结果定位首个分叉错误并修补技能；⑤ 3 轮全通且经人类最终确认（`accept`）后，将产出的轻量级 `SKILL.md` 挂载至 `PiBot` 的定时/文件夹触发例程（Routines），后续日常执行全部交由低成本开源权重模型接管。

---

### Q3：【核心机制与优缺点边界】在企业落地这四个项目时，有哪些必须严守的安全红线、防作弊机制与架构边界？

**A：四大核心工程机制与架构防坑要点如下：**

1. **`sybil-solutions/skill-distill` 的“三大防作弊铁律”与隐私隔离**：
   - **核心优势**：用一次性 Teacher 蒸馏成本换取后续成百上千次 Student 极低成本复现。
   - **架构防坑点**：企业验收蒸馏技能时必须严守其内置的三大铁律：
     1. **严禁硬编码参考答案（No Hardcoded Reference Output）**：生成的 `SKILL.md` 只能传授决策步骤、常见陷阱与校验方法，绝不允许直接内嵌参考会话的最终输出文本或写死结果的作弊脚本；
     2. **强制三轮独立试验（3 Trials per Version）**：单次跑通可能是大模型采样运气好，必须关闭 Student 的全局技能/上下文，在干净初始副本上连续 3 次试验全部通过才算有效，且所有自动化校验脚本必须先在 Reference 上验证通过（在 Reference 上都报错的 Check 属于坏检验）；
     3. **原始会话日志严禁入库**：`runs/` 目录包含本机绝对路径与环境变量，必须保持 `.gitignore` 忽略状态，仅将脱敏后的产出技能纳入企业 Git 仓库。

2. **`JimLiu/open-artifact` 的“纯文件版本控制与连接器逐项授权”边界**：
   - **核心优势**：零云端账号、零强制上传，所有 9 类交付物本质上都是磁盘上的普通 JSON + HTML/Markdown 文件，天然支持 Git Diff 与分支管理。
   - **架构防坑点**：`open-artifact` 的动态页面（如自动判卷的测验页、调用公式生成的 `Sheets`、实时拉取数据的 `Data` 看板）支持调用大模型或 MCP Connectors 工具——企业管理员必须在 `open-artifact config`（`docs/settings.md`）中实行**逐项显式授权（Per-Connector Allowlist）**，严禁让未审查的外部 HTML Artifact 自动调用生产写库 MCP 接口。

3. **`w01fb0ss/PiBot` 的“无头内核分离与自建 Relay 安全”边界**：
   - **核心优势**：`packages/agent` 中的 `pi` 智能体内核与 Electron 界面完全解耦，既能作为桌面客户端运行，也能在服务器上作为无头 Runner（`apps/runner`）运行。
   - **架构防坑点**：当启用 Android 手机端远程审批或跨机 Runner 协同功能时，严禁直接使用不受控的公共中转节点——企业应使用仓库自带的 `apps/relay` 在自有 Cloudflare Worker 或企业内网网关上私有化部署中转服务，并开启 `@anthropic-ai/sandbox-runtime` 强制拦截越权目录访问。

4. **`toeverything/AFFiNE` 的“本地 CRDT 存储与企业集中备份”边界**：
   - **核心优势**：基于 BlockSuite 与 CRDT（无冲突复制数据类型）实现极速本地优先读写与文档/画布无缝切换。
   - **架构防坑点**：Local-First 意味着默认数据散落在员工个人终端磁盘上；企业级落地时，必须配套部署私有化 `AFFiNE` 同步服务端或将本地工作区目录纳入企业端点加密备份策略，防止员工笔记本丢失导致未同步画布资产遗失。

---

## ③ 🧭 直观可视化图解（选型决策树 + 企业集成参考架构图 + 业务流时序图）

### 3.1 企业知识协同、可编辑交付物、多 Agent 战队与技能蒸馏选型决策树

```mermaid
flowchart TD
    Start["🏢 企业知识管理、交互交付与多 Agent 运营选型"] --> Q1{"当前亟待解决的核心场景是什么？"}

    Q1 -->|"1. 团队文档、无边界白板与多视图表协同"| KnowCheck{"数据主权要求与生态绑定度？"}
    KnowCheck -->|"100% 绑定 Teams/O365 且无需无边界白板"| MS365["选用 Microsoft Loop / SharePoint"]
    KnowCheck -->|"需要 Notion+Miro 超融合画布 + 本地优先数据主权"| AFFiNE["✅ 部署 toeverything/AFFiNE (★80.6K)<br/>• 文档 + 无边界白板 + 多视图表合体<br/>• Local-First CRDT 本地磁盘优先 + 自托管同步"]

    Q1 -->|"2. Agent 生成 PPT / 表格 / 看板 / 设计稿需要人工微调批注"| ArtCheck{"交付物是否需要人机双向循环编辑？"}
    ArtCheck -->|"仅需一次性静态文本或只读图片"| PlainFile["常规 Markdown / 静态导出"]
    ArtCheck -->|"业务人员需在浏览器手改、打点批注并回传 Agent"| OpenArtifact["✅ 引入 JimLiu/open-artifact (Apache-2.0)<br/>• 9 类纯文件交付物 (Slides/Design/Sheets/Data/Docs/Motion)<br/>• 本地编辑器手改 + 'Send to agent' 批注精准回传会话<br/>• 一键导出 PPTX / PDF / XLSX / MP4"]

    Q1 -->|"3. 多角色 Agent 分工协作、电脑操作与移动端审批"| BotCheck{"运行环境与安全管控要求？"}
    BotCheck -->|"纯云端企业全员客服问答"| CopilotStudio["选用 Microsoft Copilot Studio"]
    BotCheck -->|"本地桌面/浏览器自动化 + 多角色群聊 + 沙箱审批"| PiBot["✅ 部署 w01fb0ss/PiBot (Apache-2.0)<br/>• 具名角色 Bot 群聊协同 (Coordinator 计划确认)<br/>• @anthropic-ai/sandbox-runtime + 全量外发审计日志<br/>• 桌面 Live Island + Android 远程审批 + 定时 Routines"]

    Q1 -->|"4. 旗舰模型跑通的任务需低成本高频复现"| DistillCheck{"如何将成功经验迁移给低成本模型？"}
    DistillCheck -->|"任务每次完全不同、无规律可循"| FrontierDirect["继续按需调用旗舰大模型"]
    DistillCheck -->|"高频重复工程/分析任务，希望用开源小模型降本"| SkillDistill["✅ 引入 sybil-solutions/skill-distill (MIT)<br/>• Teacher (Claude Code/Codex) 自动提炼会话为 SKILL.md<br/>• 隔离 tmux 连续 3 轮盲测 (3 Trials) + 首错定位修补<br/>• 交由开源权重 Student 模型低成本稳定复现"]
```

---

### 3.2 企业级“融合知识库 → 多 Agent 沙箱战队 → 9 类双向交付物 → 技能蒸馏”端到端参考架构图

```mermaid
flowchart TB
    subgraph KnowledgeLayer["📚 第一层：本地优先超融合知识与画布底座 (toeverything/AFFiNE)"]
        EdgelessCanvas["AFFiNE 无边界画布与结构化文档库<br/>Docs + Edgeless Whiteboard + Multi-View Databases"]
        LocalCRDT["Local-First 本地磁盘存储与私有同步服务<br/>作为本地只读知识库目录挂载"]
    end

    subgraph TeamLayer["🤖 第二层：多角色桌面/移动协同战队与安全沙箱 (w01fb0ss/PiBot)"]
        GroupChat["多角色具名 Bot 群聊协同 (Coordinator + Developer/Researcher/Writer)<br/>计划预览确认 · 桌面 Live Island · 浏览器插件协同"]
        PolicySandbox["统一策略引擎与安全沙箱 (@anthropic-ai/sandbox-runtime)<br/>命令拦截 · 外发连接审计日志 · 自托管 Relay 推动 Android 审批"]
        RoutineEngine["自动化例程引擎 (Routines)<br/>定时触发 · 文件夹变更触发 · 连接器触发"]
    end

    subgraph ArtifactLayer["🎨 第三层：9 类纯文件交互式交付物与双向批注总线 (JimLiu/open-artifact)"]
        PlainFiles["9 类纯文件本地目录 (Git 友好)<br/>Slides (deck.json) · Sheets (sheet.json) · Data (dash/meta.json)<br/>Design / Design System / Whiteboard / Docs / Motion / Page"]
        LocalDaemon["本地可视化编辑守护进程 (127.0.0.1:<port>/a/<id>)<br/>数据来源溯源面板 (Sources) · 导出 PPTX/PDF/XLSX/MP4"]
        SendToAgent["'Send to agent' 双向反馈桥 (@open-artifact/harness-kit / --stdio)<br/>将画面/单元格/段落级人工批注精准推回原 Agent 会话"]
    end

    subgraph DistillLayer["🧪 第四层：Teacher-Student 会话蒸馏与降本复现引擎 (sybil-solutions/skill-distill)"]
        SessionExtract["extract_session.py 会话提纯<br/>剥离系统噪音与机器路径，提取成功参考轨迹"]
        TmuxTrials["tmux 隔离三轮盲测循环 (3 Trials per Version)<br/>Student (omp/pi + 开源权重小模型) + capture_web.py 无头 Chromium 对比"]
        ProducedSkill["验收通过的专用 SKILL.md<br/>挂载回 PiBot Routines 实现 1/10 成本日常自动化"]
    end

    EdgelessCanvas --> LocalCRDT
    LocalCRDT --> GroupChat
    GroupChat --> PolicySandbox
    PolicySandbox --> PlainFiles
    PlainFiles --> LocalDaemon
    LocalDaemon --> SendToAgent
    SendToAgent -->|"批注驱动多轮精修"| GroupChat
    GroupChat -->|"高标杆成功会话"| SessionExtract
    SessionExtract --> TmuxTrials
    TmuxTrials --> ProducedSkill
    ProducedSkill --> RoutineEngine
```

---

### 3.3 多 Agent 协同生成交互交付物、人工批注回传与技能蒸馏全链路时序图

```mermaid
sequenceDiagram
    autonumber
    actor User as 业务负责人 / 架构师
    participant AFF as toeverything/AFFiNE (本地知识库)
    participant Pi as w01fb0ss/PiBot (多 Agent 沙箱战队)
    participant OA as JimLiu/open-artifact (本地守护进程)
    participant Dist as sybil-solutions/skill-distill (蒸馏引擎)

    User->>AFF: 1. 在无边界画布整理季度产品规划脑图与指标 CSV
    User->>Pi: 2. 在 PiBot 群聊下令：“读取规划目录，产出可交互数据看板与 6 页高管汇报胶片”
    Pi->>User: 3. Coordinator 拆解调研/分析/制片三步计划，推送桌面/Android 请求审批
    User-->>Pi: 4. 批准执行（命令在 @anthropic-ai/sandbox-runtime 沙箱内受控运行）
    Pi->>OA: 5. 调用 /open-artifact 写出 db/dash/meta.json 与 project/deck.json
    OA-->>User: 6. 在 http://127.0.0.1:<port>/a/<id> 打开可视化编辑器（含 Sources 数据溯源）
    User->>OA: 7. 手改第 2 页标题，并在第 4 页毛利率图表打点批注：“补充同比增速拆解”
    OA->>Pi: 8. 点击 "Send to agent"，通过 harness-kit 将批注精准送回当前会话
    Pi->>OA: 9. 增量更新纯文件并刷新预览，用户确认后一键导出 PPTX / PDF / XLSX
    User->>Dist: 10. 执行 "distill this session into a skill for omp with deepseek-v4.1-flash"
    Dist->>Dist: 11. 提取参考轨迹 -> 编写 SKILL.md -> 在干净 tmux 跑满 3 轮试验并修补首错点
    Dist-->>User: 12. 展示 Reference vs Student 并排对比报告，用户执行 accept 签收
    Dist->>Pi: 13. 将验收后的 SKILL.md 绑定至每周一 PiBot Routine，由开源小模型低成本自动执行
```

---

## ④ 📊 同类开源与商业云服务横向选型决策矩阵

以下矩阵从**核心定位、最适用业务场景、量化技术亮点、安全与数据主权、开源协议与月度 TCO** 六个维度，横向对比本轮四大开源组件与传统商业 SaaS 方案：

| 对比维度 | `toeverything/AFFiNE` (`+535 ★ today` `#12` · `★ 80.6K`) | `JimLiu/open-artifact` (`★ 834` · `#22` `64 ★/d`) | `w01fb0ss/PiBot` (`★ 759` · `#23` `84 ★/d`) | `sybil-solutions/skill-distill` (`★ 1,083` · `#17` `120 ★/d`) | 传统商业 SaaS 组合（Notion Business + Miro Enterprise + 全量旗舰模型 API） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **核心业务定位** | 开源隐私优先、本地优先的 **Notion + Miro 超融合知识库与无边界画布** | 跨 Agent / 跨模型的 **9 类本地纯文件可编辑交付物与批注回传协议** | 本地优先的**桌面 + Android 多 Agent 群聊协同战队与沙箱审批平台** | **Teacher-Student 会话蒸馏引擎**（将旗舰模型会话转化为开源小模型可复现技能） | 封闭云端文档/白板席位订阅 + 每次重复任务均全量消耗昂贵旗舰模型 Token |
| **最适用企业场景** | 架构设计脑图、产品 PRD、多视图项目表在同一画布混排与内网自托管协同 | 让 Claude Code / Codex / Cursor / Copilot 产出可手改、可批注、可导出 PPTX/XLSX 的业务交付物 | 跨角色（调研/开发/写作）桌面多 Bot 协作、浏览器操作、移动端远程审批与定时例程 | 将探索成功的复杂工程/分析会话固化为标准 `SKILL.md`，交由本地/低价开源模型批量复现 | 无内网数据驻留要求、不介意跨软件手工复制粘贴与高额 API 账单的常规团队 |
| **量化工程指标** | **`80,678` Stars**、文档+白板+表格超融合、基于 CRDT 本地落盘毫秒级响应 | 覆盖 **9 大交付物类型**、支持 PDF/PPTX/XLSX/MP4 导出、`@open-artifact/harness-kit` + `--stdio` 桥接 | 支持 **macOS / Win / Linux + Android**、内置 `@anthropic-ai/sandbox-runtime` 沙箱与全量审计日志 | 强制 **每版本 3 轮独立 `tmux` 盲测**、无头 Chromium 视觉/报错比对、严禁硬编码参考结果 | 文档与白板分离采购、Artifact 无法反向批注回本地 IDE、重复任务 Token 成本居高不下 |
| **数据主权与合规** | **极高**（Local-First 本地磁盘优先，支持企业完全自托管同步服务器） | **极高**（零云端账号、零上传，`127.0.0.1` 本地守护进程渲染，连接器逐项显式授权） | **极高**（零遥测，聊天与文件永不经官方服务器，支持私有化部署 Cloudflare Relay） | **极高**（原始日志隔离在 `.gitignore` 的 `runs/` 目录，产出的纯文本 `SKILL.md` 完全可审计） | **低–中**（核心知识库与业务数据存储在外部多租户 SaaS 云端） |
| **开源协议** | **开源（AFFiNE 社区版 / MIT & Apache-2.0 组件）** | **Apache-2.0** | **Apache-2.0** | **MIT** | 闭源专有商业合同（按活跃用户席位数与云端 API 调用量双重计费） |
| **40 人团队月均 TCO** | **$0 席位许可费**（自托管仅需极低对象存储与轻量同步容器开销） | **$0 许可费**（纯本地守护进程与本地文件存储） | **$0 许可费**（桌面与移动端开源免费，按需对接自有模型 Key 或本地 Ollama） | **$0 许可费**（一次性蒸馏后将日常任务推理成本降低 `70%–90%`） | **$9,000.00 / 月**（切换至上述 Path C 本地优先混合栈后降至 **$300.00 / 月**，净省 **-96.67%**） |

---

## ⑤ 🧪 应用落地定量收益 / TCO 对比与 7-Card 报告口径

为帮助企业数字化转型负责人、研发效能总监与 FinOps 团队评估投资回报，我们以 **40 人规模的企业知识工程、交互式交付物生产与多 Agent 运营团队**（全员维护架构白板与项目知识库、每月通过 Agent 生成并精修 160+ 份高管胶片/数据看板/交互文档、每天运行 80+ 次定时调研与报表自动化例程，综合人力工时成本按 `$100.00/小时` 计算）为基准，建立闭式（Closed-Form）月度 TCO 精算模型：

### 5.1 三种架构路径月度 TCO 闭式定量对比表（Provenance: `synthetic` · `independently_reproduced = false`）

| 成本构成项 | Path A：传统商业 SaaS 席位（Notion + Miro）+ 全量旗舰模型重复调用 + 手工改稿排版 | Path B：商业托管办公与云端 Agent 套件（M365 Copilot + Loop + Copilot Studio） | Path C：`AFFiNE` + `open-artifact` + `PiBot` + `skill-distill` 本地优先混合方案 | Path C 对比 Path A 净节省 |
| :--- | :--- | :--- | :--- | :--- |
| **软件席位订阅、旗舰模型重复推理与同步基础设施费** | **$4,800.00 / 月**<br/>（40 人 Notion Business + Miro Enterprise 双重席位费 + 日常例程全量烧旗舰模型 API） | **$2,650.00 / 月**<br/>（企业托管协作席位 + 云端工作流消息包） | **$85.00 / 月**<br/>（自托管 `AFFiNE` / `PiBot` Relay 轻量云资源 + `skill-distill` 蒸馏后开源小模型推理电费/API，`base_hardware_capex = not_measured`） | **-$4,715.00 / 月** (`-98.23%`) |
| **跨工具搬运、交付物手工返工与 SOP 编写人工工时** | **42.0 小时 / 月 × $100.00/h = $4,200.00 / 月**<br/>（白板与文档来回搬运 `10h` + 手工调整 Agent 静态产出格式 `18h` + 手写维护提示词 SOP `14h`） | **9.0 小时 / 月 × $100.00/h = $900.00 / 月**<br/>（云端连接器配置与模板维护） | **2.15 小时 / 月 × $100.00/h = $215.00 / 月**<br/>（`open-artifact` `"Send to agent"` 在线批注验收 + `skill-distill` 3 轮试验签收 `accept`） | **-$3,985.00 / 月** (`-94.88%`) |
| **月度总拥有成本（Total Monthly TCO）** | **$9,000.00 / 月** | **$3,550.00 / 月**（省 `-60.56%`） | **$300.00 / 月** | **-$8,700.00 / 月（净省 -96.67%）** |
| **核心业务与安全收益** | 知识分散在多套外部 SaaS；Agent 交付物修改费劲；每次例程都付高昂旗舰模型费 | 集成度较好，但缺乏本地桌面沙箱操控与跨模型纯文件交付物标准 | **100% 本地纯文件可控** + **9 类交付物浏览器批注直回会话** + **3 轮盲测蒸馏小模型降本** | **数据主权 + 交互体验 + 推理降本三赢** |

> **数据溯源与护栏声明（Guardrails）**：上述闭式 TCO 参数（`Path A = $4,800.00 + 42.0h × $100.00 = $9,000.00/月`，`Path C = $85.00 + 2.15h × $100.00 = $300.00/月`，净节省 `$8,700.00/月 [-96.67%]`）代表面向 40 人企业知识工程与多 Agent 运营团队的标准化架构评估模型（`provenance: synthetic`, `independently_reproduced: false`）；存量办公终端与内网服务器硬件折旧记为 `base_hardware_capex = not_measured`，Track B 黑马仓库单日增量记为 `track_b_stars_today = not_measured`，严禁将未测量值虚构为零。

---

## ⑥ 🛠️ 企业引入与架构评审 Checklist（Actionable Architecture Review Checklist）

在将 `toeverything/AFFiNE`、`JimLiu/open-artifact`、`w01fb0ss/PiBot` 与 `sybil-solutions/skill-distill` 部署至企业生产环境前，请逐项落实以下 10 条架构治理清单：

- [ ] **1. `AFFiNE` 本地优先工作区与私有同步服务备份策略**：部署企业内部自托管 `AFFiNE` 同步实例或配置本地 CRDT 数据目录的定时增量加密备份，确保无边界画布（Edgeless Canvas）与结构化文档资产既享受本地毫秒级响应，又具备企业级容灾恢复能力。
- [ ] **2. `open-artifact` 本地存储路径（项目内 vs `~/OpenArtifact`）规范化**：通过 `open-artifact config` 明确团队规范——凡属产品研发、架构设计与季度汇报的 9 类交付物（`project/deck.json`、`sheet/sheet.json`、`db/dash/meta.json` 等）一律保存在 Git 仓库子目录内随代码评审流转，个人临时草稿则存放在 `~/OpenArtifact`。
- [ ] **3. `open-artifact` 数据看板（`Data`）溯源审计（`Sources` 面板）**：在生成经营分析或财务看板时，强制要求 Agent 使用 `open-artifact` 的 `Data` 类型并在 `Sources` 面板中完整绑定底层 CSV/JSON 文件或只读 MCP 查询来源，禁止在 HTML 中硬编码无出处的业务数字。
- [ ] **4. `open-artifact` 动态页面模型与 MCP 连接器逐项白名单授权**：在 `Settings -> Models, permissions and connectors` 中关闭默认通配授权，仅对经过安全审查的只读业务查询开放页面级 MCP 调用权限。
- [ ] **5. `PiBot` 策略引擎与 `@anthropic-ai/sandbox-runtime` 强制启用**：在全员桌面端 `PiBot` 配置中强制开启 `@anthropic-ai/sandbox-runtime` 沙箱，限制各角色 Bot 仅能读写显式分配的工作文件夹（Working Folders），并开启 macOS 自动检查点（Automatic Checkpoints）或 Git 工作树快照以便一键回滚。
- [ ] **6. `PiBot` 外发连接审计与私有化 Relay 部署**：定期审查 `PiBot` 生成的外发连接与工具审批审计日志；若团队启用 Android 移动端远程审批或跨机 Headless Runner（`apps/runner`），必须将 `apps/relay` 部署在企业自有 Cloudflare 账号或内网网关下。
- [ ] **7. `skill-distill` 原始会话日志（`runs/`）防泄漏门禁**：在企业代码库根目录的 `.gitignore` 与预提交钩子（pre-commit hook）中强制拦截 `skill-distill/runs/` 目录，防止包含工程师本机路径与敏感上下文的原始会话日志被误提交至远端仓库。
- [ ] **8. `skill-distill` “三轮独立盲测（3 Trials）”与防硬编码审查**：在签收（`distill.py accept`）任何蒸馏产出的 `SKILL.md` 前，核查 `ledger` 记录确认 Student 模型已在关闭全局上下文的干净 `tmux` 环境中**连续 3 次试验全部通过**，且人工抽检 `SKILL.md` 不包含写死参考答案的作弊片段。
- [ ] **9. Web 交互类蒸馏任务的 `capture_web.py` 视觉与控制台零报错门禁**：针对生成前端页面或 `open-artifact` 交互页的蒸馏任务，必须启用 `capture_web.py`（Playwright 无头 Chromium）自动比对渲染截图并校验浏览器 Console 零未捕获异常。
- [ ] **10. 蒸馏技能向 `PiBot` 定时/文件夹例程（Routines）的闭环挂载**：将通过 `skill-distill` 验收的成熟 `SKILL.md` 注册进 `PiBot` 的 `packages/teams` 角色技能库，并将原本调用昂贵旗舰模型的周期性任务（如日报汇总、竞品监控、图表刷新）切换至绑定开源权重小模型的 `PiBot` Routine 自动运行。

# 逐帧等价验证跨引擎重建（`erkamyaman/rea-games`）、开源视频无痕去水印去硬字幕与 31 语种配音工作台（`xuliang2024/video-watermark-remover`）、跨领域隐藏规则与边界挖掘技能（`Cindyzhan1/domain-aware-product-research-skill`）与边讲边画费曼复述学习台（`Tasihi89/vibe-learning`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 2026-12-01 Night Round 12 / 累计第 956 轮）
> **覆盖项目**：[`erkamyaman/rea-games`](https://github.com/erkamyaman/rea-games)（`created: 2026-11-25`、`6d`、`★ 621`、`104 ★/d`、`130 forks`、`MIT`、JavaScript：由 `rust-anything` 作者开源的交互应用与游戏逆向行为规范（`GAME.md`）提取与跨引擎重建框架，支持将存量应用/游戏重建为 Web、Rust 或 Godot 引擎，并在 **9 款验证游戏、累计 `806,152` 次录制输入**上证明新旧版本**每一帧内部状态或 Draw Call 100% 完全一致**）· [`xuliang2024/video-watermark-remover`](https://github.com/xuliang2024/video-watermark-remover)（`created: 2026-11-24`、`7d`、`★ 569`、`81 ★/d`、`73 forks`、`Apache-2.0`、TypeScript/Python：**净影 CleanFrame** 开源 AI 视频无痕去水印、硬字幕擦除（Video Inpainting）与 **31 语种视频翻译配音烧录一体化工作台**，采用 FastAPI 0.115+ 与 React 18.3 架构，支持 `docker compose up -d` 私有化部署与 `Live` / `Local Mock` 双模式）· [`Cindyzhan1/domain-aware-product-research-skill`](https://github.com/Cindyzhan1/domain-aware-product-research-skill)（`created: 2026-11-19`、`12d`、`★ 396`、`33 ★/d`、`42 forks`、`MIT`：遵循 `agentskills.io` 规范的领域感知产品调研搭档，帮助进入陌生复杂行业（如期货交易、医疗信息、企业财务）的设计师、PM 与开发者挖掘“自己都不知道该问”的隐藏业务规则、依赖与异常边界，整合 Figma/FigJam/Miro 截图并生成交互式 **Research Explorer HTML**）· [`Tasihi89/vibe-learning`](https://github.com/Tasihi89/vibe-learning)（`created: 2026-11-18`、`13d`、`★ 344`、`26 ★/d`、`33 forks`、`MIT`、HTML/Node：运行在本机 `127.0.0.1:4178` 的交互式图解与费曼复述学习工作台，每个回答自动绘制分步翻页白板图、支持划词旁路追问，并提供独特的**“复述（Active Recall）”模式——把你复述的理解画成图与正确模型并排对比纠错**）
> **核心场景**：当企业推进存量交互软件跨引擎现代化、跨国多语种视频内容本地化、陌生垂直行业产品立项与复杂系统架构赋能时，往往面临四大痛点：**① 让 AI 把旧 Flash/Canvas/前端交互应用迁往新引擎（如 Rust/Godot/现代 Web），跑起来看似差不多，但物理碰撞或计分状态在第 500 帧早就偏了；② 企业培训视频、产品演示与短剧出海时，擦除原有硬字幕与角标再配 31 国语言动辄被商业 SaaS 按分钟高价收割，且原始素材不敢上传第三方；③ 架构师与产品经理切入新行业做方案时，漏掉大量行业隐性合规与异常分支；④ 团队学习复杂新架构时只看不练，以为看懂了文档，一上手画架构图就漏洞百出**。本文拆解如何将这四个项目组合为企业级生产力底座。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要将存量交互式应用、仿真器或小游戏跨语言/跨引擎迁移（如迁往 Web、Rust 或 Godot），且必须用数学级证据证明“新旧版本在数十万次输入下每一帧行为分毫不差”** ➔ 选 **[`erkamyaman/rea-games`](https://github.com/erkamyaman/rea-games)（`★ 621`，`104 ★/d`，`MIT`）**。
   - **通俗原理**：光靠肉眼试玩几秒钟根本发现不了边缘状态 Bug。`rea-games` 先把原程序的物理、状态机与随机数种子提炼成开放的 `GAME.md` 行为规范，重写出新引擎代码后，注入相同的随机种子与录制操作序列（已在 9 款游戏、`806,152` 个录制步上验证，如 `Blocks` 连续 `36` 局共 `104,208` 帧状态完全一致；若原程序状态私有，则像 `Canvas Bird` 一样直接比对全部 `1,140` 步底层 Draw Calls）。
2. **需要在企业内网私有化部署一套集“AI 视频无痕去水印、去硬编码字幕（Video Inpainting）与 31 语种多角色翻译配音压制”于一体的批量视频出海工作台** ➔ 选 **[`xuliang2024/video-watermark-remover`](https://github.com/xuliang2024/video-watermark-remover)（净影 CleanFrame，`★ 569`，`81 ★/d`，`Apache-2.0`）**。
   - **通俗原理**：传统 FFmpeg 只能打难看的马赛克模糊框。CleanFrame 通过 `docker compose up -d` 在企业内网拉起 FastAPI + React 全栈工作台，利用视频重绘算子无痕抹除画面里的硬字幕、Logo 与动态水印，并一站式完成 31 种语言的字幕翻译、音色克隆配音与新字幕烧录；开发阶段还支持零成本的 `Local Mock` 模式联调。
3. **需要在切入陌生复杂业务域（如跨境清结算、期货风控、临床医疗）做产品设计与架构立项前，系统性挖出“你甚至不知道自己不知道（Unknown Unknowns）”的业务规则与边缘异常场景** ➔ 选 **[`Cindyzhan1/domain-aware-product-research-skill`](https://github.com/Cindyzhan1/domain-aware-product-research-skill)（`★ 396`，`33 ★/d`，`MIT`）**。
   - **通俗原理**：普通桌面调研只能搜你已经知道的词。该技能从 **设计师（Designer）、产品经理（PM）、开发者（Developer）三个角色视角**出发，结合导入的 Figma/FigJam/Miro 截图与真实竞品 UI，自动推导隐藏的子功能、业务依赖、待验证问题清单，并生成一份可交互的 **Research Explorer HTML** 供全组评审。
4. **需要让团队工程师或架构师在本地电脑上通过“AI 边讲边画分步演进图 + 费曼主动复述对比画图”的方式，快速吃透复杂系统原理** ➔ 选 **[`Tasihi89/vibe-learning`](https://github.com/Tasihi89/vibe-learning)（`★ 344`，`26 ★/d`，`MIT`）**。
   - **通俗原理**：运行在本机 `127.0.0.1:4178`（零命令执行权限、仅读写各自项目目录），把晦涩概念变成一页页递进展开的白板图（每页只变一个节点并配大白话解释）；最绝的是它的**“复述”功能**：你用自己的话把原理复述一遍，AI 会把你脑子里的理解画成一张图，跟标准答案的图并排比对，一眼看清哪个环节理解错了，改对后直接收入本机「思维模型库」。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源四件套 vs 商业云端方案（外包重写交互系统 + 商业出海视频 SaaS [HeyGen/Rask AI] + 外部行业咨询公司 + 传统企业培训网课）怎么选？

- **四层高确定性迁移、视频本地化与领域认知栈（Path C）**：
  1. **陌生业务域三维边界挖掘层 ➔ `domain-aware-product-research-skill`**：输出覆盖 PM/设计/研发三视角的交互式 Research Explorer HTML。
  2. **复杂架构分步白板与费曼复述赋能层 ➔ `Tasihi89/vibe-learning`**：本机 `127.0.0.1:4178` 分步图解 + 主动复述图形化纠错。
  3. **存量交互系统 `GAME.md` 逐帧等价重建层 ➔ `erkamyaman/rea-games`**：基于 `806k+` 步录制回放证明跨引擎迁移 100% 行为等价。
  4. **内网自托管去硬字幕与 31 语种视频出海层 ➔ `xuliang2024/video-watermark-remover`**：FastAPI + React 容器化无痕擦除与多语种配音烧录。
- **何时选商业云端 SaaS？**
  - 若业务团队仅有零星几条非涉密短视频需要去水印或翻译，且不想配置云端算子凭证，直接使用官方提供的按量付费云端版（如 `erasevid.com`）即可。
  - **何时引入本轮开源四件套（Path C）？** 当企业需要**批量处理内部培训/短剧/产品视频且要求素材文件不出内网（CleanFrame 自托管）**、需要将**存量 Canvas/Web/桌面交互模块零误差迁往 Rust/Godot/现代 Web（`rea-games`）**、并在新业务立项与团队架构赋能中**消除领域盲区与假懂现象**时，Path C 可节省 **96.91%** 的商业视频按分钟计费、外部咨询与人工回归成本。

### Q2：如何将这四个项目嵌入企业研发与内容全球化流水线？

1. **新业务立项与团队快速赋能阶段（`domain-aware-product-research-skill` + `vibe-learning`）**：
   - 立项初期，架构师与 PM 运行 `domain-aware-product-research-skill` 导入现有竞品与 FigJam 草图，生成 Research Explorer HTML 锁定异常边界；研发成员通过本机 `vibe-learning` 学习核心领域状态机，并通过“费曼复述画图比对”完成上岗通关。
2. **存量交互模块跨引擎净室重建阶段（`rea-games`）**：
   - 将老旧交互模块抽象为 `GAME.md` 规范，锁定随机种子录制真实交互轨迹；Agent 编写新引擎（Rust / Web / Godot）代码后，在 CI 中自动跑完数万帧状态/Draw Call 比对，零误差后放行上线。
3. **全球化多语种视频宣发阶段（CleanFrame `video-watermark-remover`）**：
   - 在内网 Docker 部署 CleanFrame，先用 `Local Mock` 模式跑通业务系统集成联调，生产态接入火山引擎 LAS/TOS 批量完成原片硬字幕无痕擦除与 31 语种本地化配音。

### Q3：落地这套架构有哪些安全与合规红线？

- **架构师避坑红线**：
  1. **CleanFrame 去水印与翻译的版权合规红线**：企业部署 `xuliang2024/video-watermark-remover` 必须仅用于**企业自有版权视频或已获书面本地化发行授权的短剧/课程素材**（例如抹除内部母片硬编码中文字幕以压制英/日/西语字幕），严禁用于抹除第三方受版权保护视频的权利人标识。
  2. **`rea-games` 净室规范（`GAME.md`）与美术资产隔离**：使用 `erkamyaman/rea-games` 迁移软件时，应遵循其“只通过 `GAME.md` 行为规范重写逻辑并自行绘制全新美术资源”的净室工程原则，避免直接拷贝受第三方版权保护的私有贴图或商业精灵表。
  3. **`vibe-learning` 默认沙箱目录边界**：`Tasihi89/vibe-learning` 默认禁止执行任何 Shell 命令且仅能访问 `~/.vibe-learning/<project>/`；除非架构师明确授权读取指定本地代码仓用于代码讲解，否则应保持该最小权限边界。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 12 (R956) rea-games + video-watermark-remover + domain-aware-product-research-skill + vibe-learning Architecture](../../../assets/github-ai-radar-2026-12-01-r12-r956-reagames-cleanframe-domainresearch-vibelearning.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业跨引擎逐帧重建、视频无痕去字幕配音、领域边界挖掘与费曼学习选型"] --> B{"当前团队的核心交付场景是什么？"}
    B -- "零星几条非涉密视频临时去水印" --> C["选用按量付费云端 SaaS<br/>(EraseVid Cloud / 商业视频 SaaS)"]
    B -- "存量交互应用/仿真/游戏需迁往 Web/Rust/Godot 且要求逐帧 100% 等价" --> D["选用 erkamyaman/rea-games<br/>(MIT · ★621 · GAME.md 规范 + 80.6 万步录制状态/Draw Call 逐帧验证)"]
    B -- "内网批量擦除自有视频硬字幕/角标并完成 31 语种翻译配音" --> E["选用 xuliang2024/video-watermark-remover<br/>(Apache-2.0 · ★569 · FastAPI+React Docker 自托管 + Live/Mock 双模)"]
    B -- "切入陌生垂直行业需挖掘 PM/设计/研发三视角隐藏规则与边界" --> F["选用 Cindyzhan1/domain-aware-product-research-skill<br/>(MIT · ★396 · 整合 Figma/Miro + 生成交互式 Research Explorer HTML)"]
    B -- "团队学习复杂系统需分步白板图解与费曼主动复述对比纠错" --> G["选用 Tasihi89/vibe-learning<br/>(MIT · ★344 · 127.0.0.1:4178 递进白板图 + 划词追问 + 复述对比图)"]
```

### 3.2 企业端到端领域探索、架构赋能、跨引擎重建与多语种视频发布架构图

```mermaid
flowchart LR
    subgraph Domain_Explore["1. 三视角陌生领域边界挖掘层"]
        DPR["Cindyzhan1/domain-aware-product-research-skill (MIT)<br/>PM/设计/研发三视角 · Figma/Miro 聚合 · Research Explorer HTML"]
    end

    subgraph Visual_Learn["2. 分步白板与费曼复述赋能层"]
        DPR --> VBL["Tasihi89/vibe-learning (MIT · 127.0.0.1:4178)<br/>分步演进图解 · 划词旁路追问 · 主动复述思维模型比对"]
    end

    subgraph Frame_Rebuild["3. GAME.md 跨引擎逐帧等价重建层"]
        VBL --> REA["erkamyaman/rea-games (MIT)<br/>Web / Rust / Godot 重建 · 806,152 步状态与 Draw Call 逐帧验真"]
    end

    subgraph Video_Global["4. 内网去硬字幕与 31 语种配音层"]
        REA --> CLF["xuliang2024/video-watermark-remover (Apache-2.0)<br/>Docker 自托管 CleanFrame · 无痕擦除硬字幕 + 31 语种配音压制"]
    end
```

### 3.3 端到端领域边界挖掘、费曼复述通关、逐帧等价迁移与多语种视频本地化时序图

```mermaid
sequenceDiagram
    participant Team as 架构师 / 产品与研发团队
    participant Domain as domain-aware-product-research-skill
    participant Vibe as Tasihi89/vibe-learning (127.0.0.1:4178)
    participant Rea as erkamyaman/rea-games (GAME.md)
    participant Clean as CleanFrame (video-watermark-remover)

    Team->>Domain: 1. 输入新业务域简报与 Figma/Miro 截图，启动三视角未知边界挖掘
    Domain-->>Team: 2. 交付交互式 Research Explorer HTML，列出隐藏业务规则与异常场景
    Team->>Vibe: 3. 工程师在本地白板分步学习领域核心状态机并提交“费曼口头复述”
    Vibe-->>Team: 4. 将复述内容画成思维图与标准图并排比对，修正理解偏差后归档
    Team->>Rea: 5. 提炼存量交互系统为 GAME.md，生成新引擎代码并回放 10 万+ 帧录制输入
    Rea-->>Team: 6. 验证每一帧状态与 Draw Call 100% 匹配，签发等价迁移证明
    Team->>Clean: 7. 将母语演示视频送入内网 CleanFrame 容器，无痕擦除原硬字幕并压制 31 国语言配音
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `erkamyaman/rea-games` (`★ 621`) | `video-watermark-remover` (`★ 569`) | `domain-aware-product-research-skill` (`★ 396`) | `Tasihi89/vibe-learning` (`★ 344`) | 商业 SaaS 组合（HeyGen/Rask AI + 外部行业咨询 + 手工重写） | 盲写跨引擎移植 + FFmpeg 打码框 + 普通聊天问答 (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 基于 `GAME.md` 与 80.6 万步逐帧回放的跨引擎重建框架 | 开源自托管 AI 视频无痕去水印/去硬字幕与 31 语种配音工作台 | PM/设计/研发三视角陌生领域边界挖掘与 Explorer 生成技能 | 本机 `127.0.0.1:4178` 分步白板画图与费曼主动复述学习台 | 按分钟高价收费的云视频本地化与按天计费的行业咨询 | 肉眼抽查移植结果、破坏画面的模糊遮罩与浅层文字问答 |
| **差异化杀手锏** | **锁死随机种子逐帧核对内部状态或 Draw Call，证明 100% 等价** | **Apache-2.0 私有化部署素材不出内网，自带 Local Mock 联调模式** | **专门挖掘“不知道该问什么”的领域盲区，输出交互式 HTML 探索器** | **把用户复述画成图与正确模型对比，彻底消灭“假懂”** | 免本地 Docker 与算子配置 | 迁移后微操作手感全变；商业多语种视频按分钟付费极贵 |
| **适用场景** | 存量 Web/Canvas/交互仿真应用迁往 Rust/Godot/现代前端 | 企业培训视频、产品演示、短剧出海批量擦除原硬字幕并配 31 语种 | 切入金融、医疗、工业等复杂垂直行业的 Day-0 产品与架构调研 | 复杂分布式协议、业务状态机与代码库架构团队内部赋能 | 极少量公开宣传片临时翻译 | 一次性内部草稿视频 |
| **开源协议** | `MIT` | `Apache-2.0` | `MIT` | `MIT` | 商业闭源按分钟/按席位计费 | 内部散乱脚本 |
| **月度 TCO（40 人团队）** | **四件套合建仅 `$300.00/月`**（`$65.00` 容器/算子 + `2.35h` 维护） | 同左（Apache-2.0 自托管省去高昂 SaaS 席位溢价） | 同左（纯本地 Skill 生成离线 HTML） | 同左（复用个人 Claude Code 订阅零额外服务端费用） | 约 `$2,720.00/月`（按分钟多语种视频 SaaS + 咨询费） | **`$9,700.00/月`**（`$5,360.00` 视频 SaaS/咨询 + `43.4h` 手工回归与重剪） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 报告

> **📊 数据来源与闭式核算声明（Provenance & Closed-Form Schema）**：
> - **provenance**: `synthetic`（基于 40 人企业交互系统迁移、全球化视频本地化与产品架构调研团队月度工作负载模型：`independently_reproduced = false`；底层办公硬件采购基线 `base_hardware_capex = not_measured`；Track B 单日增量 `track_b_stars_today = not_measured`）。
> - **核算公式**：
>   - **Path A（采购按分钟高价计费的商业多语种视频擦除/配音 SaaS + 外部垂直行业 UX 咨询服务 + 工程师手工逐帧比对跨引擎重写 Bug、手工用 PR/AE 修补硬字幕遮罩与新成员慢速啃文档）**：月度商业视频 SaaS 与咨询分摊 **`$5,360.00`** + 跨引擎手工回归、视频精修与领域返工人工 **`43.4h × $100.00/h = $4,340.00`** = **`$9,700.00/月`**。
>   - **Path C（自建 `erkamyaman/rea-games` + `xuliang2024/video-watermark-remover` + `Cindyzhan1/domain-aware-product-research-skill` + `Tasihi89/vibe-learning` 闭环栈）**：内网 CleanFrame 容器与无头帧比对 Runner 算力分摊 **`$65.00`** + `GAME.md` 规范与 Research Explorer 模板维护人工 **`2.35h × $100.00/h = $235.00`** = **`$300.00/月`**。
>   - **净节省（Net Savings vs Path A）**：**`-$9,400.00/月`**（成本降低 **`96.91%`**）。

| 评估方案 | 视频本地化 SaaS / 领域咨询与算力成本 | 跨引擎回归、字幕擦除与领域返工人工（`$100/h`） | 月度总 TCO | 相对 Path A 净节省 | 核心架构交付收益 |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Path A：商业多语种视频 SaaS + 外部行业咨询 + 手工跨引擎试玩回归** | `$5,360.00` | `43.4h` (`$4,340.00`) | **`$9,700.00`** | Baseline | 商业视频翻译按分钟收费昂贵；手工试玩抓不到千帧后的状态漂移 |
| **Path B：裸提示词重写引擎 + FFmpeg 模糊遮罩 + 普通聊天脑暴** | `$1,330.00` | `18.7h` (`$1,870.00`) | **`$3,200.00`** | `-$6,500.00` (`-67.01%`) | 模糊框严重破坏视频观感；新领域立项频繁漏掉关键合规异常分支 |
| **Path C：`rea-games` + `CleanFrame` + `domain-research` + `vibe-learning`** | **`$65.00`** | **`2.35h` (`$235.00`)** | **`$300.00`** | **`-$9,400.00` (`-96.91%`)** | **80.6 万步逐帧等价迁移 + 31 语种无痕去字幕 + 三视角探索器 + 费曼白板** |

- 🔗 **关联 7-Card 4:5 视觉评测报告**：[`workshops/github-trending-radar/cards.html`](../cards.html) · [`cards.en.html`](../cards.en.html)

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **在跨引擎迁移项目中强制建立 `GAME.md` 与固定随机种子回放门禁**：使用 `erkamyaman/rea-games` 录制至少 1,000+ 步真实操作序列，要求新引擎实现 100% 通过逐帧状态或 Draw Call 断言。
- [ ] **内网容器化部署 CleanFrame 并绑定自有版权审核流程**：通过 `docker compose up -d` 部署 `xuliang2024/video-watermark-remover`，在 CI/测试环境开启 `Local Mock` 零成本联调，生产态仅允许处理自有或已获授权的母片。
- [ ] **新行业立项评审必交 Research Explorer HTML**：要求产品与架构团队在进入新垂直领域时运行 `domain-aware-product-research-skill`，从 PM、设计、研发三视角补齐异常边界与待验证问题表。
- [ ] **将 `vibe-learning` 费曼复述纳入核心架构上岗验收**：新成员在接手复杂核心模块前，通过本机 `127.0.0.1:4178` 完成分步图解学习并提交一次零逻辑偏差的“主动复述思维图”。

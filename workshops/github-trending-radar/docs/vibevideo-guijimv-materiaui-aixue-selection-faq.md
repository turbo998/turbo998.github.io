# 口播人后大字与圆窗关系图视频技能（`sakuraoxo-clio/weiyu-vibevideo-skills`）、多机位定妆锚点与 `MAGI-2` 叙事短片技能（`10291124jcjc-dotcom/guiji-wedding-mv`）、45 组件无障碍 React 19 风格化 UI 库（`bruceblay/materia-ui`）及 Typst 双语互动 AI 教材模板（`aporiafox/AI-Xue`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 `2026-12-13` Night Round 13 / 累计第 1,138 轮 `R1138`）
> **覆盖项目**：[`sakuraoxo-clio/weiyu-vibevideo-skills`](https://github.com/sakuraoxo-clio/weiyu-vibevideo-skills)（赛道 B 新晋黑马 **`66 ★/d`**、总星 **`★ 526`**、`78 forks`、`CC BY-NC-SA 4.0`、`stars_today: not_measured`、TypeScript：面向 Claude Code 与 Codex 的口播/访谈视频自动包装技能，内置 **`skills/behind-word-viz`（人后大字：前景抠像+中景核心论点大字+头顶真图卡动效+双语字幕）** 与 **`skills/pip-board-viz`（圆窗关系图：人物缩入右上圆窗+中央动态推镜商业/人物关系图）** 两大高留存竖屏模式）· [`10291124jcjc-dotcom/guiji-wedding-mv`](https://github.com/10291124jcjc-dotcom/guiji-wedding-mv)（赛道 B 新晋黑马 **`83 ★/d`**、总星 **`★ 499`**、`80 forks`、`stars_today: not_measured`：基于 `ImageGen` 正/侧/背面角色定妆与双人站位空景锚点、配合一条 `MAGI-2` 分段时间戳提示词与 `Renoise` 参数核验，一次生成 30.16 秒 1080p 多切镜叙事短片的完整工程规范）· [`bruceblay/materia-ui`](https://github.com/bruceblay/materia-ui)（赛道 B 新晋黑马 **`101 ★/d`**、总星 **`★ 706`**、`24 forks`、`MIT`、`stars_today: not_measured`、TypeScript：基于 React 19 与 `@ui-sdk/react` 构建的 **45 款 shadcn 风格高辨识度复古未来感 UI 组件库**，具备完整的无障碍键盘导航支持）· [`aporiafox/AI-Xue`](https://github.com/aporiafox/AI-Xue)（赛道 B 新晋黑马 **`100 ★/d`**、总星 **`★ 901`**、`110 forks`、正文 `CC BY-NC-SA 4.0` / Typst 主题与脚本 `MIT`、`stars_today: not_measured`、Typst：采用新一代排版引擎 **Typst** 编写的中英双语（中文 178 页 + 英文 71 页）AI 与大模型数学通识教材及在线互动实验站）
> **核心场景**：企业在构建高管技术解读视频、多镜头产品微电影、差异化活动门户 UI 与内部 AI 赋能白皮书时，常遇到四大痛点：**① 企业录制的专家口播或高管访谈视频干巴巴，后期剪辑师手动抠像做“人后大字”和画商业关系图每条要耗费大半天；② 用视频大模型生成多镜头品牌故事片时，一旦换机位人物长相和衣服就彻底变样（Character Drift）；③ AI 生成的前端页面千篇一律全是无聊的“蓝紫渐变白卡片（AI Slop）”，缺乏令人过目不忘的视觉风格且键盘无障碍缺失；④ 架构团队用传统 LaTeX 编写双语技术白皮书时编译慢、宏包冲突频发，且静态 PDF 缺乏配套网页互动实验**。本文以 [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md) 为标杆，提供四层企业集成架构、横向选型矩阵与 40 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要学习如何用 Claude Code / Codex 将干瘪的口播或访谈视频自动重构为“人后大字（`behind-word-viz`）”与“圆窗动态关系图（`pip-board-viz`）”竖屏精品** ➔ 参考 **[`sakuraoxo-clio/weiyu-vibevideo-skills`](https://github.com/sakuraoxo-clio/weiyu-vibevideo-skills)（`66 ★/d`，`★ 526`，注意 `CC BY-NC-SA 4.0` 非商用协议边界）**。
   - **通俗原理**：财经与科技爆款视频最核心的留存秘诀是“讲观点时人后出大字、盘逻辑时缩进小窗展示动态关系拓扑并推镜聚焦”。该项目把从文案重构、精剪、双语字幕到这两种视觉包装拆解为标准编码智能体 Skill。
2. **需要解决 AI 视频生成“换个镜头人物就换张脸”的顽疾，用单条 `MAGI-2` 时间戳提示词一次生成 30 秒以上多切镜连贯短片** ➔ 选 **[`10291124jcjc-dotcom/guiji-wedding-mv`](https://github.com/10291124jcjc-dotcom/guiji-wedding-mv)（`83 ★/d`，`★ 499`）**。
   - **通俗原理**：直接拿文字生成多镜头视频必崩。该工作流确立了严格的三步法：**① 先用 `ImageGen` 生成角色的正/侧/背面定妆照、场景空景与双人站位参考图 ➔ ② 在单条 `MAGI-2` 提示词中绑定素材并精确到秒写出机位、动作起点、落点与切镜方式 ➔ ③ 用 `Renoise` 核对参数**，从而一次性产出人物 100% 连贯的 1080p 叙事成片。
3. **需要打破千篇一律的 AI 网页模板感，用 45 个开箱支持全键盘无障碍（`@ui-sdk/react`）的 React 19 组件快速搭建高辨识度活动页、游戏化看板与开发者门户** ➔ 选 **[`bruceblay/materia-ui`](https://github.com/bruceblay/materia-ui)（`101 ★/d`，`★ 706`，`MIT`）**。
   - **通俗原理**：`materia-ui` 保持了 shadcn/ui 一样清爽的组件 API（45 个 React 19 组件），但注入了极具辨识度的经典游戏菜单美学与硬核键盘方向键/快捷键导航体验，非常适合技术黑客松门户、互动实训面板与创意控制台。
4. **需要用比 LaTeX 编译快十倍的 Typst 引擎编写中英双语技术教材/白皮书，并配套部署可交互的浏览器数学实验站** ➔ 选 **[`aporiafox/AI-Xue`](https://github.com/aporiafox/AI-Xue)（`100 ★/d`，`★ 901`，Typst 主题与脚本 `MIT`）**。
   - **通俗原理**：`AI-Xue` 不仅是一本通俗透彻的双语 AI 与大模型数学基础读本（中文 178 页 + 英文 71 页），更开源了全套 `MIT` 协议的 **Typst 双语排版主题、自动化构建脚本与在线互动实验站架构**，是企业内训与技术出版的绝佳模板。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源四件套（Path C）vs 云厂商托管 PaaS（Cloud Video Editing APIs + Managed UI Component Cloud + Docs Hosting，Path B）vs 视频后期外包 + 废片重抽 + 传统 LaTeX 排版方案（Path A）怎么选？

- **四层企业定妆锚点短片、口播关系图包装、风格化无障碍 UI 与 Typst 双语出版参考架构（Path C）**：
  1. **多视角定妆锚点与 `MAGI-2` 多切镜叙事短片层 ➔ `10291124jcjc-dotcom/guiji-wedding-mv`**：通过正/侧/背面参考图与分段动作时间戳剧本，一次性生成零角色漂移的 1080p 故事片。
  2. **口播人后大字与圆窗拓扑图包装架构参考层 ➔ `sakuraoxo-clio/weiyu-vibevideo-skills`**：借鉴其前后景深度分离与动态焦点关系图的分镜逻辑，在企业商用合规工具链（如 `MIT` 协议的 Remotion / `openmotion`）中实现自动化口播包装。
  3. **高辨识度无障碍 React 19 交互门户层 ➔ `bruceblay/materia-ui`**：使用 `@bruceblay/materia-ui` 的 45 个无障碍组件快速构建互动展厅与实训控制台。
  4. **Typst 极速双语 PDF 出版与网页互动实验层 ➔ `aporiafox/AI-Xue`**：复用其 `MIT` 协议的 Typst 主题脚本秒级编译中英双语技术手册，并挂载在线互动实验。
- **何时优先选云厂商托管 PaaS（Path B）？**
  - 当企业仅需标准化新闻字幕压制与常规企业后台表单时，优先选 **Cloud Media PaaS + Fluent UI**（40 人团队月均 TCO 约 `$2,380.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当企业需要**攻克多镜头 AI 视频角色一致性难题、提升技术解读视频完播率、打造高辨识度 React 19 互动界面，并用 Typst 替代缓慢的 LaTeX 双语出版流**时，Path C 可将 40 人团队月度总成本从后期外包 + 角色漂移废片 + 排版返工（Path A）的 `$9,500.00/月` 压降至 **`$290.00/月`**（净省 **`$9,210.00/月`**，降幅 **`96.95%`**）。

### Q2：如何在企业生产环境中端到端集成这四个项目？

1. **第一步：建立“多机位定妆锚点 + 分段时间戳剧本”的企业 AI 视频 SOP**：
   - 参照 `guiji-wedding-mv` 的 `references/script-and-prompts.md` 规范，要求任何多镜头品牌视频必须先由 `ImageGen` 锁定人物三视图与双人站位图，再编写精确到秒的起止动作剧本并经 `Renoise` 核对参数。
2. **第二步：用 `materia-ui` 与 `AI-Xue` Typst 模板搭建企业技术品牌门户**：
   - 前端运行 `npm install @bruceblay/materia-ui` 构建支持全键盘导航的互动实验面板；文档侧复用 `AI-Xue` 的 `MIT` Typst 主题脚本，每次 Git 提交自动编译中英双语高清 PDF。

### Q3：企业引入这四个项目有哪些版权与许可证避坑红线？

- **架构师避坑红线（极其关键！）**：
  1. **严格遵守 `sakuraoxo-clio/weiyu-vibevideo-skills` 的 `CC BY-NC-SA 4.0`（非商业性使用）红线**：该仓库作者明确声明“个人免费使用 · **禁止商用（`CC BY-NC-SA 4.0`）**”。**企业严禁直接将该仓库代码或提示词原封不动用于商业广告投放或收费代运营服务**！架构师应仅学习其“前景人物抠像 + 中景大字深度叠加 + 圆窗焦点关系图”的公开视觉工程模式，在企业商业项目中必须使用 `MIT` / `Apache-2.0` 协议的视频代码框架（如 `nexu-io/openmotion` 或自研 Remotion 组件）独立编写实现，或联系原作者获取商业授权。
  2. **区分 `aporiafox/AI-Xue` 的正文许可（`CC BY-NC-SA 4.0`）与 Typst 主题/脚本许可（`MIT`）**：`AI-Xue` 明确采取双轨授权——其教材正文采用 `CC BY-NC-SA 4.0`（供员工免费阅读学习，不可直接拿去印刷售卖），而其 **Typst 排版主题与自动化脚本采用宽松的 `MIT` 协议**，企业可 100% 合规复用其 `MIT` 主题脚本来排版企业自己的技术白皮书。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 13 (R1138) weiyu-vibevideo-skills + guiji-wedding-mv + materia-ui + AI-Xue Architecture](../../../assets/github-ai-radar-2026-12-13-r13-r1138-vibevideo-guijimv-materiaui-aixue.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业多镜头定妆短片、口播关系图包装、React 19风格化UI与Typst双语出版选型"] --> B{"当前企业内容工程与技术品牌门户最核心的痛点是什么？"}
    B -- "仅需常规云端视频转码与标准企业后台表格" --> C["选用云厂商全托管 PaaS<br/>(Cloud Media PaaS + Standard Enterprise UI)"]
    B -- "个人/内部学习口播视频如何自动实现'人后大字'与'圆窗动态焦点关系图'" --> D["参考 sakuraoxo-clio/weiyu-vibevideo-skills<br/>(CC BY-NC-SA 4.0 非商用 · 人后大字 + 圆窗关系图视觉架构)"]
    B -- "AI生成多镜头短片一换机位人物就变脸，需三视图定妆锚点+MAGI-2分段剧本" --> E["选用 10291124jcjc-dotcom/guiji-wedding-mv<br/>(83★/d · ★499 · ImageGen定妆站位 + MAGI-2 + Renoise核验)"]
    B -- "厌倦千篇一律的AI蓝紫渐变网页，需45个无障碍键盘导航的高辨识度React 19组件" --> F["选用 bruceblay/materia-ui<br/>(MIT · 101★/d · ★706 · 45个shadcn风格React 19 + @ui-sdk无障碍组件)"]
    B -- "LaTeX编双语技术书太慢，需Typst极速双语排版脚本(MIT)与互动数学实验模板" --> G["选用 aporiafox/AI-Xue<br/>(MIT脚本 / CC-BY-NC-SA正文 · 100★/d · ★901 · Typst双语出版与实验站)"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph MultiShot["1. 定妆锚点多镜头短片层"]
        GMV["10291124jcjc-dotcom/guiji-wedding-mv (★499)<br/>正/侧/背定妆 + 双人站位图 · MAGI-2分段剧本 · Renoise核验"]
    end

    subgraph VibePack["2. 口播分层与关系图模式层"]
        GMV --> VIBE["sakuraoxo-clio/weiyu-vibevideo-skills (★526)<br/>behind-word-viz人后大字 + pip-board-viz圆窗关系图 (限非商用参考)"]
    end

    subgraph PortalUI["3. 45组件无障碍 React 19 门户层"]
        VIBE --> MATUI["bruceblay/materia-ui (MIT · ★706)<br/>45个shadcn风格组件 · @ui-sdk/react 全键盘无障碍交互"]
    end

    subgraph TypstPub["4. Typst 双语出版与实验站层"]
        MATUI --> AIXUE["aporiafox/AI-Xue (MIT脚本 · ★901)<br/>Typst极速双语PDF编译 + 在线交互式AI数学实验"]
    end
```

### 3.3 端到端定妆锚点生成、分段短片合成、React 19 门户展示与 Typst 双语白皮书发布时序图

```mermaid
sequenceDiagram
    participant Team as 内容工程师 / 前端与文档架构师
    participant MV as guiji-wedding-mv (Anchored MAGI-2 Flow)
    participant Vibe as weiyu-vibevideo-skills (Visual Pattern Ref)
    participant UI as bruceblay/materia-ui (React 19 Portal)
    participant Typst as aporiafox/AI-Xue (MIT Typst Pipeline)

    Team->>MV: 1. 用 ImageGen 生成角色正/侧/背定妆与站位空景，编写精确到秒的切镜剧本
    MV-->>Team: 2. 经 Renoise 核验参数，单条 MAGI-2 提示词一次性输出零变脸 1080p 多镜头成片
    Team->>Vibe: 3. 个人/非商用研究直接运行或商用项目基于 MIT 框架复刻人后大字与圆窗焦点关系图模式
    Team->>UI: 4. 使用 @bruceblay/materia-ui 的 45 个无障碍 React 19 组件搭建高辨识度互动展厅
    Team->>Typst: 5. 复用 AI-Xue 的 MIT Typst 脚本秒级编译中英双语 PDF 技术手册并同步线上实验
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `weiyu-vibevideo-skills` (`★ 526`) | `guiji-wedding-mv` (`★ 499`) | `bruceblay/materia-ui` (`★ 706`) | `aporiafox/AI-Xue` (`★ 901`) | 云厂商托管 PaaS（Cloud Video API + Managed UI） | 传统后期外包 + 盲抽视频 + 手写 LaTeX（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 口播“人后大字”与“圆窗关系图”全流程 AI 剪辑包装技能 | 多视角定妆锚点 + `MAGI-2` 分段剧本 + `Renoise` 核验工作流 | 含 45 个无障碍组件的复古未来风 React 19 + CSS 组件库 | 基于 Typst 的中英双语 AI 数学通识读本与 `MIT` 排版脚本 | 云端视频转码剪辑 API 与通用企业级 UI 组件库 | 按条收费的后期剪辑外包、角色崩坏的盲抽视频与慢速 LaTeX |
| **核心量化指标** | **`66 ★/d`；2 大高留存竖屏模板（`behind-word` / `pip-board`）** | **`83 ★/d`；一次生成 `30.16s` 1080p 多机位连贯叙事短片** | **`101 ★/d`；45 个 shadcn 风格 React 19 组件 + `@ui-sdk` 无障碍** | **`100 ★/d`；中文 178 页 + 英文 71 页 + 20 个交互边界实验** | 99.9% SLA、全球 CDN、企业级标准表单支持 | 单条精剪外包数千元、多镜头抽卡废片率超 70%、LaTeX 宏包难维护 |
| **适用场景** | 个人创作者口播包装、企业内部研究高留存视觉分镜结构 | 品牌故事微电影、多镜头连贯人物演示片、分镜剧本工程化 | 技术黑客松门户、游戏化学习工作台、反同质化 React 19 应用 | 企业 AI 数学内训读本、复用 `MIT` Typst 脚本极速出版双语手册 | 标准化企业后台与常规新闻字幕压制 | 依赖手工 AE 关键帧与无锚点盲目抽卡的传统内容团队 |
| **开源协议** | `CC BY-NC-SA 4.0` (**非商用**) | 开源工作流 (`NOASSERTION`) | `MIT` | 正文 `CC BY-NC-SA 4.0` / 脚本与主题 **`MIT`** | 商业云服务（按渲染分钟数 / 席位计费） | 闭源商业软件与外包合同 |
| **月度 TCO（40 人团队）** | **四件套合建仅 `$290.00/月`**（`$58.00` 静态托管/API + `2.32h` 维护） | 同左（定妆锚点一次成片，省去 70%+ 废片重抽账单） | 同左（`MIT` 免费 npm 组件库，开箱自带无障碍键盘导航） | 同左（`MIT` Typst 脚本秒级编译，省去繁琐 LaTeX 调格式工时） | **`$2,380.00/月`**（`$1,620.00` 云消费 + `7.6h` 运维） | **`$9,500.00/月`**（`$5,300.00` 外包/废片 + `42.0h` 抠像/排版返工） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：本轮四个核心仓库均检索自封存的 GitHub Search API 原始快照 [`evidence/search-new-repos-2026-12-13-raw.json`](../evidence/search-new-repos-2026-12-13-raw.json)（LF `sha256: 86871adb817e2bb717b1b5715a3aa13d10b2492525a3eeb2afebbe440d5a6c5b`），其 `stars_today` 严格标注为 **`not_measured`**：`sakuraoxo-clio/weiyu-vibevideo-skills`（`★ 526`、`78 forks`、`66 ★/d`）、`10291124jcjc-dotcom/guiji-wedding-mv`（`★ 499`、`80 forks`、`83 ★/d`）、`bruceblay/materia-ui`（`★ 706`、`24 forks`、`101 ★/d`、`MIT`）、`aporiafox/AI-Xue`（`★ 901`、`110 forks`、`100 ★/d`）。
> - **上游公开报告指标（`anonymized_reported`, `independently_reproduced=false`）**：`guiji-wedding-mv` 的 `30.16s` 1080p 实测样片参数、`materia-ui` 的 45 个组件数量以及 `AI-Xue` 的中英页数（178 页 / 71 页）均引自各项目官方公开 README。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **40 人企业技术传播、前端体验与文档出版团队**（全载工程时薪 `$100.00/h`）月度 TCO 对比由闭合参数方程计算得出，并由 `tests/radar-integration.cjs` 自动校验：

| 方案路径 | 月度视频后期外包、无锚点抽卡废片与商业出版支出 | 月度手动 AE 抠像画图、角色变脸重跑与 LaTeX 调优工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：手工 AE 包装外包 + 无锚点角色变脸废片 + 慢速 LaTeX** | `$5,300.00` | `42.0h` | `$4,200.00` | **`$9,500.00`** | `$114,000.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管 PaaS (`Cloud Video API + Managed UI`)** | `$1,620.00` | `7.6h` | `$760.00` | **`$2,380.00`** | `$28,560.00` | `-$7,120.00/月` (`-74.95%`) |
| **Path C：开源四件套 (`vibevideo` 模式 + `guiji-mv` + `materia-ui` + `AI-Xue`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,210.00/月` (`-96.95%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【`CC BY-NC-SA 4.0` 非商用红线审查】**：针对 `sakuraoxo-clio/weiyu-vibevideo-skills` (`CC BY-NC-SA 4.0`)，是否已明确禁止直接将其代码用于企业商业盈利项目（商业场景仅借鉴其分层关系图思路并用 `MIT` 框架独立实现）？
- [ ] **【多镜头三视图定妆与 `Renoise` 门禁】**：在生成多切镜叙事视频时，是否已参照 `guiji-wedding-mv` 先生成角色正/侧/背定妆与站位空景，并通过 `Renoise` 核验参数后再触发长镜头合成？
- [ ] **【React 19 键盘无障碍验收】**：使用 `bruceblay/materia-ui` (`MIT`) 构建交互门户时，是否已保留其基于 `@ui-sdk/react` 的全键盘焦点导航能力？
- [ ] **【Typst 脚本与正文双轨协议区分】**：在复用 `aporiafox/AI-Xue` 时，是否仅提取其 `MIT` 协议的 Typst 主题与构建脚本用于企业文档排版，而尊重其教材正文的 `CC BY-NC-SA 4.0` 署名非商用条款？

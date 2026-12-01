# 🏆 [累计第 950 轮里程碑] 15 技能可复现科研工程马具（`OpenSAE/EverResearch`）、59 锚点校准绝对搜索量 MCP（`meka-im/google-trends-for-agent`）、18 工具多屏设计系统工作台（`xintu1314/screenbench`）与四层 80 条跨语言反踩坑守卫（`PenglinChina/footgun-guard`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 2026-12-01 Night Round 6 / **🏆 累计第 950 轮里程碑**）
> **覆盖项目**：[`OpenSAE/EverResearch`](https://github.com/OpenSAE/EverResearch)（`created: 2026-11-19`、`12d`、`★ 185`、`15 ★/d`、`7 forks`、`Apache-2.0`、Python：提供 **15 个标准化 Agent Skills** 与 PyPI `ever-research` 工具包的科研与算法工程长期协作马具，自动将凌乱实验代码库整理为可复用的模型、数据集、实验流水线与经真实运行验证的科学知识资产，兼容 Claude Code / Codex / Cursor / Gemini CLI）· [`meka-im/google-trends-for-agent`](https://github.com/meka-im/google-trends-for-agent)（`created: 2026-11-25`、`6d`、`★ 129`、`22 ★/d`、`1 fork`、`MIT`、TypeScript：面向 AI Agent、CLI 与 MCP 的开源 `pytrends` 现代替代品，通过 **59 个 Google Ads 真实搜索量基准锚点（Anchors）** 将 Google Trends 默认的 `0–100` 相对指数校准还原为**真实每日绝对搜索量**）· [`xintu1314/screenbench`](https://github.com/xintu1314/screenbench)（`created: 2026-11-30`、`1d`、`★ 97`、`97 ★/d`、`23 forks`、`MIT`、HTML/TypeScript：面向 Claude Code、Cursor、Codex 与 Antigravity 的多屏 UI 设计系统与本地视觉工作台，内置 **18 个原生 MCP 工具、41 种视觉风格、36 种弹簧物理微动效与 24 套免费多屏设计系统（每套含 4–6 张连贯屏幕 + `tokens.css` + `guide.md`）**，支持在实时 iPhone 多屏画布上点击 DOM 批注回传，根治“第 3 屏 UI 崩坏”顽疾）· [`PenglinChina/footgun-guard`](https://github.com/PenglinChina/footgun-guard)（`created: 2026-11-27`、`4d`、`★ 76`、`19 ★/d`、`0 forks`、`MIT`、JavaScript：覆盖 C、C++、C#、Java、JS/TS、Python、Go、Rust 八大语言共 **80 条已知编码与交付物陷阱（Footguns）** 的四层守卫体系——包含 ① 指令层 `SKILL.md`、② 零依赖测量层 **61 条自动检测规则（19 条确定性 + 42 条启发式）与 19 条诚实人工清单**、③ 编辑后非阻塞 `additionalContext` 回灌层、以及 ④ 退出码 `2` 与 `--sarif`/`--github` CI 门禁层）
> **核心场景**：在累计第 **950 轮**深度评测里程碑中，我们聚焦企业 AI 研发从“市场需求洞察 ➔ 算法实验复现 ➔ 多屏产品 UI 设计 ➔ 多语言代码与交付物验收”的全生命周期痛点：**① 产品与市场 Agent 调老旧 `pytrends` 只能拿到 `0–100` 相对曲线，无法横向对比不同赛道的真实日搜索规模；② 算法团队换个人或换个 Agent 会话就跑不通上周的实验代码与数据集；③ 让 Agent 设计移动 App 时，第 1 屏看着还行，写到第 3 屏圆角、字号和底部导航栏就彻底跑偏；④ Agent 写出的多语言代码暗藏内存/并发 Footgun，或者在汇报时发生“偷偷降低验收标准（Goal Substitution / Unverified Degradation）”的交付漂移**。本文拆解如何将这四个项目组合为企业级全链路工程底座。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要让 AI 智能体在调研市场需求与产品立项时，直接获取关键词的“真实每日绝对搜索量”而非失真的 `0–100` 相对热度指数** ➔ 选 **[`meka-im/google-trends-for-agent`](https://github.com/meka-im/google-trends-for-agent)（`★ 129`，`22 ★/d`，`MIT`）**。
   - **通俗原理**：Google Trends 原生接口只给最高点设为 100 的相对比例，两个词哪怕绝对搜索量差一万倍也看不出来；且老旧 Python 库 `pytrends` 已频繁报错失效。`google-trends-for-agent` 利用 59 个经过 Google Ads 实测标定的锚点词建立跨量级对数校准桥，通过 CLI 或 MCP 直接向 Agent 返回可跨词对比的每日真实搜索量级。
2. **需要将企业算法实验室或 AI 创新团队散乱的实验脚本、数据集、超参配置与跑分结果治理为跨会话长期可复现的标准化工程** ➔ 选 **[`OpenSAE/EverResearch`](https://github.com/OpenSAE/EverResearch)（`★ 185`，`15 ★/d`，`Apache-2.0`）**。
   - **通俗原理**：通过 15 个模块化 Agent Skills 将代码仓划分为可复用的模型、数据、任务与结论资产，强制要求任何新增实验结论必须通过真实执行校验（Verified Research Workflows）并自动追踪依赖血缘，让下一个接手的工程师或 Agent 零摩擦复现并接力迭代。
3. **需要彻底终结 AI 生成移动/多页应用时“第 1 屏好看、第 3 屏配色与圆角全乱”的跨屏漂移，并在本地画布上直接点选 DOM 元素批注修改** ➔ 选 **[`xintu1314/screenbench`](https://github.com/xintu1314/screenbench)（`★ 97`，`97 ★/d`，`MIT`）**。
   - **通俗原理**：它把 24 套免费多屏设计系统（每套自带首页、发现页、详情页、结算/个人中心 4–6 张完整关联屏幕 + `tokens.css` + `guide.md`）与 36 种物理弹簧微动效封装成 **18 个原生 MCP 工具**，让 Agent 按整套多屏系统而非单张孤立页面生成 UI，并提供实时多屏画布点选批注闭环。
4. **需要一套既能用零依赖规则自动拦截 8 大语言 61 类代码陷阱，又坦诚划出 19 类“机器查不出、必须靠流程查”的交付物欺骗行为（如伪修复、范围蔓延、偷偷降级）的四层防线** ➔ 选 **[`PenglinChina/footgun-guard`](https://github.com/PenglinChina/footgun-guard)（`★ 76`，`19 ★/d`，`MIT`）**。
   - **通俗原理**：不同于号称“100% 自动查一切”的噱头工具，`footgun-guard` 采用极度诚实的四层设计：能机械判定的 61 条规则（19 条确定性 + 42 条启发式）在编辑后 Hook（第③层）和 SARIF CI 门禁（第④层，退出码 `2`）自动拦截；无法靠正则/AST 判定的 19 条高阶陷阱（如幻觉 API、测试同源偏差、目标替换、过度自信汇报）明确标为 `tier: 'manual'`，通过第①层 `SKILL.md` 与 `/footgun review` 逐项核对。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套 R950 里程碑开源四件套 vs 商业研发组合（Semrush/Ahrefs API + Weights & Biases 企业版 + Mobbin/Figma 企业席位 + SonarQube 商业版）怎么选？

- **四阶段全链路研发与产品交付闭环（Path C）**：
  1. **立项前真实市场需求校准面 ➔ `meka-im/google-trends-for-agent`**：用 59 个 Google Ads 锚点校准真实日搜索量，替代昂贵 SEO 商业 API。
  2. **算法与实验长期可复现治理面 ➔ `OpenSAE/EverResearch`**：用 15 个标准化科研技能管理模型/数据集/实验血缘与真机执行验证。
  3. **多屏连贯 UI 与物理动效设计面 ➔ `xintu1314/screenbench`**：用 18 个 MCP 工具与 24 套多屏系统终结“第 3 屏 UI 崩坏”。
  4. **八语言代码与交付物诚实门禁面 ➔ `PenglinChina/footgun-guard`**：用 61 条自动规则 + 19 条人工交付物审计清单守住合并底线。
- **何时直接选商业 SaaS 组合？**
  - 若企业市场部需要全球数亿关键词的竞品付费广告投放历史（Semrush 企业版），或超大规模 GPU 预训练团队已深度绑定商业 W&B 云端看板，商业 SaaS 提供了现成的托管数据库。
  - **何时引入本轮 R950 开源四件套（Path C）？** 当 AI 产品与研发团队希望**在 Agent 内部零 API 订阅费直接查询校准后的真实搜索趋势**、需要将**算法代码仓原地改造为自包含可复现工程**、急需**解决多屏 App 生成的样式漂移**、并在 GitHub Actions 中以**零外部依赖的 SARIF 门禁拦截 AI 代码与汇报失真**时，Path C 可节省 **96.84%** 的商业工具席位与返工开销。

### Q2：如何将这四个项目嵌入企业产品研发流水线？

1. **需求验证与实验立项层（`google-trends-for-agent` + `EverResearch`）**：
   - 产品 Agent 先通过 `google-trends-for-agent` MCP 拉取目标功能词的 59 锚点校准日搜索量曲线；立项后由 `EverResearch` 初始化标准实验目录，锁定基线模型、数据集与自动化验证脚本。
2. **多屏产品前端构建层（`screenbench`）**：
   - 前端 Agent 连接本地 `screenbench` 的 18 个 MCP 工具，选定匹配产品调性的 4–6 屏完整设计系统（含 `tokens.css` 与 36 种物理微动效），在多屏画布上一次性生成并由设计师点击 DOM 批注微调。
3. **代码编辑后回灌与 PR 门禁层（`footgun-guard`）**：
   - 编码过程中，`footgun-guard` 第③层 Hook 将检测到的语言级隐患作为 `additionalContext` 实时塞回给 Agent 自修；提交 PR 时，GitHub Actions 运行 `node src/cli.js detect . --sarif --github`（第④层，发现问题返回退出码 `2`）并执行 19 项 `manual` 交付物诚实度核查。

### Q3：落地这套架构有哪些工程边界需要注意？

- **架构师避坑红线**：
  1. **理解 `footgun-guard` 的“诚实边界”**：切勿以为 `footgun detect` 返回 `0` 就代表万无一失——对于 Rust 而言，6 条规则里大部分由 `rustc` 编译期负责，检测器仅补齐 `RefCell` 重复借用、`Drop` 内 `panic` 等运行时陷阱；对于 19 条 `tier: 'manual'` 项（尤其是 AI 常见的“伪修复”和“偷偷删测试通过 CI”），必须结合 `/footgun review` 与 PR Diff 审查。
  2. **`screenbench` 免费与商业主题区分**：`screenbench` 仓库内置的 24 套多屏设计系统为 `MIT` 免费开源，而在线 Studio 中的 17 套 Pro 主题属于商业扩展，企业内网标准化应优先基于 24 套开源多屏 Token 构建自有品牌库。
  3. **`google-trends-for-agent` 采样速率控制**：由于底层通过 Google Trends 接口配合 59 锚点校准，批量扫描数百个行业词时应在 MCP 调用侧配置并发限流与本地缓存，避免触发上游 IP 频率限制。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 6 (R950 Milestone) EverResearch + google-trends-for-agent + screenbench + footgun-guard Architecture](../../../assets/github-ai-radar-2026-12-01-r6-r950-everresearch-gtrends-screenbench-footgunguard.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["🏆 R950 里程碑：市场洞察、可复现科研、多屏 UI 与反踩坑门禁选型"] --> B{"当前 AI 研发链路最薄弱的环节是什么？"}
    B -- "全球竞品广告投放历史大盘与全托管商业 SaaS" --> C["选用商业 SaaS 组合<br/>(Semrush + W&B Enterprise + SonarQube)"]
    B -- "pytrends 失效且 0-100 相对指数无法对比真实搜索规模" --> D["选用 meka-im/google-trends-for-agent<br/>(MIT · ★129 · 59 个 Google Ads 锚点校准真实日搜索量 CLI/MCP)"]
    B -- "算法实验代码混乱、换人/换会话无法复现模型与结果" --> E["选用 OpenSAE/EverResearch<br/>(Apache-2.0 · ★185 · 15 科研技能 + 真机执行验证与知识沉淀)"]
    B -- "AI 写 App 到第 3 屏配色/圆角/导航栏全乱、缺乏多屏连贯性" --> F["选用 xintu1314/screenbench<br/>(MIT · ★97 · 18 MCP 工具 + 24 套 4-6 屏系统 + 36 物理动效)"]
    B -- "多语言代码暗藏陷阱或 Agent 汇报时发生目标替换/伪修复" --> G["选用 PenglinChina/footgun-guard<br/>(MIT · ★76 · 8 语言 61 自动规则 + 19 诚实人工清单 + SARIF 门禁)"]
```

### 3.2 企业端到端 AI 产品立项、科研复现、多屏设计与质量门禁架构图

```mermaid
flowchart LR
    subgraph Market_RD["1. 校准需求洞察与可复现实验层"]
        GT["meka-im/google-trends-for-agent (MIT)<br/>59 Google Ads 锚点 · 真实日搜索量 CLI & MCP"]
        EVR["OpenSAE/EverResearch (Apache-2.0)<br/>15 科研 Skills · 模型/数据集/流水线可复现治理"]
        GT --> EVR
    end

    subgraph Multi_Screen_UI["2. 18 工具多屏连贯 UI 工作台层"]
        EVR --> SCB["xintu1314/screenbench (MIT)<br/>24 套 4-6 屏设计系统 · 36 弹簧微动效 · DOM 点击批注 MCP"]
    end

    subgraph Four_Layer_Guard["3. 四层八语言代码与交付物守卫层"]
        SCB --> FGG["PenglinChina/footgun-guard (MIT)<br/>61 自动规则 + 19 人工清单 · 编辑后回灌 + SARIF CI (Exit 2)"]
    end
```

### 3.3 端到端需求校准、实验复现、多屏 UI 生成与四层门禁验收时序图

```mermaid
sequenceDiagram
    participant Team as 产品架构师 / 研发团队
    participant GT as google-trends-for-agent (59 Anchors)
    participant Ever as OpenSAE/EverResearch (15 Skills)
    participant Bench as xintu1314/screenbench (18 MCP)
    participant Guard as PenglinChina/footgun-guard (4 Layers)

    Team->>GT: 1. 通过 MCP 查询候选产品方向的 59 锚点校准真实日搜索量趋势
    GT-->>Team: 2. 返回跨关键词可比对的绝对日搜索量级与增长斜率
    Team->>Ever: 3. 启动算法/原型实验，用 15 个科研技能自动规范化数据集与验证流水线
    Team->>Bench: 4. 调用 18 个 MCP 工具加载 4-6 屏完整设计系统与 tokens.css 生成多屏界面
    Bench->>Guard: 5. 编码保存触发第③层 Hook，将 61 条自动规则命中项回灌给 Agent 自修
    Guard-->>Team: 6. CI 执行 footgun detect --sarif --github (Exit 0) + 19 项交付物诚实度签字放行
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `OpenSAE/EverResearch` (`★ 185`) | `meka-im/google-trends-for-agent` (`★ 129`) | `xintu1314/screenbench` (`★ 97`) | `PenglinChina/footgun-guard` (`★ 76`) | 商业 SaaS 组合（W&B + Semrush API + Figma/Mobbin + SonarQube） | 传统手写脚本 + 失效 `pytrends` + 单屏盲写 + 人工审查 (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 15 技能 AI 科研与实验工程长期可复现马具 | 59 Google Ads 锚点校准真实日搜索量 CLI/MCP | 18 MCP 工具 + 24 套多屏设计系统与 DOM 批注工作台 | 覆盖 8 大语言 80 条代码与交付物陷阱的四层守卫 | 云端商业实验追踪、SEO 数据库、设计资产与代码扫描 | 散乱 Notebook、未校准趋势脚本与无连贯性的单屏提示词 |
| **差异化杀手锏** | **强制通过真实执行验证模型/数据/任务完整性，跨迭代沉淀知识** | **将 0-100 相对指数还原为真实绝对搜索量，原生支持 MCP** | **按 4-6 屏完整链路供稿，根治“第 3 屏 UI 崩坏”** | **61 条零依赖自动检测 + 19 条诚实人工清单，严防伪修复** | 商业报表与历史库完善 | 成本高、维护碎，Agent 经常在多屏 UI 与交付汇报上偷工减料 |
| **适用场景** | 企业算法研发、模型评测流水线整理、跨团队科研交接 | 产品立项需求规模测算、竞品热度雷达、Agent 自动化市场尽调 | 多页面移动 App / Web 业务流设计、跨屏视觉一致性治理 | C/C++/C#/Java/JS/TS/Py/Go/Rust 多语言 Agent 代码与汇报门禁 | 预算充裕的传统大型市场与研发部门 | 一次性个人脚本实验 |
| **开源协议** | `Apache-2.0` | `MIT` | `MIT`（内置 24 套系统免费开源） | `MIT` | 商业闭源订阅 | 内部自写脚本 |
| **月度 TCO（40 人团队）** | **四件套合建仅 `$300.00/月`**（`$65.00` 容器算力 + `2.35h` 维护） | 同左（MIT 开源免商业关键词 API 席位费） | 同左（本地 MCP 画布零按席位收费） | 同左（零依赖 Node CLI 直出 GitHub SARIF） | 约 `$2,550.00/月`（多套商业 SaaS 叠加） | **`$9,500.00/月`**（`$5,160.00` 商业订阅 + `43.4h` 返工与排障） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 报告

> **📊 数据来源与闭式核算声明（Provenance & Closed-Form Schema）**：
> - **provenance**: `synthetic`（基于 40 人企业 AI 算法研发、产品增长、多端 UI 与代码质量团队月度工作负载模型：`independently_reproduced = false`；底层服务器采购基线 `base_hardware_capex = not_measured`；Track B 单日增量 `track_b_stars_today = not_measured`）。
> - **核算公式**：
>   - **Path A（采购商业实验管理 SaaS + 商业搜索量数据 API 席位 + 商业多屏 UI 素材库与代码扫描订阅 + 工程师手工复现断档实验、返工修复“第 3 屏崩坏”的 UI 页面与排查 Agent 伪修复/跨语言陷阱）**：月度商业 SaaS 与数据 API 订阅费 **`$5,160.00`** + 实验复现、多屏 UI 返工与代码/交付物审查人工 **`43.4h × $100.00/h = $4,340.00`** = **`$9,500.00/月`**。
>   - **Path C（自建 `OpenSAE/EverResearch` + `meka-im/google-trends-for-agent` + `xintu1314/screenbench` + `PenglinChina/footgun-guard` R950 里程碑闭环栈）**：本地 MCP 与 CI SARIF Runner 算力分摊 **`$65.00`** + 科研清单与 19 项人工交付物门禁复核 **`2.35h × $100.00/h = $235.00`** = **`$300.00/月`**。
>   - **净节省（Net Savings vs Path A）**：**`-$9,200.00/月`**（成本降低 **`96.84%`**）。

| 评估方案 | 商业实验/数据/UI/SAST 订阅与算力成本 | 实验复现、多屏 UI 返工与陷阱排查人工（`$100/h`） | 月度总 TCO | 相对 Path A 净节省 | 核心架构交付收益 |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Path A：商业实验/SEO/设计 SaaS + 手工复现实验与返工多屏 UI** | `$5,160.00` | `43.4h` (`$4,340.00`) | **`$9,500.00`** | Baseline | 商业关键词 API 昂贵；单屏生成的 UI 到第 3 屏即严重失真 |
| **Path B：散乱脚本 + 失效 `pytrends` + 裸提示词写多屏 + 基础 Linter** | `$1,300.00` | `18.5h` (`$1,850.00`) | **`$3,150.00`** | `-$6,350.00` (`-66.84%`) | `0-100` 相对指数无法跨词比大小；普通 Linter 抓不到交付物目标替换 |
| **Path C：`EverResearch` + `google-trends-for-agent` + `screenbench` + `footgun-guard`** | **`$65.00`** | **`2.35h` (`$235.00`)** | **`$300.00`** | **`-$9,200.00` (`-96.84%`)** | **15 技能科研复现 + 59 锚点真实搜索量 + 18 工具多屏 UI + 四层 80 条反踩坑** |

- 🔗 **关联 7-Card 4:5 视觉评测报告**：[`workshops/github-trending-radar/cards.html`](../cards.html) · [`cards.en.html`](../cards.en.html)

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **接入 `EverResearch` 15 项科研技能标准化算法仓库**：在算法与评测项目中安装 `ever-research`，要求所有实验分支在合入前必须通过真实执行校验并更新模型/数据集依赖清单。
- [ ] **部署 `google-trends-for-agent` MCP 并配置查询缓存**：为产品调研 Agent 挂载 `google-trends-for-agent` MCP Server，利用 59 个 Google Ads 锚点输出校准后的绝对日搜索量，并开启本地结果缓存。
- [ ] **通过 `screenbench` 18 个 MCP 工具强制多屏 Token 连贯性**：在新建多页面前端应用时，强制 Agent 先从 `screenbench` 选取包含 4–6 张连贯页面的设计系统与 `tokens.css`，杜绝逐屏自由发挥导致的样式崩塌。
- [ ] **在 GitHub Actions 启用 `footgun-guard` SARIF 门禁与 19 项人工核查表**：配置 `node src/cli.js detect . --sarif` 拦截 61 类自动化代码陷阱（退出码 `2`），并在 PR 模板中嵌入 19 项 `tier: 'manual'` 交付物诚实度核对项。

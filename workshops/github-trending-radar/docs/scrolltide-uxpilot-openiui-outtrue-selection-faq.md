# 九套真实上线级滚动叙事网页与五点视口自检（`scrolltide/ai-studio-skill`）、UX Pilot 画布先行前端设计技能（`uxpilot-ai/frontend-design-skill`）、免组件目录 `DESIGN.md` 生成式 UI 引擎（`wzc520pyfm/open-intelligent-ui`）与 Oxlint 设计系统强约束规则集（`jakubkrehel/outtrue`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 2026-12-01 Night Round 3 / 累计第 947 轮）
> **覆盖项目**：[`scrolltide/ai-studio-skill`](https://github.com/scrolltide/ai-studio-skill)（`created: 2026-11-23`、`8d`、`★ 399`、`50 ★/d`、`63 forks`、`NOASSERTION`、JavaScript：内置 **9 套真实已上线 Scrolltide 滚动交互网页完整源码**——涵盖 481 帧滚动电影电商页、6 层视差探险站、WebGL 弹性人脸与 5 套电影级 Hero，配齐从 **317 个已发布站点实测提炼的 `house-style.md`**，并在桌面与手机视口的 **0%、25%、50%、75%、100% 五个滚动检查点自动截图与排查横向溢出/断链**）· [`uxpilot-ai/frontend-design-skill`](https://github.com/uxpilot-ai/frontend-design-skill)（`created: 2026-11-25`、`6d`、`★ 206`、`34 ★/d`、`6 forks`、`Apache-2.0`：UX Pilot 官方面向 Claude Code、Codex 与 Cursor 的“先画布设计、后栈内编码”技能，自动读取项目真实路由、配色、字体与文案，通过 `https://mcp.uxpilot.net/mcp` 在交互画布上生成可编辑界面并审计低对比度/裁切文字，再复用企业现有组件库落地代码）· [`wzc520pyfm/open-intelligent-ui`](https://github.com/wzc520pyfm/open-intelligent-ui)（`created: 2026-11-22`、`9d`、`★ 151`、`17 ★/d`、`0 forks`、`MIT`、TypeScript：无需预注册死板组件目录（Catalog-Free）的生成式 UI 运行时，基于 **UI SDK 的 55 个行为原语** 与 **`DESIGN.md`（`parseDesign` / `designToCss` 自动编译 CSS 变量）**，让大模型流式输出类 MDX 的 `IUI` 标记语言，实时渲染销售看板、工单工作台与可交互 SVG 机械图）· [`jakubkrehel/outtrue`](https://github.com/outtrue)（`created: 2026-11-24`、`7d`、`★ 149`、`21 ★/d`、`0 forks`、`MIT`、TypeScript：专为 React 与 Tailwind v4 打造的高速 **Oxlint（`>=1.92.0 <2`）设计系统防腐规则集**，精准拦截智能体乱写硬编码像素值 `design-system(no-raw-values)` 如 `mt-[16px]` ➔ 自动改为 `mt-4`，以及在基础组件外乱改圆角/配色的 `design-system(layout-only-classname)` 违规，每条报错直接给出修复指令供 Agent 同轮自愈）
> **核心场景**：企业在推进“AI 辅助前端开发与动态生成式 UI（Generative UI）”时，普遍遭遇四大工程瓶颈：**① 直接让大模型写品牌官网/发布会着陆页，出来的全是千篇一律的“上下堆叠卡片 + 渐变紫”塑料感网页，且手机端滚动经常横向溢出；② 编码 Agent 跳过视觉对齐直接改 React 代码，返工率极高；③ 生产应用引入 A2UI / OpenUI 等生成式 UI 时，每次新增业务视图都要前端工程师先预注册固定组件目录；④ Coding Agent 在业务页面里随手写满 `mt-[16px]`、`rounded-full` 等野生样式，短短两周就把企业苦労建立的 Design System 彻底冲垮**。本文拆解如何将这四个项目组合为企业级 **“画布先行原型 ➔ 真实滚动叙事母版 ➔ 免目录流式生成式 UI ➔ Oxlint 毫秒级设计系统门禁”** 全栈前端底座。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要打造具有强烈视觉记忆点的品牌发布会页、产品叙事官网（滚动电影、多层视差、自绘路径），且要求 AI 自动完成桌面与移动端全滚动行程验收** ➔ 选 **[`scrolltide/ai-studio-skill`](https://github.com/scrolltide/ai-studio-skill)（`★ 399`，`50 ★/d`）**。
   - **通俗原理**：光靠文字提示词描述不出高级动效。`scrolltide/ai-studio-skill` 直接把 9 套真实上线项目的字节级完整源码（如 481 帧序列帧电商页 `NAÏADE`、6 层视差站 `SELENE`）和基于 317 个项目实测的动效/排版参数放进 `library/`，先选最贴近的真实母版跑通，再替换品牌文案与配色，最后在桌面和手机端按 0/25/50/75/100% 五个滚动位置自动截图检查报错与横向滚动条。
2. **需要在 Claude Code / Cursor / Codex 动手写业务前端代码前，先基于项目真实文案与主题色在可视化画布上对齐多屏高保真设计稿** ➔ 选 **[`uxpilot-ai/frontend-design-skill`](https://github.com/uxpilot-ai/frontend-design-skill)（`★ 206`，`34 ★/d`，`Apache-2.0`）**。
   - **通俗原理**：先扫描代码仓里的真实路由、颜色 Token、字体和产品定位，征得人工同意后调用 UX Pilot MCP 生成在线可编辑画布；架构师与设计师在画布上挑中方案、自动修掉低对比度和文字截断后，Agent 再严格调用项目已有的 React/Vue 组件落盘代码。
3. **需要在企业智能客服工作台、BI 分析助手或内部运营后台中实时生成千人千面的动态交互界面，但不想被预定义的死板组件目录（Component Catalog）绑死** ➔ 选 **[`wzc520pyfm/open-intelligent-ui`](https://github.com/wzc520pyfm/open-intelligent-ui)（`★ 151`，`17 ★/d`，`MIT`）**。
   - **通俗原理**：传统生成式 UI（如 A2UI / OpenUI）把“交互行为”和“视觉长相”焊死在固定组件里，没注册过的界面就画不出来。`open-intelligent-ui` 把二者彻底解耦：底层由 UI SDK 提供 55 种标准交互行为，外层由 `DESIGN.md`（通过 `parseDesign` / `designToCss` 转为 CSS 变量）控制视觉规范，大模型直接流式输出类 MDX 的 `IUI` 标记语言，当场拼出带筛选器、可排序表格、详情抽屉甚至可拖动 SVG 齿轮组的定制工作台。
4. **需要防止 AI 编码智能体和初级开发者在业务代码里乱写 `mt-[16px]` 硬编码像素或随意覆盖 `<Button className="rounded-full">` 破坏企业设计系统** ➔ 选 **[`jakubkrehel/outtrue`](https://github.com/jakubkrehel/outtrue)（`★ 149`，`21 ★/d`，`MIT`）**。
   - **通俗原理**：基于极速 Rust Linter `Oxlint` 编写。它专门盯住 `src/components/ui` 里的设计系统原语：一旦发现外部调用 `<Button>` 时传了非布局类名（如改颜色、改圆角），立刻抛出 `design-system(layout-only-classname)` 并提示“只允许传 margin/flex/grid 定位类名，改样式请用组件变体 prop”；发现 `mt-[16px]` 则通过 `npx oxlint --fix` 自动改写为 Tailwind v4 标准刻度 `mt-4`。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源前端与生成式 UI 四件套 vs 商业 AI 建站/生成式 UI SaaS（v0.dev / Lovable / Bolt.new / Figma Make）怎么选？

- **四层企业级 AI 前端与生成式 UI 架构（Path C）**：
  1. **需求转画布共创层 ➔ `uxpilot-ai/frontend-design-skill`**：读取存量代码仓真实上下文，在 UX Pilot 画布完成多方案比选与无障碍对比度预检。
  2. **高冲击力品牌滚动叙事层 ➔ `scrolltide/ai-studio-skill`**：基于 9 套真实上线母版与 317 站实测规范交付电影级滚动交互网页，并执行 5 点双端视口验收。
  3. **运行时免目录动态生成式 UI 层 ➔ `wzc520pyfm/open-intelligent-ui`**：通过 `UI SDK` (55 行为) + `DESIGN.md` 流式渲染业务看板与数据交互工作台。
  4. **编译期 AST 设计系统强约束层 ➔ `jakubkrehel/outtrue`**：用 Oxlint 毫秒级拦截硬编码尺寸与组件样式污染，支持存量项目 Baseline 渐进治理。
- **何时直接用商业云端 SaaS（v0 / Lovable / Bolt）？**
  - 当业务部门需要从零搭建一个不依赖企业内部复杂微前端基座的独立营销小站或一次性黑客松原型时，商业云端沙箱即开即用。
  - **何时引入本轮开源四件套（Path C）？** 当企业需要在**已有存量大型 React / Tailwind v4 单体或 Monorepo 代码仓内迭代**、要求**生成的代码 100% 受企业自有 `DESIGN.md` 与 `@/components/ui` 设计系统强约束（零野生样式漂移）**、且需要在生产系统内**私有化流式渲染免目录动态工作台**时，Path C 可节省 **96.75%** 的外包创意制作费、商业席位费与人工样式清理工时。

### Q2：如何将这四个项目串联进企业前端研发与 CI/CD 流水线？

1. **设计系统定义与静态防线初始化（`DESIGN.md` + `outtrue`）**：
   - 将企业色彩、字体、圆角、间距与动效 Token 统一写入仓库根目录 `DESIGN.md`；安装 `oxlint` 与 `jakubkrehel/outtrue`，将 `settings["design-system"].primitives` 指向 `@/components/ui`，对存量老代码生成 Baseline，确保所有新增 PR 零违规。
2. **后台业务界面与前台品牌页双轨生成（`frontend-design-skill` + `ai-studio-skill`）**：
   - **常规业务功能页**：通过 `uxpilot-ai/frontend-design-skill` 提取仓库路由与文案生成 UX Pilot 画布，确认后自动落地为符合 `outtrue` 规范的组件代码。
   - **核心产品发布/叙事着陆页**：通过 `scrolltide/ai-studio-skill` 匹配 9 大真实母版，并在本地无头浏览器中跑完桌面/移动端 0%、25%、50%、75%、100% 五点截图与零报错自检。
3. **生产环境动态 Agent 界面流式渲染（`open-intelligent-ui`）**：
   - 在企业内部 AI 助手或客服工作台中嵌入 `wzc520pyfm/open-intelligent-ui`，直接读取同一份 `DESIGN.md` 编译 CSS 变量，让后台大模型根据实时业务数据流式生成带交互状态的 `IUI` 看板。

### Q3：落地这套前端架构有哪些许可证与工程红线？

- **架构师避坑红线**：
  1. **`scrolltide/ai-studio-skill` 许可证（`NOASSERTION`）与商业母版资产替换**：该仓库当前 GitHub API 许可证标识为 `NOASSERTION`，且其第 6 步明确要求在正式上线前将母版自带的演示字体、视频与品牌素材全部替换为企业自有合法授权资产（Handover Checklist）。
  2. **UX Pilot MCP 云端传输脱敏**：`uxpilot-ai/frontend-design-skill` 会向 `https://mcp.uxpilot.net/mcp` 发送基于代码仓提炼的设计 Brief，严禁将内部未公开的商业机密数据或私有 API 密钥写入设计 Brief，且必须开启每次运行前的人工 Credit 确认。
  3. **存量项目 `outtrue` 渐进式收紧**：首次在老项目运行 `npx oxlint --fix` 自动修复单一确定性替换（如 `16px` ➔ `mt-4`）后，将其余历史欠账记录进 Oxlint Baseline，避免一次性阻塞全部日常特性 PR。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 3 (R947) scrolltide + uxpilot + open-intelligent-ui + outtrue Architecture](../../../assets/github-ai-radar-2026-12-01-r3-r947-scrolltide-uxpilot-openiui-outtrue.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业 AI 前端研发、滚动叙事网页、动态生成式 UI 与设计系统治理选型"] --> B{"当前前端与 AI 应用团队的核心场景是什么？"}
    B -- "一次性独立原型、不依赖企业存量代码库与私有组件" --> C["选用商业云端生成式 SaaS<br/>(v0.dev / Lovable / Bolt.new)"]
    B -- "需要电影级滚动叙事官网/发布会页 + 0-100% 双端五点自动截图验收" --> D["选用 scrolltide/ai-studio-skill<br/>(★399 · 9 套真实上线母版源码 + 317 站实测规范 + 5 点视口自检)"]
    B -- "需要在改存量代码前先在交互画布对齐多屏 UI 并复用自有组件库" --> E["选用 uxpilot-ai/frontend-design-skill<br/>(Apache-2.0 · ★206 · 读取代码仓上下文 + UX Pilot MCP 画布转代码)"]
    B -- "需要在生产助手里实时流式生成动态工作台、拒绝死板预注册组件目录" --> F["选用 wzc520pyfm/open-intelligent-ui<br/>(MIT · ★151 · 55 个 UI SDK 行为原语 + DESIGN.md 免目录流式 IUI)"]
    B -- "需要防止 Agent 乱写 mt-[16px] 或圆角/颜色类名破坏 React/Tailwind v4 设计系统" --> G["选用 jakubkrehel/outtrue<br/>(MIT · ★149 · Oxlint 设计系统规则集 + 自动修复与 Agent 同轮自愈)"]
```

### 3.2 企业端到端 AI 前端工程与生成式 UI 生产集成架构图

```mermaid
flowchart LR
    subgraph Design_Brief["1. 画布先行与真实滚动母版层"]
        UXP["uxpilot-ai/frontend-design-skill (Apache-2.0)<br/>提取仓库路由/配色 · UX Pilot MCP 画布共创"]
        SCT["scrolltide/ai-studio-skill<br/>9 套上线级滚动源码 · 0/25/50/75/100% 双端视口 QA"]
    end

    subgraph Runtime_GenUI["2. 免目录流式生成式 UI 运行时层"]
        UXP --> OIU["wzc520pyfm/open-intelligent-ui (MIT)<br/>UI SDK 55 行为原语 + DESIGN.md CSS 变量编译 + IUI 流式渲染"]
        SCT --> OIU
    end

    subgraph AST_Guard["3. 编译期设计系统强约束门禁层"]
        OIU --> OUT["jakubkrehel/outtrue (MIT · Oxlint >=1.92)<br/>no-raw-values + layout-only-classname · npx oxlint --fix"]
    end
```

### 3.3 端到端画布对齐、代码生成、Oxlint 自愈与五点视口验收时序图

```mermaid
sequenceDiagram
    participant Dev as 前端架构师 / 产品设计师
    participant UXP as uxpilot-ai/frontend-design-skill (MCP)
    participant Agent as Coding Agent (Claude Code / Cursor / Codex)
    participant Outtrue as jakubkrehel/outtrue (Oxlint Gate)
    participant Scroll as scrolltide/ai-studio-skill (Viewport QA)

    Dev->>UXP: 1. 下达页面改版指令；技能自动扫描项目路由、DESIGN.md Token 与真实文案
    UXP-->>Dev: 2. 经人工确认 Credit 后在 UX Pilot 画布生成多套屏幕并修复低对比度问题
    Dev->>Agent: 3. 选定画布方案（或加载 Scrolltide 9 大滚动母版），开始生成 React + Tailwind v4 代码
    Agent->>Outtrue: 4. 触发 npx oxlint 检测出 mt-[16px] 与 <Button className="rounded-full"> 违规
    Outtrue-->>Agent: 5. 自动将 16px 改写为 mt-4，并返回精确报错指引 Agent 改用 Button variant 属性
    Agent->>Scroll: 6. 在桌面与手机视口执行 0%、25%、50%、75%、100% 五点滚动截图与控制台/横向溢出核验
    Scroll-->>Dev: 7. 输出零报错五点验收截图包与上线前素材替换清单 (Handover Report)
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `scrolltide/ai-studio-skill` (`★ 399`) | `uxpilot-ai/frontend-design-skill` (`★ 206`) | `wzc520pyfm/open-intelligent-ui` (`★ 151`) | `jakubkrehel/outtrue` (`★ 149`) | 商业云端生成式 UI 平台（v0.dev / Lovable / Bolt.new Teams） | 传统创意网页外包 + 商业原型 SaaS + 人工 Code Review (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 9 套真实上线滚动电影/视差源码与 5 点双端视口 QA 技能 | 读取代码仓上下文的 UX Pilot 画布先行设计与代码落地技能 | 基于 55 个 UI SDK 行为与 `DESIGN.md` 的免目录生成式 UI 引擎 | 面向 React 与 Tailwind v4 的 Oxlint 设计系统 AST 规则集 | 云端托管全栈原型与组件生成沙箱 | 按项目计费的外部创意代理商 + 人工逐行查 CSS |
| **差异化杀手锏** | **提供 481 帧滚动电影等字节级真源码 + 0-100% 五点滚动截图自检** | **先在可编辑画布对齐视觉与无障碍对比度，再复用存量组件写代码** | **解耦行为与外观，无需预注册组件即可流式生成复杂交互工作台** | **毫秒级拦截硬编码像素与组件样式污染，报错自带 Agent 修复方案** | 零本地配置，适合独立新项目快速起盘 | 视觉定制上限高，但排期动辄数周、难以融入日常敏捷迭代 |
| **适用场景** | 旗舰产品发布会页、3D/WebGL 滚动叙事官网、高转化营销着陆页 | 存量企业 Web/移动应用改版、跨角色视觉先行对齐 | 智能客服动态工单台、千人千面 BI 数据看板、交互式机理图 | 大型多人/多 Agent 协作的 React + Tailwind v4 企业级前端仓库 | 独立 PoC 演示站、早期创业团队 MVP | 年度大型品牌重塑外包工程 |
| **开源协议** | `NOASSERTION`（需替换演示素材） | `Apache-2.0` | `MIT` | `MIT` | 商业云服务（按席位与 Token 额度计费） | 闭源商业合同 |
| **月度 TCO（40 人团队）** | **四件套合建仅 `$312.00/月`**（`$72.00` MCP/CI 算力 + `2.4h` 维护） | 同左（按需可控调用画布 Credit） | 同左（纯前端 SDK 零额外商业授权费） | 同左（Rust Oxlint 极速本地/CI 校验） | 约 `$2,480.00/月`（40 人团队席位 + 高频重生成额度） | **`$9,600.00/月`**（`$5,280.00` 外包/SaaS 分摊 + `43.2h` 人工修样式与测视口） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 报告

> **📊 数据来源与闭式核算声明（Provenance & Closed-Form Schema）**：
> - **provenance**: `synthetic`（基于 40 人企业前端工程、设计系统与 AI 应用团队月度界面交付与治理工作负载模型：`independently_reproduced = false`；底层办公设备采购基线 `base_hardware_capex = not_measured`；Track B 单日增量 `track_b_stars_today = not_measured`）。
> - **核算公式**：
>   - **Path A（采购外部动效网页制作服务与商业原型 SaaS 全员坐席 + 前端工程师手工在多视口下排查滚动错位、手工清理 Agent 写出的硬编码像素/违规类名与维护死板生成式 UI 目录）**：月度外包分摊与商业设计 SaaS 订阅费 **`$5,280.00`** + 多端视口回归、设计系统样式清理与目录维护人工 **`43.2h × $100.00/h = $4,320.00`** = **`$9,600.00/月`**。
>   - **Path C（自建 `scrolltide/ai-studio-skill` + `uxpilot-ai/frontend-design-skill` + `wzc520pyfm/open-intelligent-ui` + `jakubkrehel/outtrue` 开源前端与生成式 UI 闭环栈）**：按需审批的 UX Pilot MCP 额度与无头浏览器截图 Runner 分摊 **`$72.00`** + `DESIGN.md` 与 Oxlint 规则基线维护人工 **`2.4h × $100.00/h = $240.00`** = **`$312.00/月`**。
>   - **净节省（Net Savings vs Path A）**：**`-$9,288.00/月`**（成本降低 **`96.75%`**）。

| 评估方案 | 外包制作 / 设计 SaaS 与 CI 算力成本 | 视口回归、样式清理与组件目录维护人工（`$100/h`） | 月度总 TCO | 相对 Path A 净节省 | 核心架构交付收益 |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Path A：外部动效外包 + 商业设计 SaaS 全员坐席 + 人工查视口与修样式** | `$5,280.00` | `43.2h` (`$4,320.00`) | **`$9,600.00`** | Baseline | 动效页外包周期长；Agent 随手写野生 Tailwind 类名快速腐化设计系统 |
| **Path B：裸 Prompt 盲写动效网页 + 慢速 ESLint 脚本 + 预注册死板组件目录** | `$1,340.00` | `19.0h` (`$1,900.00`) | **`$3,240.00`** | `-$6,360.00` (`-66.25%`) | 裸写滚动页充满 AI 塑料感且手机端易横向溢出；固定组件目录扩展极慢 |
| **Path C：`scrolltide` + `uxpilot-skill` + `open-intelligent-ui` + `outtrue` 闭环栈** | **`$72.00`** | **`2.4h` (`$240.00`)** | **`$312.00`** | **`-$9,288.00` (`-96.75%`)** | **9 套真源码滚动母版与 5 点 QA + 画布先行 + 免目录流式 IUI + Oxlint 自动纠偏** |

- 🔗 **关联 7-Card 4:5 视觉评测报告**：[`workshops/github-trending-radar/cards.html`](../cards.html) · [`cards.en.html`](../cards.en.html)

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **统一 `DESIGN.md` 视觉与动效单一事实源**：将企业品牌色、间距刻度、字体层级与动效曲线整理为仓库根目录 `DESIGN.md`，同时供 `wzc520pyfm/open-intelligent-ui` 运行时编译 CSS 变量与编码智能体读取。
- [ ] **配置 `jakubkrehel/outtrue` 锁定 `@/components/ui` 原语边界**：在 `oxlint` 配置中启用 `outtrue/configs/recommended.json`，对存量老代码生成 Baseline，强制所有新提交执行 `npx oxlint --fix` 消除硬编码像素与越界样式覆盖。
- [ ] **建立 UX Pilot 画布 Credit 审批与数据脱敏规范**：在使用 `uxpilot-ai/frontend-design-skill` 时保持默认的人工确认开关，确保发往画布的设计 Brief 仅包含公开 UI 结构与脱敏文案。
- [ ] **落实 `scrolltide/ai-studio-skill` 五点视口门禁与商业素材替换**：在交付滚动叙事页面前，必须通过桌面与移动端 0/25/50/75/100% 五个检查点的零溢出/零报错截图核验，并按 Handover 清单替换全部母版演示字体与媒体文件。

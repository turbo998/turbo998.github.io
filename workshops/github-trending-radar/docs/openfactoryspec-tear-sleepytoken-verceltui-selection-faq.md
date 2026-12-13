# Warp 声明式软件工厂规范（`warpdotdev/open-factory-spec`）、确定性并发与状态仿真测试引擎（`anomalyco/tear`）、夜间闲置 Token 额度自动构建器（`erkamyaman/sleepytoken`）及原生编译 TypeScript 终端 UI 框架（`vercel-labs/tui`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 `2026-12-13` Night Round 3 / 累计第 1,128 轮 `R1128`）
> **覆盖项目**：[`warpdotdev/open-factory-spec`](https://github.com/warpdotdev/open-factory-spec)（赛道 B 新晋黑马 **`296 ★/d`**、总星 **`★ 1,184`**、`78 forks`、`MIT`、`stars_today: not_measured`：由 Warp 团队开源的“软件工厂即代码（Software Factory as Code）”声明式标准规范 `OFS`，通过 `factory.yaml`、`stages/<name>.md`、`workers/foreman/worker.md` 与 `runners/<name>.yaml` 将分散在各开发者本机的智能体配置统一为受版本控制、带治理门禁与评测闭环的企业级软件工厂）· [`anomalyco/tear`](https://github.com/anomalyco/tear)（赛道 B 新晋黑马 **`571 ★/d`**、总星 **`★ 1,714`**、`46 forks`、`MIT`、`stars_today: not_measured`、TypeScript：由 Anomaly / OpenCode 团队开源的确定性仿真与基于模型的属性测试工具包，内置 `skills/tear/SKILL.md`，接管真实应用、Cloudflare Workers/Durable Objects 与真实 MySQL 的网络、时钟与异步调度器，在数千种并发乱序下精准揪出 AI 生成代码最易隐藏的 Check-Then-Act 竞态、丢更新与重复扣款漏洞）· [`erkamyaman/sleepytoken`](https://github.com/erkamyaman/sleepytoken)（赛道 B 新晋黑马 **`230 ★/d`**、总星 **`★ 1,150`**、`108 forks`、`MIT`、`stars_today: not_measured`、Rust：原生支持 macOS / Linux / Windows 的夜间闲置 Token 调度器，自动在每日配额清零前回收平均 **`~40%` 未使用完的订阅额度**，扫描工程师笔记与历史会话中的待办想法并驱动编码智能体在夜间自动完成原型构建）· [`vercel-labs/tui`](https://github.com/vercel-labs/tui)（赛道 B 新晋黑马 **`93 ★/d`**、总星 **`★ 837`**、`36 forks`、`Apache-2.0`、`stars_today: not_measured`、TypeScript：Vercel Labs 开源的高性能终端应用框架，让前端/全栈工程师用熟悉的 TypeScript 编写流式 Markdown 对话、延迟山脊图与分栏监控台，并通过 `scriptc` + `clang` 直接编译为原生二进制可执行文件 `npx tui build`）
> **核心场景**：当企业研发组织从“单兵试用 AI 编码插件”迈向“团队级 AI 软件工厂”时，普遍遇到四大工程瓶颈：**① 每个程序员自己配一套 Prompt 和 Hook，团队缺乏统一的智能体分工、沙箱 Runner 定义与合规治理规范；② 编码智能体写出的单线程 Happy-Path 测试全部通过，但一上高并发生产环境就爆出双花扣款、并发死锁与状态不一致；③ 企业为全员购买了包月 Coding Agent 订阅，但每天凌晨重置时有近 40% 的额度白白作废，而积压的技术债与内部小工具却没人有空写；④ 研发平台团队想用 TypeScript 写内部 Agent 运维终端（TUI），却受困于 Node.js/Electron 启动慢、分发难**。本文以 [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md) 为标杆，提供四层企业集成架构、横向选型矩阵与 45 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要将团队零散的个人 AI 编码配置升级为统一版本控制、角色分工明确（Foreman + Specialist Workers）的“企业软件工厂”** ➔ 选 **[`warpdotdev/open-factory-spec`](https://github.com/warpdotdev/open-factory-spec)（`296 ★/d`，`★ 1,184`，`MIT`）**。
   - **通俗原理**：每个员工本机一套 `.cursorrules` 就像手工作坊；`Open Factory Spec (OFS)` 提供了一套与底层基础设施解耦的声明式目录规范（`factory.yaml` 全局治理、`workers/foreman/` 工头总控与 Triage/Spec/Implement/Review 专职子智能体、`runners/` 跨 OS 沙箱定义、`automations/` 事件触发器），让全团队共用同一座可度量、可复现的软件工厂。
2. **需要揪出 AI 编码智能体最容易埋下的高并发竞态（Check-Then-Act）、分布式状态错乱与数据库乱序写入 Bug** ➔ 选 **[`anomalyco/tear`](https://github.com/anomalyco/tear)（`571 ★/d`，`★ 1,714`，`MIT`）**。
   - **通俗原理**：普通单元测试只跑一种固定的先后顺序，根本测不出“两个请求同时抢同一张优惠券”的并发漏洞。`tear` 直接把真实客户端、服务端、浏览器组件甚至真实 MySQL 放进确定性时间/网络/调度沙盒里，故意穷举成千上万种异步交错顺序，一旦违背业务不变量（Invariants）立即给出可 100% 确定性重放的最小复现序列。
3. **需要把团队每天凌晨白白过期作废的 ~40% 编码智能体包月订阅额度转化为夜间自动交付的技术债修复与原型项目** ➔ 选 **[`erkamyaman/sleepytoken`](https://github.com/erkamyaman/sleepytoken)（`230 ★/d`，`★ 1,150`，`MIT`）**。
   - **通俗原理**：企业花重金买的 Claude / Codex 包月额度在凌晨重置时往往还剩 40% 没用完。`sleepytoken` 在夜间自动唤醒，读取研发笔记与历史会话里的积压点子（Backlog Ideas），在受控分支上调度编码智能体把剩余额度变成可审阅的代码草稿与测试，把“沉没订阅费”变成真金白银的研发产出。
4. **需要让熟悉 TypeScript 的工程师快速构建零卡顿、可编译为单一原生可执行文件的内部智能体监控大盘与命令行工具** ➔ 选 **[`vercel-labs/tui`](https://github.com/vercel-labs/tui)（`93 ★/d`，`★ 837`，`Apache-2.0`）**。
   - **通俗原理**：想做像 Claude Code / OpenCode 一样丝滑的终端交互界面，以前往往要学 Rust（Ratatui）或 Go（BubbleTea）。`vercel-labs/tui` 允许直接用 TypeScript（Node.js 24+ ES Module）编写流式 Markdown、延迟图表与分栏预览，再通过 `npx tui build` 借助 `scriptc` 与 `clang` 编译成免运行时依赖的原生机器码可执行文件。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源四件套（Path C）vs 云厂商托管 PaaS（GitHub Actions Cloud Runners + Azure Load Testing + Managed Copilot Fleet，Path B）vs 手工作坊配置 + 额度作废 + 线上并发事故方案（Path A）怎么选？

- **四层企业声明式软件工厂、夜间闲置配额回收、确定性并发验真与原生终端交互参考架构（Path C）**：
  1. **软件工厂声明式架构与角色编排层 ➔ `warpdotdev/open-factory-spec`**：以 `factory.yaml` 统一定义仓库、治理规则、`foreman` 总控与 Triage/Spec/Implement/Review 专职 Worker 及 Linux/macOS/Windows 沙箱 Runner。
  2. **夜间剩余订阅配额自动化调度层 ➔ `erkamyaman/sleepytoken`**：对接工厂的 `automations/` 定时触发器，在每日配额重置窗口前自动认领低风险 Backlog 与原型任务，将 `~40%` 闲置 Token 转化为早间待审 PR。
  3. **高并发状态与协议确定性仿真验证层 ➔ `anomalyco/tear`**：在软件工厂的 `Review / Verify` 阶段自动加载 `skills/tear/SKILL.md`，对真实服务与 MySQL 执行数千次确定性并发乱序压测，拦截双花与状态漂移缺陷。
  4. **原生编译 TypeScript 终端可观测与交互层 ➔ `vercel-labs/tui`**：使用 `npx tui build` 构建平台团队专属的原生二进制终端控制台，实时查看软件工厂流水线、流式回答与请求延迟山脊图。
- **何时优先选云厂商托管 PaaS（Path B）？**
  - 当企业完全采用云端托管 GitHub Actions 与 Azure Load Testing，且不需要本地闲置订阅额度回收或自定义原生 TUI 工具链时，优先选 **GitHub Cloud Runners + Azure Load Testing**（45 人团队月均 TCO 约 `$2,450.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当企业希望**标准化全团队 Agent 软件工厂定义、榨干每一分包月 AI 订阅预算、在上线前彻底消灭高并发竞态 Bug，并用 TypeScript 构建原生速度的内部 CLI 工具**时，Path C 可将 45 人团队月度总成本从碎片化配置 + 额度浪费 + 线上并发故障返工（Path A）的 `$9,700.00/月` 压降至 **`$300.00/月`**（净省 **`$9,400.00/月`**，降幅 **`96.91%`**）。

### Q2：如何在企业生产环境中端到端集成这四个项目？

1. **第一步：按 `open-factory-spec` 规范初始化企业级 `my-factory/` 仓库**：
   - 编写 `factory.yaml`、`workers/foreman/worker.md` 与 `runners/*.yaml`，将团队的编码规范、审批门禁与沙箱环境收拢为唯一 Git 真值源。
2. **第二步：挂载 `sleepytoken` 夜间自动构建与 `tear` 确定性并发门禁**：
   - 配置 `sleepytoken` 在每日配额刷新前 2 小时扫描团队 Backlog 笔记并在独立 Git 分支启动构建；同时让验证 Worker 调用 `anomalyco/tear` 编写状态模型，在真实 MySQL 与服务进程上执行千次并发交错验证。
3. **第三步：用 `vercel-labs/tui` 打包并分发团队内部软件工厂控制台**：
   - 运行 `npx tui doctor` 检查本地编译链，用 TypeScript 开发软件工厂状态看板并通过 `npx tui build` 生成原生二进制分发给全员。

### Q3：企业引入这四个项目有哪些工程与治理避坑红线？

- **架构师避坑红线**：
  1. **严格限制 `erkamyaman/sleepytoken` 夜间无人值守任务的权限边界**：夜间自动运行的智能体由于没有人类实时盯屏，必须强制运行在 `open-factory-spec` 定义的隔离沙箱 Runner 与独立特性分支（Feature Branch）中，**严禁授予 `git push --force`、生产环境发布密钥或付费第三方 API 写入权限**。
  2. **在 `anomalyco/tear` 中外部付费接口必须替换为确定性替身（Stand-in）**：`tear` 鼓励直接驱动真实应用与真实 MySQL，但对外部 LLM API 或真实支付网关必须使用 `tear` 内置的确定性仿真替身，防止数千次并发乱序回放刷爆外部账单。
  3. **提前统一 `vercel-labs/tui` 的原生编译工具链**：`vercel-labs/tui` 依赖 Node.js 24+、`scriptc` 以及宿主机的 `clang` 和系统链接器，企业应在 CI 容器镜像中预装标准 LLVM/Clang 工具链并通过 `npx tui check` 执行类型与原生编译双重门禁。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 3 (R1128) open-factory-spec + tear + sleepytoken + vercel-labs/tui Architecture](../../../assets/github-ai-radar-2026-12-13-r3-r1128-openfactoryspec-tear-sleepytoken-verceltui.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业软件工厂规范、并发确定性测试、夜间闲置Token调度与原生TUI选型"] --> B{"当前企业研发组织规模化应用 AI 的首要痛点是什么？"}
    B -- "全云端CI流水线且仅需常规HTTP压测，无本地配额回收需求" --> C["选用云厂商全托管 PaaS<br/>(GitHub Cloud Runners + Azure Load Testing + Copilot Fleet)"]
    B -- "各开发者Agent配置各自为战，缺乏统一的工头编排、沙箱Runner与治理标准" --> D["选用 warpdotdev/open-factory-spec<br/>(MIT · 296★/d · ★1,184 · 声明式软件工厂规范 factory.yaml)"]
    B -- "AI写的代码单测全过但线上高并发频繁出现竞态、双花与分布式状态错乱" --> E["选用 anomalyco/tear<br/>(MIT · 571★/d · ★1,714 · 确定性并发调度与真实MySQL/应用属性测试)"]
    B -- "包月AI订阅每天凌晨重置时白白浪费40%额度，而积压点子与技术债无人处理" --> F["选用 erkamyaman/sleepytoken<br/>(MIT · 230★/d · ★1,150 · 夜间自动回收闲置Token构建Backlog项目)"]
    B -- "想用TypeScript快速开发内部Agent终端大盘并编译为免依赖原生可执行文件" --> G["选用 vercel-labs/tui<br/>(Apache-2.0 · 93★/d · ★837 · TypeScript + scriptc/clang 原生终端UI)"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph Spec["1. 声明式软件工厂定义层"]
        OFS["warpdotdev/open-factory-spec (MIT · ★1.1k)<br/>factory.yaml · foreman + specialist workers · runners/"]
    end

    subgraph NightRun["2. 夜间闲置配额自动调度层"]
        OFS --> SLEEP["erkamyaman/sleepytoken (MIT · ★1.1k)<br/>回收 ~40% 凌晨重置配额 · 扫描笔记自动构建独立分支"]
    end

    subgraph SimTest["3. 确定性高并发状态验真层"]
        SLEEP --> TEAR["anomalyco/tear (MIT · ★1.7k)<br/>确定性时钟/网络/调度 · 真实应用与MySQL千次乱序并发检验"]
    end

    subgraph NativeTUI["4. 原生 TypeScript 终端可观测层"]
        TEAR --> VTUI["vercel-labs/tui (Apache-2.0 · ★837)<br/>npx tui build 原生二进制 · 流式Markdown与延迟山脊图"]
    end
```

### 3.3 端到端软件工厂定义、夜间配额回收构建、确定性并发压测与原生 TUI 审阅时序图

```mermaid
sequenceDiagram
    participant Eng as 平台架构师 / 研发工程师
    participant OFS as warpdotdev/open-factory-spec (Factory Spec)
    participant Sleep as erkamyaman/sleepytoken (Overnight Scheduler)
    participant Tear as anomalyco/tear (Deterministic Tester)
    participant TUI as vercel-labs/tui (Native TS Console)

    Eng->>OFS: 1. 在版本库提交 factory.yaml、foreman 编排规则与隔离沙箱 runners/
    Sleep->>OFS: 2. 凌晨配额重置前自动唤醒，读取笔记 Backlog 并触发软件工厂沙箱 Worker
    OFS->>Tear: 3. 实现完成后加载 skills/tear/SKILL.md，对真实服务与 MySQL 运行千次并发乱序仿真
    Tear-->>OFS: 4. 捕获并修复 Check-Then-Act 竞态漏洞，确认业务不变量 100% 通过
    OFS-->>TUI: 5. 次日清晨工程师打开 npx tui build 编译的原生终端大盘，一键审阅夜间交付成果
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `warpdotdev/open-factory-spec` (`★ 1,184`) | `anomalyco/tear` (`★ 1,714`) | `erkamyaman/sleepytoken` (`★ 1,150`) | `vercel-labs/tui` (`★ 837`) | 云厂商托管 PaaS（GitHub Actions + Azure Load Testing） | 手工作坊配置 + 额度浪费 + 传统单线程测试（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | “软件工厂即代码”声明式多智能体与沙箱治理规范 (`OFS`) | 驱动真实应用与数据库的确定性并发仿真与属性测试引擎 | 自动回收凌晨作废 AI 订阅额度构建积压项目的原生调度器 | 通过 `scriptc`/`clang` 编译为原生机器码的 TypeScript 终端 UI 框架 | 云端全托管 CI/CD Runner 与分布式负载压测服务 | 个人零散 Prompt 配置、40% 订阅配额过期浪费、线上并发事故频发 |
| **核心量化指标** | **`296 ★/d`；统一 `factory.yaml` + Foreman/Worker/Runner 标准** | **`571 ★/d`；支持 TS/Rust/Swift + 真实 MySQL/Workers 并发乱序重放** | **`230 ★/d`；回收 `~40%` 闲置重置额度 + 三端原生二进制** | **`93 ★/d`；Node 24+ TS 源码一键 `npx tui build` 编译原生程序** | 99.9% 云端可用性、托管运行器弹性扩容 | 配额利用率不足 60%、并发竞态 Bug 极难在测试环境复现 |
| **适用场景** | 几十至数百人研发团队统一编码 Agent 工厂架构与合规护栏 | 支付、交易、库存、分布式状态机等高并发零容错系统验证 | 充分利用团队 Claude/Codex 包月剩余额度夜间清理技术债与 PoC | 快速开发高性能内部 Agent CLI、实时流式监控终端与开发者工具 | 标准云原生 CI/CD 与常规 HTTP 吞吐量压测场景 | 缺乏工程化标准与自动化验证的初级 AI 辅助开发团队 |
| **开源协议** | `MIT` | `MIT` | `MIT` | `Apache-2.0` | 商业云服务（按构建分钟数 / 虚拟用户小时计费） | 混合闭源订阅与手工脚本 |
| **月度 TCO（45 人团队）** | **四件套合建仅 `$300.00/月`**（`$60.00` 本地构建机/存储 + `2.40h` 维护） | 同左（`MIT` 本地确定性重放，省去高昂线上资损与排障工时） | 同左（零额外 API 费，白捡 `~40%` 原先作废的包月订阅产能） | 同左（`Apache-2.0` 原生编译，免除重型桌面端维护成本） | **`$2,450.00/月`**（`$1,680.00` 云消费 + `7.7h` 运维） | **`$9,700.00/月`**（`$5,400.00` 浪费配额/SaaS + `43.0h` 并发排障返工） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：本轮四个核心仓库均检索自封存的 GitHub Search API 原始快照 [`evidence/search-new-repos-2026-12-13-raw.json`](../evidence/search-new-repos-2026-12-13-raw.json)（LF `sha256: 86871adb817e2bb717b1b5715a3aa13d10b2492525a3eeb2afebbe440d5a6c5b`），其 `stars_today` 严格标注为 **`not_measured`**：`warpdotdev/open-factory-spec`（`★ 1,184`、`78 forks`、`296 ★/d`、`MIT`）、`anomalyco/tear`（`★ 1,714`、`46 forks`、`571 ★/d`、`MIT`）、`erkamyaman/sleepytoken`（`★ 1,150`、`108 forks`、`230 ★/d`、`MIT`）、`vercel-labs/tui`（`★ 837`、`36 forks`、`93 ★/d`、`Apache-2.0`）。
> - **上游公开报告指标（`anonymized_reported`, `independently_reproduced=false`）**：`erkamyaman/sleepytoken` 关于回收每日重置前约 `40%` 剩余额度的说明引自官方公开 README。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **45 人企业软件工厂与平台工程团队**（全载工程时薪 `$100.00/h`）月度 TCO 对比由闭合参数方程计算得出，并由 `tests/radar-integration.cjs` 自动校验：

| 方案路径 | 月度过期作废订阅配额与商业压测/编排 SaaS 支出 | 月度并发竞态线上故障排障与碎片化 Agent 配置维护工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：手工作坊 Agent 配置 + 40% 订阅额度过期 + 线上并发竞态返工** | `$5,400.00` | `43.0h` | `$4,300.00` | **`$9,700.00`** | `$116,400.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管 PaaS (`GitHub Cloud Runners + Azure Load Testing`)** | `$1,680.00` | `7.7h` | `$770.00` | **`$2,450.00`** | `$29,400.00` | `-$7,250.00/月` (`-74.74%`) |
| **Path C：开源四件套 (`open-factory-spec` + `tear` + `sleepytoken` + `tui`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,400.00/月` (`-96.91%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【软件工厂即代码标准化】**：是否已参照 `warpdotdev/open-factory-spec` 建立受 Git 管控的 `factory.yaml`、`workers/foreman/` 与隔离沙箱 `runners/`，替代分散的个人本地脚本？
- [ ] **【高并发确定性仿真门禁】**：对于涉及资金扣减、库存锁定或状态流转的模块，是否已在智能体中挂载 `anomalyco/tear` (`skills/tear/SKILL.md`) 执行确定性并发乱序验证？
- [ ] **【夜间配额回收沙箱隔离】**：`erkamyaman/sleepytoken` 夜间自动执行的任务是否已强制限定在独立特性分支与只读/受限容器中，严禁在无人值守时直接触发生产部署？
- [ ] **【原生终端编译工具链体检】**：在使用 `vercel-labs/tui` 构建内部 CLI 工具前，是否已通过 `npx tui doctor` 與 `npx tui check` 验证 Node.js 24+ 与 `clang` 编译链完整性？

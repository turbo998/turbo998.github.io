# 视频与代码双向互控技能（`op7418/guizang-magi2-skill`）、零 Token 复用 Codex 原生 macOS 操控引擎桥（`DASungta/codex-cu-bridge`）、一键受控 Android 手机智能体连接器（`Emirborovac/phone-connector-for-claude`）与五定律长期记忆整理技能（`Rick-newbit/memory-curator`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 2026-12-01 Night Round 10 / 累计第 954 轮）
> **覆盖项目**：[`op7418/guizang-magi2-skill`](https://github.com/op7418/guizang-magi2-skill)（`created: 2026-11-25`、`6d`、`★ 106`、`18 ★/d`、`5 forks`、`AGPL-3.0`、Python：打通 **Video-to-Code（几毛钱生成丝滑参考视频与透明底贴纸 ➔ 驱动 AI 写出一镜到底滚动交互官网与随滚动变速 BGM）** 与 **Code-to-Video（先用代码零成本写出精准到帧的 2D 动作预演灰盒 ➔ 喂给 LibTV MAGI-2 重绘为 1080P 水墨/手绘/3D 大片）** 的双向智能体技能，内置 MAGI-2 提示词优化规则与 Antigravity 版 LibTV MCP 一键修复脚本）· [`DASungta/codex-cu-bridge`](https://github.com/DASungta/codex-cu-bridge)（`created: 2026-11-25`、`6d`、`★ 86`、`14 ★/d`、`5 forks`、`MIT`、JavaScript：零 npm 依赖的 macOS CLI 与 MCP 桥接器 `v0.5.1`，通过 `codex app-server` 官方接口直接复用本机 OpenAI Codex 原生 **Sky Computer Use 引擎（`cua_repl` + `SkyComputerUseService`）**，让 Antigravity / Claude Code / Cursor / T3 Code 等 **零 Codex Token 消耗**调用常驻 JS REPL 批量操控 macOS 桌面，内置 Touch ID 加固白名单与状态栏粉点双链路回收）· [`Emirborovac/phone-connector-for-claude`](https://github.com/Emirborovac/phone-connector-for-claude)（`created: 2026-11-27`、`4d`、`★ 89`、`22 ★/d`、`2 forks`、`MIT`、Python：跨 Windows / macOS / Linux 一条指令为 Claude Code 配发自带 Play Store 的本地 Android 模拟器或通过 USB/Wi-Fi 连接真机，登录一次即可让 Agent 代管移动端 App 收件箱与社媒互动，且**任何以你名义发出的消息必须先经人工确认**）· [`Rick-newbit/memory-curator`](https://github.com/Rick-newbit/memory-curator)（`created: 2026-11-28`、`3d`、`★ 91`、`30 ★/d`、`15 forks`、`MIT`：长期记忆整理技能，通过 **五条铁律**——① 时间戳+一句话原子格式、② 先记流水账再批量归类、③ 按未来七大使用场景分类、④ 旧记忆打“已过时”标签留痕绝不静默覆盖、⑤ 删除必须经主人确认——彻底根治 AI 助手记忆越攒越乱、把过期旧规矩当现行指令的顽疾）
> **核心场景**：在构建跨桌面、移动端与多模态内容生产的企业全能 Agent 时，架构师常面临四个成本与可靠性黑洞：**① 写动作短片靠反复抽卡调不出“第 3 秒精准弹反顿帧”，写交互官网纯靠 CSS 画不出丝滑流体转场；② 在 macOS 上跑视觉 Computer Use 每步截全屏发给云端大模型，既慢又疯狂烧 Token；③ 许多移动专属 App 没有 Web 端或 API，买云手机群控按小时计费太贵且容易触发异地风控；④ Agent 运行一个月后，记忆文件里塞满互相冲突的旧配置与已完成待办，导致新会话频频犯糊涂**。本文拆解如何将这四个项目组合为企业级闭环方案。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要用极低成本（约 `0.05 元/秒`）实现“视频辅助写一镜到底交互官网（Video-to-Code）”与“代码灰盒精准控制 AI 视频每一帧动作（Code-to-Video）”** ➔ 选 **[`op7418/guizang-magi2-skill`](https://github.com/op7418/guizang-magi2-skill)（`★ 106`，`18 ★/d`，`AGPL-3.0`）**。
   - **通俗原理**：让 AI 凭空写 CSS 转场很生硬，让视频模型凭文字卡准第 3 秒动作也很难。`guizang-magi2-skill` 把两边优势互补：做官网时先调 MAGI-2 生成几毛钱的丝滑转场视频再由代码封装成滚动交互网页；做复杂动作片时先让代码零成本生成 2D 动作灰盒（随时改代码调走位和顿帧），再喂给 MAGI-2 一次性渲染成水墨或 3D 成片。
2. **需要在 macOS 上让 Claude Code、Cursor、Antigravity 或 T3 Code 零额外 Token 成本复用 OpenAI Codex 桌面端内置的高性能 `SkyComputerUseService` 引擎** ➔ 选 **[`DASungta/codex-cu-bridge`](https://github.com/DASungta/codex-cu-bridge)（`★ 86`，`14 ★/d`，`MIT`）**。
   - **通俗原理**：Codex 桌面版在 macOS 上自带极快的 `cua_repl` 常驻 JS REPL（能在单次调用里完成读取无障碍树、Retina 截图与多步点击），但默认只给 Codex 自己用。`codex-cu-bridge`（零依赖、18 项单测全通）通过本机 `codex app-server` 公开接口将其包装成通用 CLI 与 MCP，不耗一颗 Codex Token，还加上了 Touch ID 敏感操作白名单与状态栏录屏粉点自动回收。
3. **需要在 Windows / macOS / Linux 电脑上一条命令给 Claude 配一台本机 Android 手机（或连真机），在人工审批门禁下代管移动端专属 App** ➔ 选 **[`Emirborovac/phone-connector-for-claude`](https://github.com/Emirborovac/phone-connector-for-claude)（`★ 89`，`22 ★/d`，`MIT`）**。
   - **通俗原理**：说一句“set up my Claude phone”，插件自动在本地拉起带 Play Store 与桌面图标的 Android 模拟器（或一步步引导连接 USB/Wi-Fi 真机）；你手动登录一次邮件、日历或社媒 App 后，Claude 即可代为整理收件箱、起草回复，并在真正点击发送或发布前强制停下征得你同意。
4. **需要给长期运行的 AI 助手立下五条记忆整理规矩，防止过期事实污染上下文或重要历史被静默删改** ➔ 选 **[`Rick-newbit/memory-curator`](https://github.com/Rick-newbit/memory-curator)（`★ 91`，`30 ★/d`，`MIT`）**。
   - **通俗原理**：把杂乱无章的 `MEMORY.md` 规范为“时间戳 + 一句话原子事实”，按“下次在什么场景用到”归入七大类（用户/规矩/方法/信息/事项/决策/收藏）；配合专门的《失效判断逻辑.md》，凡是被新事实推翻的旧记录一律打上“已过时”标记并注明现行说法（绝不无声抹除），任何物理删除必须先列清单等人类点头。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源四件套 vs 商业云端方案（高价视频大模型盲抽 + 按步计费纯视觉 CUA API + 商业云手机矩阵 + 商业向量记忆 SaaS）怎么选？

- **四层多模态控制、双端 CUA 与记忆治理栈（Path C）**：
  1. **视频与代码双向互控层 ➔ `op7418/guizang-magi2-skill`**：Code-to-Video 灰盒锁死动作帧率，Video-to-Code 打造一镜到底交互官网。
  2. **macOS 零 Token 原生 CUA 桥接层 ➔ `DASungta/codex-cu-bridge`**：复用 `cua_repl` 常驻 JS REPL + Touch ID 门禁操控桌面应用。
  3. **跨平台 Android 手机受控连接层 ➔ `Emirborovac/phone-connector-for-claude`**：本机模拟器/真机代管移动 App，外发动作强制人工确认。
  4. **非破坏性长期记忆整理层 ➔ `Rick-newbit/memory-curator`**：五定律 + 七分类 + 失效留痕机制保持跨月会话清醒。
- **何时直接选商业云端方案？**
  - 若企业需要在云端无头服务器集群上并发运行数百台 Android 实例做大规模兼容性压测，商业 **AWS Device Farm / BrowserStack App Automate** 更适合弹性扩容。
  - **何时引入本轮开源四件套（Path C）？** 当团队希望**把多模态视频抽卡废片率降到最低（用代码灰盒精准控帧）**、在 **macOS 开发机上零额外 Token 享受毫秒级 `cua_repl` 桌面自动化**、在**本机安全代管个人/企业移动 App（不把账号密码交上第三方云手机）**、并让 **Agent 长期记忆具备完整可追溯变更历史**时，Path C 可节省 **96.84%** 的云手机、视觉 Token 与废片重抽成本。

### Q2：如何将这四个项目嵌入企业智能体工作台？

1. **多模态产品宣发与官网构建流（`guizang-magi2-skill`）**：
   - 先由编码 Agent 生成 2D Canvas/SVG 动作灰盒预演视频，微调每一帧位移与顿帧后调用 LibTV MAGI-2 MCP 渲染高清视频；再将生成的视频切片嵌入滚动监听网页，实现零模板感的一镜到底交互官网。
2. **macOS 桌面与 Android 移动双端协同流（`codex-cu-bridge` + `phone-connector-for-claude`）**：
   - 桌面端：Agent 通过 `codex-cu-bridge` 的 MCP 接口将多步 macOS 应用操作合并进单次 `cua_repl` JS 脚本执行，敏感应用由 Touch ID 白名单放行。
   - 移动端：Agent 通过 `phone-connector-for-claude` 读取本机 Android 模拟器或 USB 真机内的移动专属应用消息，生成草稿后交由人类确认发送。
3. **周期性记忆洗消与归档流（`memory-curator`）**：
   - 日常会话只管按“时间戳 + 一句话事实”追加流水账；每周或每次大版本迭代后触发 `memory-curator`，按七大未来检索场景归类、为过期配置打上 `[已过时]` 演进指针，并生成待删清单供架构师审批。

### Q3：落地这套架构有哪些安全与合规红线？

- **架构师避坑红线**：
  1. **`guizang-magi2-skill` 的 `AGPL-3.0` 许可证边界**：该技能仓库采用 `AGPL-3.0` 协议，企业可将其作为内部研发与创意团队的本地 Agent Skill 使用，但切勿将其核心脚本修改后封装为对外收费的闭源 SaaS 服务。
  2. **`codex-cu-bridge` 的 Touch ID 白名单与状态栏回收**：在企业 macOS 终端部署 `codex-cu-bridge` 时，必须启用其内置的 Touch ID 硬件鉴权白名单，禁止 Agent 静默操控终端密钥库或系统设置，并保持状态栏粉点回收机制开启以确保录屏状态透明。
  3. **`phone-connector-for-claude` 外发动作零自动放行**：连接登录了真实企业账号的 Android 设备时，必须锁死“先展示草稿、人类确认后才允许点击发送/发布”的铁律，防止 Agent 误发对外商务消息。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 10 (R954) guizang-magi2-skill + codex-cu-bridge + phone-connector-for-claude + memory-curator Architecture](../../../assets/github-ai-radar-2026-12-01-r10-r954-magi2-codexcubridge-phoneconnector-memorycurator.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业视频↔代码互控、macOS/Android 双端 CUA 与长期记忆治理选型"] --> B{"当前智能体落地的最大痛点是什么？"}
    B -- "云端百台设备并发兼容性压测" --> C["选用商业云真机农场<br/>(AWS Device Farm / BrowserStack)"]
    B -- "文生视频动作难卡帧、纯 CSS 写交互官网太生硬" --> D["选用 op7418/guizang-magi2-skill<br/>(AGPL-3.0 · ★106 · Code-to-Video 代码灰盒控帧 + Video-to-Code 交互官网)"]
    B -- "macOS 视觉 CUA 逐帧截图慢且烧 Token、缺乏跨 Agent 复用" --> E["选用 DASungta/codex-cu-bridge v0.5.1<br/>(MIT · ★86 · 零依赖/零 Codex Token 复用 Sky cua_repl + Touch ID 白名单)"]
    B -- "移动专属 App 无 API、需在本机安全代管 Android 并人工确认外发" --> F["选用 Emirborovac/phone-connector-for-claude<br/>(MIT · ★89 · 一键本机 Android 模拟器/真机连接 + 外发强制确认)"]
    B -- "Agent 记忆只进不出、旧配置当现行指令、越用越乱" --> G["选用 Rick-newbit/memory-curator<br/>(MIT · ★91 · 五大整理定律 + 七场景分类 + 过期留痕与删前确认)"]
```

### 3.2 企业端到端多模态生成、双端 CUA 与记忆治理架构图

```mermaid
flowchart LR
    subgraph Video_Code["1. 视频↔代码双向互控层"]
        MAGI["op7418/guizang-magi2-skill (AGPL-3.0)<br/>2D 代码动作灰盒 ➔ MAGI-2 成片 ➔ 一镜到底交互官网"]
    end

    subgraph Dual_CUA["2. macOS 零 Token 与 Android 受控 CUA 层"]
        MAGI --> SKY["DASungta/codex-cu-bridge v0.5.1 (MIT)<br/>codex app-server · Sky cua_repl · Touch ID 白名单"]
        MAGI --> PHN["Emirborovac/phone-connector-for-claude (MIT)<br/>本机 Android 模拟器 / USB 真机 · 外发消息强制人工确认"]
    end

    subgraph Memory_Hygiene["3. 五定律长期记忆治理层"]
        SKY --> MEM["Rick-newbit/memory-curator (MIT)<br/>时间戳+一句话事实 · 7 大未来场景 · [已过时] 留痕 + 删前审批"]
        PHN --> MEM
    end
```

### 3.3 端到端代码灰盒控视频、双端 CUA 协同与长期记忆洗消时序图

```mermaid
sequenceDiagram
    participant User as 架构师 / 产品负责人
    participant Magi as guizang-magi2-skill (LibTV MCP)
    participant Sky as codex-cu-bridge (macOS cua_repl)
    participant Phone as phone-connector-for-claude (Android)
    participant Mem as memory-curator (5 Laws)

    User->>Magi: 1. 编写 2D 代码动作灰盒锁定每帧走位，调用 MAGI-2 生成宣发视频与一镜到底官网
    User->>Sky: 2. 通过 codex-cu-bridge (0 Codex Token) 在 macOS 桌面批量整理发布素材 (Touch ID 放行)
    User->>Phone: 3. 在本机 Android 模拟器拟定移动端社媒与邮件回复草稿
    Phone-->>User: 4. 弹出外发预览卡片，经人工确认后正式发出
    User->>Mem: 5. 触发 memory-curator 批处理：按七大场景归档新事实，为旧规范打 [已过时] 标记并请示删除清单
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `guizang-magi2-skill` (`★ 106`) | `DASungta/codex-cu-bridge` (`★ 86`) | `phone-connector-for-claude` (`★ 89`) | `Rick-newbit/memory-curator` (`★ 91`) | 商业云端组合（高价视频盲抽 + 视觉 CUA API + 云手机 SaaS） | 纯手写 CSS 动效 + 裸 AppleScript/ADB + 杂乱 `MEMORY.md` (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | Video-to-Code 与 Code-to-Video 双向多模态技能 | 零依赖/零 Token 复用 Codex 原生 macOS `cua_repl` 桥 | 一键本机 Android 模拟器/真机连接与受控代管插件 | 五定律 + 失效判断逻辑的 AI 长期记忆整理技能 | 按秒计费视频生成、按图计费视觉 CUA 与按时计费云手机 | 盲目重抽视频、高延迟逐帧截图与只进不出的记忆垃圾场 |
| **差异化杀手锏** | **先用代码灰盒零成本锁死动作帧率，再花几毛钱重绘成片** | **单次 JS REPL 批量跑完多步桌面操作，0 Codex Token 消耗** | **账号留在本地电脑，跨三大系统一键配手机且外发必审** | **过期事实打标留痕不丢历史，按未来使用场景七分类** | 免本地模拟器与桌面环境 | 视频抽卡废片率高、CUA 账单惊人且旧记忆频繁误导模型 |
| **适用场景** | 丝滑转场交互官网、分毫不差的复杂动作短片预演与渲染 | Claude Code / Cursor / Antigravity 在 macOS 上的高频桌面自动化 | 移动端专属办公/社媒 App 消息分诊、草稿拟定与日常运营 | 跨月度长周期个人/团队编码助手与业务 Agent 记忆体检 | 无本地电脑的纯云端批处理测试 | 一次性短会话实验 |
| **开源协议** | `AGPL-3.0`（内部工作流自用） | `MIT` | `MIT` | `MIT` | 商业闭源按量计费 | 内部散乱脚本 |
| **月度 TCO（40 人团队）** | **四件套合建仅 `$300.00/月`**（`$62.00` 视频/模拟器分摊 + `2.38h` 维护） | 同左（0 npm 依赖 + 0 Codex Token 账单） | 同左（运行在本地电脑零云手机月租） | 同左（纯 Markdown 规矩零向量库运维） | 约 `$2,590.00/月`（云手机席位 + 视觉 CUA Token + 废片消耗） | **`$9,500.00/月`**（`$5,180.00` 抽卡/CUA/云手机 + `43.2h` 返工与排障） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 报告

> **📊 数据来源与闭式核算声明（Provenance & Closed-Form Schema）**：
> - **provenance**: `synthetic`（基于 40 人企业多模态 Web/视频、macOS/Android 桌面移动自动化与长周期智能体工程团队月度工作负载模型：`independently_reproduced = false`；底层办公电脑采购基线 `base_hardware_capex = not_measured`；Track B 单日增量 `track_b_stars_today = not_measured`）。
> - **核算公式**：
>   - **Path A（无代码预演的高价视频大模型盲目重抽 + 每步全屏截图计费的纯视觉桌面 CUA + 商业云手机按席位租赁 + 工程师手工调整视频卡点、重试失败的 CUA 步骤与排查过期记忆导致的错误指令）**：月度视频抽卡、视觉 CUA Token 与云手机订阅费 **`$5,180.00`** + 动作重抽、CUA 排障与记忆冲突清理人工 **`43.2h × $100.00/h = $4,320.00`** = **`$9,500.00/月`**。
>   - **Path C（自建 `op7418/guizang-magi2-skill` + `DASungta/codex-cu-bridge` + `Emirborovac/phone-connector-for-claude` + `Rick-newbit/memory-curator` 闭环栈）**：MAGI-2 低成本重绘（`~0.05 元/秒`）与本地模拟器资源分摊 **`$62.00`** + Touch ID 白名单与周期性记忆审批维护人工 **`2.38h × $100.00/h = $238.00`** = **`$300.00/月`**。
>   - **净节省（Net Savings vs Path A）**：**`-$9,200.00/月`**（成本降低 **`96.84%`**）。

| 评估方案 | 视频重抽 / 视觉 CUA / 云手机与算力成本 | 视频对帧、CUA 重试与记忆清理人工（`$100/h`） | 月度总 TCO | 相对 Path A 净节省 | 核心架构交付收益 |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Path A：盲抽视频 API + 逐帧截图视觉 CUA + 商业云手机 + 手工清记忆** | `$5,180.00` | `43.2h` (`$4,320.00`) | **`$9,500.00`** | Baseline | 复杂动作抽十次也对不上节拍；逐步截图 CUA 极慢且烧钱 |
| **Path B：生硬手写 CSS + 脆弱 AppleScript/ADB 脚本 + 流水账 `MEMORY.md`** | `$1,290.00` | `18.6h` (`$1,860.00`) | **`$3,150.00`** | `-$6,350.00` (`-66.84%`) | 缺乏 `cua_repl` 批量执行能力；旧记忆无过期标记频繁误导新会话 |
| **Path C：`magi2-skill` + `codex-cu-bridge` + `phone-connector` + `memory-curator`** | **`$62.00`** | **`2.38h` (`$238.00`)** | **`$300.00`** | **`-$9,200.00` (`-96.84%`)** | **代码灰盒精准控视频 + 0 Token macOS CUA + 本机受控手机 + 五定律记忆** |

- 🔗 **关联 7-Card 4:5 视觉评测报告**：[`workshops/github-trending-radar/cards.html`](../cards.html) · [`cards.en.html`](../cards.en.html)

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **落实 `guizang-magi2-skill` 先灰盒预演后渲染规范**：在制作复杂动作短片时，强制先用本地代码生成 2D 动作灰盒并确认走位与顿帧，再调用 LibTV MAGI-2 渲染成片，将视频重抽次数降至 1–2 次。
- [ ] **开启 `codex-cu-bridge` 的 Touch ID 白名单与双链路状态回收**：在 macOS 工作站上将敏感系统应用纳入 Touch ID 硬件确认范围，并运行全部 18 项单元测试验证 `AXExtrasMenuBar` 清理正常。
- [ ] **锁定 `phone-connector-for-claude` 外发动作人工审批**：在本地 Android 模拟器或连接真机上，确保邮件发送、社媒发帖、日程接受与评论回复全部停留在草稿确认态。
- [ ] **建立每周 `memory-curator` 记忆整理例行任务**：严格执行“时间戳 + 一句话原子事实”写入标准，每周运行一次五定律归类，将推翻的旧决策标记为 `[已过时]` 并由负责人审批待删清单。

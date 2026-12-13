# 照片逆向转纯 Blender 代码技能（`chingswy/unrender`）、《体验引擎》游戏与互动设计宪法（`Justin-sky/experience-engine-skill`）、Claude Code 23 屏年度研发报告（`nateherkai/claude-wrapped`）及 6 平台聚合本地求职与人才分析工作台（`banbanzhige/zeqi`）架构选型与集成 FAQ（2026-12-13 Night Round 28 · R1153）

> **导读（对标 `ib-vs-ethernet-roce-selection-faq.md` 通俗问答范式）**：本篇面向企业 AI 解决方案架构师（SA）、3D 数字孪生与工业视觉负责人、游戏与游戏化互动产品总监、研发效能负责人及技术招聘团队，深度拆解 2026-12-13 GitHub 飙升榜中 4 个在**照片逆向生成 100% 参数化 Blender 代码 + 涌现式游戏设计宪法 + 本地研发会话遥测可视化 + 跨平台招聘行情智能分析**赛道极具特色的开源项目：
> 1. **`chingswy/unrender`**（`★ 214`，`14 forks`，`31★/天`，`MIT`，`Python`）：将一或多张实物、街景或室内实拍照片转化为**纯 Blender Python 代码**并用 Cycles 光线追踪引擎照片级还原的 Agent Skill——**不做神经网络网格重建、不导入任何外部模型资产**，场景里的每一个网格、材质与灯光全部是可编辑代码；
> 2. **`Justin-sky/experience-engine-skill`**（`★ 214`，`22 forks`，`36★/天`，`MIT`，`PowerShell`）：提炼自《RimWorld（环世界）》制作人 Tynan Sylvester 经典名著《Designing Games（体验引擎）》的 **AI Agent 游戏设计宪法**（含完整中英双语手册），一行命令将 Claude Code、Cursor、Codex 等 40+ 编程助手转化为深谙系统反馈环与涌现机制的游戏总监；
> 3. **`nateherkai/claude-wrapped`**（`★ 260`，`34 forks`，`20★/天`，`MIT`，`HTML`）：在 Claude Code 中输入 `/claude-wrapped`，即可直接读取本机已有的会话历史，生成多达 **23 张全屏动态故事幻灯片**（统计编码总工时、主力模型、高频 Skill、巅峰产出日、消耗回执与工程师 AI 性格画像，自带渐进配乐与分享卡）；
> 4. **`banbanzhige/zeqi`**（`★ 258`，`44 forks`，`20★/天`，`NOASSERTION`，`Java`）：**择栖 ZeQi**——聚合 Boss 直聘、智联招聘、猎聘、51job、央国企招聘与出海外聘网共 6 大平台的免费本地 AI 决策工作台，提供真实薪资与技能需求洞察、联网企业背调、零编造改简历与谈薪策略。

![2026-12-13 Night Round 28 R1153 Architecture Summary](../../../assets/github-ai-radar-2026-12-13-r28-r1153-unrender-experienceengine-claudewrapped-zeqi.svg)

---

## ① 📌 核心结论速览（选型一句话结论）

1. **想把一张现实中的产品照片、展厅或街景变成 3D 场景并渲染出 360° 转盘或漫游视频，为什么用神经 3D 重建（如 3DGS / Meshy / Tripo）出来的模型没法直接做工程修改？**
   - **需要“100% 参数化可编辑代码 + Cycles 物理级光线追踪”选 `chingswy/unrender`（`MIT`）**：神经重建生成的是几百万个粘连在一起的黑盒三角面或高斯球，改不了桌子高度也调不了灯泡色温。`Unrender` 采用“主 Agent 规划审查 + 每阶段独立 Codex 会话写 Blender Python 代码 -> Cycles 渲染比对原图”的逆向图形学范式，出来的每一个物体、材质和光源都是干净的参数化代码！
2. **用 AI Coding Agent 做小游戏、营销互动页或产品游戏化（Gamification）激励体系，为什么代码虽然能跑，但玩 30 秒就觉得枯燥无味？**
   - **必须先挂载 `Justin-sky/experience-engine-skill`（`MIT`）**：大模型默认只会照抄表面规则（如“点一下加 10 分”），不懂人类情绪曲线与系统耦合。该技能将《体验引擎》中的情感触发器、正负反馈抑制环与涌现式复杂度（Emergent Complexity）编码为 40+ 款 Agent 通用的设计宪法，在写第一行代码前先审视机制好不好玩。
3. **研发主管或工程师个人想在季度/年度复盘“我们在 Claude Code 里到底花了多少小时、哪个 Skill 真正高频复用、哪个模型性价比最高”，怎么一键出可视化报告？**
   - **选 `nateherkai/claude-wrapped`（`MIT`）**：在本地输入 `/claude-wrapped`，零数据上传即可生成 23 屏带配乐的 Spotify Wrapped 风格故事卡与统计凭条（Receipts），与 Night R17 面向通用 CSV 数据的 `Butter-Creatives/wrap-anything` 形成完美互补。
4. **技术团队做年度 HC 规划想摸底市场上 AI 架构师/算法工程师的真实薪资水位与技能词频，或者候选人想做深度背调与简历对齐，怎么打破招聘平台的信息孤岛？**
   - **选 `banbanzhige/zeqi`（择栖）本地工作台**：一站式横向拉通 6 大招聘平台，内置联网背调与严守“零编造事实”红线的简历对齐引擎。
5. **FinOps 40 人游戏/互动研发、3D 工业视觉与技术招聘分析团队精算（`R1153`）**：
   - 将 **Path A（美术师手工在 Blender 里照着照片逆向建模打光 + 购买高价商业行业薪酬报告 + 游戏化互动原型因缺乏核心玩法反复推翻重做，`$9,600.00/月`）** 升级为 **Path C（`unrender` 逆向代码渲染 + `experience-engine-skill` + `claude-wrapped` + `zeqi` 本地工作台，`$290.00/月`）**，月度净省 **`$9,310.00/月`（降幅 `-96.98%`）**。

---

## ② 🎯 客户与架构师灵魂拷问 Q&A（直击落地痛点）

### Q1：`chingswy/unrender` 强调“No 3D reconstruction, no imported models: every mesh, material and light is code”——这种“逆向程序化建模（Inverse Procedural Modeling）”与今晚 Night R14 的 `facebookresearch/loopmap`、Night R23 的 `lurkar/just-add-z` 有什么本质区别？

- **三套 3D 方案的底层路线图对比**：
  1. **`facebookresearch/loopmap`（多视图几何 SfM 重建）**：输入几十张实拍照片，恢复相机位姿与稀疏/稠密三维点云，适合实景测绘；
  2. **`lurkar/just-add-z`（单图角色网格生成 + 自动绑骨）**：输入一张 2D 卡通/游戏角色图，生成带骨骼蒙皮的独立角色网格，适合导出到游戏引擎跑动作；
  3. **`chingswy/unrender`（`★ 214`，`MIT`，实拍图逆向转纯 Blender 代码）**：
     - 它**完全不使用 3D 重建神经网络，也不导入任何外部模型文件**。
     - 当你输入一张实物、街道或室内照片，主控 Agent 将场景拆解为分阶段构建任务，每个阶段拉起一个独立的 Codex 会话编写纯 Blender Python 代码（创建几何体、节点材质与物理灯光），调用 **Blender Cycles 光线追踪器**按原图相机参数渲染出图，与原照片做视觉比对并迭代修正代码。
     - **最大业务收益**：一旦逆向完成，你就拥有了一份 100% 参数化的 Python 源码——不仅能一键渲染 360° 商品转盘、环绕运镜或沿街开车视角，还能随时修改一行代码把“木桌换成大理石、白天改成霓虹夜景”！

### Q2：`Justin-sky/experience-engine-skill` 是如何把《RimWorld》制作人的游戏设计哲学注入给 Claude Code 和 Cursor 的？

- **后游戏开发时代（Post-Game-Dev Era）的新瓶颈**：
  - 当 AI 能在 5 分钟内写出三消或肉鸽的代码框架后，“写代码”不再是瓶颈，**“机制无聊、数值崩坏、缺乏心流体验”**成了最大的痛点。
- **`experience-engine-skill`（`★ 214`，`MIT`）的核心武器**：
  - 基于 Tynan Sylvester 的《Designing Games（体验引擎）》，该技能提供中英双语的 `SKILL.md` 与中文手册，要求 Agent 在编写任何互动系统前必须回答并验证：
    1. **核心情绪触发器（Emotional Triggers）**：玩家在这一分钟里感受到的悬念、掌控感或紧迫感从何而来？
    2. **涌现式系统交互（Emergent Mechanics）**：少量的简单规则能否相互碰撞出非线性的策略深度，而非堆砌死板的脚本事件？
    3. **负反馈稳定环（Balancing Loops）**：如何防止领先者滚雪球导致游戏过早失去悬念？

### Q3：`nateherkai/claude-wrapped` 与 `banbanzhige/zeqi` 如何在保护本地数据隐私的前提下，赋能研发团队效能复盘与人才对标？

- **`nateherkai/claude-wrapped`（`★ 260`，`MIT`）——零上传的 AI 研发画像**：
  - 只需在 Claude Code 输入 `/claude-wrapped`，它直接扫描本机已保存的会话历史，生成最多 23 页全屏动态故事：展示你的总协作时长、最依赖的主力模型、调用频次最高的 Skills、单日最高产记录以及专属分享卡。研发主管可用它引导团队分享各自最高效的 Agent Skill 用法。
- **`banbanzhige/zeqi`（`★ 258`）——打破信息不对称的本地桌面工作台**：
  - 聚合国内 4 大主流招聘网 + 免登录央国企招聘 + 出海外聘网共 6 大渠道。对于企业 HR 与部门主管，可用它实时摸底目标技术栈在各城市的真实薪酬分位数；对于求职者，它提供联网企业风险背调，并在简历优化中严格执行**“零编造（Zero Fabrication）”原则**——只重构表达结构与关键词映射，绝不伪造项目经历。

---

## ③ 🧭 直观可视化图解（选型决策树 + 参考架构 + 业务流时序图）

### 3.1 架构师选型决策树（Mermaid Flowchart）

```mermaid
flowchart TD
    Start["🏢 企业逆向参数化 3D、游戏化机制设计、研发年度复盘与人才情报需求"] --> Q1{"核心业务诉求是什么？"}
    Q1 -->|"将实拍照片逆向为可编辑 3D 场景并渲染新视角"| ThreeDNode["需要黑盒三角网格还是 100% 参数化 Blender 代码？"]
    ThreeDNode -->|"100% 纯代码网格/材质/灯光 + Cycles 光追渲染"| PickUnrender["✅ chingswy/unrender (MIT)<br/>主 Agent + 分阶段 Codex 循环 · 零外部导入模型"]
    ThreeDNode -->|"单张卡通角色转游戏骨骼蒙皮资产"| PickJustZ["🔧 lurkar/just-add-z (Night R23)"]

    Q1 -->|"为 Coding Agent 注入专业游戏与互动体验设计方法论"| ExpNode["选用 Justin-sky/experience-engine-skill (MIT)<br/>提炼自《体验引擎》 · 兼容 Claude/Cursor/Codex 等 40+ 工具"]
    Q1 -->|"基于本机 Claude Code 历史生成 23 屏年度研发故事"| WrapNode["选用 nateherkai/claude-wrapped (MIT)<br/>输入 /claude-wrapped 本地零上传生成互动报告"]
    Q1 -->|"跨 6 大招聘平台薪资/技能分析、企业背调与零编造简历优化"| ZeQiNode["选用 banbanzhige/zeqi (择栖)<br/>Java 本地桌面工作台 (商用前需核查许可证)"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph TalentIntel["① 市场技能矩阵与人才情报层"]
        ZeQi["banbanzhige/zeqi (择栖)<br/>聚合 6 大招聘平台 · 薪资/技能洞察与联网背调"]
    end

    subgraph GameDesign["② 《体验引擎》机制架构层"]
        ExpEng["experience-engine-skill (MIT)<br/>涌现机制 / 正负反馈环 / 情绪曲线评审"]
    end

    subgraph Procedural3D["③ 照片逆向 Blender 代码光追层"]
        Photo["实拍场景/产品照片"] --> Unrender["chingswy/unrender (MIT)<br/>主 Agent + 分阶段 Codex 生成纯 bpy 代码"]
        Unrender --> Cycles["Blender Cycles 光追渲染<br/>360° 转盘 / 环绕运镜 / 街道漫游"]
    end

    subgraph DevRecap["④ 本地研发遥测复盘层"]
        CWrap["nateherkai/claude-wrapped (MIT)<br/>/claude-wrapped 23 屏全屏动态研发报告"]
    end

    TalentIntel --> GameDesign
    GameDesign --> Procedural3D
    Procedural3D --> DevRecap
```

### 3.3 全链路协同业务时序图（Sequence Diagram）

```mermaid
sequenceDiagram
    autonumber
    actor Lead as 游戏/互动产品制作人 & 架构师
    participant ZQ as banbanzhige/zeqi (人才情报)
    participant EE as experience-engine-skill
    participant UR as chingswy/unrender (Cycles)
    participant CW as nateherkai/claude-wrapped

    Lead->>ZQ: 1. 扫描 6 大平台最新 AI/3D 岗位技能趋势与薪酬水位，辅助团队能力规划
    Lead->>EE: 2. 挂载《体验引擎》技能，驱动 Agent 设计具备涌现性与平衡反馈环的互动机制
    Lead->>UR: 3. 传入实拍参考场景图，Unrender 调度分阶段 Codex 编写纯 Blender 代码并在 Cycles 渲染多视角过场
    UR-->>Lead: 输出 100% 参数化可编辑的 .py 场景源码与照片级转盘/漫游动画
    Lead->>CW: 4. 里程碑结束输入 /claude-wrapped，基于本机日志生成 23 屏团队 AI 编码复盘报告与高频 Skill 榜单
```

---

## ④ 📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `chingswy/unrender` (★ 214) | `experience-engine-skill` (★ 214) | `claude-wrapped` (★ 260) | `banbanzhige/zeqi` (★ 258) | 同类开源 (`TripoSR` / 普通游戏 Prompt / `ccusage`) | 商业 SaaS (Meshy Pro / 商业游戏策划咨询 / 猎头薪酬库) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心功能定位** | 将实拍照片逆向为纯 Blender Python 代码并用 Cycles 光追渲染 | 基于《体验引擎》的后游戏开发时代 AI 游戏设计宪法 | 将本地 Claude Code 历史转化为 23 屏全屏配乐故事的技能 | 聚合 6 大招聘平台的本地 AI 求职决策、背调与岗位洞察台 | 神经网格重建 / 缺乏系统设计的模板 / 纯命令行数字统计 | 云端黑盒 3D 生成 / 外部策划外包 / 高价商业 HR 报告 |
| **最佳适用场景** | 需精确参数化修改几何/材质/灯光的实物与室内街景逆向建模 | 独立游戏核心机制设计、互动产品心流优化、消除 AI 换皮感 | 工程师年度/季度 AI 协同研发复盘、高频 Skill 盘点分享 | 技术岗位真实薪资调研、竞品招聘技能分析、个人求职参谋 | 静态不可改网格预览 / 玩具Demo / 简单 Token 记账 | 快速生成不可编辑白模 / 传统大型猎头采购 |
| **核心差异化优势** | 零外部导入网格，100% 代码定义 + 主从 Agent 分阶段视觉校验 | 浓缩《RimWorld》作者系统设计精髓，支持 40+ Agent 一键安装 | `/claude-wrapped` 单命令直出 23 屏带配乐互动幻灯片，纯本地运行 | 覆盖 6 大平台（含央国企/外聘网），零提示词门槛 + 严守零编造 | 单点能力强但产物不可编辑或缺乏叙事表现力 | 免本地运行，但按月/按份高额收费 |
| **集成与上手成本** | 低（本地安装 Blender + 挂载 Agent Skill 即可运行） | 极低（一行命令安装，中英双语手册完备） | 极低（Claude Code 内输入 `/claude-wrapped` 即刻生成） | 极低（Windows 桌面版双击即用，或基于 Java 源码运行） | 低至中 | 低（按席位或按次付费） |
| **开源许可证** | `MIT` | `MIT` | `MIT` | `NOASSERTION`（商用前需确认） | `MIT` / `Apache-2.0` | 商业专有 SLA |

---

## ⑤ 🧪 应用落地定量收益 / FinOps TCO 对比与 7-Card 报告

> **数据来源与口径声明（Provenance & Guardrails）**：
> - **GitHub 仓库指标（`measured`）**：采自 2026-12-13 GitHub REST API 实测快照：`chingswy/unrender`（`★ 214`，`14 forks`，`31★/d`，`MIT`，`stars_today=not_measured`）、`Justin-sky/experience-engine-skill`（`★ 214`，`22 forks`，`36★/d`，`MIT`，`stars_today=not_measured`）、`nateherkai/claude-wrapped`（`★ 260`，`34 forks`，`20★/d`，`MIT`，`stars_today=not_measured`）、`banbanzhige/zeqi`（`★ 258`，`44 forks`，`20★/d`，`NOASSERTION`，`stars_today=not_measured`）。
> - **FinOps TCO 模型（`synthetic`，`independently_reproduced=false`）**：以 **40 人游戏/互动研发、3D 工业视觉与技术招聘分析团队**（综合工时费率 **`$100.00/h`**）为统一核算基准，满足严格闭合等式：$\text{月度总成本} = \text{基础设施/SaaS 费} + (\text{工时} \times \$100.00)$。

### 5.1 三种架构路径月度与年度 TCO 闭合对比表

| 评估路径 | 基础设施 / 数据报告 / 外包费用 | 每月逆向建模 / 策划返工 / 统计工时 | 人工成本 (`$100.00/h`) | 月度总成本 (Monthly Total) | 年度总成本 (Annual Total) | 相比 Path A 净节省 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Path A（基准：美术外包手工照图逆向建 Blender 场景 + 采购商业薪酬数据库 + 互动玩法无章法反复推翻重做）** | `$5,350.00` | `42.5h` | `$4,250.00` | **`$9,600.00`** | `$115,200.00` | — (Baseline) |
| **Path B（使用不可编辑的云端 3D 网格重建后手工重拓扑 + 人工导出日志做研发效能 PPT）** | `$1,640.00` | `7.6h` | `$760.00` | **`$2,400.00`** | `$28,800.00` | 净省 `$7,200.00/月` (`-75.00%`) |
| **Path C（混合精算：`unrender` 逆向代码 + `experience-engine` + `claude-wrapped` + `zeqi` 本地台）** | `$58.00` | `2.32h` | `$232.00` | **`$290.00`** | `$3,480.00` | **净省 `$9,310.00/月` (`-96.98%`)** |

### 5.2 定量收益拆解（7-Card 评测视图摘要）

```chart
{
  "data": {
    "values": [
      { "path": "Path A: Manual 3D & Commercial Reports", "category": "SaaS & Outsourcing", "cost": 5350 },
      { "path": "Path A: Manual 3D & Commercial Reports", "category": "Engineering Labor", "cost": 4250 },
      { "path": "Path B: Retopo Cloud 3D & Manual Slides", "category": "SaaS & Outsourcing", "cost": 1640 },
      { "path": "Path B: Retopo Cloud 3D & Manual Slides", "category": "Engineering Labor", "cost": 760 },
      { "path": "Path C: Open-Source Stack (R1153)", "category": "SaaS & Outsourcing", "cost": 58 },
      { "path": "Path C: Open-Source Stack (R1153)", "category": "Engineering Labor", "cost": 232 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Category",
    "cost": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "Path C cuts monthly 40-engineer procedural 3D, game design & telemetry TCO by 96.98% ($9,600 to $290)",
    "subtitle": "Monthly FinOps TCO breakdown in USD (synthetic benchmark, $100/h engineering rate)",
    "encodings": {
      "x": "path",
      "y": "cost",
      "color": "category"
    }
  }
}
```

---

## ⑥ 🛠️ 企业引入与架构评审 Checklist

- [ ] **照片逆向 Blender 代码沙箱化执行（`unrender`）**：在服务端批量运行 `chingswy/unrender`（`MIT`）将产品/室内照片转化为 Blender Python 脚本时，限制脚本仅能调用 `bpy` 与数学标准库（或结合 Night R17 `anomalyco/baku` 容器隔离），防止多阶段生成的脚本执行越权文件 I/O。
- [ ] **互动产品立项前置《体验引擎》评审（`experience-engine-skill`）**：在团队开发小游戏或营销互动应用前，强制通过 `Justin-sky/experience-engine-skill`（`MIT`）输出核心情绪触发器、正负反馈环与涌现机制文档，通过后再进入编码阶段。
- [ ] **研发遥测分享卡脱敏检查（`claude-wrapped`）**：工程师使用 `nateherkai/claude-wrapped`（`MIT`）生成 23 屏年度报告并对外分享截图前，确认分享卡中不包含内部私有仓库代号或未公开项目名称。
- [ ] **招聘数据合规使用与许可证核查（`zeqi`）**：仅将 `banbanzhige/zeqi` 用于个人求职决策或内部低频薪酬基准调研，严格遵守各招聘站点 robots/速率限制，且因该仓库当前为 `NOASSERTION`，严禁将其打包为商业收费 SaaS 对外售卖。

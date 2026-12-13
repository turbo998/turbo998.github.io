# AI 图像视频生成烧灼横纹清洗器（`yzrkbys/burn-inspector`）、3D 历史地图地形漫游技能（`alexanderchen/paper-terrain`）、三引擎静心桌面工作台（`thebigseadev/shanflow`）及建筑可视化全链路选型图谱（`QuantGeekDev/awesome-ai-archviz`）架构选型与集成 FAQ（2026-12-13 Night Round 34 · R1159）

> **导读（对标 `ib-vs-ethernet-roce-selection-faq.md` 通俗问答范式）**：本篇面向企业 AI 解决方案架构师（SA）、AIGC 影视后期技术总监、建筑可视化（ArchViz）与数字文旅负责人及多 Agent 研发主管，深度拆解 2026-12-13 GitHub 飙升榜中 4 个在**AI 图像/视频隐形色带伪影净化 + 3D 历史地形漫游视频生成 + 三大 Coding Agent 静心并排工作台 + 建筑可视化全生命周期合规选型**赛道极具实战价值的开源项目：
> 1. **`yzrkbys/burn-inspector`**（`★ 141`，`11 forks`，`14★/天`，`MIT`，`JavaScript`）：完全本地运行（WebGPU + Electron）的 **AI 图像与视频“生成烧灼（Generation Burn）”及水平色度条纹（Chroma Banding）检测与无损清洗器**，在完整保留线条、文字与五官细节的前提下消除肉眼难辨却会在下游图生视频（I2V）中严重放大的横纹伪影，并支持视频逐帧 WebGPU 净化与 H.264 MP4 原声合成；
> 2. **`alexanderchen/paper-terrain`**（`★ 137`，`17 forks`，`12★/天`，`MIT`，`JavaScript`）：基于公开地形高程与历史地图构建的 **3D 纸雕地形浏览器、MP4 导览视频渲染器与 Agent Skill（`skills/paper-terrain/`）**，内置 28 个历史名城立体地图、自动导览航线与生成式环境音；
> 3. **`thebigseadev/shanflow`**（`★ 136`，`28 forks`，`12★/天`，`NOASSERTION`，`TypeScript`）：**ShanFlow**——面向 Claude Code、Codex 与 Google Antigravity 的跨平台静心桌面工作台（Calm Desktop Workspace），用开发者自有账号在同一侧边栏并排调度三大主力引擎；
> 4. **`QuantGeekDev/awesome-ai-archviz`**（`★ 142`，`4 forks`，`12★/天`，`CC0-1.0`，`Markdown`）：按真实建筑工程顺序（**`实景采集 -> 平面图 -> 3D 建模与软装 -> 场地环境 -> 渲染 -> 漫游视频`**）组织的 **AI 建筑可视化工具与 MCP 全景图谱**，并逐一核查标注了每个仓库的商用许可证红线。

![2026-12-13 Night Round 34 R1159 Architecture Summary](../../../assets/github-ai-radar-2026-12-13-r34-r1159-burninspector-paperterrain-shanflow-archviz.svg)

---

## ① 📌 核心结论速览（选型一句话结论）

1. **为什么一张肉眼看起来很完美的 AI 生成参考图，喂给 Kling / Veo / Wan / Seedance 做图生视频（I2V）后，生成的视频背景里却浮现出一道道极其明显的水平彩色条纹（百叶窗伪影）？**
   - **罪魁祸首是 VAE 解码与高 CFG 采样留下的隐形“水平色度烧灼纹（Chroma Banding / Generation Burn）”！**
   - **选 `yzrkbys/burn-inspector`（`MIT`）做 I2V 前置必选安检**：它先将肉眼几乎看不见的亚像素级水平色渗放大可视化，再通过本地 WebGPU 自适应滤波（独立调节 Chroma/Luma $\sigma$ 与迭代遍数）精准剥离水平横纹，**100% 不伤人物五官、发丝与画面文字**，甚至能对已经染上横纹的 `.mp4`/`.mov` 视频做逐帧清洗并无损合回原音轨！
2. **建筑设计院、家装 BIM 或地产数字孪生团队想引入开源 AI 工具链，如何避免“辛苦集成完才发现底层模型是 `Non-Commercial` 禁止商用”？**
   - **以 `QuantGeekDev/awesome-ai-archviz`（`CC0-1.0`）为架构选型字典**：它不仅严格按照建筑师的真实工作流（`Photo -> Plan -> 3D -> Furnish -> Site -> Render -> Walkthrough`）分类整理了几何生成模型与 Blender/CAD MCP 工具，而且**作者亲自翻阅每个仓库的 LICENSE 文件标注了 `MIT`/`Apache-2.0` 与 `non-commercial`/`no license` 警示标签**，完美契合今晚我们构建的 `Unrender`（R28）+ `splat-walkthrough`（R32）管线。
3. **做人文历史纪录片、城市更新汇报或博物馆数字展陈，想把几百年前的古地图变成带三维地形起伏的航拍漫游视频，怎么零 GIS 基础一键出片？**
   - **选 `alexanderchen/paper-terrain`（`MIT`）**：直接在浏览器里选择地标、切换不同年代的历史地图版本、开启自动导览飞行（Guided Flight）与生成式音效并导出 MP4，或调用其内置的 `skills/paper-terrain` 让 Coding Agent 自动添加新城市。
4. **当架构师每天要同时开启 Claude Code、Codex 和 Google Antigravity 处理多个并行任务，厌倦了花哨刺眼的赛博朋克仪表盘，想要一个極简专注的原生桌面入口怎么选？**
   - **选 `thebigseadev/shanflow`**：采用水墨与纸张质感的静心设计（Calm Workspace），在同一个轻量侧边栏里并排管理三大引擎的自有账号会话。
5. **FinOps 40 人建筑可视化（ArchViz）、数字文旅与 AIGC 视频后期团队精算（`R1159`）**：
   - 将 **Path A（因参考图隐形横纹导致高价 I2V 视频大面积报废重抽 + 外包 GIS 历史地图三维配准 + 采购高溢价商业建筑 AI 插件，`$9,500.00/月`）** 升级为 **Path C（`burn-inspector` 前置净化 + `paper-terrain` + `ShanFlow` + `awesome-ai-archviz` 合规工具链，`$290.00/月`）**，月度净省 **`$9,210.00/月`（降幅 `-96.95%`）**。

---

## ② 🎯 客户与架构师灵魂拷问 Q&A（直击落地痛点）

### Q1：`yzrkbys/burn-inspector` 解决的“水平色度横纹（Horizontal Chromatic Stripes / Generation Burn）”到底是怎么产生的？为什么传统去噪滤镜处理不了？

- **技术成因与级联放大效应**：
  - 现代图像扩散模型与整流流模型（如 FLUX、SDXL 及各类微调 LoRA）在高频细节合成或 VAE 分块解码时，极易在暗部或渐变背景中留下周期性的微弱水平色度偏移（Chroma Banding）。
  - 在静态图片上肉眼几乎察觉不到；但一旦把这张图作为首帧（First Frame）喂给图生视频（I2V）模型，时间注意力层会将这种周期性横纹误认为“画面纹理特征”并逐帧放大，导致整支视频出现无法挽救的水平条纹闪烁！
- **为什么传统高斯模糊/双边滤波不行？**
  - 传统去噪不分方向，把横纹抹平的同时也会把人物瞳孔高光、动漫主线（Line Art）和招牌文字抹糊。
- **`Burn Inspector`（`★ 141`，`MIT`）的工程绝活**：
  1. **频域/方向特化增强检测**：一键高亮放大隐藏在图像或视频任意帧（支持 `-10f / -1f / +1f / +10f` 逐帧步进）中的水平色渗，并可导出前后对比证据图（Evidence Panel）；
  2. **色度/亮度分离与结构保持清洗**：在本地 WebGPU 上针对水平方向色度通道（Chroma $\sigma$）定向平滑，完整保留亮度边缘（Luma $\sigma$）；
  3. **WebCodecs 全视频帧级修复**：对已生成的 `.mp4`/`.webm`/`.mov` 视频逐帧过 WebGPU 清洗，再通过内置 H.264 多路复用器与 `ffmpeg` 无损合并原音轨。

### Q2：`QuantGeekDev/awesome-ai-archviz` 与今晚评测过的 `chingswy/unrender`（R28）、`michaelrubloff/splat-walkthrough`（R32）以及 `alexanderchen/paper-terrain`（R34）如何拼成完整的“企业空间与建筑 AI 视觉底座”？

- **全生命周期工序映射（基于 `awesome-ai-archviz` 七步法）**：
  1. **宏观地理与城市历史脉络（Site & Historical Context）**：用 **`alexanderchen/paper-terrain`（`MIT`）** 将场地所在城市的历史古地图与 3D 地形高程叠合，渲染出极具人文厚度的开场航拍视频；
  2. **存量空间采集与三维重建（Capture & 3DGS）**：用 `facebookresearch/loopmap`（R14）或激光扫描获取空间 3D 数据；
  3. **照片逆向转参数化 Blender 场景（Photo to Editable 3D & Render）**：用 **`chingswy/unrender`（`MIT`，R28）** 将室内/街景照片转化为 100% 纯代码定义的 Blender Cycles 场景；
  4. **可控手持漫游导播（Walkthrough Video）**：用 **`michaelrubloff/splat-walkthrough`（`Apache-2.0`，R32）** 将 3DGS 场景渲染为逼真手持步态漫游短片；
  5. **成片烧灼纹终检（Post-QC）**：用 **`yzrkbys/burn-inspector`（`MIT`）** 消除生成视频中的水平色带伪影。

### Q3：`thebigseadev/shanflow` 与其他多 Agent 编排工具有何不同？

- **回归“低干扰深度思考”的设计哲学（`★ 136`）**：
  - 许多多 Agent 面板布满了跳动的折线图、高饱和霓虹灯和复杂的节点连线，反而分散了架构师审阅代码的注意力。
  - `ShanFlow` 采用极简的水墨/纸张双主题（`hero-ink` / `hero-paper`），将 **Claude Code、Codex 与 Google Antigravity** 统一收纳在干净的左侧边栏中，支持复用本机已有登录态并排委派真实工程任务，适合追求专注心流体验的研发人员。

---

## ③ 🧭 直观可视化图解（选型决策树 + 参考架构 + 业务流时序图）

### 3.1 架构师选型决策树（Mermaid Flowchart）

```mermaid
flowchart TD
    Start["🏢 企业 AIGC 伪影净化、3D 历史地形、建筑可视化选型与静心桌面需求"] --> Q1{"核心业务痛点是什么？"}
    Q1 -->|"检测并清除 AI 图像/视频中的水平色度横纹与生成烧灼"| BurnNode["选用 yzrkbys/burn-inspector (MIT)<br/>本地 WebGPU 逐帧检测清洗 + WebCodecs H.264 导出"]
    Q1 -->|"将百年历史古地图转化为 3D 立体地形漫游视频"| MapNode["选用 alexanderchen/paper-terrain (MIT)<br/>3D 纸雕地形浏览器 + MP4 导出 + Agent Skill"]

    Q1 -->|"在一个静心桌面应用中并排运行 Claude / Codex / Antigravity"| ShanNode["选用 thebigseadev/shanflow<br/>水墨/纸张极简侧边栏 + 复用本机登录态 (商用前查许可)"]
    Q1 -->|"按建筑工程工序遴选商用合规的 AI ArchViz 模型与 MCP"| ArchNode["选用 QuantGeekDev/awesome-ai-archviz (CC0-1.0)<br/>Photo➔Plan➔3D➔Render➔Walkthrough + 逐仓许可证标签"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph Workspace["① 三引擎静心调度层"]
        Shan["thebigseadev/shanflow<br/>并排统管 Claude Code / Codex / Antigravity"]
    end

    subgraph SpatialArch["② 建筑可视化与 3D 历史地形层"]
        ArchViz["awesome-ai-archviz (CC0-1.0)<br/>Photo ➔ Plan ➔ 3D ➔ Render 合规选型"]
        PaperMap["paper-terrain (MIT)<br/>3D 历史古地图高程漫游与 MP4 渲染"]
    end

    subgraph BurnQC["③ 本地 WebGPU 烧灼横纹净化层"]
        BurnInsp["yzrkbys/burn-inspector (MIT)<br/>I2V 前置参考图去横纹 + 视频逐帧 WebCodecs 清洗"]
    end

    Workspace --> SpatialArch
    SpatialArch --> BurnQC
```

### 3.3 全链路协同业务时序图（Sequence Diagram）

```mermaid
sequenceDiagram
    autonumber
    actor Arch as 建筑/文旅视觉架构师
    participant SF as thebigseadev/shanflow
    participant AV as awesome-ai-archviz (CC0)
    participant PT as paper-terrain (MIT Skill)
    participant BI as yzrkbys/burn-inspector (WebGPU)

    Arch->>SF: 1. 在 ShanFlow 静心工作台中并排启动 Claude Code、Codex 与 Antigravity 会话
    Arch->>AV: 2. 查阅 awesome-ai-archviz 筛选具备 MIT/Apache-2.0 许可的平面转 3D 与渲染 MCP 工具
    Arch->>PT: 3. 调用 paper-terrain Skill 生成项目所在地块百年历史地图 3D 地形飞行导览 MP4
    Arch->>BI: 4. 将 AI 生成的建筑概念图与视频送入 Burn Inspector 本地 WebGPU 管线
    BI-->>Arch: 5. 彻底剥离水平色度横纹 (Chroma Banding) 并保留建筑线条锐度，输出广播级纯净成片
```

---

## ④ 📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `yzrkbys/burn-inspector` (★ 141) | `paper-terrain` (★ 137) | `thebigseadev/shanflow` (★ 136) | `awesome-ai-archviz` (★ 142) | 同类开源 (FFmpeg `hqdn3d` / 手工 QGIS / 多开终端窗口) | 商业 SaaS (Topaz Video AI / 商业 GIS 地球 / D5 Render Pro) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心功能定位** | 本地 WebGPU AI 图像/视频水平色度横纹与生成烧灼检测清洗器 | 3D 历史古地图地形浏览器、导览视频导出器与 Agent Skill | 并排运行 Claude Code、Codex 与 Antigravity 的静心桌面台 | 按建筑全流程编排且逐一核查许可证的 AI ArchViz 图谱 | 传统无方向视频降噪 / 繁琐专业测绘软件 / 杂乱多窗口切换 | 昂贵商业视频修复软件 / 商业三维地球 / 商业云渲染器 |
| **最佳适用场景** | 图生视频（I2V）前置参考图净化、已生成 AI 视频逐帧去横纹 | 城市历史变迁科普、博物馆数字展陈、人文纪录片过场 | 架构师日常高专注度并行驱动三大 Coding Agent | 建筑设计院与家装团队遴选可商用的图转 3D 与 CAD/Blender MCP | 一般监控视频去噪 / 专业测绘院制图 | 传统影视后期公司 / 购买商业闭源全套席位 |
| **核心差异化优势** | 专治 AI 特有的水平色渗且不伤文字/五官，支持视频逐帧导出 | 免安装 GIS 软件，浏览器直出 3D 纸雕古地图航拍 MP4 + Skill | 极简低干扰 UI，直接复用自有登录态管理三大顶流 Agent | 严格按建筑工序组织，明确标注 `non-commercial` 防侵权踩坑 | 传统降噪会抹糊细节，或开源列表忽略非商用协议风险 | 开箱即用，但单席位年费高昂 |
| **集成与上手成本** | 极低（浏览器 WebGPU 或 Electron 本地运行，图片视频拖入即用） | 极低（在线直接使用或将 `skills/paper-terrain` 装入 Agent） | 极低（macOS/Windows 安装包开箱即用，Linux 可源码编译） | 极低（`CC0-1.0` 结构化选型手册） | 中至高 | 低（按席位或渲染点数付费） |
| **开源许可证** | `MIT` | `MIT` | `NOASSERTION`（商用前需确认） | `CC0-1.0`（公有领域） | `MIT` / `GPL-3.0` | 商业专有 SLA |

---

## ⑤ 🧪 应用落地定量收益 / FinOps TCO 对比与 7-Card 报告

> **数据来源与口径声明（Provenance & Guardrails）**：
> - **GitHub 仓库指标（`measured`）**：采自 2026-12-13 GitHub REST API 实测快照：`yzrkbys/burn-inspector`（`★ 141`，`11 forks`，`14★/d`，`MIT`，`stars_today=not_measured`）、`alexanderchen/paper-terrain`（`★ 137`，`17 forks`，`12★/d`，`MIT`，`stars_today=not_measured`）、`thebigseadev/shanflow`（`★ 136`，`28 forks`，`12★/d`，`NOASSERTION`，`stars_today=not_measured`）、`QuantGeekDev/awesome-ai-archviz`（`★ 142`，`4 forks`，`12★/d`，`CC0-1.0`，`stars_today=not_measured`）。
> - **FinOps TCO 模型（`synthetic`，`independently_reproduced=false`）**：以 **40 人建筑可视化（ArchViz）、数字文旅与 AIGC 视频后期团队**（综合工时费率 **`$100.00/h`**）为统一核算基准，满足严格闭合等式：$\text{月度总成本} = \text{基础设施/SaaS 费} + (\text{工时} \times \$100.00)$。

### 5.1 三种架构路径月度与年度 TCO 闭合对比表

| 评估路径 | 基础设施 / 商业渲染 / 重抽卡费 | 每月后期去伪影 / GIS 制图工时 | 人工成本 (`$100.00/h`) | 月度总成本 (Monthly Total) | 年度总成本 (Annual Total) | 相比 Path A 净节省 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Path A（基准：参考图带隐形横纹导致高价 I2V 视频报废重生成 + 外包制作三维历史地图 + 采购多套商业渲染席位）** | `$5,300.00` | `42.0h` | `$4,200.00` | **`$9,500.00`** | `$114,000.00` | — (Baseline) |
| **Path B（后期人员在达芬奇/AE 里手工调频域遮罩去横纹 + 手工在 QGIS/Blender 配准古地图）** | `$1,620.00` | `7.6h` | `$760.00` | **`$2,380.00`** | `$28,560.00` | 净省 `$7,120.00/月` (`-74.95%`) |
| **Path C（混合精算：`burn-inspector` 前置清洗 + `paper-terrain` + `ShanFlow` + `awesome-ai-archviz`）** | `$58.00` | `2.32h` | `$232.00` | **`$290.00`** | `$3,480.00` | **净省 `$9,210.00/月` (`-96.95%`)** |

### 5.2 定量收益拆解（7-Card 评测视图摘要）

```chart
{
  "data": {
    "values": [
      { "path": "Path A: I2V Reshoots & GIS Outsourcing", "category": "Compute & SaaS Spend", "cost": 5300 },
      { "path": "Path A: I2V Reshoots & GIS Outsourcing", "category": "Engineering Labor", "cost": 4200 },
      { "path": "Path B: Manual DaVinci De-Banding & QGIS", "category": "Compute & SaaS Spend", "cost": 1620 },
      { "path": "Path B: Manual DaVinci De-Banding & QGIS", "category": "Engineering Labor", "cost": 760 },
      { "path": "Path C: Open-Source Stack (R1159)", "category": "Compute & SaaS Spend", "cost": 58 },
      { "path": "Path C: Open-Source Stack (R1159)", "category": "Engineering Labor", "cost": 232 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Category",
    "cost": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "Path C cuts monthly 40-engineer AIGC de-banding, 3D maps & ArchViz TCO by 96.95% ($9,500 to $290)",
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

- [ ] **图生视频（I2V）前置横纹安检门禁（`burn-inspector`）**：在企业 AIGC 视频流水线中，将 `yzrkbys/burn-inspector`（`MIT`）设为所有首帧参考图进入昂贵视频生成模型（Kling/Veo/Wan/Seedance）前的必经清洗节点，消除隐形水平色渗以避免下游视频抽卡报废。
- [ ] **建筑可视化工具引入许可证红线审查（`awesome-ai-archviz`）**：在建筑与室内设计项目中引入开源 3D/渲染模型前，对照 `QuantGeekDev/awesome-ai-archviz`（`CC0-1.0`）的许可证核查表，严禁在收费商业项目中使用标有 `non-commercial` 或 `no license` 的模型权重。
- [ ] **文旅古地图三维导览快速出片（`paper-terrain`）**：使用 `alexanderchen/paper-terrain`（`MIT`）及其内置 Agent Skill 快速构建景区与城市历史变迁 3D 纸雕地形动画，并核对公开历史地图底图的公有领域版权状态。
- [ ] **多 Agent 桌面客户端许可证核查（`shanflow`）**：个人开发者可使用 `thebigseadev/shanflow` 统一管理 Claude Code、Codex 与 Antigravity 会话；企业若需基于其源码打包内部定制版，须先确认其开源许可证状态（当前为 `NOASSERTION`）。

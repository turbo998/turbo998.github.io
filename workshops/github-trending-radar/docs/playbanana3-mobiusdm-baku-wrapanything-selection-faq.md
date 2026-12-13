# 浏览器单图 3D 环绕重打光引擎（`xikhar/playbanana3`）、裸 K 线深度推理量化投研台（`MobiusQuant/MobiusDM-Console`）、受限沙箱热驻留无头 Blender（`anomalyco/baku`）及数据驱动年度账单视频技能（`Butter-Creatives/wrap-anything`）架构选型与集成 FAQ（2026-12-13 Night Round 17 · R1142）

> **导读（对标 `ib-vs-ethernet-roce-selection-faq.md` 通俗问答范式）**：本篇面向企业 AI 解决方案架构师（SA）、电商与互动营销技术负责人、量化金融工程团队及 3D 内容生产负责人，深度拆解 2026-12-13 GitHub 飙升榜中 4 个在**纯前端 3D 重建与重打光 + 4B 慢思考金融 K 线工作台 + 受限语言无头 Blender 守护进程 + 千人千面 Wrapped 数据视频生成**赛道极具工程价值的开源项目：
> 1. **`xikhar/playbanana3`**（`★ 421`，`44 forks`，`84★/天`，`MIT`，`JavaScript`）：将单张图片及其 Nano Banana 3 通道图（深度图 Depth、法线图 Normals、分割图 Segments、图层 Layers）直接在浏览器端重建为**可 360° 环绕漫游、支持 8 盏动态彩色点光源 + 光线步进阴影（Ray-Marched Shadows）与刚体投掷交互**的 3D 网格/点云场景，浏览时零服务端调用；
> 2. **`MobiusQuant/MobiusDM-Console`**（`★ 412`，`0 forks`，`32★/天`，`Apache-2.0`，`Python`）：面向 `MobiusDM-v2` 开放权重家族（`v2-Lite-4B` 与 `v2-Pro-4B`）的**全 Web 原始 K 线深度思考（Deep-Think）量化投研工作台与流式推理 API**；
> 3. **`anomalyco/baku`**（`★ 402`，`24 forks`，`80★/天`，`NOASSERTION`，`Rust`）：Anomaly 团队打造的 **Agent 原生无头 Blender（Warm Daemon + CLI + MCP）**——抛弃危险的任意 Python 执行，让 Agent 编写受限 JavaScript 方言（`Psychoscript`）操控 `bpy` API，并在常驻热进程中提供精确快照（Snapshots）与一键回滚；
> 4. **`Butter-Creatives/wrap-anything`**（`★ 398`，`149 forks`，`31★/天`，`MIT`，`HTML`）：支持 Claude Code、Codex 与 Cursor 的通用 Agent Skill，将任意结构化数据（CSV/JSON 报表、消费足迹、年度里程碑）自动转化为 **Spotify Wrapped 风格的竖屏动态年度回顾视频**。

![2026-12-13 Night Round 17 R1142 Architecture Summary](../../../assets/github-ai-radar-2026-12-13-r17-r1142-playbanana3-mobiusdm-baku-wrapanything.svg)

---

## ① 📌 核心结论速览（选型一句话结论）

1. **同样利用 Nano Banana 3 生成的深度与法线图，什么时候用之前的 2.5D 视差卡片（`banana3-25d-parallax`），什么时候升级到 `xikhar/playbanana3`？**
   - **需要自由环绕漫游（Orbit/Fly）、实时多光源重打光（Relighting）与物理投掷交互**：选 **`xikhar/playbanana3`（`MIT`）**。它在浏览器端直接把深度+法线图重建为 3D 表面网格（Surface Mesh）或点云（Point Cloud），支持拖动太阳方向与最多 8 盏彩色点光源并实时计算光线步进阴影，且浏览阶段 **0 服务端成本**。
   - **仅需手机重力感应微幅晃动的轻量海报**：选 `maobao-ai/banana3-25d-parallax`。
2. **让 AI Agent 自动操控 Blender 建模渲染，为什么传统的 Python 插件版 `blender-mcp` 不敢直接放到多租户云服务端？**
   - **云端无头安全沙箱与秒级回滚选 `anomalyco/baku`**：传统 `blender-mcp` 直接 `exec()` 大模型生成的任意 Python 代码，极易发生宿主机文件删除或内网渗透（RCE），且每次冷启动 Blender 耗时数秒。`Baku` 采用 Rust 守护进程保持无头 Blender 常驻热状态（Warm Daemon），强制 Agent 使用受限的 `Psychoscript`（无任意系统权限的 JS 方言）调用 `bpy`，并原生支持精确状态快照与回滚。
3. **量化团队做 K 线形态分析，已有基础预测模型 `Kronos`（Night R8），为什么还需要 `MobiusQuant/MobiusDM-Console`？**
   - **需要“可解释的慢思考（Deep-Think）推演 + 开箱即用的全 Web 投研控制台”**：选 **`MobiusDM-Console`（`Apache-2.0`）**。它专为 4B 参数的 `MobiusDM-v2-Lite-4B / Pro-4B` 设计，直接吃进原始 K 线（Raw K-Line）并在 Web 界面流式输出结构化的多步推理过程。
4. **企业年底/季度做客户账单回顾（如银行年度账单、SaaS 客户 ROI 总结、开发者年度贡献报告），如何告别全员加班套 AE 模板？**
   - **选 `Butter-Creatives/wrap-anything`（`MIT`）**：挂载进 Claude Code / Cursor 后，直接喂入 CSV 或 JSON 数据，自动生成高感染力的 Spotify Wrapped 风格竖屏动态回顾。
5. **FinOps 45 人数字营销、3D 工具链与量化工程团队精算（`R1142`）**：
   - 将 **Path A（云端 GPU 实时像素流渲染 + 昂贵商业金融席位 + 人工定制千人千面年度账单视频，`$9,700.00/月`）** 升级为 **Path C（`playbanana3` 纯前端 3D 重打光 + `MobiusDM-Console` 私有 4B 投研台 + `Baku` 热驻留无头 Blender + `wrap-anything` 自动数据视频，`$300.00/月`）**，月度净省 **`$9,400.00/月`（降幅 `-96.91%`）**。

---

## ② 🎯 客户与架构师灵魂拷问 Q&A（直击落地痛点）

### Q1：`anomalyco/baku` 提出“No add-on, no arbitrary Python: agents get a confined language (`Psychoscript`), exact rollback and snapshots in a headless Blender that stays warm”——这解决了企业 3D AIGC 管线的哪三个致命痛点？

- **痛点 1：任意 Python 执行导致的安全裸奔（RCE）**
  - 市面上绝大多数 Blender MCP 工具本质上是在 Blender 内部开一个 Socket 接收大模型发来的 Python 脚本并直接 `exec()`。一旦将这类服务暴露给外部用户或受到间接提示词注入，攻击者只需一行 `import os; os.system(...)` 就能接管渲染服务器。
  - **`Baku` 的解法**：彻底禁用任意 Python 执行，让 Agent 编写受限的 JavaScript 方言 **`Psychoscript`** 来映射 `bpy` API，从语言层切断系统调用与网络外联。
- **痛点 2：Agent 一步写错就毁掉整个 3D 场景，无法原子回退**
  - 3D 建模是多步有状态操作（布尔运算、细分曲面、材质绑定）。传统脚本一旦第 5 步参数写错，往往只能清空场景从头重跑。
  - **`Baku` 的解法**：内置确定性场景快照（Snapshots）与精确回滚（Exact Rollback），Agent 试错失败可在毫秒级回退到上一步黄金状态。
- **痛点 3：无头 Blender 冷启动太慢**
  - **`Baku` 的解法**：Rust 编写的常驻热守护进程（Warm Daemon），同时暴露 CLI（`ba`）与 MCP 协议，无需在 GUI 里手动勾选插件，支持 Linux `x86_64` 与 macOS Apple Silicon 容器化批量跑批。

### Q2：`xikhar/playbanana3` 是如何在没有后端服务器、浏览时不调用任何 AI 模型的情况下，把一张平面图变成可打光、可物理交互的 3D 场景的？

- **离在线读写分离架构（Offline Extraction + Zero-Server Client Reconstruction）**：
  1. **离线预处理一次生成通道图**：在内容发布阶段，使用 Nano Banana 3 生成原图的深度图（Depth Map）、法线图（Normal Map）、语义分割图（Segmentation Map）与分层图（Layers），作为静态图片资产上传至 CDN。
  2. **纯浏览器端实时重建与光线步进阴影**：当用户打开网页时，`playbanana3`（`MIT`）完全在浏览器本地根据深度图构建 3D 表面网格（Surface Mesh）或点云（Point Cloud）。当用户拖动太阳角度或添加最多 **8 盏彩色点光源**时，引擎直接对场景自身的深度图执行**光线步进（Ray-Marching）**计算实时软硬阴影，并结合法线图渲染高光反射（Specular Highlights），甚至支持向 3D 场景中投掷物体产生碰撞！
  3. **ROI 价值**：即使双十一活动页涌入百万并发用户，企业也只需支付几块钱的静态图片 CDN 流量费，彻底省去高昂的云端 WebRTC GPU 像素流（Pixel Streaming）成本。

### Q3：`MobiusQuant/MobiusDM-Console` 与 `Butter-Creatives/wrap-anything` 组合在一起，能为金融科技或 ToB SaaS 企业创造什么端到端业务价值？

- **从“深度量化分析”到“千人千面客户复盘视频”的自动化闭环**：
  - **前半程（投研与归因）**：投研分析师通过私有化部署的 `MobiusDM-Console`（`Apache-2.0`）调用 `MobiusDM-v2-Lite-4B / Pro-4B`，对原始 K 线走势进行 Deep-Think 深度归因，并通过 Streaming API 导出结构化的 JSON 复盘指标。
  - **后半程（动态故事交付）**：客户成功或财富管理团队将该 JSON/CSV 数据直接交给挂载了 `Butter-Creatives/wrap-anything`（`MIT`）技能的 Claude Code / Codex，在数秒内生成类似 Spotify Wrapped 的竖屏动态投资回顾或 SaaS 客户年度价值报告视频。

---

## ③ 🧭 直观可视化图解（选型决策树 + 参考架构 + 业务流时序图）

### 3.1 架构师选型决策树（Mermaid Flowchart）

```mermaid
flowchart TD
    Start["🏢 企业 3D 交互营销、无头 Blender 安全沙箱、K 线深度投研与年度数据视频需求"] --> Q1{"核心业务目标是什么？"}
    Q1 -->|"单图转浏览器 3D 场景与动态重打光"| BananaNode["需要何种交互深度？"]
    BananaNode -->|"自由环绕网格/点云 + 8 点光源光线步进阴影"| PickPlay["✅ xikhar/playbanana3 (MIT)<br/>纯浏览器重建 3D · 零服务端运行时成本"]
    BananaNode -->|"仅需轻量 2.5D 陀螺仪视差卡片"| Pick25D["🔧 maobao-ai/banana3-25d-parallax"]

    Q1 -->|"Agent 自动化操控 Blender 3D 建模"| BlenderNode["部署在个人桌面还是多租户服务端？"]
    BlenderNode -->|"无头服务端常驻 + 禁任意 Python + 快照回滚"| PickBaku["✅ anomalyco/baku (CLI + MCP)<br/>Psychoscript 受限 JS + 热守护进程 (需核查许可证)"]
    BlenderNode -->|"个人本地 GUI 桌面调试"| PickPyMCP["🔧 传统 Python blender-mcp 插件"]

    Q1 -->|"原始 K 线慢思考投研与流式 API"| QuantNode["选用 MobiusQuant/MobiusDM-Console (Apache-2.0)<br/>适配 MobiusDM-v2-Lite/Pro-4B 全 Web 工作台"]
    Q1 -->|"CSV/JSON 业务数据转 Wrapped 竖屏视频"| WrapNode["选用 Butter-Creatives/wrap-anything (MIT)<br/>Claude Code / Codex / Cursor 通用数据视频技能"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph QuantPlane["① 私有化 4B K 线深度投研层"]
        RawK["原始 OHLCV K 线流"] --> Mobius["MobiusDM-Console (Apache-2.0)<br/>MobiusDM-v2-4B Deep-Think 推理台"]
        Mobius --> JSONOut["结构化投研与业务 JSON/CSV"]
    end

    subgraph WrapPlane["② 数据驱动竖屏故事视频管线"]
        JSONOut --> WrapSkill["Butter-Creatives/wrap-anything (MIT)<br/>Claude Code / Codex 技能"]
        WrapSkill --> RecapVid["Spotify Wrapped 风格竖屏回顾"]
    end

    subgraph Scene3D["③ 受限沙箱无头 3D 与纯前端重打光层"]
        Baku["anomalyco/baku 热驻留无头 Blender<br/>Psychoscript 受限 JS + 快照回滚"]
        Maps["Nano Banana 3 深度/法线/分割图"] --> PlayB3["xikhar/playbanana3 (MIT)<br/>纯前端 3D 网格重建 + 8 光源光线步进阴影"]
        Baku --> PlayB3
    end

    subgraph Delivery["④ 静态 CDN 边缘零算力分发"]
        CDN["Azure Front Door / 静态 CDN<br/>百万并发零服务端 GPU 开销"]
    end

    WrapPlane --> Delivery
    Scene3D --> Delivery
```

### 3.3 全链路协同业务时序图（Sequence Diagram）

```mermaid
sequenceDiagram
    autonumber
    actor User as 架构师 / 营销与投研负责人
    participant Mobius as MobiusDM-Console (4B 投研台)
    participant Wrap as wrap-anything (Agent Skill)
    participant Baku as anomalyco/baku (Headless Blender)
    participant Play as playbanana3 (浏览器 3D 引擎)

    User->>Mobius: 1. 输入标的原始 K 线序列，触发 4B 模型 Deep-Think 深度归因
    Mobius-->>User: 流式返回思维链分析报告与结构化 CSV/JSON 统计数据
    User->>Wrap: 2. 将 CSV/JSON 传入 wrap-anything 技能生成年度/季度回顾竖屏动画
    User->>Baku: 3. Agent 编写 Psychoscript 在热驻留无头 Blender 中生成 3D 奖杯/商品资产（异常自动回滚快照）
    Baku->>Play: 4. 导出静态渲染图与深度/法线/分割通道图至 CDN
    Play-->>User: 5. 终端用户在浏览器本地 360° 环绕并拖动 8 盏彩色点光源实时重打光
```

---

## ④ 📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `xikhar/playbanana3` (★ 421) | `MobiusDM-Console` (★ 412) | `anomalyco/baku` (★ 402) | `wrap-anything` (★ 398) | 同类开源 (`Three.js` 手写 / `Kronos` / `blender-mcp` / `Remotion`) | 云托管服务 (云端 Pixel Streaming / 万得终端 / 商业视频外包) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心功能定位** | 单图+通道图纯浏览器重建 3D 网格/点云与 8 光源重打光 | 面向 `MobiusDM-v2-4B` 的裸 K 线慢思考全 Web 投研台 | 受限 JS (`Psychoscript`) 驱动的热驻留无头 Blender CLI/MCP | 将任意 CSV/JSON 转化为 Spotify Wrapped 风格竖屏视频的 Agent Skill | 底层渲染库 / 纯数值时序底座 / 裸 Python Blender 插件 / 底层视频框架 | 云端 GPU 实时渲染流 / 商业金融终端 / 视觉设计外包 |
| **最佳适用场景** | 电商商品 3D 交互展示、室内重打光预览、高并发 H5 展厅 | 买方机构私有化 K 线形态推理、单卡轻量金融 Agent | 云端多租户 3D Agent 自动建模、需防 Python RCE 与秒级回滚场景 | 客户年度账单回顾、SaaS 价值总结、研发团队年度贡献动态卡 | 定制大型 3D 游戏 / 量化因子回测 / 个人桌面辅助建模 / 复杂长视频编程 | 重度云游戏 / 传统宏观数据检索 / 高预算TVC广告 |
| **核心差异化优势** | 深度图光线步进实时阴影 + 8 动态彩色点光源 + 浏览时零服务端调用 | 开箱即用全 Web 界面 + 流式 API + 4B 模型原生原始 K 线推理 | 禁用任意 Python + 常驻热进程免冷启动 + 精确状态快照与回滚 | 一句指令直接从 CSV/JSON 生成高审美竖屏动画，兼容主流 Coding Agent | 生态体量大但需大量胶水代码或存在任意代码执行风险 | 免本地部署，提供商业技术支持 |
| **集成与上手成本** | 极低（纯静态 JS/HTML，直接托管 GitHub Pages / CDN） | 低（Python + Web 控制台，单张 8GB–16GB GPU 即可部署 4B 模型） | 低（一行脚本安装 `ba` CLI，支持 `BAKU_RUNTIME_DIR` 沙箱隔离） | 极低（直接作为 Skill 挂载进 Claude Code / Codex / Cursor） | 中至高 | 低（但按并发 GPU 小时或高额年费计费） |
| **开源许可证** | `MIT` | `Apache-2.0` | `NOASSERTION`（商用前需核查） | `MIT` | `MIT` / `MPL-2.0` | 商业专有 SLA |

---

## ⑤ 🧪 应用落地定量收益 / FinOps TCO 对比与 7-Card 报告

> **数据来源与口径声明（Provenance & Guardrails）**：
> - **GitHub 仓库指标（`measured`）**：采自 2026-12-13 GitHub REST API 实测快照：`xikhar/playbanana3`（`★ 421`，`44 forks`，`84★/d`，`MIT`，`stars_today=not_measured`）、`MobiusQuant/MobiusDM-Console`（`★ 412`，`0 forks`，`32★/d`，`Apache-2.0`，`stars_today=not_measured`）、`anomalyco/baku`（`★ 402`，`24 forks`，`80★/d`，`NOASSERTION`，`stars_today=not_measured`）、`Butter-Creatives/wrap-anything`（`★ 398`，`149 forks`，`31★/d`，`MIT`，`stars_today=not_measured`）。
> - **FinOps TCO 模型（`synthetic`，`independently_reproduced=false`）**：以 **45 人数字营销、3D 工具链与量化工程团队**（综合工时费率 **`$100.00/h`**）为统一核算基准，满足严格闭合等式：$\text{月度总成本} = \text{基础设施/SaaS 费} + (\text{工时} \times \$100.00)$。

### 5.1 三种架构路径月度与年度 TCO 闭合对比表

| 评估路径 | 基础设施 / 渲染 / SaaS 费用 | 每月联调 / 返工 / 运维工时 | 人工成本 (`$100.00/h`) | 月度总成本 (Monthly Total) | 年度总成本 (Annual Total) | 相比 Path A 净节省 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Path A（基准：云端 GPU 3D 实时像素流 + 高价商业金融分析席位 + 设计师手工套版年度回顾视频）** | `$5,450.00` | `42.5h` | `$4,250.00` | **`$9,700.00`** | `$116,400.00` | — (Baseline) |
| **Path B（托管云端 3D 渲染 API + 通用闭源大模型长上下文 K 线分析流水线）** | `$1,680.00` | `7.7h` | `$770.00` | **`$2,450.00`** | `$29,400.00` | 净省 `$7,250.00/月` (`-74.74%`) |
| **Path C（混合精算：`playbanana3` 纯前端 3D + `MobiusDM-Console` + `Baku` 无头沙箱 + `wrap-anything`）** | `$60.00` | `2.40h` | `$240.00` | **`$300.00`** | `$3,600.00` | **净省 `$9,400.00/月` (`-96.91%`)** |

### 5.2 定量收益拆解（7-Card 评测视图摘要）

```chart
{
  "data": {
    "values": [
      { "path": "Path A: Cloud GPU Stream & Manual AE", "category": "SaaS & Cloud GPU", "cost": 5450 },
      { "path": "Path A: Cloud GPU Stream & Manual AE", "category": "Engineering Labor", "cost": 4250 },
      { "path": "Path B: Managed Cloud Pipeline", "category": "SaaS & Cloud GPU", "cost": 1680 },
      { "path": "Path B: Managed Cloud Pipeline", "category": "Engineering Labor", "cost": 770 },
      { "path": "Path C: Open-Source Stack (R1142)", "category": "SaaS & Cloud GPU", "cost": 60 },
      { "path": "Path C: Open-Source Stack (R1142)", "category": "Engineering Labor", "cost": 240 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Category",
    "cost": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "Path C cuts monthly 45-engineer 3D, quant & video TCO by 96.91% ($9,700 to $300)",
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

- [ ] **前端 3D 展厅零算力下沉**：在商品详情页与活动页引入 `xikhar/playbanana3`（`MIT`），将深度/法线/分割图的生成前置到离线发布管线，确保终端用户浏览、环绕与 8 光源重打光过程 100% 在本地浏览器执行，杜绝高并发云端 GPU 账单爆炸。
- [ ] **无头 Blender 受限语言与许可证双重核查**：在服务端部署 `anomalyco/baku` 时，通过 `BAKU_RUNTIME_DIR` 挂载独立非特权目录，利用 `Psychoscript` 阻断任意 Python 执行；同时因仓库当前未声明标准开源许可证（`NOASSERTION`），在商业产品直接分发二进制前须向 Anomaly 团队确认授权或仅在内部构建环使用。
- [ ] **量化投研人机协同风控**：将 `MobiusQuant/MobiusDM-Console`（`Apache-2.0`）输出的 4B 慢思考 K 线分析定位为“投研辅助归因信号”，实盘交易指令必须经过独立量化风控引擎（仓位上限、最大回撤熔断）校验后方可执行。
- [ ] **客户年度账单数据脱敏**：在使用 `Butter-Creatives/wrap-anything`（`MIT`）批量生成客户年度回顾视频时，确保在本地或企业私有 VPC 容器内完成 CSV/JSON 渲染合成，避免客户敏感财务明细外泄至公共平台。

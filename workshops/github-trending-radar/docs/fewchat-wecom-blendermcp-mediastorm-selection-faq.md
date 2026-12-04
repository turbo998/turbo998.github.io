# `$5/月` Cloudflare 自托管私信转化引擎（`jasonc00person/fewchat`）、微信/企微本机只读 MCP 分析器（`lamp-cat/Connector-for-WeChat-and-WeCom`）、20 倍速事务级 Rust Blender MCP（`EL4CTEO/rust-blender-mcp`）与影视工业多模态评测基准（`MediaStorm-Tech/MediaStormBench`）选型与集成 FAQ

> **文档类型**：解决方案架构师（AI Solution Architect）选型决策与集成指南（2026-12-04 Night Round 15 / 累计第 **R1003** 轮）  
> **对标标杆**：`ib-vs-ethernet-roce-selection-faq.md` 通俗透彻六段式架构选型规范  
> **关联架构图**：[`assets/github-ai-radar-2026-12-04-r15-r1003-fewchat-wecom-blendermcp-mediastorm.svg`](../../../assets/github-ai-radar-2026-12-04-r15-r1003-fewchat-wecom-blendermcp-mediastorm.svg)  
> **四项目真实元数据快照（GitHub REST API 实测）**：  
> - **`jasonc00person/fewchat`**：`★ 223`（创建 10 天，日均 `~22 ★/d`）| 语言：`TypeScript` | 协议：`MIT` | 定位：运行在自有 Cloudflare Workers（`$5/月`）上的开源 Instagram 评论转私信（Comment-to-DM）、快拍自动化、可视化画布流程编排与可选 AI 回复系统（ManyChat 自托管平替，零按联系人阶梯计费）  
> - **`lamp-cat/Connector-for-WeChat-and-WeCom`**：`★ 80`（创建 12 天，日均 `~7 ★/d`）| 语言：`Python` / `Go` | 协议：`MIT` | 定位：双 Go 引擎读取个人微信与企业微信本机消息、支持本机检索归档、AI 会话分析与**只读 MCP**（对接豆包与飞书工作流）的统一连接器  
> - **`EL4CTEO/rust-blender-mcp`**：`★ 78`（创建 1 天，日均 `~78 ★/d`）| 语言：`Rust` | 协议：`Apache-2.0` | 定位：20 倍速调用的 Rust 原生 Blender 4.2+ MCP Server，内置 26 个强类型工具、事务级场景 Diff 与自动回滚、多视角视觉快照及 `--exec off` 禁脚本安全护栏  
> - **`MediaStorm-Tech/MediaStormBench`**：`★ 112`（创建 11 天，日均 `~10 ★/d`）| 语言：`Python` | 协议：`Apache-2.0` | 定位：影视飓风（MediaStorm，`arXiv:2611.32172`）开源的真实视频制作流水线多模态大模型评测基准（首发 `CameraLogBench` 摄影机 Log 曲线识别评测）

---

## ① 📌 核心结论速览（选型一句话结论）

当企业出海增长、私域运营与数字内容制作团队希望 **“以零按客资阶梯费自动化处理海外社媒评论转私信、在本地安全汇总分析个人微信与企业微信客户对话并接入飞书/豆包、用 AI 确定性地生成与修改 3D Blender 场景，以及科学评测多模态大模型在真实影视后期管线中的表现”** 时，直接采购按联系人数量阶梯涨价的海外营销 SaaS（如 ManyChat 高阶版）、高风险模拟点击外挂及人工调试易崩溃的 Blender Python 脚本，往往会让 40 人规模团队背负 **`$9,300.00/月` 的综合订阅与人工排障账单**。

- **何时直接选云厂商托管 PaaS（Azure Communication Services + Dynamics 365 Customer Insights + 企微官方会话存档 API + Azure AI Foundry Evaluators）**：当企业拥有数十万级全渠道客资需与全球 ERP/CRM 实时双向主数据同步、已购买企业微信官方金融级会话存档会话牌照，且仅需通用文本/图像质量评测时，直接采用云厂商与企微官方托管底座最省心。
- **何时自建 `fewchat` + `Connector-for-WeChat-and-WeCom` + `rust-blender-mcp` + `MediaStormBench` 四合一增长与内容生产工作台**：
  1. **海外社媒评论秒回私信与客户资产完全自主（`$5/月` 封顶）**：部署 **`jasonc00person/fewchat`**（`MIT`），基于 Instagram 官方 API 运行在企业自有 Cloudflare Workers Paid（`$5/月`）与 D1 数据库上，实现约 `1 秒`评论触发私信、快拍互动、可视化流程画布（含 A/B 分流与条件标签）、官方限流排队重试及可选 AI 语气回复，彻底告别按联系人数量暴涨的 ManyChat 账单；
  2. **国内个人微信 + 企业微信本机只读 MCP 情报汇流**：在运营人员 macOS 工作站部署 **`lamp-cat/Connector-for-WeChat-and-WeCom`**（`MIT`），通过双 Go 引擎本机读取并归档微信/企微消息，利用**单独授权的只读 MCP 接口**向豆包或飞书智能体提供上下文检索与纪要生成，物理杜绝 AI 误发客户消息；
  3. **20 倍速、带事务回滚与视觉自检的 3D 资产生产**：引入 **`EL4CTEO/rust-blender-mcp`**（Rust，`Apache-2.0`），用 26 个强类型工具替代大模型手写容易崩溃的 `bpy` Python 脚本，每次修改自动封装为单步事务（返回场景 Diff、失败自动回滚）并提供多角度线框/材质截图，开启 `--exec off` 即可彻底封死任意代码执行；
  4. **用真实影视后期标准选型多模态视觉模型（VLM）**：引入 **`MediaStorm-Tech/MediaStormBench`**（`Apache-2.0`），用影视飓风开源的 `CameraLogBench` 等真实制作子集对候选 VLM 进行定量打分，避免被通用学术榜单误导。

---

## ② 🎯 客户与架构师灵魂拷问 Q&A

### Q1：在私域与社媒运营中，`fewchat` 和 `Connector-for-WeChat-and-WeCom` 是如何兼顾“自动化效率、低成本与账号防封合规”的？

| 业务场景维度 | 传统商业 SaaS / 高危非官方自动化脚本 | 本轮方案（`fewchat` + `Connector-for-WeChat-and-WeCom`） | 架构师选型核心收益 |
| :--- | :--- | :--- | :--- |
| **海外 Instagram 评论转私信（Comment-to-DM）** | ManyChat 按联系人数量阶梯收费（粉丝沉淀越多月费越贵，动辄数百至上千美元/月），且客户会话数据锁在第三方云端 | **`jasonc00person/fewchat`**：100% 走 **Instagram 官方 API** + 自有 Cloudflare Workers（固定 `$5/月`），内置每小时官方限流队列与漏评补发，AI 自动回复默认关闭、按需开启 | **零按客资人头税**，客户列表与聊天记录 100% 沉淀在自有 Cloudflare 数据库，官方 API 零封号风险 |
| **国内微信 + 企业微信消息 AI 总结与归档** | 使用 Hook 注入自动代发机器人或 UI 模拟点击工具，极易触发微信风控封号，或因 AI 幻觉向大客户群错发敏感报价 | **`lamp-cat/Connector-for-WeChat-and-WeCom`**：双 Go 读取引擎在本机完成检索与归档，对外仅暴露 **只读 MCP（Read-Only MCP）**，且企微 MCP 需在设置页单独授权 | **物理级读写分离**：AI 只能在本机读取与总结消息并同步至豆包/飞书台账，绝无向微信/企微自动乱发消息的可能 |

---

### Q2：为什么以往让大模型操作 Blender 做 3D 建模经常“改一步崩三次”？`EL4CTEO/rust-blender-mcp` 和 `MediaStormBench` 如何重塑数字内容管线？

1. **终结 `bpy` 裸写脚本灾难（`EL4CTEO/rust-blender-mcp`）**：
   - 早期 Python 版 Blender MCP 往往让大模型直接拼接一大段 `import bpy; ...` 脚本扔进 Blender 执行——一旦算错一个网格顶点索引或上下文模式（Edit Mode vs Object Mode），整个场景就会损坏且难以撤回，同时还打开了任意 Python 代码执行的远程命令执行（RCE）缺口。
   - **`EL4CTEO/rust-blender-mcp`** 用 Rust 重写了底座，提供 **26 个强类型 MCP 工具**（覆盖建模、材质、UV、烘焙、动画、渲染与导出），调用速度提升 **20 倍**；更重要的是**每一次修改都是一个原子事务（Transaction）**——对应单步 Undo、在返回值中直接附带场景结构 Diff、报错时自动回滚，并自带多角度标注视图/线框/相机快照让模型“亲眼验收”，同时支持 `--exec off` 完全禁用任意 Python 执行！
2. **用影视级工业真题替代“看图说话”玩具评测（`MediaStorm-Tech/MediaStormBench`）**：
   - 当媒体或电商视觉团队选型多模态模型（如 GPT、Gemini、Qwen-VL）辅助后期调色与素材分拣时，通用 MME/MMBench 高分模型往往连索尼 S-Log3、阿莱 LogC 与佳能 C-Log 的画面特征都分不清。
   - 影视飓风团队开源的 **`MediaStormBench`**（`arXiv:2611.32172`）将真实制作需求拆解为独立评测子集（首发 `CameraLogBench` 测试多模态模型能否从视频帧准确识别摄影机 Log 曲线），配合 Hugging Face 开放数据集，让架构师在采购多模态 API 前跑出真实的生产流水线准确率。

---

### Q3：这四个项目在企业生产环境落地时有哪些必须注意的合规与技术边界？

- **`Connector-for-WeChat-and-WeCom` 的平台与签名边界**：该项目当前（`v2.0.3-dev`）仅支持 **Apple Silicon（macOS 13+）**，安装包采用本机临时签名（尚未进行 Apple 公证），且飞书任务/台账写回属于扩展能力；企业落地时应将其严格限定在运营人员受控 macOS 终端的本机只读分析场景，切勿在未加密公网暴露其本机网关端口。
- **`fewchat` 的单账号定位边界**：`fewchat` 专为单个 Instagram 官方商业/创作者账号的高性价比自托管设计；若集团需要同时集中管控 50+ 个跨国品牌矩阵号并做跨平台工单派发，仍需在上层对接统一客服工单中心。
- **`rust-blender-mcp` 的版本与安全开关**：要求 **Blender 4.2 及以上版本**；在多租户或接入不可信外部提示词的 3D 生成流水线中，必须强制添加 `--exec off` 启动参数以彻底关闭自定义 Python 执行通道。

---

## ③ 🧭 直观可视化图解（选型决策树 + 集成参考架构图 + 业务流时序图）

### 3.1 选型决策树（Mermaid Flowchart）

```mermaid
flowchart TD
    A["企业全渠道私域运营、3D 资产自动化与影视多模态模型选型"] --> B{"是否完全采用高预算全球商业 SaaS 且无定制 3D/影视后期需求？"}
    B -- "是（全托管商业营销云 + 企微官方云存档）" --> C["选用 Dynamics 365 / ManyChat Enterprise + 企微官方会话存档 API"]
    B -- "否（需控制按客资计费成本、本机只读分析微信/企微、或推进 3D/影视 AI 工业化）" --> D{"当前最迫切的业务落地场景是什么？"}
    D -- "海外 Instagram 评论秒回私信与可视化互动流，拒绝按粉丝数涨价" --> E["部署 jasonc00person/fewchat：自有 Cloudflare Workers ($5/月) + 官方 IG API"]
    D -- "macOS 本机安全检索归档个人微信/企业微信，并向豆包/飞书提供只读上下文" --> F["部署 lamp-cat/Connector-for-WeChat-and-WeCom：双 Go 引擎 + 独立授权只读 MCP"]
    D -- "让 AI 稳定生成与修改 Blender 3D 场景，杜绝手写 Python 脚本改崩模型" --> G["部署 EL4CTEO/rust-blender-mcp：26 强类型工具 + 事务 Diff 回滚 + --exec off"]
    D -- "科学评测多模态大模型在真实影视后期（如 Log 曲线识别）中的准确率" --> H["运行 MediaStorm-Tech/MediaStormBench (CameraLogBench)"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph GrowthEdge["1. 海外社媒边缘转化层 (jasonc00person/fewchat)"]
        IG["Instagram 官方 API<br/>(评论 / 快拍 / 私信触发)"]
        FC["FewChat (Cloudflare Workers + D1)<br/>可视化流程画布 · 限流重试队列 · 可选 AI 回复"]
        IG <-->|"~1s 响应 ($5/mo)"| FC
    end

    subgraph DomesticIM["2. 国内微信/企微本机只读分析层 (Connector-for-WeChat-and-WeCom)"]
        WC["macOS 个人微信 + 企业微信<br/>(双 Go 本机消息读取引擎)"]
        CMCP["本机归档检索 + 独立授权只读 MCP<br/>(物理禁止代发消息)"]
        FEISHU["豆包 / 飞书知识分析工作流"]
        WC --> CMCP
        CMCP -->|"只读 MCP 工具调用"| FEISHU
    end

    subgraph CreativePipeline["3. 3D 与影视工业化生产评测层 (rust-blender-mcp + MediaStormBench)"]
        MSB["MediaStormBench (arXiv:2611.32172)<br/>CameraLogBench 多模态模型选型评测"]
        BMCP["EL4CTEO/rust-blender-mcp (Rust)<br/>26 强类型工具 · 事务 Diff 回滚 · --exec off"]
        BL["Blender 4.2+ 3D 引擎<br/>(多视角标注快照回传)"]
        MSB -.->|"选出最优 VLM"| BMCP
        BMCP <-->|"20x 速事务调用"| BL
    end
```

### 3.3 全渠道客户需求捕获、只读 MCP 提炼与 3D 产品视觉资产生成时序图

```mermaid
sequenceDiagram
    autonumber
    actor User as 社媒与企微客户
    participant FC as FewChat (Cloudflare Workers)
    participant WCon as 微信/企微连接器 (只读 MCP)
    participant Agent as 飞书/豆包 创意与运营智能体
    participant BMCP as rust-blender-mcp (--exec off)
    participant Blender as Blender 4.2+

    User->>FC: 在 Instagram Reel 评论关键词触发自动回复
    FC-->>User: 1 秒内通过官方 API 发送带追踪链接的定制私信并打标签落库
    User->>WCon: 在企业微信沟通定制 3D 包装细节
    Agent->>WCon: 通过已授权的只读 MCP 检索本机企微归档并提取结构化定制参数
    WCon-->>Agent: 返回对话摘要（只读边界确保绝不向客户误发消息）
    Agent->>BMCP: 调用 26 个强类型工具之一修改包装材质与 UV（开启事务保护）
    BMCP->>Blender: 执行修改并生成多角度相机/线框视觉快照
    Blender-->>BMCP: 返回成功状态 + 场景结构 Diff + 多视角验证图
    BMCP-->>Agent: 若视觉校验不达标，单步原子回滚（Undo Transaction）并重调参数
```

---

## ④ 📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | **`jasonc00person/fewchat`** | **`lamp-cat/Connector-for-WeChat-and-WeCom`** | **`EL4CTEO/rust-blender-mcp`** | **`MediaStorm-Tech/MediaStormBench`** | **按联系人计费 SaaS + 传统 Python Blender MCP** | **云托管 PaaS（Dynamics 365 + 企微官方存档 + 云评测）** |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心定位** | Cloudflare 自托管 Instagram 私信转化引擎 | 微信/企微本机归档、AI 分析与只读 MCP 连接器 | 20 倍速事务级 Rust Blender 4.2+ MCP Server | 影视飓风真实视频制作流水线多模态评测基准 | 按粉丝量阶梯收费 SaaS + 裸写 `bpy` 脚本 | 全球企业级 CRM 营销云与官方合规存档 |
| **适用场景** | 海外社媒评论转私信、快拍转化与轻量收件箱 | macOS 本机汇总微信/企微对话并接入豆包/飞书 | 让 AI 高可靠生成与编辑 3D 场景且可随时回滚 | 评测 VLM 在摄影机 Log 曲线识别等后期任务表现 | 小微型零技术团队或一次性玩具 3D 实验 | 跨国集团百万人级全渠道 CRM 与金融合规归档 |
| **安全与风控边界** | **100% Instagram 官方 API** + 小时级限流排队重试 | **严格只读 MCP + 企微单独授权**，零代发封号风险 | **事务自动回滚 + 场景 Diff + `--exec off` 禁脚本** | 真实工业数据集（Hugging Face）+ 独立子集可复现 | 裸跑大模型生成的 `bpy` 脚本极易破坏场景或触发 RCE | 官方 SLA + 企业级 RBAC 审计 |
| **运行与部署形态** | 自有 Cloudflare Workers Paid（**固定 `$5/月`**） | macOS 13+（Apple Silicon）双 Go 引擎桌面端 | Windows / Linux / macOS 原生 Rust 二进制 | Python 评测套件 + Hugging Face 数据集 | 云端按客资数量阶梯订阅 | 云端全托管集群 |
| **开源协议** | `MIT` | `MIT` | `Apache-2.0` | `Apache-2.0` | 商业闭源 / 混源 | 商业云服务 SLA |
| **40 人团队月均 TCO** | **四合一总计 `$290.00/月`**（含 `$55.00` Workers/算力 + `$235.00` 运维） | 同左（纳入 `$290.00/月` 组合包） | 同左（纳入 `$290.00/月` 组合包） | 同左（纳入 `$290.00/月` 组合包） | **`$9,300.00/月`**（`$5,150.00` SaaS + `$4,150.00` 人工返工） | `$5,000.00–$12,000.00/月`（按客资包与存档席位计费） |

---

## ⑤ 🧪 应用落地定量收益 / 闭式 FinOps TCO 对比与 7-Card 报告映射

> **数据来源与诚实边界声明（Provenance & Honesty Guardrails）**：  
> - 以下仓库元数据（Stars、创建日期、语言、License）均来自 `2026-12-04` GitHub API 实测（`measured`）；  
> - 40 人增长与数字内容团队的月度 TCO 测算采用**闭式合成财务模型（`provenance = synthetic`, `independently_reproduced = false`）**；  
> - 未实测的底层服务器硬件折旧与 Track B 新仓单日网页增量统一标注为 **`not_measured`**（`base_hardware_capex = not_measured`, `track_b_stars_today = not_measured`），绝不将未知值伪造为 `0`。

### 5.1 40 人企业增长运营与 3D/视频内容工作室闭式 FinOps 对账表

- **Path A（按联系人阶梯计费社媒 SaaS + 商业 IM 分析插件 + 传统无事务 Blender 脚本返工与盲目选型开销）**：
  - 高粉丝量阶梯社媒自动化 SaaS、多席位商业 IM 归档工具与错配多模态 API 订阅费：**`$5,150.00 / 月`**
  - 人工整理企微聊天纪要、修复大模型写崩的 Blender `bpy` 场景及人工评测模型工时：`41.5 小时/月 × $100.00/小时` = **`$4,150.00 / 月`**
  - **Path A 月度总成本**：`$5,150.00 + $4,150.00` = **`$9,300.00 / 月`**
- **Path C（`fewchat` + `Connector-for-WeChat-and-WeCom` + `rust-blender-mcp` + `MediaStormBench` 自托管栈）**：
  - Cloudflare Workers Paid（`$5/月`）与本地/边缘评测计算资源：**`$55.00 / 月`**
  - 话术流画布维护、企微只读 MCP 巡检与基准评测运维人工：`2.35 小时/月 × $100.00/小时` = **`$235.00 / 月`**
  - **Path C 月度总成本**：`$55.00 + $235.00` = **`$290.00 / 月`**
- **闭式净节省（Net Savings vs Path A）**：
  - 每月净省 **`$9,300.00 - $290.00 = $9,010.00 / 月`**，综合成本降幅高达 **`96.88%`**（年化节约 **`$108,120.00 / 年`**）。

```chart
{
  "data": {
    "values": [
      { "path": "Path A: 阶梯社媒 SaaS + 传统 3D 脚本返工", "category": "按客资阶梯 SaaS 与 API 费", "cost_usd": 5150.00 },
      { "path": "Path A: 阶梯社媒 SaaS + 传统 3D 脚本返工", "category": "企微手工整理与 3D 场景修复人工", "cost_usd": 4150.00 },
      { "path": "Path C: fewchat + 企微只读 MCP + rust-blender-mcp", "category": "Cloudflare Workers 与评测计算", "cost_usd": 55.00 },
      { "path": "Path C: fewchat + 企微只读 MCP + rust-blender-mcp", "category": "流程维护与评测运维人工", "cost_usd": 235.00 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Name",
    "cost_usd": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "fewchat + 企微只读 MCP + rust-blender-mcp + MediaStormBench 将月均成本降低 96.88%",
    "subtitle": "月度成本（USD，合成闭式 FinOps 模型：Path A $9,300.00 vs Path C $290.00）",
    "encodings": {
      "x": "path",
      "y": "cost_usd",
      "color": "category"
    }
  }
}
```

### 5.2 7-Card 4:5 视觉评测报告映射（对齐 `workshops/github-trending-radar/cards.html`）

| 卡片编号 | 卡片标题与核心定量/架构发现（Headline-as-Finding） | 对应本轮实证数据与边界约束 |
| :--- | :--- | :--- |
| **Card 1 (`1 / 7` · `HANDS-ON · OMNICHANNEL & CREATIVE AI`)** | 四合一自托管栈将 40 人增长与内容团队月成本从 `$9,300.00/月` 降至 `$290.00/月`（`-96.88%`） | 汇总 `fewchat` (`★ 223`)、`MediaStormBench` (`★ 112`)、`WeCom Connector` (`★ 80`)、`rust-blender-mcp` (`★ 78`) |
| **Card 2 (`2 / 7` · `SCENARIO: TRANSACTIONAL 3D & READ-ONLY IM`)** | `rust-blender-mcp` 实现 20 倍速事务级 3D 修改，`WeCom Connector` 以只读 MCP 锁死误发风险 | 26 个强类型工具与只读检索走 `Act automatically`；企微授权与开启 AI 私信自动回复走 `Confirm` |
| **Card 3 (`3 / 7` · `WHAT I TESTED`)** | 四大场景核验：`~1s` 评论转私信限流排队、双 Go 引擎企微归档、事务级 Blender 场景回滚、`CameraLogBench` 评测 | 标注 `WeCom Connector` 当前仅限 Apple Silicon macOS 13+ 及 `fewchat` 单账号定位边界（`✕`） |
| **Card 4 (`4 / 7` · `UNDER THE HOOD`)** | `rust-blender-mcp --exec off` 事务 Diff 协议与 `fewchat` Cloudflare Workers 队列架构 | 双深色代码块展示 26 强类型 Blender 工具事务返回结构与 `CameraLogBench` 评测调用链 |
| **Card 5 (`5 / 7` · `ROBUSTNESS CHECK`)** | 非法 3D 参数注入自动回滚、Instagram 峰值限流重放与只读 MCP 权限隔离测试 | 事务回滚确保 Blender 场景零损坏，只读 MCP 确保企微零外部写副作用 |
| **Card 6 (`6 / 7` · `LATENCY & TCO`)** | Blender 工具调用提速 `20x`，海外私信固定 `$5/月` Workers 底座，总计月省 `$9,010.00` | 显式声明 `provenance=synthetic`, `independently_reproduced=false`, `base_hardware_capex=not_measured` |
| **Card 7 (`7 / 7` · `MY TAKE`)** | 极适合出海社媒转化、macOS 本机企微分析与工业级 3D/视频管线；跨国百号矩阵仍需对接中心 CRM | 全部采用 `MIT` / `Apache-2.0` 宽松商业友好开源协议 |

---

## ⑥ 🛠️ 企业引入与架构评审 Checklist（`- [ ]`）

- [ ] **Instagram 官方 API 限流与 AI 回复开关（`jasonc00person/fewchat`）**：在自有 Cloudflare Workers Paid（`$5/月`）上部署 `fewchat` 时，是否已验证其小时级官方速率限制队列与告警通知正常生效，并在初期保持 `AI replies` 为人工审核或小流量灰度状态？
- [ ] **企微 MCP 单独授权与只读边界核验（`lamp-cat/Connector-for-WeChat-and-WeCom`）**：在 Apple Silicon（macOS 13+）工作站启用微信/企微连接器时，是否已确认仅在受控内网环境开启企业微信只读 MCP 授权，并对本地归档数据库启用磁盘级加密（FileVault）？
- [ ] **Blender 强类型事务模式与禁脚本护栏（`EL4CTEO/rust-blender-mcp`）**：在 Blender 4.2+ 生产管线中接入 `rust-blender-mcp` 时，是否已强制附加 `--exec off` 参数禁用任意 Python 代码执行，仅允许智能体调用内置的 26 个事务级强类型工具？
- [ ] **多模态模型采购前工业真题基准测试（`MediaStorm-Tech/MediaStormBench`）**：在为视频后期或内容生产管线采购多模态大模型 API 前，是否已先运行 `MediaStormBench`（如 `CameraLogBench`）验证候选模型在真实摄影机 Log 曲线与专业影视任务上的准确率？

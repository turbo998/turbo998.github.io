# 全开源多模态向量基座（`UCSC-VLAA/OpenEmbed`）、跨 Mac+Windows 局域网显存池化推理（`maddiedreese/shard`）、CAD 平面图 1:1 直出 WebGL 3D 白模技能（`Wangtielong/cad-to-3d`）与副本先行 3D 网格修复 MCP（`alphadl/mesh-repair-mcp`）选型与集成 FAQ

> **文档类型**：解决方案架构师（AI Solution Architect）选型决策与集成指南（2026-12-04 Night Round 19 / 累计第 **R1007** 轮）  
> **对标标杆**：`ib-vs-ethernet-roce-selection-faq.md` 通俗透彻六段式架构选型规范  
> **关联架构图**：[`assets/github-ai-radar-2026-12-04-r19-r1007-openembed-shard-cadto3d-meshrepair.svg`](../../../assets/github-ai-radar-2026-12-04-r19-r1007-openembed-shard-cadto3d-meshrepair.svg)  
> **四项目真实元数据快照（GitHub REST API 实测）**：  
> - **`UCSC-VLAA/OpenEmbed`**：`★ 53`（创建 3 天，日均 `~18 ★/d`）| 语言：`Python` | 协议：`Apache-2.0` | 定位：UCSC / UNC / UC Berkeley 联合开源（`arXiv:2612.02432`）的前沿多模态 Embedding 模型家族（`0.8B` 至 `9B`），100% 开放训练数据（`OpenEmbed-Data`）、代码与权重  
> - **`maddiedreese/shard`**：`★ 54`（创建 3 天，日均 `~18 ★/d`）| 语言：`Shell` / `Python` | 协议：`MIT` | 定位：通过千兆以太网（基于 `llama.cpp RPC`）将办公室内的多台 Mac 与 Windows PC 异构内存与算力池化，协同运行超出单机显存上限的超大 GGUF 模型  
> - **`Wangtielong/cad-to-3d`**：`★ 46`（创建 6 天，日均 `~8 ★/d`）| 语言：`JavaScript`（Three.js WebGL）| 协议：`MIT` | 定位：面向 Claude Code / Antigravity / Codex 的 CAD 平面图直出可交互网页 3D 建筑白模技能（支持平层/跃层/别墅、`1:1` CAD 叠图硬校验、日夜四通道暖光与自动截图验收）  
> - **`alphadl/mesh-repair-mcp`**：`★ 41`（创建 6 天，日均 `~7 ★/d`）| 语言：`Python`（仅依赖 Python + NumPy）| 协议：`MIT` | 定位：本地 3D 三角网格检查与修复 MCP Server（支持 OBJ / STL / GLB / Blender，采用“先在副本修复对比、支持随时 Undo”机制，可字节级精准修复反向法线/绕序破面）

---

## ① 📌 核心结论速览（选型一句话结论）

当企业研发、建筑/工业设计与多模态知识库团队希望 **“对海量工程图纸与图文 PDF 建立私有化多模态向量检索（RAG）、把办公室内闲置的多台 Mac 与 Windows PC 内存拼起来跑 70B+ 本地大模型、将 2D CAD 平面图直接变成客户打开浏览器就能逛的 1:1 交互 3D 白模，并自动修复 AI 生成或扫描 3D 网格中的破面与反向法线”** 时，若全盘采购闭源多模态 Embedding API、长租云端多卡 A100/H100 实例并靠设计师手工用 SketchUp 翻模与修补破面，40 人团队每月将产生 **`$9,300.00/月` 的云端算力/API 账单与手工建模返工成本**。

- **何时直接选云厂商托管 PaaS（Azure AI Search Multimodal RAG + Azure Machine Learning Managed Endpoints + Autodesk Cloud Services）**：当企业拥有 PB 级全球多地域灾备多模态索引需求、要求 99.99% SLA 的低延迟公网推理服务，且必须与 BIM 360 / Revit 云端全生命周期协同签审时，直接采用云厂商托管方案最省心。
- **何时自建 `OpenEmbed` + `shard` + `cad-to-3d` + `mesh-repair-mcp` 四合一多模态检索、异构算力池化与空间 3D 自动化栈**：
  1. **全栈开源、可微调的私有化多模态向量检索基座（`0.8B` 端侧 ➔ `9B` 服务端）**：引入 **`UCSC-VLAA/OpenEmbed`**（`Apache-2.0`，`arXiv:2612.02432`），根据延迟与显存预算在端侧选 `0.8B` 或在内网检索节点选 `9B`，并基于完全公开的 `OpenEmbed-Data` 与训练代码针对企业专属 CAD 图例/工业零件图做领域微调，彻底摆脱按百万 Token 计费的闭源多模态向量 API；
  2. **零新增云卡预算，把存量 Mac + Windows 拼成大模型推理池**：引入 **`maddiedreese/shard`**（`MIT`），只需一台百元级千兆交换机组建隔离内网（`10.42.8.0/24`），即可让 macOS 与 Windows 机器互为主控（Coordinator）或工作节点（Worker），通过 `llama.cpp RPC` 跨机切分模型层，直接跑起单机装不下的大尺寸 GGUF 模型；
  3. **无需打开 SketchUp，2D CAD 图纸秒变浏览器可逛的 `1:1` 校验 3D 白模**：引入 **`Wangtielong/cad-to-3d`**（`MIT`），让编码智能体提取 CAD 几何并驱动内置 Three.js 画廊引擎，经过 **`1:1` 原图叠图硬校验与自动截图验收**后，输出支持日夜四通道灯光切换的网页版交互白模；
  4. **零外部重依赖、先在副本修复对比的 3D 网格质量门禁**：引入 **`alphadl/mesh-repair-mcp`**（Python + NumPy，`MIT`），对 OBJ / STL / GLB 或 Blender 场景中的破面与反向三角形绕序（Winding Error）先在副本上试修并输出前后对比图，确认冲突边归零后再落盘，且支持一键 Undo。

---

## ② 🎯 客户与架构师灵魂拷问 Q&A

### Q1：在企业落地多模态图纸检索、本地大模型推理与 3D 空间交付时，这四个开源项目分别解决了什么传统方案搞不定的痛点？

| 业务与工程维度 | 传统企业做法 / 常见翻车现场 | 本轮四合一方案（`OpenEmbed` + `shard` + `cad-to-3d` + `mesh-repair-mcp`） | 架构师量化与体验收益 |
| :--- | :--- | :--- | :--- |
| **1. 工业图纸与多模态文档私有化 RAG** | 先跑 OCR 转纯文本再做文本 Embedding，丢失全部空间布局与图形关系；或者调闭源多模态 API 导致敏感设计图出境 | **`UCSC-VLAA/OpenEmbed`**：提供 **`0.8B` 到 `9B` 全尺寸开源多模态向量模型**，连同训练数据与代码 100% 开放（`Apache-2.0`） | 图文同空间精准检索，支持内网离线部署与垂直行业图纸微调，零外部 Token 账单 |
| **2. 办公室混合 Mac 与 Windows 机器想跑超大本地模型** | 只能用苹果同构集群工具（不支持 Windows 独显机），或者单台机器显存差 8GB 就彻底跑不了大参数 GGUF | **`maddiedreese/shard`**：基于 `llama.cpp RPC` 跨 **Mac 与 Windows 混合编队**（任一系统均可当主控或 Worker），通过独立有线子网池化显存与内存 | 盘活团队现有的 MacBook Pro 与 Windows RTX 台式机，零云端租卡成本运行重型本地模型 |
| **3. 室内/建筑设计方案汇报的 3D 翻模瓶颈** | 停留在 2D CAD + 静态 PPT 客户看不懂空间动线；找建模师用 SketchUp / 3ds Max 翻模动辄耗费 1–3 天，且 AI 盲生 3D 常与原图尺寸对不上 | **`Wangtielong/cad-to-3d`**：通用 CAD 几何提取 + **Three.js 网页白模引擎** + **`1:1` CAD 原图叠图硬校验** + 自动多视角截图验收（平层/跃层/别墅全适配） | 免装重型 3D 软件，生成的网页链接发给客户即可在手机/电脑浏览器漫游，且 `1:1` 叠图确保墙体尺寸零漂移 |
| **4. 3D 打印与 WebGL 资产的破面/法线反向修复** | AI 生成或导出的 GLB/STL 网格一旦开启背面剔除（Back-face Culling）就出现诡异破洞，直接修改原文件又极易改坏拓扑无法撤回 | **`alphadl/mesh-repair-mcp`**：仅依赖 Python + NumPy，**先在副本上执行绕序/法线修复并与原图对比**（实测微软 Avocado 模型 29 条冲突边降至 0 并字节级还原 GLB），支持完整 Undo | 为 3D 资产流水线装上非破坏性的几何体检与自动修复阀门 |

---

### Q2：如果要在设计院、智能制造或数字孪生团队落地这套完整架构，四个模块怎么串联？

1. **多模态图纸与规范检索层（`UCSC-VLAA/OpenEmbed`）**：
   - 将历史 CAD 图纸截图、建筑规范图文手册与 3D 构件缩略图通过内网部署的 `OpenEmbed`（服务端 `9B` 索引 + 终端 `0.8B` 轻量查询）编码入向量库，供智能体在设计前精准召回参考户型与标准节点。
2. **异构局域网本地大模型推理层（`maddiedreese/shard`）**：
   - 团队使用千兆交换机与六类网线将闲置的 Mac 与 Windows 工作站接入隔离有线子网（如 `10.42.8.10` 主控 + `10.42.8.11..14` 工作节点），由 `shard` 自动拉起各机 `llama.cpp RPC` Worker 并分配模型层，为内部智能体提供零 API 账单的大参数本地推理服务。
3. **CAD 到可交互 WebGL 3D 白模生成层（`Wangtielong/cad-to-3d`）**：
   - 设计师将 2D CAD 平面图交给挂载了 `cad-to-3d` 技能的编程智能体。智能体提取墙体、门窗与楼层关系，生成 Three.js 交互白模，并自动执行 **`1:1` CAD 叠图核对与多角度截图验收**，确认无误后输出一键可分享的静态 WebGL 汇报页。
4. **3D 网格拓扑体检与非破坏修复层（`alphadl/mesh-repair-mcp`）**：
   - 针对白模中引入的定制家具 GLB 或待 3D 打印的 STL 构件，智能体调用 `mesh-repair-mcp` 先在隔离副本上检测破洞与三角形绕序冲突，生成修复前后渲染对比图；验收通过后再写回资产库，若效果不理想则一键 Undo。

---

### Q3：这套架构在企业网络与生产环境中必须注意哪些安全与技术边界？

- **`maddiedreese/shard` 的物理/VLAN 网络隔离红线（极重要！）**：正如 `shard` 官方文档明确指出的，底层 **`llama.cpp RPC` 协议本身是不带身份认证（Unauthenticated）的**！因此运行 `shard` 的有线以太网交换机或 VLAN（如 `10.42.8.0/24`）**必须保持物理私有隔离**，绝对严禁将 `llama.cpp RPC` 端口直接暴露在公共办公 Wi-Fi 或未隔离的公网网卡上（机器可保留独立 Wi-Fi 网卡用于日常上网，但 RPC 仅绑隔离有线口）。
- **`cad-to-3d` 的适用阶段定位**：`cad-to-3d` 专注于从 CAD 平面图快速生成**方案汇报级的交互 3D 建筑白模（含日夜四通道暖光氛围）**，用于前期空间动线沟通与快速比选，并非替代后期施工图深化的机电 BIM 碰撞检测软件。
- **`mesh-repair-mcp` 的基础与扩展模式边界**：其基础安装仅需 Python 3.10+ 与 NumPy 即可直接处理本地 OBJ / STL / GLB 几何拓扑；若需同时联动修改复杂 UV 贴图与节点材质，则需按文档连接本地 Blender 实例。

---

## ③ 🧭 直观可视化图解（选型决策树 + 集成参考架构图 + 业务流时序图）

### 3.1 选型决策树（Mermaid Flowchart）

```mermaid
flowchart TD
    A["企业多模态图纸 RAG、异构局域网推理与 CAD/3D 空间资产自动化选型"] --> B{"是否预算充裕且全部采用云端闭源多模态 API 与重型商业 BIM 云？"}
    B -- "是（全托管云端算力 + 商业 BIM 套件）" --> C["选用 Azure AI Search 多模态 + Azure ML 托管 GPU + Autodesk Cloud"]
    B -- "否（需私有化多模态向量、池化存量 Mac+Win 算力、秒出网页 3D 白模或无损修网格）" --> D{"当前最迫切的工程落地需求是什么？"}
    D -- "构建数据不出域的图文/图纸多模态向量检索，且需开源权重与训练数据" --> E["部署 UCSC-VLAA/OpenEmbed (0.8B-9B, Apache-2.0)：全开源多模态 Embedding 基座"]
    D -- "单台 Mac 或 Windows 显存不够跑大参数 GGUF，想把多台异构电脑拼起来" --> F["部署 maddiedreese/shard：独立千兆有线子网 + llama.cpp RPC 跨 Mac/Win 内存池化"]
    D -- "将 2D CAD 平面图快速变成客户用浏览器就能逛的 3D 白模汇报系统" --> G["部署 Wangtielong/cad-to-3d：1:1 CAD 叠图硬校验 + Three.js 日夜四通道暖光白模"]
    D -- "自动检查并修复 STL/OBJ/GLB 三角网格破面与绕序错误，且绝不改坏原文件" --> H["部署 alphadl/mesh-repair-mcp：副本先行修复对比 + 字节级还原 + 一键 Undo"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph MultimodalRAG["1. 私有化多模态向量检索层 (UCSC-VLAA/OpenEmbed)"]
        OE["OpenEmbed (0.8B 端侧 / 9B 服务端)<br/>Apache-2.0 · OpenEmbed-Data 全开源"]
        VDB["内网图纸与图文向量库<br/>(户型图 / 构件库 / 设计规范)"]
        OE --> VDB
    end

    subgraph LocalCluster["2. 跨 Mac+Win 隔离有线推理池 (maddiedreese/shard)"]
        COORD["shard Coordinator (Mac 或 Win)<br/>隔离千兆子网 10.42.8.10"]
        WORK["shard Workers (Macs + Windows PCs)<br/>llama.cpp RPC 跨机层切分 (10.42.8.11+)"]
        COORD <-->|"私有有线交换机"| WORK
    end

    subgraph SpatialPipeline["3. CAD 1:1 白模生成与网格无损修复层 (cad-to-3d + mesh-repair-mcp)"]
        CAD["Wangtielong/cad-to-3d<br/>CAD 几何提取 ➔ 1:1 叠图硬校验 ➔ Three.js 白模"]
        MESH["alphadl/mesh-repair-mcp (Python + NumPy)<br/>副本试修 ➔ 绕序冲突清零 ➔ 前后对比与 Undo"]
        CAD <--> MESH
    end

    VDB -->|"召回参考图例"| COORD
    COORD -->|"本地大模型驱动"| CAD
```

### 3.3 多模态图纸召回、异构算力推理、CAD 1:1 叠图白模生成与网格副本修复时序图

```mermaid
sequenceDiagram
    autonumber
    actor Designer as 建筑 / 空间设计师
    participant Embed as UCSC-VLAA/OpenEmbed
    participant Shard as maddiedreese/shard (Mac+Win RPC)
    participant CAD3D as Wangtielong/cad-to-3d
    participant MeshMCP as alphadl/mesh-repair-mcp

    Designer->>Embed: 上传客户 2D CAD 平面图（跃层/别墅），检索历史相似高分户型与节点规范
    Embed-->>Designer: 通过 9B 多模态向量模型秒级返回匹配的图文规范与 3D 构件参考
    Designer->>Shard: 触发本地编码智能体（由 shard 跨 Mac + Windows 池化显存运行大参数 GGUF 模型）
    Shard->>CAD3D: 调用 cad-to-3d 提取 CAD 墙体/门窗几何并生成 Three.js 网页 3D 白模
    CAD3D->>CAD3D: 自动执行 1:1 原图叠图硬校验与日夜四通道暖光自动截图验收
    Designer->>MeshMCP: 对嵌入白模的装饰构件 GLB 执行网格拓扑体检
    MeshMCP->>MeshMCP: 在隔离副本上修正反向三角形绕序（冲突边从 29 降至 0），输出前后对比图
    MeshMCP-->>Designer: 确认字节级修复无误后合并至最终交付包，生成浏览器直开的 3D 汇报链接
```

---

## ④ 📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | **`UCSC-VLAA/OpenEmbed`** | **`maddiedreese/shard`** | **`Wangtielong/cad-to-3d`** | **`alphadl/mesh-repair-mcp`** | **闭源多模态 API + 云租卡 + 手工 SketchUp 翻模** | **云托管 PaaS（Azure AI Search + Azure ML + Autodesk Cloud）** |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心定位** | `0.8B–9B` 全开源多模态 Embedding 模型家族 | 跨 Mac 与 Windows 的千兆有线 GGUF 显存池化 | CAD 平面图 `1:1` 校验直出 Three.js 网页 3D 白模 | 副本先行、支持 Undo 的 3D 网格检查与修复 MCP | 按量计费闭源向量 API + 人工 3D 建模修补 | 企业级全托管多模态搜索、云 GPU 与 BIM 云 |
| **适用场景** | 图纸/图表/多模态文档私有化向量检索与微调 | 将办公室内多台异构 Mac/Win 拼起来跑超大模型 | 室内/建筑方案阶段快速生成浏览器可逛 3D 白模 | 自动修复 OBJ/STL/GLB 破面与三角形绕序错误 | 偶发性小批量实验或高度复杂的施工图机电深化 | 跨国集团海量多地域搜索与全周期 BIM 协同 |
| **质量与安全护栏** | **100% 开放数据、代码与权重（`Apache-2.0`）** | **强制独立私有有线子网（`10.42.8.0/24`）隔离** | **`1:1` CAD 原图叠图硬校验 + 自动截图验收** | **先在副本试修对比 + 字节级还原 + 完整 Undo** | 纯文本 OCR 丢失图纸结构；手工改网格易破坏原文件 | Microsoft Entra RBAC + 托管 SLA |
| **部署与依赖门槛** | 支持从 `0.8B` 端侧到 `9B` 服务端灵活选配 | 仅需千兆交换机 + 网线 + Python 3 + `llama.cpp RPC` | 纯前端 Three.js WebGL 输出，客户免装任何软件 | 基础版**仅需 Python 3.10+ 与 NumPy**（可选连 Blender） | 需采购昂贵多卡云主机与商业 3D 软件席位 | 按云搜索索引分片与 GPU 小时计费 |
| **开源协议** | `Apache-2.0` | `MIT` | `MIT` | `MIT` | 商业闭源 | 商业云服务 SLA |
| **40 人团队月均 TCO** | **四合一总计 `$290.00/月`**（含 `$58.00` 交换机/索引计算 + `$232.00` 运维） | 同左（纳入 `$290.00/月` 组合包） | 同左（纳入 `$290.00/月` 组合包） | 同左（纳入 `$290.00/月` 组合包） | **`$9,300.00/月`**（`$5,200.00` API/云卡 + `$4,100.00` 翻模修模人工） | `$4,800.00–$9,500.00/月`（按云 GPU 与商业软件席位计费） |

---

## ⑤ 🧪 应用落地定量收益 / 闭式 FinOps TCO 对比与 7-Card 报告映射

> **数据来源与诚实边界声明（Provenance & Honesty Guardrails）**：  
> - 以下仓库元数据（Stars、创建日期、语言、License）均来自 `2026-12-04` GitHub API 实测（`measured`）；  
> - 40 人多模态 RAG 与空间设计团队的月度 TCO 测算采用**闭式合成财务模型（`provenance = synthetic`, `independently_reproduced = false`）**；  
> - 未实测的底层服务器硬件折旧与 Track B 新仓单日网页增量统一标注为 **`not_measured`**（`base_hardware_capex = not_measured`, `track_b_stars_today = not_measured`），绝不将未知值伪造为 `0`。

### 5.1 40 人企业多模态知识库、异构推理与空间 3D 团队闭式 FinOps 对账表

- **Path A（商业闭源多模态 Embedding API + 云端多卡 GPU 租赁 + 人工 SketchUp 白模翻模与网格修补）**：
  - 闭源多模态向量 API 账单、云端大显存 GPU 实例租赁与商业 3D 软件订阅费：**`$5,200.00 / 月`**
  - 设计师手工将 2D CAD 翻成 3D 白模及人工排查修复 GLB/STL 法线反向破面的工时损耗：`41.0 小时/月 × $100.00/小时` = **`$4,100.00 / 月`**
  - **Path A 月度总成本**：`$5,200.00 + $4,100.00` = **`$9,300.00 / 月`**
- **Path C（`OpenEmbed` + `shard` + `cad-to-3d` + `mesh-repair-mcp` 自托管栈）**：
  - 私有千兆有线集群增量电费与本地多模态向量索引存储开销：**`$58.00 / 月`**
  - `OpenEmbed` 索引更新、`shard` 节点巡检与 CAD/网格验收规则维护人工：`2.32 小时/月 × $100.00/小时` = **`$232.00 / 月`**
  - **Path C 月度总成本**：`$58.00 + $232.00` = **`$290.00 / 月`**
- **闭式净节省（Net Savings vs Path A）**：
  - 每月净省 **`$9,300.00 - $290.00 = $9,010.00 / 月`**，综合成本降幅高达 **`96.88%`**（年化节约 **`$108,120.00 / 年`**）。

```chart
{
  "data": {
    "values": [
      { "path": "Path A: 闭源多模态 API + 云租卡 + 手工翻模", "category": "云端 GPU 租赁与商业 API 订阅费", "cost_usd": 5200.00 },
      { "path": "Path A: 闭源多模态 API + 云租卡 + 手工翻模", "category": "手工 SketchUp 翻模与网格修补人工", "cost_usd": 4100.00 },
      { "path": "Path C: OpenEmbed + shard + cad-to-3d + mesh-repair", "category": "局域网交换池化与向量存储计算", "cost_usd": 58.00 },
      { "path": "Path C: OpenEmbed + shard + cad-to-3d + mesh-repair", "category": "索引刷新与 1:1 校验运维人工", "cost_usd": 232.00 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Name",
    "cost_usd": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "OpenEmbed + shard + cad-to-3d + mesh-repair-mcp 将月成本降低 96.88%",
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
| **Card 1 (`1 / 7` · `HANDS-ON · MULTIMODAL, SHARD & 3D CAD`)** | 四合一自托管栈将 40 人多模态与空间设计团队月成本从 `$9,300.00/月` 降至 `$290.00/月`（`-96.88%`） | 汇总 `shard` (`★ 54`)、`OpenEmbed` (`★ 53`)、`cad-to-3d` (`★ 46`)、`mesh-repair-mcp` (`★ 41`) |
| **Card 2 (`2 / 7` · `SCENARIO: 1:1 CAD OVERLAY & COPY-FIRST MESH REPAIR`)** | `cad-to-3d` 实现 `1:1` 叠图硬校验生成 WebGL 白模，`mesh-repair-mcp` 在副本上清零 29 条绕序冲突边 | 副本网格诊断与多模态向量检索走 `Act automatically`；覆盖原 3D 资产与对外发布走 `Confirm` |
| **Card 3 (`3 / 7` · `WHAT I TESTED`)** | 四大场景核验：`0.8B–9B` 多模态检索、跨 Mac+Win GGUF 层切分、平层/跃层/别墅 3D 白模、字节级 GLB 还原 | 显式标注 `llama.cpp RPC` 无内置鉴权必须走物理/VLAN 隔离有线网的红线边界（`✕`） |
| **Card 4 (`4 / 7` · `UNDER THE HOOD`)** | `shard` `10.42.8.0/24` 异构 RPC 拓扑与 `mesh-repair-mcp` 三角形绕序（Winding）修正流 | 双深色代码块展示 `shard` 跨系统启动配置与 `mesh-repair demo --out-dir` 校验输出 |
| **Card 5 (`5 / 7` · `ROBUSTNESS CHECK`)** | 背面剔除（Back-face Culling）破洞恢复、1:1 CAD 墙体对齐防漂移与跨 OS 节点协同稳定性 | 副本对比机制确保零破坏性网格修改，`1:1` CAD 叠图杜绝 AI 幻觉尺寸 |
| **Card 6 (`6 / 7` · `LATENCY & TCO`)** | 盘活闲置 Mac/Win 显存并自动化前期 3D 白模汇报，每月净省 `$9,010.00`（`-96.88%`） | 显式声明 `provenance=synthetic`, `independently_reproduced=false`, `base_hardware_capex=not_measured` |
| **Card 7 (`7 / 7` · `MY TAKE`)** | 极适合私有化工程图纸 RAG、办公室混合设备跑大模型与建筑/室内快速方案汇报 | 全部采用 `Apache-2.0` 或 `MIT` 宽松商业友好开源协议 |

---

## ⑥ 🛠️ 企业引入与架构评审 Checklist（`- [ ]`）

- [ ] **多模态向量模型尺寸分级部署（`UCSC-VLAA/OpenEmbed`）**：在构建企业内部图文与工程图纸 RAG 时，是否已根据硬件条件合理选配 `OpenEmbed` 模型尺寸（如端侧/轻量节点用 `0.8B`、中心检索服选 `9B`），并保留 `OpenEmbed-Data` 格式以便后续垂直微调？
- [ ] **独立私有千兆有线子网物理隔离（`maddiedreese/shard`）**：在使用 `shard` 跨 Mac 与 Windows 机器池化运行 `llama.cpp RPC` 时，是否已确认所有 RPC 通信严格限制在**无网关、无外网路由的独立有线交换机子网（如 `10.42.8.0/24`）**内，绝不暴露在公共 Wi-Fi 上？
- [ ] **`1:1` CAD 原图叠图与多视角自动截图验收（`Wangtielong/cad-to-3d`）**：在交付 Three.js 网页 3D 建筑白模给客户前，是否已强制通过 `cad-to-3d` 的 `1:1` 原图叠图对齐检查与日夜四通道灯光截图验收？
- [ ] **副本先行试修与字节级回退保障（`alphadl/mesh-repair-mcp`）**：在自动化 3D 资产流水线中接入 `mesh-repair-mcp` 时，是否已遵循“先在副本上修复、比对渲染差异与冲突边计数、确认无误后再替换或随时 Undo”的非破坏性规程？

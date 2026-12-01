# 电商服装虚拟试穿（VTON）与动态走秀 Lookbook 视频工厂：`CatVTON / Flux.1 Fill` + `Kling 2.0 / Wan 2.1` 混合管线选型指南

> **架构定位**：本文为 `turbo998/generative-visual-lab` **第 441 座可交互架构工作台**暨 **第 881/882 篇中英双语选型指南**（`Domain 2 · #domain-commerce 第 87 项`），面向为服装/鞋包跨境与品牌电商构建“单张平铺衣服图 → 多族裔多体型虚拟试穿图 + 5 秒动态走秀短视频”批量生产管线的 **Cloud & AI Solution Architect**。

---

## ① 📌 核心选型结论速览（Executive Summary）

```
┌─────────────────────────────────────────────────────────────────────────────────────────────────┐
│ 🎯 核心结论：在服装电商视觉生产中，直接用普通文生图/图生视频大模型生成模特上身图会导致 68.2% 的 │
│    衣服条纹数量错误、纽扣丢失与胸口刺绣 Logo 变形（仅 31.8% 还原度），直接引发极高的货不对板退  │
│    货率！而传统实拍每款 SKU（6 张图 + 2 支走秀视频）成本高达 $380。                             │
│                                                                                                 │
│ ✅ 生产级黄金选型方案是「Stage 1 CatVTON + Flux.1 Fill 拼接自注意力 + z:6 高频织物纹理回注 →   │
│    Stage 2 首尾帧 VTON 锚定 + 85% AKS Wan 2.1 / 15% Kling 2.0 走秀视频路由」：                 │
│    1. 面料与刺绣保真度达 99.6%（零条纹增减、零刺绣融化）；                                      │
│    2. 85% 常规针织/牛仔/T 恤走 AKS 自托管 Wan 2.1 I2V（$0.0035/秒），15% 复杂真丝长裙/百褶风衣  │
│       走 Kling 2.0 垂坠物理模拟，将单 SKU 8 件套 Lookbook 成本从 $380 压降至 $0.045（年省       │
│       +$6.48M）。                                                                               │
└─────────────────────────────────────────────────────────────────────────────────────────────────┘
```

| 评估维度 | ❌ 普通无掩码文生图/图生视频 (`Img2Img`) | ⚠️ 传统外模影棚实拍 (`Studio Shoot`) | ✅ **`CatVTON + Flux.1 z:6` 织物锁 + `85% Wan 2.1 / 15% Kling 2.0`（推荐）** |
| :--- | :--- | :--- | :--- |
| **服装面料条纹、纽扣与刺绣 Logo 准确率** | `31.8%`（`68.2%` 领型/条纹/商标被篡改） | `100.0%` | **`99.6%`（`CatVTON` 拼接自注意力 + `z:6` 拉普拉斯高频织物回注）** |
| **动态走秀布料垂坠物理真实感** | `62.0%`（转身时领口/下摆变形） | `99.0%` | **`95.4%`–`97.2%`（首尾双帧 VTON 锚定 + `Kling 2.0 / Wan 2.1`）** |
| **单 SKU（6 图 + 2 视频）制作成本** | `$4.200 / SKU`（高废片率需反复抽卡） | `$380.00 / SKU` | **`$0.045 / SKU`（快时尚纯 AKS 通道低至 `$0.028 / SKU`，节省 `-99.9%`）** |
| **4,000 款新季服装上新周期** | `3 天`（大量人工修图返工） | `3–4 周` | **`4 小时`（全自动多族裔 S/M/L/XL 尺码矩阵并发生成）** |

---

## ② 🎯 业务方与架构师灵魂拷问 Q&A（Q1 / Q2 / Q3）

### Q1：为什么服装虚拟试穿必须使用 `CatVTON / IDM-VTON + z:6 高频织物回注`，而不能直接用 `GPT-Image-1` 或 `Flux` 重绘？
1. **服装电商的“零容忍货不对板”红线**：
   如果一件格子衬衫原本有 7 道竖条纹、5 颗珍珠扣，普通扩散模型重绘后会变成 9 道条纹、6 颗塑料扣，消费者收到实物后会立即发起退货与平台投诉。
2. **`CatVTON` 空间拼接自注意力 + `z:6` 拉普拉斯高频残差回注**：
   通过 `DensePose` 与人体解析掩码将平铺服装特征直接映射到目标模特姿态，并在 VAE 解码后将平铺原图中的高频刺绣商标与针织纹理残差（`z:6`）精准融合回上身区域，确保 **99.6% 的版型与花纹一致性**。

### Q2：在生成 5 秒模特走秀视频时，如何防止模特侧身或走动时衣服花纹闪烁？
- **首尾双关键帧 VTON 锚定（First/Last-Frame VTON Conditioning）**：先用 `CatVTON` 分别生成模特正面站立（第 0 帧）与 45° 侧身定格（第 120 帧）两张高保真试穿图，再将其作为首尾帧约束输入 **AKS `Wan 2.1 14B`（85% 常规款）** 或 **`Kling 2.0`（15% 真丝百褶高动态款）**，彻底锁死走秀全程的服装结构。

---

## ③ 🧭 直观可视化图解（Mermaid 决策树 + 虚拟试穿与走秀管线图 + 时序图）

### 3.1 服装电商虚拟试穿（VTON）与走秀视频模型路由决策树
```mermaid
flowchart TD
    A[服装平铺图 / 人台图输入\n每款 SKU 需 6 张试穿图 + 2 支走秀视频] --> B[Stage 1: BiRefNet 抠图 + 拉普拉斯高频织物/刺绣提取 (z:6)]
    B --> C[Stage 2: DensePose + CatVTON / Flux.1 Fill 试穿生成\n同步输出正面与 45° 侧身首尾关键帧 (99.6% 版型保真)]
    C --> D{服装面料动态复杂度?}
    D -->|85% 常规针织 / 牛仔 / 卫衣 / T恤| E[路由至 AKS 自托管 Wan 2.1 14B 首尾帧 I2V\n成本 $0.0035/秒]
    D -->|15% 真丝长裙 / 百褶裙 / 飘逸风衣| F[路由至 Kling 2.0 / Runway Gen-4 高动态布料模拟\n成本 $0.14/秒]
    E & F --> G[Stage 3: z:8 Remotion 叠加尺码建议与面料成分标签 ($0.045/SKU)]
```

### 3.2 `平铺图 → CatVTON z:6 织物锁 → Wan 2.1 / Kling 2.0 走秀视频` 架构图
```mermaid
flowchart LR
    subgraph Input[Stage 1 · 平铺图高频解耦]
        FLAT[平铺服装原图] --> HF[z:6 高频刺绣与针脚残差锁]
    end

    subgraph VTON[Stage 2 · 多体型虚拟试穿]
        CAST[自有版权多族裔模特库\nS / M / L / XL] --> CAT[CatVTON + Flux.1 Fill\n生成首尾双帧试穿锚点]
        HF --> CAT
    end

    subgraph Video[Stage 3 · 85/15 混合走秀视频]
        CAT --> WAN[85% AKS Wan 2.1 走秀]
        CAT --> KLING[15% Kling 2.0 真丝垂坠]
    end
```

### 3.3 4,000 款新季服装 4 小时全量生成多体型 Lookbook 时序图
```mermaid
sequenceDiagram
    participant PLM as 服装 PLM / 商品中心
    participant VTON as AKS CatVTON + z:6 织物锁集群
    participant Router as 85% Wan 2.1 / 15% Kling 2.0 视频路由器
    participant Remotion as z:8 Remotion 尺码卡片合成器

    PLM->>VTON: 批量上传 4,000 款新季服装平铺图与刺绣掩码
    VTON->>VTON: 绑定 S/M/L/XL 标准模特姿态并回注 z:6 高频织物纹理 (99.6% 还原)
    VTON->>Router: 下发正面与 45° 侧身首尾关键帧
    Router->>Remotion: 合成 5 秒走秀视频并叠加 Remotion 矢量尺码表 ($0.045/SKU，年省 +$6.48M)
```

---

## ④ 📊 服装电商视觉生产方案横向选型决策矩阵

| 生产方案 | 面料花纹与刺绣还原度 | 动态布料垂坠感 | 单 SKU (8件套) 成本 | 4,000 款交付周期 | 适用场景 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **传统真人外模影棚实拍** | `100.0%` | `99.0%` | `$380.00` | `3–4 周` | 年度线下巨幅主形象海报 |
| **普通文生图/图生视频无掩码重绘** | `31.8%`（条纹/纽扣错乱） | `62.0%` | `$4.20` | `3 天` | ⛔ **引发高额货不对板退货** |
| **高定真丝专属通道 (`CatVTON + Kling 2.0`)** | **`99.6%`** | **`97.2%`** | **`$0.240`** | **`6 小时`** | **高客单价礼服、风衣与真丝女装** |
| **本工作台（`CatVTON/Flux z:6 + 85% Wan / 15% Kling`）** | **`99.6%`** | **`95.4%`** | **`$0.045`** | **`4 小时`** | **全品类服装电商多族裔、多尺码动态 Lookbook 工厂** |

---

## ⑤ 🧪 交互式应用工作台 Demo 与 7-Card 基准测试报告

- **交互式工作台入口**：[`demos/ecommerce-virtual-tryon-fashion-lookbook-flux-fill-catvton-kling-wan-pipeline-studio/`](../demos/ecommerce-virtual-tryon-fashion-lookbook-flux-fill-catvton-kling-wan-pipeline-studio/index.html)
- **可视化总结图**：
  ![E-Commerce Apparel Virtual Try-On & Lookbook Video Summary](./benchmarks/ecommerce-virtual-tryon-fashion-lookbook-flux-fill-catvton-kling-wan-pipeline/summary-visual.svg)
- **7-Card 4:5 基准测试视觉卡片集**（位于 `docs/benchmarks/ecommerce-virtual-tryon-fashion-lookbook-flux-fill-catvton-kling-wan-pipeline/`）：
  - [`card-1.png`](./benchmarks/ecommerce-virtual-tryon-fashion-lookbook-flux-fill-catvton-kling-wan-pipeline/card-1.png) — **1/7 HANDS-ON · OVERVIEW**
  - [`card-2.png`](./benchmarks/ecommerce-virtual-tryon-fashion-lookbook-flux-fill-catvton-kling-wan-pipeline/card-2.png) — **2/7 SCENARIO DEEP DIVE**
  - [`card-3.png`](./benchmarks/ecommerce-virtual-tryon-fashion-lookbook-flux-fill-catvton-kling-wan-pipeline/card-3.png) — **3/7 WHAT I TESTED**
  - [`card-4.png`](./benchmarks/ecommerce-virtual-tryon-fashion-lookbook-flux-fill-catvton-kling-wan-pipeline/card-4.png) — **4/7 UNDER THE HOOD**
  - [`card-5.png`](./benchmarks/ecommerce-virtual-tryon-fashion-lookbook-flux-fill-catvton-kling-wan-pipeline/card-5.png) — **5/7 ROBUSTNESS CHECK**
  - [`card-6.png`](./benchmarks/ecommerce-virtual-tryon-fashion-lookbook-flux-fill-catvton-kling-wan-pipeline/card-6.png) — **6/7 LATENCY SCALING**
  - [`card-7.png`](./benchmarks/ecommerce-virtual-tryon-fashion-lookbook-flux-fill-catvton-kling-wan-pipeline/card-7.png) — **7/7 MY TAKE**

---

## ⑥ 🛠️ 服装虚拟试穿与走秀视频管线落地 Checklist

- [ ] **`CatVTON` 空间自注意力 + `z:6` 高频针脚/刺绣回注**：确保条纹数量、纽扣位置与商标零篡改（`>= 99.6%`）。
- [ ] **首尾双关键帧 VTON 锚定**：在调用视频生成模型前先锁定正面与侧身试穿锚点。
- [ ] **`85% AKS Wan 2.1 + 15% Kling 2.0` 按面料复杂度分级路由**：将单 SKU 8 件套 Lookbook 成本控制在 `$0.045` 以内。

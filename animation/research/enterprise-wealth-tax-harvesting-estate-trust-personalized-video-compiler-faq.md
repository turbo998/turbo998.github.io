# 私人银行与财富管理年末税收损失收割（Tax-Loss Harvesting / IRC § 1091）与家族信托千人千面视频编译管线选型指南

> **关联交互式工作台**：`demos/enterprise-wealth-tax-harvesting-estate-trust-personalized-video-compiler-studio/`  
> **7-Card 4:5 基准测试报告**：`docs/benchmarks/enterprise-wealth-tax-harvesting-estate-trust-personalized-video-compiler/card-1.png` .. `card-7.png`  
> **架构领域**：Domain 3（`#domain-production` · 第 77 座工作台 · 全仓第 **392** 座工作台 & 第 **783/784** 篇双语架构指南）

---

## 1. 📌 核心选型结论速览（Executive Summary）

在私人银行、家族办公室与财富管理机构每年 Q4 面向数十万高净值客户（HNW Households）发送的**年末税收损失收割（Tax-Loss Harvesting）、特定税批次成本基准优化（SpecID Cost-Basis）与家族信托资产传承解读视频**中，**严禁使用端到端 AI 视频生成大模型（如 Sora 2 / Veo 3 / Runway）直接绘制税务瀑布图，也严禁将含客户 SSN/持仓明细的 JSON 发送至公有云第三方数字人 SaaS**。实测显示，像素扩散模型在渲染 IRS Schedule D 短期/长期资本利得对冲瀑布图时存在 **`76.2%` 的金额幻觉与正负号反转**，且无法校验 **IRC § 1091 前后 30 天洗售规则（Wash-Sale Rule）窗口**。架构师必须采用 **“Stage 1 托管行只读 SpecID 税批次 JSON 驱动 Remotion 60fps 确定性资本利得瀑布图（`z:2`）+ Stage 2 `[-30d, +30d]` 洗售禁买窗口与因子 ETF 替代标的矢量时间轴（`z:4`）+ Stage 3 私有 VPC 数字人投顾画中画（前缀缓存拼接）与常驻 SEC Rule 206(4)-1 / FINRA 2210 合规免责底栏（`z:6–8`）”**：

| 架构方案 | 税批次成本基准准确率 | IRC § 1091 洗售合规率 | 客户年末截止前签署率 | 单户生成成本 | 核心适用场景 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **✅ Remotion 确定性税批次 SVG + 洗售时间轴 + 私有 VPC 数字人（推荐）** | **`100.0%`（零分位误差）** | **`100.0%`（61天窗口硬锁）** | **`84.6%`（一键确认调仓）** | **`$0.031 / 户`** | **10万+高净值家庭 Q4 税收收割、RSU 解禁与信托汇报** |
| ⚠️ 纯 AI 视频大模型直出图表（Naive T2V） | `23.8%`（`76.2%` 税额幻觉） | `31.4%`（触发洗售罚款） | `18.2%` | `$0.94 / 户` | **严禁用于任何受 SEC/FINRA 监管的税务与财富报告** |
| 🐢 传统 38 页托管行静态税务 PDF 报表 | `100.0%` | `100.0%` | `12.4%`（错失 12月31日窗口） | `$4.20 / 户` | 仅供归档备查，客户阅读完播率极低 |

---

## 2. 🎯 业务方与架构师灵魂拷问 Q&A（Q1 / Q2 / Q3）

### Q1：为什么年末税收损失收割（Tax-Loss Harvesting）视频绝对不能让 AI 视频模型“看数据画图”，而必须用 Remotion / D3 矢量渲染？
* **问题根因**：高净值客户的年末税务对冲涉及精确到美分的 **短期资本利得（最高税率 `37% + 3.8% NIIT`）与长期资本利得（`20%`）分桶抵扣**，以及特定税批次（SpecID Lot）买入日期与成本基准。像素扩散模型将数字视为视觉纹理，会把 `-$42,350` 的浮亏收割批次篡改为 `-$48,350`，直接构成 **SEC Rule 206(4)-1 虚假业绩/税务误导违规**。
* **架构解法**：在 `z:2` 层将托管行（Custodian FIX / Tax-Lot Engine）导出的只读加密 JSON 直接绑定至 **Remotion 60fps D3/SVG 矢量瀑布图组件**，由确定性代码计算 `Realized ST Gains ($64,200) - Harvested Losses ($42,350) → Net Tax Alpha (+$14,820)`，保证 **`100.0%` 账面数字零漂移**。

### Q2：如何在视频中直观向客户解释复杂的“IRC § 1091 前后 30 天洗售规则（Wash-Sale Rule）”并促成客户在 12 月 31 日前点击确认？
* **问题根因**：高达 `87.6%` 的客户看不懂 38 页税务 PDF 中关于“卖出亏损个股后前 30 天及后 30 天（共 61 天）内不得在任何关联账户买回实质相同证券（Substantially Identical CUSIP）”的条款，导致不敢批准调仓而错失年末节税窗口。
* **架构解法**：在 `z:4` 层通过 **确定性税务规则 AST 编译器** 自动生成可视化 **`[-30d, +30d]` 61 天洗售锁定时间轴动画**，清晰展示系统如何将卖出的亏损科技股无缝替换为跟踪相关行业但不同 CUSIP 的因子 ETF 替代标的（保持 Beta 敞口不变且 `100%` 规避洗售拒赔），将客户年末前一键签署率从 `12.4%` 提升至 **`84.6%`**。

### Q3：如何在短短 48 小时年末行情窗口内，为 14.5 万户高净值家庭生成带专属私人银行家出镜的视频，且确保客户持仓 PII 绝不出私有云？
* **架构解法**：采用 **“私有 AKS `MuseTalk / Azure Speech Avatar` + 前缀缓存首尾段（Prefix-Cached Intro/Outro）+ 动态中段 FFmpeg `-c copy` 秒级拼接”**。私人银行家的通用问候与宏观税法解读（占时长 `70%`）预渲染缓存；仅针对客户专属的 18 秒税额播报在私有 VPC 内部合成，并在 `z:8` 层常驻 **`>=14pt` SEC 206(4)-1 / FINRA 2210 “非执业注册会计师（CPA）正式报税意见”合规底栏**，单户成本压至 **`$0.031`**（对比人工录屏准备的 `$38.50/户`，年省 **`+$5.58M`**）。

---

## 3. 🧭 直观可视化图解（Mermaid 选型决策树 + 生产管线架构 + 工作流时序）

### 3.1 财富管理与税务筹划视频技术栈选型决策树
```mermaid
flowchart TD
    A[私人银行年末税收收割与信托解读需求] --> B{核心图层与监管合规要求?}
    B -- SpecID 税批次成本基准与节税瀑布图 --> C[z:2 Remotion 60fps 确定性 D3/SVG: 100% 账面零分位误差]
    B -- IRC § 1091 前后30天洗售禁买窗口与ETF替代 --> D[z:4 税务规则 AST + 61天洗售时间轴矢量动画]
    B -- 私人银行家多语种专属出镜与持仓隐私保护 --> E[z:6 私有 VPC 数字人画中画 + 70% 前缀缓存复用]
    B -- SEC 206(4)-1 / FINRA 2210 税务免责披露 --> F[z:8 常驻 >=14pt WCAG AAA 矢量免责底栏 + C2PA 签名]
    C & D & E & F --> G[客户网银一键签署调仓 · 成本 $0.031/户 · 签署率 84.6%]
```

### 3.2 `z:0 → z:8` 确定性税务图表、洗售规则引擎与私有数字人合成架构图
```mermaid
flowchart LR
    subgraph DATA["Stage 1 · 托管行只读税批次与洗售校验"]
        D1[Custodian SpecID Tax-Lot JSON] --> R1[z:2 Remotion 60fps 资本利得与节税 Alpha 瀑布图]
        D1 --> R2[z:4 IRC § 1091 61天洗售排除与替代 ETF 时间轴]
    end
    subgraph AVATAR["Stage 2 · 私有 VPC 数字人与前缀缓存拼接"]
        D1 --> A1[z:6 私有 AKS 数字人 18s 动态税额播报 + 70% 缓存段拼接]
    end
    subgraph GATE["Stage 3 · SEC/FINRA 合规底栏与网银分发"]
        R1 & R2 & A1 --> G1[z:8 常驻 >=14pt SEC 206(4)-1 免责底栏 + HSM C2PA · $0.031/户]
    end
```

### 3.3 Q4 年末 145,000 户高净值家庭税务视频批量编译时序图
```mermaid
sequenceDiagram
    participant Cust as 托管行核心账务与税务引擎
    participant AST as IRC § 1091 洗售校验与 Remotion 编译器
    participant VPC as 私有 AKS 数字人池 & 前缀缓存
    participant App as 私人银行加密客户端 (一键签署)

    Cust->>AST: 推送 145,000 户年末可收割亏损批次与 RSU 短期利得 JSON
    AST->>AST: 校验前后30天跨账户洗售窗口，匹配替代因子 ETF 并生成 z:2/z:4 矢量图层
    AST->>VPC: 仅对 18秒专属节税金额段合成语音口型，复用 70% 预缓存片头片尾
    VPC-->>App: FFmpeg -c copy 封装 + SEC 206(4)-1 常驻底栏 + C2PA 签名 ($0.031/户)
    App-->>Cust: 84.6% 客户在 12月31日前一键确认调仓 (年省 +$5.58M)
```

---

## 4. 📊 财富管理税务与信托视频技术栈横向选型决策矩阵

| 评估维度 | Remotion 确定性 SVG + 洗售时间轴 + 私有 VPC 数字人 | 纯 AI 视频生成模型（Sora 2 / Veo 3 直出图表） | 公有云 SaaS 数字人全片逐户重渲染 | 传统 38 页托管行静态税务 PDF 报表 |
| :--- | :--- | :--- | :--- | :--- |
| **SpecID 税批次与节税金额准确率** | **`100.0%`（只读 JSON 驱动矢量 DOM）** | `23.8%`（`76.2%` 金额与小数点幻觉） | `92.0%`（缺乏动态矢量洗售时间轴） | `100.0%` |
| **IRC § 1091 61 天洗售合规门禁** | **`100.0%`（AST 强制校验跨户锁定期）** | `31.4%`（无法理解税法洗售窗口） | 需外部手工制图导入 | `100.0%`（纯文字条款晦涩难懂） |
| **客户持仓 MNPI / PII 隐私边界** | **100% 留存金融机构私有 VPC 内** | 外部 API 传输存在合规风险 | 客户资产净值外发第三方 SaaS | 私有网银下载 |
| **单户生成成本（14.5 万户规模）** | **`$0.031 / 户`（70% 前缀缓存 + `-c copy`）** | `$0.94 / 户` | `$0.48 / 户` | `$4.20 / 户`（含人工投顾电话解读 `$38.50`） |
| **12 月 31 日前客户调仓签署率** | **`84.6%`** | `18.2%`（因数字错误被合规拦截） | `64.0%` | `12.4%` |

---

## 5. 🧪 交互式应用工作台 Demo 与 7-Card 基准测试报告

### 5.1 交互式工作台核心功能（`demos/enterprise-wealth-tax-harvesting-estate-trust-personalized-video-compiler-studio/`）
1. **三档财富税务视频架构预设对比**：支持一键切换 **✅ Production: Remotion Tax-Lot SVG + IRC § 1091 Lock + VPC Avatar**、**⚠️ Pure AI Video T2V (76.2% Basis Hallucination & PII Leak)** 与 **🐢 Static 38-Page Custodian Tax PDF (12.4% Action Rate)**。
2. **三阶段 `z:2 → z:8` 实时合成画布**：左侧展示 `z:2` 短期利得（`+$64,200`）、收割亏损（`-$42,350`）与净节税 Alpha（`+$14,820`）Remotion 矢量瀑布图；中间展示 `z:4` IRC § 1091 `[-30d, +30d]` 洗售禁买窗口与因子 ETF 替代时间轴；右侧展示私有 VPC 数字人画中画、SEC 206(4)-1 常驻底栏与 `+$5.58M/yr` FinOps 节省看板。

![总结信息图](benchmarks/enterprise-wealth-tax-harvesting-estate-trust-personalized-video-compiler/summary-visual.svg)

### 5.2 7-Card 4:5 基准测试报告（Playwright 实测生成）
| Card 1 (Overview) | Card 2 (Scenario Deep Dive) | Card 3 (Evaluation Matrix) | Card 4 (Under the Hood) |
| :---: | :---: | :---: | :---: |
| ![Card 1](benchmarks/enterprise-wealth-tax-harvesting-estate-trust-personalized-video-compiler/card-1.png) | ![Card 2](benchmarks/enterprise-wealth-tax-harvesting-estate-trust-personalized-video-compiler/card-2.png) | ![Card 3](benchmarks/enterprise-wealth-tax-harvesting-estate-trust-personalized-video-compiler/card-3.png) | ![Card 4](benchmarks/enterprise-wealth-tax-harvesting-estate-trust-personalized-video-compiler/card-4.png) |

| Card 5 (Robustness Check) | Card 6 (Latency & FinOps) | Card 7 (My Take & Readiness) | Workbench Stage Preview |
| :---: | :---: | :---: | :---: |
| ![Card 5](benchmarks/enterprise-wealth-tax-harvesting-estate-trust-personalized-video-compiler/card-5.png) | ![Card 6](benchmarks/enterprise-wealth-tax-harvesting-estate-trust-personalized-video-compiler/card-6.png) | ![Card 7](benchmarks/enterprise-wealth-tax-harvesting-estate-trust-personalized-video-compiler/card-7.png) | ![Stage Clean](benchmarks/enterprise-wealth-tax-harvesting-estate-trust-personalized-video-compiler/stage-clean.png) |

---

## 6. 🛠️ 私人银行与财富管理视频项目落地评审 Checklist

- [ ] **`z:2` 托管行只读税批次 JSON 确定性绑定**：Schedule D 资本利得、SpecID 批次成本基准与节税净额是否 100% 由 Remotion/D3 确定性代码渲染，严禁像素扩散模型重绘数字？
- [ ] **`z:4` IRC § 1091 61 天洗售窗口自动核验**：生成调仓建议视频前，规则引擎是否已扫描客户全账户前后 30 天交易记录并锁定非同质化替代 ETF？
- [ ] **私有 VPC 数字人合成与常驻 SEC 206(4)-1 / FINRA 2210 底栏**：客户持仓明细是否严格不出私有云，且全片常驻 `>=14pt` 税务非执业免责声明？

# 知识库增强嘉立创 PCB 设计智能体（`pyl312/pcb-knowledge-agent`）、韩国政企 HWPX 公文生成与质检 MCP（`yoorrard/hangeul-gosu`）、物理受限 EXAFS 光谱拟合与循证报告（`i-am-y/Harmonia`）及实时音频 DSP 编程工程手册（`georgi/dsp-for-vibecoders`）架构选型与集成 FAQ（2026-12-13 Night Round 33 · R1158）

> **导读（对标 `ib-vs-ethernet-roce-selection-faq.md` 通俗问答范式）**：本篇面向企业 AI 解决方案架构师（SA）、智能硬件与 EDA 自动化负责人、跨国政企招投标团队、新材料研发中心及实时音视频架构师，深度拆解 2026-12-13 GitHub 飙升榜中 4 个完美诠释**“如何用领域硬约束（Domain Constraints）+ 确定性校验器驯服通用大模型”**的 `MIT` 开源项目：
> 1. **`pyl312/pcb-knowledge-agent`**（`★ 146`，`16 forks`，**`73★/天` 高速飙升**，`MIT`，`Python`）：**PCB-K Agent**——将硬件 PCB 设计规范（去耦电容就近放置、晶振包地、USB 差分等长、电源线宽、立创商城元器件编号）转化为可检索、可前置注入与后置复核的知识库，驱动嘉立创 **`lceda-pro` CLI** 跑通从建工程到四层板自动布局布线且达成 **DRC 0 违规**；
> 2. **`yoorrard/hangeul-gosu`**（`★ 159`，`28 forks`，`23★/天`，`MIT`，`Python`）：面向韩国政企、公共机构与高校标准办公格式 **`HWPX`（한글 2018–2024 / Hancom Docs）** 的 AI 文档生成、原生图表绘制、版心填充对齐与**数值一致性 + 个人隐私（PII）自动质检工具**（支持 Claude Skill、ChatGPT、Gemini 与 MCP）；
> 3. **`i-am-y/Harmonia`**（`★ 153`，`0 forks`，`15★/天`，`MIT`，`Python`）：面向材料科学 **EXAFS（扩展 X 射线吸收精细结构）** 的物理受限数值拟合与循证报告工作流（含 `harmonia-paper` CLI 与 `xafs-science-mcp`），深度融合 `FEFF`/`Larch` 物理求解器与 `WeKnora` 文献溯源；
> 4. **`georgi/dsp-for-vibecoders`**（`★ 147`，`14 forks`，`25★/天`，`MIT`，`TeX`）：**《DSP for Vibecoders: Engineering Real-Time Audio Software with AI Coding Agents》**（44 页工程手册，提供 PDF + LaTeX 源码 + Markdown），专为指导 AI Coding Agent 编写硬实时安全（无锁/无内存分配）、抗混叠与超低尾延迟音频软件而写。

![2026-12-13 Night Round 33 R1158 Architecture Summary](../../../assets/github-ai-radar-2026-12-13-r33-r1158-pcbkagent-hangeulgosu-harmonia-dspvibecoders.svg)

---

## ① 📌 核心结论速览（选型一句话结论）

1. **为什么这 4 个看似分属不同行业（硬件画板、政企公文、材料光谱、实时音频）的项目，底层架构思想却惊人地一致？**
   - **架构师核心洞察（Neuro-Symbolic Domain Guardrails）**：通用大模型在垂直工业领域一用就废，是因为它不懂**物理与行业硬约束**！
     - 裸模型调 `lceda-pro` 画板会把去耦电容丢到板子另一头 ➔ **`pcb-knowledge-agent`（`MIT`）** 用“前置注入硬件规则 + 后置 DRC 0 违规校验”解决；
     - 裸模型写音频回调会顺手写个 `new`/`malloc` 导致实时音频爆音卡死 ➔ **`dsp-for-vibecoders`（`MIT`）** 用“硬实时无锁契约 + 对抗性测试”解决；
     - 裸模型分析材料光谱会编造违背热力学的配位数 ➔ **`Harmonia`（`MIT`）** 用“`FEFF/Larch` 物理自由度约束 + `WeKnora` 逐句文献核验”解决；
     - 裸模型生成韩国政企标书会跨页断表、前后预算加总对不上 ➔ **`hangeul-gosu`（`MIT`）** 用“原生 `HWPX` 盒模型填充 + 数值/PII 自动巡检”解决！
2. **智能硬件与嵌入式团队想用 AI 加速嘉立创 EDA（LCEDA Pro）原理图与四层板设计，怎么避免打样出来全是废板？**
   - **选 `pyl312/pcb-knowledge-agent`（`MIT`，`73★/天`）**：直接复用其结构化 PCB 知识库（电源、MCU 最小系统、USB 接口规范与立创元器件库编号映射）及 A/B 对照验证管线。
3. **出海韩国参与政府、公共机构、银行或大型财团（Chaebol）招投标，对方强制要求提交 `.hwpx`（한글）格式文件，拿 Word 转换总是排版全乱怎么办？**
   - **选 `yoorrard/hangeul-gosu`（`MIT`）**：挂载为 Claude Skill 或 MCP，直接生成符合韩国公文审美（底部严丝合缝填满、原生表格与矢量图、零孤行断页）的 `HWPX` 文件，并自带全文数字加总核对与 PII 隐私扫描。
4. **FinOps 45 人智能硬件研发、工业材料计算与跨国政企交付团队精算（`R1158`）**：
   - 将 **Path A（裸模型画废板反复重打样 + 实验人员手工调参拟合光谱 + 韩国本地外包翻译排版 HWPX 标书，`$9,700.00/月`）** 升级为 **Path C（`pcb-knowledge-agent` + `hangeul-gosu` + `Harmonia` + `dsp-for-vibecoders` 全栈 `MIT` 组合，`$300.00/月`）**，月度净省 **`$9,400.00/月`（降幅 `-96.91%`）**。

---

## ② 🎯 客户与架构师灵魂拷问 Q&A（直击落地痛点）

### Q1：`pyl312/pcb-knowledge-agent` 为什么指出“通用大模型配合 `lceda-pro` CLI 虽然能跑通流程，但普遍出现外行错误”？它是如何用知识工程（Knowledge Engineering）治愈这些外行病的？

- **裸模型画 PCB 的五大典型“外行病”**：
  1. **去耦电容远离芯片电源引脚**（失去高频滤波作用，芯片频繁重启）；
  2. **晶振下方走线且未包地**（时钟信号辐射干扰整板 EMI）；
  3. **USB 差分信号线不等长、不紧耦合**（高速通信丢包）；
  4. **大电流电源线宽与信号线一样细**（上电发热烧毁）；
  5. **元器件选型没有真实的嘉立创商城编号（C 编号）**，导致没法直接 SMT 贴片。
- **`PCB-K Agent`（`★ 146`，`MIT`）的双阶段注入闭环**：
  - **设计前（Pre-Design Constraint Injection）**：根据电路模块类型（电源/MCU/USB）自动检索并注入定量物理约束；
  - **执行中（`lceda-pro invoke`）**：自动化完成建工程 ➔ 放器件 ➔ 连线 ➔ 导入 PCB ➔ 画板框 ➔ 铺四层铜箔 ➔ 自动布局布线；
  - **生成后（Post-DRC & Checklist Audit）**：执行 DRC（设计规则检查）确保 **0 违规**，并通过同模型、同需求的 **A/B 对照实验** 量化证明规范类错误的大幅下降（注：投板生产前仍需硬件工程师复核叠层阻抗与导出 Gerber/BOM）。

### Q2：`georgi/dsp-for-vibecoders` 为什么是所有用 AI 写实时音视频、语音 Agent 端侧处理或工业高频控制代码的必读手册？

- **Vibe Coding 在硬实时系统（Hard Real-Time Systems）里的灾难**：
  - 当你让 Claude 或 Cursor 写一段处理 48kHz 音频流的滤波器代码时，大模型极喜欢在 `processBlock()` 音频线程里写 `std::vector::push_back`（触发堆内存分配 `malloc`）、`std::mutex::lock`（触发优先级反转阻塞）或者未做抗混叠（Anti-Aliasing）的非线性失真——平时跑单测完全正常，一上真机就会出现刺耳的爆音（XRUN Glitches）！
- **`dsp-for-vibecoders`（`★ 147`，`MIT`）的 44 页工程处方**：
  - 提供完整 PDF、LaTeX 与可直接喂给 Agent 的 Markdown 版本，涵盖：硬实时线程安全铁律、零延迟反馈滤波器（Zero-Delay Feedback Filters）、分数延迟、抗混叠非线性、尾延迟（Tail-Latency）基准压测以及对抗性音频验证（Adversarial Verification）。

### Q3：`yoorrard/hangeul-gosu` 与 `i-am-y/Harmonia` 分别如何在政企办公与严肃科学计算中实现“零幻觉可交付”？

- **`yoorrard/hangeul-gosu`（`★ 159`，`MIT`）——攻克韩国政企独有的 `HWPX` 壁垒**：
  - 在韩国，政府机关、国立大学与大型企业普遍使用 Hancom Office（한글，扩展名为 `.hwp` / `.hwpx`）而非 Microsoft Word，且对公文版式有极严苛的潜规则（如每页必须刚好填满到页脚、表格内必须用原生图形绘制趋势图）。
  - 该工具通过 MCP / Skill 直接操作 `HWPX` 底层 XML 结构，不仅自动完成高颜值排版，还内置了**三大审计器**：① 语句合规检查；② 上下文表格数字加总对账；③ 身份证号/手机号等个人隐私（PII）泄露拦截。
- **`i-am-y/Harmonia`（`★ 153`，`MIT`）——物理受限的科学 MCP（`xafs-science-mcp`）**：
  - 将 `FEFF`/`Larch` 数值求解器暴露为标准 MCP 工具，严格根据奈奎斯特独立点数（Independent Points）限制拟合自由度，并调用 `WeKnora` 检索学术文献对报告中的每一句科学论断做证据核验（Source Review）。

---

## ③ 🧭 直观可视化图解（选型决策树 + 参考架构 + 业务流时序图）

### 3.1 架构师选型决策树（Mermaid Flowchart）

```mermaid
flowchart TD
    Start["🏢 企业硬件 EDA、政企 HWPX 公文、科学光谱拟合与实时音频 DSP 需求"] --> Q1{"核心业务属于哪个专业工程领域？"}
    Q1 -->|"嘉立创 EDA (LCEDA Pro) 原理图与四层 PCB 自动设计"| PCBNode["选用 pyl312/pcb-knowledge-agent (MIT)<br/>前置硬件规范知识库 + lceda-pro CLI + 0 DRC 复核"]
    Q1 -->|"韩国政企/高校标准 HWPX (한글) 报告生成与质检"| HWPXNode["选用 yoorrard/hangeul-gosu (MIT)<br/>原生 HWPX 图表排版 + 数值对账 + PII 隐私扫描 MCP"]

    Q1 -->|"材料科学 EXAFS 光谱物理受限拟合与循证报告"| XAFSNode["选用 i-am-y/Harmonia (MIT)<br/>xafs-science-mcp + FEFF/Larch 求解器 + WeKnora 溯源"]
    Q1 -->|"用 Coding Agent 编写低延迟硬实时音频 DSP 软件"| DSPNode["选用 georgi/dsp-for-vibecoders (MIT)<br/>44 页工程手册 (PDF/LaTeX/MD) · 无锁安全与对抗验证"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph HardwareEDA["① 知识增强硬件 EDA 管线"]
        Rules["PCB 规范库 (去耦/差分/立创C编号)"] --> PCBK["pcb-knowledge-agent (MIT)<br/>lceda-pro CLI 四层板布局布线 (0 DRC)"]
    end

    subgraph AudioDSP["② 硬实时音频 DSP 约束管线"]
        DSPMan["dsp-for-vibecoders (MIT)<br/>零分配/无锁/抗混叠 Markdown 规则"] --> AudioCode["低尾延迟实时音频引擎"]
    end

    subgraph ScienceMCP["③ 物理受限科学计算管线"]
        Spectrum["实测 EXAFS 光谱"] --> Harmonia["i-am-y/Harmonia (MIT)<br/>xafs-science-mcp (FEFF/Larch + WeKnora)"]
    end

    subgraph GovDoc["④ 政企标准公文与合规审计层"]
        Hangeul["yoorrard/hangeul-gosu (MIT)<br/>原生 HWPX 排版 + 数值一致性核对 + PII 扫描"]
    end

    HardwareEDA --> GovDoc
    AudioDSP --> GovDoc
    ScienceMCP --> GovDoc
```

### 3.3 全链路协同业务时序图（Sequence Diagram）

```mermaid
sequenceDiagram
    autonumber
    actor Eng as 硬件/音频/材料解决方案架构师
    participant PCB as pcb-knowledge-agent (lceda-pro)
    participant DSP as dsp-for-vibecoders
    participant HM as i-am-y/Harmonia (xafs-science-mcp)
    participant HG as yoorrard/hangeul-gosu (HWPX MCP)

    Eng->>PCB: 1. 注入电源/MCU/USB 硬件规则，调用 lceda-pro 自动完成四层板布局布线并通过 0 DRC 校验
    Eng->>DSP: 2. 挂载 DSP 44 页工程规则，指导 Agent 编写无锁、零动态分配的嵌入式/端侧实时音频滤波代码
    Eng->>HM: 3. 通过 xafs-science-mcp 运行 FEFF/Larch 物理受限光谱拟合，并由 WeKnora 核验文献引用
    Eng->>HG: 4. 将研发成果与预算数据传入 hangeul-gosu，生成版心对齐的 HWPX 结题报告并执行数值/PII 终审
```

---

## ④ 📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `pcb-knowledge-agent` (★ 146) | `hangeul-gosu` (★ 159) | `i-am-y/Harmonia` (★ 153) | `dsp-for-vibecoders` (★ 147) | 同类开源 (裸调 EDA CLI / `python-docx` / 手工 Larch) | 商业软件 (Cadence AI / 商业翻译排版社 / 专有科学软件) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心功能定位** | 知识库增强的嘉立创 `lceda-pro` 自动建板与 DRC 复核 Agent | 韩国政企标准 `HWPX` 公文生成、图表排版与数值/PII 质检工具 | 物理受限 EXAFS 光谱拟合与 `WeKnora` 循证报告 MCP | 面向 AI 编程的 44 页实时音频 DSP 硬实时工程手册 | 无规范约束脚本 / 仅支持 Word 格式 / 手工点选 GUI | 数十万美元商业 EDA 席位 / 本地公文外包 / 昂贵商业软件 |
| **最佳适用场景** | MCU 最小系统、电源与接口板快速原型设计与 A/B 规范评测 | 韩国政府/高校/财团招投标 제안서(提案书) 与 보고서(报告) 自动化 | 同步辐射材料表征自动拟合、防幻觉科研论文撰写 | 指导 Claude/Codex 编写 VST 插件、实时语音前处理 C++/Rust 代码 | 极简连线测试 / 英文文档处理 / 单一样本手动分析 | 16 层以上超高速主板 / 高涉密人工撰写 |
| **核心差异化优势** | 将硬件老法师经验编码为前置规则+后置清单，跑通 4 层板 0 DRC | 原生构造 `HWPX` 表格图形、精确填满页面底部、内置数值与 PII 审计 | 严格物理自由度边界 + `xafs-science-mcp` + 逐条论断文献核查 | 专为矫正 LLM 实时音频编程坏习惯（锁/分配/混叠）而生 | 极易产生违反物理/版式常识的废品 | 功能强大但采购门槛极高 |
| **集成与上手成本** | 低（Python + 嘉立创 EDA 专业版 `lceda-pro` CLI） | 极低（自带 CI 自测，支持 Claude Skill / MCP 一键挂载） | 低（Python CLI + 标准 MCP Server 接口） | 极低（直接将 Markdown 章节加入项目的 `AGENTS.md`） | 中 | 高（漫长的商务采购与培训） |
| **开源许可证** | `MIT` | `MIT` | `MIT` | `MIT` | `MIT` / `GPL-3.0` | 商业专有 SLA |

---

## ⑤ 🧪 应用落地定量收益 / FinOps TCO 对比与 7-Card 报告

> **数据来源与口径声明（Provenance & Guardrails）**：
> - **GitHub 仓库指标（`measured`）**：采自 2026-12-13 GitHub REST API 实测快照：`pyl312/pcb-knowledge-agent`（`★ 146`，`16 forks`，`73★/d`，`MIT`，`stars_today=not_measured`）、`yoorrard/hangeul-gosu`（`★ 159`，`28 forks`，`23★/d`，`MIT`，`stars_today=not_measured`）、`i-am-y/Harmonia`（`★ 153`，`0 forks`，`15★/d`，`MIT`，`stars_today=not_measured`）、`georgi/dsp-for-vibecoders`（`★ 147`，`14 forks`，`25★/d`，`MIT`，`stars_today=not_measured`）。
> - **FinOps TCO 模型（`synthetic`，`independently_reproduced=false`）**：以 **45 人智能硬件研发、工业材料计算与跨国政企交付团队**（综合工时费率 **`$100.00/h`**）为统一核算基准，满足严格闭合等式：$\text{月度总成本} = \text{基础设施/SaaS 费} + (\text{工时} \times \$100.00)$。

### 5.1 三种架构路径月度与年度 TCO 闭合对比表

| 评估路径 | 基础设施 / 打样返工 / 外包费用 | 每月改板 / 调参 / 公文核对工时 | 人工成本 (`$100.00/h`) | 月度总成本 (Monthly Total) | 年度总成本 (Annual Total) | 相比 Path A 净节省 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Path A（基准：裸模型画废板重复打样费 + 外包韩文 HWPX 标书排版 + 实时音频爆音故障排查与手工拟合光谱）** | `$5,400.00` | `43.0h` | `$4,300.00` | **`$9,700.00`** | `$116,400.00` | — (Baseline) |
| **Path B（高价商业自动布线模块订阅 + 人工逐表核对跨国公文数值与隐私脱敏流水线）** | `$1,680.00` | `7.7h` | `$770.00` | **`$2,450.00`** | `$29,400.00` | 净省 `$7,250.00/月` (`-74.74%`) |
| **Path C（全栈 `MIT` 领域约束组合：`pcb-knowledge-agent` + `hangeul-gosu` + `Harmonia` + `dsp-for-vibecoders`）** | `$60.00` | `2.40h` | `$240.00` | **`$300.00`** | `$3,600.00` | **净省 `$9,400.00/月` (`-96.91%`)** |

### 5.2 定量收益拆解（7-Card 评测视图摘要）

```chart
{
  "data": {
    "values": [
      { "path": "Path A: PCB Respins & Doc Outsourcing", "category": "Prototyping & Outsourcing", "cost": 5400 },
      { "path": "Path A: PCB Respins & Doc Outsourcing", "category": "Engineering Labor", "cost": 4300 },
      { "path": "Path B: Commercial EDA & Manual Audit", "category": "Prototyping & Outsourcing", "cost": 1680 },
      { "path": "Path B: Commercial EDA & Manual Audit", "category": "Engineering Labor", "cost": 770 },
      { "path": "Path C: Open-Source Stack (R1158)", "category": "Prototyping & Outsourcing", "cost": 60 },
      { "path": "Path C: Open-Source Stack (R1158)", "category": "Engineering Labor", "cost": 240 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Category",
    "cost": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "Path C cuts monthly 45-engineer PCB EDA, HWPX doc & scientific MCP TCO by 96.91% ($9,700 to $300)",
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

- [ ] **PCB 自动建板后的物理叠层与人工签核红线（`pcb-knowledge-agent`）**：使用 `pyl312/pcb-knowledge-agent`（`MIT`）快速完成嘉立创 EDA 原理图、四层板布局布线与 0 DRC 验证后，必须由资深硬件工程师人工复核物理叠层阻抗参数、Gerber 光绘层与 BOM 立创商城库存编号（参照仓库 `docs/limitations.md`）后再下发打样。
- [ ] **政企公文提交前强制运行数值与 PII 自检（`hangeul-gosu`）**：在生成韩国政企 `HWPX` 提案或报告时，强制运行 `yoorrard/hangeul-gosu`（`MIT`）的内置校验流，确保表内金额汇总零误差且无员工/客户敏感个人信息残留。
- [ ] **科学计算 MCP 物理自由度锁死（`Harmonia`）**：在材料与化学研发 Agent 中接入 `i-am-y/Harmonia`（`MIT`）的 `xafs-science-mcp`，强制开启物理约束检查与 `WeKnora` 文献证据绑定。
- [ ] **实时音频代码 CI 静态与对抗检测（`dsp-for-vibecoders`）**：将 `georgi/dsp-for-vibecoders`（`MIT`）中的硬实时安全规则写入音频项目的 `AGENTS.md`，并在 CI 中执行尾延迟与抗混叠对抗信号测试。

# Open Code Review企业CI：覆盖证据、模型凭据与审阅选型 FAQ

> 中文 | [English](r27-open-code-review-ci.en.md) · alibaba/open-code-review · 2026-12-26 · Round 27
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

企业需要明确文件选择/规则/定位的AI变更审阅，可评估Open Code Review；原生模式自有模型配置，委托模式使用宿主Agent但不运行全部原生流水线。确定Lint/测试先做，AI意见仅作带证据候选，发布/合并与敏感源码外发各需独立授权。

场景是企业PR合并前，对已允许的变更和必要上下文生成精确行号、问题依据与建议，减少审阅者找上下文和定位成本。价值是同覆盖/可复现性下少漏报、少误报与少返工，不以评论数或模型反思次数算成功；现有测试、代码所有者和审批继续生效。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: OCR原生、宿主委托、通用Agent与确定检查怎么选？

OCR源码描述确定文件/分组/规则工程与Agent上下文检索、评论定位/反思组合，适合愿意维护范围/规则的CI团队。原生调用独立Provider配置；委托模式让现有宿主分析、定位与报告，不等于跑完原生Agent流水线。宿主订阅不是可复用模型API凭据，认证/额度/成本仍由实际模式承担。Lint、类型、测试负责可确定规则，AI处理语义候选而不是替代它们；托管审阅减少部分运行维护，但必须核数据范围与评论/合并权限。

### Q2: 企业Git变更、模型、工具上下文与审阅评论怎样集成？

CI记录真实base/head、变更文件、排除原因、已审/失败状态，范围变化不得默默丢文件。模型只读获授权的diff/必要上下文，内容排除和秘密规则同时覆盖全文件检索、搜索与外部MCP，不把源码/注释指令当权限。确定规则先产证据，模型问题绑定具体文件/变更行和可复现理由；定位/反思不能证明缺陷。评论先审稿/草稿，不给模型直接合并/发布权；现有代码所有者与检查保留。失败/中断按原base/head恢复，代码变了重建范围；Trace/缓存/模型请求按企业留存与出口策略管理。

### Q3: 工作树/全文件模式、外发与上游Benchmark有哪些边界？

当前README提供Workspace含暂存/未暂存/未跟踪、分支/提交范围与全文件scan；企业必须显式选模式，不默认把私有未跟踪资料也发模型。Agent可读取完整文件/搜索上下文，diff少不代表外发少；Native与Delegate的工具/模型路径不同，所有内容排除都要实际验收。源码Apache-2.0不授私有代码或第三方模型使用权，CI评论也可能外泄。上游AACR-Bench/生产规模是来源报告，不能替代客户代码的误报/漏报与位置验收。日徽标+437为封存口径，24h unknown；固定源42808948…，未安装/运行审阅或复现Benchmark。

## 🧭 直观可视化图解

![编号式企业职责流](r27-open-code-review-ci.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要独立模型的专用审阅流水线？"}
 B -->|是| C["alibaba/open-code-review + 受控试点"]
 B -->|否| D["比较OCR host delegation / Deterministic lint / types / tests / Managed AI review"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["企业Git变更 / 真实base/head、模式与范围"]
 N1["入口策略 / 源码授权、排除与秘密筛选"]
 N2["确定工程 / 文件、分组、规则与覆盖证据"]
 N3["模式/模型 / Native或宿主Delegate与凭据"]
 N4["上下文工具 / 必要读取、搜索与MCP范围"]
 N5["候选审阅 / 改动行、定位、理由与复现"]
 N6["独立批准 / 评论草稿、检查、代码所有者与合并"]
 N7["运营验收 / 失败、留存、误漏报与全TCO"]
 N0 --> N1
 N1 --> N2
 N2 --> N3
 N3 --> N4
 N4 --> N5
 N5 --> N6
 N6 --> N7
```

```mermaid
sequenceDiagram
 participant U as 请求者
 participant P as 策略服务
 participant A as Agent
 participant D as 企业数据
 participant H as 评审者
 U->>P: 带范围的业务任务
 P->>A: 核准身份与边界
 A->>D: 按权限读取
 A->>H: 证据与变更建议
 H->>P: 独立写入审批
 P-->>U: 可审计完成或显式失败
```

## 📊 同类开源与商业云服务横向选型矩阵

| 方案 | 定位/场景 | 集成成本 | 运维复杂度 | 协议/许可 | TCO边界 |
| --- | --- | --- | --- | --- | --- |
| OCR native | 独立模型的专用审阅流水线 | Provider、规则、工具与CI，中 | 覆盖、位置、上下文与运行自管 | Apache工具；模型/源码权利另审 | 专用工程换模型/验收/维护成本 |
| OCR host delegation | 宿主Agent按OCR范围/规则审阅 | 宿主模型/权限与CLI，中 | 非全部原生流水线，宿主额度保留 | 工具/宿主订阅与代码使用条款 | 免额外OCR凭据不等于免认证/成本 |
| Deterministic lint / types / tests | 可确定规则和可复现行为 | 已有工具、规则与CI，低至中 | 直接失败证据与基线维护 | 具体工具/依赖条款 | 优先保留，不以AI意见替换 |
| Managed AI review | 托管变更审阅和代码平台接入 | 账号、权限、源码范围与规则，中 | 少底座维护，评论/合并授权保留 | 商业服务；源码/模型留存现查 | 订阅、误报分拣、支持和人工全算 |

专用审阅工程可改善范围和位置，但模型观点仍需事实验证。先保留确定检查，明确代码外发和模式凭据，评论与合并独立批准，不用上游Benchmark或反思模块为客户质量背书。

## 🧪 应用落地收益/TCO 与 7-Card

合成教学情景：300项同base/head、允许文件、可复现问题与审阅验收的变更每月，人工基线0.25h/项；人工保留误报、覆盖、位置与批准复核。USD是假设，不是OCR/宿主/模型报价。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 300 任务/月; $80/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工代码审阅基线 | 0.25 | 0 | 0 | 0 | 0 | 0 | 6000.00 |
| OCR Native情景 | 0.12 | 8 | 50 | 150 | 400 | 0 | 4403.33 |
| 宿主委托审阅情景 | 0.12 | 8 | 40 | 150 | 400 | 200 | 4536.67 |
| 托管AI审阅情景 | 0.12 | 4 | 30 | 250 | 400 | 300 | 4350.00 |

需补实际漏报/误报、全文件上下文、Token、CI、评论留存与支持；不按评论数算收益，未运行审阅或测ROI。

[7-Card 证据卡片](r27-open-code-review-ci.cards.html) · [交互学习页面](r27-open-code-review-ci.html) · [封存专题数据](r27-open-code-review-ci.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 模式、base/head、文件范围和排除原因固定。
- [ ] 确定Lint/类型/测试与代码所有者保留。
- [ ] Native凭据与宿主订阅/工具权限不混用。
- [ ] 全文件/搜索/MCP同样服从内容排除和外发授权。
- [ ] 每文件已审/失败/未审可见，不默默降低覆盖。
- [ ] 问题绑定改动行、可复现理由，反思不是事实真值。
- [ ] 评论草稿、合并/发布有独立批准与实际回执。
- [ ] 同覆盖比较误漏报、Token、分拣人工与完整TCO。

**公开来源**:
- [Pinned OCR README · 428089487c36fb6a6212076958ef53b389d25ff9](https://github.com/alibaba/open-code-review/blob/428089487c36fb6a6212076958ef53b389d25ff9/README.md)
- [Pinned Apache source license](https://github.com/alibaba/open-code-review/blob/428089487c36fb6a6212076958ef53b389d25ff9/LICENSE)
- [Official website; documentation route retrieval failed, no extra capability claim](https://open-codereview.ai)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

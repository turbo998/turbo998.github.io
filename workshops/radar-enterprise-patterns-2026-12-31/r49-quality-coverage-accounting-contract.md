# 质量证据验收合约：计划覆盖、未知账单、缓存与版本参考实验FAQ

> 中文 | [English](r49-quality-coverage-accounting-contract.en.md) · promptfoo/promptfoo · 2026-12-31 · Round 49
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

引入promptfoo、Opik或LangWatch前，先规定怎样核对计划用例、判定覆盖、失败/错误、版本、缓存和账单。本轮原创离线参考合约实际执行10个合成结果账本与3个非法输入检查。只验证后验账本资格，不运行模型、产品或CI，不做业务批准，也不提供事前花费限制。

企业不应只问“通过率多少”，还要问“计划哪些检查、实际哪些有结论、钱是否对齐、能否进入人工发布评审”。先用同一合约验收候选平台可减少工具更换时口径漂移。10个夹具是人为编写的状态与金额，不是模型输出、Provider账单、真实覆盖率、准确率或投资回报测量。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: 这个合约补什么，和平台内置通过率有什么区别？

先由可信业务/测试负责人列出用例与必需检查，结果逐项对齐。参考实现区分pass、fail、error、ungraded、skipped、旧合同和缺失，拒绝重复用例/重复检查/空计划；额外或未知检查不会静默计入。确定失败或已知费用超过预算拒绝，未知/不完整HOLD，只有完整且符合新鲜度的已知账本成为READY_FOR_REVIEW。它不判断样本代表性、业务判定正确性或模型是否诚实，也不是promptfoo原生功能声明。

### Q2: 10个已执行夹具具体输出是什么？

完整已知且新鲜账本1案准备进入评审；部分判定、全未评分、Judge错误、未知费用、要求新鲜却用缓存、旧合同、空执行共7案HOLD；明确业务检查失败和已知预算超限2案拒绝。空执行的总账单保持null，未知费用不补0；已知子合计另列，不冒充总额。旧合同的2项检查列stale，不算当前pass。3个额外输入检查确认重复用例、重复检查和空计划会显式报错。10项断言都通过仅证明本地参考逻辑符合这些人为期望。

### Q3: 怎样对接真实系统，哪些边界仍必须另验？

为每个平台建立明确适配，把真实测试ID、判定版本、完成状态、缓存来源和费用账本映射到合约；不可由待测输出自己宣布检查通过。Judge失败、超时、部分执行和遗漏调用仍需源系统收据。本实现只看传入账本，发现不了未上报的调用/费用；缓存费用也是合成输入，不是新计费证明。金额用整数分防止此参考中的小数汇总误差，不是通用计费引擎。预算只是后验拒绝规则，真实调用前预算预留、并发、取消、重试、持久化和最终人审均未实现。

## 🧭 直观可视化图解

![编号式企业职责流](r49-quality-coverage-accounting-contract.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要澄清后验覆盖/账本合约？"}
 B -->|是| C["promptfoo/promptfoo + 受控试点"]
 B -->|否| D["比较promptfoo functional CI pilot / Opik / LangWatch pilot / Existing tests / managed evaluation"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["可信计划 / 用例、必需检查与合同版本"]
 N1["真实适配 / 结果、缓存与费用源收据"]
 N2["结构核对 / 重复、额外与非法记录显式报错"]
 N3["覆盖核对 / 当前判定、旧版与缺失分开"]
 N4["费用解释 / 已知子合计与未知总额"]
 N5["后验判定 / 明确失败拒绝，不完整HOLD"]
 N6["人工评审 / 准备就绪不是批准"]
 N7["生产能力 / 前置预算、持久化与取消另建"]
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
| Original local reference | 澄清后验覆盖/账本合约 | 合成记录，无平台适配 | 无网络、持久库与模型 | 原创参考，不是上游代码 | 10夹具不等生产覆盖/质量 |
| promptfoo functional CI pilot | 数据驱动回归与报告 | 按固定版用例/断言/错误映射 | 可信CI、缓存、模型与Judge | 主仓MIT与Provider条款另核 | 阈值与计划覆盖分别验 |
| Opik / LangWatch pilot | 线上质量、Trace与实验协作 | 采样、状态、版本与预算适配 | 观测存储与组织流程 | 核心、Enterprise与服务分层 | 部分Judge结果不能当全量 |
| Existing tests / managed evaluation | 已有回归或托管评估底座 | 复用判定与源收据 | 既有平台与业务批准责任 | 工具、模型与云条款 | 统一合同而非统一所有平台内部对象 |

先规定什么证据才够，再决定用哪个平台收集。拒绝不完整账本有助于可解释评审，但该参考既不发现所有真实遗漏，也不替代模型质量评估或生产预算服务。

## 🧪 应用落地收益/TCO 与 7-Card

合成上线规划：每月1200项同验收质量证据核对任务；人工0.18h，辅助保留0.08h。预算与10夹具执行耗时/金额无关，不是产品报价。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 1200 任务/月; $100/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工证据核对基线 | 0.18 | 0 | 0 | 0 | 0 | 0 | 21600.00 |
| 自建合同/适配情景 | 0.08 | 16 | 168 | 180 | 650 | 0 | 13430.00 |
| 托管底座加核对情景 | 0.08 | 10 | 120 | 450 | 650 | 500 | 13200.00 |
| 既有CI/账本复用情景 | 0.1 | 8 | 96 | 120 | 450 | 0 | 14170.00 |

真实适配、遗漏对账、人工判定、前置预算、并发与持久化需另行成本估算；未测试产品、模型、吞吐或时延。

[7-Card 证据卡片](r49-quality-coverage-accounting-contract.cards.html) · [交互学习页面](r49-quality-coverage-accounting-contract.html) · [封存专题数据](r49-quality-coverage-accounting-contract.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 可信计划先于结果，非空用例/检查有版本。
- [ ] 重复/额外/非法记录显式失败。
- [ ] 通过、失败、错误、未评、跳过与缺失分开。
- [ ] 旧合同与缓存不冒充当前新鲜证据。
- [ ] 未知总额保留null，子合计明确标注。
- [ ] 平台适配与独立源对账真实执行。
- [ ] 前置预算/并发/取消不由后验合约代替。
- [ ] 参考准备就绪不等业务批准或模型质量。

**公开来源**:
- [Original offline coverage/accounting reference](quality-coverage-lab.cjs)
- [Sealed actual ten-fixture results and explicit scope](quality-coverage-lab.report.json)
- [promptfoo assertion scope and pass-rate limitations](https://www.promptfoo.dev/docs/configuration/expected-outputs/)
- [Functional CI planned coverage and baseline responsibilities](https://www.promptfoo.dev/docs/integrations/github-action/)
- [Cache/repeat distinction](https://www.promptfoo.dev/docs/configuration/caching/)
- [Opik online partial-budget and missing-state boundaries](https://www.comet.com/docs/opik/production/online-evaluation/rules)
- [LangWatch dataset/online/request evaluation surfaces](https://langwatch.ai/docs/evaluations/overview)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

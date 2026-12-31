# Bungee企业桌面自动化 FAQ：真人批准、撤销边界与Windows选型

> 中文 | [English](r17-bungee-desktop-workflow.en.md) · sherwinvishesh/bungee · 2026-12-31 · Round 17
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

已有API不能满足、必须操作Mac桌面且可以保留人在环时，可评估Bungee的小范围辅助任务。Windows企业桌面需求先比较Power Automate桌面流，纯Web任务先比较Playwright，业务系统已有API时优先不用屏幕自动化。Bungee的回退与真人批准是上游设计说明，不是本班已验证的企业安全或无人值守承诺。

场景是整理获准文件、准备表单或跨应用草稿，减少旧软件间重复操作。真正价值是合格任务的人工接力和返工减少；发送、支付、发布、授权与永久删除有外部后果，不能靠“稍后撤销”替代事前批准。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: 桌面Agent、传统RPA、浏览器自动化与业务API怎么选？

先问目标系统是否有获准API，能直接操作稳定业务对象就不要先模拟屏幕。只涉及Web页面时，Playwright可用结构化页面状态、断言和浏览器上下文；不等于控制所有桌面软件。Windows上的既定规则流程可比较Power Automate桌面流，它支持现代/遗留应用、Excel与文件等，但账户、许可和运行方式需另核。需要Mac跨应用、模型理解界面并保留真人批准时再评估Bungee。平台和业务边界不匹配的方案不进入成本比较，不能因MCP可连接就称跨平台成熟。

### Q2: 怎样把桌面执行放在企业身份、审批和可观测架构里？

业务入口绑定请求人、机器、允许应用、数据范围和完成条件；使用专用受控桌面与最小身份，而不是给Agent整个员工环境。Agent宿主只向获准模型发送必要屏幕/上下文，工具执行经过本地策略与真实批准，业务结果由独立状态或回执核对。一个桌面的写入所有权要明确，防止人工和多个Agent同时操作同一目标；用户中断、应用切换与异常后均重新确认状态。控制平面治理应用名单、身份、模型出站、批准与日志保留；执行面处理观察、点击、填写和有限回退。日志关联业务任务、批准对象、操作与真实结果，敏感屏幕不应无差别归档。

### Q3: Snap back、批准窗口与来源测试到底证明了什么？

固定README说明不可撤销的发送、支付、发布与永久删除仍需真人批准；Agent、命令行或合成输入不能替用户批准。它不会承诺撤回已经发送的内容，也不会把无法确认的回退标成成功。此设计仍须按目标应用与真实任务验收，而不是把操作日志等同业务事务回滚。当前支持平台是macOS；Linux/Windows构建或分发记录不等于真实Windows电脑已验证。上游还区分替身桌面与真实桌面的运行结果，本班没有复制其模型成绩、安装运行或执行任何桌面业务任务。编码Agent代为推理时，屏幕仍发往其模型提供商，不能称完全本地处理。

## 🧭 直观可视化图解

![编号式企业职责流](r17-bungee-desktop-workflow.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要有人在环的Mac跨应用桌面辅助？"}
 B -->|是| C["sherwinvishesh/bungee + 受控试点"]
 B -->|否| D["比较Playwright / Power Automate desktop flows / Business API + existing workflow"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["业务入口 / 请求人、应用、机器与完成条件"]
 N1["治理策略 / 身份、应用范围和模型出站"]
 N2["执行环境 / 受控桌面与明确写入所有权"]
 N3["观察计划 / 当前屏幕、目标与可逆步骤"]
 N4["真人批准 / 绑定实际对象的高影响操作"]
 N5["工具执行 / 点击、填写、暂停与有限回退"]
 N6["独立核验 / 目标系统状态与业务回执"]
 N7["运营复盘 / 异常、返工、日志与完整TCO"]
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
| Bungee | 有人在环的Mac跨应用桌面辅助 | 应用、屏幕、模型、批准与状态核验，中高 | 自管桌面、模型、权限、升级和状态变化 | 根仓Apache-2.0；模型/客户端另核 | Windows需求先HOLD；来源设计不是企业认证 |
| Playwright | 结构化Web页面自动化与测试 | 页面、身份和断言需适配；不覆盖全部桌面 | 自管浏览器、认证状态、脚本与运行环境 | 根仓Apache-2.0；目标站点条款另核 | 纯Web任务优先比较，不依赖模型理解每个像素 |
| Power Automate desktop flows | Windows规则式桌面流程与企业系统操作 | 复用动作/录制；账户、应用与异常仍验 | 机器、会话、运行方式、连接和发布仍治理 | 商业平台；账户能力与许可现查 | 已有Windows治理时先评估，不默认无人值守免费 |
| Business API + existing workflow | 直接操作获准业务对象与状态 | 已有接口合用时低，补状态与批准 | 复用服务身份、审计和事务边界 | 接口、连接器与平台各自合同 | 通常先于屏幕自动化，减少界面变化依赖 |

桌面Agent覆盖没有好API的操作入口，却继承了界面变化、会话和数据出站责任。把不可逆业务动作交给真人批准、独立核对结果，比宣传“能撤销全部操作”更重要。

## 🧪 应用落地收益/TCO 与 7-Card

合成预算：每月60个相同验收要求的简单任务，自动化路径都保留0.15h人工复核。仅当平台与任务匹配时才比较；金额不是Bungee成绩或RPA许可报价。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 60 任务/月; $80/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工操作基线 | 0.5 | 0 | 0 | 0 | 0 | 0 | 2400.00 |
| 有人在环桌面Agent情景 | 0.15 | 6 | 16 | 60 | 90 | 0 | 1456.67 |
| 企业桌面RPA情景 | 0.15 | 4 | 24 | 150 | 60 | 200 | 1610.00 |
| 纯Web自动化情景 | 0.15 | 4 | 20 | 80 | 60 | 0 | 1313.33 |

补测真人批准、焦点/状态变化、失败返工、专用机器、模型截图处理、许可和恢复成本。不可逆操作不能靠重跑或回退冲销；没有无人值守成功率与真实桌面时延实测。

[7-Card 证据卡片](r17-bungee-desktop-workflow.cards.html) · [交互学习页面](r17-bungee-desktop-workflow.html) · [封存专题数据](r17-bungee-desktop-workflow.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 先比较获准业务API与纯Web自动化，避免不必要桌面层。
- [ ] 核实际支持平台，不以Windows安装包代替验收。
- [ ] 用受控专用桌面与最小应用/数据身份。
- [ ] 确认屏幕与上下文发往哪些模型/客户端。
- [ ] 发送、支付、发布、授权与永久删除由真人独立批准。
- [ ] 明确单桌面写入所有者、中断与目标变化处理。
- [ ] 把可逆操作日志与不可逆业务结果分开验收。
- [ ] 在真实目标应用测同质量TCO，不照搬替身桌面或模型成绩。

**公开来源**:
- [Pinned Bungee platform status, real human approval, undo limits and stand-in versus real-desktop evidence](https://github.com/sherwinvishesh/bungee/blob/cbd90c025628c5c47e902bbb77b8e592e11d0941/README.md)
- [Pinned Playwright browser contexts, web assertions, CLI/MCP and Apache-2.0 source](https://github.com/microsoft/playwright/blob/b9dd2262a6182174ae56cfea5b7fd6c008f79da6/README.md)
- [Microsoft official desktop-flow Windows application scope and account boundaries; accessed 2027-01-01](https://learn.microsoft.com/en-us/power-automate/desktop-flows/introduction)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

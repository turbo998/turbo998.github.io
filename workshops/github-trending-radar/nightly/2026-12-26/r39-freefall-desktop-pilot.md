# Freefall企业桌面Agent：屏幕同意、Guide模式与受控试点 FAQ

> 中文 | [English](r39-freefall-desktop-pilot.en.md) · walidboulanouar/freefall · 2026-12-26 · Round 39
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

企业需要员工桌面任务讲解/辅助、并能限定应用和可见资料，可从Freefall Guide/假数据试点评估；Web任务比较Browser Use，固定操作先用API/RPA，托管Computer Use仍需自有权限/执行器。屏幕/语音、规划、Decision、动作执行和业务批准不同，热度/单模型自判不证明安全或完成。

场景是企业员工在允许的应用内理解流程、查找界面和准备建议，减少多系统来回与培训解释。先让Guide只讲解，不默认点击/发送/删除；真实操作需用户明确授权与业务回执。价值是同资料/权限/结果验收下的辅助效率，不是播放屏幕更快或更少模型Token。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: Freefall、Browser Use、RPA与Computer Use服务怎么选？

Freefall当前源码连接语音/屏幕、规划/Decision与桌面执行，Guide仅解释、Dry-run与Background/Drive不同，适合愿意维护Host/应用权限的受控试点。Browser Use侧重浏览器，API/RPA适合固定业务步骤，托管Computer Use模型不自动提供企业执行隔离/批准。先按任务是否真的需要桌面、数据范围、平台成熟度与用户可接管性选。Mac原生与Windows/Linux Preview不能当同等生产支持，README的模型/延迟Benchmark不作为本班测试或客户SLA。

### Q2: 企业屏幕、语音、决策、执行器与MCP架构怎样搭？

企业用户批准任务、目标应用/窗口、资料、模型Provider与费用后才捕获，私有/排除策略在屏幕、可访问性树、语音与日志每条路径验证。规划器和快速Decision只产候选，不是批准者；每动作绑定新鲜观测、目标、用户、资源与允许模式，敏感提交由独立人确认。执行器保留停止/暂停/接管、幂等与实际业务结果，模型说done不当事务回执。MCP/Brain服务按客户端身份与范围开放，屏幕URL、Provider Key、运行记录/媒体去敏留存，重复/断音/故障先查原任务。

### Q3: Preview、安装签名、Private模式、MCP与热度有哪些边界？

固定README说Mac应用ad-hoc、无Developer ID/公证，Windows MSI/Linux AppImage未签名；Hash/SBOM/Attestation有助来源验证，不替代企业软件准入。Live是opt-in/Preview，可向模型发送语音/屏幕，Private只针对指定应用；本地STT不等于规划/所有数据离线。MCP无连接App时只Dry-run，HTTP需独立Token，stdio依赖Host权限；Guide不动作不等于所有模块都无数据出站。本班03:00实际Top5同REST区间约2.973h，Freefall净+102，非24h/全网榜。固定源13a28e30…，未安装/采屏幕/麦克风/运行动作或复现Benchmark。

## 🧭 直观可视化图解

![编号式企业职责流](r39-freefall-desktop-pilot.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要桌面解释/受控多模态辅助？"}
 B -->|是| C["walidboulanouar/freefall + 受控试点"]
 B -->|否| D["比较Browser Use / API / deterministic RPA / Managed computer-use model + app"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["企业任务 / 用户、目标应用、资料与费用批准"]
 N1["捕获边界 / 屏幕、语音、窗口与排除同意"]
 N2["规划/Decision / 候选动作、风险与新鲜观测"]
 N3["模式策略 / Guide、Dry-run与允许执行"]
 N4["独立确认 / 人员、资源、提交与有效期"]
 N5["执行/接管 / 停止、暂停、幂等与实际回执"]
 N6["MCP/Host / 客户端身份、模型Key与任务范围"]
 N7["运营验收 / 签名、隐私、失败与全TCO"]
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
| Freefall guide / controlled desktop | 桌面解释/受控多模态辅助 | Host、应用、模型、模式与权限，中至高 | 捕获、执行、Preview与软件准入 | MIT代码；模型/平台/素材另审 | 辅助收益换隐私/执行/人工责任 |
| Browser Use | 变化网页的浏览器Agent | 浏览器、登录态、模型与任务，中至高 | 页面、截图、REPL、留存与验收 | MIT库；Cloud/模型另审 | 适合Web，不是全桌面隔离 |
| API / deterministic RPA | 固定资源/页面与确定业务步骤 | 接口、身份、状态与回执，中 | 少开放规划，变化/业务仍负责 | API/框架/RPA/业务服务条款 | 稳定任务先比较少组件路径 |
| Managed computer-use model + app | 托管视觉决策与自有执行应用 | 模型、数据、执行器与批准，高 | 少模型底座，Host/权限/副作用保留 | 商业服务；平台/地区/留存现查 | 模型、截图、执行、支持和人工全算 |

桌面Agent能减少切换，但持续屏幕/语音与实时动作扩大风险。先Guide/假数据，验新鲜目标、接管和独立批准，平台签名/隐私过企业门禁后再谈生产，不以热度/Decision自判背书。

## 🧪 应用落地收益/TCO 与 7-Card

合成教学情景：300项同应用/资料/权限/目标和事务验收的员工辅助任务每月，人工基线0.2h/项；人工保留屏幕、模式、失误和敏感动作复核。USD是假设，不是Freefall/模型/平台报价。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 300 任务/月; $80/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工员工辅助基线 | 0.2 | 0 | 0 | 0 | 0 | 0 | 4800.00 |
| 受控桌面Guide情景 | 0.11 | 10 | 50 | 200 | 350 | 0 | 4323.33 |
| 固定API/RPA情景 | 0.11 | 8 | 60 | 150 | 150 | 100 | 4080.00 |
| 托管模型/执行应用情景 | 0.11 | 6 | 40 | 300 | 350 | 300 | 4336.67 |

需补实际错目标、断音/截图、Token、软件准入、隐私/日志与支持；不按自判done算成功，未运行桌面Agent或测ROI。

[7-Card 证据卡片](r39-freefall-desktop-pilot.cards.html) · [交互学习页面](r39-freefall-desktop-pilot.html) · [封存专题数据](r39-freefall-desktop-pilot.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 任务、目标应用、资料、Provider与捕获同意明确。
- [ ] 先Guide/Dry-run假数据，不默认真实动作。
- [ ] 规划/Decision候选与独立批准分开。
- [ ] 每动作绑定新鲜观测/目标/资源与允许模式。
- [ ] 停止/暂停/接管、原任务对账与回执可验证。
- [ ] 屏幕/语音/可访问性树/日志与MCP逐路径授权。
- [ ] Preview、签名、SBOM/Hash与企业准入分开。
- [ ] 同质量比较错目标、模型、隐私、人工与全TCO。

**公开来源**:
- [Pinned Freefall README · 13a28e303a24765b232ed25aacf3e4ef0905ec2b](https://github.com/walidboulanouar/freefall/blob/13a28e303a24765b232ed25aacf3e4ef0905ec2b/README.md)
- [Comparable same-REST observation, not exact 24h](https://api.github.com/repos/walidboulanouar/freefall)
- [Pinned MIT source license; not software admission](https://github.com/walidboulanouar/freefall/blob/13a28e303a24765b232ed25aacf3e4ef0905ec2b/LICENSE)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

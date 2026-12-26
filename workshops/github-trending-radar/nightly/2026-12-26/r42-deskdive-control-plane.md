# DeskDive企业桌面控制：本地Confirm、MCP与数据边界 FAQ

> 中文 | [English](r42-deskdive-control-plane.en.md) · lymvista/DeskDive · 2026-12-26 · Round 42
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

企业已有代码Agent、需要受控桌面工具与用户可接管性，可在隔离测试评估DeskDive；规划/语音比较Freefall，Web任务比较Browser Use，固定操作先用API/RPA。桌面控制面、模型、观测/录屏与本地审批不同，Unattended/平台/签名需企业准入，不用二进制小或速度宣传作安全证明。

场景是企业员工让获授权Agent在指定应用内查界面、准备文本或执行明确低风险步骤，用户可暂停/接管，敏感动作本地确认。价值是同任务/权限/新鲜目标/结果验收下少手工搬运，不是给MCP调用方自动开放整个桌面或绕过批准。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: DeskDive、Freefall、Browser Use与RPA什么时候选？

DeskDive把UI/CLI/MCP等入口送入本地控制/批准面，可接现有Agent，适合愿意维护Host/应用权限的团队。Freefall更强调规划/语音/屏幕工作流，Browser Use在Web内，API/RPA处理固定步骤；比较任务层而非Rust/Electron或二进制体积。是否真需桌面、员工接管、目标平台能力、数据范围与敏感动作政策先明确。官方源码/网站报告的安全/速度不是客户验收，平台未验证项不当所有OS功能等价。

### Q2: 企业MCP/模型、观测、控制面和业务动作如何集成？

企业用户明确目标应用/窗口、操作、数据、模型与费用，Host独立登记调用方/任务范围，MCP/外部Agent不继承本地用户全部权限。所有动作进入同本地政策面，绑定新鲜观测/目标与允许模式；本地Confirm由人点击，物理接管与停止优先，发送/删除等敏感动作按企业批准。观测、模型图片、操作日志、录屏/导出和记忆分别限定范围，数据外发需逐Provider允许，不能用私网当本机。执行状态与应用实际结算/业务回执分开，部分/不确定先对账，释放/取消不能堵在长任务后。

### Q3: Unattended、数据出站、平台/签名与热度有哪些边界？

当前README说Standard本地Confirm不能由MCP批准；Unattended需本地启动选择，可跳部分高影响提示，但不是企业授权保证。官方隐私页区分自动报告、结构日志与其他本地文件，日志去敏不涵盖所有stderr，store:false是请求参数不是留存证明；录屏/记忆与模型媒体另管。Wayland当前capture-only/硬件待验，Mac未签名/未公证、Windows生产签名仍设置，Hash不能代替软件准入。04:00本班同REST约3.973h实测+26，非24h/全网。固定源14618ab3…，未安装/采桌面/执行MCP或复现Benchmark。

## 🧭 直观可视化图解

![编号式企业职责流](r42-deskdive-control-plane.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要本地桌面工具与统一控制面？"}
 B -->|是| C["lymvista/DeskDive + 受控试点"]
 B -->|否| D["比较Freefall / Browser Use / API / deterministic RPA"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["企业任务 / 主体、应用、动作、数据与费用"]
 N1["Host/入口 / MCP、CLI、UI调用方与范围"]
 N2["观测边界 / 新鲜窗口、图像、语义与排除"]
 N3["本地控制面 / 允许模式、政策与Confirm"]
 N4["模型路径 / Planner/Decision、媒体与Provider"]
 N5["执行/接管 / 人员、暂停、停止与清理"]
 N6["实际结算 / 部分/不确定、应用状态与业务回执"]
 N7["运营验收 / 留存、签名、平台与全TCO"]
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
| DeskDive | 本地桌面工具与统一控制面 | Host、Agent、应用、模式与权限，中至高 | 平台、批准、观测和执行结算 | MIT OR Apache；模型/平台另审 | 少手工搬运，准入/隐私/人工仍有 |
| Freefall | 规划/语音/屏幕桌面Agent | 模型、Host、应用与捕获，中至高 | Guide/执行、Preview与软件准入 | MIT代码；模型/素材另审 | 交互辅助收益换媒体/运行责任 |
| Browser Use | 变化网页的浏览器Agent | 浏览器、登录、模型和任务，中至高 | 页面、REPL、截图、留存与验收 | MIT库；Cloud/模型另审 | 限定Web任务，不当桌面权限底座 |
| API / deterministic RPA | 固定资源/页面与确定业务步骤 | 接口、身份、状态与回执，中 | 变化、登录、结果和维护 | API/框架/RPA与服务条款 | 稳定任务少开放Agent成本 |

本地控制面有助把模型和批准分开，但OS能力、媒体、日志、录屏与操作结算仍要企业验收。先受控Guide/假数据，保持用户接管和关键批准，不以小体积、本地运行或store:false作安全保证。

## 🧪 应用落地收益/TCO 与 7-Card

合成教学情景：300项同应用/权限/目标/批准/结果验收的员工桌面任务每月，人工基线0.2h/项；人工保留观测、平台、提示与不确定对账。USD是假设，不是DeskDive/模型/RPA报价。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 300 任务/月; $80/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工桌面任务基线 | 0.2 | 0 | 0 | 0 | 0 | 0 | 4800.00 |
| 受控DeskDive情景 | 0.11 | 10 | 50 | 200 | 350 | 0 | 4323.33 |
| 固定API/RPA情景 | 0.11 | 8 | 60 | 150 | 150 | 100 | 4080.00 |
| 托管模型/执行器情景 | 0.11 | 6 | 40 | 300 | 350 | 300 | 4336.67 |

需补实际错目标、平台缺项、截图/日志、Token、签名/准入和支持；动作posted不计事务完成，未运行工具或测ROI。

[7-Card 证据卡片](r42-deskdive-control-plane.cards.html) · [交互学习页面](r42-deskdive-control-plane.html) · [封存专题数据](r42-deskdive-control-plane.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 用户/应用/动作/资料/Provider与费用明确授权。
- [ ] MCP/Host注册与本地用户全部权限分开。
- [ ] 新鲜观测/窗口/目标与每动作允许模式绑定。
- [ ] Confirm仅本地人批准，Unattended独立企业准入。
- [ ] 暂停/停止/物理接管/释放清理可验证。
- [ ] 自动报告/日志/录屏/记忆/媒体出站逐路径审查。
- [ ] 平台硬件/签名/Hash与实际结算回执分开。
- [ ] 同质量比较误动作、平台、隐私、人工与全TCO。

**公开来源**:
- [Pinned DeskDive README · 14618ab32119b60b5bb238c6bb4e2f7264d063ee](https://github.com/lymvista/DeskDive/blob/14618ab32119b60b5bb238c6bb4e2f7264d063ee/README.md)
- [Pinned unified local control/lineage/data boundaries; no low-level implementation deep dive](https://github.com/lymvista/DeskDive/blob/14618ab32119b60b5bb238c6bb4e2f7264d063ee/docs/architecture.md)
- [Current separate reporting/logs/files/media and retention caveats](https://deskdive.dev/what-leaves-your-computer/)
- [Pinned dual-license source notice](https://github.com/lymvista/DeskDive/blob/14618ab32119b60b5bb238c6bb4e2f7264d063ee/LICENSE-MIT)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

# LibreChat企业协作：共享Agent、MCP与运行恢复边界FAQ

> 中文 | [English](r35-librechat-shared-agent-runtime-governance.en.md) · LibreChat-AI/LibreChat · 2026-12-31 · Round 35
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

企业希望用MIT许可自有界面统一多模型、Agent、MCP与协作，可评估LibreChat；与Open WebUI按当前身份、协议、品牌和运维需求比较，而不是只比较聊天样式。共享资源、聊天隐私、工具凭据和实际执行环境分别治理；先明确版本成熟度及恢复/迁移责任，再扩大自动化。

适合内部助手、项目资料协作、带工具的人审工作流和多模型接入。价值是复用一个用户入口和共享能力，但不能把项目共享等同每个人聊天公开，也不能把Agent共享理解为附件只可看标题。企业必须把哪些资料可用于回答、哪些工具可执行、谁承担账单与业务授权说清。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: LibreChat、Open WebUI、知识平台与既有托管入口怎么选？

MIT主仓与直接MCP接入是LibreChat可比较点，但模型、MCP服务、代码执行及依赖仍有各自条款。它是Web应用，不是原生桌面安装器；基础部署还包含数据库、全文搜索、文件RAG等服务。Open WebUI有自己的品牌许可与生态，知识平台更侧重连接器/权限同步，托管入口可复用既有身份/支持。按真实资料、协议、用户生命周期、共享和全TCO选择；厂商自写对比文章不是独立测评。

### Q2: 共享项目/Agent、角色、MCP和凭据怎样避免职责混淆？

角色决定可用功能，资源ACL决定谁能用/编辑/拥有；共享项目的说明和文件与共享聊天是不同权限。共享Agent的可用资料可能出现在用户回答中，不能把Viewer当保密屏障。Entra组同步当前按用户下一次登录更新，不假设实时撤权。MCP可用与可自行添加/分享也不同，本地stdio由管理员配置，远端服务另核身份/出站/文件传输。Agent共享凭据、每用户OAuth和业务操作批准分别核，工具能调用不代表操作者对每个目标都有业务授权。

### Q3: 流式恢复、Agent Host、默认镜像和v0.9.0成熟度有哪些限制？

官方流式页明确恢复浏览器连接，不保证执行进程停止后生成继续；多实例重连需要共享Redis。Agent Host是可选Web/运行进程分离，需同版本、持久Checkpointer、共享状态/文件和独立最小凭据，不是自动完整沙箱。当前Compose默认可拉滚动开发镜像，不能把latest当固定生产release。本班API将v0.9.0仍标prerelease=true，发布于12月29日UTC（北京时间12月30日）；Slack/Beta、自动化/本机工作区Experimental另有成熟度。按实际配置/发布记录评审，不仅看标签名字。未运行LibreChat、MCP工具或模型。

## 🧭 直观可视化图解

![编号式企业职责流](r35-librechat-shared-agent-runtime-governance.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要MIT多模型/Agent协作入口？"}
 B -->|是| C["LibreChat-AI/LibreChat + 受控试点"]
 B -->|否| D["比较Open WebUI / Enterprise knowledge platform / Existing managed assistant"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["员工入口 / 登录、组与角色生命周期"]
 N1["协作控制 / 项目、Agent、聊天与资源ACL"]
 N2["模型接入 / 服务端或用户凭据与预算"]
 N3["MCP/工具 / 服务信任、OAuth与业务批准"]
 N4["运行后端 / 单进程或受限Agent Host"]
 N5["数据底座 / 聊天、文件RAG、缓存和流"]
 N6["交付验收 / 引用、产物、异常与回执"]
 N7["平台运营 / 成熟度、版本、恢复和保留"]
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
| LibreChat | MIT多模型/Agent协作入口 | 身份、共享、MCP和多服务，中高 | 应用、数据、运行和升级 | 固定主仓MIT；外部服务另核 | 省入口碎片，增平台运营 |
| Open WebUI | 多模型、知识与执行生态 | 按身份、协议和执行边界核 | 应用与模型/机器运营 | 自定义品牌与历史许可 | 比较真实架构而非一容器表象 |
| Enterprise knowledge platform | 源连接器与权限感知搜索 | 源ACL、同步和文档生命周期 | 知识索引与权限更新 | 版别、连接器与模型分别核 | 适合主要缺口在知识底座 |
| Existing managed assistant | 既有渠道、组织身份与支持 | 按工具、数据和共享需求核 | 托管底座加企业流程治理 | 计划、连接器、模型和合同 | 新入口收益应覆盖切换成本 |

企业协作入口的核心是可理解的共享和身份传播，不是更多模型名字。把UI重连、持久状态、执行隔离和业务回执分开验证。

## 🧪 应用落地收益/TCO 与 7-Card

合成规划：每月2500项同验收内部辅助任务；人工0.15h，辅助保留0.06h。模型、多服务、运行和支持费用为预算，不是LibreChat或云服务报价。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 2500 任务/月; $100/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工辅助基线 | 0.15 | 0 | 0 | 0 | 0 | 0 | 37500.00 |
| 自建协作入口情景 | 0.06 | 28 | 216 | 600 | 1000 | 0 | 21200.00 |
| 独立运行后端情景 | 0.06 | 32 | 264 | 850 | 1000 | 0 | 22250.00 |
| 既有企业助手复用情景 | 0.08 | 10 | 96 | 250 | 850 | 600 | 23500.00 |

共享资料维护、MCP服务、文件处理、Redis、运行后端和升级影响TCO；固定预算非规模价格，未测质量、并发、恢复SLA或模型延迟。

[7-Card 证据卡片](r35-librechat-shared-agent-runtime-governance.cards.html) · [交互学习页面](r35-librechat-shared-agent-runtime-governance.html) · [封存专题数据](r35-librechat-shared-agent-runtime-governance.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 固定canonical仓库、版本、镜像与配置。
- [ ] 功能角色、资源ACL和群组同步时点核清。
- [ ] 项目、Agent文件与聊天共享分别验收。
- [ ] 每用户与共享凭据、MCP信任和业务批准分层。
- [ ] 流式重连、持久状态和进程故障分别演练。
- [ ] Web与Agent Host最小凭据、文件和版本一致。
- [ ] 预发布、Beta、Experimental不混同正式SLA。
- [ ] 同质量核模型、MCP、多服务与维护TCO。

**公开来源**:
- [Pinned LibreChat source · 1587bdc6226d5f812e98844c5f25fcec46e3d11a](https://github.com/LibreChat-AI/LibreChat/blob/1587bdc6226d5f812e98844c5f25fcec46e3d11a/README.md)
- [Actual December 29 feature maturity and upgrade notes](https://www.librechat.ai/changelog/v0.9.0)
- [MCP trust, role and configuration boundaries](https://www.librechat.ai/docs/features/mcp)
- [Feature permissions versus resource sharing](https://www.librechat.ai/docs/features/access_control)
- [Group synchronization and sharing scope](https://www.librechat.ai/docs/configuration/access_control)
- [Resumable stream limitations](https://www.librechat.ai/docs/features/resumable_streams)
- [Agent Host versions, persistence and process boundary](https://www.librechat.ai/docs/configuration/agent_host)
- [Docker services, development images and upgrades](https://www.librechat.ai/docs/local/docker)
- [Vendor-authored interface comparison](https://www.librechat.ai/docs/compare/librechat_vs_open_webui)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

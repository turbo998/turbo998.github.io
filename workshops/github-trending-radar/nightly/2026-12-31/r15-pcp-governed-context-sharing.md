# PCP企业上下文分享 FAQ：可撤销快照、MCP工具与API网关分层

> 中文 | [English](r15-pcp-governed-context-sharing.en.md) · thom-heinrich/piratecontextprotocol · 2026-12-31 · Round 15
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

业务负责人想把经过筛选的上下文交给获准访问外部链接的Web Agent时，可评估PCP的限范围、可撤销分享。持续调用工具、企业身份/业务写入治理仍优先比较MCP宿主、服务端和API网关。当前MCP适配器由主人批准一次读取后分享选中字段；实时桥仍是提案，不能当已交付的“任意Webchat直接调用企业MCP”。

适用试点是负责人把已批准的库存摘要、项目状态或支持材料摘录交给Web Agent做解释、草拟与汇总，不向聊天方开放完整业务系统。价值是减少重复整理与粘贴，同时保持明确来源和时间点；实时交易、自动审批或跨组织长期共享需要另行设计。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: PCP、MCP、普通文件分享和API Management怎么选？

一次性、低频、已脱敏摘要，用现有文件/知识分享可能最简单；想让获准Web Agent按受限链接读取应用上下文，可试PCP。MCP面向宿主与工具/数据服务集成，适合持续、结构化调用，但权限与业务批准仍由宿主/服务端负责。Azure API Management可把受管REST操作暴露为MCP工具，或治理现有远端MCP服务；它是网关层，不负责替业务筛选快照、完成Agent任务或自动批准写入。PCP的URL访问能力也不能绕过宿主出网、来源批准或企业分享政策。

### Q2: 企业如何设计从业务数据到Web Agent的可控分享链路？

先确定数据主人、获准用途、最小字段、有效期与撤销责任。主人使用受限身份读取业务系统，在受信任的节点筛选并预览结果，再发布获准快照和访问grant；聊天方只见允许字段与采集时间。PCP节点会接收上游MCP认证材料和结果，不能当作完全看不见数据的中转；使用临时交付relay时还要核验其可见内容。企业网关、身份、数据政策与审计属于控制平面；读取、选择、快照、分享和消费属于执行面。变更建议回到业务系统独立批准，不能把分享摘要的权限升级为下单或写库。

### Q3: 当前版本与链接生命周期有哪些必须说明的边界？

固定0.5.10文档区分mapping、一次read、snapshot application和grant：保存映射不发链接，旧链接继续读旧快照，刷新要重新批准读取并创建新application；删除映射不会撤销已发链接。撤销grant终止该链接访问，删除application才删除保存快照，已经被聊天方复制的数据也不会因撤销自动消失。MCP适配器没有stdio启动器、交互式登录或后台作业；readOnlyHint来自工具自身，不能代替主人确认实际效果。APIM当前仅支持MCP tools、不支持resources/prompts，其MCP能力也不支持workspaces；远端服务治理不能自动补齐这些边界。本班没有运行PCP、接入业务MCP或验证撤销/隔离/SLA。

## 🧭 直观可视化图解

![编号式企业职责流](r15-pcp-governed-context-sharing.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要Web Agent可读取的应用上下文与受限分享？"}
 B -->|是| C["thom-heinrich/piratecontextprotocol + 受控试点"]
 B -->|否| D["比较MCP host + business server / Existing approved file/knowledge sharing / Azure API Management MCP"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["业务授权 / 数据主人、用途、字段与有效期"]
 N1["受限读取 / 当前身份访问原业务系统"]
 N2["筛选预览 / 受信任节点核对结果与敏感字段"]
 N3["固定快照 / 版本、采集时间与明确缺失"]
 N4["访问分享 / 有范围的grant与撤销责任"]
 N5["Web Agent / 获准读取、解释与变更建议"]
 N6["业务执行 / 独立批准后由业务API处理"]
 N7["生命周期 / 撤销、删除、接收方副本与审计"]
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
| PCP | Web Agent可读取的应用上下文与受限分享 | 需可信节点、字段选择、宿主可访问来源 | 自管节点、grant、快照、删除与审计 | 根仓MIT；节点/relay/业务源条款另核 | MCP适配器是固定快照，实时桥仍是提案 |
| MCP host + business server | 宿主内持续调用工具与业务数据 | 客户端、服务端、身份与Schema集成 | 服务生命周期、授权、状态和批准需明确 | 规范和具体实现/托管产品分别核许可 | 协议成功不等于业务许可或事务成功 |
| Existing approved file/knowledge sharing | 低频、固定字段的只读材料交付 | 低；优先复用现有分享、DLP与身份策略 | 治理版本、分享对象、有效期与副本 | 既有平台与内容权利按合同核 | 简单需求无需新协议或新持久节点 |
| Azure API Management MCP | 现有REST/MCP工具的企业网关治理 | 复用API能力；业务授权与客户端另接 | 平台托管选项；后端、政策与审计仍治理 | 商业云服务；层级、区域与权益现查 | 远端tools层；不是快照产品，也不补resources/prompts |

“能把链接交给Agent”解决入口可达性，不自动解决接收方身份、业务权限、数据副本或交易批准。分享当前快照与开放实时工具是两种不同的架构决策。

## 🧪 应用落地收益/TCO 与 7-Card

合成预算：每月30次经批准、固定字段的只读摘要交付。各路径只比较相同用途，均保留人工检查；网关路径仍含自建业务快照逻辑，金额不是产品或云服务报价。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 30 任务/月; $80/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工摘录与既有分享基线 | 0.5 | 0 | 0 | 0 | 0 | 0 | 1200.00 |
| 受限快照分享情景 | 0.15 | 4 | 16 | 30 | 40 | 0 | 856.67 |
| 自管MCP应用情景 | 0.15 | 6 | 32 | 80 | 40 | 0 | 1173.33 |
| 托管网关加业务快照情景 | 0.15 | 3 | 24 | 180 | 40 | 0 | 980.00 |

补测连接与身份接入、字段筛选、人工审批、数据刷新、撤销/删除、托管节点与接收方约束。若需要实时写入，须另定义验收和成本，不能把本只读情景外推为自动交易ROI。

[7-Card 证据卡片](r15-pcp-governed-context-sharing.cards.html) · [交互学习页面](r15-pcp-governed-context-sharing.html) · [封存专题数据](r15-pcp-governed-context-sharing.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 明确只读快照还是实时工具，分别定义业务边界。
- [ ] 先比较现有文件/知识分享是否已满足低频需求。
- [ ] 数据主人核对字段、用途、有效期和接收方政策。
- [ ] 核验PCP节点与relay实际可见的凭据和数据。
- [ ] 保存映射、批准读取、发布快照与发grant分开管理。
- [ ] 验证旧链接仍读旧快照，刷新需要新批准与版本。
- [ ] 撤销、删除和接收方副本处理分别验收。
- [ ] 确认宿主/API网关能力边界，写入与交易保留独立批准。

**公开来源**:
- [Pinned PCP versus MCP, current implementation and proposed live bridge](https://github.com/thom-heinrich/piratecontextprotocol/blob/13ac050cc8adc87f0727a1283727bb7f42153d6e/README.md)
- [Pinned 0.5.10 MCP adapter: owner-approved reads, fixed snapshots, lifecycle and actual limitations](https://github.com/thom-heinrich/piratecontextprotocol/blob/13ac050cc8adc87f0727a1283727bb7f42153d6e/docs/applications/mcp.md)
- [Microsoft official remote MCP governance, tools-only and workspace limitations; accessed 2027-01-01](https://learn.microsoft.com/en-us/azure/api-management/mcp-server-overview)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

> 核查日期 2027-01-01 · 来源核查把握：中（当前官方文档，不是运行效果或模型置信度）。全部成本输入为合成情景；承诺前复核当前价格与功能。 [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)

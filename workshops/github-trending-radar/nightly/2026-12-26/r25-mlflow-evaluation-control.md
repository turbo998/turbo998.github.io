# MLflow企业AI工程：评测准入、Trace与托管平台选型 FAQ

> 中文 | [English](r25-mlflow-evaluation-control.en.md) · mlflow/mlflow · 2026-12-26 · Round 25
> 来源核查与参考设计；不是模型 benchmark。上游能力：anonymized_reported，independently_reproduced=false。全部成本：synthetic。

## 📌 核心结论速览

企业需要关联数据集、Prompt/模型版本、Trace与评测结果，可评估MLflow；轻量Agent观测比较Langfuse/Phoenix，既有数据平台比较Managed MLflow，应用网关治理另按真实层选择。开源可以自管完整平台，但数据、身份、存储、裁判可信度和发布审批不能由统一UI代替。

场景是企业客服/知识Copilot迭代前，把固定任务/预期、模型和Prompt变更、实际输出与Trace、人工反馈形成可回溯发布证据。价值是少查日志、少重复验证和更清楚的失败定位，不把评测数量或高Judge分数算业务成功。准入标准由业务/架构负责人签定。

## 🎯 客户与架构师灵魂拷问 Q&A

### Q1: MLflow、Langfuse/Phoenix与Managed MLflow怎么选？

MLflow覆盖Trace、数据集/评测、Prompt、实验/注册和AI Gateway，适合需要跨模型/应用关联证据的AI工程团队。Langfuse/Phoenix可先解决Agent观测和实验需求，完整训练/注册平台未必必要；Managed MLflow可复用现有数据/身份平台，具体功能与开源版本不可假定完全相同。托管网关减少部分运行维护，但应用权限与发布准入另负责。以真实证据路径、团队技能、平台接入和全TCO选，避免为功能多而同时部署多个重叠系统。

### Q2: 企业Trace、数据集、Judge、网关与发布架构怎样搭？

应用入口先校用户/资源权限，网关限定模型/预算/Provider路径，Trace按最少内容与去敏策略入库。数据集固定来源、版本、允许用途和预期，评测绑定实际代码/模型/Prompt/工具版本及完整分母；Judge不是事实真值，确定验收、人工样本与关键失败优先。身份分别保护Tracking API/UI、Artifact/对象存储、数据库、评测数据和模型密钥；统一Run ID不继承所有资料权限。准入由独立审批签署，部署、回滚与业务结果有回执，观测采样/留存不能隐去失败。

### Q3: 默认Storage、认证、模型Judge与托管有哪些边界？

当前自托管文档注明3.7起新Tracking默认SQLite，既有mlruns仍被检测使用；这不是多实例或高可用证明，迁移需明确DB/Artifact版本、备份与恢复。Basic HTTP认证需显式启用并管用户/权限，不能把实验访问控制当对象存储或业务系统授权。LLM Judge/外部模型可能发送Trace/数据集，评分要校准且保留缺值/失败，不自动声明生产质量。开源Apache-2.0与Managed MLflow/云服务功能、支持和消费分开。日徽标+362是封存来源口径，24h增速unknown；固定源4869075e…，未运行MLflow、Judge或云部署，不报告准确率/延迟/ROI。

## 🧭 直观可视化图解

![编号式企业职责流](r25-mlflow-evaluation-control.svg)

```mermaid
flowchart TD
 A["企业需求"] --> B{"是否需要跨实验/模型/Agent的工程证据平台？"}
 B -->|是| C["mlflow/mlflow + 受控试点"]
 B -->|否| D["比较Langfuse / Phoenix / Managed MLflow / Managed AI gateway / evaluation service"]
 C --> E["业务、许可、质量与TCO验收"]
 D --> E
```

```mermaid
flowchart LR
 N0["企业应用 / 用户、资源、模型与工具版本"]
 N1["网关/身份 / Provider、预算与API权限"]
 N2["Trace采集 / 最少内容、去敏、采样与关联"]
 N3["数据集/预期 / 来源、版本、用途与分母"]
 N4["评测/Judge / 确定规则、人工与失败"]
 N5["证据存储 / Tracking、Artifact、DB与留存"]
 N6["独立准入 / 负责人、阈值、部署与回滚回执"]
 N7["运营验收 / 业务结果、备份、支持与全TCO"]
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
| MLflow self-hosted | 跨实验/模型/Agent的工程证据平台 | 客户端、服务、DB/Artifact与权限，中至高 | 升级、数据、Judge与准入自管 | Apache代码；模型/组件另审 | 关联能力换平台与数据运营成本 |
| Langfuse / Phoenix | Agent Trace、反馈与实验 | SDK/OTel、存储与项目，中 | 数据去敏、留存、评分与运行 | 核心/EE或ELv2，各自另审 | 少组件起步，重叠平台不要重复建 |
| Managed MLflow | 现有数据/AI平台的托管工程服务 | 身份、数据、版本与服务，中 | 少底座维护，业务/数据准入保留 | 具体云/平台功能与商业条款 | 平台消费、接入、Judge与支持全算 |
| Managed AI gateway / evaluation service | 模型入口治理或托管应用评测 | API、数据、身份与模型，中 | 不能替代完整训练/注册或发布审批 | 商业服务；功能/地域/留存现查 | 消费与工程责任按实际层对比 |

统一工程平台能关联更多证据，也增加数据/身份/存储/升级责任。先固定业务预期和关键失败，保留确定规则与独立审批，不用Judge分数、完整Trace或平台热度替代生产准入。

## 🧪 应用落地收益/TCO 与 7-Card

合成教学情景：300项同数据/版本/预期/失败验收的AI变更评审每月，人工基线0.25h/项；人工保留Judge校准、关键失败和发布批准。USD是假设，不是MLflow/Managed/云报价。

公式: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

输入: 300 任务/月; $80/h; 12 个月摊销.

| 路径 | 人工h/任务 | 运维h/月 | 建设h | 运行$ | 模型$ | 许可$ | 月总成本$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 人工AI变更评审基线 | 0.25 | 0 | 0 | 0 | 0 | 0 | 6000.00 |
| 自托管MLflow情景 | 0.12 | 14 | 80 | 300 | 350 | 0 | 5183.33 |
| 轻量观测平台情景 | 0.12 | 10 | 60 | 200 | 350 | 0 | 4630.00 |
| 托管工程平台情景 | 0.12 | 5 | 40 | 400 | 350 | 400 | 4696.67 |

需补实际漏报/误报、Trace/Artifact、Token、DB/备份、升级与支持；不计所有高分合格，未运行平台或测ROI。

[7-Card 证据卡片](r25-mlflow-evaluation-control.cards.html) · [交互学习页面](r25-mlflow-evaluation-control.html) · [封存专题数据](r25-mlflow-evaluation-control.report.json)

## 🛠️ 企业引入与架构评审 Checklist

- [ ] 数据集来源、版本、用途、预期与分母固定。
- [ ] 代码/模型/Prompt/工具与实际输出/Trace关联。
- [ ] Judge校准、确定规则、人工与关键失败独立。
- [ ] Tracking、DB、Artifact与模型密钥权限逐层核验。
- [ ] Trace/评测模型出站、采样与留存不得隐去失败。
- [ ] SQLite/旧mlruns迁移、备份和多实例另验收。
- [ ] 准入、部署、回滚与业务结果有独立负责人/回执。
- [ ] 同质量比较误报、Token、存储、人工与完整TCO。

**公开来源**:
- [Pinned MLflow README · 4869075eac1316f3124d915c622077bd592adffd](https://github.com/mlflow/mlflow/blob/4869075eac1316f3124d915c622077bd592adffd/README.md)
- [Current evaluation datasets, expectations, scorers and predict function](https://mlflow.org/docs/latest/genai/eval-monitor/)
- [Current self-hosting/default-storage/managed delivery boundaries](https://mlflow.org/docs/latest/self-hosting/)
- [Current basic HTTP authentication responsibilities](https://mlflow.org/docs/latest/self-hosting/security/basic-http-auth/)
- [Pinned Apache source license](https://github.com/mlflow/mlflow/blob/4869075eac1316f3124d915c622077bd592adffd/LICENSE.txt)

  AI辅助整理；架构评审与试点验收仍由客户团队负责。

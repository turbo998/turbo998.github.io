# 5篇企业AI选型指南：知识、工作流与受控业务执行

[English](2026-12-20-enterprise-round-index.en.md) · [Original radar](../daily/2026-12-20.md) · [Final sampled velocity](../daily/2026-12-21-closing-velocity-update.md)

下列独立专题均在允许夜间窗口内本地提交。请把它们作为架构决策与有边界的参考实验，而非上游产品认证。主页单写入者保留其Cinetic、会议笔记与网关当前入口；本班指南以独立路径长期可读。

| 轮次 | 企业业务 / 选型指南 | 可视化学习 | 已核验源提交 |
| --- | --- | --- | --- |
| 1 | [Knolo enterprise knowledge handoff vs LlamaIndex RAG / Copilot Studio / Azure AI Search](2026-12-20-knolo-enterprise-knowledge-selection-faq.md) | [H5](../daily/2026-12-20.html) | `3247f42b624a82767044ba2c3888931bfd6fe3bd` |
| 2 | [AG-UI 采购例外审批：流式协作、服务端授权与 ERP 幂等提交](2026-12-20-r2-ag-ui-procurement.md) | [H5](../deep-dives/2026-12-20-r2-ag-ui-procurement.html) | `0a997656d390a5aba658571e774ea685b6692513` |
| 3 | [Omega 企业事件调查：可恢复证据、受控工具与运行层横向选型](2026-12-20-r3-omega-incident-continuity.md) | [H5](../deep-dives/2026-12-20-r3-omega-incident-continuity.html) | `b635dfbd9a53f20f54b87932777cebe1c3ebc361` |
| 4 | [Mirabase 制造业 ECN：版本化上下文与派生记忆失效](2026-12-20-r4-mirabase-ecn-context.md) | [H5](../deep-dives/2026-12-20-r4-mirabase-ecn-context.html) | `d395d00d1a064e2c1aa47da3f7296fc85adc1922` |
| 5 | [LiveKit 设备售后预约：语音中断与人工接管不丢业务承诺](2026-12-20-r5-livekit-service-handoff.md) | [H5](../deep-dives/2026-12-20-r5-livekit-service-handoff.html) | `cf0261eda604811871fd9afcede080d9ae975e30` |

## 架构师优先决策

- **知识**: 固定来源字节、语义检索、用户权限与内容有效期是不同要求。
- **工作流**: 检查点恢复与外部操作回执核对必须避免重复业务写入。
- **交互**: 流式事件、模型输出与前端审批标识都不等于授权。
- **语音与交接**: 中断和人工接管必须保留或显式取消业务承诺。
- **选型与TCO**: 在同一业务题集比较开源栈与托管服务，计入许可、运维和退出成本。

## 证据边界

GitHub报告的当日徽标、独立测得的数小时净增、本地合成参考结果与业务预算假设分别标注。没有证据时，精确24h增长、厂商价格、云SLA与上游产品/模型质量保留未测。任何采样速率均不外推为日增长预测。

[独立Knolo七卡报告](../deep-dives/2026-12-20-knolo.cards.html) · [Sealed Knolo dataset](../report-2026-12-20-knolo.json)

## 引入检查清单

- [ ] 明确业务负责人和必须人工审批的边界。
- [ ] 核验真实用户身份、租户/对象权限与保留策略。
- [ ] 测试中断、重复请求、来源改变与政策过期。
- [ ] 在同一可量化业务任务比较托管与自建方案。
- [ ] 计入人工、基础设施、模型、许可、合规与退出成本。

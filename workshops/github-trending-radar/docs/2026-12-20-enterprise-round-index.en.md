# 5 enterprise-AI selection guides: knowledge, workflows and governed business action

[中文](2026-12-20-enterprise-round-index.md) · [Original radar](../daily/2026-12-20.en.md) · [Final sampled velocity](../daily/2026-12-21-closing-velocity-update.en.md)

The independent rounds below were locally committed during the permitted night. Read them as architecture decisions and bounded reference experiments, not upstream-product certification. The homepage single writer maintains its current Cinetic/Anarlog/gateway entrypoints; these guides remain independent.

| Round | Business / selection guide | Visual study | Verified source revision |
| --- | --- | --- | --- |
| 1 | [Knolo enterprise knowledge handoff vs LlamaIndex RAG / Copilot Studio / Azure AI Search](2026-12-20-knolo-enterprise-knowledge-selection-faq.en.md) | [H5](../daily/2026-12-20.en.html) | `3247f42b624a82767044ba2c3888931bfd6fe3bd` |
| 2 | [AG-UI 采购例外审批：流式协作、服务端授权与 ERP 幂等提交](2026-12-20-r2-ag-ui-procurement.en.md) | [H5](../deep-dives/2026-12-20-r2-ag-ui-procurement.en.html) | `0a997656d390a5aba658571e774ea685b6692513` |
| 3 | [Omega 企业事件调查：可恢复证据、受控工具与运行层横向选型](2026-12-20-r3-omega-incident-continuity.en.md) | [H5](../deep-dives/2026-12-20-r3-omega-incident-continuity.en.html) | `b635dfbd9a53f20f54b87932777cebe1c3ebc361` |
| 4 | [Mirabase 制造业 ECN：版本化上下文与派生记忆失效](2026-12-20-r4-mirabase-ecn-context.en.md) | [H5](../deep-dives/2026-12-20-r4-mirabase-ecn-context.en.html) | `d395d00d1a064e2c1aa47da3f7296fc85adc1922` |
| 5 | [LiveKit 设备售后预约：语音中断与人工接管不丢业务承诺](2026-12-20-r5-livekit-service-handoff.en.md) | [H5](../deep-dives/2026-12-20-r5-livekit-service-handoff.en.html) | `cf0261eda604811871fd9afcede080d9ae975e30` |

## Architect decisions to prioritize

- **Knowledge**: Pinned source bytes, semantic retrieval, user permission and content validity are separate requirements.
- **Workflow**: Checkpoint recovery and external-effect reconciliation must prevent duplicate writes.
- **Interaction**: Streaming events, model output and UI approval indicators are not authorization.
- **Voice and handoff**: Interruptions and human takeover must preserve or explicitly cancel business commitments.
- **Selection / TCO**: Compare an open-source stack and a managed service using the same business cases, licenses, operations and exit costs.

## Evidence limits

GitHub-reported daily badges, independently measured multi-hour net-star samples, local synthetic-reference outcomes and business budget assumptions are labeled separately. Exact 24h growth, vendor prices, cloud SLAs and upstream-product/model quality remain unmeasured where evidence is absent. No rate is extrapolated to a daily forecast.

[Independent Knolo seven-card deck](../deep-dives/2026-12-20-knolo.cards.en.html) · [Sealed Knolo dataset](../report-2026-12-20-knolo.json)

## Introduction checklist

- [ ] Assign a business owner and a human-approval boundary.
- [ ] Verify real user identity, tenant/object permission and retention.
- [ ] Test interruption, duplicate requests, changed evidence and expired policy.
- [ ] Compare managed and self-hosted options on the same measurable business task.
- [ ] Count labor, infrastructure, models, licenses, compliance and exit costs.

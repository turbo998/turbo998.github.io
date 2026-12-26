# Semantic Kernel enterprise migration: Agent Framework, sessions and Foundry FAQ

> English | [中文](r48-semantic-kernel-migration.md) · microsoft/semantic-kernel · 2026-12-26 · Round 48
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate official successor migration while preserving plugins/data/sessions/domain contracts. New projects select language/provider/runtime, Foundry standard hosting. Simpler types aren't data deletion/approval/feature parity; accept equal rights-versions-results/rollback.

Existing service/knowledge/workflow agents need support/multimodel-tool integration without rebuilds/uncontrolled upgrades. Reduce compatibility/handoffs with continuity/receipts, not namespace replacements; migrate models/access/plugin effects/hosted histories separately.

## Customer and architect Q&A

### Q1: How should I choose SK continuity, MAF, LangGraph and Foundry?

Pinned successor/stable-support claims require actual packages/guides. Language-component frameworks/state graphs/managed runtimes differ. Inventory plugins/providers/state-history/knowledge/support, preserve working versions/contracts, not announcements as immediate retirement. Select contracts/skills/ops, not speed-simplicity claims as ROI.

### Q2: How should plugins, data, sessions, identity and hosted agents migrate?

Privately inventory code-deps/models-tools/access/task versions/keys-hosted histories. Map neutral contracts/pauses-failures/approval-dedupe-receipts per plugin-provider, keep deterministic functions. Separately migrate/delete sessions/checkpoints/histories/stores, reauthorize new resources/versions. Explicit production credentials, isolated equal cases/phased approved cutover/reconciliation/rollback.

### Q3: What deletion, providers-languages, credentials and stability boundaries matter?

Guide: no universal history deletion, track/provider-delete where supported—not local disposal as erasure. Production credentials need explicit identity versus probes/fallback. Go preview/missing features/provider differences mean stable core isn't all plugin-hosted SLA. MIT versus cloud-model-data-tools differ. No migration/agents/history-delete/cloud/ROI execution.

## Visual selection and integration

![Numbered enterprise responsibility flow](r48-semantic-kernel-migration.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Existing plugins-agents-process continuity?"}
 B -->|Yes| C["microsoft/semantic-kernel + reviewed pilot"]
 B -->|No| D["Compare Microsoft Agent Framework / LangGraph / Microsoft Foundry managed agents"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Existing SK / Versions, plugins, models, data, support"]
 N1["Contracts / Inputs-outputs, identity, approval, receipts"]
 N2["Target / MAF languages, providers, hosted agents"]
 N3["Migration / Sessions, histories, knowledge, lifecycle"]
 N4["Identity/tools / Explicit credentials, resources, versions"]
 N5["Acceptance / Equal cases, failures, receipts, capabilities"]
 N6["Cutover / Approval, reconciliation, rollback, deletion"]
 N7["Operations / Support, rights, retention, TCO"]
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
 participant U as Requester
 participant P as Policy
 participant A as Agent
 participant D as Enterprise data
 participant H as Reviewer
 U->>P: Scoped business task
 P->>A: Approved identity and limits
 A->>D: Permission-trimmed read
 A->>H: Evidence and proposed change
 H->>P: Separate write approval
 P-->>U: Audited completion or explicit failure
```

## Open-source and managed-service decision matrix

| Option | Position / use case | Integration cost | Operations | Protocol / license | TCO boundary |
| --- | --- | --- | --- | --- | --- |
| Existing Semantic Kernel | Existing plugins-agents-process continuity | Dependency-contract-support inventory, medium | Upkeep/providers/successor path | MIT code; tools-cloud separate | Less rebuild, retained compatibility/upkeep |
| Microsoft Agent Framework | Python-.NET-Go agents/workflows | Languages/plugins/providers/sessions, high | Capabilities/state/identity/deployment | MIT framework; models-services separate | Successor reuse versus migration/acceptance |
| LangGraph | Explicit state/tool control | Nodes/stores/APIs/tasks, high | Checkpoints/effects/data access | MIT framework; platforms-models separate | Control, count rewrite/runtime |
| Microsoft Foundry managed agents | Managed agents-models/integration | Identity/data/tools/providers, medium–high | Less runtime, retain domain-history-approval | Commercial; check features/regions/retention | Count migration/usage/support/review |

Successors reduce compatibility, not uniform provider state/deletion/approval. Preserve neutral contracts/identity/history/rollback and accept language-tool capabilities.

## Planning ROI / TCO and 7-card evidence

Synthetic teaching scenario: 500 existing tasks/month at equal plugins/data/access/sessions/transactions, baseline 0.2h/item with migration-history-failure-approval review. USD assumptions, not framework-Foundry quotes.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 500 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual existing-agent baseline | 0.2 | 0 | 0 | 0 | 0 | 0 | 8000.00 |
| Controlled existing-SK scenario | 0.09 | 14 | 30 | 250 | 400 | 0 | 5570.00 |
| MAF migration scenario | 0.09 | 12 | 100 | 250 | 400 | 0 | 5876.67 |
| Managed-agent migration scenario | 0.09 | 5 | 80 | 350 | 400 | 300 | 5583.33 |

Add missing plugins/history-data/provider/dual-runtime/credentials/support/review. Package swap not success; no migration/ROI measurements.

[7-card evidence deck](r48-semantic-kernel-migration.cards.en.html) · [Interactive learning page](r48-semantic-kernel-migration.en.html) · [Sealed topic data](r48-semantic-kernel-migration.report.json)

## Enterprise adoption checklist

- [ ] Inventory versions/plugins/providers/data-history/support.
- [ ] Seal neutral contracts/access/approval-receipts.
- [ ] Verify language-provider-tool-hosted capabilities.
- [ ] Explicit production credentials, not dev fallback identity.
- [ ] Separate sessions-history-knowledge/provider deletion.
- [ ] Reauthorize versions/resources, define reconciliation-rollback.
- [ ] Separate stable core/preview/commercial SLA-rights.
- [ ] Compare migration/dual runtime/usage/review/TCO at equal quality.

**Public sources**:
- [Pinned Semantic Kernel README · f63e0ed87184485933684c2178660f161731f73e](https://github.com/microsoft/semantic-kernel/blob/f63e0ed87184485933684c2178660f161731f73e/README.md)
- [Official migration/session-deletion/production-credential responsibilities](https://learn.microsoft.com/en-us/agent-framework/migration-guide/from-semantic-kernel/)
- [Official MAF component/language/provider and Go-preview boundaries](https://learn.microsoft.com/en-us/agent-framework/overview/)
- [Pinned MIT source license](https://github.com/microsoft/semantic-kernel/blob/f63e0ed87184485933684c2178660f161731f73e/LICENSE)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

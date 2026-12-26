# Temporal enterprise AI workflows: durability, activity idempotency and managed selection FAQ

> English | [中文](r51-temporal-business-durability.md) · temporalio/temporal · 2026-12-26 · Round 51
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate long cross-service waits/recovery/review, put LLM-API I/O in activities. Functions-connectors simpler, DBOS lightweight, managed fewer ops. Replay/retries/domain dedupe/access/approval differ, target services/receipts own effects.

Service tickets span analysis/review/APIs/notices with recovery/reconciliation. Reduce state chasing/duplicate actions and preserve rollback, not universal model/API reliability. Define contracts/state before runtime.

## Customer and architect Q&A

### Q1: When should I choose Temporal, agent frameworks, DBOS and managed flows?

Durable services suit waits/recovery/state; agents need runtime/transactions and can compose. DBOS lightweight Postgres/functions-connectors simpler, managed fewer ops. Select waits/history/upgrades/concurrency/dedupe, not LLM loops as workflows/reliability slogans. Review service-workers-model duties.

### Q2: How do workflows, model-API activities, approval and transactions integrate?

Authenticate purpose/users, replay-safe control with nondeterministic LLM-DB-API activities/minimal state. Bind approval to requests/subjects/resources/actions/expiry, not renewed by recovery. Targets enforce access/domain keys/concurrency/receipts, balance granularity/history. Scope workers/services/stores/models, reconcile missing effects and version-compatible upgrades/compensation.

### Q3: What replay, unreported retries, idempotency and upgrades matter?

Recorded activities not replayed, completed-unreported worker crashes retry; missing dedupe can harm business without platform errors. Replay commands/nondeterministic I/O/versioning and scheduled-new args differ, not old approvals preserved. MIT retains worker-DB-network-model-cloud duties. No deploy/workflows/APIs/reliability-latency-ROI execution.

## Visual selection and integration

![Numbered enterprise responsibility flow](r51-temporal-business-durability.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Durable service workflows-activities?"}
 B -->|Yes| C["temporalio/temporal + reviewed pilot"]
 B -->|No| D["Compare DBOS / Agent framework / connectors / Managed durable workflow"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Request / Identity, purpose, resources, versions"]
 N1["Workflow / Replayable state, waits, versioning"]
 N2["Activities / LLM, DB, APIs, nondeterministic I/O"]
 N3["Workers-services / Access, queues, history, failures"]
 N4["Approval / Reviewer, action, resources, expiry"]
 N5["Domain / Dedupe keys, concurrency, receipts"]
 N6["Reconciliation / Missing results, cancel, retry, rollback"]
 N7["Operations / Upgrades, retention, support, TCO"]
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
| Temporal self-hosted | Durable service workflows-activities | Services-workers/DB-history/APIs, high | Own upgrades/determinism/dedupe/access | MIT service; SDK-model-components separate | Recovery versus cluster-history-engineering |
| DBOS | Postgres durable library/queues | Apps/DB/steps/versions, medium–high | DB/recovery/effects/access | MIT library; cloud-components separate | Less runtime, retain DB-transactions |
| Agent framework / connectors | Models-tools/fixed domain steps | Models/state/tools/APIs, medium | Durability/dedupe/approval may be separate | Framework-platform-model terms | Fewer components for simple tasks |
| Managed durable workflow | Managed durable service workflows | Workers/identity/tasks/data, medium | Less service ops, retain activities-domain | Commercial; check features-regions-history | Count runtime-history-support-workers-review |

Durability avoids lost state, not one external write. Isolate I/O, prioritize access-approval-target dedupe and select by wait-recovery needs.

## Planning ROI / TCO and 7-card evidence

Synthetic teaching scenario: 400 service tasks/month at equal state-access-approval-recovery-transactions, baseline 0.25h/item with activities/reconciliation/upgrades/rollback. USD assumptions, not service-cloud-model quotes.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 400 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual service-task baseline | 0.25 | 0 | 0 | 0 | 0 | 0 | 8000.00 |
| Owned durable-workflow scenario | 0.12 | 18 | 100 | 400 | 350 | 0 | 6696.67 |
| Lightweight durable-library scenario | 0.12 | 12 | 80 | 250 | 350 | 0 | 5933.33 |
| Managed-workflow scenario | 0.12 | 6 | 60 | 450 | 350 | 300 | 5820.00 |

Add duplicate effects/history-queues-DB/workers/models/reconciliation-support. Recovery not business success; no platform/ROI measurements.

[7-card evidence deck](r51-temporal-business-durability.cards.en.html) · [Interactive learning page](r51-temporal-business-durability.en.html) · [Sealed topic data](r51-temporal-business-durability.report.json)

## Enterprise adoption checklist

- [ ] Separate replay control/nondeterministic I/O.
- [ ] Define activity granularity/queues-history/versioning.
- [ ] Bind current subjects/resources/actions/expiry.
- [ ] Verify target dedupe/concurrency/receipts.
- [ ] Reconcile unreported completion/cancel/retry effects.
- [ ] Separate worker-service-DB/model-key/data access.
- [ ] Accept history upgrades/compensation-rollback/retention.
- [ ] Compare duplicates/history/review/TCO at equal quality.

**Public sources**:
- [Pinned Temporal README · 3d5633b060526deb3c357ed5158a7518b1004c45](https://github.com/temporalio/temporal/blob/3d5633b060526deb3c357ed5158a7518b1004c45/README.md)
- [Current activity retries/idempotency and completed-unreported effects](https://docs.temporal.io/activity-definition)
- [Current workflow determinism/I-O/versioning boundaries](https://docs.temporal.io/workflow-definition)
- [Current DBOS durable-library alternative](https://docs.dbos.dev/)
- [Pinned MIT service license](https://github.com/temporalio/temporal/blob/3d5633b060526deb3c357ed5158a7518b1004c45/LICENSE)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

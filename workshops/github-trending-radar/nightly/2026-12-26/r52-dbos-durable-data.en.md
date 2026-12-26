# DBOS enterprise Data+AI workflows: Postgres, steps and durability FAQ

> English | [中文](r52-dbos-durable-data.md) · dbos-inc/dbos-transact-py · 2026-12-26 · Round 52
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate lightweight durable workflows/queues with existing Postgres; Temporal cross-service-language, functions-connectors simple, managed fewer ops. Steps/DB transactions/API effects/approval differ, database is critical—not no-ops/all-failure guarantees.

Document-ticket ingestion spans parsing/models/indexes/review with valid-step recovery. Reduce rework/state chasing, retain model-API dedupe/access/receipts, not annotations as production reliability.

## Customer and architect Q&A

### Q1: How should I choose DBOS, Temporal, agents and managed workflows?

Postgres-backed workflows/steps/queues versus service-workers/history suit different needs. Agent tools/functions/connectors retain quality/access. Managed DB/workflows/control reduce some ops, not backups/access/retention/reconciliation. Select state/waits/data/PG skills/effects, not one-component slogans.

### Q2: How do data, workflows-steps, Postgres and approval integrate?

Authenticate purpose, recoverable order and nondeterministic model-API-file steps/minimal payloads. Scope system-domain DB/objects/model keys and controlled migrations/least-privilege apps. Validate candidates and versioned approval/dedupe on recovery. Reconcile queues/duplicates/missing effects/cancel-failure, restrict workflow management/MCP.

### Q3: What step calls, retries, pooling, history and extensions matter?

Docs: out-of-workflow steps ordinary, nested steps part of parent. Explicit retries/memory crash reset/durable options aren't one API write; target dedupe. Production session pooling/schema-connections-writes-retention/PG availability need ops, not benchmark sizing as tests. MIT/extensions-cloud differ. No deploy/workflows-DB-APIs/recovery-ROI execution.

## Visual selection and integration

![Numbered enterprise responsibility flow](r52-dbos-durable-data.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Postgres-backed workflows-steps-queues?"}
 B -->|Yes| C["dbos-inc/dbos-transact-py + reviewed pilot"]
 B -->|No| D["Compare Temporal / Functions / agent framework / Managed workflows / database"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Data/task / Identity, purpose, provenance, versions"]
 N1["Workflow / Recoverable order, waits, scope"]
 N2["Step I/O / LLM, parsing, files, APIs, minimum results"]
 N3["Postgres / Schemas, connections, history, access"]
 N4["Approval / Resources, actions, reviewers, expiry"]
 N5["Domain / Concurrency, dedupe, receipts"]
 N6["Queues/recovery / Missing effects, cancel, retry, reconciliation"]
 N7["Operations / Control plane, migrations, backups, TCO"]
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
| DBOS Transact | Postgres-backed workflows-steps-queues | Apps-PG-steps-identity-versions, medium–high | Own DB-pooling-history-external effects | MIT library; extensions-cloud-models separate | Less runtime cluster, retain PG-reconciliation |
| Temporal | Durable service workflows-activities | Services-workers-state-history, high | Determinism-dedupe-upgrades-access | MIT service; SDK-cloud separate | Complex control versus engineering-ops |
| Functions / agent framework | Functions/model-tool organization | APIs-models-identity-apps, low–medium | Durability-recovery-dedupe separate | Framework-platform-model terms | Fewer components, not long-run guarantees |
| Managed workflows / database | Managed runtime-database services | Apps-identity-PG-services-data, medium | Less runtime, retain domain-data admission | Commercial; verify features-regions-retention | Count DB-usage-support-apps-review |

Libraries reduce workflow clusters, not DB/call-scope/effect duties. Separate retries/one-write, accept PG-pooling-access-recovery before owned/managed TCO.

## Planning ROI / TCO and 7-card evidence

Synthetic teaching scenario: 400 data tasks/month at equal data-state-access-recovery-transactions, baseline 0.25h/item with steps-DB-failure-reconciliation. USD assumptions, not library-PG-cloud quotes.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 400 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual data-task baseline | 0.25 | 0 | 0 | 0 | 0 | 0 | 8000.00 |
| Controlled DBOS app scenario | 0.12 | 12 | 80 | 250 | 350 | 0 | 5933.33 |
| Service-workflow scenario | 0.12 | 18 | 100 | 400 | 350 | 0 | 6696.67 |
| Managed workflow-PG scenario | 0.12 | 6 | 60 | 450 | 350 | 300 | 5820.00 |

Add DB-pooling-history-objects-models-duplicates-migrations-backups-support. Recovery not quality acceptance; no library/ROI measurements.

[7-card evidence deck](r52-dbos-durable-data.cards.en.html) · [Interactive learning page](r52-dbos-durable-data.en.html) · [Sealed topic data](r52-dbos-durable-data.report.json)

## Enterprise adoption checklist

- [ ] Define workflow-step I/O/call scopes.
- [ ] No assumed out-of-workflow/nested durability.
- [ ] Accept retries-crashes-durable retry/API dedupe separately.
- [ ] Test PG session pooling/connections/real load.
- [ ] Separate system-domain schemas/migration-app privileges.
- [ ] Define history-objects-models retention/backups/recovery.
- [ ] Control management-MCP/approval/cancel/reconciliation.
- [ ] Compare DB-duplicates-review/TCO at equal quality.

**Public sources**:
- [Pinned DBOS README · 92efdb3172cfb81fc9c83e313e062642dda1b11a](https://github.com/dbos-inc/dbos-transact-py/blob/92efdb3172cfb81fc9c83e313e062642dda1b11a/README.md)
- [Current step scope, nested behavior, retries and crash recovery](https://docs.dbos.dev/python/tutorials/step-tutorial)
- [Current production PG pooling/schema/history/access obligations](https://docs.dbos.dev/production/checklist)
- [Current durable-library/enterprise-control-plane layers](https://docs.dbos.dev/)
- [Pinned MIT library license](https://github.com/dbos-inc/dbos-transact-py/blob/92efdb3172cfb81fc9c83e313e062642dda1b11a/LICENSE)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

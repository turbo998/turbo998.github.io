# Hatchet enterprise AI workflows: durable waits, recovery and task-queue selection FAQ

> English | [中文](r1-hatchet-durable-business.md) · hatchet-dev/hatchet · 2026-12-31 · Round 1
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate Hatchet for dynamic AI work, human waits and restart recovery. Reuse an existing Temporal or Azure Durable Functions platform when it fits. Durable tasks record waits and child work; external calls belong in children. Checkpoint recovery, trigger deduplication and business idempotency are different responsibilities.

Consider an after-sales case: retrieve a contract, draft a proposal, await approval, update CRM and notify. The pain is lost approval state, duplicated notifications and noisy tenants after failures, not just slow answers. Accept on human minutes per correct case, rework and reconciliation cost, not advertised task throughput.

## Customer and architect Q&A

### Q1: When should I choose Hatchet over a queue, Temporal or a managed service?

A queue and existing workers may suffice for independent safely retryable jobs. Compare durable execution for dynamic agent loops, human approvals and restart recovery. Temporal separates history from Activities; do not rebuild an established platform for syntax alone. Azure teams can compare Durable Functions runtime-managed state, checkpoints and retries, while retaining application, backend and monitoring work. Self-hosting adds database, worker, upgrades, recovery drills and on-call costs; Hatchet Cloud does not eliminate identity, egress or business idempotency.

### Q2: How do identity, retrieval, business APIs and approval fit together?

Authenticate callers and tenants at entry, constrain purpose/rate/data at the gateway, orchestrate in Hatchet and use child tasks for retrieval, models and APIs. Bind approval to the case, resource version, action digest, approver and expiry; old approval cannot authorize a revised proposal. Persist a business operation key and external CRM receipt. Reconcile an ambiguous timeout before retrying. Tenant concurrency limits provide scheduling fairness, not data authorization. Govern retention and redaction for logs, events and model traces separately.

### Q3: What are the boundaries of durability, retries and idempotency configuration?

Official guidance restricts durable tasks to waits and child spawning with deterministic replay; do not directly read databases or call external APIs there. Task retries default to zero; retries=3 permits up to four attempts, not correction of every error. TTL deduplication is window-bound and status deduplication releases at terminal state; neither is permanent CRM idempotency. The py/2.3.2 release describes a fix for replay getting stuck after a durable-operation acknowledgement is lost and another operation follows a caught error. That release was published December 30, not today. No upstream deployment, recovery or performance test was run.

## Visual selection and integration

![Numbered enterprise responsibility flow](r1-hatchet-durable-business.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Dynamic tasks, waits, recovery?"}
 B -->|Yes| C["hatchet-dev/hatchet + reviewed pilot"]
 B -->|No| D["Compare Hatchet Cloud / Temporal / Azure Durable Functions"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Business entry / Caller, tenant, case scope"]
 N1["API gateway / Policy, limits, allowed egress"]
 N2["Hatchet / Waits, children, history"]
 N3["Workers / Retrieval, models, APIs"]
 N4["Approval / Person, version, digest, expiry"]
 N5["Business API / Operation key, reconciliation"]
 N6["Persistence / Events, data, recovery drills"]
 N7["Acceptance / Quality, labor, isolation, TCO"]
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
| Hatchet self-hosted | Dynamic tasks, waits, recovery | SDK, workers, DB, identity; medium-high | Capacity, backup, upgrades, on-call | Pinned core MIT; components/services separate | Control with retained fixed operations |
| Hatchet Cloud | Similar execution model, less engine operation | Workers, identity, data terms; medium | Less engine work, retained application support | Cloud contract, region, limits review | Compare actual quote and workload |
| Temporal | Long-running workflows and Activities | Determinism, Activities, versioning; medium-high | Self-host/cloud; workers still operated | Review core/SDK and Cloud terms | Strong reuse when platform exists |
| Azure Durable Functions | Stateful orchestration in Functions | Functions, activities, backend, identity; medium | Managed runtime, retained app/recovery acceptance | Azure terms and dependencies | Price execution, storage, plan and labor |

Choose the business recovery contract before the engine. A dedupe window, successful replay or green task state is not external settlement. A new platform must justify migration, operation and learning costs against existing capabilities.

## Planning ROI / TCO and 7-card evidence

Synthetic teaching scenario: 1000 equally accepted cases/month; manual baseline 0.20h/case and Hatchet path retains 0.08h. Runtime/model/license amounts are planning assumptions held fixed, not platform prices or real scaling curves.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 1000 tasks/month; $60/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual baseline | 0.2 | 0 | 0 | 0 | 0 | 0 | 12000.00 |
| Hatchet self-host scenario | 0.08 | 18 | 120 | 240 | 360 | 0 | 7080.00 |
| Managed execution scenario | 0.08 | 7 | 72 | 500 | 360 | 200 | 6640.00 |
| Existing platform reuse scenario | 0.08 | 8 | 48 | 180 | 360 | 0 | 6060.00 |

Crossover assumes equal quality, one labor rate and fixed charges. Add retry tokens, approval waits, egress, recovery drills, region design and support. ROI, product latency and throughput are unmeasured.

[7-card evidence deck](r1-hatchet-durable-business.cards.en.html) · [Interactive learning page](r1-hatchet-durable-business.en.html) · [Sealed topic data](r1-hatchet-durable-business.report.json)

## Enterprise adoption checklist

- [ ] Define accepted-case completion and retained labor.
- [ ] Keep durable code deterministic; external effects in children.
- [ ] Bind approval to caller, case, version, digest and expiry.
- [ ] Persist business keys/receipts and reconcile timeouts.
- [ ] Separate TTL/status dedupe from domain idempotency.
- [ ] Accept tenant scheduling, access, retention and egress separately.
- [ ] Pin SDK/engine and drill replay, upgrades and recovery.
- [ ] Compare complete equal-quality self-host/managed/reuse TCO.

**Public sources**:
- [Pinned Hatchet README and MIT source · 8af437058902dc6034117085832346c0cc2fa45d](https://github.com/hatchet-dev/hatchet/blob/8af437058902dc6034117085832346c0cc2fa45d/README.md)
- [Hatchet durable tasks and deterministic boundaries](https://docs.hatchet.run/v1/durable-tasks)
- [Hatchet retry defaults and side-effect caution](https://docs.hatchet.run/v1/retry-policies)
- [Hatchet TTL/status idempotency semantics](https://docs.hatchet.run/v1/idempotency)
- [Hatchet Python SDK py/2.3.2 release](https://github.com/hatchet-dev/hatchet/releases/tag/py/2.3.2)
- [Temporal workflow history and replay](https://docs.temporal.io/workflow-execution)
- [Temporal Activities and retained idempotency responsibility](https://docs.temporal.io/activities)
- [Microsoft Learn · Durable Functions stateful workflows](https://learn.microsoft.com/en-us/azure/durable-task/durable-functions/durable-functions-overview)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

> Verified on 2026-12-31 · Source-grounding confidence: Medium (current official documentation, not a runtime or model confidence score). All cost inputs are synthetic; confirm current pricing and features before commitments. [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)

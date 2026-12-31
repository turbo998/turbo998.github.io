# Temporal enterprise agents: multi-day approvals, recovery and managed selection FAQ

> English | [中文](r50-temporal-durable-agent-business-workflows.md) · temporalio/temporal · 2026-12-31 · Round 50
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate Temporal for multi-day cases/document pipelines/approvals that must survive process failure. Reuse frameworks for short requests and compare Durable Functions/Task for Azure teams. It is not inference, low-code UI or external exactly-once behavior. Separate self-host/Cloud service from owned workers/models/approvals/receipts.

A typical flow gathers data, analyzes it, waits for authorized approval, updates systems and verifies receipts without manual restart after faults. Value is less lost-work/recovery engineering, not better model answers or eliminated reconciliation. No Temporal/worker/cloud/business write/model was run.

## Customer and architect Q&A

### Q1: How should I choose Temporal self-host/Cloud, Durable Functions or an existing workflow?

Evaluate long-lived code flows/async review/polyglot activities/owned workers. Self-host operates service/persistence/visibility/upgrades/recovery; Cloud hosts the service, not every worker/model/tool. Server MIT is separate from cloud/SDK/integration/model terms. Compare Durable Functions checkpoint/retry management and standalone Durable Task SDK hosting for Azure, or existing workflow tools against equal fault/approval/receipt cases.

### Q2: How should workflows, workers, model calls and approval be separated?

Authenticate tasks at the API boundary. Persist order/waits/state in workflows while workers execute code and activities handle external API/database/model IO. Recovery replays history rather than restoring arbitrary process memory; completed activity results are reused. Keep nondeterministic model calls out of replay-constrained code. Authenticate/scope/version/expire approval before signals/updates; a name/approved field is not authorization. Arguments/results enter history, so owned workers do not imply no state egress.

### Q3: What limits apply to durability, retries, cancellation and exactly-once claims?

Observed completion differs from potentially repeated/partial activity execution, especially after business success but before worker reporting. Receivers need stable operation IDs/dedup/receipts; reconcile unknowns before replay. Align activity/model/gateway retry/timeouts; cancellation does not undo committed business writes. Accept code upgrades/history growth/retention/tenant rights/late approval/recovery. Cloud reduces service operations, not worker/model/compensation duties; recheck regions/preview access/contracts.

## Visual selection and integration

![Numbered enterprise responsibility flow](r50-temporal-durable-agent-business-workflows.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Owned long flows/polyglot activities?"}
 B -->|Yes| C["temporalio/temporal + reviewed pilot"]
 B -->|No| D["Compare Temporal Cloud + owned Workers / Azure Durable Functions / Task / Existing workflow foundation"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Business entry / Authenticated actor and stable task ID"]
 N1["Durable service / History, state, queues, scheduling"]
 N2["Owned workers / Workflow code and compatible upgrades"]
 N3["Activity boundary / Models, enterprise APIs, data"]
 N4["Authorized review / Identity, scope, revision, expiry"]
 N5["External effects / Receiver dedup and business receipt"]
 N6["Reconciliation / Unknown, retry, cancel, compensation"]
 N7["Operations / Storage, model cost, recovery drills"]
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
| Temporal self-hosted | Owned long flows/polyglot activities | Workers/service/storage/versions; high | Service/stores/workers/upgrades/recovery | Pinned server MIT; SDK/dependencies separate | Customization trades for platform operation |
| Temporal Cloud + owned Workers | Managed durability/owned execution | Connection/workers/identity/data/contract | Provider service/owned execution | Cloud/actions/storage/worker budget | Managed service retains receipt/compensation duties |
| Azure Durable Functions / Task | Stateful orchestration for Azure apps | Choose Functions/standalone hosting | Chosen backend/app/cloud operations | Azure service/SDK/model terms | Reuse existing hosting/team expertise first |
| Existing workflow foundation | Existing workflow foundation | Compare equal fault/approval cases | Current owned/managed responsibility | Review each product/version | Avoid duplicate schedulers/retries/state authorities |

Durability solves continuation, not semantic quality/receiver idempotency/authorized approval. Long-lived flows trade recovery code for history/version/platform responsibility.

## Planning ROI / TCO and 7-card evidence

Synthetic: 1800 equally accepted cross-system cases/month; manual 0.35h, assisted 0.12h. Service/worker/model/contract amounts are budgets, not prices.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 1800 tasks/month; $100/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual case-continuation baseline | 0.35 | 0 | 0 | 0 | 0 | 0 | 63000.00 |
| Owned durable-workflow scenario | 0.12 | 30 | 288 | 850 | 1000 | 0 | 28850.00 |
| Managed service/owned-worker scenario | 0.12 | 15 | 180 | 1050 | 1000 | 650 | 27300.00 |
| Existing cloud-orchestration reuse | 0.15 | 11 | 120 | 650 | 850 | 300 | 30900.00 |

Estimate steps/waits/retries/history/actions/storage/reconciliation/worker peaks separately. Throughput/recovery time/quality/latency unmeasured.

[7-card evidence deck](r50-temporal-durable-agent-business-workflows.cards.en.html) · [Interactive learning page](r50-temporal-durable-agent-business-workflows.en.html) · [Sealed topic data](r50-temporal-durable-agent-business-workflows.report.json)

## Enterprise adoption checklist

- [ ] Justify long-lived continuation requirements.
- [ ] Separate workflows/activities/workers/service.
- [ ] Use supported durable boundaries for model/external IO.
- [ ] Test receiver operation IDs/dedup/receipts.
- [ ] Accept approval identity/scope/version/late timeout.
- [ ] Define retry/cancel/unknown reconciliation/compensation.
- [ ] Close history/upgrade/recovery ownership.
- [ ] Compare hosting on equal tasks/cost scope.

**Public sources**:
- [Pinned Temporal Server · 3d5633b060526deb3c357ed5158a7518b1004c45](https://github.com/temporalio/temporal/blob/3d5633b060526deb3c357ed5158a7518b1004c45/README.md)
- [Durable AI application patterns and per-framework integrations](https://docs.temporal.io/ai)
- [History replay and external IO boundaries](https://docs.temporal.io/workflows)
- [Activity execution, retries, receiver idempotency and history payloads](https://docs.temporal.io/activity-definition)
- [Approval and timeout pattern; application identity still required](https://docs.temporal.io/design-patterns/approval)
- [Cloud Service versus owned Worker responsibilities](https://docs.temporal.io/evaluate/cloud)
- [Microsoft official Durable Functions/Task hosting distinction](https://learn.microsoft.com/en-us/azure/durable-task/durable-functions/durable-functions-overview)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

> Verified on 2027-01-01 · Source-grounding confidence: Medium (current official documentation, not a runtime or model confidence score). All cost inputs are synthetic; confirm current pricing and features before commitments. [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)

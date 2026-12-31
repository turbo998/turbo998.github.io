# Cross-framework effect acceptance: lost receipts, expired approval and HOLD reference lab FAQ

> English | [中文](r7-business-effect-acceptance.md) · hatchet-dev/hatchet · 2026-12-31 · Round 7
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Before choosing Hatchet, Inngest or Trigger.dev, define stopping, reconciliation and review for uncertain external effects. An original local synthetic provider demonstrates that one trigger is not one code execution and workflow success is not a confirmed business receipt. Four reference fixtures were executed, not those products, real APIs or models; this is neither a product-performance comparison nor security certification.

A case update reaches an external service but its response is lost. Retrying may duplicate a notification, reporting success may conceal missing work, and resuming expired approval may act on a changed record. Architecture review needs explicit unknown, confirmed and approval-required states, not only an automatic-retry switch.

## Customer and architect Q&A

### Q1: Why is platform idempotency not business exactly-once?

Public guidance covers different layers: Hatchet checkpoints durable waits/children, Inngest saves step outputs and applies dedupe windows, and Trigger.dev trigger keys return existing runs while run code may repeat. External acceptance and local receipt persistence are not one atomic transaction. A business ledger still permits an uncertainty gap; reconcile through trustworthy lookup or HOLD/use an authorized compensation process rather than guessing no effect occurred.

### Q2: What does the local experiment demonstrate, and what does it not prove?

Four deterministic fixtures cover naive resend producing two effects, lookup reconciliation confirming one, unavailable lookup preserving HOLD without resubmission on another call, and expiry blocking submission. Counts are internal fixture truth, not observable results in an unknown external system. A Map stands in for durable storage and a reviewer string is not authentication. Production needs durable storage, concurrency controls and authenticated approval evidence. No framework is claimed to pass these cases.

### Q3: How should these acceptance cases enter a real architecture?

Authenticate callers/resources, generate stable business keys and bind approval to action, argument digest, record version and expiry. Persist attempt-started before sending, prefer provider-native deduplication and retain external receipts. Recovery consults ledger/provider state; timeout, HTTP 202 and green runs are not final completion. Keep HOLD when delayed effects remain possible. Separately test concurrency, ledger loss, manual replay, expired windows and compensation in the actual deployment.

## Visual selection and integration

![Numbered enterprise responsibility flow](r7-business-effect-acceptance.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Same result per business operation?"}
 B -->|Yes| C["hatchet-dev/hatchet + reviewed pilot"]
 B -->|No| D["Compare Workflow trigger dedupe / Ledger + reconciliation / Blind retry / status-only"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Business intent / Caller, resource, operation key"]
 N1["Approval / Action, version, digest, expiry"]
 N2["Durable ledger / New, started, unknown, done"]
 N3["Workflow / Bounded retry and recovery"]
 N4["External provider / Actual effect and receipt"]
 N5["Reconciliation / Original result or HOLD"]
 N6["Outcome / Confirmed, review, compensation"]
 N7["Evidence / Actual deployment tests and TCO"]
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
| Provider-native business key | Same result per business operation | Actual API contract, scope, lifetime; medium | Retain receipts, monitoring, reconciliation | Provider, data and service terms | Prefer verified provider guarantees |
| Workflow trigger dedupe | Limit triggers or active runs | Keys, window, scope; low-medium | Does not replace external idempotency | Selected engine/deployment terms | Less duplicate scheduling, retained reconciliation |
| Ledger + reconciliation | Recover and hand off unknown effects | Durability, query, concurrency, approval; medium-high | HOLD, human and compensation ownership | Original reference; backend terms separate | Extra cost for explicit failure semantics |
| Blind retry / status-only | Resend from exception/run status alone | Easy integration, unresolved domain risk | Manual duplicate/missing-effect recovery | Not a substitute for authorization | Cheap demo is not low total cost |

This does not prove exactly-once from one example; it preserves unknown as an explicit business state. Real provider lookup, idempotency and delayed-effect semantics set the recovery boundary, not a framework or local Map.

## Planning ROI / TCO and 7-card evidence

Synthetic: 800 equally accepted requests/month requiring reconciliation; manual 0.10h, governed automation retains 0.035h. Fixture counts do not estimate real ROI or error rates.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 800 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual reconciliation | 0.1 | 0 | 0 | 0 | 0 | 0 | 6400.00 |
| Governed ledger/reconciliation | 0.035 | 8 | 72 | 100 | 200 | 0 | 3660.00 |
| Managed workflow with domain guards | 0.035 | 5 | 60 | 300 | 200 | 150 | 3690.00 |
| Human-first bounded deployment | 0.07 | 3 | 24 | 50 | 100 | 0 | 5030.00 |

Fixed cost and retained labor are assumptions. Add real failure frequency, delayed effects, concurrency, compensation, legal/support work. Four deterministic fixtures imply no accuracy or production-throughput estimate.

[7-card evidence deck](r7-business-effect-acceptance.cards.en.html) · [Interactive learning page](r7-business-effect-acceptance.en.html) · [Sealed topic data](r7-business-effect-acceptance.report.json)

## Enterprise adoption checklist

- [ ] Separate trigger, attempt, business operation and receipt.
- [ ] Scope operation keys to the correct business occurrence/version.
- [ ] Persist attempt-started before sending.
- [ ] Do not blindly resubmit on re-entering unknown state.
- [ ] Derive approval from a real authorized identity with resource/expiry.
- [ ] Assign HOLD/review/compensation when reconciliation is unavailable.
- [ ] Test real concurrency, crashes, late effects and ledger recovery.
- [ ] Do not treat fixture results as product performance or certification.

**Public sources**:
- [Original local reference implementation](settlement-lab.cjs)
- [Actual local assertions and synthetic fixture results](settlement-lab.report.json)
- [Hatchet durable operation boundaries](https://docs.hatchet.run/v1/durable-tasks)
- [Inngest external-effect idempotency boundary](https://www.inngest.com/docs-markdown/durable-execution/guides-and-advanced/idempotency)
- [Trigger.dev task versus provider idempotency](https://trigger.dev/docs/idempotency)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

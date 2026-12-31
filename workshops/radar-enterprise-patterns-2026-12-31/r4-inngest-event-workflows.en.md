# Inngest enterprise event workflows: event, step and domain idempotency FAQ

> English | [中文](r4-inngest-event-workflows.md) · inngest/inngest · 2026-12-31 · Round 4
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate Inngest for event-driven AI processing, callbacks and resumable steps in existing web functions. Reuse an adequate queue or durable platform first. Event intake, executor and application functions cross different data boundaries. Server and SDK licenses differ; Apache SDK rights do not automatically license the server or a hosted offering.

Customer onboarding may validate documents, extract fields, wait for missing information, create a record and notify. The pain is opaque async chains, late/duplicate events and repeating all work after an AI step fails. Measure retained labor, missing/duplicate effects and recovery effort per completed onboarding, not HTTP 200 or a platform success badge.

## Customer and architect Q&A

### Q1: How should I choose Inngest, a queue, Hatchet or managed execution?

Inngest adds named steps, event waits and flow control to application functions. Keep a queue/worker for simple jobs; compare Hatchet for dynamic child work/waits and existing Durable Functions or Temporal before migrating. Cloud reduces scheduler operation, but application functions still have their host's time/network constraints. Self-hosting retains queues, state, history, backups, capacity and support, not just one container.

### Q2: How should events, application functions and enterprise data be separated?

Persist a valid business occurrence, then send minimal fields with a stable business key. Authenticate source and tenant; the scheduler stores events and step outputs while application functions access data/models under scoped identities. Match callbacks and human input to case, tenant, version and expiry, with explicit timeout outcomes. Keep stable external operation keys and receipts, reconcile ambiguous calls, and govern event/step/log copies separately.

### Q3: What limits apply to replay, 24-hour deduplication and licensing?

Completed step results are reused, but code outside steps can run again and changing step IDs affects recovery semantics. Current docs give event/function idempotency a 24-hour window with special cases for batching/debounce; this is not permanent business deduplication. An external request can succeed before a step result is saved. Pinned server 3a780271… uses SSPL and delayed Apache publication, while SDKs are Apache; review self-hosting and service-offering rights separately. The optional ClickHouse observation backend in v1.60.0 was released December 24, not today.

## Visual selection and integration

![Numbered enterprise responsibility flow](r4-inngest-event-workflows.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Durable event workflows in app functions?"}
 B -->|Yes| C["inngest/inngest + reviewed pilot"]
 B -->|No| D["Compare Inngest self-hosted / Hatchet / Existing queue / durable PaaS"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Business event / Source, tenant, stable key"]
 N1["Event entry / Validation, minimum data, quota"]
 N2["Orchestrator / Queues, flow control, state"]
 N3["App functions / Data, models, named steps"]
 N4["Wait-callback / Case, version, expiry, review"]
 N5["Business write / Reconcile and retain receipt"]
 N6["Data operation / Events, outputs, logs, backup"]
 N7["Acceptance-rights / Completion and full TCO"]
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
| Inngest Cloud | Durable event workflows in app functions | Events, SDK, host, identity; medium | Managed scheduler, retained app/data work | Review contract, SDK and region | Compare platform/labor at equal host and quality |
| Inngest self-hosted | Owned orchestration/data residency | Queues, state, history, functions; medium-high | Recovery, capacity, upgrades, support | Server SSPL/DOSP; Apache SDKs | Retain license and engine costs |
| Hatchet | Durable tasks, children and waits | Workers, history, identity, storage; medium-high | Self-host/cloud; retain business idempotency | Pinned MIT core; Cloud separately | Compare reuse of worker platform |
| Existing queue / durable PaaS | Existing async/durable capabilities | Less migration, explicit state/callback contracts | Reuse established operation ownership | Component/cloud terms | Do not rebuild a platform for a new SDK |

Saved progress does not merge event deduplication, step recovery, approval and external commit into an exactly-once promise. Review host limits and source rights before demo convenience.

## Planning ROI / TCO and 7-card evidence

Synthetic: 1500 equally accepted onboardings/month; manual 0.18h, Inngest path retains 0.06h. Fixed platform/model/license inputs are assumptions, not plan prices.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 1500 tasks/month; $65/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual onboarding | 0.18 | 0 | 0 | 0 | 0 | 0 | 17550.00 |
| Managed Inngest scenario | 0.06 | 8 | 72 | 400 | 450 | 200 | 7810.00 |
| Self-hosted Inngest scenario | 0.06 | 20 | 132 | 280 | 450 | 0 | 8595.00 |
| Existing queue extension | 0.08 | 12 | 108 | 180 | 400 | 0 | 9745.00 |

Crossover assumes fixed costs/equal quality. Add host execution, step counts, retry tokens, state, egress and support; throughput, latency and ROI unmeasured.

[7-card evidence deck](r4-inngest-event-workflows.cards.en.html) · [Interactive learning page](r4-inngest-event-workflows.en.html) · [Sealed topic data](r4-inngest-event-workflows.report.json)

## Enterprise adoption checklist

- [ ] Define one business occurrence and stable operation key.
- [ ] Confirm event/function windows and feature exceptions.
- [ ] Keep step IDs stable and outside code replay-safe.
- [ ] Bind callbacks to tenant, case, version and expiry.
- [ ] Make writes idempotent and reconcile timeouts.
- [ ] Review event, output and log data copies.
- [ ] Separate server/SDK rights and self-host support.
- [ ] Compare host, steps, labor and equal-quality TCO.

**Public sources**:
- [Pinned Inngest server source · 3a78027130fcbbae10912fefe67e229709cd474c](https://github.com/inngest/inngest/blob/3a78027130fcbbae10912fefe67e229709cd474c/README.md)
- [Pinned server SSPL / future Apache license](https://github.com/inngest/inngest/blob/3a78027130fcbbae10912fefe67e229709cd474c/LICENSE.md)
- [Steps, stable IDs and external-effect limits](https://www.inngest.com/docs/durable-execution/primitives)
- [Event/function and external idempotency](https://www.inngest.com/docs-markdown/durable-execution/guides-and-advanced/idempotency)
- [Self-host architecture, persistence and support](https://www.inngest.com/docs/self-hosting)
- [v1.60.0 dated release evidence](https://github.com/inngest/inngest/releases/tag/v1.60.0)
- [Hatchet task and child boundaries](https://docs.hatchet.run/v1/durable-tasks)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

# Pydantic AI enterprise apps: typed output, deferred approval and durable runtime selection FAQ

> English | [中文](r11-pydantic-ai-typed-apps.md) · pydantic/pydantic-ai · 2026-12-31 · Round 11
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate Pydantic AI for Python apps needing typed extraction, tools and business plans, while reusing existing web/graph/durable infrastructure. SDK, Harness, durable engine, Logfire and AI Gateway are different layers. Schema validation, snapshots and approver labels do not replace factual evidence, authorization or external receipts.

A supplier-data assistant extracts names, clauses and dates from authorized files, proposes cited records and lets the backend write master data after approval. Value comes from reducing manual entry/format errors and testing tool contracts, not treating typed JSON as factual truth, supplier acceptance or permission to create records.

## Customer and architect Q&A

### Q1: How should I choose Pydantic AI, a model SDK, graph workflows or managed services?

A model SDK plus schema may suffice for one bounded extraction. Pydantic AI unifies Python tools, dependency injection, validation and output contracts. Compare graph control for complex branches and reuse an operated durable engine when crashes must not lose progress. Official production docs state the library runs in your process and there is no Pydantic-hosted agent runtime: Logfire is observation and Gateway model access/cost governance, not deployment of your business agent. Compare actual hosting services at the same layer.

### Q2: How do typed plans, tool dependencies and review integrate with enterprise backends?

Authenticate user/tenant in the application and construct scoped DB/API clients server-side; model arguments do not choose ownership. Validate citations, source consistency, required fields and domain rules beyond types. For consequential changes, prefer read-only tools and an approved plan applied by deterministic code. Deferred calls can resolve inline or end a run and resume through a new run with retained history. Either way bind approval to action digest, resource version, identity and expiry rather than trusting client-supplied approver labels.

### Q3: What limits apply to persistence, retries, limits and observation?

Conversation storage, settled-step snapshots and recovering an in-flight step are different requirements. Current durable backends differ in tools, streaming, approval waits and capability compatibility; some live connections cannot replay. A durability label is not universal interoperability. Retries add cost and may repeat effects, retaining idempotency/reconciliation; per-run usage and monthly budgets are different layers. A local workspace is not an isolation sandbox. Traces may contain business data and need retention/redaction. No models, framework installation or extraction-accuracy benchmark was run.

## Visual selection and integration

![Numbered enterprise responsibility flow](r11-pydantic-ai-typed-apps.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Typed Python tools/agent applications?"}
 B -->|Yes| C["pydantic/pydantic-ai + reviewed pilot"]
 B -->|No| D["Compare Model SDK + schema / Graph / durable runtime / Gateway / observation"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Business entry / User, tenant, data scope"]
 N1["Typed contract / Fields, sources, domain rules"]
 N2["Pydantic AI / Models, tools, scoped dependencies"]
 N3["State-engine / Conversation, snapshots, durability"]
 N4["Approval / Plan, reviewer, version, expiry"]
 N5["Backend / Authority, idempotency, receipts"]
 N6["Models-traces / Direct/gateway and redaction"]
 N7["Acceptance / Facts, compatibility, cost, TCO"]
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
| Pydantic AI SDK | Typed Python tools/agent applications | App, dependencies, tools, validation; medium | Own process, state, identity, operations | MIT libraries; models/engines separate | Less integration, retained factual/domain acceptance |
| Model SDK + schema | Bounded extraction or one-step generation | Fewer dependencies, custom tools/retry | Retain application/model operations | SDK/model-service terms | Avoid excessive agent abstraction for simple needs |
| Graph / durable runtime | Explicit long flows and recovery | State, replay, storage, versions; medium-high | Govern engine and tool effects | Engine, hosting and capability terms | Reuse a platform, avoid stacked durability engines |
| Gateway / observation | Model access, budgets or traces | Optional service integration/data/access; medium | Not a hosted agent runtime substitute | Chosen telemetry/gateway service terms | Account separately from runtime infrastructure |

Types reduce interface errors, not factual uncertainty or authorization. A durable engine manages execution, a gateway model access and observation evidence. Prefer the smallest combination with explicit responsibilities.

## Planning ROI / TCO and 7-card evidence

Synthetic: 2000 equally sourced/validated/approved records/month; manual 0.12h and typed app retains 0.04h. Model/runtime/observation inputs are assumptions, not Pydantic/Logfire/Gateway prices.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 2000 tasks/month; $70/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual record processing | 0.12 | 0 | 0 | 0 | 0 | 0 | 16800.00 |
| Typed application scenario | 0.04 | 10 | 84 | 180 | 500 | 0 | 7470.00 |
| Typed app with durable engine | 0.04 | 14 | 120 | 300 | 500 | 0 | 8080.00 |
| Existing SDK integration | 0.05 | 7 | 60 | 120 | 450 | 0 | 8410.00 |

Linear crossover omits tokens, validation failures, retries, retrieval, variable review, durable storage and support. Extraction accuracy, latency and ROI remain unmeasured.

[7-card evidence deck](r11-pydantic-ai-typed-apps.cards.en.html) · [Interactive learning page](r11-pydantic-ai-typed-apps.en.html) · [Sealed topic data](r11-pydantic-ai-typed-apps.report.json)

## Enterprise adoption checklist

- [ ] First check whether an SDK plus schema suffices.
- [ ] Accept facts, citations and domain rules beyond types.
- [ ] Create owner identity and scoped dependencies server-side.
- [ ] Bind approval to plan, identity, version and expiry.
- [ ] Separate conversation storage, snapshots and durable execution.
- [ ] Verify chosen-engine tool/stream compatibility.
- [ ] Separate runtime, model, gateway and trace ownership.
- [ ] Compare retry tokens, labor and equal-quality full TCO.

**Public sources**:
- [Pinned Pydantic AI source · 89b3fac60bb227f6222f7f096e770dbc0b277875](https://github.com/pydantic/pydantic-ai/blob/89b3fac60bb227f6222f7f096e770dbc0b277875/README.md)
- [Current production responsibilities and absence of hosted agent runtime](https://pydantic.dev/docs/ai/production/)
- [Output schemas, validation and output modes](https://pydantic.dev/docs/ai/core-concepts/output/)
- [Typed dependency injection](https://pydantic.dev/docs/ai/core-concepts/dependencies/)
- [Deferred approval and external execution flows](https://pydantic.dev/docs/ai/tools-toolsets/deferred-tools/)
- [Durable execution versus stored snapshots and capability limits](https://pydantic.dev/docs/ai/capabilities/durable_execution/overview/)
- [Gateway responsibility, not agent hosting](https://pydantic.dev/docs/ai/overview/gateway/)
- [Dated stable v2.85.0 release](https://github.com/pydantic/pydantic-ai/releases/tag/v2.85.0)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

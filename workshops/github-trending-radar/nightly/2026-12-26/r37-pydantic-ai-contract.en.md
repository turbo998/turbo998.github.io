# Pydantic AI enterprise contracts: types, dependencies, deferred tools and selection FAQ

> English | [中文](r37-pydantic-ai-contract.md) · pydantic/pydantic-ai · 2026-12-26 · Round 37
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate typed Python tools/dependencies/outputs; functions for deterministic extraction/rules, graph-durable engines for state, managed agents by runtime layer. Types/dependencies/deferred approval/domain access/transactions differ; accept framework/harness/gateway/observation separately.

Service copilots extract authorized tickets/docs into fields/categories/proposed plans, deterministically/reviewer validate before writes. Reduce format/handoff rework while retaining facts/freshness/approval, not types/confidence as completion.

## Customer and architect Q&A

### Q1: How should I choose Pydantic AI, other SDKs, graph and managed platforms?

Typed Python engineering fits Pydantic AI; compare SDK tools/runtime/HITL, graph-durable control and functions for simple rules. Evals/graph/harness/gateway/logfire differ, validate provider/engine support. Select contracts/language/access/ops, not format constraints as quality.

### Q2: How do identity, dependencies, outputs, deferred tools and writes integrate?

Backend derives trusted dependencies/minimum DB-API/subject scope, not client IDs/keys. Validate types/domain provenance/resources/versions/actions; prefer read-only typed plans then approved deterministic writes. Resolve deferred calls inline or correlated history-results/new runs, not old IDs as approval. Scope external results/cache/traces/media/tools, API concurrency/dedupe/receipts and explicit pending/refusal/failure.

### Q3: What type/output/dependency/durable approval/model boundaries matter?

Docs: deps_type static only, domain code authorizes. Tool/native/prompt modes and str allow plain text; types aren't facts/probabilities. New deferred run IDs/conversation correlation and in-process versus durable waits need engine/version checks. Review core/harness/graph/model/logfire-gateway rights/egress/pricing freshness. No runtime/model/engine/quality-ROI execution.

## Visual selection and integration

![Numbered enterprise responsibility flow](r37-pydantic-ai-contract.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Typed Python agents/tools/outputs?"}
 B -->|Yes| C["pydantic/pydantic-ai + reviewed pilot"]
 B -->|No| D["Compare OpenAI Agents SDK / Agent Framework / Pydantic Graph / durable engine / Managed agent platform"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Entry / Subject, purpose, data, task"]
 N1["Dependencies / Trusted backend objects, API-DB scope"]
 N2["Agent/tools / Types, minimum allowed actions"]
 N3["Outputs / Schema, facts, provenance, domain rules"]
 N4["Deferred/plans / Calls, history, results, correlation"]
 N5["Approval / Reviewer, action, versions, expiry"]
 N6["Writes / Access, concurrency, dedupe, receipts"]
 N7["Operations / Engines, traces, usage, TCO"]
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
| Pydantic AI | Typed Python agents/tools/outputs | Dependencies/models/schemas/APIs, medium–high | Own facts/rules/approval/runtime | MIT framework; models/products separate | Less format rework, retained domain quality |
| OpenAI Agents SDK / Agent Framework | Tools/runtime/handoffs/HITL | Tools/state/languages/APIs, medium–high | Approval/sessions/effects/deployment | SDK/framework/model terms | Count integration/runtime duties |
| Pydantic Graph / durable engine | Explicit control/durable execution | Graphs/state/engines/versions, high | Recovery/waits/determinism/transactions | Framework/engine/cloud terms | Control versus engineering/ops |
| Managed agent platform | Standard agent runtime/integration | Identity/data/models/tools, medium | Less runtime, retain facts/approval | Commercial; verify features/data/regions | Count usage/integration/support/review |

Types reduce format/interface errors, not facts/access/transactions. Prefer read-only plans/approved writes and accept deferred-engine-provider combinations, not breadth over auditable results.

## Planning ROI / TCO and 7-card evidence

Synthetic teaching scenario: 500 service tasks/month at equal fields/facts/access/plans/transactions, baseline 0.2h/item with schemas/provenance/deferred/approval review. USD assumptions, not framework/model/gateway quotes.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 500 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual fields/service baseline | 0.2 | 0 | 0 | 0 | 0 | 0 | 8000.00 |
| Typed-agent scenario | 0.09 | 10 | 60 | 250 | 400 | 0 | 5450.00 |
| Deterministic rules/extraction scenario | 0.09 | 7 | 50 | 150 | 250 | 0 | 4893.33 |
| Managed service-agent scenario | 0.09 | 5 | 40 | 350 | 400 | 300 | 5316.67 |

Add wrong facts/mode-provider differences/tokens/engines-traces/receipts/support. Types not quality acceptance; no runtime/ROI measurements.

[7-card evidence deck](r37-pydantic-ai-contract.cards.en.html) · [Interactive learning page](r37-pydantic-ai-contract.en.html) · [Sealed topic data](r37-pydantic-ai-contract.report.json)

## Enterprise adoption checklist

- [ ] Backend derives dependencies, types not authority.
- [ ] Minimize tools/data and verify resource access.
- [ ] Accept modes/str/schemas/factual sources separately.
- [ ] Prefer read-only typed plans/approved deterministic writes.
- [ ] Define deferred calls/history/new-run/conversation links.
- [ ] Verify in-process/durable waits by version.
- [ ] Separate models/traces/gateway/product rights-egress.
- [ ] Compare facts/tokens/engines/review/TCO at equal quality.

**Public sources**:
- [Pinned Pydantic AI README · 4d81a9c27e31ff48037cf78c0077e225a358781b](https://github.com/pydantic/pydantic-ai/blob/4d81a9c27e31ff48037cf78c0077e225a358781b/README.md)
- [Current output types, modes and plain-text acceptance](https://pydantic.dev/docs/ai/core-concepts/output/)
- [Current deferred approval, run correlation and durable waits](https://pydantic.dev/docs/ai/tools-toolsets/deferred-tools/)
- [Current static deps_type versus runtime dependencies](https://pydantic.dev/docs/ai/core-concepts/dependencies/)
- [Pinned MIT source license](https://github.com/pydantic/pydantic-ai/blob/4d81a9c27e31ff48037cf78c0077e225a358781b/LICENSE)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

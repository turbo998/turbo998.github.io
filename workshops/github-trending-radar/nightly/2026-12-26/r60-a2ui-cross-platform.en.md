# A2UI enterprise surfaces: catalogs, RPC and domain boundaries FAQ

> English | [中文](r60-a2ui-cross-platform.md) · google/A2UI · 2026-12-26 · Round 60
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate data-driven cross-client UI, compare JSON catalogs/stream languages, A2A agent collaboration distinct. Catalogs-renderers/state-RPC/domain APIs differ; schemas-surfaces/reachability aren't facts/identity/approval, pin versions-clients.

Copilots present authorized data/plans and collect review across clients, reducing bespoke screens. Reuse at equal facts-accessibility-access-receipts, not arbitrary code/shared state/function authority.

## Customer and architect Q&A

### Q1: How should I choose A2UI, A2A, OpenUI/json-render and fixed UI?

Data messages/catalog/client mapping differ from agent tasks. Compare languages/component specs/fixed critical UI by stack, validate clients-versions-models, not names/compact formats as safety.

### Q2: How do identity, surfaces, data and RPC integrate?

Authenticate/minimize, scope components-functions-URLs-state, validate messages/versions/partial states. Bind RPC/input to subjects-resources-versions/approval, backend dedupe-receipts. Separate media-logs-history lifecycle, surface deletion UI only, accept clients/entries.

### Q3: What v1.0, strict-relaxed validation, catalogs and rights matter?

V1 changed RPC/envelopes-bindings, don't mix legacy. Strict theme invalid/relaxed drops it, not fulfilled needs-authority. Validate models-values/client-SDK/catalog/roadmap, Apache not data-model-components. No install/messages-RPC/interop-ROI execution.

## Visual selection and integration

![Numbered enterprise responsibility flow](r60-a2ui-cross-platform.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Cross-client data UI/catalog?"}
 B -->|Yes| C["google/A2UI + reviewed pilot"]
 B -->|No| D["Compare json-render / OpenUI / Deterministic UI / A2A"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Entry / Identity, purpose, data scope"]
 N1["Agent / Minimum data, proposed UI"]
 N2["Catalog / Components, functions, params, state"]
 N3["Protocol / Messages, validation, partial-failure"]
 N4["Renderer / Components, themes, interaction"]
 N5["RPC-input / Subjects, resources, versions, approval"]
 N6["Domain / Access, dedupe, receipts"]
 N7["Operations / Lifecycle, rights, TCO"]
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
| A2UI | Cross-client data UI/catalog | Messages-SDK-renderers-functions-identity, medium | Versions-state-interaction-access | Apache; models-components separate | Reuse, retained acceptance |
| json-render | Bounded JSON-components-actions | Schemas-state-handlers-models, medium | Facts-partials-actions | Apache; services separate | Less rebuild, retain backend |
| OpenUI | Components-stream language | Components-models-data-events, medium | Repair-retention-access-interaction | MIT; cloud separate | Flexibility, syntax not quality |
| Deterministic UI / A2A | Fixed UI/independent agent tasks | Layer-identity-API-state, medium–high | Separate domain/protocol acceptance | App-protocol-service terms | Different layers, no count ranking |

Data UI adds portability, not authority/lifecycle. Pin versions/minimize catalogs, prioritize backend approval-receipts/client acceptance.

## Planning ROI / TCO and 7-card evidence

Synthetic: 500 equal-data-access-cross-client-receipt queries/month, 0.15h baseline with messages-functions-partials review. USD assumptions.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 500 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual cross-client baseline | 0.15 | 0 | 0 | 0 | 0 | 0 | 6000.00 |
| Controlled A2UI scenario | 0.07 | 10 | 60 | 200 | 350 | 0 | 4550.00 |
| Fixed product-UI scenario | 0.07 | 6 | 80 | 150 | 200 | 0 | 4163.33 |
| Managed-app scenario | 0.07 | 4 | 40 | 300 | 350 | 250 | 4286.67 |

Add legacy-client gaps/tokens-functions/data-rights-support. Schema valid not acceptance; no runtime/ROI.

[7-card evidence deck](r60-a2ui-cross-platform.cards.en.html) · [Interactive learning page](r60-a2ui-cross-platform.en.html) · [Sealed topic data](r60-a2ui-cross-platform.report.json)

## Enterprise adoption checklist

- [ ] Separate protocols-components-domain.
- [ ] Pin versions-SDK-renderers-catalogs.
- [ ] Minimize data/backend access.
- [ ] Bound components-functions-state-URLs.
- [ ] Expose validation/unknown-partial failures.
- [ ] Approve/version/dedupe/receipt RPC.
- [ ] Surface deletion not domain-cloud erasure.
- [ ] Compare interop-tokens-review/TCO.

**Public sources**:
- [Pinned A2UI README · dcc9f1820f6daacb2b8cd78ef2aa630c7f517651](https://github.com/google/A2UI/blob/dcc9f1820f6daacb2b8cd78ef2aa630c7f517651/README.md)
- [Current v1.0 messages/RPC/validation semantics](https://a2ui.org/specification/v1.0-a2ui/)
- [Pinned Apache project license](https://github.com/google/A2UI/blob/dcc9f1820f6daacb2b8cd78ef2aa630c7f517651/LICENSE)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

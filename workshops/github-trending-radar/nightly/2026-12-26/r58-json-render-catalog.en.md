# json-render enterprise UI: catalogs, state-actions and production selection FAQ

> English | [中文](r58-json-render-catalog.md) · vercel-labs/json-render · 2026-12-26 · Round 58
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate controlled JSON components-data-actions; OpenUI streaming language, A2UI cross-client protocol, deterministic UI-APIs critical flows. Catalog-registry/model/state/handlers/backend access differ, types-visibility-patches aren't facts/approval.

Copilots compose authorized results/tables/charts/proposals, reducing bespoke pages. Improve comprehension at equal facts-accessibility-state-receipts, not arbitrary code/APIs; independently approve backend writes.

## Customer and architect Q&A

### Q1: How should I choose json-render, OpenUI, A2UI and fixed UI?

Catalog-registry bounded specs suit maintained components/events; specialized language/cross-client protocol/fixed critical UI differ. Validate renderer/dependency parity, not format/token claims as quality. Select components-state-actions-access/channels.

### Q2: How do data, specs, state bindings, actions and APIs integrate?

Authorize/minimize data, bound props-actions-URLs/implement trusted registry. Bindings aren't admin/version authority; expose partial-invalid-failure, enable complete authorized effects. Backend reauthorizes purpose/versions and approves/dedupes/receipts, not UI labels as proof. Redact state-spec-logs, accept channels-accessibility.

### Q3: What types, visibility, handlers, peers and models matter?

Apps implement real handlers, not automatically safe/authorized without model code. Visibility not data removal, bindings not backend auth, schemas not chart facts. Check renderers-model SDK-experimental components/peers. Apache excludes models-components-services. No install/specs/components/actions/ROI execution.

## Visual selection and integration

![Numbered enterprise responsibility flow](r58-json-render-catalog.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Catalog-bounded JSON-components-events?"}
 B -->|Yes| C["vercel-labs/json-render + reviewed pilot"]
 B -->|No| D["Compare OpenUI / A2UI / Deterministic product UI / API"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["User / Task, identity, data, presentation scope"]
 N1["Data APIs / Resource access, minimum results"]
 N2["Catalog-registry / Props, actions, URLs, trusted components"]
 N3["Specs / Types, versions, patches, failures"]
 N4["UI state / Bindings, visibility, completeness, channels"]
 N5["Actions / Reauthorize subjects-resources-purpose-versions"]
 N6["Approval / Sensitive effects, dedupe, receipts"]
 N7["Operations / Accessibility, retention, TCO"]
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
| json-render | Catalog-bounded JSON-components-events | Components-schemas-state-handlers-models, medium | Own facts-channels-access-actions | Apache library; components-models separate | Less UI rebuild, retain state-acceptance |
| OpenUI | Controlled components-stream language/gateway | Components-models-data-events, medium | Partial state-repair-retention-access | MIT core; cloud-models separate | Flexibility, repair not factual correctness |
| A2UI | Cross-client data UI/catalog protocol | Messages-catalogs-renderers-events, medium | Protocol-version-state-capabilities | Apache project; components-services separate | Portability versus integration-acceptance |
| Deterministic product UI / API | Critical fixed actions/domain state | Frontend-APIs-identity-components, medium–high | Explicit access-transactions-interaction | App-component-domain terms | More setup, explicit duties |

Bounded specs aid reuse, not component-handler/state/data/transaction control. Keep approved APIs, compare facts-interaction, no catalog certification.

## Planning ROI / TCO and 7-card evidence

Synthetic teaching scenario: 500 queries/month at equal data-access-UI-action receipts, baseline 0.15h/item with specs-state-fields-effects review. USD assumptions, not framework-model-platform quotes.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 500 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual presentation-query baseline | 0.15 | 0 | 0 | 0 | 0 | 0 | 6000.00 |
| Controlled JSON-UI scenario | 0.07 | 10 | 60 | 200 | 350 | 0 | 4550.00 |
| Deterministic UI scenario | 0.07 | 6 | 80 | 150 | 200 | 0 | 4163.33 |
| Managed app-presentation scenario | 0.07 | 4 | 40 | 300 | 350 | 250 | 4286.67 |

Add component-binding errors/partial patches/tokens/channels-handlers/rights-support. Valid JSON not domain acceptance; no renderer/ROI measurements.

[7-card evidence deck](r58-json-render-catalog.cards.en.html) · [Interactive learning page](r58-json-render-catalog.en.html) · [Sealed topic data](r58-json-render-catalog.report.json)

## Enterprise adoption checklist

- [ ] Authorize data/resources backend-first/minimal context.
- [ ] Define catalog-registry/components-props-actions-URLs.
- [ ] State-visibility-bindings not auth/data removal.
- [ ] Expose invalid-partial-failure/critical action state.
- [ ] Handlers reauthorize subjects-resources-versions-purpose/dedupe.
- [ ] Approve effects, retain domain receipts.
- [ ] Accept renderers-peers-channels-accessibility.
- [ ] Compare bindings-tokens-review/TCO at equal quality.

**Public sources**:
- [Pinned json-render README · 6907fa9944d22878bb3b62eb36b4dc1963d45f0b](https://github.com/vercel-labs/json-render/blob/6907fa9944d22878bb3b62eb36b4dc1963d45f0b/README.md)
- [Current catalog/registry/spec/streaming structure](https://json-render.dev/docs)
- [Current state/data/two-way binding semantics](https://json-render.dev/docs/data-binding)
- [Current trusted component/action handlers and registry](https://json-render.dev/docs/registry)
- [Pinned Apache library license](https://github.com/vercel-labs/json-render/blob/6907fa9944d22878bb3b62eb36b4dc1963d45f0b/LICENSE)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

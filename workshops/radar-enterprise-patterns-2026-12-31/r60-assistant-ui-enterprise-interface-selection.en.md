# assistant-ui enterprise selection: conversation adapters, tool states and optional cloud FAQ

> English | [中文](r60-assistant-ui-enterprise-interface-selection.md) · assistant-ui/assistant-ui · 2026-12-31 · Round 60
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate assistant-ui for owned React products with custom messages/tool cards/interaction, or reuse adequate portals/AI SDK UI. Separate components, frontend conversation runtime, backend and optional cloud. Avoid duplicate transcripts or treating rendering as authorization/durability. This study focuses on React; check other surfaces separately.

Use embedded chat in portals and internal workbenches. Reduce repeated UI engineering while retaining answer, access and data duties. No installer, cloud connection, file upload or model ran.

## Customer and architect Q&A

### Q1: How should assistant-ui, AI SDK UI, existing portals and managed low code be selected?

Compare editable components/tool UI/backend adapters for an existing product. Reuse sufficient AI SDK UI, an existing standalone portal or managed low code rather than rebuilding. Copied components become application-owned; this runtime adapts conversation state/protocols, not server-side agent execution. MIT library and optional cloud contracts differ; pin adapters/dependencies/backend protocols together.

### Q2: How do components, model backends, tools and Assistant Cloud exchange data?

Components act through a conversation runtime to an authenticated backend/agent service, which enforces model/tool scope. Rendering does not execute; do not duplicate externally owned execution in UI adapters. Optional Cloud stores threads/messages/reports/events/traces and can call configured models for extra features. Identify authoritative transcripts/copies/capture switches/retention/identity by runtime; never expose backend keys to browsers.

### Q3: Which attachment, tool-state, reconnection and version assumptions are risky?

Default AI SDK attachments accept types as data URLs, but provider format/size support differs and local selection can still egress. Partial/preliminary tool data is not a receipt. Current renderText complete includes failed/cancelled non-running states; render full states and keep unknowns distinct from zero. UI history/reconnect does not restore/cancel backend work. Observed release rows are component packages, not the main runtime; review retired/unstable/platform-specific APIs by version.

## Visual selection and integration

![Numbered enterprise responsibility flow](r60-assistant-ui-enterprise-interface-selection.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Editable chat embedded in an owned product?"}
 B -->|Yes| C["assistant-ui/assistant-ui + reviewed pilot"]
 B -->|No| D["Compare Optional Assistant Cloud / Existing UI / chat portal / Copilot Studio"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Product UI / Enterprise login and context"]
 N1["Owned components / Messages, forms, tool cards"]
 N2["Conversation runtime / Protocol and state adapter"]
 N3["Business backend / Models, tools, authorization"]
 N4["Tool states / Partial, error, denial, cancel, success"]
 N5["Data egress / Attachments, models, optional cloud"]
 N6["Persistence / Authoritative history, copies, retention"]
 N7["Operations / Versions, reconnect, recovery, cost"]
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
| assistant-ui library + adapter | Editable chat embedded in an owned product | Design system/runtime/backend protocol | Owned components/upgrades/backend | Pinned MIT; dependencies/backend separate | Less UI glue, not an agent platform |
| Optional Assistant Cloud | Hosted history/reporting/model features | Capture/identity/data/contract | Service/copy/retention ownership | Commercial cloud/model terms | Optional, but real data egress when enabled |
| Existing UI / chat portal | Existing UI/portal foundation | Compare interaction/backend gaps | Reuse app/portal ownership | Per-library/portal/commercial terms | Avoid another state layer for met needs |
| Copilot Studio | Managed low-code agents/business flows | Identity/connectors/harness/release | Cloud/business governance | Feature/harness/billing terms | Compare managed delivery for standard needs |

Owned components trade customization for design/upgrade/state-adapter maintenance. Optional cloud reduces persistence work while adding copies/model/telemetry duties.

## Planning ROI / TCO and 7-card evidence

Synthetic: 3000 equally accepted support tasks/month; manual 0.20h, full-app assistance 0.08h. Benefits are not solely UI's; hosting/history/models/review are budgets.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 3000 tasks/month; $100/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual support baseline | 0.2 | 0 | 0 | 0 | 0 | 0 | 60000.00 |
| Owned UI/backend scenario | 0.08 | 24 | 216 | 500 | 1200 | 0 | 29900.00 |
| Optional cloud/managed scenario | 0.08 | 12 | 144 | 800 | 1200 | 600 | 29000.00 |
| Existing UI/portal reuse | 0.11 | 9 | 96 | 350 | 1000 | 250 | 36300.00 |

Design/adapters/attachments/capture/model loops/storage/review drive cost. UX/quality/tokens/latency unmeasured.

[7-card evidence deck](r60-assistant-ui-enterprise-interface-selection.cards.en.html) · [Interactive learning page](r60-assistant-ui-enterprise-interface-selection.en.html) · [Sealed topic data](r60-assistant-ui-enterprise-interface-selection.report.json)

## Enterprise adoption checklist

- [ ] Justify an embedded UI over an adequate portal.
- [ ] Separate components/runtime/backend/cloud.
- [ ] Pin adapters for the chosen surface/protocol.
- [ ] Avoid duplicate execution; verify approval server-side.
- [ ] Expose partial/error/deny/cancel/success clearly.
- [ ] Match file format/size/model support/egress.
- [ ] Separate original history/copies/traces/retention.
- [ ] Accept reconnect/recovery/cancel/full-chain TCO separately.

**Public sources**:
- [Pinned assistant-ui · 0fa7d04d045cb77f9b7dfb79e53a35a4757d7e06](https://github.com/assistant-ui/assistant-ui/blob/0fa7d04d045cb77f9b7dfb79e53a35a4757d7e06/README.md)
- [Current supported surfaces and backend entries](https://www.assistant-ui.com/docs)
- [Components, conversation runtimes, backend and optional Cloud](https://www.assistant-ui.com/docs/architecture)
- [Runtime/protocol/version and community adapter distinctions](https://www.assistant-ui.com/docs/runtimes/pick-a-runtime)
- [Optional Cloud capture, transcript copies and model features](https://www.assistant-ui.com/docs/cloud)
- [Attachment lifecycle, data URLs and provider-format limits](https://www.assistant-ui.com/docs/guides/attachments)
- [Rendering is not execution; partial and non-running state semantics](https://www.assistant-ui.com/docs/tools/tool-ui)
- [Microsoft official managed low-code comparison](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

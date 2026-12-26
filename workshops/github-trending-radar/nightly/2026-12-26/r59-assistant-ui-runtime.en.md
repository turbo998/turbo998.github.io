# assistant-ui enterprise chat: runtime, tool UI and backend FAQ

> English | [中文](r59-assistant-ui-runtime.md) · assistant-ui/assistant-ui · 2026-12-26 · Round 59
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate chat-stream/tool results/human interaction, compare programmable agents/dynamic components/fixed UI-APIs. Components/chat runtime/backend/optional cloud/approval differ, buttons-results-history not resource authority.

Service copilots display progress/errors/citations/proposals and collect reviewed answers. Reduce transfer/misreading, not attractive chat as write authority; scope data/attachments.

## Customer and architect Q&A

### Q1: How should I choose assistant-ui, CopilotKit, generative UI and fixed pages?

Components/runtimes connect owned backends; programmable protocols/dynamic vocabularies/fixed flows differ. Frontends not models-access-state, cloud optional. Select backend/tools/review/channels/ops, not UX counts as safety.

### Q2: How do components, runtimes, tools and agent APIs integrate?

Authenticate purpose/users, runtime sends messages to explicit backend with access checks. UI renders statuses, approvals bind calls-resources-versions-reviewers-expiry, APIs verify/dedupe/receipt. Scope vocabularies/attachments/content, expose partial-cancel-synthetic, govern histories-cloud-logs.

### Q3: What runtimes, optional cloud, platforms and setup boundaries matter?

Docs: backend models, components-runtime presentation, optional stored threads-reports differ from MIT. Validate adapters/channels/patterns, input not blanket approval. Setup requires install-edit-provider authority, not repo instructions. No install-tools-cloud/customer apps/ROI execution.

## Visual selection and integration

![Numbered enterprise responsibility flow](r59-assistant-ui-runtime.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Chat-runtime-tool UI?"}
 B -->|Yes| C["assistant-ui/assistant-ui + reviewed pilot"]
 B -->|No| D["Compare CopilotKit / OpenUI / json-render / Deterministic UI / managed app"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Entry / User, purpose, data scope"]
 N1["Components / Inputs, messages, tool states"]
 N2["Runtime / Branches, streams, protocols, backend"]
 N3["Agent API / Models, access, tools"]
 N4["Tool UI / Results, errors, decisions, calls"]
 N5["Domain / Approval, versions, dedupe, receipts"]
 N6["Stores / Threads, attachments, cloud, retention"]
 N7["Operations / Channels, rights, support, TCO"]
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
| assistant-ui | Chat-runtime-tool UI | Components-adapters-backend-identity, medium | Messages-approval-data-backend | MIT library; cloud-models separate | Less setup, retained domain duties |
| CopilotKit | App copilot/tools-protocol UI | Frontend-backend-tools-models-identity, medium | Protocol-handlers-state-access | Core-service-model terms | Integration convenience, retained acceptance |
| OpenUI / json-render | Vocabulary-catalog dynamic UI | Components-state-models-handlers, medium | Partial state-facts-actions | Libraries-cloud-model terms | Reuse versus dynamic validation |
| Deterministic UI / managed app | Fixed pages/managed apps | Identity-data-APIs-components, medium | Access-state-transactions-interaction | App-platform-service terms | Count setup-usage-support-review |

Chat reduces setup, not authority-transactions from UI/history. Keep adapters/approval/receipts, accept cloud-attachments separately.

## Planning ROI / TCO and 7-card evidence

Synthetic: 500 equal-data-tools-access-interaction-receipt queries/month, 0.15h baseline with message-error-attachment-approval review. USD assumptions, not quotes.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 500 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual service-query baseline | 0.15 | 0 | 0 | 0 | 0 | 0 | 6000.00 |
| Controlled chat-UI scenario | 0.07 | 8 | 50 | 200 | 350 | 0 | 4323.33 |
| Custom domain-UI scenario | 0.07 | 6 | 80 | 150 | 350 | 0 | 4313.33 |
| Managed chat-app scenario | 0.07 | 4 | 40 | 300 | 350 | 250 | 4286.67 |

Add message-adapter-token-cloud-attachment-support-review. UI results not execution; no runtime/ROI.

[7-card evidence deck](r59-assistant-ui-runtime.cards.en.html) · [Interactive learning page](r59-assistant-ui-runtime.en.html) · [Sealed topic data](r59-assistant-ui-runtime.report.json)

## Enterprise adoption checklist

- [ ] Separate components-runtime-backend-cloud.
- [ ] Backend reauthorizes subjects-data-tools.
- [ ] Tool UI not execution/transaction receipts.
- [ ] Bind calls-resources-versions-reviewers-expiry.
- [ ] Partials-errors-cancel-synthetic not success.
- [ ] Review attachments-URLs-vocabulary-cloud-logs.
- [ ] Accept adapters-channels-setup authority-rights.
- [ ] Compare messages-tokens-review/TCO.

**Public sources**:
- [Pinned assistant-ui README · 4ed2b9a5ffad4ac1a3b8b08f80230970620e0213](https://github.com/assistant-ui/assistant-ui/blob/4ed2b9a5ffad4ac1a3b8b08f80230970620e0213/README.md)
- [Current components/runtime/backend/cloud responsibilities](https://www.assistant-ui.com/docs/architecture)
- [Current tool render versus execution](https://www.assistant-ui.com/docs/tools/tool-ui)
- [Current generative vocabularies/patterns](https://www.assistant-ui.com/docs/tools/generative-ui)
- [Pinned MIT library license](https://github.com/assistant-ui/assistant-ui/blob/4ed2b9a5ffad4ac1a3b8b08f80230970620e0213/LICENSE)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

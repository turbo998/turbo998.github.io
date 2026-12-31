# CopilotKit enterprise integration: generative UI, review and conversation-platform boundaries FAQ

> English | [中文](r19-copilotkit-product-integration.md) · CopilotKit/CopilotKit · 2026-12-31 · Round 19
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate CopilotKit for embedding owned agents, chat, business components, shared state and review into existing products. It does not replace backend authority or durable execution. Select OSS SDK, AG-UI, Runtime, agent backend and CopilotKit Intelligence as separate layers; self-hosting the commercial platform retains licensing and operation requirements.

A sales-support product can render customer summaries and editable proposal cards, then update records after confirmation. Value is reusing product components inside the existing workflow, not another isolated chat page. Separately accept messages, runtime state, backend writes and stored history; an approved-looking card does not prove a committed transaction.

## Customer and architect Q&A

### Q1: How should I choose CopilotKit, AG-UI, generative UI specs or managed platforms?

CopilotKit supplies user-facing interaction/components, AG-UI runtime events and A2UI/MCP Apps UI payloads. Models, execution and domain APIs remain separate. Prefer controlled existing components, then consider catalogs or sandboxed open UI where justified, retaining brand/accessibility/domain acceptance. Intelligence adds conversation delivery, memory, analytics and channels; MIT SDK rights do not mean every platform capability is freely self-hostable.

### Q2: How should frontend tools, review and domain authority connect?

Authenticate owners and bind thread/run resources server-side, with a bounded frontend component/action set. Distinguish model-chosen human-input tools from agent-code-enforced interrupts: mandatory review belongs in backend flow/write gates, not the model remembering to ask. Bind decisions to plan digest, resource version, identity and expiry, then enforce rights/idempotency and retain receipts. Treat generated UI/state as untrusted; displayed results are not database truth.

### Q3: What limits apply to replay, Intelligence, self-hosting and versions?

Current AG-UI Streams docs distinguish interaction replay from the framework's model context/execution state. Continuing after browser disconnect needs a live Runtime/agent, not server-crash recovery. Historical import is one-time adoption, not ongoing two-database replication; align IDs, identity, deletion and retention. Self-host Intelligence requires a license, PostgreSQL, Redis, OIDC and platform expertise, separate from the MIT repository. Pin SDK/backend versions and actual interrupt support. No official client/model deployment was run.

## Visual selection and integration

![Numbered enterprise responsibility flow](r19-copilotkit-product-integration.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need In-product agent interaction/UI?"}
 B -->|Yes| C["CopilotKit/CopilotKit + reviewed pilot"]
 B -->|No| D["Compare CopilotKit Intelligence / AG-UI + custom frontend / Managed agent product"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Enterprise product / User, resource, existing UI"]
 N1["Server entry / Identity, run mapping, budget"]
 N2["CopilotKit / Bounded components, interaction, state"]
 N3["AG-UI-runtime / Events, lifecycle, errors"]
 N4["Owned agent / Models, tools, mandatory review"]
 N5["Domain write / Version, rights, dedupe, receipt"]
 N6["Optional threads / Event copies, replay, identity"]
 N7["Operations / Durability, data, rights, TCO"]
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
| CopilotKit OSS SDK | In-product agent interaction/UI | Frontend, Runtime, backend, access; medium | App delivery, upgrades, domain acceptance | Pinned MIT source; other services separately | Reuse components, retain backend responsibility |
| CopilotKit Intelligence | Selected conversation/memory/analytics/channels | Identity, event copies, storage, contract; medium-high | Cloud/licensed self-host responsibilities | Applicable commercial license/plan | Self-hosting is more than adding a UI package |
| AG-UI + custom frontend | Owned client with standard events | Components, review, state, accessibility; high | Own UI/adapter operation | Protocol, SDK, component, model rights | Control with extra UI engineering |
| Managed agent product | Standardized hosted UI/channels | Data, identity, tools, migration; medium | Managed platform, retained domain acceptance | Service/harness/channel/model terms | Reuse existing platforms for standard needs |

Choose UI tooling for product experience and domain gates, not chat/memory/replay as a complete agent platform. Generative UI, conversation delivery and durable execution complement rather than replace each other.

## Planning ROI / TCO and 7-card evidence

Synthetic: 1000 equally accepted product requests/month; manual/custom work 0.13h and governed UI stack 0.045h. Hosting/license/model inputs are budgets, not CopilotKit quotes.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 1000 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual/custom UI baseline | 0.13 | 0 | 0 | 0 | 350 | 0 | 10750.00 |
| Governed OSS UI scenario | 0.045 | 10 | 108 | 180 | 350 | 0 | 5650.00 |
| Commercial conversation-platform scenario | 0.045 | 5 | 72 | 450 | 350 | 400 | 5680.00 |
| Custom frontend/protocol scenario | 0.055 | 12 | 156 | 150 | 350 | 0 | 6900.00 |

Linear crossover omits components, clients, media/events, licensing, tokens and accessibility. Official interoperability, reconnect recovery and ROI were not measured.

[7-card evidence deck](r19-copilotkit-product-integration.cards.en.html) · [Interactive learning page](r19-copilotkit-product-integration.en.html) · [Sealed topic data](r19-copilotkit-product-integration.report.json)

## Enterprise adoption checklist

- [ ] Separate SDK, protocol, Runtime, agent and Intelligence.
- [ ] Prefer bounded components; accept open UI isolation separately.
- [ ] Enforce mandatory approval server-side.
- [ ] Drive owner/resource/thread/run mapping from real identity.
- [ ] Test replay, reconnect and server recovery separately.
- [ ] Align retention/deletion across framework state and event copies.
- [ ] Review MIT SDK and commercial hosting rights separately.
- [ ] Compare engineering, storage, models and equal-quality TCO.

**Public sources**:
- [Pinned CopilotKit source · 019f143ba2b9b4e061b84427b85dd512de7318ef](https://github.com/CopilotKit/CopilotKit/blob/019f143ba2b9b4e061b84427b85dd512de7318ef/README.md)
- [Generative UI patterns and bounded versus open surfaces](https://docs.copilotkit.ai/concepts/generative-ui-overview)
- [Model-initiated human input versus agent-code interrupts](https://docs.copilotkit.ai/human-in-the-loop)
- [AG-UI Streams are delivery/replay, not server-failure recovery](https://docs.copilotkit.ai/threads)
- [Intelligence self-host license and infrastructure prerequisites](https://docs.copilotkit.ai/intelligence/self-hosting)
- [AG-UI protocol scope and trust boundaries](https://docs.ag-ui.com/spec/1.0)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

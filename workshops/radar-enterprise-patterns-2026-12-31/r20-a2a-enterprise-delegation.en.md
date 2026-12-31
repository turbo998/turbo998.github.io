# A2A enterprise delegation: tasks, identity, artifacts and MCP boundaries FAQ

> English | [中文](r20-a2a-enterprise-delegation.md) · a2aproject/A2A · 2026-12-31 · Round 20
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate A2A for collaboration across independent agent systems without sharing internals. Prefer bounded APIs/MCP for one application's tools rather than adding agents unnecessarily. Cards, messages, tasks and artifacts handle discovery, communication, progress and deliverables; enterprises still design identity, resource rights, approval and business receipts.

An internal case assistant can delegate bounded diagnosis to a service provider, receive evidence and keep production changes behind internal approval. Value is less framework-specific integration, not automatic external operating rights. Task acceptance, report completion, artifact access and actual production completion are separate outcomes.

## Customer and architect Q&A

### Q1: When should I use A2A instead of MCP, direct APIs or a workflow engine?

A2A helps when the peer is an independently operated agent with opaque tools/flow, long work and status/artifacts. A bounded tool is often simpler through MCP/an API; explicit in-team steps can remain on a workflow engine. AG-UI user interaction and A2UI display are different layers. Separate canonical model/operations from JSON-RPC, gRPC and REST bindings rather than assuming transport support from one older README sentence.

### Q2: How should discovery, delegation, authority and artifacts cross organizations?

Onboard remote agents/contracts through controlled registry/vendor processes; a card is a declaration, not trusted identity. Use established IdP/gateway controls, send minimal context and have the remote system authorize its own resources/tools. Forwarding a request does not promote authority. Correlate task/request/callback IDs without treating them as credentials. Validate artifact origin, access, expiry and version and treat content as external input. Approve real writes separately and retain idempotency/receipts.

### Q3: What limits apply to direct replies, async tasks, terminal state and versions?

A peer may return a Message or a Task requiring tracking; task IDs and disconnected streams are not completion. Handle input/auth requirements, cancellation, rejection, failure and completion separately, acquiring credentials through controlled flows rather than messages/logs. Current lifecycle guidance treats terminal tasks as immutable; refinements use new tasks linked to prior context/artifacts. The app owns accepted artifact versions. Pin spec, patch and SDK/binding versions separately. No official SDK, delegation or access test was run.

## Visual selection and integration

![Numbered enterprise responsibility flow](r20-a2a-enterprise-delegation.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Tasks between independent agents?"}
 B -->|Yes| C["a2aproject/A2A + reviewed pilot"]
 B -->|No| D["Compare MCP / direct API / Internal workflow runtime / Managed agent integration"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Business intent / Identity, case scope, approval"]
 N1["Controlled discovery / Identity, contract, card"]
 N2["Enterprise entry / Auth, rights, budget, minimal data"]
 N3["A2A interaction / Message, task, binding"]
 N4["Remote agent / Own tools, data, execution"]
 N5["Artifact acceptance / Origin, version, rights, outcome"]
 N6["Production / Independent approval, dedupe, receipt"]
 N7["Governance / Callback, audit, timeout, TCO"]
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
| A2A | Tasks between independent agents | Identity, state, artifacts, binding; medium-high | Remote SLO, callback, timeout, artifacts | Apache protocol; implementations/services separate | Less custom integration, retained cross-org governance |
| MCP / direct API | Bounded tools, data and services | Contracts, access and receipts; medium | Tool/backend availability and idempotency | Implementation/component/service terms | Often fewer layers for tool use |
| Internal workflow runtime | Owned explicit flow and recovery | State, tasks, tools, persistence; medium-high | Engine/workers and effect governance | Runtime/hosting terms | Do not rewrite an adequate owned flow for fashion |
| Managed agent integration | Vendor-supported integration/hosting | Identity, models, network, contract; medium | Shared responsibility/domain acceptance | Chosen service/SDK rights | Compare support scope and lock-in |

A2A standardizes interaction, not partner trust, hosting or production approval. Cross-system flexibility needs explicit identity, data, lifecycle and artifact governance.

## Planning ROI / TCO and 7-card evidence

Synthetic: 1000 equally scoped/evidenced/approved diagnoses per month; manual 0.24h, protocol collaboration retains 0.09h. Model/remote/license inputs are budgets, not A2A/service prices.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 1000 tasks/month; $90/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual cross-team collaboration | 0.24 | 0 | 0 | 0 | 0 | 0 | 21600.00 |
| Governed A2A integration | 0.09 | 14 | 120 | 300 | 500 | 0 | 11060.00 |
| Supported managed integration | 0.09 | 6 | 84 | 550 | 500 | 350 | 10670.00 |
| Existing API/case integration | 0.12 | 9 | 84 | 180 | 400 | 0 | 12820.00 |

Linear crossover omits remote calls, transfer, waits, artifact storage, support and governance. Protocol latency, task success and ROI are unmeasured.

[7-card evidence deck](r20-a2a-enterprise-delegation.cards.en.html) · [Interactive learning page](r20-a2a-enterprise-delegation.en.html) · [Sealed topic data](r20-a2a-enterprise-delegation.report.json)

## Enterprise adoption checklist

- [ ] Confirm the peer needs to be an independent agent, not a tool.
- [ ] Verify identity/contracts separately from card claims.
- [ ] Enforce identity, resource rights and data minimization.
- [ ] Separate messages, tasks and domain receipts.
- [ ] Handle terminal, input/auth, cancellation and failure states.
- [ ] Govern callbacks/files, artifact access and versions.
- [ ] Test selected spec, binding, SDK and service versions.
- [ ] Review support, data, audit and full TCO.

**Public sources**:
- [Pinned A2A source · bdd9c9edfaeb11c33714fee059bd73c65ddda4d9](https://github.com/a2aproject/A2A/blob/bdd9c9edfaeb11c33714fee059bd73c65ddda4d9/README.md)
- [Current normative model, operations and protocol bindings](https://a2a-protocol.org/latest/specification/)
- [Core cards, messages, tasks and artifacts](https://a2a-protocol.org/latest/topics/key-concepts/)
- [Enterprise identity, authorization and data responsibilities](https://a2a-protocol.org/latest/topics/enterprise-ready/)
- [Task lifecycle, terminal states and artifact refinements](https://a2a-protocol.org/latest/topics/life-of-a-task/)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

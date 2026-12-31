# AG-UI enterprise interaction: run states, shared data and MCP/A2A/A2UI boundaries FAQ

> English | [中文](r18-agui-enterprise-interaction.md) · ag-ui-protocol/ag-ui · 2026-12-31 · Round 18
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate AG-UI when one agent backend needs interoperable user interfaces for messages, tools, shared state and review. It is not an execution engine, identity system or component library. MCP connects tools, A2A agents, A2UI describes UI and AG-UI carries app-agent interaction. Protocol conformance, rendering and business approval are different acceptances.

A case-management copilot streams retrieval/tool progress, lets staff revise plans and approve changes, and restores display after disconnects. Standard events reduce framework/frontend wiring, but patches, tool arguments or a success event do not automatically authorize formal case updates or represent staff approval.

## Customer and architect Q&A

### Q1: How should I choose AG-UI, MCP, A2A, A2UI and UI SDKs?

Map relationships first: app-agent interaction, agent-tool/data access, agent-agent collaboration and UI payload specification are different layers. CopilotKit/client SDKs implement product integration, while the protocol chooses neither your UI nor domain workflow. Keep a bounded existing API for a simple single backend unless cross-client/framework benefits justify adapter/acceptance costs.

### Q2: How do runs, shared state and frontend tools fit enterprise authority?

Authenticate owners and bind thread/run to tenant/resources, with tools/data selected server-side. Validate structure and event lifecycle before rendering. Shared state is remote input, not trusted database truth; synchronize snapshots/deltas under the selected protocol. Frontend tools use bounded components/actions; real writes return to backend authority, approval, version and idempotency checks. Messages/state round-trip, so keep secrets out and distinguish cancellation, review, failure, truncation and actual commit.

### Q3: What limits apply to 1.0 compatibility, terminal events and usage?

The 1.0 spec separates schema structure from behavior; parsing does not prove ordering, attribution or downgrade correctness. Terminal runs can be interrupted/cancelled; complete tool arguments are not executed tools, and a disconnected client cannot invent completion. Warn on semantic loss across versions rather than assuming old UIs understand every new state. Usage subsets such as cache/reasoning are not automatically additive totals; missing usage stays unknown. No official SDK/backend/interoperability run was performed.

## Visual selection and integration

![Numbered enterprise responsibility flow](r18-agui-enterprise-interaction.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need App-agent runtime event protocol?"}
 B -->|Yes| C["ag-ui-protocol/ag-ui + reviewed pilot"]
 B -->|No| D["Compare MCP / A2A / A2UI / UI payload specs / Existing API / managed UI"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Enterprise app / User, resource, business intent"]
 N1["Backend entry / Identity, run ownership, quota"]
 N2["AG-UI adapter / Version, structure, order, errors"]
 N3["Agent runtime / Models, retrieval, tool plans"]
 N4["Shared UI / Messages, state, bounded components"]
 N5["Review-tools / Identity, version, domain authority"]
 N6["Commit / Idempotency, domain record, receipt"]
 N7["Acceptance / Truncation, compatibility, data, TCO"]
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
| AG-UI | App-agent runtime event protocol | Client/server adapters, state, versions; medium | Transport, errors, ownership, recovery display | MIT protocol/SDK; backend/models separately | Less custom wiring, retained interoperability work |
| MCP / A2A | Tools/context or agent collaboration | Different identity/resource/protocol layers; medium | Actual tool/remote-agent authority | Implementation/service/protocol terms | Complementary layers, not a UI substitute |
| A2UI / UI payload specs | Declarative UI/component payloads | Catalog, renderer, events, domain; medium | Accept display and action handling separately | Spec, SDK and component terms | UI description is not runtime/identity |
| Existing API / managed UI | Bounded product API or managed channel | Fewer layers when bounded; review migration | Existing product/service operation | Application/hosting/model terms | Reuse when interoperability benefit is small |

AG-UI reduces interaction-adapter work, not orchestration or transaction responsibility. Define state, identity and failure semantics before compatibility and generative UI.

## Planning ROI / TCO and 7-card evidence

Synthetic: 1000 interactions/month at equal access/state/completion semantics; manual/custom work 0.12h and protocol path retains 0.045h. These are teaching budgets, not protocol prices.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 1000 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual/custom-adapter baseline | 0.12 | 0 | 0 | 0 | 300 | 0 | 9900.00 |
| Standard event-protocol scenario | 0.045 | 10 | 96 | 180 | 300 | 0 | 5520.00 |
| Managed agent-interaction scenario | 0.045 | 4 | 72 | 450 | 300 | 300 | 5450.00 |
| Governed existing-API reuse | 0.06 | 7 | 60 | 120 | 300 | 0 | 6180.00 |

Linear crossover omits client development, reconnects, compatibility matrices, tokens and accessibility. Protocol latency, product clients and agent success are unmeasured.

[7-card evidence deck](r18-agui-enterprise-interaction.cards.en.html) · [Interactive learning page](r18-agui-enterprise-interaction.en.html) · [Sealed topic data](r18-agui-enterprise-interaction.report.json)

## Enterprise adoption checklist

- [ ] Separate interaction, tools, agent collaboration and UI description.
- [ ] Bind thread/run to real owner and resource.
- [ ] Accept structure, order, lifecycle and version.
- [ ] Treat shared state/model output as untrusted input.
- [ ] Frontend actions do not replace backend authority/approval.
- [ ] Distinguish cancel, interrupt, failure, truncation and commit.
- [ ] Expose compatibility loss and avoid usage double-counting.
- [ ] Accept actual adapters, data paths and full TCO.

**Public sources**:
- [Pinned AG-UI source · 84695706f7e8023fb50cf3015b6699edd9d291b7](https://github.com/ag-ui-protocol/ag-ui/blob/84695706f7e8023fb50cf3015b6699edd9d291b7/README.md)
- [Frozen AG-UI 1.0 structural/behavioral scope](https://docs.ag-ui.com/spec/1.0)
- [Run, cancellation, failure and usage semantics](https://docs.ag-ui.com/spec/1.0/events/lifecycle.md)
- [State snapshots, deltas and trust boundary](https://docs.ag-ui.com/spec/1.0/events/state.md)
- [Version negotiation and downgrade obligations](https://docs.ag-ui.com/spec/1.0/basic/versioning.md)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

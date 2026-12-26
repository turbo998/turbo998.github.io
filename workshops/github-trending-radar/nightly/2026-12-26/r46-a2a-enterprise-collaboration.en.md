# A2A enterprise agent collaboration: agent cards, tasks and MCP FAQ

> English | [中文](r46-a2a-enterprise-collaboration.md) · a2aproject/A2A · 2026-12-26 · Round 46
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate independent cross-team/framework agents; MCP tools/data, HTTP-workflows deterministic services, direct calls simpler inside one framework. Protocol discovery/messages/tasks/artifacts aren't identity/delegation/data/write approval; each service enforces scoped contracts/version-bindings.

Support agents delegate independent product/analysis tasks, aggregate minimal evidence and review effects. Reuse at equal results/identity/access/failure, not open cards as global access/customer memory sharing.

## Customer and architect Q&A

### Q1: How should I choose A2A, MCP, HTTP APIs and framework handoffs?

A2A independent agent tasks/opacity, MCP tools/resources, APIs-workflows deterministic transactions. Internal specialists may not need network layers/cost. Current 1.0 separates models/operations/bindings, validate JSON-RPC/gRPC/HTTP versions/capabilities, not old transport descriptions. Select independence/async-stream/governance, not hype.

### Q2: How do clients, cards, identity, tasks and data integrate?

Authenticate purpose/user, approved endpoints/TLS/version/capabilities; cards/payload roles aren't authentication. Out-of-band credentials/per-request skill-data-action-tenant access, no secondary-key transfer by cards. Correlate tasks/contexts/artifacts/versions, explicit cancel/failure/terminal states/no duplicate effects; validate streams/callback-files scopes. Domain tools reauthorize/approve/dedupe/receipt, summaries not transaction signatures.

### Q3: What versions, opacity, task state and enterprise security boundaries matter?

Normative proto/derived SDK-version migrations matter across bindings. Messages may return task/direct responses; terminal tasks reject more messages, completion isn't business truth. Opacity still leaks exchanged data, TLS/cards aren't resource auth or broad fallback permission. Apache not hosted-model-data-tool rights. No agents/tokens/tasks/interoperability-latency-ROI execution.

## Visual selection and integration

![Numbered enterprise responsibility flow](r46-a2a-enterprise-collaboration.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Independent agents/discovery/long tasks?"}
 B -->|Yes| C["a2aproject/A2A + reviewed pilot"]
 B -->|No| D["Compare MCP / HTTP API / business workflow / Single-framework handoff"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Request / Subject, purpose, data, collaboration scope"]
 N1["Discovery/cards / Endpoints, versions, identities, capabilities"]
 N2["Identity/delegation / TLS, credentials, skills, tenant policy"]
 N3["Tasks/messages / Original request, context, state, version"]
 N4["Remote agent / Minimum data/tool access"]
 N5["Streams/artifacts / Callbacks, file refs, failure, retention"]
 N6["Domain backend / Approval, dedupe, receipts"]
 N7["Summary/operations / Evidence, interop, support, TCO"]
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
| A2A | Independent agents/discovery/long tasks | Protocol/identity/versions/services/state, high | Own interop/data/callback-artifact/access | Apache protocol; SDK-agent-model separate | Reuse versus network/governance costs |
| MCP | Unified tools/resource interfaces | Clients-servers/auth/schemas/data, medium | Tools/transports/versions/effects | Protocol/SDK/tool terms | Interface reuse, not independent agent tasks |
| HTTP API / business workflow | Deterministic services/transactions | APIs/identity/schemas/state/receipts, medium | Concurrency/retries/dedupe/reliability | Domain/framework/hosted terms | Simpler/control for standard tasks |
| Single-framework handoff | Internal specialist agents/nodes | Framework/tools/state/models, medium | Process/runtime/data minimization | Framework/model/tool rights | Fewer layers, retained internal access |

Protocol reuse adds identity/versions/tasks/callbacks/data duties. Use for real independence, retain domain access/receipts, not cards/opacity/task completion as safety-success.

## Planning ROI / TCO and 7-card evidence

Synthetic teaching scenario: 500 specialist collaborations/month at equal subject/data/versions/tasks/transactions, baseline 0.2h/item with remote-failure/artifact/identity/approval review. USD assumptions, not protocol-agent-model quotes.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 500 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual specialist-collaboration baseline | 0.2 | 0 | 0 | 0 | 0 | 0 | 8000.00 |
| Controlled A2A collaboration scenario | 0.1 | 14 | 80 | 300 | 450 | 0 | 6403.33 |
| Internal framework-API scenario | 0.1 | 9 | 60 | 200 | 450 | 0 | 5770.00 |
| Managed collaboration-service scenario | 0.1 | 6 | 50 | 400 | 450 | 300 | 5963.33 |

Add interop gaps/callback-files/tokens/network/retry-state/support. Task completed not success; no protocol/ROI measurements.

[7-card evidence deck](r46-a2a-enterprise-collaboration.cards.en.html) · [Interactive learning page](r46-a2a-enterprise-collaboration.en.html) · [Sealed topic data](r46-a2a-enterprise-collaboration.report.json)

## Enterprise adoption checklist

- [ ] Confirm independent agents, not tools/internal functions.
- [ ] Approve cards/endpoints/TLS/versions/capabilities.
- [ ] Out-of-band credentials/per-request resource auth.
- [ ] Roles/cards/contexts aren't delegated authority.
- [ ] Correlate tasks/messages/terminal-cancel-retry/effects.
- [ ] Minimize/validate artifacts/files/streams/callbacks.
- [ ] Approve/dedupe/receipt downstream transactions.
- [ ] Compare interop/tokens/network/review/TCO at equal quality.

**Public sources**:
- [Pinned A2A README · bdd9c9edfaeb11c33714fee059bd73c65ddda4d9](https://github.com/a2aproject/A2A/blob/bdd9c9edfaeb11c33714fee059bd73c65ddda4d9/README.md)
- [Current 1.0.0 data/operation/binding and task semantics](https://a2a-protocol.org/latest/specification/)
- [Current enterprise identity/TLS/data/action authorization](https://a2a-protocol.org/latest/topics/enterprise-ready/)
- [Pinned Apache protocol license](https://github.com/a2aproject/A2A/blob/bdd9c9edfaeb11c33714fee059bd73c65ddda4d9/LICENSE)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

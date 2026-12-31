# Google ADK enterprise integration: graphs, approval mechanisms and managed-runtime selection FAQ

> English | [中文](r37-google-adk-enterprise-runtime-selection.md) · google/adk-python · 2026-12-31 · Round 37
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate Google ADK for testable apps combining models, tools, deterministic work and human input. Gemini orientation is not a Google-Cloud-only restriction, while container portability does not imply parity across languages, state backends and approval mechanisms. Pin SDK/language and the actual state/confirmation path before owned containers, Cloud Run or Agent Runtime.

Use for support escalation, order research, document review and explicitly approved assistance. Keep rules in code/graphs and models in judgment steps. Bind review to actual object, parameters, policy revision and reviewer. Value is fewer handoffs and explicit process, not website demo scores, callable tools or graph completion as correctness.

## Customer and architect Q&A

### Q1: How should I choose ADK, owned containers, Cloud Run, Agent Runtime or an existing framework?

ADK is an Apache-2.0 SDK with selectable models/tools/sessions/hosting. Reuse an adequate LangGraph, Agent Framework or business workflow first. Cloud Run is managed container compute and Agent Runtime an agent-specific managed service, not the same duty or free cloud use under an SDK license. Self-host for real platform/control needs; managed services reduce infrastructure with identity/network/data/state/cost review. A development Web UI is not the enterprise production entry.

### Q2: How should identity, sessions, long-term memory and tools integrate?

Authenticate user/tenant in the backend/gateway and map allowed apps/users/sessions; labels/IDs do not authenticate. Session history/state, cross-session memory and artifacts have separate storage/retention duties; memory demos do not prove recovery. Scope service/delegated identities and review model/search/file/telemetry egress; MCP/A2A connectivity does not elevate rights. Bind approvals to exact calls/invocations and reconcile external effects independently, surfacing errors/unknowns explicitly.

### Q3: What limits apply to versions, language support, approval and durable sessions?

Pinned 22d9bd69… describes ADK 2.0 graphs while the API lists both 1.x/2.x releases; do not mix first-listed tags, examples or language docs. Current Tool Confirmation marks TypeScript/Go/Kotlin experimental and excludes database/Vertex AI session services for that mechanism, not every workflow human-input pattern. Validate the chosen persistent-review mechanism/backend or HOLD/use an accepted alternative. Match call and invocation on resume. Website eval/latency demos were not adopted; no ADK/model ran.

## Visual selection and integration

![Numbered enterprise responsibility flow](r37-google-adk-enterprise-runtime-selection.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Code-first agents/explicit workflow?"}
 B -->|Yes| C["google/adk-python + reviewed pilot"]
 B -->|No| D["Compare ADK on Cloud Run / Google Cloud Agent Runtime / Existing framework / workflow"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Entry / Authenticated user, tenant, scope"]
 N1["Gateway / Policy, budget, session mapping"]
 N2["ADK / Rules, graphs, model judgment"]
 N3["State / Sessions, memory, artifacts, retention"]
 N4["Review / Mechanism, backend, call, reviewer"]
 N5["Tools / Delegated identity, least privilege, reconciliation"]
 N6["Hosting / Owned container or selected managed service"]
 N7["Acceptance / Quality, recovery, traces, TCO"]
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
| ADK on owned runtime | Code-first agents/explicit workflow | Identity/tools/state/hosting; high | Owned backend/recovery/upgrades | Pinned Apache-2.0 SDK; models separate | Control trades for engineering duty |
| ADK on Cloud Run | Agent app on managed container compute | App state/identity/service integration | Managed compute plus app/data duties | Cloud/model/network terms | Less compute operation, state governance remains |
| Google Cloud Agent Runtime | Agent-specific managed runtime | SDK/API/session/capability review | Provider and enterprise duties | Runtime/model rights and billing | Managed support is not universal parity |
| Existing framework / workflow | Existing graph/SDK/business workflow | Review/state/model gaps | Reuse team/service ownership | Framework/component/service terms | Add an SDK only for a real gap |

Framework/model portability still needs combination-specific acceptance of persistence, review, language maturity and hosting APIs, not protocol checkmarks or demo scores.

## Planning ROI / TCO and 7-card evidence

Synthetic: 1200 equally accepted review/support cases/month; manual 0.35h, assisted retains 0.15h. Model/runtime/state/hosting inputs are budgets, not provider prices.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 1200 tasks/month; $100/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual review baseline | 0.35 | 0 | 0 | 0 | 0 | 0 | 42000.00 |
| Owned ADK application | 0.15 | 28 | 240 | 550 | 900 | 0 | 24250.00 |
| Managed compute/runtime | 0.15 | 12 | 144 | 750 | 900 | 600 | 22650.00 |
| Existing workflow reuse | 0.2 | 10 | 96 | 300 | 750 | 300 | 27150.00 |

Persistent review, state, retries, language migration, egress and operations may dominate. Fixed budgets are not scaling prices; quality, recovery SLA and latency are unmeasured.

[7-card evidence deck](r37-google-adk-enterprise-runtime-selection.cards.en.html) · [Interactive learning page](r37-google-adk-enterprise-runtime-selection.en.html) · [Sealed topic data](r37-google-adk-enterprise-runtime-selection.report.json)

## Enterprise adoption checklist

- [ ] Confirm an agent/graph need beyond a simple API.
- [ ] Pin major/language/deps/docs.
- [ ] Authorize actor/tenant/session mapping.
- [ ] Persist/retain sessions/memory/artifacts separately.
- [ ] Verify review-mechanism/backend support.
- [ ] Bind approval to object/call/invocation/expiry.
- [ ] Accept egress/idempotency/recovery separately.
- [ ] Review owned/managed duties and equal-quality TCO.

**Public sources**:
- [Pinned Google ADK source · 22d9bd6995aa37098a691673ee372e928aae64a2](https://github.com/google/adk-python/blob/22d9bd6995aa37098a691673ee372e928aae64a2/README.md)
- [ADK concepts and lifecycle](https://adk.dev/get-started/about/)
- [Graph-based workflow version support](https://adk.dev/graphs/)
- [Session identity, events and service lifecycle](https://adk.dev/sessions/session/)
- [Tool Confirmation language and persistence limitations](https://adk.dev/tools-custom/confirmation/)
- [Owned containers versus managed deployment](https://adk.dev/deploy/)
- [Agent Runtime deployment payload and paid-service boundary](https://adk.dev/deploy/agent-runtime/)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

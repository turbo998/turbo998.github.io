# OGX enterprise selection: Llama Stack rename, compatible APIs and server agent loops FAQ

> English | [中文](r65-ogx-enterprise-agentic-api-selection.md) · ogx-ai/ogx · 2026-12-31 · Round 65
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate owned compatible APIs/server-side Responses loops with model/file/vector/MCP composition. The old Llama Stack alias resolves to OGX; it is neither Llama-only nor merely a spec. Reuse an adequate gateway for routing-only needs and first decide which resources/state must be owned.

Use an owned API for support, document tasks and shared backends. Models and data policies remain separate. No server, environment discovery, download or compatibility test ran.

## Customer and architect Q&A

### Q1: How should OGX, in-app SDKs, existing gateways and managed platforms be selected?

OGX is primarily an HTTP application server composing inference/Responses/files/vectors/tools, not the underlying inference engine. Compare actual need for shared APIs/resource ownership with existing SDKs. Reuse routing gateways or adequate managed business platforms first. Forwarded provider Responses differs from an owned loop. Separate MIT from provider/model/SDK/service rights.

### Q2: How should models, files, resource IDs and enterprise identity integrate?

Authenticate actors/scope models/tools/data/budgets at entry, then configure inference/stores/conversation/MCP backends. Remote means an external interface/process, not necessarily public internet; inline is not whole-chain offline. Resource IDs do not authorize users/tenants. Track providers/egress/ownership/retention/deletion/receipts and accept approval/cancel/duplicate effects independently of API shapes.

### Q3: What must be rechecked about rename, matrices, quickstarts and compatibility?

Review rename/current SDK/CLI/config separately. Matrix coverage varies: passing/skipped/untested are not universal support, and older limitations are version-bounded; no percentages are adopted. Quickstart can disable Responses/vector features without embeddings, so model-list health is not app readiness. Do not mix old fake-key samples/current temporary auth or deploy local verification shortcuts. Test target persistence/restarts/credential lifecycle/streams/receipts.

## Visual selection and integration

![Numbered enterprise responsibility flow](r65-ogx-enterprise-agentic-api-selection.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Owned compatible API/server loop?"}
 B -->|Yes| C["ogx-ai/ogx + reviewed pilot"]
 B -->|No| D["Compare Application agent SDK / Existing gateway + provider API / Managed agent/business service"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Application / Chosen SDK and business task"]
 N1["Enterprise entry / Identity, models, tools, budget"]
 N2["OGX service / API adaptation/Responses loop"]
 N3["Inference provider / Explicit model/location"]
 N4["Data provider / Files, vectors, ingestion"]
 N5["Tool boundary / MCP, argument approval, receipts"]
 N6["Resources / Ownership, links, retention, deletion"]
 N7["Operations / Compatibility, recovery, certificates, cost"]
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
| OGX owned API server | Owned compatible API/server loop | Providers/data/tools/identity/state; high | API/stores/upgrades/recovery | Pinned MIT; providers/models separate | Composition trades for wider operations |
| Application agent SDK | Existing in-app loop/workflow | Adapt required API/state contracts | Existing app/execution environment | SDK/model/runtime terms | Avoid a server without a shared need |
| Existing gateway + provider API | Model routing/existing provider resources | Separate forwarding/local execution | Gateway/upstream ownership | Gateway/provider/data terms | Proxy compatibility is not owned agent resources |
| Managed agent/business service | Standard business/managed execution | Identity/data/tools/release | Service/business governance | Platform/model/feature contracts | Compare delivery/maintenance/data duties first |

Unified APIs reduce client differences, not provider/model/state/tool semantics. More SDK/backend flexibility expands acceptance/operations.

## Planning ROI / TCO and 7-card evidence

Synthetic: 2400 equally accepted support/document tasks/month; manual 0.25h, full assistance 0.10h. Benefits are not solely API server's; models/storage/hosting are budgets.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 2400 tasks/month; $100/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual business-work baseline | 0.25 | 0 | 0 | 0 | 0 | 0 | 60000.00 |
| Owned API/agent application | 0.1 | 30 | 240 | 700 | 1100 | 0 | 30800.00 |
| Managed business-platform scenario | 0.1 | 14 | 168 | 1000 | 1100 | 750 | 29650.00 |
| Existing gateway/app reuse | 0.13 | 12 | 96 | 450 | 1000 | 300 | 34950.00 |

Provider combinations/tool loops/files/embeddings/state/retries/review drive cost. Protocol coverage/quality/tokens/latency unmeasured.

[7-card evidence deck](r65-ogx-enterprise-agentic-api-selection.cards.en.html) · [Interactive learning page](r65-ogx-enterprise-agentic-api-selection.en.html) · [Sealed topic data](r65-ogx-enterprise-agentic-api-selection.report.json)

## Enterprise adoption checklist

- [ ] Justify owned APIs/resources over forwarding.
- [ ] Pin canonical project/SDK/CLI/config.
- [ ] Separate inference/API-loop/data duties.
- [ ] Close identity/ownership/tool approval/budget.
- [ ] Verify embedding/file/vector/Responses dependencies.
- [ ] Separate passing/skipped/untested/versioned limitations.
- [ ] Design production trust/credentials/restarts/cleanup.
- [ ] Compare equal tasks/tool-state contracts/full-chain TCO.

**Public sources**:
- [Pinned canonical OGX · f8dc881bf5da17e56ca9c3f5356b7c8ac66f5a83](https://github.com/ogx-ai/ogx/blob/f8dc881bf5da17e56ca9c3f5356b7c8ac66f5a83/README.md)
- [Rename announcement and server versus inference distinction](https://ogx-ai.github.io/blog/from-llama-stack-to-ogx)
- [API surfaces and endpoint/provider limitations](https://ogx-ai.github.io/docs/api-openai)
- [Current quickstart prerequisites and temporary development configuration](https://ogx-ai.github.io/docs/getting_started/quickstart)
- [Inline/remote provider categories](https://ogx-ai.github.io/docs/providers)
- [Different tested/skipped/untested coverage; no results adopted](https://ogx-ai.github.io/docs/api-openai/provider_matrix)
- [Older dated limitations, not assumed current for every feature](https://ogx-ai.github.io/docs/providers/openai_responses_limitations)
- [Microsoft official managed low-code comparison](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

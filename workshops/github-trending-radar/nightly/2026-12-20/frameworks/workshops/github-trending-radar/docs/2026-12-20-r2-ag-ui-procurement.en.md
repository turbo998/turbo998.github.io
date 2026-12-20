# AG-UI purchase exceptions: a finished stream does not authorize an ERP write

Independent overnight **Round 2** · research date 2026-12-20 / verified on 2026-12-21 Beijing time. The subject is collaboration and approval inside an existing procurement portal, not knowledge handoff or a generic generative-UI showcase.

Entry points: [standalone interactive H5](../deep-dives/2026-12-20-r2-ag-ui-procurement.en.html) · [中文 FAQ](2026-12-20-r2-ag-ui-procurement.md) · [sealed evidence and inputs](../evidence/2026-12-20-r2-ag-ui-procurement.json) · [high-resolution architecture](../../../assets/github-ai-radar-2026-12-20-r2-ag-ui-procurement.en.svg).

Pinned subject: `ag-ui-protocol/ag-ui@1ff38611f020c2d171c289bcfe4e570b7927c269`; frontend-integration peer: `vercel/ai@94bffe07b2a3de442ad262d1e245940f1172fe86`. Microsoft Learn URLs are mutable: evidence records retrieval time, HTML SHA-256 and short excerpts, not fictitious immutable documentation links.

## 1. Executive decision: decide who owns approval before choosing the stream

**Recommendation: consider AG-UI as a frontend–agent contract when an existing procurement portal needs streaming collaboration across agent runtimes. The enterprise backend still owns purchase authorization, reliable writes and audit.** It is not an ERP, approval engine, identity platform or managed SLA. “Adopt” here means a controlled pilot, not a production-readiness claim.[AG-ARCH]

Real application shape: a buyer submits a delivery-date or supplier-term exception; the agent assembles the structured request, explains policy differences and prepares a proposal; a finance reviewer checks amount, supplier and version; the backend then submits the approved immutable proposal to the ERP. Supplier contracts and banking data stay out of public UI state. This round uses a **synthetic CNY 12,000 request**, not a customer order or a model-quality evaluation.

| Decision condition | Candidate path | Boundary that must remain |
| --- | --- | --- |
| Existing portal is mandatory; backends use several agent frameworks or languages | AG-UI + framework adapters | Server-side approval, tenant/object permissions, ERP idempotency |
| One TypeScript team owns most of the stack; standard chat/tool UI is sufficient | Evaluate AI SDK UI first | Data streams and tool interaction are not business authorization |
| Low-code delivery in existing Microsoft channels is the priority | Evaluate Copilot Studio first | Configure channel authentication, data policies, connector access and ERP approval |
| Custom portal is mandatory, but agent state/runtime should be managed | Foundry Agent Service + custom UI/adapter | Managed runtime and AG-UI can coexist; validate the adapter separately |
| Nobody owns stateful operation, upgrades, on-call and audit | Defer a self-built protocol stack | Keep human processing or select a reviewed managed delivery |

Copilot Studio and Foundry are **managed alternatives at different delivery layers**, not one-for-one protocol replacements. An SDK does not establish low TCO; a managed service does not eliminate governance.[MS-AUTH] [MS-DLP] [MS-FOUNDRY]

## 2. Customer Q&A: visible progress is not permission to execute

**Q1: When should we choose open-source AG-UI instead of a cloud product?**
An event contract is useful when the portal must retain forms, approval queues and accessibility while several agent backends share one interface. If channels, connectors and business-user configuration matter more than UI flexibility, start with Copilot Studio. If only the agent runtime should be managed, Foundry can remain behind an AG-UI adapter. This round did not deploy that combination and does not claim plug-and-play integration.[AG-ARCH] [MS-FOUNDRY]

**Q2: How does this relate to MCP or agent-to-agent protocols?**
This round examines ordered application–agent exchanges only. Backend tools may access the ERP or coordinate other agents, but a successful tool result does not give a browser approval authority. Tool connectivity, agent coordination and UI interaction are different responsibilities.[AG-ARCH]

**Q3: What belongs in the end-to-end integration?**
A signed-in portal reaches a BFF (backend for frontend) through a gateway. The BFF validates token issuer, audience, expiration and tenant; the server then checks object membership. A framework adapter emits AG-UI events. A state store retains proposal versions and pending interrupts. An approval API validates reviewer permission and the immutable proposal digest. A transaction/outbox drives ERP integration. Audit captures actor, decision, version and receipt. The browser holds no ERP write credentials, and the model cannot change approval policy.

**Q4: Can SSE resume at the original event position after disconnection?**
The pinned **1.0 HTTP + SSE binding explicitly does not use Last-Event-ID and provides no stream resumption**. Re-running creates a new `runId`; EventSource reconnection is not business recovery. The enterprise may add its own status query/fresh-snapshot service, but that is application work rather than a protocol guarantee. A stream can return `RUN_ERROR` after HTTP 200. A missing terminal event means “unknown/resynchronize,” not “approved.”[AG-SSE]

**Q5: Can shared state be treated as an approval record?**
`STATE_SNAPSHOT` replaces the projection baseline; `STATE_DELTA` uses RFC 6902 JSON Patch. Validate ordering, baseline and allowed paths. A client-side `approved=true` never authorizes the ERP. Server facts must bind tenant, request ID, version, amount/currency digest, reviewer, expiry and idempotency key. Changing the amount requires fresh approval. A bad patch should fail atomically and trigger a fresh snapshot.[AG-STATE]

**Q6: How does human-in-the-loop continuation work?**
The pinned concepts page describes a snapshot followed by `RUN_FINISHED.outcome.type="interrupt"`. A new run on the same thread uses `resume[]` to address every open interrupt. A `resolved` payload may express rejection; `cancelled` means abandonment, not approval. Correlation IDs, payload schemas, expiry and repeated requests need handling. Resume linkage does not implement enterprise reviewer authorization or distributed transactions.[AG-INTERRUPTS]

**Q7: Could an older client interpret a new terminal outcome as success?**
The 1.0 lifecycle documentation states that an unknown optional outcome may be stripped; an absent outcome then means success. Do not combine an upgraded producer with an unverified consumer for high-risk approvals. Pin SDK versions and test actual interrupt/cancel/error sequences. Never write to the ERP merely because `RUN_FINISHED` arrived. This reference explicitly uses a limited concepts event subset and does not claim complete 1.0 SDK conformance.[AG-LIFECYCLE]

**Q8: Do managed alternatives remove this work?**
No. Copilot Studio automatic Microsoft authentication covers the documented channels; other channels need the documented manual setup, and authentication changes require publication. Data policies can restrict connectors, HTTP and Direct Line channels; they do not implement ERP row-level approval. Foundry Standard Setup describes customer-managed state resources and project-level isolation, while also noting separate hosted-agent session-storage behavior. Project isolation does not establish isolation between ERP business tenants.[MS-AUTH] [MS-DLP] [MS-FOUNDRY]

**Q9: Does cancellation undo an order?**
No. Closing a UI connection only stops that client from receiving data. An ERP operation already committed needs an ERP-supported reversal or compensating action; deleting chat history cannot undo it. AI SDK resumable-stream documentation also separates disconnection from cancellation and calls for a dedicated stop endpoint. Neither implies an ERP reversal.[AI-RESUME]

## 3. Three integration diagrams: selection, trust boundaries and business sequence

The selection tree is architectural guidance, not a product score. Policy, BFF, outbox and ERP boxes represent enterprise capabilities. Microsoft service SVGs use unchanged official icon bytes.[MS-ICONS]

```mermaid
flowchart TD
    A["Purchase-exception collaboration"] --> B{"Existing custom portal mandatory?"}
    B -->|"No; Microsoft channels and low-code first"| C["Evaluate Copilot Studio"]
    B -->|"Yes"| D{"Managed agent runtime preferred?"}
    D -->|"Yes"| E["Evaluate Foundry Agent Service + custom UI/adapter"]
    D -->|"No; operate the runtime"| F{"Several frameworks/languages?"}
    F -->|"Yes"| G["Evaluate AG-UI contract + adapters"]
    F -->|"No; unified TypeScript"| H["Evaluate AI SDK UI first"]
    C --> I["Common gates: object access, approval version, ERP idempotency, audit"]
    E --> I
    G --> I
    H --> I
```

```mermaid
flowchart LR
    subgraph Browser["Untrusted client boundary"]
        UI["Procurement portal / read-only projection"]
    end
    subgraph Enterprise["Enterprise control plane"]
        ID["Identity validation / approval policy"]
        GW["Gateway / BFF"]
        CP["Versioned proposal / pending approval"]
        AU["Redacted audit / receipts"]
    end
    subgraph Runtime["Runtime and integration data plane"]
        AD["AG-UI / AI SDK adapter"]
        AG["Self-operated or managed agent"]
        TOOL["Read-only business queries"]
        AP["Approval API / transaction outbox"]
        ERP["ERP idempotent write / compensation"]
    end
    UI -->|"HTTPS input/event stream; not authorization"| GW
    ID -->|"Trusted actor and object access"| GW
    GW <--> AD
    AD <--> AG
    AG --> TOOL
    AD <--> CP
    UI -->|"New approval request"| AP
    ID -->|"Reviewer permission and policy"| AP
    CP -->|"Version/digest/expiry binding"| AP
    AP --> ERP
    AP --> AU
    ERP -->|"Confirmed receipt or reconciliation"| AU
```

```mermaid
sequenceDiagram
    actor Buyer
    participant UI as Portal
    participant BFF as BFF / adapter
    participant State as State / policy
    actor Finance as Finance reviewer
    participant ERP as ERP integration
    Buyer->>UI: Submit purchase-exception draft
    UI->>BFF: Authenticated new run
    BFF->>State: Check object access and save proposal v1
    BFF-->>UI: RUN_STARTED / STATE_SNAPSHOT
    BFF-->>UI: RUN_FINISHED interrupt (no ERP write)
    Finance->>UI: Verify amount/version, approve or reject
    UI->>BFF: New run + resume, original thread/interrupt
    BFF->>State: Recheck reviewer, digest, TTL, idempotency record
    alt Valid approval and not previously committed
        State->>ERP: Durable transaction/outbox and idempotent submit
        ERP-->>State: Receipt, reconcile unknown outcomes
        BFF-->>UI: Business committed + receipt
    else Rejection, expiry, change or missing permission
        BFF-->>UI: Denied / fresh review, zero new ERP writes
    end
    Note over UI,ERP: Disconnection or run termination neither authorizes nor reverses ERP
```

**Realistic deployment boundary**: the portal/BFF, approval service and integration worker run inside an enterprise subscription or controlled network; only the integration identity can reach ERP writes. Business keys include `tenant + object + version`; a thread ID alone is not authorization. Managed agents receive minimized proposals, and compliance decides whether contract fields may leave the boundary. Availability objectives, private-network/egress settings, regions, retention and recovery targets need verification against actual resources and contracts. None was deployed in this round.

## 4. Horizontal comparison: do not score protocols, SDKs and platforms as one layer

| Path and layer | Fit | Integration and cost | Operations | Authorization / protocol / license evidence | TCO drivers and limits |
| --- | --- | --- | --- | --- | --- |
| AG-UI: application–agent event contract | Existing portal, several runtimes/languages, shared-state collaboration | Client + framework adapter; snapshots, patches, interrupts; complete compatibility requires testing | Own state, recovery, upgrades, gateway and on-call | Pinned root LICENSE is MIT, AS IS; no ERP authorization or commercial SLA [AG-LICENSE] | License cost is not operating cost; adapters, tests, audit, storage, inference |
| AI SDK UI: frontend/server SDK | TypeScript-centric chat and tool interaction | useChat/data streams; client confirmation/server tools; resumable streams need owned storage/endpoints [AI-STREAM] [AI-TOOLS] | Application team owns persistence, resume and deployment | Pinned root LICENSE is Apache 2.0; application owns identity and ERP permissions [AI-LICENSE] | Unified stack may reduce adapter surfaces, not runtime/cloud budgeting |
| Copilot Studio: managed low-code channels | Microsoft channels, connectors and business-user configuration | Native channel or custom-website path; verify current channel and approval-connector capabilities | Platform handles some runtime; enterprise still owns policies, connectors, environments and operations | Documented authentication and data policies; no claim of native AG-UI or a deployed solution [MS-AUTH] [MS-DLP] | Obtain channel/capacity/connector quotes; prices, SLA and deployment evidence remain null |
| Foundry Agent Service: managed runtime | Custom portal with less self-operated agent state/runtime | BFF + custom stream adapter; configure Standard Setup BYO resources [MS-FOUNDRY] | Shared platform and enterprise BYO data/network/role responsibility | Standard Setup claims are limited to supported data; not general business-tenant isolation | Managed usage, models, BYO resources, adapter and support; no quote/deployment measurement here |
| Direct SSE/custom JSON: bespoke baseline | Very small, fixed single-application interface | Define events, state, errors and approval contracts yourself | Entirely application-owned | No AG-UI compatibility claim; review each code dependency/license | Fewer initial dependencies, potentially larger evolution, client-divergence and migration costs |

This is a **qualitative fit matrix**, not a speed/security ranking. License verification covers the cited root files only; dependencies, example assets, trademarks and service terms need separate review. Unsupported readiness, SLA, regional compliance, tenant-isolation and vendor-price claims are intentionally omitted.

## 5. Synthetic business sensitivity and local reference measurements: keep them separate

**Synthetic assumptions, not quotes, customer outcomes or financial commitments**: 1,200 requests/month; 60% eligible; 75% adoption; four minutes saved per eligible adopted request; USD 50/hour labor opportunity value; 120 integration hours; 18 operations hours/month; USD 250/month infrastructure placeholder. Inference, managed quotes, tax and financing remain unmeasured/null. USD economics are not currency-converted from the CNY purchase fixture.

```text
Releasable time = 1200 × 0.60 × 0.75 × 4 / 60 = 36 hours/month
Gross opportunity = 36 × 50 = USD 1800/month
Filled placeholder running cost = 18 × 50 + 250 = USD 1150/month
Pre-quote headroom = 1800 - 1150 = USD 650/month
Initial opportunity cost = 120 × 50 = USD 6000
Complete net = 650 - managed quote - inference cost (null while unquoted)
Simple payback = 6000 / complete positive net (null if unknown/nonpositive)
```

USD 650 is **headroom before unquoted costs**, not realized savings. A simple payback is meaningful only after both managed quote and inference costs are entered and their sum is below the headroom. Explicit zeroes represent synthetic scenarios, not free vendor services. Released time need not release cash or remove roles.

| Operations hours/month | 25% adoption | 50% adoption | 75% adoption | 100% adoption |
| --- | --- | --- | --- | --- |
| 6h | USD 50 | USD 650 | USD 1250 | USD 1850 |
| 18h | USD -550 | USD 50 | USD 650 | USD 1250 |
| 30h | USD -1150 | USD -550 | USD 50 | USD 650 |

Cells show pre-quote headroom with other assumptions held fixed. Negative values fail even before unquoted charges. Review training, approval-error rework, audit, logs, egress, downtime, migration and exit costs too; a shorter-looking integration path does not make these zero.

**Actual local reference measurement**: an authored finite-event/approval-gate example, without importing an AG-UI SDK. Node `v26.13.0`, Windows ARM64, one-process HTTP loopback; five warmups then 20 sequential “proposal + approval” request pairs. It includes JSON/SSE encoding and parsing, but no model, real identity provider, database or ERP. This run measured **6.7616 ms/pair median**, **14.0717 ms/pair nearest-rank p95**. Raw samples are sealed in evidence and are not vendor comparisons or an SLA. There were 25 synthetic write records including warmups, not real ERP operations.

Reproduce from this repository root, using Windows paths:

```powershell
node .\workshops\github-trending-radar\tools\2026-12-20-r2-ag-ui-procurement-reference.mjs
node --test .\workshops\github-trending-radar\tools\2026-12-20-r2-ag-ui-procurement.test.mjs
```

The reference program uses Node built-ins only. Browser/diagram tests use the already available Puppeteer, Mermaid and Microsoft Edge; this round installed no dependencies. Other machines need these validation tools: browser tests are not dependency-free. Approval-TTL tests use a fixed fixture clock, not production identity or time validation.

The [reference implementation](../tools/2026-12-20-r2-ag-ui-procurement-reference.mjs) and [focused tests](../tools/2026-12-20-r2-ag-ui-procurement.test.mjs) cover tenant/object linkage, reviewer scope, digest/version/TTL, rejection/cancellation, replay/conflict, fragmented SSE, invalid patches and HTTP-200 errors. Actors come from a **local trusted-context fixture map**, not an authentication implementation. In-memory Maps and synchronous writes cannot prove cross-process exactly-once, durable recovery or production tenant isolation. No seven-card scores are created. The existing [reference deck](../cards.en.html) concerns a different knowledge-handoff example, not AG-UI evaluation.

## 6. Enterprise review checklist: evidence before expanding the pilot

| Gate | Required evidence / acceptance action | If it fails |
| --- | --- | --- |
| Business accountability | Applicant, approver, system of record, reviewer/delegation rules | Keep manual processing; disable automatic writes |
| Versions and protocol | Pin producer/consumer SDKs, adapters and schema; actual interrupt/cancel/error contract tests | Do not equate upstream support with integration compatibility |
| Identity and object authorization | Validate issuer/audience/expiry, tenant, object membership and approval scope; cross-tenant/revocation tests | Reject server-side, not just hide a button |
| Immutable proposal | Bind amount/currency/supplier, policy version, digest and TTL; changes require review | Never execute stale approval |
| Persistence and ERP | Database transaction/outbox, ERP idempotency, crash/unknown-outcome/retry/reconciliation tests | Do not claim exactly-once or successful commit |
| State synchronization | Snapshot, atomic patch, allowed paths, disconnection/new run, visible error states | Show unknown and resynchronize rather than guessing success |
| Data and cloud boundary | Minimal shared state, PII redaction, retention/deletion, region/network/tool-egress verification | Keep sensitive fields away from the agent |
| Managed alternative | Channel authentication, connector access, data policy, Standard Setup/storage exceptions | Project isolation is not ERP business-tenant isolation |
| Operations and TCO | Formal quote, capacity limits, actual adoption/time data, on-call, upgrades and exit | Keep synthetic sensitivity; do not publish ROI |
| Legal and procurement | Root licenses, dependency inventory, trademarks, service/SLA/support terms | Obtain legal/procurement approval before expansion |

**Recommended pilot boundary**: start with read-only proposals and human verification; then connect a restricted exception-submission interface in the ERP sandbox; only after approval move a named procurement queue into production. Rejection, expiry, mutation, revocation and duplicate handling matter as much as the happy path. Actual identity, durable storage, ERP sandbox and operational exercises are necessary for release acceptance. This round did not deploy them and cannot replace enterprise acceptance.

**Evidence legend**: repository identity/revisions are metadata; protocol/cloud features are upstream-reported; business/TCO inputs are synthetic; local samples are measured_local_reference. `product_independently_reproduced=false`; product performance, accuracy, price and SLA are null. The independent JSON contains the source/input seal and actual local validation.

[AG-LICENSE]: https://github.com/ag-ui-protocol/ag-ui/blob/1ff38611f020c2d171c289bcfe4e570b7927c269/LICENSE
[AG-ARCH]: https://github.com/ag-ui-protocol/ag-ui/blob/1ff38611f020c2d171c289bcfe4e570b7927c269/docs/spec/1.0/architecture.mdx
[AG-EVENTS]: https://github.com/ag-ui-protocol/ag-ui/blob/1ff38611f020c2d171c289bcfe4e570b7927c269/docs/concepts/events.mdx
[AG-STATE]: https://github.com/ag-ui-protocol/ag-ui/blob/1ff38611f020c2d171c289bcfe4e570b7927c269/docs/concepts/state.mdx
[AG-INTERRUPTS]: https://github.com/ag-ui-protocol/ag-ui/blob/1ff38611f020c2d171c289bcfe4e570b7927c269/docs/concepts/interrupts.mdx
[AG-SSE]: https://github.com/ag-ui-protocol/ag-ui/blob/1ff38611f020c2d171c289bcfe4e570b7927c269/docs/spec/1.0/basic/transports/http-sse.mdx
[AG-LIFECYCLE]: https://github.com/ag-ui-protocol/ag-ui/blob/1ff38611f020c2d171c289bcfe4e570b7927c269/docs/spec/1.0/events/lifecycle.mdx
[AI-LICENSE]: https://github.com/vercel/ai/blob/94bffe07b2a3de442ad262d1e245940f1172fe86/LICENSE
[AI-STREAM]: https://github.com/vercel/ai/blob/94bffe07b2a3de442ad262d1e245940f1172fe86/content/docs/04-ai-sdk-ui/50-stream-protocol.mdx
[AI-TOOLS]: https://github.com/vercel/ai/blob/94bffe07b2a3de442ad262d1e245940f1172fe86/content/docs/04-ai-sdk-ui/03-chatbot-tool-usage.mdx
[AI-RESUME]: https://github.com/vercel/ai/blob/94bffe07b2a3de442ad262d1e245940f1172fe86/content/docs/04-ai-sdk-ui/03-chatbot-resume-streams.mdx
[MS-AUTH]: https://learn.microsoft.com/en-us/microsoft-copilot-studio/configuration-end-user-authentication
[MS-DLP]: https://learn.microsoft.com/en-us/microsoft-copilot-studio/admin-data-loss-prevention
[MS-FOUNDRY]: https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/standard-agent-setup
[MS-ICONS]: https://learn.microsoft.com/en-us/azure/architecture/icons/

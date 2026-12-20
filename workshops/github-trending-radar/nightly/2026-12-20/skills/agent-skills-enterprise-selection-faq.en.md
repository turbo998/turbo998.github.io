# Enterprise Agent Skills FAQ: teaching a procedure does not grant tool authority

> 2026-12-20 shift · Round 5. Pinned `google-gemini/gemini-skills`, versioned skills, MCP tools and managed Copilot Studio workflows. No skill installation, upstream-script execution or model calls.

## ① Executive summary

**Use reviewed Skills for stale SDK/procedural knowledge, authorized MCP/API services for live enterprise data/actions, and evaluate Copilot Studio for managed business channels and flows. These layers usually combine rather than replace one another.**

A support/RAG engineering team may reduce the opportunity cost of repeated SDK research through versioned Gemini API guidance. CRM access, ticket writes, customer permissions and release approval still belong to production services.

| Layer | Addresses | Does not independently address |
| --- | --- | --- |
| Skills | SDK use, procedures and reference organization | Enterprise identity, data authorization, runtime isolation or business state |
| MCP/API | External tools, resources and systems | Automatic permission for all actions, complete durable orchestration or procedural teaching |
| Managed agent/flow | Channels, connections and governed process execution | Customer-specific permissions, data policies and quality without configuration |

## ② Customer and architect Q&A

### Q1: When should I use Skills versus MCP or a managed platform?

**Separate not knowing how from not being authorized.** Skills are versionable knowledge and procedure packages for SDK migration, engineering standards, knowledge preparation and reusable implementation methods. Gemini Skills supply changing API/SDK guidance, not a new enterprise agent runtime.

Live inventory, customer records and ticket actions require real connections. Skills text does not replace MCP/API services with identity, ACLs, audit and idempotency.

Business teams seeking managed channels and flows can evaluate Copilot Studio. MCP access there depends on Power Platform connectors and data policies. Adding a server does not mean every offered tool should be enabled.

### Q2: What is the enterprise end-to-end architecture?

The frontend enters agent orchestration through enterprise services. Orchestration loads relevant, reviewed, pinned skills; an API/AI gateway governs approved models and egress; MCP services use enterprise identity to access permission-aware data and business APIs.

**The skill catalog is control-plane content; business invocation is data-plane execution.** Record skill version, SDK/model bindings, tool schema, approval and execution receipt. Bundled scripts need independent execution review rather than inheriting authority from the folder.

A managed platform can host channels/orchestration, but customers still configure environments, data policies, identities and publication. Copilot Studio's MCP Allow all starts enabled; disabling it leaves newly added server tools off by default.

### Q3: What are the boundaries of progressive loading, evaluation and updates?

Agent Skills load metadata, full instructions and optional resources progressively. Clients can differ in activation, script execution and `allowed-tools` support; the specification describes that field as experimental and client-dependent.

Google describes a **117-prompt Python/TypeScript** SDK evaluation. The README reports 87%/96% for Gemini 3 Flash/3.1 Pro. These are **upstream-reported, unreproduced, historical-model values**. Rounded percentages are not converted into invented integer pass counts, and SDK adoption is not complete functional correctness, authorization accuracy or enterprise ROI.

Skills still age. Pin versions but periodically check official SDK, model and migration documents. The pinned README already says the Vertex skill moved to `google/skills`; old directory names are not permanent maintenance guarantees.

## ③ Visual explanations

![Enterprise skills and tools reference architecture](architecture.svg)

```mermaid
flowchart TD
  A[Establish the business bottleneck] --> B{Primary gap?}
  B -- SDK/procedural knowledge --> C[Reviewed versioned Skills]
  B -- Live data and actions --> D[MCP/API + enterprise authorization]
  B -- Channels and managed flows --> E[Copilot Studio + environment/data policies]
  C --> F[Shared identity, model and release governance]
  D --> F
  E --> F
```

```mermaid
flowchart LR
  UI[Enterprise frontend] --> G[API/AI gateway]
  G --> A[Agent orchestration / optional managed platform]
  S[Control plane: reviewed versioned skills] -.relevant procedures.-> A
  A --> M[Approved models]
  A --> T[MCP tool services]
  T --> D[Business APIs and permission-aware data]
  P[Identity / approval / idempotency] -.authorization.-> T
  A --> O[Skill version, tool calls and receipt audit]
  T --> O
```

```mermaid
sequenceDiagram
  participant U as Engineering/business request
  participant A as Agent orchestration
  participant S as Reviewed skill catalog
  participant T as MCP business tool
  participant P as Trusted authorization
  U->>A: Objective and enterprise identity
  A->>S: Load relevant pinned procedures
  S-->>A: SDK guidance and references
  A->>P: Request business action
  alt Approved with idempotency contract
    P->>T: Approved action and data scope
    T-->>A: Execution receipt
  else Unapproved or unknown
    P-->>A: Reject or request human completion
  end
  A-->>U: Result, versions and receipt
```

## ④ Open-source and managed-service decision matrix

| Option | Position / scenario | Integration effort | Operating complexity | Protocol / license | Cost focus |
| --- | --- | --- | --- | --- | --- |
| Gemini API Skills | Gemini SDK/model engineering procedures | Compatible client, pinning and documentation checks | Updates, resource review and stale content | Apache-2.0 repository; provider/client/resource terms separate | Maintenance, not ROI inferred from reported scores |
| Organization-owned Skills | Business/engineering standards and templates | Owners, activation and version management | Review, compatibility and documentation drift | Organization content and resource-specific licenses | Repeated-task time budgets versus maintenance |
| MCP services | Live data, resources and business actions | Schema, identity, connectivity and authorization | Hosting, keys, recovery and tool changes | MCP plus independent backend/resource terms | Runtime, audit, idempotency and permission governance |
| Copilot Studio | Managed agents/flows, channels and connections | Environments, connectors, data policies and publication | Customer configuration/governance remain necessary | Commercial platform; verify harness/environment support | Scoped licensing, consumption and operating responsibility |

MCP can carry resources, prompts and workflow entrypoints; it is not tools-only. The connection protocol is not itself a complete durable business-state engine. Skills and managed workflows should not be priced as equivalent capabilities.

## ⑤ Quantitative scoped budget and seven-card report

**Synthetic comparison of the same SDK development task, not different Skills/MCP capabilities.** Assume 40 monthly tasks, $60/hour, 90 minutes/task for ad-hoc guidance versus 55 minutes with a reviewed library, eight maintenance hours/month and 12 setup hours amortized over three months.

| Scoped monthly component | Ad-hoc guidance | Reviewed library |
| --- | ---: | ---: |
| Task labor | $3,600 | $2,200 |
| Procedure maintenance | $0 (explicit scenario assumption) | $480 |
| Setup amortization | $0 (explicit scenario assumption) | $240 |
| **Illustrative scoped subtotal** | **$3,600** | **$2,920** |

The **$680/month** difference is a budget opportunity, not measured productivity. Break-even is `($480+$240)/($90−$55) ≈ 20.57` tasks/month; integer task counts require at least 21 for a positive difference under these assumptions. Model consumption, MCP hosting, managed licensing and support are outside this subtotal, not silently free.

[H5 workbench](workbench.en.html) · [Seven cards](cards.en.html) · [中文卡片](cards.html) · [sealed report](report.json) · [inputs](inputs.json). Six synthetic fixtures exercise this report's authority boundaries—not actual authorization in clients or MCP products. Latency and actual ROI remain unknown.

## ⑥ Enterprise adoption checklist

- [ ] Distinguish procedural, connectivity and managed-process needs.
- [ ] Pin skills and assign owners, relevance and resource licenses.
- [ ] Track SDK/model/document changes instead of trusting stale skills.
- [ ] Approve script execution, network access and business writes separately.
- [ ] Use enterprise identity, data scope and idempotency for MCP.
- [ ] Disable unnecessary Copilot Studio tools and review new-tool defaults.
- [ ] Measure task time, rework and maintenance in the same scope; do not extrapolate upstream scores.
- [ ] Record skill versions, schemas, approvals and receipts before scaling.

Sources are in [sources.json](sources.json). Original architecture analysis; no upstream skill source, evaluation prompts or customer records are copied.

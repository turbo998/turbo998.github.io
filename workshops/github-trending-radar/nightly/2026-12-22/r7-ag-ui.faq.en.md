# AG-UI for enterprise service frontends: unify interaction events without treating UI confirmation as authority

> Language: English | [中文](r7-ag-ui.faq.md) | [H5](r7-ag-ui.en.html) | [7-Card](r7-ag-ui.cards.en.html)

> anonymized_reported / synthetic · product_independently_reproduced=false · source_head: `27bc26f470422944cf2a47b54b11460de4dabbf4`

## 01 · Executive summary

An event protocol connecting agent backends to user applications, helping frontends present streamed responses, tool status and human interaction. It is not a model, business-workflow engine or complete UI-component specification.

Evaluate AG-UI when an owned frontend must connect multiple agent backends; CopilotKit for client components; AI SDK for TypeScript-centric applications; managed platforms for standard service/business workflows. Components at different layers can compose rather than share a popularity-based overall ranking.

Business entry points are service-ticket explanations, drafts, progress and human handoff. A confirmed UI, ended stream or disconnected client does not prove that a business operation was authorized, committed or cancelled.

## 02 · Customer and architect Q&A

### Q1: How do AG-UI, MCP, A2A and A2UI differ?

AG-UI connects agents and user applications; MCP connects tools/data; A2A supports agent-to-agent collaboration; A2UI describes generative UI at another layer. Similar names do not imply identical responsibilities. A service app can display backend progress through AG-UI, access tickets through controlled tools and render drafts with its own components. Protocol support does not establish authentication, database transactions, retention or unrestricted safe UI execution.

### Q2: What does a deployable service integration look like?

Authenticate staff in the frontend and route through an API gateway to a tenant-isolated backend. The workflow reads ticket permissions, object revision and state. An AG-UI adapter presents runtime status and drafts. When a human approves a change, the frontend submits an explicit business command; the business service reauthorizes, checks the object revision, writes idempotently and reads back the result. Thread/run identifiers correlate logs but are not approver identity or authorization credentials. These are proposed enterprise controls, not automatic upstream guarantees.

### Q3: What should happen on disconnects, repeated events and stale confirmations?

Keep authoritative task state on the backend; the frontend is a view. Re-fetch or restore state according to the chosen adapter's real capabilities rather than assuming every stream is durable or losslessly replayable. Bind old-tab confirmations to the original object revision and make repeated writes idempotent. Stopping the display also requires propagating cancellation through execution and confirming final state. A quiet screen does not prove external work stopped. Reconnection and cancellation are business capabilities to test, not promises implied by a protocol name.

### Q4: Why not generate arbitrary HTML for staff to use?

Prefer controlled components and explicit data contracts for model proposals, bounding components, fields, actions and external resources. UI events/tool results must not leak tenant data to unrelated sessions. Human handoff needs a real authorized person with current context, not a frontend-generated human-reviewed Boolean. The overview mixes current and upcoming building blocks; validate the selected SDK, adapter and components instead of treating a partner list as product certification.

### Q5: How should open frontend stacks be chosen against Copilot Studio?

Open protocols and client libraries offer flexibility for custom interaction, multiple backends or embedded products, while requiring ownership of state, upgrades, compatibility and operations. Reusing an existing managed platform for standard channels, knowledge, run records and workflows can reduce build effort. Read the actual license: the AI SDK repository API returned NOASSERTION, but its LICENSE explicitly states Apache-2.0. Machine-recognition failure is not absence of a license, and core licensing does not extend to hosted products. Microsoft capability statements use the official overview checked on 2026-12-23, with Medium evidence confidence; tenant, region and real pricing were not verified.

## 03 · Visual decision and architecture guide

```mermaid
flowchart TD
  A[Service-agent application] --> B{Owned product frontend and multiple backends?}
  B -->|Yes| P[Evaluate AG-UI protocol and adapters]
  P --> C[Choose client components such as CopilotKit]
  A --> T{TypeScript application toolkit priority?}
  T -->|Yes| V[Compare AI SDK integration]
  A --> M{Standard business channels and workflows?}
  M -->|Yes| S[Evaluate managed platform]
  C --> G[Backend authority and real business acceptance]
  V --> G
  S --> G
```

```mermaid
flowchart TB
  U[Authenticated service frontend] --> G[API gateway and tenant scope]
  G --> A[AG-UI adapter]
  A --> W[Agent and durable workflow]
  W --> T[Authorized ticket tools]
  T --> D[System of record]
  W --> P[Draft and progress events]
  P --> U
  U --> C[Explicit human business command]
  C --> V[Reauthorize, check version, idempotency]
  V --> D
  D --> R[Independent commit readback]
```

```mermaid
sequenceDiagram
  participant UI as Staff frontend
  participant Agent as Agent workflow
  participant Auth as Business authority
  participant Ticket as Ticket system
  UI->>Agent: Explain ticket and prepare change
  Agent->>Auth: Check read scope
  Auth->>Ticket: Authorized read
  Ticket-->>UI: Draft and progress via adapter
  UI->>Auth: Confirm object and original version
  Auth->>Ticket: Reauthorize and compare revision
  alt Current and authorized
    Ticket-->>UI: Idempotent commit and readback
  else Stale or unauthorized
    Ticket-->>UI: Reject and refresh; no stale commit
  end
```

![ag-ui-protocol/ag-ui](r7-ag-ui.architecture.en.svg)

## 04 · Decision matrix

| Option / position | Use case | Integration | Operations | License | TCO |

|---|---|---|---|---|---|

| AG-UI: Agent-to-user-application event protocol | Unify owned frontend interaction across backends | Protocol, adapters, task state and authority; moderate/high | Own compatibility, reconnect, cancellation and event governance | MIT | Less repeated wiring; application operations remain |

| CopilotKit: Agent frontend components and integration stack | Owned apps needing client interaction components | Client, backend adapters and component policy; moderate | Own app/component versions; verify hosted capabilities separately | MIT core; separate hosted-service terms | Include engineering, models and any hosted costs |

| Vercel AI SDK: TypeScript AI application toolkit | Deep integration with existing TypeScript products | App code, models and state contracts; moderate/high | Own app, providers and version evolution | Reviewed LICENSE states Apache-2.0, unlike API recognition | Models/hosting separate; not a free managed platform |

| Copilot Studio: Managed agents, channels and workflows | Standard business integration and low-code operations | Organization, channels, connectors and governance; environment-dependent | Less platform ownership; enterprise designs business authority | Commercial service and connector terms | Verify real usage/contracts; no quote here |

## 05 · Synthetic economics and seven-card report

A unit is a reviewable ticket proposal, not a successful automatic commit. All times/costs are assumed, with review in residual labor. Quality/failure rates were not measured, so this cannot establish performance or cost winners.

Assumptions: 2000 units/month × 6 min/unit × $35.00/h. Manual baseline: $7,000.00/month. Setup amortization: 12 months.

| Synthetic path | Residual minutes/unit | Operations hours/month | Setup hours | Other assumed cost/month | Monthly TCO | Opportunity vs manual |

|---|---:|---:|---:|---:|---:|---:|

| Protocol-based owned app (assumed) | 2 | 16 | 120 | $400.00 | $3,643.33 | $3,356.67 |

| SDK application (assumed) | 2.2 | 16 | 96 | $450.00 | $3,856.67 | $3,143.33 |

| Managed agent (assumed, not a quote) | 2.5 | 8 | 48 | $1,200.00 | $4,536.67 | $2,463.33 |

```text
TCO = volume * residual_minutes / 60 * labor_rate
    + operations_hours * labor_rate
    + setup_hours * labor_rate / amortization_months
    + other_assumed_monthly_costs
```

These are sensitivity inputs, not vendor comparisons established by measurement. Success rate, latency, confidence, actual quote and actual savings: null.

## 06 · Enterprise introduction checklist

- [ ] Distinguish interaction protocols, component formats, tool protocols and business workflows.

- [ ] Validate compatibility, disconnect, recovery and cancellation per SDK/adapter, not a roadmap list.

- [ ] Verify trusted identity/tenant scope on the backend; do not trust self-reported frontend approval.

- [ ] Bind writes to object revisions, with idempotency and independent readback.

- [ ] Use controlled components/data contracts and bound external resources and actions.

- [ ] Do not treat correlation IDs as authority; prevent cross-tenant state/cache reuse.

- [ ] Review OSS core, actual LICENSE, hosted-service and model terms separately.

- [ ] Include human review, state maintenance, recovery and model cost in TCO.

## Sources and provenance

- [Pinned AG-UI README](https://github.com/ag-ui-protocol/ag-ui/blob/27bc26f470422944cf2a47b54b11460de4dabbf4/README.md)

- [AG-UI official overview; checked 2026-12-23](https://docs.ag-ui.com/introduction)

- [CopilotKit upstream core](https://github.com/CopilotKit/CopilotKit)

- [AI SDK LICENSE; read 2026-12-23](https://github.com/vercel/ai/blob/main/LICENSE)

- [Copilot Studio official overview; checked 2026-12-23](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)

- [Azure Pricing Calculator; confirm current figures before commitments](https://azure.microsoft.com/pricing/calculator/)

[Sealed report](r7-ag-ui.report.json) · 2026-12-23T01:35:32.439+08:00

Original analysis, not a redistribution of upstream code, screenshots or benchmark datasets.

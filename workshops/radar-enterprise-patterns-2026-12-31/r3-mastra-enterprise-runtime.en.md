# Mastra enterprise agents: workflow resume, two-way MCP and managed runtime selection FAQ

> English | [中文](r3-mastra-enterprise-runtime.md) · mastra-ai/mastra · 2026-12-31 · Round 3
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate Mastra when a TypeScript team wants agents, explicit workflows, storage, tools and observability in its Node/React stack. Compare LangGraph for explicit state/control-flow needs and reuse an existing runtime where possible. The framework and hosted Studio, Server and Observability products are different layers. Resume, login and MCP connectivity do not grant data or write authority.

An enterprise service-desk assistant reads scoped cases and knowledge, proposes remediation and obtains approval before changing a case. Mastra can reduce application integration work. Measure retained human effort, correct recovery and operating cost per accepted case; valid types, an ended stream or complete traces are not business completion.

## Customer and architect Q&A

### Q1: How should I compare Mastra, LangGraph and managed products?

Mastra groups agents, workflows, storage and tools in the TypeScript application stack. LangGraph is an explicit state/node/edge orchestration runtime suited to detailed control and existing graph/Python expertise; neither is only a chat UI. Hosted Studio is for interaction and inspection, Server runs production APIs and Observability can be used separately. Managed deployment reduces some operations, not tenant isolation, data contracts or acceptance. Map entry, orchestration and infrastructure before selecting an SDK, Server or observability alone.

### Q2: How do identity, MCP tools and resumed approval fit end to end?

Authenticate real users/tenants, authorize server-side resources and bind stored runs to their owners. For outbound MCP distinguish shared service access from user delegation, isolating user/server/issuer state. Inbound MCP exposure needs its own authentication and per-operation authorization. Bind approval to the proposed action, argument digest, resource version and expiry. Resume only from a backend-verified decision, not an arbitrary frontend approved=true. Retain operation keys and external receipts for reconciled business retries.

### Q3: What limits apply to snapshots, authentication, licensing and versions?

Suspension persists snapshots in configured storage. Resume paths can contain nested/loop identifiers; pass them unchanged and re-read remaining suspensions instead of treating one resume as full completion. Official docs state Studio-only login does not secure ordinary APIs; accept the actual API prefix and custom route configuration. Tool discovery/type generation neither executes tools nor proves authorization. At pinned source ed523042…, most core code is Apache but every ee directory follows Enterprise terms; do not label the entire repository or all enterprise auth features free Apache. No install, model call, real-run resume or interoperability test was performed.

## Visual selection and integration

![Numbered enterprise responsibility flow](r3-mastra-enterprise-runtime.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Agents/workflows in TypeScript apps?"}
 B -->|Yes| C["mastra-ai/mastra + reviewed pilot"]
 B -->|No| D["Compare Mastra platform Server / LangGraph / Existing application stack"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Enterprise entry / User, tenant, business run"]
 N1["API identity / Authentication, scope, quota"]
 N2["Mastra runtime / Agent and explicit workflow"]
 N3["Storage-resume / Ownership, snapshot, version"]
 N4["Tools / Inbound, outbound, delegation"]
 N5["Approval-backend / Digest, dedupe, receipt"]
 N6["Observation / Redaction, retention, evaluation"]
 N7["Delivery / Self-host-managed, rights, TCO"]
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
| Mastra framework | Agents/workflows in TypeScript apps | Models, storage, identity, tools, UI; medium | Own app, workers, DB, upgrades | Apache core; Enterprise ee modules | Less integration, retained platform work |
| Mastra platform Server | Hosted production API and observation | Deployments, environments, data, connections; medium | Less runtime infrastructure, retained acceptance | Platform terms, regions, limits, modules | Use actual quotes at equal service level |
| LangGraph | State graphs, long runs and interrupts | State, nodes, persistence, identity; medium-high | Self-host/platform; retained domain operation | Review runtime, model and platform separately | Fine control retains design/acceptance work |
| Existing application stack | Existing APIs/queues with bounded model tools | Fewer layers, custom state/observation; medium-high | Reuse existing team/infrastructure | Existing component/service terms | Can cost less for bounded requirements |

Changing frameworks does not automatically solve missing authorization or idempotency. Compare runtimes when explicit control, recovery and application integration are the gap. Review hosted Studio, production Server, observation and enterprise licensing separately.

## Planning ROI / TCO and 7-card evidence

Synthetic: 1200 service cases/month with equal data, access and receipt acceptance; manual baseline 0.16h and Mastra retains 0.06h/item. Fixed runtime, model and license inputs are example budgets, not Mastra platform/module prices.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 1200 tasks/month; $65/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual service-desk baseline | 0.16 | 0 | 0 | 0 | 0 | 0 | 12480.00 |
| Self-operated Mastra scenario | 0.06 | 14 | 96 | 240 | 480 | 0 | 6830.00 |
| Managed runtime scenario | 0.06 | 6 | 60 | 450 | 480 | 200 | 6525.00 |
| Existing app plus tools | 0.07 | 10 | 72 | 150 | 400 | 0 | 7050.00 |

Linear crossover assumes fixed costs and equal quality. Add repeated model calls, storage/traces, connections, enterprise modules, support and recovery drills. Types, schemas, snapshots and judge scores are not business acceptance.

[7-card evidence deck](r3-mastra-enterprise-runtime.cards.en.html) · [Interactive learning page](r3-mastra-enterprise-runtime.en.html) · [Sealed topic data](r3-mastra-enterprise-runtime.report.json)

## Enterprise adoption checklist

- [ ] Choose the SDK, production Server or observation layer.
- [ ] Configure and accept API/Studio identity paths separately.
- [ ] Bind runs, threads, storage and data to real owners.
- [ ] Bind resumed approval to action, version, digest and expiry.
- [ ] Review inbound MCP and outbound delegation separately.
- [ ] Do not treat schema/type discovery as authorization or success.
- [ ] Review actual ee modules, models and platform rights.
- [ ] Compare equal-quality labor, tokens, storage, support and recovery TCO.

**Public sources**:
- [Pinned Mastra README · ed5230429825a46a40b66995c11ded2e5a1d4799](https://github.com/mastra-ai/mastra/blob/ed5230429825a46a40b66995c11ded2e5a1d4799/README.md)
- [Pinned core/ee license mapping](https://github.com/mastra-ai/mastra/blob/ed5230429825a46a40b66995c11ded2e5a1d4799/LICENSE.md)
- [Mastra suspend, storage and resume path semantics](https://mastra.ai/docs/workflows/suspend-and-resume)
- [Mastra API versus Studio authentication](https://mastra.ai/docs/auth/overview)
- [Mastra MCP client/server connections](https://mastra.ai/docs/connections/mcp)
- [Mastra incoming/outgoing MCP authorization responsibilities](https://mastra.ai/docs/guides/mcp-authentication-authorization)
- [Mastra platform Server, Studio and Observability](https://mastra.ai/docs/mastra-platform/overview)
- [LangGraph official orchestration runtime overview](https://docs.langchain.com/oss/python/langgraph/overview)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

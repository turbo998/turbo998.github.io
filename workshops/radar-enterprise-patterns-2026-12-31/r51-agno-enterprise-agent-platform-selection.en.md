# Agno enterprise selection: SDK, AgentOS, goal proposals and continued execution FAQ

> English | [中文](r51-agno-enterprise-agent-platform-selection.md) · agno-agi/agno · 2026-12-31 · Round 51
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate Agno for owned Python agents/teams/workflows/API/MCP/state/proactive proposals. Separate SDK, AgentOS runtime, CompanyOS work records and browser control plane; reuse adequate existing layers and compare Copilot Studio for standard low-code needs. Proposed work is not execution permission, and persistence alone is not universal process recovery.

Use for support-content maintenance, internal operations and coding-task proposals: detect a gap, propose work, execute with approval and review delivery. Value is integration/ownership, not autonomous scope expansion. Main/source and 3.3.7 release are distinct; no platform/source/schedule/model/publishing operation ran.

## Customer and architect Q&A

### Q1: How should I choose the SDK, full platform or existing frameworks/managed services?

Use the SDK inside Python for agents/teams/explicit steps. AgentOS supplies runtime APIs/MCP; CompanyOS tracks goals/sources/routines/proposals/tasks; the browser UI targets a selected runtime. Adopt only needed layers. Compare existing frameworks by state/deployment/approval/operations gaps. Compare Copilot Studio for low-code/connectors with harness/license/preview review. Pinned Apache-2.0 does not unify model/template/service terms.

### Q2: How should runtime, browser, databases, shared data and approval connect?

Authenticate real users/service accounts at entry, authorize component/data scope at runtime and do not deploy development access examples unchanged. The UI calls its selected runtime API; code-defined components deploy while DB definitions draft/publish. Separate conversation/run/memory/trace/file/knowledge stores/scopes; a shared namespace is not made private by user isolation. Task acceptance/tool approval/result review differ. Resume the actual paused run with bound IDs/stored decisions, not a new message.

### Q3: What limits apply to background work, recovery, proposals and the daily release?

SDK background tasks still depend on their loop/process. SSE replays retained events rather than restarting execution; test shared events/cancellation/durable queue by configuration. Removing CompanyOS declarations does not delete saved goals. 3.3.7 adds per-page web ingestion/refresh, progress events and optional sticky fallback; progress is not model-readable tool output. It also fixes rejected-approval continuation/empty metrics, requiring real acceptance. Sources/proposals/model text cannot grant write authority.

## Visual selection and integration

![Numbered enterprise responsibility flow](r51-agno-enterprise-agent-platform-selection.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Agent composition inside Python?"}
 B -->|Yes| C["agno-agi/agno + reviewed pilot"]
 B -->|No| D["Compare AgentOS / CompanyOS platform / Existing agent framework / Copilot Studio"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Business goal / Sources, scope, acceptance owner"]
 N1["Enterprise entry / Authenticated users/scoped accounts"]
 N2["Python SDK / Agents, teams, explicit steps"]
 N3["AgentOS / APIs, MCP, queue, scheduling"]
 N4["CompanyOS / Proposals, acceptance, attempts"]
 N5["Approval / Exact arguments, resume, result review"]
 N6["Data scope / Sessions, memory, files, traces"]
 N7["Operations / Model egress, retry, recovery, billing"]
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
| Agno SDK in an application | Agent composition inside Python | Models/tools/data/existing identity | Application/model lifecycle | Pinned Apache-2.0; dependencies separate | SDK use does not require the full platform |
| AgentOS / CompanyOS platform | Owned runtime/proactive work operation | API/stores/queues/identity/review; high | Owned cloud/data/models/upgrades | Code/template/control-plane/service review | Integrated functions trade for operations |
| Existing agent framework | Existing agent framework | Fill state/approval/deployment gaps | Reuse runtime/org workflow | Framework/hosting terms | Avoid duplicate task/memory authorities |
| Copilot Studio | Graphical low-code business agents/flows | Connectors/identity/harness/release | Managed service/business governance | Harness/billing/preview terms | Compare managed delivery for standard needs |

Integration reduces glue but adds state sources/shared data/execution credentials/operations. Who may propose, accept and authorize each write matters more than proactivity.

## Planning ROI / TCO and 7-card evidence

Synthetic: 1800 equally accepted content-maintenance/operations tasks/month; manual 0.30h, assisted 0.11h. Model/cloud/platform amounts are budgets, not prices or 3.3.7 performance.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 1800 tasks/month; $100/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual operations baseline | 0.3 | 0 | 0 | 0 | 0 | 0 | 54000.00 |
| Owned-platform scenario | 0.11 | 30 | 264 | 750 | 1100 | 0 | 26850.00 |
| Managed business-workflow scenario | 0.11 | 14 | 168 | 900 | 1100 | 800 | 25400.00 |
| Existing Python-runtime reuse | 0.14 | 11 | 108 | 450 | 900 | 300 | 28850.00 |

Scan frequency/noisy proposals/review/fallback models/storage/sandbox/recovery affect cost. Quality/latency/autonomous completion unmeasured.

[7-card evidence deck](r51-agno-enterprise-agent-platform-selection.cards.en.html) · [Interactive learning page](r51-agno-enterprise-agent-platform-selection.en.html) · [Sealed topic data](r51-agno-enterprise-agent-platform-selection.report.json)

## Enterprise adoption checklist

- [ ] Separate SDK/runtime/work records/browser UI.
- [ ] Adopt needed components; compare existing/managed first.
- [ ] Verify identity/accounts/data scope server-side.
- [ ] Accept file/memory/trace/session retention separately.
- [ ] Task acceptance/tool approval/review are not one consent.
- [ ] Exercise disconnect/restart/replicas/event gaps.
- [ ] Explain ingestion/model fallback/telemetry egress.
- [ ] Pin releases; distinguish notes from executed acceptance.

**Public sources**:
- [Pinned Agno main · f4c67f9754b6dc0fe6686e6aaa3a5b961a148ee0](https://github.com/agno-agi/agno/blob/f4c67f9754b6dc0fe6686e6aaa3a5b961a148ee0/README.md)
- [Actual December 31 release, not measured here](https://github.com/agno-agi/agno/releases/tag/v3.3.7)
- [SDK versus runtime and component versioning](https://docs.agno.com/features/sdk/overview)
- [Runtime, platform configuration and access responsibilities](https://docs.agno.com/features/runtime)
- [Browser-to-runtime control plane and definition ownership](https://docs.agno.com/features/control-plane)
- [CompanyOS proposals, persisted declarations and routines](https://docs.agno.com/features/company-os/overview)
- [Tool approval, continuation and separate task review](https://docs.agno.com/features/human-in-the-loop)
- [Background loops, SSE replay and durability configuration](https://docs.agno.com/background-execution/overview)
- [Session, memory, shared files and trace database scopes](https://docs.agno.com/features/storage)
- [Microsoft official low-code/harness/preview comparison](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

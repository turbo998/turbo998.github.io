# Microsoft Agent Framework selection: SDKs, checkpoints and managed-service boundaries FAQ

> English | [中文](r10-microsoft-agent-framework.md) · microsoft/agent-framework · 2026-12-31 · Round 10
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate Microsoft Agent Framework for .NET/Python apps needing tools, explicit workflows, state and observation; compare the chosen Foundry service for standardized hosting. SDK, model service and agent hosting are different layers. In-memory checkpoints are not restart durability, and session cleanup is not provider-history deletion. Migrate Semantic Kernel/AutoGen by accepted business capability, not package renaming.

A contract assistant retrieves authorized material, compares clauses, invokes policy checks, awaits approval and writes a business result. Value comes from reusing .NET/Python services, identity and engineering governance. Recovery, retention, write authority and factual correctness still require independent acceptance; an SDK vendor does not guarantee them.

## Customer and architect Q&A

### Q1: How should I choose Agent Framework, an existing SDK or managed hosting?

MAF fits applications composing models, tools, middleware and workflows. Keep deterministic functions for deterministic work. Inventory existing Semantic Kernel/AutoGen tools, sessions, failures, telemetry and approvals before incremental migration. Foundry integration/hosting can reduce some infrastructure, but verify the chosen service's identity, data, network, model and operating boundaries. Current Go docs mark public preview and feature differences; Python/.NET capability is not universal language parity.

### Q2: How should identity, tools, sessions and checkpoints integrate?

Authenticate user, tenant and data scope; give tools minimum identity/data and approve consequential changes in the backend. Separately govern ownership, purpose, retention/deletion for sessions, workflow checkpoints, provider history and traces. Choose memory, local disk or distributed storage by failure domain. Rehydration needs stable workflow/inner-agent identities, not only an outer name. Saved state does not replace business idempotency or external receipts.

### Q3: What limits apply to recovery, migration and data cleanup?

Official guidance checkpoints execution boundaries, not every external statement atomically. Current docs distinguish memory, local files and Cosmos-backed storage; verify the installed SDK/language rather than old tutorial paths. Migration guidance explains the common session abstraction has no universal hosted-history deletion API; retain provider identifiers and use supported cleanup. MIT framework rights do not replace model/tool/data/hosting terms, and third-party egress remains the application's responsibility. No model call, session migration or real workflow recovery was performed.

## Visual selection and integration

![Numbered enterprise responsibility flow](r10-microsoft-agent-framework.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Owned .NET/Python agent apps?"}
 B -->|Yes| C["microsoft/agent-framework + reviewed pilot"]
 B -->|No| D["Compare Chosen Foundry hosting / Existing SK / AutoGen / LangGraph / typed Python agent"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Enterprise entry / User, tenant, contract scope"]
 N1["Identity-gateway / Minimum credentials, data policy"]
 N2["MAF app / Agents, functions, explicit flow"]
 N3["State store / Session, checkpoints, stable IDs"]
 N4["Tools-models / Scoped authority and egress"]
 N5["Business write / Approval, dedupe, receipt"]
 N6["Data lifecycle / Provider history and traces"]
 N7["Migration / Language, version, hosting, TCO"]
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
| Microsoft Agent Framework | Owned .NET/Python agent apps | Session, tools, state, identity; medium | Own app and persistence | MIT framework; models/services separate | Reuse existing stack/services |
| Chosen Foundry hosting | Chosen managed agent/model service | Service identity, data, network, deploy; medium | Actual shared-responsibility model | Cloud/model-specific terms | Balance saved infrastructure with service cost |
| Existing SK / AutoGen | Existing agent/tool integration | Inventory migration gaps before rewriting | Reuse platform and plan lifecycle | Pinned component rights/support | Justify migration and regression cost |
| LangGraph / typed Python agent | State graph or typed application contract | Team, state and tool needs; medium-high | Retain runtime, persistence, access, evals | Review libraries, engines, services | No ranking by provider count alone |

MAF supplies application orchestration, not a complete managed platform or business transaction guarantee. Define migration, failure and deletion acceptance before selecting framework/host.

## Planning ROI / TCO and 7-card evidence

Synthetic: 700 equally authorized/accepted contract requests/month; manual 0.20h, MAF app retains 0.07h. Model/runtime/hosting/license inputs are budgets, not Microsoft/model quotes.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 700 tasks/month; $85/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual contract baseline | 0.2 | 0 | 0 | 0 | 0 | 0 | 11900.00 |
| Owned MAF application | 0.07 | 12 | 108 | 240 | 400 | 0 | 6590.00 |
| Managed agent service | 0.07 | 5 | 72 | 500 | 400 | 300 | 6300.00 |
| Incremental existing-app migration | 0.09 | 8 | 72 | 150 | 350 | 0 | 7045.00 |

Crossover assumes fixed costs/equal quality. Add session/checkpoint storage, traces, tokens, migration regression, support and deletion work. Labor savings/framework outcomes unmeasured.

[7-card evidence deck](r10-microsoft-agent-framework.cards.en.html) · [Interactive learning page](r10-microsoft-agent-framework.en.html) · [Sealed topic data](r10-microsoft-agent-framework.report.json)

## Enterprise adoption checklist

- [ ] Choose a function, one agent or explicit workflow.
- [ ] Pin language, SDK and provider capability.
- [ ] Define session/checkpoint ownership and failure domain.
- [ ] Verify reconstructed identities/state compatibility.
- [ ] Require real approval and business receipts for writes.
- [ ] Review local/provider history/trace retention and deletion.
- [ ] Review third-party tool/model egress and terms.
- [ ] Accept migration, recovery, regression and full TCO.

**Public sources**:
- [Pinned MAF README · 125e0d652965c8a1f76279b2e432ac567ee62250](https://github.com/microsoft/agent-framework/blob/125e0d652965c8a1f76279b2e432ac567ee62250/README.md)
- [Microsoft Learn · current framework overview and language limits](https://learn.microsoft.com/en-us/agent-framework/overview/)
- [Microsoft Learn · checkpoint timing, stores and rehydration](https://learn.microsoft.com/agent-framework/workflows/checkpoints)
- [Microsoft Learn · workflow-agent session persistence](https://learn.microsoft.com/en-us/agent-framework/workflows/as-agents)
- [Microsoft Learn · Semantic Kernel migration and hosted-history cleanup](https://learn.microsoft.com/en-us/agent-framework/migration-guide/from-semantic-kernel/)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

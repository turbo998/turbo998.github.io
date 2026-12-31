# Strands enterprise agents: SDK, assembled harness and AgentCore managed services FAQ

> English | [中文](r38-strands-sdk-harness-managed-platform.md) · strands-agents/harness-sdk · 2026-12-31 · Round 38
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate Strands SDK for model/tool loops, state and observation inside an existing backend; compare the assembled Strands harness for prewired capabilities. Neither is the same layer as AgentCore managed Harness, Runtime, Memory or Gateway. Define app/model/execution/persistence/policy ownership before self-hosting, existing-SDK reuse or selected managed services.

Use for support research, internal assistance, analysis and bounded tool automation. Value is less hand-written looping/model adaptation, not outsourced login, rights, sandboxing or SLA. Keep simple deterministic work in business code and add agent freedom for real intermediate-result decisions.

## Customer and architect Q&A

### Q1: How should I choose SDK, assembled harness, AgentCore or an existing framework?

The SDK is an in-process library without a required hosted control/scheduler platform. Harness prewires models/tools/memory but defaults still require business review. Bedrock is the default provider, with supported alternatives; AWS is not mandatory. AgentCore Harness/Runtime/Memory/Gateway are distinct cloud services, not included by installing an Apache SDK. Compare actual flow/team/hosting gaps before replacing LangGraph/ADK/Agent Framework.

### Q2: How should identity, tools, sessions and models integrate end to end?

Authenticate user/tenant in the backend, scope each invocation and expose minimal tools/service/delegated rights. Hooks integrate policy/review/logging, not automatic enforcement or code sandboxing. Specify app-owned storage and unique user/session IDs rather than relying on defaults in untrusted working directories. Retain/delete sessions, memory, traces, receipts and artifacts separately, reconciling external effects independently.

### Q3: What limits apply to session migration, snapshot redaction, languages and tonight's release?

Current docs recommend snapshots for new sessions; repository-format records need explicit migration, not a manager rename. Accept orchestrator state versus per-agent history coverage separately. Redacting latest state does not rewrite immutable snapshots/archives, and restoring an old checkpoint can restore original content: govern every copy. Python/TypeScript/preview features differ. Python v1.72.0 was released at 23:10:47 BJT December 31 with realtime-provider/policy-namespace changes; harness v0.9.0 is a different package, not all-language parity. No Strands/AgentCore/model ran.

## Visual selection and integration

![Numbered enterprise responsibility flow](r38-strands-sdk-harness-managed-platform.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need In-process model/tool loop?"}
 B -->|Yes| C["strands-agents/harness-sdk + reviewed pilot"]
 B -->|No| D["Compare Strands harness / Bedrock AgentCore services / Existing SDK / workflow"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Entry / Authenticated actor, tenant, goal"]
 N1["App control / Scope, budget, policy, review"]
 N2["Strands / SDK or reviewed assembled harness"]
 N3["Models / Provider, credentials, egress"]
 N4["Execution / Least privilege, isolation, effect gates"]
 N5["State / Sessions, memory, snapshots, revisions"]
 N6["Confirmation / Evidence, receipt, failure, reconciliation"]
 N7["Managed choices / Runtime, Memory, Gateway, operations"]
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
| Strands SDK | In-process model/tool loop | App/identity/state/hosting; high | Owned backend/storage/upgrades | Pinned Apache-2.0; dependencies separate | Less loop code, platform duties remain |
| Strands harness | Prewired tools/memory/context agent | Review model/tool/right defaults | Own app/execution environment | Package/tool/model/resource rights | Faster start, not default business approval |
| Bedrock AgentCore services | Managed harness/runtime/memory/gateway | Selected service/identity/network | Cloud plus enterprise business/data duties | Service/model/region terms | Modular purchase, not all free capabilities |
| Existing SDK / workflow | Existing agent/workflow foundation | Intermediate-decision/tool gaps | Reuse team/services | Framework/component/service terms | No new loop without a real gap |

Model/tool portability does not imply session-format, authorization or hosting parity. Identify the missing layer before adding a library, assembled harness or cloud service.

## Planning ROI / TCO and 7-card evidence

Synthetic: 1200 equally accepted support/research tasks/month; manual 0.30h, assisted retains 0.12h. Model/session/execution/hosting amounts are budgets, not provider prices.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 1200 tasks/month; $100/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual research baseline | 0.3 | 0 | 0 | 0 | 0 | 0 | 36000.00 |
| Owned SDK application | 0.12 | 24 | 216 | 550 | 1000 | 0 | 20150.00 |
| Managed runtime/governance | 0.12 | 12 | 144 | 750 | 1000 | 600 | 19150.00 |
| Existing framework reuse | 0.16 | 10 | 96 | 300 | 800 | 300 | 22400.00 |

Defaults, state migration, snapshot retention, APIs, loop turns and operations affect cost. Fixed budgets are not scaling prices; quality, latency and recovery SLA are unmeasured.

[7-card evidence deck](r38-strands-sdk-harness-managed-platform.cards.en.html) · [Interactive learning page](r38-strands-sdk-harness-managed-platform.en.html) · [Sealed topic data](r38-strands-sdk-harness-managed-platform.report.json)

## Enterprise adoption checklist

- [ ] Confirm an agent-loop need beyond deterministic code.
- [ ] Separate SDK, harness and cloud services.
- [ ] Pin canonical repo/package/language versions.
- [ ] Map user/tenant and least-privilege tools.
- [ ] Specify session IDs and app-owned storage.
- [ ] Accept format migration/recovery/reconciliation.
- [ ] Cover current state and historical copies in redaction/deletion.
- [ ] Review models/turns/storage/hosting/TCO.

**Public sources**:
- [Pinned Strands source · ccc1de4720823835ae1a5077c42a5a79f9cb2617](https://github.com/strands-agents/harness-sdk/blob/ccc1de4720823835ae1a5077c42a5a79f9cb2617/README.md)
- [SDK as library, providers and language differences](https://strandsagents.com/latest/documentation/docs/)
- [Session migration, storage and immutable-snapshot retention](https://strandsagents.com/docs/user-guide/sdk/agents/session-management/)
- [Hooks and request-context integration](https://strandsagents.com/docs/user-guide/sdk/agents/hooks/)
- [Actual December 31 Python release](https://github.com/strands-agents/harness-sdk/releases/tag/python/v1.72.0)
- [Canonical Python-only release notes](https://strandsagents.com/changelog/sdk/python-v1.72.0/)
- [AWS official AgentCore modular service boundaries](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

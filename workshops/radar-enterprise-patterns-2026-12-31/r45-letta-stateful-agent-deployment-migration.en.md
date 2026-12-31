# Letta stateful enterprise agents: execution/state placement, App Server and legacy migration FAQ

> English | [中文](r45-letta-stateful-agent-deployment-migration.md) · letta-ai/letta-code · 2026-12-31 · Round 45
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate current Letta Code/Agent SDK/App Server for stateful memory, real workspaces and embedded agents. Compare Mem0/business DB for memory-only needs and reuse an adequate agent platform. State location, command execution and product-task ownership differ; legacy Letta V1 docs are not current API deployment guidance.

Use for internal assistance, maintenance, analysis and recurring drafts. Value is approved continuity, not memory as business truth or background reflection as human review. Scope files/tools/egress and permitted non-sensitive retention before expanding autonomy against real artifact/business acceptance.

## Customer and architect Q&A

### Q1: How should I choose Cloud, BYO machine, local or self-hosted App Server?

Cloud can keep state in Letta Cloud and tools in managed sandboxes, or execute on your machine while retaining cloud state. Local backend keeps state/execution on the current machine; remote connects to an operated App Server whose backend determines state placement. Models/tools can still be remote: local is not a full offline promise. Memory-only needs may not justify a full execution harness. Compare existing SDKs/managed services for real loop needs. Apache-2.0 core does not cover Cloud/models/machines/components.

### Q2: How should enterprise apps, App Server, review and task state integrate?

The backend owns authentication/tenant/tasks/results/retry policy, while SDK/authenticated App Server manages execution/events; IDs do not authenticate. Scope workspaces, identity, network and tools. Use a trusted backend/proxy for browser-auth limitations, not frontend keys. Distinguish transport acknowledgment, queue, running, review, completion and receipts. requires_approval is incomplete; reconnect restores subscriptions/external tools, not permission to resend effects blindly.

### Q3: What limits apply to V1 migration, Python, memory reflection and sandbox retention?

Pinned legacy README retires V1 and points to letta-code, not archival of all Letta. Current Agent SDK targets JS/TS and Python uses the App Server protocol, not old Python/REST assumptions. Govern Git memory history, cross-conversation sharing and dreaming separately. Agent reviews before applying is another model review, not human approval, with extra tokens. Cloud session close does not default to immediate sandbox destruction; accept TTL/ownership/files/history independently. Check history after send failures instead of treating timeouts as nonexecution. No Letta/model ran.

## Visual selection and integration

![Numbered enterprise responsibility flow](r45-letta-stateful-agent-deployment-migration.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Managed state/execution?"}
 B -->|Yes| C["letta-ai/letta-code + reviewed pilot"]
 B -->|No| D["Compare Cloud state + own machine / Local / self-hosted App Server / Memory-only / existing agent stack"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Entry / Authenticated actor, tenant, goal"]
 N1["App control / Tasks, approval, retry policy"]
 N2["Interface / Agent SDK or App Server protocol"]
 N3["Execution / Managed sandbox, BYO machine, server"]
 N4["State location / Cloud or selected local backend"]
 N5["Models-tools / Least privilege, files, egress"]
 N6["Acceptance / Events, approval, artifacts, receipts"]
 N7["Lifecycle / Memory history, sandbox TTL, deletion, recovery"]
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
| Letta Cloud / managed sandbox | Managed state/execution | App identity/models/contract | Managed foundation plus task/data duty | Cloud/model/feature terms | Session close is not immediate cleanup |
| Cloud state + own machine | Local tools/cloud state continuity | Machine/rights/connection/egress; high | Machine/cloud-data duties separate | Core/Cloud/tool/model terms | Local execution is not local history |
| Local / self-hosted App Server | Local state/owned runtime | Auth/state/protocol/workspace; high | Own server/files/backup/upgrades | Pinned Apache-2.0; dependencies separate | Control trades for operation |
| Memory-only / existing agent stack | Memory-only/existing runtime | Actual state/execution gaps | Reuse business/platform ownership | Component/model/service terms | Memory need alone does not justify machine execution |

Draw state and execution paths separately. Memory, shared files and background rewrites improve continuity with added lifecycle duties; branding/old APIs do not replace migration acceptance.

## Planning ROI / TCO and 7-card evidence

Synthetic: 1200 equally accepted maintenance/analysis tasks/month; manual 0.35h, assisted retains 0.15h. Model/memory/machine/hosting amounts are budgets, not provider prices.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 1200 tasks/month; $100/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual maintenance baseline | 0.35 | 0 | 0 | 0 | 0 | 0 | 42000.00 |
| Owned state/execution | 0.15 | 28 | 240 | 650 | 1100 | 0 | 24550.00 |
| Managed agent/sandbox | 0.15 | 12 | 144 | 850 | 1100 | 700 | 23050.00 |
| Existing agent/memory reuse | 0.2 | 10 | 96 | 300 | 800 | 300 | 27200.00 |

Reflection, long work, sandbox TTL, files, retries, migration and operation affect TCO. Fixed budgets are not scaling prices; quality, learning gains, tokens and latency are unmeasured.

[7-card evidence deck](r45-letta-stateful-agent-deployment-migration.cards.en.html) · [Interactive learning page](r45-letta-stateful-agent-deployment-migration.en.html) · [Sealed topic data](r45-letta-stateful-agent-deployment-migration.report.json)

## Enterprise adoption checklist

- [ ] Separate current letta-code from retired V1.
- [ ] Pin SDK language/version/App Server protocol.
- [ ] Map execution and state locations separately.
- [ ] Scope actors/tenants/workspaces/tool identity.
- [ ] Separate transport/review/completion/receipts.
- [ ] Exercise reconnect/replay/retry/reconciliation.
- [ ] Accept memory history/dreaming/review/forgetting.
- [ ] Review sandbox ownership/TTL/files/equal-quality TCO.

**Public sources**:
- [Pinned current Letta source · 2de875c64a1c1195ee50cb47c3d97990ffba8446](https://github.com/letta-ai/letta-code/blob/2de875c64a1c1195ee50cb47c3d97990ffba8446/README.md)
- [Pinned old-repository lifecycle notice, not project-wide archival](https://github.com/letta-ai/letta/blob/8816d3a8516893bfdc0fa14bfb1235226012e295/README.md)
- [Current JS/TS SDK and Python protocol requirement](https://docs.letta.com/agent-sdk/quickstart)
- [State/execution deployment matrix and sandbox TTL](https://docs.letta.com/agent-sdk/deployment)
- [App Server versus hosted computer connection](https://docs.letta.com/self-hosting/app-server)
- [Protocol lifecycle, authentication and completion boundaries](https://docs.letta.com/self-hosting/app-server/protocol-lifecycle)
- [Memory history and model-only background review](https://docs.letta.com/configuration/memory)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

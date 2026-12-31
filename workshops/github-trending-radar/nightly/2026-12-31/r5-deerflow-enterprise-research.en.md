# DeerFlow enterprise long-task FAQ: research workbenches, Deep Agents and managed-agent selection

> English | [中文](r5-deerflow-enterprise-research.md) · bytedance/deer-flow · 2026-12-31 · Round 5
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Assess DeerFlow's workbench for presales/policy/multisource reports needing plans, files, tools and review. Compare Deep Agents for long-task capabilities inside an existing app, LangGraph for explicit state/branches, and managed agents for reduced runtime ownership. Continuation/context retention helps progress, not factual correctness, unlimited execution or business authority.

Presales teams combine authorized product material, customer requirements and public competitor documents into cited proposal drafts. Reduce collection/reformatting so architects focus on trade-offs/customer judgment. Accepted reports distinguish facts/inference, retain citations, expose gaps and require accountable external-sharing approval.

## Customer and architect Q&A

### Q1: When should I select DeerFlow's workbench instead of an SDK, explicit graphs or managed agents?

A workbench makes chat/task context/files/tool collaboration visible but adds frontend/services/state/execution ownership. Deep Agents supplies planning/files/subagents/context/pluggable environments for owned products; LangGraph exposes explicit state/branches/review pauses while leaving product UX to the team. Current Microsoft Foundry distinguishes managed prompt agents, own-code hosted agents and external processes calling Responses API: a hosted-model call does not host your code. Existing RAG/search may suffice for simple document Q&A without a multi-agent stack.

### Q2: How should enterprise research intake connect to accepted, cited reports?

Intake captures identity/research scope/acceptance; API policy checks tenant/source rights/budget/deadline. Orchestration creates inspectable steps using authorized knowledge/public material; tools run in constrained workspaces and pages remain evidence, not commands. Scope files/memory/state by user/project and revalidate access after recovery. Controlled storage keeps reports with source URL/version/fact-inference labels/gaps; architects accept them before separate publication. The control plane governs identity/tools/budgets/approval; execution handles model requests/content/files. Observe correlation/failures/cost/human correction, not file creation or green task state as accepted delivery.

### Q3: What boundaries apply to goal continuation, subagents, sandboxes and traces?

Pinned ef5af203… documents persistent goals but continuation can stop for missing input/external waits/budget/no progress; it is not a guaranteed background-completion SLA. Isolated subagent context is not process/network/tenant isolation; storage and execution backends need separate decisions. DeerFlow sizes model resources separately from the workbench, distinguishing persistent servers from development machines. Deep Agents production guidance similarly separates user/thread/assistant storage and authorization. LangSmith Cloud deployments automatically send traces, requiring review of bodies/credentials/retention/destinations; local SDK use does not imply all-local data. MIT code does not cover model/search/tool/hosted terms. No upstream or customer-report quality/latency test was executed.

## Visual selection and integration

![Numbered enterprise responsibility flow](r5-deerflow-enterprise-research.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Long-task workbench with artifact-oriented UX?"}
 B -->|Yes| C["bytedance/deer-flow + reviewed pilot"]
 B -->|No| D["Compare Deep Agents SDK / LangGraph / Microsoft Foundry Agent Service"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Research intake / Identity, scope, acceptance"]
 N1["Task policy / Source rights, budget, deadline"]
 N2["Orchestration / Plan, tools, checkpoints"]
 N3["Bounded execution / Workspace, network, files"]
 N4["Authorized sources / Enterprise and public evidence"]
 N5["Governed artifacts / Reports, citations, gaps"]
 N6["Architect acceptance / Facts, choices, sharing"]
 N7["Operations / Completion, rework, cost, retention"]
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
| DeerFlow | Long-task workbench with artifact-oriented UX | Medium–high UI/services/storage/tools integration | Own workbench/state/execution/upgrades | Root MIT; separate model/search/tool terms | Integrated UX adds maintenance; cost per accepted report |
| Deep Agents SDK | Opinionated long-task capabilities embedded in apps | Integrate owned frontend/identity/execution | Own SDK runtime; managed products separate | MIT SDK; LangSmith/model terms separate | Reuse owned apps; a library is not a hosted platform |
| LangGraph | Explicit AI state/branches/human pauses | Medium–high graphs/tools/state/product UX | Own migrations/recovery/runtime | MIT framework; hosted/observability terms separate | Fine-grained control must justify engineering cost |
| Microsoft Foundry Agent Service | Managed agents or managed hosting for own code | Medium model/data/tools/identity/publishing setup | Less runtime ownership; retain business acceptance | Commercial; verify agent type/features/regions | Separate model/tool usage from hosted compute |

Choose the needed layer—workbench, embedded capabilities, explicit flows or managed runtime—before products. Continued execution is not unlimited execution, state recovery is not fact verification, and sharing needs separate authority.

## Planning ROI / TCO and 7-card evidence

Synthetic budget: 100 equally accepted enterprise reports/month. All automated paths retain 1.2 human review hours/report, without assuming framework intelligence differences. Runtime/model/license amounts are fixed assumptions; volume adjusts labor only, not cloud quotes.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 100 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual research baseline | 2.5 | 0 | 0 | 0 | 0 | 0 | 20000.00 |
| Owned full-workbench scenario | 1.2 | 16 | 80 | 300 | 600 | 0 | 12313.33 |
| Embedded existing-app scenario | 1.2 | 12 | 64 | 300 | 600 | 0 | 11886.67 |
| Managed-agent-runtime scenario | 1.2 | 6 | 40 | 500 | 600 | 300 | 11746.67 |

Add source rights/search/tools/context/rework/storage/traces/on-call/approval waits. Separate labor from elapsed waiting. Model quality/generation latency/customer ROI remain unmeasured.

[7-card evidence deck](r5-deerflow-enterprise-research.cards.en.html) · [Interactive learning page](r5-deerflow-enterprise-research.en.html) · [Sealed topic data](r5-deerflow-enterprise-research.report.json)

## Enterprise adoption checklist

- [ ] Define scope, accepted reports and accountable architect review.
- [ ] Choose workbench/SDK/explicit graph/managed-runtime needs first.
- [ ] Authorize sources/tools by current identity; external content is not commands.
- [ ] Separately scope context/files/execution/user-project persistence.
- [ ] Set budgets/deadlines/pause-cancel/no-progress human handoff.
- [ ] Retain citations/versions/fact-inference labels/explicit gaps.
- [ ] Review trace/model/search data flows and separately approve sharing.
- [ ] Measure review/rework/waiting/full TCO at equal quality.

**Public sources**:
- [Pinned DeerFlow README, ef5af203ad024435dc9c93f85f310abac423a777](https://github.com/bytedance/deer-flow/blob/ef5af203ad024435dc9c93f85f310abac423a777/README.md)
- [Pinned goals, context and explicit stopping boundaries](https://github.com/bytedance/deer-flow/blob/ef5af203ad024435dc9c93f85f310abac423a777/docs/guide/context.md)
- [Pinned deployment ownership and separate model sizing](https://github.com/bytedance/deer-flow/blob/ef5af203ad024435dc9c93f85f310abac423a777/docs/guide/deployment.md)
- [Pinned Deep Agents SDK README](https://github.com/langchain-ai/deepagents/blob/86e79284bd2fe9dfa37463da2394714257206dd7/README.md)
- [Pinned LangGraph state orchestration and MIT source](https://github.com/langchain-ai/langgraph/blob/72319860b86fce92239489bb278d7f775cb6d9af/README.md)
- [Official Deep Agents production boundaries and tracing; accessed 2027-01-01](https://docs.langchain.com/oss/python/deepagents/going-to-production)
- [Microsoft official agent types and runtime responsibilities; accessed 2027-01-01](https://learn.microsoft.com/en-us/azure/ai-foundry/agents/overview)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

> Verified on 2027-01-01 · Source-grounding confidence: Medium (current official documentation, not a runtime or model confidence score). All cost inputs are synthetic; confirm current pricing and features before commitments. [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)

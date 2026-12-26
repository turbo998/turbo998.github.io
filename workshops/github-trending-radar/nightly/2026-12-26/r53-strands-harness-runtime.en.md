# Strands enterprise harnesses: SDK/managed runtime, MCP refresh and AgentCore FAQ

> English | [中文](r53-strands-harness-runtime.md) · strands-agents/harness-sdk · 2026-12-26 · Round 53
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate composed SDK/assembled harness; state graphs/Microsoft stack/managed AgentCore differ. Canonical repo changed, repin identity. SDK/models/MCP/hosts-state/platforms differ; refresh/default providers don't expand data/action scope.

Service copilots reuse approved models/context/tools/observation and optionally managed runtime. Reduce wiring/unclear failure, not auto tools/provider switches as access. Reviewers/backend retain effect approval/receipts.

## Customer and architect Q&A

### Q1: How should I choose Strands SDK/harness, frameworks and AgentCore?

In-process SDK/assembled harness differ from explicit-state/Microsoft components/managed modular services. Bedrock default versus other provider dependencies/auth, AWS not universal. Select tasks/scopes/state/hosts/languages/minimal runtime, not any-provider claims as parity.

### Q2: How do identity, harness, MCP refresh and managed runtime integrate?

Authenticate purpose/users, minimal context/versions/budget and backend resource-action approval. Scope MCP identity/transports, reauthorize new tool schemas/resources with consistent request snapshots, not announcements as rights. Govern state-memory-traces/files-code/keys and failures-cancel; accept managed modules/regions/retention with domain dedupe/receipts.

### Q3: What snapshots/refresh, providers, languages and repository identity matter?

Docs: updates before next model call, Bidi startup set, subscription failure warns/no refresh, manual fixed snapshot. Languages/preview/default models-observation need data-budget approval; hooks not truth. Canonical repo verified, don't reuse old identity proof. Apache versus services-models-tools differs. No install/tools-models/cloud/ROI execution.

## Visual selection and integration

![Numbered enterprise responsibility flow](r53-strands-harness-runtime.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need In-process SDK/assembled agent loop?"}
 B -->|Yes| C["strands-agents/harness-sdk + reviewed pilot"]
 B -->|No| D["Compare LangGraph / MAF / AgentCore Runtime / Harness / Functions / model API"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Entry / Subject, purpose, data, task"]
 N1["SDK-harness / Models, context, hooks, budget"]
 N2["MCP identity / Transport, servers, tool scopes"]
 N3["Snapshots-refresh / Schemas, versions, subscriptions, reapproval"]
 N4["Domain / Resources, actions, data access"]
 N5["Approval / Reviewer, versions, dedupe, receipts"]
 N6["Runtime-state / Hosts-managed, failure, memory, traces"]
 N7["Operations / Providers, languages, rights, TCO"]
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
| Strands SDK / harness | In-process SDK/assembled agent loop | Models-tools-apps-identity-state, medium | Own hosts/tool snapshots/data/budget | Apache SDK; providers-tools separate | Less wiring, retained runtime-data |
| LangGraph / MAF | Explicit state/multilanguage agents-workflows | Graphs-languages/stores/providers/APIs, medium–high | State/nodes/access/deployment | Framework-model-platform terms | Count control-ecosystem reuse/engineering |
| AgentCore Runtime / Harness | Managed runtime/agent harness services | Data-identity-models-tools-deploy, medium | Less runtime, retain domain-module contracts | Commercial; verify regions-features-retention | Count runtime-model-memory-support-review |
| Functions / model API | Small tasks/deterministic domain steps | APIs-identity-schemas-apps, low–medium | Less agency, retained data-transactions | API-model-domain terms | Fewer components-ops for simple work |

Composition reduces wiring but refresh/provider/harness broaden data-access. Fix tools/backend approval, distinguish in-process/managed and select language-state-ops.

## Planning ROI / TCO and 7-card evidence

Synthetic teaching scenario: 500 tasks/month at equal data-tools-identity-state-transactions, baseline 0.2h/item with refresh-provider-failure-approval review. USD assumptions, not SDK-services-model quotes.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 500 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual service-task baseline | 0.2 | 0 | 0 | 0 | 0 | 0 | 8000.00 |
| Controlled Strands SDK scenario | 0.09 | 10 | 60 | 250 | 400 | 0 | 5450.00 |
| Explicit framework-state scenario | 0.09 | 14 | 90 | 250 | 400 | 0 | 5970.00 |
| Managed runtime-harness scenario | 0.09 | 5 | 40 | 350 | 400 | 300 | 5316.67 |

Add stale tools/subscriptions/tokens/hosts-state-traces/modules/support. SDK wiring not production acceptance; no runtime/ROI measurements.

[7-card evidence deck](r53-strands-harness-runtime.cards.en.html) · [Interactive learning page](r53-strands-harness-runtime.en.html) · [Sealed topic data](r53-strands-harness-runtime.report.json)

## Enterprise adoption checklist

- [ ] Repin old-canonical repo/SDK-protocol versions.
- [ ] Separate SDK/harness/managed platform.
- [ ] Verify providers-languages-preview/tools.
- [ ] Expose transports-identity-snapshots-subscription-refresh.
- [ ] Reapprove new schemas/resource scope.
- [ ] Govern data-state-traces-files-keys per user-host.
- [ ] Retain resource access/dedupe/approval/receipts.
- [ ] Compare stale tools-tokens-runtime-review/TCO at equal quality.

**Public sources**:
- [Pinned canonical Strands README · 884089d4aed79d3f789d5b1f13cd6fb27e50b79e](https://github.com/strands-agents/harness-sdk/blob/884089d4aed79d3f789d5b1f13cd6fb27e50b79e/README.md)
- [Current SDK/library/harness/provider/language layers](https://strandsagents.com/docs/)
- [Current MCP managed refresh/fixed snapshots/Bidi/subscription behavior](https://strandsagents.com/docs/user-guide/concepts/tools/mcp-tools/)
- [Official AgentCore modular runtime/harness/identity/gateway services](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html)
- [Pinned Apache SDK license](https://github.com/strands-agents/harness-sdk/blob/884089d4aed79d3f789d5b1f13cd6fb27e50b79e/LICENSE.APACHE)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

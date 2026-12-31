# CrewAI enterprise collaboration: Flows, Crews and AMP control-plane selection FAQ

> English | [中文](r39-crewai-business-flows-crews-amp.md) · crewAIInc/crewAI · 2026-12-31 · Round 39
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate CrewAI for bounded collaborative judgment within an explicit process: Flow owns state/rules and a Crew handles actual delegation needs. Simple work can use one agent or code; role-playing is not a reason for more calls. Separate MIT framework from AMP and accept identity, approval, durable state, observation and cost independently.

Use for support synthesis, research drafts, solution preparation and reviewed content workflows. Define inputs, evidence, outputs and reviewer before splitting agents. Compare equal-quality outcomes and review time, not agent count, backstories, course enrollment or complete-looking text.

## Customer and architect Q&A

### Q1: How should I choose code, Flow, Crew or AMP?

Use Flow/existing code for known steps, adding a bounded Crew only for distinct tools/context and open judgment. Model roles/goals do not grant IAM/effect rights. AMP separately supplies hosting, Studio, RBAC, triggers, traces and support; MIT core is not all commercial governance. Reuse an adequate LangGraph/ADK/Agent Framework/workflow foundation before rebuilding for multi-agent terminology.

### Q2: How should review, state and tools form a production contract?

Authenticate actor/tenant in the backend; Flow owns object/revision/state and the Crew receives only necessary data/tools. Separate local/synchronous feedback, custom asynchronous providers and AMP webhook review. A model-classified natural-language route is not deterministic authorization for sensitive effects: bind reviewer, parameters, expiry/policy and validate before execution. Flow state, execution checkpoint, conversation and business receipt differ. HOLD missing/incompatible recovery data rather than treating a new run as successful recovery.

### Q3: What limits apply to total cost, telemetry, commercial roles and upgrades?

Current docs distinguish whole-Flow usage from the final Crew's counters. Include every Crew, tool-internal model and direct call; cache/reasoning breakdowns are not added twice. Tokens are not dollars: check model/cache rates and external tools. Default telemetry, expanded share_crew and AMP traces are distinct paths; disabling one does not disable all. AMP org/resource grants are additive and can cover future resources, unlike agent role text. CLI upgrades do not upgrade project dependencies; align JSON-first/legacy examples by version. No CrewAI/AMP/model ran.

## Visual selection and integration

![Numbered enterprise responsibility flow](r39-crewai-business-flows-crews-amp.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Bounded judgment in explicit steps?"}
 B -->|Yes| C["crewAIInc/crewAI + reviewed pilot"]
 B -->|No| D["Compare CrewAI Crew in Flow / CrewAI AMP / Existing framework / workflow"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Request / Actor, tenant, object, acceptance"]
 N1["Flow / Rules, state, revision"]
 N2["Bounded Crew / Data, model roles, tools"]
 N3["Review / Explicit approval, not just classification"]
 N4["Business adapter / Least privilege, checks, reconciliation"]
 N5["Persistence / State, checkpoints, history"]
 N6["Acceptance / Evidence, receipt, exceptions"]
 N7["Operations / Whole-Flow usage, egress, AMP"]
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
| CrewAI Flows / single agent | Bounded judgment in explicit steps | App/state/tools/identity; high | Own backend/recovery/budget | Pinned MIT core; models/deps separate | Use the smallest adequate abstraction |
| CrewAI Crew in Flow | Collaboration needing distinct tools/context | Delegation/state/acceptance; high | More calls/failures/result integration | Framework/tool/model rights | Benefit must exceed calls/review overhead |
| CrewAI AMP | Commercial hosting/control/governance/support | Org/resource/connection/contract | Platform versus business/data duties | Commercial service/feature terms | Purchase versus saved operation |
| Existing framework / workflow | Existing graph/SDK/workflow | Collaboration/state/tool gaps | Reuse team/services | Framework/component/service terms | No Crew without a real collaboration need |

Separate collaboration, process and enterprise control. Multiple roles do not replace reviewer identity, durable transactions or total cost accounting. Prove bounded value before more autonomy/platform spend.

## Planning ROI / TCO and 7-card evidence

Synthetic: 1200 equally accepted synthesis/review cases/month; manual 0.35h, assisted retains 0.15h. Model/multi-agent/runtime/platform inputs are budgets, not provider prices.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 1200 tasks/month; $100/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual synthesis baseline | 0.35 | 0 | 0 | 0 | 0 | 0 | 42000.00 |
| Owned bounded Flow/Crew | 0.15 | 28 | 240 | 550 | 1100 | 0 | 24450.00 |
| Managed control-plane scenario | 0.15 | 12 | 144 | 750 | 1100 | 800 | 23050.00 |
| Existing single-agent/workflow reuse | 0.2 | 10 | 96 | 300 | 800 | 300 | 27200.00 |

Delegation, review/integration, retries, approvals, state and telemetry affect TCO. Fixed budgets are not scaling prices; quality, collaboration gains, tokens and latency are unmeasured.

[7-card evidence deck](r39-crewai-business-flows-crews-amp.cards.en.html) · [Interactive learning page](r39-crewai-business-flows-crews-amp.en.html) · [Sealed topic data](r39-crewai-business-flows-crews-amp.report.json)

## Enterprise adoption checklist

- [ ] Use Flow/code for known work; justify collaboration.
- [ ] Separate model roles from IAM/AMP grants.
- [ ] Minimize data/tools/delegation scope.
- [ ] Validate feedback and explicit approval separately.
- [ ] Accept state/checkpoint/missing data/re-entry.
- [ ] Separate full-Flow usage/token subsets/dollar billing.
- [ ] Govern telemetry/share_crew/AMP traces separately.
- [ ] Align project/CLI/platform and equal-quality TCO.

**Public sources**:
- [Pinned CrewAI source · ca3e1592bab1b6a84bafdd4319a1b00a934aec1c](https://github.com/crewAIInc/crewAI/blob/ca3e1592bab1b6a84bafdd4319a1b00a934aec1c/README.md)
- [Versioned framework overview and Flow/Crew selection](https://docs.crewai.com/v1.15.56/en/introduction)
- [Flow state/persistence, whole-run usage and feedback routing](https://docs.crewai.com/v1.15.56/en/concepts/flows)
- [Local/Flow versus Enterprise webhook HITL](https://docs.crewai.com/v1.15.56/en/learn/human-in-the-loop)
- [Usage telemetry, expanded sharing and AMP tracing distinction](https://docs.crewai.com/v1.15.56/en/telemetry)
- [Commercial CrewAI AMP control-plane boundary](https://docs-platform.crewai.com/platform/en/introduction)
- [AMP organization/resource grants, not model roles](https://docs-platform.crewai.com/platform/en/features/rbac)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

# Microsoft Agent Framework enterprise copilots: frameworks, business functions and hosted runtimes FAQ

> English | [中文](r5-microsoft-agent-framework.md) · microsoft/agent-framework · 2026-12-26 · Round 5
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate for Python/.NET services needing programmable agents/workflows/OpenTelemetry. Use functions for rule-defined tasks, managed platforms for standard apps and compare LangGraph for explicit AI state. Official successor positioning is not package-renaming migration. Integrations do not automatically provide access, geographic compliance or full production operations.

An internal copilot connects retrieval/Python analytics/.NET ticket services, proposing actions that business services approve/execute. Reuse services/skills, reduce integration duplication and get auditable traces, not more autonomy or SDK responses as completion. Start with few verifiable tools and retain identity/domain rules/approval.

## Customer and architect Q&A

### Q1: When should I select the framework, functions, LangGraph or managed agents?

Official guide: agents for open-ended conversation/tool planning, workflows for fixed steps, functions when sufficient. MAF fits Microsoft sessions/middleware/traces/workflows, LangGraph existing Python state graphs, managed standard apps. Harness is opinionated planning/files/memory, not minimal agents/full systems. AutoGen's observed archival does not force wholesale replacement: inventory tools/state/tests/migration value. Verify languages/providers; Go remains preview with differing gaps, not universal parity.

### Q2: How do frontend, agent service, models and business tools form a complete architecture?

API gateways validate users/tenants/purpose and scoped agent sessions; servers reauthorize resources/current callers per tool. Model clients/MCP integrate calls; domain APIs own input/output/concurrency/dedupe around Python/.NET services. Govern sessions/memory/checkpoints/files with namespaces/versions/retention; pauses do not authorize writes. Approval binds actions/reviewers/resource versions and business completion follows receipts. OTel correlates failures/retries/cost with redaction before bodies. Owned/hosted runtime still needs network/keys/egress/customer SLA design.

### Q3: What main-branch, package, experimental-module and third-party limits matter?

Pin source/language packages; main features or short hosted samples are not stable-package/deployment acceptance. Some coding-agent skills require main, Labs is separate experimental packaging. Development credential discovery differs from controlled production identity. Third-party models/tools/servers have independent terms/cost/data handling, not inherited Azure compliance/regions. MIT is not hosted SLA; no SDK/migration/Foundry deployment ran, performance/pricing/ROI unmeasured.

## Visual selection and integration

![Numbered enterprise responsibility flow](r5-microsoft-agent-framework.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Programmable agents/workflows/Microsoft integration?"}
 B -->|Yes| C["microsoft/agent-framework + reviewed pilot"]
 B -->|No| D["Compare Plain business functions / LangGraph / Managed agent platform"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Enterprise copilot / Users, tasks, existing apps"]
 N1["API identity policy / Tenant, purpose, data, budget"]
 N2["Agent/workflow / Planning or explicit paths"]
 N3["Session state / Memory, checkpoints, files, retention"]
 N4["Model/MCP integration / Provider capability, minimal keys"]
 N5["Business tool APIs / Python/.NET, domain rules, dedupe"]
 N6["Independent approval / Action, reviewer, version, receipts"]
 N7["Runtime/observation / Identity, egress, OTel, failure, TCO"]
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
| Microsoft Agent Framework | Programmable agents/workflows/Microsoft integration | Sessions/models/tools/business APIs, medium–high | Own/managed runtime/state/version/traces | MIT; language/third-party/cloud terms separate | Skill reuse does not remove production duties |
| Plain business functions | Deterministic rules/fixed-field tasks | Existing services/APIs, low–medium | Regular code/state/monitoring | Enterprise code/existing terms | No model planning, simplest path first |
| LangGraph | Explicit stateful AI graphs | Graphs/storage/tools/APIs, medium–high | Govern checkpoints/code/runtime | MIT framework; model/deployment terms separate | Reuse estate, not language counts as value |
| Managed agent platform | Standard managed runtime/integration | Identity/data/models/tools, medium | Less runtime, retained business/identity duties | Commercial; check features/regions/SLA | Count runtime/support/human approval |

Framework value is reusable control, not automatic governance. Choose functions/agents/workflows per task and retain mature APIs/identity. Migrate on equal-task acceptance, not historical inertia.

## Planning ROI / TCO and 7-card evidence

Synthetic teaching scenario: 500 internal operations requests/month, manual baseline 0.2h/item retaining data/tool/failure/approval review. Runtime/model/licenses are assumptions, not Microsoft/Foundry/competitor quotes; equal quality/tool scope.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 500 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual operations baseline | 0.2 | 0 | 0 | 0 | 0 | 0 | 8000.00 |
| Controlled MAF agent scenario | 0.09 | 12 | 80 | 200 | 400 | 0 | 5693.33 |
| Owned LangGraph scenario | 0.09 | 12 | 80 | 200 | 400 | 0 | 5693.33 |
| Standard managed-agent scenario | 0.09 | 5 | 40 | 250 | 400 | 400 | 5316.67 |

Add tool-selection errors/state/tokens/network/identity/support; deterministic tasks should not pay agent complexity. No framework/cloud runtime or measured ROI.

[7-card evidence deck](r5-microsoft-agent-framework.cards.en.html) · [Interactive learning page](r5-microsoft-agent-framework.en.html) · [Sealed topic data](r5-microsoft-agent-framework.report.json)

## Enterprise adoption checklist

- [ ] Distinguish functions/open agents/explicit workflows first.
- [ ] Pin/check language/providers/packages/main/experimental features.
- [ ] Revalidate caller/tenant/resource rights per tool on servers.
- [ ] Isolate session/memory/checkpoint/file namespaces/retention.
- [ ] Business APIs own domain/concurrency/dedupe/transaction outcomes.
- [ ] Bind approval to actions/versions, not runtime pauses/resume.
- [ ] Review third-party data/cost/regions/terms and redact OTel.
- [ ] Verify migration/rework/runtime/full TCO at equal quality.

**Public sources**:
- [Pinned MAF README · e643cf85e1feca440ffecc48569489da0855e018](https://github.com/microsoft/agent-framework/blob/e643cf85e1feca440ffecc48569489da0855e018/README.md)
- [Official agents/workflows/harness and language boundaries](https://learn.microsoft.com/agent-framework/overview/agent-framework-overview)
- [Official migration guidance](https://learn.microsoft.com/agent-framework/migration-guide/from-autogen)
- [Pinned transparency and third-party responsibilities](https://github.com/microsoft/agent-framework/blob/e643cf85e1feca440ffecc48569489da0855e018/TRANSPARENCY_FAQ.md)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

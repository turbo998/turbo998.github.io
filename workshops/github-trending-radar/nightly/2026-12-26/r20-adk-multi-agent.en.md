# Google ADK enterprise multi-agents: collaboration, tool confirmation and platform FAQ

> English | [中文](r20-adk-multi-agent.md) · google/adk-python · 2026-12-26 · Round 20
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate ADK for Python/Google apps with explicit workflows and specialist agents; MAF for Microsoft, LangGraph state graphs, managed standard services. Multi-agent/MCP/A2A/confirmation differ, validate languages/versions/session services rather than extrapolate production from examples.

After-sales flows combine retrieval/product analysis/ticket handling with minimum context per specialist, evidence summaries and approved API writes. Reduce transfer/omissions, not agent-count value. Functions retain rules and remote collaborators gain no automatic rights.

## Customer and architect Q&A

### Q1: When should I choose ADK, MAF, LangGraph and managed platforms?

Current ADK docs offer graph/dynamic/collaborative/templates for explicit nodes/specialists, not all complexity in coordinators. MAF Python/.NET, LangGraph state, managed fewer runtime duties; functions/connectors for rules. Main may lead releases: review stable packages/languages/models/sessions/deployments separately.

### Q2: How do multi-agents, MCP/A2A, confirmation and writes fit architecture?

Identity/APIs carry subject/purpose/data/budget to workflow and minimal specialist context, backends reauthorize. MCP tools/A2A remote collaboration are not delegated authority; define identities/timeouts/failure/evidence. Bind confirmation to call ID/action/reviewer/version/expiry and same invocation for Resume. APIs enforce concurrency/dedupe/transactions/receipts; preserve refusal/pause/failure and scoped telemetry.

### Q3: What tool-confirmation and session compatibility limits are verified?

Current docs: TS/Go/Kotlin experimental, TS manual; DatabaseSessionService/VertexAiSessionService unsupported. REST matches call ID/name, Resume same invocation or new invocation starts. Confirmed isn't reviewer identity/durable approval. Jointly accept workflow/state/confirmation/domain approval, never silently remove approval for compatibility. No ADK/remote/cloud/model measurements.

## Visual selection and integration

![Numbered enterprise responsibility flow](r20-adk-multi-agent.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Python multi-agent/workflow/tools?"}
 B -->|Yes| C["google/adk-python + reviewed pilot"]
 B -->|No| D["Compare Microsoft Agent Framework / LangGraph / Managed agent platform"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Request / Subject, purpose, data, scope"]
 N1["Identity/API policy / Tenant, rights, budget"]
 N2["Workflow / Explicit nodes and specialist agents"]
 N3["State/context / Sessions, versions, minimum data"]
 N4["MCP/A2A / Tools, remote identity, evidence"]
 N5["Confirmation/approval / Calls, invocation, reviewers"]
 N6["Business APIs / Resources, concurrency, dedupe, receipts"]
 N7["Observation/acceptance / Refusal, failure, retention, TCO"]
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
| Google ADK | Python multi-agent/workflow/tools | Nodes/sessions/tools/services, medium–high | Validate language/version/state/confirmation | Apache code; models/deployment separate | Value must cover tokens/runtime complexity |
| Microsoft Agent Framework | Python/.NET agents/workflows | Models/state/enterprise services, medium–high | Owned/hosted runtime, retained domain duties | MIT/model/cloud terms | Count skill reuse/service ownership |
| LangGraph | Explicit state/tools/human pauses | Graphs/storage/APIs/deployment, medium–high | Own nodes/checkpoints/side effects | MIT framework; models/platform separate | Control with engineering effort |
| Managed agent platform | Standard agent runtime/integration | Identity/data/models/tools, medium | Less runtime, retain domain approval | Commercial; check capabilities/regions/limits | Count usage/integration/support/review |

Specialists add tokens/remote state/failure boundaries. Use minimum nodes and verify identity/evidence/approval, never bypass domain controls for confirmation compatibility.

## Planning ROI / TCO and 7-card evidence

Synthetic teaching scenario: 500 after-sales tasks/month at equal data/access/evidence/write acceptance, baseline 0.2h/item with sessions/coordination/failure/approval review. USD assumptions, not ADK/model/cloud quotes.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 500 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual after-sales baseline | 0.2 | 0 | 0 | 0 | 0 | 0 | 8000.00 |
| Controlled ADK collaboration scenario | 0.09 | 14 | 80 | 250 | 450 | 0 | 5953.33 |
| Other-framework collaboration scenario | 0.09 | 14 | 80 | 250 | 450 | 0 | 5953.33 |
| Standard managed collaboration scenario | 0.09 | 5 | 40 | 300 | 450 | 400 | 5416.67 |

Add wrong delegation/multi-agent tokens/state-confirmation compatibility/review/support. Calls aren't benefits; no runtime/ROI measurements.

[7-card evidence deck](r20-adk-multi-agent.cards.en.html) · [Interactive learning page](r20-adk-multi-agent.en.html) · [Sealed topic data](r20-adk-multi-agent.report.json)

## Enterprise adoption checklist

- [ ] Separate explicit nodes/specialists/open collaboration.
- [ ] Check main/stable/language/deployment separately.
- [ ] Minimum context per agent; backend reauthorizes.
- [ ] Separate discovery/identity/tasks/domain delegation.
- [ ] Bind calls/invocations/reviewers/versions/expiry.
- [ ] No silent approval removal for session compatibility.
- [ ] Trace refusals/pauses/failures/concurrency/dedupe/receipts.
- [ ] Compare delegation errors/tokens/review/full TCO at equal quality.

**Public sources**:
- [Pinned ADK README · 229e79b64a74cfabbec5672c37380e4289f97979](https://github.com/google/adk-python/blob/229e79b64a74cfabbec5672c37380e4289f97979/README.md)
- [Current explicit/dynamic/collaborative/template workflow boundaries](https://adk.dev/workflows/)
- [Current confirmation languages, REST/Invocation and Session limitations](https://adk.dev/tools-custom/confirmation/)
- [Pinned Apache source license](https://github.com/google/adk-python/blob/229e79b64a74cfabbec5672c37380e4289f97979/LICENSE)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

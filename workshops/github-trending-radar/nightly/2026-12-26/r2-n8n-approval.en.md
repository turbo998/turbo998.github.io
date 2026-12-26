# n8n enterprise automation: CRM writes, approval callbacks and managed-flow selection FAQ

> English | [中文](r2-n8n-approval.md) · n8n-io/n8n · 2026-12-26 · Round 2
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

n8n fits fixed forms/CRM/notifications/AI classification more directly than full custom agents; compare Power Automate in Microsoft 365 estates. LangGraph fits complex AI state, Temporal long-running services. Nodes/waits/queues operate flows, not user authority, CRM idempotency or customer-facing license review.

Example: intake leads, AI-extract fields, deduplicate, draft CRM records, obtain owner approval and notify. Reduce manual transfer/missed leads with explicit failure receipts, counting bad writes/notifications as rework. AI proposes fields; business services establish customer identity/record ownership/approver qualification.

## Customer and architect Q&A

### Q1: How should I choose n8n, Power Automate, LangGraph and Temporal?

Choose visual workflows when complexity is SaaS connections/mapping/fixed branches/human waits, not custom agent graphs per form. n8n supports owned/cloud and coded nodes; Power Automate reuses Microsoft identity/connectors/approval estates with current license/feature checks. LangGraph handles AI state, Temporal service activities/long recovery. If combining, assign state/retry ownership to avoid duplicated CRM actions.

### Q2: How do approval, webhooks and queues fit enterprise architecture?

Authenticate intake/APIs, issue stable business event IDs and use minimal service credentials for CRM reads/dedupe. Validate AI fields/schema/domain rules and create versioned approval requests. Wait offloads execution data and resumes, but URLs are not approval authority: configure callback auth and bind reviewer/action/expiry/version, never publish unauthenticated URLs. Queue mode: main receives triggers, Redis passes execution IDs, workers read DB flows/write results. Shared encryption keys across processors form runtime trust, not tenant isolation. CRM enforces idempotency/concurrency with bounded retries/explicit states.

### Q3: What self-hosting, binary-data, version and fair-code boundaries matter?

Scaling queues adds DB/Redis/workers/logs/key backup/monitoring; docs discourage SQLite queues. External binary storage may require licensed features; filesystem processors need consistent shared paths. Wait versions differ in default duration/HTML-expression behavior. Pinned source license limits internal/noncommercial use, enterprise files require Enterprise terms and other branches need review; source visibility is not unconditional hosted resale. No n8n/CRM/AI execution, so throughput/HA/price/ROI unmeasured.

## Visual selection and integration

![Numbered enterprise responsibility flow](r2-n8n-approval.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Cross-SaaS fixed flows/coded nodes?"}
 B -->|Yes| C["n8n-io/n8n + reviewed pilot"]
 B -->|No| D["Compare Power Automate / LangGraph / Temporal"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Business intake / Forms, event IDs, user identity"]
 N1["API policy / Tenant, fields, purpose, limits"]
 N2["Main workflow / Dedupe, AI suggestions, branches"]
 N3["Runtime queue / Redis, database, workers"]
 N4["Approval service / Callback auth, digest, expiry"]
 N5["CRM transactions / Version, owner, dedupe, receipts"]
 N6["Notifications/files / Approved content, distribution, retention"]
 N7["Observation/acceptance / Failure, missed leads, rework, TCO"]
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
| n8n | Cross-SaaS fixed flows/coded nodes | Connectors/keys/approval/runtime, medium | Own DB/queues/workers or cloud service | Sustainable Use/Enterprise, not unconditional resale | Connector reuse with cluster/license ownership |
| Power Automate | Microsoft workflows/connectors/approval | Existing identity/connectors/governance, low–medium | Managed runtime; own fields/access | Commercial; check connector/capacity licenses | Less runtime ownership, retained usage/licenses/human cost |
| LangGraph | Custom stateful AI orchestration | Graphs/storage/tools/APIs, medium–high | Own code/checkpoints/runtime | MIT framework; model/service terms separate | Fits AI-state gaps, possibly excessive for forms |
| Temporal | Long-running reliable service orchestration | Activities/workers/service state, high | Owned/cloud, determinism/upgrades | Framework/cloud/business-service terms | Reliability engineering with explicit retry/state owners |

Visual connectors reduce flow development, not approval/key/transaction ownership. Assess self-host flexibility/licensing/queues together; use minimal components for standard automation, not stacked frameworks as rigor.

## Planning ROI / TCO and 7-card evidence

Synthetic teaching scenario: 1000 equally accepted leads/month, manual transfer/check baseline 0.12h/lead. Includes fields/access/dedupe/approval/failure review. Editable USD assumptions, not n8n/Power Automate quotes or proven revenue gains.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 1000 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual transfer baseline | 0.12 | 0 | 0 | 0 | 0 | 0 | 9600.00 |
| Controlled n8n workflow scenario | 0.05 | 10 | 60 | 200 | 300 | 0 | 5700.00 |
| Managed business-flow scenario | 0.05 | 4 | 32 | 100 | 300 | 500 | 5433.33 |
| Custom agent-flow scenario | 0.05 | 12 | 90 | 200 | 300 | 0 | 6060.00 |

Add bad/missed writes/connector calls/model tokens/files/queues/support/enterprise features. Compare equal quality/review scope; product throughput/ROI unmeasured.

[7-card evidence deck](r2-n8n-approval.cards.en.html) · [Interactive learning page](r2-n8n-approval.en.html) · [Sealed topic data](r2-n8n-approval.report.json)

## Enterprise adoption checklist

- [ ] Fix steps/event IDs/acceptance and reuse connectors.
- [ ] Authenticate intake/webhooks/resume callbacks; don't publish approval URLs.
- [ ] Bind approval to action/reviewer/expiry/CRM version.
- [ ] Server-validate AI fields/domain rules; AI does not grant access.
- [ ] Define CRM/notification dedupe/concurrency/failures; avoid doubled retries.
- [ ] Govern DB/Redis/workers/keys/binary storage together.
- [ ] Review versions/internal use/customer hosting/enterprise terms separately.
- [ ] Compare rework/licenses/connectors/full TCO at equal quality.

**Public sources**:
- [Pinned n8n README · 9afb6e50e2a942f10a6cd2a9fb1f402a9c0e50fd](https://github.com/n8n-io/n8n/blob/9afb6e50e2a942f10a6cd2a9fb1f402a9c0e50fd/README.md)
- [Pinned Sustainable Use and enterprise-file license boundaries](https://github.com/n8n-io/n8n/blob/9afb6e50e2a942f10a6cd2a9fb1f402a9c0e50fd/LICENSE.md)
- [Official queue/runtime/credential responsibilities](https://docs.n8n.io/deploy/host-n8n/configure-n8n/scaling/enable-queue-mode.md)
- [Official Wait versions, persistence and callback authentication](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.wait)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

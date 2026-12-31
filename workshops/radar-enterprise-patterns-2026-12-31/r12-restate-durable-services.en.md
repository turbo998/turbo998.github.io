# Restate enterprise durable services: business keys, agent state and Cloud/BYOC/self-host FAQ

> English | [中文](r12-restate-durable-services.md) · restatedev/restate · 2026-12-31 · Round 12
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate Restate when agents/backends need recoverable steps plus entity-scoped state and serialized work. Compare reuse of Temporal, Hatchet or established database/queue infrastructure. Application services and the coordinating Restate environment run separately, with different Cloud/BYOC/self-host responsibilities. Current server BSL rights must not be conflated with SDK licensing or blanket Apache terms.

An employee resource request proposes configuration, awaits approval, then provisions systems, notifies and exposes status. Each request needs stable state across restarts without duplicate provisioning or lost concurrent updates. Value comes from reducing retry/session/state plumbing, while identity, approval and external provisioning contracts remain enterprise responsibilities.

## Customer and architect Q&A

### Q1: How should I choose Restate, ordinary services/queues or another durable platform?

Use independent services for stateless calls, Virtual Objects for entity-key state with single-writer access, and Workflows for instance-scoped multistep processes. A database/queue may suffice for short bounded jobs; reuse an operated durable engine before stacking recovery layers. SDK services remain your applications; a managed Restate environment does not automatically operate every business service.

### Q2: How should keys, state, approval and external effects be divided?

Authenticate tenant/user/resource scope before choosing stable business keys. Key-scoped serialization is not authorization or an atomic transaction across keys, databases and SaaS. Record steps through durable context and place nondeterministic I/O in supported durable operations. External writes still need provider-supported idempotency and reconciliation. Bind approval to request, version, digest, reviewer and expiry and validate on resume. Journals, object state, model requests and traces are separate data copies.

### Q3: What limits apply to Cloud, BYOC, self-hosting and BSL?

Official options distinguish Restate-operated Cloud, Restate-operated BYOC in your account/VPC and self-operation. Hosting changes coordination location/responsibility, not the need to deploy business services. BYOC does not automatically constrain connected models/SaaS/telemetry. Pinned server 04914aed… uses BSL 1.1 with additional production/internal grants but restrictions on a Public Restate Platform Service letting third parties directly register/invoke their deployments; versions later change to Apache under the license. The TypeScript SDK is currently MIT; review other components separately. Listed v1.8.2 is dated December 17, not a New Year launch or measured performance claim.

## Visual selection and integration

![Numbered enterprise responsibility flow](r12-restate-durable-services.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Managed coordination environment?"}
 B -->|Yes| C["restatedev/restate + reviewed pilot"]
 B -->|No| D["Compare Restate BYOC / Restate self-hosted / Existing durable / queue stack"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Business entry / Tenant, user, resource, key"]
 N1["Identity-policy / Real authority and budget"]
 N2["Restate environment / Dispatch, journal, recovery"]
 N3["Owned service / Agent, entity state, steps"]
 N4["Approval-wait / Request, digest, version, expiry"]
 N5["External systems / Provider dedupe and receipts"]
 N6["Data boundary / Journal, state, traces"]
 N7["Operations-rights / Cloud, BYOC, self-host, TCO"]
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
| Restate Cloud | Managed coordination environment | Service connectivity, identity, data contract; medium | Managed environment, retained services | Cloud/server/SDK terms separately | Less infrastructure, retained domain operation |
| Restate BYOC | Managed environment in customer VPC | Network, account rights, responsibility; medium-high | Vendor environment, customer surrounding services | BYOC/support agreement | Review residency, cloud spend and managed fees |
| Restate self-hosted | Owned coordination and state | Services, cluster, storage, recovery; medium-high | Capacity, upgrades, recovery, on-call | Pinned BSL server; SDK separately | Control with retained fixed operating cost |
| Existing durable / queue stack | Existing async/durable backend | Reuse with domain/observation contracts | Reuse platform ownership | Component/service/provider terms | Compare migration cost and actual gaps |

Delegating recovery does not outsource domain consistency, authority or data lifecycle. Stable-key modeling is valuable but retains external-system, licensing and operational boundaries.

## Planning ROI / TCO and 7-card evidence

Synthetic: 800 equally authorized/approved/provisioned requests/month; manual 0.22h, durable service retains 0.07h. Cloud/BYOC/license inputs are budgets, not Restate quotes.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 800 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual provisioning baseline | 0.22 | 0 | 0 | 0 | 0 | 0 | 14080.00 |
| Self-operated durable services | 0.07 | 18 | 132 | 300 | 350 | 0 | 7450.00 |
| Managed coordination environment | 0.07 | 7 | 84 | 550 | 350 | 250 | 6750.00 |
| Existing backend reuse | 0.09 | 10 | 96 | 180 | 300 | 0 | 7680.00 |

Linear crossover assumes fixed costs/equal quality. Add state/journals, app hosting, networking, models, operation and license review. No upstream consistency/throughput benchmark was run.

[7-card evidence deck](r12-restate-durable-services.cards.en.html) · [Interactive learning page](r12-restate-durable-services.en.html) · [Sealed topic data](r12-restate-durable-services.report.json)

## Enterprise adoption checklist

- [ ] Assign business-service and environment ownership separately.
- [ ] Scope stable keys to tenant, entity and intent.
- [ ] Do not equate key serialization with authority/transactions.
- [ ] Require provider idempotency, receipts and reconciliation.
- [ ] Bind resumed approval to request, version and expiry.
- [ ] Map journal, state, model and trace data.
- [ ] Review BSL server, SDK and public-platform rights separately.
- [ ] Compare hosting, persistence, network and equal-quality TCO.

**Public sources**:
- [Pinned Restate source · 04914aede5427db099ccb8adbad7601b5c077e5c](https://github.com/restatedev/restate/blob/04914aede5427db099ccb8adbad7601b5c077e5c/README.md)
- [Pinned BSL 1.1 additional grants and future Apache change](https://github.com/restatedev/restate/blob/04914aede5427db099ccb8adbad7601b5c077e5c/LICENSE)
- [Official service, object-key and workflow distinctions](https://docs.restate.dev/foundations/services.md)
- [Official durable actions and retained state](https://docs.restate.dev/foundations/actions.md)
- [Application services versus Restate environment](https://docs.restate.dev/foundations/key-concepts.md)
- [Cloud, BYOC and self-host operational comparison](https://docs.restate.dev/hosting/overview.md)
- [TypeScript SDK license separately reviewed](https://github.com/restatedev/sdk-typescript/blob/main/LICENSE)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

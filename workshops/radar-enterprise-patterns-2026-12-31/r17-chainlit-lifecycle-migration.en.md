# Existing Chainlit apps: archive gate, identity/history and migration selection FAQ

> English | [中文](r17-chainlit-lifecycle-migration.md) · Chainlit/chainlit · 2026-12-31 · Round 17
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

The current GitHub API returns archived=true for Chainlit/chainlit. HOLD new enterprise adoption and exclude it from active candidates. Inventory identity, conversations, files, storage, dependencies and maintenance before bounded continuation or migration. No archive date is supplied: updated_at/last push do not prove when archiving occurred, license revocation or that every deployment is insecure.

An existing Python knowledge assistant may contain case histories, files and established user workflows. Rebuilding can lose ownership/history/approval semantics, while indefinitely ignoring maintenance because a demo still opens is also poor governance. Value is controlled migration with less downtime, missing data and identity mismatch, not promoting a new platform without lifecycle review.

## Customer and architect Q&A

### Q1: How should I compare bounded continuation, CopilotKit migration or managed options?

Archiving is a maintenance gate, not an instruction to delete every deployed app. Bounded operation may be acceptable with owned patches, dependencies and approved exceptions; prefer active stacks or approved managed services for new builds. CopilotKit embeds agents into products and AG-UI standardizes events, not a one-click replacement for a Python application. Copilot Studio is a different low-code agent/workflow platform with data, identity, channel, preview, licensing and harness decisions beyond its chat window.

### Q2: How should identity, history, files and business state be migrated?

Map legacy users to real enterprise subjects/tenants, inventory messages, object files, feedback, tool state and real receipts separately. Official docs distinguish default nonpersistence from history/resume requiring persistence plus authentication; an invisible history panel does not prove no stored data. Header-auth validation belongs to the app/trusted proxy, not arbitrary client headers. Verify record ownership/access, files, retention/deletion and rollback before switching models/frontends.

### Q3: How should archive status, defaults and licensing enter review evidence?

An independent lifecycle observation at 00:38:43 BJT records archived=true/private=false/fork=false and no archive date. The active-only collector correctly rejected it; that gate was not relaxed. Pinned 190ea742… is Apache-2.0, not ongoing maintenance/support/SLA. Docs describe public defaults with explicit auth/storage setup, but assess actual deployed versions/configurations rather than treating defaults as a vulnerability certification. No Chainlit instance or real-history migration/security test was run.

## Visual selection and integration

![Numbered enterprise responsibility flow](r17-chainlit-lifecycle-migration.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Bounded continuation/migration preparation?"}
 B -->|Yes| C["Chainlit/chainlit + reviewed pilot"]
 B -->|No| D["Compare Active product UI stack / Copilot Studio / Custom supported service"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Lifecycle gate / Archive state and maintenance"]
 N1["Inventory / Users, sessions, files, business state"]
 N2["Identity mapping / Subject, tenant, minimum access"]
 N3["Migration adapter / Old storage, new UI-protocol"]
 N4["Backend / Tool rights, approval, receipts"]
 N5["Data acceptance / Ownership, files, deletion, rollback"]
 N6["Pilot cutover / Version, users, failure handoff"]
 N7["Operations / Exception, support, rights, TCO"]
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
| Existing Chainlit deployment | Bounded continuation/migration preparation | Version, auth/storage inventory; medium | Own patch, dependency and exception work | Pinned Apache2; archive does not revoke rights | Avoid rushed rewrite and neglected maintenance |
| Active product UI stack | Agent UI inside existing products | UI, protocol, backend, migration; medium-high | Own new app and data lifecycle | Selected SDK/protocol/platform rights | Migration investment for maintainability |
| Copilot Studio | Low-code agents, workflows and channels | Data, identity, harness, connectors; medium | Managed platform, retained business/data work | Microsoft and preview/channel terms | Compare actual needs/platform reuse |
| Custom supported service | Supported owned frontend/backend | UI, sessions, files, identity, operation; high | Full engineering/on-call ownership | Components/support contract | Control with migration/operation costs |

Archiving affects adoption/maintenance, not a substitute for assessing deployed systems. Preserve data and identity semantics before replacing UI; migration is more than a new chat component.

## Planning ROI / TCO and 7-card evidence

Synthetic: 600 support requests/month at equal identity/history/outcome acceptance; manual 0.18h and governed continuation/migration path 0.07h. Migration/hosting/license inputs are budgets, not quotes.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 600 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual/legacy-process baseline | 0.18 | 0 | 0 | 0 | 0 | 0 | 8640.00 |
| Bounded existing-app operation | 0.07 | 18 | 96 | 180 | 300 | 0 | 5920.00 |
| Active frontend-stack migration | 0.07 | 10 | 180 | 220 | 300 | 0 | 5880.00 |
| Managed agent-platform migration | 0.07 | 5 | 144 | 450 | 300 | 350 | 5820.00 |

Linear crossover omits history/media volume, patching, downtime, conversion and support. New adoption remains HOLD; the cost chart does not recommend launching an archived project.

[7-card evidence deck](r17-chainlit-lifecycle-migration.cards.en.html) · [Interactive learning page](r17-chainlit-lifecycle-migration.en.html) · [Sealed topic data](r17-chainlit-lifecycle-migration.report.json)

## Enterprise adoption checklist

- [ ] Separate new-adoption HOLD from existing-system exceptions.
- [ ] Record archive state/time and unknown archive date.
- [ ] Pin versions/dependencies and assign patch ownership.
- [ ] Verify real subject/tenant mappings.
- [ ] Migrate sessions, files, tool state and receipts separately.
- [ ] Accept actual persistence/authentication configuration.
- [ ] Make pilot, rollback, deletion and retention executable.
- [ ] Review replacement rights, support and complete TCO.

**Public sources**:
- [Current Chainlit lifecycle source · archived flag, not archive date](https://api.github.com/repos/Chainlit/chainlit)
- [Pinned Chainlit source · 190ea74239d9e84b26e7c91bc2882dd038942564](https://github.com/Chainlit/chainlit/blob/190ea74239d9e84b26e7c91bc2882dd038942564/README.md)
- [Authentication defaults and explicit setup](https://docs.chainlit.io/authentication/overview)
- [Header authentication responsibility](https://docs.chainlit.io/authentication/header)
- [Default persistence versus configured data layer](https://docs.chainlit.io/data-persistence/overview)
- [History requires persistence plus authentication](https://docs.chainlit.io/data-persistence/history)
- [Microsoft Learn · current Copilot Studio scope and harnesses](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

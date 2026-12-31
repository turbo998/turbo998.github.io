# Windmill internal tools: scripts to business apps, worker boundaries and delivery rights FAQ

> English | [中文](r8-windmill-internal-platform.md) · windmill-labs/windmill · 2026-12-31 · Round 8
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate Windmill when existing scripts should become governed interfaces, APIs and operated workflows. Prefer a visual flow platform for mainly SaaS connections or a business-app platform for domain data models. Easy script deployment does not authorize every author to use production resources. Separate source builds, packaged Community binaries and commercial delivery rights.

Operations/support teams can expose status lookup, diagnosis and proposed changes as governed self-service tools, reducing engineering queues. Value comes from bounded input, stable versions, minimum resource rights and verifiable results. Bulk writes still require preview, approval, idempotency and audit; AI-authored code should not automatically reach privileged workers.

## Customer and architect Q&A

### Q1: How should I compare Windmill, n8n, NocoBase or custom script services?

Windmill is code-first, combining scripts, flows and apps in workspaces: engineers own logic and business users use governed entry points. n8n/Activepieces emphasize connectors/visual flows, NocoBase domain apps and custom APIs minimal components with retained queue/UI/credential/log/access work. Start with existing script assets and operating capability, not unverified fastest-engine claims.

### Q2: How do authors, operators, workspaces and workers form boundaries?

Authors change logic, operators run reviewed versions and instance operation is distinct from workspace administration. Top-level folders scope project resources; do not assume arbitrary nested filesystem inheritance. Folder writes can also change AI instructions and need review. Route jobs to worker groups with separate development/production networks and identities. Tags are routing, not database authorization; actual credentials, egress and API policies remain decisive. PostgreSQL holds queue/state, so separately accept backup/recovery and permission-change effects.

### Q3: What limits apply to licensing, today's fixes and self-hosting?

Pinned source fdc9c8f8… distinguishes AGPLv3 source builds without the enterprise flag, Apache API clients/OpenAPI and additional packaged Community use/hosting/wrapping conditions. An AGPL badge is not blanket white-label SaaS permission. v1.924.1 was actually published December 31 at 14:12:46Z, fixing replicated polling and dedicated-process directories. These are source-reported operational fixes, not isolation certification or performance measurements. Self-hosting retains DB, workers, upgrades/recovery; review managed/dedicated contracts.

## Visual selection and integration

![Numbered enterprise responsibility flow](r8-windmill-internal-platform.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Scripts to internal tools/flows?"}
 B -->|Yes| C["windmill-labs/windmill + reviewed pilot"]
 B -->|No| D["Compare Windmill packaged / managed / Visual flow platform / Custom script service"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Business portal / User, purpose, bounded input"]
 N1["Identity-roles / Author, operator, administrator"]
 N2["Workspace / Projects, resources, reviewed scripts"]
 N3["Release-control / Version, queue, approval"]
 N4["Worker groups / Network, tags, minimum rights"]
 N5["Business systems / Authorization, dedupe, receipt"]
 N6["State-data / PostgreSQL, logs, recovery"]
 N7["Operations-rights / Build, delivery model, TCO"]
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
| Windmill source self-host | Scripts to internal tools/flows | Resources, access, workers, release; medium-high | Queue DB, workers, backups, upgrades | AGPL non-enterprise source build; distribution review | Reuse scripts, retain platform operation |
| Windmill packaged / managed | Packaged/supported managed operation | Edition, connectivity, contract; medium | Actual shared-responsibility model | Packaged Community/commercial terms | Review seats, resources, support, labor |
| Visual flow platform | SaaS triggers and standard connectors | Connection and flow review; medium | Runs, credentials, versions, limits | Platform and edition rights | Less code, retained complex-logic work |
| Custom script service | Bounded APIs or internal tools | Custom UI, queues, identity; high | Own complete application operation | Runtime/library/service terms | Economical when bounded, reassess growth |

Windmill turns script authoring into operated internal apps; it reduces integration work, not access, change-management or legal responsibility. Migration value must exceed new platform cost.

## Planning ROI / TCO and 7-card evidence

Synthetic: 600 equally accepted internal requests/month; manual 0.22h and governed scripts retain 0.07h. Seat/hosting/license inputs are budgets, not Windmill prices.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 600 tasks/month; $85/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual engineering support | 0.22 | 0 | 0 | 0 | 0 | 0 | 11220.00 |
| Governed self-host tools | 0.07 | 16 | 120 | 250 | 300 | 0 | 6330.00 |
| Managed tools platform | 0.07 | 6 | 72 | 500 | 300 | 450 | 5840.00 |
| Existing API-tool reuse | 0.09 | 10 | 96 | 150 | 250 | 0 | 6520.00 |

Crossover assumes fixed costs/equal quality. Add worker usage, seats, build/delivery rights, networks, backups, operations and reviews. Upstream performance claims were not reproduced.

[7-card evidence deck](r8-windmill-internal-platform.cards.en.html) · [Interactive learning page](r8-windmill-internal-platform.en.html) · [Sealed topic data](r8-windmill-internal-platform.report.json)

## Enterprise adoption checklist

- [ ] Confirm a script portal, not only connectors, is needed.
- [ ] Separate author, operator, instance operations and admin.
- [ ] Apply actual folder resource rules.
- [ ] Constrain production worker identity and egress.
- [ ] Review scripts, AI instructions and releases.
- [ ] Verify approval, idempotency and receipts.
- [ ] Review source-build, binary and hosting rights separately.
- [ ] Accept queue-DB restore and complete TCO.

**Public sources**:
- [Pinned Windmill README and build/delivery distinctions · fdc9c8f873a23dce679ec46536398e320dc3d36b](https://github.com/windmill-labs/windmill/blob/fdc9c8f873a23dce679ec46536398e320dc3d36b/README.md)
- [Windmill workspace and instance roles](https://www.windmill.dev/docs/core_concepts/roles_and_permissions)
- [Top-level folders, groups and permission inheritance](https://www.windmill.dev/docs/core_concepts/groups_and_folders)
- [Official self-host components and responsibilities](https://www.windmill.dev/docs/advanced/self_host)
- [Same-day v1.924.1 release evidence](https://github.com/windmill-labs/windmill/releases/tag/v1.924.1)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

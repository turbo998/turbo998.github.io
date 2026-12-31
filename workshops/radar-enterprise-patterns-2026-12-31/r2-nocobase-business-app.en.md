# NocoBase enterprise apps: versions, permissions, delivery rights and Power Apps selection FAQ

> English | [中文](r2-nocobase-business-app.md) · nocobase/nocobase · 2026-12-31 · Round 2
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate NocoBase for business apps on owned data and editable code. Reuse Power Apps when Dataverse and Power Platform governance already fit. The current default branch is v3 and its recent release is beta; do not combine v2 stability with v3 capabilities. NocoBase 3 has a custom license with additional conditions, not unqualified Apache permissions or blanket development-platform SaaS rights.

A procurement app can draft clauses, complete fields and explain exceptions while connecting requests, approvals, files and orders. Value comes from reusing application foundations with consistent record and field access, not replacing accountable approval. Accept coding-agent change authority separately from live business-agent access to records.

## Customer and architect Q&A

### Q1: How should I choose NocoBase, Appsmith, custom apps or Power Apps?

NocoBase is a business-application foundation for teams willing to own code, data models and deployment. Appsmith focuses on internal interfaces using widgets, datasources, queries and JavaScript; retain explicit backend permission contracts. Power Apps model-driven apps center on Dataverse tables, relationships, forms, views and roles, making existing platform reuse valuable. Custom React/API work fits distinctive UX but retains identity, approval, audit and operating costs. Start with master data, roles, release paths and rights, not feature counts.

### Q2: How do people, API keys, business agents and coding agents differ?

Identify people through the enterprise IdP and enforce operations, rows and fields at server/query boundaries. Current v3 docs distinguish personal keys capped by user rights and selected scopes, system keys with dedicated grants, and business agents inheriting the caller; humanOnly actions block keys and agents. Multiple roles can widen access, with restrictions setting ceilings; hidden menus do not revoke APIs. Coding agents run in connected development environments and need separate repository, test, data and release controls. Accept drafts, human approval, backend writes and receipts independently.

### Q3: Which version and licensing gates cannot be skipped?

This review pins v3 source 9fdd95ed…. The release API explicitly marks nocobase-v3-beta/2026-12-30.1 as prerelease; v2.2.67 is a different line. A default branch and web feature list are not production acceptance. The v3 custom license adds branding, public development-platform SaaS/PaaS and certain extension-distribution restrictions to Apache terms; commercial licensing is not unrestricted developer-platform resale. Delivering a customer business app differs from offering a public development platform. Have counsel review the exact text and contract. Windows development guidance requires WSL; no installation, migration or isolation test was run.

## Visual selection and integration

![Numbered enterprise responsibility flow](r2-nocobase-business-app.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Editable business apps and embedded agents?"}
 B -->|Yes| C["nocobase/nocobase + reviewed pilot"]
 B -->|No| D["Compare Appsmith / Power Apps model-driven / Custom React + API"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Business entry / People, organization, request"]
 N1["Identity-gateway / Sign-in, scope, connections"]
 N2["Application / Forms, records, flows, files"]
 N3["Server policy / Actions, rows, fields, ceilings"]
 N4["Business agent / Minimal data, draft, proposal"]
 N5["Approval-write / Version, operation key, receipt"]
 N6["Development / Code review, tests, release"]
 N7["Operations / Versions, rights, backups, TCO"]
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
| NocoBase 3 | Editable business apps and embedded agents | Data model, roles, plugins, release; medium-high | Own app, DB, versions and backups | Custom NocoBase terms and restrictions | Reuse foundation, retain operation/rights/version costs |
| Appsmith | Internal interfaces over databases/APIs | Widgets, queries, JS, backend access; medium | Cloud or self-host; retain app logic | Apache core; commercial features separate | Fast interface delivery is not complete domain governance |
| Power Apps model-driven | Dataverse data-dense business apps | Data, roles, connections, ALM; medium | Managed platform, retained environments/governance | Microsoft licensing and connectors | Compare existing platform/license reuse first |
| Custom React + API | Distinctive UI and domain contracts | Identity, flow, data, UI design; high | Full app support, tests, upgrades | Review libraries, models, data, services | Maximum flexibility, foundation work retained |

Fix version, permission semantics, delivery business model and master data first. A web feature list is not proof every feature exists in the chosen version/edition or has passed acceptance.

## Planning ROI / TCO and 7-card evidence

Synthetic: 800 equally accepted requests/month with identical access, approval and data quality. Manual work is 0.18h/item; NocoBase reuse retains 0.07h. License inputs below are planning placeholders, not edition prices; a free community license is not zero operations.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 800 tasks/month; $70/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual/disconnected forms | 0.18 | 0 | 0 | 0 | 0 | 0 | 10080.00 |
| NocoBase reuse scenario | 0.07 | 14 | 144 | 220 | 280 | 0 | 6240.00 |
| Managed business-platform scenario | 0.07 | 6 | 84 | 200 | 280 | 650 | 5960.00 |
| Custom full-stack scenario | 0.07 | 22 | 240 | 200 | 280 | 0 | 7340.00 |

Crossover assumes fixed costs and equal quality. Add migration, edition quote/support renewals, models, connectors, identity, backups and upgrades. Labor savings, access and migration remain unmeasured.

[7-card evidence deck](r2-nocobase-business-app.cards.en.html) · [Interactive learning page](r2-nocobase-business-app.en.html) · [Sealed topic data](r2-nocobase-business-app.report.json)

## Enterprise adoption checklist

- [ ] Pin v2/v3, release state and actual edition.
- [ ] Separate customer app delivery from a public development platform.
- [ ] Review custom rights, branding and extension restrictions.
- [ ] Accept people, personal/system keys and agents separately.
- [ ] Align server actions, rows, fields and restrictions.
- [ ] Do not automatically grant coding agents production data/release rights.
- [ ] Pass actual migration, restore and rollback drills.
- [ ] Compare models, identity, labor and complete equal-quality TCO.

**Public sources**:
- [Pinned NocoBase v3 README · 9fdd95ed5788da5684c374a077f277834639b907](https://github.com/nocobase/nocobase/blob/9fdd95ed5788da5684c374a077f277834639b907/README.md)
- [Pinned NocoBase 3 custom license](https://github.com/nocobase/nocobase/blob/9fdd95ed5788da5684c374a077f277834639b907/LICENSE.txt)
- [NocoBase v3 beta release · prerelease=true](https://github.com/nocobase/nocobase/releases/tag/nocobase-v3-beta/2026-12-30.1)
- [NocoBase unified server permission model](https://docs.nocobase.com/manual/foundation/roles-and-permissions/)
- [NocoBase business versus coding agents](https://docs.nocobase.com/manual/foundation/business-agents/)
- [Current edition boundaries, not measured TCO](https://www.nocobase.com/pricing/)
- [Appsmith official internal-app overview](https://docs.appsmith.com/)
- [Pinned Appsmith Apache project source · 49f658df9f80aadf0504e48ee978e02009bf69a7](https://github.com/appsmithorg/appsmith/blob/49f658df9f80aadf0504e48ee978e02009bf69a7/LICENSE)
- [Microsoft Learn · Power Apps model-driven applications](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-driven-app-overview)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

# Enterprise skill-library selection: turn a large catalog into a small accepted role-task pack

> Language: English | [中文](r17-skills-curation.faq.md) | [H5](r17-skills-curation.en.html) | [7-Card](r17-skills-curation.cards.en.html)

> anonymized_reported / synthetic · product_independently_reproduced=false · source_head: `c0e36876e87bf399b51a19adbfd9fb903f864b9d`

## 01 · Executive summary

A community catalog of installable coding-agent task guidance with discovery/comparison tooling such as AAS Core. The pinned source advertises 3,913+ skills: catalog scope, not verified enterprise procedures, quality scores or production support.

Potential value is less repeated curation for review, documentation and planning. The deliverable is a small role/stack/authority-matched task pack—not the entire catalog in an agent's context.

Upstream V23.1.0 describes catalog inspection, selection, stack validation and plan preview while apply/recovery remain experimental. Review plans/provenance before isolated trials; a read-only remote catalog does not make other agent tools or egress read-only.

## 02 · Customer and architect Q&A

### Q1: How should a customer select genuinely useful skills?

Choose by role tasks, not popular names—for example requiring change notes to include impact and recovery. Define inputs, outputs, prohibited actions, evidence and ownership, then check task fit, stack dependencies, tools and external services. Keep a small compared set to avoid conflicting guidance, duplicated context and unowned upgrades.

### Q2: How do catalogs, distribution tools and business workflows divide responsibility?

AAS assists content discovery/selection; tools such as Vercel Skills address distribution/host integration; internal Git catalogs retain enterprise adaptation, review and versions. Existing authorized workflows perform database updates, notifications and approvals. Instructions confer neither identity nor business authority, and installation does not establish identical host behavior.

### Q3: What is an enterprise adoption architecture?

Route role needs into curation records with exact sources, terms, hosts, dependencies, tools and egress. After independent review, version the task pack internally and test normal/missing/stale/out-of-scope inputs in synthetic repos/mock systems. Distribute to approved agents, whose execution still uses application identity/gateways/business-tool authority. Independent task acceptance owns outputs; upgrades, revocation, host changes and recovery need evidence.

### Q4: Why not write everything internally or use a managed platform?

Public catalogs help discover approaches but still require curation, adaptation, tests and updates. Proprietary rules, sensitive flows or expensive-to-change tasks may justify internal authoring. Evaluate managed platforms such as Copilot Studio for business connections, approvals and operations; a runtime does not automatically supply correct enterprise guidance. Combine discovery with small owned packs or managed workflows rather than choosing one for every layer.

### Q5: How should rights, trust and benefit be checked?

Upstream separates MIT original code, CC BY 4.0 original writing and third-party imported-skill terms; the MIT badge is insufficient. Retain per-item provenance/required attribution and avoid unclear-origin content. Inclusion, stars, installs and compatibility lists are not code assurance or task efficacy. Compare quality, review/rework, context/model usage and maintenance on matched tasks. No skills, Core runtime or models were executed here.

## 03 · Visual decision and architecture guide

```mermaid
flowchart TD
  A[Role task and acceptance contract] --> B{Main gap?}
  B -->|Discover task guidance| C[Review selected AAS candidates]
  B -->|Proprietary business rules| D[Author owned task pack]
  B -->|Managed business execution| E[Evaluate managed workflow platform]
  C --> F[Terms, source, stack and tool review]
  D --> F
  F --> G[Synthetic isolated task validation]
  G --> H[Controlled distribution]
  H --> I[Existing runtime and business authority]
  E --> I
```

```mermaid
flowchart TB
  R[Role needs and task contract] --> C[Catalog discovery and comparison]
  C --> S[Source, terms, host and dependency review]
  S --> P[Small versioned enterprise task pack]
  P --> T[Isolated synthetic task validation]
  T --> D[Controlled host distribution]
  D --> A[Approved agent runtime]
  A --> G[Identity, gateway and business-tool policy]
  G --> V[Independent task acceptance and audit]
  U[Updates, revocation and ownership] -.-> P
```

```mermaid
sequenceDiagram
  participant Team as Role owner
  participant Catalog as Catalog and curator
  participant Test as Isolated task checks
  participant Host as Approved host
  participant Review as Task reviewer
  Team->>Catalog: Inputs, outputs, constraints and owner
  Catalog->>Test: Reviewed pinned minimum pack
  Test-->>Team: Task evidence and unresolved limitations
  alt Pack and host accepted
    Team->>Host: Controlled distribution
    Host-->>Review: Output under existing business authority
  else Missing terms, scope or evidence
    Team-->>Catalog: Hold or replace candidate
  end
```

![sickn33/agentic-awesome-skills](r17-skills-curation.architecture.en.svg)

## 04 · Decision matrix

| Option / position | Use case | Integration | Operations | License | TCO |

|---|---|---|---|---|---|

| AAS catalog / Core: Guidance catalog, discovery and plan preview | Teams able to review/compare candidates | Per-item adaptation, host/tool checks; task-dependent | Catalog updates do not replace ownership; apply/recovery experimental | Original code MIT/writing CC BY 4.0; imported items separate | Curation, review, context, models and maintenance |

| Vercel Skills + owned Git pack: Distribution plus owned versioned curation | Multihost teams with a known small skill set | Pins, host paths and version restoration; moderate | Own content and execution acceptance | Review tool/content terms separately | Distribution, upgrades, adaptation and checks |

| Owned business runbooks: Owned task guidance and review process | Proprietary/sensitive high-value tasks | Author task contracts, versions and tests; moderate/high | Full content lifecycle and ownership | Separate enterprise rights/third-party dependencies | Expert effort, change maintenance and integration |

| Managed business workflows: Business execution/connections, e.g. Copilot Studio | Defined workflows needing managed connections/operations | Identity, data, actual features/terms and acceptance; organization-dependent | Some ownership managed; guidance/authority remain yours | Actual platform/connector/model/content terms | Verify actual usage/maintenance; catalogs are not runtime quotes |

## 05 · Synthetic economics and seven-card report

A unit is a reviewed role-task guidance revision, not an installation or production execution. These are assumed preparation/maintenance costs for a fixed pack scope; real quality, tool usage and platform quotes are unmeasured.

Assumptions: 8 units/month × 180 min/unit × $80.00/h. Manual baseline: $1,920.00/month. Setup amortization: 12 months.

| Synthetic path | Residual minutes/unit | Operations hours/month | Setup hours | Other assumed cost/month | Monthly TCO | Opportunity vs manual |

|---|---:|---:|---:|---:|---:|---:|

| Catalog-assisted curation (assumed) | 90 | 4 | 24 | $50.00 | $1,490.00 | $430.00 |

| Owned expert authoring (assumed) | 120 | 3 | 16 | $100.00 | $1,726.67 | $193.33 |

| Platform task adaptation (assumed) | 100 | 2 | 16 | $300.00 | $1,633.33 | $286.67 |

```text
TCO = volume * residual_minutes / 60 * labor_rate
    + operations_hours * labor_rate
    + setup_hours * labor_rate / amortization_months
    + other_assumed_monthly_costs
```

These are sensitivity inputs, not vendor comparisons established by measurement. Success rate, latency, confidence, actual quote and actual savings: null.

## 06 · Enterprise introduction checklist

- [ ] Define role-task inputs, outputs, prohibited actions, owners and evidence.

- [ ] Compare a small set; avoid unnecessary whole-catalog installation/conflicts.

- [ ] Review original code/writing, imported skills, scripts and asset terms separately.

- [ ] Pin provenance, dependencies, hosts, tools and egress.

- [ ] Test normal, missing, stale and out-of-scope inputs in synthetic workspaces.

- [ ] Separate installation/content instructions from business identity/authority.

- [ ] Retain upgrade, revocation, recovery and host-difference evidence.

- [ ] Compare accepted task quality/total maintenance cost, not catalog size as ROI.

## Sources and provenance

- [Pinned AAS README: catalog scope, Core preview, separate code/content/imported terms](https://github.com/sickn33/agentic-awesome-skills/blob/c0e36876e87bf399b51a19adbfd9fb903f864b9d/README.md)

- [Pinned Skills distribution source from this shift](https://github.com/vercel-labs/skills/blob/248fea646fa7fdc2ebee05b7c083550047bc884b/README.md)

- [Official managed agents/workflows scope; plan/features require project review](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)

[Sealed report](r17-skills-curation.report.json) · 2026-12-23T04:53:10.424+08:00

Original analysis, not a redistribution of upstream code, screenshots or benchmark datasets.

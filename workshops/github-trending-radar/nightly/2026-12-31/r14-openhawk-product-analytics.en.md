# OpenHawk enterprise product analytics FAQ: SDK compatibility is not complete PostHog replacement

> English | [中文](r14-openhawk-product-analytics.md) · every-app/openhawk · 2026-12-31 · Round 14
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Assess OpenHawk for supported events/replays/errors/basic queries when willing to operate the analytics chain in your Cloudflare account. Dependence on PostHog funnels/retention/experiments/flags/OpenTelemetry invalidates a blanket two-line migration assumption. Compare existing Application Insights diagnostics/usage capabilities before adding duplicate dashboards and sensitive-data copies.

Product/engineering teams correlate page interactions, frontend errors and session replays to investigate onboarding/usage/experience issues. Evaluate comparable diagnosis/data completeness/rework, not only event unit prices. Person identifiers/page contents/replays/source maps expand governance responsibilities.

## Customer and architect Q&A

### Q1: When should I choose OpenHawk, PostHog or Application Insights?

Inventory actual SDK versions/events/queries/charts/business features first. Pinned OpenHawk API docs exclude feature flags/experiments/cohorts/funnels/retention/logs/OpenTelemetry and do not implement every HogQL function; successful initialization is insufficient. PostHog has broader product/data scope but separate open source/ee/hosting rights. Application Insights is Azure Monitor APM with users/sessions/events/funnels/flows; server OTel and browser JavaScript SDK collection differ. Select by product-analysis gap and platform reuse, not assumed feature equality.

### Q2: How should its data and agent-analysis architecture fit enterprise systems?

Approved SDKs minimize/consent-gate capture. A Worker checks project identifiers, Pipelines writes the R2 lake, processors update application DB state, and queries/dashboards read it. Pinned architecture supports D1 or PlanetScale Postgres; EveryApp is the default identity/ingress route, not mandatory given standalone deployment docs. Governance owns projects/identity/roles/query-model budgets/retention; execution captures/processes/queries/replays. Agents read necessary authorized project aggregates, with separate access to sensitive details/replays; proposed changes still require review/release approval. Monitor capture/query/DB/object-storage quality.

### Q3: Why do account ownership, deletion buttons and upstream price tables still need acceptance?

Your Cloudflare account does not mean zero operations/compliance or immediate full deletion. Pinned API/maintenance docs distinguish event/replay deletion options and retained identifiers/some events/records; DB restoration may restore revoked/deleted state. Verify lifecycle across events/replays/identifiers/backups/post-restore cleanup rather than a vanished person card. README prices are source estimates for specified event/recording/error/storage assumptions, not measured quotes. Include queries/maintenance/copies/identity-platform costs. OpenHawk is MIT with notices; PostHog REST NOASSERTION plus pinned README MIT/ee exception is not blanket MIT.

## Visual selection and integration

![Numbered enterprise responsibility flow](r14-openhawk-product-analytics.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Supported event/replay/error analytics in your Cloudflare account?"}
 B -->|Yes| C["every-app/openhawk + reviewed pilot"]
 B -->|No| D["Compare PostHog open-source deployment / PostHog Cloud / Azure Monitor Application Insights"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Capture policy / Consent, minimization, event definitions"]
 N1["Application SDK / Approved events, errors, replays"]
 N2["Ingress Worker / Project identifiers and capture"]
 N3["Data processing / Pipelines, R2, application database"]
 N4["Analysis / Scoped SQL, dashboards, quality checks"]
 N5["Agent access / Current user, project, detail boundaries"]
 N6["Business loop / Human review, proposals, approval"]
 N7["Data operations / Retention, deletion, recovery, cost"]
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
| OpenHawk | Supported event/replay/error analytics in your Cloudflare account | Check features/SQL/migration beyond SDK capture | Own Worker/lake/DB/identity/upgrades | MIT/notices; cloud/DB terms separate | Missing funnels/retention/flags; do not assume advertised savings |
| PostHog open-source deployment | Broader product/data capabilities by actual edition | Reuse current features, but self-hosting needs skills | Own components/upgrades/data operations | Pinned README MIT/ee exception; API NOASSERTION | Compare equal-feature full operations, not only events |
| PostHog Cloud | Managed analytics/replays/broader product data | Less platform setup; verify data/identity/entitlements | Vendor operated; own capture/data governance | Verify commercial regions/retention/contracts | Quote actual event types/queries/retention/features |
| Azure Monitor Application Insights | APM/diagnostics/usage analysis in existing Azure monitoring | Separate server OTel and browser JS instrumentation | Managed platform; govern capture/data/queries/alerts | Verify current commercial ingestion/retention charges | Assess reuse, not assumed replay/feature equivalence |

SDK compatibility may ease instrumentation migration, not fill feature/SQL/identity/lifecycle gaps. Verify mandatory functions and deletion first, then compare full monthly cost.

## Planning ROI / TCO and 7-card evidence

Synthetic budget: 20 basic event/error-analysis deliveries monthly without unsupported mandatory features; automated paths retain 0.75 review hours. Amounts are not million-event quotes or README price coordinates.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 20 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual analysis of existing approved data | 3 | 0 | 0 | 0 | 0 | 0 | 4800.00 |
| Owned analytics-application scenario | 0.75 | 12 | 40 | 150 | 80 | 0 | 2656.67 |
| Managed product-analytics scenario | 0.75 | 4 | 24 | 350 | 80 | 0 | 2110.00 |
| Existing APM/analysis reuse scenario | 0.75 | 3 | 16 | 200 | 80 | 0 | 1826.67 |

Actual charges depend on event types/volume/replays/queries/retention/regions/DB/identity/deletion-recovery. A missing mandatory feature disqualifies a path regardless of budget. No actual analysis-quality/throughput measurements.

[7-card evidence deck](r14-openhawk-product-analytics.cards.en.html) · [Interactive learning page](r14-openhawk-product-analytics.en.html) · [Sealed topic data](r14-openhawk-product-analytics.report.json)

## Enterprise adoption checklist

- [ ] Inventory mandatory funnels/retention/experiments/flags/SDK versions.
- [ ] Test pinned API differences, not only two configuration lines.
- [ ] Reuse current analytics/APM and avoid unnecessary data copies.
- [ ] Separate public capture identifiers from private query/admin authorization.
- [ ] Own Cloudflare/DB/EveryApp-or-standalone identity responsibilities.
- [ ] Restrict agents to necessary project aggregates; authorize details/replays separately.
- [ ] Accept deletion/identifiers/backups/post-restore cleanup separately.
- [ ] Compare equal-function full TCO, not source estimates or unknown zero-priced contracts.

**Public sources**:
- [Pinned OpenHawk SDK coverage, deployment options and source-estimate boundaries](https://github.com/every-app/openhawk/blob/be3a3f675655b48e2fefb433c3f204dc9d810ecc/README.md)
- [Pinned unsupported PostHog features, query differences and deletion options](https://github.com/every-app/openhawk/blob/be3a3f675655b48e2fefb433c3f204dc9d810ecc/docs/api.md)
- [Pinned actual R2/Pipelines/database processing architecture](https://github.com/every-app/openhawk/blob/be3a3f675655b48e2fefb433c3f204dc9d810ecc/docs/architecture.md)
- [Pinned retained-data and database-recovery boundaries](https://github.com/every-app/openhawk/blob/be3a3f675655b48e2fefb433c3f204dc9d810ecc/docs/maintenance.md)
- [Pinned PostHog product scope and MIT/ee license exception](https://github.com/PostHog/posthog/blob/91bf421c3992a75773e7b2a5194978f76b57fa22/README.md)
- [Microsoft official Application Insights APM, usage and server/browser instrumentation boundaries; accessed 2027-01-01](https://learn.microsoft.com/en-us/azure/azure-monitor/app/app-insights-overview)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

> Verified on 2027-01-01 · Source-grounding confidence: Medium (current official documentation, not a runtime or model confidence score). All cost inputs are synthetic; confirm current pricing and features before commitments. [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)

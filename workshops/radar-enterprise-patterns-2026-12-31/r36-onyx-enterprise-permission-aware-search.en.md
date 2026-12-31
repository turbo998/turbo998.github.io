# Onyx enterprise search: connectors, source-permission sync and edition/procurement FAQ

> English | [中文](r36-onyx-enterprise-permission-aware-search.md) · onyx-dot-app/onyx · 2026-12-31 · Round 36
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate Onyx Standard and the relevant Enterprise features for cross-application search, cited answers and bounded agents. Lite is a lighter chat mode without the same document index. Review source-permission/group editions, contracts and current availability; README MIT badges or Cloud trial links are not complete delivery promises.

Use for employee search, support research, onboarding and cross-project discovery. Value is unified access and fewer app switches, while accepting citation support, freshness and authorization. External actions, web search and execution remain separate; finding internal content does not authorize business changes.

## Customer and architect Q&A

### Q1: How should I choose Standard, Lite, Community/Enterprise or Cloud?

Deployment mode and edition are separate axes: Standard includes indexing/background sync, while Lite is lightweight chat, not equivalent retrieval. Check Community/Enterprise separately; docs place source-permission sync, groups and multiple SSO in Enterprise/Cloud, not all free with MIT core. Pinned 2394452a… licenses ordinary code under MIT and ee code commercially. Current welcome temporarily closes Cloud sign-ups despite README trial links; do not promise instant access. Use current contracts, versions and acceptance, not old tutorials alone.

### Q2: How should sources, connector credentials, groups and retrieval rights connect?

Connector credentials determine ingest scope, Document Access determines readers and Connector Access determines managers. Public sources can expose service-account-readable private material organization-wide; another public connector indexing the same document can widen access. Use supported connector/auth/edition for source sync and validate content/identity/group mapping. Grants are additive; scoped Group Manager differs from organization-wide powers granted to group members. Chat-capable service accounts are not automatically search-authorized.

### Q3: What limits apply to freshness, pause/delete, edition changes and offline use?

Content refresh, rights sync and source pruning have separate schedules; Indexed does not prove real-time permissions. Docs describe minutes-to-one-hour rights propagation, not a measured SLA. Indexed content remains searchable during pause/failure. Connector deletion removes its unique documents, not every copy. Current connector/permission pages differ on CE visibility and warn about downgrade broadening, so HOLD expiry/downgrade until real regression, not assumptions. Self-hosting still needs model/embedding/tool/web-egress review. No Onyx/model ran.

## Visual selection and integration

![Numbered enterprise responsibility flow](r36-onyx-enterprise-permission-aware-search.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Owned chat/standard knowledge index?"}
 B -->|Yes| C["onyx-dot-app/onyx + reviewed pilot"]
 B -->|No| D["Compare Onyx Enterprise / Cloud / Self-hosted chat interface / Managed retrieval + owned app"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Sources / Content, identity, permissions"]
 N1["Connector / Scoped credentials, corpus, edition"]
 N2["Sync / Content, rights, groups, deletions"]
 N3["Index / Revisions, provenance, source copies"]
 N4["Entry / Login, groups, service accounts, filters"]
 N5["Retrieval-agent / Evidence, models, bounded tools"]
 N6["Acceptance / Citations, abstention, effect approval"]
 N7["Operations-procurement / Freshness, retention, edition, availability"]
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
| Onyx Standard Community | Owned chat/standard knowledge index | Connectors/models/stores/identity; high | Own index/sync/dependencies | MIT ordinary code; Enterprise exceptions | Source-right/group needs may require edition change |
| Onyx Enterprise / Cloud | Permission sync/org governance/support | Connector/identity/edition/contract | Owned/managed responsibility by contract | Enterprise/service rights | Confirm current Cloud availability first |
| Self-hosted chat interface | Multi-model chat/bounded knowledge tools | Source-right/sync gap review | App/model/file lifecycle | UI/plugin/model rights | Chat features do not replace search foundation |
| Managed retrieval + owned app | Owned app with managed search/knowledge | Source/API/identity/app; high | Managed index plus business/data duties | Cloud/connector/model terms | Less index operation; app/access acceptance remains |

Permission/deletion freshness matters alongside retrieval quality. Separate deployment mode, edition and actual Cloud availability to avoid an unsuitable build or purchase.

## Planning ROI / TCO and 7-card evidence

Synthetic: 3000 equally accepted knowledge tasks/month; manual 0.20h, assisted retains 0.08h. Ingestion/index/model/edition/support figures are budgets, not provider prices.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 3000 tasks/month; $100/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual search baseline | 0.2 | 0 | 0 | 0 | 0 | 0 | 60000.00 |
| Owned standard knowledge foundation | 0.08 | 32 | 264 | 750 | 1100 | 0 | 31250.00 |
| Enterprise-governed/supported scenario | 0.08 | 16 | 192 | 850 | 1100 | 1200 | 30350.00 |
| Existing managed-search reuse | 0.1 | 12 | 120 | 500 | 900 | 600 | 34200.00 |

Initial index, permission sync, pruning, connector failures and edition can dominate. Fixed budgets are not scaling prices; quality, revocation tails, concurrency and SLA are unmeasured.

[7-card evidence deck](r36-onyx-enterprise-permission-aware-search.cards.en.html) · [Interactive learning page](r36-onyx-enterprise-permission-aware-search.en.html) · [Sealed topic data](r36-onyx-enterprise-permission-aware-search.report.json)

## Enterprise adoption checklist

- [ ] Separate Standard/Lite from Community/Enterprise.
- [ ] Separate ingest credentials/readers/management.
- [ ] Verify connector/auth/edition permission-sync support.
- [ ] Accept content/rights/groups/deletion clocks/failures.
- [ ] Review public sources/copies/additive rights.
- [ ] HOLD and regress expiry/downgrade/doc contradictions.
- [ ] Confirm Cloud availability/mixed rights/support.
- [ ] Include index/sync/models in equal-quality TCO.

**Public sources**:
- [Pinned Onyx source · 2394452a696047b90366832ff437d616643e994a](https://github.com/onyx-dot-app/onyx/blob/2394452a696047b90366832ff437d616643e994a/README.md)
- [Pinned MIT/Enterprise license boundary](https://github.com/onyx-dot-app/onyx/blob/2394452a696047b90366832ff437d616643e994a/LICENSE)
- [Current editions and Cloud availability warning](https://docs.onyx.app/welcome)
- [Enterprise feature/permission-sync boundaries](https://docs.onyx.app/admins/getting_started/enterprise_edition)
- [Connector credentials/access, sync/prune and downgrade warning](https://docs.onyx.app/admins/connectors/overview)
- [Groups, service accounts and document access; compare edition statements](https://docs.onyx.app/admins/permissions/understanding_permissions)
- [Current deployment mode and lifecycle setup](https://docs.onyx.app/deployment/getting_started/quickstart)
- [Microsoft official managed retrieval comparison](https://learn.microsoft.com/en-us/azure/search/search-what-is-azure-search)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

> Verified on 2027-01-01 · Source-grounding confidence: Medium (current official documentation, not a runtime or model confidence score). All cost inputs are synthetic; confirm current pricing and features before commitments. [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)

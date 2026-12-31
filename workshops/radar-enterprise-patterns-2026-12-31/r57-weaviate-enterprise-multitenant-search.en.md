# Weaviate enterprise selection: tenant lifecycle, model egress and mixed licensing FAQ

> English | [中文](r57-weaviate-enterprise-multitenant-search.md) · weaviate/weaviate · 2026-12-31 · Round 57
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate object/vector storage, hybrid retrieval and optional model integration against adequate SQL/cloud search. Define tenant/access/model egress/retention before hosting. The pinned repository mixes BSD core with separately licensed enterprise code; do not assume all-BSD from history.

Use for multi-customer support, product/content search and metadata-aware candidates. Integrated embedding/rerank/generation still needs explicit egress/billing review. Validate real queries/access/citations/business outcomes. No Weaviate/data/tenant/TTL/recovery/model execution ran.

## Customer and architect Q&A

### Q1: How should hosting, existing databases and cloud search be chosen, including licensing?

Compare object/vector/hybrid/model integration with adequate PostgreSQL/Qdrant/Azure Search. Preserve API NOASSERTION; fixed LICENSE assigns BSD-3-Clause outside enterprise code and separate enterprise rights within, without assuming all features paid/free. Review model/cloud/support/client terms separately. Owned hosting adds identity/capacity/upgrades/recovery; README example and observed 1.41.3 are not the same version.

### Q2: How should vectorization, generation, tenants and roles form clear boundaries?

Import can vectorize via models or accept owned vectors; near-text/rerank/generation may call separate providers, so owned storage is not no egress. Bind authenticated actors to trusted tenants; multitenant shards still need correct tenant/role association. Auto-creation treats spelling/case variants as distinct tenants. Accept collection/tenant/object/backup/role rights independently; an unset grant is not an explicit deny across roles.

### Q3: Why are TTL, tenant states and recovery not one green status?

TTL is collection-scoped, not per-tenant, with per-object DATE expiry possible. Background deletion and optional query exclusion differ; aggregates may still include undeleted expired records. Review source revocation/cache/backups/copies separately. Current backups include active/inactive but skip offloaded tenants, subject to versions/backports. Restore is instance/collection, not one tenant; roles/users are not restored by default. 1.41 adds filesystem prerequisites, requiring real drills.

## Visual selection and integration

![Numbered enterprise responsibility flow](r57-weaviate-enterprise-multitenant-search.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Object/vector/model-integrated retrieval?"}
 B -->|Yes| C["weaviate/weaviate + reviewed pilot"]
 B -->|No| D["Compare Weaviate Cloud / Enterprise / Existing PostgreSQL / Qdrant / Azure AI Search / Foundry IQ"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Business entry / Actor and trusted tenant mapping"]
 N1["Ingestion / Revision, objects, vectors"]
 N2["Model path / Owned vectors or scoped embedding egress"]
 N3["Retrieval scope / Collection, tenant, object rights"]
 N4["Candidates / Hybrid, rerank, optional generation"]
 N5["Lifecycle / Expiry, query exclusion, deletion"]
 N6["Recovery / States, collections, identity configuration"]
 N7["Operations / Mixed licenses, models, capacity, billing"]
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
| Weaviate self-managed | Object/vector/model-integrated retrieval | Models/tenants/roles/lifecycle; medium-high | Cluster/storage/upgrades/backups | Pinned BSD core/separate enterprise license | Integration retains model-egress duties |
| Weaviate Cloud / Enterprise | Managed retrieval/contracted capabilities | Deployment/rights/models/recovery scope | Provider/application duties | Service/enterprise/model terms | Verify contracts/deployment, not generic labels |
| Existing PostgreSQL / Qdrant | Existing SQL/dedicated vector foundation | Compare query/model/tenant gaps | Reuse platform ownership | Per-project pinned/service rights | Avoid duplicate data/operations |
| Azure AI Search / Foundry IQ | Managed text/vector hybrid retrieval | Index/access/models/generation chain | Cloud search/business governance | Service/API/model terms | Compare existing cloud-search/org cost first |

Integrated models/tenants/lifecycle reduce glue while queries cross more data/cost boundaries. Define isolation/statistics/deletion/recoverability separately.

## Planning ROI / TCO and 7-card evidence

Synthetic: 3000 equally accepted support tasks/month; manual 0.20h, full RAG assistance 0.08h. Benefits are not solely the DB's; model/cloud/license values are budgets.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 3000 tasks/month; $100/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual lookup baseline | 0.2 | 0 | 0 | 0 | 0 | 0 | 60000.00 |
| Owned integrated-retrieval scenario | 0.08 | 28 | 240 | 800 | 1200 | 0 | 30800.00 |
| Managed/enterprise retrieval | 0.08 | 12 | 156 | 1100 | 1200 | 750 | 29550.00 |
| Existing SQL/search reuse | 0.11 | 10 | 96 | 500 | 950 | 300 | 36550.00 |

Tenant states/counts/vectorization/rerank/generation/replication/TTL/backups/review affect cost. Recall/throughput/availability/latency unmeasured.

[7-card evidence deck](r57-weaviate-enterprise-multitenant-search.cards.en.html) · [Interactive learning page](r57-weaviate-enterprise-multitenant-search.en.html) · [Sealed topic data](r57-weaviate-enterprise-multitenant-search.report.json)

## Enterprise adoption checklist

- [ ] Pin full licenses/deployment/feature rights.
- [ ] Do not turn API NOASSERTION into all-BSD.
- [ ] Review vectorize/rerank/generate egress/billing.
- [ ] Control actor/tenant IDs/auto-creation rights.
- [ ] Accept collection/tenant/object/role rights separately.
- [ ] Explain TTL/query exclusion/aggregate/deletion delay.
- [ ] Restore data/identity by actual version/state/scope.
- [ ] Compare equal queries/task quality/full-chain TCO.

**Public sources**:
- [Pinned Weaviate · 9ff0b0320f3c858d4808bb17749c5e0b95d86738](https://github.com/weaviate/weaviate/blob/9ff0b0320f3c858d4808bb17749c5e0b95d86738/README.md)
- [Fixed mixed BSD/enterprise license boundary](https://github.com/weaviate/weaviate/blob/9ff0b0320f3c858d4808bb17749c5e0b95d86738/LICENSE)
- [Tenant shards, automatic creation and availability states](https://docs.weaviate.io/weaviate/manage-collections/multi-tenancy)
- [Authentication-dependent roles and distinct resource permissions](https://docs.weaviate.io/weaviate/configuration/rbac)
- [TTL, query filtering, aggregates and deletion prerequisites](https://docs.weaviate.io/weaviate/manage-collections/time-to-live)
- [Versioned tenant backup coverage and restore scope](https://docs.weaviate.io/deploy/configuration/backups)
- [Microsoft official managed hybrid-search comparison](https://learn.microsoft.com/en-us/azure/search/hybrid-search-overview)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

> Verified on 2027-01-01 · Source-grounding confidence: Medium (current official documentation, not a runtime or model confidence score). All cost inputs are synthetic; confirm current pricing and features before commitments. [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)

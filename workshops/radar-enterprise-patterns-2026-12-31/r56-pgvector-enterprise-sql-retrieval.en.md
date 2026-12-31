# pgvector enterprise selection: SQL colocation, 1.0 upgrades and managed-version checks FAQ

> English | [中文](r56-pgvector-enterprise-sql-retrieval.md) · pgvector/pgvector · 2026-12-31 · Round 56
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate pgvector first where business data/tenant rules/team skills already use PostgreSQL. It stores/queries vectors, not every embedding or answer probability. Accept actual PostgreSQL/extension/index versions rather than transplanting old 0.8 assumptions into 1.0 or a managed instance.

Co-locate product/support content, business metadata and vectors, reusing joins/transactions/operations. Value is fewer copies/services and direct business linkage, not superiority at every scale. No extension/database/cloud/search/model test ran.

## Customer and architect Q&A

### Q1: How should I choose pgvector hosting, dedicated engines or cloud search?

Test pgvector on equal queries where SQL/data/DBA expertise exist. Compare dedicated engines for demonstrated retrieval/load/operating gaps. Azure PostgreSQL supports vector, but check actual versions/permissions/capacity/upgrade windows; compare existing Azure Search hybrid capabilities. Preserve API NOASSERTION and separately review the permissive PostgreSQL license, not MIT. Model/hosting terms remain separate.

### Q2: How should apps, vectors, SQL rights and source documents align?

Authenticate actors/derive scope, then ingest source IDs/revisions/content/pinned embedding metadata. Local records/vectors can share a transaction; external sources/model calls do not automatically join it. Verify actual DB roles/privileges/configured row policies: installing vector adds no tenant policy. Accept PostgreSQL owner/privileged-role semantics using real app roles, including pool identity context/deletion/recovery/revisions and separate model egress.

### Q3: What must be checked about 1.0, exact/approximate retrieval and managed upgrades?

Pinned changelog dates 1.0.0 December 8, 2026; README requires PostgreSQL 15+. Main also has 1.0.1 unreleased; an empty releases API is not no versions. 1.0 changes defaults, so test actual filtered/tenant queries/results/resources rather than repeating old tuning. Exactness concerns stored vectors/metric, not complete sources/correct answers. Validate approximate task quality. Query installed/available managed versions and rollback; tags do not establish cloud support or tested recovery.

## Visual selection and integration

![Numbered enterprise responsibility flow](r56-pgvector-enterprise-sql-retrieval.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need SQL data/vector colocation?"}
 B -->|Yes| C["pgvector/pgvector + reviewed pilot"]
 B -->|No| D["Compare Azure PostgreSQL + vector / Dedicated vector service / Azure AI Search / Foundry IQ"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Business entry / Actor and database role"]
 N1["Ingestion / Revision, content, allowed scope"]
 N2["Embedding / Pinned model/separate egress"]
 N3["PostgreSQL / Business rows, vectors, transactions"]
 N4["Query gate / Privileges, row policies, tenant context"]
 N5["Retrieval / Filters, exact/approximate candidates"]
 N6["Delivery / Sources, citations, answer quality"]
 N7["DB operations / Extension, indexes, capacity, recovery"]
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
| pgvector on owned PostgreSQL | SQL data/vector colocation | Extension/roles/models/query plans | Existing DBA plus vector-index capacity | Pinned PostgreSQL license; API unclassified | Less movement, not zero additional operation |
| Azure PostgreSQL + vector | Vector capabilities in managed SQL | Allowlist/per-database enablement/actual version | Cloud/application DB duties | Extension/model/Azure terms | Check upstream/managed versions separately |
| Dedicated vector service | Independent dedicated retrieval | New service/copies/sync | Separate platform/managed duties | Per-product core/enterprise terms | Prove feature/capacity gaps before separation |
| Azure AI Search / Foundry IQ | Managed text/vector/hybrid search | Indexes/access/generation chain | Search service/business governance | Service/API/model terms | Compare existing cloud-index total cost |

SQL colocation reduces systems but shares capacity/upgrades/recovery with business data. A dedicated service separates operations while adding copies/sync/access boundaries.

## Planning ROI / TCO and 7-card evidence

Synthetic: 3000 equally accepted support tasks/month; manual 0.20h, full assistance 0.08h. Full RAG labor benefit is not solely pgvector's; DB/model values are budgets.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 3000 tasks/month; $100/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual lookup baseline | 0.2 | 0 | 0 | 0 | 0 | 0 | 60000.00 |
| Existing SQL plus vectors | 0.08 | 18 | 168 | 500 | 1100 | 0 | 28800.00 |
| Managed SQL/vector scenario | 0.08 | 11 | 120 | 850 | 1100 | 400 | 28450.00 |
| Separate retrieval-platform scenario | 0.1 | 22 | 216 | 750 | 1000 | 300 | 36050.00 |

Estimate DB contention/filters/tenants/index maintenance/backups/embeddings/review. Recall/throughput/plans/latency unmeasured.

[7-card evidence deck](r56-pgvector-enterprise-sql-retrieval.cards.en.html) · [Interactive learning page](r56-pgvector-enterprise-sql-retrieval.en.html) · [Sealed topic data](r56-pgvector-enterprise-sql-retrieval.report.json)

## Enterprise adoption checklist

- [ ] Test adequate existing SQL on equal tasks.
- [ ] Record unclassified API/full-text license separately.
- [ ] Pin PostgreSQL/vector/index versions.
- [ ] Trust actor/DB role/tenant context.
- [ ] Test privileges/row policies with real app roles.
- [ ] Accept defaults/filters/candidates/task quality together.
- [ ] Separate revisions/deletion/model migration/external transactions.
- [ ] Close contention/recovery/full-chain cost.

**Public sources**:
- [Pinned pgvector · 2c3ccd4a2a7e22e1fb9a568340e5b15b32918665](https://github.com/pgvector/pgvector/blob/2c3ccd4a2a7e22e1fb9a568340e5b15b32918665/README.md)
- [Fixed full license, API NOASSERTION retained separately](https://github.com/pgvector/pgvector/blob/2c3ccd4a2a7e22e1fb9a568340e5b15b32918665/LICENSE)
- [1.0.0 date/default changes and 1.0.1 unreleased status](https://github.com/pgvector/pgvector/blob/2c3ccd4a2a7e22e1fb9a568340e5b15b32918665/CHANGELOG.md)
- [PostgreSQL official row-policy and role semantics](https://www.postgresql.org/docs/current/ddl-rowsecurity.html)
- [Microsoft official vector extension enablement](https://learn.microsoft.com/en-us/azure/postgresql/extensions/how-to-use-pgvector)
- [Microsoft official hybrid-search alternative](https://learn.microsoft.com/en-us/azure/search/hybrid-search-overview)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

> Verified on 2027-01-01 · Source-grounding confidence: Medium (current official documentation, not a runtime or model confidence score). All cost inputs are synthetic; confirm current pricing and features before commitments. [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)

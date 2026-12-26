# RAGFlow enterprise documents: parsing, citations, access and managed retrieval FAQ

> English | [中文](r4-ragflow-documents.md) · infiniflow/ragflow · 2026-12-26 · Round 4
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate RAGFlow for scans/layout/citation bottlenecks, Dify for application-flow composition and existing Azure AI Search for search/identity estates. Parsing, retrieval authorization, answers and business completion are separate acceptance layers, not uploads/citations/HTTP200 as production readiness.

Support/maintenance staff search table/scanned/versioned manuals for current instructions with original evidence. Reduce page search/wrong-version rework and improve qualified turnaround, not ingestion counts/output length. Provide authorized guidance; knowledge models do not automatically control devices/business writes.

## Customer and architect Q&A

### Q1: How should I choose RAGFlow, Dify, managed search and custom RAG?

Use representative docs/questions to locate parsing/chunk relationships/retrieval/application bottlenecks. RAGFlow emphasizes documents/chunks/retrieval/citations; Dify app composition. Reuse managed search/ACL/operations before copying knowledge estates. Custom RAG fits real domain/state gaps with ingestion/update/index/acceptance ownership. Compare equal data/access/answer quality, not all-file/unlimited-token claims.

### Q2: How should ingestion, retrieval and answers form an auditable architecture?

Confirm rights/classification/ACL provenance and preserve document/page/table IDs/versions/parsing errors. Keep provenance/visibility through chunks/indexes and propagate expiry/delete/revocation to caches/derived artifacts. Enterprise identities/APIs authorize retrieval; models receive minimal approved chunks. Cite versions and explicitly decline/escalate insufficient evidence. API docs require business-code checks after HTTP200; still-running is not completion. Clients handle pending/access/error/results. MCP/SDK service auth is not user document authorization.

### Q3: What document quality, API versions, storage and deployment boundaries matter?

Apache code excludes model/document rights. Current deployment has DB/multiple services; dependency health/container liveness/HTTP readiness differ and resource guidance is not capacity assurance. API migration changes parsing/settings/paths/business-auth responses; compatible labels do not validate old SDKs. Derived knowledge/citations retain version/access duties. Test scans/cross-page tables/wrong versions/no evidence/denied users, not vague recall claims. No RAGFlow/OCR/models ran, so vendor quality/latency/prices/ROI are unmeasured.

## Visual selection and integration

![Numbered enterprise responsibility flow](r4-ragflow-documents.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Document/retrieval/citation pipelines?"}
 B -->|Yes| C["infiniflow/ragflow + reviewed pilot"]
 B -->|No| D["Compare Dify / Azure AI Search / managed parsing / Custom RAG pipeline"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Enterprise documents / Rights, versions, classification, ACLs"]
 N1["Ingestion / Pages, tables, parsing, explicit failure"]
 N2["Knowledge index / Chunks, provenance, derivatives, updates"]
 N3["Identity/API / User access, purpose, limits"]
 N4["Authorized retrieval / Caches, revocation, evidence"]
 N5["Model answers / Minimal context, citations, refusal"]
 N6["Acceptance / Versions, sources, business codes, review"]
 N7["Operations / Readiness, failure, retention, cost, TCO"]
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
| RAGFlow | Document/retrieval/citation pipelines | Ingestion/engines/apps/access, medium–high | Own DB/index/resources/versions | Apache code; model/document terms separate | Prove parsing value on equal docs, not upload count |
| Dify | Knowledge apps/AI workflow collaboration | Models/knowledge/plugins/apps, medium | Cloud or owned services/versions | Modified Apache/tenant/frontend conditions | App efficiency with data/license ownership |
| Azure AI Search / managed parsing | Managed indexing/permission retrieval/document services | Sources/ACL sync/identity/apps, medium | Less runtime ownership; retain data/access | Commercial; check sources/features/regions | Separate parsing/index/storage/transfer costs |
| Custom RAG pipeline | Domain parsing/workflow control | Ingestion/index/retrieval/UI/updates, high | Own whole-chain code/state/observation | Specific library/model/document rights | More engineering for domain control/auditable behavior |

Parsing improves evidence but RAG value depends on permission freshness/retrieval/answer acceptance. Reuse the simplest platform and justify custom work with representative tasks; updates/failures must not silently become stale answers.

## Planning ROI / TCO and 7-card evidence

Synthetic teaching scenario: 1000 complex-document questions/month, manual baseline 0.1h/question with page/citation/access/version/failure checks. USD assumptions, not RAGFlow/Azure/model quotes; compare equal data/qualified answers.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 1000 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual document search baseline | 0.1 | 0 | 0 | 0 | 0 | 0 | 8000.00 |
| Controlled RAGFlow scenario | 0.035 | 14 | 90 | 300 | 400 | 0 | 5220.00 |
| Managed retrieval/parsing scenario | 0.035 | 5 | 40 | 600 | 400 | 200 | 4666.67 |
| Custom document RAG scenario | 0.035 | 18 | 140 | 300 | 400 | 0 | 5873.33 |

Add OCR errors/re-ingestion/index updates/tokens/ACL propagation/support. Generated answers are not all qualified; throughput/recall/ROI unmeasured.

[7-card evidence deck](r4-ragflow-documents.cards.en.html) · [Interactive learning page](r4-ragflow-documents.en.html) · [Sealed topic data](r4-ragflow-documents.report.json)

## Enterprise adoption checklist

- [ ] Locate parsing/chunk/retrieval/app gaps on representative docs.
- [ ] Preserve document/page/table IDs/versions/citations/ACL provenance.
- [ ] Authorize retrieval/caches and define revoke/delete propagation.
- [ ] Test scans/cross-page tables/wrong versions/no evidence/denied users.
- [ ] Separate HTTP/business codes/pending/results, never silent success.
- [ ] Pin SDK/API/parsing settings and verify migration.
- [ ] Check dependency health/liveness/readiness/state backup separately.
- [ ] Compare rework/updates/access sync/full TCO at equal quality.

**Public sources**:
- [Pinned RAGFlow README · 03efdff6e74dd460f9ddf7f9defcb1b4100a6167](https://github.com/infiniflow/ragflow/blob/03efdff6e74dd460f9ddf7f9defcb1b4100a6167/README.md)
- [Pinned HTTP/business result and API migration semantics](https://github.com/infiniflow/ragflow/blob/03efdff6e74dd460f9ddf7f9defcb1b4100a6167/docs/references/http_api_reference.md)
- [Pinned retrieval-testing guide](https://github.com/infiniflow/ragflow/blob/03efdff6e74dd460f9ddf7f9defcb1b4100a6167/docs/guides/dataset/retrieval_testing.md)
- [Current managed document-level permission boundaries](https://learn.microsoft.com/azure/search/search-document-level-access-overview)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

> Verified on 2026-12-27 · Source-grounding confidence: Medium (current official documentation, not a runtime or model confidence score). All cost inputs are synthetic; confirm current pricing and features before commitments. [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)

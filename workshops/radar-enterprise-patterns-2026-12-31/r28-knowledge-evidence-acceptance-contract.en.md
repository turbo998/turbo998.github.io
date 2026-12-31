# Knowledge-answer acceptance: cache, revocation, versions and evidence-delivery reference FAQ

> English | [中文](r28-knowledge-evidence-acceptance-contract.md) · infiniflow/ragflow · 2026-12-31 · Round 28
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Before a RAGFlow, Dify or managed-retrieval pilot, specify when documents may enter generation and when to HOLD or deny. An original local contract executes six synthetic fixtures for current access, revocation, unavailable authorization, stale index, deletion and stale citations. It is not a product adapter, identity system, model benchmark or platform-security certification.

Support acceptance must cover permission changes, manual revisions and unavailable authorities, not just one correct answer. Agreeing the contract reduces rework and ownership disputes, then validate candidates against real identity/corpus cases. Six fixtures check reference logic, not production coverage, error rates, quality or performance.

## Customer and architect Q&A

### Q1: Why define a contract instead of treating framework defaults as requirements?

RAGFlow Team sharing, Dify app keys/user mapping and Azure document permissions operate at different layers. Define authenticated actors, documents, scope, revision, revocation timing and unknown-state policy before mapping native features/connectors/adapters. The contract does not mandate remote authorization on every read: tokens/snapshots/caches need explicit freshness/revocation bounds. This reference rechecks a simulated authority on every access as one explainable policy, not a vendor default.

### Q2: What exactly did the six executed fixtures establish?

Each fixture warms a synthetic document cache. Current allowed/matching revision returns one candidate. Revocation and deletion deny with zero items; unavailable authorization and stale index HOLD; an old citation also HOLDs after reindexing. These zeros are actual fixture output counts, not imputed gaps. Each case makes two simulated authorization calls including warmup. There is no LLM, semantic retrieval, network, real ACL service or durable database; Map is test cache and the fixed principal stands in for externally authenticated identity.

### Q3: How should a reference fixture become real-product acceptance, and what remains?

Replace simulated authority/revisions with trusted enterprise identity/policy/source metadata and accept failures, timeouts, propagation and concurrent changes. Content must not authorize itself. Define checks before generation and final delivery, including acceptable point-in-time consistency and race windows. Real systems still need retrieval quality, citation support, user/tenant isolation, deletion/cache cleanup, retention and recovery tests. candidate_ready means only this reference boundary passed, not answer truth, permanent access or action approval. No cross-system atomicity is promised.

## Visual selection and integration

![Numbered enterprise responsibility flow](r28-knowledge-evidence-acceptance-contract.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Clarify delivery/unknown-state contract?"}
 B -->|Yes| C["infiniflow/ragflow + reviewed pilot"]
 B -->|No| D["Compare RAGFlow pilot / Dify app pilot / Managed retrieval pilot"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Request / Externally authenticated actor"]
 N1["Policy / Document, scope, current rights, revision"]
 N2["Decision / Explicit allow, deny or unknown"]
 N3["Index-cache / Compare candidate and authority revision"]
 N4["Evidence gate / Mismatch HOLD, denial returns nothing"]
 N5["Generation acceptance / Evaluate model and support"]
 N6["Delivery check / Revision, rights and race window"]
 N7["Real pilot / Timeouts, concurrency, deletion, operations"]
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
| Original local reference | Clarify delivery/unknown-state contract | Simulated authority/cache/revision; no vendor integration | Non-durable/offline/non-production | Original reference, not copied vendor code | Logic only, not performance/coverage |
| RAGFlow pilot | Document/chunk/knowledge acceptance | Pin team/source-right adapters | Sync/cleanup/index/dependencies | Core/model/component rights | Test real corpus/revocation tails |
| Dify app pilot | Knowledge app/user mapping/flow | Backend identity/app-key separation | Release/shared models/data governance | Version/plugin/product rights | App success is not source-ACL acceptance |
| Managed retrieval pilot | Managed index/document-right path | Source/API/delegated-identity review | Provider/business-gate responsibility | Service/model/preview terms | Managed operation retains contract duty |

This reference does not replace vendor testing; it makes acceptance questions explicit. Separate simulated authority, real identity, candidate evidence and accepted answers so a demo does not become release evidence.

## Planning ROI / TCO and 7-card evidence

Synthetic: 2000 equally accepted knowledge-support tasks/month; manual 0.20h, assisted retains 0.08h. Contract engineering/operations/model budgets are assumptions, not inferred from six fixtures or vendor prices.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 2000 tasks/month; $100/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual lookup baseline | 0.2 | 0 | 0 | 0 | 0 | 0 | 40000.00 |
| Owned evidence-contract scenario | 0.08 | 24 | 192 | 500 | 1000 | 0 | 21500.00 |
| Managed foundation plus gates | 0.08 | 12 | 144 | 700 | 1000 | 600 | 20700.00 |
| Existing authorization/search reuse | 0.1 | 10 | 96 | 300 | 800 | 300 | 23200.00 |

Authorization availability, cache consistency, concurrency, retention and real-corpus quality require production tests. Fixed model/runtime budgets are linear scenarios, not cost scaling or zero-incident guarantees.

[7-card evidence deck](r28-knowledge-evidence-acceptance-contract.cards.en.html) · [Interactive learning page](r28-knowledge-evidence-acceptance-contract.en.html) · [Sealed topic data](r28-knowledge-evidence-acceptance-contract.report.json)

## Enterprise adoption checklist

- [ ] Separate authentication from the reference principal.
- [ ] Bind current rights/revisions to a trusted authority.
- [ ] Define HOLD and notification for unknown states.
- [ ] Keep agreed authority/revision checks on cache hits.
- [ ] Accept source/index/citation/delivery consistency.
- [ ] Exercise real revocation/deletion/outages/concurrency.
- [ ] Validate citation support/abstention/quality separately.
- [ ] Do not extrapolate reference results to product quality/performance/certification.

**Public sources**:
- [Original local contract reference; synthetic-only](knowledge-boundary-lab.cjs)
- [Sealed actual six-fixture results and explicit limitations](knowledge-boundary-lab.report.json)
- [RAGFlow team/source-right distinction](https://ragflow.io/docs/guides/team/resource_sharing/resource_sharing_and_permissions)
- [RAGFlow sync/deletion lifecycle](https://ragflow.io/docs/add_data_source/overview_and_page_management)
- [Dify API identity responsibility](https://docs.dify.ai/en/api-reference/guides/end-user-identity)
- [Microsoft official source-specific document permissions](https://learn.microsoft.com/en-us/azure/search/search-document-level-access-overview)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

> Verified on 2027-01-01 · Source-grounding confidence: Medium (current official documentation, not a runtime or model confidence score). All cost inputs are synthetic; confirm current pricing and features before commitments. [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)

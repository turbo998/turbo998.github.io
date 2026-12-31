# LlamaIndex enterprise data paths: OSS framework, parsing platform and retention FAQ

> English | [中文](r30-llamaindex-data-framework-platform-boundaries.md) · run-llama/llama_index · 2026-12-31 · Round 30
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate LlamaIndex Framework for composing connectors, indexes, retrieval and agents in an existing Python/data team. Compare LlamaParse/local parsers separately for hard documents/extraction, and select managed indexing independently. The pinned README states a company focus shift toward document products, not that the available OSS framework is archived. Review products, SDKs and data lifecycles as separate layers.

Build grounded employee/support assistants over documents, databases and APIs, or extract candidate structured information from contracts/orders. Benefit depends on corpus quality and integration, not short indexing code or valid output schemas. Accept layout/fields/retrieval/rights before adding agents or premium parsing; extraction does not authorize payments or signatures.

## Customer and architect Q&A

### Q1: How should I choose Framework, LlamaParse, managed Index or existing search?

Framework is an MIT composition toolkit; pin core and integration packages separately. LlamaParse is an independent document platform, and Parse, Extract, Index and deployment products are not all covered by the main-repo license. The former LlamaCloud platform is now named LlamaParse, but SDK/API/deployment compatibility still matters. Reuse adequate parsing/managed search; compare Dify/RAGFlow for business canvases/knowledge operation. Select by documents, egress, rights, support and TCO, not brand-level feature assumptions.

### Q2: Which data and authorization boundaries must be explicit from source to agent?

Authenticate in the backend, determine allowed corpus and preserve IDs, revisions, source rights and provenance through ingestion. Parsing, embedding, reranking and generation may use different remote endpoints. Framework examples can use hosted defaults; local installation does not make the path local. Explicitly configure local services and audit dependencies/telemetry. Document/vector/index/chat stores and ingestion caches have different persistence duties. Cache hits or duplicate skipping do not prove authorization or source-deletion sync.

### Q3: What differs between parse cache, index retention, training policy and upgrades?

Official platform privacy docs describe a usual 48-hour Parse/Extract upload cache with opt-out/on-demand deletion, while indexed parsed content/vectors/metadata have separate longer retention. Default no-training does not exclude an administrator's optional data-sharing enrollment: check organization settings/contracts. Source deletion does not prove all indexes/caches/chat/backups are removed. Accept ingestion management, embedding config, storage and workflow package changes/recovery separately; do not mix framework versions, current docs and platform capabilities. No upload, platform/model execution or parsing benchmark score was adopted.

## Visual selection and integration

![Numbered enterprise responsibility flow](r30-llamaindex-data-framework-platform-boundaries.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need RAG/agent components in owned apps?"}
 B -->|Yes| C["run-llama/llama_index + reviewed pilot"]
 B -->|No| D["Compare LlamaParse document platform / Local parser plus owned retrieval / Existing managed search / workbench"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Sources / Documents, databases, APIs, source rights"]
 N1["Ingestion / IDs, revisions, scope, sync"]
 N2["Parse-extract / Local or explicitly approved platform"]
 N3["Knowledge / Docstore, vectors, index, cache"]
 N4["Query / Login, tenant, retrieval filters"]
 N5["Model-workflow / Tools, egress, review, budget"]
 N6["Acceptance / Fields, citations, business approval"]
 N7["Lifecycle / Retention, deletion, backup, upgrades"]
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
| LlamaIndex Framework | RAG/agent components in owned apps | Connectors/models/stores/UI/auth; high | Team owns app/dependency upgrades | Pinned MIT core; integrations/models separate | Control with full engineering duty |
| LlamaParse document platform | Managed parsing/extraction/indexing | Product/tier/SDK/data-path review | Provider and data/retention duties | Commercial platform/model/contract | Compare documents/rework, not API count |
| Local parser plus owned retrieval | Local processing/owned storage | Parser/model/search/auth; high | Own capacity/models/upgrades/support | Check component/model rights | Less remote dependence, more operation |
| Existing managed search / workbench | Reuse app/search/business workbench | Integrate actual parsing/business gaps | Reuse platform team/services | Product/connector/service terms | Include switching/retention costs |

Decide where content is parsed, embedded, stored and generated before selecting components. Self-hosted frameworks can call clouds, and hosted parsing retains enterprise authorization/retention duties.

## Planning ROI / TCO and 7-card evidence

Synthetic: 1800 equally accepted document-knowledge tasks/month; manual 0.25h, assisted retains 0.10h. Model/parsing/storage/commercial amounts are budgets, not provider prices.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 1800 tasks/month; $100/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual document baseline | 0.25 | 0 | 0 | 0 | 0 | 0 | 45000.00 |
| Owned component chain | 0.1 | 28 | 240 | 600 | 1200 | 0 | 24600.00 |
| Managed document capabilities | 0.1 | 12 | 144 | 700 | 1200 | 800 | 23100.00 |
| Existing parsing/search reuse | 0.13 | 10 | 96 | 300 | 900 | 400 | 26800.00 |

Initial/incremental pages, parsing tiers, rework, re-embedding, retention and field review can dominate. Fixed budgets are not scaling prices; quality, page latency and throughput are unmeasured.

[7-card evidence deck](r30-llamaindex-data-framework-platform-boundaries.cards.en.html) · [Interactive learning page](r30-llamaindex-data-framework-platform-boundaries.en.html) · [Sealed topic data](r30-llamaindex-data-framework-platform-boundaries.report.json)

## Enterprise adoption checklist

- [ ] Separate framework, Parse/Extract/Index and workflows.
- [ ] Pin core, integrations, models and SDKs.
- [ ] Preserve IDs, revisions, source rights and provenance.
- [ ] Review parsing/embedding/generation/log egress.
- [ ] Separate ingestion cache from rights/deletion.
- [ ] Review upload-cache/index/chat/backup retention.
- [ ] Verify organization data-sharing settings/contracts.
- [ ] Include parsing, rework, upgrades and equal-quality TCO.

**Public sources**:
- [Pinned LlamaIndex source · 84453fa82764fb8053e4ab9e32d68be486f1230d](https://github.com/run-llama/llama_index/blob/84453fa82764fb8053e4ab9e32d68be486f1230d/README.md)
- [Framework/product boundaries and hosted-default note](https://developers.llamaindex.ai/python/framework/)
- [Ingestion pipeline, cache and document management](https://developers.llamaindex.ai/python/framework/module_guides/loading/ingestion_pipeline/)
- [Storage component responsibility](https://developers.llamaindex.ai/python/framework/module_guides/storing/)
- [Explicit local-model/embedding configuration](https://developers.llamaindex.ai/python/framework/getting_started/starter_example_local/)
- [LlamaAgents/workflow deployment boundaries](https://developers.llamaindex.ai/python/llamaagents/overview/)
- [Parse product, tiers and versioned processing](https://developers.llamaindex.ai/llamaparse/parse/)
- [Official data privacy, opt-in and separate index retention](https://developers.llamaindex.ai/llamaparse/general/enterprise-readiness/data-privacy-security/)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

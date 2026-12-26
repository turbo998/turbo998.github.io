# GraphRAG enterprise cross-document knowledge: global themes, relationship evidence and RAG FAQ

> English | [中文](r10-graphrag-global-knowledge.md) · microsoft/graphrag · 2026-12-26 · Round 10
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate GraphRAG for themes/relations/trends across documents; use ordinary retrieval/RAG for precise facts/fields. It is an LLM transformation methodology/demo, not an officially supported managed Microsoft service. Adopt only when global-question value covers indexing/model/derived-data governance.

Product/support teams synthesize recurring themes across approved tickets/reports/manuals for architecture improvements. Reduce manual cross-source correlation/reading with traceable summaries, not generated relations as causality/access/customer facts. Verify themes against concrete records.

## Customer and architect Q&A

### Q1: How should I select GraphRAG, ordinary RAG, relational graphs and managed retrieval?

Separate entity/fact questions from corpus-wide themes. Docs describe local graph/chunk retrieval, more resource-intensive global reports, DRIFT investigation and basic-vector comparisons. Not universal superiority or a replacement for established business relations. Reuse managed knowledge first and justify extra graphs on representative global tasks.

### Q2: How should ingestion, derived graphs, queries and fact/access validation be separated?

Preserve source IDs/versions/citations/ACLs; extracted entities/relations/reports are derived evidence. Build by authorized scopes; mixed-access summaries are not public because one citation is public. Separate generation/query/output scopes and propagate update/delete/revoke to graphs/vectors/reports/caches with explicit delay/failure. Authorize caller/tenant/question type, use visible sources, verify outputs and independently approve writes/publication with redacted traces.

### Q3: What support, quality, indexing-cost and upgrade boundaries matter?

README calls it methodology/demo, not official Microsoft service, and MIT is not SLA. Defaults/prompts do not guarantee corpus quality; test citations/wrong relations/denied users. Count indexing/global-query models/resources, not answer tokens alone. Upgrades can migrate prompts/config/reindex and initialization may overwrite settings, so back up rather than copy production commands. Source pinned, v3.3.0 is not today's advance. No corpus indexing/GraphRAG/benchmark execution; quality/throughput/prices/ROI unknown.

## Visual selection and integration

![Numbered enterprise responsibility flow](r10-graphrag-global-knowledge.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Cross-source relationships/global-theme methodology?"}
 B -->|Yes| C["microsoft/graphrag + reviewed pilot"]
 B -->|No| D["Compare Basic/vector RAG / Existing business graph/data APIs / Managed knowledge retrieval"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Enterprise sources / Rights, IDs, versions, ACLs"]
 N1["Controlled indexing / Entities, relations, source evidence"]
 N2["Derived knowledge / Topic reports, vectors, access scopes"]
 N3["Update governance / Delete, revoke, caches, freshness"]
 N4["Identity/query routing / Local facts or global themes"]
 N5["Authorized retrieval / Graphs, reports, sources, minimal context"]
 N6["Fact/business review / Citations, relations, human approval"]
 N7["Observation/acceptance / Index cost, errors, retention, TCO"]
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
| GraphRAG | Cross-source relationships/global-theme methodology | Ingestion/models/derived indexes/apps, high | Own indexes/config/models/access/versions | MIT demo, not official hosted support | Global value must cover indexing/governance |
| Basic/vector RAG | Specific source/entity facts | Ingestion/index/models/access, medium | Reuse retrieval, retain updates/quality | Framework/data/model terms | Simple tasks first, human fallback for global questions |
| Existing business graph/data APIs | Existing business entities/actual relationships | Identity/domain data/queries, medium | Maintain domain models/rules | Database/service/data rights | No need for LLM-inferred existing business relations |
| Managed knowledge retrieval | Managed indexing/retrieval/knowledge connections | Sources/identity/ACLs/apps, medium | Less runtime, retain derived/fact review | Commercial; check features/regions/support | Not equivalent GraphRAG; compare actual tasks |

Graphs/reports extend analysis with index/access/wrong-relation duties. Verify real global needs and avoid graphs when local RAG/existing relations suffice. Govern derivatives like original sources.

## Planning ROI / TCO and 7-card evidence

Synthetic teaching scenario: 1000 cross-document queries/month at equal sources/access/summary quality, baseline 0.15h/question including citation/relation/update/error review. Basic RAG retains human global completion. Runtime/models include assumed indexing/query costs, not Microsoft/GraphRAG quotes.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 1000 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual cross-document summary baseline | 0.15 | 0 | 0 | 0 | 0 | 0 | 12000.00 |
| Controlled GraphRAG scenario | 0.07 | 18 | 120 | 400 | 1000 | 0 | 9240.00 |
| Basic RAG/human scenario | 0.1 | 10 | 60 | 200 | 400 | 0 | 9800.00 |
| Managed retrieval/human scenario | 0.1 | 5 | 32 | 500 | 400 | 200 | 9713.33 |

Add wrong relations/reindexing/ACL propagation/tokens/storage/support/refusals. Local tasks should not pay global complexity; no product/ROI measurements.

[7-card evidence deck](r10-graphrag-global-knowledge.cards.en.html) · [Interactive learning page](r10-graphrag-global-knowledge.en.html) · [Sealed topic data](r10-graphrag-global-knowledge.report.json)

## Enterprise adoption checklist

- [ ] Separate local facts/global themes; not graphs for every question.
- [ ] Carry IDs/versions/citations/ACLs through derivatives.
- [ ] Isolate mixed-access summaries across generation/query/output.
- [ ] Define update/delete/revoke/cache propagation/failure.
- [ ] Verify relations/themes against sources, not causality/approval rights.
- [ ] Back up/test prompt-config upgrades/reindexing.
- [ ] Distinguish demo code from official hosted SLA/support.
- [ ] Compare indexing/queries/human fallback/full TCO at equal quality.

**Public sources**:
- [Pinned GraphRAG methodology/support README · 9f837908c0cac04e3673f52db5f64800ac1cadb9](https://github.com/microsoft/graphrag/blob/9f837908c0cac04e3673f52db5f64800ac1cadb9/README.md)
- [Official local/global/DRIFT/basic question types](https://microsoft.github.io/graphrag/query/overview/)
- [Official indexing and derived artifacts](https://microsoft.github.io/graphrag/index/overview/)
- [Recent v3.3.0 source release, not today's advance](https://github.com/microsoft/graphrag/releases/tag/v3.3.0)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

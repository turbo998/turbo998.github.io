# LlamaIndex enterprise document agents: stores, access and LlamaParse FAQ

> English | [中文](r40-llamaindex-document-agent.md) · run-llama/llama_index · 2026-12-26 · Round 40
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate data connectors/index/retrieval/document agents-workflows; Haystack explicit pipelines, Dify-RAGFlow packaged apps and cloud parsing/search by layer. Stores/models/parsers/APIs/access differ; frameworks don't guarantee provenance/ACL/update-delete/fact acceptance.

Product/operations docs feed permissioned knowledge, agents retrieve/cite proposals and complex parsing/extraction is verified. Reduce lookup/rework with traceable errors, not vector/node counts; domain systems own official fields/writes.

## Customer and architect Q&A

### Q1: How should I choose LlamaIndex, Haystack, Dify/RAGFlow and cloud parsing?

LlamaIndex composes data/index/search/agents-workflows, Haystack pipelines, packaged apps less setup; LlamaParse is a separate platform, not free local MIT. Managed search reduces indexes, not all apps/access/agents. Select formats/scope/provenance/update-delete/ops before models, not demos/parser claims as accuracy.

### Q2: How should ingestion, stores, retrieval, agents and tools integrate?

Validate provenance/versions/purpose-ACL/parsing and scope chunks/embeddings/graphs/cache; don't unprotect/egress protected files. Identity/APIs reauthorize resources, minimize context/cite allowed versions. Govern all stores/objects/backups persistence/tenants/update-delete, not one store as synchronized lifecycle. Agent state/tools/approval differ, domain APIs receipt writes and expose gaps/failure.

### Q3: What memory demos, vector persistence, LlamaParse and rights boundaries matter?

README memory defaults need production stores/versions/backups. Docs separate stores, vectors don't restore all knowledge. Owned frameworks can call external models/embeddings/parsers, independently accept egress/quality. Hosted parser claims aren't document truth/ACL. MIT/framework-platform-model-connector terms differ. No ingestion/parsing/agents-models/quality-ROI execution.

## Visual selection and integration

![Numbered enterprise responsibility flow](r40-llamaindex-document-agent.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Data connectors/index/search/document agents?"}
 B -->|Yes| C["run-llama/llama_index + reviewed pilot"]
 B -->|No| D["Compare Haystack / Dify / RAGFlow / Cloud Parse / managed search"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Data / Provenance, versions, formats, ACL, protection"]
 N1["Parse/extract / Approved providers, fields, evidence"]
 N2["Stores / Docs, indexes, vectors, graphs, chats, backups"]
 N3["User/API / Identity, filters, minimum context"]
 N4["Retrieve/generate / Citations, facts, refusal"]
 N5["Agent/workflow / State, allowed tools, budget"]
 N6["Approval / Domain access, concurrency, receipts"]
 N7["Operations / Update-delete, retention, support, TCO"]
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
| LlamaIndex framework | Data connectors/index/search/document agents | Python/stores/models/APIs, medium–high | Own access/provenance/lifecycle/runtime | MIT framework; cloud/models/connectors separate | Flexible data paths versus engineering/ops |
| Haystack | Explicit retrieval-generation-agent pipelines | Components/data/stores/APIs, medium–high | Loops/access/indexes/telemetry | Apache core; enterprise separate | Controlled steps versus upkeep |
| Dify / RAGFlow | Packaged knowledge apps/workflows | Data/parsers/models/access/versions, medium | Knowledge scope/deployment/upgrades/receipts | Modified licenses/commercial conditions | Less setup, retained data/model/review costs |
| Cloud Parse / managed search | Hosted parsing/index-search | APIs/data/schemas/identity, medium | Less runtime, retain facts/ACL/apps | Commercial; verify formats/regions/retention | Count parser/stores/models/support/review |

Composable paths aren't synchronized stores/access/lifecycle. Start minimal permissioned paths, verify protection/parser-model egress/facts and compare format quality/full operations.

## Planning ROI / TCO and 7-card evidence

Synthetic teaching scenario: 800 document queries/month at equal data/access/versions/citations/refusal, baseline 0.15h/item with parsing/facts/delete-recovery/review. USD assumptions, not framework/parse/search quotes.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 800 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual document-query baseline | 0.15 | 0 | 0 | 0 | 0 | 0 | 9600.00 |
| Controlled LlamaIndex knowledge scenario | 0.07 | 14 | 80 | 300 | 500 | 0 | 6933.33 |
| Packaged knowledge-app scenario | 0.07 | 10 | 60 | 300 | 500 | 0 | 6480.00 |
| Managed parsing-search scenario | 0.07 | 5 | 40 | 450 | 500 | 350 | 6446.67 |

Add parser-answer errors/embeddings-indexes/protection-egress/tokens/backups/support. Vectors not full recovery; no runtime/ROI measurements.

[7-card evidence deck](r40-llamaindex-document-agent.cards.en.html) · [Interactive learning page](r40-llamaindex-document-agent.en.html) · [Sealed topic data](r40-llamaindex-document-agent.report.json)

## Enterprise adoption checklist

- [ ] Pin provenance/versions/ACL/purpose/protection/parser quality.
- [ ] Define all store/cache/backup lifecycles.
- [ ] Reauthorize resources, cite allowed versions.
- [ ] Don't unprotect or default-egress protected files.
- [ ] Review model/embedding/cloud-parser egress.
- [ ] Accept persistence/recovery/update-delete by store/version.
- [ ] Separate agent state/tools/approval/domain receipts.
- [ ] Compare parser errors/tokens/stores/review/TCO at equal quality.

**Public sources**:
- [Pinned LlamaIndex README · 84453fa82764fb8053e4ab9e32d68be486f1230d](https://github.com/run-llama/llama_index/blob/84453fa82764fb8053e4ab9e32d68be486f1230d/README.md)
- [Current RAG/Agent/Workflow application layers](https://developers.llamaindex.ai/python/framework/understanding/)
- [Current separate storage components and persistence behavior](https://developers.llamaindex.ai/python/framework/module_guides/storing/)
- [Current hosted Parse product; claims not independently tested](https://developers.llamaindex.ai/llamaparse/parse/)
- [Pinned MIT framework license](https://github.com/run-llama/llama_index/blob/84453fa82764fb8053e4ab9e32d68be486f1230d/LICENSE)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

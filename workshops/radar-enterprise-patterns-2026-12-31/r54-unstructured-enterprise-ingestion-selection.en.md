# Unstructured ingestion selection: core, Ingest, commercial APIs and provenance FAQ

> English | [中文](r54-unstructured-enterprise-ingestion-selection.md) · Unstructured-IO/unstructured · 2026-12-31 · Round 54
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate Unstructured for authorized documents to elements/cleaning/chunks before indexing. Separate core Python, Ingest connectors, Pipelines/API and Transform MCP: deployment/models/cost/operations differ. Compare real layouts/provenance needs with Docling/Azure services rather than deciding from vendor performance tables.

Use for mixed-format knowledge preparation/indexing/ETL. Reduce format-specific glue while retaining ownership of source/staging/destination/access/deletion. Vendor prototype positioning/commercial promotion neither prevents owned engineering nor proves faster/better client results. No documents/API/MCP/quality test ran.

## Customer and architect Q&A

### Q1: What do core, Ingest, managed Pipelines and Transform MCP solve?

Core partitions/cleans/chunks, not complete production identity/scheduling/incremental operations. Ingest connects enumeration/filter/download/process/optional embedding/upload, without every newer commercial feature. Review component/connector maintenance. Pipelines/API are commercial services; Transform MCP uploads/parses/extracts/polls, not local-only file processing. Core Apache-2.0 does not unify service/weight/system-dependency terms.

### Q2: How should enterprise ingestion preserve source rights, staging and citations?

Use scoped connectors with source IDs/revisions/rights/deletion signals. Downloads/uncompression/conversion create copies needing retention/cleanup across staging/attachments/logs/destinations. Preserve source elements/available pages/coordinates; cross-page chunks need more than one nominal page. Word pagination depends on stored metadata, so do not invent it. Embedding is another local/remote data path. Download authority is not every reader's access.

### Q3: What limits apply to strategies, character limits, original elements and comparisons?

Auto/fast/OCR/high-resolution routes differ in features/models, not guaranteed performance. Core element-based basic/by_title limits characters, not tokens; validate final contextualized embedding inputs. Original-element metadata can retain content/images/paths, so cleaning text is not all copies. Commercial/core scores from different corpora are not our equal-data tests; no scores/speedups are adopted. Distinguish empty/failed/unprocessed states.

## Visual selection and integration

![Numbered enterprise responsibility flow](r54-unstructured-enterprise-ingestion-selection.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Format-element partition/clean/chunk?"}
 B -->|Yes| C["Unstructured-IO/unstructured + reviewed pilot"]
 B -->|No| D["Compare Unstructured Ingest / Pipelines / API / Transform MCP / Docling / Azure document service"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Source / Scoped connector, revision, deletion"]
 N1["Ingestion / Enumerate, filter, download, stage"]
 N2["Partition / Local or explicitly authorized API"]
 N3["Element evidence / Text, tables, available provenance"]
 N4["Chunk boundary / Characters, tokens, context"]
 N5["Embedding egress / Model and data scope"]
 N6["Destination / Current rights and revision"]
 N7["Lifecycle / Errors, originals, copies, deletion"]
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
| Unstructured core library | Format-element partition/clean/chunk | Format dependencies/models/provenance/resources | Owned workers/production service | Pinned Apache-2.0; dependencies separate | Not a complete ETL/governance service |
| Unstructured Ingest | Connectors/ingestion composition | Source/filter/staging/embedding/upload | Connector maintenance/failure/cleanup | Review actual components/models/services | New commercial features are not automatic |
| Pipelines / API / Transform MCP | Commercial ingestion/per-file calls | Data/jobs/polling/cost contract | Provider service/enterprise lifecycle | Service/source/model terms | MCP convenience retains upload/billing duties |
| Docling / Azure document service | Local structure or managed OCR/document models | Equal corpus/downstream fidelity | Compare owned/managed responsibilities | Code/models/cloud separate | Select on business evidence, not vendor tables |

Elements support chunking/provenance, not complete semantics or automatic governance of copies/nested metadata/indexes. Prefer the simplest reusable path.

## Planning ROI / TCO and 7-card evidence

Synthetic: 2000 equally accepted documents/month; manual 0.24h, assisted 0.09h. Conversion/embedding/staging/commercial values are budgets, not page rates/results.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 2000 tasks/month; $100/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual document-ETL baseline | 0.24 | 0 | 0 | 0 | 0 | 0 | 48000.00 |
| Owned ingest-component scenario | 0.09 | 28 | 216 | 600 | 650 | 0 | 23850.00 |
| Commercial ingestion service | 0.09 | 12 | 144 | 900 | 650 | 650 | 22600.00 |
| Existing parser/connector reuse | 0.12 | 10 | 96 | 400 | 500 | 300 | 27000.00 |

Dependencies/scans/attachments/model choice/copy retention/reprocessing/page definitions affect cost. Quality/throughput/latency unmeasured.

[7-card evidence deck](r54-unstructured-enterprise-ingestion-selection.cards.en.html) · [Interactive learning page](r54-unstructured-enterprise-ingestion-selection.en.html) · [Sealed topic data](r54-unstructured-enterprise-ingestion-selection.report.json)

## Enterprise adoption checklist

- [ ] Separate core/Ingest/API/Pipelines/MCP surfaces.
- [ ] Close source access/revision/deletion/index ownership.
- [ ] Review format dependencies/model/service rights.
- [ ] Explain local/embedding/upload paths.
- [ ] Test elements/table meaning/missing pagination.
- [ ] Separate characters/tokens/context/originals.
- [ ] Clean staging/nested metadata/images/logs together.
- [ ] Use equal-corpus/quality comparison, not adopted vendor scores.

**Public sources**:
- [Pinned Unstructured · 548f9edad794c083fc880cb46112e17c0f55770d](https://github.com/Unstructured-IO/unstructured/blob/548f9edad794c083fc880cb46112e17c0f55770d/README.md)
- [Official core-library scope and commercial boundary](https://docs.unstructured.io/open-source/introduction/overview)
- [Ingest stages, local/remote processing and maintenance positioning](https://docs.unstructured.io/open-source/ingestion/overview)
- [Format-specific partitioning and pagination limits](https://docs.unstructured.io/open-source/core-functionality/partitioning)
- [Character chunk limits, cross-page chunks and original metadata](https://docs.unstructured.io/open-source/core-functionality/chunking)
- [Transform MCP is a commercial upload/processing workflow](https://docs.unstructured.io/transform/overview)
- [Pinned Docling alternative](https://github.com/docling-project/docling/blob/543dd3db7955d24830fad382de9ccba7e4dfa36c/README.md)
- [Microsoft official document-processing comparison](https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/overview?view=doc-intel-4.0.0)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

> Verified on 2027-01-01 · Source-grounding confidence: Medium (current official documentation, not a runtime or model confidence score). All cost inputs are synthetic; confirm current pricing and features before commitments. [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)

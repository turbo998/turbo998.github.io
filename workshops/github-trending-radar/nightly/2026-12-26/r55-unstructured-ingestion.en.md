# Unstructured enterprise ingestion: partitioning, character chunks and Transform FAQ

> English | [中文](r55-unstructured-ingestion.md) · unstructured-io/unstructured · 2026-12-26 · Round 55
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate modular partition-chunk/connectors; local models/hosted complex parsing/managed fields differ. Parsing/elements-chunks/models/connectors/cloud aren't facts-access from character-format strategies; accept egress/protection per path.

Docs become provenance-bearing elements/chunks for permissioned RAG/fields/review. Reduce cleanup/reingestion/unclear failures, not auto routing as correctness or extracted text as editable originals/authority.

## Customer and architect Q&A

### Q1: How should I choose open preprocessing, Docling, Transform/LlamaParse and cloud OCR?

Format-partition/element chunks and separate ingest suit owned deps-strategies-quality. Local structure/hosted parsing/managed fields differ. Open library isn't cloud models-connectors-support, reported accuracy isn't current benchmark. Select formats/tables/protection-scope/provenance/deployment-support.

### Q2: How do ingestion, partitioning, chunks, access and workflows integrate?

Validate source-version-purpose-ACL-protection/formats-size/isolated parsing, not extensions as trust. Partition then semantic chunks/oversize splits, validate fields-tables-citations and token budgets separately. Scope all derivatives/lifecycle, backend resource checks. Approve each cloud-model-connector-telemetry path and domain writes/receipts, explicit partial-failure ingestion.

### Q3: What type detection, strategies, telemetry, Transform and licenses matter?

Docs: extension fallback isn't safe format/content, PDF-image strategies/deps differ. Character limits/overlap need retrieval acceptance. README import-partition telemetry/nonempty false-0 opt-out before import, still review all egress. Apache not cloud-model-connectors. No install/parse/telemetry-cloud/accuracy-ROI execution.

## Visual selection and integration

![Numbered enterprise responsibility flow](r55-unstructured-ingestion.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Modular partition-chunk/batch ingest?"}
 B -->|Yes| C["unstructured-io/unstructured + reviewed pilot"]
 B -->|No| D["Compare Docling / Transform / LlamaParse / Managed OCR / document intelligence"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Data / Provenance, versions, ACL, protection, formats"]
 N1["Isolation / Size, deps, strategies, worker rights"]
 N2["Partition / Elements, tables, metadata, failures"]
 N3["Chunks / Characters, semantics, splits, token checks"]
 N4["Quality/citations / Fields, sources, review, partials"]
 N5["Knowledge / Access, embeddings-index-cache, lifecycle"]
 N6["Domain / Access, approval, receipts"]
 N7["Operations / Cloud-telemetry, rights, support, TCO"]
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
| Unstructured library / Ingest | Modular partition-chunk/batch ingest | Deps-strategies-files-connectors, medium–high | Own formats-quality-protection-telemetry | Apache library; models-ingest-services separate | Less preparation, retained runtime-quality |
| Docling | Local models-structure-OCR | Models-deps-formats-workers, medium–high | Prefetch-remote-MCP-field acceptance | MIT code; models-services separate | Local control versus model-ops |
| Transform / LlamaParse | Hosted complex parsing/models | APIs-data-schemas-identity, medium | Less model ops, retain facts-ACL | Commercial; check formats-regions-retention | Count parsing-stores-support-review |
| Managed OCR / document intelligence | Text-layout-field extraction | API versions-data-models-flows, medium | Less runtime, retain fields-access | Commercial; verify versions-formats-rights | Count usage-integration-validation-review |

Modularity reduces preparation, not truth/safety from types-strategies-chunks. Accept documents-tables-protection-tokens and separate egress, compare equal-quality/full cost.

## Planning ROI / TCO and 7-card evidence

Synthetic teaching scenario: 600 document tasks/month at equal formats-data-access-elements-fields, baseline 0.15h/item with tables-chunks-tokens-provenance-review. USD assumptions, not library-transform-cloud quotes.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 600 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual ingestion baseline | 0.15 | 0 | 0 | 0 | 0 | 0 | 7200.00 |
| Controlled modular-ingestion scenario | 0.07 | 12 | 70 | 250 | 300 | 0 | 5336.67 |
| Local model-parser scenario | 0.07 | 16 | 90 | 300 | 300 | 0 | 5840.00 |
| Managed parsing-ingestion scenario | 0.07 | 5 | 40 | 400 | 300 | 250 | 4976.67 |

Add partition-table-chunk errors/deps-models/ingest-index/protection-telemetry/support. Parse success not acceptance; no library/ROI measurements.

[7-card evidence deck](r55-unstructured-ingestion.cards.en.html) · [Interactive learning page](r55-unstructured-ingestion.en.html) · [Sealed topic data](r55-unstructured-ingestion.report.json)

## Enterprise adoption checklist

- [ ] Define sources-versions-ACL-protection/formats-size/isolation.
- [ ] Separate type detection/extension fallback/content validation.
- [ ] Accept strategies-deps-tables-fields on real cases.
- [ ] Chunks/characters-splits-overlap aren't token budgets.
- [ ] Preserve derivative access/update-delete.
- [ ] Verify pre-import opt-out/all model-cloud egress.
- [ ] Separate product-rights/domain approval-receipts.
- [ ] Compare ingestion errors-deps-review/TCO at equal quality.

**Public sources**:
- [Pinned Unstructured README · 7b0423ba1e2a395e6f35e81cbf1a0336ba82721e](https://github.com/unstructured-io/unstructured/blob/7b0423ba1e2a395e6f35e81cbf1a0336ba82721e/README.md)
- [Current type fallback/format-strategy/element partitioning](https://docs.unstructured.io/open-source/core-functionality/partitioning)
- [Current character limits/semantic chunks/overlap behavior](https://docs.unstructured.io/open-source/core-functionality/chunking)
- [Pinned Apache library license](https://github.com/unstructured-io/unstructured/blob/7b0423ba1e2a395e6f35e81cbf1a0336ba82721e/LICENSE.md)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

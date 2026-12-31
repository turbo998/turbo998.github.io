# MinerU enterprise document knowledge: layouts, citations and Docling/Unstructured/managed parsing selection FAQ

> English | [中文](r4-mineru-document-ingestion.md) · opendatalab/MinerU · 2026-12-31 · Round 4
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Compare MinerU, Docling, Unstructured and managed document analysis on the same authorized samples when complex PDFs/scans/tables block a knowledge base. Use adequate native parsing instead of sending every document to an expensive visual model. Current MinerU licensing supplements Apache 2.0 with additional terms, not plain Apache. Successful parsing does not establish access, citations or accepted RAG answers.

Support manuals, bid materials and operating policies need traceable knowledge. Common gaps are cross-page tables, scan reading order, exposed comments/notes and missing source pages. Accept traceable answers, manual correction, updates/deletion and cost per accepted document, not upstream academic scores.

## Customer and architect Q&A

### Q1: When should I choose MinerU, Docling, Unstructured or Azure Document Intelligence?

Assess MinerU's complex-document-to-Markdown/structured coverage. Its Flash/Basic/Standard/Advanced quality-cost tiers differ from execution backends; native Office documents use local Flash, while PDF/image quality needs select other paths. Docling supports unified processing/local execution, but MIT code does not make all model weights MIT. Unstructured offers multiformat partition/preprocessing components with format-specific dependencies, distinct from its commercial platform. Azure Document Intelligence Layout extracts text/tables/structure with less owned runtime, while retaining identity/data-contract/acceptance work. Define real document distributions and tolerable omissions before choosing; no universal accuracy ranking is claimed.

### Q2: How should document intake, parsing, citations and enterprise retrieval fit together?

Intake validates provenance/access/sensitivity/purpose and follows protection policy rather than removing safeguards. Preserve read-only originals/versions. Route parsing by format, quality and approved local/hosted data boundaries. Normalize document IDs/page-or-unit positions/table relationships/parser versions/explicit omissions, with targeted human review. Chunks/indexes inherit document access and retain update/deletion mappings. Query services apply current user rights before sending source-located excerpts to models. The control plane owns licensing/identity/data routes/retention; execution converts/OCRs/chunks/retrieves. Observe parse failures, structural gaps, citation errors and business-answer rework separately.

### Q3: Why do licensing, caches and comments/notes affect enterprise selection?

Pinned LICENSE.md at 60228aa… adds commercial thresholds/online attribution to Apache 2.0: consolidated users/affiliates above 100 million MAU or USD20 million monthly revenue must obtain a separate commercial license before continuing; third-party online services require prominent attribution. Legal review must consider the actual use/affiliate scope, not badges. Official docs warn Word exports can include comment text/authors, even resolved comments, and cached reads do not reparse. Decide whether comments/presenter notes/hidden content may be indexed, and refresh/delete after content or access changes. Office page units can differ across platforms; normalize units before TCO comparison. No parser or quality/speed reproduction was run. Version 4.5 is recent capability, not claimed as a December 31 launch.

## Visual selection and integration

![Numbered enterprise responsibility flow](r4-mineru-document-ingestion.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Complex documents, local parsing tiers, structured output?"}
 B -->|Yes| C["opendatalab/MinerU + reviewed pilot"]
 B -->|No| D["Compare Docling / Unstructured / Azure Document Intelligence"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Document intake / Origin, identity, sensitivity"]
 N1["Processing policy / Rights, license, local or hosted"]
 N2["Read-only originals / Document ID, version, retention"]
 N3["Tiered parsing / Format, quality, explicit omissions"]
 N4["Structured content / Source positions and tables"]
 N5["Governed index / Access, refresh and deletion"]
 N6["Cited answers / Current access and human review"]
 N7["Acceptance metrics / Corrections, gaps, unit cost"]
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
| MinerU | Complex documents, local parsing tiers, structured output | Medium–high format/quality/hardware/model setup | Own model caches/versions/resources/failures | Apache 2.0 plus commercial/attribution terms; review models | Count commercial terms/correction/full runtime cost |
| Docling | Unified conversion/local knowledge processing | Medium pipelines/models/sample adaptation | Own runtime/models/upgrades/quality regressions | MIT code; separate model licenses | Permissive code is not free models/operations |
| Unstructured | Multiformat partition/preprocessing components | Medium format dependencies/pipeline integration | Own library runtime/format dependencies | Root Apache-2.0; models/commercial platform separate | Compare format coverage/correction, not platform conflation |
| Azure Document Intelligence | Hosted text/table/document-structure analysis API | Medium API/identity/data/result mapping | Less parser operations; own acceptance/retries | Commercial; verify versions/regions/billing units | Compare normalized units and full business cost |

Parsers provide readable structure, not enterprise access, knowledge lifecycle or business answers. Spend on actual failure classes instead of the most expensive tier for every file; ownership control does not remove licensing/maintenance work.

## Planning ROI / TCO and 7-card evidence

Synthetic budget: 5,000 normalized processing units monthly at equal assumed quality with retained correction. Zero owned-license budget assumes an internal use not requiring a separate commercial license; unknown quotes are not zero. Fixed runtime/model budgets are not prices; volume adjusts labor only, not scaling/billing tiers.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 5000 tasks/month; $70/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual preparation baseline | 0.02 | 0 | 0 | 0 | 0 | 0 | 7000.00 |
| Owned complex-document scenario | 0.0065 | 12 | 64 | 350 | 200 | 0 | 4038.33 |
| Existing local-conversion scenario | 0.007 | 10 | 48 | 300 | 200 | 0 | 3930.00 |
| Managed document-analysis scenario | 0.0065 | 4 | 24 | 100 | 500 | 300 | 3595.00 |

When commercial thresholds apply, the actual quote and complete TCO are unknown; this zero-license scenario does not apply. Add document distributions/comment-note policy/corrections/retries/model downloads/storage/embedding/support; actual samples are required for customer ROI.

[7-card evidence deck](r4-mineru-document-ingestion.cards.en.html) · [Interactive learning page](r4-mineru-document-ingestion.en.html) · [Sealed topic data](r4-mineru-document-ingestion.report.json)

## Enterprise adoption checklist

- [ ] Sample actual scans/cross-page tables/reading order/native formats.
- [ ] Define accepted documents/citations, not advertised scores as acceptance.
- [ ] Review code supplements/model/data/commercial-service terms separately.
- [ ] Preserve controlled read-only originals/versions; do not bypass protection.
- [ ] Decide whether comments/authors/notes/hidden content may be indexed.
- [ ] Retain page/unit positions/chunk mappings with verifiable updates/deletion.
- [ ] Apply current query rights; caches/indexes must not retain revoked access.
- [ ] Normalize units and measure correction labor/full TCO; preserve unknowns.

**Public sources**:
- [Pinned MinerU README, 60228aa09f6cddd46949b95759aeeb2cb1ea2473](https://github.com/opendatalab/MinerU/blob/60228aa09f6cddd46949b95759aeeb2cb1ea2473/README.md)
- [Pinned MinerU license with commercial thresholds and online attribution](https://github.com/opendatalab/MinerU/blob/60228aa09f6cddd46949b95759aeeb2cb1ea2473/LICENSE.md)
- [Official tiers, native formats, comments and cache boundaries; accessed 2026-12-31](https://opendatalab.github.io/MinerU/usage/tiers/)
- [Pinned Docling README and model-license boundary](https://github.com/docling-project/docling/blob/543dd3db7955d24830fad382de9ccba7e4dfa36c/README.md)
- [Pinned Unstructured preprocessing library](https://github.com/Unstructured-IO/unstructured/blob/caf30c23e0050e0c4f73e28ff10aa6fe520dc47d/README.md)
- [Microsoft official Layout API and document units; accessed 2027-01-01](https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/prebuilt/layout?view=doc-intel-4.0.0)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

> Verified on 2027-01-01 · Source-grounding confidence: Medium (current official documentation, not a runtime or model confidence score). All cost inputs are synthetic; confirm current pricing and features before commitments. [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)

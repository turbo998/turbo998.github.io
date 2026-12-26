# Enterprise documents with MarkItDown and MinerU: conversion, OCR, fields and cloud parsing FAQ

> English | [中文](r11-document-conversion.md) · microsoft/markitdown · 2026-12-26 · Round 11
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Start with lightweight MarkItDown for authorized LLM/RAG intermediates, compare MinerU for complex PDFs/scans/tables/page-block provenance, and Azure extraction for fields/multimodality. These are not local Office editors or proof of OCR/field/access correctness. Select formats/deliverables/egress, not all files to cloud.

Enterprises prepare manuals/contracts/meeting/scanned content for knowledge or review with page/segment evidence. Reduce transcription/cleaning and field/table/re-ingestion errors, not Markdown length as quality. Preserve customer/protected-file access, not unauthorized public derivatives for convenience.

## Customer and architect Q&A

### Q1: How should lightweight conversion, complex parsing and cloud fields be selected?

MarkItDown targets analysis-oriented Markdown, not faithful Office layout/editing. MinerU targets complex PDFs/images/structured/page-block results, validated on real document shapes. Document Intelligence and Content Understanding differ by document fields versus varied multimodality. Official integration distinguishes offline/no domain fields, DI integration not exposing full fields, CU analyzer fields; integration gaps are not product absence.

### Q2: How should originals, derivatives, models and enterprise knowledge integrate?

Authorize users/teams/purpose/rights and preserve original versions/access. Route approved formats/backends and retain page/segment/table IDs/parser-model versions/failure with Markdown/JSON; scope retrieval/previews/caches/fields too. Optional OCR/caption/transcription/cloud can send content out, requiring route approval, not Python as all-local. Check fields against sources/domain rules before independent writes. Protected unreadable files remain intact and blocked, not unprotected substitutes.

### Q3: What quality, asynchronous-task, license and full-cost boundaries matter?

Async task creation is not completion; check states/errors/artifacts and representative scans/tables/formulas/hidden Office content. MinerU benchmarks are source-reported, not copied as local coordinates. Its modified Apache adds consolidated MAU/revenue thresholds and online attribution, unlike MIT. Cloud costs follow routed calls and permitted types; count retries/resources/field review. No parsing/uploads/models measured, so accuracy/latency/prices/ROI unknown.

## Visual selection and integration

![Numbered enterprise responsibility flow](r11-document-conversion.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Lightweight files to analysis Markdown?"}
 B -->|Yes| C["microsoft/markitdown + reviewed pilot"]
 B -->|No| D["Compare MinerU / Azure Document Intelligence / Azure Content Understanding"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Enterprise files / User, versions, rights, protection"]
 N1["Routing policy / Formats, minimal dependencies, egress approval"]
 N2["Conversion/parsing / Local structure, OCR, approved cloud"]
 N3["Task receipts / Pending, failure, retry, artifact checks"]
 N4["Derived knowledge / Pages, segments, tables, source/access"]
 N5["Field/retrieval review / Sources, schema, domain rules"]
 N6["Independent approval / Writes, publication, distribution"]
 N7["Observation/governance / Retention, access, quality, TCO"]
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
| MarkItDown | Lightweight files to analysis Markdown | Formats/dependencies/derivative policy, low–medium | Govern optional backends/OCR/model routes | MIT code; model/cloud/document terms separate | Low conversion work, not fidelity/field correctness |
| MinerU | Complex PDF/scanned/table parsing | Models/formats/provenance/task state, medium–high | Own resources/models/versions/quality | Modified Apache; scale/online attribution conditions | Prove parsing value on equal docs/citations |
| Azure Document Intelligence | Document layout/structured-field service | Identity/docs/models/domain rules, medium | Managed parsing; own routes/field review | Commercial API; integration not full product | Count calls/review/transfer/support |
| Azure Content Understanding | Documents/images/audio-video/analyzer fields | Modalities/analyzers/identity/egress, medium | Managed service; review inferred fields | Commercial; check types/features/regions | Cloud only approved types, retained usage/review |

Conversion/OCR/domain fields/faithful Office are different deliverables. Use minimal approved backends and justify complexity/cloud inference with representative docs/protection/full cost, not file counts/advertised scores.

## Planning ROI / TCO and 7-card evidence

Synthetic teaching scenario: 200 equally accepted document-content/access/structure/citation outputs/month, manual baseline 0.25h/file with sources/fields/privacy/failure/formats. USD assumptions, not Microsoft/MinerU/cloud quotes; faithful Office editing excluded.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 200 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual transcription/cleaning baseline | 0.25 | 0 | 0 | 0 | 0 | 0 | 4000.00 |
| Controlled MarkItDown scenario | 0.12 | 6 | 32 | 100 | 100 | 0 | 2813.33 |
| Controlled MinerU scenario | 0.1 | 10 | 60 | 250 | 100 | 0 | 3150.00 |
| Approved cloud-parsing scenario | 0.1 | 4 | 24 | 500 | 100 | 100 | 2780.00 |

Add table/OCR errors/reprocessing/tokens/derivative storage/licenses/support. Compare approved formats; no software/ROI measurements.

[7-card evidence deck](r11-document-conversion.cards.en.html) · [Interactive learning page](r11-document-conversion.en.html) · [Sealed topic data](r11-document-conversion.report.json)

## Enterprise adoption checklist

- [ ] Separate Markdown/OCR/fields/faithful Office deliverables.
- [ ] Preserve rights/versions/encryption/sensitivity protection.
- [ ] Minimally approve dependencies/models/cloud by format.
- [ ] Trace derivative pages/segments/tables/citations/access/retention.
- [ ] Check async states/errors/artifacts, not creation as completion.
- [ ] Verify scans/tables/formulas/hidden content/fields against sources.
- [ ] Review MIT/MinerU conditions/cloud/document terms separately.
- [ ] Compare retries/human/egress/full TCO at equal quality.

**Public sources**:
- [Pinned MarkItDown README · 3ad018d01cdd2227f8e0942c18b199df547503b5](https://github.com/microsoft/markitdown/blob/3ad018d01cdd2227f8e0942c18b199df547503b5/README.md)
- [Pinned MinerU README · 92a50636ee289d19e1403264b267628c5357d3ce](https://github.com/opendatalab/MinerU/blob/92a50636ee289d19e1403264b267628c5357d3ce/README.md)
- [Pinned MinerU additional license conditions](https://github.com/opendatalab/MinerU/blob/92a50636ee289d19e1403264b267628c5357d3ce/LICENSE.md)
- [Official MarkItDown backend/integration/egress and cost distinctions](https://learn.microsoft.com/azure/ai-services/content-understanding/integrations/markitdown)
- [Current document versus multimodal service positioning](https://learn.microsoft.com/azure/ai-services/document-intelligence/concept/choose-model-feature?view=doc-intel-4.0.0)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

> Verified on 2026-12-27 · Source-grounding confidence: Medium (current official documentation, not a runtime or model confidence score). All cost inputs are synthetic; confirm current pricing and features before commitments. [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)

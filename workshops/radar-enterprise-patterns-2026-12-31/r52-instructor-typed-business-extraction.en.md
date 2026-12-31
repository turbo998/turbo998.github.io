# Instructor business extraction: schema, partial previews, reasking and acceptance FAQ

> English | [中文](r52-instructor-typed-business-extraction.md) · 567-labs/instructor · 2026-12-31 · Round 52
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate Instructor for authorized text-to-typed-record extraction using schema/validation/reasking. Use native provider SDKs for simple single-provider needs, agent frameworks for tools/state and document services for OCR/layout. It does not validate every business fact or authorize enterprise-system writes.

Typed procurement/support records can reduce copying/format repair while preserving sources/missing values/units/revisions/review. A valid object from wrong/incomplete source material is not permission to order/update/approve. No Instructor/model/extraction/cloud analysis ran.

## Customer and architect Q&A

### Q1: How should Instructor, native output, agent frameworks and document services compose?

Instructor adds Pydantic parsing/validation/reasking/provider interfaces inside an app. Native schema SDKs may suffice; agent runtimes solve a different execution layer. For scans/tables, compare Document Intelligence OCR/layout/prebuilt/custom extraction before optional semantic normalization; a schema library is not an OCR platform. Separate MIT/model/cloud/dependency rights and use canonical 567-labs/instructor.

### Q2: Which checks belong outside the model before business writes?

Authorize/minimize source data before provider egress, then validate structure/range/required fields and separately verify sources/units/dates/master IDs/business rules. Review validator-context/judge egress and feedback resent during reasking; do not dump all request/raw-response fields into logs. Model IDs/amounts/approved fields are not identity/permission. Check real actor/revision/review/idempotent operation before writes, retaining unknowns rather than fabricated zero/empty values.

### Q3: Why separate partial streams, retries, deadlines and token budgets?

Incomplete snapshots can skip full original-model validation and retain missing required fields, so preview only. SDK transport retries differ from parsing/validation reasks; hooks do not count every HTTP request and limit multiplication is not measured calls. Between-attempt stops/numeric timeouts are not whole-operation deadlines; cancellation may not stop provider work/billing. token_budget controls validation retries, not in-flight request cost, requiring compatible usage and supported nonstreaming paths. Accept final objects/attempts/whole cost/time separately; unknown stays unknown.

## Visual selection and integration

![Numbered enterprise responsibility flow](r52-instructor-typed-business-extraction.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Schema-first extraction/validation/reasking?"}
 B -->|Yes| C["567-labs/instructor + reviewed pilot"]
 B -->|No| D["Compare Native provider structured output / PydanticAI / Agno runtime / Azure Document Intelligence"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Business source / Access, origin, units, revision"]
 N1["Preprocess / OCR/text and minimization"]
 N2["Schema request / Compatible provider and mode"]
 N3["Partial preview / No writes from incomplete fields"]
 N4["Full validation / Structure, required fields, reask"]
 N5["Business checks / Sources, master data, current rules"]
 N6["Approved delivery / Real identity, review, idempotent write"]
 N7["Evidence / Whole attempts, unknown usage, redacted logs"]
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
| Instructor in Python | Schema-first extraction/validation/reasking | Provider modes/validation/source checks | Application/models/retries/logs | Pinned MIT; provider/dependencies separate | Typed boundary, not a full agent platform |
| Native provider structured output | Direct schema requests to one provider | SDK/modes/parsing/business validation | Application/model lifecycle | Provider/API/model terms | Fewer layers for simple needs; still check facts |
| PydanticAI / Agno runtime | Tools/state/multi-step agents | Typed extraction plus execution governance | Runtime/state/tools/observability | Framework/hosting/models separate | Avoid overbuilding extraction-only needs |
| Azure Document Intelligence | OCR/layout/document field models | Files/API version/fields/postprocessing | Managed analysis/application governance | Chosen API/model/region terms | Can be upstream, not mutually exclusive |

Schemas/reasking reduce format work, not turn inference into factual proof. Retries add cost/wait; partial previews improve interaction without weakening final acceptance.

## Planning ROI / TCO and 7-card evidence

Synthetic: 3000 equally accepted record-curation tasks/month; manual 0.12h, assisted 0.04h. Model/OCR/runtime/review budgets are not prices or extraction results.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 3000 tasks/month; $100/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual curation baseline | 0.12 | 0 | 0 | 0 | 0 | 0 | 36000.00 |
| Typed-extraction integration | 0.04 | 14 | 120 | 180 | 800 | 0 | 15380.00 |
| Managed document/semantic composition | 0.04 | 9 | 96 | 650 | 800 | 350 | 15500.00 |
| Existing SDK/rule reuse | 0.06 | 8 | 72 | 120 | 600 | 0 | 20120.00 |

Layout/missing fields/reasks/SDK retries/OCR/review determine cost. Accuracy/tokens/quality/latency unmeasured.

[7-card evidence deck](r52-instructor-typed-business-extraction.cards.en.html) · [Interactive learning page](r52-instructor-typed-business-extraction.en.html) · [Sealed topic data](r52-instructor-typed-business-extraction.report.json)

## Enterprise adoption checklist

- [ ] Identify text/OCR/full-agent requirements.
- [ ] Pin library/SDK/provider/mode/model.
- [ ] Explain authorized source/error-feedback egress.
- [ ] Separate partial preview/final validation.
- [ ] Check sources/units/master data/business rules.
- [ ] Separate reasks/transport retries/deadline/token budget.
- [ ] Keep unknown fields/usage; redact raw logs.
- [ ] Retain identity/review/receipts for final writes.

**Public sources**:
- [Pinned canonical Instructor · b01fff4e01ecab2bdcea6ad24e795bc3f549b89d](https://github.com/567-labs/instructor/blob/b01fff4e01ecab2bdcea6ad24e795bc3f549b89d/README.md)
- [Official extraction scope, not executed results](https://python.useinstructor.com/)
- [Validation and reasking responsibilities](https://python.useinstructor.com/concepts/reask_validation/)
- [Partial snapshots and final validation boundary](https://python.useinstructor.com/concepts/partial/)
- [SDK requests, extraction attempts, timeout and token-budget scope](https://python.useinstructor.com/concepts/retrying/)
- [Provider mode/API compatibility](https://python.useinstructor.com/integrations/openai/)
- [Raw response and retained usage inspection](https://python.useinstructor.com/concepts/raw_response/)
- [Microsoft official OCR/layout/document extraction comparison](https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/overview?view=doc-intel-4.0.0)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

> Verified on 2027-01-01 · Source-grounding confidence: Medium (current official documentation, not a runtime or model confidence score). All cost inputs are synthetic; confirm current pricing and features before commitments. [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)

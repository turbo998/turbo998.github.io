# Quality-evidence acceptance: planned coverage, unknown billing, cache and version reference FAQ

> English | [中文](r49-quality-coverage-accounting-contract.md) · promptfoo/promptfoo · 2026-12-31 · Round 49
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Before adopting promptfoo/Opik/LangWatch, define reconciliation for planned cases/checks/failures/errors/version/cache/billing. This original offline contract executes ten synthetic ledgers and three malformed-input guards. It checks post-run ledger eligibility, not models/products/CI, business approval or pre-call spending control.

Ask what was planned, actually judged and billed before asking pass rate. A shared acceptance contract reduces measurement drift between tools. Ten fixtures use authored states/amounts, not model outputs/provider bills or measured coverage/accuracy/ROI.

## Customer and architect Q&A

### Q1: What does the contract add beyond a platform pass rate?

Trusted owners declare cases/required checks before reconciling records. The reference separates pass/fail/error/ungraded/skipped/stale/missing, rejects duplicates/empty plans and does not silently count unexpected checks. Explicit failure/known overspend rejects; incomplete/unknown data HOLDs; complete eligible fresh data is only READY_FOR_REVIEW. It does not validate representativeness/check truth/model honesty and is not a native promptfoo claim.

### Q2: What did the ten executed fixtures return?

One complete/known/fresh ledger is review-ready. Partial grading, all-ungraded, grader error, unknown cost, prohibited cached replay, stale contract and empty execution are seven HOLDs. Explicit failure/known overspend are two rejects. Empty/unknown total bills stay null; known subtotals are separate. Two old-contract checks are stale, not current passes. Three guards reject duplicate cases/checks/empty plans. Passing fixture assertions proves only this authored reference logic.

### Q3: How should a real adapter be accepted, and what remains?

Map real case IDs/check versions/completion/cache/billing via explicit adapters; tested output must not authorize its own pass. Require source receipts for judge errors/timeouts/partial runs/omissions. Unreported calls/costs cannot be discovered and cached fixture costs prove no new billing. Integer cents avoid decimal aggregation in this reference, not a general billing engine. Budget is post-hoc rejection; reservations/concurrency/cancellation/retries/persistence/final review remain unimplemented.

## Visual selection and integration

![Numbered enterprise responsibility flow](r49-quality-coverage-accounting-contract.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Clarify post-run coverage/ledger contract?"}
 B -->|Yes| C["promptfoo/promptfoo + reviewed pilot"]
 B -->|No| D["Compare promptfoo functional CI pilot / Opik / LangWatch pilot / Existing tests / managed evaluation"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Trusted plan / Cases, required checks, contract version"]
 N1["Real adapter / Result, cache and billing receipts"]
 N2["Structural checks / Explicit duplicate/unexpected errors"]
 N3["Coverage / Current, stale and missing checks"]
 N4["Billing / Known subtotal versus unknown total"]
 N5["Post-run decision / Failure rejects, incomplete HOLDs"]
 N6["Human review / Readiness is not approval"]
 N7["Production / Separate reservations, persistence, cancel"]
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
| Original local reference | Clarify post-run coverage/ledger contract | Synthetic records; no platform adapter | No network/store/models | Original, not copied upstream | Ten fixtures do not establish production quality |
| promptfoo functional CI pilot | Data-driven regression/reporting | Pin case/assertion/error mapping | Trusted CI/cache/models/judges | MIT/provider terms separate | Accept threshold and planned coverage separately |
| Opik / LangWatch pilot | Online quality/traces/experiments | Sampling/state/version/budget adapters | Observation stores/org workflow | Core/Enterprise/services separate | Partial judge output is not full coverage |
| Existing tests / managed evaluation | Existing tests/managed evaluation | Reuse checks/source receipts | Existing platform/business approval | Tool/model/cloud terms | Unify contract, not all platform internals |

Define sufficient evidence before choosing collection tools. Incomplete-ledger rejection supports explainable review, but this reference neither discovers every omission nor replaces model evaluation/production budgeting.

## Planning ROI / TCO and 7-card evidence

Synthetic production planning: 1200 equally accepted evidence reviews/month; manual 0.18h, assisted 0.08h. Budgets are unrelated to fixture runtime/ledger amounts and are not prices.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 1200 tasks/month; $100/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual evidence-review baseline | 0.18 | 0 | 0 | 0 | 0 | 0 | 21600.00 |
| Owned contract/adapter scenario | 0.08 | 16 | 168 | 180 | 650 | 0 | 13430.00 |
| Managed foundation plus reconciliation | 0.08 | 10 | 120 | 450 | 650 | 500 | 13200.00 |
| Existing CI/ledger reuse | 0.1 | 8 | 96 | 120 | 450 | 0 | 14170.00 |

Estimate real adapters/reconciliation/review/reservations/concurrency/persistence separately. Products/models/throughput/latency are unmeasured.

[7-card evidence deck](r49-quality-coverage-accounting-contract.cards.en.html) · [Interactive learning page](r49-quality-coverage-accounting-contract.en.html) · [Sealed topic data](r49-quality-coverage-accounting-contract.report.json)

## Enterprise adoption checklist

- [ ] Version nonempty trusted plans before results.
- [ ] Fail explicitly on duplicate/unexpected/invalid records.
- [ ] Separate pass/fail/error/ungraded/skip/missing.
- [ ] Do not treat stale/cache as current fresh evidence.
- [ ] Keep unknown totals null; label subtotals.
- [ ] Execute real adapters and independent reconciliation.
- [ ] Do not replace reservations/concurrency/cancel with post-hoc checks.
- [ ] Reference readiness is not approval/model quality.

**Public sources**:
- [Original offline coverage/accounting reference](quality-coverage-lab.cjs)
- [Sealed actual ten-fixture results and explicit scope](quality-coverage-lab.report.json)
- [promptfoo assertion scope and pass-rate limitations](https://www.promptfoo.dev/docs/configuration/expected-outputs/)
- [Functional CI planned coverage and baseline responsibilities](https://www.promptfoo.dev/docs/integrations/github-action/)
- [Cache/repeat distinction](https://www.promptfoo.dev/docs/configuration/caching/)
- [Opik online partial-budget and missing-state boundaries](https://www.comet.com/docs/opik/production/online-evaluation/rules)
- [LangWatch dataset/online/request evaluation surfaces](https://langwatch.ai/docs/evaluations/overview)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

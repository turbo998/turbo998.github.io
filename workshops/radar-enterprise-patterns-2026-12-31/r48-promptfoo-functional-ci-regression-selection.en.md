# promptfoo functional regression: green CI, assertion coverage, cache and egress FAQ

> English | [中文](r48-promptfoo-functional-ci-regression-selection.md) · promptfoo/promptfoo · 2026-12-31 · Round 48
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate promptfoo for repeatable CI of prompts/RAG contracts/model-API changes. Reuse existing tests for small field/format checks. It is testing, not runtime orchestration/auth/release approval. This is functional-regression architecture selection: no model, adversarial test, sharing or CI job ran, and no model scores are reported.

Use for assistant upgrades, RAG prompt changes and structured outputs. Business owners define acceptance on authorized equal inputs; platform teams pin config/versions and inspect failures/missing data. Reduce review overhead, but pass rate covers selected cases/checks, not universal accuracy/user value/availability.

## Customer and architect Q&A

### Q1: When choose promptfoo, existing unit tests or a full LLMOps platform?

Evaluate declarative CLI/library/CI for multiple prompts/providers, datasets and assisted checks. Reuse unit tests for small JSON contracts; compare LLMOps/Foundry for online traces, collaboration and governance. Pinned MIT does not grant model/provider/hosted/data rights. Pin project/action/npm versions separately rather than treating an older action-example version as latest.

### Q2: How should CI separate trusted configuration, data and credentials?

Review executable providers/assertions/test files before a trusted workflow accesses protected credentials. Map targets/judges/embeddings/reports/cache/log recipients for redacted data. The action does not automatically run a separate baseline; arrange equal inputs/checks/versioned outputs. Disable share/comments deliberately, but no-share/no-cache do not suppress provider calls/local results/logs. No workflow/comment/share/provider call was executed here.

### Q3: Which pass/repeat/cost/latency conclusions are easy to misread?

Put checks in actual tests/defaultTest.assert; docs warn root suite assert is not applied. Passing thresholds do not prove planned checks ran. Separate errors/ungraded/skips and verify planned/nonzero actual coverage. Full responses are cached; repeat indices differ but reruns may replay them, not fresh model trials. Post-response cost/latency checks neither cap total pre-call spend nor cancel slow calls; include concurrency/retries/judges/failures. Assisted scores are not business receipts.

## Visual selection and integration

![Numbered enterprise responsibility flow](r48-promptfoo-functional-ci-regression-selection.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Data-driven prompt/provider regression?"}
 B -->|Yes| C["promptfoo/promptfoo + reviewed pilot"]
 B -->|No| D["Compare Existing unit tests / CI / Existing LLMOps platform / Existing Foundry evaluation"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Business contract / Authorized cases and acceptance"]
 N1["Version baseline / Prompts, config, providers, checks"]
 N2["Trusted CI / Protected credentials and minimal rights"]
 N3["Execution / Target and separate judge egress"]
 N4["Result states / Pass, fail, error, ungraded"]
 N5["Coverage / Planned, actual, cached origin"]
 N6["Retention / Cache, logs, sharing audience"]
 N7["Release review / Comparable runs, cost, approval"]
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
| promptfoo CLI / library + CI | Data-driven prompt/provider regression | Trusted config/data/credentials/checks | CI/versions/cache/model calls | Pinned MIT; provider/data rights separate | Light testing is not production governance |
| Existing unit tests / CI | Fields/formats/explicit contracts | Reuse fixtures/release gates | Existing test/CI operations | Existing tool/dependency terms | Avoid a platform for a few deterministic checks |
| Existing LLMOps platform | Long-lived traces/datasets/review | Ingest/identity/data/evaluation | Observation stores/org operations | Core/commercial/model terms | Compose by responsibility without duplication |
| Existing Foundry evaluation | Existing cloud evaluation/observation | Project identity/egress/service scope | Cloud/application teams | Chosen cloud feature/region/model terms | Validate existing gaps before adding |

Testing reduces regression overhead, not the need for representative data/correct checks/trusted CI/hard budget controls/approval. Explain cache and assisted judging.

## Planning ROI / TCO and 7-card evidence

Synthetic: 1200 equally accepted regression-case reviews/month; manual 0.20h, CI-assisted retains 0.07h. Model/judge/CI budgets are not measured costs/prices.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 1200 tasks/month; $100/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual case-review baseline | 0.2 | 0 | 0 | 0 | 0 | 0 | 24000.00 |
| Lightweight CI regression | 0.07 | 14 | 144 | 180 | 650 | 0 | 11830.00 |
| Collaborative-platform regression | 0.07 | 10 | 120 | 400 | 650 | 600 | 12050.00 |
| Existing test-framework reuse | 0.1 | 9 | 96 | 120 | 450 | 0 | 14270.00 |

Matrix size/repeats/cache/judges/retries/calibration affect cost. No model/tool/performance test ran; synthetic savings do not establish quality.

[7-card evidence deck](r48-promptfoo-functional-ci-regression-selection.cards.en.html) · [Interactive learning page](r48-promptfoo-functional-ci-regression-selection.en.html) · [Sealed topic data](r48-promptfoo-functional-ci-regression-selection.report.json)

## Enterprise adoption checklist

- [ ] Define equal-acceptance cases/checks/baseline/owner.
- [ ] Trust config/executable extensions before credentials.
- [ ] Pin repository/action/package independently.
- [ ] Authorize target/judge/embedding/report audience.
- [ ] Report planned/actual checks and errors.
- [ ] Explain cache/repeat/fresh-call policy.
- [ ] Control sharing/comments/results/cache/logs separately.
- [ ] Budget/cancel before calls; post-hoc checks are not approval.

**Public sources**:
- [Pinned promptfoo source · bf22ee9a08e8c25be5e89d33b63a2e9792b49918](https://github.com/promptfoo/promptfoo/blob/bf22ee9a08e8c25be5e89d33b63a2e9792b49918/README.md)
- [Scope, local execution and provider calls](https://www.promptfoo.dev/docs/intro/)
- [Functional workflow and post-response cost/latency checks](https://www.promptfoo.dev/docs/getting-started/)
- [Assertions, coverage and pass-rate interpretation](https://www.promptfoo.dev/docs/configuration/expected-outputs/)
- [Trusted CI, separate baseline, no-share and comment controls](https://www.promptfoo.dev/docs/integrations/github-action/)
- [CLI controls and distinct data-retention options](https://www.promptfoo.dev/docs/usage/command-line/)
- [Response caching and repeated-call freshness](https://www.promptfoo.dev/docs/configuration/caching/)
- [Microsoft official Foundry comparison](https://learn.microsoft.com/en-us/azure/foundry/concepts/observability)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

> Verified on 2027-01-01 · Source-grounding confidence: Medium (current official documentation, not a runtime or model confidence score). All cost inputs are synthetic; confirm current pricing and features before commitments. [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)

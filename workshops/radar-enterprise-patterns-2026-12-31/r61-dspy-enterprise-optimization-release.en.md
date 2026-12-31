# DSPy enterprise selection: business metrics, held-out data, budgets and 3.5 migration FAQ

> English | [中文](r61-dspy-enterprise-optimization-release.md) · stanfordnlp/dspy · 2026-12-31 · Round 61
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate modular programs/prompt optimization for repeatable classification, extraction or RAG with authorized examples, credible metrics and budgets. Reuse stable prompts/regression when adequate. DSPy does not replace identity/tool governance/durability/independent release gates. This is application selection, not optimizer internals or executed model evaluation.

Use for versioned iteration instead of repeated manual prompt edits. Validate unseen business tasks, retained labor and full cost, not copied case studies. No DSPy, model, optimization, training or evaluation ran.

## Customer and architect Q&A

### Q1: How should DSPy, ordinary prompts/CI, agent frameworks and managed evaluation be selected?

Try DSPy for repeatable business metrics, multistage programs or model migration. Reuse simple prompts/CI when sufficient and keep independent evaluation gates. Agent runtimes solve execution/tools/state, not automatically supplied by optimization. Compare existing Foundry evaluation workflows. Separate MIT from student/reflection/judge models/data/services; unmeasured optimization promises no savings/accuracy.

### Q2: How should authorized data, metrics, reflection models and production artifacts connect?

Owners define acceptance/failures and separate training, selection-validation and final held-out purposes. Reflection receives examples/metric feedback; selection data is not independent final testing. Authorize each student/reflection/judge/embedding/metadata path and budget. Seal program/data/model/provider/metric/dependency versions and inspect saved examples before independent review/canary. Business writes still require trusted service approval.

### Q3: What must be revalidated for 3.5, compatibility, caches and budgets?

Pinned migration docs change default prompts/adapters/APIs even with identical signatures. Auto routing may choose Responses for OpenAI/Azure; verify Chat-only proxies, native/optional compatibility paths and no provider-failure backend switch. Accept adaptations/embedding/cache migration separately. Candidates/retries/format repair are distinct call sources; disabling one is not one-call proof. Preserve unknown cost, reconcile real receipts and distinguish site banners/releases/pinned docs.

## Visual selection and integration

![Numbered enterprise responsibility flow](r61-dspy-enterprise-optimization-release.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Modular metric-driven iteration?"}
 B -->|Yes| C["stanfordnlp/dspy + reviewed pilot"]
 B -->|No| D["Compare Existing prompts + CI / Existing agent runtime / Existing managed evaluation"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Business contract / Acceptance, failures, owner"]
 N1["Authorized data / Training, selection, held-out"]
 N2["Modular program / Pinned task, logic, models"]
 N3["Optimization / Student, reflection, judge egress"]
 N4["Evidence ledger / Calls, missing, cache, cost"]
 N5["Versioned artifact / Program, examples, metrics, dependencies"]
 N6["Independent release / Held-out cases and review"]
 N7["Production / Identity, tools, drift, rollback"]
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
| DSPy optimization workflow | Modular metric-driven iteration | Data/metrics/model paths/versions; high | Experiment budgets/artifacts/release | Pinned MIT; model/data/service rights | Optimization objective must fit business |
| Existing prompts + CI | Few stable prompts/explicit regression | Reuse cases/checks/release gates | Existing app/quality workflow | Tool/model/API terms | Do not add optimization without a need |
| Existing agent runtime | Tools/state/business execution | Compose by need, not wholesale replacement | Execution/approval/recovery/observation | Framework/hosting/model terms | Optimization does not solve runtime governance |
| Existing managed evaluation | Managed datasets/evaluation/observation | Reuse project identity/quality gates | Service/business-check ownership | Platform/model/data terms | Keep acceptance independent of optimization scores |

Managed optimization can support iteration while adding data/call/metric/release duties. Optimizing one metric does not improve every unmeasured business goal.

## Planning ROI / TCO and 7-card evidence

Synthetic: 3000 equally accepted tasks/month; manual 0.18h, full-app assistance 0.07h. Model/reflection/judge/maintenance values are budgets, not copied cases or unrun optimization results.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 3000 tasks/month; $100/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual business-work baseline | 0.18 | 0 | 0 | 0 | 0 | 0 | 54000.00 |
| Owned optimization/application | 0.07 | 26 | 240 | 450 | 1500 | 0 | 27550.00 |
| Managed model/evaluation composition | 0.07 | 14 | 168 | 750 | 1500 | 650 | 26700.00 |
| Existing prompt/CI reuse | 0.1 | 10 | 96 | 250 | 1000 | 250 | 33300.00 |

Labeling/reflection/judges/candidates/retries/format repair/cache misses/review affect cost. Quality/accuracy/tokens/savings/latency unmeasured.

[7-card evidence deck](r61-dspy-enterprise-optimization-release.cards.en.html) · [Interactive learning page](r61-dspy-enterprise-optimization-release.en.html) · [Sealed topic data](r61-dspy-enterprise-optimization-release.report.json)

## Enterprise adoption checklist

- [ ] Justify ongoing optimization over simple prompt maintenance.
- [ ] Define metrics/failures/business owner.
- [ ] Separate training/selection/held-out purposes.
- [ ] Authorize student/reflection/judge/embedding egress.
- [ ] Reaccept 3.5 defaults/API/compatibility modes.
- [ ] Record candidate/repair/retry/cache costs separately.
- [ ] Review saved examples/dependencies before independent release.
- [ ] Retain identity/approval/drift/rollback beyond scores.

**Public sources**:
- [Pinned DSPy · 5ba8e0d0872d00ed72242fee035034392b69fbeb](https://github.com/stanfordnlp/dspy/blob/5ba8e0d0872d00ed72242fee035034392b69fbeb/README.md)
- [Fixed 3.5 prompt/default/integration migration requirements](https://github.com/stanfordnlp/dspy/blob/5ba8e0d0872d00ed72242fee035034392b69fbeb/docs/docs/community/upgrading-to-3-5.md)
- [Fixed route, adaptation, cache, retry and unknown-cost contract](https://github.com/stanfordnlp/dspy/blob/5ba8e0d0872d00ed72242fee035034392b69fbeb/docs/docs/community/normalized-lm-api-migration.md)
- [Metric definition and input/label separation; no example scores adopted](https://dspy.ai/current/getting-started/metrics/)
- [Reflection egress and train/selection/held-out distinctions; no example scores adopted](https://dspy.ai/current/getting-started/gepa-optimization/)
- [Microsoft official managed observation/evaluation comparison](https://learn.microsoft.com/en-us/azure/foundry/concepts/observability)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

> Verified on 2027-01-01 · Source-grounding confidence: Medium (current official documentation, not a runtime or model confidence score). All cost inputs are synthetic; confirm current pricing and features before commitments. [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)

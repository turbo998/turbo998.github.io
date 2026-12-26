# Open Code Review enterprise CI: coverage evidence, credentials and review selection FAQ

> English | [中文](r27-open-code-review-ci.md) · alibaba/open-code-review · 2026-12-26 · Round 27
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate OCR for explicit file/rule/positioning AI review. Native owns model config; delegation uses host agent without the full native pipeline. Deterministic lint/tests first, AI comments evidence-backed candidates with separate merge/release/code-egress authority.

Pre-merge reviews produce locations/evidence/suggestions from allowed changes/context, reducing lookup/positioning work. Measure coverage/reproducible misses/false positives/rework, not comment/reflection counts; retain tests/code owners/approvals.

## Customer and architect Q&A

### Q1: How should I choose native OCR, host delegation, general agents and deterministic checks?

Reported file/bundle/rule engineering plus agent retrieval/position-reflection fits scoped CI. Native uses separate providers; delegation host analysis/position/report isn't the full native pipeline. Subscriptions aren't API credentials, retain mode-specific auth/quotas/costs. Lint/types/tests handle rules, AI semantic candidates; managed review still needs data/comment/merge scope.

### Q2: How should Git changes, models, context tools and comments integrate?

CI records exact base/head/files/exclusions/reviewed-failed status, never silently drops scope. Authorized diff/context access/exclusions/secrets cover full reads/search/MCP, not code instructions as authority. Bind candidates to changed lines/repro evidence, not positioning/reflection truth. Draft comments without merge rights; retain owners/checks. Resume exact revisions/rebuild changed scope and govern traces/cache/model egress.

### Q3: What workspace/full-file, egress and upstream-benchmark boundaries matter?

Workspace can include staged/unstaged/untracked, ranges/commits/full scan—choose explicitly, not private untracked egress. Full reads/search and mode-specific tools mean small diffs don't imply small disclosure. Apache isn't code/model rights; comments can leak. Upstream benchmark/scale isn't customer false/missed/position acceptance. Sealed +437, 24h unknown; no install/review/benchmark execution.

## Visual selection and integration

![Numbered enterprise responsibility flow](r27-open-code-review-ci.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Dedicated review pipeline/own model?"}
 B -->|Yes| C["alibaba/open-code-review + reviewed pilot"]
 B -->|No| D["Compare OCR host delegation / Deterministic lint / types / tests / Managed AI review"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Git changes / Exact base-head, mode, scope"]
 N1["Entry policy / Code authorization, exclusions, secrets"]
 N2["Deterministic engineering / Files, bundles, rules, coverage"]
 N3["Mode/models / Native or host delegation, credentials"]
 N4["Context tools / Needed reads/search/MCP scope"]
 N5["Review candidates / Changed lines, positions, reasons, reproduction"]
 N6["Independent approval / Drafts, checks, owners, merges"]
 N7["Operations / Failure, retention, false-misses, TCO"]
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
| OCR native | Dedicated review pipeline/own model | Providers/rules/tools/CI, medium | Own coverage/positions/context/runtime | Apache tool; model/code rights separate | Specialized engineering versus usage/review/upkeep |
| OCR host delegation | Host review with OCR scope/rules | Host models/permissions/CLI, medium | Not full native pipeline, retained host quotas | Tool/host subscription/code terms | No extra OCR key isn't no auth/cost |
| Deterministic lint / types / tests | Rules/reproducible behavior | Existing tools/rules/CI, low–medium | Direct failures/baseline upkeep | Tool/dependency terms | Retain first, don't replace with opinions |
| Managed AI review | Managed change review/platform integration | Accounts/access/code scope/rules, medium | Less runtime, retain comment/merge authority | Commercial; check code/model retention | Count subscription/triage/support/review |

Dedicated engineering clarifies scope/positions, not defect truth. Retain deterministic checks, scope code egress/mode keys and approve comments/merges independently; upstream benchmarks/reflection aren't customer proof.

## Planning ROI / TCO and 7-card evidence

Synthetic teaching scenario: 300 changes/month at equal revisions/files/repro issues/review acceptance, baseline 0.25h/item with false positives/coverage/position/approval checks. USD assumptions, not OCR/host/model quotes.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 300 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual code-review baseline | 0.25 | 0 | 0 | 0 | 0 | 0 | 6000.00 |
| OCR native scenario | 0.12 | 8 | 50 | 150 | 400 | 0 | 4403.33 |
| Host-delegated review scenario | 0.12 | 8 | 40 | 150 | 400 | 200 | 4536.67 |
| Managed AI-review scenario | 0.12 | 4 | 30 | 250 | 400 | 300 | 4350.00 |

Add missed-false alarms/full context/tokens/CI/comment retention/support. Comment counts aren't benefits; no review/ROI measurements.

[7-card evidence deck](r27-open-code-review-ci.cards.en.html) · [Interactive learning page](r27-open-code-review-ci.en.html) · [Sealed topic data](r27-open-code-review-ci.report.json)

## Enterprise adoption checklist

- [ ] Pin mode/revisions/files/exclusion reasons.
- [ ] Retain deterministic checks/code owners.
- [ ] Separate native keys/host subscription/tool rights.
- [ ] Full reads/search/MCP obey exclusions/egress approval.
- [ ] Expose reviewed/failed/unreviewed files.
- [ ] Bind changed lines/repro reasons; reflection not truth.
- [ ] Approve/receipt drafts/merge-release independently.
- [ ] Compare false-misses/tokens/triage/TCO at equal coverage.

**Public sources**:
- [Pinned OCR README · 428089487c36fb6a6212076958ef53b389d25ff9](https://github.com/alibaba/open-code-review/blob/428089487c36fb6a6212076958ef53b389d25ff9/README.md)
- [Pinned Apache source license](https://github.com/alibaba/open-code-review/blob/428089487c36fb6a6212076958ef53b389d25ff9/LICENSE)
- [Official website; documentation route retrieval failed, no extra capability claim](https://open-codereview.ai)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

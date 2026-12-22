# Open Code Review: add review evidence without turning comments into merge authority

> Language: English | [中文](r2-code-review.faq.md) | [H5](r2-code-review.en.html) | [7-Card](r2-code-review.cards.en.html)

> anonymized_reported / synthetic · product_independently_reproduced=false · source_head: `b4f617a60f22ba6f158e41b7a3884681cac18ce0`

## 01 · Executive summary

A CLI that reads Git changes, organizes context with rules and produces structured model-assisted review findings. Its hybrid design separates deterministic steps such as file selection from model judgment; that does not mean every defect will be found.

Choose the mode first: native mode calls OCR-configured models; delegation mode delegates analysis to an existing host agent. Not needing a separate OCR API key does not remove host authentication or usage limits, and does not mean the complete native pipeline ran.

Start with nonblocking advice in low-risk repositories. Evaluate Copilot review first for rapid coverage in existing GitHub workflows. Self-management is easier to justify when review rules, model hosting or deployment placement genuinely differ.

## 02 · Customer and architect Q&A

### Q1: Which business bottleneck does it address, and what remains?

It can organize changes and potential issues before human review, reducing preparation from a blank slate. Comment count is not value: false positives, duplicates and incorrect locations add work. Model advice does not replace tests, type checking, static analysis, code-owner review or business acceptance, and is not authority to merge or deploy.

### Q2: How should a pipeline prevent old findings from authorizing new code?

Carry full base/head revisions in the PR event. An isolated runner checks out that revision with bounded model egress and repository-token permissions. Bind findings to repository, base, head, path and line range. Re-read the live head before posting; changed code requires discarding or rerunning the result, not marking an old conclusion current. Keep output advisory while branch protection, deterministic checks and authorized humans govern merging.

### Q3: Why should native and delegation results not share one cost or quality label?

Native provider configuration, context and specialized pipeline differ from the host agent's authentication, model and tool permissions. Delegation uses CLI/skill selection, rules and process guidance while the host performs analysis. A subscription session is not a general API credential, and spare subscription capacity is not proof of zero cost. Record mode, model, source revision, scope and billing owner so changes are not incorrectly attributed to the tool instead of the model or budget.

### Q4: How should we compare open review tools, Copilot review and CodeQL?

Open Code Review and PR-Agent are self-managed generative PR-review candidates requiring ownership of runtimes, model routing, rules and posting permissions. Copilot review aligns with managed GitHub collaboration but still needs organization-policy, runner and usage checks. CodeQL is database/query-based static analysis, not another chat reviewer; it complements AI review. The old qodo-ai/pr-agent entry resolved to The-PR-Agent/pr-agent, whose current description explicitly distinguishes it from Qodo's free tier; the observed API license is MIT, not an inherited historical assumption.

### Q5: How can business acceptance avoid attractive but meaningless scores?

Use sanitized, licensed changes not leaked into prompts. Have qualified reviewers independently label actionable findings, false positives, misses, location accuracy and review minutes. Adjudicate disagreements rather than treating the tool's own reflection as an independent judge. Also verify that untrusted PR content cannot cause arbitrary runner execution or credential access. This study did not run OCR, PR-Agent, Copilot or CodeQL, and does not reproduce upstream benchmark scores.

## 03 · Visual decision and architecture guide

```mermaid
flowchart TD
  A[Review bottleneck] --> B{Deterministic rule or known pattern?}
  B -->|Yes| C[Tests and static analysis]
  B -->|Contextual reasoning| D{Need owned models or custom deployment?}
  D -->|Yes| E[Trial OCR or PR-Agent]
  D -->|No| F[Evaluate managed Copilot review]
  E --> G[Revision-bound advisory findings]
  F --> G
  G --> H[Authorized reviewer and branch protection]
```

```mermaid
flowchart TB
  E[PR event: base and head] --> Q[Queue and policy]
  Q --> R[Isolated read-only review runner]
  R --> C[Deterministic file selection and rules]
  C --> M[Approved model route]
  M --> O[Structured advisory findings]
  O --> V[Validate location, duplicates and current head]
  V --> P[Least-privilege comment publisher]
  P --> H[Human reviewer]
  H --> B[Branch protection and existing CI]
  R -.-> A[Redacted audit and cost records]
```

```mermaid
sequenceDiagram
  participant Git as Repository host
  participant Job as Review runner
  participant Model as Model endpoint
  participant Pub as Comment publisher
  participant Human as Authorized reviewer
  Git->>Job: Review base/head
  Job->>Model: Approved context and rules
  Model-->>Job: Advisory findings
  Job->>Git: Read live PR head
  Git-->>Job: Current head
  alt Head unchanged
    Job->>Pub: Revision-bound findings
    Pub-->>Human: Draft/advisory comments
  else Head changed
    Job-->>Git: Discard stale review; rerun required
  end
```

![alibaba/open-code-review](r2-code-review.architecture.en.svg)

## 04 · Decision matrix

| Option / position | Use case | Integration | Operations | License | TCO |

|---|---|---|---|---|---|

| Open Code Review: Hybrid pipeline and model review | Custom rules and model hosting | CLI, isolated runner and publishing; moderate/high | Own rules, models, context and revisions | Apache-2.0 | Models, runners, maintenance and false-positive triage |

| OCR delegation: Host-agent analysis mode | Local prereview with an existing authenticated agent | CLI/skill and host permissions; moderate | Host and rule lifecycles still need ownership | OCR Apache-2.0; separate host terms | No separate OCR key does not mean free |

| The-PR-Agent/pr-agent: Open-source PR assistant | Candidate for owned PR-review integration | Host events, models and configuration; moderate/high | Own runtime, rules, tokens and models | Observed API license MIT; recheck exact distribution | Do not conflate with Qodo managed-product pricing |

| GitHub Copilot review: Managed agentic code review | Existing GitHub collaboration and organization governance | Org policy, repository rules and runners; environment-dependent | Less engine ownership; rules and triage remain | Commercial service and usage terms | Verify model usage and applicable runner costs |

| CodeQL + existing CI: Static queries and deterministic checks; complementary | Expressible code patterns and regression gates | Build/extraction, queries and SARIF; language-dependent | Maintain queries and language build environments | CLI terms; separately verify private-repository eligibility | Execution cost and license eligibility, not comment count |

## 05 · Synthetic economics and seven-card report

All inputs are teaching assumptions. Residual time includes human review and false-positive triage, not measured vendor quality or pricing. Unmeasured business losses from missed defects can change the conclusion.

Assumptions: 400 units/month × 30 min/unit × $60.00/h. Manual baseline: $12,000.00/month. Setup amortization: 12 months.

| Synthetic path | Residual minutes/unit | Operations hours/month | Setup hours | Other assumed cost/month | Monthly TCO | Opportunity vs manual |

|---|---:|---:|---:|---:|---:|---:|

| Owned native (assumed) | 15 | 16 | 48 | $600.00 | $7,800.00 | $4,200.00 |

| Host delegation (assumed) | 18 | 8 | 24 | $350.00 | $8,150.00 | $3,850.00 |

| Managed review (assumed, not a quote) | 16 | 6 | 16 | $900.00 | $7,740.00 | $4,260.00 |

```text
TCO = volume * residual_minutes / 60 * labor_rate
    + operations_hours * labor_rate
    + setup_hours * labor_rate / amortization_months
    + other_assumed_monthly_costs
```

These are sensitivity inputs, not vendor comparisons established by measurement. Success rate, latency, confidence, actual quote and actual savings: null.

## 06 · Enterprise introduction checklist

- [ ] Record native/delegation mode, model, rule revision, base/head and scope.

- [ ] Treat PR content as untrusted; isolate runners and withhold merge, release and cloud-admin credentials.

- [ ] Recheck head, path and location before publication; never reuse stale passes.

- [ ] Retain tests, CodeQL/static checks, code owners and branch protection.

- [ ] Compare independently labeled false positives, misses, actionability and net human minutes, not comment count.

- [ ] Verify source-code egress, model region/retention and organization authorization.

- [ ] Include actual runner, model, maintenance, triage and retry costs.

- [ ] Pin actual project ownership and licenses; do not treat an old URL as current service terms.

## Sources and provenance

- [Pinned Open Code Review README](https://github.com/alibaba/open-code-review/blob/b4f617a60f22ba6f158e41b7a3884681cac18ce0/README.md)

- [GitHub Copilot code review; checked 2026-12-22](https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/code-review)

- [CodeQL CLI and eligibility](https://docs.github.com/en/code-security/concepts/code-scanning/codeql/codeql-cli)

- [PR-Agent canonical repository; API ownership/license checked 2026-12-22](https://github.com/The-PR-Agent/pr-agent)

[Sealed report](r2-code-review.report.json) · 2026-12-22T23:51:30.630+08:00

Original analysis, not a redistribution of upstream code, screenshots or benchmark datasets.

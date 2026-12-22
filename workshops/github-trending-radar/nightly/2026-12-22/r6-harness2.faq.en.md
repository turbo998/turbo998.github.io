# Harness² for enterprise applications: improve execution configurations offline without self-approved production changes

> Language: English | [中文](r6-harness2.faq.md) | [H5](r6-harness2.en.html) | [7-Card](r6-harness2.cards.en.html)

> anonymized_reported / synthetic · product_independently_reproduced=false · source_head: `6868817518876de8fd170c6a8354daca273b6191`

## 01 · Executive summary

A research framework for changing prompts, tool guidance, memory and execution organization while keeping model weights fixed. It suits offline platform-team investigation of complex task failures, not direct replacement of production workflows with a managed orchestrator.

Fix an identifiable workflow/API problem directly. For systematic configuration comparison, establish an independent business acceptance set and budget before evaluating Harness². For standardized evaluation, tracing and operations, compare open regression tooling or Foundry evaluation/observability.

This study does not reproduce upstream benchmark scores, run models or extrapolate research data into enterprise success rates. Configuration self-reflection is a proposal, not independent acceptance.

## 02 · Customer and architect Q&A

### Q1: Which enterprise problems justify a trial?

If the same support-knowledge workflow sometimes misses evidence or chooses the wrong tool, offline experiments can compare tool guidance and context organization. First eliminate missing permissions, bad source data, unreliable APIs and identifiable program defects; those generally deserve direct fixes rather than repeated model-based prompt exploration. One successful demonstration does not establish transfer to new customers or tasks.

### Q2: How should the upstream mechanism be explained at application level?

Think of proposing execution configurations, probing them on isolated tasks, composing candidates from observations and carrying lessons into later improvement. Upstream distinguishes within-task refinement from improvement guidance accumulated across tasks while keeping model weights fixed. Enterprise concerns are extra calls, modified artifacts, evaluation leakage and rollback to known versions—not line-by-line framework internals or terminology as a value claim.

### Q3: How should integration keep experiments from changing real authority?

Build an offline pipeline from sanitized tasks and fixed business acceptance criteria. Use mock tools or low-risk isolated systems in experiment runners. Keep identity, tenant permissions, real approvals, network policy and total budgets outside editable scope. Bind candidates to source revisions, experiment parameters, cost and results; require independent holdouts, deterministic business rules and human review before canary release. Production retains existing approvals and state management; the optimizer cannot authorize its own release.

### Q4: Why is the same model saying better insufficient?

An optimizer may favor verbose evaluator-shaped answers or memorize development examples in its experience store. Separate development and holdout sets and keep holdout answers out of editable memory. Use independent evidence such as business-system facts, citation correctness, forbidden actions and human review. Compare cost and end-to-end time as well as quality. Without evidence of comparable quality and coverage, synthetic TCO below cannot establish a winning path.

### Q5: When are open regression tools or Foundry more appropriate?

For a fixed test matrix, regression and CI gates, begin with a simpler evaluation tool. For dataset evaluation, production traces and monitoring integrated into Azure, evaluate Foundry. Official documentation distinguishes deterministic and AI-assisted evaluators and describes OpenTelemetry/Application Insights integration. These capabilities do not prove evaluator correctness or grant production authority. Public Microsoft documentation was checked on 2026-12-23; Azure evidence confidence is Medium because tenant, region, quota and actual quotes were not checked. Features and pricing change; confirm official documentation and the pricing calculator before commitments.

## 03 · Visual decision and architecture guide

```mermaid
flowchart TD
  A[Agent workflow failure] --> B{Known API, data or program defect?}
  B -->|Yes| F[Fix the actual defect]
  B -->|No| C{Need configuration exploration?}
  C -->|Yes| H[Bounded offline Harness2 trial]
  C -->|No| E[Fixed regression and evaluation tooling]
  H --> I[Independent holdout, budget and policy checks]
  E --> I
  I --> R[Human approval and controlled release]
```

```mermaid
flowchart TB
  D[Sanitized development tasks] --> O[Offline experiment controller]
  O --> R[Isolated candidate runners]
  R --> M[Approved model route and mock tools]
  R --> C[Versioned candidate configurations]
  C --> E[Independent holdout and deterministic verifier]
  E --> H[Authorized release review]
  H --> P[Canary and existing production workflow]
  B[External identity, network, approval and budget policy] -.-> O
  B -.-> P
  P --> A[Observability and rollback]
```

```mermaid
sequenceDiagram
  participant Team as Platform team
  participant Opt as Offline optimizer
  participant Run as Isolated runner
  participant Verify as Independent verifier
  participant Review as Release authority
  Team->>Opt: Sanitized tasks and bounded editable scope
  Opt->>Run: Candidate configuration
  Run-->>Opt: Development observations and actual cost
  Opt->>Verify: Versioned candidate without holdout answers
  Verify-->>Review: Business evidence, failures and budget
  alt Gates pass
    Review-->>Team: Authorized canary revision
  else Gates fail or unknown
    Review-->>Team: Hold; retain known production version
  end
```

![google-research/harness2](r6-harness2.architecture.en.svg)

## 04 · Decision matrix

| Option / position | Use case | Integration | Operations | License | TCO |

|---|---|---|---|---|---|

| Harness²: Research-oriented execution-configuration refinement | Offline platform-team exploration of complex failures | Tasks, executors, isolation and independent evaluation; high | Own candidates, memory, budgets, leakage controls and rollback | Apache-2.0 | Multiple candidates/calls and human acceptance; not automatically cheaper |

| Fixed regression / versioned configuration: Explicit configuration and regression baseline | Known workflows and identifiable defects | Reuse CI and tests; low/moderate | Less dynamic configuration; maintain test tasks | Verify test-tool and owned-content terms | Engineering fixes/maintenance; avoid unnecessary exploration |

| Open evaluation tooling: Test-matrix/regression tooling, not an equivalent optimizer | Fixed acceptance across models/prompts and CI | Datasets, evaluators and logs; moderate | Own evaluator validity, data privacy and runtime | Verify selected distribution and evaluator components | Calls and evaluation cost, not just OSS licensing |

| Microsoft Foundry evaluation / observability: Managed evaluation, tracing and monitoring capabilities | Application-lifecycle governance on Azure | Datasets, evaluators, identity and telemetry; environment-dependent | Some platform ownership managed; business acceptance/data governance remain | Azure, model and evaluation-service terms | Verify evaluation calls, models, traces and storage; no quote here |

## 05 · Synthetic economics and seven-card report

A unit is an offline improvement-review batch. All times/costs are assumed; comparable quality/coverage is unproven, so this cannot select a winner. Extra model attempts are included in other assumed cost.

Assumptions: 40 units/month × 240 min/unit × $70.00/h. Manual baseline: $11,200.00/month. Setup amortization: 12 months.

| Synthetic path | Residual minutes/unit | Operations hours/month | Setup hours | Other assumed cost/month | Monthly TCO | Opportunity vs manual |

|---|---:|---:|---:|---:|---:|---:|

| Fixed regression baseline (assumed) | 80 | 16 | 40 | $100.00 | $5,186.67 | $6,013.33 |

| Offline candidate exploration (assumed) | 45 | 24 | 80 | $2,500.00 | $6,746.67 | $4,453.33 |

| Managed evaluation (assumed, not a quote) | 60 | 10 | 50 | $1,800.00 | $5,591.67 | $5,608.33 |

```text
TCO = volume * residual_minutes / 60 * labor_rate
    + operations_hours * labor_rate
    + setup_hours * labor_rate / amortization_months
    + other_assumed_monthly_costs
```

These are sensitivity inputs, not vendor comparisons established by measurement. Success rate, latency, confidence, actual quote and actual savings: null.

## 06 · Enterprise introduction checklist

- [ ] Investigate identifiable data, API, permission and program defects before blaming prompts.

- [ ] Define sanitized development/holdout sets and keep answers out of editable memory.

- [ ] Keep authority, network, real approvals and total budgets outside editable scope.

- [ ] Use isolated runners and mock tools without production credentials.

- [ ] Record candidate revision, configuration, calls, cost, failures and retries.

- [ ] Combine independent business evidence, deterministic rules and human review.

- [ ] Retain canary, rollback and production state in the existing release platform.

- [ ] Recheck current cloud, model and evaluator terms; never replace unknown quality/prices with zero.

## Sources and provenance

- [[1] Pinned Harness² README](https://github.com/google-research/harness2/blob/6868817518876de8fd170c6a8354daca273b6191/README.md)

- [[2] Microsoft Foundry observability; verified 2026-12-23](https://learn.microsoft.com/en-us/azure/foundry/concepts/observability)

- [[3] Copilot Studio lifecycle capabilities; verified 2026-12-23](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)

- [[4] Azure Pricing Calculator; confirm current figures before commitments](https://azure.microsoft.com/pricing/calculator/)

[Sealed report](r6-harness2.report.json) · 2026-12-23T01:14:31.182+08:00

Original analysis, not a redistribution of upstream code, screenshots or benchmark datasets.

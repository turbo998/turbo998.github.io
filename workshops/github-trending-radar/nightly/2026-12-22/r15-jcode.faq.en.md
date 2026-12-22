# Jcode for parallel development: a shared process does not make tasks safely parallel

> Language: English | [中文](r15-jcode.faq.md) | [H5](r15-jcode.en.html) | [7-Card](r15-jcode.cards.en.html)

> anonymized_reported / synthetic · product_independently_reproduced=false · source_head: `33dc317008a4d949f2e16c9c92a155de6173532e`

## 01 · Executive summary

An open coding tool with multiple sessions, a shared background process and agent collaboration. It supports development workflows, not automatic resolution of repository semantics, production authority or enterprise change management.

Useful for platform teams decomposing independent maintenance into reviewable/reversible changes, such as unrelated tests and documentation. Prove separability before raising concurrency; a file-change notification in a shared directory does not establish conflict freedom.

Evaluate Jcode/OpenCode for owned sessions/runtime extensibility and GitHub Copilot for managed execution/repository collaboration. Real model entitlement, authority, isolation, review and operations determine TCO—not an upstream memory or terminal-start demo.

## 02 · Customer and architect Q&A

### Q1: Which engineering tasks should a customer parallelize first?

Start with explicit inputs, independent acceptance, limited external effects and separable edits, each with a baseline, scope, tests and budget. Shared migrations, public APIs, generated files and dependency changes often require serial planning. Measure accepted changes, review/rework, lead time and incidents—not concurrent windows.

### Q2: What do a shared daemon and collaboration messages solve—and not solve?

Upstream describes shared-process sessions, notifications and messaging to reduce some repeated runtime ownership and improve coordination. Notification is not a repository transaction, exclusive lock or semantic proof. Separately manage workspaces, ports, temporary files, test databases, credentials and external resources. Revalidate interactions on the final integrated tree even when individual branches pass.

### Q3: What is an enterprise reference architecture?

Use existing issue/repository intake. An external task control plane allocates scope, identity and total budget; a queue dispatches isolated workspaces. Coding tools use approved models/tools and return commits, tests and risks. Independent checks/human review verify current revisions and the final integrated tree before existing release authority decides. Cancellation checks both execution state and residual external effects; agent self-report is not evidence.

### Q4: How should README memory/startup tests be interpreted?

The README distinguishes recent scripted-reply comparisons between its own builds from an older live-model cross-tool snapshot. Different workloads, versions and scopes cannot become a current enterprise ranking. Process memory, first terminal input, first model output, change completion and human acceptance are different measures. No upstream values are used as chart coordinates or reproduced here; real resources, model quality and delivery benefit remain unknown.

### Q5: How do open source and self-modification affect enterprise operations?

MIT code does not authorize arbitrary model subscriptions, OAuth accounts, data egress or enterprise access; confirm provider terms separately. Where tools modify/reload themselves, separate development builds from controlled production executors with pins, build provenance, rollback and independent acceptance. Managed platforms can reduce some runtime ownership but leave requirements, sensitive data, policy and review with the enterprise. No coding tool was installed, model called, PR submitted or customer task executed.

## 03 · Visual decision and architecture guide

```mermaid
flowchart TD
  A[Engineering task backlog] --> B{Tasks independently reviewable?}
  B -->|No| C[Serial plan shared dependencies first]
  B -->|Yes| D{Preferred ownership?}
  D -->|Owned multisesion runtime| E[Evaluate Jcode or OpenCode]
  D -->|Managed repository execution| F[Evaluate GitHub Copilot]
  E --> G[Scope, workspace, identity and budget controls]
  F --> G
  G --> H[Independent checks on final integrated tree]
  H --> I[Existing review and release authority]
```

```mermaid
flowchart TB
  I[Existing tasks and repository intake] --> P[External scope, identity and budget control]
  P --> Q[Bounded work queue]
  Q --> W[Isolated task workspaces]
  W --> A[Coding runtime and approved models/tools]
  A --> C[Candidate commits and evidence]
  C --> T[Independent tests and human review]
  T --> M[Final integrated-tree validation]
  M --> R[Existing release authority]
  O[Runtime state and external effects] -.-> P
```

```mermaid
sequenceDiagram
  participant Owner as Engineering owner
  participant Queue as Task controller
  participant Agent as Coding workspace
  participant Check as Independent checks
  participant Review as Human review
  Owner->>Queue: Scope, baseline and budget
  Queue->>Agent: Approved isolated task
  Agent-->>Check: Candidate revision and test evidence
  Check-->>Review: Current-revision results and uncertainties
  alt Accepted and integration unchanged
    Review-->>Owner: Eligible for existing merge workflow
  else Stale, conflicting or incomplete
    Review-->>Queue: Hold, rebase or redesign task
  end
```

![1jehuang/jcode](r15-jcode.architecture.en.svg)

## 04 · Decision matrix

| Option / position | Use case | Integration | Operations | License | TCO |

|---|---|---|---|---|---|

| Jcode: Shared-daemon multisession coding/collaboration tool | Owned engineering workflows with platform support | Repo, models, workspaces, identity and checks; moderate/high | Own runtime, upgrades, coordination and external isolation | MIT | Models, review, conflict rework and execution operations |

| OpenCode: Open coding agent and configurable workflows | Teams owning tooling/model integration | Actual modes, authority, revisions and CI; moderate/high | Own application, dependencies, models and policy | MIT | Runtime, models and independent acceptance—not just startup |

| GitHub Copilot cloud / coding agent: Managed code-task execution and repository collaboration | Existing GitHub collaboration and managed execution | Task intake, environment, policy and review; organization-dependent | Some environment ownership managed; code/business risk remains yours | GitHub, model and actual plan terms | Verify subscription/usage, execution and review; no quote |

## 05 · Synthetic economics and seven-card report

A unit is an independently accepted maintenance change, not a session, request or concurrent agent. All effort/costs are assumed; actual acceptance, model costs and resources were not measured.

Assumptions: 40 units/month × 120 min/unit × $80.00/h. Manual baseline: $6,400.00/month. Setup amortization: 12 months.

| Synthetic path | Residual minutes/unit | Operations hours/month | Setup hours | Other assumed cost/month | Monthly TCO | Opportunity vs manual |

|---|---:|---:|---:|---:|---:|---:|

| Owned individual-task workflow (assumed) | 50 | 8 | 24 | $50.00 | $3,516.67 | $2,883.33 |

| Owned multisession platform (assumed) | 45 | 16 | 56 | $100.00 | $4,153.33 | $2,246.67 |

| Managed execution and review (assumed) | 45 | 6 | 16 | $800.00 | $3,786.67 | $2,613.33 |

```text
TCO = volume * residual_minutes / 60 * labor_rate
    + operations_hours * labor_rate
    + setup_hours * labor_rate / amortization_months
    + other_assumed_monthly_costs
```

These are sensitivity inputs, not vendor comparisons established by measurement. Success rate, latency, confidence, actual quote and actual savings: null.

## 06 · Enterprise introduction checklist

- [ ] Prove task separability and record dependencies, baselines and acceptance owners.

- [ ] Separately isolate directories, ports, temporary data, credentials and external systems.

- [ ] Bound both task and aggregate work, not only individual model calls.

- [ ] Review model/tool egress and terms; OAuth is not unlimited entitlement.

- [ ] Bind candidate commits, tests and review evidence to current revisions.

- [ ] Recheck the integrated tree rather than combining separate green branch results.

- [ ] Retain runtime/effect/rollback evidence for cancellation, self-modification and upgrades.

- [ ] Evaluate accepted changes, rework, quality and total cost—not session count.

## Sources and provenance

- [Pinned Jcode README; scripted and older live-model tests have different scope; not reproduced](https://github.com/1jehuang/jcode/blob/33dc317008a4d949f2e16c9c92a155de6173532e/README.md)

- [Pinned OpenCode README / MIT code; permissions depend on configured behavior](https://github.com/anomalyco/opencode/blob/7253f77349ce4856e691183e5d7253862a426407/README.md)

- [GitHub official Copilot execution/repository-workflow documentation; reviewed 2026-12-23](https://docs.github.com/copilot/concepts/about-copilot-coding-agent)

[Sealed report](r15-jcode.report.json) · 2026-12-23T04:18:58.432+08:00

Original analysis, not a redistribution of upstream code, screenshots or benchmark datasets.

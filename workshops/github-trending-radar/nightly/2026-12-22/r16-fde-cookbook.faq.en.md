# FDE Cookbook for enterprise solutions: turn teaching recipes into acceptance plans, not production deployments

> Language: English | [中文](r16-fde-cookbook.faq.md) | [H5](r16-fde-cookbook.en.html) | [7-Card](r16-fde-cookbook.cards.en.html)

> anonymized_reported / synthetic · product_independently_reproduced=false · source_head: `e3d6dac20b33c6038b8daf22eb6f50b0f0029e00`

## 01 · Executive summary

A collection of customer-scenario system-design learning materials and demo apps spanning knowledge, agents, cost, evaluation and delivery. The pinned README lists 22 released recipes out of 30 planned—not 30 completed production services.

Best used for discovery, architecture workshops and PoC acceptance planning. Replace scenario user counts, data volumes, cost and latency with customer evidence and identify which steps use offline stand-ins.

Choose by purpose: cookbook for learning, an official Azure sample for a deployable RAG starting point and Copilot Studio for low-code business agents/workflows. Learning material, reference code and managed platforms offer different commitments.

## 02 · Customer and architect Q&A

### Q1: How can a solution architect use it beyond an attractive demo?

Establish the pain, current manual process, error cost, users, data authority and non-automatable actions. For a knowledge assistant, specify question classes, department boundaries and human handoff. Turn these into acceptance tasks before choosing retrieval, agents or deterministic workflows—not the other way around. Keep customer data, accounts and production interfaces out of teaching demos without approval.

### Q2: What does an API-key-free run establish?

It can illustrate flow, preset branches, budgeting arithmetic and acceptance-set structure. The first app's pinned README explicitly describes an offline stand-in, made-up data and non-production code; real-model integration is separate. Offline answers are not model quality, scenario time is not P95 and preset permission branches are not enterprise authorization. No app or model was executed here.

### Q3: What architecture bridges a workshop and production?

Separate the user surface, application API/gateway, orchestration, retrieval/tools, enterprise identity/data policy, observability and review. Teaching workspaces use synthetic data/mock actions; an approved PoC connects bounded real identities, data, models and read-only/recoverable interfaces. Add denied-access, update/revocation, partial results, budgets, recovery, audit and operating ownership before release under existing business/change authority.

### Q4: Why do official samples and managed platforms still need acceptance?

The Azure RAG sample demonstrates document Q&A using Azure OpenAI/AI Search and explicitly warns against production use without additional security configuration. Optional login/ACL does not mean customer governance is already implemented. Copilot Studio documents agents, workflows, connectors and harness choices while marking some natural-language/app creation experiences as preview. Verify tenant, feature state, access, channels and billing per project. Microsoft sources were checked on 2026-12-23 with Medium evidence confidence; tenant/quotes were not verified.

### Q5: How should licensing, ROI and delivery boundaries be explained?

No cookbook license was detected in current metadata; public reading does not establish copying, adaptation or commercial redistribution rights. This original selection analysis links rather than archives its code/full text. Azure sample MIT terms are separate from cloud billing. Measure actual tasks, quality, review and operations before staged ROI decisions; large scenario volumes/savings are not customer outcomes. Quality, latency, compatibility and prices were not measured; confirm commitments through official calculators/quotes.

## 03 · Visual decision and architecture guide

```mermaid
flowchart TD
  A[Customer pain and acceptance contract] --> B{Current objective?}
  B -->|Learn and scope architecture| C[Use cookbook as reference]
  B -->|Owned RAG application starter| D[Review official Azure sample]
  B -->|Low-code business execution platform| E[Evaluate Copilot Studio]
  C --> F[Approved bounded PoC]
  D --> F
  E --> F
  F --> G[Real identity, data, quality, cost and failure evidence]
  G --> H[Production ownership and business acceptance]
```

```mermaid
flowchart TB
  U[Customer task and user surface] --> G[Application API and gateway]
  G --> A[Agent or deterministic orchestration]
  A --> R[Retrieval and approved tools]
  I[Enterprise identity and data policies] --> R
  R --> D[Versioned business data and systems]
  O[Observability, budget and human review] -.-> A
  S[Synthetic teaching environment] --> P[Approved bounded PoC]
  P --> V[Independent end-to-end acceptance]
  V --> B[Existing production ownership and release]
```

```mermaid
sequenceDiagram
  participant Customer as Business owner
  participant SA as Solution architect
  participant Demo as Synthetic demo
  participant PoC as Approved PoC
  participant Review as Acceptance owners
  Customer->>SA: Pain, baseline, data and constraints
  SA->>Demo: Illustrate proposed task and failure paths
  Demo-->>SA: Teaching behavior, not production evidence
  SA->>PoC: Approved real-scope acceptance plan
  PoC-->>Review: Quality, access, cost and recovery evidence
  alt Required evidence complete
    Review-->>Customer: Staged production decision
  else Missing or failed evidence
    Review-->>SA: Revise scope or hold
  end
```

![priyankavergadia/fde-cookbook](r16-fde-cookbook.architecture.en.svg)

## 04 · Decision matrix

| Option / position | Use case | Integration | Operations | License | TCO |

|---|---|---|---|---|---|

| FDE Cookbook: Customer-scenario learning materials/demos | Architecture learning, discovery and workshops | Translate into customer tasks/acceptance; low initial setup | No managed production service or enterprise SLA | Not detected; verify copying/adaptation/distribution rights | Learning, adaptation, review and later PoC—not free production |

| Azure RAG chat sample: RAG reference application using Azure services | Owned-code/deployment starting point for enterprise Q&A | Cloud, data, models, identity/ACL and security configuration; moderate/high | Own app/productionization; services partly managed | Sample MIT; separate cloud/model/data terms | Compute, search, models, storage, observability and operations; no quote |

| Copilot Studio: Low-code agent/workflow creation and management | Managed platform, channels and business connections | Actual harness/features, identity, data and tools; scenario-dependent | Some platform ownership managed; business acceptance/content/governance remain yours | Actual platform, connector and model terms | Assess complete cost under actual plan/usage |

## 05 · Synthetic economics and seven-card report

A unit is a reviewed scenario-discovery/architecture package, not a model request, production project or customer benefit. Effort/resources are assumed; differing delivery scopes cannot be compared as quotes.

Assumptions: 3 units/month × 960 min/unit × $100.00/h. Manual baseline: $4,800.00/month. Setup amortization: 12 months.

| Synthetic path | Residual minutes/unit | Operations hours/month | Setup hours | Other assumed cost/month | Monthly TCO | Opportunity vs manual |

|---|---:|---:|---:|---:|---:|---:|

| Reference-assisted workshop (assumed) | 480 | 6 | 16 | $100.00 | $3,233.33 | $1,566.67 |

| Owned starter adaptation (assumed) | 540 | 10 | 24 | $600.00 | $4,500.00 | $300.00 |

| Managed-platform prototype (assumed) | 420 | 4 | 16 | $900.00 | $3,533.33 | $1,266.67 |

```text
TCO = volume * residual_minutes / 60 * labor_rate
    + operations_hours * labor_rate
    + setup_hours * labor_rate / amortization_months
    + other_assumed_monthly_costs
```

These are sensitivity inputs, not vendor comparisons established by measurement. Success rate, latency, confidence, actual quote and actual savings: null.

## 06 · Enterprise introduction checklist

- [ ] Start with customer pain, baseline, users and data—not a framework.

- [ ] Label actual systems, mock tools and offline model stand-ins.

- [ ] Replace teaching parameters with approved evidence, not promised scenario volumes.

- [ ] Explain ownership/non-automated actions when choosing workflows, retrieval or agents.

- [ ] Validate identity, access, updates/revocation, quality, partial results and failures in PoC.

- [ ] Separately verify learning, sample-code, asset, model and platform terms.

- [ ] Price actual regions/plans/usage and full cost; unknown is not zero.

- [ ] Have business/data/operations owners approve staged entry, rollback and exit.

## Sources and provenance

- [Pinned cookbook README: released versus planned materials; no license detected in metadata](https://github.com/priyankavergadia/fde-cookbook/blob/e3d6dac20b33c6038b8daf22eb6f50b0f0029e00/README.md)

- [Pinned first-app README explicitly describes fictional data/offline stand-in/non-production code](https://github.com/priyankavergadia/fde-cookbook/blob/e3d6dac20b33c6038b8daf22eb6f50b0f0029e00/apps/01-answer-framework/README.md)

- [Pinned official Azure RAG sample and production security notice](https://github.com/Azure-Samples/azure-search-openai-demo/blob/9e8fe4299478c9d9512028e8483581bc79ab577d/README.md)

- [Copilot Studio official overview and preview boundaries; verified 2026-12-23](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)

- [Azure Pricing Calculator: confirm actual figures before commitments](https://azure.microsoft.com/pricing/calculator/)

[Sealed report](r16-fde-cookbook.report.json) · 2026-12-23T04:45:37.204+08:00

Original analysis, not a redistribution of upstream code, screenshots or benchmark datasets.

# Garak for enterprise acceptance: model-scan results do not replace end-to-end agent assurance

> Language: English | [中文](r12-garak.faq.md) | [H5](r12-garak.en.html) | [7-Card](r12-garak.cards.en.html)

> anonymized_reported / synthetic · product_independently_reproduced=false · source_head: `f085fca8194f9b7e237e1888cc68bd1344cf5b5e`

## 01 · Executive summary

A risk-assessment tool for LLMs and applications, connecting targets and organizing checks/detection. This study covers authorization, data, evidence and selection only: no probes, attack payloads or third-party testing are executed.

Evaluate Garak for customizable checks/regression, PyRIT for risk-testing workflow organization and Foundry for managed Azure evaluation within its supported targets. Business authority, sandboxes and actual tool effects still need independent acceptance.

Model output, detector judgment, actual business writes and CI acceptance are different measurement units. Fewer alerts, refusals or CI rejections do not directly establish fewer real business effects.

## 02 · Customer and architect Q&A

### Q1: Which business question should precede a tool run?

Define application commitments and unacceptable consequences first: knowledge access, approval-requiring actions, affected systems and incident ownership. Separate model responses, data authority, sandbox, endpoint actions and business records, with authorized targets and stopping rules. Begin with synthetic content, mock tools and isolated environments. Asset-owner approval is required before involving production, third-party accounts or customer data.

### Q2: What can scanners and detectors establish?

Assessment tools generate cases/call targets while detectors judge responses under configured logic. Results depend on target revisions, cases, configuration and evaluators. They provide findings and repeatable regression evidence, not comprehensive assurance. Review false positives, misses and business relevance with controlled raw evidence rather than one percentage. An application connector does not establish coverage of every permission or external effect.

### Q3: How should architecture avoid testing the model while missing tools?

Control entry through a test project/scope inventory. Runners use approved identity, budget and isolated targets through governed routes. Collect responses, tool calls, authority decisions and actual system outcomes separately, then use independent evaluation/human triage for remediation and regression. Seal source/model, dataset, detector and policy versions together. Production gates check the current object and required evidence, not the testing agent's self-review or a scan screenshot.

### Q4: How do Garak, PyRIT and Foundry differ for selection?

Garak supplies configurable checking/detection components; PyRIT is an open framework for organizing generative-AI risk identification; managed Foundry can reduce some execution/evaluation infrastructure ownership but is not a universal target proxy. The current cloud documentation limits targets to Foundry project deployments, Azure OpenAI model deployments and Foundry Agents in the project, with project/resource permissions. Local-tool support lists do not establish cloud support.

### Q5: How can reporting avoid presenting control decisions as real-world protection?

State denominators/units for every number: input cases, outputs, detected violations, full output contracts, CI decisions or actual writes. Allow verdicts can still deliver wrong bytes; changing CI to reject does not retract prior external effects. Report quality/false positives, coverage, cost and real effects separately. Microsoft documentation was checked on 2026-12-23 with Medium evidence confidence; tenant, region and prices were not verified. No scan results, ASR, product efficacy or model calls are claimed here.

## 03 · Visual decision and architecture guide

```mermaid
flowchart TD
  A[Authorized enterprise AI assessment] --> B{Primary need?}
  B -->|Custom checks and regression| G[Evaluate Garak]
  B -->|Risk-testing workflow framework| P[Evaluate PyRIT]
  B -->|Managed supported Azure targets| F[Evaluate Foundry]
  G --> E[Independent business evidence and human triage]
  P --> E
  F --> E
  E --> R[Version-bound remediation and release review]
```

```mermaid
flowchart TB
  S[Authorized scope and synthetic data] --> R[Isolated assessment runner]
  R --> G[Garak, risk framework or managed evaluation]
  G --> T[Approved model or application target]
  T --> O[Separate outputs, tool traces and system effects]
  O --> V[Independent evaluator and human triage]
  V --> C[Versioned remediation and regression]
  C --> A[Existing release authority]
  B[External budget, identity and network policy] -.-> R
```

```mermaid
sequenceDiagram
  participant Owner as Asset owner
  participant Run as Authorized runner
  participant App as Isolated target
  participant Eval as Independent evaluator
  participant Review as Release reviewer
  Owner->>Run: Scope, synthetic data and budget
  Run->>App: Approved assessment cases
  App-->>Eval: Responses, decisions and actual effects separately
  Eval-->>Review: Evidence, uncertainty and remediation
  alt Required evidence current and complete
    Review-->>Owner: Bounded acceptance decision
  else Failed or unknown evidence
    Review-->>Owner: Hold and remediate; no certification claim
  end
```

![NVIDIA/garak](r12-garak.architecture.en.svg)

## 04 · Decision matrix

| Option / position | Use case | Integration | Operations | License | TCO |

|---|---|---|---|---|---|

| Garak: Configurable model/application assessment | Authorized checks and repeatable regression | Targets, cases, detectors, evidence and CI; moderate/high | Own targets, evaluator validity, data and runtime | Apache-2.0 | Calls, case ownership, triage and remediation regression |

| PyRIT: Generative-AI risk-identification framework | Security/platform teams owning risk-testing workflows | Targets, policy, storage, evaluation and business evidence; moderate/high | Own runtime, scope and evidence retention | MIT | Framework terms do not remove model, operations or review cost |

| Foundry AI Red Teaming / evaluation: Managed assessment within supported target scope | Supported deployments/agents in Azure projects | Project roles, connections and target mapping; configuration-dependent | Some platform ownership managed; enterprise retains scope, risk and review | Azure, model and feature terms | Verify real model/evaluation/data cost; no quote here |

## 05 · Synthetic economics and seven-card report

A unit is an authorized release-review batch, not a request or successful attack. All times/costs are assumed; coverage/detection were not measured. This cannot rank risk reduction.

Assumptions: 4 units/month × 960 min/unit × $80.00/h. Manual baseline: $5,120.00/month. Setup amortization: 12 months.

| Synthetic path | Residual minutes/unit | Operations hours/month | Setup hours | Other assumed cost/month | Monthly TCO | Opportunity vs manual |

|---|---:|---:|---:|---:|---:|---:|

| Fixed business review (assumed) | 300 | 8 | 24 | $200.00 | $2,600.00 | $2,520.00 |

| Owned assessment framework (assumed) | 200 | 16 | 48 | $600.00 | $3,266.67 | $1,853.33 |

| Managed evaluation (assumed, not a quote) | 210 | 6 | 32 | $900.00 | $2,713.33 | $2,406.67 |

```text
TCO = volume * residual_minutes / 60 * labor_rate
    + operations_hours * labor_rate
    + setup_hours * labor_rate / amortization_months
    + other_assumed_monthly_costs
```

These are sensitivity inputs, not vendor comparisons established by measurement. Success rate, latency, confidence, actual quote and actual savings: null.

## 06 · Enterprise introduction checklist

- [ ] Obtain owner approval, target inventory, data scope and stopping rules first.

- [ ] Use synthetic content, mock tools and isolation with controlled evidence access.

- [ ] Pin model/app, dataset, detector, policy and source revisions.

- [ ] Review false positives, misses, coverage and business relevance, not only total scores.

- [ ] Measure responses, full contracts, CI decisions and actual system effects separately.

- [ ] Use official cloud target scope rather than inferring it from local support lists.

- [ ] Use bounded findings/remediation/regression, not product certification.

- [ ] Bind release gates to current objects, independent evidence and authority; unknown is not a pass.

## Sources and provenance

- [Pinned Garak README; no probes executed](https://github.com/NVIDIA/garak/blob/f085fca8194f9b7e237e1888cc68bd1344cf5b5e/README.md)

- [PyRIT official repository / core MIT license](https://github.com/Azure/PyRIT)

- [Foundry cloud red-teaming supported targets; verified 2026-12-23](https://learn.microsoft.com/en-us/azure/foundry/how-to/develop/run-ai-red-teaming-cloud)

- [Foundry evaluation and observability scope](https://learn.microsoft.com/en-us/azure/foundry/concepts/observability)

- [Azure Pricing Calculator; confirm current figures](https://azure.microsoft.com/pricing/calculator/)

[Sealed report](r12-garak.report.json) · 2026-12-23T03:31:47.740+08:00

Original analysis, not a redistribution of upstream code, screenshots or benchmark datasets.

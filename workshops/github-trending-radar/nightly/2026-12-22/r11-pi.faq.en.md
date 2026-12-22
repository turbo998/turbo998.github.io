# Pi for enterprise engineering: an extensible agent is not a managed execution platform

> Language: English | [中文](r11-pi.faq.md) | [H5](r11-pi.en.html) | [7-Card](r11-pi.cards.en.html)

> anonymized_reported / synthetic · product_independently_reproduced=false · source_head: `9df9d5dfa92bc2dfec393969a0f74efcf26d4213`

## 01 · Executive summary

An extensible agent harness, coding CLI and supporting libraries for interactive use or owned applications. It suits platform teams customizing engineering workflows, without automatically providing isolation, approval or tenant governance after installation.

Compare existing managed coding agents for rapid everyday coverage. Evaluate Pi for owned terminal experiences/toolchains and an SDK when building agent services at the application layer. These are not products at identical layers.

The key fact is explicit upstream documentation: Pi has no built-in restriction system for filesystem, process, network or credentials and runs with the launcher's permissions. This study does not install or run it.

## 02 · Customer and architect Q&A

### Q1: When is owning a custom CLI worth the investment?

Special repository processes, internal tools, reusable extensions or embedding in an owned workbench may justify custom wiring. For code understanding, tests and reviewable changes, evaluate existing platforms first rather than rebuilding authorization, billing, audit and operations for flexibility alone. Compare licensed, fixed change tasks using human-reviewed delivery time, rework and total cost, not model-output speed.

### Q2: What is a minimum enterprise integration?

Bind tasks to requester/repository authority, then provision isolated least-privilege workspaces/environments through a scheduler and approved model routes. Provide task-scoped credentials through controlled mechanisms, not prompts, repositories or logs. Enforce tool/network policy outside editable agent instructions. Return changes/evidence for deterministic CI, code owners and authorized review. Main merges and deployments remain existing-platform authority, not an agent completion claim.

### Q3: What do containers, extensions and concurrency not prove?

Containers do not establish minimal mounts, network or credentials; installed extensions are not automatically trusted/authorized; multiple task IDs are not isolated tenants. Review mounts, identity, resource budgets, network, credentials and cleanup per environment, and reconcile task completion. Upstream sandbox integration patterns have different architectures; no installation method constitutes enterprise security acceptance.

### Q4: How should subscription login, model APIs and platform cost be separated?

A supported login method does not turn a personal seat into an unlimited backend API, arbitrary shared bot credential or entitlement for every enterprise service. Check provider/enterprise terms, billing ownership, concurrency and data processing. Include workspaces, CI, storage, retries, human review and operations. No actual plans, limits or bills were verified here; cost inputs are teaching assumptions.

### Q5: How should SDKs and managed Copilot environments be compared?

Pi offers owned runtime/terminal customization; SDKs provide components for business agents; managed coding agents offer platform execution/collaboration whose environment, repository scope and governance vary by configuration. Current GitHub documentation distinguishes client, session and environment as well as cloud sandbox, Actions-based and Remote environments. A client name does not identify where code runs. Accept the actual environment, organization policy and repository permissions rather than treating MIT or managed labels as compliance proof.

## 03 · Visual decision and architecture guide

```mermaid
flowchart TD
  A[Engineering agent need] --> B{Primary requirement?}
  B -->|Standard developer coverage| M[Evaluate managed coding agent]
  B -->|Owned terminal and extensions| P[Evaluate Pi]
  B -->|Custom business-agent service| S[Evaluate agent SDK]
  P --> E[External execution and permission controls]
  S --> E
  M --> R[Verify actual platform environment]
  E --> C[CI and authorized human review]
  R --> C
```

```mermaid
flowchart TB
  U[Requester and repository authority] --> O[Task policy and scheduler]
  O --> W[Isolated least-privilege workspace]
  W --> A[Pi or selected agent runtime]
  A --> G[Approved model route]
  A --> T[Scoped tools and network]
  T --> D[Versioned change and evidence]
  D --> C[Deterministic CI and code-owner review]
  C --> M[Existing merge and release authority]
  O -.-> L[Budget, audit and cleanup ledger]
```

```mermaid
sequenceDiagram
  participant User as Authorized requester
  participant Policy as Platform policy
  participant Agent as Bounded agent task
  participant CI as CI and reviewer
  participant Forge as Repository authority
  User->>Policy: Request repository change
  Policy->>Agent: Scoped workspace, tools and budget
  Agent-->>CI: Versioned change and evidence
  CI->>Forge: Check actual branch revision and required gates
  alt Current authorized change passes
    Forge-->>User: Reviewable integration result
  else Stale, failed or unknown
    Forge-->>User: Hold without autonomous bypass
  end
```

![earendil-works/pi](r11-pi.architecture.en.svg)

## 04 · Decision matrix

| Option / position | Use case | Integration | Operations | License | TCO |

|---|---|---|---|---|---|

| Pi: Extensible agent harness/coding CLI | Owned terminal experiences/internal extensions | External isolation, authority, models and delivery governance; high | No built-in permission restriction system; own runtime boundaries | MIT | Include models, environments, extension ownership and review |

| OpenAI Agents SDK / application SDK: Components for owned agent services | Business application orchestration/integration | Own frontend, service, tools, identity, state and policy | SDKs do not replace runtime platforms/authority | Observed OpenAI SDK MIT core; separate service/model terms | Application engineering, models, traces and operations |

| Managed Coding Agent / Copilot: Platform-based engineering execution/collaboration | Reuse existing developer/repository platforms | Verify actual environment, repositories and organization policy | Less platform ownership; configuration and review remain | Commercial service/environment terms | Verify model, compute and seat cost against actual terms/bills |

## 05 · Synthetic economics and seven-card report

A unit is a human-reviewed change, not a model response. Inputs are teaching assumptions with rework in residual labor. Comparable quality/coverage is unproven, so this cannot establish a winning framework.

Assumptions: 120 units/month × 60 min/unit × $70.00/h. Manual baseline: $8,400.00/month. Setup amortization: 12 months.

| Synthetic path | Residual minutes/unit | Operations hours/month | Setup hours | Other assumed cost/month | Monthly TCO | Opportunity vs manual |

|---|---:|---:|---:|---:|---:|---:|

| Owned CLI platform (assumed) | 25 | 20 | 80 | $800.00 | $6,166.67 | $2,233.33 |

| SDK-based platform (assumed) | 20 | 24 | 120 | $900.00 | $6,080.00 | $2,320.00 |

| Managed coding (assumed, not a quote) | 25 | 8 | 24 | $1,300.00 | $5,500.00 | $2,900.00 |

```text
TCO = volume * residual_minutes / 60 * labor_rate
    + operations_hours * labor_rate
    + setup_hours * labor_rate / amortization_months
    + other_assumed_monthly_costs
```

These are sensitivity inputs, not vendor comparisons established by measurement. Success rate, latency, confidence, actual quote and actual savings: null.

## 06 · Enterprise introduction checklist

- [ ] Choose CLI, SDK or managed-platform scope before rebuilding governance for flexibility.

- [ ] Record client/session/environment separately and identify actual execution location.

- [ ] Enforce filesystem, process, network, credential and resource boundaries externally.

- [ ] Pin reviewed extensions/skills; successful installation grants no additional authority.

- [ ] Provide minimal task credentials outside prompts, repositories and logs.

- [ ] Verify actual subscription/API/compute/seat terms and billing ownership.

- [ ] Bind changes to current revisions and require CI, code owners and authorized review.

- [ ] Clean up environments and reconcile outcomes/cost; retries are not successful delivery.

## Sources and provenance

- [Pinned Pi README and explicit permission boundary](https://github.com/earendil-works/pi/blob/9df9d5dfa92bc2dfec393969a0f74efcf26d4213/README.md)

- [OpenAI Agents SDK official repository/core license](https://github.com/openai/openai-agents-python)

- [Current GitHub cloud environment distinctions; checked 2026-12-23](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github)

[Sealed report](r11-pi.report.json) · 2026-12-23T03:25:59.497+08:00

Original analysis, not a redistribution of upstream code, screenshots or benchmark datasets.

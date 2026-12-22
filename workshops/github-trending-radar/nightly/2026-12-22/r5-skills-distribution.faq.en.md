# Enterprise Agent Skills distribution: reuse procedures, not business authority

> Language: English | [中文](r5-skills-distribution.faq.md) | [H5](r5-skills-distribution.en.html) | [7-Card](r5-skills-distribution.cards.en.html)

> anonymized_reported / synthetic · product_independently_reproduced=false · source_head: `248fea646fa7fdc2ebee05b7c083550047bc884b`

## 01 · Executive summary

A CLI for discovering, installing, restoring and updating skill packages. A skill supplies procedures, references and optional scripts to a compatible agent. The distributor is not an agent orchestrator, MCP server or enterprise approval engine.

Distribute a reviewed minimum skill set when procedures must travel across developer tools. Versioned documentation is simpler for a shared guide. Use controlled tools/workflows or a managed platform for business connections, approvals and durable state instead of expanding skill instructions.

The current release improves pinned-source parsing, lock restoration and machine-readable checks. That helps distribution engineering but establishes neither safe content, identical client behavior nor higher model task success.

## 02 · Customer and architect Q&A

### Q1: Why use a skill instead of a long system prompt?

A versioned package gives a responsible team ownership of reusable procedures and allows task-specific loading rather than carrying every guide in every conversation. This organizes knowledge; it does not guarantee quality. Start with one stable procedure, such as gathering procurement requirements and preparing a reviewable draft, with scope, stopping conditions and output requirements. Do not install an entire public marketplace into an enterprise runtime.

### Q2: What belongs to skills, MCP and managed workflows?

A skill describes how to work; MCP connects callable capabilities; business services decide whether the caller is authorized; workflows retain state, retries and approvals. They compose but do not substitute for each other. A procurement skill can explain required fields without authorizing supplier onboarding or payment. Backends still enforce trusted identity, object, amount/scope, approval expiry and idempotency. Stating these requirements in natural language does not enforce them.

### Q3: How can a team achieve consistent versions instead of different latest installs?

Review source, licenses, scripts, dependencies and egress before approving a commit and installation scope. Restore the approved lock in CI/managed devices, check installed content and record client/policy versions. The upstream README distinguishes restoring a recorded Git commit from an update that advances it, so restore and update deserve separate approval paths. Content digests help identify drift; they do not prove trusted authorship, correct instructions or business authority.

### Q4: Does cross-agent compatibility imply identical enterprise behavior?

No. Discovery, activation, script execution, tool permissions and user confirmation can differ by client. Run the same business acceptance set against each real client: correct procedure selection, stopping behavior, denial when permissions are absent and output compatibility with the business system. Listing a client is not an SLA for every configuration. Review telemetry, installation scope and shared directories under policy. This study did not install or run the CLI.

### Q5: When should a managed business platform be selected directly?

If business users mainly need connectors, approvals, run records and centralized governance in an existing Power Platform environment, compare the complete Copilot Studio/Power Automate integration first. Skills suit procedural reuse and developer workbenches; saving distribution configuration does not justify rebuilding authorization, state and operations. Content collections, distribution CLIs and managed workflows occupy different layers. The right outcome can be a skill guiding authorized tools and existing approvals, not one package replacing every system.

## 03 · Visual decision and architecture guide

```mermaid
flowchart TD
  A[Reusable enterprise procedure] --> B{Only a shared reference?}
  B -->|Yes| D[Versioned documentation]
  B -->|Task-specific agent guidance| S[Reviewed minimum skill package]
  S --> T{Needs business effects?}
  T -->|No| R[Reviewable draft]
  T -->|Yes| M[Authorized API or MCP service]
  M --> W[Existing approval and durable workflow]
  A --> P{Business-led low-code integration?}
  P -->|Yes| C[Evaluate managed platform]
```

```mermaid
flowchart TB
  C[Reviewed source and license] --> A[Approved commit and lock]
  A --> D[Controlled skill distribution]
  D --> H[Compatible agent client]
  U[Employee request and identity] --> H
  H --> G[Tool gateway]
  G --> B[Business authorization service]
  B --> W[Workflow and approval]
  W --> S[System of record]
  D -.-> L[Installed-version evidence]
  W -.-> L
```

```mermaid
sequenceDiagram
  participant Team as Procedure owner
  participant Dist as Managed distribution
  participant Agent as Agent client
  participant Tool as Business service
  participant Human as Authorized approver
  Team->>Dist: Reviewed source commit and approved scope
  Dist->>Agent: Restore approved package
  Agent->>Tool: Scoped task proposal
  Tool->>Tool: Check trusted caller and business policy
  alt Approval required
    Tool->>Human: Object-bound approval request
    Human-->>Tool: Actual approval event
  end
  Tool-->>Agent: Authorized result or explicit denial
```

![vercel-labs/skills](r5-skills-distribution.architecture.en.svg)

## 04 · Decision matrix

| Option / position | Use case | Integration | Operations | License | TCO |

|---|---|---|---|---|---|

| vercel-labs/skills: Skill discovery and distribution CLI | Reuse reviewed procedures across compatible clients | Sources, locks, clients and install scope; moderate | Own updates, script dependencies and client acceptance | CLI MIT; each skill has separate terms | Review, maintenance and agent usage; not a free authority system |

| Versioned guides / Git-managed packages: Documentation or manually governed distribution baseline | Small scope, infrequent updates and simple procedures | Fewer tools but manual consistency; low/moderate | Ownership and update processes remain necessary | Confirm owned-content and dependency terms | Lower platform overhead; manual distribution grows with scale |

| Reviewed skill collections: Content catalogs, not execution-control platforms | Discover procedures and select a minimal subset | Item review, adaptation and pinning; content-dependent | Catalog size and update rate increase review work | Verify each skill, script and asset | Convenient discovery does not remove review/tool cost |

| Copilot Studio / Power Automate: Managed agents and business workflow capabilities | Business connectors, approvals and managed run records | Tenant, connections, DLP and flows; environment-dependent | Less platform ownership; enterprise authority/content still need maintenance | Commercial service and connector terms | Calculate from real usage and platform quotes |

## 05 · Synthetic economics and seven-card report

A unit is a repeated procedural-guidance task, not a completed business transaction. All inputs are teaching assumptions; residual labor includes review, and unknown compliance/error losses are not treated as zero.

Assumptions: 250 units/month × 20 min/unit × $40.00/h. Manual baseline: $3,333.33/month. Setup amortization: 12 months.

| Synthetic path | Residual minutes/unit | Operations hours/month | Setup hours | Other assumed cost/month | Monthly TCO | Opportunity vs manual |

|---|---:|---:|---:|---:|---:|---:|

| Versioned guide (assumed) | 10 | 6 | 12 | $50.00 | $1,996.67 | $1,336.67 |

| Governed skill distribution (assumed) | 6 | 12 | 24 | $200.00 | $1,760.00 | $1,573.33 |

| Managed workflow (assumed, not a quote) | 4 | 10 | 60 | $800.00 | $2,066.67 | $1,266.67 |

```text
TCO = volume * residual_minutes / 60 * labor_rate
    + operations_hours * labor_rate
    + setup_hours * labor_rate / amortization_months
    + other_assumed_monthly_costs
```

These are sensitivity inputs, not vendor comparisons established by measurement. Success rate, latency, confidence, actual quote and actual savings: null.

## 06 · Enterprise introduction checklist

- [ ] Distinguish catalogs, distributors, tool protocols, business services and approval state.

- [ ] Assign an owner, scope, source, license and stopping conditions to each skill.

- [ ] Pin approved commits and installed content; approve restoration and upgrades separately.

- [ ] Review scripts, dependencies, install scope, shared directories and telemetry/egress policy.

- [ ] Test loading, permission denial and output contracts per client rather than extrapolating compatibility.

- [ ] Enforce writes through trusted identity, object scope, approval expiry and idempotency.

- [ ] Calculate procedural-reuse value alongside error review, maintenance and actual model cost.

- [ ] Retain version revocation and human handoff; a successful lock restore/install is not task success.

## Sources and provenance

- [Pinned skills CLI README](https://github.com/vercel-labs/skills/blob/248fea646fa7fdc2ebee05b7c083550047bc884b/README.md)

- [Agent Skills format overview; checked 2026-12-22](https://agentskills.io/home)

- [skills v1.12.2 first-party release](https://github.com/vercel-labs/skills/releases/tag/v1.12.2)

- [Copilot Studio overview](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)

[Sealed report](r5-skills-distribution.report.json) · 2026-12-23T00:55:51.788+08:00

Original analysis, not a redistribution of upstream code, screenshots or benchmark datasets.

# NOCA for enterprise desktop automation: prefer APIs and reserve computer use for interface gaps

> Language: English | [中文](r1-noca.faq.md) | [H5](r1-noca.en.html) | [7-Card](r1-noca.cards.en.html)

> anonymized_reported / synthetic · product_independently_reproduced=false · source_head: `e26b0e9b765433325c34fd5504e650d8fa470916`

## 01 · Executive summary

What it is: NOCA is an experimental toolkit connecting model planning, desktop/browser/terminal actions and execution records. It is not an RPA platform with an established enterprise SLA. Its useful starting point is an old application with a clear human workflow but no suitable API.

Selection in one sentence: prefer structured calls through stable business APIs or controlled MCP tools; trial NOCA when a GUI is unavoidable and platform engineering is available; compare Copilot Studio computer use and Power Automate desktop flows first when Windows and Power Platform dominate and reducing self-management is the priority.

The value is reducing time spent on low-risk, reversible lookup, extraction and draft preparation, not replacing every human interaction. Keep approvals, payments, sending, deletion and external publication in existing business authorization systems.

## 02 · Customer and architect Q&A

### Q1: Where should a customer with ERP, CRM and desktop applications start?

Inventory tasks rather than products: requester, data read, writes, reversibility and current handling time. Route API-backed queries through a gateway with a least-privilege service identity. Stable browser elements and fixed steps can favor deterministic Playwright automation. Reserve computer-use trials for native desktop work, changing layouts or genuine interface gaps. A suitable first task is reading an order status in an isolated test system and drafting a summary, not autonomously approving purchasing and payment.

### Q2: What distinguishes NOCA from a browser-only agent?

The upstream design has three target-side controllers: Computer, Browser and Terminal. The agent runs in an OpenShell sandbox while controllers run on a separate target machine/user session. Multiple interfaces can complete the same task, which also means disabling browser writes does not automatically disable terminal or desktop writes. Constrain all three action paths separately and bound the final impact through actual target-system permissions. Agent-container filesystem isolation does not establish isolation of the target desktop, account or business data.

### Q3: How can it join an enterprise architecture without becoming the authority system?

Authenticate the enterprise frontend and pass requests through an API gateway. A backend workflow checks tenant, task type, data scope and budget before creating an execution request with a task ID. The NOCA operator starts and inspects tasks; model routing keeps provider keys outside the agent sandbox; the target uses a dedicated low-privilege account. Return results to a draft area and let the business approval API check requester and approver before idempotent submission. APIM, Entra ID, Key Vault and Monitor are proposed enterprise integrations, not complete integrations automatically supplied by NOCA.

### Q4: Can a Windows customer simply install it as an enterprise service?

Do not infer complete native Windows operator support from support for Windows targets. The official overview checked here lists a qualifying Linux operator or Apple Silicon macOS; WSL2 must meet Linux requirements. Targets need a logged-in interactive session and platform permissions. Operations also cover the Linux container engine, OpenShell, image verification, target sessions, model endpoints and log retention. Before procurement, verify application sessions, MFA, lock screens, restart recovery and software licensing rather than treating a developer demonstration as an unattended-operations commitment.

### Q5: When is a managed option simpler, and does management remove the risk?

Organizations with Power Platform, Windows operations and standard approval flows should generally evaluate managed machines/desktop flows and Copilot Studio integration costs first. NOCA better suits teams prepared to self-manage and needing model choice and experimental control. Managed does not mean governance-free: official documentation warns that maker-provided credentials can let shared-agent users act with the maker's permissions; operation allowlists also do not necessarily prevent a page from opening. Check tenant boundaries, credentials, DLP, reviewers, region/license eligibility and actual availability rather than comparing only open-source license cost with seat price.

### Q6: How do we know a pilot creates value rather than only looking successful?

Seal the same sanitized task set and record manual handling, model calls, human review, failure rework, final business outcomes and auditability. Confirm completion by reading back from the target system, not by accepting the agent's claim. Cover read-only work, allowed drafts, unauthorized writes, expired sessions and duplicate submissions. A quickly completed wrong task is not a saving. The calculation below only explains how to include labor and operations in TCO. NOCA, models and a real business pilot were not executed here; success rate, latency, confidence and cloud quotes remain null.

## 03 · Visual decision and architecture guide

```mermaid
flowchart TD
  A[Enterprise task] --> B{Stable authorized API or MCP tool?}
  B -->|Yes| C[API gateway and scoped service identity]
  B -->|No| D{Stable browser workflow?}
  D -->|Yes| E[Evaluate deterministic browser automation]
  D -->|No| F{Platform engineering and isolated targets available?}
  F -->|Yes| G[Controlled NOCA pilot]
  F -->|No| H[Evaluate managed desktop automation or keep human handling]
  G --> I[Business approval and independent result readback]
  H --> I
```

```mermaid
flowchart TB
  U[Enterprise frontend] --> G[Identity and API gateway]
  G --> W[Workflow: task scope, budget, approval]
  W --> O[NOCA operator control plane]
  O --> S[Agent in OpenShell sandbox]
  S --> R[Model router outside sandbox]
  R --> M[Approved model endpoint]
  S --> C[Authenticated HTTPS target controllers]
  C --> T[Separate target desktop session]
  T --> D[Business application with least-privilege account]
  D --> V[Independent readback and draft review]
  V --> P[Existing business approval API]
  W -.-> A[Audit and observability]
  V -.-> A
```

```mermaid
sequenceDiagram
  participant User as Requester
  participant WF as Enterprise workflow
  participant Agent as NOCA sandbox
  participant Target as Isolated target session
  participant System as Business authority
  User->>WF: Read order and prepare a draft
  WF->>System: Check requester scope
  System-->>WF: Scoped authorization
  WF->>Agent: Task ID and bounded request
  Agent->>Target: Read approved application
  Target-->>Agent: Observations
  Agent-->>WF: Draft and execution evidence
  WF->>System: Independent result readback
  System-->>WF: Verified business state
  WF-->>User: Review draft; no automatic commit
```

![NVIDIA/NOCA](r1-noca.architecture.en.svg)

## 04 · Decision matrix

| Option / position | Use case | Integration | Operations | License | TCO |

|---|---|---|---|---|---|

| API / controlled MCP: Structured business calls | Reads/writes with stable APIs | API contract and identity integration; moderate upfront | Connectors, rate limits and idempotency; typically fewer session concerns | Per tool/service; MCP is not a single product license | Integration effort versus lower session maintenance; quote pending |

| Playwright: Deterministic browser automation | Web workflows with stable steps/elements | Tests and selector maintenance; moderate | Browser runtime and page-change maintenance | Apache-2.0 | No general desktop coverage; include maintenance labor |

| browser-use: Model-driven browser agent | Web tasks requiring semantic decisions | Model, browser sessions and tool boundaries; moderate/high | Own session, model-cost and recovery operations | MIT | Measure model and browser costs |

| NOCA: Experimental desktop/browser/terminal toolkit | Controlled cross-application trials without APIs | Operator, containers, targets and three controllers; high | Own both boundaries, target sessions, images and audit | NVIDIA code Apache-2.0; dependencies have separate terms | Free source is not zero TCO; no measured quote here |

| Copilot Studio / Power Automate: Managed agent and desktop business automation capabilities | Organizations with Windows/Power Platform governance | Machines, connections, licensing, approvals and DLP; environment-dependent | Reduces some platform ownership; app/credential governance remains | Commercial terms; verify region/license eligibility | Use tenant-specific quotes and capacity; no quote supplied here |

## 05 · Synthetic economics and seven-card report

All inputs are teaching assumptions, not vendor prices or measurements. Residual handling includes review and rework allowance. Path success rates, latency, real cloud quotes and actual savings were not measured.

Assumptions: 1000 units/month × 12 min/unit × $40.00/h. Manual baseline: $8,000.00/month. Setup amortization: 12 months.

| Synthetic path | Residual minutes/unit | Operations hours/month | Setup hours | Other assumed cost/month | Monthly TCO | Opportunity vs manual |

|---|---:|---:|---:|---:|---:|---:|

| Structured API path (assumed) | 2 | 8 | 100 | $250.00 | $2,236.67 | $5,763.33 |

| Controlled NOCA trial (assumed) | 4 | 24 | 80 | $400.00 | $4,293.33 | $3,706.67 |

| Managed path (assumed, not a quote) | 3 | 10 | 40 | $900.00 | $3,433.33 | $4,566.67 |

```text
TCO = volume * residual_minutes / 60 * labor_rate
    + operations_hours * labor_rate
    + setup_hours * labor_rate / amortization_months
    + other_assumed_monthly_costs
```

These are sensitivity inputs, not vendor comparisons established by measurement. Success rate, latency, confidence, actual quote and actual savings: null.

## 06 · Enterprise introduction checklist

- [ ] Model the target and agent sandbox as separate authority boundaries; constrain browser, terminal and desktop paths separately.

- [ ] Compare API/MCP, deterministic browser automation and managed desktop flows; document why computer use is still needed.

- [ ] Use sanitized tasks, dedicated least-privilege accounts and recoverable targets, not employees' personal sessions.

- [ ] Verify operator/target platforms, containers, sessions, MFA, restart recovery, model endpoints and regional licensing.

- [ ] Bind approval to task, target, version and expiry; make production writes idempotent with independent system readback.

- [ ] Include human review, rework, target machines, retention and platform operations in actual TCO.

- [ ] Redact and retain approval/action logs under enterprise privacy policy; never expose screenshots, credentials or customer data in public reports.

- [ ] Preserve Apache-2.0 and third-party notices; review models, target software and external-content terms separately.

## Sources and provenance

- [Pinned NOCA README](https://github.com/NVIDIA/NOCA/blob/e26b0e9b765433325c34fd5504e650d8fa470916/README.md)

- [Pinned NOCA architecture](https://github.com/NVIDIA/NOCA/blob/e26b0e9b765433325c34fd5504e650d8fa470916/docs/architecture.md)

- [Official NOCA overview; checked 2026-12-22](https://docs.nvidia.com/noca/docs/overview)

- [Copilot Studio computer use; checked 2026-12-22](https://learn.microsoft.com/en-us/microsoft-copilot-studio/computer-use)

- [Playwright official repository / license](https://github.com/microsoft/playwright)

- [browser-use official repository / license](https://github.com/browser-use/browser-use)

[Sealed report](r1-noca.report.json) · 2026-12-22T23:51:30.342+08:00

Original analysis, not a redistribution of upstream code, screenshots or benchmark datasets.

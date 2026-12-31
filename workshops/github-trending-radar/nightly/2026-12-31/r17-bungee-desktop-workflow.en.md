# Bungee enterprise desktop automation FAQ: human approval, undo limits and Windows selection

> English | [中文](r17-bungee-desktop-workflow.md) · sherwinvishesh/bungee · 2026-12-31 · Round 17
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Assess bounded Bungee assistance for Mac desktop tasks that lack adequate APIs and retain human oversight. Compare Power Automate desktop flows for Windows, Playwright for web-only tasks, and use existing business APIs first. Bungee's undo/human-approval descriptions are source-reported designs, not independently verified enterprise safety or unattended-operation commitments.

Organize approved files or prepare forms/cross-app drafts, reducing repetitive work in legacy software. Measure accepted-task handoff/rework. Sending/paying/publishing/access grants/permanent deletion have external effects that later undo cannot replace prior approval for.

## Customer and architect Q&A

### Q1: How should I choose desktop agents, RPA, browser automation or business APIs?

Prefer approved APIs over screen simulation when they operate stable business objects. For web-only work, Playwright offers structured page state/assertions/browser contexts, not all desktop apps. Compare Power Automate desktop flows for rule-based Windows workflows across modern/legacy apps/Excel/files, verifying accounts/licenses/run modes. Assess Bungee for model-guided Mac cross-app work with real human approval. Disqualify mismatched platforms/scopes before cost comparison; MCP connectivity is not cross-platform maturity.

### Q2: How should desktop execution fit enterprise identity, approval and observability?

Bind requester/machine/apps/data/acceptance; use a controlled dedicated desktop and least privilege, not an employee's whole environment. Hosts send only necessary screen/context to approved models; local policy/real approval gate actions and independent state/receipts confirm outcomes. Assign desktop write ownership to avoid human/multi-agent collisions; reobserve after interruption/app changes/failures. Governance owns app allowlists/identity/model egress/approval/retention; execution observes/clicks/fills/undoes limited changes. Correlate task/approved target/action/outcome without indiscriminate sensitive-screen storage.

### Q3: What do snap back, approval prompts and source tests actually establish?

Pinned README retains real human approval for irreversible sends/payments/publications/deletion; agents/CLI/synthetic input cannot approve for the user. It does not promise unsending or label uncertain undo as successful. Accept these designs per actual app/task; journals are not transaction rollback. macOS is supported; Linux/Windows builds/distribution do not establish verified Windows machines. Upstream distinguishes stand-in and real desktops; no model scores/installations/desktop jobs were reproduced here. With coding agents doing inference, screens still go to their model provider, not necessarily local-only processing.

## Visual selection and integration

![Numbered enterprise responsibility flow](r17-bungee-desktop-workflow.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Human-supervised Mac cross-app assistance?"}
 B -->|Yes| C["sherwinvishesh/bungee + reviewed pilot"]
 B -->|No| D["Compare Playwright / Power Automate desktop flows / Business API + existing workflow"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Business intake / Requester, apps, machine, acceptance"]
 N1["Governance / Identity, app scope, model egress"]
 N2["Execution environment / Controlled desktop, write owner"]
 N3["Observe and plan / Current screen, target, reversible steps"]
 N4["Human approval / Consequential actions, actual targets"]
 N5["Tool execution / Click, fill, pause, limited undo"]
 N6["Independent verification / Target state, business receipts"]
 N7["Operations review / Failures, rework, logs, full TCO"]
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
| Bungee | Human-supervised Mac cross-app assistance | Medium–high apps/screens/models/approval/state work | Own desktop/models/access/upgrades/state changes | Root Apache-2.0; models/clients separate | Hold for Windows needs; source design is not enterprise certification |
| Playwright | Structured web automation/testing | Adapt pages/identity/assertions, not all desktop apps | Own browsers/auth state/scripts/runtime | Root Apache-2.0; target-site terms separate | Compare for web-only tasks without pixel inference at every step |
| Power Automate desktop flows | Rule-based Windows desktop/system workflows | Reuse actions/recording; accept accounts/apps/failures | Govern machines/sessions/run modes/connections/releases | Commercial platform; verify accounts/entitlements | Assess existing Windows governance; no blanket-free unattended claim |
| Business API + existing workflow | Operate authorized business objects/state directly | Low with adequate APIs; add state/approval | Reuse service identity/audit/transaction boundaries | API/connector/platform contracts | Prefer before screens to reduce UI-change dependence |

Desktop agents reach UI-only tasks but inherit interface/session/egress responsibilities. Real approval for irreversible effects and independent outcomes matter more than broad undo promises.

## Planning ROI / TCO and 7-card evidence

Synthetic budget: 60 equally accepted simple tasks monthly with 0.15 review hours per automated task. Compare only matching platforms/scopes; amounts are not Bungee results or RPA quotes.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 60 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual operation baseline | 0.5 | 0 | 0 | 0 | 0 | 0 | 2400.00 |
| Human-supervised desktop-agent scenario | 0.15 | 6 | 16 | 60 | 90 | 0 | 1456.67 |
| Enterprise desktop-RPA scenario | 0.15 | 4 | 24 | 150 | 60 | 200 | 1610.00 |
| Web-only automation scenario | 0.15 | 4 | 20 | 80 | 60 | 0 | 1313.33 |

Measure approvals/focus-state changes/rework/dedicated machines/model screen processing/licenses/recovery. Reruns/undo do not cancel irreversible actions; unattended success/real-desktop latency were not measured.

[7-card evidence deck](r17-bungee-desktop-workflow.cards.en.html) · [Interactive learning page](r17-bungee-desktop-workflow.en.html) · [Sealed topic data](r17-bungee-desktop-workflow.report.json)

## Enterprise adoption checklist

- [ ] Compare approved business APIs/web automation before desktops.
- [ ] Verify supported platforms, not just Windows packages.
- [ ] Use dedicated controlled desktops with minimum app/data access.
- [ ] Identify model/client destinations for screens/context.
- [ ] Require real human approval for consequential sends/payments/releases/access/deletion.
- [ ] Assign desktop write ownership/interruption/target-change handling.
- [ ] Separate reversible journals from irreversible business outcomes.
- [ ] Measure equal-quality TCO on real target apps, not stand-in/model scores.

**Public sources**:
- [Pinned Bungee platform status, real human approval, undo limits and stand-in versus real-desktop evidence](https://github.com/sherwinvishesh/bungee/blob/cbd90c025628c5c47e902bbb77b8e592e11d0941/README.md)
- [Pinned Playwright browser contexts, web assertions, CLI/MCP and Apache-2.0 source](https://github.com/microsoft/playwright/blob/b9dd2262a6182174ae56cfea5b7fd6c008f79da6/README.md)
- [Microsoft official desktop-flow Windows application scope and account boundaries; accessed 2027-01-01](https://learn.microsoft.com/en-us/power-automate/desktop-flows/introduction)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

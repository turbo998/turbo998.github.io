# AutoGen migration FAQ: archived source, not a default for new projects

> English | [中文](r63-autogen-existing-application-migration.md) · microsoft/autogen · 2026-12-31 · Round 63
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

The API confirms archived=true and the pinned notice ends Microsoft maintenance/recommends Agent Framework. This study is only for existing-app freeze/inventory/migration, not new adoption. Archive date is unknown, not the last release/push time, and SDK archival is not every model/cloud service shutdown.

Existing apps need to preserve tools, history and records while transferring maintenance duties. Prioritize continuity and no duplicate writes, not legacy internals. No archived package, server, migration or model ran.

## Customer and architect Q&A

### Q1: How should existing apps respond, and why not start new work from this archive?

Freeze actual dependencies/deployments, inventory tools/code/data/credentials/sessions/receipts, then select official or adequately maintained alternatives. The notice ends Microsoft fixes/support; stars/stale footer wording do not restore it. Preserve API NOASSERTION while distinguishing MIT code/CC BY4.0 docs and separate model/extension/service rights. Explicitly own transition risk, not new-project default adoption.

### Q2: Which contracts must survive moving old multi-agent conversations into workflows?

Map real task state/messages/schemas/execution/termination/approval/checkpoints/cancellation, not class names alone. Client/message/session/team/workflow contracts differ; state may move to explicit sessions. Test tool-loop defaults, request-response review, checkpoints and multi-message outputs. Shadow reads first, deduplicate writes with stable IDs/receipts. Loaded history does not restore executors/files/valid approval.

### Q3: What limits apply to Studio, historical generations, languages and target support?

Studio is a prototype UI, not a governed production app. Historical 0.2/AgentChat/Core/.NET/independent similarly named projects are not one compatible package. The Python-focused migration matrix is versioned, not every current target's complete capability list. Verify pinned packages rather than invent equivalents. Regress errors/duplicates/late approval/budget/data scope on equal tasks without promised performance/quality gains.

## Visual selection and integration

![Numbered enterprise responsibility flow](r63-autogen-existing-application-migration.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Transition/inventory/migration only?"}
 B -->|Yes| C["microsoft/autogen + reviewed pilot"]
 B -->|No| D["Compare Agent Framework migration / Existing maintained runtime / Managed business-agent service"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Freeze / Actual packages, deployment, owner"]
 N1["Inventory / Tools, data, state, receipts"]
 N2["Target / Successor, existing runtime, managed"]
 N3["State / Agent history, sessions, checkpoints"]
 N4["Rights / Actor, tool scope, human review"]
 N5["Regression / Termination, errors, duplicates, budget"]
 N6["Cutover / Read shadow, write dedup, rollback"]
 N7["Retirement / History, files, credentials, resources"]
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
| Frozen existing AutoGen app | Transition/inventory/migration only | Freeze dependencies/rights/control changes | Explicit enterprise transition ownership | MIT code/CC docs; API unclassified | Archived, no continuing Microsoft fixes |
| Agent Framework migration | Official successor/new application foundation | Sessions/workflows/review/client mapping | Target regression/observation/recovery | Target/provider/service rights | Not a rename/automatic state migration |
| Existing maintained runtime | Existing maintained framework/workflow | Accept business contracts, not old APIs | Reuse app/platform ownership | Framework/hosting/model rights | Avoid unnecessary additional rewrites |
| Managed business-agent service | Standard low-code/connectors | Identity/data/channels/release migration | Cloud/business governance | Feature/model/service contracts | Compare delivery/operations, not old popularity |

Leaving an archive costs engineering; unclear maintenance is not free operating savings. Preserve business rights/state/side-effect contracts before API convenience.

## Planning ROI / TCO and 7-card evidence

Synthetic: 2400 equally accepted support tasks/month; manual 0.25h, existing/migrated apps retain 0.10h. Transition/regression/model/cloud costs are budgets, not assumed upstream support.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 2400 tasks/month; $100/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual support baseline | 0.25 | 0 | 0 | 0 | 0 | 0 | 60000.00 |
| Time-bounded transition | 0.1 | 30 | 144 | 500 | 1100 | 0 | 29800.00 |
| Maintained-target migration | 0.1 | 20 | 264 | 550 | 1100 | 0 | 29850.00 |
| Managed business-solution scenario | 0.1 | 14 | 168 | 850 | 1100 | 700 | 29450.00 |

Generations/tools/code/state/dual-run dedup/cleanup/languages drive migration cost. Quality/speed/compatibility/latency unmeasured.

[7-card evidence deck](r63-autogen-existing-application-migration.cards.en.html) · [Interactive learning page](r63-autogen-existing-application-migration.en.html) · [Sealed topic data](r63-autogen-existing-application-migration.report.json)

## Enterprise adoption checklist

- [ ] Pin archive/maintenance evidence; retain unknown dates.
- [ ] No new-adoption recommendation; own transition duties.
- [ ] Separate code/docs/extensions/model rights.
- [ ] Inventory generations/languages/Studio/target packages.
- [ ] Map session/checkpoint/tool/review contracts.
- [ ] Regress loops/termination/errors/budget/scope.
- [ ] Close read-shadow/write-dedup/receipts/rollback.
- [ ] Plan retirement of executors/files/credentials/resources.

**Public sources**:
- [Pinned archived AutoGen notice · 8390985108cb1e3881f5f7297765758d8ad2540c](https://github.com/microsoft/autogen/blob/8390985108cb1e3881f5f7297765758d8ad2540c/README.md)
- [Official API archive observation; exact capture in local evidence JSON](https://api.github.com/repos/microsoft/autogen)
- [Fixed MIT code license](https://github.com/microsoft/autogen/blob/8390985108cb1e3881f5f7297765758d8ad2540c/LICENSE-CODE)
- [Fixed CC BY4.0 documentation license](https://github.com/microsoft/autogen/blob/8390985108cb1e3881f5f7297765758d8ad2540c/LICENSE)
- [Microsoft official Python-focused migration guidance](https://learn.microsoft.com/en-us/agent-framework/migration-guide/from-autogen/)
- [Microsoft official managed low-code alternative](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

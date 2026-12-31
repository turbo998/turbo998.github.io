# Semantic Kernel enterprise selection: plugin reuse and Agent Framework migration FAQ

> English | [中文](r62-semantic-kernel-enterprise-migration.md) · microsoft/semantic-kernel · 2026-12-31 · Round 62
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Inventory existing plugins/providers/sessions/business gates before phased migration to Agent Framework. Evaluate the successor/managed alternatives for new work. Nonarchived repository/package releases do not eliminate migration planning; a successor announcement is not a shutdown date. This is application SDK migration, not kernel engineering.

Use for existing business assistants that must preserve APIs, identity and knowledge investment. Migration targets maintainability and lifecycle clarity, not promised quality or speed. No code migration, hosted resource, plugin or model ran.

## Customer and architect Q&A

### Q1: How should SK maintenance, Agent Framework migration, managed services or rewriting be chosen?

Keep adequate stable apps pinned with a support/upgrade plan rather than rewrite for novelty. Pilot new needs through official migration guidance. Pinned README describes successor 1.0/stable support, not certification of every deployment. Compare managed low code or adequate existing runtimes by task. SDK/hosted service/business app differ; separate MIT/model/plugin/successor/service rights.

### Q2: How should plugins, sessions and identity migrate?

Inventory actors/workload identities/data/tools/approvers, then map schemas/DI/messages/streams/provider options/state. Simpler registration does not migrate auth/review filters automatically. Bind old threads/new sessions/history/resource IDs to real owners. Use explicit production credentials rather than developer discovery chains. Canary reads first; preserve idempotent write IDs/receipt reconciliation and avoid duplicate side effects.

### Q3: What must not be assumed about languages, hosted cleanup and migration benefit?

Verify language/provider/workflow support by actual packages/guidance; language releases are not one platform version. Generic AgentSession does not expose universal hosted-history deletion, so track resources/clean up through supported providers. Recheck state/tool rights/errors/cancellation/observation. Framework, provider-service and retention lifecycles differ; no equal-task run means no speed/savings/compatibility claim.

## Visual selection and integration

![Numbered enterprise responsibility flow](r62-semantic-kernel-enterprise-migration.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Adequate existing business assistant?"}
 B -->|Yes| C["microsoft/semantic-kernel + reviewed pilot"]
 B -->|No| D["Compare Phased Agent Framework migration / Managed business-agent service / Existing alternative runtime"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Inventory / Use case, versions, business owner"]
 N1["Identity / User, tenant, workload credentials"]
 N2["Mapping / Plugins, schemas, providers, events"]
 N3["Sessions / History, resource IDs, storage"]
 N4["Gates / Data scope, approval, idempotent receipts"]
 N5["Regression / Read canary, write dedup, errors"]
 N6["Cutover / Versions, traffic, cleanup, rollback"]
 N7["Operations / Framework, service, retention lifecycles"]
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
| Maintain pinned Semantic Kernel | Adequate existing business assistant | Limited change/explicit upgrade plan | Existing SDK/provider/business gates | Pinned MIT; plugin/model rights separate | Nonarchived is not no roadmap review |
| Phased Agent Framework migration | Official successor/new needs | Plugin/session/event/approval mapping | Version regression/cleanup/rollback | Successor/provider/service rights | Not a rename/automatic state migration |
| Managed business-agent service | Standard low-code/managed workflows | Identity/connectors/data/release | Cloud/business governance | Service/feature/model terms | Compare delivery/ongoing operations |
| Existing alternative runtime | Existing language/runtime fit | Equal business/tool/recovery cases | Existing platform/app ownership | Framework/hosting/model terms | Avoid another rewrite without value |

Migration can align maintenance while losing implicit session/filter/receipt rules. Preserve business contracts before reducing framework boilerplate.

## Planning ROI / TCO and 7-card evidence

Synthetic: 2400 equally accepted support tasks/month; manual 0.25h, both existing/migrated apps retain 0.10h. No automatic quality improvement; engineering/cloud/models are budgets.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 2400 tasks/month; $100/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual support baseline | 0.25 | 0 | 0 | 0 | 0 | 0 | 60000.00 |
| Pinned SK maintenance | 0.1 | 26 | 144 | 500 | 1100 | 0 | 29400.00 |
| Phased migration scenario | 0.1 | 20 | 240 | 550 | 1100 | 0 | 29650.00 |
| Managed business-solution scenario | 0.1 | 14 | 168 | 850 | 1100 | 700 | 29450.00 |

Plugins/languages/hosted history/dual-run dedup/regression/cleanup drive migration cost. Quality/speed/compatibility/latency unmeasured.

[7-card evidence deck](r62-semantic-kernel-enterprise-migration.cards.en.html) · [Interactive learning page](r62-semantic-kernel-enterprise-migration.en.html) · [Sealed topic data](r62-semantic-kernel-enterprise-migration.report.json)

## Enterprise adoption checklist

- [ ] Let business gaps drive migration.
- [ ] Inventory languages/plugins/providers/state.
- [ ] Preserve actors/workload identity/data scope.
- [ ] Regress approval/filter/error/idempotent receipts.
- [ ] Map threads/sessions/resource IDs.
- [ ] Verify hosted deletion/retention per provider.
- [ ] Plan read canary/write dedup/cutover/rollback.
- [ ] Separate announcements/support deadlines/measured value.

**Public sources**:
- [Pinned Semantic Kernel · f63e0ed87184485933684c2178660f161731f73e](https://github.com/microsoft/semantic-kernel/blob/f63e0ed87184485933684c2178660f161731f73e/README.md)
- [Microsoft official SDK/application scope](https://learn.microsoft.com/en-us/semantic-kernel/overview/)
- [Official language-specific migration, session and provider cleanup guidance](https://learn.microsoft.com/en-us/agent-framework/migration-guide/from-semantic-kernel/)
- [Microsoft official managed low-code alternative](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

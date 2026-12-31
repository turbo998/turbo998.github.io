# Migrating an existing Flowise estate: archival, licensing and replacement architecture FAQ

> English | [中文](r32-flowise-existing-estate-migration.md) · FlowiseAI/Flowise · 2026-12-31 · Round 32
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Current REST reports archived=true and the pinned README confirms archival. The official announcement lists July 29 freeze, August 13 archival and August 31 core-team EOL, so HOLD default new enterprise adoption. Existing deployments should inventory dependencies, data and maintenance ownership before comparing controlled maintenance/trusted forks with Dify, Langflow, code or managed alternatives.

The business problem is continuity of existing support, knowledge and automation without wider rights or uncontrolled history/cost, not rewriting everything immediately. Archival does not instantly stop deployed code, but original-team support and dependency maintenance cannot be assumed active. Stars and old tutorials do not replace lifecycle and contract review.

## Customer and architect Q&A

### Q1: How should I choose internal maintenance, a fork or replatforming?

Consider bounded continuation only with named maintainers, dependency updates, isolation and rollback. Copying a fork without a real team does not solve EOL. Prefer active options for new needs: Dify app/knowledge canvases, Langflow Python authoring/runtime, code frameworks for platform teams and managed platforms such as Copilot Studio for existing governance/channels. Verify versions/rights and do not promise one-click flow portability.

### Q2: What should the migration architecture and cutover sequence be?

Stabilize entry points and authenticated-user mapping behind the enterprise gateway and restrict new flows/external writes. Inventory flows/versions, model/tool connections, credential references, sources, sessions, files and receipts. Regress both platforms against the same business API contract for rights, abstention, review, failures, timeouts and budgets. Shadow/parallel-test, authorize staged cutover and retain rollback/history access. Drain schedules/webhooks/jobs and revoke old credentials before retirement to prevent double effects.

### Q3: What evidence limits apply to dates, documentation, rights and migration?

Dates come from the official announcement/archive banner, not pushed_at. One docs.flowiseai.com DNS failure does not prove permanent universal unavailability. Pinned 9291856d… LICENSE.md is mixed: ordinary portions Apache-2.0, enterprise/specially noticed files commercial, dependencies separately licensed. The README shorthand does not license unrestricted commercial use of every file. No export/import, history migration or target regression was run; compatibility, quality and downtime remain unmeasured.

## Visual selection and integration

![Numbered enterprise responsibility flow](r32-flowise-existing-estate-migration.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Short-term continuity, not new adoption?"}
 B -->|Yes| C["FlowiseAI/Flowise + reviewed pilot"]
 B -->|No| D["Compare Maintained fork / Active visual/code platform / Managed enterprise platform"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Lifecycle gate / New-adoption HOLD, estate owner"]
 N1["Inventory / Flows, data, rights, dependencies"]
 N2["Stable entry / Identity, gateway, business contract"]
 N3["Candidate / Active platform or maintained fork"]
 N4["Regression / Knowledge, tools, review, failures"]
 N5["Cutover / Batches, rollback, history access"]
 N6["Retirement / Drain jobs, stop triggers, revoke keys"]
 N7["Operations / Maintenance, support, rights, TCO"]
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
| Existing Flowise maintenance | Short-term continuity, not new adoption | Inventory/isolation/patches/rollback; high | Real internal maintenance/on-call | Apache portions/commercial exceptions/dependencies | Low initial migration is not low long-term duty |
| Maintained fork | A real team owns lifecycle | Release/compatibility/patches/supply chain; high | Named fork support owner | Original commercial/dependency terms remain | Full maintenance, not repository copying |
| Active visual/code platform | Replace by app/knowledge/engineering need | Reaccept flows/identity/data/tools; high | Operate by selected platform | Pin source/plugin/product rights | Migration cost for sustainable ownership |
| Managed enterprise platform | Reuse channels/connectors/governance | Contract/identity/history migration; medium-high | Provider plus business responsibility | Plan/connector/commercial service | Support purchase plus switching cost |

Neither immediate shutdown nor indefinite continuation is automatic. Decide continuity, maintenance ownership, mixed licensing and reversible migration together.

## Planning ROI / TCO and 7-card evidence

Synthetic: 1200 equally accepted support tasks/month; manual 0.25h, assisted retains 0.10h. Maintenance/migration/hosting inputs are budgets, not prices or EOL risk probabilities.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 1200 tasks/month; $100/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual processing baseline | 0.25 | 0 | 0 | 0 | 0 | 0 | 30000.00 |
| Internal continuation | 0.1 | 40 | 96 | 500 | 900 | 0 | 18200.00 |
| Migrate to active owned platform | 0.1 | 24 | 360 | 550 | 900 | 0 | 18850.00 |
| Migrate to managed platform | 0.1 | 12 | 300 | 700 | 900 | 800 | 18100.00 |

No unmeasured vulnerability/downtime probability is assigned. Rework, history, dependency patches, duplicate-effect prevention and support can dominate. Fixed budgets are not scaling prices.

[7-card evidence deck](r32-flowise-existing-estate-migration.cards.en.html) · [Interactive learning page](r32-flowise-existing-estate-migration.en.html) · [Sealed topic data](r32-flowise-existing-estate-migration.report.json)

## Enterprise adoption checklist

- [ ] HOLD new adoption; name estate/business maintainers.
- [ ] Use official lifecycle dates, not guesses.
- [ ] Inventory flows, identity, knowledge, files, key references.
- [ ] Review mixed rights and dependencies.
- [ ] Regress targets against the same business contract.
- [ ] Accept staged cutover, rollback and history access.
- [ ] Drain triggers/jobs, prevent duplicate writes, revoke old keys.
- [ ] Include maintenance, migration, support and TCO.

**Public sources**:
- [Pinned archived Flowise source · 9291856d1ea4a4ceea9f8fef8ce14f4f6c81e8eb](https://github.com/FlowiseAI/Flowise/blob/9291856d1ea4a4ceea9f8fef8ce14f4f6c81e8eb/README.md)
- [Official lifecycle announcement: freeze, archive and EOL](https://github.com/FlowiseAI/Flowise/discussions/6727)
- [Pinned mixed license and commercial exceptions](https://github.com/FlowiseAI/Flowise/blob/9291856d1ea4a4ceea9f8fef8ce14f4f6c81e8eb/LICENSE.md)
- [Public repository lifecycle state](https://api.github.com/repos/FlowiseAI/Flowise)
- [Langflow authoring/runtime replacement boundaries](https://docs.langflow.org/deployment-architecture)
- [Dify app/workflow replacement boundaries](https://docs.dify.ai/en/self-host/use-dify/build/workflow-chatflow)
- [Microsoft official managed-platform comparison](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

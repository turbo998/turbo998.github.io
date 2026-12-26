# DeskDive enterprise desktop control: local confirmation, MCP and data boundaries FAQ

> English | [中文](r42-deskdive-control-plane.md) · lymvista/DeskDive · 2026-12-26 · Round 42
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate controlled desktop tools/user takeover for existing agents; Freefall planner-voice, Browser Use web, APIs-RPA fixed steps. Control/models/observations-recording/approval differ; validate unattended/platform/signatures, not size/speed as safety.

Authorized agents inspect/prepare/perform bounded low-risk app tasks with pause/takeover/local confirmation. Reduce manual transfer at equal access/fresh targets/results, not broad desktop/MCP authority.

## Customer and architect Q&A

### Q1: When should I choose DeskDive, Freefall, Browser Use and RPA?

DeskDive central local control/approval with existing agents fits owned host access. Freefall planner-voice, browser agents web, APIs-RPA fixed work—compare task layers, not language/binary size. Define desktop need/takeover/platform/data/action policy and accept disclosed unverified capabilities, not claims as proof.

### Q2: How do MCP/models, observation, control and domain actions integrate?

Approve apps/windows/actions/data/models/budget, independently scope host callers/tasks. Bind every action to fresh targets/local policy, human confirmation/takeover/stop and sensitive-effect approval. Scope observations/model images/logs/recordings/memory per provider, LAN isn't local. Separate dispatch/app settlement/domain receipts and reconcile partial/uncertain effects with prompt cleanup/cancel.

### Q3: What unattended, egress, platform-signing and growth boundaries matter?

Standard confirmations not MCP-approved; locally chosen unattended can skip prompts, not enterprise authorization. Reporting/logs/files differ, redaction excludes some stderr/store false isn't retention. Platform/hardware/signing gaps need admission. Actual ~3.973h +26 selected cohort, not 24h/global. No install/desktop/MCP/benchmark execution.

## Visual selection and integration

![Numbered enterprise responsibility flow](r42-deskdive-control-plane.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Local desktop tools/unified control?"}
 B -->|Yes| C["lymvista/DeskDive + reviewed pilot"]
 B -->|No| D["Compare Freefall / Browser Use / API / deterministic RPA"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Task / Subject, apps, actions, data, budget"]
 N1["Host/entry / MCP-CLI-UI callers and scopes"]
 N2["Observation / Fresh windows, images, semantics, exclusions"]
 N3["Local control / Modes, policy, confirmation"]
 N4["Models / Planner-decider, media, providers"]
 N5["Execution/takeover / Human, pause, stop, cleanup"]
 N6["Settlement / Partial-uncertain, app state, receipts"]
 N7["Operations / Retention, signatures, platforms, TCO"]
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
| DeskDive | Local desktop tools/unified control | Hosts/agents/apps/modes/access, medium–high | Own platforms/approval/observation/settlement | MIT OR Apache; models/platforms separate | Less transfer, retained admission/privacy/review |
| Freefall | Planner-voice-screen desktop agent | Models/hosts/apps/capture, medium–high | Modes/preview/software admission | MIT code; models/assets separate | Assistance versus media/runtime duties |
| Browser Use | Browser agents/varying pages | Browsers/logins/models/tasks, medium–high | Pages/REPL/screenshots/retention/acceptance | MIT library; cloud/models separate | Web scope, not desktop authority |
| API / deterministic RPA | Fixed resources-pages/domain steps | Interfaces/identity/state/receipts, medium | Changes/logins/results/upkeep | API/framework/RPA-service terms | Less open-agent cost for stable tasks |

Local control separates models/approval, not OS/media/log-recording/settlement acceptance. Start guide/synthetic, retain takeover/approval, not small/local/store-false safety claims.

## Planning ROI / TCO and 7-card evidence

Synthetic teaching scenario: 300 desktop tasks/month at equal apps/access/targets/approval/results, baseline 0.2h/item with observation/platform/prompts/reconciliation review. USD assumptions, not product/model/RPA quotes.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 300 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual desktop-task baseline | 0.2 | 0 | 0 | 0 | 0 | 0 | 4800.00 |
| Controlled DeskDive scenario | 0.11 | 10 | 50 | 200 | 350 | 0 | 4323.33 |
| Fixed API/RPA scenario | 0.11 | 8 | 60 | 150 | 150 | 100 | 4080.00 |
| Hosted model/executor scenario | 0.11 | 6 | 40 | 300 | 350 | 300 | 4336.67 |

Add wrong targets/platform gaps/screens-logs/tokens/signing-admission/support. Posted actions not completion; no tool/ROI measurements.

[7-card evidence deck](r42-deskdive-control-plane.cards.en.html) · [Interactive learning page](r42-deskdive-control-plane.en.html) · [Sealed topic data](r42-deskdive-control-plane.report.json)

## Enterprise adoption checklist

- [ ] Authorize users/apps/actions/data/providers/budget.
- [ ] Separate MCP-host registration/full user rights.
- [ ] Bind fresh observation/windows/targets/modes.
- [ ] Local-human confirmation, independent unattended admission.
- [ ] Verify pause/stop/takeover/release-cleanup.
- [ ] Review reporting/logs/recording/memory/media egress.
- [ ] Separate hardware/signatures-hashes/settlement receipts.
- [ ] Compare errors/platforms/privacy/review/TCO at equal quality.

**Public sources**:
- [Pinned DeskDive README · 14618ab32119b60b5bb238c6bb4e2f7264d063ee](https://github.com/lymvista/DeskDive/blob/14618ab32119b60b5bb238c6bb4e2f7264d063ee/README.md)
- [Pinned unified local control/lineage/data boundaries; no low-level implementation deep dive](https://github.com/lymvista/DeskDive/blob/14618ab32119b60b5bb238c6bb4e2f7264d063ee/docs/architecture.md)
- [Current separate reporting/logs/files/media and retention caveats](https://deskdive.dev/what-leaves-your-computer/)
- [Pinned dual-license source notice](https://github.com/lymvista/DeskDive/blob/14618ab32119b60b5bb238c6bb4e2f7264d063ee/LICENSE-MIT)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

# Freefall enterprise desktop agents: screen consent, guide mode and controlled pilots FAQ

> English | [中文](r39-freefall-desktop-pilot.md) · walidboulanouar/freefall · 2026-12-26 · Round 39
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate guide/synthetic pilots for bounded employee desktop assistance; Browser Use web, APIs-RPA fixed actions, managed computer models still need scoped execution. Screen-voice/planner/decider/executor/approval differ, not popularity/self-judgments as safety/completion.

Employees learn/find/prepare in approved apps, reducing switching/training. Guide explains without default clicks/sends/deletes; real actions require authority/receipts. Measure assistance at equal data/access/results, not screen speed/fewer tokens.

## Customer and architect Q&A

### Q1: How should I choose Freefall, Browser Use, RPA and computer-use services?

Freefall screen-voice/planner-decider/desktop modes fit owned scoped pilots. Browser use web, APIs-RPA fixed steps, hosted computer models aren't enterprise isolation/approval. Select desktop need/data/platform/user takeover. Mac versus Windows-Linux preview differ; upstream benchmarks aren't current tests/SLA.

### Q2: How should screen, voice, decisions, execution and MCP integrate?

Approve task/apps-windows/data/providers/budget before capture; validate private-exclusion across frames/accessibility/voice/logs. Planner/decider candidates aren't reviewers. Bind fresh observations/targets/users/resources/modes and independently confirm sensitive effects. Keep stop-pause-takeover/dedupe/domain receipts, not done claims. Scope MCP-brain identities and redact keys/records/media, inspect originals on duplicates/audio loss/failure.

### Q3: What preview, signatures, private mode, MCP and popularity boundaries matter?

README: ad-hoc Mac/no notarization, unsigned Windows-Linux; hashes/SBOM/attestation not admission. Opt-in preview live sends media, app-private/local STT isn't all-offline. MCP no-app dry run/HTTP token/stdio host rights; guide not no egress. Actual ~2.973h selected cohort +102, not 24h/global. No install/screen-mic/actions/benchmark execution.

## Visual selection and integration

![Numbered enterprise responsibility flow](r39-freefall-desktop-pilot.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Desktop explanation/bounded multimodal assistance?"}
 B -->|Yes| C["walidboulanouar/freefall + reviewed pilot"]
 B -->|No| D["Compare Browser Use / API / deterministic RPA / Managed computer-use model + app"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Task / User, apps, data, budget approval"]
 N1["Capture / Screen, voice, windows, exclusions, consent"]
 N2["Planner/decider / Candidates, risk, fresh observations"]
 N3["Mode policy / Guide, dry run, allowed execution"]
 N4["Confirmation / Reviewer, resources, effects, expiry"]
 N5["Execution/takeover / Stop, pause, dedupe, receipts"]
 N6["MCP/host / Client identity, model keys, task scope"]
 N7["Operations / Signatures, privacy, failure, TCO"]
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
| Freefall guide / controlled desktop | Desktop explanation/bounded multimodal assistance | Hosts/apps/models/modes/access, medium–high | Capture/execution/preview/admission | MIT code; models/platform/assets separate | Value versus privacy/execution/review |
| Browser Use | Browser agents on varying pages | Browsers/logins/models/tasks, medium–high | Pages/screenshots/REPL/retention/acceptance | MIT library; cloud/models separate | Web fit, not desktop isolation |
| API / deterministic RPA | Fixed resources/pages/domain steps | Interfaces/identity/state/receipts, medium | Less open planning, retain changes/domain | API/framework/RPA/domain terms | Prefer fewer components on stable tasks |
| Managed computer-use model + app | Hosted visual decisions/owned executor | Models/data/executors/approval, high | Less model runtime, retain hosts/access/effects | Commercial; verify platforms/regions/retention | Count models/screens/execution/support/review |

Desktop assistance broadens continuous media/action risks. Start guide/synthetic, accept fresh targets/takeover/approval and software/privacy admission before production, not stars/self-judgment.

## Planning ROI / TCO and 7-card evidence

Synthetic teaching scenario: 300 assistance tasks/month at equal apps/data/access/targets/transactions, baseline 0.2h/item with screens/modes/errors/sensitive review. USD assumptions, not product/model/platform quotes.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 300 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual employee-assistance baseline | 0.2 | 0 | 0 | 0 | 0 | 0 | 4800.00 |
| Controlled desktop-guide scenario | 0.11 | 10 | 50 | 200 | 350 | 0 | 4323.33 |
| Fixed API/RPA scenario | 0.11 | 8 | 60 | 150 | 150 | 100 | 4080.00 |
| Hosted-model/executor scenario | 0.11 | 6 | 40 | 300 | 350 | 300 | 4336.67 |

Add wrong targets/audio-screen gaps/tokens/admission/privacy-logs/support. Done claims not success; no desktop-agent/ROI measurements.

[7-card evidence deck](r39-freefall-desktop-pilot.cards.en.html) · [Interactive learning page](r39-freefall-desktop-pilot.en.html) · [Sealed topic data](r39-freefall-desktop-pilot.report.json)

## Enterprise adoption checklist

- [ ] Define tasks/apps/data/providers/capture consent.
- [ ] Guide/dry-run synthetic first, no default effects.
- [ ] Separate planner/decider candidates/approval.
- [ ] Bind fresh observations/targets/resources/modes.
- [ ] Verify stop/pause/takeover/reconciliation/receipts.
- [ ] Authorize screens/voice/accessibility/logs/MCP by path.
- [ ] Separate preview/signatures/SBOM-hash/admission.
- [ ] Compare targets/models/privacy/review/TCO at equal quality.

**Public sources**:
- [Pinned Freefall README · 13a28e303a24765b232ed25aacf3e4ef0905ec2b](https://github.com/walidboulanouar/freefall/blob/13a28e303a24765b232ed25aacf3e4ef0905ec2b/README.md)
- [Comparable same-REST observation, not exact 24h](https://api.github.com/repos/walidboulanouar/freefall)
- [Pinned MIT source license; not software admission](https://github.com/walidboulanouar/freefall/blob/13a28e303a24765b232ed25aacf3e4ef0905ec2b/LICENSE)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

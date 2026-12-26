# Orca daily-badge leader study: cross-channel coding tasks, host access and independent approval FAQ

> English | [中文](r13-orca-team-governance.md) · stablyai/orca · 2026-12-26 · Round 13
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate Orca for owned hosts/multiagent worktrees/cross-channel continuity, managed coding agents for standard GitHub delegation and smaller workbenches for one backend. It leads this selected source-defined badge pool, not quality/maturity certification. Separate requesters/key owners/approvers before bot counts.

Leads receive CI investigations from GitHub/Slack/schedules; bots draft in worktrees, report evidence and wait for independent review. Reduce switching/shared-checkout conflicts/repeated diagnosis and improve reviewable turnaround, not comments/confidence/default full access as merge approval. Enterprise repo/host/user policies still govern tools/code.

## Customer and architect Q&A

### Q1: How should I select Orca, owned session workbenches and GitHub managed agents?

Docs place bots on chosen hosts with signed-in agents for chats/channels/schedules and worktree workers. Pilot for host/multiagent/remote needs; compare managed agents for standard tasks/less operations and smaller workbenches for single sessions. Compare entry/data/runtime ownership, not workbenches versus SDKs as peers. Badges are sampled popularity, not governance/ROI.

### Q2: How do requests, events, webhooks, hosts and approvals form an end-to-end architecture?

Upstream identity/task policy constrains repos/hosts/actions/data, with separate connector rules—not automatic enterprise IdP. Who-can-ask checks requests, but approved users act with owner's access and can approve; SoD needs independent review/control. Events/webhooks differ and require separate pause/signing/URL/replay/dedupe. Worktrees separate changes, not host keys/networks/egress. Bind approvals/actions/versions/people and complete on real receipts with failure/pause/cancel/reconnect audit.

### Q3: What default access, cloud data, memory and revocation boundaries matter?

Docs: default full access can be inherited; select approval-capable agents/change new chats, existing chats keep settings. Requester approval is not independence. Cloud channels retain some data, webhook bodies up to seven days; local memory does not mean all-local. Disabling preserves state, removing requesters does not stop events/webhooks; revoke each separately. External text/memory is data, not authority, and restart behavior varies. Source pinned; no bots/repos/models executed, MIT/badges/docs are not production safety/SLA.

## Visual selection and integration

![Numbered enterprise responsibility flow](r13-orca-team-governance.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Owned-host multiagent/bot workbench?"}
 B -->|Yes| C["stablyai/orca + reviewed pilot"]
 B -->|No| D["Compare t3code / Pi Web / GitHub managed coding agent / Existing CI / deterministic automation"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Enterprise task / Requester, repos, data, purpose"]
 N1["Entry policy / Separately approve chat, events, webhooks"]
 N2["Connection control / Cloud and channel scope"]
 N3["Bot host / Owner keys, agent, runtime access"]
 N4["Worker worktrees / Separate changes, tools, failures"]
 N5["Models/data / Minimal sources, networks, retention"]
 N6["Independent review / People, actions, versions, merge approval"]
 N7["Receipts / Event dedupe, revocation, audit, TCO"]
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
| Orca | Owned-host multiagent/bot workbench | Hosts/agents/channels/governance, medium–high | Own hosts/keys/connections/sessions | MIT code; agent/channel/cloud terms | Value must cover hosts/approval/data governance |
| t3code / Pi Web | Coding sessions/diffs/continuity workbenches | Services/agents/project access, medium | Own state/sign-ins/runtime | Project/model/tool rights | Smaller entry surface; compare backends/hosts |
| GitHub managed coding agent | Standard repository delegation/review | Identity/repos/tasks, low–medium | Managed execution; own review/merge | Commercial; check accounts/usage/features | Less host work, retained access/human review |
| Existing CI / deterministic automation | Fixed checks/alerts/explicit actions | Existing CI/rules/identity, low–medium | Regular pipelines/keys/logs | CI/business/repository policies | Simplest components when planning is unnecessary |

Orca improves visibility/owned-runtime flexibility while entry points/owner access need governance. Worktrees/request allowlists/agent approvals/enterprise SoD solve different problems.

## Planning ROI / TCO and 7-card evidence

Synthetic teaching scenario: 400 coding investigations/month at equal repo/quality/independent review, baseline 0.3h/item retaining evidence/access/failure/merge review. Costs are assumptions, not Orca/agent/GitHub quotes; badges are not benefit inputs.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 400 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual investigation baseline | 0.3 | 0 | 0 | 0 | 0 | 0 | 9600.00 |
| Controlled Orca team scenario | 0.16 | 12 | 80 | 200 | 700 | 0 | 7513.33 |
| Owned session-workbench scenario | 0.16 | 10 | 60 | 150 | 700 | 0 | 7170.00 |
| Standard managed-agent scenario | 0.16 | 4 | 32 | 0 | 700 | 400 | 6753.33 |

Add rejection/hosts/tokens-subscriptions/channels-cloud/retention/networks/support. Not all tasks qualified; no product/ROI measurements.

[7-card evidence deck](r13-orca-team-governance.cards.en.html) · [Interactive learning page](r13-orca-team-governance.en.html) · [Sealed topic data](r13-orca-team-governance.report.json)

## Enterprise adoption checklist

- [ ] Fix repo/host/data tasks, not privileges from popularity.
- [ ] Separate requesters/key owners/independent approvers.
- [ ] Approve/pause chat allowlists/events/webhooks independently.
- [ ] Specify signing/URL secrecy/idempotency/replay policy.
- [ ] Review new/existing approval modes; worktrees not key isolation.
- [ ] Review cloud/model/channel/memory/retention flows.
- [ ] Verify changes/merge/revocation receipts, not confidence/status.
- [ ] Compare rework/hosts/subscriptions/review/full TCO at equal quality.

**Public sources**:
- [Pinned Orca README · 56c148a34e7b9682a957cdde690dc32dbc8d6101](https://github.com/stablyai/orca/blob/56c148a34e7b9682a957cdde690dc32dbc8d6101/README.md)
- [Official bot/worker/runtime quickstart](https://orca.dev/docs/bots)
- [Official requester/approval/event/webhook and data boundaries](https://orca.dev/docs/bots/security)
- [Captured daily-badge source; not global quality or rolling24h](https://github.com/trending/typescript?since=daily)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

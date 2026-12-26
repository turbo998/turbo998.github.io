# T3 Code enterprise workbenches: remote identity, MCP and agent selection FAQ

> English | [中文](r31-t3code-remote-workbench.md) · pingdotgg/t3code · 2026-12-26 · Round 31
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate T3 Code for authorized CLIs/shared threads-worktrees/cross-device review; Orca/managed coding for hosted team workflows, CLI-CI for fixed automation. Hosts/transports/MCP/providers/Git have separate authority; MIT isn't branding and subscriptions aren't unlimited inference.

Developers run agents on controlled hosts and use mobile/web for progress/questions/diff review, reducing machine/context switching. Improve continuity at equal code rights/review/receipts, not broad host control for remote clients/agents. Hosts must remain available and work traceable.

## Customer and architect Q&A

### Q1: How should I choose T3 Code, Orca, native CLI and managed coding agents?

T3 unifies authorized providers/threads/worktrees/Git/multi-device for teams owning hosts/CLIs/devices. Compare Orca team workflows/approval, managed less runtime with code/secret/task duties, CLI-CI fixed automation. Workbench/model subscriptions/governance differ; validate provider parity and existing identity/isolation/review/operations.

### Q2: How do devices, hosts, providers, worktrees and external MCP integrate?

Approve transport/pairing with separate accounts/devices/revocation/reachability. Host CLIs hold real code/tool access; worktrees aren't credential/service isolation. Bind threads to projects/repos/revisions/tools/budget, approve Git mutations/receipts. MCP OAuth/modes scope reads/launch-stop, links don't transfer authority. Govern previews/tunnels/attachments/terminals/secrets, inspect originals on failure before side-effect retries.

### Q3: What device defaults, route dependencies, host lifetime and trademarks matter?

Docs: same-account devices connect by default, enable approval. Connect-discovered LAN/Tailscale routes can retain auth dependency; independent pairing differs from failover. Govern host sleep/window/tray/service/notifications. External modes/internal-only tools/model changes retain authority boundaries. MIT code excludes trademarks/fork branding. Sealed +1263, 24h unknown; no install/pair/agents/SLA-cost-ROI tests.

## Visual selection and integration

![Numbered enterprise responsibility flow](r31-t3code-remote-workbench.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Local/remote multiprovider workbench?"}
 B -->|Yes| C["pingdotgg/t3code + reviewed pilot"]
 B -->|No| D["Compare Orca workbench / Native CLI / CI automation / Managed coding agent"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Devices / Accounts, pairing, approval, revocation"]
 N1["Transport / LAN, private network, Connect, identity"]
 N2["Host / Lifetime, CLIs, tools, credentials"]
 N3["Threads/worktrees / Projects, repos, versions, task scope"]
 N4["Providers/models / Subscriptions, budget, execution rights"]
 N5["MCP/previews / OAuth, permission modes, ports"]
 N6["Git review / Diffs, approval, push-PR receipts"]
 N7["Operations / Interruptions, data, branding, TCO"]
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
| T3 Code | Local/remote multiprovider workbench | Hosts/CLIs/identity/devices/projects, medium | Own runtime/keys/MCP-previews/Git access | MIT code; branding/providers separate | Continuity versus host/device operations |
| Orca workbench | Coding tasks/remote continuity/team review | Teams/sources/models/access, medium | Reviewers/host-cloud/session boundaries | Code/service/model terms separate | Count hosted convenience/retention/access |
| Native CLI / CI automation | Explicit coding tasks/deterministic automation | CLIs/runners/code/secrets, low–medium | Runtime/access/output/task receipts | Tool/subscription/model/code terms | Less workbench, separate continuity/review |
| Managed coding agent | Hosted tasks/code-platform integration | Repos/tasks/identity/models, medium | Less runtime, retain code-secrets/admission | Commercial; check access/data/quotas | Count usage/review/support/human |

Unified workbenches improve continuity but concentrate hosts/code/keys/entry points. Govern devices/networks/providers, independently review Git effects, not private networks/worktrees/model changes as isolation.

## Planning ROI / TCO and 7-card evidence

Synthetic teaching scenario: 300 coding continuities/month at equal code/devices/task scope/review receipts, baseline 0.2h/item with diffs/hosts/access/failure review. USD assumptions, not T3/subscription/cloud quotes.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 300 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual coding-continuity baseline | 0.2 | 0 | 0 | 0 | 0 | 0 | 4800.00 |
| Controlled T3 workbench scenario | 0.1 | 8 | 40 | 200 | 350 | 0 | 3856.67 |
| Native CLI/CI scenario | 0.1 | 6 | 40 | 150 | 350 | 0 | 3646.67 |
| Managed coding-task scenario | 0.1 | 4 | 30 | 300 | 350 | 300 | 3870.00 |

Add disconnects/duplicate tasks/hosts/provider usage/devices-previews/support. Continuities aren't all accepted; no runtime/ROI measurements.

[7-card evidence deck](r31-t3code-remote-workbench.cards.en.html) · [Interactive learning page](r31-t3code-remote-workbench.en.html) · [Sealed topic data](r31-t3code-remote-workbench.report.json)

## Enterprise adoption checklist

- [ ] Verify host accounts/device approval/pairing/revocation.
- [ ] Separate reachability/routes/Connect identity.
- [ ] Worktrees not key isolation; scope projects/threads/repos.
- [ ] Verify providers/model switches/subscriptions/execution rights.
- [ ] Govern MCP modes/links/previews/forwarding by entry.
- [ ] Define host lifetime/interruptions/original tasks/receipts.
- [ ] Review Git mutations/public fork branding independently.
- [ ] Compare duplicates/models/hosts/review/TCO at equal quality.

**Public sources**:
- [Pinned T3 Code README · e2183789b2eafa3c66846655a812b8b095c10996](https://github.com/pingdotgg/t3code/blob/e2183789b2eafa3c66846655a812b8b095c10996/README.md)
- [Pinned remote routes, device approval and host lifetime](https://github.com/pingdotgg/t3code/blob/e2183789b2eafa3c66846655a812b8b095c10996/docs/user/remote-access.md)
- [Pinned outside-agent OAuth/modes and tool limits](https://github.com/pingdotgg/t3code/blob/e2183789b2eafa3c66846655a812b8b095c10996/docs/user/outside-agents.md)
- [Pinned MIT source license; trademarks separately governed](https://github.com/pingdotgg/t3code/blob/e2183789b2eafa3c66846655a812b8b095c10996/LICENSE)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

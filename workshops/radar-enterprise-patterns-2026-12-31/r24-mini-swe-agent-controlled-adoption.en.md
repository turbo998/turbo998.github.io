# Adopting mini-swe-agent: lightweight coding assistance, isolation and platform reuse FAQ

> English | [中文](r24-mini-swe-agent-controlled-adoption.md) · SWE-agent/mini-swe-agent · 2026-12-31 · Round 24
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate mini-swe-agent as a compact, understandable candidate-change generator. Compare existing Copilot/CI or the relevant OpenHands product for organization governance, collaborative workspaces or managed execution. Fewer abstractions and selectable environments are useful, but are not an enterprise sandbox, quality guarantee or unreviewed delivery platform.

Use clearly scoped maintenance, test additions and repetitive small changes with a repository snapshot, requirements and acceptance criteria. Produce patches and test evidence for engineer review. Compare saved mechanical work with environment, model, failed-attempt and review costs at equal quality; marketing scores or implementation size do not determine enterprise success or TCO.

## Customer and architect Q&A

### Q1: When should I choose mini, SWE-agent, a platform or an existing managed service?

Choose mini for a simple agent integrated into an owned queue/CI when the team accepts environment and governance ownership. Compare SWE-agent for customized tool interfaces and OpenHands components for workspace/backend needs, not repository size. Reuse an adequate Copilot/CI platform first, checking plan, repository scope, environments and support. MIT main-repo rights do not replace model, dependency, image or managed-service terms.

### Q2: Do local execution and confirmation provide enterprise isolation and authorization?

No. Official environment docs state that default local execution runs directly on the host without isolation. Interactive CLI confirm mode, alternative modes and allowlists govern prompts, not organizational authority. Provision scoped workspaces, credentials, networks and disposable environments, checking actual mounts and identity. One shell interface can reach everything that identity permits. Generate bounded patches and authorize remote writes, PRs, merges and deployments separately; task text is not a permission grant.

### Q3: Why must current releases and website pages not be combined into one stability promise?

Pinned eea7bc9f… is the December 18 v3.1.0 release, whose notes introduce default context compaction. Website latest still labels itself v2; overview/FAQ retain text-parsing and linear-history descriptions while the v2 migration guide says native tool calling is default. Pin package, adapter, config and docs, accepting actual trajectory/audit behavior after compaction instead of promising no tool calls or unlimited full context. Bash is not PowerShell. No agent/model was run, advertised benchmark reproduced or latency measured.

## Visual selection and integration

![Numbered enterprise responsibility flow](r24-mini-swe-agent-controlled-adoption.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Compact CLI/owned CI agent?"}
 B -->|Yes| C["SWE-agent/mini-swe-agent + reviewed pilot"]
 B -->|No| D["Compare SWE-agent / OpenHands product layers / Existing Copilot / CI"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Engineering request / Repo snapshot, scope, acceptance"]
 N1["Governance entry / Developer, rights, budget"]
 N2["Job queue / Pinned package, model, config"]
 N3["Environment / Workspace, identity, mounts, network"]
 N4["Agent-model / Bounded shell, egress, context"]
 N5["Evidence / Patch, actual tests, dependencies"]
 N6["Authorized delivery / Review, merge, production"]
 N7["Operations / Trajectory, retention, cleanup, cost"]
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
| mini-swe-agent | Compact CLI/owned CI agent | Environment, queue, identity, audit; medium-high | Team owns environment/model/upgrades | Pinned MIT main repo; other rights separate | Small framework, nonzero operation/review |
| SWE-agent | Agent with customized tools/config | Tools, environment, acceptance; medium-high | Owned execution/version governance | Check component/version/dependency rights | Compare complexity for actual extension needs |
| OpenHands product layers | Workspace, SDK/backend or org product | By Canvas/Server/Cloud | Self-host/support responsibility | Do not conflate component/commercial rights | Include collaboration, support, governance |
| Existing Copilot / CI | Existing workflow/task environment | Reuse repos/policy; actual gaps | Reuse platform team/provider | Plan/org/model terms | New benefit must exceed switching cost |

Assign execution, policy and code-acceptance ownership, then select the smallest adequate component. One shell tool is not inherently low privilege, and unnecessary platform features impose lasting integration cost.

## Planning ROI / TCO and 7-card evidence

Synthetic: 200 equally reviewed/regression-accepted small tasks/month; manual 0.70h, governed-agent scenario retains 0.30h. Execution/model/license inputs are budgets, not prices or measured efficiency.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 200 tasks/month; $100/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual maintenance baseline | 0.7 | 0 | 0 | 0 | 0 | 0 | 14000.00 |
| Governed compact agent | 0.3 | 18 | 144 | 250 | 650 | 0 | 9900.00 |
| Owned full workspace | 0.3 | 24 | 216 | 500 | 650 | 0 | 11350.00 |
| Existing managed/CI reuse | 0.4 | 8 | 60 | 150 | 650 | 500 | 10600.00 |

Linear crossover omits repository differences, failed attempts, review tails, peaks, tokens, migration and support. Fixed budgets are not real scaling prices; success and latency are unmeasured.

[7-card evidence deck](r24-mini-swe-agent-controlled-adoption.cards.en.html) · [Interactive learning page](r24-mini-swe-agent-controlled-adoption.en.html) · [Sealed topic data](r24-mini-swe-agent-controlled-adoption.report.json)

## Enterprise adoption checklist

- [ ] Define scope, snapshot and acceptance.
- [ ] Pin package, adapter, config and docs.
- [ ] Distinguish local and isolated execution.
- [ ] Minimize workspaces, mounts, identity, network.
- [ ] Separate confirmation modes from organizational rights.
- [ ] Accept compaction, trajectories and retention.
- [ ] Gate testing, review, merge and deployment separately.
- [ ] Include models, failures, review and equal-quality TCO.

**Public sources**:
- [Pinned mini-swe-agent source · eea7bc9f9c5eed05a176203c4eb8734c95d26e1e](https://github.com/SWE-agent/mini-swe-agent/blob/eea7bc9f9c5eed05a176203c4eb8734c95d26e1e/README.md)
- [v3.1.0 release and context compaction](https://github.com/SWE-agent/mini-swe-agent/releases/tag/v3.1.0)
- [Official environment boundaries and default local](https://mini-swe-agent.com/latest/advanced/environments/)
- [Interactive modes and trajectory storage](https://mini-swe-agent.com/latest/usage/mini/)
- [v2 migration and native tool-calling changes](https://mini-swe-agent.com/latest/advanced/v2_migration/)
- [Official FAQ: older text-parsing description, version-check required](https://mini-swe-agent.com/latest/faq/)
- [OpenHands product-layer comparison](https://docs.openhands.dev/overview/introduction)
- [GitHub current Copilot surfaces and environments](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

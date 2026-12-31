# OpenHands enterprise delivery: Canvas, execution backends, sandboxes and managed selection FAQ

> English | [中文](r23-openhands-enterprise-delivery.md) · OpenHands/OpenHands · 2026-12-31 · Round 23
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate OpenHands Canvas, Software Agent SDK/Agent Server and Cloud/Enterprise as separate layers in governed development workflows. UI, execution, automation and sandbox are not one component. Backend location, accessible repositories/files, model access and credentials matter more than an opening chat page.

Teams can delegate repetitive maintenance, small features and test additions as candidate patches, retaining engineer review and CI acceptance. Value is less queueing/mechanical coding, not patch generation, test exit or agent confidence as merge/deployment approval. Review code, dependencies, rights, regressions and operational risk under enterprise criteria.

## Customer and architect Q&A

### Q1: How should I choose Canvas, SDK, Cloud/Enterprise or an existing copilot?

Canvas is the user workspace, SDK/Agent Server an integration/execution layer and Automation Server scheduling. One repository is not the whole product. Cloud reduces infrastructure setup, while Enterprise has different governance/deployment responsibility. Compare existing Copilot/IDE/CI reuse by repository scope, environments, continuity, support and total cost, including plan/organization restrictions rather than blanket feature parity.

### Q2: How should code, models, backend execution and releases form boundaries?

Define repo/branch, scope, network and budget, then provide isolated workspaces and minimum files/credentials rather than every directory on a shared host. Docker/VM/Cloud are choices; mounts, identity, network and remote tools set actual boundaries. Review model egress and code/conversation storage separately and constrain automations as well as manual sessions. Test/review patches before an authorized merge/deploy process; a task description does not grant push/PR/production authority.

### Q3: What limits apply to current products, migration and data?

Pinned 0451ea0a… is current Canvas source; SDK, Agent Server, Automation and legacy live in distinct repositories, so old CLI/GUI instructions are not current deployment guidance. Enterprise docs distinguish single-host Compose trials and Kubernetes production, with no officially supported migration of conversations/automations/users/settings between them. A PoC is not a seamless upgrade promise. MIT main-repo rights do not cover every component/commercial feature. No benchmark scores are adopted, and no coding agent was installed/run.

## Visual selection and integration

![Numbered enterprise responsibility flow](r23-openhands-enterprise-delivery.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Coding-agent workspace/backend selection?"}
 B -->|Yes| C["OpenHands/OpenHands + reviewed pilot"]
 B -->|No| D["Compare Software Agent SDK / Server / OpenHands Cloud / Enterprise / Existing Copilot / CI"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Engineering task / Repo, branch, scope, acceptance"]
 N1["Enterprise entry / Developer, policy, budget"]
 N2["Canvas-scheduling / Session or bounded automation"]
 N3["Execution / Agent Server and scoped workspace"]
 N4["Sandbox-model / Mounts, identity, network, egress"]
 N5["Candidate / Patch, dependencies, tests, evidence"]
 N6["Delivery / Review, authorized merge/deployment"]
 N7["Operation-procurement / Data, products, TCO"]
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
| OpenHands Agent Canvas | Coding-agent workspace/backend selection | Workspace, model, backend, policy; medium | Backend/storage/access governance | Pinned MIT main repo; components separately | UI convenience retains execution operation |
| Software Agent SDK / Server | Execution in an owned developer platform | Tools, environment, identity, queue, UI; high | Platform engineering, versions, on-call | Component SDK/dependency rights | Control with full integration responsibility |
| OpenHands Cloud / Enterprise | Managed or enterprise-hosted product | Org, SSO, repos, network, contract; medium-high | Product/deployment responsibility, trial vs production | Commercial/model/infrastructure terms | Review support, governance and migration cost |
| Existing Copilot / CI | Existing IDE/GitHub development workflow | Repo/task/environment/policy by context | Reuse team/shared operation | Plan/org/model-service terms | Compare existing investment and actual gaps |

A coding-agent platform allocates engineering control, execution and delivery responsibility, not a leaderboard rank. Reuse standard workflows and add a platform for a real environment/governance need.

## Planning ROI / TCO and 7-card evidence

Synthetic: 300 equally reviewed/regression-accepted maintenance tasks/month; manual 0.80h and agent assistance retains 0.35h. Compute/model/license inputs are budgets, not vendor prices or measured productivity.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 300 tasks/month; $100/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual maintenance baseline | 0.8 | 0 | 0 | 0 | 0 | 0 | 24000.00 |
| Governed self-hosted agent | 0.35 | 20 | 180 | 450 | 900 | 0 | 15350.00 |
| Managed/supported product | 0.35 | 8 | 96 | 650 | 900 | 700 | 14350.00 |
| Existing IDE/CI reuse | 0.45 | 8 | 72 | 200 | 700 | 400 | 16200.00 |

Linear crossover omits repository complexity, failed attempts, reviews, dependencies, tokens, sandboxes, migration and support. Code success, benchmarks and latency are unmeasured.

[7-card evidence deck](r23-openhands-enterprise-delivery.cards.en.html) · [Interactive learning page](r23-openhands-enterprise-delivery.en.html) · [Sealed topic data](r23-openhands-enterprise-delivery.report.json)

## Enterprise adoption checklist

- [ ] Define repository, branch, task and acceptance.
- [ ] Separate UI, execution, automation and sandbox ownership.
- [ ] Minimize workspaces, credentials, networks and model egress.
- [ ] Do not automatically grant push/PR/production rights.
- [ ] Test/review patches and dependencies.
- [ ] Review legacy, components and commercial rights separately.
- [ ] Verify trial-to-production data/identity migration and rollback.
- [ ] Compare review, failed attempts and equal-quality TCO.

**Public sources**:
- [Pinned OpenHands source · 0451ea0a9d616bdd23297fc439e4b4eed999dc8a](https://github.com/OpenHands/OpenHands/blob/0451ea0a9d616bdd23297fc439e4b4eed999dc8a/README.md)
- [Official product and repository boundaries](https://docs.openhands.dev/overview/introduction)
- [Canvas backend, workspace and trust boundary](https://docs.openhands.dev/openhands/usage/agent-canvas/overview.md)
- [Enterprise trial/production and migration limitations](https://docs.openhands.dev/enterprise/overview.md)
- [Pinned self-host responsibility guidance](https://github.com/OpenHands/OpenHands/blob/0451ea0a9d616bdd23297fc439e4b4eed999dc8a/docs/SELF_HOSTING.md)
- [GitHub current cloud/client/session/environment distinctions](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

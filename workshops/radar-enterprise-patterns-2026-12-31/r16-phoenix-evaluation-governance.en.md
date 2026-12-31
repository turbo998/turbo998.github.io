# Arize Phoenix enterprise evaluation: sampling, retention and self-hosting rights FAQ

> English | [中文](r16-phoenix-evaluation-governance.md) · Arize-ai/phoenix · 2026-12-31 · Round 16
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate Phoenix for OpenInference/OTel traces, annotation, datasets and experiments, comparing real gaps against Langfuse/APM. Current Phoenix Server uses ELv2; free self-hosting is not unrestricted managed-service rights. Online evaluation depends on target, filter, sampling and delay, so scores describe actually evaluated samples, not all production requests.

Support teams need to find wrong answers/tool outcomes, turn failures into regression cases and compare prompt/retrieval changes. Phoenix can reduce tracing/annotation plumbing, but releases still need human criteria, domain receipts, data rights and representative samples. Missing annotations can mean unselected, queued, failed or unfinished work, not zero quality or universal success.

## Customer and architect Q&A

### Q1: How should I choose Phoenix, Langfuse, Arize AX or existing APM?

Phoenix fits tracing, human/automatic annotations and dataset experiments; compare Langfuse's prompt/engineering workflow. Reuse existing APM traces/metrics where adequate, adding AI-specific collaboration for a real gap. Phoenix and Arize AX are different products; current docs refer more complex account/organization/space governance and supported enterprise deployment to AX, not blanket Phoenix features. Fix roles, data boundaries, support and delivery model first.

### Q2: How should traces, online evaluation, annotation and release be separated?

Correlate requests and real tool receipts, mask before export and review every exporter. Project evaluators apply to new data selected by filters/sampling, while historical/offline work needs its own path. Span/trace/session targets differ; current docs say trace evaluation reads the request/final answer, not automatically every intermediate step. Idle delay is not business completion. Retain total, selected, completed, failed and missing denominators, calibrate human/judge criteria and approve releases independently.

### Q3: What limits apply to access, self-host privacy, retention and ELv2?

Current docs distinguish admin/member/viewer; review sandbox configuration and code-evaluator execution rights against actual runtime credentials. Self-hosting does not remove all network calls: UI telemetry/external assets and configured model/hosted-sandbox services need separate controls. Retention is policy/schedule-based, not immediate expiry deletion; an initialization variable is not proof an existing policy changed. Pinned server 6b3af703… uses ELv2 with managed-service/protected-function limits; review components individually. No Phoenix trace ingestion, evaluator execution or model-quality test was performed.

## Visual selection and integration

![Numbered enterprise responsibility flow](r16-phoenix-evaluation-governance.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Tracing, annotation and experiments?"}
 B -->|Yes| C["Arize-ai/phoenix + reviewed pilot"]
 B -->|No| D["Compare Langfuse / Arize AX / managed offering / Existing APM + custom eval"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Business request / Identity, data rights, outcome"]
 N1["Trace export / Correlation, minimization, masking"]
 N2["Phoenix / Projects, storage, traces, sessions"]
 N3["Selection / Target, filter, sampling, delay"]
 N4["Execution / Models, code evaluators, credentials"]
 N5["Quality evidence / Denominators, humans, regression"]
 N6["Formal change / Approval, version, receipt"]
 N7["Governance / Telemetry, retention, rights, TCO"]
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
| Phoenix self-hosted | Tracing, annotation and experiments | Collection, DB, identity, evaluation; medium | App, storage, retention, execution | Current server ELv2, not blanket MIT | Free self-hosting retains operation/model/labeling cost |
| Langfuse | Observation, prompts, datasets, evaluation | SDK, data, identity, storage; medium-high | Cloud/self-host, retained evidence governance | MIT core with enterprise modules | Compare collaboration/platform reuse |
| Arize AX / managed offering | Selected supported enterprise governance | Product, identity, data contract; medium | Actual Cloud/enterprise responsibility | Commercial contract/support scope | Do not conflate AX/Phoenix features |
| Existing APM + custom eval | Existing observation with custom checks | Reuse traces, add datasets/labels; medium | Reuse team, retain eval execution | APM/model/component terms | Reduce duplication for bounded needs |

An evaluator is neither a business-completion detector nor automatic release authority. Include sampling, completion, failures and lifecycle evidence before selecting hosting/governance.

## Planning ROI / TCO and 7-card evidence

Synthetic: 1200 quality reviews/month at equal denominators, sample criteria and acceptance; manual 0.14h, platform-assisted 0.055h. Model/platform/storage inputs are budgets, not Phoenix/AX prices or measured judge cost.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 1200 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual trace/quality review | 0.14 | 0 | 0 | 0 | 0 | 0 | 13440.00 |
| Self-hosted Phoenix scenario | 0.055 | 12 | 84 | 240 | 300 | 0 | 7340.00 |
| Supported enterprise platform | 0.055 | 5 | 60 | 450 | 300 | 450 | 7280.00 |
| Existing APM plus evaluations | 0.075 | 7 | 60 | 150 | 250 | 0 | 8560.00 |

Fixed-cost linear assumptions omit real sampling, queueing, judge calls, labeling agreement, media, retention and deletion. No measured model score or accuracy is reported.

[7-card evidence deck](r16-phoenix-evaluation-governance.cards.en.html) · [Interactive learning page](r16-phoenix-evaluation-governance.en.html) · [Sealed topic data](r16-phoenix-evaluation-governance.report.json)

## Enterprise adoption checklist

- [ ] Define span, trace or session evaluation targets.
- [ ] Retain total, selected, completed, failed and missing counts.
- [ ] Do not substitute idle delay for completion.
- [ ] Calibrate judge/human criteria and approve releases separately.
- [ ] Review code evaluator/sandbox credentials by execution rights.
- [ ] Accept telemetry, assets, model and sandbox egress separately.
- [ ] Verify actual retention policy and cleanup timing.
- [ ] Review ELv2, product boundaries and full TCO.

**Public sources**:
- [Pinned Phoenix source · 6b3af703a1c3aad05389ede9e6691d152d87defb](https://github.com/Arize-ai/phoenix/blob/6b3af703a1c3aad05389ede9e6691d152d87defb/README.md)
- [Pinned Phoenix Server ELv2 license](https://github.com/Arize-ai/phoenix/blob/6b3af703a1c3aad05389ede9e6691d152d87defb/LICENSE)
- [Official Phoenix engineering/evaluation overview](https://arize.com/docs/phoenix)
- [Official self-hosting and enterprise product boundary](https://arize.com/docs/phoenix/self-hosting)
- [Official role and evaluator execution permissions](https://arizeai-433a7140.mintlify.site/docs/phoenix/settings/access-control-rbac.md)
- [Official retention rules, schedules and initialization](https://arizeai-433a7140.mintlify.site/docs/phoenix/settings/data-retention.md)
- [Official telemetry, external resources and configured-service privacy](https://arizeai-433a7140.mintlify.site/docs/phoenix/self-hosting/security/privacy.md)
- [Project evaluator selection, targets and idle delays](https://arizeai-433a7140.mintlify.site/docs/phoenix/evaluation/project-evaluators/overview.md)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

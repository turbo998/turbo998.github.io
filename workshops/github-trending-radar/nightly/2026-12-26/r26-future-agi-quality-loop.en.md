# Future AGI enterprise quality loops: evaluation, simulation, gateway and self-hosting FAQ

> English | [中文](r26-future-agi-quality-loop.md) · future-agi/future-agi · 2026-12-26 · Round 26
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate Future AGI for linked traces/datasets/evals/simulation/prompt changes; Langfuse lighter observation, MLflow evidence and managed evaluation/gateways by layer. Collection/judges/test worlds/optimization/enforcement retain data/access duties; choose topology and starred enterprise/cloud capabilities before ingestion.

Service/workflow agents turn redacted failures into isolated data/tool tests, evaluate prompt/model candidates and review diffs before release. Reduce reproduction/trace search/regression misses, not optimizer production changes or synthetic success as ROI.

## Customer and architect Q&A

### Q1: How should I choose Future AGI, MLflow, Langfuse and managed eval/gateways?

Future AGI links collection/evals-labeling/test worlds/optimization/gateway for real multi-stage needs. MLflow evidence/version/experiments, Langfuse observation-feedback and managed gateway fewer entry components. Enable only needed/licensed features; retain model/tool/data duties. Define failures/approval before integrated/layered stacks and avoid duplicated traces/circular judge truth.

### Q2: How should collection, datasets, simulation, optimization and gateway integrate?

Apps authorize resources; scope auto-instrumented inputs/outputs/media/users/retention, not OTel tags as redaction. Approve/redact versioned failure datasets/expectations; isolate test resources/keys/network from production. Combine judges/rules/review, scope optimizers with held-out/regression cases and independently approve diffs. Gateways govern models/budgets/retries/cache-shadow/tools with deploy/rollback/results receipts and per-stage costs/failures.

### Q3: What topology, starred features, updates and scoring boundaries matter?

Pinned README: no supported Standalone data migration to Distributed/Helm; choose before ingestion, not small installs as lossless scaling. Safely hand automatic updates to operations before stop/uninstall with versions/backups. Starred instant-eval/insights/epoch/judges-protect need cloud/enterprise, not all free/offline Apache. Full traces/simulations aren't factual/access/production proof. Sealed +698, exact 24h unknown; no deploy/model/simulation/ROI execution.

## Visual selection and integration

![Numbered enterprise responsibility flow](r26-future-agi-quality-loop.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Trace-eval-test-optimize-gateway loops?"}
 B -->|Yes| C["future-agi/future-agi + reviewed pilot"]
 B -->|No| D["Compare MLflow / Langfuse / light observation / Managed evaluation / gateway"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["App / Identity, resources, versions"]
 N1["Trace collection / Inputs-outputs, media, redaction, retention"]
 N2["Failure datasets / Provenance, purpose, expectations, denominator"]
 N3["Isolated worlds / Synthetic data, tools, keys, network"]
 N4["Judges/acceptance / Rules, review, critical failures"]
 N5["Controlled optimization / Allowed diffs, holdouts, regressions"]
 N6["Release/gateway / Approval, budget, cache, receipts"]
 N7["Operations / Topology, updates, licenses, support, TCO"]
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
| Future AGI self-hosted | Trace-eval-test-optimize-gateway loops | Topology/DB-stores/instrumentation/identity, high | Own versions/migration/updates/data/admission | Apache core; starred enterprise/models separate | Integrated value must cover runtime/licenses |
| MLflow | Datasets/versions/traces/engineering eval | Clients/services/DB-artifacts, medium–high | Own data/judges/identity/admission | Apache code; managed/models separate | Evidence links, not full simulation guarantee |
| Langfuse / light observation | Agent traces/feedback/experiments | SDK-OTel/stores/projects, medium | Redaction/retention/scoring/runtime | Core-EE/model terms | Start lighter, integrate further loops |
| Managed evaluation / gateway | Managed scoring/model entry policy | APIs/data/identity/models, medium | Less runtime, retain domain/simulation | Commercial; check features/regions/retention | Count usage/integration/support/review |

Integration reduces evidence transfer but broadens shared data/media/judge/world/optimizer duties. Choose topology/isolation/licenses, prioritize critical failures/approval, not loop features as production safety.

## Planning ROI / TCO and 7-card evidence

Synthetic teaching scenario: 300 failure reviews/month at equal provenance/versions/expectations/isolation/admission, baseline 0.25h/item with judge/simulation/diff/release review. USD assumptions, not platform/enterprise/cloud quotes.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 300 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual failure-review baseline | 0.25 | 0 | 0 | 0 | 0 | 0 | 6000.00 |
| Self-hosted quality-loop scenario | 0.12 | 18 | 100 | 400 | 450 | 0 | 5836.67 |
| Light-platform composition scenario | 0.12 | 12 | 80 | 300 | 450 | 0 | 5123.33 |
| Managed quality-loop scenario | 0.12 | 6 | 50 | 500 | 450 | 400 | 5043.33 |

Add missed-false alarms/simulation/media-traces/tokens/migration-backups/licenses/support. Synthetic passes not production success; no loop/ROI measurements.

[7-card evidence deck](r26-future-agi-quality-loop.cards.en.html) · [Interactive learning page](r26-future-agi-quality-loop.en.html) · [Sealed topic data](r26-future-agi-quality-loop.report.json)

## Enterprise adoption checklist

- [ ] Choose topology/migration constraints before ingestion.
- [ ] Approve/redact/retain instrumentation/traces/media/user data.
- [ ] Isolate test keys/data/network from production actions.
- [ ] Accept judges/rules/review/critical failures separately.
- [ ] Scope optimization with holdout/regression evidence.
- [ ] Define retries/cache-shadow/budgets/tool access.
- [ ] Review starred licensing/update handoff/backups/releases.
- [ ] Compare alarms/simulation/tokens/review/TCO at equal quality.

**Public sources**:
- [Pinned Future AGI README · 25d536f1cbdffec86c213887eab3d59cf124d08a](https://github.com/future-agi/future-agi/blob/25d536f1cbdffec86c213887eab3d59cf124d08a/README.md)
- [Current evaluation/dataset/scoring and quality-loop responsibilities](https://docs.futureagi.com/docs/evaluation)
- [Current trace/session/media/OTLP observation boundaries](https://docs.futureagi.com/docs/observe)
- [Pinned installation/topology documentation referenced by README](https://github.com/future-agi/future-agi/blob/25d536f1cbdffec86c213887eab3d59cf124d08a/INSTALLATION.md)
- [Pinned Apache source license; starred features separately reviewed](https://github.com/future-agi/future-agi/blob/25d536f1cbdffec86c213887eab3d59cf124d08a/LICENSE)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

# OpenTelemetry Collector enterprise AI observation: queues/WAL, redaction and managed FAQ

> English | [中文](r57-otel-ai-observability.md) · open-telemetry/opentelemetry-collector · 2026-12-26 · Round 57
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate central receive-process-redact-export, managed APM existing platforms, semantic evaluation above it, direct SDK fewer components. Signals/sampling-queues/backend records/domain receipts differ; validate configs-components-identity-egress, no absolute WAL reliability.

Apps/models/tools send necessary signals to approved backends and link failures/latency/usage/receipts. Reduce instrumentation/diagnosis, not collect all contents/high scores; expose failures/drops.

## Customer and architect Q&A

### Q1: How should I choose Collector, direct SDK, AI platforms and cloud APM?

Signal pipeline, not full agent scoring; SDK fewer layers, AI semantics/platform datasets and managed backends differ. Distro components/platform reuse matter. Select signals/regions/backends/drop tolerance/ops, not generic claims.

### Q2: How do SDKs, processors, queues, backends and evidence integrate?

Apps authorize/minimize, receivers TLS-identity-network, processors scope all fields-media before export. Enable pipelines/order/redaction-fanout with no debug leakage. Bound queues-WAL storage/access/retention/retries and monitor rejects-retries-drops-confirmation/denominator. Link requests-versions/receipts, backend access separate from domain approval.

### Q3: What queue-full, retry-timeout, WAL, configs and security boundaries matter?

Docs: full queues/retry expiry/disk-WAL failures lose data, not zero-loss messaging. Required components/enable/default versus example binds matter. Review configs-secrets-TLS/observers/least components/privilege, stores still contain data. Apache not backend-scoring-cloud rights. No deploy-signals/configs/drop-latency-ROI execution.

## Visual selection and integration

![Numbered enterprise responsibility flow](r57-otel-ai-observability.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Central signal receive-process-export?"}
 B -->|Yes| C["open-telemetry/opentelemetry-collector + reviewed pilot"]
 B -->|No| D["Compare Direct SDK exporter / AI observation / evaluation platform / Managed cloud APM"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["AI apps / Requests, versions, failures, receipts"]
 N1["SDK / Minimum fields, sampling, sensitive-data policy"]
 N2["Receivers / TLS, identity, networks, signals"]
 N3["Processors / Redaction, filtering, batching, fanout"]
 N4["Queues-WAL / Capacity, stores, retries, retention, drops"]
 N5["Export-backend / Regions, keys, confirmation, access"]
 N6["Semantics-evidence / Datasets, review, denominator, admission"]
 N7["Operations / Configs, components, support, TCO"]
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
| OTel Collector | Central signal receive-process-export | SDK-config-components-stores-network, medium–high | Own redaction-sampling-queues-drops-access | Apache Collector; components-backends separate | Less duplication, retained pipeline-storage ops |
| Direct SDK exporter | Single app to existing backend | SDK-fields-identity-backend, low–medium | Per-app redaction-queues-sampling | SDK-backend-cloud terms | Fewer layers, count scale duplication |
| AI observation / evaluation platform | Agent semantics-feedback-evaluation | SDK-OTel-projects-data-models, medium | Semantics-scores/data-access-retention | Core-EE-platform-model rights | Adds semantics, not full ingestion reliability |
| Managed cloud APM | Managed traces-metrics-logs-alerts | Collection-identity-data-backend, medium | Less storage ops, retain data-sampling | Commercial; check regions-fields-retention | Count ingest-stores-queries-support-review |

Central pipelines unify policy but broaden fanout-queues-stores duties. Minimize signals/components, expose confirmation-drops-denominator, not received-retried-WAL as complete evidence.

## Planning ROI / TCO and 7-card evidence

Synthetic teaching scenario: 300 diagnoses/month at equal signals-privacy-versions-failure evidence, baseline 0.25h/item with fields-drops-confirmation-review. USD assumptions, not collector-APM quotes.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 300 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual AI-diagnosis baseline | 0.25 | 0 | 0 | 0 | 0 | 0 | 6000.00 |
| Controlled collector-pipeline scenario | 0.12 | 12 | 70 | 250 | 200 | 0 | 4756.67 |
| Direct SDK-existing-backend scenario | 0.12 | 8 | 50 | 200 | 200 | 0 | 4253.33 |
| Managed APM-pipeline scenario | 0.12 | 5 | 40 | 350 | 200 | 200 | 4296.67 |

Add lost signals/stores-WAL/CPU-network/fanout-backends/data-rights-support. Received not complete; no pipeline/ROI measurements.

[7-card evidence deck](r57-otel-ai-observability.cards.en.html) · [Interactive learning page](r57-otel-ai-observability.en.html) · [Sealed topic data](r57-otel-ai-observability.report.json)

## Enterprise adoption checklist

- [ ] Pin minimum signals-fields/requests-versions/denominator.
- [ ] Accept receiver TLS-identity-network/secrets.
- [ ] Verify distro-components-stability/pipeline enablement.
- [ ] Verify redaction-filter-sampling-fanout-debug paths.
- [ ] Expose queue-timeout-disk failures/backend confirmations.
- [ ] Define WAL-logs-backend access-retention-capacity.
- [ ] Separate semantics-judges-admission/received signals.
- [ ] Compare loss-stores-review/TCO at equal privacy-quality.

**Public sources**:
- [Pinned Collector README · b9b1982ddf5d86996b4edfd8a2c57de36e1eca42](https://github.com/open-telemetry/opentelemetry-collector/blob/b9b1982ddf5d86996b4edfd8a2c57de36e1eca42/README.md)
- [Current queue/retry/WAL and loss boundaries](https://opentelemetry.io/docs/collector/resiliency/)
- [Current configuration/enablement/component/network structure](https://opentelemetry.io/docs/collector/configuration/)
- [Current secrets/TLS/privilege/observer/network best practices](https://opentelemetry.io/docs/security/config-best-practices/)
- [Pinned Apache Collector license](https://github.com/open-telemetry/opentelemetry-collector/blob/b9b1982ddf5d86996b4edfd8a2c57de36e1eca42/LICENSE)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

# Kestra enterprise AI orchestration: hybrid workers, data copies and platform selection FAQ

> English | [中文](r9-kestra-hybrid-ai-orchestration.md) · kestra-io/kestra · 2026-12-31 · Round 9
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate Kestra for versioned scheduled/event-driven data and AI workflows, while comparing reuse of Airflow or Azure/Fabric integration platforms. Current 2.x separates control plane and workers, but inputs, outputs, logs and files still have distinct storage paths. Apache core rights do not mean every hybrid-channel, RBAC, tenant or governance feature is free.

A knowledge refresh collects authorized documents, parses them, preserves source access, builds a candidate index, checks quality and approves a new version. Problems include scattered scripts, duplicate triggers, unclear committed batches and local workers writing sensitive results to shared control storage. Measure freshness, recovery effort and traceable publication at equal access/version correctness.

## Customer and architect Q&A

### Q1: How should I choose Kestra, Airflow or managed data integration?

Kestra combines declarative flows and plugins across languages for teams wanting unified visual operation of events/schedules. Airflow uses Python Dags for batch dependencies, making existing expertise/providers valuable. Azure Data Factory manages hybrid ETL/ELT/data movement; current Microsoft guidance also suggests Fabric Data Factory for new integration work. None automatically solves RAG access, retrieval quality or business publication. Identify integration, application-task or agent-orchestration needs before comparing responsibilities.

### Q2: How should hybrid workers, storage, permissions and publishing integrate?

Authenticate tenants/data scope at entry. The control plane stores flow/run state and dispatches workers, which access approved networks/models through a Worker Controller. Keep large files in governed storage and return minimal outputs; map input, output, log, KV and credential residency/retention. User namespace actions differ from what a flow can read across namespaces; compare tenant/edition boundaries for independently administered units. Backend index publication still validates approval, version and source access and retains a receipt.

### Q3: What limits apply to versions, checks, enterprise features and today's releases?

Pinned source 7a1cdb8e… is develop, not a stable distribution. Current docs describe gRPC worker control and separately stored outputs, with channel security, queue backends and governance varying by edition; choose a supported policy-compliant design or HOLD. Checks are input preconditions, not universal authorization: docs say schedule, flow and polling triggers do not evaluate them. A UI-start test is insufficient for automated publication. December 31's v2.0.18 includes expression, purge and input/auth boundary fixes; parallel v2.1.x/v1.x lines must be reviewed independently. No deployment, interoperability or isolation test was run.

## Visual selection and integration

![Numbered enterprise responsibility flow](r9-kestra-hybrid-ai-orchestration.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Declarative cross-system/language flows?"}
 B -->|Yes| C["kestra-io/kestra + reviewed pilot"]
 B -->|No| D["Compare Kestra managed / enterprise / Apache Airflow / Azure/Fabric data integration"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Refresh request / Tenant, scope, version"]
 N1["Control plane / Flow, execution, scheduling"]
 N2["Worker access / Supported channel, identity"]
 N3["Data plane / Sources, parsing, models, index"]
 N4["Storage / Inputs, outputs, files, logs"]
 N5["Quality-review / Source access, candidate version"]
 N6["Publication / Idempotency, version, receipt"]
 N7["Governance / Edition, recovery, audit, TCO"]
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
| Kestra self-hosted | Declarative cross-system/language flows | Control, workers, storage, governance; medium-high | DB/storage, upgrades, recovery, workers | Apache core; enterprise governance separate | Control with full platform ownership |
| Kestra managed / enterprise | Supported control and hybrid execution | Workers, data contract, edition; medium | Shared responsibility, retained data plane | Cloud/Enterprise terms/capabilities | Price support, resources and residency |
| Apache Airflow | Python Dag batch/dependency scheduling | Reuse Dags/providers; medium | Self-host/managed, retain task/data work | Apache and provider/service terms | Justify migration against existing expertise |
| Azure/Fabric data integration | Managed movement, ETL/ELT and pipelines | Connections, runtime, identity, governance; medium | Managed platform, retained semantic/access acceptance | Cloud, connector and capacity rights | Compare existing cloud data-platform reuse |

Control/data-plane separation supports hybrid operation, not zero egress or guaranteed tenant isolation. Input checks, user RBAC, cross-namespace flow access and business publication authority need separate design and acceptance.

## Planning ROI / TCO and 7-card evidence

Synthetic: 500 refreshes/month at equal source access, retrieval quality and version acceptance; manual 0.30h, self-host orchestration retains 0.09h. Platform/storage/model/license inputs are assumptions, not vendor quotes.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 500 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual refresh baseline | 0.3 | 0 | 0 | 0 | 0 | 0 | 12000.00 |
| Self-hosted Kestra scenario | 0.09 | 20 | 144 | 300 | 500 | 0 | 6960.00 |
| Managed hybrid orchestration | 0.09 | 8 | 96 | 550 | 500 | 400 | 6330.00 |
| Existing batch-platform reuse | 0.1 | 14 | 84 | 180 | 450 | 0 | 6310.00 |

Fixed-cost crossover omits real document/index/storage volume, cross-region transfer, workers, enterprise security editions and migration. Throughput, RAG quality and ROI are unmeasured.

[7-card evidence deck](r9-kestra-hybrid-ai-orchestration.cards.en.html) · [Interactive learning page](r9-kestra-hybrid-ai-orchestration.en.html) · [Sealed topic data](r9-kestra-hybrid-ai-orchestration.report.json)

## Enterprise adoption checklist

- [ ] Pin release lines; develop is not a distribution.
- [ ] Map control, workers, storage and all egress.
- [ ] Use edition-supported policy-compliant channel identity/security.
- [ ] Accept user RBAC and cross-namespace flow rights separately.
- [ ] Accept checks/authority for UI, API, events and schedules separately.
- [ ] Preserve source ACL and candidate index version.
- [ ] Require backend approval, idempotency and receipts for publication.
- [ ] Compare platform reuse, migration and equal-quality full TCO.

**Public sources**:
- [Pinned Kestra develop source · 7a1cdb8ea5d83d695f8121567a110ebf2e5eb206](https://github.com/kestra-io/kestra/blob/7a1cdb8ea5d83d695f8121567a110ebf2e5eb206/README.md)
- [Kestra control/data-plane and edition architecture](https://kestra.io/docs/architecture)
- [Kestra input/output/log/storage data map](https://kestra.io/docs/architecture/data-components)
- [Enterprise RBAC versus flow resource access](https://kestra.io/docs/enterprise/auth/rbac)
- [Namespace isolation and allowed-resource boundaries](https://kestra.io/docs/enterprise/governance/namespace-management)
- [Checks and actual trigger coverage](https://kestra.io/docs/workflow-components/checks)
- [Same-day v2.0.18 release](https://github.com/kestra-io/kestra/releases/tag/v2.0.18)
- [Apache Airflow official workflow overview](https://airflow.apache.org/docs/apache-airflow/stable/index.html)
- [Microsoft Learn · Azure Data Factory and Fabric guidance](https://learn.microsoft.com/en-us/azure/data-factory/introduction)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

> Verified on 2026-12-31 · Source-grounding confidence: Medium (current official documentation, not a runtime or model confidence score). All cost inputs are synthetic; confirm current pricing and features before commitments. [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)

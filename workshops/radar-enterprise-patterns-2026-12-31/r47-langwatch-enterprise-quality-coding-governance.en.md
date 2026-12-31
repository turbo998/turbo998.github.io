# LangWatch selection: separate product quality, coding cost, gateway and governance

> English | [中文](r47-langwatch-enterprise-quality-coding-governance.md) · langwatch/langwatch · 2026-12-31 · Round 47
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate LangWatch to connect product-agent quality, coding-agent cost, model gateway and tool inventory. Reuse an adequate existing layer first. Core/SDK/Enterprise licenses differ; uncapped self-host data does not make enterprise identity/governance free. Define collection consent, content visibility and in-path routing before integration value.

Platform teams can debug assistants, curate authorized failures for regression, account for coding-tool spend and publish approved tools. Catalogs do not discover everything; cost/PR counts are not productivity/quality. Do not copy vendor savings/utilization examples into client ROI. No LangWatch, tool monitoring, model or evaluation ran.

## Customer and architect Q&A

### Q1: When choose the integrated platform over LLMOps/APM or a separate gateway?

Integrate only when traces/coding tools/routing/multi-source governance need linkage. Apache-2.0 core, some MIT SDKs and commercial Enterprise modules coexist. Docs license SSO/custom roles/SCIM/audit/multi-source governance separately; an API license field is not entitlement. Compare gaps against existing LLMOps, retain an adequate gateway, or reuse APM/CI for small deterministic needs.

### Q2: How should the integration show actual data and request paths?

Minimize/label fields before SDK/OTel ingest. Only configured gateway traffic follows its enforcement path. Coding telemetry needs separate enterprise/user authorization and tool capture settings. Catalog/sync/gateway/trace evidence is not universal traffic. Operate apps/workers/stores/queues and review judges/providers/optional hosted egress. Separate local storage, hybrid control plane and judge content processing.

### Q3: What limits apply to personal projects, upgrades and cost interpretation?

Separate personal/team projects, usage rollups and separately enabled overseer access; ordinary admins do not automatically read every personal transcript. Source omission, ingestion Drop and retained-content Restrict differ. Optional hosted services/license sync/optional usage reports are distinct channels. Review license/identity before upgrading old SSO installs; platform/SDK/component versions differ. Separate online/dataset/in-request checks and unknowns; spend/coverage do not prove productivity/business success.

## Visual selection and integration

![Numbered enterprise responsibility flow](r47-langwatch-enterprise-quality-coding-governance.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Quality operations/core catalog/gateway?"}
 B -->|Yes| C["langwatch/langwatch + reviewed pilot"]
 B -->|No| D["Compare LangWatch managed / Enterprise / Existing Opik / Langfuse / Phoenix / Existing APM / gateway / CI"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Product agents / Approved coding tools and owners"]
 N1["Collection policy / Consent, minimization, source control"]
 N2["Observation plane / OTel, project, retention"]
 N3["Request plane / Optional gateway, keys, budgets"]
 N4["Quality plane / Datasets, online signals, review"]
 N5["Governance plane / Catalog, sources, entitlement"]
 N6["Data boundary / Content, metadata, model egress"]
 N7["Operations / Stores, upgrades, billing, identity"]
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
| LangWatch self-hosted core | Quality operations/core catalog/gateway | SDK/OTel/storage/budget/versions; high | Platform/stores/upgrades/providers | Apache core/some MIT SDKs; module review | Uncapped owned data is not free enterprise governance |
| LangWatch managed / Enterprise | Org identity/multi-source governance | Entitlement/data/roles/personnel privacy | Contracted hosting/enterprise boundaries | Enterprise/seats/hosted terms | Separate managed/hybrid/self-managed duties |
| Existing Opik / Langfuse / Phoenix | Existing product traces/quality | Compare data/evaluation/access gaps | Reuse platform ownership | Review each core/commercial license | Do not duplicate data just for catalog UI |
| Existing APM / gateway / CI | Existing observability/routing/regression | Add minimal LLM fields/contracts | Reuse operations/release gates | Existing service/provider terms | Reuse for partial needs; avoid duplicate governance |

Integration value is explainable cross-plane linkage, not menu count. More personal-content capture, another model endpoint and multiple stores add cost/governance.

## Planning ROI / TCO and 7-card evidence

Synthetic: 1800 equally accepted platform diagnosis/quality-governance tasks/month; manual 0.27h, integrated assistance retains 0.11h. Infrastructure/judge/commercial values are budgets.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 1800 tasks/month; $100/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual platform-review baseline | 0.27 | 0 | 0 | 0 | 0 | 0 | 48600.00 |
| Owned integrated-platform scenario | 0.11 | 30 | 264 | 800 | 850 | 0 | 26650.00 |
| Managed/enterprise-governance scenario | 0.11 | 13 | 156 | 850 | 850 | 1100 | 25200.00 |
| Existing-platform reuse scenario | 0.14 | 11 | 108 | 400 | 600 | 350 | 28550.00 |

Not LangWatch prices, worker-productivity results or promised savings. Re-estimate volume/seats/consent/judges/operations. Model quality/tokens/latency unmeasured.

[7-card evidence deck](r47-langwatch-enterprise-quality-coding-governance.cards.en.html) · [Interactive learning page](r47-langwatch-enterprise-quality-coding-governance.en.html) · [Sealed topic data](r47-langwatch-enterprise-quality-coding-governance.report.json)

## Enterprise adoption checklist

- [ ] Justify each of the four surfaces.
- [ ] Separate core/SDK/Enterprise/service rights.
- [ ] Authorize coding telemetry and explain content scope.
- [ ] Accept source omission/Drop/Restrict/access separately.
- [ ] Conclude only for actual gateway/sync/trace coverage.
- [ ] Review storage/control/model/usage egress.
- [ ] Review entitlement/SSO/database recovery before upgrade.
- [ ] Keep spend/quality/usage/business receipts separate.

**Public sources**:
- [Pinned LangWatch source · c0e19aac67ffaa23c162f7175a7b4e9cf6bbaa38](https://github.com/langwatch/langwatch/blob/c0e19aac67ffaa23c162f7175a7b4e9cf6bbaa38/README.md)
- [Self-hosting components and deployment responsibility](https://langwatch.ai/docs/self-hosting/overview)
- [Core/Enterprise entitlement, seats and SSO upgrade planning](https://langwatch.ai/docs/self-hosting/licensing)
- [Module licensing and governance floor](https://langwatch.ai/docs/ai-governance/open-core-licensing)
- [Tracing surface and integrations](https://langwatch.ai/docs/observability/overview)
- [Dataset, online and request-time checks are distinct](https://langwatch.ai/docs/evaluations/overview)
- [Catalog, source state and governance visibility](https://langwatch.ai/docs/ai-governance/overview)
- [Coding-agent telemetry configuration is tool-dependent](https://langwatch.ai/docs/coding-agents/overview)
- [Personal projects, overseer, Drop and Restrict](https://langwatch.ai/docs/coding-agents/privacy)
- [Hosted services and separate outbound channels](https://langwatch.ai/docs/self-hosting/connect)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

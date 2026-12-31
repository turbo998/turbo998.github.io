# LiteLLM enterprise gateway: customer accounting, failover and APIM selection FAQ

> English | [中文](r13-litellm-enterprise-gateway.md) · BerriAI/litellm · 2026-12-31 · Round 13
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate LiteLLM Proxy for shared model access, scopes, usage and failover. Use the SDK for bounded application adaptation and compare existing APIM governance/current unified-model preview before adding layers. Assign identity, formats, routing, quota and accounting ownership explicitly. Internal users, customer-accounting labels and business tenants are different concepts.

Support, developer copilots and knowledge apps share models but need application/customer budgets, permitted models and chargeback visibility. A gateway reduces repeated credential/routing logic, but successful routing, estimated cost and financial accounting are separate outcomes. Backups must meet the same data, purpose and safety requirements.

## Customer and architect Q&A

### Q1: How should I choose LiteLLM SDK, Proxy, Portkey or Azure APIM?

The SDK embeds model adaptation/router behavior; Proxy adds centralized keys, management and database responsibilities, with different test paths. Compare Portkey's gateway separately from commercial governance. Current APIM docs include a unified-model API preview and model/tool governance, so do not claim APIM never translates formats. Verify tier, protocol and preview status. Layer LiteLLM behind APIM only for a clear extra adaptation/routing need, avoiding duplicate retries/accounting.

### Q2: How do customer identity, virtual keys, budgets and usage integrate?

Authenticate customers/users in the backend, choose stable accounting labels and call with scoped app keys. A frontend-supplied customer ID is not identity or an internal administrator. Customer Management differs from internal org/team/user entities, and organization/team/member totals aggregate the same requests, not additive charges. Accounting is asynchronous; model success does not prove tracking, and new customer levels may be untracked at free limits. Reconcile business IDs, gateway logs, provider usage and bills; authorize access to management-query results.

### Q3: What limits apply to fallback, compatibility, licensing and versions?

When fallback changes provider/model, reaccept region, purpose, context, tool schemas, streaming and accounting; do not bypass budget denial or safety policy for success. Current docs distinguish direct-Router mock tests from Proxy validation, which needs controlled nonproduction fault paths. Pinned source 596d0be7… separates MIT core and commercial enterprise code; review RC/stable/maintenance lines independently. Vendor throughput/latency claims were not reproduced or adopted. No gateway deployment, model call or bill generation occurred.

## Visual selection and integration

![Numbered enterprise responsibility flow](r13-litellm-enterprise-gateway.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need In-app model adapter/router?"}
 B -->|Yes| C["BerriAI/litellm + reviewed pilot"]
 B -->|No| D["Compare LiteLLM Proxy / Portkey / Azure APIM AI gateway"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Business apps / Customer, user, request ID"]
 N1["Enterprise entry / Identity, data, API governance"]
 N2["Model adapter / SDK-proxy, capabilities, routing"]
 N3["Keys-quota / Minimum models and budget"]
 N4["Model backends / Approved provider, region, purpose"]
 N5["App consumption / Facts and independent tool rights"]
 N6["Accounting / App, gateway, provider, invoice"]
 N7["Operations-rights / Version, faults, logs, TCO"]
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
| LiteLLM SDK | In-app model adapter/router | App dependencies/provider differences; medium | Per-app versions and credential governance | Pinned MIT core; modules separately | Simple one-app start, possible duplicated work |
| LiteLLM Proxy | Central keys, models and usage | Gateway, DB, identity, accounting; medium-high | Availability, upgrades, accounting completeness | MIT core/commercial enterprise boundary | Central operation retains platform/on-call costs |
| Portkey | Gateway and optional commercial control | Routing/cache, identity, data terms; medium | Cloud/private deployment and edition | MIT gateway is not all commercial features | Compare actual deployment/support/features |
| Azure APIM AI gateway | Enterprise API/model/MCP governance | Policies, model preview, tier, network; medium | Managed platform, retained policies/backends | Azure service/dependency terms | Existing platform reuse versus layering cost |

One endpoint does not unify all model semantics or create reliable financial books. Define access/data boundaries, then accept failure, compatibility and accounting; removing an unclear layer can matter more than another feature.

## Planning ROI / TCO and 7-card evidence

Synthetic: 3000 requests/month at equal model quality, data policy and accounting acceptance; decentralized labor 0.06h/item and central path 0.025h. Runtime/model/license amounts are assumptions, not gateway/cloud prices or real token billing.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 3000 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Decentralized integration baseline | 0.06 | 0 | 0 | 0 | 1800 | 0 | 16200.00 |
| Central proxy scenario | 0.025 | 14 | 120 | 300 | 1800 | 0 | 10020.00 |
| Managed AI-gateway scenario | 0.025 | 6 | 84 | 550 | 1800 | 300 | 9690.00 |
| Existing APIM reuse scenario | 0.03 | 8 | 72 | 250 | 1800 | 0 | 10370.00 |

Linear crossover omits token distribution, retries, cache, DB/logs, tiers and enterprise editions. Re-estimate when model volume invalidates the fixed model-budget assumption. Latency/throughput unmeasured.

[7-card evidence deck](r13-litellm-enterprise-gateway.cards.en.html) · [Interactive learning page](r13-litellm-enterprise-gateway.en.html) · [Sealed topic data](r13-litellm-enterprise-gateway.report.json)

## Enterprise adoption checklist

- [ ] Define SDK, Proxy and enterprise-entry responsibilities.
- [ ] Authenticate/map real users/customers server-side.
- [ ] Review keys, model scope, budgets and admin roles separately.
- [ ] Do not sum hierarchical totals or coerce missing usage to zero.
- [ ] Keep fallback within equivalent data/safety/purpose policies.
- [ ] Accept protocol, streaming and tool behavior on the actual path.
- [ ] Check APIM tiers/preview and LiteLLM modules/versions.
- [ ] Reconcile app, gateway, provider, bills and full TCO.

**Public sources**:
- [Pinned LiteLLM source · 596d0be7ab6853cb2d325d3b93c85b3a00e4db84](https://github.com/BerriAI/litellm/blob/596d0be7ab6853cb2d325d3b93c85b3a00e4db84/README.md)
- [Pinned MIT/commercial license mapping](https://github.com/BerriAI/litellm/blob/596d0be7ab6853cb2d325d3b93c85b3a00e4db84/LICENSE)
- [Virtual keys and ownership boundaries](https://docs.litellm.ai/docs/proxy/virtual_keys)
- [Customer Management, asynchronous accounting and capacity](https://docs.litellm.ai/docs/proxy/customers)
- [Fallback path and direct-SDK versus Proxy validation](https://docs.litellm.ai/docs/proxy/reliability)
- [Microsoft Learn · current APIM AI gateway and unified-model preview](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)
- [Portkey official AI gateway feature boundaries](https://portkey.ai/docs/product/ai-gateway)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

> Verified on 2027-01-01 · Source-grounding confidence: Medium (current official documentation, not a runtime or model confidence score). All cost inputs are synthetic; confirm current pricing and features before commitments. [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)

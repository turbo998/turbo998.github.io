# LiteLLM enterprise gateways: customer accounting, key inheritance and TCO FAQ

> English | [中文](r50-litellm-customer-governance.md) · BerriAI/litellm · 2026-12-26 · Round 50
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate model adapters/keys-budgets/customer attribution; direct few endpoints, APIM existing governance. SDK-proxy/internal-customer identities/key-team-groups/accounting/domain access differ; validate inheritance/free-tier/background records, MIT excludes EE/provider rights.

SaaS/internal copilots attribute app/customer/team usage and restrict models-MCP-agents with retained domain access. Reduce adapters/shared keys and audit budgets, not customer headers as admin or zero spend as free/no requests.

## Customer and architect Q&A

### Q1: How should I choose LiteLLM SDK/proxy, APIM, OmniRoute and direct APIs?

SDK app wiring/proxy centralized keys-budgets-management need DB/identity/ops. Existing governance/richer catalogs/few direct endpoints differ. Validate tools-responses-media-errors-regions, providers/domain access. Select accounting/approved models/runtime/licenses, not throughput/count claims.

### Q2: How do callers, customer headers, inheritance and accounting integrate?

Backend derives authenticated customer headers/IDs, not client impersonation/internal roles. Key-team-user-group access and empty/public exceptions need acceptance, domain resources remain backend. Correlate requests/tokens/price estimates/background records-warnings-capacity/receipts, not responses as accounting. Govern logs/keys/DB/cache/egress/budgets/revocation.

### Q3: What capacity, accounting, owner-creator, groups and IP boundaries matter?

Docs: free-tier capacity can allow untracked new levels; zero spend still tokens, responses not records. Owners differ from creators, service keys no user; groups/empty lists restore access, explicit deny. Trust forwarded IP only controlled L7/no bypass. MIT/EE differ, price estimates aren't invoices/budgets. No deploy/keys/requests/accounting/latency-ROI execution.

## Visual selection and integration

![Numbered enterprise responsibility flow](r50-litellm-customer-governance.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Central adapters/keys-budgets/customer accounting?"}
 B -->|Yes| C["BerriAI/litellm + reviewed pilot"]
 B -->|No| D["Compare LiteLLM SDK / direct endpoints / Azure APIM / OmniRoute"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["App / User, customer, purpose, data"]
 N1["Identity / Stable customer headers, least keys"]
 N2["Proxy policy / Keys, teams, users, groups, models"]
 N3["Providers/tools / Endpoints, MCP-agents, domain access"]
 N4["Requests / APIs, tokens, errors, receipts"]
 N5["Attribution / Prices, capacity, warnings, accounting"]
 N6["Control / Admins, budgets, IP-routes, revocation, shutdown"]
 N7["Operations / Logs, licenses, invoice reconciliation, TCO"]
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
| LiteLLM Proxy | Central adapters/keys-budgets/customer accounting | DB/identity/providers/management, medium–high | Own inheritance/accounting/versions/egress | MIT core; EE-providers separate | Less wiring, retain DB-rights-attribution |
| LiteLLM SDK / direct endpoints | App adapters/few direct endpoints | Models/APIs/identity/apps, low–medium | Less central runtime, budgets-accounting separate | SDK/model/domain terms | Fewer components, count governance duplication |
| Azure APIM | Enterprise API-model-tool entry governance | Identity/APIs/policies/backends, medium | Less gateway runtime, accept accounting-domain | Commercial; check tiers-previews-regions | Count gateway-backend-support-attribution |
| OmniRoute | Owned multiprovider/catalog/routing | Models/keys/routes/data, medium–high | Rights/cache/compression/complex ops | MIT gateway; upstream-subscriptions separate | Free catalogs not unlimited tokens/TCO |

Central proxy concentrates identity/keys/budget/accounting. Accept customers/explicit access/background attribution, avoid empty-list grants/untracked limits/estimates as invoices.

## Planning ROI / TCO and 7-card evidence

Synthetic teaching scenario: 600 request tasks/month at equal customers/models/access/data/accounting, baseline 0.15h/item with keys/attribution/errors/reconciliation. USD assumptions, not proxy-EE-APIM-model quotes.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 600 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual requests-attribution baseline | 0.15 | 0 | 0 | 0 | 0 | 0 | 7200.00 |
| Controlled central-proxy scenario | 0.07 | 12 | 70 | 250 | 500 | 0 | 5536.67 |
| SDK/few-endpoint direct scenario | 0.07 | 8 | 50 | 150 | 500 | 0 | 4983.33 |
| Managed entry-accounting scenario | 0.07 | 5 | 40 | 350 | 500 | 300 | 5176.67 |

Add missed accounting/empty inheritance/tokens/DB-Redis/budgets/support. Model success not attribution; no proxy/ROI measurements.

[7-card evidence deck](r50-litellm-customer-governance.cards.en.html) · [Interactive learning page](r50-litellm-customer-governance.en.html) · [Sealed topic data](r50-litellm-customer-governance.report.json)

## Enterprise adoption checklist

- [ ] Backend customer headers aren't internal-user identity.
- [ ] Verify owners-creators-service-keys/teams/groups.
- [ ] Empty/inherited/public exceptions aren't deny.
- [ ] Separate model-tools-routes/domain-resource access.
- [ ] Accept capacity/accounting-warnings/model responses separately.
- [ ] Reconcile estimates/tokens-requests/invoices/budgets.
- [ ] Define trusted L7-IP/DB-keys/core-EE rights.
- [ ] Compare missed accounting/governance/review/TCO at equal quality.

**Public sources**:
- [Pinned LiteLLM README · 11ca57fccd00c4cff36e36335e9eb74588814179](https://github.com/BerriAI/litellm/blob/11ca57fccd00c4cff36e36335e9eb74588814179/README.md)
- [Current customers/internal-users/capacity/background accounting](https://docs.litellm.ai/docs/proxy/customers)
- [Current key ownership/management/IP and price estimates](https://docs.litellm.ai/docs/proxy/virtual_keys)
- [Current inheritance/empty selections/access groups/budget precedence](https://docs.litellm.ai/docs/proxy/access_management/inheritance)
- [Pinned MIT core/enterprise directory license mapping](https://github.com/BerriAI/litellm/blob/11ca57fccd00c4cff36e36335e9eb74588814179/LICENSE)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

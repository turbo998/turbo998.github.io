# AI-IAM enterprise agent governance: audiences, MCP and Entra/Keycloak FAQ

> English | [中文](r41-ai-iam-governance.md) · huizhi-ai/AI-IAM · 2026-12-26 · Round 41
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate owned agent principals/audience isolation/MCP audit, retaining existing SSO-RBAC, identity foundations/gateway entries/domain access. PoC roles/demo scopes/org sync aren't authoritative enterprise rights; accept production profiles/key rotation/connectors.

Attribute people/agents/tools separately, restrict models/tools and trace domain actions, reducing shared keys/scattered policy. Clarify responsibility/least access at equal subjects/resources/purpose, not agent creation as permission to act for users.

## Customer and architect Q&A

### Q1: How should I choose AI-IAM, Keycloak, Entra Agent ID and gateways?

AI-IAM agent/audience/exchange/MCP complements identity. Keycloak auth services/Entra agent identities aren't merely human login; gateways aren't directories/domain authority. Reuse enterprise identity; Entra OIDC is roadmap in pinned README, not a ready connector. Select sources/scopes/governance/ops/rights, avoid duplicate directories.

### Q2: How do identity, delegation, tokens, MCP and domain resources integrate?

Directories establish users/org/lifecycle, backends validate delegator/agent/purpose/resource before audience-scopes. Verify issuer/audience/expiry/signatures and gateway scopes, retain domain versions/actions beyond tool lists/audit. Optional user IDs aren't delegation; separate propose/write/approval/receipts. Govern sync/external IDs/revocation/rotation/cache/audit and explicit refusal/failure.

### Q3: What local-prod, internal keys, org connectors and maturity boundaries matter?

Config: local default/prod explicit/no automatic dotenv; separately configure signing/cookie-HTTPS/origins/DB/internal gateway-MCP-domain keys. Legacy shared keys/hash storage aren't least access/valid calls. Opt-in connectors/roadmap/demo scopes need real tenant/resource tests. MIT retains ops/support. Actual ~2.973h net zero isn't missing/24h. No deploy/tokens/sync/tools/ROI execution.

## Visual selection and integration

![Numbered enterprise responsibility flow](r41-ai-iam-governance.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Owned agent audience-scope/MCP governance?"}
 B -->|Yes| C["huizhi-ai/AI-IAM + reviewed pilot"]
 B -->|No| D["Compare Keycloak / Microsoft Entra Agent ID / APIM / APISIX + business authorization"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Identity sources / Users, orgs, lifecycle, authority"]
 N1["Delegation / Agent, subject, purpose, resources"]
 N2["Tokens / Audiences, scopes, signatures, expiry"]
 N3["Gateway / Model-MCP policy, keys, failure"]
 N4["MCP / Allowed lists, calls, audit"]
 N5["Backend / Resources, versions, read-propose-write"]
 N6["Approval / Reviewer, action, concurrency, receipts"]
 N7["Operations / Sync, revocation, rotation, retention, TCO"]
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
| AI-IAM | Owned agent audience-scope/MCP governance | Directory/JWT/DB/gateway/domain, high | Own prod/sync/keys/access/audit | MIT code; identity/services/components separate | Flexible execution versus ops/identity duties |
| Keycloak | Owned identity/application authorization | Realms/clients/roles/APIs, high | Directory/upgrades/delegation-domain mapping | Open/component/distribution terms | Reuse IAM, integrate agent execution separately |
| Microsoft Entra Agent ID | Enterprise agent identity/lifecycle | Existing tenants/agents/access/apps, medium | Managed identity, retain domain/tools | Commercial identity; verify features/rights | Count identity/integration/governance/review |
| APIM / APISIX + business authorization | Entry policy/backend resource authorization | Gateway/identity/models-tools/APIs, medium–high | Accept gateway/domain rights separately | Gateway/identity/model/service terms | Reuse platforms, not only list filtering |

Agent IAM clarifies execution, not combined identity/delegation/scopes/approval. Reuse directories/gateways, test cross-audience/tenant/resource isolation before owned/managed identity.

## Planning ROI / TCO and 7-card evidence

Synthetic teaching scenario: 500 agent tasks/month at equal subject/delegation/resources/tools/audit, baseline 0.2h/item with org mapping/token-keys/failure/approval review. USD assumptions, not IAM/Entra/gateway quotes.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 500 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual agent-access/task baseline | 0.2 | 0 | 0 | 0 | 0 | 0 | 8000.00 |
| Owned agent-IAM scenario | 0.1 | 16 | 90 | 300 | 300 | 0 | 6480.00 |
| Existing IAM/gateway scenario | 0.1 | 10 | 70 | 250 | 300 | 0 | 5816.67 |
| Managed agent-identity scenario | 0.1 | 6 | 50 | 350 | 300 | 300 | 5763.33 |

Add cross-scope/directory-sync/signing-revocation/DB-gateway/support/review. Scopes aren't domain authorization; no IAM/ROI measurements.

[7-card evidence deck](r41-ai-iam-governance.cards.en.html) · [Interactive learning page](r41-ai-iam-governance.en.html) · [Sealed topic data](r41-ai-iam-governance.report.json)

## Enterprise adoption checklist

- [ ] Reuse authoritative directories/subjects/org/lifecycle.
- [ ] Validate delegation server-side, user IDs not authority.
- [ ] Accept audiences/scopes/issuer-expiry/signing-rotation.
- [ ] Separate lists/calls/resources/read-propose-write.
- [ ] Retain approval/versions/concurrency/dedupe/receipts.
- [ ] Don't copy local-prod/internal-key/cookie-DB defaults.
- [ ] Test connectors/roadmap/cross-tenant/revocation.
- [ ] Compare scope errors/governance/review/TCO at equal quality.

**Public sources**:
- [Pinned AI-IAM README · cb4b9cc50e9d075f9a340723aaa1e1c066ced373](https://github.com/huizhi-ai/AI-IAM/blob/cb4b9cc50e9d075f9a340723aaa1e1c066ced373/README.md)
- [Pinned local/prod/internal-key/signing configuration](https://github.com/huizhi-ai/AI-IAM/blob/cb4b9cc50e9d075f9a340723aaa1e1c066ced373/docs/configuration.md)
- [Official Microsoft Entra Agent ID identity constructs](https://learn.microsoft.com/en-us/entra/agent-id/what-are-agent-identities)
- [Current Keycloak identity/authorization documentation](https://www.keycloak.org/documentation)
- [Pinned MIT source license](https://github.com/huizhi-ai/AI-IAM/blob/cb4b9cc50e9d075f9a340723aaa1e1c066ced373/LICENSE)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

# MCP Python SDK enterprise services: resource tokens, OAuth and tools FAQ

> English | [中文](r47-mcp-python-service.md) · modelcontextprotocol/python-sdk · 2026-12-26 · Round 47
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate official SDK wrappers for domain/data APIs; FastMCP composition, APIM standard MCP exposure, plain HTTP fewer layers. Resource servers don't issue tokens; OAuth clients/connection auth/domain access/write approval differ, pin SDK/protocol/migration versions.

Copilots query approved data/propose actions through common tools, reducing per-model adapters. Reuse/audit at equal subjects/resources/params/failure, not all hosts/tools or connection success as write approval.

## Customer and architect Q&A

### Q1: How should I choose Python SDK, FastMCP, APIM MCP and HTTP?

SDK servers-clients/schemas/transports/OAuth fit owned Python tools/access. External FastMCP versus renamed v2 SDK MCPServer differ; APIM reuse needs tier/capability checks. Plain APIs/connectors may suffice. Select host/resource identity/tools/runtime/migration, not short demos as production.

### Q2: How should OAuth, resource servers, tools and domain APIs integrate?

Identity services issue scoped resource tokens; servers verify per-request, not tool login/issuance. Verifiers handle signatures/issuer-audience-expiry/revocation; connection scopes don't replace backend domain access. Choose user/service/bearer/multiuser clients with token-key-proxy-CA controls. Validate schemas/minimize/redact, approve idempotent writes/receipts; stdio host rights aren't OAuth.

### Q3: What resource defaults, client stores, v1-v2 migration and tests matter?

Docs: own JWT/introspection, paired auth-verifier; unset resource validation warns/False until 3.0. IdP audiences may be IDs, verify actual audience not mechanical disable. Memory versus encrypted files/multiuser clients differ. V2 API-env-type migration/in-memory tests aren't transport/auth proof. MIT not tool-model-platform rights. No install/tokens/login/MCP/ROI execution.

## Visual selection and integration

![Numbered enterprise responsibility flow](r47-mcp-python-service.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Tools/resources/clients/protocol services?"}
 B -->|Yes| C["modelcontextprotocol/python-sdk + reviewed pilot"]
 B -->|No| D["Compare FastMCP / APIM MCP exposure / Plain HTTP / connector"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Identity / User-service subjects, purpose, resource scope"]
 N1["Authorization / Audiences, scopes, tokens, revocation"]
 N2["Client / OAuth choice, stores, proxies, CAs"]
 N3["Resource server / Token verifier, connection scopes"]
 N4["Tools/resources / Schemas, minimum data, versions"]
 N5["Backend / Subject-tenant-resource-action access"]
 N6["Approval / Sensitive writes, dedupe, receipts"]
 N7["Operations / Hosts, migration, logs, TCO"]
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
| Official MCP Python SDK | Tools/resources/clients/protocol services | Python/verifiers/hosts/APIs, medium–high | Own access/transports/versions/tokens | MIT SDK; tools/models separate | Reuse versus auth/runtime duties |
| FastMCP | Higher-level tools/composition/proxy | Tools/auth/hosts/data, medium | Transports/clients/resource access | Open library; gateway-services separate | Less wiring, retain backend authority |
| APIM MCP exposure | Existing API-to-MCP/entry governance | APIs/identity/policy/backends, medium | Less gateway runtime, retain domain-tools | Commercial; check tiers/capabilities | Count gateway/backends/support/review |
| Plain HTTP / connector | Deterministic APIs/domain calls | APIs/schemas/identity/apps, low–medium | Fewer layers, explicit access/transactions/errors | Domain/platform/connector terms | Prefer fewer components for simple work |

MCP unifies tools, not identity/domain rights/approval. Verify resource tokens/backends and client-host-migration, add only for justified cross-host reuse.

## Planning ROI / TCO and 7-card evidence

Synthetic teaching scenario: 500 calls/month at equal subjects/tools/data/params/transactions, baseline 0.2h/item with tokens/resources/migration/errors review. USD assumptions, not SDK/FastMCP/APIM quotes.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 500 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual tool-data-call baseline | 0.2 | 0 | 0 | 0 | 0 | 0 | 8000.00 |
| Controlled SDK-MCP service scenario | 0.1 | 12 | 70 | 250 | 300 | 0 | 5976.67 |
| HTTP-connector scenario | 0.1 | 8 | 50 | 200 | 300 | 0 | 5473.33 |
| Managed entry-MCP scenario | 0.1 | 5 | 40 | 350 | 300 | 250 | 5566.67 |

Add auth-host gaps/tokens-stores/APIs-logs/models/support. Connections not approval; no MCP/ROI measurements.

[7-card evidence deck](r47-mcp-python-service.cards.en.html) · [Interactive learning page](r47-mcp-python-service.en.html) · [Sealed topic data](r47-mcp-python-service.report.json)

## Enterprise adoption checklist

- [ ] Pin SDK/protocol/host/transport/migration versions.
- [ ] Separate identity-server/resource-server/client duties.
- [ ] Verify signing/issuer-audience-expiry/revocation/resource binding.
- [ ] Separate connection scopes/domain access.
- [ ] Separate user-machine-multiuser OAuth/encrypted stores.
- [ ] Accept transports/proxies-CAs/legacy environment handling.
- [ ] Define schemas/errors/approval/dedupe/receipts backend-side.
- [ ] Compare auth failures/models/ops/review/TCO at equal quality.

**Public sources**:
- [Pinned MCP Python SDK README · 528341bdd3b0a60b68823050865b18243e6c49ac](https://github.com/modelcontextprotocol/python-sdk/blob/528341bdd3b0a60b68823050865b18243e6c49ac/README.md)
- [Current Resource Server/verifier/scope/resource defaults](https://py.sdk.modelcontextprotocol.io/run/authorization/)
- [Current user/service/multiuser OAuth and Token stores](https://py.sdk.modelcontextprotocol.io/client/oauth/)
- [Current SDK v1-to-v2 compatibility/migration boundaries](https://py.sdk.modelcontextprotocol.io/migration/)
- [Pinned MIT SDK license](https://github.com/modelcontextprotocol/python-sdk/blob/528341bdd3b0a60b68823050865b18243e6c49ac/LICENSE)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

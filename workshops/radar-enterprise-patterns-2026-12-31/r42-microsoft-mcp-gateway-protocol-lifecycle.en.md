# Microsoft MCP Gateway selection: protocol migration, K8s lifecycle and APIM comparison FAQ

> English | [中文](r42-microsoft-mcp-gateway-protocol-lifecycle.md) · microsoft/mcp-gateway · 2026-12-31 · Round 42
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate the pinned Microsoft MCP Gateway for K8s-managed server/tool lifecycle and per-request routing. Compare APIM for managed remote-MCP governance or reuse an existing AI gateway. Current pinned source requires MCP 2026-07-28 clients/adapters without legacy initialization/session compatibility. Prove interoperability before adoption; it is not transparent to every client.

Let developer teams deploy controlled MCP tool images behind shared resource management, identity and routing. Value is platform reuse/tool lifecycle, not every agent-workspace feature. The enterprise still owns images, workloads, network, backend rights, receipts and support; MIT source is not Microsoft-managed PaaS.

## Customer and architect Q&A

### Q1: How should I choose this repository, APIM, agentgateway or ContextForge?

Use this repo for owned-K8s MCP container/resource lifecycle. Compare agentgateway for general/AI traffic and ContextForge for catalog/federation. APIM governs remote MCP or exposes REST operations as tools; API Center inventories/discovers, each with limits. MIT source is not an automatic cloud SLA: confirm support, maintenance, identity and infrastructure. Current main is not identical to November v1.0.1; do not assign branch protocol changes to old releases.

### Q2: How should management, invocation, Entra roles and workload identity be separated?

Management deploys adapters/tools; the invocation plane authenticates/authorizes each request before a ready backend. Scope APIs and workload identities separately. Redis/Cosmos resource metadata remains despite removed transport sessions. App roles/creator rights and pod workload identity are different grants; image registration does not grant every cloud permission. The same pinned README/Entra guide conflict on empty requiredRoles read access, with behavior unverified. Configure roles explicitly, regress real allowed/denied cases and HOLD empty-scope assumptions.

### Q3: What limits apply to protocol cutover, SSE, interactive results and preview agents?

Migration requires matching per-request client/adapter version/capabilities; do not mix old pools or downgrade automatically on 400. Isolate, back up, drain and authorize cutover. Old sessions/Last-Event-ID do not resume new streams; disconnection does not authorize retries, nor cancellation prove no effect. input_required is incomplete and full portal continuation is not implemented. Optional Agents/Sessions are single-replica/pod evaluation preview with local state and disabled built-in shell/files, not a multi-tenant agent platform. No gateway/adapter/Foundry/model was deployed.

## Visual selection and integration

![Numbered enterprise responsibility flow](r42-microsoft-mcp-gateway-protocol-lifecycle.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need K8s tool lifecycle/per-request routing?"}
 B -->|Yes| C["microsoft/mcp-gateway + reviewed pilot"]
 B -->|No| D["Compare agentgateway / ContextForge / Azure APIM + API Center"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Platform control / Images, resources, deployment approval"]
 N1["Client gate / Protocol, adapter, interoperability"]
 N2["Invocation / Entra actor, roles, resource scope"]
 N3["Per-request routing / Ready tool backend/version"]
 N4["Workload / Scoped pod identity, network, keys"]
 N5["Business / Object rights, approval, idempotency, receipt"]
 N6["State / Resource metadata, business handles, preview state"]
 N7["Operations / Backup, drain, rollback, support"]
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
| microsoft/mcp-gateway | K8s tool lifecycle/per-request routing | Protocol/images/identity/metadata; high | Own platform/tool workloads | Pinned MIT core; images/cloud separate | Protocol compatibility is an adoption gate |
| agentgateway | General AI/API proxy | Config/controller/policy/backends | Gateway/config operation | Pinned Apache-2.0; services separate | Proxy is not the whole deployment platform |
| ContextForge | MCP/agent/API catalog/federation | Catalog/auth/protocol/backends | Database/cache/proxy operation | Pinned Apache-2.0; plugins separate | Include catalog/protocol lifecycle |
| Azure APIM + API Center | Managed remote MCP/API governance/discovery | Tier/protocol/policy/backends | Managed foundation/business duties | Cloud/feature terms | Compare reuse for few tools/existing APIM |

Stateless routing addresses one operational issue, not protocol migration, metadata, effects or workspace isolation. Select the needed layer and retain uncertainty for conflicting docs rather than guessing.

## Planning ROI / TCO and 7-card evidence

Synthetic: 2000 equally accepted MCP-assisted tasks/month; manual 0.25h, assisted retains 0.10h. Cluster/tool/model/hosting inputs are budgets, not provider prices.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 2000 tasks/month; $100/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual execution baseline | 0.25 | 0 | 0 | 0 | 0 | 0 | 50000.00 |
| Owned MCP platform | 0.1 | 32 | 288 | 650 | 900 | 0 | 27150.00 |
| Existing K8s platform reuse | 0.1 | 20 | 192 | 450 | 900 | 0 | 24950.00 |
| Managed API/MCP governance | 0.13 | 10 | 96 | 550 | 750 | 400 | 29500.00 |

Client/adapter/image upgrades, metadata, streams, identity and maintenance affect TCO. Fixed budgets are not scaling prices; quality, compatibility coverage, throughput and latency are unmeasured.

[7-card evidence deck](r42-microsoft-mcp-gateway-protocol-lifecycle.cards.en.html) · [Interactive learning page](r42-microsoft-mcp-gateway-protocol-lifecycle.en.html) · [Sealed topic data](r42-microsoft-mcp-gateway-protocol-lifecycle.report.json)

## Enterprise adoption checklist

- [ ] Confirm owned-K8s tool-lifecycle need.
- [ ] Align gateway/client/adapter protocols.
- [ ] Isolate images and accept drain/backup/rollback.
- [ ] Scope management/invocation/pod cloud identities.
- [ ] Do not infer untested empty-role behavior.
- [ ] Keep metadata despite removed transport sessions.
- [ ] Handle incomplete results/disconnection/receipts separately.
- [ ] Review preview limits/support/equal-quality TCO.

**Public sources**:
- [Pinned Microsoft MCP Gateway source · 45fd4046b2d0fa9931098015f0abf47c55d3be16](https://github.com/microsoft/mcp-gateway/blob/45fd4046b2d0fa9931098015f0abf47c55d3be16/README.md)
- [Pinned protocol migration and streaming/continuation limitations](https://github.com/microsoft/mcp-gateway/blob/45fd4046b2d0fa9931098015f0abf47c55d3be16/docs/mcp-2026-07-28.md)
- [Pinned Entra guide; empty-role claim conflicts with README](https://github.com/microsoft/mcp-gateway/blob/45fd4046b2d0fa9931098015f0abf47c55d3be16/docs/entra-app-roles.md)
- [Pinned MIT license](https://github.com/microsoft/mcp-gateway/blob/45fd4046b2d0fa9931098015f0abf47c55d3be16/LICENSE)
- [Microsoft official APIM MCP scope and availability](https://learn.microsoft.com/en-us/azure/api-management/mcp-server-overview)
- [Microsoft official separate inbound/outbound MCP authentication](https://learn.microsoft.com/en-us/azure/api-management/secure-mcp-servers)
- [Microsoft official registry/discovery layer](https://learn.microsoft.com/en-us/azure/api-center/register-discover-mcp-server)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

> Verified on 2027-01-01 · Source-grounding confidence: Medium (current official documentation, not a runtime or model confidence score). All cost inputs are synthetic; confirm current pricing and features before commitments. [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)

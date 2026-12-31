# LibreChat enterprise collaboration: shared agents, MCP and recovery boundaries FAQ

> English | [中文](r35-librechat-shared-agent-runtime-governance.md) · LibreChat-AI/LibreChat · 2026-12-31 · Round 35
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate MIT-licensed LibreChat for an owned multi-model/agent/MCP/collaboration interface. Compare Open WebUI by current identity, protocol, branding and operational needs, not chat styling. Govern shared resources, private chats, tool credentials and execution separately, accepting version maturity and recovery/migration before more automation.

Use for internal assistants, project collaboration, reviewed tool workflows and model access. Reuse an interface and capabilities, but project sharing is not automatic chat publication, and agent sharing does not mean attachments expose titles only. Define answerable content, executable tools, billing and business authority.

## Customer and architect Q&A

### Q1: How should I choose LibreChat, Open WebUI, knowledge platforms or existing managed entry?

MIT core and direct MCP integration are comparison points, while models, servers, execution and dependencies retain their own terms. LibreChat is a web app, not a native desktop installer; baseline operation includes databases, full-text search and file-RAG services. Open WebUI has different branding/ecosystem, knowledge platforms emphasize connectors/permission sync and managed entry reuses identity/support. Compare actual content, protocols, lifecycle, sharing and TCO; vendor-authored comparison is not independent evaluation.

### Q2: How should projects/agents, roles, MCP and credentials be separated?

Roles govern features and resource ACLs govern use/edit/ownership. Shared project instructions/files and shared chats are separate. Shared-agent content can appear in answers: Viewer is not secrecy. Current Entra membership updates at next sign-in, not assumed immediate revocation. MCP use differs from adding/sharing; admins configure local stdio, while remote identity/egress/file transfers need review. Separate agent secrets, per-user OAuth and effect approval; tool availability is not authority over every business target.

### Q3: What limits apply to stream recovery, Agent Host, default images and v0.9.0 maturity?

Official streams recover browser connections, not generation after its process stops; multi-instance reconnection needs shared Redis. Optional Agent Host separates web/run processes with matching versions, durable checkpointer, shared state/files and scoped credentials, not automatic full sandboxing. Current Compose can pull a rolling development image; latest is not a pinned production release. The API marks v0.9.0 prerelease=true, published December 29 UTC/December 30 BJT. Slack Beta and automation/local-workspace Experimental have separate maturity. Review config/releases, not tag spelling. No LibreChat, MCP tool or model ran.

## Visual selection and integration

![Numbered enterprise responsibility flow](r35-librechat-shared-agent-runtime-governance.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need MIT multi-model/agent collaboration?"}
 B -->|Yes| C["LibreChat-AI/LibreChat + reviewed pilot"]
 B -->|No| D["Compare Open WebUI / Enterprise knowledge platform / Existing managed assistant"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Entry / Login, groups, role lifecycle"]
 N1["Collaboration / Project, agent, chat, resource ACL"]
 N2["Models / Server/user keys and budget"]
 N3["MCP-tools / Trust, OAuth, business approval"]
 N4["Runtime / Single process or scoped Agent Host"]
 N5["Data / Chats, file RAG, cache, streams"]
 N6["Acceptance / Evidence, artifacts, exceptions, receipts"]
 N7["Operations / Maturity, version, recovery, retention"]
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
| LibreChat | MIT multi-model/agent collaboration | Identity/sharing/MCP/services; medium-high | App/data/runtime/upgrades | Pinned MIT core; services separately | Less interface fragmentation, platform operation |
| Open WebUI | Models/knowledge/execution ecosystem | Identity/protocol/execution review | App/model/machine operation | Custom branding/historical rights | Compare architecture, not one-container appearance |
| Enterprise knowledge platform | Source connectors/permission-aware search | Source ACL/sync/document lifecycle | Knowledge index/rights freshness | Edition/connector/model rights | Fit when knowledge foundation is the gap |
| Existing managed assistant | Existing channels/org identity/support | Tools/data/sharing requirements | Managed foundation/business governance | Plan/connectors/models/contract | New benefit should cover switching cost |

Enterprise collaboration needs understandable sharing/identity propagation, not more model names. Accept UI reconnection, durability, isolation and receipts separately.

## Planning ROI / TCO and 7-card evidence

Synthetic: 2500 equally accepted internal tasks/month; manual 0.15h, assisted retains 0.06h. Model/services/runtime/support values are budgets, not provider prices.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 2500 tasks/month; $100/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual assistance baseline | 0.15 | 0 | 0 | 0 | 0 | 0 | 37500.00 |
| Owned collaboration interface | 0.06 | 28 | 216 | 600 | 1000 | 0 | 21200.00 |
| Separated run-backend scenario | 0.06 | 32 | 264 | 850 | 1000 | 0 | 22250.00 |
| Existing enterprise-assistant reuse | 0.08 | 10 | 96 | 250 | 850 | 600 | 23500.00 |

Shared-content upkeep, MCP, files, Redis, run backend and upgrades affect TCO. Fixed budgets are not scaling prices; quality, concurrency, recovery SLA and latency are unmeasured.

[7-card evidence deck](r35-librechat-shared-agent-runtime-governance.cards.en.html) · [Interactive learning page](r35-librechat-shared-agent-runtime-governance.en.html) · [Sealed topic data](r35-librechat-shared-agent-runtime-governance.report.json)

## Enterprise adoption checklist

- [ ] Pin canonical repo/version/image/config.
- [ ] Review feature roles/resource ACL/group-sync timing.
- [ ] Accept project/agent-file/chat sharing separately.
- [ ] Separate user/shared keys, MCP trust and approval.
- [ ] Exercise reconnect/state/process failure separately.
- [ ] Scope web/host credentials/files and align versions.
- [ ] Do not equate prerelease/Beta/Experimental with SLA.
- [ ] Include models/MCP/services/maintenance in equal-quality TCO.

**Public sources**:
- [Pinned LibreChat source · 1587bdc6226d5f812e98844c5f25fcec46e3d11a](https://github.com/LibreChat-AI/LibreChat/blob/1587bdc6226d5f812e98844c5f25fcec46e3d11a/README.md)
- [Actual December 29 feature maturity and upgrade notes](https://www.librechat.ai/changelog/v0.9.0)
- [MCP trust, role and configuration boundaries](https://www.librechat.ai/docs/features/mcp)
- [Feature permissions versus resource sharing](https://www.librechat.ai/docs/features/access_control)
- [Group synchronization and sharing scope](https://www.librechat.ai/docs/configuration/access_control)
- [Resumable stream limitations](https://www.librechat.ai/docs/features/resumable_streams)
- [Agent Host versions, persistence and process boundary](https://www.librechat.ai/docs/configuration/agent_host)
- [Docker services, development images and upgrades](https://www.librechat.ai/docs/local/docker)
- [Vendor-authored interface comparison](https://www.librechat.ai/docs/compare/librechat_vs_open_webui)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

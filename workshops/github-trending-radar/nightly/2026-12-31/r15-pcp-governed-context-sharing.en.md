# PCP enterprise context-sharing FAQ: revocable snapshots, MCP tools and gateway boundaries

> English | [中文](r15-pcp-governed-context-sharing.md) · thom-heinrich/piratecontextprotocol · 2026-12-31 · Round 15
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Assess scoped/revocable PCP sharing for owner-selected context consumed by web agents permitted to access external links. Continuous tools/enterprise identity/business-write governance belong to MCP hosts/servers/gateways. The current adapter shares selected fields after one owner-approved read; the live bridge remains proposed, not delivered arbitrary-webchat access to enterprise MCP.

Owners share approved inventory summaries/project status/support extracts for web-agent explanation/drafting/consolidation without exposing whole business systems. Reduce repeated preparation/copying while retaining source/time boundaries. Live transactions/automatic approval/long-term cross-organization sharing require separate design.

## Customer and architect Q&A

### Q1: How should I choose PCP, MCP, ordinary file sharing or API Management?

Existing file/knowledge sharing may be simplest for occasional minimized extracts; assess PCP for permitted web agents reading scoped application context. MCP integrates hosts/tools/data for ongoing structured calls, with access/approval still owned by host/server. APIM can expose managed REST operations as MCP tools or govern existing remote MCP services; it is a gateway, not snapshot selection/task execution/write approval. URL access does not bypass host egress/origin approval/enterprise sharing policy.

### Q2: How should enterprises govern the path from business data to web agents?

Define owner/purpose/minimum fields/expiry/revocation first. Owners read through scoped identity, select/preview on a trusted node, then publish an approved snapshot/grant; consumers receive only allowed fields/capture time. The PCP node receives upstream MCP credentials/results and is not a blind intermediary; assess temporary-relay visibility separately. Gateway/identity/policy/audit form governance; read/select/snapshot/share/consume form execution. Proposed changes return to independently approved business APIs rather than upgrading extract access into transaction authority.

### Q3: Which current-version and link-lifecycle boundaries must be explicit?

Pinned 0.5.10 separates mapping/read/snapshot application/grant: saving mappings issues no link, old links keep old snapshots, refresh needs a new approved read/application, and deleting mappings does not revoke links. Grant revocation ends link access; deleting the application removes stored snapshots, not copies already taken by consumers. The adapter lacks stdio launching/interactive login/background jobs; tool-supplied readOnlyHint does not replace owner review of effects. APIM currently supports MCP tools, not resources/prompts, and not MCP in workspaces. No PCP/business-MCP/revocation/isolation/SLA was executed or verified here.

## Visual selection and integration

![Numbered enterprise responsibility flow](r15-pcp-governed-context-sharing.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Web-readable application context and scoped sharing?"}
 B -->|Yes| C["thom-heinrich/piratecontextprotocol + reviewed pilot"]
 B -->|No| D["Compare MCP host + business server / Existing approved file/knowledge sharing / Azure API Management MCP"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Business authorization / Owner, purpose, fields, expiry"]
 N1["Scoped read / Current identity, source business system"]
 N2["Select and preview / Trusted node reviews results"]
 N3["Fixed snapshot / Version, capture time, explicit gaps"]
 N4["Access sharing / Scoped grants and revocation ownership"]
 N5["Web agent / Approved reads, explanation, proposals"]
 N6["Business execution / Independent approval, business API"]
 N7["Lifecycle / Revoke, delete, recipient copies, audit"]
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
| PCP | Web-readable application context and scoped sharing | Trusted node/field selection/permitted host access | Own nodes/grants/snapshots/deletion/audit | Root MIT; node/relay/source terms separate | MCP adapter serves snapshots; live bridge remains proposed |
| MCP host + business server | Ongoing tools/data inside an MCP host | Client/server/identity/schema integration | Own service lifecycle/access/state/approval | Review specification/implementation/hosting terms | Protocol success is not business authorization/transaction success |
| Existing approved file/knowledge sharing | Occasional read-only fixed-field extracts | Low; reuse sharing/DLP/identity policies | Govern versions/recipients/expiry/copies | Existing platform/content contracts | Simple needs may not justify a new protocol/node |
| Azure API Management MCP | Enterprise gateway governance for REST/MCP tools | Reuse API estate; integrate authorization/clients | Managed options; govern backends/policies/audit | Verify commercial tiers/regions/entitlements | Remote tools layer, not snapshots or resources/prompts support |

A link solves reachability, not recipient identity/business authority/copies/transaction approval. Sharing a current snapshot and exposing live tools are different architecture decisions.

## Planning ROI / TCO and 7-card evidence

Synthetic budget: 30 approved fixed-field read-only extract deliveries monthly. Equal-purpose paths retain human review; the gateway path still needs owned snapshot logic. Amounts are not product/cloud quotes.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 30 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual extract/existing-sharing baseline | 0.5 | 0 | 0 | 0 | 0 | 0 | 1200.00 |
| Scoped snapshot-sharing scenario | 0.15 | 4 | 16 | 30 | 40 | 0 | 856.67 |
| Owned MCP-application scenario | 0.15 | 6 | 32 | 80 | 40 | 0 | 1173.33 |
| Managed gateway plus snapshot-application scenario | 0.15 | 3 | 24 | 180 | 40 | 0 | 980.00 |

Measure connections/identity/field selection/approval/refresh/revoke-delete/hosting/recipient controls. Live writes need separate acceptance/cost; do not extend read-only assumptions into transaction ROI.

[7-card evidence deck](r15-pcp-governed-context-sharing.cards.en.html) · [Interactive learning page](r15-pcp-governed-context-sharing.en.html) · [Sealed topic data](r15-pcp-governed-context-sharing.report.json)

## Enterprise adoption checklist

- [ ] Distinguish read-only snapshots and live tools.
- [ ] Check current file/knowledge sharing for occasional needs.
- [ ] Have owners review fields/purpose/expiry/recipient policy.
- [ ] Review actual node/relay credential and data visibility.
- [ ] Separate mappings/read approvals/snapshots/grants.
- [ ] Verify old snapshots and approved/versioned refresh.
- [ ] Accept revocation/deletion/recipient-copy handling separately.
- [ ] Confirm host/gateway limits and independently approve writes/transactions.

**Public sources**:
- [Pinned PCP versus MCP, current implementation and proposed live bridge](https://github.com/thom-heinrich/piratecontextprotocol/blob/13ac050cc8adc87f0727a1283727bb7f42153d6e/README.md)
- [Pinned 0.5.10 MCP adapter: owner-approved reads, fixed snapshots, lifecycle and actual limitations](https://github.com/thom-heinrich/piratecontextprotocol/blob/13ac050cc8adc87f0727a1283727bb7f42153d6e/docs/applications/mcp.md)
- [Microsoft official remote MCP governance, tools-only and workspace limitations; accessed 2027-01-01](https://learn.microsoft.com/en-us/azure/api-management/mcp-server-overview)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

> Verified on 2027-01-01 · Source-grounding confidence: Medium (current official documentation, not a runtime or model confidence score). All cost inputs are synthetic; confirm current pricing and features before commitments. [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)

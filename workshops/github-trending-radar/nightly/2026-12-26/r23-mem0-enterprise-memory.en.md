# Mem0 enterprise agent memory: additive facts, scopes and managed-memory FAQ

> English | [中文](r23-mem0-enterprise-memory.md) · mem0ai/mem0 · 2026-12-26 · Round 23
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate Mem0 for selectively authorized non-sensitive workflow context across sessions. Use session stores for short conversations, domain DBs for official facts and permissioned retrieval for knowledge. Managed/OSS/SDK/server/model egress differ; scope IDs aren't auth and extracted/agent claims aren't verified facts.

Support copilots selectively reuse approved workflow preferences/context/sources instead of resending histories. Reduce re-confirmation/transfer with correction/provenance/scoping/deletion, not indefinite customer/sensitive/secret personalization.

## Customer and architect Q&A

### Q1: How should I choose Mem0, sessions, domain DBs and knowledge retrieval?

Mem0 extracts/retrieves approved cross-session context; sessions hold short state, domain DBs authoritative transactions, knowledge retrieval versioned/ACL sources. Additive extraction/agent-generated facts need independent validation/expiry, not authoritative promotion. Managed reduces runtime; OSS owns model/embedder/stores/services/costs.

### Q2: How should identity, extraction, search and domain sources integrate?

Backend derives authenticated user/tenant/agent/run scopes; clients cannot choose other users. Filter approved non-sensitive inputs and retain provenance/version/time/status. Extraction/agent claims/search are candidates, not approval/receipts; domain APIs remain authoritative. Reauthorize search/ID/all/history/update-delete plus derivatives/backups. Platform pending events require actual completion before saved UI.

### Q3: What expiration, deletion, defaults and platform/OSS boundaries matter?

Expiration hides search/all but ID still returns—no deletion/erasure proof. Explicit scoped deletion requires approval/response/search; additive extraction doesn't remove stale facts. OSS default external models/embeddings aren't offline; SDK/server stores differ. Docs disagree on OSS dashboard, verify target delivery/version; platform org/graph features aren't all OSS. No memory/model/upstream-score/latency/price/ROI measurements.

## Visual selection and integration

![Numbered enterprise responsibility flow](r23-mem0-enterprise-memory.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Selective cross-session memory extraction/search?"}
 B -->|Yes| C["mem0ai/mem0 + reviewed pilot"]
 B -->|No| D["Compare Mem0 Platform / Session store / business database / Permissioned knowledge retrieval"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Entry / Authenticated subject, purpose, approved retention"]
 N1["Scope policy / User, tenant, agent, run, data filtering"]
 N2["Extraction / Model candidates, provenance, version, status"]
 N3["Stores / Vectors, entities, history, caches, backups"]
 N4["Search/read / Same access, IDs, invalidation"]
 N5["Domain APIs / Authoritative facts, approval, receipts"]
 N6["Lifecycle / Correction, expiration, deletion, approval"]
 N7["Operations / Egress, audit, usage, TCO"]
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
| Mem0 OSS | Selective cross-session memory extraction/search | Models/embeddings/stores/services, medium–high | Own scopes/history/egress/lifecycle | Apache code; models/components separate | Context reuse versus models/index/governance |
| Mem0 Platform | Managed memory APIs/platform management | APIs/identity/purpose/retention, medium | Less runtime, retained access/lifecycle | Commercial; verify features/data terms | Count platform/models/audit |
| Session store / business database | Short session state/authoritative facts | Schemas/transactions/identity, medium | Define backups/access/retention/versions | DB/cloud/app terms | Fewer components without semantic memory |
| Permissioned knowledge retrieval | Versioned/ACL enterprise knowledge | Ingestion/search/sources/apps, medium | Access/update-delete/index maintenance | Framework/search/model terms | Knowledge/freshness costs, not user memory |

Semantic memory reduces history transfer but adds truth/scoping/lifecycle duties. Retain approved non-sensitive context, query authoritative APIs and don't equate relevance/expiry/upstream scores with compliance/correctness.

## Planning ROI / TCO and 7-card evidence

Synthetic teaching scenario: 500 support tasks/month at equal context access/facts/invalidation/acceptance, baseline 0.2h/item with correction/deletion/domain checks. USD assumptions, not Mem0/model/platform quotes.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 500 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual context-confirmation baseline | 0.2 | 0 | 0 | 0 | 0 | 0 | 8000.00 |
| Controlled OSS memory scenario | 0.1 | 12 | 60 | 200 | 400 | 0 | 5960.00 |
| Session/domain DB scenario | 0.1 | 8 | 50 | 200 | 250 | 0 | 5423.33 |
| Managed-memory scenario | 0.1 | 5 | 40 | 300 | 400 | 300 | 5666.67 |

Add wrong memories/cross-scope/history-embeddings/tokens/delete-backups/support. Not all extractions qualify; no memory/ROI measurements.

[7-card evidence deck](r23-mem0-enterprise-memory.cards.en.html) · [Interactive learning page](r23-mem0-enterprise-memory.en.html) · [Sealed topic data](r23-mem0-enterprise-memory.report.json)

## Enterprise adoption checklist

- [ ] Retain explicitly approved non-sensitive context/purpose.
- [ ] Derive user/tenant/agent/run scopes server-side.
- [ ] Extraction/agent claims aren't authoritative facts.
- [ ] Reauthorize search/ID/history/update-delete paths.
- [ ] No saved/completed UI before pending confirmation.
- [ ] Expiry not deletion; accept scoped erasure/backups.
- [ ] Check SDK/server/platform/default-model egress by version.
- [ ] Compare errors/corrections/usage/review/TCO at equal quality.

**Public sources**:
- [Pinned Mem0 README · 01e71093f862b7a76d83384433f7be3a955da06e](https://github.com/mem0ai/mem0/blob/01e71093f862b7a76d83384433f7be3a955da06e/README.md)
- [Current additive memory, pending event and expiration behavior](https://docs.mem0.ai/core-concepts/memory-operations/add)
- [Current scoped deletion and destructive wildcard boundaries](https://docs.mem0.ai/core-concepts/memory-operations/delete)
- [Current SDK/server defaults and egress components](https://docs.mem0.ai/open-source/overview)
- [Current platform/OSS boundaries; dashboard description needs target-version verification](https://docs.mem0.ai/platform/platform-vs-oss)
- [Pinned Apache source license](https://github.com/mem0ai/mem0/blob/01e71093f862b7a76d83384433f7be3a955da06e/LICENSE)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

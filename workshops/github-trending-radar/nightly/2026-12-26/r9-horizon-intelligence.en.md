# Horizon enterprise AI intelligence: sources, scoring, publishing and managed selection FAQ

> English | [中文](r9-horizon-intelligence.md) · Thysrael/Horizon · 2026-12-26 · Round 9
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate Horizon for multisource domain filtering/deduplication/bilingual briefs. Few feeds may be simpler manually, existing automation can use n8n, managed intelligence reduces operations. It is an editorial pipeline, not a fact verifier/procurement authority/license to publish private feeds.

Solution architects filter model/agent/platform news, relate changes to customer apps/selection and produce short auditable briefs. Reduce duplication/search/editing while preserving sources/decision meaning, not item counts/model scores as value. Authorize private feeds/data/recipients separately and exclude sponsor promotion from procurement conclusions.

## Customer and architect Q&A

### Q1: How should I choose Horizon, manual RSS, n8n and managed intelligence?

README offers multisource collection/profiles/custom 0–10 editorial scores/dedupe/domain quotas/languages for broad focused research. Few high-assurance feeds may start manual RSS; n8n fits existing collection/notification chains without duplicate schedulers. Managed intelligence reduces ingestion/index work, not data/access/quality review. Profiles guide reading/presentation, not established business impact; start minimal channels/tools.

### Q2: How should sources, models, deduplication and publication form an auditable architecture?

Define scope/approved sources/rights/publication timing; retain URLs/original times/versions/fetch failures. Models read approved fragments; scores/dedupe/quotas are distinct from fact checks. Trace summaries/background/recommendations to sources and keep gaps unknown. Scope private/history content by caller/team, not history as new publication authority. Independently review/redact before approved stores/Pages/recipients with idempotency/status/actual receipts and no blind retry. Govern subscriptions/keys/recipient lists server-side.

### Q3: What scoring, content rights, sponsors and autopublishing boundaries matter?

0–10 is team editorial scale, not model confidence/benchmark/procurement accuracy; duplicate reports are not independent verification. MIT excludes republishing news/private subscriptions/customer materials; use original short summaries/source links. Sponsor discounts/quality/quota ads are not price/SLA/fact evidence; review service terms. Scheduling/MCP/history cannot elevate tool/recipient rights and private URLs/keys stay private. Source and actual 1295 daily badge reviewed only; no Horizon/notifications/quality/price/ROI measurements.

## Visual selection and integration

![Numbered enterprise responsibility flow](r9-horizon-intelligence.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Multisource/profile-driven intelligence briefs?"}
 B -->|Yes| C["Thysrael/Horizon + reviewed pilot"]
 B -->|No| D["Compare RSS + manual curation / n8n + existing models / Managed intelligence service"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Research task / Domains, sources, publication scope"]
 N1["Collection / URLs, times, rights, failure"]
 N2["Model processing / Minimal fragments, summaries, sources"]
 N3["Editorial filtering / Profiles, scores, dedupe, quotas"]
 N4["Fact/application review / Evidence, changes, business meaning"]
 N5["Data governance / Private history, redaction, access"]
 N6["Publication approval / Targets, recipients, rights, dedupe"]
 N7["Receipts/observation / Versions, failure, reading value, TCO"]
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
| Horizon | Multisource/profile-driven intelligence briefs | Sources/models/configuration/publication, medium | Own ingestion/subscriptions/state/scheduling | MIT code; news/subscription/model rights separate | Count editing efficiency with fact/access review |
| RSS + manual curation | Few reliable sources/strict human curation | Sources/reading/templates, low | Less platform work, more editing | Feed/article use/publication rights | Equal fact-quality baseline |
| n8n + existing models | Fixed collection/review/notification flows | Connectors/models/approval/targets, medium | Reuse platform; govern queues/versions | Sustainable Use/Enterprise/content/model terms | Avoid duplicate scheduling, retain quality/rights |
| Managed intelligence service | Managed collection/indexing/domain alerts | Domains/users/data/licenses, medium | Less ingestion work, retained review/data duties | Specific service/content/model rights | Count usage/subscriptions/support/review |

Sources/scores reduce noise, while value depends on facts/application relevance/approved publication. Prefer minimal reliable flows; hosting flexibility does not remove rights/data/notification risks or justify ad-price TCO.

## Planning ROI / TCO and 7-card evidence

Synthetic teaching scenario: 20 enterprise briefs/month at equal fact/application/rights acceptance, manual baseline 3h/brief with reading/facts/dedupe/business/publication review. USD assumptions, not Horizon/sponsor/managed quotes.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 20 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual RSS briefing baseline | 3 | 0 | 0 | 0 | 0 | 0 | 4800.00 |
| Controlled Horizon scenario | 1.7 | 8 | 40 | 100 | 200 | 0 | 3926.67 |
| Existing n8n briefing scenario | 1.7 | 6 | 32 | 100 | 200 | 0 | 3713.33 |
| Managed intelligence scenario | 1.7 | 3 | 16 | 100 | 200 | 500 | 3866.67 |

Add fetch failures/misclassification/tokens/subscriptions/history/reading-review/notifications. Raw items are not qualified briefs; real ROI unmeasured.

[7-card evidence deck](r9-horizon-intelligence.cards.en.html) · [Interactive learning page](r9-horizon-intelligence.en.html) · [Sealed topic data](r9-horizon-intelligence.report.json)

## Enterprise adoption checklist

- [ ] Define domains/approved sources/rights/publication timing.
- [ ] Audit URLs/original times/versions/fetch failures.
- [ ] Scores/dedupe are not facts/confidence/benchmarks.
- [ ] Trace summaries/recommendations; keep gaps unknown.
- [ ] Scope private feeds/history/keys/recipient lists.
- [ ] Original short summaries/links, no unauthorized full-text redistribution.
- [ ] Approve/deduplicate/receipt publication; no blind retries.
- [ ] Compare labor/subscriptions/usage/full TCO at equal quality.

**Public sources**:
- [Pinned Horizon README · e7d54dbc20b2b299c36a5d2f7d66a3f8e5e1daac](https://github.com/Thysrael/Horizon/blob/e7d54dbc20b2b299c36a5d2f7d66a3f8e5e1daac/README.md)
- [Pinned configuration, source/profile/delivery boundaries](https://github.com/Thysrael/Horizon/blob/e7d54dbc20b2b299c36a5d2f7d66a3f8e5e1daac/docs/configuration.md)
- [Pinned MCP integration; not additional authority](https://github.com/Thysrael/Horizon/blob/e7d54dbc20b2b299c36a5d2f7d66a3f8e5e1daac/src/mcp/README.md)
- [Actual captured daily-badge evidence; not exact 24h](https://github.com/trending?since=daily)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

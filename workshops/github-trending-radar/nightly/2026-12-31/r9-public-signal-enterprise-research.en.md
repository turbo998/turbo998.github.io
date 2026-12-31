# last30days enterprise-intelligence FAQ: market signals, primary evidence and research/search selection

> English | [中文](r9-public-signal-enterprise-research.md) · mvanhorn/last30days-skill · 2026-12-31 · Round 9
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Use last30days for authorized public product/technology signals; procurement/architecture conclusions still need primary documents, version/license review and human judgment. SearXNG aggregates search, GPT Researcher orchestrates reports, and managed tools reduce search-runtime ownership. None guarantees truth or completeness. Scope company/product topics rather than personal profiling.

Presales/product teams track releases, recurring pain points and application ecosystems in traceable briefs. Reduce fragmented searching/reformatting; trends, job postings, patents or prediction signals raise questions, not vendor roadmap commitments or delivered capabilities.

## Customer and architect Q&A

### Q1: When do skills, metasearch, research assistants and managed search fit?

last30days fits an existing host collecting recent cross-source topic discussion. Its pinned README makes availability dependent on credentials/tools/topic/opt-ins, not complete 30-day history everywhere. SearXNG provides a multi-source search entry; synthesis/evidence review/publishing remain separate. GPT Researcher orchestrates research questions/retrieval/reports, but citations/multiple sites do not prove independent verification. Foundry-managed tools/agent runtime reduce infrastructure work, not procurement fact checking. Simple questions may need search plus human review rather than multiple agent layers.

### Q2: How should research questions become auditable enterprise briefs?

Define company/product/use case/time range/allowed sources/purpose without putting customer secrets in external queries. Enable only approved APIs/accounts/data. Normalize source URLs/publication and collection times/source types/explicit gaps. Deduplicate reposts/shared press releases rather than counting them as independent evidence. Separate official announcements/community feedback/analyst inference, verifying material capability/price/license claims at primary sources. Architects accept briefs before controlled storage and separate publishing/subscriptions. Governance owns data rights/accounts/budgets/sharing; execution queries/collects/organizes/archives. Observe coverage gaps/bad citations/rework/cost/freshness.

### Q3: What boundaries apply to popularity, caches, source rights and public publishing?

Likes/views/discussion measure attention, not truth/enterprise fit/ROI; sites may copy the same error. Pinned 9b89f81a… tracks README v5, while commands/configuration need its pinned runtime skill spec; the engine was not installed/run. Local storage does not keep search terms/model inputs local. MIT/AGPL/Apache code terms grant no automatic redistribution rights to third-party content. Readability is not permission for bulk public archives; retain authorized summaries/necessary quotations/sources. Library/feed publishing is explicit and public by default; research/storage/sharing/notifications require separate authority, not automatic email or remote pushes.

## Visual selection and integration

![Numbered enterprise responsibility flow](r9-public-signal-enterprise-research.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Recent public signals within an existing agent?"}
 B -->|Yes| C["mvanhorn/last30days-skill + reviewed pilot"]
 B -->|No| D["Compare SearXNG / GPT Researcher / Managed search / agent tools"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Research intake / Company topic, window, purpose"]
 N1["Source policy / Approved APIs, accounts, budget"]
 N2["Retrieval / URLs, publication and collection time"]
 N3["Evidence normalization / Dedupe, source types, gaps"]
 N4["Primary verification / Capabilities, versions, terms"]
 N5["Architect analysis / Facts, feedback, inference"]
 N6["Governed publishing / Approval, library, subscriptions"]
 N7["Research operations / Freshness, rework, coverage, TCO"]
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
| last30days | Recent public signals within an existing agent | Medium host/source/account setup | Own sources/cache/versions/human verification | Root MIT; separate API/platform/content rights | Cost accepted briefs with queries/models/review, not popularity |
| SearXNG | Owned metasearch entry | Medium engines/application integration | Own runtime/source reliability/quota governance | AGPL-3.0; upstream-source terms separate | Search infrastructure is not full research/verification/publishing |
| GPT Researcher | Research questions/retrieval/report orchestration | Medium–high models/retrievers/data/app integration | Own execution/storage/tools/report acceptance | Root Apache-2.0; provider/content terms separate | Measure workflow value separately from accuracy/rework |
| Managed search / agent tools | Managed search/governed tool access | Medium projects/identity/data terms/workflows | Less infrastructure; own evidence/business judgment | Review commercial/data entitlements individually | Compare platform reuse and full-pipeline costs |

Trend discovery asks where to look; primary verification asks what can support decisions. Coverage/freshness/rights/independence/review matter more than source counts. Cached briefs do not establish current validity.

## Planning ROI / TCO and 7-card evidence

Synthetic budget: 120 equally accepted enterprise-signal briefs monthly, retaining 0.4 human verification hours for automated paths. Runtime/model/data-license amounts are assumptions, not prices; volume adjusts labor only.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 120 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual search/curation baseline | 0.75 | 0 | 0 | 0 | 0 | 0 | 7200.00 |
| Skill signal-curation scenario | 0.4 | 8 | 20 | 50 | 200 | 150 | 5013.33 |
| Owned search/research workflow scenario | 0.4 | 14 | 48 | 200 | 200 | 150 | 5830.00 |
| Existing managed-tool scenario | 0.4 | 5 | 24 | 100 | 200 | 200 | 4900.00 |

Add source/API rights/retries/models/retention/verification/notification costs. Missing findings may mean coverage/access/failure gaps, not no event. Research accuracy/latency/enterprise ROI remain unmeasured.

[7-card evidence deck](r9-public-signal-enterprise-research.cards.en.html) · [Interactive learning page](r9-public-signal-enterprise-research.en.html) · [Sealed topic data](r9-public-signal-enterprise-research.report.json)

## Enterprise adoption checklist

- [ ] Scope company/product/technology topics; avoid personal profiling/secrets.
- [ ] Verify source rights/time windows/credentials/availability separately.
- [ ] Retain publication/collection times/source URLs/types.
- [ ] Deduplicate reposts; attention/repetition is not independent evidence.
- [ ] Verify capabilities/prices/versions/licenses at primary sources.
- [ ] Separate facts/community feedback/inference/unknowns.
- [ ] Authorize caches/public archives/feeds/notifications separately.
- [ ] Cost verification/rework/coverage gaps/full TCO at equal quality.

**Public sources**:
- [Pinned last30days source coverage, opt-ins and data handling](https://github.com/mvanhorn/last30days-skill/blob/9b89f81a79a0669066d2fcb3345424435c377040/README.md)
- [Pinned SearXNG source and AGPL license](https://github.com/searxng/searxng/blob/66aa12c6f5fa1a76d4be1918c6c1cd296f18a749/README.rst)
- [Pinned GPT Researcher orchestration, MCP and Apache source](https://github.com/assafelovic/gpt-researcher/blob/4ba90d3d7280a5696f562b0bb24da476171c432f/README.md)
- [Microsoft official managed Agent Service/toolbox boundaries; accessed 2027-01-01](https://learn.microsoft.com/en-us/azure/ai-foundry/agents/overview)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

> Verified on 2027-01-01 · Source-grounding confidence: Medium (current official documentation, not a runtime or model confidence score). All cost inputs are synthetic; confirm current pricing and features before commitments. [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)

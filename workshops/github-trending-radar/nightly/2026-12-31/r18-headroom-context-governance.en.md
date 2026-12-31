# Headroom enterprise context governance FAQ: reduce irrelevant data before comparing compression and native caching

> English | [中文](r18-headroom-context-governance.md) · headroomlabs-ai/headroom · 2026-12-31 · Round 18
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Assess Headroom library/proxy/MCP integration when long tool logs/rows/retrieval results demonstrably pressure context/cost. Compare source-side projection/retrieval/native provider caching first. Skip an extra layer for short conversations, adequate native features or unaccepted quality/isolation. Compression/original caches/cross-agent memory/persistent instruction updates are different governance decisions.

Development/knowledge assistants consume large tool results and need bounded information/bills/rework. Evaluate total cost and critical-fact preservation per equally accepted task, not maximum compression. Policy/amounts/access/source/exceptions must remain verifiable despite shorter summaries.

## Customer and architect Q&A

### Q1: What do application filtering, Headroom, native prompt caches and gateways solve?

Query only necessary fields/retrieve authorized relevant passages first: the omission is easier to explain. Headroom processes formed messages through library/proxy/original retrieval paths, for owned apps or changed client routes. Provider prompt caches reuse identical-prefix processing, not arbitrary fresh-tool filtering or cross-user answer caching. Gateways govern identity/routing/quota/observation, not compressed-answer correctness. Compose only demonstrated missing layers.

### Q2: How should compression and original retrieval fit enterprise data access and agents?

Bind current user/tenant/purpose/source revision, obtain authorized necessary results, optionally transform context, then invoke models. Original caches need current-request access/retention/revocation/audit; a retrieval ID is not cross-project access to raw logs/customer data. Long-term memory and learned changes to agent-instruction files are separate reviewable/reversible configuration/data changes, isolated by customer. Governance owns identity/policy versions/models-tools/budgets; execution queries/processes/invokes/retrieves approved originals. Accept critical facts/completeness/retries/retrieval frequency/actual billing.

### Q3: Which reversibility, shared-proxy and native-cache boundaries affect selection?

Pinned README reversibility means originals are retrievable within configured TTL, not guaranteed model retrieval/equivalent answers. Output verbosity shaping appends instructions, and related runtime overrides are global on shared proxies, not per-request/tenant policy. Persistent wrapping/learning changes client instructions/configuration and needs governance. Current Azure docs distinguish model/deployment cache behavior, possible cache-write charges and TTLs that are minimum lifetimes rather than deletion deadlines; avoid obsolete blanket automatic/free-write assumptions. Separate counterfactual output estimates/input reductions/cache hits/actual bills. No Headroom/model/quality/latency/savings/isolation was executed or measured.

## Visual selection and integration

![Numbered enterprise responsibility flow](r18-headroom-context-governance.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Message processing/proxy/original retrieval?"}
 B -->|Yes| C["headroomlabs-ai/headroom + reviewed pilot"]
 B -->|No| D["Compare Application-side projection + retrieval / Azure OpenAI native prompt caching / Existing AI gateway + unmodified context"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Business request / Current user, tenant, purpose, acceptance"]
 N1["Source selection / Authorized fields, queries, passages"]
 N2["Context processing / Optional library/proxy, policy/version"]
 N3["Original cache / Scoped access, retention, revocation"]
 N4["Model invocation / Approved provider, native cache policy"]
 N5["On-demand retrieval / Recheck access/source revision"]
 N6["Business acceptance / Critical facts, completeness, rework"]
 N7["Cost observation / Billable input, cache reads-writes, output, operations"]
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
| Headroom | Message processing/proxy/original retrieval | Integrate library/client routes/cache/retrieval/identity | Own proxy/originals/memory/configuration/upgrades | Root Apache-2.0; models/dependencies/providers separate | Accept equal-quality total cost, not advertised token percentages |
| Application-side projection + retrieval | Reduce irrelevant fields/unauthorized material at source | Medium business-query/data-interface work | Reuse app/access/retrieval operations | Review source/retrieval/app terms | Directly explainable; usually do this first |
| Azure OpenAI native prompt caching | Reuse service-side processing of identical prefixes | Verify model/API/deployment settings/billing | Managed service; govern prefixes/retention/read-write charges | Verify commercial entitlements/current rates | Not fresh-content selection or cross-user answer caching |
| Existing AI gateway + unmodified context | Reuse governance as equal-task quality/cost baseline | Low; retain clients/message protocols | Own identity/budgets/routing/observation | Review existing gateway/model contracts | Skip added processing without demonstrated pressure or accepted quality |

Removing input/reusing caches/reducing rework affect different costs. Only aligned quality/access/actual billing can turn fewer tokens into ROI; extra operations may offset lower model budgets.

## Planning ROI / TCO and 7-card evidence

Synthetic budget: 1,000 equally accepted answer/tool tasks monthly, retaining 0.05 review hours. Model amounts are assumed monthly budgets, not token rates/measured savings; native-cache budgets must include applicable writes/reads.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 1000 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Existing model-invocation baseline | 0.05 | 4 | 0 | 50 | 800 | 0 | 5170.00 |
| Additional context-processing-layer scenario | 0.05 | 8 | 24 | 100 | 480 | 0 | 5380.00 |
| App projection/retrieval scenario | 0.05 | 6 | 16 | 50 | 520 | 0 | 5156.67 |
| Native prompt-cache scenario | 0.05 | 4 | 8 | 50 | 560 | 0 | 4983.33 |

Measure billed input/output/cache writes-reads/retrieval/omission rework/processing CPU-storage/memory-config governance. Hold model/tasks/acceptance equal; no fidelity/latency/token-reduction measurements.

[7-card evidence deck](r18-headroom-context-governance.cards.en.html) · [Interactive learning page](r18-headroom-context-governance.en.html) · [Sealed topic data](r18-headroom-context-governance.report.json)

## Enterprise adoption checklist

- [ ] Measure pressure and remove irrelevant/unauthorized fields at source.
- [ ] Baseline equal model/tasks/critical facts/completeness.
- [ ] Separate compression/original caches/memory/instruction updates.
- [ ] Enforce current identity/tenant/revision/revocation on retrieval.
- [ ] Do not treat shared runtime overrides as tenant-isolated policy.
- [ ] Review/revert wrapping/learning/configuration/model egress.
- [ ] Verify per-model native-cache support/retention/read-write charges.
- [ ] Separate actual bills/estimated savings/rework; decide on full TCO.

**Public sources**:
- [Pinned Headroom integration modes, retrievable originals, shared runtime overrides and reported-evidence limitations](https://github.com/headroomlabs-ai/headroom/blob/47de06c77c78b2604b3e9dcd1092381fcffaaeb3/README.md)
- [Microsoft official model/deployment-specific prompt caching, write/read billing and retention semantics; accessed 2027-01-01](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/prompt-caching)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

> Verified on 2027-01-01 · Source-grounding confidence: Medium (current official documentation, not a runtime or model confidence score). All cost inputs are synthetic; confirm current pricing and features before commitments. [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)

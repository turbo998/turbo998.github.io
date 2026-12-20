# Enterprise RAG FAQ: four retrieval requests amplify search QPS, not final-model TPM

[中文](enterprise-rag-fanout-search-budget-faq.md) | **English** · [Interactive H5](../enterprise-rag-fanout-search-budget.html?lang=en) · [Agent amplification](enterprise-agent-call-amplification-faq.en.md)

> 2026-12-21. **Synthetic** retrieval/reranking/model workload teaching, `independently_reproduced=false`. No search/model/GPU/cloud measurements; all prices are assumptions. H5 SU/CU inputs are not actual SKUs/meters.

## 1. Executive Summary

Enterprise knowledge assistants and support RAG have three capacity dimensions: search requests, reranked documents and final-model tokens. Search branches × partitions × replicas is not query throughput, and retrieval fanout does not directly multiply model TPM.

| Default assumptions: 2 business QPS, 4 external searches | Result |
|---|---:|
| Search demand | 8 QPS |
| 20 candidates/search, remove 25% duplicates | 80 raw → 60 unique candidates |
| Rerank demand | 120 docs/s |
| 1024 base + 8 context chunks × 256 tokens | 3072 model input tokens/request |
| One answer call input/output TPM | 368,640 / 61,440 |
| 2 replicas × 3 partitions | 6 SUs, **not sixfold QPS** |
| Deterministic 100ms subqueries | Parallel TTFT 0.96s / serial 1.26s |

This is fixed-workload teaching. TopK changes model input, not measured recall/answer quality. Parallel retrieval does not reduce external requests.

## 2. Q&A: retrieval and model scopes

**Q1: Does four-way retrieval mean four model calls?** No. This page explicitly uses four external searches and one final answer call. Query rewriting, internal agentic-retrieval models and additional agents require separate actual traces.[S1/S2]

**Q2: Are hybrid keyword/vector internals two external requests?** Do not mechanically assume that. Fanout means app-issued requests, not internal hybrid branches or shard counts. Billing meters can reflect internal work and need separate verification.[S3]

**Q3: Why is replica × partition not throughput?** SUs measure Dedicated configuration/billing. Replicas provide query copies; partitions provide index slices/storage/indexing capacity. Queries touch shards, so recalibrate the full configuration after changing partitions. Do not multiply calibrated per-replica QPS by partition count again.[S1]

## 3. End-to-end architecture: retain data authorization

```mermaid
flowchart LR
  U["Enterprise identity / business SLO"] --> G["Gateway / admission"]
  G --> P["Preparation / query embedding"]
  P --> Q["External retrieval fanout"]
  Q --> D["Authorized candidate deduplication"]
  D --> R["Rerank workers"]
  R --> C["Context token budget"]
  C --> M["One final model call"]
  M --> V["Answer / quality / trace"]
```

Enforce authorization before exposing candidate data. Do not remove required permissions filters to improve latency. Use schema/query design, fields, private/egress paths and full-configuration calibration.[S2/S4]

Scale and observe search, CPU/GPU reranking, final-model API/GPU and gateway/state separately. Qdrant Cloud manages shard rebalancing/replication; adding a self-hosted node does not automatically finish either.[S5]

## 4. Hand calculation: context, capacity, latency and costs

\[
QPS_{search}=\lambda F,\quad C_{raw}=F C_{query},\quad
C_{unique}=C_{raw}-\lfloor C_{raw}d\rfloor
\]
\[
I=I_{base}+K_{context}T_{chunk},\quad TPM_{input}=60\lambda I
\]

Defaults give 60 unique candidates and select 8 chunks, yielding 3072 input tokens. They do not insert every candidate. Fixed duplicate fractions are teaching, not predicted real distributions.

Dedicated assumes 10 QPS per replica calibrated on the **full three-partition configuration**. Two replicas at 70% utilization give a 14 QPS budget, sustaining assumed demand 8. One-copy 300GiB index and 100GiB/partition require three partitions. `SU=2×3=6` fits the entered 36-SU budget but **does not validate SKU combinations, HA or service SLA**.

Reranking takes fixed 20ms + 60 documents/(1000docs/s) = 80ms. One worker at 2 QPS has 16% service utilization. No real queues, batching or GPU performance are modeled.

Assume preparation 150ms, app 30ms and model TTFT 600ms:

\[
TTFT_{parallel}=.15+.10+.08+.03+.60=.96s
\]
\[
TTFT_{serial}=.15+4(.10)+.08+.03+.60=1.26s
\]

512 output tokens at 40ms TPOT give parallel E2EL 21.4s and mean in-flight turns 42.8. Mean search concurrency `8QPS×.1s=.8` is unchanged by serial/parallel scheduling; critical paths differ. Parallel P99 cannot be inferred as max of marginal P99s.

H5 keeps latency N/A when index, context, SU, search or reranking budgets fail. TopK32 produces 9216 input tokens, exceeding 8192. Model GPU counts use independent hypothetical mixed-throughput inputs, not Search hardware or memory/HA validation.

**Pricing template:** Dedicated assumes `6SU×$0.5/SU-hour=$3/h`. Serverless independently assumes `4CU-hours/hour×$1/CU-hour`; 300GiB converts to 322.123GB, with $0.1/GB-month and 720h/month giving approximately $0.04474/h storage. **Six SUs do not imply four CUs.**

Assumed model PAYGO $2/1M input, $8/1M output, one rerank worker at $2/h and other $12/h costs produce Dedicated $90.728/h and Serverless template $91.77274/h. These illustrate cost dimensions. Serverless capacity/private networking/task quality remain unvalidated: no procurement winner. Include actual rewrite models, semantic ranking, embeddings, fabric, ingestion/storage, logging and operations.

## 5. Dedicated, Serverless and self-managed retrieval

| Candidate | Suitable boundary | Important gates |
|---|---|---|
| Foundry IQ Dedicated | Steady demand, explicit R/P and dedicated networking requirements | Actual tier/creation date/valid combinations, mixed indexing/querying and full per-replica performance |
| Foundry IQ Serverless | Variable/intermittent demand, CU/storage cost optimization | No R/P/SU configuration; no migration to/from Dedicated; private-indexer/outbound shared-private-link limits |
| Qdrant Cloud | Managed shard/replica/vector-platform operations | Actual authorization, queries/filters, replication/failure, costs and enterprise quality |
| Self-hosted Qdrant/K8s | Data/resource control with database operations expertise | Shard rebalance, replication, recovery, fabric, on-call and model-side costs |

**Daily radar:** Microsoft's tier page updated 2026-12-18 separates Dedicated SUs from Serverless CUs. Serverless cannot migrate to/from other tiers and lacks private-indexer execution/outbound shared private links. Network Security Perimeters do not create private connectivity; inbound private endpoints are separate.[S2]

Serverless billing began 2026-09-13. Indexes remain active 10 minutes after access; inactive compute has no minimum charge but storage continues. In-service orchestration/query meters differ from external models/semantic ranking.[S3] These are existing facts verified today, not tonight's launch or verified prices.

## 6. Checklist and sources

- [ ] Separate external searches, internal hybrid/shard work and model calls.
- [ ] Preserve enterprise authorization; measure dedup/rerank/context quality on real tasks.
- [ ] Bind per-replica QPS to full partition/index/filter/mixed-load configuration.
- [ ] Check index, SU, context, reranking and model capacity/queues separately.
- [ ] Trace paired parallel branches, cancellation/timeouts and joint user SLOs.
- [ ] Obtain independent SU/CU meters and quotes, including storage/active tails and external costs.
- [ ] Verify tier, region, private ingestion/networking, HA and migration constraints.

[S1 Capacity](https://learn.microsoft.com/en-us/azure/search/search-capacity-planning) · [S2 Tier](https://learn.microsoft.com/en-us/azure/search/search-sku-tier) · [S3 Serverless costs](https://learn.microsoft.com/en-us/azure/search/serverless-cost-optimization) · [S4 Performance](https://learn.microsoft.com/en-us/azure/search/search-performance-tips) · [S5 Qdrant](https://qdrant.tech/documentation/scaling/distributed_deployment/).

Sources verified 2026-12-21; features, regions and prices change. Verify actual versions/quotes before procurement. [Examples](../evidence/examples.json) · [Reproduction](../evidence/README.en.md).

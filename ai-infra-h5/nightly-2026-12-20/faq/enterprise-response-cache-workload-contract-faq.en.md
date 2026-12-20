# Enterprise response-cache FAQ: answer hits skip model calls, prefix KV skips prefill work

[中文](enterprise-response-cache-workload-contract-faq.md) | **English** · [Interactive H5](../enterprise-response-cache-workload-contract.html?lang=en)

> 2026-12-21. **Synthetic** conditional-cache workload teaching, `independently_reproduced=false`. No model/GPU/cloud measurements. Prices and hit fractions are assumptions; response hits mean already-authorized, fresh, task-quality-approved answers.

## 1. Executive Summary

Assume 2 business QPS, 8192 input/512 output tokens, 30% valid response hits, and 50% prefix hits among response misses, reusing 4096 full-block tokens:

| Metric | No reuse | Prefix only | Both |
|---|---:|---:|---:|
| Model-call QPS | 2 | 2 | 1.4 |
| Full upstream input TPS | 16384 | 16384 | 11468.8 |
| Prefill work TPS | 16384 | 12288 | 8601.6 |
| Upstream output TPS | 1024 | 1024 | 716.8 |
| Assumed throughput GPU candidate | 12 | 12 | 8 |

This is average-workload teaching. Prefix reuse does not automatically reduce RPM, full input tokens or decode. Valid complete-answer reuse skips the model. Validate cold capacity; average 30% hits do not justify permanently purchasing 30% fewer resources.

## 2. Q&A: two caches and three denominators

**Q1: Do response and prefix hits share a denominator?** Response hits use all business requests; prefix hits use model requests remaining after response misses. Do not add them.

**Q2: Does APIM semantic proximity imply correctness?** No. Official docs warn of incorrect, outdated or unsafe responses. Validate quality, tenant/authorization, freshness and versions independently; score thresholds do not predict hits/accuracy.[S1]

**Q3: What is complete cached-response TPOT?** This model delivers one complete answer, so TPOT is N/A, not infinite generation speed. Visible 1024TPS demand is not model 716.8TPS throughput; stratify actual SLOs/output by response mode.

## 3. Enterprise reference architecture

```mermaid
flowchart LR
  A["Identity / permissions / knowledge version"] --> C["Fresh authorized response lookup"]
  C -->|Valid hit| V["Complete answer / trace"]
  C -->|Miss| G["Model admission / limits"]
  G --> P["Prefix KV / prefill"]
  P --> D["Decode / new answer"]
  D --> V
```

Exact/quality-approved answer reuse differs from prefix KV. Isolation/keys should include answer-affecting tenant/permissions, model, system policy, knowledge and freshness; changes require invalidation.[S1/S2] These are architecture gates, not policy implementation.

APIM requires external cache, embeddings and paired storage policy. `vary-by` partitions users/groups. Embeddings still need capacity; preserve backend admission/rate limits if cache fails.[S1] Similar cross-tenant requests are not automatically reusable.

## 4. Hand calculation: demand, work and cold capacity

\[
\lambda_{model}=\lambda(1-h_{response})
\]
\[
InputTPS=\lambda_{model}I,\quad OutputTPS=\lambda_{model}O
\]
\[
PrefillWorkTPS=\lambda_{model}(I-h_{prefix}\lfloor Prefix/Block\rfloor Block)
\]

Defaults give 1.4 model QPS, 688128 inputTPM and 43008 outputTPM. Mean reused input is 2048tokens/miss; only prefill work falls to 8601.6TPS.[S2] Cached-input discounts depend on actual provider meters, not automatically on skipped compute.

Assume mixed-group prefill8000TPS/decode900TPS, 70% utilization and4GPUs/group: combined reuse needs2groups/8GPUs; cold no-reuse needs3groups/12GPUs. Memory, topology, HA and SLOs remain unverified. Validate invalidation/cold/burst misses or explicit admission policies.

Assume modelTTFT0.8s/TPOT40ms: a miss completes in21.24s, a cached answer in0.01s, giving fixed-condition meanE2EL14.871s. **Prefix-induced TTFT changes and P99 are not modeled.**

Enter normal/cached-input and output prices independently and charge model requests; lookup/embeddings use all business requests, with platform costs separate. Every price is hypothetical. Include writes, invalidation, networking and operations in appropriate dimensions.

## 5. Selection and daily radar

| Candidate | Suitable boundary | Required gates |
|---|---|---|
| Exact/qualified answer cache | Stable knowledge, explicit authorization, reusable answers | Versions/freshness/permissions, invalidation and cold capacity |
| Semantic answer cache | Validated business equivalence/risk | Incorrect/stale hits, tenant isolation, embeddings and audit |
| Prefix KV | Shared prefixes but new answers required | Full-block residency, version/layout/authorization and KV space |
| No response reuse | Live data, transaction side effects or failed quality gates | Model/tool capacity and actual cost; do not force high hits |

Today's verification confirms APIM distinguishes similarity from correctness and vLLM APC reuses the longest resident full-block prefix. Hit fractions are not decode speedups.[S1/S2] No new launch or measured performance is claimed; low-level implementation is not adopted.

## 6. Checklist and sources

- [ ] Response hits are authorized, fresh and task-quality-approved.
- [ ] Business response hits and conditional prefix hits have separate denominators.
- [ ] Track full input/output, prefill work and visible-delivery tokens separately.
- [ ] Cached TPOT is N/A; separate means from P99/goodput.
- [ ] Validate cold/invalidation/bursts, tenant/policy changes and admission.
- [ ] Use real cached-input, embedding/store/network/operations meters and quotes.

[S1 APIM](https://learn.microsoft.com/en-us/azure/api-management/llm-semantic-cache-lookup-policy) · [S2 vLLM APC](https://docs.vllm.ai/en/stable/features/automatic_prefix_caching/) · [S3 Metrics](https://docs.vllm.ai/en/v0.30.0/design/metrics/).

Sources verified2026-12-21; features, regions and prices change. Verify actual versions/quotes before procurement. [Examples](../evidence/examples.json) · [Reproduction](../evidence/README.en.md).

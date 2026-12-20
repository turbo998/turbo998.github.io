# Enterprise MoE FAQ: more EP does not guarantee linearly lower hotspot load

[中文](enterprise-moe-expert-skew-capacity-faq.md) | **English** · [Interactive H5](../enterprise-moe-expert-skew-capacity.html?lang=en) · [Precision capacity](enterprise-quantization-effective-capacity-faq.en.md)

> Reviewed2026-12-21. **Synthetic** single-MoE-layer routing/replication, `independently_reproduced=false`.8-expert fixture is not DeepSeek;no LLM TPS/TPOT measurement.

## 1. Executive Summary

1024tokens,8logical experts,2distinct experts/token,50%designated assignments,512assignments/s/copy,10GiBpayload/expert:

| Copies | Physical experts | Payload | Ideal compute | Layer token ceiling |
|---|---:|---:|---:|---:|
|1|8|80GiB|2000ms|512tokens/s|
|2|9|90GiB|1000ms|1024tokens/s|
|4|11|110GiB|500ms|2048tokens/s|
|8|15|150GiB|285.71ms|3584tokens/s|

Copies add residency;other experts/fabric eventually bind. **Not DeepSeek throughput or full-model memory.**

## 2. Q&A: parameters,experts and groups

**Does37Bactive mean37Bresident?** No. DeepSeek-V3 distinguishes671Bmain/37Bactive and optional14BMTP artifact weights.[S1] Size all actually loaded weights,precision,metadata,copies,KV/runtime.

**Do EP/copies always accelerate?** No. Hotspots,other experts,All-to-All,synchronization,KV/attention can bind. Copies add physical residency/routing,not logical model parameters.

**Is GPU count DP×EP?** Not generally. vLLM's expert group usesEP=TP×DP,with distinct attention grouping.[S2] SGLang has its own EP/TP/backend constraints.[S3] Names are not portable semantics.

## 3. Architecture: logical routing versus placement

```mermaid
flowchart LR
  T["Tokens/distinct top-k"] --> L["Logical assignments"]
  L --> P["EP ranks/hotspot copies"]
  P --> N["All-to-All/fabric/synchronization"]
  N --> C["Expert compute/combine"]
  C --> A["Other layers/KV/attention"]
  A --> S["User SLO/useful-output costs"]
```

One-layer model excludes complete attention,layers,KV and collectives.8experts,top-k2,10GiB/expert are illustrative,not a DeepSeek decomposition.

## 4. Skew,distinct top-k and capacity

TokensT,expertsE,top-kK,designated fractionh,copiesr,capacityC:
\[
Assignments=TK,\quad A_{designated}=TKh,\quad
A_{other}=TK(1-h)/(E-1)
\]
\[
T_{compute,toy}=\max(A_{designated}/r,A_{other})/C
\]

2048assignments:1024designated,146.2857per other expert.1copy→2s,2→1s.8copies each serve128,but other experts bind at.2857s.

Distinct logical experts imply at mostTassignments/expert:
\[
h\le1/K,\quad (1-h)/(E-1)\le1/K
\]

Invalid marginals are rejected. K=E requires uniformity. Expected assignments are not hardware routing logs.

\[
TPS_{layer}\le\frac1K\min(rC/h,(E-1)C/(1-h))
\]

Inactive constraints are omitted;apply network ceiling too. Still **not LLM output TPS**.

Illustrative dispatch+combine payload is \(2TK×hiddenWidth×bytes×remoteFraction\).4096width,2bytes,50%remote gives16MiB;25GB/s gives.6711ms serialization. Control,replication,congestion,synchronization/overlap are excluded—not All-to-All P99.

Payload residency \((E-1+r)×ExpertGiB\) excludes shared weights,attention,KV,metadata and other experts/layers.

## 5. Selection and documented candidates

| Target | Candidate/evidence | Boundary |
|---|---|---|
|Dense70B/405B|TP/PP,then DP by goodput|Fit weights/KV;validate fabric,quality/SLO|
|V3-0324|vLLM example:single8GPUH200/H20,TP1,attention-DP8,EP8|Model/version-specific,not optimality;8GPUs,notDP×EP=64|
|MoE hotspots|Placement/copies/balancing|Actual routing,residency,synchronization,fabric,attention|
|vLLM vs SGLang|Pinned model/platform/parallel/backend combos|Do not copy numeric flags;compare equal-quality goodput/TCO|

Original V3's671B/14BMTP facts and V3-0324 example are different references. Verify actual checkpoints/configs;do not combine into universal guarantees.

TCO includes full weights,copies,fabric,platform,idle fragmentation/quality. Active parameter ratios do not size GPUs;layer TPS is not whole-system gain.

## 6. Checklist,sources and radar

- [ ] Verify main/MTP/shared/expert weights,precision/metadata.
- [ ] Capture real distinct-top-k,skew,rank mapping/copies.
- [ ] Separate attention-DP/TP,EP,complete groups/synchronization domains.
- [ ] Measure collectives,KV,queues,P99,quality/goodput.
- [ ] Check model/code licenses separately;no weights downloaded here.

Radar: verified EP grouping/elastic-communication docs and main/MTP capacity boundaries. No upstream benchmark tables/speedups copied.

[S1: DeepSeek](https://github.com/deepseek-ai/DeepSeek-V3) · [S2: vLLM EP](https://docs.vllm.ai/en/stable/serving/expert_parallel_deployment/) · [S3: SGLang EP](https://docs.sglang.io/docs/advanced_features/expert_parallelism.md) · [S4: vLLM DP](https://docs.vllm.ai/en/stable/serving/data_parallel_deployment/).

[Examples](../evidence/examples.json) · [Reproduction](../evidence/README.md).

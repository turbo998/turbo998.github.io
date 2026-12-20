# Enterprise chunked-prefill FAQ: smaller chunks need not accelerate the first token

[中文](enterprise-chunked-prefill-granularity-faq.md) | **English** · [Interactive H5](../enterprise-chunked-prefill-granularity.html?lang=en) · [PD budget](enterprise-pd-transfer-budget-faq.en.md)

> Reviewed2026-12-21. **Synthetic** alternating schedule, `independently_reproduced=false`; not vLLM implementation,GPU performance or P99 prediction.

## 1. Executive Summary

8192inputtokens,8000inputTPS,2ms/chunk overhead and one40ms decode step between chunks:

| Chunk tokens | Chunks | Prefix completion | Longest blocking | Toy decode gap |
|---|---:|---:|---:|---:|
|512|16|1656ms|66ms|106ms|
|2048|4|1152ms|258ms|298ms|
|8192|1|1026ms|1026ms|1066ms|

Explicit **single-worker alternating model**:prefill starts first,one decode step between chunks. Prefix completion is not full userTTFT;longest gap is notP99ITL.

## 2. Q&A: granularity,latency and throughput

**Why not always smaller?** Fixed work remains,but chunk overhead and decode insertions rise. Individual blocking shrinks while input completion can worsen. Real GPU batching has different nonlinearities.

**Is this vLLM V1 default timing?** No. Docs describe decode priority,prefill filling remaining batch-token budget,and chunking when possible.[S1] One-request chunks are not total batch-token budgets.

**Should PD replace colocation?** Not automatically. Establish continuous/chunked batching,then compare equal-SLO goodput/GPU. PD adds duplicate weights,fabric,KV coordination and idle fragmentation.[S2]

## 3. Architecture: actual scheduling boundaries

```mermaid
flowchart LR
  A["Length/concurrency/business SLO"] --> B["Decode priority/batch-token budget"]
  B --> C["Remaining prefill/granularity"]
  C --> T["TTFT/event ITL/request TPOT"]
  T --> G["Goodput/GPU/cost"]
  A --> P["PD:independent role topology"]
  P --> K["KV transfer/destination residency"]
  K --> G
```

Actual engines can mix decode/prefill in one batch. This timeline is not production prediction. Stratify lengths,concurrency,cache,precision,TP/PP and KV capacity.

## 4. Calculator

InputI,chunkC,prefillTPSQp,overheadH,interleaved decodeD:
\[
n=\lceil I/C\rceil,\quad T_{work}=I/Q_p
\]
\[
T_{isolated}=T_{work}+nH,\quad
T_{prefix,toy}=T_{isolated}+(n-1)D
\]
\[
T_{block,max}=\min(C,I)/Q_p+H,\quad
T_{decode,gap,toy}=D+T_{block,max}
\]

2048tokens/chunk:n=4,1024mswork+8msoverhead+120msdecode=1152ms. Blocking256+2=258ms;gap298ms.

512:n=16,32msoverhead+600msdecode gives1656ms,blocking66ms.8192has no interleaving but larger blocking.

WithH/D=0,granularity may not affect total completion. ForC>I,useI. Queues,networking,sampling,attention nonlinearity and multi-request batching are excluded. **Do not procure TPS/TPOT from this model.**

## 5. Selection matrix

| Candidate | Potential target | Calibrate |
|---|---|---|
|Smaller prefill budget|Individual decode interference/tails|TTFT,overhead,actual batch shape,throughput|
|Larger budget|Long-input completion/utilization|Decode tails,concurrency,cache,KV/memory|
|PD|Role isolation/topology/hardware|KV fabric,duplicate weights,P:D,goodput/GPU|
|Business pools/admission|Distinct SLO/length/cost|Routing,startup,idle fragmentation,TCO|

No portable “best chunk” constant is established. Recommendations vary with model/hardware/version. Select using identical-quality/workload user metrics and costs.

## 6. Checklist,sources and radar

- [ ] Pin engines;separate chunk granularity and batch-token budget.
- [ ] Stratify lengths/concurrency/cache;report TTFT,ITL,TPOT/E2EL separately.
- [ ] Observe KV,preemption/recompute,queues and real goodput.
- [ ] Compare PD after colocation;isolated timing does not prove PD gains.
- [ ] Choose by actual batches/SLOs,not toy curves or universal thresholds.

Radar: verified V1 decode-priority/chunking boundaries. Deployment study,not a new measured model benchmark.

[S1: Optimization](https://docs.vllm.ai/en/stable/configuration/optimization/) · [S2: PD](https://docs.vllm.ai/en/stable/features/disagg_prefill/).

[Examples](../evidence/examples.json) · [Reproduction](../evidence/README.md).

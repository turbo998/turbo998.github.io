# Enterprise workload FAQ: 10% long-output requests drive 58.18% output demand and 75.60% concurrency

[中文](enterprise-workload-mix-isolation-faq.md) | **English** · [Interactive H5](../enterprise-workload-mix-isolation.html?lang=en) · [Capacity contract](enterprise-tps-kv-capacity-contract-faq.en.md)

> 2026-12-21. **Synthetic** three-class workload teaching, `independently_reproduced=false`. No model/GPU/cloud measurements, scheduler implementation or actual prices. Classes use the same model; ideal resources do not establish valid parallel topology.

## 1. Executive Summary

When support chat, long-context RAG and long-output reasoning share one model, size by token demand and lifetime, not equal GPUs per user.

| Default 2 business QPS | Short chat | Long-input RAG | Long output |
|---|---:|---:|---:|
| Exclusive request fraction | 65% | 25% | 10% |
| Input/output tokens | 1024/256 | 8192/512 | 4096/4096 |
| Assumed TTFT/TPOT | 0.5s/30ms | 0.8s/40ms | 1s/80ms |
| Required output TPS | 332.8 | 256 | 819.2 |
| Mean lifetime seconds | 8.15 | 21.24 | 328.6 |
| Mean in-flight | 10.595 | 10.62 | 65.72 |

Total output demand is 1408TPS, input 374784TPM and mean in-flight 86.935. Long outputs are only 10% of requests but 58.18% of output demand and 75.60% of concurrency. This is a conditional example, not observed user behavior or P99.

## 2. Q&A: request fractions, speeds and system demand

**Q1: Can averaging three 1/TPOT values yield system TPS?** No. Per-request speeds are about 33.33/25/12.5TPS. Required system output is `ΣλcOc`, a different quantity.

**Q2: Are long outputs provider-hidden reasoning?** This model covers declared visible generation tokens only. Hidden reasoning, agent round trips, tool waits and compaction require separate actual usage/traces.

**Q3: Is mean in-flight a hard concurrency limit?** No. Little's Law needs stability and consistent boundaries. Means are not P99/burst peaks and cannot infer short-request queue tails.[S1]

## 3. Architecture: business isolation differs from P/D isolation

```mermaid
flowchart LR
  A["Chat / RAG / long-output SLOs"] --> G["Identity / class / admission"]
  G --> P["Shared-pool candidate"]
  G --> I["Class-isolated candidates"]
  P --> M["Complete same-model replicas"]
  I --> M
  M --> K["KV / queues / actual topology"]
  K --> O["Class quality / SLO / cost"]
```

Shared/class-isolated pools determine routing, admission and failure/release boundaries. P/D separation determines phase resources and KV fabric. They can coexist but are different dimensions. Verify whether DP groups truly are complete independent serving failure domains.[S2/S3]

## 4. Hand calculation: demand, rounding and memory conditions

\[
InputTPS=\sum_c\lambda_c I_c,\quad OutputTPS=\sum_c\lambda_c O_c
\]
\[
T_c=TTFT_c+(O_c-1)TPOT_c/1000,\quad L_c=\lambda_c T_c
\]

Shared groups round aggregate demand; isolated classes round independently and sum. Assume a complete mixed group sustains 8000inputTPS/900outputTPS at 70% utilization:

\[
N_{shared}=\max(\lceil6246.4/5600\rceil,\lceil1408/630\rceil)=3
\]

Isolated chat needs one group, RAG one and long output two: four total. **Identical calibration is assumed.** Actual caches, batching and interference can change capacity; shared pools do not necessarily save resources.

70B weights at 2effective bytes/parameter occupy 130.385GiB. Assume 80GiB/GPU, 15% physical headroom and 12GiB runtime: 56GiB available. Logical KV is 327680bytes/token, with balanced routing and per-class rounded in-flight counts; conservatively retain input plus full output:

- Shared three groups: 67.1875GiB KV/group, ideal `ceil((130.385+67.1875)/56)=4` GPUs/group, 12 total.
- Isolated chat/RAG each have ideal three GPUs; two long-output groups have four each, 14 total.

These are logical memory/throughput conditions, not validation of TP3, per-rank replication/layout, actual KV lengths, fragmentation, networking, HA or SLOs. Valid engine topologies can yield different counts.

Assumed $2/GPU-hour and identical $8/h other costs give $32/h shared and $36/h isolated templates. Different HA, operations and cache costs are not modeled. No vendor quotation or real TCO winner.

## 5. Selection and business validation

| Strategy | Suitable boundary | Required checks |
|---|---|---|
| Shared mixing | Complementary demand, model/cache reuse, mature admission | Short-request tails, cancellation, priority/fairness and actual mixed calibration |
| Class-isolated pools | Different SLOs, risks, failure or release boundaries | Idle fragmentation, complete models, independent HA/routing |
| P/D + class admission | Significant phase interference and verified fabric budgets | Duplicate weights, KV transfer, P:D ratio and goodput/GPU |
| Managed API/PTU | Avoid GPU operations with validated workload capacity | Model/version/region/token contracts and tails; no direct ideal-GPU conversion |

Low priority for long tasks does not guarantee chat SLOs. Validate pinned schedulers, gateway admission, cancellation, capacity and joint quality/SLOs with stratified open-loop arrivals. No scheduler/preemption/fairness algorithm is implemented here.

Daily radar connects this shift's verified capacity, chunked mixing, complete serving groups and role planning into application-class decisions. No new release or measured GPU performance is claimed.[S2/S3/S4]

## 6. Checklist and sources

- [ ] Fractions are exclusive; sum > 1 is invalid, not silently normalized.
- [ ] Retain real mean lengths, usage, TTFT/TPOT/E2EL and quality per class.
- [ ] Calibrate shared/isolated throughput, caches, queues and rank memory separately.
- [ ] Use stratified open-loop loads rather than hiding tails behind overall means.
- [ ] Map ideal cards to valid TP/PP/EP and complete failure domains before procurement.
- [ ] Include networking, HA headroom, labor, idle costs and failures/retries.

[S1 Metrics](https://docs.vllm.ai/en/v0.30.0/design/metrics/) · [S2 Mixing](https://docs.vllm.ai/en/stable/configuration/optimization/) · [S3 DP](https://docs.vllm.ai/en/stable/serving/data_parallel_deployment/) · [S4 Planner](https://docs.nvidia.com/dynamo/v1.8.0/knowledge-base/modular-components/planner/planner-guide).

[Evidence boundaries](../evidence/sources.json) · [Examples](../evidence/examples.json) · [Reproduction](../evidence/README.en.md).

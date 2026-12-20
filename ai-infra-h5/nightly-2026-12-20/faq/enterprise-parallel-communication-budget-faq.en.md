# Enterprise parallel-communication FAQ: more TP ranks reduce compute but add synchronization

[中文](enterprise-parallel-communication-budget-faq.md) | **English** · [Interactive H5](../enterprise-parallel-communication-budget.html?lang=en)

> 2026-12-20. **Synthetic** ideal communication/compute model, `independently_reproduced=false`. No real NCCL algorithm prediction or low-level operator/kernel implementation.

## 1. Executive Summary

Defaults:8ranks,1MiB message,100GB/s one-way,0.7efficiency,4μs/Ring step,160collectives/inference step,160ms unsharded compute.

| Item | Teaching result | Interpretation |
|---|---:|---|
| Ideal compute |20ms| Perfect linear sharding |
| Serial communication |13.1543ms| No compute/communication overlap |
| Total step |33.1543ms| Not measured user TPOT |
| Ideal PP efficiency |72.73%| Separate4-stage/8-microbatch model, not an additive step component |

More ranks reduce ideal compute and increase serial Ring stages. **Minimum memory GPUs, minimum step latency and maximum system throughput may favor different configurations.**

## 2. Q&A: what do the parallel schemes solve?

**TP** shards within-layer weights/compute with frequent collectives. Prefer low-latency scale-up placement, but “never cross nodes” is not universal. **PP** splits layers into stages, reducing memory with stage transfers/bubbles. **DP** replicates serving instances for throughput without reducing replica weights. **EP** shards experts with routed All-to-All, sensitive to expert skew and fabric.

Attention DP and EP can use distinct groups and shared expert pools. **Do not assume total GPUs=DP×EP** without inspecting engine rank mapping and weights/KV per rank.

Dense70B/405B requires weights/KV/runtime validation. MoE671B memory uses **total parameters**, while compute follows active paths and expert loads. Fewer active parameters do not make the remaining weights disappear from memory.

## 3. Architecture domains

```mermaid
flowchart TB
  A["Enterprise model / quality / user SLO"] --> T["Scale-up: NVLink/NVSwitch TP candidate"]
  T --> P["Cross-domain PP: stages and microbatches"]
  T --> E["Scale-out EP: expert All-to-All"]
  P --> D["DP replicas / admission"]
  E --> D
  N["IB / RoCEv2: rails, sharing, oversubscription, congestion"] --> E
  N --> P
  D --> V["Per-rank memory, communication and goodput validation"]
```

Small TP messages are synchronization-sensitive; large messages depend more on effective bandwidth. Rail-optimized placement preserves GPU/NIC affinity; fat-tree/Clos requires bisection/oversubscription/congestion checks. AllReduce cannot model EP All-to-All skew; PD KV is a different point-to-point flow.

## 4. Normalization versus Ring assumptions

NVIDIA nccl-tests defines:
\[
algbw=S/t,\quad busbw_{AllReduce}=algbw\times2(n-1)/n
\]

AllGather/ReduceScatter use \((n-1)/n\), with **total-array bytes S**. Convert per-rank API counts using rank count and element bytes.[S1]

Normalization does not imply Ring selection. This lab separately assumes:
\[
t_{collective}=2(n-1)\alpha+
\frac{2(n-1)}n\frac{S}{B\eta}
\]
\[
t_{step,toy}=T_{compute,unsharded}/n+
N_{collective}\,t_{collective}
\]

DefaultS=1MiB=1,048,576bytes andB=100×10⁹bytes/s. Payload0.0262144ms plus synchronization0.056ms yields0.0822144ms/collective and13.154304ms for160collectives.

Default`busbw`22.3198GB/s is **normalized**, not observed NIC throughput or send+receive summation. Tree algorithms, hardware reduction, overlap, congestion, protocol differences and hierarchical collectives are excluded.

Separate PP bubble model:
\[
\eta_{PP}=\frac m{m+p-1}
\]

This assumes balanced stages, independent microbatches and a simple forward pipeline. It does not establish low single-request latency. Measure uneven stages, KV lifetimes and actual scheduling.

## 5. Selection matrix

| Objective | Candidate | Do not omit |
|---|---|---|
|70B interactive latency| Minimum feasible low-latency-domain TP, possibly quantized | Quality, KV-head replication, small-message synchronization and P99 |
|405B cross-domain fit| TP/PP, then DP by goodput | Uneven layers, bubbles, startup and failure domains |
|671B MoE throughput| Attention DP + EP | Total weights, expert skew, All-to-All and hot rails |
|Long-input PD| Separate P/D topology and ratios | Point-to-point KV and destination readiness, not busbw |

## 6. Checklist and evidence

- [ ] Declare total-array/per-rank/shard bytes and collective type.
- [ ] Fix GPU/NIC/rail/rank mapping, precision, model and workload.
- [ ] Measure small/large messages, sharing, overlap, P99 and per-rank memory.
- [ ] Compare equal-quality/SLO goodput/GPU and full cost; do not procure from ideal curves.

[S1: NVIDIA nccl-tests performance definitions](https://github.com/NVIDIA/nccl-tests/blob/master/doc/PERFORMANCE.md). Only official metric definitions are used, not implementation research. Original formula charts: [examples](../evidence/examples.json) · [reproduction](../evidence/README.md). This checks existing definitions without claiming a new release.

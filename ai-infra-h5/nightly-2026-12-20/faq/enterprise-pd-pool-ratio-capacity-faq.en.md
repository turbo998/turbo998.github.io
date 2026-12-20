# Enterprise P:D pool FAQ: input and output separately determine worker counts

[中文](enterprise-pd-pool-ratio-capacity-faq.md) | **English** · [Interactive H5](../enterprise-pd-pool-ratio-capacity.html?lang=en)

> 2026-12-20. **Synthetic** integer-capacity teaching, `independently_reproduced=false`; not a Dynamo Planner implementation, measured model or production SLA.

## 1. Executive Summary

Assume2QPS,8192input/512output tokens;16000inputTPS/P worker,2000outputTPS/D worker,70%planning utilization and4GPUs per role worker:

| Item | Default | Boundary |
|---|---:|---|
|Prefill workers|2|16384inputTPS demand|
|Decode workers|1|1024outputTPS demand|
|GPUs|12|Not memory/topology floors|
|Synthetic GPU cost|$24/h|Assumed$2/GPU-hour, excluding operations|
|KV network demand|5.369GB/s|Assumed327680bytes/inputtoken|

These are **budget necessary conditions**, not validated TTFT/TPOT or goodput.

## 2. Q&A: changing ratios

**Can P:D stay fixed all day?** Long-input RAG and long-output reasoning have different bottlenecks. Recalibrate role service curves when lengths, hits, quality or arrivals change.

**Does worker ratio equal GPU ratio?** Only with equal GPUs/worker.2P×4GPUs and1D×8GPUs yield1:1GPU ratio but2:1workers.

**Does low-load PD always save GPUs?** No. At least1P+1D retains duplicate models/runtime. Startup, fragmentation and KV coordination may favor colocation.

## 3. Architecture: capacity control versus KV data plane

```mermaid
flowchart LR
  A["Input/output work"] --> P["P-role performance model"]
  A --> D["D-role performance model"]
  P --> C["Integer workers/GPU budget"]
  D --> C
  C --> K["KV transfer/destination residency"]
  K --> S["User SLO/useful-output costs"]
```

Dynamo v1.8.0 links role performance models to actual deployment configurations, observing cache hits/speculative acceptance rather than inventing discounts before valid signals.[S1] This page does not simulate prediction, scaling timing or warm-up.

## 4. Calculator

\[
P=\left\lceil\frac{\lambda I}{uQ_p}\right\rceil,\quad D=\left\lceil\frac{\lambda O}{uQ_d}\right\rceil
\]
\[
GPU=P\,g_p+D\,g_d,\quad B_{KV}=\lambda I\,bytes_{KV/token}
\]

DefaultP=ceil(16384/11200)=2,D=ceil(1024/1400)=1,total12GPUs. These are independent role counts, not colocated-replica formulas.

Ideal QPS ceiling:
\[
\lambda_{ceiling}=\min(PuQ_p/I,DuQ_d/O,B_{eff}/(I\,bytes_{KV/token}))
\]

This omits tail queues, bursts, destination waits, memory and role rebalancing. Low network utilization does not establish P99 safety. H5 compares explicit16K/256,8K/512,1K/2048 teaching shapes without measured percentages.

## 5. Selection matrix

| Workload | Candidate | Validate |
|---|---|---|
|Short input, low QPS|Colocated chunked-prefill baseline|Idle cost, startup, P99|
|Long input, interactive output|Independent P/D topology/ratios|TTFT, KV transfer/residency|
|Long-output reasoning|More decode capability/KV|TPOT, output budgets, tails|
|Rapid demand shifts|Calibrated predictive/feedback planner|Missing signals, startup, scaling stability, HA|

vLLM/SGLang executes/schedules models, Dynamo orchestrates/plans, and Mooncake/NIXL supplies KV paths. They are not same-layer substitutes.[S1–S3]

## 6. Checklist and radar

- [ ] Fix each role's model, precision, TP/PP, hardware, KV and workload.
- [ ] Calibrate throughput and actual GPUs/worker; round roles separately.
- [ ] Check memory, fabric, TTFT/TPOT, cancellation, failure domains and HA.
- [ ] Include duplicate models, idle fragmentation, startup and operations.

Radar: verified **Dynamo v1.8.0** role-performance/configuration rules, not new measured performance or procurement capacity.

[S1: Planner](https://docs.nvidia.com/dynamo/v1.8.0/knowledge-base/modular-components/planner/planner-guide) · [S2: vLLM PD](https://docs.vllm.ai/en/stable/features/disagg_prefill/) · [S3: SGLang PD](https://docs.sglang.io/docs/advanced_features/pd_disaggregation).

[Examples](../evidence/examples.json) · [Reproduction](../evidence/README.md).

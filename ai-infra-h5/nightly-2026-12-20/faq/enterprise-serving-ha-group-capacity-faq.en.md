# Enterprise serving-HA FAQ: a12-GPU steady-state floor does not tolerate one group loss

[中文](enterprise-serving-ha-group-capacity-faq.md) | **English** · [Interactive H5](../enterprise-serving-ha-group-capacity.html?lang=en) · [Capacity contract](enterprise-tps-kv-capacity-contract-faq.en.md)

> Reviewed2026-12-21. **Synthetic** complete-independent-group capacity, `independently_reproduced=false`. No failure-detection,annual availability,model measurement or cloud-SLA simulation.

## 1. Executive Summary

Assume2QPS,8192input/512output tokens,Qp8000/Qd900TPS per complete healthy group,70%planning utilization,4GPUs/group:

| Item | Default | Meaning |
|---|---:|---|
|Healthy groups required|3|Same-workload two-phase necessary conditions|
|Configured groups|3|12GPUs steady-state resources|
|Healthy after one loss|2|Input ceiling1.367QPS,below2QPS|
|One-group failure budget|4groups/16GPUs|Not actual HA assurance|
|Synthetic GPU cost|$32/h|Assumed$2/GPU-hour,excluding operations|

These are **complete independent serving groups**,not arbitrary DP ranks. Static residual capacity does not establish uninterrupted recovery.

## 2. Q&A: independence and domains

**Can DP=4 lose one rank safely?** Not necessarily. vLLM documents MoE attention-DP/expert synchronization coupling.[S1] Failure units include model/KV,communication groups,frontend,routing and storage—not only GPUs/Pods.

**Does PDB guarantee continuity?** No. Kubernetes PDB limits some voluntary evictions,not hardware/node/network failure. Direct deletion and some updates bypass it.[S2] It does not validate residual inference capacity.

**Does AKS multi-zone control plane imply multi-zone GPUs?** No. Managed control plane and user pools differ. Zone-spanning,zone-aligned and regional placement have distinct boundaries. Verify exact GPU SKU,region,quota and zone availability.[S3]

## 3. Architecture: complete groups and recovery

```mermaid
flowchart LR
  B["Quality/SLO/workload"] --> G["Complete independent serving groups"]
  G --> D["Rack/zone/communication domains"]
  D --> H["Residual healthy capacity"]
  H --> R["Detection/routing/retries/cache recovery"]
  R --> U["User goodput/useful-output costs"]
  P["Orchestration/spread/PDB"] --> D
```

TP/PP can span nodes;EP/attention-DP can share experts/synchronization. Cross-node is not independence. Zones do not remove shared frontends,stores,gateways or storage.

## 4. Calculator: conditional N+F

\[
N_{healthy}=\max\left(
\left\lceil\frac{\lambda I}{uQ_p}\right\rceil,
\left\lceil\frac{\lambda O}{uQ_d}\right\rceil
\right),\quad
N_{configured}=N_{healthy}+F
\]
\[
GPU=N_{configured}\times GPU_{group}
\]

Input16384TPS/5600TPS per healthy group rounds to3;output1024/630rounds to2. Hence3healthy groups.

One-group loss needs at least4configured groups×4GPUs=16. Existing3groups lose one,leaving2:
\[
\min(2×5600/8192,\ 2×630/512)=1.3671875QPS
\]

12GPU baseline plus4;at assumed$2/GPU-hour,24→32$/h. Fabric,storage,platform labor,idle,recovery and quality costs are excluded.

**Assumptions:**surviving groups retain service curves,routing has recovered,groups are independent,and model/memory fits were validated. Recalibrate Qp/Qd when changing GPUs/group. F comes from real failure domains/recovery targets,not inferred annual failure probabilities.

## 5. Selection/TCO matrix

| Candidate | Provides | Validate |
|---|---|---|
|Independent vLLM/SGLang replicas|Independent-serving candidate units|Model/KV/memory,routing,load,domains|
|MoE attention-DP/EP|Shared experts/parallel performance|Coupled ranks,synchronization,whole-group recovery;no rank-based N+1|
|K8s/AKS|Orchestration,spread,eviction/recovery|GPU/SKU/zones,storage,fabric,residual capacity;PDB is not failure immunity|
|PTU/PAYGO overflow|Alternate service capacity|Quotas,quality/state/residency,429,retries,cost|

Compare equal-quality/SLO **post-recovery goodput and full TCO**. No99.9%/99.99% availability claims without failure,recovery and service-contract evidence.

## 6. Checklist,sources and radar

- [ ] Define complete groups,shared synchronization,frontend,store and fabric domains.
- [ ] Calibrate healthy/degraded same-workload capacity,rank/cache states.
- [ ] Inject node/group/rack/zone/shared-dependency failures;measure full recovery.
- [ ] Observe lost requests,retries,cold caches,throttling,quality/goodput.
- [ ] Verify exact GPU/SKU/region/zone/quota;control-plane HA is not GPU-serving HA.

Radar: verified independent/coupled vLLM-DP,Kubernetes PDB boundaries and AKS placement. Architecture/reliability study,not a new model benchmark.

[S1: vLLM DP](https://docs.vllm.ai/en/stable/serving/data_parallel_deployment/) · [S2: Disruptions](https://kubernetes.io/docs/concepts/workloads/pods/disruptions/) · [S3: AKS zones](https://learn.microsoft.com/en-us/azure/aks/reliability-availability-zones-configure).

**Evidence confidence:**direct official definitions for control plane/pools/PDB;organization-specific GPUs,capacity,cost/SLO unverified. **Verified2026-12-21.** Recheck current vendor docs and[Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/) before commitments.

[Examples](../evidence/examples.json) · [Reproduction](../evidence/README.md).

# Enterprise fabric FAQ: rail-optimized placement and fat-tree are not alternatives

[中文](enterprise-multirail-cut-failure-budget-faq.md) | **English** · [Interactive H5](../enterprise-multirail-cut-failure-budget.html?lang=en)

> Reviewed2026-12-21. **Synthetic** cut-bandwidth/failure model, `independently_reproduced=false`; not real failover,switch queues or NIC performance.

## 1. Executive Summary

Rails describe GPU/NIC traffic organization/locality; fat-tree/Clos describes switch connectivity/cut bandwidth. NVIDIA's current reference architecture uses **both** rail optimization and non-blocking fat-tree.[S1]

Assume4rails,400Gb/s/rail,70%efficiency,100GB/s fabric cut,128GB/s endpoint and80GB/s demand:

| Scenario | Rail aggregate GB/s | Usable GB/s |80GB/s demand|
|---|---:|---:|---|
|Healthy|140|100|Strict headroom|
|One failed,rerouting assumed|105|100|Headroom remains|
|Two failed,rerouting assumed|70|70|Insufficient|
|No usable rails/no failure rerouting|Residual physical capacity|0service usable capacity|Incomplete path,transferN/A|

Zero service capacity follows an **explicit incomplete-path assumption**,not substitution for unknown measurements. Residual physical bandwidth and service reachability differ.

## 2. Q&A: topology,bandwidth and protocol

**Do rails replace fat-tree?** No. Rail organization can sit on leaf-spine/fat-tree. Choose GPU/NIC locality and workload mapping separately from topology,oversubscription and failure domains.

**Do four400Gports equal200GB/s?** Only nominal one-way port sum. Efficiency,PCIe,reachability,fabric cuts and contention constrain usable paths. Do not sum duplex send/receive.

**Do surviving rails guarantee recovery?** No. Detection,redistribution,rank/request mapping and endpoint reachability are required. A GPU restricted to one rail can fail despite healthy aggregate capacity.

## 3. Architecture: joint dimensions

```mermaid
flowchart LR
  G["GPU/NIC/NUMA locality"] --> R["Rail organization/mapping"]
  R --> F["Leaf-spine/fat-tree/Clos"]
  F --> D["Destination NIC/GPU path"]
  D --> S["User SLO/goodput"]
  H["Failures/rerouting/contention"] --> R
  H --> F
```

NVLink/NVSwitch scale-up is a candidate TP domain; IB/RoCE scale-out carries cross-node/KV work. Protocol names do not establish effective bandwidth or P99.

NVIDIA separates compute,CPU-converged and OOB networks. Planes,rails and multiple ports are not interchangeable without validation.[S1] RoCE requires congestion/flow-control/isolation checks; IB also requires physical-path/error/mapping/contention checks. Identify the bottleneck before tuning.[S2]

## 4. Calculator

\[
B_{rail,eff}=R_{Gb/s}/8\times\eta,\quad
B_{potential}=\min((N-F)B_{rail,eff},B_{fabric},B_{endpoint})
\]

Default35GB/s/rail:healthy140→fabric100;one failure105→100;two failures70→70.

With complete rerouting assumed,\(B_{usable}=B_{potential}\). No surviving rail or failure without rerouting is explicitly incomplete.

\[
T_{payload,floor}=Payload_{GiB}\times2^{30}/(B_{usable}\times10^9)
\]

4GiB at100GB/s gives42.9497ms;70GB/s gives61.3567ms. No complete path means**N/A**. Strict headroom isDemand&lt;Usable. These exclude queues,recovery and P99.

**AllReduce busbw is not this point-to-point cut capacity.** See[parallel communication](enterprise-parallel-communication-budget-faq.en.md) for collective normalization.

## 5. Selection/TCO matrix

| Dimension | Candidate | Validation/cost |
|---|---|---|
|Rails|GPU/NIC/rank locality,aggregation mapping|Per-rail load,hotspots,recovery;ports/optics|
|Fabric|Leaf-spine/fat-tree/Clos|Cuts,oversubscription,contention,paths/switches|
|Scale-out protocol|IB or RoCEv2|Same-workload bandwidth/P99,operations,isolation,supply chain|
|Redundancy|Planes/rails/alternate endpoints|Actual detection/recovery and distinct failure domains/owners|

More rails may add cost without improving a fabric bottleneck; more switches may not fix an endpoint bottleneck. Plan from measured bottlenecks/failure budgets before full TCO comparison,not fixed protocol-speed percentages.

## 6. Checklist,sources and radar

- [ ] Record aggregate and per-GPU/NIC/rail results with identical messages/windows.
- [ ] Verify PCIe/NUMA,reachability,rail mapping,cuts/oversubscription.
- [ ] Test single/double-rail failures,rerouting,detection,recovery and contention.
- [ ] Separate point-to-point,collective and user metrics;floors are not P99.
- [ ] Keep capacity,topology,load,isolation and cost comparable for IB/RoCE.

Radar: verified current NVL72 architecture combining **rails and fat-tree**,not a new release or measured performance.

[S1: Physical topologies](https://docs.nvidia.com/reference-architectures/nvl72-ai-factory/networking-physical-topologies) · [S2: Triage](https://networking-docs.nvidia.com/connnectxtriageguide/performance-topology-and-gpu-direct-triage).

[Examples](../evidence/examples.json) · [Reproduction](../evidence/README.md).

# Enterprise interconnect FAQ:3TB/sbidirectional versus400Gb/s is not60×application speed

[中文](enterprise-interconnect-directional-budget-faq.md) | **English** · [Interactive H5](../enterprise-interconnect-directional-budget.html?lang=en) · [Multi-rail budget](enterprise-multirail-cut-failure-budget-faq.en.md)

> Reviewed2026-12-21. Published specifications versus **synthetic** budgets, `independently_reproduced=false`. No GPU/NIC measurements or bandwidth-derived LLM speedup.

## 1. Executive Summary

| Scope | Correct treatment | Do not infer |
|---|---|---|
|400Gb/slink|÷8=50GB/sone-way nominal|Not400GB/s or send+receive sum|
|3000GB/sbidirectional aggregate|Symmetric1500GB/sone-way budget|Not concurrent1500for everypeer|
|GPUaggregate/PCIepath/NIClink|Units normalize,but scopes still differ|Not application speedup|
|Preliminaryspec|Label specifications,then measure|Not stock/region/SLA|

NVIDIA's current sixth-generation page says3TB/s **bidirectional** and preliminary.[S1] Other slider values are budget assumptions.

## 2. Q&A: directions,aggregates and latency

**Are normalized units sufficient?** No. GPUaggregate,NIClink,racktotal,fabriccut and single-flow bandwidth differ;bidirectional sums are not one-way capacity.

**Do900/1800/3000mean myGPUperformance?** No. Generation-specific nominal NVLink rates require matching direction/form/topology/delivery evidence.[S1] H200's141GB/4.8TB/s memory cannot combine with Rubinlinks into one realSKU.[S2]

**Does GPUDirect remove latency?** No. Less host staging still leavesPCIe/NIC/fabric,registration/handshake,congestion/scheduling/destination waits. Fixed latency is unmeasured,not zero. Charts only show serialization floors.

## 3. Architecture: distinct bandwidth layers

```mermaid
flowchart LR
  M["GPU HBM:weights/KV"] --> U["NVLink/NVSwitch:scale-up"]
  M --> P["GPU/NIC/host PCIepath"]
  P --> N["NIC links/rails"]
  N --> F["IB/RoCEfabriccut"]
  F --> D["DestinationNIC/GPU"]
  U --> S["TP/EP/collectives"]
  D --> S
```

NVIDIA separates compute,CPU-converged and management fabrics;rails/topology require joint validation.[S3] Controlled same-message/concurrency/endpoint tests isolateGPU/NIC/PCIe,rail/fabric bottlenecks.[S4]

## 4. Calculator: directions still do not establish speedup

Assume3000GB/sbidirectional NVLink,128bidirectionalPCIe,one400Gb/sNIC,70%efficiency,1000GB/sendpoints and4GiBpayload:
\[
B_{NVLink,oneway}=3000/2=1500,\quad
B_{PCIe,oneway}=128/2=64,\quad B_{NIC,oneway}=400/8=50
\]

NVIDIA historical documentation supportsPCIeGen5total128GB/s and64per direction.[S5] Halving requires declared bidirectional symmetry.
\[
B_{usable,toy}=\min(B_{oneway}\eta,B_{endpoint}),\quad
T_{serialize,floor}=4×2^{30}/(B_{usable,toy}×10^9)
\]

| Illustrative scope | One-way nominalGB/s | Assumed usableGB/s | Floor |
|---|---:|---:|---:|
|NVLinkaggregate|1500|1000|4.29497ms|
|PCIepath|64|44.8|95.86981ms|
|NIClink|50|35|122.71335ms|

Raw incompatible3000/50=60;one-way1500/50=30;endpoint/efficiency1000/35≈28.57. **None is application speedup.**

Assumes the wholeaggregate serves thisflow and NICpaths aggregate. Actual peers,sharedPCIe/NUMA,cuts,protocols,collectives/congestion can reduce capacity. Cross-product examples are not real hardware configurations.

## 5. Selection/TCO matrix

| Decision | Validate | Costs |
|---|---|---|
|Scale-upTP/EP|Peers/collectives,topology/groups|GPU/switch/rack,failure domains,power|
|PCIe/GPUDirect|GPU/NIC/NUMA,sharing/staging|Server/NIC,resources,operations|
|IB/RoCE|Rails,cuts,sharing,P99|Ports/optics,switches,isolation,NetOps|
|Largeraggregate|Actual bottleneck|Off-bottleneck upgrades may only addcost|

Procure by equal-model/quality/SLO goodput perGPU/fullcost,not brochure division. SeparateHBM,interconnect,RDMA and userTPS/TPOT.

## 6. Checklist,sources and radar

- [ ] LabelGPU/port/node/rack/cut,bits/bytes,GB/GiB,directions.
- [ ] Separatepublished specs,assumptions,measurements;verifySKU/form.
- [ ] Same-message/concurrency tests for single-flow,aggregate,collectives/tails.
- [ ] Include sharedPCIe/NUMA,endpoints,rails/cuts.
- [ ] Preliminary specs do not establish stock/region/SLA or model speedup.

Radar: current page includes sixth-generation3TB/sbidirectional/NVLinkFusion,marked preliminary. No delivery/application-performance validation.

[S1: NVLink](https://www.nvidia.com/en-us/data-center/nvlink/) · [S2: H200](https://www.nvidia.com/en-us/data-center/h200/) · [S3: Topology](https://docs.nvidia.com/reference-architectures/nvl72-ai-factory/networking-physical-topologies) · [S4: Triage](https://networking-docs.nvidia.com/connnectxtriageguide/performance-topology-and-gpu-direct-triage) · [S5: Hopper](https://developer.nvidia.com/blog/nvidia-hopper-architecture-in-depth/).

[Examples](../evidence/examples.json) · [Reproduction](../evidence/README.md).

# Enterprise Dense decode roofline FAQ:batching raises system ceilings,not per-request speed

[中文](enterprise-dense-decode-roofline-faq.md) | **English** · [Interactive H5](../enterprise-dense-decode-roofline.html?lang=en) · [Capacity](enterprise-tps-kv-capacity-contract-faq.en.md)

> Reviewed2026-12-21. **Synthetic** three-constraint/roofline model, `independently_reproduced=false`. Bounds apply only to declared work/traffic,not GPU/model/cloud measurements.

## 1. Executive Summary

70BDense,2effectiveweightbytes,2GiBKV/request,4×80GiBGPUs,12GiBreserve/GPU,15%headroom;assumed3TB/sHBM×70%,500denseTFLOP/s×50%,2msnon-overlappedcommunication:

| Batch | Memoryfit | Conditional stepfloor | SystemTPSceiling | RequestTPSceiling |
|---|---|---:|---:|---:|
|1|Yes|18.9223ms|52.8476|52.8476|
|16|Yes|22.7571ms|703.0769|43.9423|
|32|Yes|26.8476ms|1191.9148|37.2473|
|64|No|N/A|N/A|N/A|

**Not measuredTPOT/goodput.** Batch can improve system work/reuse while increasing request step time. Infeasible points are not zero performance.

## 2. Q&A: constraints and metrics

**Is fitting enough?** No. Weights/KV/runtime/headroom set memory;traffic/compute set conditional step time;actual synchronization,fabric,queues,cache/quality set experience.

**System versus requestTPS?** One outputtoken/request/step is assumed:system=B/step,request=1/step. Speculation,multi-token output,arrivals/departures and uneven scheduling require different models.[S1]

**Can roofline sizePTU or real$/1M?** No. Resource ceilings are not calibrated service curves. Procure using actual quality/SLOgoodput,demand/cost. Sparsepeaks are not densecompute.[S2]

## 3. Architecture: bounds versus service curves

```mermaid
flowchart LR
  A["Model/precision/businessSLO"] --> M["Memory:weights/KV/runtime"]
  M --> H["HBM:actualtraffic"]
  H --> C["Compute:densework/effectivepeak"]
  C --> N["Topology/sync/fabric/queues"]
  N --> G["Realgoodput/cost/cloudcapacity"]
```

Follows separate memory/bandwidth/compute checks,but uses independent genericGiB/TB/TF inputs rather than AcademyGPU/model presets or MoEunion traffic.[S3] Not a replacementSizer.

## 4. Calculator

\[
W=P\,bytes_{weight},\quad KV_{resident}=B\,KV_{request}
\]
\[
Memory_{usable}=N(HBM(1-h)-Reserve)
\]

140GBweights=130.38516GiB. Usable224GiB. Batch16KV32fits;Batch64KV128plusweights258.38516doesnot.

Readmultiplierr separates residency/traffic:
\[
Bytes_{step}=W+B\,KV_{request}r,\quad FLOPs_{step,toy}=2PB
\]
\[
t_{HBM}=Bytes_{step}/(N\,BW_{HBM}\eta_{HBM})
\]
\[
t_{compute}=FLOPs_{step,toy}/(N\,Peak_{Dense}\eta_{compute})
\]
\[
t_{step,floor}=\max(t_{HBM},t_{compute})+t_{comm,no-overlap}
\]

Batch16traffic174.359738GB/effective8.4TB/s=20.757112ms.2.24TFLOPs/1000TFLOP/s=2.24ms. Add2mscommunication→22.757112ms.
\[
TPS_{system,upper}=B/t_{step,floor},\quad TPS_{request,upper}=1/t_{step,floor}
\]

2PB approximates dense linear work. Extraattention,activations,quantization,cache,KVlayouts/replication and realsync are omitted. Reading all declared weights/KV and ideal sharding are conditions,not universal implementation traffic.

\[
AI=FLOPs/Bytes,\quad ridge=EffectiveCompute/EffectiveHBM
\]

AI12.8470FLOPs/byte,ridge119.0476,in the assumedHBM-bound region. Curve is hypothetical;dot includescommunication and requiresmemoryfit. Scatter retains feasiblebatches,not a measuredParetofrontier.

## 5. Selection boundaries

| Enterprise workload | Resource screening | Does not replace |
|---|---|---|
|Customer chat|Decodeconcurrency,KV/batch bounds|Firstresponse,tails,answerquality|
|EnterpriseRAG|Long-contextKV decodecapacity|Prefill,retrieval,rerank,networkTTFT|
|CodingCopilot|Low-batchrequest versus high-batchsystem capacity|Correctness,deadlines,acceptance|
|Offlinebatch|Memory-feasible throughput candidates|Completionwindow,retries,actualunitcost|

| Candidate | Potential target | Check |
|---|---|---|
|Largerbatch|Systemthroughput/reuse|KV,requestTPOT,queues/memory|
|Quantization|Weights/residency/traffic|Precision,metadata,quality/conversion|
|TP/PP|Placement/parallelcapacity|Replication,balance,fabric/bubbles|
|DPreplica|Independentrequestcapacity|Fullweights,routing/cache,domains|
|PD|Roleisolation/configuration|Duplicateweights,KVtransfer,P:D,goodput/GPU|

No universally bestbatch or peak-derivedcost. Choose on actual lengths,quality,SLO/goodput/TCO.

## 6. Checklist,sources and radar

- [ ] Actual denseprecision/non-sparsepeak,not marketingSparsefigures.
- [ ] Per-rankweights,KV,activations,runtime/pools/headroom.
- [ ] Actualreadtraffic,replication/reuse,not logicalsizes alone.
- [ ] Tokens/step,topology,overlap/queues match assumptions.
- [ ] Keepmemory-infeasibleN/A;ceilings are not purchasedthroughput.
- [ ] JointlyvalidateTTFT/TPOT/E2EL,goodput/realcost.

Radar: integrates verified capacity/scheduling/precision boundaries into learning,without new measuredGPU/model claims.

[S1: Metrics](https://docs.vllm.ai/en/v0.30.0/design/metrics/) · [S2: H200/sparsityfootnote](https://www.nvidia.com/en-us/data-center/h200/) · [S3: Academy](https://github.com/turbo998/ai-infra-research/blob/main/docs/h5-academy/academy-math.cjs) · [S4: Optimization](https://docs.vllm.ai/en/stable/configuration/optimization/).

[Examples](../evidence/examples.json) · [Reproduction](../evidence/README.md).

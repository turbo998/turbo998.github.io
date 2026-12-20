# Enterprise PD FAQ: 2.5 GiB KV needs at least 76.70 ms on an assumed 400G link

[中文](enterprise-pd-transfer-budget-faq.md) | **English** · [Interactive H5](../enterprise-pd-transfer-budget.html?lang=en) · [GPU capacity contract](enterprise-tps-kv-capacity-contract-faq.en.md)

> Reviewed 2026-12-20. Charts and transfer examples are **synthetic**, `independently_reproduced=false`. Public documentation establishes component roles, not hardware measurements or gains for this example.

## Executive Summary

| Default teaching conditions | Result | Interpretation |
|---|---|---|
| GQA: 80 layers × 8 KV heads × dimension 128 × BF16; 8,192 input tokens | **2.5 GiB KV/request** | Excludes layout conversion, replication and extra state |
| One-way 100G; 70% payload efficiency | **306.78 ms** serialization floor | Already exceeds assumed 100 ms transfer budget |
| One-way 400G; same efficiency | **76.70 ms** serialization floor | Necessary condition passes; P99 compliance is not established |
| 2 QPS sharing one port | **5.369 GB/s**, **15.34%** mean load | Average spare capacity does not prevent incast tails |

## Q1: Why not make PD the default faster, cheaper option?

Prefill is often compute-bound; low-concurrency decode is often HBM-bandwidth-bound. Large decode batches, long-context KV scans and MoE communication can change the bottleneck. Colocation can suffer prefill interference, but **continuous batching + chunked prefill** is the required baseline.

PD isolates interference and permits separate P/D topology, hardware and ratios. It also adds duplicate resident models, cross-node KV traffic, lifecycle coordination and low-load fragmentation. vLLM stable documentation positions PD for separate TTFT/ITL tuning and tail control, not automatic throughput improvement.[S1]

Select on **goodput/GPU and full cost under identical quality/SLOs**, not a fixed GPU-count threshold or a vendor speedup on another model.

```mermaid
flowchart LR
  G["AI gateway: identity / admission / routing"] --> P["Prefill pool: compute and input capacity"]
  P --> N["GPU ↔ NIC: verify topology and GPUDirect"]
  N --> F["IB / RoCEv2: one-way KV data plane"]
  F --> D["Decode pool: KV readiness and output capacity"]
  D --> R["User streaming output"]
  C["Orchestration control plane: versions / cancellation / timeout / scaling"] -.-> P
  C -.-> D
```

## Q2: How do KV bandwidth calculations work?

\[
V=I\times2L H_{kv}d_{head}b_{kv}
\]

Default KV/token is \(2×80×8×128×2=327680\) bytes. 8,192 tokens produce 2,684,354,560 bytes = **2.5 GiB**.

\[
B_{eff}=R_{Gb/s}\times10^9/8\times\eta,\quad
t_{serialize}=V/B_{eff},\quad \rho=\lambda V/B_{eff}
\]

400 Gb/s is **50 GB/s nominal one-way bandwidth**; multiplying by 0.7 yields 35 GB/s. Do not confuse Gb/s with GB/s, GiB with decimal GB, or sum full-duplex send/receive rates.

| One-way link | Assumed effective GB/s | Serialization floor for 2.5 GiB |
|---|---:|---:|
| 100G | 8.75 | 306.78 ms |
| 200G | 17.50 | 153.39 ms |
| 400G | 35.00 | 76.70 ms |
| 800G | 70.00 | 38.35 ms |

These are formula coordinates, **not NIC benchmarks**. Do not assume linear multi-rail scaling. Use actual source GPU-NIC, destination NIC-GPU, shared paths and aggregatable-port bottlenecks.

## Q3: How does transfer fit the user's TTFT budget?

\[
TTFT_{PD}=T_{gateway}+T_{queue,P}+T_{prefill}
+T_{handoff,critical}+T_{queue,D}+T_{first,decode}
\]

This is a **non-overlapped teaching path**. Real streaming transfers may overlap prefill; measure the critical path without double-counting. `budget` is the time left for transfer after other stages.

For a 100 ms serialization budget and 70% efficiency:

\[
R_{min}=\frac{V}{0.1s}\times\frac8{\eta10^9}=306.78Gb/s
\]

Registration, handshake, destination waits, queues and congestion remain excluded. Mean \(\rho<1\) is only a necessary stability condition. Validate **P99 transfer and joint request SLOs** under contention; do not add marginal P99s.

## Q4: How much can prefix caching or MLA reduce transfer?

Only compatible, authorized KV actually resident at the destination decode node avoids transfer. H5 `hit` means **destination matching-KV residency**, not global prefix-hit ratio. Match version, tokenizer, template, precision, layout and tenant boundary.

A compressed, absorbed MLA teaching layout uses \(L(c_{latent}+d_{rope})b_{kv}\), not a universal implementation formula. TP/PP changes can require rearrangement, replication and extra bytes. High hits do not remove consistency, reclamation or recovery costs.

## Q5: Are Mooncake, Dynamo, vLLM and SGLang same-layer alternatives?

| Component | Responsibility | Production boundary |
|---|---|---|
| vLLM / SGLang | Model execution, batching, KV layouts and connectors | Pin versions and verify PD × quantization × speculation × LoRA × multimodal combinations; isolated support does not imply arbitrary composition |
| NVIDIA Dynamo | Distributed orchestration, KV-aware routing and SLA planner | v1.8.0 documents the vLLM/NIXL path; test cancellation, migration and failure domains |
| Mooncake Transfer Engine | KV/data movement across supported paths | Verify NIC/GPU affinity, effective bandwidth, recovery and isolation |
| Mooncake Store | Distributed cache pooling and shared objects | Verify cache keys, consistency, authorization and reclamation; it is not a model execution engine |

Sources: [S1–S4]. This separates roles, not universal performance rankings.

## Q6: How do scale-up, IB/RoCEv2 and `algbw/busbw` relate?

**NVLink/NVSwitch scale-up domains** preferably carry frequent TP interactions; intra-node/rack reachability and bandwidth depend on product/configuration. **IB/RoCEv2 scale-out domains** carry cross-node EP, PP, KV and storage. Protocol names alone cannot establish latency.

Traditional RoCEv2 operations emphasize ECN marking/DCQCN proactive congestion control, PFC fallback and watchdogs. “Lossless” does not mean arbitrary traffic never queues. Rail-optimized designs preserve GPU/NIC/rail affinity; fat-tree/Clos bisection bandwidth, oversubscription and path selection determine contention. Validate whether GPUDirect RDMA avoids host staging on actual PCIe/NUMA/IOMMU and permission paths.

For an ideal Ring All-Reduce normalization, `algbw = tensor_bytes / elapsed`, `busbw = algbw × 2(n−1)/n`. **`busbw` is a normalized collective metric, not measured per-port line rate or a replacement for point-to-point KV bandwidth.** No low-level implementation is discussed.

## Daily capability radar: architectural changes, not copied speedup percentages

Mooncake README records **Infire integration on 2026-12-11**. Cloudflare positions Infire as a reference implementation and describes distinct P/D parallel topologies and private-network boundaries.[S4–S5] Do not apply percentages from another vendor model/version to this example.

SGLang live documentation describes `prefill_complete`: allocate destination decode KV after prefill finishes, reducing early slot holding while extending prefill KV residency and reducing chunked-prefill/transfer overlap.[S2] **The release version was not pinned in this round**. Check fixed images, limitations and matching policies on both sides; do not announce general production readiness.

## Production checklist

- [ ] Establish an identical-workload colocated baseline; compare P99 TTFT/TPOT and goodput/GPU.
- [ ] Record one-way ports, actual KV bytes, contention, rails and GPU-NIC topology.
- [ ] Observe ECN/PFC, incast, destination waits, tails and fallback behavior.
- [ ] Validate KV lifecycle, version/layout compatibility, authorization, cancellation, timeouts and recovery.
- [ ] Record overlap timing and joint request SLOs; do not enable PD merely above a GPU-count threshold.

## Evidence and reproduction

- [S1: vLLM stable PD](https://docs.vllm.ai/en/stable/features/disagg_prefill/): experimental; examples referenced v0.35.0 when checked.
- [S2: SGLang PD](https://docs.sglang.io/docs/advanced_features/pd_disaggregation): live documentation; new policy release not pinned.
- [S3: Dynamo v1.8.0 integration](https://docs.nvidia.com/dynamo/v1.8.0/knowledge-base/modular-components/backends/v-llm/overview).
- [S4: Mooncake](https://github.com/kvcache-ai/Mooncake) · [S5: Cloudflare Infire](https://blog.cloudflare.com/open-sourcing-infire/).

Formulas/charts are original. [Default examples](../evidence/examples.json) · [Source boundaries](../evidence/sources.json) · [Reproduction](../evidence/README.md).

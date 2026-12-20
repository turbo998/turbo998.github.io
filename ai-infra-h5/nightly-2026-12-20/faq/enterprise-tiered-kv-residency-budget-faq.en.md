# Enterprise tiered-KV FAQ: L2 host hits do not imply cross-instance cache sharing

[中文](enterprise-tiered-kv-residency-budget-faq.md) | **English** · [Interactive H5](../enterprise-tiered-kv-residency-budget.html?lang=en)

> Reviewed 2026-12-21. Original **synthetic** prefix-restoration model, `independently_reproduced=false`. Hit rates, bandwidths, overheads and copies are assumptions, not system records.

## 1. Executive Summary

| Finding | Default example | Consequence |
|---|---|---|
| SGLang L1/L2 are instance-private | Two instances on one node do not automatically share L2 | Enlarging host pools is not shared-cache growth |
| L3 hits still need restoration | 1.25GiB prefix,8GB/s remote,32GB/s host→GPU →216.72ms | Include host space and critical-path restoration |
| Hit rate is not speedup | Exclusive20%GPU/30%host/30%remote/20%miss →180.80ms mean prefix time | Not full-request TTFT or P99 |
| Storage includes copies | 64prefixes×1.25GiB×2copies=160GiB | Excludes metadata,fragmentation,write amplification and pools |

## 2. Q&A: sharing and hit scopes

**How do L1/L2/L3 differ?** SGLang documents instance-private GPU L1 and host L2. L3 shares across instances only with suitable backend/namespace configuration. Default file storage can remain node-local.[S1]

**Is a remote hit always faster?** No. Include remote I/O,networking,host staging,host→GPU restoration and overhead. Deliberately bypass slower restoration; a hit is not free prefill.

**Can three hit rates be added?** Only exclusive categories from one request set. Conditional rates,different windows and global instance statistics cannot be mixed. H5 rejects sums above one instead of silently normalizing.

## 3. Architecture: capacity and restore path

```mermaid
flowchart LR
  R["Prefix / version / tenant"] --> G["L1: instance GPU"]
  G --> H["L2: instance host"]
  H --> S["L3: shared backend/namespace"]
  S --> X["Remote→host staging→GPU restore"]
  H --> X
  X --> P["Remaining prefill / decode"]
  S --> C["Miss/slow restore: explicit recompute"]
  C --> P
```

Mooncake provides distributed cache pooling and transfer components.[S2] Dynamo v1.8.0 documents host-prefix-aware routing,showing that routing can consider residency beyond GPU. It does not prove uniform performance across all backends/engines.[S3]

Historical v0.8.1 KVBM illustrates runtime connectors,block management and NIXL layers. **It does not establish identical v1.8.0 features or universal compatibility.**[S4]

## 4. Calculator: restore,recompute and storage

\[
V=prefixTokens\times bytes_{KV/token}
\]
\[
T_{host}=L_{host}+V/B_{host},\quad
T_{remote}=L_{remote}+V/B_{remote}+T_{host}
\]
\[
T_{recompute,toy}=prefixTokens/Q_{prefill}
\]

4096tokens×327680bytes=1,342,177,280bytes=1.25GiB. Host2ms+32GB/s gives43.94304ms. Remote5ms+8GB/s plus host restoration gives216.7152ms. Assumed8000inputTPS recomputes in512ms.

With GPU lookup1ms and exclusive fractions.2/.3/.3/miss.2:
\[
E[T]=.2×1+.3×43.94304+.3×216.7152+.2×512=180.797472ms
\]

Prefix processing only; excludes remaining input,attention nonlinearity,queues,shared networking,writes and decode. Mean is not P99.

“Bypass slow restore” explicitly selects the smaller restore/recompute time for remote-hit requests. Critical remote bandwidth:
\[
B_{remote,min}=\frac{V}{T_{recompute}-L_{remote}-T_{host}}
\]

Default2.8985GB/s. A non-positive denominator means no finite crossing,not zero. Remote reads \(\lambda h_{remote}V\) default.8053GB/s; **writes and replication traffic are excluded**.

Logical storage \(UniquePrefixes×V×Copies\) defaults160GiB. This is not total host/HBM procurement: add staging,private L2 copies,alignment,metadata,fragmentation and recovery headroom.

## 5. Selection/TCO matrix

| Candidate | Suitable for | Costs/boundaries |
|---|---|---|
|Private GPU/host|Strong locality,cheap restoration|HBM/host occupancy and instance duplication;not shared|
|Mooncake/shared L3|Compatible authorized prefixes across instances|Fabric,store,copies,reclamation,staging and isolation|
|Local file L3|Node-local persistence/reuse|Node scope and local I/O;not cluster sharing|
|Explicit recomputation|Slow,unauthorized or incompatible remote cache|Prefill compute,TTFT and GPU occupancy|

Include added memory/storage/network,operations and writes before comparing saved **compliant prefill work**. No cost-reduction percentage is claimed without real prices/workloads.

## 6. Checklist,sources and radar

- [ ] Use exclusive hit categories,consistent windows and actual resident nodes.
- [ ] Match versions,templates,tokenizers,precision,layouts,tenant authorization and namespaces.
- [ ] Reserve host staging for L3;measure restore critical paths/P99.
- [ ] Include writes,copies,failures,reclamation and stampedes.
- [ ] Make bypass explicit;validate user SLOs/useful-output economics.

Radar: verified **Dynamo v1.8.0** host-prefix-aware routing and SGLang sharing scopes. Release speedup percentages are not calculator coefficients.

[S1: HiCache](https://docs.sglang.io/docs/advanced_features/hicache_best_practices.md) · [S2: Mooncake](https://kvcache-ai.github.io/Mooncake/) · [S3: Dynamo1.8.0](https://docs.nvidia.com/dynamo/reference/releases/v1-8-0) · [S4: Historical KVBM](https://docs.nvidia.com/dynamo/v-0-8-1/components/kvbm/architecture).

[Examples](../evidence/examples.json) · [Reproduction](../evidence/README.md).

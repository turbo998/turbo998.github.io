# Enterprise inference capacity FAQ: 1,024 system TPS is not 1,024 TPS per request

[中文](enterprise-tps-kv-capacity-contract-faq.md) | **English** · [Interactive H5](../enterprise-tps-kv-capacity-contract.html?lang=en) · [PD network budget](enterprise-pd-transfer-budget-faq.en.md) · [Cost break-even](enterprise-paygo-reserved-goodput-cost-faq.en.md)

> Reviewed 2026-12-20. Original architecture decisions and **synthetic teaching examples**, `independently_reproduced=false`. No hardware model performance was measured. GPU, bandwidth and throughput figures are explicit assumptions, not vendor commitments.

## Executive Summary: three ideas in three minutes

| Finding | Default example | Architectural consequence |
|---|---|---|
| Separate request speed from system throughput | 40 ms TPOT → 25 decode tokens/s per request; system output is 1,024 tokens/s | Never present system TPS as user generation speed |
| Separate input and output TPM | 2 QPS × 8,192 input × 60 = **983,040 input TPM**; 2 × 512 × 60 = **61,440 output TPM** | Check both prefill and decode service capacity |
| Fitting does not establish performance | 3 replicas × at least 4 memory cards = **conditional floor of 12 GPUs** | Validate TP/PP topology, KV replication, SLOs and failure headroom |

## Q1: How do TTFT, TPOT, ITL, E2EL and goodput differ?

Fix one request boundary: gateway receipt to first token is user TTFT; receipt to last token is user E2EL. Engine timing may omit gateway/network waits and cannot simply be combined with client timing.

For output length \(O>1\):

\[
TPOT=\frac{E2EL-TTFT}{O-1},\qquad E2EL=TTFT+(O-1)TPOT
\]

Steady per-request decode rate is approximately \(1/TPOT\), not the prefill-inclusive \(O/E2EL\). For \(O=1\), TPOT is mathematically **N/A**; do not divide by zero or insert zero to manufacture a speed result.

ITL measures gaps between streamed output events; speculative decoding can bundle several tokens in one event. Event ITL and request TPOT use different weighting, so **P99 ITL ≠ P99 TPOT**. vLLM v0.30.0 Prometheus histograms record zero TPOT for at-most-one-token requests, whereas benchmarks exclude them. State the chosen convention.[S1]

Goodput counts completed requests or output tokens that **jointly satisfy quality, error criteria and TTFT/TPOT/E2EL SLOs** in one window. Independent P99 metrics do not establish the request passing fraction. Adding marginal P99s does not produce E2EL P99.

## Q2: What must stay separate when converting QPS to TPM/TPS?

\[
TPS_{out}=\lambda E[O],\quad TPM_{out}=60\lambda E[O],\quad TPM_{in}=60\lambda E[I]
\]

These express stable business **demand**. Observe throughput using counter increments over the same elapsed window, accounting for resets, failures, cancellation, retries and cache definitions. Input tokens, physical prefill work and billed tokens can differ.

```mermaid
flowchart LR
  A["Business QPS and length distribution"] --> B["Separate input/output TPS"]
  B --> C["Same-workload replica service curves"]
  C --> D["Little's Law mean in-flight requests"]
  D --> E["Weights + KV + reserve"]
  E --> F["Topology and P99 / goodput validation"]
```

## Q3: How do the three constraints work?

**Memory capacity.** Use GiB: \(1GiB=2^{30}\) bytes. Weights \(W=P_{total}b_w/2^{30}\). For MHA/GQA:

\[
KV/token=2L H_{kv}d_{head}b_{kv}
\]

MHA uses all KV heads; GQA uses grouped KV heads. A compressed, absorbed MLA teaching layout uses \(L(c_{latent}+d_{rope})b_{kv}\). This is not universal: verify storage layout, replication and extra state.

For conservative context \(I+O\) and rounded per-replica concurrency \(B\), \(K=B(I+O)(KV/token)/2^{30}\). With per-card capacity \(H\), runtime reserve \(R\) and safety fraction \(h\):

\[
N_{memory}\ge\left\lceil\frac{W+K}{H(1-h)-R}\right\rceil
\]

This is a **necessary condition under ideal balanced sharding**, not a `TP=N` recommendation. Add KV-head replication, uneven PP layers, quantization scales, fragmentation, graph pools and activations in per-rank validation. Effective weight bytes should include quantization metadata.

**Dense weight-read bandwidth.** Assuming each step reads all stated dense weights with ideal parallelism and no cache reuse:

\[
TPOT_{weight,floor}=\frac{P b_w}{N B_{HBM}\eta}
\]

70B, 2 bytes, 4 GPUs, 3 TB/s/GPU and efficiency 0.65 yield **17.95 ms**. This excludes KV scans, compute and communication and is not measured TPOT. **Reading all MoE weights is not a necessary MoE latency floor.**

**Throughput and compute utilization.** Let \(Q_p,Q_d\) be sustained per-replica input/output TPS calibrated on the **same configuration, lengths, batching and mixed workload**. Do not combine isolated prefill/decode peaks:

\[
N_{replica}\ge\max\left(
\left\lceil\frac{\lambda I}{uQ_p}\right\rceil,
\left\lceil\frac{\lambda O}{uQ_d}\right\rceil
\right)
\]

H5 values \(Q_p=8000,Q_d=900,u=0.7\) are assumed calibration contracts, not GPU measurements. Joint service curves, compute saturation and P99 checks remain necessary; two scalars cannot finalize procurement.

## Q4: How is the default 12-GPU floor reproduced?

Assume TTFT 0.8 s, TPOT 40 ms and 512 output tokens. E2EL = 0.8 + 511 × 0.04 = **21.24 s**. Little's Law gives \(L=\lambda E[T]=42.48\) in-flight requests; three balanced replicas round to **15** per replica.

80 layers, 8 KV heads, dimension 128 and BF16 KV give 327,680 bytes/token. Conservative context 8,704 gives **39.84375 GiB** KV/replica. 70B BF16 weights occupy **130.38516 GiB**.

80 GiB/card, 12 GiB runtime reserve and 15% safety leave \(80×0.85-12=56GiB\) for weights/KV. \(\lceil(130.38516+39.84375)/56\rceil=4\); three replicas yield a **conditional floor of 12 GPUs**.

Little's Law requires a stable system. The example includes queueing in mean TTFT and charges full context to every in-flight request, a conservative teaching assumption. Do not substitute P99 for the mean or infer burst peaks from averages.

## Selection matrix

| Target | Capacity scope | Parallel candidates and boundaries |
|---|---|---|
| Dense 70B / 405B | Total weights + actual KV + runtime | Prefer low-latency scale-up TP; evaluate PP across domains; add DP for throughput |
| MoE 671B | Memory uses total, not per-token active parameters | Attention DP + EP is a candidate; calibrate expert skew, All-to-All and KV layouts |
| Speculative decoding | Draft/verification overhead and actual acceptance | May improve low-concurrency TPOT; does not automatically reduce high-load GPU needs |
| Prefix caching / FP8 / INT4 | Reused work and actual quantization layouts | Global cache hits are not direct decode-memory/network savings; validate quality |

## Production checklist

- [ ] Fix gateway/engine boundaries; report P50/P90/P99 and single-token conventions.
- [ ] Calibrate joint \(Q_p,Q_d\) on one workload; test bursts, queues, failures and retries.
- [ ] Inspect per-rank memory, KV replication, TP/PP/DP/EP topology and HA headroom.
- [ ] Jointly validate user experience, goodput and cost; do not turn teaching floors into purchase commitments.

## Evidence and reproduction

[S1: vLLM v0.30.0 Metrics](https://docs.vllm.ai/en/v0.30.0/design/metrics/). Formulas/examples are original. See [sources.json](../evidence/sources.json), [default inputs and outputs](../evidence/examples.json), and [lab maintenance](../evidence/README.md).

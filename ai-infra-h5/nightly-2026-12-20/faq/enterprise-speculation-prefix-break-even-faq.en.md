# Enterprise speculation/prefix FAQ: 80% conditional acceptance is not 80% faster decode

[中文](enterprise-speculation-prefix-break-even-faq.md) | **English** · [Interactive H5](../enterprise-speculation-prefix-break-even.html?lang=en)

> Night research, 2026-12-20. Original **synthetic** model, `independently_reproduced=false`. No model execution or vendor speedup coefficients.

## 1. Executive Summary

| Finding | Default calculation | Decision |
|---|---|---|
| Acceptance is not speedup | Conditional probability 0.8 and four drafts → 3.3616 expected tokens/round | Include drafting and verification |
| Low-QPS TPOT is not high-QPS goodput | 67 ms/round ÷ 3.3616 = 19.93 ms/token | 2.007× is synthetic, not measured |
| Prefix changes prefill, not automatically decode | Reuse4096/8192 tokens → assumed prefill1024→512 ms | Do not multiply phase speedups |

## 2. Q&A: acceptance and cache scope

**Can accepted/proposed directly populate a?** No. Here \(a\) is IID acceptance at each position conditional on all preceding drafts passing. A server aggregate ratio does not establish independence. Collect **per-round acceptance lengths** and directly average emitted tokens and round cost.

**Are longer drafts always faster?** No. More possible output also adds draft, verification, KV and scheduling costs. Target compute may saturate at high QPS. Equal acceptance at low/high QPS does not imply equal verification cost.

**Does prefix reuse mean free input?** No. Reuse requires full contiguous compatible blocks with version/template/tenant authorization. Lookup, residency and eviction still cost resources. Global cache hit rate is not destination PD decode KV residency.

## 3. Architecture: optimize phases, not multiplied ratios

```mermaid
flowchart LR
  P["Prompt / template / tenant"] --> C["Full-prefix block reuse"]
  C --> F["Remaining prefill"]
  F --> D["Draft k tokens"]
  D --> V["Target verification"]
  V --> A["Accepted prefix + correction/bonus"]
  A --> U["User TTFT / TPOT / E2EL"]
```

Prefix primarily changes TTFT/input capacity; speculation changes decode. Recompute E2EL by phase instead of multiplying prefix/decode ratios. Fix sampling, quality, constrained output and stopping criteria.

## 4. Calculator: round cost to TPOT

The ideal model always emits one correction/bonus token and excludes EOS, final-round truncation and variable draft lengths:

\[
E[tokens/round]=1+a+a^2+\cdots+a^k,\quad
TPOT_{toy}=(kT_{draft}+T_{verify})/E
\]

With \(k=4,a=0.8,T_{draft}=3ms,T_{verify}=55ms\), E=3.3616 and round cost67 ms, TPOT=19.930985 ms. A40 ms baseline yields2.006925× synthetic speedup.

At a=0, E=1 and TPOT67 ms is slower than baseline. At a=1, E=5 and TPOT13.4 ms. **Fixed verification cost applies only to this acceptance sweep; it does not predict real performance when k changes.**

Simplified full-attention prefix:
\[
I_{reuse}=\lfloor I_{match}/block\rfloor block,\quad T_{prefill,toy}=(I-I_{reuse})/Q_p
\]

Block16, matching4096, input8192 and assumed8000 inputTPS yield512 ms. Long-context attention nonlinearity, cache reading and layouts are omitted; this is not engine TTFT prediction.

## 5. Selection matrix

| Option | Primary target | Enterprise validation |
|---|---|---|
| Native MTP / EAGLE / draft | Low/medium-QPS TPOT | Model/method support, acceptance lengths, quality, draft memory and verification |
| N-gram / suffix | Repeated output and lightweight drafts | Match rate, no-match overhead and task distribution |
| Prefix caching | Shared long prompts and multi-turn prefill | Identical contiguous tokens, block alignment, tenant authorization and eviction |
| Non-speculative baseline | High load or unstable gains | Identical-quality/traffic goodput per GPU; do not automatically disable existing caching |

vLLM documents methods and request acceptance metrics, but `metrics.speculative_decoding` is experimental and single-sequence only. Multi-sequence aggregates cannot be attributed to one request.[S1–S3]

## 6. Checklist, sources and radar

- [ ] Compare speculation/baseline at identical model/sampling/quality across low/high QPS.
- [ ] Retain proposed/verified/accepted counts and actual output; aggregate ratios are not IID.
- [ ] Inspect draft/KV/verification memory, prefix lifecycle and PD destination residency.
- [ ] Recompute E2EL by phase; replace geometric assumptions with actual acceptance-length distributions.

Radar: request-acceptance documentation is dated **2026-11-13**, enabling selection using length distributions rather than one aggregate percentage. This reviews documentation/experimental capability, not a new measured speedup.

[S1: Speculation](https://docs.vllm.ai/en/stable/features/speculative_decoding/) · [S2: Acceptance metrics](https://docs.vllm.ai/en/stable/features/speculative_decoding/acceptance_metrics/) · [S3: Prefix caching](https://docs.vllm.ai/en/stable/features/automatic_prefix_caching/).

[Examples](../evidence/examples.json) · [Sources](../evidence/sources.json) · [Build/checks](../evidence/README.md).

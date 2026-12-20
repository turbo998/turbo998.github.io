# Enterprise joint-SLO FAQ: identical TTFT/TPOT marginals can yield different goodput

[中文](enterprise-joint-slo-goodput-faq.md) | **English** · [Interactive H5](../enterprise-joint-slo-goodput.html?lang=en)

> 2026-12-20.20 original deterministic **synthetic** requests, `independently_reproduced=false`. Definition exercise, not a model benchmark or production confidence evidence.

## 1. Executive Summary

Aligned pairing passes **9/20** jointly; reversed pairing passes **4/20**. Both retain TTFT P99=1.44s and TPOT P99=58ms. **Identical marginals do not establish identical joint request experience.**

At assumed2QPS, aligned request goodput is0.9requests/s and token goodput **268.8outputtokens/s**. Total demand640TPS×45%=288 is wrong: compliant requests have a different length distribution.

## 2. Q&A: joint metrics

**Why retain request records if P99s pass?** The worst requests may differ across metrics; quality, errors, timeouts and lengths further change the passing set. Evaluate one joint predicate on each request.

**Can TTFT/TPOT/E2EL P99s be added?** No. E2EL depends on paired phase timing and request length. Marginal quantiles lose those associations.

**Do20rows establish production P99?** No. Nearest-rank illustrates the definition; P99 is the maximum here. Production needs sufficient samples, warm-up, open-loop arrivals, timeout treatment and uncertainty reporting.

## 3. Architecture: one experience record per request

```mermaid
flowchart LR
  A["Gateway/client request ID"] --> B["TTFT/TPOT/E2EL/output length"]
  B --> C["Quality and errors/timeouts"]
  C --> D["Joint SLO predicate"]
  D --> E["Request goodput"]
  D --> F["Actual output-token goodput"]
```

Engine/user TTFT boundaries differ; stream-event ITL and request TPOT differ.[S1] Retain original timing boundaries, lengths, success/errors and quality, stratifying by task rather than blending voice, code completion and batch workloads into a “universal SLA.”

## 4. Reproducible synthetic calculations

For i=0…19:

- TTFT=(30+6i)/100seconds.
- TPOT=20+2i milliseconds; reversed20+2(19−i).
- Output=128×(1+i mod4).
- E2EL=TTFT+(O−1)TPOT/1000.
- i=7 fails quality; i=0,13 fail request success.

Default checks: TTFT≤1s, TPOT≤45ms, E2EL≤20s, quality and success.

\[
Goodput_{req}=\lambda\frac{\#good}{20},\quad
Goodput_{token}=\lambda\frac{\sum_{good}O_i}{20}
\]

Thresholds are **teaching business targets, not vendor SLAs**. Failed-row output lengths represent service demand, not delivered tokens. `outputTPS` means total demand here, not observed successful throughput.

## 5. Scenario matrix

| Workload | Stratify and observe | Avoid |
|---|---|---|
| Real-time voice | First response, continuity, quality and interactive end-to-end timing | Mean TTFT alone |
| Code completion | Deadline, correctness and accepted suggestions | System TPS alone |
| Chat/reasoning | Input/output length, first token and total wait | Blending short replies and long reasoning P99 |
| Batch | Completion window, retries and compliant unit cost | Imposing online low-latency SLOs |

## 6. Checklist and evidence

- [ ] Fix client/gateway/engine boundaries and request IDs.
- [ ] Jointly check quality, errors and business SLOs; do not multiply marginal pass rates.
- [ ] Separate request/token goodput; compare costs using actual compliant output.
- [ ] Report samples, warm-up, open/closed-loop arrivals, timeouts, percentile method and uncertainty.

[S1: vLLM v0.30.0 metrics](https://docs.vllm.ai/en/v0.30.0/design/metrics/) supports metric definitions, not the synthetic coordinates.

[20 default records](../evidence/examples.json) · [Build/checks](../evidence/README.md). This deepens validation methodology without claiming a new product release.

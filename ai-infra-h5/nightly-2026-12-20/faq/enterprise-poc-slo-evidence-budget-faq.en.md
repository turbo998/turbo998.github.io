# Enterprise POC FAQ: 3000 hypothetical zero-violation samples do not prove 99.99% production availability

[中文](enterprise-poc-slo-evidence-budget-faq.md) | **English** · [Interactive H5](../enterprise-poc-slo-evidence-budget.html?lang=en) · [Joint SLOs](enterprise-joint-slo-goodput-faq.en.md)

> 2026-12-21. **Synthetic** zero-violation IID binomial teaching, `independently_reproduced=false`. No model/GPU/cloud measurements. Sample counts are inputs, not requests actually tested this shift.

## 1. Executive Summary

Procurement cannot rely solely on zero reported POC errors or one attractive P99. First fix per-request quality, TTFT, TPOT, E2EL and error predicates; then design sample, load and failure evidence.

**Conditional** zero-violation IID plans at 95% one-sided confidence coverage:

| Target joint-request pass rate | Minimum hypothetical zero-violation samples | 10QPS collection plan |
|---|---:|---:|
|99%|299|29.9s|
|99.9%|2995|299.5s|
|99.99%|29956|2995.6s|

3000 samples yield a one-sided lower bound about 99.90019%, not 99.99%. No samples means N/A. This is analytical planning, **not measured P99, availability or future-success probability**.

## 2. Q&A: statistics and platform acceptance

**Q1: Does confidence mean a 95% probability the platform passes?** That is not the frequentist interpretation. Under the design/IID assumptions, the procedure has specified coverage; do not assign that probability to the unknown true parameter.

**Q2: Does this prove P99 TTFT?** It bounds pass events at predetermined thresholds. Actual quantile estimation needs real distributions, sufficient tails and workloads. Analytical curves do not produce measured P99.

**Q3: Is request passing monthly availability?** No. Time denominators, outages, failure domains, recovery and business impacts differ. A short POC does not cover a month, changes, regions or disaster recovery.

## 3. Enterprise acceptance architecture

```mermaid
flowchart LR
  S["Business cases / fixed SLO"] --> L["Stratified open-loop load"]
  L --> P["Full platform: gateway/model/tools"]
  P --> T["Paired traces / quality / all outcomes"]
  T --> E["Statistical evidence / capacity gates"]
  E --> F["Failures/recovery / HA / costs"]
```

Model TTFT is one platform span. Tools, retries, cancellations and application-hidden model rounds affect the user. Separate model/version/region/business strata; one favorable run does not generalize to all configurations.

## 4. Hand calculation: exact one-sided zero-violation bound

For true violation probability p, all n IID requests having zero violations has probability `(1-p)^n`. Let α=1−confidence:

\[
(1-p_{upper})^n=\alpha,\quad p_{upper}=1-\alpha^{1/n}
\]
\[
Pass_{lower}=\alpha^{1/n},\quad
n_{required}=\lceil\ln\alpha/\ln TargetPass\rceil
\]

Defaults α=.05 and n=3000 yield `Pass_lower≈.9990019203`, upper violation bound about 0.09980797%. A 99.9% target needs 2995 samples; one fewer does not meet the bound.[S1]

This is the **one-sided zero-violation special case**, not α/2 from a two-sided interval or a general test-power/detectable-difference sample formula. Nonzero failures require full intervals and are explicitly rejected by this calculator.

`n_required/QPS` plans fixed open-loop collection duration only; warmup, time/calendar coverage, independence and failure scenarios are excluded.

## 5. Acceptance matrix and boundaries

| Evidence | Can establish | Cannot replace |
|---|---|---|
|Hypothetical zero-violation IID plan|Sample budget for fixed request thresholds|Measured GPUs/TPS/P99|
|Actual paired traces|Quality and joint-SLO events|Unverified independence/version generalization|
|Mixed/bursty open-loop loads|Capacity, queues and user tails|Cold start/failure recovery|
|HA/recovery drills|Specific-domain recovery/residual capacity|Annual/monthly availability|
|Actual cost at equal quality|Procurement TCO|GPU-hour or maximum-TPS comparison alone|

Correlated requests, one outage, cache repetition and retries are not automatically independent. Do not selectively omit errors, timeouts, cancellations or missing traces. Repeated best-run selection, optional stopping and model drift need separate statistical designs.

Daily radar connects official request/load validation with NIST exact binomial intervals as enterprise POC gates. No new release or measured performance is claimed.[S1/S2/S3]

## 6. Checklist and sources

- [ ] Predefine quality/SLO thresholds and model/version/region/business strata.
- [ ] Retain all outcomes and warmup/error/timeout/cancellation/missing rules.
- [ ] Validate IID/representativeness; related retries/cache events are not independent.
- [ ] Use full intervals for failures, not zero-failure formulas or small-sample normal approximations.
- [ ] Separate request statistics, GPU capacity, actual costs, HA recovery and monthly SLA.
- [ ] Without measurements, mark not_measured; analytical curves are not benchmarks.

[S1 NIST intervals](https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm) · [S2 Metrics](https://docs.vllm.ai/en/v0.30.0/design/metrics/) · [S3 Load validation](https://docs.vllm.ai/en/stable/benchmarking/cli/).

[Examples](../evidence/examples.json) · [Sources](../evidence/sources.json) · [Reproduction](../evidence/README.en.md).

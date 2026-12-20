# Enterprise cloud/self-hosting FAQ: duty cycle and compliant output set fixed-cost break-even

[中文](enterprise-paygo-reserved-goodput-cost-faq.md) | **English** · [Interactive H5](../enterprise-paygo-reserved-goodput-cost.html?lang=en) · [Capacity contract](enterprise-tps-kv-capacity-contract-faq.en.md) · [PD network budget](enterprise-pd-transfer-budget-faq.en.md)

> Reviewed 2026-12-20. **All prices are synthetic teaching assumptions, not current Azure or GPU quotes.** `independently_reproduced=false`; no hardware capacity for a PTU quantity or self-hosted configuration was validated.

## Executive Summary

| Finding | Calculation | Procurement boundary |
|---|---|---|
| Average demand sets cost; peak demand sets service validation | Busy QPS × duty fraction = average QPS | Average TPM cannot replace peak capacity |
| Fixed costs pay off only at sufficient work volume | \(d^*=F/(3600\lambda_{busy}c)\) | Break-even requires equivalent quality, SLOs and validated capacity |
| Goodput changes useful unit cost | Full cost / actual output tokens from compliant requests | Keep failure, retry and idle costs in the numerator |
| Separate PTU quota, deployed capacity and financial reservation | Deploy first, then buy matching discount coverage | Financial reservations do not guarantee deployable capacity |

## Q1: What do PAYGO, PTU and self-hosting buy?

PAYGO charges billed tokens. PTU deployments allocate processing capacity and charge for deployed time, **including idle time**. Azure Reservations provide financial discounts rather than allocating service capacity. Microsoft requires confirming deployment capacity before buying a reservation matching deployment type, region and scope.[S1–S2]

K8s/AKS + vLLM/SGLang provides model, data and runtime control while adding GPU, networking, storage, platform labor, upgrades, reliability and quality-evaluation responsibilities. Comparing one GPU-hour price against a cloud output-token price is incomplete.

## Q2: Is there a universal PTU-to-TPM or PTU-to-GPU conversion?

**No.** Model, version, input/output length, caching, call rate and deployment type affect capacity. PTUs are not GPU counts, and there is no cross-model universal `TPM/PTU` factor.

Use the provider calculator for candidates, fix model/version/region/deployment type, and validate your own steady and burst workloads. Observe utilization, throughput, HTTP 429 and user SLOs.[S2] This page compares **assumed fixed cost**, not inferred PTU quota.

```mermaid
flowchart LR
  Q["Equivalent quality / governance"] --> P["Peak and burst SLO validation"]
  P --> A["Average demand / duty"]
  A --> C["Full cost: tokens / fixed / operations"]
  C --> G["$/1M compliant output tokens"]
```

## Q3: How is default cost break-even reproduced?

Assume \(I=8192\) input tokens, \(O=512\) output tokens, \(p_{in}=2\$/1M\), \(p_{out}=8\$/1M\):

\[
c=(I p_{in}+O p_{out})/10^6=0.02048\$/request
\]

Busy \(\lambda_{busy}=2QPS\), duty \(d=0.5\), hence mean 1 QPS.

\[
C_{PAYGO}=3600\lambda_{busy}dc=73.728\$/h
\]

Assume fixed capacity \(F=12\$/h\), and 12 self-hosted GPUs × 1.8 \$/GPU-hour + 4 \$/h non-GPU operations = **25.6 \$/h**. All options cover the same always-on time interval; the calculator does not assume free idle suspension.

\[
d^*_{fixed}=12/(3600×2×0.02048)=8.14\%
\]
\[
d^*_{self}=25.6/(3600×2×0.02048)=17.36\%
\]

These are intersections of assumed price curves. **They do not establish that $12/hour capacity serves 2 QPS or that 12 GPUs meet the SLO.** Obtain capacity evidence first. \(d^*>1\) means no crossing in this demand range; zero prices do not create division-by-zero results.

## Q4: Why use compliant output rather than all tokens?

Request goodput jointly requires quality, error criteria, TTFT, TPOT and E2EL compliance. Measure each option's passing fraction on the same workload; several P99 metrics cannot infer it.

\[
Cost/1M_{good,out}=
\frac{full\ cost}{\sum_{\text{compliant requests}}actual\ output\ tokens/10^6}
\]

Defaults assume equal output lengths and the same 0.9 passing fraction. Useful output/hour is \(3600×1×512×0.9=1.65888M\). PAYGO / fixed / self-hosted costs are approximately **44.44 / 7.23 / 15.43 \$/1M compliant output**.

For variable-length requests, “request pass fraction × all output tokens” is incorrect; sum actual compliant outputs. Display **N/A** without useful outputs, not zero cost. Retried, timed-out and billed failed work remains in the numerator.

## Selection matrix

| Option | Prefer when | Validation and trade-offs |
|---|---|---|
| Serverless PAYGO | Low mean utilization, unknown demand, fast pilots | Peak quotas, tails, burst throttling, retry billing and data residency |
| Provisioned / PTU | Sustained stable demand and validated deployment capacity | Idle charges, model/version-dependent capacity, scaling availability and financial coverage |
| K8s/AKS + vLLM/SGLang | Control, compliance boundaries and mature GPU operations | Include networking/storage/platform/labor/HA; validate engine combinations and quality first |
| Fixed baseline + PAYGO overflow | Stable baseline with routable bursts | Equivalent quality/state/governance across stacks; overflow latency and coordinated throttling |

Select AI gateways separately from compute procurement. Choose APIM, LiteLLM, Kong or Higress by existing identity/policy systems, routing/accounting extensibility, support boundaries and operations. The **control plane** configures identity, policy and quota; the **data plane** routes and streams requests with telemetry. Gateways do not erase provider quotas, convert PTU to GPUs or replace engine KV scheduling.

## Daily capability/documentation radar

The Microsoft Foundry production operations page was updated **2026-12-16** and distinguishes quota, deployment, reservations, workload calibration and utilization.[S2] This is **documentation review information, not a new product release or measured performance breakthrough**. Obtain fresh quotes and capacity evidence at procurement.

## Production checklist

- [ ] Fix model/version/region/deployment type; retain dated quotes and capacity evidence.
- [ ] Validate equivalent quality/SLO peak capacity; use average demand only for economics.
- [ ] Include GPU, networking, storage, platform labor, upgrades, HA and idle costs.
- [ ] Count actual compliant outputs and joint request goodput; keep N/A explicit.
- [ ] Validate HTTP 429, retries, overflow routing, state consistency and data residency.

## Evidence and reproduction

- [S1: Foundry PTU billing](https://learn.microsoft.com/azure/ai-foundry/openai/how-to/provisioned-throughput-onboarding).
- [S2: Operate provisioned deployments](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/provisioned-get-started).

[Default inputs/outputs](../evidence/examples.json) · [Source boundaries](../evidence/sources.json) · [Reproduction](../evidence/README.md). No third-party full-text mirroring or unverified speedup coefficients.
